import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OptimalityConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">線形計画問題に対して、最適解が存在するとは限りません。実行可能解がまったくない場合もあれば、目的関数がいくらでも小さくなる場合もあります。この節では、まず目的関数の等高線という幾何的な見方で、最適解がどこに現れるかを理解します。次に、実行可能領域が有界ならば最適解がつねに存在することを示し、さらに、実行可能領域が有界でないときに、目的関数が下に非有界になる条件を調べます。</p>

            <p className="leading-relaxed">LP の結果は、「実行不可能」「非有界」「有限な最適値をもつ」の 3 通りに分かれます。この三分法は、第2章の単体法がどのように終了するかを理解する出発点になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">目的関数の等高線</h2>

            <p className="leading-relaxed">目的関数 <InlineMath math="c^{\top} x" /> が一定の値をとる点の集合は超平面になります。値を変えると、この超平面は平行に動きます。これを地図の等高線にたとえて、等高線とよびます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (等高線)">
                <p><InlineMath math="c \in \mathbb{R}^n" />（<InlineMath math="c \ne 0" />）と <InlineMath math="\alpha \in \mathbb{R}" /> に対して、次の超平面を、目的関数 <InlineMath math="c^{\top} x" /> の値 <InlineMath math="\alpha" /> の<b>等高線</b>（contour、level set）という。</p>
                <BlockMath math="\{ x \in \mathbb{R}^n \mid c^{\top} x = \alpha \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (等高線の動き)">
                <p>Example 1.1-1 の目的関数 <InlineMath math="3x_1 + 4x_2" /> の等高線は、傾きが <InlineMath math="-3/4" /> の直線である。値 12 の等高線は <InlineMath math="(4, 0)" /> を通り、値 16 は <InlineMath math="(0, 4)" />、値 18 は <InlineMath math="(2, 3)" /> を通る。値を 18 から少し大きくした等高線は、実行可能領域と共通部分をもたない。実際、実行可能な <InlineMath math="(x_1, x_2)" /> について、第 1 の制約の <InlineMath math="3/2" /> 倍と、第 2 の制約の <InlineMath math="1/2" /> 倍を足すと、次を得る。</p>
                <BlockMath math="3x_1 + 4x_2 = \tfrac{3}{2}(x_1 + 2x_2) + \tfrac{1}{2}(3x_1 + 2x_2) \le \tfrac{3}{2} \cdot 8 + \tfrac{1}{2} \cdot 12 = 18" />
            </ContentBox>

            <p className="leading-relaxed">この例の上界 18 は、制約式に非負の係数をかけて足し合わせることで得られました。この考え方は、第3章の双対理論の出発点になります。ここでは、等高線の幾何的な意味に集中し、最適解の集合の形を調べます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (最適解の集合は面)">
                <p>多面体 <InlineMath math="P" /> 上で線形関数 <InlineMath math="c^{\top} x" /> を最小化する問題に最適解が存在するとき、最適解の全体は、<InlineMath math="P" /> の面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最適値を <InlineMath math="\beta" /> とする。最適性により、すべての <InlineMath math="x \in P" /> で <InlineMath math="c^{\top} x \ge \beta" /> が成り立つので、これは有効な不等式である。この不等式が等号になる <InlineMath math="P" /> の点の集合は、最適解の全体であり、最適解が存在するので空でない。Definition 1.2-2 により、これは面である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最適解の集合が 1 点とは限らないことを、目的関数の傾きを変えた例で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-2 (最適解が複数ある場合)">
                <p>Example 1.1-1 の目的関数を <InlineMath math="3x_1 + 2x_2" /> に取り替える。等高線は、制約 <InlineMath math="3x_1 + 2x_2 \le 12" /> の境界と平行である。頂点での値は、<InlineMath math="(0, 0), (4, 0), (2, 3), (0, 4)" /> で <InlineMath math="0, 12, 12, 8" /> となり、最大値は 12 である。最適解の集合は、<InlineMath math="(4, 0)" /> と <InlineMath math="(2, 3)" /> を結ぶ線分全体（Example 1.2-2 の辺）で、1 次元の面である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最適解の存在条件</h2>

            <p className="leading-relaxed">実行可能領域が有界ならば、最適解は必ず存在します。有界な閉集合の上の連続関数が最小値をとるという、微分積分学の基本事実を使います。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (有界な実行可能領域での最適解の存在)">
                <p>標準形の LP の実行可能領域 <InlineMath math="P" /> が空でなく有界ならば、最適解が存在し、その中に頂点であるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.1-2 により、<InlineMath math="P" /> は閉集合である。有界でもあるので、<InlineMath math="P" /> は <InlineMath math="\mathbb{R}^n" /> のコンパクト集合である。目的関数 <InlineMath math="x \mapsto c^{\top} x" /> は連続なので、コンパクト集合上で最小値をとる。すなわち最適解が存在する。Theorem 1.2-1 により、その中に頂点があるものがある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、Example 1.1-1 に適用して確認します。</p>

            <ContentBox type="example" title="Example 1.4-3 (最適解の存在の確認)">
                <p>Example 1.1-1 の実行可能領域は、<InlineMath math="x_1 + 2x_2 \le 8" /> と <InlineMath math="x \ge 0" /> から <InlineMath math="0 \le x_1 \le 8" />、<InlineMath math="0 \le x_2 \le 4" /> となり、有界である。Theorem 1.4-1 により最適解が存在し、Example 1.2-4 の 4 つの頂点の値の最大値 18 が、最適値である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非有界性の判定</h2>

            <p className="leading-relaxed">実行可能領域が有界でないとき、目的関数がいくらでも小さくなることがあります。このときは、最適解が存在しません。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (非有界)">
                <p>最小化問題が<b>非有界</b>（unbounded）であるとは、任意の実数 <InlineMath math="M" /> に対して、実行可能解 <InlineMath math="x" /> で <InlineMath math="c^{\top} x < M" /> となるものが存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (非有界な問題)">
                <p>制約 <InlineMath math="x_1 - x_2 \le 1" />、<InlineMath math="x_1, x_2 \ge 0" /> のもとで <InlineMath math="x_1 + x_2" /> を最大化する問題は、目的関数に <InlineMath math="-1" /> をかけた最小化では、<InlineMath math="-x_1 - x_2" /> である。実行可能解 <InlineMath math="(t, t)" />（<InlineMath math="t \ge 0" />）では、<InlineMath math="x_1 - x_2 = 0 \le 1" /> を満たし、目的関数の値は <InlineMath math="-2t" /> で、<InlineMath math="t" /> をいくらでも大きくできる。よって、この問題は非有界である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で、実行可能解から <InlineMath math="(1, 1)" /> の方向へいくらでも進めて、目的関数が減り続けていることに注目します。この考え方を、標準形の LP で一般化します。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (非有界性の十分条件)">
                <p>標準形の LP に実行可能解 <InlineMath math="x" /> があり、次の 3 条件を満たす <InlineMath math="d \in \mathbb{R}^n" /> が存在するならば、この LP は非有界である。</p>
                <BlockMath math="d \ge 0, \qquad A d = 0, \qquad c^{\top} d < 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="t \ge 0" /> について、<InlineMath math="x + t d \ge 0" /> で、<InlineMath math="A(x + t d) = b + 0 = b" /> なので、<InlineMath math="x + t d" /> は実行可能である。その目的関数の値は <InlineMath math="c^{\top} x + t\, c^{\top} d" /> で、<InlineMath math="c^{\top} d < 0" /> なので、<InlineMath math="t \to \infty" /> のとき <InlineMath math="-\infty" /> に発散する。したがって、任意の <InlineMath math="M" /> に対して <InlineMath math="c^{\top}(x + t d) < M" /> となる <InlineMath math="t" /> が存在し、LP は非有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 1.4-4 の問題を標準形にして、この命題の条件を確認します。また、実行可能解がまったくない場合の例も見ておきます。</p>

            <ContentBox type="example" title="Example 1.4-5 (非有界性の確認と実行不可能な例)">
                <p>Example 1.4-4 にスラック変数 <InlineMath math="x_3" /> を加えると、<InlineMath math="x_1 - x_2 + x_3 = 1" />、目的関数 <InlineMath math="-x_1 - x_2" /> の標準形になる。実行可能解 <InlineMath math="x = (0, 0, 1)" /> と、<InlineMath math="d = (1, 1, 0)" /> について、<InlineMath math="d \ge 0" />、<InlineMath math="Ad = 1 - 1 + 0 = 0" />、<InlineMath math="c^{\top} d = -1 - 1 = -2 < 0" /> なので、Proposition 1.4-2 の条件を満たす。</p>
                <p className="mt-2">一方、<InlineMath math="x_1 + x_2 = -1" />、<InlineMath math="x_1, x_2 \ge 0" /> は、左辺が 0 以上なので、実行可能解がない。この場合は、実行不可能である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の結果を、LP 全体の分類の中に位置づけておきます。</p>

            <ContentBox type="remark" title="三分法と単体法">
                <p>標準形の LP は、実行不可能、非有界、最適解をもつ、のどれか 1 つだけが成り立ちます。実行可能領域が有界でなくても、下に有界であれば最適解が存在することや、Proposition 1.4-2 の条件が非有界性の必要条件でもあることは、§2.3 で単体法の動作を解析して示します。ここで有界性を仮定した証明は、コンパクト性に頼った簡単なものですが、一般の場合には、頂点を有限回たどる単体法の議論が必要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">第1章では、LP の定式化と、実行可能領域の幾何を調べました。第2章では、頂点（基底実行可能解）を、隣り合うものへ移りながら、目的関数を改善する単体法の手順を調べます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>目的関数の等高線は超平面で、最適解の集合は、有効な不等式の等号集合として、実行可能領域の面になる。</li>
                    <li>実行可能領域が空でなく有界ならば、最適解が存在し、頂点でも達成される。</li>
                    <li>実行可能解から方向 <InlineMath math="d \ge 0" />（<InlineMath math="Ad = 0" />）に沿って目的関数が減るなら、LP は非有界である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
