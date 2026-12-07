import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AxiomOfChoiceAndEquivalents() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">無限個の空でない集合から一つずつ元を選ぶ、という操作は ZF の公理からは保証されません。これを認めるのが選択公理です。本節では、選択公理がツォルンの補題や整列定理と同値であることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">選択公理</h2>
            <p className="leading-relaxed">有限個の集合なら一つずつ選べますが、無限個の場合は「選び方」の規則が必要です。</p>

            <ContentBox type="axiom" title="Axiom 7.2-1 (選択公理)">
                <p>空でない集合の族 <InlineMath math="\{A_i\}_{i \in I}" /> に対し、すべての <InlineMath math="i" /> で <InlineMath math="f(i) \in A_i" /> となる写像 <InlineMath math="f" /> が存在する。この写像を<b>選択関数（choice function）</b>という。この公理を <b>AC（axiom of choice）</b>と書き、ZF に AC を加えた体系を <b>ZFC</b> という。</p>
            </ContentBox>
            <p className="leading-relaxed">選択公理が不要な場合と、必要になる場合の違いを見てみます。</p>

            <ContentBox type="example" title="Example 7.2-1 (靴と靴下)">
                <p>無限組の靴から一足ごとに片方を選ぶには、「左を選ぶ」という規則があるので AC は不要である。無限組の靴下には左右の区別がないので、一般には AC が必要になる（ラッセルのたとえ）。</p>
            </ContentBox>
            <p className="leading-relaxed">同値な命題を述べるために、順序の用語を復習します。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (鎖と整列順序)">
                <p>半順序集合 <InlineMath math="(P, \leq)" /> の、どの2元も比較できる部分集合を<b>鎖（chain、全順序部分集合）</b>という。全順序で、空でない部分集合が必ず最小元をもつものを<b>整列順序（well-order）</b>という。<InlineMath math="C" /> の部分集合 <InlineMath math="I" /> が「<InlineMath math="x \in I" />、<InlineMath math="y \in C" />、<InlineMath math="y < x" /> ならば <InlineMath math="y \in I" />」を満たすとき、<InlineMath math="I" /> を <InlineMath math="C" /> の<b>始切片（initial segment）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 (整列順序の例)">
                <p>自然数の通常の順序は整列順序である。整数や正の実数の通常の順序は整列順序ではない。最小元のない部分集合があるからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値性の証明</h2>
            <p className="leading-relaxed">3つの命題は、次のとおりです。<b>ツォルンの補題</b>は「空でない半順序集合で、どの鎖も上界をもつものは、極大元をもつ」、<b>整列定理（ツェルメロの定理）</b>は「どの集合にも整列順序が定義できる」という主張です。</p>

            <ContentBox type="lemma" title="Lemma 7.2-1 (比較補題)">
                <p><InlineMath math="P" /> を半順序集合とし、<InlineMath math="g" /> を <InlineMath math="P" /> の整列な鎖に <InlineMath math="P" /> の元を対応させる写像とする。整列な鎖 <InlineMath math="C" /> が、すべての <InlineMath math="x \in C" /> で <InlineMath math="x = g(\{y \in C \mid y < x\})" /> を満たすとき <InlineMath math="g" />-鎖と呼ぶ。2つの <InlineMath math="g" />-鎖の一方は、他方の始切片である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C, D" /> を <InlineMath math="g" />-鎖とし、<InlineMath math="C" /> と <InlineMath math="D" /> の両方の始切片であるような集合すべての合併を <InlineMath math="I" /> とする。<InlineMath math="I" /> も両方の始切片である。<InlineMath math="I \neq C" /> かつ <InlineMath math="I \neq D" /> と仮定し、<InlineMath math="c = \min(C \setminus I)" />、<InlineMath math="d = \min(D \setminus I)" /> とする。<InlineMath math="I" /> は始切片なので、<InlineMath math="\{y \in C \mid y < c\} = I = \{y \in D \mid y < d\}" /> である。よって <InlineMath math="c = g(I) = d" /> となる。すると <InlineMath math="I \cup \{c\}" /> も両方の始切片となり、<InlineMath math="I" /> の最大性に反する。したがって <InlineMath math="I = C" /> または <InlineMath math="I = D" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題で、超限的な構成を、順序数を使わずに実行できます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (選択公理からツォルンの補題)">
                <p>AC を仮定すると、ツォルンの補題が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> を空でない半順序集合で、どの鎖も上界をもつとし、極大元がないと仮定する。鎖 <InlineMath math="C" /> の上界 <InlineMath math="u" /> に対し、<InlineMath math="u < v" /> となる <InlineMath math="v" /> があるので、<InlineMath math="C" /> のすべての元より真に大きい元がある。AC により、各鎖 <InlineMath math="C" /> にそのような元 <InlineMath math="g(C)" /> を対応させる。</p>
                <p>すべての <InlineMath math="g" />-鎖の合併を <InlineMath math="U" /> とする。Lemma 7.2-1 により <InlineMath math="U" /> は鎖である。空でない <InlineMath math="A \subseteq U" /> に対し、<InlineMath math="A" /> と交わる <InlineMath math="g" />-鎖 <InlineMath math="C" /> をとると、<InlineMath math="C" /> における <InlineMath math="A \cap C" /> の最小元は、始切片の性質により <InlineMath math="A" /> の最小元である。また <InlineMath math="x \in C" /> について、<InlineMath math="U" /> で <InlineMath math="x" /> より小さい元は <InlineMath math="C" /> に属する。よって <InlineMath math="U" /> は <InlineMath math="g" />-鎖である。</p>
                <p>すると <InlineMath math="U \cup \{g(U)\}" /> も <InlineMath math="g" />-鎖なので、<InlineMath math="g(U) \in U" /> となる。これは <InlineMath math="g(U)" /> が <InlineMath math="U" /> のすべての元より真に大きいことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-3 (極大イデアルの存在)">
                <p>単位元 <InlineMath math="1 \neq 0" /> をもつ可換環の真のイデアル全体を、包含で順序づける。鎖の合併は <InlineMath math="1" /> を含まないイデアルなので上界になる。ツォルンの補題により極大イデアルが存在する（3-9 代数学II）。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、ツォルンの補題から整列定理を導きます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (ツォルンの補題から整列定理)">
                <p>ツォルンの補題を仮定すると、どの集合 <InlineMath math="X" /> にも整列順序が定義できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> の部分集合 <InlineMath math="A" /> とその上の整列順序の組 <InlineMath math="(A, \leq_A)" /> 全体を考える。<InlineMath math="(A, \leq_A)" /> が <InlineMath math="(B, \leq_B)" /> の始切片（順序も一致）であるとき <InlineMath math="(A, \leq_A) \preceq (B, \leq_B)" /> と定める。鎖の合併は整列順序になる。空でない部分集合は、ある <InlineMath math="A" /> と交わり、<InlineMath math="A" /> の中の最小元が全体の最小元になるからである。よって鎖は上界をもち、ツォルンの補題により極大な <InlineMath math="(M, \leq_M)" /> がある。</p>
                <p><InlineMath math="M \neq X" /> ならば、<InlineMath math="x \in X \setminus M" /> を最大元として付け加えた整列順序が、より大きい組を与える。よって <InlineMath math="M = X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、整列定理から選択公理が従います。これで輪が閉じます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-3 (整列定理から選択公理)">
                <p>整列定理を仮定すると、AC が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{A_i\}_{i \in I}" /> を空でない集合の族とする。整列定理により <InlineMath math="\displaystyle \bigcup_{i \in I} A_i" /> に整列順序を一つ定める。<InlineMath math="f(i)" /> を <InlineMath math="A_i" /> の最小元とすれば、<InlineMath math="f" /> は選択関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 7.2-4 (実数の整列)">
                <p>整列定理により実数の集合にも整列順序がある。しかしそれは通常の大小関係ではなく、具体的な論理式で定義することは ZFC だけではできないことが知られている。</p>
            </ContentBox>
            <p className="leading-relaxed">このように、選択公理は「存在するが具体的には作れない」対象を保証します。</p>

            <ContentBox type="remark" title="ZF の上での同値">
                <p>本節の3つの証明は、いずれも ZF の中で行っています。したがって ZF 上で、AC、ツォルンの補題、整列定理は互いに同値です。ほかにも「任意の2つの集合の濃度は比較できる」「チコノフの定理」「すべてのベクトル空間は基底をもつ」が AC と同値であることが知られています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>選択公理は、空でない集合の族に選択関数が存在することを主張する。</li>
                    <li>AC からツォルンの補題が、<InlineMath math="g" />-鎖の合併を使って証明できる。</li>
                    <li>ツォルンの補題から整列定理が、整列定理から AC が従う。</li>
                    <li>3つの命題は ZF の上で同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
