# Agent Content Creation Guidelines

This document outlines the standards for creating educational content in the Math Explorer application. Future agents MUST follow these guidelines to ensure consistency.

## 0. Content progress sheet (mandatory)

After **adding or revising** section content (`section*.tsx`), you MUST regenerate **`app/docs/CONTENT_PROGRESS.md`** by running `npx tsx scripts/gen-content-progress.ts` from `app/`.

The sheet is generated from the files on disk. For each chapter it shows the chapter title, the number of sections, the average number of prose (地の文) characters per section, and the average number of figures per section. Chapters not yet created show `-`. **Do not edit it by hand.**

Do not leave the progress sheet outdated after a content delivery.

## Refined Topic Page:
    - Chapter cards now display "Chapter X." in gray, followed by the title.
    - Added a list of sections within each chapter card for better overview.
- **Refined Chapter Page**:
    - Reverted to sans-serif font for better readability.
    - Styled topic ID as a colored box.
    - "Chapter X." in the title is now styled gray.
- **Refined Section Page**:
    - Added a header displaying Topic ID (colored box), Topic Title, and Chapter Title (gray "Chapter X.") above the section title.
- **Content Restructuring**:
    - Moved content files to `src/contents/topic1_1/chapter1/` with a naming convention like `section1_1_1.1.tsx` to improve organization.
    - Updated imports in `SectionPage.tsx` and verified build with `npx tsc -b`.
    - "Chapter X." is now grayed out in the title.
- **Content Structure**:
    - Refactored `src/contents` to a hierarchical structure: `topicX_Y/chapterZ/section...`.

## 1. Content Structure

Content is organized locally: `Topic -> Chapter -> Section`.
- **Pages**: Located in `src/pages/`.
- **Content Components**: Located in `src/contents/<topic_id>/`.
- **Granularity**: Each **Section** (e.g., 1.1) should have its own component file following the naming convention `section{topicId}_{sectionId}.tsx` (e.g., `section1_1_1.1.tsx`).
- **Registration**: There is no need to manually import or register new content components in `src/pages/SectionPage.tsx`. The application uses Dynamic Imports to automatically load the component based on the URL parameters and the predefined file structure. Simply create the properly named file in the correct directory.

## 2. Styling & Components

We use **Tailwind CSS** and a custom `ContentBox` component for semantic blocks.

### 2.1 ContentBox Component

Use the `ContentBox` component for all definitions, theorems, examples, etc.

**Import:**
```tsx
import ContentBox from '../../components/content/ContentBox';
```

**Usage:**
```tsx
<ContentBox type="definition" title="Definition 1.1-1 (ベクトル)">
    Content goes here...
</ContentBox>
```

**Titles with Math:**
If the title contains mathematical formulas, you MUST pass a JSX element to the `title` prop instead of a string. Wrap the title in a `<span>` and use `<InlineMath>` for the formulas.
**CRITICAL**: Do NOT use `title="Theorem 1.1 ($P_i$)"` or `title="Theorem 1.1 (<InlineMath math='P_i' />)"`.
**CRITICAL**: Formulas inside a `ContentBox` title MUST be TeX via `<InlineMath>`. Do NOT use Unicode math characters (φ, ∈, ℝ, ∞, ≤, ∑, ℘, and similar) and do NOT leave a raw command such as `\phi` in the title string.
```tsx
<ContentBox type="theorem" title={<span>Theorem 1.1 (<InlineMath math="P_i" />)</span>}>
    Content goes here...
</ContentBox>
<ContentBox type="theorem" title={<span>Theorem 6.2-1 (<InlineMath math="\phi" /> の乗法性)</span>}>
    Content goes here...
</ContentBox>
```

**Types & Colors:**

| Type          | Color Theme | Usage                                      |
|:--------------|:------------|:-------------------------------------------|
| `definition`  | **Blue**    | Definitions of terms, symbols.             |
| `theorem`     | **Purple**  | Theorems, Lemmas, Propositions.            |
| `lemma`       | **Purple**  | Helper theorems.                           |
| `proposition` | **Purple**  | Important statements.                      |
| `corollary`   | **Purple**  | Corollaries.                               |
| `axiom`       | **Red**     | Axioms.                                    |
| `example`     | **Green**   | Concrete numerical examples.               |
| `proof`       | **Yellow**  | Proofs of theorems (Use Amber in code).    |
| `remark`      | **Gray**    | Supplementary notes, pitfalls, tips.       |
| `note`        | **Gray**    | Section summaries (e.g., §X.X のまとめ).       |
| `column`      | **Red**     | Motivation, historical context, "Coffee Break".|

**The `type` must match the kind in the label.** A box titled `Corollary 2.3-1` is `type="corollary"`, `Lemma …` is `type="lemma"`, `Proposition …` is `type="proposition"`, and so on. Do not use `type="theorem"` for a Corollary, a Lemma, or a Proposition. `scripts/audit-content.ts` checks this (`labelType`).

For proofs that immediately follow a theorem or proposition, the title should simply be `"Proof"`. This avoids redundancy when it is clear from the context which proposition is being proved.

### 2.2 Typography & Math

