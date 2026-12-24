import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FeasibleRegionGeometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">Example 1.1-1 の利益を最大にする点は、実行可能領域の内部ではなく、2 本の制約の境界が交わる「角」の点 <InlineMath math="(2, 3)" /> でした。目的関数が一次式なので、領域の内部のどの点でも、目的関数が増える方向に少し動くことができ、内部に最適解は現れないからです。この「角」を、数式で正確に捉えたものが頂点です。</p>

            <p className="leading-relaxed">この節では、頂点、辺、面を、凸集合の言葉で定義します。次に、標準形の LP では、頂点が、非負の成分に対応する列ベクトルが一次独立な実行可能解として代数的に特徴づけられることを示します。最後に、最適解が存在するなら、その中に頂点があることを証明します。単体法が頂点だけを調べれば十分である理由が、これで分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">頂点・辺・面</h2>

            <p className="leading-relaxed">「角」の点は、その点を、領域内の 2 つの別の点を結ぶ線分の内部の点として表すことができない、という性質で特徴づけられます。凸集合では、この性質で頂点を定義します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (頂点)">
                <p><InlineMath math="C \subset \mathbb{R}^n" /> を凸集合とする。<InlineMath math="x \in C" /> が<b>頂点</b>（vertex、端点 extreme point）であるとは、<InlineMath math="y, z \in C" /> と <InlineMath math="0 < \lambda < 1" /> について、次が成り立つときは必ず <InlineMath math="y = z" /> となることをいう。</p>
                <BlockMath math="x = (1 - \lambda) y + \lambda z" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (頂点の確認)">
                <p>Example 1.1-1 の実行可能領域 <InlineMath math="P" /> で、<InlineMath math="(0, 4)" /> が頂点であることを確かめる。<InlineMath math="(0, 4) = (1 - \lambda) y + \lambda z" /> とすると、第 1 成分は、<InlineMath math="y_1, z_1 \ge 0" /> の平均が 0 なので <InlineMath math="y_1 = z_1 = 0" /> である。すると制約 <InlineMath math="2 y_2 \le 8" />、<InlineMath math="2 z_2 \le 8" /> より <InlineMath math="y_2, z_2 \le 4" /> で、平均が 4 なので <InlineMath math="y_2 = z_2 = 4" /> となり、<InlineMath math="y = z" /> である。一方、<InlineMath math="(2, 2)" /> は、Example 1.1-4 で見たとおり <InlineMath math="(0, 4)" /> と <InlineMath math="(4, 0)" /> の中点なので、頂点ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点を、より一般の「面」の特別な場合として位置づけておきます。多面体 <InlineMath math="P" /> の全点で成り立つ不等式を、有効な不等式といい、それが等号になる点の集まりが面です。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (面・辺)">
                <p>多面体 <InlineMath math="P" /> と <InlineMath math="a \in \mathbb{R}^n" />、<InlineMath math="\beta \in \mathbb{R}" /> について、すべての <InlineMath math="x \in P" /> で <InlineMath math="a^{\top} x \ge \beta" /> が成り立つとき、この不等式を<b>有効な不等式</b>という。有効な不等式に対し、集合を次のようにおく。</p>
                <BlockMath math="F = \{ x \in P \mid a^{\top} x = \beta \}" />
                <p><InlineMath math="F" /> が空でないとき、<InlineMath math="F" /> を <InlineMath math="P" /> の<b>面</b>（face）という。面 <InlineMath math="F" /> の<b>次元</b>とは、<InlineMath math="F" /> を含む最小のアフィン部分空間（部分空間を平行移動したもの）の次元をいう。次元 1 の面を<b>辺</b>（edge）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (辺と頂点)">
                <p>Example 1.1-1 の <InlineMath math="P" /> で、不等式 <InlineMath math="-3x_1 - 2x_2 \ge -12" /> は有効である（制約 <InlineMath math="3x_1 + 2x_2 \le 12" /> の両辺に <InlineMath math="-1" /> をかけたもの）。これが等号になる点の集合は、<InlineMath math="3x_1 + 2x_2 = 12" /> と <InlineMath math="P" /> の共通部分で、<InlineMath math="(4, 0)" /> から <InlineMath math="(2, 3)" /> への線分であり、次元 1 の面、すなわち辺である。また 同様に、有効な不等式 <InlineMath math="-x_1 - 2x_2 \ge -8" /> から、<InlineMath math="(2, 3)" /> と <InlineMath math="(0, 4)" /> を結ぶ辺が得られる。この 2 つの辺は <InlineMath math="(2, 3)" /> で交わり、<InlineMath math="P" /> は 4 つの頂点と 4 つの辺をもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">頂点の代数的な特徴づけ</h2>

            <p className="leading-relaxed">Definition 1.2-1 は幾何的な定義ですが、そのままでは、計算機で頂点を調べることができません。標準形の LP では、頂点は、正の成分に対応する行列 <InlineMath math="A" /> の列が一次独立かどうか、という線形代数の条件で判定できます。以下、<InlineMath math="A" /> の第 <InlineMath math="j" /> 列を <InlineMath math="a_j" /> と書き、<InlineMath math="x \in \mathbb{R}^n" /> に対して <InlineMath math="\operatorname{supp}(x) = \{ j \mid x_j > 0 \}" /> を、<InlineMath math="x" /> の<b>台</b>（support）とよびます。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (頂点の特徴づけ)">
                <p><InlineMath math="P = \{ x \mid Ax = b, \ x \ge 0 \}" /> の点 <InlineMath math="x" /> について、次の 2 つは同値である。</p>
                <p>(1) <InlineMath math="x" /> は <InlineMath math="P" /> の頂点である。</p>
                <p className="mt-2">(2) 列ベクトルの組 <InlineMath math="\{ a_j \mid j \in \operatorname{supp}(x) \}" /> は一次独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) ⇒ (1)：<InlineMath math="x = (1 - \lambda) y + \lambda z" />（<InlineMath math="y, z \in P" />、<InlineMath math="0 < \lambda < 1" />）とする。<InlineMath math="j \notin \operatorname{supp}(x)" /> のとき、<InlineMath math="x_j = 0" /> で <InlineMath math="y_j, z_j \ge 0" /> の重みつき平均が 0 なので、<InlineMath math="y_j = z_j = 0" /> である。したがって <InlineMath math="y - x" /> は、台が <InlineMath math="\operatorname{supp}(x)" /> に含まれ、<InlineMath math="A(y - x) = b - b = 0" /> を満たす。台の上の列が一次独立なので、<InlineMath math="y - x = 0" /> であり、同様に <InlineMath math="z = x" /> である。よって <InlineMath math="x" /> は頂点である。</p>
                <p className="mt-2">(1) ⇒ (2)：対偶を示す。台の上の列が一次従属なら、少なくとも 1 つは 0 でない係数 <InlineMath math="d_j" />（<InlineMath math="j \in \operatorname{supp}(x)" />）で <InlineMath math="\sum d_j a_j = 0" /> となるものがある。<InlineMath math="d" /> の他の成分を 0 とおくと、<InlineMath math="d \ne 0" /> で <InlineMath math="Ad = 0" /> である。<InlineMath math="x_j > 0" />（<InlineMath math="j \in \operatorname{supp}(x)" />）の最小値より小さい <InlineMath math="\varepsilon > 0" /> を選べば、<InlineMath math="x \pm \varepsilon d" /> は <InlineMath math="A(x \pm \varepsilon d) = b" /> かつ非負で、<InlineMath math="P" /> に属する。しかし <InlineMath math="x = \tfrac{1}{2}(x + \varepsilon d) + \tfrac{1}{2}(x - \varepsilon d)" /> で、2 点は異なるので、<InlineMath math="x" /> は頂点ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 1.1-1 を標準形に直した問題で、この判定を実行します。</p>

            <ContentBox type="example" title="Example 1.2-3 (頂点の判定)">
                <p>Example 1.1-1 にスラック変数 <InlineMath math="x_3, x_4" /> を加えると、<InlineMath math="A" /> の列は <InlineMath math="a_1 = (1, 3)^{\top}" />、<InlineMath math="a_2 = (2, 2)^{\top}" />、<InlineMath math="a_3 = (1, 0)^{\top}" />、<InlineMath math="a_4 = (0, 1)^{\top}" /> である。点 <InlineMath math="x = (2, 3, 0, 0)" /> の台は <InlineMath math="\{1, 2\}" /> で、<InlineMath math="a_1, a_2" /> の行列式は <InlineMath math="1 \cdot 2 - 2 \cdot 3 = -4 \ne 0" /> なので、一次独立であり、頂点である。点 <InlineMath math="x = (2, 2, 2, 2)" /> は、実際に <InlineMath math="2 + 4 + 2 = 8" />、<InlineMath math="6 + 4 + 2 = 12" /> を満たし実行可能であるが、台は <InlineMath math="\{1, 2, 3, 4\}" /> で、<InlineMath math="\mathbb{R}^2" /> の中の 4 本のベクトルは一次従属なので、頂点ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最適解の頂点存在定理</h2>

            <p className="leading-relaxed">この補題を使って、中心になる定理を示します。考え方は、最適解を、台が最小になるように選ぶことです。台の上の列が一次従属なら、目的関数の値を変えずに、台をさらに小さくできてしまうので、台が最小の最適解の列は一次独立になります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (最適解の頂点存在定理)">
                <p>標準形の LP に最適解が存在するならば、頂点であるような最適解が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最適解のうち、台の要素の個数 <InlineMath math="|\operatorname{supp}(x)|" /> が最小のものを <InlineMath math="x^{*}" /> とする。Lemma 1.2-1 により、台の上の列が一次独立であることを示せばよい。一次従属だと仮定して矛盾を導く。</p>
                <p className="mt-2">Lemma 1.2-1 の証明と同様に、<InlineMath math="d \ne 0" />、<InlineMath math="Ad = 0" />、かつ <InlineMath math="d_j \ne 0" /> ならば <InlineMath math="j \in \operatorname{supp}(x^{*})" /> となる <InlineMath math="d" /> がある。<InlineMath math="|t|" /> が十分小さいとき、<InlineMath math="x^{*} + t d" /> は実行可能で、目的関数の値は <InlineMath math="c^{\top} x^{*} + t\, c^{\top} d" /> である。<InlineMath math="x^{*}" /> が最適なので、<InlineMath math="t" /> の符号によらず値が <InlineMath math="c^{\top} x^{*}" /> 以上でなければならず、<InlineMath math="c^{\top} d = 0" /> が従う。</p>
                <p className="mt-2"><InlineMath math="d \ne 0" /> なので、必要なら <InlineMath math="d" /> を <InlineMath math="-d" /> に取り替えて、<InlineMath math="d" /> は負の成分をもつとしてよい。次の <InlineMath math="t^{*}" /> を考える。</p>
                <BlockMath math="t^{*} = \min \Bigl\{ \frac{x^{*}_j}{-d_j} \ \Bigm|\ d_j < 0 \Bigr\} > 0" />
                <p className="mt-2">このとき <InlineMath math="x' = x^{*} + t^{*} d" /> は、非負で <InlineMath math="Ax' = b" /> を満たし、目的関数の値は <InlineMath math="c^{\top} x^{*} + t^{*} c^{\top} d = c^{\top} x^{*}" /> なので、最適解である。しかも最小値を与える成分 <InlineMath math="j" /> で <InlineMath math="x'_j = 0" /> となり、台は <InlineMath math="\operatorname{supp}(x^{*})" /> から <InlineMath math="j" /> が除かれる。これは台の最小性に反する。よって、台の上の列は一次独立で、<InlineMath math="x^{*}" /> は頂点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、最適解を探すときは、有限個の頂点だけを調べればよいことが分かります（台の候補は有限だからです）。具体例で確認します。</p>

            <ContentBox type="example" title="Example 1.2-4 (頂点での目的関数の値)">
                <p>Example 1.1-1 の実行可能領域の頂点は、<InlineMath math="(0, 0)" />、<InlineMath math="(4, 0)" />、<InlineMath math="(2, 3)" />、<InlineMath math="(0, 4)" /> の 4 つで、目的関数 <InlineMath math="3x_1 + 4x_2" /> の値は、順に <InlineMath math="0, 12, 18, 16" /> である。最大値は 18 で、頂点 <InlineMath math="(2, 3)" /> で達成される。この LP は実行可能領域が有界な閉集合で、最適解が存在する（§1.4 で示す）ので、Theorem 1.2-1 により、頂点の値だけを比べれば、最適値 18 が分かる。</p>
            </ContentBox>

            <p className="leading-relaxed">標準形の仮定（非負制約）が、定理で本質的な役割を果たしていることを、反例で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-5 (頂点をもたない実行可能領域)">
                <p>変数に符号の制約がない LP「<InlineMath math="x_1 + x_2 \le 1" /> のもとで <InlineMath math="0" /> を最小化」を考える。目的関数は定数なので、実行可能領域の点はすべて最適解である。しかし、半平面の任意の点 <InlineMath math="x" /> は、<InlineMath math="x = \tfrac{1}{2}\bigl(x + (1, -1)\bigr) + \tfrac{1}{2}\bigl(x - (1, -1)\bigr)" /> と書けるので、頂点が 1 つもない。非負制約があれば、実行可能領域が直線を含まず、頂点をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の仮定には、最適解が存在することが入っていました。この仮定について、次の備考で補足します。</p>

            <ContentBox type="remark" title="最適解が存在することの保証">
                <p>Theorem 1.2-1 は、最適解がすでに存在することを仮定しています。目的関数が実行可能領域上で下に有界でも、最適解が存在することは自明ではありません（一般の連続関数では、下限が達成されない例があります）。線形計画問題では、実行可能で下に有界ならば必ず最適解が存在します。この事実は、§1.4 で一部を示し、一般の場合は §2.3 で単体法の有限停止性とともに証明します。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点が、台の上の列の一次独立性で特徴づけられました。次の節では、この条件をもう一歩進めて、「基底」という言葉で整理し、頂点と基底実行可能解の対応を示します。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>頂点は、領域内の異なる 2 点を結ぶ線分の内部の点にならない点である。面は有効な不等式の等号集合で、次元 0 の面が頂点、次元 1 の面が辺である。</li>
                    <li>標準形の LP で、実行可能解が頂点であることと、台に対応する列が一次独立であることは同値である。</li>
                    <li>最適解が存在すれば、頂点であるような最適解が存在する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
