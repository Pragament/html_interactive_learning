# Embed Matchstick Expression Lab in a quiz

Matchstick Expression Lab is a standalone activity at `activities/6/mathematics/algebra/algebraic-expressions/matchstick-expression-lab/index.html`. It can run inside a quiz or course page (for example BrightSteps) in an iframe, and the page can save the student's work and read the score. It uses the same message protocol as [Number Garden](../../../factors-and-multiples/math-blocks/EMBED.md).

## Embed URL

```html
<iframe
  id="activity"
  title="Matchstick Expression Lab — Algebraic Expressions"
  src="https://your-app.example/activities/6/mathematics/algebra/algebraic-expressions/matchstick-expression-lab/index.html?part=words&amp;embed=1&amp;hidePart=1&amp;parentOrigin=https%3A%2F%2Fquiz.example.com"
  style="width:100%;height:1100px;border:0"
></iframe>
```

Replace the app origin and `parentOrigin` with your deployment origins. `parentOrigin` must be an exact HTTP/HTTPS origin without a trailing slash.

## URL parameters

| Parameter | Default | Accepted values and behavior |
| --- | --- | --- |
| `part` | `pattern` | `pattern`, `words`. Opens matchstick patterns or words to expressions. |
| `pattern` | `letter-z` | `letter-l`, `letter-c`, `letter-z`, `letter-f`, `row-of-squares`, `row-of-triangles`. Matchstick pattern shown first. |
| `n` | `3` | 1–8. Number of shapes in the pattern. |
| `op` | `div` | `div`, `mul`, `add`, `sub`, `twice`, `rev`. Statement used in the expression machine. |
| `k` | `4` | 2–9. Number used in the statement. |
| `y` | `12` | 0–40. Value of y fed into the machine. |
| `embed` | `false` | Embedded view for a quiz page: hides the header, footer and offline section. |
| `hidePart` | `false` | Hide the part tabs and Next button; the activity stays on the part given by part. Restored work keeps the launch part. |
| `hideOffline` | `false` | Hide the offline activity and worksheet section. |
| `parentOrigin` | unset | Optional exact trusted HTTP/HTTPS parent origin without a trailing slash. Restricts parent messaging and enables a readiness notification. |

Invalid embed flags or an invalid `parentOrigin` show a notice at the top of the activity. With `embed=1` the offline section is hidden too.

## Quiz message protocol

Both sides must check `event.source` and `event.origin` and use an exact target origin.

| Direction | Message |
| --- | --- |
| Parent → activity | `{ type: 'LEVELUP_CODE_INIT', code: savedCodeOrEmptyString }` |
| Parent → activity | `{ type: 'LEVELUP_CODE_REQUEST', requestId: 1 }` |
| Activity → parent | `{ type: 'LEVELUP_CODE_RESPONSE', requestId: 1, code, config, assessment, result }` |
| Activity → parent | `{ type: 'LEVELUP_CODE_INIT_ACK', ok: true }`, or `{ type: 'LEVELUP_CODE_INIT_ACK', ok: false, error }` |
| Activity → parent | `{ type: 'LEVELUP_CODE_READY', app: '6-mathematics-algebra-algebraic-expressions-matchstick-expression-lab', version: 1 }` when `parentOrigin` is supplied |

Initialize on the iframe load event or READY. Initialization is accepted once per page load; an invalid one can be retried. An empty `code` keeps the new question set.

The response's `code` is a JSON **string**. Store and restore it unchanged:

```js
{
  app: '6-mathematics-algebra-algebraic-expressions-matchstick-expression-lab',
  version: 1,
  config: { part: 'words' },
  questions: [ { prompt, choices, answer, explain, picked } /* 3 questions */ ]
}
```

Restoring brings back the same 3 "Check yourself" questions and the answers already chosen. With `hidePart=1`, the launch `part` is kept.

- `assessment`: `{ complete, matched, total, next, message }` — `complete` is true when all 3 questions are answered, `matched` is the number correct, `next` is the next unanswered question (or null).
- `result`: null until all 3 are answered, then `{ part, correct, total, score }` with `score` from 0 to 1.

Grade in the quiz page if you need trusted scores: students can change browser state and messages.

## Local check

```sh
python3 -m http.server 8765
```

Open `http://localhost:8765/activities/6/mathematics/algebra/algebraic-expressions/matchstick-expression-lab/index.html?part=words&embed=1&hidePart=1` to see the embedded view.
