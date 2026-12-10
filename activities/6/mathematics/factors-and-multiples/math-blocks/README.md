# Number Garden — Class 4 Blockly maths

A standalone HTML/CSS/JavaScript app. Serve this repository over HTTP and open `activities/6/mathematics/factors-and-multiples/math-blocks/index.html`. No build step is required. Blockly 12.3.1, the lesson logic, and CSS are embedded in `index.html`. Control icons load from the matching versioned jsDelivr package; fonts load from Google Fonts with system fallbacks. The separate CSS/JavaScript files are editable sources; keep their embedded copies in `index.html` in sync when changing them.

For iframe setup, challenge levels, hidden controls, and quiz messaging, see [EMBED.md](EMBED.md).

## URL parameters

```text
activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=multiples&numbers=4&end=6
activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=lcm-multiples&numbers=4,6&end=12
activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=hcf-prime-factor&numbers=12,18,24
```

- `mode`: one of the modes below. Default: `multiples`.
- `level`: `tutorial`, `beginner` (default), `easy`, `normal`, `medium`, `hard`, `expert`, `master`, or `legendary`. `challengeLevel` is also accepted when `level` is absent.
- `hideLevel`, `hideMode`, `hideInput`: `true`/`1` hides and disables the corresponding controls; `false`/`0` (default) shows them. `hideInput` covers both numbers and the multiples count. See [EMBED.md](EMBED.md) for restore precedence.
- `numbers`: 1–4 comma-separated positive whole numbers, each 1–100. LCM/HCF lessons require at least two. Default: `4` for multiples/factors, `4,6` otherwise.
- `end`: number of multiples **per input number**, not the largest output value. Integer 1–100, default 12. For example, `numbers=4&end=6` yields 4, 8, 12, 16, 20, 24. Shown only for listing multiples lessons (labelled “Multiples per number” for LCM listing). Short lists may have no intersection; students are prompted to increase end.
- `parentOrigin`: optional exact trusted HTTP/HTTPS origin, e.g. `https://quiz.example.com` (no trailing slash). When supplied, only that parent origin is accepted, and a readiness notification is sent there. Without it, messages are accepted from any HTTP/HTTPS immediate parent, matching `quiz-embed.html`.

The adventure menu covers these canonical modes:

| Topic | Modes |
| --- | --- |
| Lists | `multiples`, `factors`, `lcm-multiples`, `hcf-factors` |
| Common division ladder | `lcm-division`, `hcf-division` |
| Prime factorisation | `lcm-prime-factor`, `hcf-prime-factor` |
| Prime factor trees | `lcm-factor-tree`, `hcf-factor-tree` |
| Euclidean remainders | `lcm-euclidean`, `hcf-euclidean` |
| Repeated subtraction | `lcm-subtraction`, `hcf-subtraction` |
| Binary GCD | `lcm-binary`, `hcf-binary` |
| Product relationship | `hcf-lcm-relationship` |
| Other LCM methods | `lcm-coprime`, `lcm-incremental`, `lcm-pairwise`, `lcm-brute-force` |

`gcd`, `hcf-listing`, and `hcf-set-intersection` alias `hcf-factors`; `lcm-set-multiples` aliases `lcm-multiples`. Advanced methods are marked “extra” in the menu. Inputs, including duplicate numbers and 1, are supported. Expensive search methods have an execution budget and recommend a faster method instead of freezing the page. Traces are capped at 240 entries.

## Learning flow

Students drag lesson-specific blocks into a START → STOP chain. Tutorial keeps the block tray in solution order. All other levels shuffle the tray on load, challenge changes, and Start over. Easy adds 1 extra block, Normal adds 2, and Medium through Legendary add 3 distinct blocks that are not needed for the lesson. The coach checks ordering and loop nesting and detects disconnected blocks without displaying the solution sequence. Clues are hidden by default. Tutorial through Medium have unlimited clues and a worked example. Hard/Expert/Master allow 3/2/1 clues respectively, with no worked example. Legendary has neither clues nor a worked example. Each “Ask for a clue” click reveals only the current next step; editing the recipe hides that clue, so students must ask again for another. “Add this block” is available only after requesting that clue and offers an alternative to dragging. “Show a worked example” builds the complete recipe; it is an explicit teaching aid, not an assessment lock. Start over keeps the selected challenge and does not refill its clue budget. A valid change of level, mode, numbers, or end begins a fresh adventure with a new budget.

Multiples use an actual repeat block with an add-to-list child, producing a list for each number. Intersection, minimum, maximum, print, and method-specific blocks perform their named operations. Advanced blocks encapsulate whole algorithm steps, with the operations shown in the results trace; this is a guided maths sequencing app rather than a general-purpose programming IDE. Validation expects the lesson recipe rather than accepting arbitrary equivalent programs. Run interprets the connected, validated blocks without `eval` or executing student JavaScript. Answers and lists render as text.

