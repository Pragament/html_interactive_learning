# Embed Number Garden in a quiz

Number Garden is a standalone Blockly maths app in `activities/6/mathematics/factors-and-multiples/math-blocks/index.html`. Serve it over HTTP/HTTPS. Blockly is embedded in the activity HTML; its matching control icons load from a version-pinned CDN.

## Embed URL

```html
<iframe
  id="math-ide"
  title="Maths blocks challenge"
  src="https://your-app.example/activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=lcm-multiples&amp;numbers=4,6&amp;end=12&amp;level=hard&amp;hideLevel=true&amp;hideMode=true&amp;hideInput=true&amp;parentOrigin=https%3A%2F%2Fquiz.example.com"
  style="width:100%;height:1000px;border:0"
></iframe>
```

Replace the app origin and `parentOrigin` with your deployment origins. `parentOrigin` must be an exact HTTP/HTTPS origin without a trailing slash. When constructing URLs in JavaScript, use `URL` and `URLSearchParams` to encode parameters.

## URL parameters

| Parameter | Default | Accepted values and behavior |
| --- | --- | --- |
| `mode` | `multiples` | A maths lesson mode; see the mode table in [README.md](README.md). |
| `numbers` | `4` for multiples/factors; `4,6` for LCM/HCF | 1–4 comma-separated whole numbers, each 1–100. LCM/HCF needs at least two numbers. |
| `end` | `12` | 1–100 multiples **per number**, used only in `multiples` and `lcm-multiples`. For `numbers=4&end=6`, the output list is 4, 8, 12, 16, 20, 24. |
| `level` | `beginner` | One of the nine lowercase challenge level names below. Values are case-insensitive. `challengeLevel` is an alias, used only when `level` is absent. |
| `hideLevel` | `false` | `true` or `1` hides/disables the Challenge level dropdown. Its launch URL level is retained when restoring saved work. |
| `hideMode` | `false` | `true` or `1` hides/disables the Adventure dropdown. Its launch URL mode is retained when restoring saved work. |
| `hideInput` | `false` | `true` or `1` hides/disables both numbers and end controls. Launch URL numbers and end are retained when restoring saved work. |
| `parentOrigin` | unset | Accept messages only from this exact parent origin and send the optional ready notification to it. Without this parameter, accept any HTTP/HTTPS immediate parent, matching the original quiz embed protocol. |

Visibility flags also accept `false` or `0`. Other flag values display a configuration error and hide the controls. The chosen level and input numbers remain readable in the adventure summary even when their editing controls are hidden. If all three editing groups are hidden, the settings form is hidden.

Visible dropdowns apply changes immediately. Number/end edits apply after a 500 ms pause or when leaving the field. A valid changed setting starts a fresh workspace and clue budget; invalid input preserves the current activity. The end control appears only for multiples listing lessons.

## Challenge levels

Extra blocks are distinct real operations that are not part of the selected lesson recipe. Every required block remains in the tray. Extra blocks are not marked as incorrect: students decide which ones belong. The recipe validator rejects incorrect or unnecessary blocks in the workspace.

| Level | URL value | Tray order | Extra blocks | Worked example | Clues per adventure |
| --- | --- | --- | ---: | --- | --- |
| Tutorial | `tutorial` | Lesson order | 0 | Shown | Unlimited |
| Beginner | `beginner` | Shuffled | 0 | Shown | Unlimited |
| Easy | `easy` | Shuffled | 1 | Shown | Unlimited |
| Normal | `normal` | Shuffled | 2 | Shown | Unlimited |
| Medium | `medium` | Shuffled | 3 | Shown | Unlimited |
| Hard | `hard` | Shuffled | 3 | Hidden | 3 |
| Expert | `expert` | Shuffled | 3 | Hidden | 2 |
| Master | `master` | Shuffled | 3 | Hidden | 1 |
| Legendary | `legendary` | Shuffled | 3 | Hidden | Hidden (0) |