- **Math**: Use `react-katex` components: `<InlineMath>` for inline, `<BlockMath>` for display. 
  - **CRITICAL**: Do NOT use raw LaTeX delimiters like `$P_i$` or `$$...$$` directly in the JSX text. You MUST ALWAYS write out the component, e.g., `<InlineMath math="P_i" />`. This applies to all content, including regular text, `<ContentBox>`, lists, headers, etc.
  - **Mobile-Friendly Formulas**: Be highly conscious of formula width on mobile screens. Long equations or matrices in `<BlockMath>` MUST be broken down into multiple lines using environments like `\begin{aligned} ... \end{aligned}` or split into multiple smaller `<BlockMath>` blocks. Avoid excessively long single-line formulas that will cause horizontal scrolling or break layout. Apply these concrete rules:
    - **When to break**: Break a `<BlockMath>` formula when one line would be longer than about 40 characters as rendered. Count a fraction as the width of its wider part, and a command such as `\alpha` as one character. One row of an `aligned` block should also stay within about 40 characters.
    - **Chains of relations**: Break before a relation symbol (`=`, `\le`, `<`, and so on) and align on it: `\begin{aligned} A &= B \\ &= C \\ &\le D \end{aligned}`. Do not leave a last row that holds only a trivial value such as `&= 0`, when the previous row has room for it.
    - **Parallel formulas separated by commas**: When two or more formulas stand side by side, as in `X = \ldots, \qquad Y = \ldots`, put each one on its own row, aligned on its relation: `\begin{aligned} X &= \ldots, \\ Y &= \ldots \end{aligned}`. Do this whenever the whole line is longer than about 35 characters. Keep the trailing comma at the end of each row except the last.
    - **Long left-hand side or a single long term**: If the left-hand side is itself long, put it alone on the first row and start the next row with `&\quad =`: `\begin{aligned} &\text{(long LHS)} \\ &\quad = \ldots \end{aligned}`. If one side is a long sum or product, continue it on the next row with `&\quad + \ldots` or `&\quad \times \ldots`.
    - **When a row cannot be broken**: A row may stay longer than 40 characters only when it has no place to break: a single large fraction whose numerator or denominator is itself long, a matrix or `array`, or a formula whose only relation symbol sits right after a very short left-hand side. Even then, first try to shorten it (name a sub-expression in the prose, or move a factor out).
    - **Line breaks in `aligned` are `\\`**: Write the row separator as two backslashes `\\`. A single backslash followed by a space (`\ `) is a space in TeX, not a line break, so the rows silently run together. When a script rewrites formulas, check that no `\\` was turned into `\ `.
    - **Qualifiers**: A trailing qualifier such as `\qquad (k = 0, 1, \ldots, n - 1)` or `\qquad (|z| < 1)` is not a separate formula. If the line is too long, move the qualifier to its own row as `\\ &\qquad (k = 0, 1, \ldots)`. Do not break inside it.
    ```tsx
    <BlockMath math="\begin{aligned} (\sin z)' &= \frac{ie^{iz} + ie^{-iz}}{2i} = \cos z, \\ (\cos z)' &= \frac{ie^{iz} - ie^{-iz}}{2} = -\sin z \end{aligned}" />
    <BlockMath math="\begin{aligned} |z + i|^2 - |z - i|^2 &= (|z|^2 + 2\,\mathrm{Im}\, z + 1) \\ &\quad - (|z|^2 - 2\,\mathrm{Im}\, z + 1) \\ &= 4\,\mathrm{Im}\, z \end{aligned}" />
    ```
  - **Block math inside ContentBoxes**: Inside a `ContentBox`, prefer `<BlockMath>` for a formula that is long or is the displayed claim: an estimate, a long integral, a matrix, or a chain of equalities. Do not leave that formula as one long `<InlineMath>`. Inline math is not forbidden in general, but see the next rule for the central formula of a definition or theorem.
  - **`\displaystyle` in inline math (required for operators with limits)**: In an `<InlineMath>` that contains a limit, integral, sum, product, or big operator with sub/superscripts at the top level (`\lim_{n\to\infty}`, `\limsup`, `\liminf`, `\int_a^b`, `\iint`, `\oint`, `\sum_{n=1}^{\infty}`, `\prod`, `\bigcup_{i}`, `\bigcap`, `\bigoplus`, and also `\max_{…}`, `\min_{…}`, `\sup_{…}`, `\inf_{…}` with a subscript, etc.), put `\displaystyle` at the start of the formula, e.g. `<InlineMath math="\displaystyle \lim_{n\to\infty} a_n = \alpha" />`. This places the limits below/above the operator and makes the formula easier to read. Apply it consistently, even when the subscript is short (`\displaystyle \sum_i a_i`). It is not needed when the operator appears only inside a sub/superscript (e.g. `e^{\int_0^t a}`), and it is not used inside headings or `ContentBox` titles.
  - **Central formula of a definition / theorem is always BlockMath (even when short)**: In a Definition, Axiom, Theorem, Proposition, Lemma, or Corollary box, the formula that is the core of the statement is written as `<BlockMath>`, however short it is. This covers (a) the defining condition, i.e. a formula followed by 「が成り立つとき」「を満たすとき」「が成立するとき」, and (b) the asserted conclusion, i.e. a formula followed by 「が成り立つ。」「が成立する。」. Examples: associativity `(ab)c = a(bc)` and commutativity `ab = ba` in a group/ring definition, `\zeta^n = 1`, `P^{-1}AP = D`. Treat formulas of equal importance the same way: do not make associativity a block and commutativity inline.
    - Inside a `<p>`, split the paragraph, because a `<BlockMath>` (a div) must not sit inside a `<p>`: `<p>任意の … に対して</p><BlockMath math="ab = ba" /><p>が成り立つとき、…という。</p>`. Inside an `<li>`, put the `<BlockMath>` directly in the item.
    - Hypotheses and side conditions (「〜とする」「〜ならば」, the premise of a theorem, parenthetical restatements) may stay inline. A short equation in prose (地の文), Remarks, Examples, or proofs that reads naturally inside the sentence may also stay inline.
    - **Do not convert an existing `<BlockMath>` to inline** just because it is short. A block formula that is natural as a block stays a block.
  - **Numbered clauses**: When a definition, proposition, theorem, or proof lists items as (1), (2), (i), (ii), and so on, break the line at each item. Do not run them together in one paragraph, as in 「次が成り立つ。(1) …である。(2) …である。」. Start each item on its own line (`<p>` or `<br />`). If that item's formula is long, put it in `<BlockMath>`; a short equation may stay inline.
    ```tsx
    <p>次が成り立つ。</p>
    <p>(1) <InlineMath math="f_n" /> と <InlineMath math="f" /> がリーマン可積分ならば、次の評価が成り立つ。</p>
    <BlockMath math="\left|\int_a^b f_n - \int_a^b f\right| \le (b-a)\sup|f_n-f|" />
    <p>(2) <InlineMath math="f_n" /> が一様収束するならば、積分と極限は交換できる。</p>
    <BlockMath math="\lim_{n\to\infty}\int_a^b f_n = \int_a^b f" />
    ```
