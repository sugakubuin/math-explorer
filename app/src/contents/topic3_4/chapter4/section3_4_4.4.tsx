import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UncertaintyPrincipleSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.5 では、関数の幅を狭めると変換の幅が広がることを見ました。この節では、この現象を不等式として定式化します。関数とその変換の両方を同時に狭く集中させることはできない、というのが不確定性原理です。量子力学ではハイゼンベルクの不確定性関係として、信号処理では時間分解能と周波数分解能のトレードオフとして現れます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不確定性原理の定式化と証明</h2>

            <p className="leading-relaxed">
                <InlineMath math="\|f\|_2 = 1" /> のとき、プランシュレルの等式から <InlineMath math="|f(x)|^2" /> と <InlineMath math="|\hat{f}(\xi)|^2/(2\pi)" /> はどちらも全積分が 1 の分布になります。その広がりを、原点のまわりの2次モーメントで測ります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ハイゼンベルクの不確定性原理)">
                <p><InlineMath math="f \in \mathcal{S}" /> とする。</p>
                <p>(1) 次の不等式が成り立つ。</p>
                <BlockMath math="\|f\|_2^2 \le 2\,\|xf\|_2\,\|f'\|_2" />
                <p>(2) <InlineMath math="\|f\|_2 = 1" /> のとき、</p>
                <BlockMath math="\sigma_x^2 = \int x^2|f(x)|^2\,dx, \qquad \sigma_\xi^2 = \frac{1}{2\pi}\int\xi^2|\hat{f}(\xi)|^2\,d\xi" />
                <p>とおくと <InlineMath math="\sigma_x\sigma_\xi \ge 1/2" /> である。</p>
                <p>(3) <InlineMath math="f \not\equiv 0" /> のとき、(1) で等号が成り立つのは、ある定数 <InlineMath math="C \neq 0" /> と <InlineMath math="a > 0" /> について <InlineMath math="f(x) = Ce^{-ax^2}" /> となるときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（部分積分）</b>：<InlineMath math="(|f|^2)' = 2\,\mathrm{Re}(f'\bar{f})" /> である。<InlineMath math="f \in \mathcal{S}" /> なので <InlineMath math="x|f(x)|^2 \to 0" />（<InlineMath math="|x| \to \infty" />）であり、部分積分により</p>
                <BlockMath math="\begin{aligned} \int|f|^2\,dx &= \big[x|f|^2\big]_{-\infty}^{\infty} - \int x(|f|^2)'\,dx \\ &= -2\,\mathrm{Re}\int xf'\bar{f}\,dx \end{aligned}" />
                <p>となる。</p>
                <p><b>Step 2（コーシー＝シュワルツの不等式）</b>：</p>
                <BlockMath math="\begin{aligned} \|f\|_2^2 &\le 2\left|\int xf'\bar{f}\,dx\right| \\ &\le 2\,\|xf\|_2\,\|f'\|_2 \end{aligned}" />
                <p>であり、(1) が示された。</p>
                <p><b>Step 3（周波数側への書き換え）</b>：<InlineMath math="\widehat{f'} = i\xi\hat{f}" />（Proposition 3.1-2）とプランシュレルの等式（Corollary 4.1-1 (3)）から</p>
                <BlockMath math="\begin{aligned} \|f'\|_2^2 &= \frac{1}{2\pi}\int|\widehat{f'}|^2\,d\xi \\ &= \frac{1}{2\pi}\int\xi^2|\hat{f}|^2\,d\xi = \sigma_\xi^2 \end{aligned}" />
                <p>である。<InlineMath math="\|xf\|_2 = \sigma_x" /> なので、(1) は <InlineMath math="1 \le 2\sigma_x\sigma_\xi" /> となり、(2) が従う。</p>
                <p><b>Step 4（等号条件）</b>：等号が成り立つとき、Step 2 のコーシー＝シュワルツの不等式で等号が成り立つので、<InlineMath math="xf \not\equiv 0" /> に注意すると、ある複素数 <InlineMath math="\lambda" /> で <InlineMath math="f' = \lambda xf" /> となる。このとき <InlineMath math="(e^{-\lambda x^2/2}f)' = 0" /> より <InlineMath math="f = Ce^{\lambda x^2/2}" /> である。さらに Step 2 の1つ目の不等式でも等号が必要で、<InlineMath math="\int xf'\bar{f} = \lambda\|xf\|_2^2" /> なので <InlineMath math="-\mathrm{Re}\,\lambda = |\lambda|" />、すなわち <InlineMath math="\lambda" /> は負の実数である（<InlineMath math="\lambda = 0" /> なら <InlineMath math="f" /> は定数で <InlineMath math="\mathcal{S}" /> に属さない）。<InlineMath math="a = -\lambda/2 > 0" /> とおけば <InlineMath math="f = Ce^{-ax^2}" /> である。逆に <InlineMath math="f = Ce^{-ax^2}" /> では <InlineMath math="f' = -2axf" /> であり、上の不等式はすべて等号になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                等号が成り立つ場合と成り立たない場合を、具体的な関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-1 (等号が成り立つガウス関数)">
                <p><InlineMath math="f(x) = (2\pi)^{-1/4}e^{-x^2/4}" /> とする。<InlineMath math="|f(x)|^2 = (2\pi)^{-1/2}e^{-x^2/2}" /> は標準正規分布の密度なので、<InlineMath math="\|f\|_2 = 1" />、<InlineMath math="\sigma_x^2 = 1" /> である。<InlineMath math="f' = -\frac{x}{2}f" /> より、Step 3 の等式から</p>
                <BlockMath math="\sigma_\xi^2 = \|f'\|_2^2 = \frac{1}{4}\int x^2|f|^2\,dx = \frac{1}{4}" />
                <p>である。よって <InlineMath math="\sigma_x\sigma_\xi = 1 \cdot \frac{1}{2} = \frac{1}{2}" /> となり、下限が達成される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (等号が成り立たない例)">
                <p><InlineMath math="f(x) = cxe^{-x^2/2}" /> とする。ガウス積分の公式 <InlineMath math="\int e^{-x^2} = \sqrt{\pi}" />、<InlineMath math="\int x^2e^{-x^2} = \sqrt{\pi}/2" />、<InlineMath math="\int x^4e^{-x^2} = 3\sqrt{\pi}/4" /> を使う。<InlineMath math="\|f\|_2 = 1" /> から <InlineMath math="c^2 = 2/\sqrt{\pi}" /> であり、</p>
                <BlockMath math="\sigma_x^2 = c^2\int x^4e^{-x^2}\,dx = \frac{2}{\sqrt{\pi}}\cdot\frac{3\sqrt{\pi}}{4} = \frac{3}{2}" />
                <p>である。<InlineMath math="f'(x) = c(1 - x^2)e^{-x^2/2}" /> なので</p>
                <BlockMath math="\begin{aligned} \sigma_\xi^2 = \|f'\|_2^2 &= c^2\Big(\sqrt{\pi} - 2\cdot\frac{\sqrt{\pi}}{2} + \frac{3\sqrt{\pi}}{4}\Big) \\ &= \frac{3}{2} \end{aligned}" />
                <p>である。よって <InlineMath math="\sigma_x\sigma_\xi = 3/2" /> であり、下限 <InlineMath math="1/2" /> の3倍になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 4.4-1 は原点のまわりの広がりを測っていますが、中心は任意の点に取り替えられます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (中心をずらした不確定性原理)">
                <p><InlineMath math="f \in \mathcal{S}" />、<InlineMath math="\|f\|_2 = 1" /> とし、<InlineMath math="a, b \in \mathbb{R}" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="\left(\int(x - a)^2|f|^2\,dx\right)\left(\frac{1}{2\pi}\int(\xi - b)^2|\hat{f}|^2\,d\xi\right) \ge \frac{1}{4}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x) = e^{-ibx}f(x + a)" /> とおくと <InlineMath math="g \in \mathcal{S}" />、<InlineMath math="\|g\|_2 = 1" /> である。<InlineMath math="x + a = y" /> と置換すると <InlineMath math="\int x^2|g|^2 = \int(y - a)^2|f(y)|^2dy" /> である。推移と変調の規則（Proposition 3.1-1）より <InlineMath math="\hat{g}(\xi) = e^{ia(\xi + b)}\hat{f}(\xi + b)" /> なので <InlineMath math="|\hat{g}(\xi)| = |\hat{f}(\xi + b)|" /> であり、<InlineMath math="\int\xi^2|\hat{g}|^2 = \int(\eta - b)^2|\hat{f}(\eta)|^2d\eta" /> である。<InlineMath math="g" /> に Theorem 4.4-1 (2) を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                位置と周波数の中心がともに原点からずれた波束で、等号を確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-3 (ガウス波束)">
                <p><InlineMath math="f(x) = (2\pi)^{-1/4}e^{2ix}e^{-(x - 1)^2/4}" /> とし、<InlineMath math="a = 1" />、<InlineMath math="b = 2" /> とする。Corollary 4.4-1 の証明の <InlineMath math="g" /> は</p>
                <BlockMath math="g(x) = e^{-2ix}f(x + 1) = (2\pi)^{-1/4}e^{2i}e^{-x^2/4}" />
                <p>であり、Example 4.4-1 の関数の定数倍（絶対値 1）である。よって等号が成り立つ。位置の中心 <InlineMath math="1" /> のまわりにも、周波数の中心 <InlineMath math="2" /> のまわりにも、最小の広がりで集中した波束である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定性的な不確定性原理と解釈</h2>

            <p className="leading-relaxed">
                分散による評価のほかに、「関数とその変換が同時に有界な台を持つことはできない」という定性的な形の不確定性原理があります。ここでは、より強い次の命題を示します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (コンパクト台の関数の変換)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> が、ある <InlineMath math="R > 0" /> について <InlineMath math="|x| > R" /> でほとんど至るところ 0 であり、ほとんど至るところ 0 ではないとする。このとき、<InlineMath math="\hat{f}" /> はどんな開区間の上でも恒等的に 0 にはならない。特に <InlineMath math="\hat{f}" /> の台は有界でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（整関数への延長）</b>：<InlineMath math="z \in \mathbb{C}" /> に対して <InlineMath math="\displaystyle F(z) = \int_{-R}^{R}f(x)e^{-ixz}\,dx" /> とおく。<InlineMath math="\displaystyle e^{-ixz} = \sum_n(-ixz)^n/n!" /> であり、<InlineMath math="|x| \le R" /> で <InlineMath math="\displaystyle \sum_n|xz|^n/n! \le e^{R|z|}" /> なので、項別積分ができて</p>
                <BlockMath math="F(z) = \sum_{n=0}^{\infty}\frac{(-iz)^n}{n!}\int_{-R}^{R}x^nf(x)\,dx" />
                <p>となる。係数は <InlineMath math="|\int x^nf| \le R^n\|f\|_1" /> を満たすので、この冪級数はすべての <InlineMath math="z" /> で収束し、<InlineMath math="F" /> は整関数である。実軸上では <InlineMath math="F(\xi) = \hat{f}(\xi)" /> である。</p>
                <p><b>Step 2（一致の定理）</b>：<InlineMath math="\hat{f}" /> がある開区間で 0 ならば、<InlineMath math="F" /> は集積点を持つ集合の上で 0 なので、一致の定理（複素解析）より <InlineMath math="F \equiv 0" /> である。特に <InlineMath math="\hat{f} \equiv 0" /> となり、一意性（Corollary 3.2-1）からほとんど至るところ <InlineMath math="f = 0" /> となって、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                矩形波の変換で、この命題の主張を確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-4 (矩形波の変換の零点)">
                <p><InlineMath math="f = \mathbf{1}_{[-a,a]}" /> の変換 <InlineMath math="\hat{f}(\xi) = 2\sin(a\xi)/\xi" /> は、整関数 <InlineMath math="F(z) = 2\sin(az)/z" /> の実軸への制限である。その零点は <InlineMath math="\xi = k\pi/a" />（<InlineMath math="k = \pm 1, \pm 2, \ldots" />）という孤立点だけで、どんな区間の上でも恒等的に 0 にはならない。Proposition 4.4-1 の主張どおりである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-5 (量子力学との対応)">
                <p>量子力学では、粒子の状態を <InlineMath math="\|\psi\|_2 = 1" /> の関数 <InlineMath math="\psi" />（波動関数）で表し、<InlineMath math="|\psi(x)|^2" /> を位置の確率密度と解釈する。運動量 <InlineMath math="p" /> は周波数 <InlineMath math="\xi" /> とプランク定数 <InlineMath math="\hbar" /> を使って <InlineMath math="p = \hbar\xi" /> と表され、その標準偏差は <InlineMath math="\sigma_p = \hbar\sigma_\xi" /> である。Corollary 4.4-1（<InlineMath math="a" />、<InlineMath math="b" /> を平均に取る）から</p>
                <BlockMath math="\sigma_x\sigma_p \ge \frac{\hbar}{2}" />
                <p>が得られる。これがハイゼンベルクの不確定性関係であり、等号はガウス波束（Example 4.4-3 の形）で成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                信号処理でも、同じ原理が分解能の限界を与えます。
            </p>

            <ContentBox type="remark" title="時間・周波数分解能のトレードオフ">
                <p>音声などの信号で「どの時刻にどの周波数が含まれるか」を調べるには、信号に窓関数 <InlineMath math="w" /> を掛けてからフーリエ変換する<b>短時間フーリエ変換</b>を使います。窓を狭くすると時刻は正確に分かりますが、窓の変換が広がるので周波数がぼやけます。窓を広くするとその逆になります。不確定性原理により両方を同時に良くすることはできず、窓の時間幅と周波数幅の積の最小値はガウス窓で達成されます（ガボール変換）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「不確定性原理」について見てきました。最後に、要点をまとめておきます。次の第5章では「離散フーリエ変換と高速フーリエ変換」を学びます。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f \in \mathcal{S}" /> について <InlineMath math="\|f\|_2^2 \le 2\|xf\|_2\|f'\|_2" /> であり、<InlineMath math="\|f\|_2 = 1" /> のとき <InlineMath math="\sigma_x\sigma_\xi \ge 1/2" /> が成り立つ。</li>
                    <li>等号はガウス関数 <InlineMath math="Ce^{-ax^2}" />（<InlineMath math="a > 0" />）のときに限る。中心を任意の点にずらしても同じ不等式が成り立つ。</li>
                    <li>有界な台を持つ関数の変換は整関数に延長され、どんな区間の上でも恒等的に 0 にはならない。</li>
                    <li>量子力学では <InlineMath math="\sigma_x\sigma_p \ge \hbar/2" />、信号処理では時間分解能と周波数分解能のトレードオフとして現れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
