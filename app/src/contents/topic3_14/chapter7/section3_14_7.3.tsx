import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function GlobalGaussBonnetTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                局所版ガウス＝ボンネの定理は、小さな領域についての定理でした。閉曲面（境界のないコンパクトな曲面）全体を、小さな三角形に分割して、この定理を足し合わせると、ガウス曲率の全曲面での積分が、曲面の位相だけで決まる、という驚くべき結論が得られます。これが、大域版ガウス＝ボンネの定理です。曲面の形をどれだけ変形しても、ガウス曲率の積分は変わりません。この節では、まず、位相的な不変量であるオイラー標数を定義し、次に、定理を証明し、その帰結を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角形分割とオイラー標数</h2>

            <p className="leading-relaxed">
                閉曲面を、頂点・辺・三角形に分割して、その個数を数えます。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (三角形分割とオイラー標数)">
                <p>コンパクトな正則曲面 <InlineMath math="M" /> の<b>三角形分割（triangulation）</b>とは、<InlineMath math="M" /> を、有限個の三角形領域（各々が 1 つの局所座標に含まれ、辺は滑らかな曲線の弧）に分割して、2 つの三角形が、共通部分をもつとき、それが、共通の頂点 1 つか、共通の辺 1 つであるようにしたものをいう。頂点・辺・三角形の個数を <InlineMath math="V, E, F" /> として、</p>
                <BlockMath math="\chi(M) = V - E + F" />
                <p>を、<b>オイラー標数（Euler characteristic）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (球面とトーラスのオイラー標数)">
                <p>球面を、正八面体の形に分割すると、<InlineMath math="V = 6" />、<InlineMath math="E = 12" />、<InlineMath math="F = 8" /> で、<InlineMath math="\chi = 2" /> である。トーラスを、<InlineMath math="3 \times 3" /> の格子（周期的に張り合わせたもの）の各正方形を、対角線で 2 つに分けて三角形分割すると、<InlineMath math="V = 9" />、<InlineMath math="E = 27" />、<InlineMath math="F = 18" /> で、<InlineMath math="\chi = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>正八面体による球面の分割と、三角形分割したトーラス。</>}>
                <Fig7_3_1 />
            </Figure>

            <p className="leading-relaxed">
                よく知られたトポロジーの事実として、コンパクトな正則曲面は、三角形分割をもち、<InlineMath math="\chi(M)" /> は、三角形分割のとり方によりません。さらに、向き付け可能な閉曲面は、穴の個数（種数 <InlineMath math="g" />）で分類され、<InlineMath math="\chi = 2 - 2g" /> です（これらは、本書では証明せずに用います）。また、三角形分割では、各三角形が 3 本の辺をもち、各辺が、ちょうど 2 つの三角形に共有されるため、次の関係が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (三角形分割の個数の関係)">
                <p>閉曲面の三角形分割では、<InlineMath math="3F = 2E" /> で、<InlineMath math="\chi(M) = V - F/2" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形と辺の組（辺が三角形に含まれる）を数える。各三角形は 3 辺をもつから <InlineMath math="3F" /> 個で、各辺はちょうど 2 つの三角形に含まれるから <InlineMath math="2E" /> 個である。よって <InlineMath math="3F = 2E" /> で、<InlineMath math="E = 3F/2" /> を代入して、<InlineMath math="\chi = V - 3F/2 + F = V - F/2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-2 (個数の関係の確認)">
                <p>正八面体では <InlineMath math="3F = 24 = 2E" /> で、<InlineMath math="V - F/2 = 6 - 4 = 2" /> である。Example 7.3-1 のトーラスでは <InlineMath math="3F = 54 = 2E" /> で、<InlineMath math="V - F/2 = 9 - 9 = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">大域版ガウス＝ボンネの定理</h2>

            <p className="leading-relaxed">
                局所版の定理を、三角形分割の各三角形に適用して、足し合わせます。辺の測地曲率は、隣り合う三角形で、符号が反対になって打ち消し合い、外角の和が、頂点の個数 <InlineMath math="V" /> と三角形の個数 <InlineMath math="F" /> に帰着します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (大域版ガウス＝ボンネの定理)">
                <p><InlineMath math="M" /> を、向き付けられたコンパクトな正則曲面（境界なし）とする。このとき、</p>
                <BlockMath math="\iint_M K\,dA = 2\pi\,\chi(M)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> の三角形分割 <InlineMath math="T_1, \dots, T_F" /> をとり、各 <InlineMath math="T_i" /> の境界を、<InlineMath math="M" /> の向きから定まる正の向きにたどる。<InlineMath math="T_i" /> に Theorem 7.2-1 を適用して、<InlineMath math="i" /> について、足し合わせる。</p>
                <BlockMath math="\begin{aligned} &\sum_{i=1}^F\iint_{T_i}K\,dA + \sum_{i=1}^F\int_{\partial T_i}k_g\,ds \\ &\quad + \sum_{i=1}^F\sum_{j=1}^3\theta_{ij} = 2\pi F \end{aligned}" />
                <p>第 1 項は、<InlineMath math="\displaystyle\iint_M K\,dA" /> である（三角形の境界は面積 <InlineMath math="0" />）。</p>
                <p className="mt-4">第 2 項について、各辺は、ちょうど 2 つの三角形に属し、一方では正の向き、他方では逆向きにたどられる。向きを逆にすると、<InlineMath math="\gamma'" /> が <InlineMath math="-\gamma'" /> に、<InlineMath math="N \times \gamma'" /> が <InlineMath math="-N \times \gamma'" /> になり、<InlineMath math="\gamma''" /> は変わらないから、<InlineMath math="k_g" /> の符号が反転する。したがって、第 2 項は、打ち消し合って <InlineMath math="0" /> になる。</p>
                <p className="mt-4">第 3 項について、外角は <InlineMath math="\theta_{ij} = \pi - \phi_{ij}" />（<InlineMath math="\phi_{ij}" /> は内角）であるから、<InlineMath math="\displaystyle\sum_{i,j}\theta_{ij} = 3\pi F - \sum_{i,j}\phi_{ij}" /> である。各頂点のまわりに集まる内角の和は <InlineMath math="2\pi" /> であるから、<InlineMath math="\displaystyle\sum_{i,j}\phi_{ij} = 2\pi V" /> である。</p>
                <p className="mt-4">以上を合わせると、<InlineMath math="\displaystyle\iint_M K\,dA = 2\pi F - 3\pi F + 2\pi V = 2\pi V - \pi F" /> である。Proposition 7.3-1 により、<InlineMath math="2\pi\chi(M) = 2\pi V - \pi F" /> であるから、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (球面とトーラス)">
                <p>半径 <InlineMath math="r" /> の球面では、<InlineMath math="K = 1/r^2" />、面積 <InlineMath math="4\pi r^2" /> で、<InlineMath math="\displaystyle\iint K\,dA = 4\pi = 2\pi\cdot 2" /> である。トーラス（Example 4.3-2 の <InlineMath math="K = \dfrac{\cos u}{r(R + r\cos u)}" />、面積要素 <InlineMath math="dA = r(R + r\cos u)\,du\,dv" />）では、</p>
                <BlockMath math="\iint K\,dA = \int_0^{2\pi}\!\!\int_0^{2\pi}\cos u\,du\,dv = 0 = 2\pi\cdot 0" />
                <p>である。いずれも、定理の主張と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定理から、種数が分かれば、ガウス曲率の積分が決まります。また、ガウス曲率の符号から、曲面の位相に、制限が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (種数とガウス曲率の積分、符号による制限)">
                <p>向き付けられた閉曲面 <InlineMath math="M" />（種数 <InlineMath math="g" />）について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\displaystyle\iint_M K\,dA = 4\pi(1 - g)" /> である。</p>
                <p>(2) すべての点で <InlineMath math="K > 0" /> ならば、<InlineMath math="g = 0" />（球面と同相）である。</p>
                <p>(3) すべての点で <InlineMath math="K \le 0" /> ならば、<InlineMath math="g \ge 1" /> である。特に、<InlineMath math="K \equiv 0" /> ならば、<InlineMath math="g = 1" />（トーラスと同相）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\chi = 2 - 2g" /> を、Theorem 7.3-1 に代入する。(2) <InlineMath math="K > 0" /> ならば、積分は正であるから、<InlineMath math="1 - g > 0" /> で、<InlineMath math="g = 0" /> である。(3) <InlineMath math="K \le 0" /> ならば、積分は <InlineMath math="\le 0" /> で、<InlineMath math="1 - g \le 0" />、すなわち <InlineMath math="g \ge 1" /> である。<InlineMath math="K \equiv 0" /> ならば、積分が <InlineMath math="0" /> で、<InlineMath math="g = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-4 (卵形の曲面と、平坦なトーラス)">
                <p>球面を、卵の形に変形しても、ガウス曲率の積分は、<InlineMath math="4\pi" /> のままである。一方、Corollary 7.3-1 (3) により、<InlineMath math="K \equiv 0" /> の閉曲面は、トーラスと同相であるが、そのような曲面は、<InlineMath math="\mathbb{R}^3" /> の中には、存在しない（次の命題）。平坦なトーラスは、<InlineMath math="\mathbb{R}^4" /> の中では、存在する（<InlineMath math="S^1 \times S^1" /> の積）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{R}^3" /> の閉曲面は、必ず、ガウス曲率が正の点をもちます。これは、原点から最も遠い点に着目して、示されます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (閉曲面は正曲率の点をもつ)">
                <p><InlineMath math="\mathbb{R}^3" /> 内のコンパクトな正則曲面 <InlineMath math="M" /> は、<InlineMath math="K > 0" /> の点をもつ。より詳しく、原点から最も遠い点 <InlineMath math="p" />（<InlineMath math="|p| = R" />）では、<InlineMath math="K(p) \ge 1/R^2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> はコンパクトであるから、<InlineMath math="|x|" /> は最大値をとる点 <InlineMath math="p" /> をもつ。<InlineMath math="w \in T_pM" />（<InlineMath math="|w| = 1" />）を任意にとり、<InlineMath math="M" /> 上の曲線 <InlineMath math="\gamma" />（<InlineMath math="\gamma(0) = p" />、<InlineMath math="\gamma'(0) = w" />、弧長パラメータ）をとる。<InlineMath math="f(t) = |\gamma(t)|^2" /> は <InlineMath math="t = 0" /> で最大であるから、<InlineMath math="f'(0) = 2\langle w, p \rangle = 0" /> で、<InlineMath math="p \perp T_pM" />、すなわち <InlineMath math="N = -p/R" />（内向き）と選べる。また、<InlineMath math="f''(0) = 2\langle \gamma'', p \rangle + 2 \le 0" /> から、<InlineMath math="\langle \gamma''(0), p \rangle \le -1" /> である。したがって、</p>
                <BlockMath math="\kappa_n(w) = \langle \gamma''(0), N \rangle = -\frac{\langle \gamma''(0), p \rangle}{R} \ge \frac{1}{R}" />
                <p>で、すべての方向の法曲率が <InlineMath math="1/R" /> 以上である。Proposition 4.4-1 により、主曲率は、<InlineMath math="\kappa_2 \ge 1/R > 0" /> で、<InlineMath math="K(p) = \kappa_1\kappa_2 \ge 1/R^2 > 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-5 (トーラスの曲率の符号)">
                <p>トーラスでは、Example 7.3-3 により <InlineMath math="\displaystyle\iint K\,dA = 0" /> で、Proposition 7.3-2 により、<InlineMath math="K > 0" /> の点（最も外側の円周）が存在する。したがって、<InlineMath math="K < 0" /> の点も、存在しなければならない。実際、内側（<InlineMath math="\cos u < 0" />）で <InlineMath math="K < 0" /> で、正の部分と負の部分が、打ち消し合う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="ガウス＝ボンネの定理の意味と一般化">
                <p>大域版ガウス＝ボンネの定理は、微分幾何（ガウス曲率の積分）と位相幾何（オイラー標数）を結ぶ、最初の深い定理です。曲面をどのように変形しても、ガウス曲率の積分は、<InlineMath math="2\pi\chi" /> から動きません。この定理は、境界のある曲面（Theorem 7.2-1 のように、測地曲率の積分が加わる）や、高次元のコンパクト多様体（チャーン＝ガウス＝ボンネの定理）に一般化されます。また、ベクトル場の特異点の指数の和が <InlineMath math="\chi" /> に等しいというポアンカレ＝ホップの定理とも、関連します。曲面の曲率と位相の関係は、より進んだリーマン幾何学で、さらに深く扱われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「大域版ガウス＝ボンネの定理」の説明を終えます。最後に、この節の要点を振り返っておきます。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>オイラー標数 <InlineMath math="\chi = V - E + F" /> は、三角形分割によらない位相不変量で、閉曲面では <InlineMath math="\chi = V - F/2" /> である（Definition 7.3-1、Proposition 7.3-1）。</li>
                    <li>大域版ガウス＝ボンネの定理 <InlineMath math="\displaystyle \iint_M K\,dA = 2\pi\chi(M)" /> が成り立つ（Theorem 7.3-1）。</li>
                    <li>種数から、<InlineMath math="\iint K\,dA = 4\pi(1 - g)" /> が決まり、<InlineMath math="K" /> の符号から、位相に制限がつく。また、閉曲面は、<InlineMath math="K > 0" /> の点をもつ（Corollary 7.3-1、Proposition 7.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