- **Unicode symbols in prose**: Prose (地の文), list items, Remarks, and captions do not contain Unicode math symbols (∈, ⊂, ≤, ℝ, ∑, ², Greek letters, and so on); write them with `<InlineMath>`. Two uses are allowed as plain text:
  - arrows (⇒, ⇔, →) used as connectors between statements or words, as in 「(1) ⇒ (2) を示す」「単射 → 全射」;
  - × between words, as in 「値 × 測度」「縦 × 横」, and the ○/× marks of a table.
  A product of mathematical quantities is a formula: write `<InlineMath math="2 \times 3" />`, not 「2 × 3」.
- **Headings**: Use `<h2 className="text-2xl font-bold mt-8 mb-6">` for sub-section headings that correspond to the numbered items in the syllabus. Use `<h3>` for further subsections at your own discretion.
  - **CRITICAL**: Formulas inside subsection headings (`<h2>`, `<h3>`) MUST be TeX via `<InlineMath>`. Do NOT use Unicode math characters, a raw backslash command (`\phi の乗法性`), or `$...$` delimiters. The same rule applies to `ContentBox` titles (see §2.1).
  ```tsx
  <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\phi" /> の乗法性</h2>
  ```
- **Section Dividers**: Place `<hr className="my-8 border-slate-200 dark:border-slate-700" />` before each `<h2>` to visually separate sub-sections.
- **Text**: Use `<p className="leading-relaxed">`.
- **Bold**: Never use Markdown bold (`**text**`) in JSX. Use `<b>` or `<strong>`. This applies to prose, lists, headings, and `ContentBox` bodies.
  - **No leftover markers**: The final `.tsx` must contain no other bold marker either, such as `@@text@@` or `__text__`. This includes markers left by a conversion script. Such a marker is shown on the page as plain characters. A bold term that contains a formula is still written with `<b>`, with the `<InlineMath>` inside it: `<b><InlineMath math="n" /> 乗根（<InlineMath math="n" />-th root）</b>`. After writing a file, search it for `@@` and `**` and confirm that there is no match.

## 3. Example Template

- **Function Name**: Use a descriptive name reflecting the section's topic (e.g., `SpectralDecompositionTheorem`, `PolarDecomposition`). Do NOT use a generic name like `SectionContent`.
- **Section Root**: Use `<section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">` as the single root element. Do NOT wrap in an extra `<div>`.
- **Intro Paragraph**: Start with a brief introductory paragraph before the first `<hr>` and `<h2>`.
- **Sub-sections**: Each numbered item from the syllabus becomes an `<h2>` heading, preceded by an `<hr>` divider.
- **Summary Box**: End each section file with `<ContentBox type="note" title="§X.X のまとめ">` containing a bulleted summary.

```tsx
import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DescriptiveSectionName() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>Introductory paragraph for the entire section...</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">Title of sub-item 1 from the syllabus</h2>

            <p>Introductory paragraph for sub-item 1...</p>

            <ContentBox type="definition" title="Definition X.X-X (Name)">
                <p>Definition content...</p>
                <BlockMath math="f(x) = ..." />
            </ContentBox>

            <ContentBox type="theorem" title="Theorem X.X-X (Name)">
                <p>Theorem statement...</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proof steps...</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">Title of sub-item 2 from the syllabus</h2>

            <p>Introductory paragraph for sub-item 2...</p>

            <ContentBox type="example" title="Example X.X-X">
                <p>Example content...</p>
            </ContentBox>

            {/* Summary */}
            <ContentBox type="note" title="§X.X のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>Key point 1...</li>
                    <li>Key point 2...</li>
                </ul>
            </ContentBox>
        </section>
    );
}
```

