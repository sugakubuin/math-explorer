import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaplaceEquationSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                定常状態の温度分布や静電ポテンシャルは、ラプラス方程式 <InlineMath math="u_{xx} + u_{yy} = 0" /> を満たします。この節では、上半平面 <InlineMath math="y > 0" /> で境界値 <InlineMath math="u(x, 0) = f(x)" /> を与えるディリクレ問題を、<InlineMath math="x" /> 方向のフーリエ変換で解きます。解はポアソン核との畳み込みで表され、複素解析とも深く結びついています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアソン核による解の表示</h2>

            <p className="leading-relaxed">
                熱方程式や波動方程式と違い、ラプラス方程式では <InlineMath math="y" /> 方向の条件は境界値の1つだけです。足りない条件は、解の有界性で補います。
            </p>

            <ContentBox type="example" title="Example 8.3-1 (ポアソン核の形式的な導出)">
                <p><InlineMath math="u_{xx} + u_{yy} = 0" />（<InlineMath math="y > 0" />）、<InlineMath math="u(x, 0) = f(x)" /> を <InlineMath math="x" /> についてフーリエ変換すると</p>
                <BlockMath math="\hat{u}_{yy} = \xi^2\hat{u}" />
                <p>となり、一般解は <InlineMath math="A(\xi)e^{|\xi|y} + B(\xi)e^{-|\xi|y}" /> である。<InlineMath math="y \to \infty" /> で有界な解を選ぶと <InlineMath math="\hat{u}(\xi, y) = \hat{f}(\xi)e^{-|\xi|y}" /> となる。<InlineMath math="P_1(x) = \frac{1}{\pi(1 + x^2)}" /> の変換は <InlineMath math="e^{-|\xi|}" /> であり（<InlineMath math="e^{-|x|}" /> の変換 <InlineMath math="\frac{2}{1 + \xi^2}" /> に反転公式を使う）、スケーリングから</p>
                <BlockMath math="P_y(x) = \frac{y}{\pi(x^2 + y^2)}, \qquad \widehat{P_y}(\xi) = e^{-y|\xi|}" />
                <p>である。畳み込み定理から <InlineMath math="u = P_y * f" /> が得られる。<InlineMath math="P_y" /> を上半平面の<b>ポアソン核</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ポアソン核との畳み込みが、実際に境界値問題の解になることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (ポアソン積分)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}" /> 上の有界可測関数とし、<InlineMath math="y > 0" /> で</p>
                <BlockMath math="u(x, y) = \frac{1}{\pi}\int_{\mathbb{R}}\frac{y\,f(t)}{(x - t)^2 + y^2}\,dt" />
                <p>とおく。</p>
                <p>(1) <InlineMath math="u" /> は上半平面で調和である。</p>
                <p>(2) <InlineMath math="|u(x, y)| \le \sup|f|" /> である。</p>
                <p>(3) <InlineMath math="f" /> が点 <InlineMath math="x_0" /> で連続ならば、<InlineMath math="(x, y) \to (x_0, 0)" />（<InlineMath math="y > 0" />）で <InlineMath math="u(x, y) \to f(x_0)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="z = x + iy" /> とすると <InlineMath math="\frac{1}{z - t} = \frac{(x - t) - iy}{(x - t)^2 + y^2}" /> なので</p>
                <BlockMath math="P_y(x - t) = \mathrm{Im}\Big(-\frac{1}{\pi(z - t)}\Big)" />
                <p>であり、正則関数の虚部として <InlineMath math="(x, y)" /> について調和である（3-2 複素解析I）。<InlineMath math="|x| \le A" />、<InlineMath math="y_1 \le y \le y_2" />（<InlineMath math="y_1 > 0" />）では <InlineMath math="|z - t| \ge \max(y_1, |t| - A)" /> なので、<InlineMath math="P_y(x - t)" /> とその2階までの偏導関数は <InlineMath math="C/(1 + t^2)" /> で抑えられる。これに <InlineMath math="\sup|f|" /> を掛けたものは可積分なので、優収束定理により積分記号下で微分でき、<InlineMath math="\Delta u = \int\Delta P_y(x - t)f(t)\,dt = 0" /> である。</p>
                <p>(2) <InlineMath math="P_y > 0" />、<InlineMath math="\int P_y = 1" /> による。</p>
                <p>(3) <InlineMath math="|f| \le M" /> とし、<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="|t - x_0| < \delta" /> で <InlineMath math="|f(t) - f(x_0)| < \varepsilon" /> となる <InlineMath math="\delta" /> をとる。<InlineMath math="u(x, y) - f(x_0) = \int P_y(x - t)(f(t) - f(x_0))\,dt" /> を <InlineMath math="|t - x_0| < \delta" /> の部分（近く）とそれ以外（遠く）に分ける。近くの部分は <InlineMath math="\varepsilon" /> 以下である。<InlineMath math="|x - x_0| < \delta/2" /> のとき、遠くの部分では <InlineMath math="|x - t| \ge \delta/2" /> なので</p>
                <BlockMath math="\begin{aligned} |\text{遠く}| &\le 2M\int_{|s|\ge\delta/2}P_y(s)\,ds \\ &= 2M\Big(1 - \frac{2}{\pi}\arctan\frac{\delta}{2y}\Big) \end{aligned}" />
                <p>であり、これは <InlineMath math="y \to +0" /> で 0 に収束する。よって <InlineMath math="\limsup|u(x, y) - f(x_0)| \le \varepsilon" /> であり、<InlineMath math="\varepsilon" /> は任意なので主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                不連続な境界値では、解は不連続点で両側の値の平均に近づきます。
            </p>

            <ContentBox type="example" title="Example 8.3-2 (区間の指示関数を境界値とする解)">
                <p><InlineMath math="f = \mathbf{1}_{[-1,1]}" /> とすると、<InlineMath math="\int\frac{y\,dt}{(x - t)^2 + y^2} = \arctan\frac{t - x}{y}" /> から</p>
                <BlockMath math="u(x, y) = \frac{1}{\pi}\Big(\arctan\frac{1 - x}{y} + \arctan\frac{1 + x}{y}\Big)" />
                <p>である。<InlineMath math="|x| < 1" /> で <InlineMath math="y \to +0" /> とすると <InlineMath math="\frac{1}{\pi}(\frac{\pi}{2} + \frac{\pi}{2}) = 1" />、<InlineMath math="|x| > 1" /> では 0 に収束する。<InlineMath math="x = 1" /> では <InlineMath math="u(1, y) = \frac{1}{\pi}\arctan\frac{2}{y} \to \frac{1}{2}" /> であり、<InlineMath math="x = -1" /> でも同様である。幾何学的には、<InlineMath math="\pi u" /> は点 <InlineMath math="(x, y)" /> から線分 <InlineMath math="[-1, 1]" /> を見込む角に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ポアソン積分の形から、調和関数の値の意味が読み取れます。
            </p>

            <ContentBox type="remark" title="ポアソン核の意味">
                <p><InlineMath math="P_y > 0" />、<InlineMath math="\int P_y = 1" /> なので、上半平面の点 <InlineMath math="(x, y)" /> での調和関数の値は、境界値 <InlineMath math="f" /> を重み <InlineMath math="P_y(x - t)" /> で平均したものです。重みは <InlineMath math="t = x" /> を中心とする幅 <InlineMath math="y" /> 程度の山なので、境界に近い点では近くの境界値だけが効き、境界から遠い点ほど広い範囲の平均になります。円板上の調和関数がその中心で円周上の平均値をとる、平均値の性質の上半平面版です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複素解析との関係と一意性</h2>

            <p className="leading-relaxed">
                ポアソン核は正則関数の虚部でした（Theorem 8.3-1 の証明）。境界値がコンパクトな台を持つときは、解 <InlineMath math="u" /> 自体も正則関数の実部として表せます。
            </p>

            <ContentBox type="example" title="Example 8.3-3 (共役調和関数)">
                <p><InlineMath math="f" /> が有界でコンパクトな台を持つとき、<InlineMath math="F(z) = \frac{i}{\pi}\int\frac{f(t)}{z - t}\,dt" /> は上半平面で正則である（積分記号下で微分できる）。</p>
                <BlockMath math="\frac{i}{z - t} = \frac{y + i(x - t)}{(x - t)^2 + y^2}" />
                <p>なので <InlineMath math="\mathrm{Re}\,F = P_y * f = u" /> であり、<InlineMath math="v = \mathrm{Im}\,F" /> は <InlineMath math="u" /> の共役調和関数である。<InlineMath math="f = \mathbf{1}_{[-1,1]}" /> のとき</p>
                <BlockMath math="\begin{aligned} v(x, y) &= \frac{1}{\pi}\int_{-1}^{1}\frac{x - t}{(x - t)^2 + y^2}\,dt \\ &= \frac{1}{2\pi}\log\frac{(x + 1)^2 + y^2}{(x - 1)^2 + y^2} \end{aligned}" />
                <p>である。<InlineMath math="u" /> は有界だが、<InlineMath math="v" /> は <InlineMath math="z \to \pm 1" /> で対数的に発散する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ポアソン積分は有界な解でした。逆に、有界な解は境界値で一意に決まります。証明には調和関数の最大値原理（有界領域で調和で閉包で連続な関数は、最大値を境界でとる）を使います。これは、円板上で <InlineMath math="u = \mathrm{Re}\,F" /> と書き、<InlineMath math="|e^F| = e^u" /> に正則関数の最大値原理（3-2 複素解析I）を使えば得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (有界解の一意性)">
                <p><InlineMath math="u" /> は閉上半平面 <InlineMath math="y \ge 0" /> で連続、上半平面 <InlineMath math="y > 0" /> で調和かつ有界であり、<InlineMath math="u(x, 0) = 0" /> を満たすとする。このとき <InlineMath math="u" /> は恒等的に 0 である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|u| \le M" /> とする。<InlineMath math="h(z) = \log|z + i|" /> は <InlineMath math="\log(z + i)" /> の実部なので上半平面で調和であり、<InlineMath math="y \ge 0" /> では <InlineMath math="|z + i| \ge 1" /> より <InlineMath math="h \ge 0" /> である。点 <InlineMath math="z_0" />（<InlineMath math="y_0 > 0" />）と <InlineMath math="\varepsilon > 0" /> を固定し、<InlineMath math="R > |z_0| + 1" /> を <InlineMath math="\varepsilon\log(R - 1) > M" /> となるようにとる。半円板 <InlineMath math="D = \{|z| < R, y > 0\}" /> で <InlineMath math="w = u - \varepsilon h" /> を考えると、境界の実軸部分では <InlineMath math="w = -\varepsilon h \le 0" />、円弧部分では <InlineMath math="|z + i| \ge R - 1" /> より <InlineMath math="w \le M - \varepsilon\log(R - 1) < 0" /> である。最大値原理より <InlineMath math="w(z_0) \le 0" />、すなわち <InlineMath math="u(z_0) \le \varepsilon\log|z_0 + i|" /> である。<InlineMath math="\varepsilon \to 0" /> として <InlineMath math="u(z_0) \le 0" /> を得る。<InlineMath math="-u" /> に同じ議論を使えば <InlineMath math="u(z_0) \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                したがって、<InlineMath math="f" /> が有界連続ならば、ポアソン積分は閉上半平面で連続な有界解のうち唯一のものです。有界性の仮定は外せません。
            </p>

            <ContentBox type="example" title="Example 8.3-4 (有界性が必要な例)">
                <p><InlineMath math="u(x, y) = y" /> は <InlineMath math="u_{xx} + u_{yy} = 0" /> を満たし、境界値は <InlineMath math="u(x, 0) = 0" /> だが、恒等的に 0 ではない。境界値 0 のポアソン積分は 0 なので、有界性を仮定しないと解は一意でない。<InlineMath math="u = y" /> は <InlineMath math="y \to \infty" /> で有界でなく、Proposition 8.3-1 の仮定を満たさない。同様に <InlineMath math="u = \mathrm{Im}(z^n)" /> も境界値 0 の非有界な調和関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>上半平面のラプラス方程式をフーリエ変換すると <InlineMath math="\hat{u}_{yy} = \xi^2\hat{u}" /> となり、有界な解は <InlineMath math="\hat{f}e^{-|\xi|y}" />、すなわちポアソン積分 <InlineMath math="u = P_y * f" /> である。</li>
                    <li>ポアソン積分は調和で <InlineMath math="|u| \le \sup|f|" /> を満たし、<InlineMath math="f" /> の連続点で境界値に収束する。</li>
                    <li>ポアソン核は正則関数 <InlineMath math="-1/(\pi(z - t))" /> の虚部であり、解は正則関数の実部として表せる。</li>
                    <li>境界値 0 の有界調和関数は 0 であり（有界解の一意性）、有界性の仮定は外せない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
