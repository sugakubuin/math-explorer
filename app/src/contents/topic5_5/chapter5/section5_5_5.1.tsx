import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigWickConstant } from '../figures/Figures';

export default function WhatAreSingularSPDEs() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章までの方程式では、ノイズが十分に滑らかか、解の正則性が十分に高く、非線形項とノイズの積が意味をもちました。しかし、物理で現れる重要な方程式の中には、ノイズが粗すぎて、解の非線形項が、古典的な意味では定義できないものがあります。この章では、これらの<b>特異な確率的偏微分方程式（singular SPDE）</b>を扱います。</p>

            <p className="leading-relaxed">この章の定理は、主張と構成の骨子を述べ、証明は概略にとどめます。この節では、代表的な 2 つの方程式の形を述べ、何が定義できなくなるのかを、正則性の勘定で確かめます。そのために、負の正則性をもつ分布の空間（ヘルダー＝ベゾフ空間）を導入します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 つの方程式</h2>

            <ContentBox type="definition" title={<span>Definition 5.1-1 (KPZ 方程式と <InlineMath math="\Phi^4" /> 方程式)</span>}>
                <p><InlineMath math="\xi" /> を時空白色雑音とする。次の方程式を、それぞれ<b>KPZ 方程式</b>（カーダー＝パリージ＝チャンの方程式、Kardar–Parisi–Zhang equation）、<b><InlineMath math="\Phi^4" /> 方程式</b>（動的 <InlineMath math="\Phi^4" /> モデル）という。</p>
                <BlockMath math="\partial_th = \partial_x^2h + (\partial_xh)^2 + \xi \qquad (x \in \mathbb{T},\ d = 1)" />
                <BlockMath math="\partial_tu = \Delta u - u^3 + \xi \qquad (x \in \mathbb{T}^d,\ d = 2, 3)" />
                <p>ここで、<InlineMath math="\mathbb{T}^d" /> は <InlineMath math="d" /> 次元のトーラス（各辺を周期境界とする立方体）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (方程式の物理的な意味)">
                <p>KPZ 方程式は、確率的に成長する界面の高さ <InlineMath math="h(t, x)" /> の方程式で、<InlineMath math="(\partial_xh)^2" /> が、傾きに依存する成長速度を表す。<InlineMath math="\Phi^4" /> 方程式は、<InlineMath math="\Phi^4" /> 場の量子論（二重井戸ポテンシャル <InlineMath math="V(u) = u^4/4" /> の格子模型）の、確率的量子化にあたる。<InlineMath math="-u^3" /> は、<InlineMath math="V'(u)" /> の符号を変えたもので、<InlineMath math="u" /> を原点に引き戻す復元力である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">白色雑音の負の正則性</h2>

            <p className="leading-relaxed">白色雑音は、関数ではなく分布で、その粗さを、ヘルダー＝ベゾフ空間で測ります。この空間は、フーリエ変換を、周波数の 2 進のブロックに分解して定義します。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (ヘルダー＝ベゾフ空間)">
                <p><InlineMath math="\Delta_j" />（<InlineMath math="j \ge -1" />）を、リトルウッド＝ペイリー分解（5-1 調和解析 の Definition 4.6-1）のブロックとする。<InlineMath math="\Delta_j" /> は、周波数が <InlineMath math="|\xi| \sim 2^j" /> の成分を取り出す作用素である。<InlineMath math="\alpha \in \mathbb{R}" /> について、分布 <InlineMath math="f" /> のノルム <InlineMath math="\displaystyle \|f\|_{C^\alpha} = \displaystyle\sup_{j \ge -1}2^{j\alpha}\|\Delta_jf\|_{L^\infty}" /> が有限であるとき、<InlineMath math="f \in C^\alpha" />（<b>ヘルダー＝ベゾフ空間</b>、Hölder–Besov space）という。</p>
                <p><InlineMath math="\alpha \in (0, 1)" /> で <InlineMath math="\alpha \notin \mathbb{N}" /> のときは、<InlineMath math="C^\alpha" /> は通常の <InlineMath math="\alpha" /> 次ヘルダー連続関数の空間に一致する。<InlineMath math="\alpha < 0" /> のときは、<InlineMath math="f" /> は関数ではなく分布である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (ヘルダー＝ベゾフ空間の例)">
                <p><InlineMath math="\mathbb{T}" /> 上のディラックのデルタ <InlineMath math="\delta_0" /> のフーリエ係数は、すべて <InlineMath math="1" /> で、<InlineMath math="\Delta_j\delta_0" /> のサイズは <InlineMath math="\|\Delta_j\delta_0\|_{L^\infty} \sim 2^j" /> である。したがって、<InlineMath math="\delta_0 \in C^{-1}" /> で、<InlineMath math="C^{-1+\epsilon}" /> には属さない（<InlineMath math="\epsilon > 0" />）。一般に、<InlineMath math="\mathbb{T}^d" /> 上では、<InlineMath math="\delta_0 \in C^{-d}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の背後にある一般的な結果を、Proposition 5.1-1（空間白色雑音の正則性）として述べます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (空間白色雑音の正則性)">
                <p><InlineMath math="\mathbb{T}^d" /> 上の空間白色雑音 <InlineMath math="\eta" /> は、任意の <InlineMath math="\epsilon > 0" /> について、ほとんど確実に <InlineMath math="C^{-d/2 - \epsilon}" /> に属する。<InlineMath math="C^{-d/2}" /> には属さない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="\Delta_j\eta(x)" /> は、平均 <InlineMath math="0" /> のガウス変数で、分散は <InlineMath math="\|\widehat{\Delta_j}\|_{\ell^2}^2 \sim 2^{jd}" />（周波数 <InlineMath math="|k| \sim 2^j" /> の格子点の個数）である。<InlineMath math="\|\Delta_j\eta\|_{L^\infty}" /> は、<InlineMath math="2^{jd}" /> 個の独立に近い点のガウス変数の最大値なので、<InlineMath math="2^{jd/2}\sqrt{j}" /> の程度になる。したがって、<InlineMath math="2^{j\alpha}\|\Delta_j\eta\|_{L^\infty}" /> は、<InlineMath math="\alpha < -d/2" /> のとき <InlineMath math="j \to \infty" /> で <InlineMath math="0" /> に収束し（ガウス変数の高次モーメントとボレル＝カンテリの補題）、<InlineMath math="\alpha = -d/2" /> のとき、<InlineMath math="\sqrt{j}" /> のため発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Proposition 5.1-1 の結論を確かめてみましょう。次の例（時空白色雑音の正則性の勘定）です。</p>

            <ContentBox type="example" title="Example 5.1-3 (時空白色雑音の正則性の勘定)">
                <p>熱方程式の自然なスケールは、時間 <InlineMath math="1" /> が空間 <InlineMath math="2" /> に対応する放物型スケールで、次元は <InlineMath math="d + 2" /> である。時空白色雑音 <InlineMath math="\xi" /> は、放物型のヘルダー＝ベゾフ空間で、<InlineMath math="C^{-(d+2)/2 - \epsilon}" /> に属する。<InlineMath math="Z = (\partial_t - \Delta)^{-1}\xi" /> は、熱核の平滑化効果（シャウダー評価：<InlineMath math="2" /> 次の正則性の向上）により、<InlineMath math="C^{2 - (d+2)/2 - \epsilon}" /> に属する。</p>
                <p><InlineMath math="d = 1, 2, 3" /> について、<InlineMath math="\xi" /> の指数は、<InlineMath math="-3/2,\ -2,\ -5/2" />、<InlineMath math="Z" /> の指数は、<InlineMath math="+1/2,\ 0,\ -1/2" />（いずれも <InlineMath math="-\epsilon" /> を除く）である。<InlineMath math="d = 1" /> では <InlineMath math="Z" /> は連続関数、<InlineMath math="d = 2" /> ではぎりぎり関数でなく、<InlineMath math="d = 3" /> では分布である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積が定義できない</h2>

            <p className="leading-relaxed">正則性が <InlineMath math="\alpha" /> の分布と、<InlineMath math="\beta" /> の分布の積は、<InlineMath math="\alpha + \beta > 0" /> のときにだけ、意味をもつことが知られています（正確な主張は、§5.3 で述べます）。この条件を、2 つの方程式で確かめます。</p>

            <ContentBox type="example" title="Example 5.1-4 (KPZ 方程式の積)">
                <p><InlineMath math="d = 1" /> の KPZ 方程式では、<InlineMath math="h = Z + (\text{より滑らかな部分})" /> で、<InlineMath math="Z \in C^{1/2 - \epsilon}" /> である。非線形項 <InlineMath math="(\partial_xh)^2" /> の主要部は <InlineMath math="(\partial_xZ)^2" /> で、<InlineMath math="\partial_xZ \in C^{-1/2 - \epsilon}" /> である。この積の正則性の和は <InlineMath math="-1/2 - 1/2 - 2\epsilon = -1 - 2\epsilon < 0" /> で、積が定義できない。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.1-5 (<InlineMath math="\Phi^4" /> 方程式の積)</span>}>
                <p><InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> 方程式で、<InlineMath math="u = Z + v" /> とおくと、<InlineMath math="Z \in C^{-\epsilon}" /> で、<InlineMath math="u^3" /> に、<InlineMath math="Z^2" />（正則性の和は <InlineMath math="-2\epsilon < 0" />）と <InlineMath math="Z^3" />（<InlineMath math="-3\epsilon" />）が現れる。<InlineMath math="Z" /> が関数でないので、これらの積は、古典的には定義できない。</p>
            </ContentBox>

            <p className="leading-relaxed">積を定義するには、ノイズを平滑化して近似し、発散する定数を引く（繰り込む）必要があります。<InlineMath math="d = 2" /> では、これが簡単な形で実現します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ダ・プラート＝デブシュ法</h2>

            <ContentBox type="definition" title="Definition 5.1-3 (ウィック冪)">
                <p><InlineMath math="Z_N" /> を、<InlineMath math="Z" /> の周波数 <InlineMath math="|k| \le N" /> の切断とする。<InlineMath math="Z_N(t, x)" /> は、各点でガウス変数で、分散 <InlineMath math="c_N = E[Z_N(t, x)^2]" /> は、<InlineMath math="x" /> によらない（定常のとき）。<InlineMath math="Z_N" /> の<b>ウィック冪（Wick power）</b>を、次で定める。</p>
                <BlockMath math=":Z_N^2: \;=\; Z_N^2 - c_N, \qquad :Z_N^3: \;=\; Z_N^3 - 3c_NZ_N" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-6 (ウィック定数の発散)">
                <p><InlineMath math="d = 2" />、トーラス <InlineMath math="\mathbb{T}^2 = [0, 1]^2" /> で、質量 <InlineMath math="m^2 = 1" /> のガウス自由場 <InlineMath math="Z" /> の分散は、<InlineMath math="\displaystyle c_N = \displaystyle\sum_{|k| \le N}\dfrac{1}{4\pi^2|k|^2 + 1}" /> で、<InlineMath math="N = 10,\ 20,\ 40,\ 80" /> のとき、約 <InlineMath math="1.4288,\ 1.5385,\ 1.6488,\ 1.759" /> である。<InlineMath math="N" /> を 2 倍にするごとに、約 <InlineMath math="0.11 = \dfrac{1}{2\pi}\ln2" /> ずつ増え、<InlineMath math="c_N = \dfrac{1}{2\pi}\ln N + 1.0617 + o(1)" /> のように、対数的に発散する。一方、<InlineMath math=":Z_N^2:" /> の分散 <InlineMath math="\displaystyle 2\displaystyle\sum_k\dfrac{1}{(4\pi^2|k|^2 + 1)^2}" /> は、<InlineMath math="N = 10,\ 20,\ 40,\ 80" /> のとき、約 <InlineMath math="2.00740,\ 2.00743,\ 2.00744,\ 2.00744" /> に収束する。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>2 次元トーラス上の質量 <InlineMath math="1" /> のガウス自由場の分散 <InlineMath math="c_N" />（Example 5.1-6）を、切断 <InlineMath math="N" /> の関数として描いた図。横軸は対数。<InlineMath math="N = 10,\ 20,\ 40,\ 80" /> の値 <InlineMath math="1.4288,\ 1.5385,\ 1.6488,\ 1.759" /> を点で示し、直線 <InlineMath math="\frac{1}{2\pi}\ln N + 1.0617" /> に乗る。</>}>
                <FigWickConstant />
            </Figure>

            <p className="leading-relaxed">ウィック冪の極限は、分布として存在します。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.1-1 (ダ・プラート＝デブシュ、2 次元 <InlineMath math="\Phi^4" />)</span>}>
                <p><InlineMath math="d = 2" /> とする。任意の <InlineMath math="\epsilon > 0" /> について、<InlineMath math=":Z_N^k:" />（<InlineMath math="k = 1, 2, 3" />）は、<InlineMath math="N \to \infty" /> で、<InlineMath math="C([0, T]; C^{-\epsilon})" /> のほとんど確実な極限 <InlineMath math=":Z^k:" /> に収束する。</p>
                <p>さらに、繰り込んだ方程式 <InlineMath math="\partial_tu_N = \Delta u_N - (u_N^3 - 3c_Nu_N) + \xi_N" /> の解 <InlineMath math="u_N" /> は、<InlineMath math="N \to \infty" /> で、<InlineMath math="u = Z + v" /> の形の極限に収束する。ここで、<InlineMath math="v" /> は、ウィック冪を使った、次の方程式の（通常の意味の）解である。</p>
                <BlockMath math="\begin{aligned} &\partial_tv \\ &= \Delta v - \bigl(v^3 + 3v^2Z + 3v\!:\!Z^2\!: + :\!Z^3\!:\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。ウィック冪の収束は、ガウス変数のウィック積の性質（各 <InlineMath math="k" /> について、<InlineMath math=":Z_N^k:" /> は <InlineMath math="k" /> 次のウィーナー・カオスに属する）から、共分散の評価により、高次モーメントと、ガウス変数のヒルベルト空間での超縮小性（<InlineMath math="k" /> 次のカオスのモーメントが <InlineMath math="L^2" /> ノルムの冪で抑えられる）を使って、<InlineMath math="C^{-\epsilon}" /> ノルムの収束が従う。</p>
                <p><InlineMath math="v" /> の方程式は、すべての積の正則性の和が正になる。<InlineMath math="v \in C^{\beta}" />（<InlineMath math="\beta > 2\epsilon" />）とし、<InlineMath math="v^2Z" /> は <InlineMath math="C^{\beta - \epsilon}" />、<InlineMath math="v:Z^2:" /> は <InlineMath math="C^{\beta-\epsilon}" />、<InlineMath math=":Z^3:" /> は <InlineMath math="C^{-\epsilon}" /> なので、右辺は <InlineMath math="C^{-\epsilon}" /> に入る。熱核のシャウダー評価（正則性が <InlineMath math="2" /> だけ向上）により、<InlineMath math="v \in C^{2 - \epsilon'}" /> で、<InlineMath math="\beta = 2 - \epsilon'" /> と無矛盾である。小さな時間で、<InlineMath math="v" /> の方程式を、バナッハの不動点定理で解く。大域解は、エネルギー評価の先験評価による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.1-1 の証明を振り返り、結果の使い方について補足します。</p>

            <ContentBox type="remark" title="2 次元と、それより高い次元の違い">
                <p>2 次元の <InlineMath math="\Phi^4" /> では、ウィック冪（つまり、発散する定数 <InlineMath math="c_N" /> を引く操作）だけで、方程式が閉じました。繰り込みの本質は、「発散する定数を、方程式の係数に取り込む」ことでした。一方、3 次元の <InlineMath math="\Phi^4" /> や、1 次元の KPZ 方程式では、<InlineMath math="Z" /> の正則性がさらに低く、このままでは、積 <InlineMath math="v\,:Z^2:" /> などが、定義できません。これには、正則性のさらに細かい勘定が必要で、粗路解析（§5.2）、パラコントロールド分布（§5.3）、正則構造（§5.4）という、新しい枠組みが必要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">「2 次元と、それより高い次元の違い」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>KPZ 方程式と <InlineMath math="\Phi^4" /> 方程式は、ノイズが粗いため、非線形項の積が、古典的には定義できない特異な方程式である。</li>
                    <li>ヘルダー＝ベゾフ空間 <InlineMath math="C^\alpha" />（<InlineMath math="\alpha \in \mathbb{R}" />）で、空間白色雑音は <InlineMath math="C^{-d/2 - \epsilon}" />、時空白色雑音は放物型で <InlineMath math="C^{-(d+2)/2 - \epsilon}" /> に属する。<InlineMath math="Z = (\partial_t - \Delta)^{-1}\xi" /> は <InlineMath math="C^{2 - (d+2)/2 - \epsilon}" /> に属する。</li>
                    <li>積は、正則性の和が正のときにだけ定義できる。KPZ では <InlineMath math="-1 - 2\epsilon" />、<InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> では <InlineMath math="-2\epsilon" /> で負である。</li>
                    <li><InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> では、ウィック冪（定数 <InlineMath math="c_N \sim \frac{1}{2\pi}\ln N" /> を引く）により、ダ・プラート＝デブシュ法で解が構成できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
