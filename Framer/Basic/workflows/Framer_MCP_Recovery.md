# Framer MCP recovery

Use this only for a live task when the active chat lacks the required Framer tools or its connection has gone stale. The [Canvas gate](../../../AGENTS.md#live-framer-canvas-gate) owns validation and permissions. Keep the conversation, current user instructions and original scope. For repository work alone, skip live access.

## Resume an older chat

Read the current gate from disk even if the chat remembers the CLI. Recover the approved project URL, branch, active task and last confirmed change from the user and the project’s current status or recovery record. Resolve conflicting targets before opening anything. Discard old session handles and CLI inventories. If a prior write may have landed, inspect the affected object before deciding whether any repair remains.

1. **Native tools first.** Discover deferred tools by name. Look for `open_project`, `read_docs`, `exec` and any task-specific tools. If available, use them directly and return to the gate. A denied action, missing project permission or unsupported feature is never a reason to change clients.
2. **Refresh once when supported.** Check the configured Framer endpoint and sign-in with `codex mcp list` without copying unrelated settings into chat. A sandbox may report unknown auth. Use the host’s permission flow to verify before attempting login. If the running host exposes MCP refresh, use it and rediscover the tools. The [Codex App Server](https://developers.openai.com/codex/app-server/) method `config/mcpServer/reload` queues a refresh for threads loaded in that server. A newly launched process cannot reload the desktop chat. If refresh is unavailable or ineffective, continue here.
3. **Recover through Codex.** When permitted, run the [local client](Framer_MCP.py) below from the current conversation. It connects to the same official hosted Framer MCP through an ephemeral Codex app-server thread. It does not start another agent or modify the original chat. The agent performs this step, respecting the current host’s sandbox, tool policies and approvals. Never use it to work around an explicit denial or a policy disabling Framer.
4. **Return to the gate.** Use one working connection for discovery, project open, required documentation, targeted read, authorized work and readback. Report the transport used. A catalog check alone never counts as project verification. If the connection is lost, repeat validation on the replacement connection. Never replay writes automatically.

## Local client

Requires the installed Codex executable, its registered Framer OAuth connection and Python 3.9+ on macOS or Linux. No Framer CLI, token files, extra packages or persistent service. Use the absolute script path if this chat started outside Website_Lab. Run from a trusted working directory. Use normal host approval for network or credential-store access when needed.

```sh
python3 -B Framer/Basic/workflows/Framer_MCP.py --check
python3 -B Framer/Basic/workflows/Framer_MCP.py --find "Project title"
python3 -B Framer/Basic/workflows/Framer_MCP.py --project PROJECT_ID --branch main
```

The first two commands are optional. `--check` only inspects server availability. `--find` lists matches without opening a project. Match the ID against the authorized URL and workspace. Never pick the first result by default. Use the confirmed branch ID instead of `main` for a branch link.

Start the last command in a persistent interactive terminal. Keep its input private and use that same process until the task ends. Send one line at a time and wait for each result.

- `tools` shows the actual descriptions and argument schemas. Check all needed tools.
- `open` calls `open_project` once, checks the returned project and branch IDs and prints the project instructions with the session handle removed. Read the included context and required references. Allow enough output for the full response.
- Send a JSON object containing `tool` and `arguments` for each session-scoped call. The client inserts the handle. For example, if the project lists the tree reference, read it before using the tree.

```json
{"tool":"read_docs","arguments":{"path":"references/script/tree-api/part-1.md"}}
{"tool":"exec","arguments":{"program":"return {project:api.tree.title,branch:api.tree.getActiveBranch().title}"}}
```

The example confirms identity only. Complete the target-specific read and show the gate receipt in the original chat before implementation. The client forwards programs, including writes. It cannot determine whether a program is read-only. Keep audits read-only and every call within the original permissions. Stop on an unexpected branch, error, ambiguous result or request for approval. Use `quit` to close the client. Do not persist handles, authentication details or raw project output in the repository.

## If recovery fails

- **Missing configuration or expired sign-in.** Follow [Framer setup](https://www.framer.com/help/articles/getting-started-with-framer-mcp/) and the gate’s one-time setup commands only for the diagnosed condition. Allow the user to complete OAuth. Never replace a working registration just because a tool is absent.
- **Access denied, endpoint mismatch, unsupported protocol or approval required.** Stop the affected action. Report the specific constraint and the smallest supported remedy. Do not change endpoint, project, branch or approval settings on your own.
- **Still unavailable.** Report `Blocked` for the live portion with the attempted routes, failed check and next action. Continue independent repository work. Only recommend restarting Codex or a new chat if the applicable recovery options failed. Preserve a short handoff with project, branch, authorized scope, last verified result and next read. Omit secrets.

## Maintenance

Use the [Codex protocol reference](https://developers.openai.com/codex/app-server/) and the installed client's schema when updating the helper. Run the repository tests and strict validator. Test discovery with `--check` separately from any authorized live task. Changes to the Framer handshake must fail closed until the response can be verified again.
