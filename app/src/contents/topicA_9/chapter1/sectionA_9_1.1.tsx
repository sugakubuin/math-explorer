import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9a } from '../figures/Figures';

export default function LinearProgrammingFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">限られた原料や時間のもとで、利益を最大にする生産量を決める。輸送費を最小にする配送計画を立てる。こうした問題は、「いくつかの変数に関する一次式を、いくつかの一次式の制約のもとで最大または最小にする」という形に書けることが多く、この形の問題を線形計画問題といいます。目的関数も制約もすべて一次式なので、微分積分学の極値問題とは違って、最適解は領域の「角」に現れます。</p>

            <p className="leading-relaxed">この節では、線形計画問題を定義し、あらゆる線形計画問題が、等式制約と非負制約だけをもつ標準形に書き直せることを示します。続いて、実行可能領域が、有限個の一次不等式で定まる多面体であり、凸集合であることを確かめます。第2章の単体法は、この標準形に対して定義されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形計画問題</h2>

            <p className="leading-relaxed">まず、問題の各部分に名前をつけます。以下、ベクトルは列ベクトルとし、<InlineMath math="c^{\top} x" /> は <InlineMath math="c" /> と <InlineMath math="x" /> の内積を表します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (線形計画問題)">
                <p><InlineMath math="c \in \mathbb{R}^n" /> と、有限個の一次式 <InlineMath math="a_i^{\top} x" /> と実数 <InlineMath math="b_i" /> が与えられ、各 <InlineMath math="i" /> について、制約 <InlineMath math="a_i^{\top} x \le b_i" />、<InlineMath math="a_i^{\top} x = b_i" />、<InlineMath math="a_i^{\top} x \ge b_i" /> のいずれかが指定されているとする。これらの制約をすべて満たす <InlineMath math="x \in \mathbb{R}^n" /> のうちで、<b>目的関数</b>（objective function）<InlineMath math="c^{\top} x" /> を最小にする（または最大にする）ものを求める問題を、<b>線形計画問題</b>（linear programming problem、LP）という。</p>
                <p className="mt-2">制約をすべて満たす点を<b>実行可能解</b>（feasible solution）、その全体を<b>実行可能領域</b>（feasible region）という。実行可能解のうち目的関数を最適にするものを<b>最適解</b>（optimal solution）、そのときの目的関数の値を<b>最適値</b>（optimal value）という。実行可能解が存在しないとき、問題は<b>実行不可能</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (生産計画)">
                <p>製品 A、B を <InlineMath math="x_1, x_2" /> 個つくる。1 個あたりの利益は 3 と 4 で、原料 P は A に 1、B に 2 だけ使い、使える量は 8 である。原料 Q は A に 3、B に 2 だけ使い、使える量は 12 である。利益を最大にする問題は、次の LP である。</p>
                <BlockMath math="\begin{aligned} \text{maximize} \quad & 3x_1 + 4x_2 \\ \text{subject to} \quad & x_1 + 2x_2 \le 8, \\ & 3x_1 + 2x_2 \le 12, \\ & x_1 \ge 0, \ x_2 \ge 0 \end{aligned}" />
                <p>点 <InlineMath math="(2, 3)" /> は 2 つの原料の制約を等号で満たす実行可能解で、目的関数の値は <InlineMath math="3 \cdot 2 + 4 \cdot 3 = 18" /> である。点 <InlineMath math="(4, 0)" /> でも実行可能で、値は 12 であり、18 より小さい。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>生産計画の実行可能領域。頂点は <InlineMath math="(0, 0)" />、<InlineMath math="(4, 0)" />、<InlineMath math="(2, 3)" />、<InlineMath math="(0, 4)" /> で、赤い破線は目的関数の値が 18 の等高線、橙の破線は値が 12 の等高線である。</>}>
                <FigA9a />
            </Figure>

            <p className="leading-relaxed">この例は、以後の節で繰り返し使います。最大化問題は、目的関数に <InlineMath math="-1" /> をかければ最小化問題になるので、最小化を基本にして考えます。次に、いろいろな形の制約を、1つの標準的な形にそろえます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準形への変換</h2>

            <p className="leading-relaxed">単体法は、等式制約と非負制約だけをもつ形の問題に対して定義されます。この形を標準形とよび、一般の LP をこの形に直す方法を調べます。ここで、<InlineMath math="m \times n" /> 行列 <InlineMath math="A" /> の階数が <InlineMath math="m" /> であるとは、<InlineMath math="A" /> の行ベクトルが一次独立であることをいいます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (標準形)">
                <p><InlineMath math="A \in \mathbb{R}^{m \times n}" />、<InlineMath math="b \in \mathbb{R}^m" />、<InlineMath math="c \in \mathbb{R}^n" /> に対して、次の形の LP を<b>標準形</b>（standard form）という。ただし <InlineMath math="A" /> の階数は <InlineMath math="m" /> であるとする。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & c^{\top} x \\ \text{subject to} \quad & A x = b, \ x \ge 0 \end{aligned}" />
                <p>ここで <InlineMath math="x \ge 0" /> は、<InlineMath math="x" /> のすべての成分が 0 以上であることを表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (標準形の例)">
                <p><InlineMath math="n = 3" />、<InlineMath math="m = 2" /> で、次の問題は標準形である。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & -3x_1 - 4x_2 \\ \text{subject to} \quad & x_1 + 2x_2 + x_3 = 8, \\ & x \ge 0 \end{aligned}" />
                <p>この場合、<InlineMath math="A = (1 \ \ 2 \ \ 1)" /> で、<InlineMath math="m = 1" />、階数は 1 である。</p>
            </ContentBox>

            <p className="leading-relaxed">標準形は一見制限が強そうですが、実はどんな LP も、変数を増やすだけで標準形に直せます。直したあとの問題と元の問題が「同値」であるとは、実行可能解どうしが目的関数の値を保つ形で対応する、という意味です。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (標準形への変換)">
                <p>任意の LP は、次の操作により、実行可能解が目的関数の値を保って対応する標準形の LP に変換できる。ただし、制約の行が一次従属なときは、冗長な行を取り除く。</p>
                <p>(1) 最大化は、目的関数に <InlineMath math="-1" /> をかけて最小化にする。</p>
                <p className="mt-2">(2) 制約 <InlineMath math="a^{\top} x \le b" /> は、<b>スラック変数</b>（slack variable）<InlineMath math="s \ge 0" /> を加えて <InlineMath math="a^{\top} x + s = b" /> にする。<InlineMath math="a^{\top} x \ge b" /> は、<b>余剰変数</b>（surplus variable）<InlineMath math="s \ge 0" /> を引いて <InlineMath math="a^{\top} x - s = b" /> にする。</p>
                <p className="mt-2">(3) 符号の制約がない変数 <InlineMath math="x_j" /> は、<InlineMath math="x_j = x_j^{+} - x_j^{-}" /> と、2 つの非負変数の差で置き換える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 任意の実行可能解 <InlineMath math="x" /> で、<InlineMath math="c^{\top} x" /> の大きさの順は、<InlineMath math="-c^{\top} x" /> では逆になる。よって、<InlineMath math="c^{\top} x" /> を最大にする <InlineMath math="x" /> と、<InlineMath math="-c^{\top} x" /> を最小にする <InlineMath math="x" /> は一致し、最適値は符号だけが変わる。</p>
                <p className="mt-2">(2) <InlineMath math="a^{\top} x \le b" /> を満たす <InlineMath math="x" /> に対して、<InlineMath math="s = b - a^{\top} x \ge 0" /> とおくと、<InlineMath math="(x, s)" /> は <InlineMath math="a^{\top} x + s = b" />、<InlineMath math="s \ge 0" /> を満たす。逆に、これを満たす <InlineMath math="(x, s)" /> から <InlineMath math="s" /> を忘れると、<InlineMath math="a^{\top} x \le b" /> を満たす。この対応で、目的関数は <InlineMath math="x" /> だけに依存するので値が保たれる。<InlineMath math="\ge" /> の場合も同様である。</p>
                <p className="mt-2">(3) <InlineMath math="x_j" /> の符号に制約がないとき、<InlineMath math="x_j^{+} = \max(x_j, 0)" />、<InlineMath math="x_j^{-} = \max(-x_j, 0)" /> とおくと、<InlineMath math="x_j = x_j^{+} - x_j^{-}" />、<InlineMath math="x_j^{\pm} \ge 0" /> となる。逆に、非負の組 <InlineMath math="(x_j^{+}, x_j^{-})" /> は差 <InlineMath math="x_j^{+} - x_j^{-}" /> を決め、その値は目的関数と制約にこの差の形で入る。以上により、実行可能解が値を保って対応する。</p>
                <p className="mt-2">最後に、等式制約の行列が行について一次従属なとき、実行可能解が存在するなら、従属する行は他の行の一次結合なので、取り除いても実行可能領域は変わらない。したがって、階数が行数に等しいとしてよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(3) の置き換えでは、<InlineMath math="x_j^{+}" /> と <InlineMath math="x_j^{-}" /> の組は、同じ <InlineMath math="x_j" /> を表す方法が無数にあります。この冗長さは、実は単体法の動作に影響しないことが、後で分かります。具体例で、3 種類の操作をすべて使います。</p>

            <ContentBox type="example" title="Example 1.1-3 (標準形への変換の実行)">
                <p>次の LP を標準形に直す。</p>
                <BlockMath math="\begin{aligned} \text{maximize} \quad & 3x_1 - 2x_2 \\ \text{subject to} \quad & x_1 + x_2 \le 4, \\ & x_1 - x_2 \ge -2, \\ & x_1 \ge 0 \ (x_2 \text{ は符号の制約なし}) \end{aligned}" />
                <p><InlineMath math="x_2 = y - z" />（<InlineMath math="y, z \ge 0" />）とおき、第 1 式にスラック変数 <InlineMath math="s" />、第 2 式に余剰変数 <InlineMath math="t" /> を導入すると、最大化は最小化になって、次を得る。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & -3x_1 + 2y - 2z \\ \text{subject to} \quad & x_1 + y - z + s = 4, \\ & x_1 - y + z - t = -2, \\ & x_1, y, z, s, t \ge 0 \end{aligned}" />
                <p>元の問題の点 <InlineMath math="(x_1, x_2) = (1, 2)" /> は、実行可能である。<InlineMath math="x_1 + x_2 = 3 \le 4" /> なので <InlineMath math="s = 1" />、<InlineMath math="x_1 - x_2 = -1 \ge -2" /> なので <InlineMath math="t = -1 - (-2) = 1" /> とし、<InlineMath math="y = 2, z = 0" /> とする。このとき <InlineMath math="(x_1, y, z, s, t) = (1, 2, 0, 1, 1)" /> は、第 1 式 <InlineMath math="1 + 2 - 0 + 1 = 4" />、第 2 式 <InlineMath math="1 - 2 + 0 - 1 = -2" /> を満たし、変換後の目的関数の値は <InlineMath math="-3 + 4 - 0 = 1" /> で、元の目的関数 <InlineMath math="3 \cdot 1 - 2 \cdot 2 = -1" /> の符号を反転した値である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実行可能領域の多面体的構造</h2>

            <p className="leading-relaxed">実行可能領域の形を調べます。1 つの一次不等式を満たす点の集合は、空間を平面で二つに分けたときの片側で、半空間といいます。実行可能領域は、半空間と超平面の有限個の共通部分であり、これを多面体とよびます。多面体は、線分を保つ（2 点をとれば、その間の線分も含む）という重要な性質をもちます。この性質を凸性といい、第5章で詳しく調べます。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (凸集合・多面体)">
                <p><InlineMath math="C \subset \mathbb{R}^n" /> が<b>凸集合</b>（convex set）であるとは、任意の <InlineMath math="x, y \in C" /> と <InlineMath math="0 \le \lambda \le 1" /> について、次が成り立つことをいう。</p>
                <BlockMath math="(1 - \lambda)x + \lambda y \in C" />
                <p><InlineMath math="a \in \mathbb{R}^n" />（<InlineMath math="a \ne 0" />）と <InlineMath math="\beta \in \mathbb{R}" /> について、<InlineMath math="\{ x \mid a^{\top} x = \beta \}" /> を<b>超平面</b>（hyperplane）、<InlineMath math="\{ x \mid a^{\top} x \le \beta \}" /> を<b>閉半空間</b>（closed half-space）という。有限個の超平面と閉半空間の共通部分を<b>多面体</b>（polyhedron）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (凸集合の例と反例)">
                <p>Example 1.1-1 の実行可能領域は、4 つの閉半空間の共通部分なので、多面体である。<InlineMath math="(0, 4)" /> と <InlineMath math="(4, 0)" /> は、どちらも実行可能で、中点 <InlineMath math="(2, 2)" /> でも <InlineMath math="2 + 4 = 6 \le 8" />、<InlineMath math="6 + 4 = 10 \le 12" /> となり、実行可能である。一方、平面から原点を除いた集合は凸集合ではない。<InlineMath math="(1, 0)" /> と <InlineMath math="(-1, 0)" /> の中点が原点だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">多面体が凸集合であることは、実は共通部分をとる操作で凸性が保たれるという事実から従います。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (多面体は閉凸集合)">
                <p>多面体は、閉集合かつ凸集合である。特に、標準形の LP の実行可能領域 <InlineMath math="P = \{ x \mid Ax = b, \ x \ge 0 \}" /> は閉凸集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉半空間 <InlineMath math="H = \{ x \mid a^{\top} x \le \beta \}" /> は、連続関数 <InlineMath math="x \mapsto a^{\top} x" /> による <InlineMath math="(-\infty, \beta]" /> の逆像なので閉集合である。超平面も同様である。<InlineMath math="x, y \in H" /> と <InlineMath math="0 \le \lambda \le 1" /> に対して、次が成り立つ。</p>
                <BlockMath math="a^{\top}\bigl((1 - \lambda)x + \lambda y\bigr) \le (1 - \lambda)\beta + \lambda\beta = \beta" />
                <p className="mt-2">よって <InlineMath math="H" /> は凸である。超平面も、等号で同じ計算ができるので凸である。閉集合と凸集合は、それぞれ有限個の共通部分で保たれるので、多面体は閉凸集合である。標準形の <InlineMath math="P" /> は、超平面 <InlineMath math="a_i^{\top} x = b_i" />（<InlineMath math="A" /> の各行）と、閉半空間 <InlineMath math="x_j \ge 0" /> の共通部分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">標準形の実行可能領域が閉凸集合であることは、次の節以降の議論の土台になります。ここで少し歴史的な背景にも触れておきます。</p>

            <ContentBox type="remark" title="線形計画法の歴史と応用">
                <p>線形計画法は、第二次世界大戦中の物資輸送の計画から生まれた手法です。1947 年にダンツィク（G. Dantzig）が単体法を考案し、その後、経済学、生産管理、ダイヤ編成など、多くの分野で使われてきました。元の問題が非線形でも、線形に近似して解くという使い方が広く行われます。凸集合の性質は、第5章で、より一般の凸最適化として取り上げます。</p>
            </ContentBox>

            <p className="leading-relaxed">標準形の実行可能領域が閉凸集合であることが分かったので、次の節では、その「角」である頂点を調べ、最適解が頂点に現れることを示します。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線形計画問題は、一次の目的関数を、一次の等式・不等式の制約のもとで最適化する問題である。</li>
                    <li>最大化は符号の反転で最小化に直せる。スラック変数・余剰変数の導入と、符号の制約がない変数の分割により、任意の LP は標準形に変換できる。</li>
                    <li>実行可能領域は多面体で、閉凸集合である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
