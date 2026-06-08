# Hermes Agent Codebase

Source case: sibling local repo `hermes-agent` (not included in this repository)

Diagram: `examples/real-cases/hermes-agent-codebase.mmd`

## Why This Case Works

This is a full-codebase case. The useful view is not a full import graph; it is the operating architecture: entry points, gateway adapters, core agent loop, tool registry, memory/plugins, model providers, cron delivery, and persistent state.

## Evidence Used

- `run_agent.py`: `AIAgent.run_conversation()` and the synchronous API/tool loop.
- `hermes_cli/main.py`, `cli.py`, `hermes_cli/commands.py`: CLI entry, REPL, central command registry.
- `gateway/config.py`, `gateway/run.py`, `gateway/platforms/*`: platform enum and adapter creation.
- `gateway/session.py`, `agent/redact.py`: session context and PII/log redaction.
- `model_tools.py`, `tools/registry.py`, `toolsets.py`: tool discovery and dispatch.
- `tools/terminal_tool.py`, `tools/environments/*`: local/Docker/Singularity/Modal/Daytona/SSH execution backends.
- `agent/memory_manager.py`, `plugins/memory/*`: built-in and plugin memory providers.
- `hermes_cli/models.py`, `hermes_cli/runtime_provider.py`: provider catalog and runtime resolution.
- `cron/scheduler.py`, `gateway/delivery.py`: scheduled jobs and delivery routing.

## Verified Counts

- `1690` files excluding common dependency folders.
- `887` Python files.
- `557` `test_*.py` files.
- `51` `CommandDef(...)` entries.
- `54` `registry.register(...)` call sites.
- `24` canonical providers plus `custom`.
- `26` top-level bundled skills and `13` optional-skill groups.

## Redaction

No user config, tokens, session content, or private plugin state are included. Runtime-dependent counts are marked `unknown`.
