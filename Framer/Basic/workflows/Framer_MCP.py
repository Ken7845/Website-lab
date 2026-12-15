"""Framer MCP recovery for Codex on macOS/Linux. See Framer_MCP_Recovery.md."""
import argparse
import json
import os
import re
import signal
import subprocess
import sys
import time

ENDPOINT = "https://mcp.framer.com/mcp"
REQUIRED = {"open_project", "read_docs", "exec"}


class Stop(Exception):
    """Abort rather than guessing the outcome of a request."""


def timeout(*_):
    raise Stop("Request timed out. Check live state before any retry.")


class Client:
    def __init__(self, process):
        self.process = process
        self.seq = 0

    def send(self, message):
        self.process.stdin.write(json.dumps(message) + "\n")
        self.process.stdin.flush()

    def rpc(self, method, params):
        self.seq += 1
        signal.alarm(90)
        try:
            self.send(dict(id=self.seq, method=method, params=params))
            for line in self.process.stdout:
                reply = json.loads(line)
                if "method" in reply:
                    if "id" in reply:
                        raise Stop("Codex requires a client decision. Resolve it in the host.")
                    continue
                if reply.get("id") != self.seq or "result" not in reply:
                    raise Stop(f"{method} failed. Check Codex compatibility and permissions.")
                return reply["result"]
            raise Stop("Codex disconnected. Revalidate before continuing.")
        finally:
            signal.alarm(0)

    def connect(self):
        self.rpc("initialize", {
            "clientInfo": {"name": "website_lab", "title": "Website Lab", "version": "1"},
            "capabilities": {"experimentalApi": True},
        })
        self.send({"method": "initialized", "params": {}})
        # No model turn, resume, fork, approval override or change to the desktop thread.
        thread = self.rpc("thread/start", {"ephemeral": True, "cwd": os.getcwd()})
        self.thread = thread["thread"]["id"]
        for attempt in range(12):
            listing = self.rpc("mcpServerStatus/list", {"threadId": self.thread, "serverName": "framer"})
            matches = [s for s in listing["data"] if s["name"] == "framer"]
            if len(matches) != 1 or listing.get("nextCursor"):
                raise Stop("Missing or ambiguous Framer registration. Check Codex MCP settings.")
            server = matches[0]
            if server.get("httpUrl") != ENDPOINT:
                raise Stop("Cannot verify the official Framer endpoint. Check Codex and configuration.")
            state = server.get("runtimeStatus")
            if state in ("notStarted", "starting") and attempt < 11:
                time.sleep(1)
                continue
            if state == "authenticationRequired" or server["authStatus"] == "notLoggedIn":
                raise Stop("Framer requires OAuth sign-in.")
            if state != "connected" or server["authStatus"] != "oAuth":
                raise Stop(f"Framer runtime {state}, auth {server['authStatus']}. Check access.")
            self.tools = server["tools"]
            missing = REQUIRED.difference(self.tools)
            if missing or server.get("toolsError"):
                raise Stop("Incomplete Framer catalog. Missing " + ", ".join(sorted(missing)))
            self.scope = {"threadId": self.thread, "server": "framer"}
            if server.get("environmentId") is not None:
                self.scope["environmentId"] = server["environmentId"]
            return

    def call(self, tool, args):
        output = self.rpc("mcpServer/tool/call", dict(self.scope, tool=tool, arguments=args))
        if output.get("isError") or not output.get("content"):
            raise Stop(f"{tool} failed or returned no content. Recheck access and live state.")
        for block in output["content"]:
            if block.get("type") == "text":
                try:
                    body = json.loads(block["text"])
                except ValueError:
                    continue
                if isinstance(body, dict) and body.get("branchChange"):
                    raise Stop("Framer reported a branch change. Confirm the target before continuing.")
        return output["content"]


def bind(text, project, branch):
    # Fail closed if Framer changes its handshake. Never echo the raw handle.
    match = re.match(r"Opened (\S+)\. Pass session (\S+) to ", text)
    branches = re.findall(r'"branch"\s*:\s*\{\s*"id"\s*:\s*"([^"]+)"', text)
    if not match or match[1] != project or set(branches) != {branch}:
        raise Stop("Framer project or branch unconfirmed. Check the target and handshake.")
    return match[2], text.replace(match[2], "[session]")


def interact(client, project, branch):
    session = None
    for line in sys.stdin:
        if line.strip() == "quit":
            return
        if line.strip() == "tools":
            print(json.dumps(client.tools), flush=True)
            continue
        if line.strip() == "open" and not session:
            args = {"projectId": project}
            if branch != "main":
                args["branch"] = branch
            blocks = client.call("open_project", args)
            first = "\n".join(item["text"] for item in blocks if item.get("type") == "text")
            session, safe = bind(first, project, branch)
            print(safe, flush=True)
            continue
        try:
            request = json.loads(line)
            tool, args = request["tool"], request["arguments"]
            if (not session or tool not in client.tools or tool in {"open_project", "create_project"}
                    or not isinstance(args, dict) or "session" in args
                    or "session" not in client.tools[tool]["inputSchema"]["properties"]):
                raise ValueError()
        except (ValueError, KeyError, TypeError):
            print("Rejected locally. Use tools, open, a session-scoped JSON request or quit.", flush=True)
            continue
        blocks = client.call(tool, dict(args, session=session))
        for block in blocks:
            text = block["text"] if block.get("type") == "text" else json.dumps(block)
            print(text.replace(session, "[session]"), flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true", help="Discover tools only. No project access.")
    mode.add_argument("--find", help="Find project IDs by title without opening a project")
    mode.add_argument("--project", help="Confirmed Framer project ID (without URL slug)")
    parser.add_argument("--branch", default="main", help="Confirmed branch ID, defaults to main")
    args = parser.parse_args()
    if args.project is not None and not all(re.fullmatch(r"[\w-]+", x) for x in (args.project, args.branch)):
        parser.error("Supply project and branch IDs, not URLs.")
    signal.signal(signal.SIGALRM, timeout)
    with subprocess.Popen(["codex", "app-server", "--listen", "stdio://"],
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL, text=True, encoding="utf-8") as process:
        try:
            client = Client(process)
            client.connect()
            print("Framer MCP connected. No project verified.", sorted(client.tools), flush=True)
            if args.find is not None:
                if not args.find.strip() or "list_projects" not in client.tools:
                    raise Stop("Need a title and the list_projects tool.")
                for item in client.call("list_projects", {"query": args.find, "limit": 10}):
                    print(item["text"], flush=True)
            elif args.project:
                # Avoid terminal echo and canonical line limits on long JSON programs.
                if sys.stdin.isatty():
                    import termios
                    import tty
                    fd = sys.stdin.fileno()
                    original = termios.tcgetattr(fd)
                    try:
                        tty.setcbreak(fd, termios.TCSANOW)
                        interact(client, args.project, args.branch)
                    finally:
                        termios.tcsetattr(fd, termios.TCSANOW, original)
                else:
                    interact(client, args.project, args.branch)
        finally:
            process.terminate()
            try:
                process.wait(timeout=4)
            except subprocess.TimeoutExpired:
                process.kill()


if __name__ == "__main__":
    try:
        main()
    except Stop as exc:
        sys.exit(str(exc))
    except (OSError, ValueError, KeyError, IndexError, TypeError, AttributeError):
        sys.exit("Codex transport or response unavailable. Check permissions and protocol version.")
