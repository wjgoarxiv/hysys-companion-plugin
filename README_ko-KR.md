<p align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/poster-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/poster-light.png">
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-dark.webp" type="image/webp">
  <source srcset="assets/cover-light.webp" type="image/webp">
  <img src="assets/poster-light.png" width="100%" alt="HYSYS Companion plugin. 왼쪽에 앱 로고와 이름, PLUGIN 표시가 있고, 오른쪽 터미널 창에서 status, problems, change_request_create, change_request_trial, request_apply_change 도구 호출을 확인 빛이 차례로 지나며 초록 체크를 붙인다. 아래에는 Claude Code, Codex, Grok, OpenCode, pi, Hermes, Antigravity가 차례로 빛난다.">
</picture>
</p>

<p align="center">
  <b>AI 코딩 도구에서 Aspen HYSYS를 다루는<br>HYSYS Companion 플러그인</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/plugin-v1.0.0-7aa2f7?labelColor=16161e" alt="플러그인 버전 1.0.0">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-7aa2f7?labelColor=16161e" alt="Windows 10, 11">
  <img src="https://img.shields.io/badge/license-Apache--2.0-7aa2f7?labelColor=16161e" alt="Apache-2.0">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>한국어</b> · <a href="#설치">설치</a> · <a href="#에이전트인가요">에이전트인가요?</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest"><b>앱 받기</b></a>
</p>

<br>