## 4. Graphics

- Use SVGs for diagrams where possible.
- Ensure SVGs are responsive (`max-w-full`); dark mode support is not required.

### 4.1 Where to Add Figures (Required Review)

When writing or revising a section, **review it for places where a figure would help the reader, and add a figure at each such place.** A figure is not mandatory in every section, but do not skip this review. A section with no figure should be one where a figure would add little (for example, a section made up of formula manipulation or algebraic rules).

Figures are usually helpful for:

- **Geometric meaning**: vectors, areas, volumes, tangent lines, tangent planes, normal vectors, coordinate systems (polar, cylindrical, spherical), linear maps and eigenvectors.
- **Graphs**: functions and their behavior (extrema, convexity, asymptotes), approximation of a function by Taylor polynomials, the shape of a graph that distinguishes cases.
- **Limiting processes**: convergence of a sequence, squeeze theorem, one-sided limits, Riemann sums, secant lines approaching a tangent line.
- **Statements of theorems that have a picture**: Rolle's theorem, the mean value theorem, the intermediate value theorem, the fundamental theorem of calculus, the triangle inequality, the Cauchy–Schwarz inequality, and so on.
- **Case distinctions that are easier to see than to read**: the three cases of a system of linear equations (unique solution, none, infinitely many), the types of discontinuity, the regions of integration and the order of iterated integrals.
- **Structures and procedures**: diagrams of mappings, commutative diagrams, covering/quotient pictures, Sarrus' rule, permutations as arrow diagrams.

How to add a figure:

- **Where**: place it right after the Definition / Theorem / Proof / Example / Remark that it illustrates (after the Proof, not between a Theorem and its Proof). Add a short sentence of prose after the figure if the next element is a ContentBox, because ContentBoxes must not follow one another without prose.
- **Match the Example (required)**: a figure placed right after an Example (or any worked computation) must use the **same numbers, functions, and data as that Example's text**, so the reader can check the figure against the computation (e.g. if the Example solves `3x+5y=1`, draw that line and its solution, not a different equation). The caption must state the same data. A figure that illustrates only the general concept, not a specific Example, goes after the Definition / Theorem instead (or after a Remark), and its caption says so. If a figure and the Example cannot share data, move the figure or redraw it.
- **Number and caption**: label the figure `Figure {section}-{n}` (e.g. `Figure 2.7-1`), numbered in order of appearance within the section, and give a one-sentence caption in 常体 that states what the figure shows. Use the shared component `src/components/content/Figure.tsx`:
  ```tsx
  <Figure label="Figure 2.7-1" caption={<>ロルの定理。…</>}>
      <Fig2_7_1 />
  </Figure>
  ```
- **Where the drawing lives**: write each figure as an inline SVG React component in a `figures/` folder of the topic (for example `src/contents/topic1_2/figures/Figures.tsx`, exporting `Fig2_7_1`, …). Do not use external image files (`<img src=... .svg>`).
- **Responsiveness**: dark mode support is not required for figures; the `<svg>` has `viewBox` and `className="w-full max-w-[…px] h-auto …"`, plus `role="img"` and an `aria-label`. Arrowhead markers need unique `id`s within the page.
- **Style**: keep one color per object across the figure and the surrounding text (e.g. blue for the function, red for the secant or the limit). Label points and quantities with the same symbols as the text. Keep labels short; do not put long sentences inside a figure. Compute curves from the actual formula (do not draw them by hand) so that the picture is accurate.
- **Check**: render the figure (for example convert it to PNG, or open the page in a browser) and check that labels do not overlap the curves, nothing is clipped at the edges, and the figure is correct mathematically (for example, a tangent line really is tangent).

## 5. Content Quality Guidelines

- **Syllabus Structure**: You MUST strictly adhere to the structure provided in the corresponding syllabus markdown file under `references/syllabus/`. Specifically:
  - Each **numbered item** (e.g., `- **1. 特異値・特異ベクトル**`) in the syllabus MUST become an `<h2>` heading in your content file, in the same order as the syllabus. 
  - **IMPORTANT: Do NOT include the number prefix in the `<h2>` heading itself.** (e.g. use `<h2>特異値・特異ベクトル</h2>`, not `<h2>1. 特異値・特異ベクトル</h2>`).
  - **IMPORTANT: Do NOT use LaTeX math delimiters (`$`) or Unicode math characters in `<h2>` / `<h3>` headings or in `ContentBox` titles.** A formula in those places MUST be TeX written with `<InlineMath>` (e.g. `<h2><InlineMath math="n" />-等分点</h2>`, not `<h2>$n$-等分点</h2>`, `<h2>n-等分点</h2>`, or `<h2>\phi の乗法性</h2>`).
  - The Definition/Theorem/Example items listed under each numbered item MUST appear under the corresponding `<h2>` section.
  - Do NOT skip, reorder, or merge syllabus items. You are free to add `<h3>` tags at your own discretion to further structure the content within an `<h2>` section.