For a longer listing lesson, increase end. Changing the adventure applies immediately; changing numbers or end applies after a 500 ms pause or when leaving the field. A valid changed challenge resets the workspace. Invalid input displays guidance and preserves the current challenge. There is no New adventure button. There is no automatic local persistence: the parent saves the workspace using the protocol below.

## Quiz parent protocol

Uses the same message names as [`quiz-embed.html`](../quiz-embed.html) and the [shared protocol guide](../IDE_EMBED_PROTOCOL.md). `code` is still a **string**, containing a Number Garden JSON envelope instead of HTML or JavaScript:

```js
{
  app: 'number-garden',
  version: 1,
  config: { mode: 'lcm-multiples', numbers: [4, 6], end: 12, level: 'beginner' },
  cluesUsed: 0,
  workspace: /* Blockly.serialization.workspaces.save(workspace) */
}
```

The stored config normally takes precedence over URL parameters on restore so saved blocks reopen with their original challenge. When a control is hidden, its launch URL values take precedence for that setting. Saved clue usage is restored; restoring the same adventure cannot lower the usage already recorded in that document. Workspace data must use this app's block types and is limited to 80 blocks / a 100 KB code string. Invalid restoration is rejected without replacing the student's workspace.

| Direction | Message |
| --- | --- |
| Parent → app | `{ type: 'LEVELUP_CODE_INIT', code: savedCodeStringOrEmpty, livePreview: false }` |
| Parent → app | `{ type: 'LEVELUP_CODE_REQUEST', requestId: 1 }` |
| App → parent | `{ type: 'LEVELUP_CODE_RESPONSE', requestId: 1, code: '...', config, clueUsage, assessment, result }` |
| App → parent (extension) | `{ type: 'LEVELUP_CODE_INIT_ACK', ok: true }` or `{ type: 'LEVELUP_CODE_INIT_ACK', ok: false, error: '...' }` |
| App → parent (extension) | `{ type: 'LEVELUP_CODE_READY', app: 'number-garden', version: 1 }` when `parentOrigin` is configured |

Initialize from the iframe's `load` handler, or after READY. An empty `code` starts with just START and uses the URL configuration. Successful initialization is accepted once per document load; invalid initialization can be retried. `livePreview: true` runs a completed recipe after a 450 ms debounce on changes. Changes are not automatically posted to the parent.

`clueUsage` includes `used`, `limit`, `remaining`, and `available`; `limit` and `remaining` are null for unlimited clues.

`assessment` includes `complete`, `matched`, `total`, `next`, and a feedback `message`. `result` is null until a successful Run (and becomes null after edits); otherwise it contains `answer`, `lists`, `common`, `trace`, `mode`, and `numbers`. A listing-only lesson has `answer: null` with populated lists. A complete recipe can still fail to run, for example if multiples lists are too short. Treat this client-side feedback as learning support; grade independently in the quiz parent when an assessment requires trusted scoring.

Both sides must check `event.source` and `event.origin` and use an explicit target origin. Serve over HTTP/HTTPS. If sandboxing the IDE iframe, allow scripts and preserve its origin for exact-origin messaging; the safest deployment isolates the app on its own origin. For a same-origin parent, combining `allow-scripts allow-same-origin` does not provide a strong sandbox boundary.

### Runnable parent example

Open [`parent-demo.html`](parent-demo.html) over HTTP. Build or load a worked example, Run, then click **Get student blocks**. The parent receives the workspace and result. **Reload & restore saved blocks** verifies the saved workspace round trip. **Test invalid initialization** demonstrates a rejected message followed by a valid retry. The demo holds saved state in memory for the current parent page session.

The exact parent-side message wiring is in that file. Existing quiz consumers can keep saving `response.code` unchanged; the extra response fields are optional additions. HTML code from the original editor cannot be restored into this Blockly editor.

## Verification

```sh
node --test activities/6/mathematics/factors-and-multiples/math-blocks/math.test.cjs
node --check activities/6/mathematics/factors-and-multiples/math-blocks/app.js
python3 -m http.server 8765
```

Then open `http://localhost:8765/activities/6/mathematics/factors-and-multiples/math-blocks/parent-demo.html`.

The pure maths tests check every method against independently reduced GCD/LCM results, list contents, malformed configuration, incomplete/nested/disconnected recipes, insufficient listing ranges, and search budget limits. In the browser, also check dragging and snapping blocks, hints, worked examples, changing challenges, mobile layout, and saving/restoring through the parent demo.

Blockly integration follows the official [custom block definitions](https://docs.blockly.com/guides/create-custom-blocks/define/json-and-js/) and [workspace serialization](https://docs.blockly.com/guides/configure/serialization/) APIs.
