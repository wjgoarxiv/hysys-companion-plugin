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
  <img src="https://img.shields.io/badge/plugin-v1.0.4-7aa2f7?labelColor=16161e" alt="플러그인 버전 1.0.4">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-7aa2f7?labelColor=16161e" alt="Windows 10, 11">
  <img src="https://img.shields.io/badge/license-Apache--2.0-7aa2f7?labelColor=16161e" alt="Apache-2.0">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>한국어</b> · <a href="#설치">설치</a> · <a href="#에이전트인가요">에이전트인가요?</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest"><b>앱 받기</b></a>
</p>

<br>

[무엇을 하나요](#무엇을-하나요) · [준비물](#준비물) · [설치](#설치) · [설치 확인](#설치-확인) · [할 수 있는 일](#할-수-있는-일) · [운용 사례](#운용-사례) · [에이전트인가요?](#에이전트인가요) · [안전](#안전) · [알아 둘 점](#알아-둘-점) · [문제 해결](#문제-해결)

## 무엇을 하나요

HYSYS Companion 앱을 설치한 PC에서, Claude Code나 Codex 같은 AI 코딩 도구가 앱의 엔진을 바로 쓰게 해 줘요. 말로 새 케이스를 만들고, 열린 케이스를 점검하고, 바꿀 내용을 사본에서 먼저 시험한 뒤 승인을 받아 적용해요. 앱 창을 열어 둘 필요도, 앱에 AI 계정을 따로 연결할 필요도 없어요. 설계는 지금 쓰는 AI 도구가 해요.

이 저장소에는 각 AI 도구가 읽는 설정 파일과 짧은 사용 안내만 들어 있어요. 실제 일은 설치된 앱의 엔진이 해요.

## 준비물

1. Windows 10 또는 11과 라이선스가 있는 Aspen HYSYS
2. [HYSYS Companion 앱](https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest) v0.10.69 이상을 기본 설치 폴더에 설치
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
| 사양·말·템플릿으로 새 케이스 만들기 | `new_case_from_spec`(앱에 AI 연결 안 해도 됨), `new_case_from_words`, `new_case_from_template` → 승인 후 열기 |
| 배관 토폴로지로 냉각수 루프 케이스 만들기 | `new_case_from_topology` → 승인 후 열기 |
| 열린 케이스 바꾸기 | `change_request_create` → `change_request_trial`(사본에서 시험) → 승인 후 적용 |
| 되돌리기와 버전 | `request_revert_change`, `versions_list`, `version_diff` |
| PFD 아이콘 배치 정리 | `pfd_tidy_preview` → `request_pfd_tidy`(승인 후 새 `_vN.hsc`로 저장) |
| 스윕과 케이스 매트릭스 | `study_from_words`, `study_create_and_start`, `study_get` |
| Dynamics | `dynamics_readiness`, `dynamics_prepare`, `request_dynamics_run` |
| 결과 파일 | `export_streams`, `export_report`, `export_study` |

도구는 모두 52개예요. 목록과 쓰는 순서는 [`skills/hysys-companion/SKILL.md`](skills/hysys-companion/SKILL.md)에 있어요.

### 이렇게 말해 보세요

HYSYS가 꺼져 있으면 먼저 "HYSYS를 켜 줘"라고 말하세요. 새 케이스부터 해 보세요. 그 아래 문장은 새 케이스의 스트림과 장치 이름을 써요.

| 해 볼 일 | 붙여 넣을 말 |
|---|---|
| 연결 확인 | HYSYS Companion으로 지금 열린 케이스와 계산 상태를 알려 줘. |
| 새 케이스 (앱 AI 없이) | HYSYS Companion으로 새 케이스를 만들어 줘. 메탄 90 mol%, 에탄 10 mol% 가스 1,000 kgmole/h를 80 °C, 3,000 kPa로 받아서 쿨러로 35 °C까지 식혀 줘. 쿨러 압력 강하는 50 kPa, 물성 패키지는 Peng-Robinson. 원료 스트림 이름은 Feed, 쿨러 이름은 E-100으로 해 줘. 사본에서 수렴하면 열기 승인을 요청해 줘. |
| 값 바꾸기 | 열린 케이스에서 Feed 온도를 90 °C로 바꿔 줘. 사본에서 먼저 풀어서 달라진 값을 보여 주고, 내가 좋다고 하면 적용 승인을 요청해 줘. |
| 장치 추가 | E-100 뒤에 압력 강하 50 kPa인 밸브 VLV-100을 넣어 줘. 사본에서 수렴하는지 먼저 확인해 줘. |
| 되돌리기 | 방금 적용한 변경을 되돌려 줘. |

## 운용 사례

아래 9개는 테스트용으로 만든 데모 케이스예요. 숫자는 플랜트 데이터가 아니라 HYSYS가 푼 결과예요. 각 사례에서 AI 에이전트(Claude Code)가 이 플러그인의 도구만으로 열린 케이스를 읽고, 변경안을 사본에서 시험하고, 스터디를 사본에서 돌린 뒤, 회의용 메모를 썼어요. 사람은 처음 질문만 줬어요. 아홉 건 모두 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요. 그림은 각 케이스를 Aspen HYSYS V11에서 열어 PFD 화면을 그대로 캡처한 것이에요. 누르면 원본 크기로 열려요. 메모가 짚은 한계와 계산하지 못한 조건도 그대로 적었어요. 1~7번은 v0.10.52 이전 엔진으로 돌려서 `change_request_trial`이 값 미리보기만 했어요. 지금은 변경안을 사본에서 풀어요(8·9번). 10·11번은 새 케이스를 말로 만든 사례예요. 11번에서는 사람이 앱에서 새 케이스 열기와 흐름도 정리를 승인했어요.

| # | 케이스 | 운전 질문 | 스터디 / 실행 | 핵심 결과 |
|---|---|---|---|---|
| 1 | `lng_bunkering_demo.hsc` | 수급선 탱크압이 오르면 BOG 압축기 동력과 쿨러 열부하는 어떻게 바뀌나? | 2건 / 7회 (7회 수렴) | BOG 압력 101.3 → 200.0 kPa에서 K-100 동력 188.1 → 109.3 kW, E-100 열부하 338.8 → 258.9 kW. 다만 BOG 유량이 입력 고정값이라 "현 사양으로 충분하다"는 근거로는 부족 |
| 2 | `lng_terminal_pts_bunkering.hsc` | 벙커링 속도를 1,500 → 2,000 m³/h로 올려도 BOG 압축기 K-101이 버티나? | 결과 낸 스터디 2건 / 19회 (16회 수렴, 3회 실패) | 부두 배관 입열이 평소(95 kW)일 때 2,000 m³/h는 K-101 흡입 7,200 kg/h(정격 8,000 kg/h의 90 %). 입열이 10배(950 kW)면 8,543 kg/h로 정격 초과 |
| 3 | `megi_fgss.hsc` | ME-GI 연료가스 온도를 45 → 55 °C로 올려도 HP 기화기와 HP 펌프가 부하별로 정격 안에 드나? | 2건 / 11회 (6회 수렴, 5회 실패) | 45 °C, 100% MCR에서 E-201 열부하 1,437.39 kW(정격 1,600 kW의 89.8 %). 55 °C는 계산하지 못해 판단 보류 |
| 4 | `fpso_teg_dehydration.hsc` | 입구 가스가 뜨겁고 TEG 순환량을 줄이면 건조 가스 수분 84 ppmv 기준을 지키나? | 2건 / 23회 (23회 수렴) | 입구 30 °C에서는 전 순환량이 기준 이내(65.1~65.6 ppmv), 35 °C부터는 전부 초과(86.1~86.4 ppmv). 순환량 25 % 감소는 65.6 → 65.2 ppmv |
| 5 | `fpso_gas_compression.hsc` | 수반가스량이 늘면 압축기 구동기(각 4,500 kW)와 냉각기(각 9,000 kW) 한계 안에서 돌 수 있나? | 2건 / 9회 (8회 수렴, 1회 실패) | 냉각기 출구 35 °C에서 설계의 105 %까지는 한계 안, 110 %에서 K-100 4,569 kW와 E-101 9,144 kW가 한계 초과. 40 °C 이상은 계산하지 못함 |
| 6 | `fpso_dewpoint_control.hsc` | 하절기 칠러 가용 열부하 1,400 kW 안에서 칠러 출구 온도를 어디까지 올려야 하나? | 2건 / 38회 (38회 수렴) | 현재 -15 °C는 설계 유량에서 1,569.8 kW로 한계 초과. -10 °C로 올리면 1,169.8 kW. 단, 교환기 열수지가 287.4 kW 어긋나 보정하면 결론이 달라짐 |
| 7 | `fpso_fuel_gas_conditioning.hsc` | 예열기 E-400을 우회해 예열 없이 가스터빈 연료가스를 공급할 수 있나? | 3건 / 30회 (30회 수렴) | 예열 없이는 KO 드럼 액이 688 kg/h(한계 300 kg/h). 검토한 16개 조합 모두 한계 초과(563~2,330 kg/h) |
| 8 | `ccs_co2_compression.hsc` | 겨울에 E-503 출구가 20 °C까지 내려가도 액체 CO2 없이 압축기 한계 안에서 운전되나? | 2건 + 변경 시험 사본 1회 / 29회 (29회 수렴) | E-503 출구 20 °C에서 V-503 액량 0, 이슬점 여유 10.52 °C(요구 10 °C). 만족 범위는 E-503 출구 20~35 °C, CO2 100~130 t/h. 권고 설정값 25 °C |
| 9 | `fsru_regas_recondenser.hsc` | 야간 저송출(100 t/h)과 STS 중 BOG 12 t/h에서 재응축기 벤트 없이 운전되나? 압력을 1,000 kPa로 올리면 나아지나? | 2건 + 변경 시험 사본 1회 / 65회 (65회 수렴) | 64회 모두 벤트 0. 실제 제약은 BOG 12 t/h에서 K-601 742.9 kW(정격 700 kW). 1,000 kPa에서는 10 t/h부터 정격 초과라 800 kPa 유지 권고 |
| 10 | `saf_hp_lp_flash_stabilization_dyn.hsc` | SAF(HEFA/FT C8–C14) 2단 플래시 공정을 말로 생성해 Dynamics 사본으로 변환하고 밸브·액위 스텝 과도응답까지 끝까지 돌릴 수 있나? | 신규 케이스 + Dynamics 준비 + 300초 동적 모사 (전 단계 PASS) | 정상상태 SAF 액상 회수율 97.0 wt%(77,317.7 kg/h). 300초 Dynamics에서 VLV-100 개도 스텝(30초, 60 %)은 즉시 안정, LIC-V-100 설정값 스텝(150초, 50→55 %)은 오버슈트 없이 V-100 액위 54.0 %까지 매끄럽게 상승 |
| 11 | `guyana_deepwater_fpso_production.hsc` | 공개 자료(Liza Unity급: 원유 220,000 bopd, 가스 400 MMscfd, 수심 약 1,700 m, 12인치 생산 라인 6개)로 심해 FPSO 전체 공정을 말로 만들고, 아이콘 129개짜리 PFD를 정리할 수 있나? | 신규 케이스 1건(사본 수렴) + 흐름도 정리 1회 | 유닛 42개, 물질 스트림 59개, 에너지 스트림 28개로 수렴. 안정화 원유 733.0 t/h(45 °C, 4 bar), 생산수 70.1 t/h. 흐름도 정리가 아이콘 129개를 27열로 옮겨 `_v2.hsc`로 저장했고 HYSYS PID는 그대로. 단, 라이저 고도(+1,700 m)와 TEE-100 분배(4/96)는 풀이에 반영되지 않았음 |

### 케이스별 HYSYS PFD

| # | HYSYS PFD와 플로시트 설명 |
|---|---|
| 1 | <a href="assets/cases/lng_bunkering_demo.png"><img src="assets/cases/lng_bunkering_demo.png" width="460" alt="Aspen HYSYS V11 PFD of lng_bunkering_demo.hsc"></a><br>**LNG 벙커링선: 탱크압과 BOG 계통** (`lng_bunkering_demo.hsc`)<br>유닛은 5개예요: P-100 펌프, VLV-100 밸브, V-100 플래시 드럼, K-100 압축기, E-100 쿨러. BOG 기준값은 101.325 kPa, 25 °C, 100 kgmole/h(2,955.6 kg/h)예요. K-100 토출은 600 kPa, 152.4 °C이고, E-100 출구는 580 kPa, -40 °C예요. 기준 동력은 K-100 188.1 kW, E-100 열부하 338.8 kW예요. |
| 2 | <a href="assets/cases/lng_terminal_pts_bunkering.png"><img src="assets/cases/lng_terminal_pts_bunkering.png" width="860" alt="Aspen HYSYS V11 PFD of lng_terminal_pts_bunkering.hsc"></a><br>**LNG 터미널 PTS 벙커링 2,000 m³/h** (`lng_terminal_pts_bunkering.hsc`)<br>저장탱크 → 인탱크 펌프 P-101 → 부두 배관 입열 E-101 → 선측 매니폴드 → 연료탱크 충전(VLV-101, V-101) → 증기 회수(MIX-101, E-102) → 저장탱크 BOG와 합류(MIX-102) → BOG 압축기 K-101 → 재액화기 구성이에요. 기준(1,500 m³/h)에서 벙커링은 675,000 kg/h(선측 1,506 m³/h), 선측 탱크 121 kPa, 매니폴드 LNG -161.4 °C예요. K-101 흡입은 6,400 kg/h(저장탱크 BOG 4,000 + 선측 증기 2,400), -135.3 °C, 108 kPa → 900 kPa, 452 kW예요. 설비 자료: K-101 정격 8,000 kg/h(흡입 108 kPa 기준), 모터 600 kW. 부두 배관 입열은 평소 약 95 kW인데 처음 30분은 몇 배 클 수 있어요. |
| 3 | <a href="assets/cases/megi_fgss.png"><img src="assets/cases/megi_fgss.png" width="860" alt="Aspen HYSYS V11 PFD of megi_fgss.hsc"></a><br>**ME-GI 연료가스 공급(FGSS)** (`megi_fgss.hsc`)<br>연료탱크 LNG → LP 펌프 P-201 → HP 펌프 P-202(300 bar) → HP 기화기 E-201(글리콜수 가열) → ME-GI, 그리고 연료탱크 BOG → LP BOG 압축기 K-201 → BOG 가열기 E-202 → 발전기관/GCU 구성이에요. 100% MCR 기준 연료는 8,400 kg/h이고 FG to ME-GI는 45.0 °C, 29,700 kPa예요. 설비 사양: P-202 2기(1기 예비) 대당 모터 300 kW, 최소 안정 유량 2,000 kg/h, E-201 정격 1,600 kW, K-201 정격 700 kg/h. |
| 4 | <a href="assets/cases/fpso_teg_dehydration.png"><img src="assets/cases/fpso_teg_dehydration.png" width="300" alt="Aspen HYSYS V11 PFD of fpso_teg_dehydration.hsc"></a><br>**TEG 탈수 흡수탑** (`fpso_teg_dehydration.hsc`)<br>습가스(Gas, 5,000 kPa)가 탑 하부로, 린 TEG(LeanOil)가 상부로 들어가고, 건조 가스(OffGas)와 리치 TEG(RichOil)가 나와요. 설계 케이스에서 처리량은 5,000 kgmole/h(약 100.2 MMSCFD), 입구 가스 30.0 °C, 습가스 수분 1,000 ppmv예요. 린 TEG는 40.0 kgmole/h, 40.0 °C(TEG 0.9223, H2O 0.0777 몰분율)이고, 설계 건조 가스 수분은 65.6 ppmv예요. |
| 5 | <a href="assets/cases/fpso_gas_compression.png"><img src="assets/cases/fpso_gas_compression.png" width="860" alt="Aspen HYSYS V11 PFD of fpso_gas_compression.hsc"></a><br>**FPSO 수반가스 압축** (`fpso_gas_compression.hsc`)<br>1단 분리기 수반가스(900 kPa) → 흡입 스크러버 V-100 → 1단 압축기 K-100 → 중간냉각기 E-100 → V-101 → 2단 압축기 K-101 → 후냉각기 E-101 → V-102 → 수출가스 구성이고, V-101·V-102 응축액은 합쳐서(MIX-101) 감압(VLV-100) 후 흡입 측으로 돌아가는 재순환(RCY-1)이 있어요. 설계 조건은 냉각기 출구 35 °C, 수반가스 3,000 kgmole/h예요. 설비 자료: K-100, K-101 구동기 각 4,500 kW, E-100, E-101 정격 각 9,000 kW. |
| 6 | <a href="assets/cases/fpso_dewpoint_control.png"><img src="assets/cases/fpso_dewpoint_control.png" width="860" alt="Aspen HYSYS V11 PFD of fpso_dewpoint_control.hsc"></a><br>**FPSO 탄화수소 이슬점 제어** (`fpso_dewpoint_control.hsc`)<br>압축된 수반가스(7,000 kPa, 35 °C) → 가스-가스 교환기 냉측(E-300) → 프로판 칠러(E-301, 출구 -15 °C) → 저온 분리기(LTS, V-300). LTS 가스는 온측 교환기(E-302)에서 28 °C로 데워져 판매가스로 나가고, LTS 응축액(NGL)은 VLV-300으로 2,000 kPa까지 감압해 V-301에서 플래시해요. 설계 유량 2,800 kgmole/h에서 E-301 열부하는 1,569.8 kW, 판매가스는 2,176.8 kgmole/h(43.62 MMSCFD), NGL 제품은 14,310 kg/h(25.69 m³/h)예요. 설비 자료: E-301 정격 1,800 kW(하절기 가용 1,400 kW), 냉동 사이클 COP는 -15 °C에서 2.4, -5 °C에서 3.1로 가정, NGL 펌프 설계 20 m³/h. |
| 7 | <a href="assets/cases/fpso_fuel_gas_conditioning.png"><img src="assets/cases/fpso_fuel_gas_conditioning.png" width="860" alt="Aspen HYSYS V11 PFD of fpso_fuel_gas_conditioning.hsc"></a><br>**예열기 우회 시 연료가스 조절** (`fpso_fuel_gas_conditioning.hsc`)<br>노점 조절 전 고압 가스(7,000 kPa, 35 °C, 1,100 kgmole/h)를 온수 예열기 E-400(출구 70 °C) → 압력조절밸브 PCV-400(2,800 kPa) → 연료가스 KO 드럼 V-400 → 전기 과열기 E-401(출구 60 °C) → 가스터빈 3기로 보내요. 현재 PCV-400 출구는 47.8 °C(기상분율 1.0), V-400 액량 0 kg/h, E-401 열부하 196.0 kW예요. 설비 자료: E-401 정격 450 kW(출구 최대 90 °C), V-400 액 처리 용량 300 kg/h, 터빈 연료 요구량 합계 약 1,100 kgmole/h(900~1,200). |
| 8 | <a href="assets/cases/ccs_co2_compression.png"><img src="assets/cases/ccs_co2_compression.png" width="860" alt="Aspen HYSYS V11 PFD of ccs_co2_compression.hsc"></a><br>**겨울철 CCS CO2 압축** (`ccs_co2_compression.hsc`)<br>포집 CO2(150 kPa, 40 °C, 125 t/h, CO2 95.5 %에 N2·메탄·에탄 불순물)를 K-501~K-504로 4단 압축하고, 단마다 해수 냉각기(E-501~E-504)와 KO 드럼(V-501~V-503)을 거쳐 15,000 kPa 밀도상(dense phase)으로 보내요. 설계 조건은 E-503 출구 30 °C이고, 4단 흡입은 4,720 kPa, 30.0 °C예요. 설비 조건: 각 단 흡입 가스는 이슬점보다 10 °C 이상 과열, V-503은 액체 CO2 처리 설계 없음, K-504 전동기 3,000 kW, 4단 합계 전력 한계 14,000 kW. |
| 9 | <a href="assets/cases/fsru_regas_recondenser.png"><img src="assets/cases/fsru_regas_recondenser.png" width="860" alt="Aspen HYSYS V11 PFD of fsru_regas_recondenser.hsc"></a><br>**FSRU 재기화: 야간 저송출과 STS** (`fsru_regas_recondenser.hsc`)<br>화물창 LNG 400 t/h(120 kPa, -161.2 °C) → 부스터 펌프 P-601 → 800 kPa. 화물창 BOG 9 t/h(120 kPa, -130 °C, N₂ 14 mol%) → 압축기 K-601 → 800 kPa. 둘을 재응축기(MIX-601 + V-601)에서 섞은 뒤 고압 펌프 P-602로 9,500 kPa, 해수 기화기 E-601에서 5 °C로 송출해요. 기준값: 송출 409 t/h, 벤트 0 kg/h, P-601 238.4 kW, P-602 2,956.1 kW, K-601 557.2 kW, E-601 75,946.5 kW. 설비 정격: P-601 400 kW, P-602 3,500 kW, K-601 700 kW, E-601 90 MW. |
| 10 | <a href="assets/cases/saf_hp_lp_flash_dynamics.png"><img src="assets/cases/saf_hp_lp_flash_dynamics.png" width="860" alt="saf_hp_lp_flash_stabilization_dyn.hsc 300초 Aspen HYSYS Dynamics 과도응답 플롯"></a><br>**SAF 2단 플래시 안정화 (정상상태 + 300초 Dynamics)** (`saf_hp_lp_flash_stabilization_dyn.hsc`)<br>v0.10.54에서 자연어로 생성한 Peng-Robinson 기반 SAF 수소처리 유출물(`SAF_Feed`, 50 °C, 4,500 kPa, 1,000 kgmol/h, 79,724.8 kg/h; H2/C1/C3/C6 + C8–C14 파라핀) 공정이에요. 입구 밸브 `VLV-100`(4,000 kPa) → 고압 분리기 `V-100`(`H2_Recycle_Gas` 1,918.2 kg/h + `HP_SAF_Liquid` 77,806.6 kg/h) → 감압 밸브 `VLV-101`(450 kPa) → 저압 안정화 드럼 `V-101`(`LP_Fuel_Gas` 489.0 kg/h + `LP_SAF_Liquid`) → 제품 밸브 `VLV-102`(200 kPa, `SAF_Product` 77,317.7 kg/h, 질량 회수율 97.0 wt%)로 구성돼요. `dynamics_ready=true`와 `dynamics_prepare`로 상부 가스 밸브 2기(`V-100-H2_Recycle_Gas-V`, `V-101-LP_Fuel_Gas-V`)와 자동 액위 제어기 2기(`LIC-V-100`, `LIC-V-101`)를 구성한 뒤 Aspen HYSYS Dynamics에서 300초 과도응답 시뮬레이션을 실행했어요. |
| 11 | <a href="assets/cases/guyana_fpso_production.png"><img src="assets/cases/guyana_fpso_production.png" width="860" alt="Aspen HYSYS V11 PFD of guyana_deepwater_fpso_production_v2.hsc after the flowsheet tidy: six subsea lines on the left, separation, gas compression and injection to the right"></a><br>**심해 FPSO 생산 설비, 흐름도 정리 후** (`guyana_deepwater_fpso_production.hsc`)<br>왼쪽부터 생산 라인 6개(해저 플로우라인 FL-* → 라이저 RS-*, 각 2,600 kmol/h, 160 bar, 85 °C) → 생산 헤더 MIX-100 → 입구 초크 VLV-100(21 bar) → 3상 분리기 V-100/V-101/V-102(21, 6, 1.8 bar, 사이에 가열기 E-100 80 °C, E-101 90 °C) → 원유 냉각기 E-102(45 °C) → 수출 펌프 P-100이에요. 가스는 K-100(6.2 bar) → K-101(21 bar) → K-102(70 bar, 9,917 kW)로 압축하고 단마다 40 °C 냉각과 스크러버를 거쳐, TEE-100에서 연료가스와 가스 주입(K-103 180 bar → K-104 350 bar)으로 나눠요. 아래 줄은 해수 주입 펌프 P-101/P-102(310 bar)예요. 그림은 '흐름도 아이콘 정리'로 아이콘 129개를 27열에 다시 놓은 `_v2.hsc`를 HYSYS V11에서 캡처했어요. 유닛, 연결, 값은 바뀌지 않았어요. 다만 라이저 고도 +1,700 m가 풀이에 들어가지 않아 RS-N1 압력강하가 1.1 bar뿐이고, TEE-100은 50/50으로 나뉘었고, 해수 유량은 100 kmol/h로 들어갔어요. 자세한 내용은 아래 11번 상세에 있어요. TEG 탈수(X-100)는 수렴을 위해 뺐어요. |

### 사례 상세

<details>
<summary><b>1. LNG 벙커링선: 탱크압과 BOG 계통</b> · 수급선 탱크압이 오르면 BOG 압축기 동력과 쿨러 열부하는 어떻게 바뀌나?</summary>

`lng_bunkering_demo.hsc`

**상황.** 7,500 m³급 LNG 벙커링선 기본설계 중인 엔지니어가 오후 선주 기술회의를 앞두고 있어요. 선주는 "수급선 탱크 운전압이 가정보다 높아질 수 있으니, BOG 압축기 동력과 후단 쿨러 열부하가 얼마나 늘고 현 사양으로 버티는지 근거를 달라"고 할 예정이에요. 변경안 시험, 압력 스윕, 스트림 표, 한 장짜리 메모를 요청했고, 적용 요청은 내지 말라고 했어요.

**에이전트가 한 일.** HYSYS Companion 도구를 44번 호출했어요(거절된 호출 포함): 상태·구성 읽기(`status`, `case_overview`, `problems`, `case_item` 3회, `studies_catalog`), 변경안 작성·시험(`change_request_create`, `change_request_trial` 각 1회), 스터디(`study_from_words` 2회, `study_create_and_start` 3회, `study_get` 27회), 내보내기(`export_streams` 2회, `export_study` 1회). `change_request_trial`은 값만 바꾼 미리보기라 사본을 풀지 않아서, 숫자는 사본 스터디에서 얻었어요.
- 스터디 1: BOG 압력 101.325~401.325 kPa를 5단계로 스윕, 기준 런 포함 6회, 6회 모두 수렴.
- 스터디 2: BOG 200 kPa 변경안 검증(매트릭스), 1회, 수렴. 200 kPa는 선주가 준 값이 아니라 에이전트가 정한 시험값이에요.
- 내보낸 파일: 스트림 표(xlsx), 스터디 결과(xlsx).
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.** 가정: 압축기 흡입압 = 수급선 탱크 증기 귀환압, 배관 손실 무시, BOG 유량·온도와 토출압 600 kPa 고정.

| BOG 압력 (kPa) | K-100 동력 (kW) | E-100 열부하 (kW) | K-100 토출온도 (°C) | BOG 유량 (kg/h) |
|---|---|---|---|---|
| 101.3 (기준) | 188.1 | 338.8 | 152.4 | 2,955.6 |
| 176.3 | 123.3 (-34.5 %) | 273.2 (-19.4 %) | 112.0 | 2,955.6 |
| 200.0 (변경안) | 109.3 (-41.9 %) | 258.9 (-23.6 %) | 102.8 | 2,955.6 |
| 251.3 | 84.7 (-55.0 %) | 233.8 (-31.0 %) | 86.4 | 2,955.6 |
| 326.3 | 57.8 (-69.3 %) | 206.0 (-39.2 %) | 67.8 | 2,955.6 |
| 401.3 | 37.4 (-80.1 %) | 184.7 (-45.5 %) | 53.2 | 2,955.6 |

**해석.** 이 모델에서는 흡입압이 오르면 압축비가 줄어서 동력과 쿨러 열부하가 함께 줄어요. 200 kPa에서 동력은 78.8 kW, 열부하는 79.9 kW 줄어서, 줄어든 압축열이 그대로 쿨러 부하에서 빠지는 구조예요. BOG 유량이 같다면 탱크압 상승은 K-100과 E-100의 설계 지배 조건이 되지 않아요. 하지만 BOG 유량이 입력 고정값이고, 공급 조성이 임시값(C1/C2/C3/N2 각 25 mol%)이며, Terminal_LNG가 액체가 아니라 기체로 들어가 있어서(펌프 동력 809.9 kW, 출구 458 °C) 이 결과만으로 "현 사양으로 충분하다"고 말하기는 어려워요. 선주의 탱크압 범위와 귀환 유량, 실제 조성, K-100 정격과 효율을 받아서 다시 계산해야 해요.

</details>

<details>
<summary><b>2. LNG 터미널 PTS 벙커링 2,000 m³/h</b> · 벙커링 속도를 1,500에서 2,000 m³/h로 올려도 BOG 압축기 K-101이 버티나?</summary>

`lng_terminal_pts_bunkering.hsc`

**상황.** LNG 인수기지 공정기술팀 엔지니어가 다음 달 첫 파이프-투-쉽(PTS) 벙커링을 준비하고 있어요. 대상은 15,000 TEU급 LNG 추진 컨테이너선(연료탱크 12,000 m³)이에요. 선사는 체류 시간을 줄이려고 속도를 1,500 → 2,000 m³/h로 올리고 싶고, 연료탱크 압력이 50 kPag(약 151 kPa)에 닿으면 벙커링을 멈춰요. 엔지니어는 K-101 부하와 선측 증기 발생을 숫자로 보고, 속도·탱크 압력·부두 배관 입열 중 중요한 변수를 스터디로 골라 달라고 했어요.

**에이전트가 한 일.** 도구를 29번 호출했어요(거절된 호출 포함): 읽기(`status` 2회, `case_overview`, `problems`, `case_item` 3회, `studies_catalog`), 변경안(`change_request_create`, `change_request_trial` 각 1회), 스터디(`study_from_words` 2회, `study_create_and_start` 4회, `study_get` 8회, `study_cancel` 1회), 내보내기(`export_streams` 2회, `export_study` 2회). 변경안은 벙커링 유량과 선측 밀림 증기를 4/3배로 함께 키웠고, `change_request_trial`은 미리보기만 돌려줘서 숫자는 스터디에서 얻었어요.
- 스터디 4건을 시작했어요. 첫 건(감시 항목을 읽지 못해 2회 실패)과 둘째 건(취소 후 다시 만듦)은 버렸어요.
- 결과 스터디 A: 벙커링 속도 × 부두 배관 입열 × 선측 탱크 압력 매트릭스, 기준 포함 14회 중 11회 수렴. 탱크 압력(141, 151 kPa)을 바꾼 3회는 쓰기 오류로 실패했어요.
- 결과 스터디 B: 플래시 시작점 확인(속도 × 입열), 5회 모두 수렴.
- 내보낸 파일: 기준 스트림 표(xlsx), 스터디 결과 2건(xlsx).
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.** 선측 밀림 증기는 벙커링 속도에 비례하도록 반영했어요.

| 경우 | 부두 배관 입열 | 선측 플래시 (kg/h) | K-101 흡입 (kg/h) | K-101 동력 (kW) | 정격 대비 (유량 / 동력) |
|---|---|---|---|---|---|
| 1,500 m³/h (기준) | 95 kW | 0 | 6,400 | 452 | 80 % / 75 % |
| 1,750 m³/h | 95 kW | 0 | 6,800 | 482 | 85 % / 80 % |
| 2,000 m³/h (요청안) | 95 kW | 0 | 7,200 | 511 | 90 % / 85 % |
| 2,000 m³/h | 285~665 kW (3~7배) | 0 | 7,200 | 511 | 90 % / 85 % |
| 2,000 m³/h | 950 kW (10배) | 1,343 | 8,543 | 586 | 107 % / 98 % |
| 1,500 m³/h | 665 kW (7배) | 704 | 7,104 | 491 | 89 % / 82 % |
| 1,500 m³/h | 950 kW (10배) | 2,525 | 8,925 | 592 | 112 % / 99 % |
| 1,000 m³/h | 475 kW (5배) | 671 | 6,271 | 430 | 78 % / 72 % |

**해석.** 정상 냉각 상태(입열 95 kW)에서는 2,000 m³/h도 K-101 정격 안이에요(유량 90 %, 동력 85 %, 여유 800 kg/h). 입열이 평소의 약 7배(665 kW)여도 2,000 m³/h는 플래시 0이었지만, 10배(950 kW)에서는 1,500·2,000 m³/h 모두 정격 유량 8,000 kg/h를 넘었어요. 같은 입열이면 저속일수록 kg당 가열이 커져 플래시가 먼저 생기므로, 첫 30분의 실제 입열이 판단의 핵심이에요. 메모는 매니폴드 LNG -160.7 °C 이하, K-101 흡입 7,600 kg/h 이하를 조건으로 한 2,000 m³/h 조건부 수용과 1,000 → 1,500 m³/h 단계 램프업을 제안했어요. 한계도 있어요. 탱크 압력을 121 kPa로 고정해서 압력 상승 속도는 계산 범위 밖이고, K-101 효율값이 읽히지 않아 511 kW를 모터 600 kW와 비교하려면 기계·모터 손실을 더해야 해요.

</details>

<details>
<summary><b>3. ME-GI 연료가스 공급(FGSS)</b> · ME-GI 연료가스 온도를 45 °C에서 55 °C로 올려도 HP 기화기와 HP 펌프가 부하별로 정격 안에 드나?</summary>

`megi_fgss.hsc`

**상황.** ME-GI 주기관을 단 15,000 TEU급 LNG 추진 컨테이너선의 FGSS를 맡은 엔지니어예요. 엔진메이커는 ME-GI 입구 연료가스 온도를 45 → 55 °C로 올려 달라고 하고, 선주는 저부하(25~50% MCR) 장시간 운전에서도 HP 펌프와 기화기가 정격 안에서 도는지 근거를 요구해요. 55 °C 변경안 시험, 부하 25·50·75·100% MCR 스터디, 버전 기록 확인, 스트림 표와 HTML 보고서를 요청했어요.

**에이전트가 한 일.** 도구를 28번 호출했어요(거절된 호출 포함): 읽기(`status`, `case_overview`, `problems`, `versions_list` 2회, `case_item` 3회, `studies_catalog`), 변경안(`change_request_create`, `change_request_trial` 각 1회), 스터디(`study_from_words` 2회, `study_create_and_start` 4회, `study_get` 6회), 내보내기(`export_streams` 2회, `export_report` 2회, `export_study` 1회).
- 스터디 1: 연료 유량을 MCR에 비례해 25·50·75·100%로 바꾼 스윕(45 °C), 기준 포함 5회, 5회 모두 수렴.
- 스터디 2: 55 °C를 찾으려고 E-201 열부하를 바꿔 본 탐색, 6회 중 1회 수렴, 5회는 쓰기 오류로 실패.
- 55 °C 변경안은 `change_request_trial`이 미리보기만 돌려줬고, 스터디에서는 ME-GI 입구 온도를 바꿀 수 없다는 이유로 거절됐어요. 그래서 55 °C 열부하는 계산하지 못했어요.
- 내보낸 파일: 스트림 표(xlsx), 케이스 보고서(html), 부하 스터디 결과(xlsx). 도구 문제 9건은 메모에 그대로 적었어요.
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.** 45 °C 기준, 연료 유량을 MCR에 비례해 바꾼 사본 스터디예요.

| 부하 | 연료 유량 (kg/h) | P-202 동력 (kW) (모터 300 kW 대비) | E-201 열부하 (kW) (정격 1,600 kW 대비) | 최소 유량 2,000 kg/h 대비 |
|---|---|---|---|---|
| 25% MCR | 2,100 | 55.14 (18.4 %) | 359.35 (22.5 %) | +100 kg/h (5 %) |
| 50% MCR | 4,200 | 110.29 (36.8 %) | 718.70 (44.9 %) | 2.1배 |
| 75% MCR | 6,300 | 165.43 (55.1 %) | 1,078.05 (67.4 %) | 3.15배 |
| 100% MCR | 8,400 | 220.58 (73.5 %) | 1,437.39 (89.8 %) | 4.2배 |
| 100% MCR, 55 °C | 8,400 | 계산 못함 | 계산 못함 (판단 보류) | - |

**해석.** 45 °C에서는 전 부하에서 P-202가 모터 300 kW 안에 있고, 동력과 열부하는 유량에 정비례해요. 문제는 E-201이에요. 100% MCR에서 이미 정격의 89.8 %를 쓰고 있어서, 55 °C로 올렸을 때 남은 162.6 kW(10.2 %) 안에 들어오는지가 핵심인데 이번에는 계산하지 못했어요. 25% MCR의 연료 유량 2,100 kg/h는 P-202 최소 안정 유량보다 100 kg/h(5 %)만 많아서, 그 아래로 내려가는 구간(비례 기준 약 23.8% MCR 이하)에는 최소 유량 재순환이나 운전 방안이 필요해요. 55 °C를 HYSYS에서 직접 풀어 확인하고, 100% MCR에서 1,600 kW를 넘으면 기화기 정격이나 글리콜수 조건을 검토하라는 것이 메모의 다음 단계예요. P-202 효율을 70 %로 고정했고 K-201 효율값이 읽히지 않았다는 한계도 있어요.

</details>

<details>
<summary><b>4. TEG 탈수 흡수탑</b> · 입구 가스가 뜨겁고 TEG 순환량을 줄이면 건조 가스 수분 84 ppmv 기준을 지키나?</summary>

`fpso_teg_dehydration.hsc`

**상황.** FPSO 상부 공정설계 엔지니어가 TEG 탈수 접촉탑(T-100)을 검토해요. 해수 냉각기 오염으로 입구 가스가 30 °C에서 38~40 °C까지 오르는 날이 있고, 운영팀은 재생기 연료가스를 줄이려고 TEG 순환량을 20~30 % 줄이자고 해요. 설계 기준은 건조 가스 수분 84 ppmv(약 4 lb/MMSCF) 이하이고, 이번에는 접촉탑만 봐요(재생기는 범위 밖).

**에이전트가 한 일.** 도구를 23번 호출했어요(거절된 호출 포함): 읽기(`status`, `case_overview`, `case_item` 2회, `problems`, `studies_catalog`), 동적 해석 준비 상태 확인(`dynamics_readiness` 1회, 확인만 하고 실행은 하지 않음), 변경안(`change_request_create` 2회, `change_request_trial` 1회), 스터디(`study_from_words` 2회, `study_create_and_start` 2회, `study_get` 5회), 내보내기(`export_streams` 2회, `export_study` 2회). `change_request_trial`은 미리보기만 돌려줘서 25 % 감소안의 수분 값은 스터디로 구했어요.
- 시험 스터디: 감시 항목 확인용 2회, 2회 모두 수렴.
- 본 스터디: 입구 가스 온도 30·35·38·40 °C × 린 TEG 28·30·32·36·40 kgmole/h(설계의 70~100 %) 매트릭스, 기준 포함 21회, 21회 모두 수렴.
- 동적 해석 준비 상태: 도구 판정은 "준비 불가"예요(탑 설비를 아직 지원하지 않음).
- 내보낸 파일: 스트림 표(xlsx), 스터디 결과(xlsx, csv).
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.** 건조 가스(OffGas) 수분, ppmv(= H2O 몰분율 x 10^6). 별표(*)는 기준 84 ppmv를 넘은 값이에요.

| 입구 가스 온도 | 28 kgmole/h (70 %) | 30 (75 %) | 32 (80 %) | 36 (90 %) | 40 (100 %, 설계) |
|---|---|---|---|---|---|
| 30 °C | 65.1 | 65.2 | 65.2 | 65.4 | 65.6 |
| 35 °C | 86.1* | 86.2* | 86.2* | 86.3* | 86.4* |
| 38 °C | 101.4* | 101.4* | 101.4* | 101.4* | 101.5* |
| 40 °C | 112.8* | 112.8* | 112.8* | 112.8* | 112.7* |

TEG 25 % 감소안(40 → 30 kgmole/h, 입구 30 °C): 건조 가스 수분 65.6 → 65.2 ppmv, 리치 TEG 유량 46.06 → 35.72 kgmole/h.

**해석.** 수분 기준을 좌우하는 변수는 TEG 순환량이 아니라 입구 가스 온도예요. 30 °C에서는 모든 순환량이 기준 이내이고, 35 °C부터는 모든 순환량이 기준을 넘어요. 경계는 30~35 °C 사이에 있어요. 같은 온도에서 순환량 70~100 % 사이의 차이는 0.5 ppmv 이내라서, 25 % 감소는 입구 30 °C에서만 모델상 기준을 지키고, 38~40 °C인 날에는 순환량을 되돌려도 해결되지 않아요. 메모는 입구 온도를 30 °C 부근으로 유지하는 일을 우선하고, 순환량 감소는 입구 30 °C에서만 단계적으로 시험하라고 권고했어요. 한계도 분명해요. 모든 계산이 습가스 수분을 1,000 ppmv로 고정했고(실제로는 온도가 오르면 포화 수분이 늘어요), 도구가 T-100의 단수와 사양을 읽지 못했어요.

</details>

<details>
<summary><b>5. FPSO 수반가스 압축</b> · 수반가스량이 늘면 압축기 구동기와 냉각기 한계 안에서 돌 수 있나?</summary>

`fpso_gas_compression.hsc`

**상황.** FPSO 상부 공정 엔지니어가 수반가스 압축 계통을 검토해요. 우기에 해수 온도가 올라 냉각기 출구가 설계 35 °C를 못 지키고 40~45 °C까지 올라가고, 가스가 무거워져 압축기 부하가 커졌다는 의심도 있어요. 냉각기 출구 40 °C 변경안과, 냉각기 출구 30~45 °C × 수반가스 유량 80~110 % 스터디를 요청했어요.

**에이전트가 한 일.** 도구를 23번 호출했어요(거절된 호출 포함): 읽기(`status`, `case_overview`, `problems`, `studies_catalog`), 변경안(`change_request_create`, `change_request_trial` 각 1회), 스터디(`study_from_words` 3회, `study_create_and_start` 3회, `study_get` 6회), 내보내기(`export_streams` 2회, `export_report` 2회, `export_study` 1회).
- 스터디 1: 수반가스 유량 2,400~3,300 kgmole/h(설계의 80~110 %), 냉각기 출구 35 °C 고정, 기준 포함 8회, 8회 모두 수렴.
- 스터디 2: 냉각기 열부하를 직접 넣어 보는 탐색, 1회, 쓰기 오류로 실패.
- 냉각기 출구 온도는 변경안 도구는 받아들였지만 스터디에서는 바꿀 수 없다고 거절돼서, 40 °C 변경안과 30~45 °C 축은 계산하지 못했어요. `change_request_trial`도 미리보기만 돌려줬어요.
- 내보낸 파일: 스트림 표(xlsx), 유량 스터디 결과(xlsx), 케이스 보고서(html). 도구 문제 8건은 메모에 적었어요.
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.** 냉각기 출구 35 °C 고정, 사본 스터디예요. 괄호는 구동기 4,500 kW, 냉각기 정격 9,000 kW 대비 비율이에요. 굵게 표시한 값이 한계를 넘은 값이에요.

| 수반가스 (kgmole/h, 설계 대비) | K-100 (kW) | K-101 (kW) | E-101 (kW) | 수출가스 (kg/h) | 재순환 (kg/h) |
|---|---|---|---|---|---|
| 2,400 (80 %) | 3,322 (73.8 %) | 2,950 (65.6 %) | 6,646 (73.8 %) | 57,709 | 32,749 |
| 2,550 (85 %) | 3,530 (78.4 %) | 3,135 (69.7 %) | 7,062 (78.5 %) | 61,322 | 34,786 |
| 2,700 (90 %) | 3,737 (83.0 %) | 3,319 (73.7 %) | 7,476 (83.1 %) | 64,917 | 36,853 |
| 2,850 (95 %) | 3,944 (87.6 %) | 3,502 (77.8 %) | 7,889 (87.7 %) | 68,509 | 38,923 |
| 3,000 (100 %) | 4,153 (92.3 %) | 3,689 (82.0 %) | 8,311 (92.3 %) | 72,159 | 40,904 |
| 3,150 (105 %) | 4,362 (96.9 %) | 3,875 (86.1 %) | 8,731 (97.0 %) | 75,802 | 42,890 |
| 3,300 (110 %) | **4,569 (101.5 %)** | 4,059 (90.2 %) | **9,144 (101.6 %)** | 79,392 | 44,961 |

**해석.** 냉각 조건이 설계(35 °C)일 때는 설계의 105 %까지 두 구동기와 두 냉각기가 모두 한계 안이고, 110 %에서는 K-100과 E-101이 함께 한계를 넘어요. 보간하면 두 한계 모두 설계의 약 108 %(약 3,250 kgmole/h) 근처에서 걸려요(참고용 보간값). 설계 조건에서도 K-100과 E-101의 여유가 약 8 %뿐이라, 우기에 냉각기 출구가 40~45 °C로 오르면 설계 유량에서도 한계에 닿을 수 있어요. 메모는 고온기 처리량을 당분간 설계의 105 % 이하로 운영하고, 재순환이 K-100 부하의 약 3분의 1을 차지하므로 V-102 고압 응축액을 1단 흡입으로 돌리지 않고 별도 처리하는 방안을 사본에서 검토하라고 권고했어요. 가장 큰 한계는 냉각기 출구 온도를 바꾸는 계산을 못 해서 우기 조건의 운전 가능 범위를 정할 수 없다는 점이고, 압축기 효율과 최근 가스 분석값도 필요해요.

</details>

<details>
<summary><b>6. FPSO 탄화수소 이슬점 제어</b> · 하절기 칠러 가용 열부하 1,400 kW 안에서 칠러 출구 온도를 어디까지 올려야 하나?</summary>

`fpso_dewpoint_control.hsc`

**상황.** FPSO 가스 처리 엔지니어가 수출가스 탄화수소 노점 조절(HCDP) 계통을 검토해요. 판매가스 계약은 수송 압력에서 탄화수소 노점 0 °C 이하예요. 칠러 출구 온도가 낮을수록 노점은 안전하지만 프로판 냉동 압축기 동력이 늘어요. 하절기에는 칠러 가용 열부하가 1,400 kW로 제한되고, 수반가스 유량이 설계(2,800 kgmole/h)보다 10 % 늘 수 있다는 예측이 있어요. 칠러 출구를 -10 °C로 올리는 변경안과, 칠러 출구 -20~-5 °C × 유량 90~110 % 스터디를 요청했어요.

**에이전트가 한 일.** 도구를 29번 호출했어요(거절된 호출 포함): 읽기(`status` 2회, `case_overview`, `problems`, `case_item`, `studies_catalog`), 변경안(`change_request_create`, `change_request_trial` 각 1회), 스터디(`study_from_words` 2회, `study_create_and_start` 2회, `study_get` 10회), 내보내기(`export_streams` 3회, `export_report` 2회, `export_study` 2회). `change_request_trial`은 미리보기만 돌려줘서(`solved: false`) 도구 안내대로 변경안을 스터디로 돌렸어요.
- 스터디 1: -10 °C 변경안 시험, 기준 포함 2회, 2회 모두 수렴.
- 스터디 2: 칠러 출구 -20, -17.5, -15, -12.5, -10, -7.5, -5 °C × 수반가스 2,520~3,080 kgmole/h(설계의 90~110 %) 매트릭스, 기준 포함 36회, 36회 모두 수렴.
- 내보낸 파일: 스트림 표(xlsx), 두 스터디 결과(xlsx), 케이스 보고서(html).
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.** 설계 유량에서 칠러 출구 -15 → -10 °C 변경안이에요. -10 °C의 COP는 자료에 없어서 2.4와 3.1을 양끝으로 둔 범위로 적었어요.

| 항목 | -15 °C (현재) | -10 °C (변경안) | 변화 |
|---|---|---|---|
| E-301 칠러 열부하 | 1,569.8 kW | 1,169.8 kW | -400.0 kW (-25.5 %) |
| 압축기 동력 (COP 환산) | 654 kW (COP 2.4) | 377~487 kW (COP 3.1~2.4) | 감소 |
| E-302 온측 열부하 | 1,545.8 kW | 1,450.9 kW | -94.9 kW |
| 판매가스 유량 | 2,176.8 kgmole/h (43.62 MMSCFD) | 2,286.5 kgmole/h (45.82 MMSCFD) | +109.7 kgmole/h (+5.0 %) |
| 판매가스 nC4 몰분율 | 0.0095 | 0.0114 | 무거워짐 |
| LTS 응축액 | 623.2 kgmole/h | 513.5 kgmole/h | -109.7 kgmole/h |
| NGL 제품 | 14,310 kg/h (25.69 m³/h) | 12,240 kg/h (22.04 m³/h) | -2,070 kg/h (-14.5 %) |
| NGL 제품 온도 | -40.9 °C | -34.9 °C | +6.0 °C |

스터디(모델 E-301 기준)에서 하절기 1,400 kW를 지키는 가장 낮은 칠러 출구 온도는 설계 유량(100 %)에서 약 -12.9 °C(격자점 사이 선형 보간)예요.

**해석.** 케이스 값 그대로 보면 -15 °C 설정은 하절기에 설계 유량을 처리할 수 없고(유량 90 %에서도 1,413 kW), -10 °C는 110 % 유량(1,287 kW)까지 한계 안이에요. 그런데 가스-가스 교환기 열수지가 맞지 않아요. 냉측 E-300은 1,833.2 kW를 빼는데 온측 E-302는 1,545.8 kW만 받아서 287.4 kW가 어긋나요. 메모는 E-300 + E-301 - E-302로 보정하면 설계 유량에서 -10 °C도 1,552 kW로 하절기 한계를 넘고, 하절기 한계를 지키려면 약 -7 °C까지 올려야 한다고 계산했어요. 두 판단의 차이가 커서, 교환기를 한 장치로 묶어 다시 푸는 것이 먼저예요. 노점은 이 케이스로 직접 확인할 수 없어요. 노점·상평형도 결과가 없고, 원료 조성이 부탄에서 끝나며(C5+ 없음), 계약 수송 압력 값도 주어지지 않았어요. 칠러 온도를 올리면 판매가스가 무거워지고 노점 여유가 줄어요. 노점 확인에는 확장 GC 분석, 수송 압력, 크리콘덴썸 계산, HCDP 분석기 실측값이 필요해요.

</details>

<details>
<summary><b>7. 예열기 우회 시 연료가스 조절</b> · 예열기 E-400을 우회해 예열 없이 가스터빈 연료가스를 공급할 수 있나?</summary>

`fpso_fuel_gas_conditioning.hsc`

**상황.** FPSO 유틸리티·발전 계통 엔지니어가 온수 계통 정비 때문에 연료가스 예열기(E-400)를 며칠 우회해야 해요. 가스터빈 제작사는 연료가스가 탄화수소 노점보다 28 °C 이상 과열돼야 하고 연료 노즐 앞에 액체가 생기면 안 된다고 요구해요. 정비 기간에는 겨울 해수 때문에 원료가스 온도가 25 °C까지 내려갈 수 있어요. 예열 없음 변경안, 원료가스 온도 25~35 °C × 연료 900~1,200 kgmole/h 스터디, 필요한 과열기 출구 온도를 요청했어요.

**에이전트가 한 일.** 도구를 50번 호출했어요(거절된 호출 포함): 읽기(`status`, `case_overview`, `problems`, `studies_catalog`, `case_item`), 변경안(`change_request_create`, `change_request_trial` 각 1회), 스터디(`study_create_and_start` 3회, `study_get` 33회), 내보내기(`export_streams` 2회, `export_report` 2회, `export_study` 3회). `change_request_trial`은 미리보기만 돌려줘서(`solved: false`) 수치는 스터디로 구했어요.
- 스터디 1: 예열 없음 변경 확인(E-400 출구 35 °C), 기준 포함 2회, 2회 모두 수렴.
- 스터디 2: 예열 없음, E-401 출구 60 °C에서 원료가스 25·28·31·35 °C × 연료 900·1,000·1,100·1,200 kgmole/h, 16회, 16회 모두 수렴.
- 스터디 3: E-401 출구를 노점(KO 드럼 가스 온도)에 28 °C를 더해 올림한 값으로 두고 다시 계산, 12회, 12회 모두 수렴.
- 내보낸 파일: 스트림 표(xlsx), 스터디 결과 3건(xlsx), 케이스 보고서(html).
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요. 변경 요청(cr-bf2700aa)은 시험만 한 상태로 남아 있어요.

**결과.** 예열 없음 시험(E-400 출구 = 35 °C, 1,100 kgmole/h, E-401 출구 60 °C 유지)이에요.

| 항목 | 현재 (예열 70 °C) | 예열 없음 (35 °C) | 한계 |
|---|---|---|---|
| PCV-400 출구 온도 | 47.8 °C | 8.5 °C (기상분율 0.986) | - |
| V-400 액량 | 0 kg/h | 688 kg/h (15.2 kgmole/h) | 300 kg/h |
| 가스터빈행 가스량 | 1,100 kgmole/h | 1,084.8 kgmole/h | - |
| E-401 열부하 | 196.0 kW | 791.8 kW | 450 kW |
| E-400 열부하 | 679.4 kW | 5.9 kW | - |

운전 범위 스터디(16개 조합)에서 KO 드럼 액량은 최소 563 kg/h(원료가스 35 °C, 900 kgmole/h)에서 최대 2,330 kg/h(25 °C, 1,200 kgmole/h)였고, 60 °C 출구 기준 E-401 열부하는 648~905 kW로 모든 조합이 정격 450 kW를 넘었어요. 출구를 노점 + 28 °C(31~37 °C)로 낮추면 E-401 열부하는 1,100 kgmole/h 이하에서 최대 438.3 kW로 정격 안에 들어요.

**해석.** KO 드럼이 결정 요인이에요. 검토한 원료가스 온도 25~35 °C와 연료 900~1,200 kgmole/h의 모든 조합에서 액량이 처리 용량 300 kg/h를 넘어 고액위 트립 위험이 있어서, 예열 없이 운전할 수 있는 범위를 이 스터디 안에서 찾지 못했어요. 과열기는 설정을 노점 + 28 °C로 낮추면 1,100 kgmole/h 이하에서 정격 안이지만, 그래도 KO 드럼 액 처리 대책이 따로 있어야 해요. 그래서 메모는 E-400 단순 우회는 권하지 않고, 정비 기간에 쓸 대체 열원(임시 가열 등)을 먼저 검토하라고 했어요. 한계도 있어요. 도구가 노점 물성을 주지 않아 KO 가스 온도로 노점을 대신했고, 모델 조성에 C5+와 물이 없으며, 우회를 E-400 출구 35 °C로 모델링해서 50 kPa 압력강하가 남아요.

</details>

<details>
<summary><b>8. 겨울철 CCS CO2 압축</b> · 겨울에 E-503 출구가 20 °C까지 내려가도 액체 CO2 없이 압축기 한계 안에서 운전되나?</summary>

`ccs_co2_compression.hsc`

**상황.** CCS 프로젝트 공정 엔지니어가 포집 CO2를 해저 저장소 파이프라인으로 보내는 4단 압축 계통의 겨울 운전을 검토해요. 겨울 해수가 8 °C까지 내려가면 온도 제어 밸브가 놓칠 때 E-503 출구가 15~20 °C까지 떨어질 수 있어요. 4단 흡입(약 4,700 kPa)은 CO2 임계점 근처라 너무 차가우면 V-503에 액체 CO2가 생겨 K-504 흡입에 액이 들어갈 수 있어요. E-503 출구를 20 °C로 낮춘 변경안과, E-503 출구 15~35 °C × CO2 100~140 t/h 스터디를 요청했어요.

**에이전트가 한 일.** 도구를 59번 호출했어요(거절된 호출 포함): 읽기(`status`, `case_overview`, `problems`, `studies_catalog`), 변경안(`change_request_create`, `change_request_trial` 각 1회), 스터디(`study_from_words` 1회, `study_create_and_start` 2회, `study_get` 44회), 내보내기(`export_streams` 2회, `export_report` 2회, `export_study` 2회).
- 변경 시험: `change_request_trial` 안에서 사본 계산 1회가 수렴했어요(온도·열부하·동력만 보여 줘서 같은 조건을 스터디로 다시 확인).
- 스터디 1: E-503 출구 20 °C 확인(125 t/h), 기준 포함 2회, 2회 모두 수렴.
- 스터디 2: E-503 출구 15·20·25·30·35 °C × CO2 100·110·120·130·140 t/h, 기준 포함 26회, 26회 모두 수렴(run당 약 80초, 전체 약 38분).
- 내보낸 파일: 스트림 표(xlsx), 스터디 결과 2건(xlsx), 케이스 보고서(html).
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.** E-503 출구 20 °C 변경 시험(125 t/h, 사본)이에요.

| 항목 | 30 °C (현재) | 20 °C (겨울) | 변화 |
|---|---|---|---|
| V-503 액량 | 0 kg/h | 0 kg/h | 없음 |
| 4단 흡입 온도 / 밀도 | 30 °C / 110.97 kg/m³ | 20 °C / 122.41 kg/m³ | 밀도 +10.3 % |
| 4단 흡입 이슬점 여유 | 20.52 °C | 10.52 °C | 요구 10 °C보다 0.52 °C 높음 |
| K-504 동력 | 2,582.6 kW | 2,362.7 kW | -219.9 kW |
| 4단 합계 동력 | 12,922.7 kW | 12,702.9 kW | -219.9 kW |
| E-503 / E-504 열부하 | 4,797.5 / 8,010.1 kW | 5,317.5 / 7,270.3 kW | E-503 +520 kW |
| 4단 토출 온도 | 140.2 °C | 126.3 °C | -13.9 °C |

스터디 결과, 이슬점 여유 10 °C 이상, K-504 3,000 kW 이하, 합계 14,000 kW 이하, V-503 액량 0을 모두 만족하는 범위는 E-503 출구 20~35 °C, CO2 유량 100~130 t/h였어요(격자 5 °C, 10 t/h 기준). 4단 흡입 이슬점은 9.48 °C로 유량·온도와 관계없이 같았고, V-503 액량은 26회 모두 0 kg/h였어요.

**해석.** 모델상 액체 CO2는 4단 흡입 이슬점 9.48 °C 이하에서 생기지만, 실제 하한은 제작사의 "이슬점보다 10 °C 이상 과열" 요구가 정해요. 그래서 계산 하한은 19.48 °C이고, 20 °C 운전은 여유가 0.52 °C뿐이에요. 해수 8 °C에서 TCV가 놓쳐 15~20 °C로 떨어지는 상황은 요구치를 어기는 운전이에요. 동력은 출구 온도를 낮출수록 줄지만(125 t/h에서 10 °C당 약 220 kW), 겨울철 동력 제약을 정하는 것은 온도가 아니라 유량이에요. 140 t/h에서는 모든 온도에서 합계 한계를 넘어요. 메모는 동절기 설정값 25 °C(이슬점 여유 15.5 °C), 저온 경보·인터록 20 °C 이상, CO2 유량 130 t/h 이하를 권고했어요. 한계도 있어요. 조성에 물이 없어서 V-501~V-503의 물 분리와 수화물은 이 모델로 판단할 수 없고, 물성 패키지가 보고되지 않았으며, 압축기는 단열효율 78 % 고정이고 성능곡선이 없어서 서지 여유는 반영되지 않았어요.

</details>

<details>
<summary><b>9. FSRU 재기화: 야간 저송출과 STS</b> · 송출을 줄이고 BOG가 늘어도 재응축기 벤트 없이 운전되나?</summary>

`fsru_regas_recondenser.hsc`

**상황.** FSRU 운전 엔지니어가 야간에 송출량을 100 t/h까지 낮춰야 하고, 화물 이송(STS) 중에는 BOG가 12 t/h까지 늘어요. 송출이 적고 BOG가 많으면 재응축기에서 BOG가 다 녹지 않고 V-601 벤트로 플레어에 갈 수 있는데, 상시 플레어링은 허용되지 않아요. 대책 후보는 재응축기 압력을 800 → 1,000 kPa로 올리는 것이에요. 변경안 시험, 송출량 × BOG 스터디, 압력 비교, 메모를 요청했고 적용 요청은 내지 말라고 했어요.

**에이전트가 한 일.** 상태·구성 읽기(`status`, `case_overview`, `problems`, `case_item` 2회, `studies_catalog`), 변경안 작성과 사본 풀이(`change_request_create`, `change_request_trial` 1회, 벤트·펌프 동력을 `watch`로 지정), 스터디 2건(`study_create_and_start`), 내보내기(스트림 표, 스터디 결과 2건, HTML 보고서). 스터디는 에이전트가 같은 세션에서 `study_get`으로 끝까지 기다렸어요.
- 변경안: 화물창 LNG 400 → 150 t/h, 사본에서 풀어 수렴.
- 스터디 1: 재응축기 800 kPa, LNG 100~450 t/h(50 t/h 간격) × BOG 6~12 t/h, 32회 모두 수렴.
- 스터디 2: 재응축기 1,000 kPa, 같은 격자, 32회 모두 수렴.
- 열린 케이스는 바뀌지 않았고 적용 요청도 없었어요.

**결과.**

| BOG (t/h) | 벤트 0인 최소 송출량 (800 / 1,000 kPa) | K-601 동력 (kW, 800 / 1,000 kPa) | 100 t/h에서 재응축기 입구 온도 (°C, 800 / 1,000) |
|---|---|---|---|
| 6 | 106 / 106 t/h | 371.5 / 428.0 | -148.3 / -147.6 |
| 8 | 108 / 108 t/h | 495.3 / 570.6 | -144.6 / -143.7 |
| 10 | 110 / 110 t/h | 619.1 / 713.3 | -141.0 / -140.0 |
| 12 | 112 / 112 t/h | 742.9 / 855.9 | -137.6 / -136.5 |

야간 변경안(LNG 150 t/h): 벤트 0, 송출 159 t/h, P-601 89.4 kW, P-602 1,178.7 kW, E-601 28,324.2 kW.

**해석.** 모델에서는 64회 모두 벤트가 0이라 최소 송출량이 스터디 하한(LNG 100 t/h)에 걸렸어요. 그래서 1,000 kPa의 효과는 이 범위에서 판별되지 않았어요. 오히려 실제 제약은 압축기예요. BOG 12 t/h에서 K-601이 742.9 kW로 정격 700 kW를 넘고, 1,000 kPa에서는 10 t/h부터 넘어요(713.3 kW). 메모는 재응축기를 800 kPa로 유지하고, 현장 벤트 사례로 모델을 보정한 뒤 다시 평가하라고 권했어요. 한계: V-601이 단열 평형 플래시라 접촉 효율과 열유입이 빠져 있고, 펌프·압축기 효율이 유량과 무관하게 고정이에요.

</details>

<details>
<summary><b>10. SAF 2단 플래시 안정화 (정상상태 + 300초 Dynamics)</b> · 자연어 공정 생성부터 Dynamics 사본 변환과 밸브·액위 스텝 과도응답까지</summary>

`saf_hp_lp_flash_stabilization_dyn.hsc`

**상황.** 공정 엔지니어가 Aspen HYSYS V11에서 지속가능항공유(SAF, HEFA/FT C8–C14) 2단 플래시 안정화 공정을 말로 새로 만들고, 정상상태 물질수지 확인 → Dynamics 사본 자동 변환 → 300초 제어 루프 외란 시뮬레이션까지 한 흐름으로 검증하고자 했어요.

**에이전트가 한 일.** v0.10.54 환경에서 HYSYS를 변경하는 단계마다 사용자 승인을 받아 순서대로 실행했어요.
- `new_case_from_words(dynamics_ready=True)` → 사본 풀이 48초 수렴 → `request_open_new_case`(사용자 승인) → `case_overview`로 질량수지 오차 0.00 kg/h 확인.
- `dynamics_readiness`로 9개 전 장치(`VLV-100`, `VLV-101`, `VLV-102`, 상부 가스 밸브 2기, `V-100`, `V-101`, `LIC-V-100`, `LIC-V-101`) `ready` 판정 확인.
- `dynamics_prepare`(사용자 승인)로 `saf_hp_lp_flash_stabilization_dyn.hsc` 생성(`PASS`, 압력/유량 사양 및 `LIC-V-100`/`LIC-V-101` 자동 PID 튜닝 적용·검증) → `request_open_dynamics_case`(사용자 승인).
- `request_dynamics_run`(사용자 승인)으로 300초 동적 모사 실행: `t = 30 s`에 `VLV-100` 개도 60 % 스텝, `t = 150 s`에 `LIC-V-100` 액위 설정값 50 % → 55 % 스텝을 걸고 8개 변수를 기록한 뒤 `dynamics_run_figure`로 8패널 과도응답 그래프를 생성했어요.

**결과.**

| 변수 | 초기값 (`t = 0 s`) | 최종값 (`t = 300 s`) | 동적 거동 |
|---|---:|---:|---|
| `VLV-100 Opening` | 50.0 % | 60.0 % | `t = 30 s` 스텝 직후 `V-100` 압력에 짧은 펄스만 생기고 40.00 bar로 즉시 안정 |
| `LIC-V-100 Output` | 50.0 % | ~32.0 % | `t = 150 s`에 비례 동작으로 40 %까지 급감 후 적분 동작으로 ~31.7 %(`t ≈ 270 s`) 최저점 도달 뒤 회복 시작 |
| `V-100 Level` | 50.0 % | ~54.0 % | 오버슈트 없이 목표 55 %를 향해 매끄럽게 상승 |
| `V-100 Pressure` | 40.00 bar | ~40.17 bar | 액위 상승으로 기상 공간이 압축되며 +0.17 bar 완만히 상승 |
| `V-101 Level` / `Pressure` | 50.0 % / 4.50 bar | ~47.5 % / ~4.27 bar | 고압 드럼 홀드업 축적 동안 하류 저압 드럼 액위와 압력이 완만히 하락 |
| `LIC-V-101 Output` | 50.0 % | ~38.2 % | `V-101` 액위 유지를 위해 제품 밸브를 서서히 교축 |
| `SAF_Product Mass Flow` | 77,318 kg/h | ~56,500 kg/h | 고압 드럼 액위 축적 구간 동안 일시적으로 약 27 % 감소 후 정상상태로 복귀 |

**해석.** 자연어 공정 생성부터 정상상태 물질수지(SAF 액상 회수율 97.0 wt%), 자동 Dynamics 변환, 300초 폐루프 PID 과도응답까지 한 번에 안정적으로 동작함을 확인했어요. 적용 범위 안내: 자동 `dynamics_prepare`는 현재 밸브·분리기 공정에 적용되며, 열교환기·압축기·증류탑이 포함된 공정은 수동 Dynamics 설정이 필요해요.

</details>

<details>
<summary><b>11. 심해 FPSO 생산 설비: 말로 만들고 흐름도 정리하기</b> · 공개 자료로 심해 FPSO 전체를 말로 만들고 PFD까지 정리할 수 있나?</summary>

`guyana_deepwater_fpso_production.hsc` (정리 후 `guyana_deepwater_fpso_production_v2.hsc`)

**상황.** 공개된 심해 FPSO 자료(Liza Unity급: 원유 220,000 bopd, 가스 400 MMscfd, 수주입 250,000 bwpd, 수심 약 1,700 m, 12인치 생산 라인 6개와 강재 lazy-wave 라이저)를 바탕으로 해저부터 상부 설비까지 한 케이스로 만들어 달라는 요청이었어요. 해저 배관은 실제 치수에 가깝게 넣고, 다 만든 뒤 PFD를 정리하는 데까지가 범위였어요.

**입력한 설계 조건.**
- 유체: Peng-Robinson, 성분 16개(N2, CO2, C1~C10, n-C15, n-C20, H2O). 31.9 API 원유에 생산수 약 26 mol%.
- 해저: 드릴 센터 3곳에 생산 라인 6개, 라인마다 2,600 kmol/h, 160 bar, 85 °C. 플로우라인 3,600~6,600 m(고도 +50~+150 m)와 라이저 2,700 m(고도 +1,700 m). 배관은 모두 내경 0.273 m, 외경 0.3238 m, 조도 0.000046 m, 10구간이에요.
- 상부: 입구 초크 21 bar → 3상 분리기 3단(21, 6, 1.8 bar), 원유 45 °C 냉각과 수출 펌프 4 bar, 가스 압축 3단(6.2, 21, 70 bar, 단마다 40 °C 냉각과 스크러버), 연료가스 분기, 가스 주입 2단(180, 350 bar), 해수 주입 310 bar.

**에이전트가 한 일.** `new_case_from_words`로 초안을 만들고, 앱이 물은 항목에 `new_case_answer`로 답한 뒤 `new_case_revise`로 몇 번 고쳤어요. 사본 풀이가 수렴하자 `request_open_new_case`로 열기를 요청했고, 사람이 앱에서 승인했어요. 이어서 `pfd_tidy_preview`로 새 배치를 미리 보고 `request_pfd_tidy`로 정리를 요청해 다시 승인을 받았어요. 마지막으로 `change_request_create`와 `change_request_trial`로 라이저 고도와 TEE-100 분배를 고치려 했어요.
- TEG 탈수를 대신한 성분 분리기 X-100은 사본 확인이 끝나지 않아 빼고, V-105 가스를 TEE-100에 바로 연결했어요.
- 흐름도 정리는 아이콘 129개를 27열에 놓고 새 버전 파일 `_v2.hsc`로 저장했어요. HYSYS 프로세스(PID)는 그대로였어요.

**결과.**

| 위치 | 압력 | 온도 | 유량 | 비고 |
|---|---:|---:|---:|---|
| 생산 라인 1개 입구 | 160 bar | 85 °C | 163.1 t/h | 기상분율 0.098 |
| 플로우라인 출구 6개 | 157.3~158.6 bar | 85.0 °C | 라인당 163.1 t/h | 기상분율 0.10~0.11 |
| 라이저 출구 6개 | 156.2~157.5 bar | 85.0 °C | 합계 978.5 t/h | |
| HP 분리기 V-100 | 21 bar | 77.7 °C | 가스 146.0, 오일 762.4, 물 70.1 t/h | |
| 안정화 원유(P-100 출구) | 4 bar | 45.1 °C | 733.0 t/h | E-102 열부하 19,655 kW |
| 생산수(MIX-101) | 1.8 bar | 78.1 °C | 70.1 t/h | |
| 주 압축기 K-102 | 70 bar | 179.5 °C | 162.9 t/h | 9,917 kW |
| 가스 주입 K-103 → K-104 | 180 → 350 bar | 119.8 / 83.5 °C | 75.5 t/h | 2,824 kW, 1,879 kW |

**해석.** 해저 6개 라인, 3단 분리, 가스 압축과 주입까지 유닛 42개짜리 케이스가 말로 만들어져 수렴했어요. 흐름도 정리 뒤에는 생산 라인이 왼쪽에 세로로 서고, 분리와 압축이 한 줄로 오른쪽으로 이어져 공정 순서대로 읽혀요. 숫자를 설계 검토에 쓰려면 먼저 고쳐야 할 값이 셋 있어요.
- 라이저 고도 +1,700 m가 풀이에 들어가지 않았어요. 라이저 압력강하가 약 1.1 bar뿐인데, 혼합 유체 밀도 545 kg/m³로 계산한 수두만 약 90 bar예요. 수정 요청으로도 배관 고도는 바꿀 수 없었어요.
- TEE-100이 50/50으로 나뉘어 연료가스가 75.5 t/h예요. 설계는 4 %(약 6.0 t/h)였어요. 비율을 바꾸는 수정 요청은 사본 시험에서 막혔어요.
- 해수 주입 유량이 1,650 m³/h 대신 100 kmol/h(1.8 t/h)로 들어갔고, 제품 이름(Stabilised Crude, Gas Injection, Water Injection)은 `P-100-Out` 같은 기본 이름으로 바뀌었어요.
- 배관은 단열로 계산했어요. 주변 온도와 열전달계수를 주지 않았기 때문이에요.

</details>

## 에이전트인가요?

이 저장소를 읽고 있는 AI 코딩 에이전트라면 이 부분을 순서대로 따르고, 사용자에게는 사용자의 언어로 보고하세요. ([English](README.md#are-you-an-agent))

**이 저장소는.** 얇은 플러그인이에요. 설정 파일과 짧은 스킬 안내만 들어 있어요. 도구 52개는 사용자의 Windows PC에 설치된 HYSYS Companion 데스크톱 앱의 엔진에서 나오고, 로컬 stdio MCP 서버로 실행돼요.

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
- 새 케이스는 사양을 직접 써서 `new_case_from_spec`으로 부르세요. 앱에 AI 계정이 없어도 돼요. `new_case_from_words`는 앱의 AI를 쓰고, 연결된 AI가 없으면 `in_app_ai_not_configured`를 돌려줘요.
- 열린 케이스를 바꿀 때는 `operations`와 `parameter_ops`를 직접 써서 보내세요. 이것도 앱의 AI 계정이 필요 없어요.
- 읽기, 점검, 사본에서 시험은 바로 실행돼요. HYSYS를 바꾸거나 케이스를 여는 일은 `request_*` 도구로, 요청을 넣고 승인을 기다려요. 아직 대기 중이거나 실행 중이면 `request_status`를 다시 부른 뒤 이어서 진행하세요. 사용자에게 승인했는지 알려 달라고 하지 마세요.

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
- **앱에 AI 계정을 연결하지 않아도 돼요.** 새 케이스와 변경 내용은 지금 쓰는 AI 도구가 쓰고, 앱은 확인하고 풀어요. `new_case_from_words`만 앱에 연결한 AI 계정을 써요. 앱 v0.10.69부터 돼요.
- **HYSYS가 계산하는 값은 직접 바꿀 수 없어요.** 어떤 지정값에서 나온 값인지 앱이 알려 주니, 그 값을 바꾸세요.
- **HYSYS는 한 번에 한 작업만 해요.** 앱과 AI 도구가 동시에 무거운 작업을 하면 차례를 기다려요.
- **앱을 설치하거나 업데이트하면 연결이 끊겨요.** AI 도구 세션을 다시 시작하세요.
- WSL에서 도는 AI 도구도 Windows 쪽 앱 엔진을 띄워 쓸 수 있어요.

## 문제 해결

<details>
<summary>도구가 보이지 않거나 연결에 실패해요.</summary>

`%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe` 가 있는지 확인하세요. 없으면 앱을 설치하고 AI 도구를 다시 시작하세요.
</details>

<details>
<summary>Antigravity CLI(<code>agy</code>)에 hysys-companion은 보이는데 도구가 하나도 없어요.</summary>

Antigravity는 스킬, 워크플로, 에이전트, MCP 도구를 한 한도 안에서 함께 불러와요. 기본 폴더 `~/.gemini/skills`에 스킬이 많으면 MCP 도구부터 빠져요. 그 폴더를 다른 곳으로 옮기거나 링크를 지운 뒤, `~/.gemini/config/skills.json`에 경로를 적고 `agy`를 다시 시작하세요.

```json
{"entries": [{"path": "/path/to/your/skills"}]}
```

스킬은 그대로 쓸 수 있고, HYSYS Companion 도구도 다시 보여요.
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
