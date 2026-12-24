import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigIncrements } from '../figures/Figures';

export default function HolderRegularity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率的偏微分方程式の解は、ノイズが粗いため、時間にも空間にも、微分可能にはなりません。しかし、連続であり、さらに、ヘルダー連続性という形で、粗さの程度を測ることができます。この節では、白色雑音の熱方程式の解について、時間と空間の正則性の指数を求めます。</p>

            <p className="leading-relaxed">道具は、コルモゴロフの連続性定理です。確率過程論で学んだ定理は、時間が 1 次元の場合でした。ここでは、パラメータが多次元の確率場に対する形を使うので、先に述べます。解がガウス過程であることから、高次モーメントは、分散だけで書けます。この事実が、正則性の指数を求める鍵になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘルダー連続性とコルモゴロフの定理</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (ヘルダー連続)">
                <p>集合 <InlineMath math="K \subset \mathbb{R}^m" /> 上の関数 <InlineMath math="f" /> が、<InlineMath math="0 < \alpha \le 1" /> について<b><InlineMath math="\alpha" /> 次ヘルダー連続（Hölder continuous）</b>であるとは、ある定数 <InlineMath math="C" /> が存在して、すべての <InlineMath math="z, w \in K" /> について、次が成り立つことをいう。</p>
                <BlockMath math="|f(z) - f(w)| \le C|z - w|^\alpha" />
                <p><InlineMath math="C" /> の最小値を、<InlineMath math="f" /> の <InlineMath math="\alpha" /> 次ヘルダー半ノルムという。<InlineMath math="\alpha = 1" /> はリプシッツ連続である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (ヘルダー連続な関数)">
                <p><InlineMath math="f(z) = \sqrt{|z|}" /> は、<InlineMath math="[-1, 1]" /> 上で <InlineMath math="1/2" /> 次ヘルダー連続である。実際、<InlineMath math="|\sqrt{|z|} - \sqrt{|w|}| \le \sqrt{|z - w|}" /> が成り立つ。<InlineMath math="z = 0" />、<InlineMath math="w = 0.01" /> では、左辺 <InlineMath math="0.1" />、右辺 <InlineMath math="0.1" /> で、等号が成り立つ。この関数は、<InlineMath math="0" /> で微分可能でないので、<InlineMath math="1" /> 次（リプシッツ）ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">確率過程の連続版の存在を保証する定理を、パラメータが多次元の場合に述べます。</p>

            <p className="leading-relaxed">コルモゴロフの連続性定理は、確率過程の連続性を、2 点間の増分のモーメントの評価に帰着させます。ガウス過程では、2 次モーメントだけで高次モーメントまで決まるので、特に使いやすい形になります。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (コルモゴロフの連続性定理)">
                <p><InlineMath math="K = [0, 1]^m" /> 上の実数値確率場 <InlineMath math="Y" /> が、ある <InlineMath math="p > 0" />、<InlineMath math="\gamma > 0" />、<InlineMath math="C > 0" /> について、次を満たすとする。</p>
                <BlockMath math="E|Y(z) - Y(w)|^p \le C|z - w|^{m + \gamma}" />
                <p>このとき、<InlineMath math="Y" /> の連続な修正が存在し、任意の <InlineMath math="\alpha \in (0, \gamma/p)" /> について、<InlineMath math="\alpha" /> 次ヘルダー連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="m" /> 次元の 2 進格子 <InlineMath math="D_n = \{(j_1, \ldots, j_m)2^{-n}\}" /> をとる。隣り合う格子点 <InlineMath math="z, w \in D_n" />（距離 <InlineMath math="2^{-n}" />）について、チェビシェフの不等式から、<InlineMath math="P(|Y(z) - Y(w)| > 2^{-n\alpha}) \le C\,2^{-n(m + \gamma)}2^{n\alpha p}" /> である。隣り合う組は <InlineMath math="O(2^{nm})" /> 個あるので、ある組で差が大きくなる確率は、<InlineMath math="C'\,2^{-n(\gamma - \alpha p)}" /> で、<InlineMath math="\alpha < \gamma/p" /> のとき、<InlineMath math="n" /> について和が有限になる。ボレル＝カンテリの補題で、ほとんど確実に、十分大きい <InlineMath math="n" /> では、すべての隣り合う組で差が <InlineMath math="2^{-n\alpha}" /> 以下になる。これから、2 進点の上で <InlineMath math="\alpha" /> 次ヘルダー連続性が従い、稠密性により連続に拡張される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 4.3-1 の結論を確かめてみましょう。次の例（ブラウン運動の修正）です。</p>

            <ContentBox type="example" title="Example 4.3-2 (ブラウン運動の修正)">
                <p>ブラウン運動 <InlineMath math="B" /> では、<InlineMath math="E|B(t) - B(s)|^p = c_p|t - s|^{p/2}" />（<InlineMath math="c_p" /> は標準正規分布の <InlineMath math="p" /> 次絶対モーメント）である。<InlineMath math="m = 1" /> で、<InlineMath math="m + \gamma = p/2" /> より <InlineMath math="\gamma = p/2 - 1" />。したがって、指数は <InlineMath math="\alpha < \gamma/p = \dfrac{1}{2} - \dfrac{1}{p}" /> で、<InlineMath math="p" /> を大きくすると、任意の <InlineMath math="\alpha < 1/2" /> に近づく。これは、ブラウン運動の経路が、<InlineMath math="1/2" /> 次未満でヘルダー連続であるという、確率過程論の結果に一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス確率場の高次モーメント</h2>

            <p className="leading-relaxed">解がガウス過程であるとき、<InlineMath math="p" /> 次のモーメントは、分散だけで決まります。</p>

            <ContentBox type="proposition" title={<span>Proposition 4.3-1 (ガウス変数の <InlineMath math="p" /> 次モーメント)</span>}>
                <p><InlineMath math="Z" /> が平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2" /> の正規確率変数のとき、<InlineMath math="p > 0" /> について、次が成り立つ。</p>
                <BlockMath math="E|Z|^p = c_p\,\sigma^p, \qquad c_p = \frac{2^{p/2}\,\Gamma\!\left(\frac{p + 1}{2}\right)}{\sqrt{\pi}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z = \sigma N" />（<InlineMath math="N" /> は標準正規）とおくと、<InlineMath math="E|Z|^p = \sigma^pE|N|^p" /> である。<InlineMath math="\displaystyle E|N|^p = \dfrac{2}{\sqrt{2\pi}}\displaystyle\int_0^\infty x^pe^{-x^2/2}\, dx" /> で、<InlineMath math="y = x^2/2" /> と置換すると、<InlineMath math="\displaystyle \dfrac{2^{p/2}}{\sqrt{\pi}}\displaystyle\int_0^\infty y^{(p-1)/2}e^{-y}\, dy = \dfrac{2^{p/2}}{\sqrt{\pi}}\,\Gamma\!\left(\dfrac{p + 1}{2}\right)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 4.3-1 の主張が実際にどう働くかを、「モーメントの値」で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-3 (モーメントの値)">
                <p><InlineMath math="p = 2" /> のとき <InlineMath math="c_2 = \dfrac{2\,\Gamma(3/2)}{\sqrt{\pi}} = \dfrac{2\cdot\sqrt{\pi}/2}{\sqrt{\pi}} = 1" />（分散そのもの）。<InlineMath math="p = 4" /> のとき <InlineMath math="c_4 = \dfrac{4\,\Gamma(5/2)}{\sqrt{\pi}} = \dfrac{4\cdot3\sqrt{\pi}/4}{\sqrt{\pi}} = 3" />。<InlineMath math="p = 6" /> のとき <InlineMath math="c_6 = 15" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">熱方程式の増分の評価</h2>

            <p className="leading-relaxed">白色雑音の熱方程式の解 <InlineMath math="X(t, x)" /> について、時間の増分と空間の増分の分散を評価します。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (増分の分散の評価)">
                <p><InlineMath math="q_k = 1" /> の熱方程式の解 <InlineMath math="X(t, x)" /> について、定数 <InlineMath math="C" /> が存在して、<InlineMath math="0 \le s \le t \le T" />、<InlineMath math="x, y \in [0, \pi]" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E|X(t, x) - X(s, x)|^2 \le C|t - s|^{1/2}, \\ &E|X(t, x) - X(t, y)|^2 \le C|x - y| \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>時間の増分は、<InlineMath math="h = t - s" /> として、<InlineMath math="\displaystyle \dfrac{2}{\pi}\displaystyle\sum_k\sin^2(kx)\left[\frac{(1 - e^{-k^2h})^2(1 - e^{-2k^2s})}{2k^2} + \frac{1 - e^{-2k^2h}}{2k^2}\right]" /> に等しい。<InlineMath math="(1 - e^{-k^2h})^2 \le \min(1, k^4h^2)" />、<InlineMath math="1 - e^{-2k^2h} \le \min(1, 2k^2h)" /> から、各項は <InlineMath math="\dfrac{C_0}{k^2}\min(1, k^2h)" /> で抑えられる。<InlineMath math="k \le h^{-1/2}" /> の項の和は、<InlineMath math="\displaystyle\sum_{k \le h^{-1/2}}C_0h \le C_0\sqrt{h}" />、<InlineMath math="k > h^{-1/2}" /> の項の和は、<InlineMath math="\displaystyle\sum_{k > h^{-1/2}}\frac{C_0}{k^2} \le 2C_0\sqrt{h}" /> である。</p>
                <p>空間の増分は、<InlineMath math="d = |x - y|" /> として、<InlineMath math="\displaystyle \dfrac{2}{\pi}\displaystyle\sum_k(\sin kx - \sin ky)^2\frac{1 - e^{-2k^2t}}{2k^2}" /> で、<InlineMath math="(\sin kx - \sin ky)^2 \le \min(k^2d^2, 4)" /> を使うと、同様に、<InlineMath math="k \le 1/d" /> の和が <InlineMath math="\dfrac{d}{\pi}" /> 以下、<InlineMath math="k > 1/d" /> の和が <InlineMath math="\dfrac{8d}{\pi}" /> 以下で、<InlineMath math="Cd" /> の形に抑えられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 4.3-2 は一般的な主張なので、具体例で感触をつかみます。「増分の数値」を見ます。</p>

            <ContentBox type="example" title="Example 4.3-4 (増分の数値)">
                <p><InlineMath math="t = 1" /> で、時間の増分 <InlineMath math="E|X(t + h, \pi/2) - X(t, \pi/2)|^2" /> は、<InlineMath math="h = 0.1,\ 0.01,\ 0.001" /> のとき、約 <InlineMath math="0.1780,\ 0.0564,\ 0.01784" /> で、<InlineMath math="\sqrt{h}" /> で割ると <InlineMath math="0.5629,\ 0.5641,\ 0.5640" /> と、<InlineMath math="1/\sqrt{\pi} \approx 0.5642" /> に近づく。空間の増分 <InlineMath math="E|X(1, x + d) - X(1, x)|^2" />（<InlineMath math="x = 1" />）は、<InlineMath math="d = 0.1,\ 0.01,\ 0.001" /> のとき、約 <InlineMath math="0.0483,\ 0.00498,\ 0.000495" /> で、<InlineMath math="d" /> で割ると、<InlineMath math="0.483,\ 0.498,\ 0.495" /> と、<InlineMath math="1/2" /> に近い。このように、時間は <InlineMath math="\sqrt{h}" />、空間は <InlineMath math="d" /> に比例して増え、評価の指数が最良であることがわかる。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>白色雑音の熱方程式の増分の分散（Example 4.3-4）。左は時間の増分 <InlineMath math="E|\Delta_tX|^2" /> を <InlineMath math="h" /> の関数として、右は空間の増分 <InlineMath math="E|\Delta_xX|^2" /> を <InlineMath math="d" /> の関数として、両対数で描いた。傾きがそれぞれ <InlineMath math="1/2" />、<InlineMath math="1" /> の直線に乗る。</>}>
                <FigIncrements />
            </Figure>

            <p className="leading-relaxed">これらの評価から、解の正則性が決まります。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (熱方程式の解の正則性)">
                <p>白色雑音（<InlineMath math="q_k = 1" />）の加法的ノイズの熱方程式の解 <InlineMath math="X" /> は、次の修正をもつ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="[0, T] \times [0, \pi]" /> 上で連続で、任意の <InlineMath math="\alpha < 1/4" /> について、<InlineMath math="\alpha" /> 次ヘルダー連続である。</li>
                    <li>各 <InlineMath math="t" /> について、<InlineMath math="x \mapsto X(t, x)" /> は、任意の <InlineMath math="\beta < 1/2" /> について、<InlineMath math="\beta" /> 次ヘルダー連続である。</li>
                    <li>各 <InlineMath math="x" /> について、<InlineMath math="t \mapsto X(t, x)" /> は、任意の <InlineMath math="\alpha < 1/4" /> について、<InlineMath math="\alpha" /> 次ヘルダー連続である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.3-2 と Proposition 4.3-1 から、<InlineMath math="E|X(t, x) - X(s, y)|^p \le c_p\bigl(C(|t - s|^{1/2} + |x - y|)\bigr)^{p/2}" /> が得られる（時間と空間の増分に三角不等式を使う）。<InlineMath math="|t - s| + |x - y| \le 1" /> の範囲では、<InlineMath math="|t - s|^{1/2} + |x - y| \le 2|(t, x) - (s, y)|^{1/2}" /> なので、右辺は <InlineMath math="C_p|(t, x) - (s, y)|^{p/4}" /> 以下である。</p>
                <p>Theorem 4.3-1 を <InlineMath math="m = 2" /> で使うと、<InlineMath math="m + \gamma = p/4" /> より <InlineMath math="\gamma = p/4 - 2" /> で、指数は <InlineMath math="\alpha < \gamma/p = \dfrac{1}{4} - \dfrac{2}{p}" /> である。<InlineMath math="p" /> を大きくとれば、任意の <InlineMath math="\alpha < 1/4" /> が得られる。空間だけの増分は、<InlineMath math="m = 1" /> で <InlineMath math="E|\cdot|^p \le C_p|x - y|^{p/2}" /> なので、<InlineMath math="\beta < \dfrac{1}{2} - \dfrac{1}{p}" />、時間だけの増分は、<InlineMath math="m = 1" /> で <InlineMath math="C_p|t - s|^{p/4}" /> なので、<InlineMath math="\alpha < \dfrac{1}{4} - \dfrac{1}{p}" /> で、<InlineMath math="p \to \infty" /> により、それぞれ主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.3-2 の証明を振り返り、結果の使い方について補足します。</p>

            <ContentBox type="remark" title="ノイズの減衰と正則性の関係">
                <p>時間の指数 <InlineMath math="1/4" /> と空間の指数 <InlineMath math="1/2" /> は、方程式の放物型のスケール（時間 <InlineMath math="1" /> が空間 <InlineMath math="2" /> に対応する）を反映した、自然な比です。ノイズを滑らかにする（<InlineMath math="q_k" /> が速く減衰する）と、指数は増えます。たとえば、<InlineMath math="q_k = k^{-a}" /> では、空間の指数は <InlineMath math="(1 + a)/2" /> 未満（ただし <InlineMath math="1" /> が上限）、時間の指数は <InlineMath math="(1 + a)/4" /> 未満（ただし <InlineMath math="1/2" /> が上限）になります。ここで <InlineMath math="1/2" /> が上限なのは、時間方向に、ブラウン運動の増分と同じ <InlineMath math="\sqrt{h}" /> の揺らぎが残るためです。</p>
                <p>次の節では、ノイズの空間的な広がり（色つき雑音）を、より一般に扱い、解が存在する条件を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">「ノイズの減衰と正則性の関係」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コルモゴロフの連続性定理（多次元版）: <InlineMath math="E|Y(z) - Y(w)|^p \le C|z - w|^{m + \gamma}" /> なら、<InlineMath math="\alpha < \gamma/p" /> 次ヘルダー連続な修正が存在する。</li>
                    <li>ガウス変数では、<InlineMath math="E|Z|^p = c_p\sigma^p" />（<InlineMath math="c_2 = 1" />、<InlineMath math="c_4 = 3" />、<InlineMath math="c_6 = 15" />）。</li>
                    <li>白色雑音の熱方程式の解は、時間に <InlineMath math="\alpha < 1/4" />、空間に <InlineMath math="\beta < 1/2" /> の次数でヘルダー連続である。増分の分散は、<InlineMath math="\sqrt{h}" /> と <InlineMath math="d" /> に比例する（<InlineMath math="h" />、<InlineMath math="d" /> は時間と空間の増分）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