[무엇을 하나요](#무엇을-하나요) · [준비물](#준비물) · [설치](#설치) · [설치 확인](#설치-확인) · [할 수 있는 일](#할-수-있는-일) · [에이전트인가요?](#에이전트인가요) · [안전](#안전) · [알아 둘 점](#알아-둘-점) · [문제 해결](#문제-해결)

## 무엇을 하나요

HYSYS Companion 앱을 설치한 PC에서, Claude Code나 Codex 같은 AI 코딩 도구가 앱의 엔진을 바로 쓰게 해 줘요. 말로 새 케이스를 만들고, 열린 케이스를 점검하고, 바꿀 내용을 사본에서 먼저 시험한 뒤 승인을 받아 적용해요. 앱 창을 열어 둘 필요는 없어요.

이 저장소에는 각 AI 도구가 읽는 설정 파일과 짧은 사용 안내만 들어 있어요. 실제 일은 설치된 앱의 엔진이 해요.

## 준비물

1. Windows 10 또는 11과 라이선스가 있는 Aspen HYSYS
2. [HYSYS Companion 앱](https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest)을 기본 설치 폴더에 설치
3. 아래 AI 도구 중 하나

Python이나 다른 프로그램은 따로 필요 없어요.

## 설치

쓰는 도구의 명령을 입력하고, 도구를 다시 시작하세요.

| AI 도구 | 설치 명령 |
|---|---|
| Claude Code | `/plugin marketplace add wjgoarxiv/hysys-companion-plugin`<br>`/plugin install hysys-companion@hysys-companion` |
| Codex CLI | `codex plugin marketplace add wjgoarxiv/hysys-companion-plugin`<br>`codex plugin add hysys-companion@hysys-companion` |
| Grok Build | `grok plugin install https://github.com/wjgoarxiv/hysys-companion-plugin --trust` |
| OpenCode | `opencode plugin add github:wjgoarxiv/hysys-companion-plugin` |
| pi | `pi install git:github.com/wjgoarxiv/hysys-companion-plugin` |
| Antigravity CLI (`agy`) | `agy plugin install https://github.com/wjgoarxiv/hysys-companion-plugin` |
| Hermes Agent | 아래 두 줄 |

<details>
<summary><b>Hermes Agent</b></summary>

Hermes 플러그인은 사용 안내만 추가하고, 엔진 연결은 한 줄 더 입력해요. 두 번째 명령이 도구를 켤지 물으면 `Y`를 누르세요.

```bash
hermes plugins install wjgoarxiv/hysys-companion-plugin --enable
hermes mcp add hysys-companion --command cmd.exe --args /d /c call '%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe' --mcp-bridge --headless
```
</details>

<details>
<summary><b>AI 도구에게 설치를 맡기기</b></summary>

아래 글을 쓰는 AI 도구에 붙여 넣으세요.

```text
HYSYS Companion 플러그인을 설치해 줘.
1. 지금 쓰는 도구가 무엇인지 확인하고, https://github.com/wjgoarxiv/hysys-companion-plugin README의 설치 표에서 그 도구의 명령만 실행해.
2. 이 PC의 %LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe 가 있는지 확인해. 없으면 앱부터 설치하라고 알려 줘.
3. 설치가 끝나면 무엇을 어디에 썼는지, 도구를 어떻게 다시 시작하는지 알려 줘.
```
</details>

## 설치 확인

도구를 다시 시작한 뒤 이렇게 물어보세요.

```text
HYSYS Companion 연결됐어? 지금 열린 케이스가 뭐야?
```

`status` 도구가 불리고 열린 케이스와 계산 상태가 나오면 연결된 거예요. 처음 연결할 때 엔진이 뜨는 데 몇 초 걸릴 수 있어요.

## 할 수 있는 일

| 하고 싶은 일 | 도구 |
|---|---|
| 열린 케이스와 계산 상태 보기 | `status`, `case_overview`, `case_item` |
| 문제 찾기 | `problems` |
| 말이나 템플릿으로 새 케이스 만들기 | `new_case_from_words`, `new_case_from_template` → 승인 후 열기 |
| 열린 케이스 바꾸기 | `change_request_create` → `change_request_trial`(사본에서 시험) → 승인 후 적용 |
| 되돌리기와 버전 | `request_revert_change`, `versions_list`, `version_diff` |
| 스윕과 케이스 매트릭스 | `study_from_words`, `study_create_and_start`, `study_get` |
| Dynamics | `dynamics_readiness`, `dynamics_prepare`, `request_dynamics_run` |
| 결과 파일 | `export_streams`, `export_report`, `export_study` |

도구는 모두 46개예요. 목록과 쓰는 순서는 [`skills/hysys-companion/SKILL.md`](skills/hysys-companion/SKILL.md)에 있어요.

## 에이전트인가요?

이 저장소를 읽고 있는 AI 코딩 에이전트라면 이 부분을 순서대로 따르고, 사용자에게는 사용자의 언어로 보고하세요. ([English](README.md#are-you-an-agent))

**이 저장소는.** 얇은 플러그인이에요. 설정 파일과 짧은 스킬 안내만 들어 있어요. 도구 46개는 사용자의 Windows PC에 설치된 HYSYS Companion 데스크톱 앱의 엔진에서 나오고, 로컬 stdio MCP 서버로 실행돼요.

```text
cmd.exe /d /c call "%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe" --mcp-bridge --headless
```

**설치**

1. 지금 어떤 도구에서 돌고 있는지 확인하세요: Claude Code, Codex CLI, Grok Build, OpenCode, pi, Antigravity CLI(`agy`), Hermes Agent. 알 수 없으면 사용자에게 물어보세요.
2. `%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe` 파일이 있는지만 확인하고, 실행하지는 마세요. 없으면 멈추고 <https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest> 에서 앱부터 설치하라고 사용자에게 알려 주세요.
3. [설치 표](#설치)에서 자기 도구의 줄만 실행하세요. 설정 파일을 직접 고치거나, 이 저장소를 프로젝트에 복제하거나, Python을 설치할 필요는 없어요.
4. Hermes Agent만: 두 번째 줄(`hermes mcp add ...`)이 도구를 켤지 물어요. 답은 사용자가 하게 두세요.
5. 무엇을 어디에 설치했는지, 그리고 불러오려면 도구를 다시 시작해야 한다는 걸 사용자에게 알려 주세요. 에이전트는 스스로 다시 시작할 수 없어요.

**다시 시작한 뒤**

- `status`를 먼저 부르세요. 거기서 알려 주는 케이스로 일하고, 파일 경로를 추측하지 마세요.
- 어떤 도구를 언제 부를지는 `skills/hysys-companion/SKILL.md`(`hysys-companion` 스킬로 불러와져요)를 읽으세요.
- 읽기, 점검, 사본에서 시험은 바로 실행돼요. HYSYS를 바꾸거나 케이스를 여는 일은 `request_*` 도구로, 요청만 넣어요. `request_status`로 결과를 확인해 보고하세요.

**하지 말 것**

- 요청을 승인하거나, 승인 창을 누르거나, 사용자에게 대신 코드를 입력하라고 하지 마세요. 승인은 사용자가 자기 화면에서 해요.
- MCP 연결 밖에서 `hysys-sidecar.exe`나 앱을 직접 실행하거나, 돌고 있는 HYSYS를 종료하지 마세요.
- 도구가 질문을 돌려주면 값을 지어내지 말고 사용자에게 물어서 그 답을 그대로 넘기세요.

**문제가 생기면**

| 보이는 것 | 사용자에게 전할 말 |
|---|---|
| MCP 서버가 시작되지 않거나 `hysys-companion` 도구가 안 보여요 | 앱이 기본 폴더에 설치되지 않았거나, 도구를 다시 시작하지 않았어요 |
| 요청이 `pending`에 머물러요 | 화면에 승인 창이 기다리고 있어요(앱이 켜져 있으면 앱 안의 승인 카드) |
| 요청이 `rejected`나 `expired`로 끝나요 | 사용자가 거절했거나 제때 답하지 않았어요. 묻지 않고 다시 요청하지 마세요 |
| 도구가 HYSYS가 사용 중이라고 해요 | HYSYS는 한 번에 한 작업만 해요. 잠시 뒤 다시 하세요 |
| 세션 중에 도구가 사라져요 | 앱이 설치되거나 업데이트됐어요. 도구를 다시 시작하세요 |

## 안전

- 읽기, 점검, 사본에서 시험은 바로 실행돼요.
- HYSYS를 바꾸거나 케이스를 여는 일은 요청만 해요. 사용자 화면에 승인 창이 뜨고(앱이 켜져 있으면 앱 안에 승인 카드가 떠요), 사람이 눌러야 진행돼요. AI는 스스로 승인할 수 없어요.
- 플러그인은 아무것도 내려받지 않아요. 엔진은 이 PC 안(루프백)에서만 연결을 받아요.

## 알아 둘 점

- **앱이 꼭 있어야 해요.** 플러그인은 앱 엔진에 연결만 해요. 앱을 기본 폴더가 아닌 곳에 설치했다면 연결되지 않아요.
- **대부분은 앱만 업데이트하면 돼요.** 도구는 앱에서 나오기 때문에 새 도구와 수정 사항은 앱 업데이트로 들어와요. 플러그인은 사용 안내나 설정이 바뀔 때만 업데이트돼요.
- **변경 적용은 사람이 승인해요.** 원격 서버나 무인 실행에서는 적용 단계에서 멈춰요.
- **말로 새 케이스를 설계할 때는 앱에 설정한 AI 계정을 써요.** 앱의 설정에서 AI 공급자를 먼저 연결해 두세요.
- **HYSYS는 한 번에 한 작업만 해요.** 앱과 AI 도구가 동시에 무거운 작업을 하면 차례를 기다려요.
- **앱을 설치하거나 업데이트하면 연결이 끊겨요.** AI 도구 세션을 다시 시작하세요.
- WSL에서 도는 AI 도구도 Windows 쪽 앱 엔진을 띄워 쓸 수 있어요.

## 문제 해결

<details>
<summary>도구가 보이지 않거나 연결에 실패해요.</summary>

`%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe` 가 있는지 확인하세요. 없으면 앱을 설치하고 AI 도구를 다시 시작하세요.
</details>

<details>
<summary>"승인을 기다리는 중"에서 멈춰요.</summary>

작업 표시줄에서 HYSYS Companion 승인 창을 찾아 확인하세요(앱이 켜져 있으면 앱 안의 승인 카드). 창을 닫으면 거절로 처리돼요.
</details>

<details>
<summary>문제를 알리고 싶어요.</summary>

[Issues](https://github.com/wjgoarxiv/hysys-companion-plugin/issues)에 쓰는 도구와 버전, 앱 버전을 적어 주세요.
</details>

<br>

<br>

<p align="center">
  <a href="README.md">English</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest">앱 받기</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-plugin/issues">Issues</a>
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
