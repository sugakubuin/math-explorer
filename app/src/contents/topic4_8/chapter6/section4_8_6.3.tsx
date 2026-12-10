import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PeriodicOrbitStability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">周期軌道の安定性は、解が周期軌道上の同じ点に近づくという意味ではなく、軌道全体の近くにとどまるという意味で定義されます。本節では、この軌道的安定性を定義し、ポアンカレ写像とフロケ乗数から、周期軌道の安定性を判定する定理を証明します。さらに、近くの解が周期軌道上の特定の位相に漸近することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">軌道的安定性と判定法</h2>
            <p className="leading-relaxed">周期軌道 <InlineMath math="\gamma" /> 自体が、同じ形で保たれるかどうかを、点列の距離ではなく、集合 <InlineMath math="\gamma" /> への距離で測ります。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (軌道的安定性)">
                <p>周期軌道 <InlineMath math="\gamma" /> が<b>軌道的に安定（orbitally stable）</b>であるとは、任意の <InlineMath math="\varepsilon>0" /> に対し <InlineMath math="\delta>0" /> が存在して、<InlineMath math="\mathrm{dist}(x,\gamma)<\delta" /> ならば、すべての <InlineMath math="t\ge0" /> で <InlineMath math="\mathrm{dist}(\varphi^t(x),\gamma)<\varepsilon" /> となることをいう。さらに、ある <InlineMath math="\delta_0>0" /> について、<InlineMath math="\mathrm{dist}(x,\gamma)<\delta_0" /> ならば <InlineMath math="\mathrm{dist}(\varphi^t(x),\gamma)\to0" /> となるとき、<b>軌道的に漸近安定</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (軌道的安定性の例)">
                <p><InlineMath math="\dot r = r(1-r^2),\ \dot\theta = 1" /> の円周 <InlineMath math="r = 1" /> は、<InlineMath math="r\to1" /> だから軌道的に漸近安定である（Example 6.1-2）。調和振動子 <InlineMath math="\dot x = y,\ \dot y = -x" /> の円周は、近くの解が、別の同心円にとどまるので、軌道的に安定であるが漸近安定でない。</p>
            </ContentBox>
            <p className="leading-relaxed">軌道的漸近安定性は、ポアンカレ写像の固定点の吸引性から判定できます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (周期軌道の安定性判定)">
                <p><InlineMath math="\gamma" /> を、<InlineMath math="C^1" /> 級のベクトル場の周期軌道とし、変分方程式の特性乗数を <InlineMath math="1,\rho_2,\ldots,\rho_n" /> とする。</p>
                <p>(1) すべての <InlineMath math="|\rho_j|<1" /> ならば、<InlineMath math="\gamma" /> は軌道的に漸近安定である。</p>
                <p>(2) ある <InlineMath math="|\rho_j|>1" /> ならば、<InlineMath math="\gamma" /> は軌道的に安定でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-2 により、<InlineMath math="L = DP(p)" /> の固有値は <InlineMath math="\rho_2,\ldots,\rho_n" /> である。</p>
                <p>(1) スペクトル半径が <InlineMath math="1" /> 未満なので、<InlineMath math="\displaystyle \langle x,y\rangle_L = \sum_{k\ge0}\langle L^kx,L^ky\rangle" /> は収束し、内積になる（Lemma 3.1-1 と同様）。この内積のノルムで <InlineMath math="\|Lx\|_L^2 = \|x\|_L^2-|x|^2\le\lambda^2\|x\|_L^2" /> となる <InlineMath math="\lambda<1" /> がある。<InlineMath math="P" /> は <InlineMath math="C^1" /> 級なので、<InlineMath math="p" /> の近傍で <InlineMath math="\|DP\|_L\le\lambda'<1" />、よって <InlineMath math="\|P(x)-p\|_L\le\lambda'\|x-p\|_L" /> である。したがって <InlineMath math="P^n(x)\to p" /> である。流れの連続性（グロンウォールの評価）により、<InlineMath math="\Sigma" /> の近くで始まる軌道の1周期の間の動きは、<InlineMath math="\gamma" /> から小さくしか離れないので、軌道的に安定で、Proposition 6.1-1 (2) により漸近安定である。</p>
                <p>(2) <InlineMath math="|\rho_j|>1" /> のとき、<InlineMath math="p" /> は <InlineMath math="P" /> の不動点で、不安定多様体が非自明（Theorem 3.3-2）である。不安定多様体上の <InlineMath math="p" /> の近くの点は、<InlineMath math="P" /> で <InlineMath math="p" /> から遠ざかり、<InlineMath math="\gamma" /> から一定の距離を超える。よって <InlineMath math="\gamma" /> は軌道的に安定でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平面上では、乗数は発散から決まります。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (平面上の周期軌道)">
                <p>平面上の <InlineMath math="C^1" /> 級のベクトル場の周期軌道 <InlineMath math="\gamma" />（周期 <InlineMath math="T" />）について、自明でない特性乗数は次で与えられる。</p>
                <BlockMath math="\rho = \exp\Bigl(\int_0^T\mathrm{div}\,f(\gamma(t))\,dt\Bigr)" />
                <p><InlineMath math="\displaystyle \int_0^T\mathrm{div}\,f\,dt<0" /> ならば <InlineMath math="\gamma" /> は軌道的に漸近安定、<InlineMath math="\displaystyle \int_0^T\mathrm{div}\,f\,dt>0" /> ならば不安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 2" /> で、特性乗数は <InlineMath math="1" /> と <InlineMath math="\rho" /> である。Proposition 6.2-2 より <InlineMath math="\displaystyle 1\cdot\rho = \exp\int_0^T\mathrm{tr}\,Df(\gamma(t))\,dt" /> で、<InlineMath math="\mathrm{tr}\,Df = \mathrm{div}\,f" /> である。<InlineMath math="\rho<1" />、<InlineMath math="\rho>1" /> は、それぞれ積分の符号に対応するので、Theorem 6.3-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">発散による判定法を、具体例に適用します。</p>

            <ContentBox type="example" title="Example 6.3-2 (発散による判定)">
                <p><InlineMath math="\dot r = r(1-r^2),\ \dot\theta = 1" /> は、極座標で表したベクトル場の発散が <InlineMath math="\mathrm{div}\,f = \dfrac1r\partial_r(r\cdot r(1-r^2)) = 2-4r^2" /> である。<InlineMath math="r = 1" /> で <InlineMath math="\mathrm{div}\,f = -2" /> なので、<InlineMath math="\displaystyle \int_0^{2\pi}(-2)\,dt = -4\pi" /> で、<InlineMath math="\rho = e^{-4\pi}<1" /> である。これは Example 6.1-2 の <InlineMath math="P'(1)" /> と一致し、周期軌道は軌道的に漸近安定である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (ファン・デル・ポール方程式)">
                <p><InlineMath math="\dot x = y,\ \dot y = -x+\mu(1-x^2)y" />（<InlineMath math="0<\mu\ll1" />）では、<InlineMath math="\mathrm{div}\,f = \mu(1-x^2)" /> である。周期軌道は、近似的に <InlineMath math="x = 2\cos t" /> で、<InlineMath math="T\approx2\pi" /> である。<InlineMath math="\displaystyle \int_0^{2\pi}\mu(1-4\cos^2t)\,dt = \mu(2\pi-4\pi) = -2\pi\mu<0" /> なので、<InlineMath math="\rho\approx e^{-2\pi\mu}<1" /> で、周期軌道は、軌道的に漸近安定である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近位相</h2>
            <p className="leading-relaxed">漸近安定な周期軌道に近づく解は、周期軌道上のある特定の点の動きに、時間的にそろって近づきます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (漸近位相)">
                <p>周期軌道 <InlineMath math="\gamma(t)" /> のすべての自明でない特性乗数が <InlineMath math="|\rho|<1" /> であるとする。<InlineMath math="\gamma" /> の近傍の点 <InlineMath math="x" /> に対し、実数 <InlineMath math="\theta(x)" /> が存在して、次が成り立つ。</p>
                <BlockMath math="|\varphi^t(x)-\gamma(t+\theta(x))|\to0\quad(t\to\infty)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-1 の証明のように、<InlineMath math="x_n = P^n(x)" /> は、<InlineMath math="p" /> に指数的に収束する：<InlineMath math="|x_n-p|\le C\lambda^n" />。<InlineMath math="x_0\in\Sigma" /> とし、<InlineMath math="n" /> 回目の戻り時刻は <InlineMath math="\displaystyle t_n = \sum_{k<n}\tau(x_k)" /> である。<InlineMath math="\tau" /> は <InlineMath math="C^1" /> 級で <InlineMath math="\tau(p) = T" /> なので、<InlineMath math="|\tau(x_k)-T|\le C'\lambda^k" /> で、<InlineMath math="\displaystyle \sum_k(\tau(x_k)-T)" /> は絶対収束する。<InlineMath math="\displaystyle \theta = -\sum_{k\ge0}(\tau(x_k)-T)" /> とおく（<InlineMath math="\gamma(0) = p" /> としておく）。</p>
                <p><InlineMath math="t_n+s" />（<InlineMath math="0\le s\le\tau(x_n)" />）での解は <InlineMath math="\varphi^{s}(x_n)" /> で、これは <InlineMath math="\gamma(s)" /> と <InlineMath math="O(|x_n-p|)" /> しか離れない。一方、<InlineMath math="t_n = nT-\theta+O(\lambda^n)" /> で、<InlineMath math="\gamma" /> が周期 <InlineMath math="T" /> なので <InlineMath math="\gamma(t_n+s+\theta) = \gamma(s+O(\lambda^n))" /> である。したがって <InlineMath math="t = t_n+s" /> について、<InlineMath math="|\varphi^t(x)-\gamma(t+\theta)|\le C''\lambda^n\to0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果が、周期軌道上の位相という概念の基礎になります。</p>

            <ContentBox type="remark" title="漸近位相と同期現象">
                <p>漸近位相は、漸近安定な周期軌道に近づく解が、軌道上の位置（位相）を、一定の値にそろえることを意味します。位相は、初期値に連続に依存し、同じ周期軌道に収束する解は、時間のずれだけを残して、軌道を共有します。この性質は、振動子の同期現象の解析で、位相を1つの変数に縮約する位相縮約の基礎になっています。また、Theorem 6.3-1 の判定法は、乗数が <InlineMath math="|\rho| = 1" /> の場合には使えず、その場合は、周期軌道の分岐（周期倍分岐、サドル・ノード分岐、ナイマルク＝サッカー分岐）が起こります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>周期軌道の安定性は、軌道的安定性として定義される（Definition 6.3-1）。</li>
                    <li>自明でない特性乗数がすべて単位円の内側にあれば軌道的に漸近安定で、外側に乗数があれば不安定である（Theorem 6.3-1）。</li>
                    <li>平面では乗数は発散の積分で与えられる（Corollary 6.3-1）。</li>
                    <li>漸近安定な周期軌道に近づく解は、漸近位相をもつ（Theorem 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
