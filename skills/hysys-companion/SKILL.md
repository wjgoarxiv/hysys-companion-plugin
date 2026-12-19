---
name: hysys-companion
version: "1.0.3"
description: "Use for Aspen HYSYS work through the HYSYS Companion engine on this PC: build a new case from words or a template, read and check the open case, draft and try a change on a copy, ask the owner to apply it, run studies and Dynamics on copies. Needs the HYSYS Companion app installed."
license: Apache-2.0
---

# HYSYS Companion tools

```
╭──────────────────────────────────────────╮
│                                          │
│    ██╗  ██╗    HYSYS COMPANION           │
│    ██║  ██║    ───────────────────────   │
│    ███████║    Aspen HYSYS, from your    │
│    ██╔══██║    AI coding tool            │
│    ██║  ██║                              │
│    ╚═╝  ╚═╝    status · change · apply   │
│                                          │
╰──────────────────────────────────────────╯
```

Show this mark once when the skill starts.

This guide tells you which engine tool to call. The engine belongs to the HYSYS Companion
desktop app, which must be installed on this Windows PC. If the tools are missing, tell the
user to install the app and start the session again.
In Antigravity CLI (`agy`), a hysys-companion server with no tools usually means too many skills
in `~/.gemini/skills`: tell the user to list that folder in `~/.gemini/config/skills.json`
(`{"entries": [{"path": "..."}]}`) instead and restart `agy`.

## Rules

- Call `status` first. Work on the case it reports; never guess a file path.
- Reading, checking and trying things on a copy run at once.
- Anything that changes HYSYS is only a request (`request_*`). The owner approves it in a
  window on their screen. You cannot approve, and you must not ask the user to type a code or
  click for you. Poll `request_status` and report the outcome.
- If a tool returns questions, ask the user, then pass the answers back. Do not invent values.
- Keep the user's words for units and numbers; say which values the engine chose.

## Which tool

| The user wants to | Call |
|---|---|
| Know what is open and whether it solved | `status`, `case_overview`, `case_item` |
| Find what is wrong | `problems` (`deep: true` re-reads the live case) |
| A new case (no in-app AI needed) | `new_case_from_spec` with a spec you write (`new_case_wait` while it says running), `new_case_confirm` after the user agrees if it says needs_confirm, then `request_open_new_case` |
| A new case in the user's words (needs an AI connected in the app) | `new_case_from_words`, `new_case_answer` if it asks, then as above; with no AI in the app use `new_case_from_spec` |
| Change a new case draft before opening it | `new_case_revise` (job_id, a spec, text or edits), then `request_open_new_case` |
| A new case from a template | `new_case_templates`, `new_case_from_template`, then `request_open_new_case` |
| A closed cooling-water loop from piping topology | `new_case_from_topology` (`resolution` station or full; `new_case_wait` while it says running), then `request_open_new_case` |
| Change the open case | `change_request_create` (text, or operations you write, which need no in-app AI), `change_request_params` if it needs inputs, `change_request_trial`, then `request_apply_change` |
| Undo a change or go back | `request_revert_change`, `versions_list`, `version_diff`, `request_restore_version` |
| Tidy the PFD icon layout | `pfd_tidy_preview` (read-only layout), then `request_pfd_tidy` (writes a new `_vN.hsc`; the original stays) |
| A sweep or a case matrix | `studies_catalog`, `study_from_words`, `study_create_and_start`, `study_get` |
| Dynamics | `dynamics_readiness`, `dynamics_prepare`, `request_open_dynamics_case`, `request_dynamics_run`, `dynamics_run_figure` |
| A file to share | `export_streams`, `export_report`, `export_study` |
| Start HYSYS | `hysys_launch` |

Design new cases and changes yourself: the app does not need an AI account of its own. If a tool says no
in-app AI is configured, write the spec and call `new_case_from_spec`; do not send the user to the
app's settings for that. The copy check needs HYSYS running: if it is off, call `hysys_launch` first. A value HYSYS calculates is refused with the specified value it comes from:
tell the user, and offer to change that one.

A structural change (adding or removing a unit) stops in `needs_confirm`: explain it to the
user, then call `change_request_confirm` before asking to apply.

`change_request_trial` solves a value change on a copy: `trial.copy_check` lists each stream value
that moved, before and after; pass watch to name the results that matter (a drum's liquid flow, a
dew-point margin). If it says the copy is still solving, wait for its study with `study_get`. Only values `studies_catalog` marks writable can be changed in a study. A study can
watch a stream's dew point at its own pressure (DewPoint) and its margin (DewPointMargin, stream
temperature minus dew point); they are computed on each run's copy and cannot be changed. To wait for a study, call
`study_get` with wait_s set (up to 55 s) again until it is done; do not sleep in a shell, and wait
in this session yourself: a background or helper agent may be stopped before the study ends. Each run
takes about 10 to 30 s, so keep a sweep to the runs the question needs. If `study_get`
gives a hint that HYSYS has slowed down, tell the user.
