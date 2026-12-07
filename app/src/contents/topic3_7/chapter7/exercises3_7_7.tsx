import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>確率変数 <InlineMath math="X" /> の特性関数の定義を述べよ。また <InlineMath math="0 < p < 1" />、<InlineMath math="q = 1 - p" /> として、<InlineMath math="P(X = k) = pq^{k-1}" />（<InlineMath math="k = 1, 2, \ldots" />）に従う <InlineMath math="X" /> の特性関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi_X(t) = E[e^{itX}] = E[\cos tX] + iE[\sin tX]" />（<InlineMath math="t \in \mathbb{R}" />）である（Definition 7.1-1）。</p>
                        <p><InlineMath math="|qe^{it}| = q < 1" /> なので等比級数が収束し</p>
                        <BlockMath math="\begin{aligned} \varphi_X(t) &= \sum_{k=1}^\infty pq^{k-1}e^{itk} = pe^{it}\sum_{j=0}^\infty (qe^{it})^j \\ &= \frac{pe^{it}}{1 - qe^{it}} \end{aligned}" />
                        <p>である。<InlineMath math="t = 0" /> で 1 になることも確かめられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="X \sim \mathcal{N}(0, 1)" /> のとき、<InlineMath math="Y = 3X - 2" /> の特性関数を求めよ。また、それから <InlineMath math="Y" /> の分布を答えよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 7.1-1 (4) と Proposition 7.1-2 より</p>
                        <BlockMath math="\varphi_Y(t) = e^{-2it}\varphi_X(3t) = e^{-2it - 9t^2/2}" />
                        <p>である。これは <InlineMath math="\mathcal{N}(-2, 9)" /> の特性関数 <InlineMath math="e^{i\mu t - \sigma^2t^2/2}" />（Example 7.1-4）なので、一意性定理（Theorem 7.3-2）より <InlineMath math="Y \sim \mathcal{N}(-2, 9)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="X \sim \mathrm{Bin}(n, p)" /> と <InlineMath math="Y \sim \mathrm{Bin}(m, p)" /> が独立のとき、特性関数を用いて <InlineMath math="X + Y" /> の分布を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = 1 - p" /> とする。Theorem 7.3-4 と Example 7.1-1 より</p>
                        <BlockMath math="\varphi_{X+Y}(t) = (q + pe^{it})^n(q + pe^{it})^m = (q + pe^{it})^{n+m}" />
                        <p>であり、これは <InlineMath math="\mathrm{Bin}(n + m, p)" /> の特性関数である。一意性定理より <InlineMath math="X + Y \sim \mathrm{Bin}(n + m, p)" /> である。畳み込みとヴァンデルモンドの恒等式を使う計算が不要になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="X \sim \mathrm{Exp}(\lambda)" /> の特性関数 <InlineMath math="\varphi(t) = \lambda/(\lambda - it)" /> を微分して、<InlineMath math="E[X]" /> と <InlineMath math="\mathrm{Var}(X)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> はすべてのモーメントをもつので Theorem 7.2-1 が使える。<InlineMath math="\varphi(t) = \lambda(\lambda - it)^{-1}" /> を微分すると</p>
                        <BlockMath math="\varphi'(t) = \frac{i\lambda}{(\lambda - it)^2}, \qquad \varphi''(t) = -\frac{2\lambda}{(\lambda - it)^3}" />
                        <p>である。よって <InlineMath math="E[X] = \varphi'(0)/i = 1/\lambda" />、<InlineMath math="E[X^2] = -\varphi''(0) = 2/\lambda^2" /> であり、<InlineMath math="\mathrm{Var}(X) = 2/\lambda^2 - 1/\lambda^2 = 1/\lambda^2" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\psi(t) = \cos^2 t" /> がある確率変数の特性関数であることを示し、その分布を求めよ。また、それが独立な 2 つの確率変数の和の分布であることを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\cos^2 t = (1 + \cos 2t)/2" /> なので</p>
                        <BlockMath math="\psi(t) = \frac{1}{4}e^{-2it} + \frac{1}{2} + \frac{1}{4}e^{2it}" />
                        <p>である。これは <InlineMath math="P(X = -2) = P(X = 2) = 1/4" />、<InlineMath math="P(X = 0) = 1/2" /> となる <InlineMath math="X" /> の特性関数であり、一意性定理より分布はこれに限る。また、<InlineMath math="\pm 1" /> を等確率でとる確率変数の特性関数は <InlineMath math="\cos t" /> なので（Example 7.1-3）、独立な 2 つのそのような確率変数 <InlineMath math="S_1, S_2" /> の和の特性関数は <InlineMath math="\cos^2 t" /> である（Theorem 7.3-4）。実際 <InlineMath math="S_1 + S_2" /> は上の分布に従う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>密度 <InlineMath math="f(z) = \lambda^2 z e^{-\lambda z}" />（<InlineMath math="z > 0" />）の特性関数を直接計算し、それが <InlineMath math="\mathrm{Exp}(\lambda)" /> の特性関数の 2 乗に等しいことを確かめよ。この結果から何がわかるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = \lambda - it" />（<InlineMath math="\mathrm{Re}\,c = \lambda > 0" />）とおく。部分積分で <InlineMath math="\displaystyle \int_0^\infty ze^{-cz}\,dz = \frac{1}{c}\int_0^\infty e^{-cz}\,dz = \frac{1}{c^2}" /> となるので</p>
                        <BlockMath math="\int_0^\infty e^{itz}\lambda^2 z e^{-\lambda z}\,dz = \frac{\lambda^2}{(\lambda - it)^2} = \Big(\frac{\lambda}{\lambda - it}\Big)^2" />
                        <p>である。独立な 2 つの <InlineMath math="\mathrm{Exp}(\lambda)" /> の和の特性関数は Theorem 7.3-4 より右辺に等しいので、一意性定理により、和の密度は <InlineMath math="\lambda^2 z e^{-\lambda z}" /> である。これは Example 4.3-5 の畳み込みの計算と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="X_n" /> を <InlineMath math="\{1/n, 2/n, \ldots, n/n\}" /> 上の一様分布に従う確率変数とする。特性関数を用いて、<InlineMath math="X_n \xrightarrow{d} U(0, 1)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \varphi_n(t) = \frac{1}{n}\sum_{k=1}^n e^{itk/n}" /> は、連続関数 <InlineMath math="x \mapsto e^{itx}" /> の <InlineMath math="[0, 1]" /> 上のリーマン和なので、<InlineMath math="n \to \infty" /> で</p>
                        <BlockMath math="\varphi_n(t) \to \int_0^1 e^{itx}\,dx = \frac{e^{it} - 1}{it} \quad (t \ne 0)" />
                        <p>に収束し、<InlineMath math="t = 0" /> では 1 に収束する。右辺は <InlineMath math="U(0, 1)" /> の特性関数で、原点で連続である（Proposition 7.1-1 (3)）。レヴィの連続性定理（Theorem 7.4-1 (2)）より <InlineMath math="X_n \xrightarrow{d} U(0, 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="P(X = k) = (1-p)^k p" />（<InlineMath math="k = 0, 1, 2, \ldots" />、<InlineMath math="0 < p < 1" />）とする。<InlineMath math="X" /> の確率母関数と期待値を求めよ。</p>
                    <ExerciseSolution>
                        <p>Definition 7.5-1 より、等比級数を計算する。</p>
                        <BlockMath math="G(s) = \sum_{k=0}^{\infty} p (1-p)^k s^k = \frac{p}{1 - (1-p)s}" />
                        <p>微分すると <InlineMath math="G'(s) = p(1-p)/(1 - (1-p)s)^2" /> である。Theorem 7.5-1 (2) より <InlineMath math="E[X] = G'(1) = (1-p)/p" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\varphi" /> がある確率変数の特性関数なら、<InlineMath math="|\varphi|^2" /> と <InlineMath math="\mathrm{Re}\,\varphi" /> も特性関数であることを示せ。ただし、与えられた分布をもつ独立な確率変数が積空間上に構成できることは用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の特性関数を <InlineMath math="\varphi" /> とする。</p>
                        <p>(1) <InlineMath math="X" /> と同じ分布をもち、互いに独立な <InlineMath math="X_1, X_2" /> をとる。Proposition 7.1-1 (4)(2) より <InlineMath math="\varphi_{-X_2}(t) = \varphi(-t) = \overline{\varphi(t)}" /> であり、Theorem 7.3-4 より</p>
                        <BlockMath math="\varphi_{X_1 - X_2}(t) = \varphi(t)\overline{\varphi(t)} = |\varphi(t)|^2" />
                        <p>である。よって <InlineMath math="|\varphi|^2" /> は <InlineMath math="X_1 - X_2" /> の特性関数である。</p>
                        <p className="mt-4">(2) <InlineMath math="X" /> と独立に、<InlineMath math="P(S = 1) = P(S = -1) = 1/2" /> となる <InlineMath math="S" /> をとる。<InlineMath math="\{S = 1\}" /> と <InlineMath math="\{S = -1\}" /> で場合分けし、独立性（Theorem 4.3-1 を実部・虚部に適用）を使うと</p>
                        <BlockMath math="\begin{aligned} \varphi_{SX}(t) &= E[e^{itX}1_{\{S = 1\}}] + E[e^{-itX}1_{\{S = -1\}}] \\ &= \frac{\varphi(t) + \varphi(-t)}{2} = \mathrm{Re}\,\varphi(t) \end{aligned}" />
                        <p>である。よって <InlineMath math="\mathrm{Re}\,\varphi" /> は <InlineMath math="SX" /> の特性関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>ある <InlineMath math="t_0 \ne 0" /> で <InlineMath math="|\varphi_X(t_0)| = 1" /> となるなら、ある実数 <InlineMath math="a" /> について、<InlineMath math="X" /> はほとんど確実に格子 <InlineMath math="\{a + 2\pi k/t_0 : k \in \mathbb{Z}\}" /> に値をとることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi_X(t_0) = e^{i\theta}" />（<InlineMath math="\theta" /> は実数）と書く。<InlineMath math="E[e^{i(t_0X - \theta)}] = e^{-i\theta}\varphi_X(t_0) = 1" /> の実部をとると</p>
                        <BlockMath math="E\big[1 - \cos(t_0X - \theta)\big] = 0" />
                        <p>である。被積分関数は非負なので、Theorem 3.2-1 (4) より <InlineMath math="\cos(t_0X - \theta) = 1" /> a.s. である。<InlineMath math="\cos y = 1" /> となるのは <InlineMath math="y \in 2\pi\mathbb{Z}" /> のときに限るので、<InlineMath math="t_0X - \theta = 2\pi k" />（<InlineMath math="k \in \mathbb{Z}" />）a.s. である。<InlineMath math="a = \theta/t_0" /> とおけば、<InlineMath math="X = a + 2\pi k/t_0" /> a.s. となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={11}>
                    <p><InlineMath math="X_n \xrightarrow{d} X" /> で、実数列 <InlineMath math="a_n \to a" />、<InlineMath math="b_n \to b" /> とする。特性関数を用いて <InlineMath math="a_nX_n + b_n \xrightarrow{d} aX + b" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="\{X_n\}" /> がタイトであることを示す。<InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="\pm M" /> が <InlineMath math="F_X" /> の連続点で <InlineMath math="1 - F_X(M) + F_X(-M) < \varepsilon" /> となる <InlineMath math="M" /> をとると、分布収束より十分大きい <InlineMath math="n" /> では <InlineMath math="P(|X_n| > M) \le 1 - F_n(M) + F_n(-M) < 2\varepsilon" /> である。残りの有限個も含めて <InlineMath math="M" /> を大きくとり直せばよい。</p>
                        <p>Proposition 7.1-1 (4) より <InlineMath math="\varphi_{a_nX_n + b_n}(t) = e^{ib_nt}\varphi_n(a_nt)" /> である。<InlineMath math="t" /> を固定すると、<InlineMath math="|e^{iy} - 1| \le \min(|y|, 2)" /> より</p>
                        <BlockMath math="\begin{aligned} |\varphi_n(a_nt) - \varphi_n(at)| &\le E\big[\min(|a_n - a||t||X_n|,\ 2)\big] \\ &\le |a_n - a||t|M + 2P(|X_n| > M) \end{aligned}" />
                        <p>である。タイトネスより第 2 項は <InlineMath math="n" /> によらず小さくでき、第 1 項は <InlineMath math="n \to \infty" /> で 0 に収束するので、左辺は 0 に収束する。Theorem 7.4-1 (1) より <InlineMath math="\varphi_n(at) \to \varphi_X(at)" />、また <InlineMath math="e^{ib_nt} \to e^{ibt}" /> なので</p>
                        <BlockMath math="\varphi_{a_nX_n + b_n}(t) \to e^{ibt}\varphi_X(at) = \varphi_{aX + b}(t)" />
                        <p>となる。右辺は特性関数なので連続であり、Theorem 7.4-1 (2) より <InlineMath math="a_nX_n + b_n \xrightarrow{d} aX + b" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={12}>
                    <p>子の数の分布が <InlineMath math="P(\xi = k) = (1-p)^k p" />（<InlineMath math="0 < p < 1" />）であるゴルトン＝ワトソン過程の絶滅確率は、<InlineMath math="p < 1/2" /> のとき <InlineMath math="p/(1-p)" />、<InlineMath math="p \geq 1/2" /> のとき <InlineMath math="1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>子の数の母関数は <InlineMath math="G(s) = p/(1 - (1-p)s)" /> である。方程式 <InlineMath math="s = G(s)" /> は次と同値である。</p>
                        <BlockMath math="(1-p) s^2 - s + p = 0" />
                        <p>左辺は <InlineMath math="(s - 1)((1-p)s - p)" /> と因数分解できるので、解は <InlineMath math="s = 1" /> と <InlineMath math="s = p/(1-p)" /> である。</p>
                        <p>Theorem 7.5-2 (1) より、絶滅確率は <InlineMath math="[0, 1]" /> の最小の解である。<InlineMath math="p < 1/2" /> ならば <InlineMath math="p/(1-p) < 1" /> なのでこれが答えである。<InlineMath math="p \geq 1/2" /> ならば <InlineMath math="p/(1-p) \geq 1" /> なので、最小の解は <InlineMath math="1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
