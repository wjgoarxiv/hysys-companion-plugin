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
  <img src="https://img.shields.io/badge/plugin-v1.0.4-7aa2f7?labelColor=16161e" alt="Plugin version 1.0.4">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-7aa2f7?labelColor=16161e" alt="Windows 10, 11">
  <img src="https://img.shields.io/badge/license-Apache--2.0-7aa2f7?labelColor=16161e" alt="Apache-2.0">
</p>

<p align="center">
  <b>English</b> · <a href="README_ko-KR.md">한국어</a> · <a href="#install">Install</a> · <a href="#are-you-an-agent">Are you an agent?</a> · <a href="https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest"><b>Get the app</b></a>
</p>

<br>

[What it does](#what-it-does) · [Requirements](#requirements) · [Install](#install) · [Check the install](#check-the-install) · [What you can do](#what-you-can-do) · [Case studies](#case-studies) · [Are you an agent?](#are-you-an-agent) · [Safety](#safety) · [Good to know](#good-to-know) · [Troubleshooting](#troubleshooting)

## What it does

On a PC with the HYSYS Companion app installed, this plugin lets an AI coding tool such as Claude Code or Codex use the app's engine directly. Build a new case from a description, check the open case, and try a change on a copy before it is approved and applied. The app window does not need to be open, and the app does not need an AI account of its own: your AI tool does the designing.

This repository holds only the settings each AI tool reads and a short usage guide. The work is done by the engine of the installed app.

## Requirements

1. Windows 10 or 11 with a licensed Aspen HYSYS
2. The [HYSYS Companion app](https://github.com/wjgoarxiv/hysys-companion-releases/releases/latest), v0.10.69 or later, installed in its default folder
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
| A new case from a spec, words or a template | `new_case_from_spec` (no in-app AI needed), `new_case_from_words`, `new_case_from_template` → open after approval |
| A cooling-water loop from its piping topology | `new_case_from_topology` → open after approval |
| Change the open case (values, or add, remove and replace units) | `change_request_create` → `change_request_trial` (on a copy) → apply after approval |
| Undo and versions | `request_revert_change`, `versions_list`, `version_diff` |
| Tidy the PFD icon layout | `pfd_tidy_preview` → `request_pfd_tidy` (saves a new `_vN.hsc` after approval) |
| Sweeps and case matrices | `study_from_words`, `study_create_and_start`, `study_get` |
| Dynamics | `dynamics_readiness`, `dynamics_prepare`, `request_dynamics_run` |
| Files to share | `export_streams`, `export_report`, `export_study` |

There are 52 tools. The list and the order to use them are in [`skills/hysys-companion/SKILL.md`](skills/hysys-companion/SKILL.md).

### Prompts to try

If HYSYS is off, say "Start HYSYS" first. Then begin with the new case; the prompts after it use its stream and unit names.

| Try | Paste this |
|---|---|
| Check the connection | With HYSYS Companion, tell me which case is open and whether it solved. |
| A new case (no AI in the app) | Build a new case with HYSYS Companion. Take 1,000 kgmole/h of gas, 90 mol% methane and 10 mol% ethane, at 80 °C and 3,000 kPa, and cool it to 35 °C in a cooler with a 50 kPa pressure drop. Use Peng-Robinson, and name the feed stream Feed and the cooler E-100. If it converges on a copy, ask for approval to open it. |
| Change a value | In the open case, set the Feed temperature to 90 °C. Solve it on a copy first and show me what moved, then ask for approval to apply it once I agree. |
| Add a unit | Put a valve VLV-100 with a 50 kPa pressure drop after E-100. Check that it converges on a copy first. |
| Undo | Undo the change you just applied. |

## Case studies

The nine cases below are demonstration cases built for testing; the numbers come from HYSYS solves, not plant data. In each one an AI agent (Claude Code) used only this plugin's tools to read the open case, try a change on a copy, run studies on copies and write a meeting memo. A person gave only the opening question. In all nine the open case was never changed and no apply request was made. Each picture is the case's PFD as drawn in Aspen HYSYS V11, captured from the HYSYS window; click one to open it at full size. The limits the memos found, and conditions that could not be computed, are kept as they were. Cases 1 to 7 ran on engines before v0.10.52, where `change_request_trial` only previewed values; it now solves the change on a copy (cases 8 and 9). Cases 10 and 11 build a new case from words; in case 11 a person approved opening the new case and the flowsheet tidy in the app.

| # | Case | Operating question | Studies / runs | Headline result |
|---|---|---|---|---|
| 1 | `lng_bunkering_demo.hsc` | What happens to BOG compressor power and cooler duty when the receiving tank pressure rises? | 2 studies / 7 runs (7 converged) | BOG pressure 101.3 to 200.0 kPa: K-100 power 188.1 to 109.3 kW, E-100 duty 338.8 to 258.9 kW. BOG flow is a fixed input, so this is not enough to say the current spec is sufficient |
| 2 | `lng_terminal_pts_bunkering.hsc` | Can BOG compressor K-101 handle a bunkering rate raised from 1,500 to 2,000 m³/h? | 2 result studies / 19 runs (16 converged, 3 failed) | With normal jetty-line heat ingress (95 kW), 2,000 m³/h gives K-101 suction 7,200 kg/h (90 % of the 8,000 kg/h rating). At 10x ingress (950 kW) it reaches 8,543 kg/h, over the rating |
| 3 | `megi_fgss.hsc` | Do the HP vaporizer and HP pump stay within rating across load when ME-GI fuel gas goes from 45 to 55 °C? | 2 studies / 11 runs (6 converged, 5 failed) | At 45 °C, 100% MCR, E-201 duty is 1,437.39 kW (89.8 % of the 1,600 kW rating). The 55 °C case could not be computed, so that judgement is open |
| 4 | `fpso_teg_dehydration.hsc` | With hot inlet gas and a lower TEG circulation rate, does dry gas still meet 84 ppmv water? | 2 studies / 23 runs (23 converged) | At 30 °C inlet every rate meets the limit (65.1 to 65.6 ppmv); from 35 °C every rate exceeds it (86.1 to 86.4 ppmv). A 25 % rate cut moves 65.6 to 65.2 ppmv |
| 5 | `fpso_gas_compression.hsc` | Can the plant take more associated gas within driver (4,500 kW each) and cooler (9,000 kW each) limits? | 2 studies / 9 runs (8 converged, 1 failed) | At 35 °C cooler outlet everything is within limits up to 105 % of design; at 110 % K-100 (4,569 kW) and E-101 (9,144 kW) exceed theirs. Cooler outlets of 40 °C and above could not be computed |
| 6 | `fpso_dewpoint_control.hsc` | Within the 1,400 kW summer chiller capacity, how far must the chiller outlet temperature rise? | 2 studies / 38 runs (38 converged) | The current -15 °C needs 1,569.8 kW at design flow, over the limit. At -10 °C it needs 1,169.8 kW, but the gas-gas exchanger heat balance is off by 287.4 kW and the corrected view differs |
| 7 | `fpso_fuel_gas_conditioning.hsc` | Can the gas turbines run on fuel gas with the preheater E-400 bypassed? | 3 studies / 30 runs (30 converged) | Without preheat the KO drum liquid is 688 kg/h (limit 300 kg/h). All 16 combinations studied exceed the limit (563 to 2,330 kg/h) |
| 8 | `ccs_co2_compression.hsc` | In winter, is it safe if the E-503 outlet falls to 20 °C (no liquid CO2, compressor limits)? | 2 studies plus 1 copy run inside the change trial / 29 runs (29 converged) | At E-503 outlet 20 °C: V-503 liquid 0, dew-point margin 10.52 °C (requirement 10 °C). Feasible range is E-503 outlet 20 to 35 °C and CO2 100 to 130 t/h. Recommended setpoint 25 °C |
| 9 | `fsru_regas_recondenser.hsc` | Can the FSRU run at 100 t/h night send-out and 12 t/h BOG during STS without venting, and does 1,000 kPa in the recondenser help? | 2 studies plus 1 copy run inside the change trial / 65 runs (65 converged) | Zero vent in all 64 study runs. The real limit is K-601 at 742.9 kW with 12 t/h BOG (700 kW rating); at 1,000 kPa it is over from 10 t/h, so keep 800 kPa |
| 10 | `saf_hp_lp_flash_stabilization_dyn.hsc` | Can a SAF (HEFA/FT C8–C14) two-stage flash train be built from words, converted to Dynamics, and tested under valve + level-SP steps? | New case + Dynamics prepare + 300 s Dynamics run (all converged / PASS) | Steady-state recovers 97.0 wt% (77,317.7 kg/h) as liquid SAF. In the 300 s Dynamics run, VLV-100 step (60 % at 30 s) stays stable and LIC-V-100 SP step (50 → 55 % at 150 s) raises V-100 level smoothly to 54.0 % with zero overshoot |
| 11 | `guyana_deepwater_fpso_production.hsc` | Can a whole deepwater FPSO be built from words using public data (Liza Unity class: 220,000 bopd oil, 400 MMscfd gas, about 1,700 m water depth, six 12-inch production lines), and can its 129-icon PFD be tidied? | 1 new case (copy converged) + 1 flowsheet tidy | Converged with 42 units, 59 material streams and 28 energy streams. Stabilised crude 733.0 t/h (45 °C, 4 bar), produced water 70.1 t/h. The tidy moved 129 icons into 27 columns and saved `_v2.hsc`; the HYSYS PID did not change. The riser elevation (+1,700 m) and the TEE-100 split (4/96) did not reach the solve |

### HYSYS PFD of each case

| # | HYSYS PFD and what the flowsheet holds |
|---|---|
| 1 | <a href="assets/cases/lng_bunkering_demo.png"><img src="assets/cases/lng_bunkering_demo.png" width="460" alt="Aspen HYSYS V11 PFD of lng_bunkering_demo.hsc"></a><br>**LNG bunkering vessel: tank pressure and the BOG system** (`lng_bunkering_demo.hsc`)<br>Five units: pump P-100, valve VLV-100, flash drum V-100, compressor K-100 and cooler E-100. The BOG base point is 101.325 kPa, 25 °C and 100 kgmole/h (2,955.6 kg/h). K-100 discharges at 600 kPa and 152.4 °C; E-100 outlet is 580 kPa and -40 °C. Base duties are K-100 188.1 kW and E-100 338.8 kW. |
| 2 | <a href="assets/cases/lng_terminal_pts_bunkering.png"><img src="assets/cases/lng_terminal_pts_bunkering.png" width="860" alt="Aspen HYSYS V11 PFD of lng_terminal_pts_bunkering.hsc"></a><br>**Pipe-to-ship LNG bunkering at 2,000 m³/h** (`lng_terminal_pts_bunkering.hsc`)<br>Storage tank, in-tank pump P-101, jetty line heat ingress E-101, ship-side manifold, fuel tank filling (VLV-101, V-101), vapour return (MIX-101, E-102), merge with storage-tank BOG (MIX-102), BOG compressor K-101, then the reliquefier. At the base rate (1,500 m³/h) bunkering is 675,000 kg/h (1,506 m³/h at the ship), ship tank 121 kPa, manifold LNG -161.4 °C. K-101 suction is 6,400 kg/h (storage-tank BOG 4,000 plus ship vapour 2,400) at -135.3 °C, 108 kPa to 900 kPa, 452 kW. Equipment data: K-101 rated 8,000 kg/h (at 108 kPa suction), motor 600 kW. Jetty-line heat ingress is normally about 95 kW but can be several times larger in the first 30 minutes. |
| 3 | <a href="assets/cases/megi_fgss.png"><img src="assets/cases/megi_fgss.png" width="860" alt="Aspen HYSYS V11 PFD of megi_fgss.hsc"></a><br>**ME-GI fuel gas supply system (FGSS)** (`megi_fgss.hsc`)<br>Fuel tank LNG, LP pump P-201, HP pump P-202 (300 bar), HP vaporizer E-201 (heated by glycol water), then ME-GI; and fuel tank BOG, LP BOG compressor K-201, BOG heater E-202, then the generator engines and GCU. At 100 % MCR the fuel flow is 8,400 kg/h and FG to ME-GI is 45.0 °C at 29,700 kPa. Equipment data: P-202 two units (one spare), motor 300 kW each, minimum stable flow 2,000 kg/h; E-201 rated 1,600 kW; K-201 rated 700 kg/h. |
| 4 | <a href="assets/cases/fpso_teg_dehydration.png"><img src="assets/cases/fpso_teg_dehydration.png" width="300" alt="Aspen HYSYS V11 PFD of fpso_teg_dehydration.hsc"></a><br>**TEG dehydration contactor** (`fpso_teg_dehydration.hsc`)<br>Wet gas (Gas, 5,000 kPa) enters at the bottom of the column and lean TEG (LeanOil) at the top; dry gas (OffGas) and rich TEG (RichOil) leave. In the design case the throughput is 5,000 kgmole/h (about 100.2 MMSCFD), inlet gas 30.0 °C, wet gas water 1,000 ppmv. Lean TEG is 40.0 kgmole/h at 40.0 °C (TEG 0.9223, H2O 0.0777 mole fraction), and design dry-gas water is 65.6 ppmv. |
| 5 | <a href="assets/cases/fpso_gas_compression.png"><img src="assets/cases/fpso_gas_compression.png" width="860" alt="Aspen HYSYS V11 PFD of fpso_gas_compression.hsc"></a><br>**Associated gas compression on an FPSO** (`fpso_gas_compression.hsc`)<br>First-stage separator gas (900 kPa), suction scrubber V-100, first-stage compressor K-100, intercooler E-100, V-101, second-stage compressor K-101, aftercooler E-101, V-102, then export gas. The V-101 and V-102 condensates are combined (MIX-101), let down (VLV-100) and recycled to the suction (RCY-1). The design point is 35 °C cooler outlet and 3,000 kgmole/h of associated gas. Equipment data: drivers for K-100 and K-101 are 4,500 kW each; E-100 and E-101 are rated 9,000 kW each. |
| 6 | <a href="assets/cases/fpso_dewpoint_control.png"><img src="assets/cases/fpso_dewpoint_control.png" width="860" alt="Aspen HYSYS V11 PFD of fpso_dewpoint_control.hsc"></a><br>**Hydrocarbon dew point control on an FPSO** (`fpso_dewpoint_control.hsc`)<br>Compressed associated gas (7,000 kPa, 35 °C), gas-gas exchanger cold side (E-300), propane chiller (E-301, outlet -15 °C), low-temperature separator (LTS, V-300). LTS gas is warmed to 28 °C in the warm side exchanger (E-302) and leaves as sales gas; LTS condensate (NGL) is let down through VLV-300 to 2,000 kPa and flashed in V-301. At the 2,800 kgmole/h design flow, E-301 duty is 1,569.8 kW, sales gas is 2,176.8 kgmole/h (43.62 MMSCFD) and NGL product is 14,310 kg/h (25.69 m³/h). Equipment data: E-301 rated 1,800 kW (1,400 kW available in summer), refrigeration COP assumed 2.4 at -15 °C and 3.1 at -5 °C, NGL pump design 20 m³/h. |
| 7 | <a href="assets/cases/fpso_fuel_gas_conditioning.png"><img src="assets/cases/fpso_fuel_gas_conditioning.png" width="860" alt="Aspen HYSYS V11 PFD of fpso_fuel_gas_conditioning.hsc"></a><br>**Fuel gas conditioning with the preheater bypassed** (`fpso_fuel_gas_conditioning.hsc`)<br>High-pressure gas from before dew point control (7,000 kPa, 35 °C, 1,100 kgmole/h) goes through hot water preheater E-400 (outlet 70 °C), pressure control valve PCV-400 (2,800 kPa), fuel gas KO drum V-400, electric superheater E-401 (outlet 60 °C), and on to three gas turbines. Currently the PCV-400 outlet is 47.8 °C (vapour fraction 1.0), V-400 liquid is 0 kg/h and E-401 duty is 196.0 kW. Equipment data: E-401 rated 450 kW (maximum outlet 90 °C), V-400 liquid handling capacity 300 kg/h, total turbine fuel demand about 1,100 kgmole/h (900-1,200). |
| 8 | <a href="assets/cases/ccs_co2_compression.png"><img src="assets/cases/ccs_co2_compression.png" width="860" alt="Aspen HYSYS V11 PFD of ccs_co2_compression.hsc"></a><br>**CO2 compression for CCS in winter** (`ccs_co2_compression.hsc`)<br>Captured CO2 (150 kPa, 40 °C, 125 t/h, 95.5 % CO2 with N2, methane and ethane impurities) is compressed in four stages by K-501 to K-504, passing a seawater cooler (E-501 to E-504) and a KO drum (V-501 to V-503) at each stage, and sent as dense phase at 15,000 kPa. At the design point the E-503 outlet is 30 °C and the fourth-stage suction is 4,720 kPa and 30.0 °C. Equipment conditions: each stage's suction gas must be at least 10 °C above its dew point, V-503 has no design for liquid CO2, K-504 motor 3,000 kW, four-stage total power limit 14,000 kW. |
| 9 | <a href="assets/cases/fsru_regas_recondenser.png"><img src="assets/cases/fsru_regas_recondenser.png" width="860" alt="Aspen HYSYS V11 PFD of fsru_regas_recondenser.hsc"></a><br>**FSRU regasification: night turndown and ship-to-ship transfer** (`fsru_regas_recondenser.hsc`)<br>Cargo LNG 400 t/h (120 kPa, -161.2 °C) → booster pump P-601 → 800 kPa. Cargo BOG 9 t/h (120 kPa, -130 °C, 14 mol% N₂) → compressor K-601 → 800 kPa. Both mix in the recondenser (MIX-601 + V-601), then HP pump P-602 takes it to 9,500 kPa and seawater vaporizer E-601 sends it out at 5 °C. Base: send-out 409 t/h, vent 0 kg/h, P-601 238.4 kW, P-602 2,956.1 kW, K-601 557.2 kW, E-601 75,946.5 kW. Ratings: P-601 400 kW, P-602 3,500 kW, K-601 700 kW, E-601 90 MW. |
| 10 | <a href="assets/cases/saf_hp_lp_flash_dynamics.png"><img src="assets/cases/saf_hp_lp_flash_dynamics.png" width="860" alt="300 s Aspen HYSYS Dynamics transient response of saf_hp_lp_flash_stabilization_dyn.hsc"></a><br>**SAF two-stage flash stabilization (Steady-State + 300 s Dynamics)** (`saf_hp_lp_flash_stabilization_dyn.hsc`)<br>Built from words on v0.10.54 with Peng-Robinson: SAF hydroprocessing effluent (`SAF_Feed`, 50 °C, 4,500 kPa, 1,000 kgmol/h, 79,724.8 kg/h; H2/C1/C3/C6 + C8–C14 paraffins) → inlet valve `VLV-100` (4,000 kPa) → HP separator `V-100` (`H2_Recycle_Gas` 1,918.2 kg/h + `HP_SAF_Liquid` 77,806.6 kg/h) → letdown valve `VLV-101` (450 kPa) → LP stabilizer drum `V-101` (`LP_Fuel_Gas` 489.0 kg/h + `LP_SAF_Liquid`) → product valve `VLV-102` (200 kPa, `SAF_Product` 77,317.7 kg/h, 97.0 wt% recovery). `dynamics_ready=true` and `dynamics_prepare` added overhead gas valves (`V-100-H2_Recycle_Gas-V`, `V-101-LP_Fuel_Gas-V`) and auto level controllers (`LIC-V-100`, `LIC-V-101`), then ran a 300 s transient study in Aspen HYSYS Dynamics. |
| 11 | <a href="assets/cases/guyana_fpso_production.png"><img src="assets/cases/guyana_fpso_production.png" width="860" alt="Aspen HYSYS V11 PFD of guyana_deepwater_fpso_production_v2.hsc after the flowsheet tidy: six subsea lines on the left, separation, gas compression and injection to the right"></a><br>**Deepwater FPSO production facility, after the flowsheet tidy** (`guyana_deepwater_fpso_production.hsc`)<br>From the left: six production lines (subsea flowline FL-* then riser RS-*, each 2,600 kmol/h at 160 bar and 85 °C), production header MIX-100, inlet choke VLV-100 (21 bar), three-phase separators V-100/V-101/V-102 (21, 6 and 1.8 bar, with heaters E-100 to 80 °C and E-101 to 90 °C between them), crude cooler E-102 (45 °C) and export pump P-100. Gas is compressed by K-100 (6.2 bar), K-101 (21 bar) and K-102 (70 bar, 9,917 kW), with a 40 °C cooler and a scrubber after each stage, then TEE-100 splits it into fuel gas and gas injection (K-103 to 180 bar, K-104 to 350 bar). The bottom row is the seawater injection pumps P-101/P-102 (310 bar). The picture is `_v2.hsc` after **Tidy flowsheet** placed the 129 icons in 27 columns, captured in HYSYS V11; units, connections and values did not change. Three values are off: the riser elevation of +1,700 m did not reach the solve (RS-N1 drops only 1.1 bar), TEE-100 splits 50/50, and the seawater flow went in as 100 kmol/h. Case 11 under Details has the full account. TEG dehydration (X-100) was left out so the case would converge. |

### Details

<details>
<summary><b>1. LNG bunkering vessel: tank pressure and the BOG system</b> · What happens to BOG compressor power and cooler duty when the receiving tank pressure rises?</summary>

`lng_bunkering_demo.hsc`

**Situation.** An engineer doing basic design of a 7,500 m³ LNG bunkering vessel faces an owner technical meeting that afternoon. The owner is expected to say that the receiving vessel's tank pressure may run higher than assumed, and to ask how much BOG compressor power and downstream cooler duty rise and whether the current spec holds. The engineer asked for a change trial on a copy, a pressure sweep, a stream table and a one-page memo, and told the agent not to submit any apply request.

**What the agent ran.** 44 HYSYS Companion tool calls, including rejected ones: reading state and structure (`status`, `case_overview`, `problems`, `case_item` x3, `studies_catalog`), drafting and trying the change (`change_request_create` and `change_request_trial`, once each), studies (`study_from_words` x2, `study_create_and_start` x3, `study_get` x27) and exports (`export_streams` x2, `export_study` x1). `change_request_trial` returned only a value preview and did not solve a copy, so the numbers come from copy studies.
- Study 1: sweep of BOG pressure from 101.325 to 401.325 kPa in 5 steps, 6 runs with the base run, 6 converged.
- Study 2: check of the 200 kPa change (matrix), 1 run, converged. The 200 kPa value was a test value picked by the agent, not given by the owner.
- Exports: stream table (xlsx), study results (xlsx).
- The open case was never changed and no apply request was made.

**Results.** Assumptions: compressor suction pressure equals the receiving tank vapour return pressure, piping losses ignored, BOG flow, temperature and the 600 kPa discharge pressure held fixed.

| BOG pressure (kPa) | K-100 power (kW) | E-100 duty (kW) | K-100 discharge temp. (°C) | BOG flow (kg/h) |
|---|---|---|---|---|
| 101.3 (base) | 188.1 | 338.8 | 152.4 | 2,955.6 |
| 176.3 | 123.3 (-34.5 %) | 273.2 (-19.4 %) | 112.0 | 2,955.6 |
| 200.0 (proposed) | 109.3 (-41.9 %) | 258.9 (-23.6 %) | 102.8 | 2,955.6 |
| 251.3 | 84.7 (-55.0 %) | 233.8 (-31.0 %) | 86.4 | 2,955.6 |
| 326.3 | 57.8 (-69.3 %) | 206.0 (-39.2 %) | 67.8 | 2,955.6 |
| 401.3 | 37.4 (-80.1 %) | 184.7 (-45.5 %) | 53.2 | 2,955.6 |

**Interpretation.** In this model a higher suction pressure lowers the compression ratio, so power and cooler duty both fall. At 200 kPa power drops by 78.8 kW and duty by 79.9 kW, so the compression heat that disappears comes straight off the cooler load. With the same BOG flow, a higher tank pressure does not set the design of K-100 or E-100. But the BOG flow is a fixed input, the feed composition is a placeholder (C1/C2/C3/N2 at 25 mol% each) and Terminal_LNG enters as a gas rather than a liquid (pump power 809.9 kW, outlet 458 °C), so these results alone cannot show that the current spec is sufficient. The owner's tank pressure range and return flow, the real composition, and the K-100 rating and efficiency are needed for a recalculation.

</details>

<details>
<summary><b>2. Pipe-to-ship LNG bunkering at 2,000 m³/h</b> · Can BOG compressor K-101 handle a bunkering rate raised from 1,500 to 2,000 m³/h?</summary>

`lng_terminal_pts_bunkering.hsc`

**Situation.** A process engineer at an LNG import terminal is preparing the first pipe-to-ship (PTS) bunkering next month, for a 15,000 TEU LNG-fuelled container ship with a 12,000 m³ fuel tank. The ship operator wants to raise the rate from 1,500 to 2,000 m³/h to shorten the port stay, and bunkering stops when the fuel tank reaches 50 kPag (about 151 kPa). The engineer asked for K-101 load and ship-side vapour generation in numbers, and for studies to pick out which of rate, tank pressure and jetty-line heat ingress matter.

**What the agent ran.** 29 tool calls, including rejected ones: reading (`status` x2, `case_overview`, `problems`, `case_item` x3, `studies_catalog`), the change (`change_request_create` and `change_request_trial`, once each), studies (`study_from_words` x2, `study_create_and_start` x4, `study_get` x8, `study_cancel` x1) and exports (`export_streams` x2, `export_study` x2). The change scaled bunkering flow and displaced ship vapour by 4/3 together. `change_request_trial` returned only a preview, so the numbers come from studies.
- Four studies were started. The first (2 runs, failed because monitors could not be read) and the second (cancelled and re-created) were discarded.
- Result study A: matrix of bunkering rate x jetty heat ingress x ship tank pressure, 14 runs including the base, 11 converged. The 3 runs that changed tank pressure (141 and 151 kPa) failed on a write error.
- Result study B: flash-onset check (rate x ingress), 5 runs, all converged.
- Exports: base stream table (xlsx) and two study result files (xlsx).
- The open case was never changed and no apply request was made.

**Results.** Displaced ship vapour was scaled in proportion to the bunkering rate.

| Case | Jetty-line heat ingress | Ship flash gas (kg/h) | K-101 suction (kg/h) | K-101 power (kW) | vs. rating (flow / power) |
|---|---|---|---|---|---|
| 1,500 m³/h (base) | 95 kW | 0 | 6,400 | 452 | 80 % / 75 % |
| 1,750 m³/h | 95 kW | 0 | 6,800 | 482 | 85 % / 80 % |
| 2,000 m³/h (requested) | 95 kW | 0 | 7,200 | 511 | 90 % / 85 % |
| 2,000 m³/h | 285-665 kW (3-7x) | 0 | 7,200 | 511 | 90 % / 85 % |
| 2,000 m³/h | 950 kW (10x) | 1,343 | 8,543 | 586 | 107 % / 98 % |
| 1,500 m³/h | 665 kW (7x) | 704 | 7,104 | 491 | 89 % / 82 % |
| 1,500 m³/h | 950 kW (10x) | 2,525 | 8,925 | 592 | 112 % / 99 % |
| 1,000 m³/h | 475 kW (5x) | 671 | 6,271 | 430 | 78 % / 72 % |

**Interpretation.** With normal cooldown (95 kW ingress), 2,000 m³/h stays inside the K-101 rating (flow 90 %, power 85 %, 800 kg/h of margin). At about 7 times normal ingress (665 kW) 2,000 m³/h still showed zero flash, but at 10 times (950 kW) both 1,500 and 2,000 m³/h exceeded the 8,000 kg/h rated flow. For the same ingress a lower rate heats each kilogram more and flashes sooner, so the real ingress in the first 30 minutes decides the answer. The memo proposed accepting 2,000 m³/h conditionally (manifold LNG at or below -160.7 °C, K-101 suction at or below 7,600 kg/h) with a staged ramp-up from 1,000 to 1,500 m³/h. Limits: tank pressure was held at 121 kPa, so how fast pressure rises is outside the calculation, and the K-101 efficiency could not be read, so 511 kW needs machine and motor losses added before it is compared with the 600 kW motor.

</details>

<details>
<summary><b>3. ME-GI fuel gas supply system (FGSS)</b> · Do the HP vaporizer and HP pump stay within rating across load when ME-GI fuel gas goes from 45 to 55 °C?</summary>

`megi_fgss.hsc`

**Situation.** An engineer owns the fuel gas supply system (FGSS) of a 15,000 TEU LNG-fuelled container ship with an ME-GI main engine. The engine maker asks to raise the fuel gas temperature at the ME-GI inlet from 45 to 55 °C, and the owner wants evidence that the HP pump and vaporizer stay within rating during long low-load (25-50 % MCR) operation. The engineer asked for a trial of the 55 °C change, a load study at 25, 50, 75 and 100 % MCR, a check of the case's version history, and a stream table and HTML report.

**What the agent ran.** 28 tool calls, including rejected ones: reading (`status`, `case_overview`, `problems`, `versions_list` x2, `case_item` x3, `studies_catalog`), the change (`change_request_create` and `change_request_trial`, once each), studies (`study_from_words` x2, `study_create_and_start` x4, `study_get` x6) and exports (`export_streams` x2, `export_report` x2, `export_study` x1).
- Study 1: sweep of fuel flow proportional to 25, 50, 75 and 100 % MCR at 45 °C, 5 runs with the base run, all 5 converged.
- Study 2: probe of E-201 duty to find the 55 °C condition, 6 runs, 1 converged, 5 failed on a write error.
- For the 55 °C change, `change_request_trial` returned only a preview, and a matrix study was refused because the ME-GI inlet temperature cannot be changed in a study. The 55 °C duty was therefore not computed.
- Exports: stream table (xlsx), case report (html), load study results (xlsx). Nine tool problems are listed as they happened at the end of the memo.
- The open case was never changed and no apply request was made.

**Results.** 45 °C basis; copy study with fuel flow scaled in proportion to MCR.

| Load | Fuel flow (kg/h) | P-202 power (kW) (vs. 300 kW motor) | E-201 duty (kW) (vs. 1,600 kW rating) | vs. 2,000 kg/h minimum flow |
|---|---|---|---|---|
| 25% MCR | 2,100 | 55.14 (18.4 %) | 359.35 (22.5 %) | +100 kg/h (5 %) |
| 50% MCR | 4,200 | 110.29 (36.8 %) | 718.70 (44.9 %) | 2.1x |
| 75% MCR | 6,300 | 165.43 (55.1 %) | 1,078.05 (67.4 %) | 3.15x |
| 100% MCR | 8,400 | 220.58 (73.5 %) | 1,437.39 (89.8 %) | 4.2x |
| 100% MCR, 55 °C | 8,400 | not computed | not computed (judgement open) | - |

**Interpretation.** At 45 °C P-202 sits inside its 300 kW motor at every load, and power and duty scale in direct proportion to flow. E-201 is the concern: at 100 % MCR it already uses 89.8 % of its rating, so whether 55 °C fits in the remaining 162.6 kW (10.2 %) is the key question, and it was not computed this time. At 25 % MCR the fuel flow of 2,100 kg/h is only 100 kg/h (5 %) above the P-202 minimum stable flow, so below that point (about 23.8 % MCR by proportional scaling) minimum-flow recirculation or another operating scheme is needed. The memo's next step is to solve 55 °C directly in HYSYS and, if 100 % MCR exceeds 1,600 kW, review the vaporizer rating or the glycol water conditions. Limits: P-202 efficiency is fixed at 70 % and the K-201 efficiency could not be read.

</details>

<details>
<summary><b>4. TEG dehydration contactor</b> · With hot inlet gas and a lower TEG circulation rate, does dry gas still meet 84 ppmv water?</summary>

`fpso_teg_dehydration.hsc`

**Situation.** A topside process engineer on an FPSO is reviewing the TEG dehydration contactor T-100. Seawater cooler fouling pushes the inlet gas from 30 °C up to 38-40 °C on some days, and the operations team wants to cut TEG circulation by 20-30 % to save regenerator fuel gas. The design basis is dry-gas water at or below 84 ppmv (about 4 lb/MMSCF), and this review covers the contactor only (the regenerator is out of scope).

**What the agent ran.** 23 tool calls, including rejected ones: reading (`status`, `case_overview`, `case_item` x2, `problems`, `studies_catalog`), a dynamics readiness check (`dynamics_readiness` x1, check only, nothing prepared or run), the change (`change_request_create` x2, `change_request_trial` x1), studies (`study_from_words` x2, `study_create_and_start` x2, `study_get` x5) and exports (`export_streams` x2, `export_study` x2). `change_request_trial` returned only a preview, so the water value for the 25 % cut came from a study.
- Test study: 2 runs to check the monitors, both converged.
- Main study: matrix of inlet gas temperature 30, 35, 38 and 40 °C by lean TEG 28, 30, 32, 36 and 40 kgmole/h (70-100 % of design), 21 runs with the base run, all 21 converged.
- Dynamics readiness: the tool's verdict is "cannot prepare" (columns are not yet supported).
- Exports: stream table (xlsx), study results (xlsx and csv).
- The open case was never changed and no apply request was made.

**Results.** Dry gas (OffGas) water in ppmv (H2O mole fraction x 10^6). An asterisk (*) marks a value above the 84 ppmv limit.

| Inlet gas temperature | 28 kgmole/h (70 %) | 30 (75 %) | 32 (80 %) | 36 (90 %) | 40 (100 %, design) |
|---|---|---|---|---|---|
| 30 °C | 65.1 | 65.2 | 65.2 | 65.4 | 65.6 |
| 35 °C | 86.1* | 86.2* | 86.2* | 86.3* | 86.4* |
| 38 °C | 101.4* | 101.4* | 101.4* | 101.4* | 101.5* |
| 40 °C | 112.8* | 112.8* | 112.8* | 112.8* | 112.7* |

TEG 25 % cut (40 to 30 kgmole/h, inlet 30 °C): dry-gas water 65.6 to 65.2 ppmv, rich TEG flow 46.06 to 35.72 kgmole/h.

**Interpretation.** The variable that decides the water limit is inlet gas temperature, not TEG circulation. At 30 °C every rate meets the limit, and from 35 °C every rate exceeds it, so the boundary lies between 30 and 35 °C. At a given temperature the spread between 70 and 100 % circulation is within 0.5 ppmv, so a 25 % cut meets the limit in the model only at 30 °C inlet, and on 38-40 °C days restoring the circulation does not fix it. The memo puts holding the inlet near 30 °C first and suggests trying the circulation cut only at 30 °C inlet, in steps. The limits are clear: every calculation fixed wet-gas water at 1,000 ppmv (in reality saturated water rises with temperature), and the tool could not read the column's stage count or specifications.

</details>

<details>
<summary><b>5. Associated gas compression on an FPSO</b> · Can the plant take more associated gas within compressor driver and cooler limits?</summary>

`fpso_gas_compression.hsc`

**Situation.** A topside process engineer on an FPSO is reviewing the associated gas compression system. In the rainy season seawater warms and the coolers cannot hold the 35 °C design outlet, reaching 40-45 °C, and there is a suspicion that heavier gas has raised compressor load. The engineer asked for a 40 °C cooler outlet change and a study of cooler outlet 30-45 °C against associated gas flow of 80-110 % of design.

**What the agent ran.** 23 tool calls, including rejected ones: reading (`status`, `case_overview`, `problems`, `studies_catalog`), the change (`change_request_create` and `change_request_trial`, once each), studies (`study_from_words` x3, `study_create_and_start` x3, `study_get` x6) and exports (`export_streams` x2, `export_report` x2, `export_study` x1).
- Study 1: associated gas flow 2,400 to 3,300 kgmole/h (80-110 % of design) at a fixed 35 °C cooler outlet, 8 runs with the base run, all 8 converged.
- Study 2: probe that sets cooler duty directly, 1 run, failed on a write error.
- The change tool accepted a cooler outlet temperature, but studies refused to change it, so the 40 °C change and the 30-45 °C axis were not computed. `change_request_trial` also returned only a preview.
- Exports: stream table (xlsx), flow study results (xlsx), case report (html). Eight tool problems are listed in the memo.
- The open case was never changed and no apply request was made.

**Results.** Copy study at a fixed 35 °C cooler outlet. Percentages in brackets are against the 4,500 kW drivers and 9,000 kW cooler rating. Bold marks values over a limit.

| Associated gas (kgmole/h, % of design) | K-100 (kW) | K-101 (kW) | E-101 (kW) | Export gas (kg/h) | Recycle (kg/h) |
|---|---|---|---|---|---|
| 2,400 (80 %) | 3,322 (73.8 %) | 2,950 (65.6 %) | 6,646 (73.8 %) | 57,709 | 32,749 |
| 2,550 (85 %) | 3,530 (78.4 %) | 3,135 (69.7 %) | 7,062 (78.5 %) | 61,322 | 34,786 |
| 2,700 (90 %) | 3,737 (83.0 %) | 3,319 (73.7 %) | 7,476 (83.1 %) | 64,917 | 36,853 |
| 2,850 (95 %) | 3,944 (87.6 %) | 3,502 (77.8 %) | 7,889 (87.7 %) | 68,509 | 38,923 |
| 3,000 (100 %) | 4,153 (92.3 %) | 3,689 (82.0 %) | 8,311 (92.3 %) | 72,159 | 40,904 |
| 3,150 (105 %) | 4,362 (96.9 %) | 3,875 (86.1 %) | 8,731 (97.0 %) | 75,802 | 42,890 |
| 3,300 (110 %) | **4,569 (101.5 %)** | 4,059 (90.2 %) | **9,144 (101.6 %)** | 79,392 | 44,961 |

**Interpretation.** At the design cooling condition (35 °C), both drivers and both coolers are within limits up to 105 % of design, and at 110 % K-100 and E-101 exceed theirs together. Interpolating, both limits are reached near 108 % of design (about 3,250 kgmole/h), which is a reference value only. Even at design flow K-100 and E-101 have only about 8 % margin, so if cooler outlets rise to 40-45 °C in the rainy season the limit could be reached at design flow. The memo recommends keeping hot-season throughput at or below 105 % of design for now, and, since the recycle supplies about one third of K-100 load, studying on a copy whether the V-102 high-pressure condensate can go to a separate treatment instead of back to the first-stage suction. The main limitation is that cooler outlet temperature could not be varied, so the rainy-season operating range cannot be set; compressor efficiency and a recent gas analysis are also needed.

</details>

<details>
<summary><b>6. Hydrocarbon dew point control on an FPSO</b> · Within the 1,400 kW summer chiller capacity, how far must the chiller outlet temperature rise?</summary>

`fpso_dewpoint_control.hsc`

**Situation.** A gas processing engineer on an FPSO is reviewing the export gas hydrocarbon dew point (HCDP) control system. The sales gas contract requires a hydrocarbon dew point at or below 0 °C at transport pressure. A colder chiller outlet makes the dew point safer but raises propane refrigeration compressor power. In summer the available chiller duty is limited to 1,400 kW, and associated gas flow may rise 10 % above the 2,800 kgmole/h design. The engineer asked for a change raising the chiller outlet to -10 °C and a study of chiller outlet -20 to -5 °C against feed flow of 90-110 % of design.

**What the agent ran.** 29 tool calls, including rejected ones: reading (`status` x2, `case_overview`, `problems`, `case_item`, `studies_catalog`), the change (`change_request_create` and `change_request_trial`, once each), studies (`study_from_words` x2, `study_create_and_start` x2, `study_get` x10) and exports (`export_streams` x3, `export_report` x2, `export_study` x2). `change_request_trial` returned only a preview (`solved: false`), so, as the tool advised, the change was run as a study.
- Study 1: trial of the -10 °C change, 2 runs with the base run, both converged.
- Study 2: matrix of chiller outlet -20, -17.5, -15, -12.5, -10, -7.5 and -5 °C by associated gas flow 2,520 to 3,080 kgmole/h (90-110 % of design), 36 runs with the base run, all 36 converged.
- Exports: stream table (xlsx), both study results (xlsx), case report (html).
- The open case was never changed and no apply request was made.

**Results.** Design flow, chiller outlet -15 to -10 °C. The COP at -10 °C was not given, so the memo reports a range between 2.4 and 3.1.

| Item | -15 °C (current) | -10 °C (proposed) | Change |
|---|---|---|---|
| E-301 chiller duty | 1,569.8 kW | 1,169.8 kW | -400.0 kW (-25.5 %) |
| Compressor power (via COP) | 654 kW (COP 2.4) | 377-487 kW (COP 3.1-2.4) | lower |
| E-302 warm-side duty | 1,545.8 kW | 1,450.9 kW | -94.9 kW |
| Sales gas flow | 2,176.8 kgmole/h (43.62 MMSCFD) | 2,286.5 kgmole/h (45.82 MMSCFD) | +109.7 kgmole/h (+5.0 %) |
| Sales gas nC4 mole fraction | 0.0095 | 0.0114 | heavier |
| LTS condensate | 623.2 kgmole/h | 513.5 kgmole/h | -109.7 kgmole/h |
| NGL product | 14,310 kg/h (25.69 m³/h) | 12,240 kg/h (22.04 m³/h) | -2,070 kg/h (-14.5 %) |
| NGL product temperature | -40.9 °C | -34.9 °C | +6.0 °C |

In the study (model E-301 basis) the lowest chiller outlet that keeps the 1,400 kW summer limit at design flow (100 %) is about -12.9 °C (linear interpolation between grid points).

**Interpretation.** Taken at face value, the -15 °C setting cannot process design flow in summer (even 90 % flow needs 1,413 kW), while -10 °C stays inside the limit up to 110 % flow (1,287 kW). But the gas-gas exchanger heat balance does not close: the cold side E-300 removes 1,833.2 kW while the warm side E-302 receives only 1,545.8 kW, a 287.4 kW gap. The memo corrected for this with E-300 + E-301 - E-302 and found that at design flow even -10 °C needs 1,552 kW, over the summer limit, and that about -7 °C would be needed to stay within it. The two views differ enough that modelling the exchanger as one unit and re-solving should come first. The dew point cannot be checked directly with this case: it has no dew point or phase envelope result, the feed composition ends at butane (no C5+), and the contract transport pressure was not given. Raising the chiller temperature makes the sales gas heavier and shrinks the dew point margin. Checking it needs an extended GC analysis, the transport pressure, a cricondentherm calculation and measured HCDP analyzer values.

</details>

<details>
<summary><b>7. Fuel gas conditioning with the preheater bypassed</b> · Can the gas turbines run on fuel gas with the preheater E-400 bypassed?</summary>

`fpso_fuel_gas_conditioning.hsc`

**Situation.** A utilities and power engineer on an FPSO must bypass the fuel gas preheater E-400 for several days because of hot water system maintenance. The gas turbine maker requires the fuel gas to be at least 28 °C above its hydrocarbon dew point, with no liquid ahead of the fuel nozzles. During maintenance, winter seawater can pull the feed gas temperature down to 25 °C. The engineer asked for a no-preheat change, a study of feed gas 25-35 °C against fuel flow of 900-1,200 kgmole/h, and the superheater outlet temperature required.

**What the agent ran.** 50 tool calls, including rejected ones: reading (`status`, `case_overview`, `problems`, `studies_catalog`, `case_item`), the change (`change_request_create` and `change_request_trial`, once each), studies (`study_create_and_start` x3, `study_get` x33) and exports (`export_streams` x2, `export_report` x2, `export_study` x3). `change_request_trial` returned only a preview (`solved: false`), so the numbers come from studies.
- Study 1: check of the no-preheat change (E-400 outlet 35 °C), 2 runs with the base run, both converged.
- Study 2: no preheat, E-401 outlet held at 60 °C, feed gas 25, 28, 31 and 35 °C by fuel 900, 1,000, 1,100 and 1,200 kgmole/h, 16 runs, all 16 converged.
- Study 3: E-401 outlet set to the dew point (KO drum gas temperature) plus 28 °C, rounded up, and re-run, 12 runs, all 12 converged.
- Exports: stream table (xlsx), three study results (xlsx), case report (html).
- The open case was never changed and no apply request was made. The change request (cr-bf2700aa) was trial-only and remains unapplied.

**Results.** No-preheat trial (E-400 outlet = 35 °C, 1,100 kgmole/h, E-401 outlet kept at 60 °C).

| Item | Current (70 °C preheat) | No preheat (35 °C) | Limit |
|---|---|---|---|
| PCV-400 outlet temperature | 47.8 °C | 8.5 °C (vapour fraction 0.986) | - |
| V-400 liquid | 0 kg/h | 688 kg/h (15.2 kgmole/h) | 300 kg/h |
| Gas to turbines | 1,100 kgmole/h | 1,084.8 kgmole/h | - |
| E-401 duty | 196.0 kW | 791.8 kW | 450 kW |
| E-400 duty | 679.4 kW | 5.9 kW | - |

In the operating-range study (16 combinations) KO drum liquid ranged from 563 kg/h (feed 35 °C, 900 kgmole/h) to 2,330 kg/h (25 °C, 1,200 kgmole/h), and E-401 duty at a 60 °C outlet was 648-905 kW, over the 450 kW rating in every case. With the outlet lowered to dew point + 28 °C (31-37 °C), E-401 duty is at most 438.3 kW at 1,100 kgmole/h or less, within rating.

**Interpretation.** The KO drum decides it. In every combination of feed 25-35 °C and fuel 900-1,200 kgmole/h the liquid exceeds the 300 kg/h handling capacity, with a high-level trip risk, so no range for operating without preheat was found in this study. The superheater fits within rating at 1,100 kgmole/h or less if its setpoint is lowered to dew point + 28 °C, but a separate way to handle the KO drum liquid is still required. The memo therefore does not recommend simply bypassing E-400 and asks to look first at a substitute heat source (such as temporary heating) for the maintenance period. Limits: the tool gave no dew point property, so the KO gas temperature stood in for it; the model composition has no C5+ or water; and the bypass was modelled as an E-400 outlet of 35 °C, which leaves the 50 kPa pressure drop in place.

</details>

<details>
<summary><b>8. CO2 compression for CCS in winter</b> · In winter, is it safe if the E-503 outlet falls to 20 °C (no liquid CO2, compressor limits)?</summary>

`ccs_co2_compression.hsc`

**Situation.** A process engineer on a CCS project is reviewing winter operation of a four-stage compression system that sends captured CO2 to a subsea storage pipeline. When seawater drops to 8 °C and the temperature control valve fails to hold, the E-503 outlet can fall to 15-20 °C. The fourth-stage suction (about 4,700 kPa) is near the CO2 critical point, so if it gets too cold, liquid CO2 can form in V-503 and reach the K-504 suction. The engineer asked for a change lowering the E-503 outlet to 20 °C and a study of E-503 outlet 15-35 °C against CO2 flow of 100-140 t/h.

**What the agent ran.** 59 tool calls, including rejected ones: reading (`status`, `case_overview`, `problems`, `studies_catalog`), the change (`change_request_create` and `change_request_trial`, once each), studies (`study_from_words` x1, `study_create_and_start` x2, `study_get` x44) and exports (`export_streams` x2, `export_report` x2, `export_study` x2).
- Change trial: inside `change_request_trial` one copy run converged (it showed only temperature, duty and power, so the same condition was re-checked with a study).
- Study 1: check of E-503 outlet 20 °C (125 t/h), 2 runs with the base run, both converged.
- Study 2: E-503 outlet 15, 20, 25, 30 and 35 °C by CO2 100, 110, 120, 130 and 140 t/h, 26 runs with the base run, all 26 converged (about 80 s per run, about 38 min in total).
- Exports: stream table (xlsx), two study results (xlsx), case report (html).
- The open case was never changed and no apply request was made.

**Results.** E-503 outlet 20 °C change trial (125 t/h, on a copy).

| Item | 30 °C (current) | 20 °C (winter) | Change |
|---|---|---|---|
| V-503 liquid | 0 kg/h | 0 kg/h | none |
| Stage 4 suction temperature / density | 30 °C / 110.97 kg/m³ | 20 °C / 122.41 kg/m³ | density +10.3 % |
| Stage 4 suction dew-point margin | 20.52 °C | 10.52 °C | 0.52 °C above the 10 °C requirement |
| K-504 power | 2,582.6 kW | 2,362.7 kW | -219.9 kW |
| Four-stage total power | 12,922.7 kW | 12,702.9 kW | -219.9 kW |
| E-503 / E-504 duty | 4,797.5 / 8,010.1 kW | 5,317.5 / 7,270.3 kW | E-503 +520 kW |
| Stage 4 discharge temperature | 140.2 °C | 126.3 °C | -13.9 °C |

In the study, the range that meets all of dew-point margin at least 10 °C, K-504 at most 3,000 kW, total at most 14,000 kW and V-503 liquid 0 is E-503 outlet 20 to 35 °C and CO2 flow 100 to 130 t/h (on a 5 °C, 10 t/h grid). The stage 4 suction dew point stayed at 9.48 °C regardless of flow or temperature, and V-503 liquid was 0 kg/h in all 26 runs.

**Interpretation.** In the model, liquid CO2 forms at or below the stage 4 suction dew point of 9.48 °C, but the real lower bound is set by the maker's requirement of at least 10 °C above dew point. The calculated floor is therefore 19.48 °C, and running at 20 °C leaves only 0.52 °C of margin. A case where the TCV fails to hold at 8 °C seawater and the outlet drops to 15-20 °C breaks that requirement. Power falls as the outlet gets colder (about 220 kW per 10 °C at 125 t/h), but what limits winter power is flow, not temperature: at 140 t/h the total exceeds its limit at every temperature. The memo recommends a winter setpoint of 25 °C (15.5 °C dew-point margin), a low-temperature alarm and interlock at 20 °C or above, and CO2 flow of 130 t/h or less. Limits: the composition has no water, so water separation in V-501 to V-503 and hydrates cannot be judged with this model; the property package was not reported; and the compressors use a fixed 78 % adiabatic efficiency with no performance curves, so surge margin is not reflected.

</details>

<details>
<summary><b>9. FSRU regasification: night turndown and ship-to-ship transfer</b> · Can the FSRU turn down and take more BOG without venting from the recondenser?</summary>

`fsru_regas_recondenser.hsc`

**Situation.** An FSRU operations engineer must cut send-out to 100 t/h at night, and BOG rises to 12 t/h during ship-to-ship (STS) cargo transfer. With low send-out and high BOG, the recondenser may not absorb all the BOG and V-601 vents to flare, which is not allowed in normal operation. The candidate fix is raising the recondenser pressure from 800 to 1,000 kPa. The engineer asked for a change trial, a send-out × BOG study, a pressure comparison and a memo, and no apply request.

**What the agent ran.** Reading state and structure (`status`, `case_overview`, `problems`, `case_item` x2, `studies_catalog`), drafting the change and solving it on a copy (`change_request_create`, `change_request_trial` once, with vent and pump power named in `watch`), two studies (`study_create_and_start`) and exports (stream table, two study results, HTML report). The agent waited for each study in the same session with `study_get`.
- Change: cargo LNG 400 to 150 t/h, solved on a copy, converged.
- Study 1: recondenser 800 kPa, LNG 100 to 450 t/h (50 t/h steps) × BOG 6 to 12 t/h, 32 runs, all converged.
- Study 2: recondenser 1,000 kPa, same grid, 32 runs, all converged.
- The open case was never changed and no apply request was made.

**Results.**

| BOG (t/h) | Lowest send-out with zero vent (800 / 1,000 kPa) | K-601 power (kW, 800 / 1,000 kPa) | Recondenser inlet at 100 t/h (°C, 800 / 1,000) |
|---|---|---|---|
| 6 | 106 / 106 t/h | 371.5 / 428.0 | -148.3 / -147.6 |
| 8 | 108 / 108 t/h | 495.3 / 570.6 | -144.6 / -143.7 |
| 10 | 110 / 110 t/h | 619.1 / 713.3 | -141.0 / -140.0 |
| 12 | 112 / 112 t/h | 742.9 / 855.9 | -137.6 / -136.5 |

Night change (LNG 150 t/h): vent 0, send-out 159 t/h, P-601 89.4 kW, P-602 1,178.7 kW, E-601 28,324.2 kW.

**Interpretation.** All 64 runs had zero vent, so the lowest send-out sits at the study's lower bound (LNG 100 t/h) and the effect of 1,000 kPa cannot be told apart in this range. The real limit is the compressor: at 12 t/h BOG, K-601 needs 742.9 kW against its 700 kW rating, and at 1,000 kPa it is over from 10 t/h (713.3 kW). The memo recommends keeping 800 kPa and recalibrating the model against plant vent events before re-evaluating. Limits: V-601 is an adiabatic equilibrium flash with no contact efficiency or heat ingress, and pump and compressor efficiencies are fixed regardless of flow.

</details>

<details>
<summary><b>10. SAF two-stage flash stabilization (Steady-State + 300 s Dynamics)</b> · End-to-end creation from words, Dynamics conversion, and valve/level step transient simulation</summary>

`saf_hp_lp_flash_stabilization_dyn.hsc`

**Situation.** A process engineer wants to test end-to-end Sustainable Aviation Fuel (HEFA/FT C8–C14) modeling in Aspen HYSYS V11 — from natural-language flowsheet creation and steady-state mass balance through automatic Dynamics conversion and a 300-second control-loop disturbance run.

**What the agent ran.** Built on v0.10.54 with explicit owner approval at each HYSYS-mutating gate:
- `new_case_from_words(dynamics_ready=True)` → copy-check converged in 48 s → `request_open_new_case` (owner approved) → `case_overview` verified 0.00 kg/h mass balance closure.
- `dynamics_readiness` confirmed all 9 units ready (`VLV-100`, `VLV-101`, `VLV-102`, two overhead gas valves, `V-100`, `V-101`, `LIC-V-100`, `LIC-V-101`).
- `dynamics_prepare` (owner approved) converted a copy to `saf_hp_lp_flash_stabilization_dyn.hsc` (`PASS`, P/F specs + `LIC-V-100`/`LIC-V-101` auto PID tuning written and readback-verified) → `request_open_dynamics_case` (owner approved).
- `request_dynamics_run` (owner approved) ran 300 s in Aspen HYSYS Dynamics with two scheduled steps: `VLV-100` opening to 60 % at `t = 30 s`, then `LIC-V-100` level setpoint from 50 % to 55 % at `t = 150 s`, recording 8 variables and exporting the 8-panel plot via `dynamics_run_figure`.

**Results.**

| Signal | Initial (`t = 0 s`) | End (`t = 300 s`) | Dynamic behavior |
|---|---:|---:|---|
| `VLV-100 Opening` | 50.0 % | 60.0 % | Stepped at `t = 30 s`; brief pulse in `V-100` pressure, immediately stable at 40.00 bar |
| `LIC-V-100 Output` | 50.0 % | ~32.0 % | Proportional drop to 40 % at `t = 150 s`, integral action reaches ~31.7 % around `t = 270 s` then begins recovery |
| `V-100 Level` | 50.0 % | ~54.0 % | Smooth monotonic rise toward 55 % setpoint with zero overshoot |
| `V-100 Pressure` | 40.00 bar | ~40.17 bar | Gentle +0.17 bar rise as liquid holdup compresses vapor space |
| `V-101 Level` / `Pressure` | 50.0 % / 4.50 bar | ~47.5 % / ~4.27 bar | Downstream LP drum level and pressure dip while HP drum accumulates holdup |
| `LIC-V-101 Output` | 50.0 % | ~38.2 % | Product valve gradually throttles to protect LP drum level |
| `SAF_Product Mass Flow` | 77,318 kg/h | ~56,500 kg/h | Temporary ~27 % dip during HP drum accumulation before settling back |

**Interpretation.** The entire workflow from natural-language description to converged steady-state mass balance (97.0 wt% SAF recovery), automated Dynamics preparation, and 300-second closed-loop PID transient response ran smoothly end to end. Scope note: automatic `dynamics_prepare` currently covers valve and separator trains (adding coolers, compressors, or columns requires manual Dynamics setup).

</details>

<details>
<summary><b>11. Deepwater FPSO production facility: built from words, then tidied</b> · Can a whole deepwater FPSO be built from words with public data, and its PFD tidied?</summary>

`guyana_deepwater_fpso_production.hsc` (after the tidy, `guyana_deepwater_fpso_production_v2.hsc`)

**Situation.** The request was one case covering the whole facility, from the seabed to the topsides, based on public data for a deepwater FPSO (Liza Unity class: 220,000 bopd oil, 400 MMscfd gas, 250,000 bwpd water injection, about 1,700 m water depth, six 12-inch production lines with steel lazy-wave risers). The subsea pipes were to be close to real dimensions, and the PFD was to be tidied at the end.

**Design input.**
- Fluid: Peng-Robinson, 16 components (N2, CO2, C1 to C10, n-C15, n-C20, H2O). A 31.9 API crude with about 26 mol% produced water.
- Subsea: six production lines from three drill centres, each 2,600 kmol/h at 160 bar and 85 °C. Flowlines of 3,600 to 6,600 m (elevation +50 to +150 m), then risers of 2,700 m (elevation +1,700 m). Every pipe has 0.273 m inside diameter, 0.3238 m outside diameter, 0.000046 m roughness and 10 segments.
- Topsides: inlet choke to 21 bar, three three-phase separator stages (21, 6 and 1.8 bar), crude cooling to 45 °C and an export pump to 4 bar, three gas compression stages (6.2, 21 and 70 bar, each with a 40 °C cooler and a scrubber), a fuel gas split, two gas injection stages (180 and 350 bar) and seawater injection at 310 bar.

**What the agent ran.** `new_case_from_words` made the draft; the agent answered the app's questions with `new_case_answer` and revised the draft a few times with `new_case_revise`. Once the copy solve converged it filed `request_open_new_case`, and a person approved it in the app. It then previewed the new layout with `pfd_tidy_preview` and filed `request_pfd_tidy`, approved the same way. Finally it tried to fix the riser elevation and the TEE-100 split with `change_request_create` and `change_request_trial`.
- Component splitter X-100, standing in for TEG dehydration, kept the copy check from finishing, so it was removed and the V-105 gas goes straight to TEE-100.
- The tidy placed 129 icons in 27 columns and saved a new version file, `_v2.hsc`. The HYSYS process (PID) stayed the same.

**Results.**

| Point | Pressure | Temperature | Flow | Note |
|---|---:|---:|---:|---|
| One production line, inlet | 160 bar | 85 °C | 163.1 t/h | vapour fraction 0.098 |
| Six flowline outlets | 157.3 to 158.6 bar | 85.0 °C | 163.1 t/h per line | vapour fraction 0.10 to 0.11 |
| Six riser outlets | 156.2 to 157.5 bar | 85.0 °C | 978.5 t/h in total | |
| HP separator V-100 | 21 bar | 77.7 °C | gas 146.0, oil 762.4, water 70.1 t/h | |
| Stabilised crude (P-100 outlet) | 4 bar | 45.1 °C | 733.0 t/h | E-102 duty 19,655 kW |
| Produced water (MIX-101) | 1.8 bar | 78.1 °C | 70.1 t/h | |
| Main compressor K-102 | 70 bar | 179.5 °C | 162.9 t/h | 9,917 kW |
| Gas injection K-103 → K-104 | 180 → 350 bar | 119.8 / 83.5 °C | 75.5 t/h | 2,824 kW, 1,879 kW |

**Interpretation.** A 42-unit case with six subsea lines, three separation stages, gas compression and injection was built from words and converged. After the tidy the production lines stand in a column on the left, and separation and compression run in one line to the right, so the PFD reads in process order. Three values need fixing before the numbers can feed a design review.
- The riser elevation of +1,700 m did not reach the solve. Each riser loses about 1.1 bar, while the hydrostatic head alone, at a mixture density of 545 kg/m³, is about 90 bar. A change request could not set pipe elevation either.
- TEE-100 splits 50/50, so fuel gas is 75.5 t/h against a design of 4 % (about 6.0 t/h). A change request for the ratio was stopped in the copy trial.
- Seawater injection went in as 100 kmol/h (1.8 t/h) instead of 1,650 m³/h, and the product names (Stabilised Crude, Gas Injection, Water Injection) became default names such as `P-100-Out`.
- The pipes are adiabatic, because no ambient temperature or heat transfer coefficient was given.

</details>

## Are you an agent?


If you are an AI coding agent that was asked to install or use this plugin, this section is for you. Follow it in order and report back to the user in their language.

**What this is.** A thin plugin. It holds manifests and a short skill guide only. The tools (52 of them) come from the engine of the HYSYS Companion desktop app installed on the user's Windows PC, started as a local stdio MCP server:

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
- For a new case, write the spec yourself and call `new_case_from_spec`; it needs no AI account in the app. `new_case_from_words` uses the app's own AI and answers `in_app_ai_not_configured` when there is none.
- For a change to the open case, send `operations` and `parameter_ops` that you write; those need no AI account in the app either.
- Reading, checking and trying a change on a copy run at once. Anything that changes HYSYS or opens a case is a `request_*` tool: it only files a request and waits for the owner. While it is pending or running, call `request_status` again, then go on. Do not ask the user to report the approval.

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
- **The app does not need its own AI account.** Your AI tool writes the new case or the change, and the app checks and solves it. Only `new_case_from_words` uses the AI account set in the app. This needs app v0.10.69 or later.
- **A value HYSYS calculates cannot be set.** The app says which specified value it comes from, so you can change that one instead.
- **HYSYS does one job at a time.** If the app and an AI tool both run heavy work, one waits.
- **Installing or updating the app drops the connection.** Restart the AI tool session.
- AI tools running in WSL can start the app engine on the Windows side too.

## Troubleshooting

<details>
<summary>The tools do not show up, or the connection fails.</summary>

Check that `%LOCALAPPDATA%\Programs\HYSYS AI Companion\hysys-sidecar.exe` exists. If it does not, install the app and restart the AI tool.
</details>

<details>
<summary>Antigravity CLI (<code>agy</code>) lists hysys-companion but shows no tools.</summary>

Antigravity shares one budget between skills, workflows, agents and MCP tools. When many skills sit in the default `~/.gemini/skills` folder, it drops the MCP tools first. Move that folder somewhere else (or remove the link to it) and list it in `~/.gemini/config/skills.json` instead, then restart `agy`:

```json
{"entries": [{"path": "/path/to/your/skills"}]}
```

Your skills keep working, and the HYSYS Companion tools come back.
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