- **Complete Proofs & Proof Marks**: Whenever a Theorem, Proposition, Lemma, or Corollary is introduced, you MUST provide a complete and rigorous proof using `<ContentBox type="proof">`. 
  - **MANDATORY**: Ensure that proofs are comprehensive and complete, even if they become lengthy. Providing only a summary or outline is permitted ONLY when a full rigorous proof would require extensive background knowledge that falls far outside the current subject territory's scope. "Proof omitted" or "Proof is left as an exercise" is strictly forbidden.
  - **Proof naming**: When a proof box immediately follows the statement of a theorem or proposition, the `title` of the `ContentBox` MUST be simply **"Proof"**. Do not use specific titles like "Theorem X.X の証明" or "証明".
  - **End mark**: The very end of any proof box MUST include the completion mark `\square` styled appropriately:
  ```tsx
  <div className="text-right text-slate-500 dark:text-slate-400">
      <InlineMath math="\square" />
  </div>
  ```
  **Note**: Because the `\square` mark clearly indicates the end of the proof, do NOT add text such as "（証明終）", "（導出終）", or "（証明終わり）" before the mark.
  - **Position of the proof**: The proof normally follows the statement directly. When the reader needs an explanation first (for example, a lemma or a notation used only in the proof), the proof may come after that prose. What is never allowed is a result with no proof at all. Every Theorem, Proposition, Lemma, and Corollary has its proof before the next result or definition (`noProof` in `scripts/audit-content.ts`).
- **Prerequisite Checks**: Before introducing or utilizing a new mathematical concept or terminology, be sure to verify whether it has been defined in current or previous sections.
  - **IMPORTANT**: **Do not use undefined concepts or terms without prior notice.** If you absolutely must use an undefined term as a prerequisite, provide a brief explanation (annotation) or define it on the spot. Exercise extreme caution, especially when anticipating concepts that will be covered in detail in later chapters.
  - **Symbols and notation at first use (mandatory)**: Every symbol or notation is explained where it is first used in the topic, even when it looks standard. This includes notation such as Landau symbols `O(\cdot)`, `o(\cdot)`, the indicator function `\mathbf{1}_A`, the restriction `f|_S`, the floor function `\lfloor x \rfloor`, `\sqcup`, `\hookrightarrow`, `\operatorname{span}`, `\simeq`, equality in distribution, and the notation of a quotient or a line such as `\mathbb{R}(x, y, 1)`.
    - If the formal definition comes later in the same topic, explain the meaning briefly at the first use and say where it is defined, for example 「Definition 3.5-1 で改めて定義します」.
    - A concept or property that is important and used repeatedly, and that no topic states in a box, gets its own Definition (with an Example) or Proposition (with a Proof). A notation used only in passing is explained in prose.
    - Do not add a prerequisite topic only to supply a notation.
  - **Knowledge from outside the prerequisites**: If an argument uses a fact from a topic that is not among the prerequisites (recursively), decide by how much it is used. If it is used only briefly, explain it in prose on the spot (with a short justification). If it is used repeatedly, add that topic to the prerequisites in `app/src/data/roadmapData.ts`, regenerate `references/roadmap_overview_detail.md`, and report the change.
- **Facts and concepts used as known (mandatory)**: A fact or concept may be used as already known ONLY if it is actually covered in the current topic (earlier in reading order) or in a prerequisite topic.
  - **Scope of "prerequisite topics"**: the prerequisites listed in the roadmap for the current topic, plus their prerequisites, recursively. A topic outside this set does not count, even if its Stage is lower.
  - **Verify, do not assume**: search the actual `section*.tsx` files of those topics and confirm that the statement is there, in the generality you need (e.g. a theorem proved only on `\mathbb{R}` does not cover `\mathbb{R}^n`; a preview such as 「〜で扱う」 or an Example that only mentions a name does not count).
  - **If it is not covered**, do one of the following:
    1. introduce it in the current topic (Definition + Example, or Theorem/Proposition/Lemma + Proof), or rewrite the argument so that it is not needed;
    2. add it to the most natural place in a prerequisite topic, when it belongs there or that topic itself relies on it. Update that topic's syllabus too, and avoid renumbering existing labels where possible (if labels change, update every reference to them).
  - Do not leave such a fact in prose as 「知られている」「認めて使う」, and do not delegate it to a later or non-prerequisite topic. References to later topics are allowed only as outlook in Remarks and prose, never as a step in a definition, proof, example, or exercise solution.
- **Language & Tone**: All explanations, body texts, and proofs MUST be written in Japanese.
  - **Tone**:
    - **Prose (地の文)**: Always use the polite **"desu/masu" tone (敬体)**. Unify all addressing to the reader, introductions, and explanations in this polite tone.
    - **Inside ContentBoxes (Definition, Axiom, Theorem, Proof, Example, etc.)**: As a rule, use the standard **"da/dearu" tone (常体)**. Use this tone for mathematical definitions, axioms, theorem statements, and proof steps. An Axiom box holds only the statement of the axiom (and, if needed, its formula and the name of what it defines), in 常体. Commentary on the axiom's meaning or purpose (e.g. 「※ …を保証する公理です」) is not placed inside the box; write it as 敬体 prose (地の文) after the box.
    - **Supplementary Boxes (Remark, Note, Column)**: Like prose, use the polite **"desu/masu" tone (敬体)**.
    - **Summary Box (Note)**: Like other content boxes, use the standard **"da/dearu" tone (常体)**.
