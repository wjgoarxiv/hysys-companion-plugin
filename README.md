<p align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/poster-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/poster-light.png">
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-dark.webp" type="image/webp">
  <source srcset="assets/cover-light.webp" type="image/webp">
  <img src="assets/poster-light.png" width="100%" alt="HYSYS Companion plugin. On the left, the app logo, the name and a PLUGIN tag; on the right, a terminal window where a check light walks the tool calls status, problems, change_request_create, change_request_trial and request_apply_change and ticks each one green. Below, Claude Code, Codex, Grok, OpenCode, pi, Hermes and Antigravity light up in turn.">
</picture>
</p>

<p align="center">
  <b>Use Aspen HYSYS from your AI coding tool,<br>through the HYSYS Companion app</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/plugin-v1.0.0-7aa2f7?labelColor=16161e" alt="Plugin version 1.0.0">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-7aa2f7?labelColor=16161e" alt="Windows 10, 11">
  <img src="https://img.shields.io/badge/license-Apache--2.0-7aa2f7?labelColor=16161e" alt="Apache-2.0">
</p>

<p align="center">
  <b>English</b> · <a href="README_ko-KR.md">한국어</a> · <a href="#install">Install</a> · <a href="#are-you-an-agent">Are you an agent?</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest"><b>Get the app</b></a>
</p>

<br>

