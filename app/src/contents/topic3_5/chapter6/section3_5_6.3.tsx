import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SeparationOfVariablesWave() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                両端を固定した有限な弦では、分離変数法（§5.1）によって解を固有モード（定在波）の重ね合わせで表せます。この節では、級数解が実際に解であることを、奇関数延長とダランベールの公式を使って証明します。また、各モードのエネルギーと音の倍音との関係を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">端を固定された弦では、波は端で反射して戻ってきます。往復する波が干渉すると、その場で振動する定まった形が現れます。これが楽器の音の高さを決めています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定在波と固有モード</h2>

            <p className="leading-relaxed">
                Example 6.1-3 の初期境界値問題に分離変数法を適用します。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (固有モードの導出)">
                <p><InlineMath math="u = X(x)T(t)" /> を <InlineMath math="u_{tt} = c^2u_{xx}" /> に代入すると</p>
                <BlockMath math="\frac{T''}{c^2T} = \frac{X''}{X} = -\lambda" />
                <p>である。<InlineMath math="X(0) = X(L) = 0" /> から、Proposition 5.1-1 により <InlineMath math="\lambda = (n\pi/L)^2" />、<InlineMath math="X_n = \sin(n\pi x/L)" /> である。<InlineMath math="T'' + \omega_n^2T = 0" />（<InlineMath math="\omega_n = n\pi c/L" />）から、<b>固有モード</b></p>
                <BlockMath math="u_n = \sin\frac{n\pi x}{L}\big(A_n\cos\omega_nt + B_n\sin\omega_nt\big)" />
                <p>を得る。<InlineMath math="\omega_n" /> を固有角振動数という。初期条件は <InlineMath math="\sum A_n\sin(n\pi x/L) = f" />、<InlineMath math="\sum\omega_nB_n\sin(n\pi x/L) = g" /> となり、<InlineMath math="A_n" /> と <InlineMath math="\omega_nB_n" /> はそれぞれ <InlineMath math="f, g" /> の正弦係数である。</p>
            </ContentBox>

            <p className="leading-relaxed">各モードは単独でも解です。任意の初期状態を扱うには、無限個のモードを足し合わせる必要があり、項別に微分できるかという解析的な問題が生じます。</p>

            <p className="leading-relaxed">
                級数が収束して解になることは、次の定理で保証されます。奇関数延長がなめらかであるという条件は、境界での <InlineMath math="f(0) = f(L) = 0" />、<InlineMath math="f''(0) = f''(L) = 0" />、<InlineMath math="g(0) = g(L) = 0" /> のような整合条件を含んでいます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (級数解)">
                <p><InlineMath math="f, g" /> を <InlineMath math="[0, L]" /> 上の関数とし、それらを奇関数かつ周期 <InlineMath math="2L" /> に延長した <InlineMath math="\tilde{f}, \tilde{g}" /> がそれぞれ <InlineMath math="C^2" /> 級、<InlineMath math="C^1" /> 級であるとする。このとき、<InlineMath math="\tilde{f}, \tilde{g}" /> に対するダランベールの公式の <InlineMath math="u" /> は初期境界値問題の <InlineMath math="C^2" /> 解であり、<InlineMath math="A_n, B_n" /> を Example 6.3-1 のように定めると</p>
                <BlockMath math="u(x, t) = \sum_{n=1}^{\infty}\sin\frac{n\pi x}{L}\big(A_n\cos\omega_nt + B_n\sin\omega_nt\big)" />
                <p>が成り立ち、級数は一様収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-1 から <InlineMath math="u" /> は全直線で <InlineMath math="C^2" /> 解で、初期条件を満たす。境界条件：<InlineMath math="\tilde{f}" /> は奇関数なので <InlineMath math="\tilde{f}(ct) + \tilde{f}(-ct) = 0" />、<InlineMath math="\tilde{g}" /> の奇性から <InlineMath math="\displaystyle \int_{-ct}^{ct}\tilde{g} = 0" /> で、<InlineMath math="u(0, t) = 0" /> である。奇性と周期性から <InlineMath math="\tilde{f}(L + s) = \tilde{f}(-L + s) = -\tilde{f}(L - s)" /> なので <InlineMath math="\tilde{f}(L + ct) + \tilde{f}(L - ct) = 0" /> であり、<InlineMath math="\tilde{g}" /> についても同様に <InlineMath math="\displaystyle \int_{L-ct}^{L+ct}\tilde{g} = 0" /> となる。よって <InlineMath math="u(L, t) = 0" /> である。</p>
                <p>級数表示：<InlineMath math="\tilde{f}, \tilde{g}" /> は連続で区分的に <InlineMath math="C^1" /> 級の周期関数なので、フーリエ係数は絶対総和可能であり（フーリエ解析）、<InlineMath math="\tilde{f} = \sum A_n\sin(n\pi x/L)" />、<InlineMath math="\tilde{g} = \sum\omega_nB_n\sin(n\pi x/L)" /> が一様収束の意味で成り立つ。和積公式 <InlineMath math="\sin(\alpha + \beta) + \sin(\alpha - \beta) = 2\sin\alpha\cos\beta" /> から</p>
                <BlockMath math="\frac{\tilde{f}(x + ct) + \tilde{f}(x - ct)}{2} = \sum A_n\sin\frac{n\pi x}{L}\cos\omega_nt" />
                <p>である。また一様収束級数は項別に積分でき、<InlineMath math="\displaystyle \int_{x-ct}^{x+ct}\sin\frac{n\pi s}{L}ds = \frac{2L}{n\pi}\sin\frac{n\pi x}{L}\sin\omega_nt" /> なので</p>
                <BlockMath math="\frac{1}{2c}\int_{x-ct}^{x+ct}\tilde{g} = \sum B_n\sin\frac{n\pi x}{L}\sin\omega_nt" />
                <p>である。両者を足すと級数表示を得る。各項は <InlineMath math="|A_n| + |B_n|" /> で抑えられ、<InlineMath math="\sum|B_n| \le \sum|\omega_nB_n|/\omega_1 < \infty" /> なので一様収束である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                中央をつまんで放す弦に近い例として、放物線の初期変位を考えます。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (放物線の初期変位)">
                <p><InlineMath math="L = c = 1" />、<InlineMath math="f = x(1 - x)" />、<InlineMath math="g = 0" /> とする。<InlineMath math="B_n = 0" /> で</p>
                <BlockMath math="A_n = 2\int_0^1x(1 - x)\sin n\pi x\,dx = \frac{4(1 - (-1)^n)}{n^3\pi^3}" />
                <p>なので、<InlineMath math="n" /> が奇数のとき <InlineMath math="A_n = 8/(n^3\pi^3)" />、偶数のとき 0 である。よって</p>
                <BlockMath math="u = \frac{8}{\pi^3}\sum_{n:\text{odd}}\frac{\sin n\pi x\cos n\pi t}{n^3}" />
                <p>である。<InlineMath math="\tilde{f}" /> は <InlineMath math="x = 0, 1" /> で 2 階微分が跳ぶので Theorem 6.3-1 の仮定を厳密には満たさないが、係数は <InlineMath math="n^{-3}" /> で減り、級数は一様収束して弱い意味の解（§9.1）を与える。<InlineMath math="A_3/A_1 = 1/27" /> なので、第 1 モードが支配的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解が級数で書けることがわかりました。次に、物理的な量であるエネルギーの観点から、同じ解を見直します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー解釈と倍音</h2>

            <p className="leading-relaxed">
                弦の運動エネルギーと、伸びによる位置エネルギーの和を考えます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (エネルギー保存)">
                <p><InlineMath math="u" /> を <InlineMath math="[0, L] \times [0, T]" /> で <InlineMath math="C^2" /> 級の解で、<InlineMath math="u(0, t) = u(L, t) = 0" /> を満たすものとする。このとき</p>
                <BlockMath math="E(t) = \frac{1}{2}\int_0^L\big(u_t^2 + c^2u_x^2\big)\,dx" />
                <p>は <InlineMath math="t" /> によらず一定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積分記号下で微分し、方程式を使って第 2 項を部分積分すると</p>
                <BlockMath math="\begin{aligned} E'(t) &= \int_0^L\big(u_tu_{tt} + c^2u_xu_{xt}\big)\,dx \\ &= \int_0^Lc^2u_tu_{xx}\,dx + \Big[c^2u_xu_t\Big]_0^L - \int_0^Lc^2u_{xx}u_t\,dx \\ &= \Big[c^2u_xu_t\Big]_0^L \end{aligned}" />
                <p>である。境界条件 <InlineMath math="u(0, t) = 0" /> を <InlineMath math="t" /> で微分すると <InlineMath math="u_t(0, t) = 0" /> で、<InlineMath math="x = L" /> でも同様なので、<InlineMath math="E'(t) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">エネルギーという見方は、次節の議論でも中心になります。</p>

            <p className="leading-relaxed">
                1 つのモードについてエネルギーを計算すると、運動エネルギーと位置エネルギーが交互に入れ替わることがわかります。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (モードのエネルギー)">
                <p><InlineMath math="u = A\sin kx\cos\omega t" />（<InlineMath math="k = n\pi/L" />、<InlineMath math="\omega = ck" />）とすると、<InlineMath math="\displaystyle \int_0^L\sin^2kx\,dx = \int_0^L\cos^2kx\,dx = L/2" /> から</p>
                <BlockMath math="\begin{aligned} E &= \frac{1}{2}\Big(A^2\omega^2\sin^2\omega t + c^2k^2A^2\cos^2\omega t\Big)\frac{L}{2} \\ &= \frac{A^2\omega^2L}{4} \end{aligned}" />
                <p>である。運動エネルギー（<InlineMath math="\sin^2\omega t" /> の項）と位置エネルギー（<InlineMath math="\cos^2\omega t" /> の項）は入れ替わるが、和は一定である。同じ振幅なら、高いモードほど <InlineMath math="\omega^2" /> に比例して大きなエネルギーを持つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                固有振動数が基本振動数の整数倍になることは、弦楽器の音に関わっています。
            </p>

            <ContentBox type="remark" title="倍音と音色">
                <p>第 <InlineMath math="n" /> モードの振動数は <InlineMath math="\omega_n/(2\pi) = nc/(2L)" /> で、基本振動数 <InlineMath math="c/(2L)" /> の整数倍です。これらを倍音といいます。同じ高さの音でも、楽器や弾き方によって各倍音の振幅 <InlineMath math="A_n, B_n" /> の比が異なり、それが音色の違いになります。たとえば弦の中央を弾くと、中央が節になる偶数番目のモードは励起されません（Example 6.3-2 で偶数の <InlineMath math="n" /> の係数が 0）。太鼓の固有振動数はベッセル関数の零点の比（§1.4）で整数倍にならず、そのため音の高さがはっきりしません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「分離変数による境界値問題」の内容を、次にまとめます。続く §6.4 では「エネルギー保存則と一意性」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>両端固定の弦の固有モードは <InlineMath math="\sin(n\pi x/L)(A_n\cos\omega_nt + B_n\sin\omega_nt)" />、<InlineMath math="\omega_n = n\pi c/L" /> である。</li>
                    <li>初期値の奇関数周期延長がなめらかなら、級数解はダランベールの公式と一致し、厳密な解を与える。</li>
                    <li>エネルギー <InlineMath math="\frac{1}{2}\int(u_t^2 + c^2u_x^2)" /> は保存される。</li>
                    <li>固有振動数は基本振動数の整数倍（倍音）で、倍音の振幅の比が音色を決める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
