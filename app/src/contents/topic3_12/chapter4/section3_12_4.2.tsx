import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HomogeneousCoordinatesAndProjectiveSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                前節の構成を、一般の次元と一般の体に拡張します。射影空間は、ベクトル空間の原点を通る直線の全体として定義され、座標も、定数倍の違いを無視した「斉次座標」で与えられます。線形代数の次元公式が、射影幾何では「交わりの次元」についての美しい公式になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">斉次座標</h2>

            <p className="leading-relaxed">
                原点を通る直線は、その上の 0 でない 1 つのベクトルで決まります。ベクトルの定数倍の違いを同一視した座標が、射影空間の座標になります。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (射影空間と斉次座標)">
                <p>体 <InlineMath math="K" /> 上の有限次元ベクトル空間 <InlineMath math="V" /> に対し、<InlineMath math="V" /> の原点を通る直線（1 次元部分空間）の全体を<b>射影空間（projective space）</b>といい、<InlineMath math="\mathbb{P}(V)" /> と書く。<InlineMath math="V = K^{n + 1}" /> のとき <InlineMath math="\mathbb{P}^n(K)" />、<InlineMath math="KP^n" /> と書き、<InlineMath math="\dim\mathbb{P}(V) = \dim V - 1" /> と定める。零でないベクトル <InlineMath math="(x_0, \ldots, x_n)" /> が張る直線を<b>斉次座標（homogeneous coordinates）</b></p>
                <BlockMath math="[x_0 : x_1 : \cdots : x_n]" />
                <p>で表す。任意の <InlineMath math="\lambda \neq 0" /> に対し <InlineMath math="[\lambda x_0 : \cdots : \lambda x_n] = [x_0 : \cdots : x_n]" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (斉次座標の例)">
                <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> で <InlineMath math="[1 : 2 : 3] = [2 : 4 : 6] = [-1 : -2 : -3]" /> である。<InlineMath math="\mathbb{P}^1(K)" /> の点を <InlineMath math="[x : y]" /> と書き、<InlineMath math="[x : y] \mapsto x/y" /> により <InlineMath math="K \cup \{\infty\}" /> と同一視する（<InlineMath math="[t : 1] \mapsto t" />、<InlineMath math="[1 : 0] \mapsto \infty" />）。たとえば <InlineMath math="[6 : 2] = [3 : 1]" /> は <InlineMath math="3" /> に、<InlineMath math="[5 : 0]" /> は <InlineMath math="\infty" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影空間は、<InlineMath math="n + 1" /> 個の「アフィン空間 <InlineMath math="K^n" />」を貼り合わせたものと見ることができます。前節の「無限遠点の付加」は、その 1 つの見方です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (アフィン被覆)">
                <p><InlineMath math="U_i = \{[x] \in \mathbb{P}^n : x_i \neq 0\}" /> とおく。</p>
                <p>(1) <InlineMath math="\mathbb{P}^n = U_0 \cup \cdots \cup U_n" /> で、<InlineMath math="U_i" /> は <InlineMath math="K^n" /> と全単射で対応する。</p>
                <p>(2) <InlineMath math="\mathbb{P}^n = U_0 \sqcup H" />（<InlineMath math="H = \{x_0 = 0\}" />。記号 <InlineMath math="\sqcup" /> は、共通部分をもたない2つの集合の和集合を表す）で、<InlineMath math="H" /> は <InlineMath math="\mathbb{P}^{n - 1}" /> と全単射で対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 斉次座標の成分は同時には <InlineMath math="0" /> でないので、ある <InlineMath math="x_i \neq 0" /> がある。写像 <InlineMath math="U_i \to K^n" />、<InlineMath math="[x] \mapsto (x_j/x_i)_{j \neq i}" /> は、定数倍によらず定まり（well-defined）、逆写像 <InlineMath math="(y_j) \mapsto [y_0 : \cdots : 1 : \cdots : y_n]" />（第 <InlineMath math="i" /> 成分が <InlineMath math="1" />）をもつので全単射である。</p>
                <p>(2) <InlineMath math="x_0 \neq 0" /> の点は (1) で <InlineMath math="U_0 \cong K^n" />。<InlineMath math="x_0 = 0" /> の点 <InlineMath math="[0 : x_1 : \cdots : x_n]" /> は <InlineMath math="[x_1 : \cdots : x_n] \in \mathbb{P}^{n - 1}" /> と対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                有限体の上では、射影空間の点の個数を数えられます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (有限体上の点の数)">
                <p><InlineMath math="K = \mathbb{F}_q" />（<InlineMath math="q" /> 元体）のとき、<InlineMath math="K^{n + 1}" /> の零でないベクトルは <InlineMath math="q^{n + 1} - 1" /> 個あり、各点（1 次元部分空間）は <InlineMath math="q - 1" /> 個の零でないベクトルをもつから、</p>
                <BlockMath math="|\mathbb{P}^n(\mathbb{F}_q)| = \frac{q^{n + 1} - 1}{q - 1} = q^n + q^{n - 1} + \cdots + 1" />
                <p>である。<InlineMath math="\mathbb{P}^2(\mathbb{F}_2)" /> は <InlineMath math="4 + 2 + 1 = 7" /> 点でファノ平面（Example 4.1-3）、<InlineMath math="\mathbb{P}^2(\mathbb{F}_3)" /> は <InlineMath math="9 + 3 + 1 = 13" /> 点である。これは Proposition 4.2-1 の <InlineMath math="\mathbb{P}^2 = K^2 \sqcup \mathbb{P}^1" /> と整合する（<InlineMath math="9 + 4 = 13" />）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影部分空間と次元公式</h2>

            <p className="leading-relaxed">
                ベクトル空間の部分空間には、射影空間の部分空間が対応します。点・直線・平面などの射影的な図形は、すべてこの形で表されます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (射影部分空間)">
                <p><InlineMath math="V" /> の部分空間 <InlineMath math="W" /> に対し、<InlineMath math="W" /> に含まれる 1 次元部分空間の全体 <InlineMath math="\mathbb{P}(W) \subset \mathbb{P}(V)" /> を<b>射影部分空間（projective subspace）</b>という。<InlineMath math="\dim\mathbb{P}(W) = \dim W - 1" /> で、次元 <InlineMath math="0, 1, 2" /> のものをそれぞれ点、<b>射影直線</b>、<b>射影平面</b>といい、次元 <InlineMath math="n - 1" /> のものを<b>超平面（hyperplane）</b>という。<InlineMath math="W = 0" /> のとき <InlineMath math="\mathbb{P}(W) = \emptyset" /> で、次元を <InlineMath math="-1" /> とする。2 つの射影部分空間 <InlineMath math="\mathbb{P}(U)" />、<InlineMath math="\mathbb{P}(W)" /> に対し、<b>結び（join）</b>を <InlineMath math="\mathbb{P}(U) \vee \mathbb{P}(W) = \mathbb{P}(U + W)" /> と定める。交わりは <InlineMath math="\mathbb{P}(U) \cap \mathbb{P}(W) = \mathbb{P}(U \cap W)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (2 点を通る直線)">
                <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> の座標を <InlineMath math="[x : y : z]" /> と書く。点 <InlineMath math="[1 : 0 : 1]" /> と <InlineMath math="[0 : 1 : 1]" /> を通る射影直線は、ベクトル <InlineMath math="(1, 0, 1)" /> と <InlineMath math="(0, 1, 1)" /> が張る 2 次元部分空間 <InlineMath math="\{(s, t, s + t)\}" /> に対応し、方程式は</p>
                <BlockMath math="-x - y + z = 0" />
                <p>である。確かに <InlineMath math="(1, 0, 1)" /> は <InlineMath math="-1 - 0 + 1 = 0" />、<InlineMath math="(0, 1, 1)" /> は <InlineMath math="-0 - 1 + 1 = 0" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影部分空間の結びと交わりの次元は、ベクトル空間の次元公式から従います。ベクトル空間の場合の「<InlineMath math="\dim(U + W) + \dim(U \cap W) = \dim U + \dim W" />」から、各項から 1 を引いただけの式になります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (次元公式)">
                <p>射影空間 <InlineMath math="\mathbb{P}(V)" /> の射影部分空間 <InlineMath math="\mathbb{P}(U)" />、<InlineMath math="\mathbb{P}(W)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\dim(\mathbb{P}(U) \vee \mathbb{P}(W)) + \dim(\mathbb{P}(U) \cap \mathbb{P}(W)) = \dim\mathbb{P}(U) + \dim\mathbb{P}(W)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2-1 線形代数学II の Theorem 1.5-1（和空間の次元定理）</p>
                <BlockMath math="\dim(U + W) + \dim(U \cap W) = \dim U + \dim W" />
                <p>が成り立つ。この両辺から <InlineMath math="2" /> を引く。Definition 4.2-2 より <InlineMath math="\dim\mathbb{P}(U + W) = \dim(U + W) - 1" />、<InlineMath math="\dim\mathbb{P}(U \cap W) = \dim(U \cap W) - 1" />、<InlineMath math="\dim\mathbb{P}(U) = \dim U - 1" />、<InlineMath math="\dim\mathbb{P}(W) = \dim W - 1" /> であるから、求める式を得る（<InlineMath math="U \cap W = 0" /> のとき交わりは空集合で次元 <InlineMath math="-1" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この公式から、射影幾何の最も特徴的な事実が従います。ユークリッド幾何では、平面上の 2 直線は平行のときに交わりませんが、射影平面ではそのような例外が一切ありません。
            </p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (交わりの存在)">
                <p>(1) <InlineMath math="\mathbb{P}^2" /> の相異なる 2 直線は、ちょうど 1 点で交わる。</p>
                <p>(2) <InlineMath math="\mathbb{P}^3" /> の直線と平面は、必ず交わる（直線が平面に含まれない場合は、ちょうど 1 点で交わる）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 相異なる 2 直線の結びは、直線より大きい射影部分空間であるから、<InlineMath math="\mathbb{P}^2" /> 全体（次元 <InlineMath math="2" />）である。Theorem 4.2-1 より交わりの次元は <InlineMath math="1 + 1 - 2 = 0" />、すなわち 1 点である。</p>
                <p>(2) 結びの次元は高々 <InlineMath math="3" /> であるから、交わりの次元は <InlineMath math="1 + 2 - 3 = 0" /> 以上であり、空ではない。直線が平面に含まれなければ結びは <InlineMath math="\mathbb{P}^3" /> 全体で、交わりは 1 点。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (交点の計算)">
                <p>直線 <InlineMath math="x + y - z = 0" /> と <InlineMath math="x - y = 0" /> の交点を求める。第 2 式から <InlineMath math="x = y" />、第 1 式に代入して <InlineMath math="z = 2x" /> となり、交点は <InlineMath math="[1 : 1 : 2]" /> で、確かに <InlineMath math="1 + 1 - 2 = 0" />、<InlineMath math="1 - 1 = 0" /> を満たす。</p>
                <p>平行線 <InlineMath math="y = x + 1" />（斉次化して <InlineMath math="-x + y - z = 0" />）と <InlineMath math="y = x" />（<InlineMath math="-x + y = 0" />）の交点は、第 2 式から <InlineMath math="y = x" />、第 1 式に代入して <InlineMath math="z = 0" /> となり、<InlineMath math="[1 : 1 : 0]" /> である。<InlineMath math="z = 0" /> の点は無限遠点で、方向 <InlineMath math="(1, 1)" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影空間の位相的な形について補足します。
            </p>

            <ContentBox type="remark" title="射影空間の位相的な性質">
                <p>実射影直線 <InlineMath math="\mathbb{R}P^1 = \mathbb{R} \cup \{\infty\}" /> は円（<InlineMath math="S^1" />）、複素射影直線 <InlineMath math="\mathbb{C}P^1 = \mathbb{C} \cup \{\infty\}" /> はリーマン球面（<InlineMath math="S^2" />）と同相です。実射影平面 <InlineMath math="\mathbb{R}P^2" /> は向き付け不可能な閉曲面です。これらは、位相幾何学で詳しく調べられます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射影空間 <InlineMath math="\mathbb{P}(V)" /> は <InlineMath math="V" /> の原点を通る直線の全体で、斉次座標 <InlineMath math="[x_0 : \cdots : x_n]" /> で表される。</li>
                    <li><InlineMath math="\mathbb{P}^n = K^n \sqcup \mathbb{P}^{n - 1}" /> で、アフィン空間 <InlineMath math="U_i \cong K^n" /> で覆われる（Proposition 4.2-1）。</li>
                    <li>射影部分空間の結びと交わりの次元は <InlineMath math="\dim(\vee) + \dim(\cap) = \dim + \dim" /> を満たす（Theorem 4.2-1）。</li>
                    <li>特に <InlineMath math="\mathbb{P}^2" /> の 2 直線は必ず 1 点で交わる（Corollary 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
