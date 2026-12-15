"""Offline Codex/Framer transport regressions. Never start a server or touch a Canvas."""
import importlib.util
import io
import json
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[4]
SCRIPT = ROOT / "Framer/Basic/workflows/Framer_MCP.py"
SPEC = importlib.util.spec_from_file_location("framer_recovery", SCRIPT)
mcp = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(mcp)

OPEN = 'Opened Project123. Pass session privateHandle to tools.\n{"branch":{"id":"main"}}'
READ = '{"tool":"exec","arguments":{"program":"return api.tree.title"}}'


def registration(**changes):
    schema = {"inputSchema": {"properties": {"session": {}}}}
    return dict({"name": "framer", "authStatus": "oAuth", "runtimeStatus": "connected",
                 "httpUrl": "https://mcp.framer.com/mcp",
                 "tools": {k: schema for k in ("open_project", "read_docs", "exec")}}, **changes)


def fake(*replies):
    process = Mock(stdin=io.StringIO(), stdout=io.StringIO("".join(
        json.dumps({"id": i, "result": value}) + "\n" for i, value in enumerate(replies, 1))))
    return mcp.Client(process)


def requests(client):
    return [json.loads(line) for line in client.process.stdin.getvalue().splitlines()]


def text(value):
    return {"content": [{"type": "text", "text": value}]}


def run(client, *commands):
    display = io.StringIO()
    with patch("sys.stdin", io.StringIO("\n".join(commands))), redirect_stdout(display):
        client.connect()
        mcp.interact(client, "Project123", "main")
    return display.getvalue()


class RecoveryTests(unittest.TestCase):
    def client(self, *replies):
        return fake({}, {"thread": {"id": "temporary"}}, {"data": [registration()]}, *replies)

    def test_check_is_discovery_only(self):
        client = self.client()
        client.connect()
        calls = requests(client)
        self.assertEqual([v["method"] for v in calls],
                         ["initialize", "initialized", "thread/start", "mcpServerStatus/list"])
        self.assertTrue(calls[2]["params"]["ephemeral"])
        self.assertEqual(calls[3]["params"]["threadId"], "temporary")

    def test_do_not_accept_wrong_server_failed_auth_or_partial_catalog(self):
        for servers in ([], [registration(), registration()], [registration(authStatus="notLoggedIn")],
                        [registration(httpUrl="https://mcp.framer.com/other")],
                        [registration(runtimeStatus="disabled")], [registration(tools={"exec": {}})]):
            with self.subTest(servers=servers):
                client = fake({}, {"thread": {"id": "temporary"}}, {"data": servers})
                with self.assertRaises(mcp.Stop):
                    client.connect()
                self.assertEqual(requests(client)[-1]["method"], "mcpServerStatus/list")

    def test_wait_for_startup_without_reopening_thread(self):
        client = fake({}, {"thread": {"id": "temporary"}},
                      {"data": [registration(runtimeStatus="starting")]}, {"data": [registration()]})
        with patch.object(mcp.time, "sleep"):
            client.connect()
        self.assertEqual(requests(client)[-1]["params"], requests(client)[-2]["params"])

    def test_wrong_project_branch_or_malformed_open_stops_before_exec(self):
        for reply in (OPEN.replace("Project123", "Other"), OPEN.replace("main", "test"), "unknown"):
            client = self.client(text(reply))
            with self.assertRaises(mcp.Stop):
                run(client, "open", READ)
            self.assertEqual(requests(client)[-1]["params"]["tool"], "open_project")

    def test_one_binding_and_no_leaked_handle(self):
        client = self.client(text(OPEN), text("reference"), text("result privateHandle"))
        result = run(client, READ, "open", "open", '{"tool":"exec","arguments":{"session":"old"}}',
                     '{"tool":"read_docs","arguments":{"path":"reference"}}', READ, "quit")
        calls = [v["params"] for v in requests(client) if v["method"] == "mcpServer/tool/call"]
        self.assertEqual([x["tool"] for x in calls], ["open_project", "read_docs", "exec"])
        self.assertEqual({x["threadId"] for x in calls}, {"temporary"})
        self.assertEqual({x["arguments"]["session"] for x in calls[1:]}, {"privateHandle"})
        self.assertNotIn("privateHandle", result)

    def test_all_open_blocks_checked_and_presented(self):
        result = {"content": [{"type": "text", "text": part}
                              for part in OPEN.splitlines() + ["required guidance"]]}
        display = run(self.client(result), "open", "quit")
        self.assertIn("required guidance", display)
        self.assertNotIn("privateHandle", display)

    def test_branch_change_interrupts_pending_calls(self):
        client = self.client(text(OPEN), text('{"branchChange":{"activeBranch":{"id":"other"}}}'))
        with self.assertRaises(mcp.Stop):
            run(client, "open", READ, READ)
        self.assertEqual(client.seq, 5)

    def test_client_never_approves_or_replays(self):
        client = self.client(text(OPEN))
        client.process.stdout = io.StringIO(client.process.stdout.getvalue() +
            '{"id": 99, "method":"mcpServer/elicitation/request"}\n')
        with self.assertRaises(mcp.Stop):
            run(client, "open", READ, READ)
        self.assertEqual(requests(client)[-1]["params"]["tool"], "exec")
        self.assertEqual(client.seq, 5)

    def test_error_and_lost_reply_do_not_retry(self):
        for replies in ([], [{"isError": True, "content": []}]):
            client = self.client(text(OPEN), *replies)
            with self.assertRaises(mcp.Stop):
                run(client, "open", READ, READ)
            self.assertEqual(client.seq, 5)
