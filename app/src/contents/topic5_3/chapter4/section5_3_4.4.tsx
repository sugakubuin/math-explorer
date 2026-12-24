import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigElastica } from '../figures/Figures';

export default function BucklingElastica() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">細長い柱の両端に、軸方向の圧縮荷重をかけると、荷重が小さいうちは柱はまっすぐなままですが、ある臨界値を超えると、突然横に曲がります。これを<b>座屈</b>（ざくつ）といい、オイラーが 18 世紀に解析した、最も古い分岐の例です。この節では、座屈の方程式（エラスティカ）を導き、前節までの分岐理論（Theorem 4.1-1、Theorem 4.3-2）を適用して、座屈荷重と分岐の向きを求め、さらに、方程式を厳密に解いて、解の全体を決定します。</p>

            <p className="leading-relaxed">長さ 1 の細い柱を考えます。弧長 <InlineMath math="s \in [0, 1]" /> で柱上の点を表し、柱の接線が、荷重の方向（<InlineMath math="x" /> 軸）となす角を <InlineMath math="\theta(s)" /> とします。柱の曲げの弾性エネルギーは <InlineMath math="\displaystyle \tfrac12\int_0^1\theta'^2\,ds" />（曲げ剛性を 1 に正規化）で、荷重 <InlineMath math="\lambda" /> のする仕事は、両端の距離の縮み <InlineMath math="\displaystyle \int_0^1(1 - \cos\theta)\,ds" /> に <InlineMath math="\lambda" /> をかけたものです。全エネルギーは、次の汎関数になります。</p>

            <BlockMath math="J_\lambda(\theta) = \frac12\int_0^1\theta'^2\,ds - \lambda\int_0^1(1 - \cos\theta)\,ds" />

            <p className="leading-relaxed">釣り合いの状態は、<InlineMath math="J_\lambda" /> の臨界点で、その方程式（オイラー＝ラグランジュ方程式）は次の形になります。両端が自由に回転できる（ピン支持）ので、曲げモーメント <InlineMath math="\theta'" /> が両端で 0 になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エラスティカの方程式</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (エラスティカ)">
                <p><InlineMath math="\lambda > 0" /> とする。次の境界値問題の解 <InlineMath math="\theta \in C^2[0, 1]" /> を、荷重 <InlineMath math="\lambda" /> の<b>エラスティカ</b>（弾性曲線）という。</p>
                <BlockMath math="\theta'' + \lambda\sin\theta = 0 \quad (0 < s < 1), \qquad \theta'(0) = \theta'(1) = 0" />
                <p>柱の形は、<InlineMath math="\displaystyle x(s) = \int_0^s\cos\theta" />、<InlineMath math="\displaystyle y(s) = \int_0^s\sin\theta" /> で与えられる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (まっすぐな柱と線形化)">
                <p><InlineMath math="\theta \equiv 0" /> は、すべての <InlineMath math="\lambda" /> について解で、まっすぐな柱を表す（<InlineMath math="\theta \equiv \pi" /> も解で、向きが反転しただけである）。<InlineMath math="F(\lambda, \theta) = \theta'' + \lambda\sin\theta" /> の <InlineMath math="\theta = 0" /> での線形化は、<InlineMath math="F_\theta(\lambda, 0)v = v'' + \lambda v" />（<InlineMath math="v'(0) = v'(1) = 0" />）である。この作用素が全単射でないのは、ノイマン境界条件の固有値問題 <InlineMath math="-v'' = \lambda v" /> の固有値 <InlineMath math="\lambda = k^2\pi^2" />（<InlineMath math="k = 0, 1, 2, \ldots" />）のときで、固有関数は <InlineMath math="\cos k\pi s" /> である。<InlineMath math="\lambda > 0" /> では、<InlineMath math="\lambda_k = k^2\pi^2" />（<InlineMath math="k = 1, 2, \ldots" />）が分岐の候補である。</p>
            </ContentBox>

            <p className="leading-relaxed">最小の候補 <InlineMath math="\lambda_1 = \pi^2" /> より小さい荷重では、まっすぐな状態以外の釣り合いはありません。これがオイラーの座屈荷重 <InlineMath math="\pi^2" />（元の単位では <InlineMath math="\pi^2EI/L^2" />）の意味です。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (オイラーの座屈荷重)">
                <p><InlineMath math="0 < \lambda \le \pi^2" /> のとき、エラスティカは、定数 <InlineMath math="\theta \equiv j\pi" />（<InlineMath math="j \in \mathbb{Z}" />、まっすぐな状態）だけである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta" /> をエラスティカとし、<InlineMath math="\psi = \theta'" /> とおく。方程式を微分して、<InlineMath math="\psi'' + \lambda\cos\theta\,\psi = 0" />、<InlineMath math="\psi(0) = \psi(1) = 0" /> である。<InlineMath math="\psi" /> をかけて積分し、部分積分すると、<InlineMath math="\displaystyle \int_0^1\psi'^2 = \lambda\int_0^1\cos\theta\,\psi^2" /> である。一方、ディリクレ境界条件のポアンカレの不等式（最良の定数は <InlineMath math="\pi^2" />、5-2 偏微分方程式 の §1.7）から、<InlineMath math="\int\psi'^2 \ge \pi^2\int\psi^2" /> である。<InlineMath math="\psi \not\equiv 0" /> とすると、</p>
                <BlockMath math="\pi^2\int_0^1\psi^2 \le \int_0^1\psi'^2 = \lambda\int_0^1\cos\theta\,\psi^2 \le \lambda\int_0^1\psi^2 \le \pi^2\int_0^1\psi^2" />
                <p>なので、すべて等号で、<InlineMath math="\int(1 - \cos\theta)\psi^2 = 0" />（<InlineMath math="\lambda > 0" /> を使った）である。<InlineMath math="(1 - \cos\theta)\psi^2 \ge 0" /> は連続なので、恒等的に 0 で、<InlineMath math="\psi(s) \neq 0" /> の点で <InlineMath math="\cos\theta = 1" />、すなわち <InlineMath math="\theta \in 2\pi\mathbb{Z}" /> となる。<InlineMath math="\psi = \theta' \neq 0" /> となる開区間では、<InlineMath math="\theta" /> が単調で <InlineMath math="2\pi\mathbb{Z}" /> の値しかとれないので矛盾する。よって <InlineMath math="\psi \equiv 0" /> で、<InlineMath math="\theta" /> は定数 <InlineMath math="c" /> で、<InlineMath math="\lambda\sin c = 0" /> から <InlineMath math="c \in \pi\mathbb{Z}" /> である。<InlineMath math="c = j\pi" /> は、柱がまっすぐで、<InlineMath math="j" /> が奇数なら向きが反転した状態である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">候補 <InlineMath math="\lambda_k" /> から、実際に枝が出ることは、クランドール＝ラビノヴィッツの定理から従います。分岐の向きは、Theorem 4.3-2 で決まります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (座屈の分岐)">
                <p><InlineMath math="X = \{\theta \in C^2[0, 1] : \theta'(0) = \theta'(1) = 0\}" />、<InlineMath math="Y = C[0, 1]" />、<InlineMath math="F(\lambda, \theta) = \theta'' + \lambda\sin\theta" /> とする。各 <InlineMath math="k \ge 1" /> について、<InlineMath math="(k^2\pi^2, 0)" /> は <InlineMath math="F" /> の分岐点で、<InlineMath math="s" /> が小さいとき、分岐曲線は</p>
                <BlockMath math="\theta(s) = s\cos k\pi s + o(s), \qquad \lambda(s) = k^2\pi^2\Bigl(1 + \frac{s^2}{8}\Bigr) + o(s^2)" />
                <p>で与えられる。<InlineMath math="(k^2\pi^2, 0)" /> の近くの零点は、この曲線とまっすぐな状態だけである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda_0 = k^2\pi^2" />、<InlineMath math="L = d^2/ds^2 + \lambda_0" /> とおく。<InlineMath math="N(L) = \operatorname{span}\{x_0\}" />、<InlineMath math="x_0 = \cos k\pi s" />（1 次元）である。<InlineMath math="R(L)" /> を求める。<InlineMath math="Lv = h" /> の解は、定数変化法により、<InlineMath math="\displaystyle v(s) = \dfrac1{k\pi}\int_0^s\sin(k\pi(s - t))h(t)\,dt + A\cos k\pi s + B\sin k\pi s" /> で、<InlineMath math="v'(0) = 0" /> から <InlineMath math="B = 0" /> である。<InlineMath math="\displaystyle v'(1) = \int_0^1\cos(k\pi(1 - t))h(t)\,dt = (-1)^k\int_0^1h\cos k\pi t\,dt" /> が 0 になる条件が、可解条件で、<InlineMath math="\displaystyle R(L) = \{h : \int_0^1h\cos k\pi t\,dt = 0\}" />（閉部分空間で、余次元 1）である。</p>
                <p><InlineMath math="F_{\lambda\theta}(\lambda_0, 0)x_0 = x_0 = \cos k\pi s" /> で、<InlineMath math="\displaystyle \int_0^1\cos^2k\pi s\,ds = \tfrac12 \neq 0" /> なので、<InlineMath math="x_0 \notin R(L)" /> である。Theorem 4.1-1 の 3 つの仮定が成り立ち、分岐曲線が存在する。</p>
                <p>展開は、Theorem 4.3-2 から、<InlineMath math="\displaystyle \ell(h) = 2\int_0^1h\cos k\pi s\,ds" />（<InlineMath math="\ker\ell = R(L)" />、<InlineMath math="\ell(x_0) = 1" />）として、<InlineMath math="a = \ell(x_0) = 1" />、<InlineMath math="F_{\theta\theta}(\lambda, 0) = -\lambda\sin 0 = 0" /> なので <InlineMath math="b_2 = 0" />、<InlineMath math="w_2 = 0" /> である。<InlineMath math="F_{\theta\theta\theta}(\lambda_0, 0)[v, v, v] = -\lambda_0v^3" /> なので、<InlineMath math="b_3 = \tfrac16\ell(-k^2\pi^2\cos^3k\pi s) = -\tfrac{k^2\pi^2}6\cdot2\cdot\tfrac38 = -\tfrac{k^2\pi^2}8" /> である。よって <InlineMath math="\lambda(s) = \lambda_0 - (b_3/a)s^2 + o(s^2) = k^2\pi^2(1 + s^2/8) + o(s^2)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エラスティカの厳密解</h2>

            <p className="leading-relaxed">ここまでは、分岐点の近くの局所的な様子でした。エラスティカの方程式は、振り子の方程式と同じなので、厳密に解けて、解の全体がわかります。そのために、<b>第 1 種・第 2 種の完全楕円積分</b>（だえんせきぶん）を使います。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (完全楕円積分)">
                <p><InlineMath math="0 \le \kappa < 1" /> に対して、次で定まる <InlineMath math="K(\kappa)" />、<InlineMath math="E(\kappa)" /> を、それぞれ第 1 種、第 2 種の<b>完全楕円積分</b>という。</p>
                <BlockMath math="\begin{aligned} K(\kappa) &= \int_0^{\pi/2}\frac{d\varphi}{\sqrt{1 - \kappa^2\sin^2\varphi}}, \\ E(\kappa) &= \int_0^{\pi/2}\sqrt{1 - \kappa^2\sin^2\varphi}\,d\varphi \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (楕円積分の値)">
                <p><InlineMath math="\kappa = 0" /> では、<InlineMath math="K(0) = E(0) = \pi/2" /> である。<InlineMath math="\kappa = \sin(\pi/4) = 1/\sqrt2 \approx 0.7071" /> では、数値積分により <InlineMath math="K \approx 1.8541" />、<InlineMath math="E \approx 1.3506" /> である。<InlineMath math="\kappa \to 1" /> で、<InlineMath math="K(\kappa) \to \infty" />（<InlineMath math="1 - \kappa^2\sin^2\varphi" /> が <InlineMath math="\varphi = \pi/2" /> で 0 に近づくため）で、<InlineMath math="E(\kappa) \to 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この積分を使って、エラスティカの解の全体を決定します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (エラスティカの全解)">
                <p><InlineMath math="\lambda > 0" /> とし、<InlineMath math="\|\theta\|_\infty < \pi" /> を満たす、<InlineMath math="\theta \not\equiv 0" /> のエラスティカ <InlineMath math="\theta" /> を考える。<InlineMath math="\theta_0 = \theta(0)" />、<InlineMath math="\kappa = \sin(|\theta_0|/2)" /> とおく。このとき、<InlineMath math="\theta_0 \in (-\pi, \pi) \setminus \{0\}" /> で、ある整数 <InlineMath math="k \ge 1" /> について</p>
                <BlockMath math="\lambda = 4k^2K(\kappa)^2" />
                <p>が成り立つ。逆に、<InlineMath math="\theta_0 \in (-\pi, \pi) \setminus \{0\}" /> と <InlineMath math="k \ge 1" /> から、この <InlineMath math="\lambda" /> に対して、<InlineMath math="\theta(0) = \theta_0" /> のエラスティカがただ 1 つ定まる。<InlineMath math="k" /> は <InlineMath math="\theta" /> の零点の個数に等しい。特に、<InlineMath math="k = 1" /> の解では、<InlineMath math="\theta(1) = -\theta_0" /> で、柱の最大のたわみと、荷重方向の縮みは、次で与えられる。</p>
                <BlockMath math="y_{\max} = \frac{\kappa}{K(\kappa)}, \qquad 1 - x(1) = 2\Bigl(1 - \frac{E(\kappa)}{K(\kappa)}\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta \not\equiv 0" /> なら <InlineMath math="\theta_0 \neq 0" />（<InlineMath math="\theta_0 = 0" /> では初期値問題の一意性から <InlineMath math="\theta \equiv 0" />）で、<InlineMath math="\theta \mapsto -\theta" /> の対称性から <InlineMath math="\theta_0 > 0" /> としてよい。方程式に <InlineMath math="\theta'" /> をかけて積分すると、<InlineMath math="\tfrac12\theta'^2 = \lambda(\cos\theta - \cos\theta_0)" /> である。<InlineMath math="|\theta| < \pi" /> では <InlineMath math="\theta' = 0" /> となるのは <InlineMath math="\theta = \pm\theta_0" /> のときだけで、解は <InlineMath math="\theta_0" /> と <InlineMath math="-\theta_0" /> の間を往復する。</p>
                <p><InlineMath math="\theta_0" /> から <InlineMath math="0" /> に至る時間を求める。<InlineMath math="\sin(\theta/2) = \kappa\sin\varphi" /> とおくと、<InlineMath math="\cos\theta - \cos\theta_0 = 2(\kappa^2 - \sin^2(\theta/2)) = 2\kappa^2\cos^2\varphi" />、<InlineMath math="d\theta = 2\kappa\cos\varphi\,d\varphi/\sqrt{1 - \kappa^2\sin^2\varphi}" /> で、<InlineMath math="\varphi" /> は <InlineMath math="\pi/2" />（<InlineMath math="\theta = \theta_0" />）から <InlineMath math="0" />（<InlineMath math="\theta = 0" />）まで動く。したがって、<InlineMath math="ds = -d\theta/\sqrt{2\lambda(\cos\theta - \cos\theta_0)} = -d\varphi/(\sqrt\lambda\sqrt{1 - \kappa^2\sin^2\varphi})" /> で、<InlineMath math="\theta_0" /> から <InlineMath math="0" /> に至る時間は <InlineMath math="K(\kappa)/\sqrt\lambda" /> である。よって、<InlineMath math="\theta'" /> が 0 になる時刻（<InlineMath math="\theta = \pm\theta_0" /> の時刻）は、<InlineMath math="s = 2jK/\sqrt\lambda" />（<InlineMath math="j = 0, 1, 2, \ldots" />）である。</p>
                <p><InlineMath math="\theta'(1) = 0" /> なので、ある <InlineMath math="k \ge 1" /> について <InlineMath math="1 = 2kK/\sqrt\lambda" />、すなわち <InlineMath math="\lambda = 4k^2K(\kappa)^2" /> である。逆に、この <InlineMath math="\lambda" /> では、<InlineMath math="\theta(0) = \theta_0" />、<InlineMath math="\theta'(0) = 0" /> の解が <InlineMath math="\theta'(1) = 0" /> を満たす。<InlineMath math="\theta" /> は <InlineMath math="k" /> 個の半周期を通り、各半周期で 1 回 0 を横切るので、零点は <InlineMath math="k" /> 個である。</p>
                <p><InlineMath math="k = 1" /> では、<InlineMath math="s \in [0, 1/2]" /> で <InlineMath math="\theta" /> は <InlineMath math="\theta_0" /> から <InlineMath math="0" /> に減り、<InlineMath math="s = 1/2" /> で <InlineMath math="\theta = 0" />、<InlineMath math="\theta'(1/2) = -\sqrt{2\lambda(1 - \cos\theta_0)} = -2\kappa\sqrt\lambda" /> である。<InlineMath math="\theta(1) = -\theta_0" /> である。<InlineMath math="y(s)" /> は <InlineMath math="s = 1/2" /> で最大で、<InlineMath math="\displaystyle y(1/2) = \int_0^{1/2}\sin\theta\,ds = -\bigl(\theta'(1/2) - \theta'(0)\bigr)/\lambda = 2\kappa/\sqrt\lambda = \kappa/K" />（<InlineMath math="\sqrt\lambda = 2K" />）である。縮みは、<InlineMath math="\displaystyle 1 - x(1) = \int_0^1(1 - \cos\theta)\,ds = 2\int_0^{1/2}2\sin^2(\theta/2)\,ds" /> で、上の置換から、<InlineMath math="\displaystyle \int_0^{1/2}\sin^2(\theta/2)\,ds = \dfrac1{\sqrt\lambda}\int_0^{\pi/2}\dfrac{\kappa^2\sin^2\varphi}{\sqrt{1 - \kappa^2\sin^2\varphi}}\,d\varphi = \dfrac{K - E}{2K}" /> なので、<InlineMath math="1 - x(1) = 4\cdot\dfrac{K - E}{2K} = 2(1 - E/K)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の公式で、<InlineMath math="k = 1" />（最初のモード）の数値を計算します。</p>

            <ContentBox type="example" title="Example 4.4-3 (最初のモードの数値)">
                <p><InlineMath math="\lambda = 4K(\kappa)^2" /> を、座屈荷重 <InlineMath math="\pi^2" /> で割った比と、たわみ、縮みの値を、端点の傾き <InlineMath math="\theta_0" /> ごとに示す。<InlineMath math="\theta_0 \to 0" /> で <InlineMath math="K \to \pi/2" /> なので <InlineMath math="\lambda \to \pi^2" /> である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\theta_0 = 0.5" />: <InlineMath math="\lambda/\pi^2 = 1.032" />、<InlineMath math="y_{\max} = 0.155" />、縮み <InlineMath math="0.0617" />。</li>
                    <li><InlineMath math="\theta_0 = 1.0" />: <InlineMath math="\lambda/\pi^2 = 1.137" />、<InlineMath math="y_{\max} = 0.286" />、縮み <InlineMath math="0.237" />。</li>
                    <li><InlineMath math="\theta_0 = \pi/2" />（端点で <InlineMath math="90" /> 度）: <InlineMath math="\lambda/\pi^2 = 1.393" />、<InlineMath math="y_{\max} = 0.381" />、縮み <InlineMath math="0.543" />。</li>
                    <li><InlineMath math="\theta_0 = 2.0" />: <InlineMath math="\lambda/\pi^2 = 1.766" />、<InlineMath math="y_{\max} = 0.403" />、縮み <InlineMath math="0.815" />。</li>
                    <li><InlineMath math="\theta_0 = 3.0" />: <InlineMath math="\lambda/\pi^2 = 6.611" />、<InlineMath math="y_{\max} = 0.247" />、縮み <InlineMath math="1.500" />。</li>
                </ul>
                <p>小さい <InlineMath math="\theta_0" /> では、Theorem 4.4-1 の展開 <InlineMath math="\lambda/\pi^2 \approx 1 + \theta_0^2/8" /> とよく合う（<InlineMath math="\theta_0 = 0.5" /> で <InlineMath math="1.0313" />、<InlineMath math="\theta_0 = 1" /> で <InlineMath math="1.125" />）。<InlineMath math="\theta_0 = \pi/2" /> の数値は、<InlineMath math="\theta_0 = \pi/2" /> の初期値問題（<InlineMath math="\theta(0) = \pi/2" />、<InlineMath math="\theta'(0) = 0" />、<InlineMath math="\lambda = 13.7504" />）を数値積分した結果と一致し、<InlineMath math="\theta(1) = -1.5708" />、<InlineMath math="\theta'(1) = 0" />、<InlineMath math="x(1) = 0.4569" />、<InlineMath math="y(1/2) = 0.3814" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>最初のモード（<InlineMath math="k = 1" />）のエラスティカの形。端点の傾き <InlineMath math="\theta_0 = 0.5,\ 1,\ \pi/2,\ 2" /> に対応する、荷重 <InlineMath math="\lambda/\pi^2 = 1.032,\ 1.137,\ 1.393,\ 1.766" /> の曲線。</>}>
                <FigElastica />
            </Figure>

            <ContentBox type="remark" title="荷重と変位の関係">
                <p>分岐の向きが正（<InlineMath math="\lambda(s) > \lambda_0" />）であることは、座屈後に、荷重をさらに増やさないと、曲がりが進行しないことを意味します。Example 4.4-3 でも、<InlineMath math="\lambda/\pi^2" /> は <InlineMath math="\theta_0" /> とともに単調に増えます。この性質を、<b>超臨界</b>（ちょうりんかい）な分岐といい、柱の座屈が、荷重が少し臨界値を超えただけでは、急激な破壊につながらないことの数学的な理由です。</p>
                <p>ただし、<InlineMath math="\theta_0 \to \pi" /> では <InlineMath math="\lambda \to \infty" /> で、Theorem 4.2-1 の「枝が有界でない」という結論を、具体的に確かめることができます。さらに、曲がりが大きい状態では、柱の端がくっつく自己接触が起こるので、モデルが物理的に意味をもつ範囲は限られます。</p>
                <p>荷重 <InlineMath math="\lambda" /> を <InlineMath math="k^2\pi^2" /> に近づけると、モード <InlineMath math="k \ge 2" /> の枝も出ますが、これらは、柱が途中で外から支えられていないと、実現しません。高次のモードの枝が実際に観察されにくいことは、安定性の解析で説明されますが、ここでは扱いません。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、座屈という身近な現象が、分岐の局所理論と厳密解の両面から理解できました。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>座屈の方程式（エラスティカ）<InlineMath math="\theta'' + \lambda\sin\theta = 0" />、<InlineMath math="\theta'(0) = \theta'(1) = 0" /> は、全エネルギー <InlineMath math="J_\lambda" /> の臨界点である（Definition 4.4-1）。</li>
                    <li><InlineMath math="\lambda \le \pi^2" /> では、まっすぐな状態だけで、<InlineMath math="\pi^2" /> がオイラーの座屈荷重である（Proposition 4.4-1）。</li>
                    <li>各 <InlineMath math="\lambda_k = k^2\pi^2" /> から枝が出て、<InlineMath math="\lambda(s) = k^2\pi^2(1 + s^2/8) + o(s^2)" />、すなわち荷重が増える向き（超臨界）である（Theorem 4.4-1）。</li>
                    <li>厳密解は、楕円積分で書ける。<InlineMath math="\lambda = 4k^2K(\kappa)^2" />、<InlineMath math="\kappa = \sin(|\theta_0|/2)" /> で、<InlineMath math="k = 1" /> のたわみは <InlineMath math="\kappa/K" />、縮みは <InlineMath math="2(1 - E/K)" /> である（Theorem 4.4-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