- **Concrete Examples**: Abstract definitions and theorems MUST be followed by concrete numerical or functional examples (`<ContentBox type="example">`) to aid understanding.
  - **MANDATORY**: **Immediately following a Definition, you MUST place a concrete Example to help understand the concept.** At this time, you may ignore the numbering order of Examples in the syllabus. Prioritize a structure that allows readers to immediately connect abstract definitions with concrete images. Do not insert prose between that Definition and its Example.
  - The same exception as for proofs applies: when an explanation is needed before the example (for example, a notation the example uses), the Example may follow that prose. A Definition is never left without an Example before the next Definition (`noExample` in `scripts/audit-content.ts`).
- **Motivation before a Definition**: Whenever possible, place prose (`<p>`) immediately before a definition that explains why the concept is being introduced: the question it answers, what earlier notions do not capture, or the situation that makes the definition natural.
- **Cross-Referencing**: When referring to a specific definition, proposition, theorem, or example by its number, use the English label (e.g., "Proposition X.X-X", "Definition Y.Y", "Example Z.Z") rather than the Japanese equivalent (e.g., "命題 X.X-X", "定義 Y.Y"). 
  - **IMPORTANT**: When referring to an item using its English label and number (e.g., "Theorem X.X-X"), do **NOT** add redundant explanatory phrases like "§X.X の" (in Section X.X) or "前節の" (in the previous section). The number itself already provides the necessary context. Simply write "Theorem X.X-X より、" instead of "前節の Theorem X.X-X より、" or "§X.X の Theorem X.X-X より、". However, if you are referring to the concept generally without a specific number, use natural Japanese (e.g., "この命題からわかるように").
  - **Referencing other subjects**: The content must read naturally for a reader who has the background knowledge but has **not** studied the prerequisite topics on this site. This applies to section content, exercises, syllabi, and roadmap descriptions.
    - When mentioning a subject in general, write only the subject name, **without the topic ID and without the course numeral** (I, II). Write 「多重線形代数学の双対空間」, not 「多重線形代数学I（3-11）の双対空間」 or 「3-11 多重線形代数学I の双対空間」. Write 「（測度論）」, not 「（3-3 測度論）」.
    - 「〜で学んだ」「〜で見た」 is allowed only with the plain subject name and only when the sentence reads naturally: 「線形代数学で学んだ固有値」 is fine. Do not attach a topic ID, a course numeral, or an abbreviation: not 「2-6 微分方程式I では〜を学びました」, 「微分方程式I で学んだ」, 「微積分で学んだ」, or 「線形代数で学んだ」. Use the official subject name (微分積分学, 線形代数学).
    - When pointing forward or back within the same subject, write 「より進んだ体論で扱います」 or 「群論の基礎では〜」, not 「体論II で扱います」.
    - **Exception: a citation of a specific item** (a labelled result, a chapter, or a section of another topic) keeps the topic ID and the exact topic title, so that the reader can find it: `2-2 微分積分学II の Theorem 9.2-2`, `2-1 線形代数学II §3.3`. Put the topic ID directly before the label (the site turns this form into a link).
      - A citation of a label always has the form 「ID 科目名 の Label」, with the subject name and 「の」: write `3-9 環論 の Theorem 8.4-1`, not `3-9 Theorem 8.4-1` (no subject name) or `3-9 環論 Theorem 8.4-1` (no 「の」). A citation of a section is 「ID 科目名 §N.M」.
      - Do not write a bare ID such as `2-1 §3.3`. `scripts/audit-content.ts` checks these forms (`citeNoSubject`, `citeNoNo`, `subjectId`, `learned`).
    - Do **NOT** use phrases like "Chapter 2-3", "Topic X-Y", or "TopicName (Topic X-Y)", because the number is a Topic ID.
- **Term Definitions**: When defining a new term inside a `definition` ContentBox, the term being defined MUST be bolded using `<b>` tags, not Markdown `**`. If the term is followed by its English translation in parentheses, include the parentheses and English term within the bold tag (e.g., `<b>ノルム（norm）</b>`).
- **Names at first occurrence**: When a term first appears and has more than one name or notation, list every one of them at that first occurrence. Include the Japanese name, the English name, aliases, and abbreviations. This includes mathematical notations: if the same object is written in several formulas, list each standard one. Do not keep only one and omit the rest. For a power set, list <InlineMath math="2^X" />, <InlineMath math="P(X)" />, and fraktur <InlineMath math="\mathfrak{P}(X)" />, not just one of them. Write those formulas with `<InlineMath>`, not Unicode. After that first listing, keep the same wording the rest of the site already uses.
  ```tsx
  <b>べき集合（power set）</b>は <InlineMath math="2^X" />、<InlineMath math="P(X)" />、<InlineMath math="\mathfrak{P}(X)" /> と書く。
  ```
