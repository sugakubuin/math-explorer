import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FloquetTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">周期軌道のまわりで、近くの解の振る舞いを調べると、周期的に変化する係数をもつ線形方程式に行き着きます。この方程式の解の構造を与えるのがフロケ理論です。本節では、フロケの定理を証明し、周期軌道の変分方程式のモノドロミー行列と、ポアンカレ写像の微分の関係を明らかにします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モノドロミー行列とフロケの定理</h2>
            <p className="leading-relaxed"><InlineMath math="A(t)" /> を連続で周期 <InlineMath math="T" />（<InlineMath math="A(t+T) = A(t)" />）の <InlineMath math="n" /> 次正方行列値関数とし、線形方程式 <InlineMath math="\dot x = A(t)x" /> を考えます。<InlineMath math="\Phi(t)" /> を <InlineMath math="\Phi(0) = I" /> の基本行列とします。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (モノドロミー行列・特性乗数)">
                <p>基本行列の1周期後の値 <InlineMath math="M = \Phi(T)" /> を<b>モノドロミー行列（monodromy matrix）</b>といい、その固有値 <InlineMath math="\rho_1,\ldots,\rho_n" /> を<b>特性乗数（characteristic multiplier）</b>という。<InlineMath math="e^{\mu_jT} = \rho_j" /> を満たす複素数 <InlineMath math="\mu_j" /> を<b>特性指数（characteristic exponent）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (対角な場合)">
                <p><InlineMath math="A(t) = \mathrm{diag}(-1,\cos t)" />（<InlineMath math="T = 2\pi" />）の基本行列は <InlineMath math="\Phi(t) = \mathrm{diag}(e^{-t},e^{\sin t})" /> で、モノドロミー行列は <InlineMath math="M = \mathrm{diag}(e^{-2\pi},1)" />、特性乗数は <InlineMath math="e^{-2\pi}" /> と <InlineMath math="1" />、特性指数は <InlineMath math="-1" /> と <InlineMath math="0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">周期性により、基本行列は、1周期ごとにモノドロミー行列を掛けた形になります。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (周期性と基本行列)">
                <p>すべての <InlineMath math="t" /> で、次が成り立つ。</p>
                <BlockMath math="\Phi(t+T) = \Phi(t)M" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Psi(t) = \Phi(t+T)" /> は、<InlineMath math="A(t+T) = A(t)" /> より、同じ方程式 <InlineMath math="\dot\Psi = A(t)\Psi" /> を満たし、<InlineMath math="\Psi(0) = \Phi(T) = M" /> である。一方 <InlineMath math="\Phi(t)M" /> も同じ方程式と初期条件を満たす。解の一意性（2-6 微分方程式I の Theorem 2.3-2）より、両者は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">フロケの定理の証明には、可逆行列の対数が必要です。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (行列の対数)">
                <p>可逆な複素行列 <InlineMath math="M" /> に対し、<InlineMath math="e^C = M" /> となる複素行列 <InlineMath math="C" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> をジョルダン標準形に直す（2-1 線形代数学II の Theorem 7.2-1）。ジョルダン細胞 <InlineMath math="J = \lambda(I+N/\lambda)" />（<InlineMath math="\lambda\ne0" />、<InlineMath math="N" /> は冪零）について、次のように定める。</p>
                <BlockMath math="C_J = (\log\lambda)I+\sum_{k=1}^{m-1}\frac{(-1)^{k+1}}{k}\Bigl(\frac N\lambda\Bigr)^k" />
                <p>冪零性により和は有限で、形式的べき級数の恒等式 <InlineMath math="\exp(\log(1+x)) = 1+x" /> から <InlineMath math="e^{C_J} = J" /> である。各細胞に対する <InlineMath math="C_J" /> を並べ、基底変換を戻せば、<InlineMath math="C" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これを用いて、周期係数の線形方程式の基本行列の構造を述べます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (フロケの定理)">
                <p>基本行列は、周期 <InlineMath math="T" /> の行列値関数 <InlineMath math="P(t)" />（<InlineMath math="P(0) = I" />、各 <InlineMath math="t" /> で可逆）と、定数行列 <InlineMath math="B" />（複素行列でもよい）により、次の形に書ける。</p>
                <BlockMath math="\Phi(t) = P(t)e^{tB}, \qquad e^{TB} = M" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 6.2-1 により <InlineMath math="e^C = M" /> となる <InlineMath math="C" /> をとり、<InlineMath math="B = C/T" /> とおく。<InlineMath math="P(t) = \Phi(t)e^{-tB}" /> とおくと、<InlineMath math="P(0) = I" /> で、Proposition 6.2-1 より次が成り立つ。</p>
                <BlockMath math="\begin{aligned} P(t+T) &= \Phi(t)M\,e^{-TB}e^{-tB} \\ &= \Phi(t)e^{-tB} = P(t) \end{aligned}" />
                <p>ここで <InlineMath math="Me^{-TB} = I" /> を使った。<InlineMath math="P(t)" /> は2つの可逆行列の積で可逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">Example 6.2-1 の系で、フロケの定理の因子分解を確かめます。</p>

            <ContentBox type="example" title="Example 6.2-2 (フロケ分解の例)">
                <p>Example 6.2-1 で、<InlineMath math="B = \mathrm{diag}(-1,0)" /> は <InlineMath math="e^{2\pi B} = \mathrm{diag}(e^{-2\pi},1) = M" /> を満たす。<InlineMath math="P(t) = \Phi(t)e^{-tB} = \mathrm{diag}(e^{-t},e^{\sin t})\,\mathrm{diag}(e^{t},1) = \mathrm{diag}(1,e^{\sin t})" /> で、これは周期 <InlineMath math="2\pi" /> の周期関数である。</p>
            </ContentBox>
            <p className="leading-relaxed">フロケの定理から、零解の安定性が、特性乗数で判定できます。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (特性乗数による安定性判定)">
                <p><InlineMath math="\dot x = A(t)x" /> の零解について、次が成り立つ。</p>
                <p>(1) すべての特性乗数が <InlineMath math="|\rho|<1" /> ならば、零解は漸近安定である。</p>
                <p>(2) ある特性乗数が <InlineMath math="|\rho|>1" /> ならば、零解は不安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>解は <InlineMath math="x(t) = P(t)e^{tB}x_0" /> と書ける。<InlineMath math="e^{TB} = M" /> の固有値は <InlineMath math="e^{T\mu}" />（<InlineMath math="\mu" /> は <InlineMath math="B" /> の固有値）なので、(1) のとき <InlineMath math="B" /> のすべての固有値の実部は負で、<InlineMath math="e^{tB}x_0\to0" /> である（Proposition 3.1-1）。<InlineMath math="P(t)" /> は周期的で有界なので、<InlineMath math="x(t)\to0" /> である。(2) のとき、<InlineMath math="B" /> の実部が正の固有値 <InlineMath math="\mu" /> と固有ベクトル <InlineMath math="v" /> に対し、複素解 <InlineMath math="P(t)e^{\mu t}v" /> は <InlineMath math="|P(t)e^{\mu t}v|\ge c\,e^{\mathrm{Re}\mu\,t}|v|\to\infty" /> となる（<InlineMath math="P(t)^{-1}" /> も有界なので）。この解の実部と虚部のどちらかは非有界な実解を与える。初期値を <InlineMath math="0" /> に近くとれる（定数倍できる）ので、零解は不安定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期軌道の変分方程式</h2>
            <p className="leading-relaxed">周期軌道 <InlineMath math="\gamma(t)" />（周期 <InlineMath math="T" />）の近くの解は、<InlineMath math="x = \gamma(t)+y" /> と書くと、<InlineMath math="y" /> は、変分方程式 <InlineMath math="\dot y = Df(\gamma(t))y" /> を、近似的に満たします。この係数は周期 <InlineMath math="T" /> で周期的です。まず、特性乗数の積の公式を示します。</p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (特性乗数の積)">
                <p>特性乗数の積は、次で与えられる。</p>
                <BlockMath math="\rho_1\cdots\rho_n = \det M = \exp\Bigl(\int_0^T\mathrm{tr}\,A(t)\,dt\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>リウヴィルの公式（3-5 微分方程式II の Proposition 2.3-1）により、<InlineMath math="\displaystyle \det\Phi(t) = \det\Phi(0)\exp\int_0^t\mathrm{tr}\,A(s)\,ds" /> である。<InlineMath math="t = T" /> を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">変分方程式のモノドロミー行列は、必ず固有値 <InlineMath math="1" /> をもち、残りの固有値はポアンカレ写像の微分の固有値になります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (モノドロミー行列とポアンカレ写像)">
                <p><InlineMath math="\gamma" /> を周期 <InlineMath math="T" /> の周期軌道、<InlineMath math="p = \gamma(0)" /> とし、<InlineMath math="M = D\varphi^T(p)" /> を変分方程式のモノドロミー行列とする。<InlineMath math="\Sigma" /> を <InlineMath math="p" /> での横断面、<InlineMath math="P" /> をポアンカレ写像とすると、次が成り立つ。</p>
                <p>(1) <InlineMath math="M f(p) = f(p)" />。すなわち <InlineMath math="1" /> は <InlineMath math="M" /> の固有値である。</p>
                <p>(2) <InlineMath math="M" /> の固有値は、<InlineMath math="1" /> と <InlineMath math="DP(p)" /> の固有値の合わせた <InlineMath math="n" /> 個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 恒等式 <InlineMath math="\varphi^t(\varphi^s(x)) = \varphi^{t+s}(x)" /> を <InlineMath math="s" /> で微分して <InlineMath math="s = 0" /> とすると、<InlineMath math="D\varphi^t(x)f(x) = f(\varphi^t(x))" /> を得る。<InlineMath math="x = p,\ t = T" /> を代入すれば、<InlineMath math="Mf(p) = f(p)" /> である。</p>
                <p>(2) <InlineMath math="P(x) = \varphi^{\tau(x)}(x)" /> を <InlineMath math="p" /> で微分する。<InlineMath math="v\in T_p\Sigma" /> に対し、<InlineMath math="DP(p)v = M v+(D\tau(p)v)\,f(\varphi^T(p)) = Mv+(D\tau(p)v)f(p)" /> である。<InlineMath math="\mathbb{R}^n = \mathbb{R}f(p)\oplus T_p\Sigma" /> の分解で、<InlineMath math="M" /> は <InlineMath math="f(p)" /> を固定し、<InlineMath math="T_p\Sigma" /> の元を <InlineMath math="\mathbb{R}f(p)" /> 方向の成分と <InlineMath math="DP(p)v" /> の和に写すので、<InlineMath math="M = \begin{pmatrix}1&*\\0&DP(p)\end{pmatrix}" /> の形のブロック三角行列である。固有値は、対角ブロックの固有値の和集合になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">リミットサイクルのモノドロミー行列を、具体的に計算します。</p>

            <ContentBox type="example" title="Example 6.2-3 (リミットサイクルのモノドロミー行列)">
                <p><InlineMath math="\dot r = r(1-r^2),\ \dot\theta = 1" /> の周期軌道 <InlineMath math="r = 1" />（周期 <InlineMath math="2\pi" />）で、<InlineMath math="(r,\theta)" /> に関する変分方程式は、<InlineMath math="\dot{\delta r} = (1-3r^2)\delta r = -2\delta r,\ \dot{\delta\theta} = 0" /> である。モノドロミー行列は <InlineMath math="\mathrm{diag}(e^{-4\pi},1)" /> で、固有値は <InlineMath math="1" /> と <InlineMath math="e^{-4\pi}" /> である。後者は、Example 6.1-2 の <InlineMath math="P'(1) = e^{-4\pi}" /> と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">この結果の使い方を整理します。</p>

            <ContentBox type="remark" title="特性乗数の計算と周期軌道の安定性判定">
                <p>周期軌道の安定性は、ポアンカレ写像の微分の固有値で決まりますが、ポアンカレ写像は、一般には閉じた形で求められません。Theorem 6.2-2 により、同じ固有値を、変分方程式を数値的に積分して、モノドロミー行列から求めることができます。固有値 <InlineMath math="1" /> は、軌道に沿った方向の自明な乗数で、常に現れます。また、Proposition 6.2-2 の積の公式から、平面上の系では、残りの1つの乗数が <InlineMath math="\displaystyle \exp\int_0^T\mathrm{div}f(\gamma(t))\,dt" /> と書けるので、閉じた形で計算できます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>周期係数の線形系の基本行列は、<InlineMath math="\Phi(t) = P(t)e^{tB}" /> と分解でき、零解の安定性は特性乗数で決まる（Theorem 6.2-1、Corollary 6.2-1）。</li>
                    <li>特性乗数の積は、トレースの積分の指数関数である（Proposition 6.2-2）。</li>
                    <li>周期軌道の変分方程式のモノドロミー行列は、固有値 <InlineMath math="1" /> と、ポアンカレ写像の微分の固有値をもつ（Theorem 6.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