Tutorial and Beginner retain worked examples and unlimited optional clues. Clues are never revealed automatically. Each requested clue names only the current next step. Asking again while that same clue remains visible does not spend another clue. After editing the block recipe, the clue is hidden; requesting a clue again spends one more. An exhausted budget disables the clue button. A final revealed clue, including its Add this block button, remains usable until the recipe changes.

Start over reshuffles applicable trays and clears the workspace, but **does not refill clues**. Changing a valid adventure setting starts a new budget. Clue usage is saved with the workspace, and restoring the same adventure in the same document never lowers the current usage. The limits are learning UI controls, not server-enforced assessment security.

## Quiz message protocol

This app uses the existing [IDE embed message protocol](../IDE_EMBED_PROTOCOL.md). Both sides must validate `event.source` and `event.origin` and use an exact target origin. Do not sandbox the IDE into an opaque origin if relying on exact-origin messages.

| Direction | Message |
| --- | --- |
| Parent → app | `{ type: 'LEVELUP_CODE_INIT', code: savedCodeOrEmptyString, livePreview: false }` |
| Parent → app | `{ type: 'LEVELUP_CODE_REQUEST', requestId: 1 }` |
| App → parent | `{ type: 'LEVELUP_CODE_RESPONSE', requestId: 1, code, config, clueUsage, assessment, result }` |
| App → parent | `{ type: 'LEVELUP_CODE_INIT_ACK', ok: true }`, or `{ type: 'LEVELUP_CODE_INIT_ACK', ok: false, error }` |
| App → parent | `{ type: 'LEVELUP_CODE_READY', app: 'number-garden', version: 1 }` when `parentOrigin` is supplied |

Initialize on the iframe load event or READY. Successful initialization is accepted once per document load. Invalid initialization can be retried. Empty `code` starts with START and retains the launch activity. `livePreview: true` runs a completed recipe after a 450 ms debounce; code changes are not automatically sent to the parent.

The response's `code` is a JSON **string**, not executable HTML/JS. Store and restore this string unchanged:

```js
{
  app: 'number-garden',
  version: 1,
  config: { mode: 'lcm-multiples', numbers: [4, 6], end: 12, level: 'hard' },
  cluesUsed: 1,
  workspace: { /* Blockly workspace serialization */ }
}
```

Saved work normally restores its own challenge configuration. Hidden controls instead retain their corresponding launch URL values. If these differ from the saved activity, the restored blocks may need rebuilding for the host's activity. Older saves without `level` use the active level, and saves without `cluesUsed` default to 0. A same-adventure restore still preserves any higher usage already recorded in the open document.

Additional response fields:

- `config`: effective mode, numbers, end, and level.
- `clueUsage`: `{ used, limit, remaining, available }`; `limit`/`remaining` are null for unlimited levels. `used` records requested clues, including unlimited levels.
- `assessment`: `{ complete, matched, total, next, message }`, for parent-side feedback. Clue-specific metadata here is not automatically displayed to students.
- `result`: null until a successful run, and cleared after block edits. Otherwise includes the answer, generated lists, common values, and calculation trace. Listing-only lessons have a null answer and populated lists.

Independently grade in the quiz parent if trusted scores are required: students can inspect or modify browser state and messages.

## Parent example and local verification

[`parent-demo.html`](parent-demo.html) implements initialization, requests, timeouts, response matching, reload/restore, and invalid-init retry. Pass `level`, `hideLevel`, `hideMode`, and `hideInput` on its own URL to forward them to the embedded app:

```text
http://localhost:8765/activities/6/mathematics/factors-and-multiples/math-blocks/parent-demo.html?level=hard&hideLevel=true&hideMode=true&hideInput=true
```

Standalone examples:

```text
activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=multiples&numbers=4&end=6&level=tutorial
activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=lcm-division&numbers=4,6&level=easy
activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=hcf-prime-factor&numbers=12,18&level=master&hideLevel=true
activities/6/mathematics/factors-and-multiples/math-blocks/index.html?mode=lcm-multiples&numbers=4,6&end=12&level=legendary&hideLevel=true&hideMode=true&hideInput=true
```

```sh
node --test activities/6/mathematics/factors-and-multiples/math-blocks/math.test.cjs
python3 -m http.server 8765
```