- **Terminology**: Use "well-defined" or "well-definedness" instead of Katakana like "ウェルディファインド".
- **Natural Japanese wording**: Prefer the expression most commonly and naturally used in Japanese. Do not use a rare synonym as the running term. Write 長方形, not 矩形, because 矩形 is almost never used. A rare synonym may be listed once at the first occurrence, then the common word is the one used afterward.
- **Readings of hard words (mandatory)**: When a term written with kanji that many readers cannot read (尤度, 臍点, 範疇, 楔和, 冠頭, 配景, 湧点, 馬蹄, 篩, 首座小行列式, 歪度, 散逸, 輪体, 懸垂, 演繹, 劣加法性, 閾値, 捩率, 摂動, 亜群, 擬似, and so on) first appears in a topic, give its reading in parentheses at that place: 「尤度（ゆうど）」. If the term already has a parenthesis with its English name, put the reading first in it: 「<b>歪度</b>（わいど、skewness）」. Do not put the reading in a heading or a box title; put it at the first occurrence in the text. Words common in university mathematics but hard for beginners (冪, 斉次, 双対, 剰余, 遷移, 鏡映) get a reading in the topic that first introduces them. `scripts/audit-content.ts` lists the first occurrences without a reading (`reading`).
- **Counterexamples**: When discussing properties (e.g., commutativity), provide counterexamples if the property does not hold in general.
- **Prose Between ContentBoxes (地の文)**: ContentBox components (definition, theorem, proof, etc.) MUST NOT be placed directly one after another without connecting prose. **Between consecutive Example boxes, prose is optional.** It is not required and not forbidden. Add a `<p>` when a short transition would read more naturally; otherwise the Example boxes may follow one another directly. An Example that immediately follows its Definition still has no prose between those two boxes. Between every other pair of ContentBoxes, include at least one `<p>` paragraph that:
  - Explains the significance or motivation of what was just shown (e.g., "この定理は〜を保証する根本的な結果です")
  - Provides a transition to the next topic (e.g., "次に〜を証明します")
  - Offers intuitive interpretation or context (e.g., "直感的には〜ということです")
  - **IMPORTANT**: Consciously reference previous or upcoming sections and chapters to create a cohesive learning experience (e.g., "Chapter X で学んだ〜の概念を応用して", "この結果は次節 §Y.Y で不可欠になります"). This ensures the content reads like a continuous textbook rather than disjointed articles.
  - This includes the pair Remark → summary Note at the end of a section: put a short closing paragraph between them (what the section obtained, or how the next section uses it).
  Refer to Chapter 13 (`topic2_1/chapter13/`) as the gold standard for prose density.
- **Amount of prose (mandatory)**: Each `section*.tsx` file MUST contain **about 600 Japanese characters or more of prose (地の文)**. More is welcome. 
  - What counts: the text of paragraphs and list items **outside** `ContentBox` and `Figure` (headings, `BlockMath`, and text inside boxes do not count; count one inline formula as one character).
  - Do not reach the number with filler such as 「次の例を見ます。」 or by repeating what a box already says. Write what the reader cannot get from the boxes:
    - at the start of the section, the question the section answers and why it matters,
    - before a definition, the situation that makes it necessary,
    - around a theorem, what it means and the idea of the proof,
    - after an example, what to read off from it,
    - at the end, what was obtained and how the next section uses it.
  - A claim made in prose must be as accurate as one made in a box (§5, "Facts and concepts used as known").
- **Columns and Remarks (コラム)**: Each section file SHOULD include at least one `<ContentBox type="remark">` that provides supplementary context beyond the core mathematics. 
  - **IMPORTANT**: The title of the remark box MUST be descriptive of its content (e.g., `title="バナッハ空間との違い"` or `title="物理学への応用"`). Do NOT use simply `title="Remark"` or `title="Remark (内容)"`.
  Good candidates include:
  - Historical notes (e.g., who developed the concept, when, and why)
  - Connections to other fields (e.g., physics, data science, engineering)
  - Intuitive or geometric interpretations
  - Common pitfalls or misconceptions
  - Relationship to previously learned concepts

## 6. Post-Creation Checklist
After creating the content, the agent MUST perform a self-check on the following items.

### 6.1 Technical & Formal Checks
- [ ] **Progress sheet**: Regenerate **`app/docs/CONTENT_PROGRESS.md`** by running `npx tsx scripts/gen-content-progress.ts` from `app/`. Do not edit it by hand.
- [ ] **Build Check**: Run `npx tsc -b` to ensure there are no type or syntax errors.
- [ ] **Automated audit**: Run `npx tsx scripts/audit-content.ts <topic ID>` from `app/` (for example `npx tsx scripts/audit-content.ts 3-12`). It must report **0 errors**. Check each warning by eye: `times` and `longBlockTight` may be allowed uses (§2.2), and `reading` must be fixed (§5). The script checks KaTeX parsing, raw `$`, `**`/`@@`, Unicode symbols, `\displaystyle`, the 40-character rule, `aligned` line breaks, citation forms, label numbering and box types, proofs and examples, consecutive boxes, `\square`, Remark and summary, 敬体 inside 常体 boxes, and exercise statements. It cannot check proofs, numbers, figures, or the quality of the prose.
- [ ] **Math Components**: Ensure `InlineMath` and `BlockMath` are used exclusively, and no raw literals like `$` or `$$` remain.
- [ ] **Math in headings and box titles**: Formulas in subsection headings (`<h2>`, `<h3>`) and `ContentBox` titles are TeX via `<InlineMath>`. No Unicode math symbols (φ, ∈, ℝ, …) and no raw `\phi` or `$...$`.
- [ ] **Bold**: No Markdown `**` in JSX. Use `<b>` or `<strong>`. A search of the file for `@@` and `**` finds nothing. Bold terms that contain formulas are also `<b>`.
- [ ] **Remove Unused Imports**: Ensure no unused imports (e.g., `BlockMath`, `useEffect`) remain from the editing process.
- [ ] **Function Naming Convention**: Use a specific function name indicating the content (e.g., `NormalSpacesAndUrysohn`) rather than a generic name like `SectionContent`.

