import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PeanoArithmetic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">自然数は数学の最も基本的な対象です。その性質を一階の公理系で記述しようとしたものがペアノ算術です。本章では、この公理系が決定できない文が必ず存在することを示します。本節では公理と、体系の中でできる基本的な議論を準備します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペアノ算術の公理</h2>
            <p className="leading-relaxed">言語は <InlineMath math="\mathcal{L}_{\mathrm{A}} = \{0, S, +, \cdot\}" /> です。<InlineMath math="S" /> は「次の数」を表します。<InlineMath math="0" /> は最初の自然数を表す定数で、<InlineMath math="+" /> と <InlineMath math="\cdot" /> は足し算と掛け算を表す記号です。たとえば <InlineMath math="2" /> は、項 <InlineMath math="S(S(0))" /> で表されます。次の公理のうち、(A1)(A2) は「<InlineMath math="0" /> はどの数の次の数でもない」ことと「次の数が等しければ、もとの数も等しい」ことを述べ、(A3)〜(A6) は足し算と掛け算の計算規則を与えます。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (ペアノ算術)">
                <p><b>ペアノ算術（Peano arithmetic、PA、一階ペアノ算術）</b>は、次の公理からなる <InlineMath math="\mathcal{L}_{\mathrm{A}}" />-理論である（自由変数は全称閉包をとる）。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>(A1) <InlineMath math="S(x) \neq 0" /></li>
                    <li>(A2) <InlineMath math="S(x) = S(y) \to x = y" /></li>
                    <li>(A3) <InlineMath math="x + 0 = x" /></li>
                    <li>(A4) <InlineMath math="x + S(y) = S(x + y)" /></li>
                    <li>(A5) <InlineMath math="x \cdot 0 = 0" /></li>
                    <li>(A6) <InlineMath math="x \cdot S(y) = x \cdot y + x" /></li>
                    <li>(帰納法の公理図式) すべての論理式 <InlineMath math="\varphi(x, \vec{y})" /> について</li>
                </ul>
                <BlockMath math="\begin{aligned} &\varphi(0, \vec{y}) \\ &\quad \land \forall x\, (\varphi(x, \vec{y}) \to \varphi(S(x), \vec{y})) \\ &\quad \to \forall x\, \varphi(x, \vec{y}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (標準モデルと帰納法)">
                <p>通常の自然数 <InlineMath math="\mathbb{N}" /> は PA のモデルであり、<b>標準モデル</b>と呼ばれる。帰納法の公理は、論理式で表せる性質についてだけ帰納法を許す。「すべての部分集合」についての帰納法は一階では書けないため、PA には超準モデルも存在する（Theorem 5.3-3）。</p>
            </ContentBox>
            <p className="leading-relaxed">PA の中で、小学校以来の計算法則を証明できます。公理 (A3)(A4) は、足し算を右側の数についての漸化式で定めています。そのため、<InlineMath math="0 + x = x" /> のように左側に <InlineMath math="0" /> がある式は、公理からすぐには出てきません。このような式は、帰納法の公理を使って示します。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (加法の基本法則)">
                <p>PA は次の文を証明する。</p>
                <p>(1) <InlineMath math="\forall x\, (0 + x = x)" /></p>
                <p>(2) <InlineMath math="\forall x\, \forall y\, (S(y) + x = S(y + x))" /></p>
                <p>(3) <InlineMath math="\forall x\, (x = 0 \lor \exists u\, (x = S(u)))" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x" /> に関する帰納法の公理を使う。<InlineMath math="0 + 0 = 0" /> は (A3) である。<InlineMath math="0 + x = x" /> ならば、(A4) により <InlineMath math="0 + S(x) = S(0 + x) = S(x)" /> である。</p>
                <p>(2) <InlineMath math="x" /> に関する帰納法による。<InlineMath math="x = 0" /> では両辺とも (A3) により <InlineMath math="S(y)" /> である。<InlineMath math="S(y) + x = S(y + x)" /> ならば、(A4) により <InlineMath math="S(y) + S(x) = S(S(y) + x) = S(S(y + x)) = S(y + S(x))" /> である。</p>
                <p>(3) 右の論理式を <InlineMath math="x" /> に関する帰納法で示す。<InlineMath math="x = 0" /> は第1の場合である。<InlineMath math="S(x)" /> は常に第2の場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数項と順序</h2>
            <p className="leading-relaxed"><InlineMath math="n" /> を表す閉項 <InlineMath math="\overline{n} = S(\cdots S(0) \cdots)" />（<InlineMath math="S" /> が <InlineMath math="n" /> 個）を数項と呼びました。PA は具体的な数の計算をすべて正しく行います。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (数項の計算)">
                <p>任意の自然数 <InlineMath math="m, n" /> に対して、PA は次を証明する。</p>
                <p>(1) <InlineMath math="\overline{m} + \overline{n} = \overline{m + n}" /></p>
                <p>(2) <InlineMath math="\overline{m} \cdot \overline{n} = \overline{m n}" /></p>
                <p>(3) <InlineMath math="m \neq n" /> ならば <InlineMath math="\overline{m} \neq \overline{n}" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) は、PA の外で <InlineMath math="n" /> に関する帰納法を行う。<InlineMath math="n = 0" /> は (A3)、(A5) による。<InlineMath math="n" /> で成り立てば、(A4) により <InlineMath math="\overline{m} + S(\overline{n}) = S(\overline{m + n})" />、(A6) により <InlineMath math="\overline{m} \cdot S(\overline{n}) = \overline{mn} + \overline{m}" /> となり、(1) を使えばよい。</p>
                <p>(3) <InlineMath math="m > n" /> としてよい。<InlineMath math="\overline{m} = \overline{n}" /> を仮定し、(A2) を <InlineMath math="n" /> 回使うと <InlineMath math="\overline{m - n} = 0" /> となる。左辺は <InlineMath math="S" /> の形なので (A1) に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">順序は、<InlineMath math="x \leq y" /> を <InlineMath math="\exists z\, (z + x = y)" /> の略記として定めます。たとえば <InlineMath math="\overline{3} + \overline{2} = \overline{5}" /> なので、<InlineMath math="z = \overline{3}" /> をとれば <InlineMath math="\overline{2} \leq \overline{5}" /> が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-3 (有界な範囲の性質)">
                <p>任意の自然数 <InlineMath math="n" /> に対して、PA は次を証明する。</p>
                <p>(1)</p>
                <BlockMath math="\begin{aligned} \forall x\, \bigl(& x \leq \overline{n} \\ &\leftrightarrow x = \overline{0} \lor \dots \lor x = \overline{n}\bigr) \end{aligned}" />
                <p>(2)</p>
                <BlockMath math="\forall x\, (x \leq \overline{n} \lor \overline{n} \leq x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 右から左は、<InlineMath math="x = \overline{i}" /> のとき <InlineMath math="\overline{n - i} + \overline{i} = \overline{n}" />（Proposition 6.1-2）による。左から右は、<InlineMath math="n" /> に関する（PA の外の）帰納法で示す。<InlineMath math="z + x = \overline{n}" /> とする。<InlineMath math="x = 0" /> なら明らかである。そうでなければ <InlineMath math="x = S(u)" /> であり（Proposition 6.1-1 (3)）、(A4) により <InlineMath math="S(z + u) = \overline{n}" /> となる。(A1) により <InlineMath math="n \geq 1" /> で、(A2) により <InlineMath math="z + u = \overline{n - 1}" /> である。帰納法の仮定により <InlineMath math="u" /> は <InlineMath math="\overline{0}, \dots, \overline{n - 1}" /> のどれかなので、<InlineMath math="x" /> は <InlineMath math="\overline{1}, \dots, \overline{n}" /> のどれかである。</p>
                <p>(2) PA の中で <InlineMath math="x" /> に関する帰納法を使う。<InlineMath math="x = 0" /> では <InlineMath math="\overline{n} + 0 = \overline{n}" /> より <InlineMath math="0 \leq \overline{n}" /> である。<InlineMath math="x \leq \overline{n}" /> の場合、<InlineMath math="z + x = \overline{n}" /> とする。<InlineMath math="z = 0" /> なら Proposition 6.1-1 (1) により <InlineMath math="x = \overline{n}" /> なので、<InlineMath math="\overline{n} \leq S(x)" /> である。<InlineMath math="z = S(w)" /> なら、Proposition 6.1-1 (2) と (A4) により <InlineMath math="w + S(x) = S(w + x) = \overline{n}" /> で、<InlineMath math="S(x) \leq \overline{n}" /> となる。<InlineMath math="\overline{n} \leq x" /> の場合、<InlineMath math="z + \overline{n} = x" /> とすると <InlineMath math="S(z) + \overline{n} = S(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-2 (有界量化の扱い)">
                <p>(1) により、PA では <InlineMath math="\forall x \leq \overline{2}\, \varphi(x)" /> は <InlineMath math="\varphi(\overline{0}) \land \varphi(\overline{1}) \land \varphi(\overline{2})" /> と同値になる。有界な量化は、有限個の場合の確認に帰着する。</p>
            </ContentBox>
            <p className="leading-relaxed">この性質は、次節以降で「証明が存在しないことを有限の範囲で確かめる」ために使います。</p>

            <ContentBox type="remark" title="ペアノの公理と一階の公理系">
                <p>デデキントとペアノが1880年代に与えた自然数の公理は、すべての部分集合についての帰納法を含み、モデルは同型を除いて <InlineMath math="\mathbb{N}" /> だけでした。これは二階の公理系です。一階の PA は、帰納法を論理式で表せる性質に限ることで、完全な証明体系が使える代わりに、一意性を失います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PA は、後者関数・加法・乗法の公理と、帰納法の公理図式からなる。</li>
                    <li>加法の基本法則は、帰納法の公理を使って PA の中で証明できる。</li>
                    <li>具体的な数の計算と不等式は、PA で正しく証明できる。</li>
                    <li><InlineMath math="x \leq \overline{n}" /> は、有限個の場合分けに帰着する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
