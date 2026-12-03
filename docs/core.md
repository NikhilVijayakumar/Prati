# Documentation Core

Start here. This file explains how Prati's documentation is organized, which source wins when they disagree, and how to keep them in step. Agents and contributors read it before touching other documentation. Project rules for agents are in [AGENTS.md](../AGENTS.md).

## Layers and authority

From most to least authoritative:

1. **Implementation** (`src/`) and its tests describe what the library does today.
2. **OpenSpec changes** (`openspec/`) describe intended behavior of a change: proposal, delta specs, UI contract, design and tasks. Archived changes are history.
3. **Requirement packages** (`docs/requirements/`) hold requirement IDs, scenarios and open decisions; `raw-coverage.md` records which raw documents are covered by knowledge.
4. **Knowledge** (`knowledge/`, Open Knowledge Format) holds short, independent concepts. Concepts are drafts with revision-pinned sources; they record documented intent, not proof of implementation.
5. **Raw documents** (`docs/raw/`) are historical source material: the design guide, rules, feature and architecture notes, audit prompts and templates. They explain intent and conventions but can be out of date.

When layers disagree, trust the one higher in the list, flag the mismatch, and record it as an open decision or fix the lower document. Do not silently reconcile.

## Reading order

1. `README.md`: what Prati is and how to use it.
2. This file.
3. `knowledge/index.md`: search existing concepts first.
4. `docs/requirements/README.md` and the relevant requirement package.
5. `openspec/` for the change you are working on, and `openspec/schemas/frontend/schema.yaml` for the workflow.
6. `docs/raw/` for deeper background (`docs/raw/design-system/design.md` is the design guide).

## Folder structure

```
README.md            project purpose and usage
CHANGELOG.md         release notes
AGENTS.md            instructions for agents
docs/
  core.md            this file
  index.md           AI-oriented overview and navigation
  requirements/      requirement packages, mapping, raw coverage
  raw/               historical source material
  releasing.md, packaging.md   release process
knowledge/           OKF concepts, profile, index and log
openspec/            changes (proposal, specs, ui-spec, design, tasks) and schema
src/                 the library
```

## Changing behavior

Use the frontend OpenSpec lifecycle: proposal, delta specs, UI contract, design, tasks, implementation, verification. Search knowledge first, reference the relevant concepts and requirement IDs, and explain which UI sections do not apply to a non-visual change. Existing knowledge and requirements are drafts until reviewed; distinguish documented intent from verified behavior and never present Gherkin prose as an executed test.

## Keeping documents in step

- **Knowledge:** add or update a concept in `knowledge/concepts/` (or the matching folder), list it in its folder `index.md`, append a dated entry to `knowledge/log.md`, then run `python scripts/verify_knowledge.py`. Concepts link only inside the bundle or to external URLs; they never depend on requirements, changes or code.
- **Raw coverage:** after adding or removing tracked files under `docs/raw/`, or changing concept sources, run `python scripts/knowledge_coverage.py` (and `--check` to verify).
- **OpenSpec:** run `openspec validate <change>` for every change you touch.
- **Citations:** a factual claim names its source file; if sources disagree, say so; if a claim has no source, mark it "needs verification".

## Verification before a release

`npm run lint`, `npm test -- --run`, `npm run build`, `npm pack --dry-run`, `python scripts/verify_knowledge.py`, `python scripts/knowledge_coverage.py --check` and `openspec validate` for each change. Report failures and skipped checks honestly. Release steps are in [releasing.md](releasing.md).

## Answering questions and auditing

- Answer from the highest layer that covers the question, cite the files, and say clearly when nothing covers it.
- When auditing documents, look for contradictions, orphan concepts (no inbound link), missing concepts for implemented components, outdated numbers (versions, component counts, token values) and references to things that no longer exist. Return findings with suggested fixes; do not edit during an audit unless asked.
- Compare documentation with `src/` during validation: undocumented behavior, outdated claims and features present in code but absent from docs are all findings.

## Rules

- Do not modify `docs/raw/` to rewrite history; correct a raw document only to fix a factual error, a broken reference or a name that no longer applies, and say so in the commit.
- Do not invent facts or contracts.
- Ask when uncertain; do not resolve conflicts silently.
- Keep file names lowercase with hyphens for new knowledge pages.
- Preserve unrelated working-tree changes.
