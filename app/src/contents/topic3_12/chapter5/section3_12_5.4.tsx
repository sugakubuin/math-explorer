import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_4_1 } from '../figures/Figures';

export default function ProjectiveConicsAndPolarity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 3 章では、二次曲線を楕円・放物線・双曲線に分類しました。射影平面では、この 3 つの区別が消えて、非退化な二次曲線はただ 1 種類になります。この節では、実射影平面の二次曲線を完全に分類し、3 つのアフィン型が、無限遠直線との交わり方の違いにすぎないことを見ます。後半では、二次曲線に関する点と直線の対応（極と極線）を導入し、調和共役との関係を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影二次曲線の分類</h2>

            <p className="leading-relaxed">
                実対称行列の標準形（シルベスターの慣性法則）から、射影二次曲線の分類が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (実射影二次曲線の分類)">
                <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> の射影二次曲線は、射影変換により、次の 5 つのいずれかの形に移る。</p>
                <BlockMath math="\begin{aligned} x^2 + y^2 + z^2 = 0 \quad &(\text{空集合}), \\ x^2 + y^2 - z^2 = 0 \quad &(\text{非退化}), \\ x^2 + y^2 = 0 \quad &(\text{1 点 } [0 : 0 : 1]), \\ x^2 - y^2 = 0 \quad &(\text{交わる 2 直線}), \\ x^2 = 0 \quad &(\text{重複した 1 直線}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実対称行列 <InlineMath math="A \neq 0" /> に対し、可逆行列 <InlineMath math="P" /> により <InlineMath math="P^{\mathsf{T}}AP" /> が対角成分 <InlineMath math="+1" /> が <InlineMath math="p" /> 個、<InlineMath math="-1" /> が <InlineMath math="q" /> 個、<InlineMath math="0" /> が残りの対角行列になる（2-1 線形代数学II の Theorem 12.4-1）。<InlineMath math="A" /> を <InlineMath math="-A" /> に取り替えても同じ曲線を与えるので、<InlineMath math="p \geq q" /> としてよい。<InlineMath math="p + q = r" />（<InlineMath math="A" /> の階数）が <InlineMath math="1 \leq r \leq 3" /> で、可能な <InlineMath math="(p, q)" /> は <InlineMath math="(3, 0)" />、<InlineMath math="(2, 1)" />、<InlineMath math="(2, 0)" />、<InlineMath math="(1, 1)" />、<InlineMath math="(1, 0)" /> の 5 通りである。座標を並べ替えると、それぞれ上の 5 つの式になる。</p>
                <p>階数と符号数の組 <InlineMath math="\{p, q\}" /> は、射影変換（<InlineMath math="A \mapsto cP^{\mathsf{T}}AP" />、<InlineMath math="c \neq 0" />）で変わらないので、この 5 つは互いに射影変換では移り合わない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.4-1 (斉次化による同定)">
                <p>アフィン座標 <InlineMath math="(x, y)" /> を <InlineMath math="x = X/Z" />、<InlineMath math="y = Y/Z" /> で斉次化する。楕円 <InlineMath math="x^2 + y^2 = 1" /> は <InlineMath math="X^2 + Y^2 - Z^2 = 0" />（符号数 <InlineMath math="(2, 1)" />）、双曲線 <InlineMath math="x^2 - y^2 = 1" /> は <InlineMath math="X^2 - Y^2 - Z^2 = 0" />（符号数 <InlineMath math="(1, 2)" />）である。放物線 <InlineMath math="y = x^2" /> は <InlineMath math="YZ - X^2 = 0" /> となり、<InlineMath math="YZ = \dfrac{(Y + Z)^2 - (Y - Z)^2}{4}" /> であるから、<InlineMath math="\dfrac{(Y + Z)^2}{4} - \dfrac{(Y - Z)^2}{4} - X^2" /> で符号数は <InlineMath math="(1, 2)" /> である。3 つとも非退化で、射影変換によって互いに移り合う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影的には同じ曲線であるにもかかわらず、アフィン平面で楕円・放物線・双曲線と区別されるのは、無限遠直線との交わり方が異なるためです。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (アフィン型と無限遠直線)">
                <p>非退化な射影二次曲線 <InlineMath math="C" /> のアフィン部分（<InlineMath math="z \neq 0" />）が空でないとき、アフィン部分が楕円・放物線・双曲線であることは、<InlineMath math="C" /> と無限遠直線 <InlineMath math="z = 0" /> との交点が、それぞれ <InlineMath math="0" /> 個・<InlineMath math="1" /> 個・<InlineMath math="2" /> 個であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> を表す対称行列を、2 次の部分 <InlineMath math="A_0 = \begin{pmatrix} a & b \\ b & c \end{pmatrix}" /> を含む形 <InlineMath math="A = \begin{pmatrix} a & b & d \\ b & c & e \\ d & e & f \end{pmatrix}" /> に書く。アフィン部分の方程式は <InlineMath math="ax^2 + 2bxy + cy^2 + 2dx + 2ey + f = 0" /> で、その型は <InlineMath math="\det A_0 = ac - b^2" /> の符号で決まる（Corollary 3.1-1）。</p>
                <p>無限遠直線との交点は、<InlineMath math="[x : y : 0]" /> のうち</p>
                <BlockMath math="ax^2 + 2bxy + cy^2 = 0" />
                <p>を満たすものである。<InlineMath math="a = b = c = 0" /> とすると <InlineMath math="\det A = 0" /> となって非退化に反するので、左辺は零でない 2 次形式である。<InlineMath math="a \neq 0" /> なら、<InlineMath math="x/y" /> についての 2 次方程式として、解の個数は判別式 <InlineMath math="b^2 - ac" /> の符号に応じて <InlineMath math="2, 1, 0" /> 個である。<InlineMath math="a = 0" /> なら、方程式は <InlineMath math="y(2bx + cy) = 0" /> で、解 <InlineMath math="[1 : 0]" /> と <InlineMath math="[c : -2b]" /> は、<InlineMath math="b \neq 0" /> のとき相異なる 2 個（<InlineMath math="b^2 - ac = b^2 > 0" />）、<InlineMath math="b = 0" /> のとき 1 個（<InlineMath math="b^2 - ac = 0" />）である。いずれの場合も、交点の個数は <InlineMath math="b^2 - ac = -\det A_0" /> が正・零・負であるのに応じて <InlineMath math="2, 1, 0" /> 個であり、これは、双曲線・放物線・楕円に当たる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.4-2 (双曲線の漸近線方向)">
                <p>双曲線 <InlineMath math="x^2 - y^2 = 1" /> の斉次化 <InlineMath math="x^2 - y^2 = z^2" /> は、無限遠直線 <InlineMath math="z = 0" /> と <InlineMath math="x^2 = y^2" /> より <InlineMath math="[1 : 1 : 0]" /> と <InlineMath math="[1 : -1 : 0]" /> の 2 点で交わる。これらは傾き <InlineMath math="\pm 1" /> の方向に対応し、双曲線の漸近線 <InlineMath math="y = \pm x" /> の方向である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極と極線</h2>

            <p className="leading-relaxed">
                非退化二次曲線 <InlineMath math="C" /> が決まると、射影平面の点と直線の間に、1 対 1 の対応が定まります。
            </p>

            <ContentBox type="definition" title="Definition 5.4-1 (極線と極)">
                <p>非退化二次曲線 <InlineMath math="C : x^{\mathsf{T}}Ax = 0" /> と点 <InlineMath math="p" /> に対し、直線</p>
                <BlockMath math="\{\, x : p^{\mathsf{T}}Ax = 0 \,\}" />
                <p>（線座標 <InlineMath math="Ap" />）を、<InlineMath math="C" /> に関する <InlineMath math="p" /> の<b>極線（polar line）</b>という。逆に、直線 <InlineMath math="\ell" /> に対し、点 <InlineMath math="A^{-1}\ell" /> を <InlineMath math="\ell" /> の<b>極（pole）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (円の極線)">
                <p>単位円 <InlineMath math="x^2 + y^2 - z^2 = 0" />（<InlineMath math="A = \mathrm{diag}(1, 1, -1)" />）で、点 <InlineMath math="(2, 0) = [2 : 0 : 1]" /> の極線は、線座標 <InlineMath math="Ap = (2, 0, -1)" /> より <InlineMath math="2x - z = 0" />、すなわち <InlineMath math="x = 1/2" /> である。この直線と円の交点 <InlineMath math="q_\pm = (1/2, \pm\sqrt{3}/2)" /> での接線は、線座標 <InlineMath math="Aq_\pm = (1/2, \pm\sqrt{3}/2, -1)" /> より <InlineMath math="\dfrac{x}{2} \pm \dfrac{\sqrt{3}}{2}y = 1" /> で、<InlineMath math="(2, 0)" /> を代入すると <InlineMath math="1 = 1" /> となり、<InlineMath math="p" /> を通る。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>単位円に関する点 <InlineMath math="p=(2,0)" /> の極線 <InlineMath math="x=1/2" />。</>}>
                <Fig5_4_1 />
            </Figure>

            <p className="leading-relaxed">
                極と極線の関係は対称的です。この対称性は、行列 <InlineMath math="A" /> が対称であることから従います。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (極線の相反性（ラ・イールの定理）)">
                <p>点 <InlineMath math="q" /> が点 <InlineMath math="p" /> の極線上にあるための必要十分条件は、<InlineMath math="p" /> が <InlineMath math="q" /> の極線上にあることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q" /> が <InlineMath math="p" /> の極線上にあることは <InlineMath math="p^{\mathsf{T}}Aq = 0" /> と同値で、<InlineMath math="p" /> が <InlineMath math="q" /> の極線上にあることは <InlineMath math="q^{\mathsf{T}}Ap = 0" /> と同値である。<InlineMath math="A" /> が対称なので <InlineMath math="p^{\mathsf{T}}Aq = (p^{\mathsf{T}}Aq)^{\mathsf{T}} = q^{\mathsf{T}}Ap" /> であり、2 つの条件は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                極線は、曲線上の点では接線に、曲線の外の点では「接点を結ぶ直線」になります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (極線と接線)">
                <p>(1) <InlineMath math="p \in C" /> ならば、<InlineMath math="p" /> の極線は <InlineMath math="p" /> での接線である。</p>
                <p>(2) <InlineMath math="p \notin C" /> から <InlineMath math="C" /> に接線を引くと、その接点は <InlineMath math="p" /> の極線上にある。逆に、<InlineMath math="p" /> の極線と <InlineMath math="C" /> の交点での接線は、<InlineMath math="p" /> を通る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="p" /> の極線は線座標 <InlineMath math="Ap" /> の直線で、Lemma 5.3-3 により、これは <InlineMath math="p" /> での接線である。</p>
                <p>(2) 点 <InlineMath math="q \in C" /> での接線は、(1) により <InlineMath math="q" /> の極線であるから、この接線が <InlineMath math="p" /> を通ることは、<InlineMath math="p" /> が <InlineMath math="q" /> の極線上にあることと同値である。Theorem 5.4-2 により、これは <InlineMath math="q" /> が <InlineMath math="p" /> の極線上にあることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                極線のもう 1 つの性質として、曲線の外の点 <InlineMath math="p" /> を通る直線の上で、<InlineMath math="p" /> とその極線との交点が、曲線との 2 交点に関する調和共役になります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (極線と調和共役)">
                <p><InlineMath math="p \notin C" /> を通る直線が <InlineMath math="C" /> と相異なる 2 点 <InlineMath math="q_1, q_2" /> で交わり、<InlineMath math="p" /> の極線と点 <InlineMath math="r" /> で交わるとき、次が成り立つ。</p>
                <BlockMath math="(q_1, q_2; p, r) = -1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r" /> は <InlineMath math="p" /> の極線上にあるので <InlineMath math="p^{\mathsf{T}}Ar = 0" />。また <InlineMath math="p \notin C" /> より <InlineMath math="p^{\mathsf{T}}Ap \neq 0" />、特に <InlineMath math="r \neq p" /> である。直線上の点を <InlineMath math="p + tr" />（<InlineMath math="t \in \mathbb{R}" />、<InlineMath math="t = \infty" /> が <InlineMath math="r" />）と表すと、</p>
                <BlockMath math="(p + tr)^{\mathsf{T}}A(p + tr) = p^{\mathsf{T}}Ap + t^2\, r^{\mathsf{T}}Ar" />
                <p>である。直線は <InlineMath math="C" /> と 2 点で交わるので、<InlineMath math="r^{\mathsf{T}}Ar \neq 0" /> で（<InlineMath math="r^{\mathsf{T}}Ar = 0" /> なら <InlineMath math="p^{\mathsf{T}}Ap \neq 0" /> より方程式は <InlineMath math="t" /> の解をもたず、交点は <InlineMath math="r" /> のみになる）、交点のパラメータは <InlineMath math="t = \pm s" />（<InlineMath math="s^2 = -p^{\mathsf{T}}Ap / r^{\mathsf{T}}Ar > 0" />）である。パラメータ <InlineMath math="t" /> で <InlineMath math="q_1, q_2, p, r" /> は <InlineMath math="s, -s, 0, \infty" /> に対応し、</p>
                <BlockMath math="(s, -s; 0, \infty) = \frac{0 - s}{0 + s} = -1" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.4-4 (調和共役の確認)">
                <p>単位円と点 <InlineMath math="p = (2, 0)" />、直線 <InlineMath math="y = 0" /> を考える。交点は <InlineMath math="q_{1,2} = (\pm 1, 0)" />、極線 <InlineMath math="x = 1/2" /> との交点は <InlineMath math="r = (1/2, 0)" /> である。<InlineMath math="x" /> 座標で複比を計算すると、</p>
                <BlockMath math="\begin{aligned} (1, -1; 2, \tfrac{1}{2}) &= \frac{(2 - 1)(\frac{1}{2} + 1)}{(2 + 1)(\frac{1}{2} - 1)} \\ &= \frac{3/2}{-3/2} \\ &= -1 \end{aligned}" />
                <p>となり、Theorem 5.4-3 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                極と極線の応用について補足します。
            </p>

            <ContentBox type="remark" title="極線の作図と双曲幾何への応用">
                <p>曲線の外の点 <InlineMath math="p" /> の極線は、定規だけで作図できます。<InlineMath math="p" /> を通る 2 本の直線が <InlineMath math="C" /> と交わる点を <InlineMath math="q_1, q_2" /> と <InlineMath math="q_3, q_4" /> とし、完全四角形 <InlineMath math="q_1q_2q_3q_4" /> の、<InlineMath math="p" /> 以外の 2 つの対角点を結べば、それが極線です（Theorem 5.1-2 と Theorem 5.4-3）。また、後で扱うクラインモデル（§6.4）では、双曲的な直交が、単位円に関する極と極線の関係として表されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実射影二次曲線は、射影変換で 5 つの標準形（空・非退化・1 点・交わる 2 直線・重複直線）のいずれかに移る（Theorem 5.4-1）。</li>
                    <li>楕円・放物線・双曲線は、無限遠直線との交点が 0・1・2 個であることで区別される（Proposition 5.4-1）。</li>
                    <li>非退化二次曲線は、点と直線の対応（極と極線）を定め、この対応は相反的である（Theorem 5.4-2）。</li>
                    <li>曲線上の点の極線は接線で、曲線の外の点の極線は、接点を結ぶ直線である（Proposition 5.4-2）。</li>
                    <li>極線は、点を通る直線上で、曲線との 2 交点に関する調和共役を与える（Theorem 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