### 6.2 Mathematical Accuracy & Educational Considerations
- [ ] **Check Undefined Terms**: Ensure no terms (especially those covered in later chapters) are used abruptly without prerequisite explanation. Add annotations if necessary.
- [ ] **Symbols at first use**: Every symbol and notation is explained where it is first used in the topic. If its definition comes later in the topic, the first use says where (§5).
- [ ] **Readings**: Hard kanji terms have their reading at the first occurrence in the topic (§5).
- [ ] **Facts used as known**: List the theorems and concepts that proofs and examples use without proving them, and confirm each one in the files of this topic or of its prerequisite topics (recursively). Anything not found is introduced here or added to a prerequisite topic (§5). In the report, state what was added and where.
- [ ] **Names at first occurrence**: A term that has several names or mathematical notations lists all of them at its first appearance (Japanese name, English name, aliases, abbreviations, and formulas such as `2^X`, `P(X)`, and fraktur `\mathfrak{P}(X)`). None is omitted.
- [ ] **Natural Japanese wording**: The running term is the one most commonly used in Japanese. Rare synonyms are not used in place of it (write 長方形, not 矩形).
- [ ] **Definition-Example Pairing**: Ensure an Example is placed immediately after every Definition to aid understanding (prioritize reader understanding over syllabus numbering). No prose between that Definition and its Example.
- [ ] **Motivation before definitions**: Where possible, prose before a Definition explains why the concept is introduced.
- [ ] **Tone inside boxes**: Definition, Theorem, Lemma, Proposition, Corollary, Axiom, Proof, Example, and the summary Note use 常体 only. No 敬体 (です・ます) in those boxes. Remark and Column stay 敬体, as in §5.
- [ ] **Complete Proofs**: Ensure rigorous and complete proofs are provided for all theorems and propositions, without omitting them ("proof omitted").
- [ ] **End of Proof Mark**: Ensure the `\square` (KaTeX component) is correctly placed at the very end of every proof.

### 6.3 Structure & Readability (UI/UX)
- [ ] **Amount of prose**: Every section has about 600 characters or more of prose outside boxes and figures (§5, "Amount of prose").
- [ ] **Sufficient Prose**: ContentBoxes are not consecutive without a `<p>`, except a Definition followed immediately by its Example. Between consecutive Example boxes, prose is optional: include it when the transition is more natural.
- [ ] **Logical Transitions**: Ensure appropriate transitional phrases are used (e.g., "Next, let's consider...", "Using this, we can see...").
- [ ] **Mobile-Friendly**: Ensure long formulas are broken down using the `aligned` environment or similar, so horizontal scrolling does not occur on mobile. No `<BlockMath>` line, and no row of an `aligned` block, is longer than about 40 rendered characters. Chains are broken before relation symbols. Comma-separated parallel formulas (`X = \ldots, \qquad Y = \ldots`) longer than about 35 characters are put on separate rows (§2.2).
- [ ] **Line breaks at (1), (2)**: Numbered clauses inside a box each start on their own line. They are not run together in one paragraph.
- [ ] **Block math inside boxes**: A long claim, identity, or calculation inside a `ContentBox` uses `<BlockMath>`, not a long `<InlineMath>`. An `<InlineMath>` with `\lim`, `\int`, `\sum`, `\prod`, or a big operator carrying limits starts with `\displaystyle`. The central formula of a Definition / Axiom / Theorem / Proposition / Lemma / Corollary (the defining condition before 「が成り立つとき／を満たすとき」, or the conclusion before 「が成り立つ。」) is a `<BlockMath>` even when short (e.g. `ab = ba`). Hypotheses and short equations in prose may stay inline. Existing block formulas are not turned into inline ones.
- [ ] **Cross-Referencing**: Include links or references to previous/next sections and related topics.
- [ ] **Subject references**: Other subjects are named without topic ID or course numeral. 「〜で学んだ」 appears only with the plain official subject name. Topic IDs appear only in citations of a specific label, chapter, or section, in the form 「ID 科目名 の Label」 or 「ID 科目名 §N.M」 (§5).
- [ ] **Columns/Remarks**: Use at least one `remark` box to provide advanced content such as historical background, intuitive interpretations, or common pitfalls.

### 6.4 Design & Accessibility
- [ ] **SVG Consistency**: Ensure SVGs used for diagrams are responsive (`max-w-full`); dark mode support is not required.
- [ ] **Figure review (§4.1)**: Every section was reviewed for places where a figure would help, and a figure was added at each such place (or the section is one where a figure adds little). Each figure uses the `Figure` component with a `Figure {section}-{n}` label and a caption, is an inline SVG, and was visually checked. A figure placed after an Example uses the same numbers as that Example's text, and its caption agrees with them.
- [ ] **Accessibility**: Ensure screen reader and keyboard operability are considered for any custom interactive elements.
- [ ] **Title Formatting**: Ensure headings like `<h2>` do not include syllabus numbers (e.g., 1. or 2.) in accordance with the style guide.
- [ ] **Section Dividers**: Ensure an `<hr />` is placed immediately before each `<h2>` for visual organization.
