import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BesselEquationsAndFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                円板や円柱のように円対称な領域でラプラス方程式や波動方程式を変数分離すると、動径方向にベッセル方程式が現れます。この節では、フロベニウス法（§1.3）を適用してベッセル関数を構成し、その漸化式と直交性を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベッセル方程式は原点に確定特異点をもつので、前節までの理論がそのまま適用できます。指標は次数の正負2つになり、差が整数かどうかで第2の解の扱いが分かれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ベッセル方程式の解の構成</h2>

            <p className="leading-relaxed">
                まず方程式を定義し、指標を確認します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (ベッセル方程式)">
                <p><InlineMath math="\nu \ge 0" /> を定数とする。方程式</p>
                <BlockMath math="x^2y'' + xy' + (x^2 - \nu^2)y = 0" />
                <p>を<b>ベッセル方程式</b>といい、<InlineMath math="\nu" /> をその<b>次数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (指標と次数 1/2 の解)">
                <p><InlineMath math="xp = 1" />、<InlineMath math="x^2q = x^2 - \nu^2" /> なので、<InlineMath math="x = 0" /> は確定特異点であり、指標方程式は <InlineMath math="\rho^2 - \nu^2 = 0" />、指標は <InlineMath math="\pm\nu" /> である。</p>
                <p><InlineMath math="\nu = 1/2" /> のとき、<InlineMath math="y = u/\sqrt{x}" /> とおくと方程式は <InlineMath math="u'' + u = 0" /> になる。実際</p>
                <BlockMath math="\begin{aligned} y' &= x^{-1/2}u' - \tfrac{1}{2}x^{-3/2}u, \\ y'' &= x^{-1/2}u'' - x^{-3/2}u' + \tfrac{3}{4}x^{-5/2}u \end{aligned}" />
                <p>を代入すると <InlineMath math="x^{3/2}(u'' + u) = 0" /> となる。よって <InlineMath math="\sin x/\sqrt{x}" /> と <InlineMath math="\cos x/\sqrt{x}" /> が解である（Example 1.2-4）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の次数では、指標 <InlineMath math="\nu" /> に対するフロベニウス級数を、ガンマ関数を使って正規化したものを考えます。ガンマ関数 <InlineMath math="\displaystyle \Gamma(s) = \int_0^\infty t^{s-1}e^{-t}\,dt" /> は <InlineMath math="\Gamma(s + 1) = s\Gamma(s)" /> を満たし、正の整数では <InlineMath math="\Gamma(n + 1) = n!" /> です。<InlineMath math="1/\Gamma" /> は <InlineMath math="0, -1, -2, \ldots" /> で 0 と約束します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 (第 1 種ベッセル関数)">
                <p>実数 <InlineMath math="\nu" /> に対して</p>
                <BlockMath math="J_\nu(x) = \sum_{m=0}^{\infty}\frac{(-1)^m}{m!\,\Gamma(m + \nu + 1)}\Big(\frac{x}{2}\Big)^{2m+\nu}" />
                <p>を次数 <InlineMath math="\nu" /> の<b>第 1 種ベッセル関数</b>という（<InlineMath math="x > 0" />）。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-2 (<InlineMath math="J_0" /> と <InlineMath math="J_{1/2}" />)</span>}>
                <p><InlineMath math="\nu = 0" /> では <InlineMath math="\Gamma(m + 1) = m!" /> なので</p>
                <BlockMath math="\begin{aligned} J_0(x) &= \sum_{m=0}^{\infty}\frac{(-1)^m}{(m!)^2}\Big(\frac{x}{2}\Big)^{2m} \\ &= 1 - \frac{x^2}{4} + \frac{x^4}{64} - \cdots \end{aligned}" />
                <p>である。<InlineMath math="\nu = 1/2" /> では、<InlineMath math="\Gamma(3/2) = \sqrt{\pi}/2" /> と <InlineMath math="\Gamma(s + 1) = s\Gamma(s)" /> から <InlineMath math="m!\,\Gamma(m + 3/2) = \frac{(2m+1)!}{2^{2m+1}}\sqrt{\pi}" /> となる。よって</p>
                <BlockMath math="\begin{aligned} J_{1/2}(x) &= \sqrt{\frac{2}{\pi x}}\sum_{m=0}^{\infty}\frac{(-1)^mx^{2m+1}}{(2m+1)!} \\ &= \sqrt{\frac{2}{\pi x}}\,\sin x \end{aligned}" />
                <p>である。これは Example 1.4-1 の解の定数倍である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この級数が実際に解であること、そして <InlineMath math="J_{-\nu}" /> が第 2 の解になる条件を確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (ベッセル関数が解であること)">
                <p><InlineMath math="J_\nu" /> の級数はすべての <InlineMath math="x > 0" /> で収束し、ベッセル方程式を満たす。<InlineMath math="\nu > 0" /> が整数でなければ、<InlineMath math="J_{-\nu}" /> も解であり、<InlineMath math="J_\nu" /> と <InlineMath math="J_{-\nu}" /> は線形独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>指標 <InlineMath math="\rho = \pm\nu" /> について <InlineMath math="F(\rho + n) = (\rho + n)^2 - \nu^2 = n(n + 2\rho)" /> であり、Proposition 1.2-1 の漸化式は <InlineMath math="xp = 1" />、<InlineMath math="x^2q = -\nu^2 + x^2" /> から</p>
                <BlockMath math="n(n + 2\rho)a_n = -a_{n-2}" />
                <p>となる（<InlineMath math="a_{-1} = 0" />）。<InlineMath math="\rho = \nu" /> で <InlineMath math="a_0 = 1/(2^\nu\Gamma(\nu + 1))" />、<InlineMath math="a_1 = 0" /> とすると、奇数番目は 0、偶数番目は <InlineMath math="a_{2m} = -a_{2m-2}/(4m(m + \nu))" /> である。<InlineMath math="\Gamma(m + \nu + 1) = (m + \nu)\Gamma(m + \nu)" /> から、帰納法で</p>
                <BlockMath math="a_{2m} = \frac{(-1)^m}{2^{2m+\nu}m!\,\Gamma(m + \nu + 1)}" />
                <p>となり、定義の係数と一致する。連続する項の比の絶対値は <InlineMath math="x^2/(4m|m + \nu|) \to 0" /> なので、ダランベールの判定法から級数はすべての <InlineMath math="x" /> で収束し、項別微分により方程式を満たす。</p>
                <p><InlineMath math="\rho = -\nu" /> では偶数番目の係数の分母 <InlineMath math="4m(m - \nu)" /> は、<InlineMath math="\nu" /> が整数でなければ 0 にならない。奇数番目の <InlineMath math="n(n - 2\nu)" /> は <InlineMath math="2\nu" /> が奇数のとき 0 になりうるが、<InlineMath math="a_{n-2} = 0" /> なので <InlineMath math="a_n = 0" /> と選べる。よって同じ計算で <InlineMath math="J_{-\nu}" /> は解である。</p>
                <p>独立性：<InlineMath math="x \to +0" /> で <InlineMath math="J_\nu(x) \sim x^\nu/(2^\nu\Gamma(\nu + 1))" />、<InlineMath math="J_{-\nu}(x) \sim x^{-\nu}2^\nu/\Gamma(1 - \nu)" /> であり、<InlineMath math="\nu" /> が整数でないので <InlineMath math="1/\Gamma(1 - \nu) \neq 0" /> である。比 <InlineMath math="J_\nu/J_{-\nu}" /> は <InlineMath math="x^{2\nu}" /> の定数倍のように 0 に近づくので定数ではなく、2 つは線形独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                次数 <InlineMath math="1/2" /> の場合、指標の差 <InlineMath math="2\nu = 1" /> は整数ですが、対数項は現れません。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-3 (<InlineMath math="J_{-1/2}" />)</span>}>
                <p>Example 1.4-2 と同様に <InlineMath math="m!\,\Gamma(m + 1/2) = \frac{(2m)!}{2^{2m}}\sqrt{\pi}" /> なので</p>
                <BlockMath math="\begin{aligned} J_{-1/2}(x) &= \sqrt{\frac{2}{\pi x}}\sum_{m=0}^{\infty}\frac{(-1)^mx^{2m}}{(2m)!} \\ &= \sqrt{\frac{2}{\pi x}}\,\cos x \end{aligned}" />
                <p>である。指標の差は 1 で整数だが、Example 1.3-3 と同様に漸化式が矛盾しない（<InlineMath math="n = 1" /> で <InlineMath math="0\cdot a_1 = 0" />）ので、対数項のない 2 つ目の解が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">級数の形で定義した関数は、値を1つずつ計算するだけでは性質が見えません。項別に微分したり積分したりすると、次数の異なる関数を結ぶ関係式や直交性が導けます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">漸化式・直交性と応用</h2>

            <p className="leading-relaxed">
                ベッセル関数どうしは、微分を通じて互いに結びついています。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (ベッセル関数の漸化式)">
                <p><InlineMath math="\nu > 0" /> に対して</p>
                <BlockMath math="(x^\nu J_\nu)' = x^\nu J_{\nu-1}" />
                <p>が成り立ち、<InlineMath math="\nu \ge 0" /> に対して</p>
                <BlockMath math="(x^{-\nu}J_\nu)' = -x^{-\nu}J_{\nu+1}" />
                <p>が成り立つ。これらから、<InlineMath math="\nu > 0" /> で</p>
                <BlockMath math="\begin{aligned} J_{\nu-1} + J_{\nu+1} &= \frac{2\nu}{x}J_\nu, \\ J_{\nu-1} - J_{\nu+1} &= 2J_\nu' \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>級数は項別微分できる。<InlineMath math="x^\nu J_\nu = \sum\frac{(-1)^mx^{2m+2\nu}}{2^{2m+\nu}m!\,\Gamma(m + \nu + 1)}" /> を微分し、<InlineMath math="(2m + 2\nu)/\Gamma(m + \nu + 1) = 2/\Gamma(m + \nu)" /> を使うと</p>
                <BlockMath math="(x^\nu J_\nu)' = x^\nu\sum_{m=0}^{\infty}\frac{(-1)^m}{m!\,\Gamma(m + \nu)}\Big(\frac{x}{2}\Big)^{2m+\nu-1}" />
                <p>となり、右辺は <InlineMath math="x^\nu J_{\nu-1}" /> である。同様に <InlineMath math="x^{-\nu}J_\nu = \sum\frac{(-1)^mx^{2m}}{2^{2m+\nu}m!\,\Gamma(m + \nu + 1)}" /> を微分すると <InlineMath math="m = 0" /> の項は消え、<InlineMath math="m = k + 1" /> と添字をずらすと</p>
                <BlockMath math="\begin{aligned} &(x^{-\nu}J_\nu)' \\ &= -x^{-\nu}\sum_{k=0}^{\infty}\frac{(-1)^k(x/2)^{2k+\nu+1}}{k!\,\Gamma(k + \nu + 2)} \end{aligned}" />
                <p>となり、右辺は <InlineMath math="-x^{-\nu}J_{\nu+1}" /> である。2 つの式を展開して <InlineMath math="x^{\pm\nu}" /> で割ると</p>
                <BlockMath math="J_\nu' + \frac{\nu}{x}J_\nu = J_{\nu-1}, \qquad J_\nu' - \frac{\nu}{x}J_\nu = -J_{\nu+1}" />
                <p>である。辺々引くと第 1 の公式、足すと第 2 の公式が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                漸化式を使うと、既知のベッセル関数から別の次数のものが求められます。
            </p>

            <ContentBox type="example" title="Example 1.4-4 (漸化式の利用)">
                <p><InlineMath math="\nu = 0" /> の第 2 の式 <InlineMath math="J_0' = -J_1" /> から、Example 1.4-2 の級数を微分して</p>
                <BlockMath math="J_1(x) = -J_0'(x) = \frac{x}{2} - \frac{x^3}{16} + \cdots" />
                <p>を得る。また <InlineMath math="\nu = 1/2" /> の第 1 の公式 <InlineMath math="J_{-1/2} + J_{3/2} = J_{1/2}/x" /> から</p>
                <BlockMath math="J_{3/2}(x) = \sqrt{\frac{2}{\pi x}}\Big(\frac{\sin x}{x} - \cos x\Big)" />
                <p>である。半整数次のベッセル関数は、すべて三角関数とべき関数で書ける。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベッセル関数の零点 <InlineMath math="\alpha" /> を使った関数 <InlineMath math="J_\nu(\alpha x)" /> の族は、重み <InlineMath math="x" /> について直交します。これは円板の振動のモードが直交することに対応します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ベッセル関数の直交性)">
                <p><InlineMath math="\nu \ge 0" /> とし、<InlineMath math="\alpha \neq \beta" /> を <InlineMath math="J_\nu" /> の正の零点とする。このとき</p>
                <BlockMath math="\int_0^1xJ_\nu(\alpha x)J_\nu(\beta x)\,dx = 0" />
                <p>であり、また</p>
                <BlockMath math="\int_0^1xJ_\nu(\alpha x)^2\,dx = \frac{1}{2}J_{\nu+1}(\alpha)^2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u(x) = J_\nu(\alpha x)" /> とおくと、ベッセル方程式から <InlineMath math="x^2u'' + xu' + (\alpha^2x^2 - \nu^2)u = 0" />、すなわち</p>
                <BlockMath math="(xu')' + \Big(\alpha^2x - \frac{\nu^2}{x}\Big)u = 0" />
                <p>である。<InlineMath math="v(x) = J_\nu(\beta x)" /> も <InlineMath math="\beta" /> について同じ式を満たす。よって</p>
                <BlockMath math="\begin{aligned} \big(x(u'v - uv')\big)' &= (xu')'v - u(xv')' \\ &= (\beta^2 - \alpha^2)xuv \end{aligned}" />
                <p>である。<InlineMath math="[0, 1]" /> で積分する。<InlineMath math="x = 1" /> では <InlineMath math="u(1) = v(1) = 0" /> である。<InlineMath math="x \to +0" /> では <InlineMath math="u, v = O(x^\nu)" />、<InlineMath math="u', v' = O(x^{\nu-1})" />（<InlineMath math="\nu = 0" /> なら <InlineMath math="O(x)" />）なので <InlineMath math="x(u'v - uv') \to 0" /> である。よって <InlineMath math="\displaystyle (\beta^2 - \alpha^2)\int_0^1xuv\,dx = 0" /> となり、<InlineMath math="\alpha \neq \beta" /> から第 1 の主張を得る。</p>
                <p>ノルムを求める。上の式に <InlineMath math="2xu'" /> を掛けると</p>
                <BlockMath math="\big((xu')^2\big)' + (\alpha^2x^2 - \nu^2)(u^2)' = 0" />
                <p>である。第 2 項を部分積分して <InlineMath math="[0, 1]" /> で積分すると</p>
                <BlockMath math="\Big[(xu')^2 + (\alpha^2x^2 - \nu^2)u^2\Big]_0^1 = 2\alpha^2\int_0^1xu^2\,dx" />
                <p>となる。<InlineMath math="x = 1" /> では <InlineMath math="u(1) = 0" />、<InlineMath math="u'(1) = \alpha J_\nu'(\alpha)" /> である。<InlineMath math="x = 0" /> では <InlineMath math="xu' \to 0" />、かつ <InlineMath math="\nu^2u(0)^2 = 0" />（<InlineMath math="\nu > 0" /> なら <InlineMath math="u(0) = 0" />）である。よって <InlineMath math="\displaystyle \int_0^1xu^2\,dx = J_\nu'(\alpha)^2/2" /> である。最後に、Proposition 1.4-2 の証明中の式 <InlineMath math="J_\nu' - (\nu/x)J_\nu = -J_{\nu+1}" /> に <InlineMath math="x = \alpha" /> を代入すると <InlineMath math="J_\nu'(\alpha) = -J_{\nu+1}(\alpha)" /> なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="J_0" /> の零点を数値的に求め、定理の値を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-5 (<InlineMath math="J_0" /> の零点とノルム)</span>}>
                <p><InlineMath math="J_0" /> の最初の 2 つの正の零点は</p>
                <BlockMath math="j_{0,1} \approx 2.405, \qquad j_{0,2} \approx 5.520" />
                <p>である。<InlineMath math="J_1(j_{0,1}) \approx 0.5191" /> なので、Theorem 1.4-1 から</p>
                <BlockMath math="\int_0^1xJ_0(j_{0,1}x)^2\,dx = \frac{1}{2}J_1(j_{0,1})^2 \approx 0.1348" />
                <p>である。左辺を数値積分しても同じ値になり、<InlineMath math="\displaystyle \int_0^1xJ_0(j_{0,1}x)J_0(j_{0,2}x)\,dx" /> は数値的に 0 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この直交性によって、円板上の関数をベッセル関数で展開できます（§5.4 の固有関数展開の一例）。
            </p>

            <ContentBox type="remark" title="ベッセル関数の応用">
                <p>半径 1 の円形の膜（太鼓）の縁を固定した振動では、円対称なモードの形は <InlineMath math="J_0(j_{0,k}r)" />、固有振動数は零点 <InlineMath math="j_{0,k}" /> に比例します。零点の比 <InlineMath math="5.520/2.405 \approx 2.30" /> は整数ではないので、太鼓の倍音は弦の倍音（整数比、§6.3）と違って調和しません。円柱の熱伝導や電磁波の導波管でも、同じ関数が固有関数として現れます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ベッセル方程式とベッセル関数」の内容を、次にまとめます。続く §1.5 では「ルジャンドル方程式とルジャンドル多項式」に進みます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベッセル方程式 <InlineMath math="x^2y'' + xy' + (x^2 - \nu^2)y = 0" /> の指標は <InlineMath math="\pm\nu" /> である。</li>
                    <li>第 1 種ベッセル関数 <InlineMath math="J_\nu" /> は指標 <InlineMath math="\nu" /> のフロベニウス級数で、すべての <InlineMath math="x > 0" /> で収束する。<InlineMath math="\nu" /> が整数でなければ <InlineMath math="J_{-\nu}" /> が第 2 の解である。</li>
                    <li>漸化式 <InlineMath math="(x^\nu J_\nu)' = x^\nu J_{\nu-1}" />、<InlineMath math="(x^{-\nu}J_\nu)' = -x^{-\nu}J_{\nu+1}" /> が成り立つ。</li>
                    <li>零点 <InlineMath math="\alpha" /> に対する <InlineMath math="J_\nu(\alpha x)" /> は重み <InlineMath math="x" /> で直交し、ノルムの 2 乗は <InlineMath math="J_{\nu+1}(\alpha)^2/2" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
