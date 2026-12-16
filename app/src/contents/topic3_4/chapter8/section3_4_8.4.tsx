import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function LaplacePDESection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                空間方向のフーリエ変換は、全直線や上半平面のように空間が無限に広がった問題に向いています。有界区間や半無限区間の問題、時間とともに変わる境界条件を持つ問題では、時間方向のラプラス変換が有効です。時間について変換すると、偏微分方程式は空間変数についての常微分方程式の境界値問題になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界区間の熱方程式</h2>

            <p className="leading-relaxed">
                両端の温度を 0 に保った長さ 1 の棒の熱伝導を考えます。熱拡散率は 1 とします。
            </p>

            <ContentBox type="example" title="Example 8.4-1 (固有関数展開の形式的な導出)">
                <p>問題 <InlineMath math="u_t = u_{xx}" />（<InlineMath math="0 < x < 1" />、<InlineMath math="t > 0" />）、<InlineMath math="u(0, t) = u(1, t) = 0" />、<InlineMath math="u(x, 0) = f(x)" /> を考える。<InlineMath math="\displaystyle U(x, s) = \int_0^\infty u(x, t)e^{-st}dt" /> とおくと、微分法則（Proposition 6.2-1）から</p>
                <BlockMath math="U_{xx} - sU = -f, \qquad U(0, s) = U(1, s) = 0" />
                <p>となる。<InlineMath math="f" /> を正弦展開 <InlineMath math="f = \sum b_n\sin n\pi x" />（<InlineMath math="\displaystyle b_n = 2\int_0^1f(x)\sin n\pi x\,dx" />）し、<InlineMath math="U = \sum c_n(s)\sin n\pi x" /> とおくと、<InlineMath math="(\sin n\pi x)'' = -n^2\pi^2\sin n\pi x" /> から</p>
                <BlockMath math="c_n(s) = \frac{b_n}{s + n^2\pi^2}" />
                <p>である。<InlineMath math="\mathcal{L}[e^{-at}] = 1/(s + a)" /> なので、逆変換すると</p>
                <BlockMath math="u(x, t) = \sum_{n=1}^{\infty}b_ne^{-n^2\pi^2t}\sin n\pi x" />
                <p>を得る。各項は境界条件を満たし、<InlineMath math="n" /> 番目の正弦波は <InlineMath math="e^{-n^2\pi^2t}" /> の速さで減衰する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この級数が実際に解を与えることを、第2章のフーリエ級数の結果を使って示します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (固有関数展開による解)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, 1]" /> 上の連続で区分的 <InlineMath math="C^1" /> 級の関数とし、<InlineMath math="f(0) = f(1) = 0" /> とする。<InlineMath math="\displaystyle b_n = 2\int_0^1f(x)\sin n\pi x\,dx" /> とおくと、次が成り立つ。</p>
                <p>(1) <InlineMath math="\sum|b_n| < \infty" /> であり、級数 <InlineMath math="u(x, t) = \sum b_ne^{-n^2\pi^2t}\sin n\pi x" /> は <InlineMath math="[0, 1] \times [0, \infty)" /> で一様収束し、<InlineMath math="u" /> はそこで連続で <InlineMath math="u(x, 0) = f(x)" /> である。特に <InlineMath math="t \to +0" /> で <InlineMath math="u(\cdot, t) \to f" /> は一様である。</p>
                <p>(2) <InlineMath math="u" /> は <InlineMath math="t > 0" /> で <InlineMath math="C^\infty" /> 級であり、<InlineMath math="u_t = u_{xx}" /> と <InlineMath math="u(0, t) = u(1, t) = 0" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f" /> の奇関数延長（Definition 2.2-1）を <InlineMath math="F" /> とし、<InlineMath math="g(\theta) = F(\theta/\pi)" /> とおく。<InlineMath math="f(0) = f(1) = 0" /> なので <InlineMath math="g" /> は周期 <InlineMath math="2\pi" /> の連続関数で、区分的 <InlineMath math="C^1" /> 級である。<InlineMath math="g" /> は奇関数なので、<InlineMath math="n \ge 1" /> で <InlineMath math="c_{\pm n}(g) = \mp\frac{i}{2}b_n" /> であり</p>
                <BlockMath math="b_n = \frac{2}{\pi}\int_0^{\pi}g(\theta)\sin n\theta\,d\theta" />
                <p>は置換 <InlineMath math="\theta = \pi x" /> で上の <InlineMath math="b_n" /> に一致する。Theorem 2.3-2 より <InlineMath math="\sum|c_n(g)| < \infty" />、すなわち <InlineMath math="\sum|b_n| < \infty" /> であり、<InlineMath math="g(\theta) = \sum b_n\sin n\theta" /> が一様収束の意味で成り立つ。<InlineMath math="|b_ne^{-n^2\pi^2t}\sin n\pi x| \le |b_n|" /> なので、ワイエルシュトラスの M 判定法により級数は一様収束し、和は連続である。<InlineMath math="t = 0" /> での和は <InlineMath math="g(\pi x) = f(x)" /> である。</p>
                <p>(2) <InlineMath math="t \ge t_1 > 0" /> では、項を <InlineMath math="t" /> で <InlineMath math="j" /> 回、<InlineMath math="x" /> で <InlineMath math="k" /> 回微分したものは <InlineMath math="\displaystyle (\sup_n|b_n|)(n\pi)^{2j+k}e^{-n^2\pi^2t_1}" /> で抑えられ、これは <InlineMath math="n" /> について総和可能である。よって項別に何回でも微分でき、<InlineMath math="u" /> は <InlineMath math="C^\infty" /> 級である。各項は <InlineMath math="u_t = u_{xx}" /> を満たすので和も満たし、<InlineMath math="\sin 0 = \sin n\pi = 0" /> から境界条件も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な初期値で、係数と解の値を計算します。
            </p>

            <ContentBox type="example" title="Example 8.4-2 (放物線の初期値)">
                <p><InlineMath math="f(x) = x(1 - x)" /> は Theorem 8.4-1 の仮定を満たす。部分積分を2回行うと</p>
                <BlockMath math="b_n = 2\int_0^1x(1 - x)\sin n\pi x\,dx = \frac{4(1 - (-1)^n)}{n^3\pi^3}" />
                <p>なので、<InlineMath math="n" /> が奇数のとき <InlineMath math="b_n = \frac{8}{n^3\pi^3}" />、偶数のとき 0 である。中央 <InlineMath math="x = 1/2" />、<InlineMath math="t = 0.1" /> での値は、第1項で</p>
                <BlockMath math="\begin{aligned} u(\tfrac{1}{2}, 0.1) &\approx \frac{8}{\pi^3}e^{-0.1\pi^2} \\ &\approx 0.2580 \times 0.3727 \approx 0.0962 \end{aligned}" />
                <p>である。第2項（<InlineMath math="n = 3" />）の絶対値は <InlineMath math="\frac{8}{27\pi^3}e^{-0.9\pi^2} \approx 1.3 \times 10^{-6}" /> にすぎず、高次の項は急速に効かなくなる。初期値の中央の値 <InlineMath math="f(1/2) = 0.25" /> から、約 38% に下がっている。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>放物線の初期値。<InlineMath math="f(x)=x(1-x)" /> の解は時間とともに小さくなり、<InlineMath math="x=1/2" />、<InlineMath math="t=0.1" /> で <InlineMath math="u\approx0.0962" /> である（<InlineMath math="\kappa=1" />）。</>}>
                <Fig8_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半無限区間の熱方程式</h2>

            <p className="leading-relaxed">
                半無限の棒 <InlineMath math="x > 0" /> で、端 <InlineMath math="x = 0" /> の温度を時間とともに与える問題では、<InlineMath math="e^{-x\sqrt{s}}" /> の逆変換が必要になります。補誤差関数を <InlineMath math="\displaystyle \mathrm{erfc}(z) = 1 - \mathrm{erf}(z) = \frac{2}{\sqrt{\pi}}\int_z^\infty e^{-v^2}dv" /> とします。
            </p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (半無限熱核と誤差関数の変換)">
                <p><InlineMath math="x > 0" /> を固定し、<InlineMath math="k(x, t) = \frac{x}{2\sqrt{\pi t^3}}e^{-x^2/(4t)}" />（<InlineMath math="t > 0" />）とおく。<InlineMath math="s > 0" /> で次が成り立つ。</p>
                <BlockMath math="\mathcal{L}[k(x, \cdot)](s) = e^{-x\sqrt{s}}" />
                <BlockMath math="\mathcal{L}\Big[\mathrm{erfc}\frac{x}{2\sqrt{t}}\Big](s) = \frac{e^{-x\sqrt{s}}}{s}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>積分 <InlineMath math="I(a)" /> の計算</b>：<InlineMath math="a \ge 0" /> で <InlineMath math="\displaystyle I(a) = \int_0^\infty e^{-u^2 - a^2/u^2}du" /> とおく。<InlineMath math="I(0) = \sqrt{\pi}/2" /> であり、優収束定理（優関数 <InlineMath math="e^{-u^2}" />）から <InlineMath math="I" /> は <InlineMath math="a = 0" /> で連続である。<InlineMath math="a > 0" /> では積分記号下で微分でき、<InlineMath math="v = a/u" /> と置換すると</p>
                <BlockMath math="I'(a) = -\int_0^\infty\frac{2a}{u^2}e^{-u^2 - a^2/u^2}du = -2I(a)" />
                <p>となる。よって <InlineMath math="I(a) = Ce^{-2a}" /> であり、<InlineMath math="a \to +0" /> として <InlineMath math="I(a) = \frac{\sqrt{\pi}}{2}e^{-2a}" /> を得る。</p>
                <p><b>前半</b>：<InlineMath math="t = x^2/(4u^2)" /> と置換すると <InlineMath math="|dt| = \frac{x^2}{2u^3}du" />、<InlineMath math="t^{-3/2} = \frac{8u^3}{x^3}" /> なので、<InlineMath math="a = x\sqrt{s}/2" /> として</p>
                <BlockMath math="\int_0^\infty k(x, t)e^{-st}dt = \frac{2}{\sqrt{\pi}}I(a) = e^{-x\sqrt{s}}" />
                <p>である。</p>
                <p><b>後半</b>：<InlineMath math="\frac{d}{dt}\mathrm{erfc}\frac{x}{2\sqrt{t}} = -\frac{2}{\sqrt{\pi}}e^{-x^2/(4t)}\cdot\frac{d}{dt}\frac{x}{2\sqrt{t}} = k(x, t)" /> であり、<InlineMath math="t \to +0" /> で <InlineMath math="\mathrm{erfc}(x/(2\sqrt{t})) \to 0" /> なので、<InlineMath math="\displaystyle \mathrm{erfc}(x/(2\sqrt{t})) = \int_0^tk(x, \tau)\,d\tau" /> である。<InlineMath math="k(x, \cdot)" /> は有界連続なので、積分法則（Proposition 6.2-2）から主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この変換対を使うと、端の温度が任意に変化する問題が解けます。
            </p>

            <ContentBox type="example" title="Example 8.4-3 (端の温度を与えた半無限区間の問題)">
                <p><InlineMath math="u_t = u_{xx}" />（<InlineMath math="x > 0" />）、<InlineMath math="u(x, 0) = 0" />、<InlineMath math="u(0, t) = h(t)" /> で、<InlineMath math="x \to \infty" /> で <InlineMath math="u" /> が有界な解を求める。時間についてラプラス変換すると <InlineMath math="sU = U_{xx}" /> であり、一般解 <InlineMath math="Ae^{-x\sqrt{s}} + Be^{x\sqrt{s}}" /> のうち有界なものは <InlineMath math="B = 0" /> のものである。<InlineMath math="U(0, s) = H(s)" /> から</p>
                <BlockMath math="U(x, s) = H(s)e^{-x\sqrt{s}}" />
                <p>となる。Proposition 8.4-1 と畳み込み定理（Theorem 6.2-1）から</p>
                <BlockMath math="u(x, t) = \int_0^th(t - \tau)\frac{x\,e^{-x^2/(4\tau)}}{2\sqrt{\pi\tau^3}}\,d\tau" />
                <p>を得る。これは、各時刻の端の温度の影響を核 <InlineMath math="k" /> で重ね合わせたもの（デュアメルの原理）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-4 (端の温度を急に上げた場合)">
                <p>Example 8.4-3 で <InlineMath math="h" /> を単位ステップとすると <InlineMath math="H = 1/s" /> なので、Proposition 8.4-1 の後半から</p>
                <BlockMath math="u(x, t) = \mathrm{erfc}\frac{x}{2\sqrt{t}}" />
                <p>である。<InlineMath math="\mathrm{erfc}(z) = 1/2" /> となるのは <InlineMath math="z \approx 0.4769" /> なので、温度が <InlineMath math="1/2" /> になる深さは</p>
                <BlockMath math="x \approx 2 \times 0.4769\sqrt{t} \approx 0.954\sqrt{t}" />
                <p>である。熱が伝わる深さは時間の平方根に比例し、2倍の深さまで温めるには4倍の時間がかかる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                フーリエ変換とラプラス変換のどちらを使うかは、問題の形で決まります。
            </p>

            <ContentBox type="remark" title="ラプラス変換が向く問題">
                <p>空間方向のフーリエ変換は、空間が全直線に広がっていて、境界条件がない問題に向いています。時間方向のラプラス変換は、初期値を微分法則で自然に取り込み、空間方向の常微分方程式の境界値問題を残します。そのため、半無限区間や有界区間の問題、時間に依存する境界条件 <InlineMath math="u(0, t) = h(t)" /> を持つ問題に向いています。境界値の時間変化は、Example 8.4-3 のように変換後には単なる係数 <InlineMath math="H(s)" /> として扱えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ラプラス変換による初期値問題」について見てきました。最後に、要点をまとめておきます。
            </p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>時間方向のラプラス変換で、熱方程式は <InlineMath math="U_{xx} - sU = -f" /> という空間の常微分方程式になる。</li>
                    <li>有界区間では、解は固有関数展開 <InlineMath math="\sum b_ne^{-n^2\pi^2t}\sin n\pi x" /> であり、<InlineMath math="f" /> が連続で区分的 <InlineMath math="C^1" /> 級なら厳密な解を与える。</li>
                    <li><InlineMath math="e^{-x\sqrt{s}}" /> は半無限熱核の変換であり、<InlineMath math="e^{-x\sqrt{s}}/s" /> は <InlineMath math="\mathrm{erfc}(x/(2\sqrt{t}))" /> の変換である。</li>
                    <li>端の温度 <InlineMath math="h(t)" /> を与えた半無限区間の解は、<InlineMath math="h" /> と半無限熱核の畳み込みである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
