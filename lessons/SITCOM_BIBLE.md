# Footnote Files — Year 9 History Sitcom Bible

## Show Premise
**Footnote Files** is a mockumentary comedy set in **Room H4** (Year 9 History Archive Studio, Singapore (warm Year 9 tone)). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 9 History** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `meera` | MEERA DEVI, 13 | `af_bella` | Year 9 historian · Mixes up 1914 and 1918 until the timeline intervenes. |
| `mr_hall` | MR HALL | `bm_george` | Year 9 History Teacher · Evaluates sources & turning points calmly. |
| `ledger` | LEDGER | `am_puck` | Chronicle card · Keeps 20th-century dates and treaties strictly ordered. |
| `lens9` | LENS | `bf_emma` | Source-critique orb · Checks origin, purpose and reliability. |
| `seal` | SEAL | `af_sky` | Treaty shield · Weighs long-term causes against short-term triggers. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "hst9"]`.

## Visual Kit (`lessons/engine/hst9.js`)
- `hst9Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `hst9Title(parent, epLine)` — Cold-open / title card for **FOOTNOTE FILES**.
- `hst9Room(parent)` & `hst9StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `hst9Cast(parent, kind, o)` — Animated cast puppets (`meera, mr_hall, ledger, lens9, seal`).
- `hst9Card`, `hst9Steps`, `hst9Compare`, `hst9Stamp`, `hst9QuizScene(S, o)`.
