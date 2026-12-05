# The Bitcoin Ethics Benchmark

Public site: https://www.nikete.com/bitcoin-ethics/

An AI-assisted, pluralist assessment of cryptographic migration and legacy-coin
policies. It operationalizes eleven philosophical lenses as 33 criteria with
165 anchored descriptions, then assesses proposals under three hypothetical
scenarios. It is a contestable analyst interpretation, not expert consensus,
cryptographic certification, empirical welfare measurement, or a forecast.

## Design

- Buildless HTML, CSS and JavaScript; no application backend or tracking.
- Existing GitHub Pages deployment; all files are scoped to `bitcoin-ethics/`.
- Policy rows and technical components have separate views.
- Only a fully assessed policy lens receives a mean. Missing judgments are
  explicit `unresolved` or `not_applicable` records, never zero-filled.
- All scores, ranges, rationales, assumptions, sources and counterarguments are
  inspectable. Noncompensable objections remain visible alongside arithmetic.
- Scenario changes are absolute records, with explicit inheritance for reviewed
  unchanged judgments. No hidden score adjustment or overall moral total.
- The BIP 361 draft and a conditional BIP 361 + Hourglass package are separate
  records. The latter assumes dependencies are completed; it is not a deployed
  or newly numbered BIP.
- Deep links preserve scenario, selected proposals and an open assessment.

## Reproduce

Run from any directory:

```sh
python3 bitcoin-ethics/scripts/build-data.py
node --check bitcoin-ethics/app.js
```

The build script reads the explicit analyst judgments in `research/`, validates
identifiers, full coverage, score bounds, ranges and references, then writes
`data/benchmark.json`, the individual JSON exports, the expanded CSV and SHA-256
manifest. It does not call a model or recalculate moral judgments from generic
security features. No dependencies beyond Python's standard library.

To assess another proposal, download `data/scoring-worksheet.csv`. Identify its
version and scenario, then fill the criterion scores, ranges, evidence and
counterarguments. Use `unresolved` for an in-scope question without sufficient
evidence and `not_applicable` only for a genuine scope boundary. Do not average
incomplete lenses or infer an overall winner from a component's narrow scope.

Serve the repository or this directory with an ordinary static server. The
canonical deployment uses the existing Jekyll/GitHub Pages build. Plain HTML
without front matter and its relative assets are copied through unchanged.

## Review and changes

Research snapshot: **5 December 2026**. Source revisions are pinned when available.
The input corpus distinguishes primary facts from comparator assumptions.

Factual corrections and normative disagreements should be filed separately when
possible. Changes to anchors require rescoring or an explicit compatibility
statement. Add a new scenario or proposal as new records; do not quietly change
an authored proposal's timetable or ascribe hypothetical guarantees to a draft.

The first release was produced through parallel AI-assisted research and scoring,
followed by integration checks. This is not independent expert-panel validation
and no inter-rater reliability is claimed. Referenced authors have not endorsed
the application of their work used here.

Source material remains under its own license. Original project files use the
repository's existing license.
