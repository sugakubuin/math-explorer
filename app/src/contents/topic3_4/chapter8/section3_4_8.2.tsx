import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_2_1 } from '../figures/Figures';

export default function WaveEquationSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                弦の振動や音波は、波動方程式 <InlineMath math="u_{tt} = c^2u_{xx}" />（<InlineMath math="c > 0" /> は波の速さ）で記述されます。熱方程式と同じようにフーリエ変換で解の形を導くと、熱方程式とは対照的な性質が現れます。波は形を保ったまま有限の速さで伝わり、エネルギーは失われません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ダランベールの公式</h2>

            <p className="leading-relaxed">
                初期変位 <InlineMath math="f" /> と初期速度 <InlineMath math="g" /> を与えた初期値問題を、空間方向のフーリエ変換で形式的に解きます。
            </p>

            <ContentBox type="example" title="Example 8.2-1 (ダランベールの公式の形式的な導出)">
                <p><InlineMath math="u_{tt} = c^2u_{xx}" />、<InlineMath math="u(x, 0) = f(x)" />、<InlineMath math="u_t(x, 0) = g(x)" /> を <InlineMath math="x" /> についてフーリエ変換すると、各 <InlineMath math="\xi" /> で単振動の方程式</p>
                <BlockMath math="\hat{u}_{tt} = -c^2\xi^2\hat{u}" />
                <p>となり、初期条件を満たす解は</p>
                <BlockMath math="\hat{u}(\xi, t) = \cos(c\xi t)\hat{f}(\xi) + \frac{\sin(c\xi t)}{c\xi}\hat{g}(\xi)" />
                <p>である。<InlineMath math="\cos(c\xi t) = \frac{1}{2}(e^{ic\xi t} + e^{-ic\xi t})" /> であり、<InlineMath math="e^{ia\xi}\hat{f}" /> は <InlineMath math="f(x + a)" /> の変換なので、第1項は <InlineMath math="\frac{1}{2}(f(x + ct) + f(x - ct))" /> の変換である。また</p>
                <BlockMath math="\int_{-ct}^{ct}\frac{e^{-ix\xi}}{2c}\,dx = \frac{\sin(c\xi t)}{c\xi}" />
                <p>なので、第2項は <InlineMath math="\frac{1}{2c}\mathbf{1}_{[-ct, ct]}" /> と <InlineMath math="g" /> の畳み込み <InlineMath math="\displaystyle \frac{1}{2c}\int_{x-ct}^{x+ct}g(y)\,dy" /> の変換である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                こうして得られた公式が、実際に解であり、しかも唯一の解であることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (ダランベールの公式)">
                <p><InlineMath math="f \in C^2(\mathbb{R})" />、<InlineMath math="g \in C^1(\mathbb{R})" /> とする。</p>
                <BlockMath math="\begin{aligned} u(x, t) &= \frac{1}{2}\big(f(x + ct) + f(x - ct)\big) \\ &\quad + \frac{1}{2c}\int_{x-ct}^{x+ct}g(y)\,dy \end{aligned}" />
                <p>は <InlineMath math="\mathbb{R} \times [0, \infty)" /> で <InlineMath math="C^2" /> 級であり、<InlineMath math="u_{tt} = c^2u_{xx}" />、<InlineMath math="u(x, 0) = f(x)" />、<InlineMath math="u_t(x, 0) = g(x)" /> を満たす。この初期値問題の <InlineMath math="C^2" /> 級の解はこれに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>解であること</b>：微分すると</p>
                <BlockMath math="\begin{aligned} u_{tt} &= \tfrac{c^2}{2}\big(f''(x + ct) + f''(x - ct)\big) \\ &\quad + \tfrac{c}{2}\big(g'(x + ct) - g'(x - ct)\big) \\ u_{xx} &= \tfrac{1}{2}\big(f''(x + ct) + f''(x - ct)\big) \\ &\quad + \tfrac{1}{2c}\big(g'(x + ct) - g'(x - ct)\big) \end{aligned}" />
                <p>なので <InlineMath math="u_{tt} = c^2u_{xx}" /> である。<InlineMath math="u(x, 0) = f(x)" /> であり、<InlineMath math="u_t(x, 0) = \frac{c}{2}(f'(x) - f'(x)) + \frac{1}{2c}\cdot 2cg(x) = g(x)" /> である。</p>
                <p><b>一意性</b>：2つの解の差 <InlineMath math="w" /> は、初期値 0 の解である。特性座標 <InlineMath math="\alpha = x + ct" />、<InlineMath math="\beta = x - ct" /> で <InlineMath math="w(x, t) = v(\alpha, \beta)" /> とおくと、<InlineMath math="w_x = v_\alpha + v_\beta" />、<InlineMath math="w_t = c(v_\alpha - v_\beta)" /> から</p>
                <BlockMath math="w_{tt} - c^2w_{xx} = -4c^2v_{\alpha\beta}" />
                <p>なので、領域 <InlineMath math="\alpha \ge \beta" /> で <InlineMath math="v_{\alpha\beta} = 0" /> である。<InlineMath math="\alpha" /> を固定すると <InlineMath math="v_\alpha" /> は区間 <InlineMath math="\beta \le \alpha" /> で定数なので <InlineMath math="v_\alpha(\alpha, \beta) = \varphi(\alpha)" /> と書け、<InlineMath math="\Phi' = \varphi" /> とすると <InlineMath math="v - \Phi(\alpha)" /> は <InlineMath math="\beta" /> だけの関数 <InlineMath math="\Psi(\beta)" /> になる。よって <InlineMath math="w = \Phi(x + ct) + \Psi(x - ct)" /> である。初期条件から <InlineMath math="\Phi + \Psi = 0" />、<InlineMath math="c(\Phi' - \Psi') = 0" /> なので <InlineMath math="\Phi' = \Psi' = 0" /> であり、<InlineMath math="\Phi = a" />、<InlineMath math="\Psi = -a" /> となって <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                初速度が 0 のとき、解は初期変位を半分の高さにして左右に平行移動したものの和になります。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (左右に分かれる山)">
                <p><InlineMath math="f(x) = e^{-x^2}" />、<InlineMath math="g = 0" /> とすると</p>
                <BlockMath math="u(x, t) = \frac{1}{2}\Big(e^{-(x - ct)^2} + e^{-(x + ct)^2}\Big)" />
                <p>である。<InlineMath math="t = 0" /> では高さ 1 の1つの山だが、時間がたつと高さ約 <InlineMath math="1/2" /> の2つの山が速さ <InlineMath math="c" /> で左右に進む。例えば <InlineMath math="ct = 3" /> では <InlineMath math="u(\pm 3, t) = \frac{1}{2}(1 + e^{-36}) \approx 0.5" />、中央の値は <InlineMath math="u(0, t) = e^{-9} \approx 1.2 \times 10^{-4}" /> である。熱方程式（Example 8.1-2）と異なり、山の形は崩れない。</p>
            </ContentBox>

            <Figure label="Figure 8.2-1" caption={<>左右に分かれる山。<InlineMath math="f(x)=e^{-x^2}" />、<InlineMath math="g=0" /> の解は、<InlineMath math="ct=3" /> で、高さ約 <InlineMath math="1/2" /> の2つの山 <InlineMath math="x=\pm3" /> に分かれる（図は <InlineMath math="c=1" />）。</>}>
                <Fig8_2_1 />
            </Figure>

            <p className="leading-relaxed">
                熱方程式、波動方程式、そして次の節のラプラス方程式を、変換後の常微分方程式の形で比べておきます。
            </p>

            <ContentBox type="remark" title="3つの型の比較">
                <p>空間方向にフーリエ変換すると、熱方程式は <InlineMath math="\hat{u}_t = -\kappa\xi^2\hat{u}" />、波動方程式は <InlineMath math="\hat{u}_{tt} = -c^2\xi^2\hat{u}" />、ラプラス方程式 <InlineMath math="u_{xx} + u_{yy} = 0" /> は <InlineMath math="\hat{u}_{yy} = \xi^2\hat{u}" /> になります。解はそれぞれ、<InlineMath math="e^{-\kappa\xi^2t}" /> による減衰、<InlineMath math="e^{\pm ic\xi t}" /> による振動、<InlineMath math="e^{\pm|\xi|y}" /> による指数的な減衰と増大です。この違いが、平滑化（放物型）、形を保った伝播（双曲型）、有界性による解の選択（楕円型）という各方程式の性格に対応しています。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限伝播速度とエネルギー保存</h2>

            <p className="leading-relaxed">
                ダランベールの公式を見ると、点 <InlineMath math="(x, t)" /> での解は、初期値のうち限られた範囲の値しか使っていません。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (依存領域とエネルギー保存)">
                <p><InlineMath math="f \in C^2" />、<InlineMath math="g \in C^1" /> とし、<InlineMath math="u" /> を Theorem 8.2-1 の解とする。</p>
                <p>(1) <InlineMath math="u(x, t)" /> は、区間 <InlineMath math="[x - ct, x + ct]" /> 上の <InlineMath math="f" />、<InlineMath math="g" /> の値だけで決まる。</p>
                <p>(2) <InlineMath math="f" />、<InlineMath math="g" /> がコンパクトな台を持つならば、エネルギー</p>
                <BlockMath math="E(t) = \frac{1}{2}\int_{\mathbb{R}}\big(u_t^2 + c^2u_x^2\big)\,dx" />
                <p>は <InlineMath math="t" /> によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 公式に現れるのは <InlineMath math="f(x \pm ct)" /> と区間 <InlineMath math="[x - ct, x + ct]" /> 上の <InlineMath math="g" /> だけである。</p>
                <p>(2) <InlineMath math="f" />、<InlineMath math="g" /> が <InlineMath math="[-R, R]" /> の外で 0 とすると、(1) より <InlineMath math="|x| > R + ct" /> で <InlineMath math="u = 0" /> である。<InlineMath math="0 \le t \le T" /> では積分範囲を有界区間 <InlineMath math="I = [-R - cT, R + cT]" /> にとれ、被積分関数の <InlineMath math="t" /> 微分は連続なので、積分記号下で微分できる。部分積分（境界項は 0）と方程式から</p>
                <BlockMath math="\begin{aligned} E'(t) &= \int_I\big(u_tu_{tt} + c^2u_xu_{xt}\big)\,dx \\ &= \int_Iu_t\big(u_{tt} - c^2u_{xx}\big)\,dx = 0 \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限伝播速度を、局所的な初速度を与えた例で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.2-3 (局所的な初速度)">
                <p><InlineMath math="f = 0" />、<InlineMath math="g = \mathbf{1}_{[-1,1]}" /> とする（<InlineMath math="g" /> は <InlineMath math="C^1" /> 級でないが、公式はそのまま意味を持つ）。</p>
                <BlockMath math="u(x, t) = \frac{1}{2c}\Big|[x - ct, x + ct] \cap [-1, 1]\Big|" />
                <p>であり（<InlineMath math="|\cdot|" /> は区間の長さ）、<InlineMath math="|x| > 1 + ct" /> では共通部分が空なので <InlineMath math="u = 0" /> である。乱れは速さ <InlineMath math="c" /> で広がり、その外側には届かない。中央では <InlineMath math="u(0, t) = \min(t, 1/c)" /> であり、<InlineMath math="t \ge 1/c" /> で一定値 <InlineMath math="1/c" /> になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-4 (エネルギー保存の確認)">
                <p><InlineMath math="|x| \le 1" /> で <InlineMath math="f(x) = (1 - x^2)^3" />、<InlineMath math="|x| > 1" /> で <InlineMath math="f = 0" /> とし、<InlineMath math="g = 0" /> とする。<InlineMath math="f'(x) = -6x(1 - x^2)^2" />、<InlineMath math="f''(x) = -6(1 - x^2)^2 + 24x^2(1 - x^2)" /> は <InlineMath math="x = \pm 1" /> で 0 なので、<InlineMath math="f \in C^2" /> である。<InlineMath math="t = 0" /> のエネルギーは、ベータ関数 <InlineMath math="\displaystyle \int_0^1x^2(1 - x^2)^4dx = \frac{1}{2}B(\frac{3}{2}, 5) = \frac{128}{3465}" /> を使って</p>
                <BlockMath math="\begin{aligned} E(0) &= \frac{c^2}{2}\int_{-1}^{1}36x^2(1 - x^2)^4\,dx \\ &= 36c^2\cdot\frac{128}{3465} = \frac{512c^2}{385} \end{aligned}" />
                <p>である。<InlineMath math="t > 0" /> では <InlineMath math="u = \frac{1}{2}(f(x - ct) + f(x + ct))" /> なので、<InlineMath math="u_t" /> と <InlineMath math="u_x" /> を計算すると交差項 <InlineMath math="f'(x - ct)f'(x + ct)" /> が打ち消し合い</p>
                <BlockMath math="u_t^2 + c^2u_x^2 = \frac{c^2}{2}\Big(f'(x - ct)^2 + f'(x + ct)^2\Big)" />
                <p>となる。積分すると <InlineMath math="E(t) = \frac{c^2}{2}\int f'^2 = E(0)" /> であり、確かに保存されている。さらに <InlineMath math="t > 1/c" /> では2つの山の台 <InlineMath math="[ct - 1, ct + 1]" /> と <InlineMath math="[-ct - 1, -ct + 1]" /> が交わらないので、<InlineMath math="\frac{1}{2}\int u_t^2 = \frac{c^2}{4}\int f'^2" /> となり、運動エネルギーと位置エネルギーが半分ずつになる（<InlineMath math="t = 0" /> では全部が位置エネルギーである）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>波動方程式をフーリエ変換すると各周波数で単振動になり、ダランベールの公式が得られる。</li>
                    <li><InlineMath math="f \in C^2" />、<InlineMath math="g \in C^1" /> のとき、ダランベールの公式は唯一の <InlineMath math="C^2" /> 級の解を与える（一意性は特性座標で示す）。</li>
                    <li>解は区間 <InlineMath math="[x - ct, x + ct]" /> 上の初期値だけで決まり、乱れは速さ <InlineMath math="c" /> でしか広がらない。</li>
                    <li>エネルギー <InlineMath math="\frac{1}{2}\int(u_t^2 + c^2u_x^2)dx" /> は保存される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
