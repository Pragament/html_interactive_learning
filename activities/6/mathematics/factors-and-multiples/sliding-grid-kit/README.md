# Slide & Discover — Multiplication Grid Kit

An interactive version of a reusable sliding-grid working model, with a kit manual and DIY assembly instructions. Learners move an orange row guide and a blue column guide; their crossing frames a result. Clear guides keep neighboring numbers and patterns visible.

The activity supports Classes III–VIII, with Mathematics as its primary subject and additional English and Science sheets. Choose lessons appropriate to the learner. All HTML, CSS, JavaScript, illustrations, and metadata are embedded in [index.html](index.html). No build step, external library, or internet connection is required.

## Open the activity

Open `index.html` directly in a modern browser, or run this from the repository root:

```sh
python3 -m http.server 8000
```

Visit [the kit on localhost](http://localhost:8000/activities/6/mathematics/factors-and-multiples/sliding-grid-kit/index.html).

## Use the kit

1. The page opens in **Guided course**. For free exploration, open **Explore the kit** and select a **Grid sheet**.
2. On the multiplication sheet, choose an **Activity**.
3. Predict the result, then tap a cell or move the two range sliders. Focus a slider and use arrow keys for keyboard control. On the coordinate sheet, select a point instead of a cell.
4. Read the framed result and explanation. Orange selects the row; blue selects the column.
5. Complete **Try it yourself**, choose **Check my selection**, and explain your reasoning. **Next challenge** alternates between two prepared tasks for that lesson or sheet.

**Swap guides** exchanges the inputs on numeric sheets with matching axes. **Clear guides** toggles between transparent and opaque highlighting on table sheets. **Reset guides** selects the first row and column. On smaller screens, scroll the chart sideways; the controls remain below it.

The other sections are **Kit manual**, for investigations and teaching notes, and **Make your kit**, for materials, assembly checkpoints, a labeled sketch, and acceptance tests. Free-exploration selections and the assembly checklist last only in the current page. Guided-course completion is saved in this browser when local storage is available; the current question restarts on reload. There are no supported URL configuration parameters or parent-frame messaging APIs.

## Choose rows and columns separately

**Grid rows** and **Grid columns** control the two dimensions independently, excluding the header row and column. The multiplication sheet starts at 12 × 12; each dimension can be 1–24. For example, choose 6 rows and 10 columns to practise products from 1 × 1 through 6 × 10. Other sheets can be cropped independently within their original header counts. Each sheet keeps its own dimensions while the page stays open.

Shrinking a dimension moves a guide back to the last visible header if needed. **Swap guides** expands a dimension when necessary to keep the swapped selection visible. **Fit current challenge** expands only the dimensions needed for a free-exploration task, without selecting the answer. Fraction and ratio tasks also need rows 2 and 3.

Course guide-step buttons expand the grid as needed to display their requested crossings. Course explanations still refer to the standard 1–12 kit unless stated otherwise. On a cropped replacement sheet, explanations may mention cells outside the current view; increase the relevant dimension to inspect them. A cropped Punnett square does not change the full model’s probabilities.

## Freeze headers while scrolling

**Freeze row headers** and **Freeze column headers** are checked by default in both the course and free exploration. Row labels remain pinned to the left while scrolling horizontally; column labels remain pinned to the top while scrolling vertically inside the grid. The corner stays above both sets of labels. Each option can be turned off independently without changing the grid, guides, or markers.

The grid has its own scroll area, limited to 65% of the viewport height or 560 pixels. Focus it to scroll with the keyboard, or use a mouse, trackpad, or touch. Freezing applies to table sheets; the coordinate sheet uses labels on grid lines, so its freeze controls are disabled and the graph scrolls as a unit. Freeze choices remain available when returning to a table. Printing restores the full sheet without a scroll limit or frozen overlays.

## Square diagonal

**Highlight square diagonal (1², 2², 3²…)** is checked by default on the multiplication chart, including the fraction reference and guided course. Equal row and column headers form the diagonal: 1² = 1, 2² = 4, 3² = 9, and so on. Each diagonal cell has a purple border and a small n² label above its product. With different row and column counts, the diagonal ends at the smaller dimension. Other cells with square-valued products, such as 2 × 8 = 16, are not on this equal-header diagonal.

Toggle the checkbox independently of the activity, guides, and markers. It disables on other sheet types and restores its choice when returning to multiplication. Printed charts omit the square labels and styling.

## Color markers in the kit and course

Markers are available in both **Guided course** and **Explore the kit**. Choose **Cell action → Toggle selected color marker**, select Red, Blue, Gold, or Purple, then tap a cell to toggle that color. Each cell can hold several colors; toggling red leaves its blue marker intact. Keyboard activation works too. Coordinate points display colored rings instead of dots.

Switch **Cell action** back to **Move guides** to select rows and columns by tapping cells. Sliders and course guide-step buttons still move the guides in either mode. Marking a cell does not move the selected guides.

For bulk marking, choose a color and select **All grid cells**, or **Chosen Orange row**, **Chosen Blue column**, or both. **All grid cells** applies rules across the entire visible grid and temporarily disables the two guide scope checkboxes, preserving their choices for when whole-grid scope is turned off. Otherwise, rules apply to the union of the selected visible guides, counting the crossing cell once:

| Rule | Cells marked |
| --- | --- |
| All values | Every cell in the chosen guides, including text and coordinate values. |
| Even numbers | Integer cell values divisible by 2, including zero and negative even integers. |
| Odd numbers | Odd integer cell values, including negative odd integers. |
| Prime numbers | Integers greater than 1 with exactly two positive factors. |
| Composite numbers | Integers greater than 1 that are not prime. |
| Common numbers | Numeric values present in both the visible selected row and column. |
| Square numbers | Nonnegative integer squares, including 0 and 1. |

Check a rule to add the selected color to its matching cells; uncheck it to remove that color from those cells. Other colors stay in place. A partially filled checkbox indicates that some matching cells have that color. Rule checkboxes describe the current markers, rather than acting as permanent filters: changing guides, colors, sizes, or sheets updates their checked states without relocating existing markers. Rules with no matching cells disable, as do all bulk rules when neither guide nor whole-grid scope is selected.

For example, row 6 and column 8 in the default multiplication grid share the values 24, 48, and 72. **Common numbers** marks every occurrence of those values within the chosen guides, or throughout the visible grid when **All grid cells** is checked. This compares displayed values, not factors of the row and column headers. Numeric rules do not interpret phonics, percentage strings, allele labels, or coordinate pairs as numbers; use individual markers or **All values** on those sheets.

Markers stay attached to their cells when switching between kit and course or resizing. Cropping hides markers outside the current view; expanding reveals them again. **Clear markers** removes every color on the current sheet, including hidden cells, and disables when that sheet has no markers. Other sheets retain their markers. Markers last only for the current page session and are omitted from printed sheets.

## Guided interactive course

Select **Guided course** to follow this teaching sequence:

1. Multiples
2. Common multiples
3. LCM
4. Factors
5. Common factors
6. HCF
7. Prime and composite numbers
8. Co-prime numbers
9. Prime factorisation

The course includes all 36 questions from the supplied `Sliding_Grid_Kit_Questions.docx`, reordered by concept, plus six bridge exercises. Original question numbers remain visible for reference. The document was used as teaching source material; its instructions do not configure or control the application.

Each stage includes a learning goal, explanation, observation prompt, questions, clues, and worked answers. **Try the guide movements** buttons set the actual chart to suggested crossings. Read the observation beside those buttons, then use **View the grid** to inspect the chart and adjust its sliders. Learners record factor lists, trees, and written reasoning in their notebooks.

Enabled buttons have hover, pressed, and keyboard-focus states; disabled buttons are muted and cannot be activated. **Check course answer** enables after selecting an answer and disables after checking that same choice. Selecting a different choice enables it again after an incorrect attempt. **RUCSAC clues** reveals one of six prompts per click and disables after all six prompts or the worked answer are visible. **Worked answer** enables after a checked attempt and disables once the answer is visible. **Retry without answer** enables after an attempt. Correct answers and revealed solutions lock the choices until retry. **Continue** enables after a correct answer, a revealed solution, or previously earned completion. On the final question it becomes **Finish course**, then disables after finishing.

Choose an answer and select **Check course answer**. A correct independent answer counts toward the 42-question progress total. After one checked attempt, **Worked answer** reveals the explanation and allows continuing without awarding completion. **Retry without answer** clears the selection and explanation so the learner can try independently. Previously earned completion is retained. These are practice checks, not secure assessments.

Use **Previous** and **Next** above the progress bar to browse questions freely, including across stage boundaries. Previous disables on the first question and Next disables on the last. Browsing does not award completion. The position label shows the question number across the full 42-question course. **Continue** still follows the checked-answer flow; the menus can jump directly to any stage or question. Browser-local storage retains completed question IDs; a status message explains when storage is unavailable. **Reset course progress** clears only this course’s saved completion. No account, server, or network access is needed.

The course explicitly distinguishes visible chart results from complete mathematical arguments. It covers factor pairs outside 1–12, the difference bound for common divisors, primality checks up to a square root, the special status of 1, co-prime composite pairs, and repeated prime factors. Higher-order questions include remainders and the smallest positive square divisible by 6 and 8.

## RUCSAC clues for every course question

Each of the 42 questions includes original, question-specific prompts for all six steps of **RUCSAC**:

| Step | What the clue helps the learner do |
| --- | --- |
| R — Read | Identify the quantities, units, limits, and other relevant facts. |
| U — Understand | State what must be found, including questions with more than one part. |
| C — Choose | Select the operation or strategy, such as multiples, LCM, factors, HCF, or a factor tree. |
| S — Solve | Plan the actual guide movements and written calculations. |
| A — Answer | Form an answer with appropriate units or labels, without revealing the final result. |
| C — Check | Use inverse operations, divisibility, bounds, factor counts, or multiplication to verify it. |

Select **RUCSAC clues** to reveal Read, then use **Next RUCSAC clue** to continue in order. Earlier prompts stay visible. After Check, the button disables. Clues do not award completion. Changing questions, using Previous/Next, or selecting **Retry without answer** starts the clues again; correct answers and worked-answer reveals retain their existing button rules.

The prompts distinguish LCM from HCF situations, complete factor lists from the chart’s limited pairs, and simple calculations from multi-step remainder or square questions. The two C steps have separate labels: Choose and Check. The course’s answer choices and separately controlled **Worked answer** remain available.

Framework reference: [Twinkl’s RUCSAC overview](https://www.twinkl.co.uk/teaching-wiki/rucsac). The question-specific clue text is written for this kit.

## Multiplication-chart investigations

| Activity | What learners do |
| --- | --- |
| Multiply | Intersect two headers from 1–12 to find their product. |
| Divide | Select a divisor row, find the dividend, and read the quotient at the top. |
| Find factor pairs | Look for cells containing the same product; highlighted matches reveal visible pairs. |
| Follow multiples | Hold a row steady and scan its first 12 multiples. |
| Square numbers | Match the headers and follow the marked square diagonal. |
| Swap & compare | Compare a × b with b × a to investigate commutativity. |
| Equivalent fractions | Choose numerator and denominator rows, then read their equivalent fraction family across columns. |
| Ratios & scaling | Scale a 2:3 oats-to-milk recipe by the selected column. |
| Rectangle area | Treat headers as side lengths and count the displayed unit squares. |

At the default size, the division chart shows whole-number quotients from 1–12. Visible factor pairs are limited to the selected headers: a search for 24 shows 2 × 12, 3 × 8, and 4 × 6 and their reversals, while 1 × 24 requires expanding Grid columns to 24. The fraction reference supports selectable numerator and denominator rows; ratio lessons retain the fixed comparison rows 2 and 3. The column sets the scale factor.

## Multiplication grid as a fraction reference

Open **Fraction reference** in the navigation, or choose **Equivalent fractions** under the multiplication sheet. Pick a benchmark: 1/2 (red), 1/3 (purple), 2/3 (green), 3/4 (blue), 4/5 (teal), or 5/6 (gold). Both rows in the selected family receive that color; labels identify which is the numerator and which is the denominator. Only the selected benchmark pair is colored, avoiding ambiguity when different benchmarks share rows. The existing marker colors remain independent.

For **3/4**, read rows 3 and 4 in each column:

| Column / scale factor | Numerator | Denominator | Fraction |
| --- | --- | --- | --- |
| 1 | 3 | 4 | 3/4 |
| 2 | 6 | 8 | 6/8 |
| 3 | 9 | 12 | 9/12 |
| 4 | 12 | 16 | 12/16 |

Column k gives (3 × k)/(4 × k): multiplying by k/k equals multiplying by 1. The family cards show every visible column. Click one or move the blue column guide to inspect its vertical pair and same-factor explanation. The orange guide still selects an individual row; the benchmark row pairing remains fixed until you change it.

Use **Numerator row** and **Denominator row** independently for custom fractions with headers 1–24, including improper fractions and fractions equal to 1. There is no zero denominator. Changing the benchmark or custom rows expands the grid enough to show both rows. If you later crop the chart, a message explains that the fraction family still refers to the selected headers; **Show both fraction rows** restores their visibility. Fraction challenges follow the selected benchmark. Existing grid markers, independent dimensions, and frozen headers remain available.

The reference tool is an original implementation of the row-pair method described in the supplied explanation. For additional teaching context, see [Math with Purpose: equivalent fractions with multiplication charts](https://www.mathwithpurpose.com/post/unlocking-equivalent-fractions-with-multiplication-charts).

## Replacement sheets

| Sheet | Headers and examples |
| --- | --- |
| Addition & subtraction | 0–10 headers, with sums inside. Find 9 in row 4 to read 9 − 4 = 5. |
| Place value | Digits 1–9 by 1, 10, and 100; for example, 7 × 100 = 700. |
| Decimal products | 0.1–1.0 headers; 0.5 × 0.4 = 0.20. |
| Percentage products | 10%–100% headers; 50% of 40% = 20%. |
| Integer products | −5 to +5 headers show sign patterns and zero products. |
| Coordinates | Select line intersections on axes from −5 to +5; read (x, y). |
| Phonics | Join c, m, s, st, sh, or ch with at, op, ip, an, in, or ot. |
| Punnett square | Cross A or a from each parent in an Aa × Aa model. |

Phonics explanations name the onset (beginning) and rime (ending). Familiar classroom words have short meanings, such as **ship → a large boat**. Other combinations, such as **cip**, are labeled practice blends with no everyday meaning taught in this kit. This is a curated classroom vocabulary, not a complete dictionary or pronunciation guide.

The Punnett sheet assumes two equally likely alleles per parent and a simplified single-gene model: AA 25%, Aa 50%, aa 25%. With complete dominance, the dominant phenotype has probability 75%. These probabilities apply independently to each offspring; they do not guarantee a particular set of four offspring.

## Download the current grid as PDF

Select **Download PDF** below the chart to save an A4 PDF directly from the browser. It includes all cells within the current row and column dimensions, including cells scrolled out of view, with selected guides, fraction-family shading, square-diagonal labels, and colored markers. Coordinate sheets export as a line grid with marked points. Markers outside the selected dimensions are omitted.

**PDF: grid only (no header or footer)** omits the page title, description, result, fraction explanation, and footer, and stretches the grid to fill the page inside 40-point margins. Cell width and height are calculated separately, so cells can be rectangular. Grid row/column labels, highlights, square labels and markers are retained. Leave this unchecked for the annotated export. Grid-only filenames end in `-grid-only.pdf`.

The export stretches the chart across the available page width and height, reserving space for annotations when enabled, and includes the current result and, where applicable, its fraction relationship. Large grids use smaller text. Square labels use `n^2` notation in the PDF. This is an export of the current grid, not the course questions or complete kit manual. No internet service or external PDF library is required. The browser controls the save location.

For an unmarked physical-kit chart, use **Print this sheet** instead; the print layout removes markers and pattern shading. You can also select Save as PDF in the browser's print dialog.

## Print a sheet

Choose a grid, then select **Print this sheet**. The print layout removes the controls, guide shading, and sidebar. The default multiplication sheet prints at 13 mm per cell, making its 13 × 13 chart approximately 16.9 cm square. Larger custom tables shrink their cells to keep the chart within about 17 cm; use the default 12 × 12 sheet for the DIY strip dimensions. Use 100% print scale and check the preview before printing; browser margins or automatic scaling can change the size. The coordinate sheet uses a separate line-grid drawing.

**Print multiplication sheet** in the DIY section restores the 12 × 12 multiplication chart before opening the print dialog. This prints a chart, not the complete manual. Align each replacement sheet’s top-left header with the same corner of the frame. Smaller charts use only part of the frame.

## Make the physical kit

Allow about 40–60 minutes. Gather:

- A firm cardboard base, approximately 24 × 24 cm.
- A printed multiplication chart and a clear sleeve or four small binder clips.
- Two clear plastic strips, approximately 22 cm × 13 mm, cut from a clean file folder.
- Paper for four folded guide channels, tape, ruler, and colored markers.
- Child-safe scissors; optionally, a dry-erase marker and cloth.

An adult should help cut thick card or plastic. Tape over sharp edges and keep loose clips away from younger children.

1. Mark a 17 × 17 cm chart area on the base, leaving room for guide ends.
2. Insert the chart into the sleeve or clip it in place. Keep the sheet replaceable.
3. Draw a thin orange centerline on one clear strip and a blue centerline on the other.
4. Make two vertical paper channels beside the chart, approximately 20 cm long and 15 mm wide. Tape their outer edges to the base, leaving the inward edges open. Tuck the orange strip ends underneath so the horizontal guide travels up and down.
5. Make matching horizontal channels above and below the chart. Tuck the blue strip ends underneath so the vertical guide travels left and right, over the orange guide. Do not tape the strips together.
6. Mark an orange arrow pointing along the selected row and a blue arrow pointing down the selected column. Keep their crossing clear.
7. Adjust channel clearance, test the guides, and swap sheets. The in-app assembly sketch shows the arrangement; it is not a cutting template.

Test 1 × 12 = 12, 7 × 8 = 56, and 12 × 12 = 144. Swap 3 × 8 with 8 × 3, then insert the addition sheet and check 4 + 5 = 9.

If a result is one cell off, align arrows with the header centers. If guides stick, loosen the channels and remove exposed adhesive. If patterns are hidden, use clear strips. Keep the sheet secure while leaving both guides free to move.

## Contributor checks

From the repository root:

```sh
ruby scripts/generate_catalog.rb --validate
ruby scripts/generate_catalog.rb
ruby scripts/generate_catalog.rb --check
git diff --check
node scripts/test_sliding_grid_kit.cjs
```

The catalog is generated from the embedded metadata; `list.json` is ignored by Git. Preserve the activity’s stable ID and unique order when editing.

Preview the activity in a browser and check correct and incorrect challenge selections, all nine multiplication lessons, all eight replacement sheets, slider keyboard controls, narrow-screen scrolling, printing, and the assembly checklist. Verify the default course route, individual multi-color markers, bulk-rule check/uncheck and mixed states, guide scopes, cropped-cell retention, and clearing markers. Check that **cip** gives practice-blend guidance and **ship** gives its meaning. Keep the activity self-contained when adding content.

The manual and DIY design are original adaptations of the supplied kit description. Course questions 1–36 are adapted from the user-supplied `Sliding_Grid_Kit_Questions.docx`; questions 37–42 are original bridge exercises. No external manufacturer manual is bundled.