[What it does](#what-it-does) · [Requirements](#requirements) · [Install](#install) · [Check the install](#check-the-install) · [What you can do](#what-you-can-do) · [Are you an agent?](#are-you-an-agent) · [Safety](#safety) · [Good to know](#good-to-know) · [Troubleshooting](#troubleshooting)

## What it does

On a PC with the HYSYS Companion app installed, this plugin lets an AI coding tool such as Claude Code or Codex use the app's engine directly. Build a new case from a description, check the open case, and try a change on a copy before it is approved and applied. The app window does not need to be open.

This repository holds only the settings each AI tool reads and a short usage guide. The work is done by the engine of the installed app.

## Requirements

1. Windows 10 or 11 with a licensed Aspen HYSYS
2. The [HYSYS Companion app](https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest), installed in its default folder
3. One of the AI tools below

No Python or other runtime is needed.

## Install

Run the command for your tool, then restart the tool.

| AI tool | Install |
|---|---|
| Claude Code | `/plugin marketplace add wjgoarxiv/hysys-companion-plugin`<br>`/plugin install hysys-companion@hysys-companion` |
| Codex CLI | `codex plugin marketplace add wjgoarxiv/hysys-companion-plugin`<br>`codex plugin add hysys-companion@hysys-companion` |
| Grok Build | `grok plugin install https://github.com/wjgoarxiv/hysys-companion-plugin --trust` |
| OpenCode | `opencode plugin add github:wjgoarxiv/hysys-companion-plugin` |
| pi | `pi install git:github.com/wjgoarxiv/hysys-companion-plugin` |
| Antigravity CLI (`agy`) | `agy plugin install https://github.com/wjgoarxiv/hysys-companion-plugin` |
| Hermes Agent | the two lines below |

<details>
<summary><b>Hermes Agent</b></summary>

The Hermes plugin adds the usage guide; one more line connects the engine. Answer `Y` when the second command asks to enable the tools.

```bash
hermes plugins install wjgoarxiv/hysys-companion-plugin --enable
hermes mcp add hysys-companion --command cmd.exe --args /d /c call '%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe' --mcp-bridge --headless
```
</details>

<details>
<summary><b>Let your AI tool install it</b></summary>

Paste this into the AI tool you use.

```text
Install the HYSYS Companion plugin.
1. Work out which tool you are, and run only that tool's command from the install table in the README at https://github.com/wjgoarxiv/hysys-companion-plugin.
2. Check that %LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe exists on this PC. If it does not, tell me to install the app first.
3. When done, tell me what was written where and how to restart the tool.
```
</details>

## Check the install

After restarting the tool, ask:

```text
Is HYSYS Companion connected? What case is open?
```

If the `status` tool runs and reports the open case and whether it solved, you are connected. The engine can take a few seconds to start the first time.

## What you can do

| You want to | Tools |
|---|---|
| See the open case and whether it solved | `status`, `case_overview`, `case_item` |
| Find what is wrong | `problems` |
| A new case from words or a template | `new_case_from_words`, `new_case_from_template` → open after approval |
| Change the open case | `change_request_create` → `change_request_trial` (on a copy) → apply after approval |
| Undo and versions | `request_revert_change`, `versions_list`, `version_diff` |
| Sweeps and case matrices | `study_from_words`, `study_create_and_start`, `study_get` |
| Dynamics | `dynamics_readiness`, `dynamics_prepare`, `request_dynamics_run` |
| Files to share | `export_streams`, `export_report`, `export_study` |

There are 46 tools. The list and the order to use them are in [`skills/hysys-companion/SKILL.md`](skills/hysys-companion/SKILL.md).

## Are you an agent?


If you are an AI coding agent that was asked to install or use this plugin, this section is for you. Follow it in order and report back to the user in their language.

**What this is.** A thin plugin. It holds manifests and a short skill guide only. The tools (46 of them) come from the engine of the HYSYS Companion desktop app installed on the user's Windows PC, started as a local stdio MCP server:

```text
cmd.exe /d /c call "%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe" --mcp-bridge --headless
```

**Install**

1. Identify which tool you are running in: Claude Code, Codex CLI, Grok Build, OpenCode, pi, Antigravity CLI (`agy`) or Hermes Agent. If you cannot tell, ask the user.
2. Check that `%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe` exists. Only check that the file is there; do not run it. If it is missing, stop and tell the user to install the app from <https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest> first.
3. Run only your own tool's line from the [install table](#install). Do not hand-edit config files, clone this repository into a project, or install Python; none of that is needed.
4. Hermes Agent only: the second line (`hermes mcp add ...`) asks whether to enable the tools. Let the user answer it.
5. Tell the user what you installed and where, and that the tool must be restarted to load it. You cannot restart yourself.

**After the restart**

- Call `status` first. Work on the case it reports; never guess a file path.
- Read `skills/hysys-companion/SKILL.md` (loaded as the `hysys-companion` skill) for which tool to call when.
- Reading, checking and trying a change on a copy run at once. Anything that changes HYSYS or opens a case is a `request_*` tool: it only files a request. Poll `request_status` and report the outcome.

**Never**

- Approve a request, click the approval window, or ask the user to type a code for you. The owner approves on their own screen.
- Start `hysys-sidecar.exe` or the app yourself outside the MCP connection, or kill a running HYSYS.
- Invent process values when a tool returns questions. Ask the user and pass their answers back.

**If something fails**

| What you see | What to tell the user |
|---|---|
| The MCP server fails to start, or no `hysys-companion` tools appear | The app is not installed in its default folder, or the tool was not restarted |
| A request stays `pending` | An approval window is waiting on their screen (or a card in the app, if the app is open) |
| A request ends `rejected` or `expired` | The owner declined it or did not answer in time; do not file it again without asking |
| A tool reports HYSYS is busy | HYSYS does one job at a time; wait and try again |
| Tools disappear mid-session | The app was installed or updated; restart the tool |

## Safety

- Reading, checking and trying changes on copies run at once.
- Anything that changes HYSYS or opens a case is only requested. An approval window appears on the user's screen (an approval card inside the app when the app is open) and a person must click it. The AI cannot approve.
- The plugin downloads nothing. The engine accepts connections from this PC only (loopback).

## Good to know

- **The app is required.** The plugin only connects to the app's engine. An app installed outside its default folder is not found.
- **Updating the app is enough most of the time.** The tools come from the app, so new and fixed tools arrive with app updates. The plugin changes only when its usage guide or settings do.
- **A person approves every change.** On a remote server or an unattended run, work stops at the apply step.
- **Designing a new case from words uses the AI account set in the app.** Connect an AI provider in the app's settings first.
- **HYSYS does one job at a time.** If the app and an AI tool both run heavy work, one waits.
- **Installing or updating the app drops the connection.** Restart the AI tool session.
- AI tools running in WSL can start the app engine on the Windows side too.

## Troubleshooting

<details>
<summary>The tools do not show up, or the connection fails.</summary>

Check that `%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe` exists. If it does not, install the app and restart the AI tool.
</details>

<details>
<summary>It stops at "waiting for approval".</summary>

Find the HYSYS Companion approval window on the taskbar and answer it (an approval card inside the app when the app is open). Closing the window counts as a rejection.
</details>

<details>
<summary>I want to report a problem.</summary>

Open an [issue](https://github.com/wjgoarxiv/hysys-companion-plugin/issues) with your tool and its version, and the app version.
</details>

<br>

<p align="center">
  <a href="README_ko-KR.md">한국어</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest">Get the app</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-plugin/issues">Issues</a>
</p>

<p align="center">
  <sub>Designed by</sub><br>
  <a href="https://github.com/wjgoarxiv">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/woojin-go-lockup-dark.svg">
      <img src="assets/woojin-go-lockup-light.svg" width="140" alt="WOOJIN GO">
    </picture>
  </a><br>
  <sub><a href="https://github.com/wjgoarxiv">github.com/wjgoarxiv</a></sub>
</p>
