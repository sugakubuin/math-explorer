import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntegerProgrammingFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">線形計画問題の変数は、実数値を自由にとれました。しかし、現実の問題には、変数が整数でなければならないものが、多くあります。機械を何台購入するか、荷物を持っていくか持っていかないか、どの都市を順に巡るか、といった問題です。このように、変数に整数条件を課した最適化問題を、整数計画問題といいます。</p>

            <p className="leading-relaxed">整数条件を加えると、問題は一気に難しくなります。LP の最適解を四捨五入しても、実行可能とは限らず、最適とも限りません。この節では、整数計画問題を定義し、整数条件をはずした LP 緩和が、最適値の下界（最大化では上界）を与えることを示します。また、論理的な条件を 0-1 変数で表現する方法を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整数計画問題と LP 緩和</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (整数計画問題)">
                <p><InlineMath math="A \in \mathbb{R}^{m \times n}" />、<InlineMath math="b \in \mathbb{R}^m" />、<InlineMath math="c \in \mathbb{R}^n" /> に対して、次の問題を<b>整数計画問題</b>（integer programming problem、IP）という。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & c^{\top} x \\ \text{subject to} \quad & A x = b, \quad x \ge 0, \quad x \in \mathbb{Z}^n \end{aligned}" />
                <p>一部の変数だけに整数条件を課す問題を<b>混合整数計画問題</b>、すべての変数が <InlineMath math="\{0, 1\}" /> の値をとる問題を <b>0-1 整数計画問題</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (2 変数の整数計画問題)">
                <p>製品 2 種類の生産台数 <InlineMath math="x_1, x_2" />（整数）を決め、利益 <InlineMath math="5x_1 + 4x_2" /> を最大にする。</p>
                <BlockMath math="\begin{aligned} \text{maximize} \quad & 5x_1 + 4x_2 \\ \text{subject to} \quad & 6x_1 + 4x_2 \le 24 \\ & x_1 + 2x_2 \le 6 \\ & x_1, x_2 \ge 0, \ \text{整数} \end{aligned}" />
                <p>整数点で最も利益が大きいのは <InlineMath math="(4, 0)" /> で、利益は 20 である。たとえば <InlineMath math="(3, 1)" /> の利益は 19、<InlineMath math="(2, 2)" /> の利益は 18 である。</p>
            </ContentBox>

            <p className="leading-relaxed">整数条件を取り除いた LP を、もとの IP の LP 緩和とよびます。LP 緩和は、単体法で解けるので、整数計画問題の解を調べる出発点になります。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (LP 緩和)">
                <p>整数計画問題から、整数条件 <InlineMath math="x \in \mathbb{Z}^n" /> を取り除いた LP を、その <b>LP 緩和</b>（LP relaxation）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (LP 緩和)">
                <p>Example 4.1-1 の LP 緩和の最適解は、2 本の制約が等号になる頂点 <InlineMath math="(3, 3/2)" /> で、利益は <InlineMath math="5 \cdot 3 + 4 \cdot 3/2 = 21" /> である。他の頂点 <InlineMath math="(4, 0)" /> の利益は 20、<InlineMath math="(0, 3)" /> の利益は 12 で、確かに最大は 21 である。最適解 <InlineMath math="(3, 3/2)" /> は整数点ではない。</p>
                <p className="mt-2">四捨五入すると <InlineMath math="(3, 2)" /> となるが、<InlineMath math="6 \cdot 3 + 4 \cdot 2 = 26 > 24" /> で実行可能でない。切り捨てて <InlineMath math="(3, 1)" /> とすると、利益は 19 で、真の最適値 20 に届かない。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 4.1-2 では、LP 緩和の最適値 21 が、IP の最適値 20 より大きくなっていました。一般に、実行可能領域が広がるので、最大化では LP 緩和の最適値が、IP の最適値以上になります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (LP 緩和による限界値)">
                <p>最小化の整数計画問題と、その LP 緩和について、次が成り立つ。</p>
                <p>(1) LP 緩和の最適値は、IP の最適値以下である（最大化の場合は、以上である）。</p>
                <p className="mt-2">(2) LP 緩和の最適解が整数点ならば、それは IP の最適解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) IP の実行可能解は、LP 緩和の実行可能解でもある。したがって、LP 緩和の最適値（最小値）は、IP の最適値以下である。</p>
                <p className="mt-2">(2) LP 緩和の最適解 <InlineMath math="x^{*}" /> が整数点ならば、<InlineMath math="x^{*}" /> は IP の実行可能解で、目的関数の値は LP 緩和の最適値に等しい。(1) により、これ以下の値をとる IP の実行可能解はないので、<InlineMath math="x^{*}" /> は IP の最適解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 4.1-1 では、LP 緩和の最適値 21 が、IP の最適値の上界になります。この上界 21 と、実行可能な整数点 <InlineMath math="(4, 0)" /> の値 20 の差が、解の質の見積もりになります。この考え方を、次の節で、分枝限定法に発展させます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">0-1 変数による定式化</h2>

            <p className="leading-relaxed">整数計画問題が重要である大きな理由は、0-1 変数を使うと、「選ぶ、選ばない」という判断や、論理的な条件を、線形の式で表せることです。代表的な例が、ナップサック問題です。</p>

            <ContentBox type="example" title="Example 4.1-3 (ナップサック問題)">
                <p>4 個の荷物があり、価値が <InlineMath math="(8, 11, 6, 4)" />、重さが <InlineMath math="(5, 7, 4, 3)" /> である。重さの合計が 14 以下になるように、価値の合計を最大にする荷物を選ぶ。荷物 <InlineMath math="i" /> を選ぶとき <InlineMath math="x_i = 1" />、選ばないとき <InlineMath math="x_i = 0" /> とすると、次の 0-1 整数計画問題になる。</p>
                <BlockMath math="\begin{aligned} \text{maximize} \quad & 8x_1 + 11x_2 + 6x_3 + 4x_4 \\ \text{subject to} \quad & 5x_1 + 7x_2 + 4x_3 + 3x_4 \le 14 \\ & x_i \in \{0, 1\} \end{aligned}" />
                <p>LP 緩和（<InlineMath math="0 \le x_i \le 1" />）の最適解は、価値と重さの比が大きい順に詰めた <InlineMath math="x = (1, 1, 1/2, 0)" /> で、値は <InlineMath math="8 + 11 + 3 = 22" /> である。一方、整数点の最適解は <InlineMath math="x = (0, 1, 1, 1)" />（重さ 14、価値 21）で、LP 緩和の値 22 との差は 1 である。</p>
            </ContentBox>

            <p className="leading-relaxed">0-1 変数を使うと、次のような論理的な条件も、線形の不等式で書けます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (論理条件の 0-1 表現)">
                <p><InlineMath math="x_1, \ldots, x_k, y \in \{0, 1\}" /> について、次が成り立つ。</p>
                <p>(1) 「<InlineMath math="x_1, \ldots, x_k" /> のうち、ちょうど 1 つだけが 1」は、<InlineMath math="x_1 + \cdots + x_k = 1" /> と同値である。</p>
                <p className="mt-2">(2) 「<InlineMath math="x_1 = 1" /> ならば <InlineMath math="x_2 = 1" />」は、<InlineMath math="x_1 \le x_2" /> と同値である。</p>
                <p className="mt-2">(3) <InlineMath math="0 \le z \le M" /> を満たす実数変数 <InlineMath math="z" /> について、「<InlineMath math="z > 0" /> ならば <InlineMath math="y = 1" />」は、<InlineMath math="z \le M y" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 各 <InlineMath math="x_i" /> は 0 か 1 なので、和が 1 であることは、ちょうど 1 つが 1 であることと同じである。</p>
                <p className="mt-2">(2) <InlineMath math="(x_1, x_2) = (1, 0)" /> のときだけ <InlineMath math="x_1 \le x_2" /> が成り立たない。これは、含意が成り立たない唯一の場合である。</p>
                <p className="mt-2">(3) <InlineMath math="y = 0" /> のとき、<InlineMath math="z \le 0" /> と <InlineMath math="z \ge 0" /> から <InlineMath math="z = 0" /> になる。<InlineMath math="y = 1" /> のとき、<InlineMath math="z \le M" /> は仮定から常に成り立つ。したがって、<InlineMath math="z > 0" /> となるのは <InlineMath math="y = 1" /> のときだけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(3) は、固定費用の表現に使われます。製造量が正になったときだけ、固定費用がかかるような問題です。</p>

            <ContentBox type="example" title="Example 4.1-4 (固定費用のある生産)">
                <p>工場を稼働させると固定費用 100 がかかり、製品 1 個あたりの費用は 3、生産量は最大 40 個である。生産量 <InlineMath math="z \in [0, 40]" /> と、稼働を表す 0-1 変数 <InlineMath math="y" /> を使うと、総費用は <InlineMath math="100 y + 3z" /> で、<InlineMath math="z \le 40 y" /> という制約になる。これは Proposition 4.1-2 (3) で <InlineMath math="M = 40" /> とした場合である。たとえば <InlineMath math="z = 10" /> ならば <InlineMath math="y = 1" /> が強制され、総費用は 130 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">整数計画問題の難しさと、その実用上の意味について、補足します。</p>

            <ContentBox type="remark" title="整数計画問題の難しさ">
                <p>LP は多項式時間で解けましたが、整数計画問題は、一般には、効率のよい算法がないと考えられています（NP 困難とよばれる性質で、計算量理論で扱われます）。ナップサック問題のように単純な問題でも、変数が増えると、整数点の個数は指数的に増えます。そのため、整数計画問題の算法は、LP 緩和をうまく使って、調べる整数点の範囲を絞り込むことを基本にします。次の節以降で、分枝限定法、全ユニモジュラ性、切除平面法という、3 つの方向を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、LP 緩和を繰り返し解いて、整数点の最適解を求める、分枝限定法を調べます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整数計画問題は、LP に整数条件を加えた問題である。LP 緩和は、整数条件を取り除いた LP である。</li>
                    <li>LP 緩和の最適値は、最小化では IP の最適値の下界（最大化では上界）である。LP 緩和の最適解が整数点ならば、IP の最適解である。</li>
                    <li>LP の最適解の四捨五入は、実行可能とも最適とも限らない。</li>
                    <li>0-1 変数で、選択、含意、固定費用などの論理条件を線形の式で表せる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
