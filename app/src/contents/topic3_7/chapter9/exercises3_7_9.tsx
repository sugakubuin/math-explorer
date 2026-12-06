import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>公正なコインを 400 回投げ、表の回数を <InlineMath math="X" /> とする。連続性補正つきの正規近似で <InlineMath math="P(X \ge 220)" /> を求めよ。ただし <InlineMath math="\Phi(1.95) \approx 0.9744" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X \sim \mathrm{Bin}(400, 1/2)" /> の平均は 200、分散は 100、標準偏差は 10 である。ド・モアブル＝ラプラスの定理（Corollary 9.1-1）による正規近似で、<InlineMath math="X" /> が整数値であることから <InlineMath math="P(X \ge 220) = P(X > 219.5)" /> と書き直すと</p>
                        <BlockMath math="\begin{aligned} P(X \ge 220) &\approx 1 - \Phi\Big(\frac{219.5 - 200}{10}\Big) \\ &= 1 - \Phi(1.95) \approx 0.0256 \end{aligned}" />
                        <p>である。なお、正確な値は約 0.0255 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p><InlineMath math="U_1, \ldots, U_{48}" /> を <InlineMath math="U(0, 1)" /> の i.i.d. 列とし、<InlineMath math="S = U_1 + \cdots + U_{48}" /> とする。中心極限定理による正規近似で <InlineMath math="P(S \le 25)" /> を求めよ。ただし <InlineMath math="\Phi(0.5) \approx 0.6915" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U(0, 1)" /> の平均は <InlineMath math="1/2" />、分散は <InlineMath math="1/12" /> なので、<InlineMath math="S" /> の平均は 24、分散は <InlineMath math="48/12 = 4" />、標準偏差は 2 である。中心極限定理（Theorem 9.1-1）より</p>
                        <BlockMath math="P(S \le 25) = P\Big(\frac{S - 24}{2} \le 0.5\Big) \approx \Phi(0.5) \approx 0.6915" />
                        <p>である。<InlineMath math="S" /> は連続分布に従うので、連続性補正は不要である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p><InlineMath math="X_n" /> が標準正規分布に従う確率変数 <InlineMath math="X" /> に分布収束し、<InlineMath math="Y_n" /> が定数 2 に確率収束するとする。<InlineMath math="Y_nX_n + Y_n" /> の極限分布を求めよ。</p>
                    <ExerciseSolution>
                        <p>スラツキーの定理（Theorem 9.3-1）の (2) より <InlineMath math="Y_nX_n \xrightarrow{d} 2X" /> である。次に、<InlineMath math="Y_nX_n" /> を分布収束する列、<InlineMath math="Y_n" /> を 2 に確率収束する列として (1) を適用すると</p>
                        <BlockMath math="Y_nX_n + Y_n \xrightarrow{d} 2X + 2" />
                        <p>である。<InlineMath math="2X + 2 \sim \mathcal{N}(2, 4)" /> なので、極限分布は平均 2、分散 4 の正規分布である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="X \sim \mathrm{Po}(100)" /> とする。<InlineMath math="X" /> が <InlineMath math="\mathrm{Po}(1)" /> に従う 100 個の独立な確率変数の和と同じ分布をもつことを用いて、連続性補正つきの正規近似で <InlineMath math="P(X \ge 120)" /> を求めよ。ただし <InlineMath math="\Phi(1.95) \approx 0.9744" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p>ポアソン分布の再生性（Example 4.3-3）より、<InlineMath math="\mathrm{Po}(1)" /> に従う独立な 100 個の和は <InlineMath math="\mathrm{Po}(100)" /> に従う。<InlineMath math="\mathrm{Po}(1)" /> の平均と分散はどちらも 1 なので、和の平均は 100、標準偏差は 10 である。中心極限定理と連続性補正により</p>
                        <BlockMath math="\begin{aligned} P(X \ge 120) &= P(X > 119.5) \\ &\approx 1 - \Phi(1.95) \approx 0.0256 \end{aligned}" />
                        <p>である。正確な値は約 0.0282 で、二項分布の場合（問題 1）より誤差が大きい。ポアソン分布は右に歪んでいるため、右裾の確率が正規近似より大きくなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p>ある量を、標準偏差 2 の誤差を伴う測定器で独立に <InlineMath math="n" /> 回測定し、平均値 <InlineMath math="\bar{X}_n" /> で真の値 <InlineMath math="\mu" /> を推定する。誤差は平均 0 で同分布とする。中心極限定理による正規近似で、<InlineMath math="P(|\bar{X}_n - \mu| \le 0.5) \ge 0.95" /> となるのに必要な最小の <InlineMath math="n" /> を求めよ。ただし <InlineMath math="z_{0.025} = 1.96" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z_n = \sqrt{n}(\bar{X}_n - \mu)/2" /> は近似的に標準正規分布に従う（Theorem 9.1-1）。</p>
                        <BlockMath math="P(|\bar{X}_n - \mu| \le 0.5) = P\Big(|Z_n| \le \frac{0.5\sqrt{n}}{2}\Big)" />
                        <p>なので、<InlineMath math="0.5\sqrt{n}/2 \ge 1.96" />、すなわち <InlineMath math="n \ge (1.96 \times 4)^2 = 61.4656" /> が必要である。よって最小の <InlineMath math="n" /> は 62 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p><InlineMath math="X_k" />（<InlineMath math="k = 1, 2, \ldots" />）を独立とし、<InlineMath math="X_k" /> は区間 <InlineMath math="[-k, k]" /> 上の一様分布に従うとする。<InlineMath math="S_n = X_1 + \cdots + X_n" />、<InlineMath math="s_n^2 = \mathrm{Var}(S_n)" /> とおくとき、リアプノフ条件を確かめて、<InlineMath math="S_n/s_n" /> が標準正規分布に分布収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E[X_k] = 0" />、<InlineMath math="E[X_k^2] = k^2/3" /> であり</p>
                        <BlockMath math="E|X_k|^3 = \frac{1}{2k}\int_{-k}^k |x|^3\,dx = \frac{k^3}{4}" />
                        <p>である。<InlineMath math="\displaystyle s_n^2 = \frac{1}{3}\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{18} \ge \frac{n^3}{9}" /> であり、<InlineMath math="\displaystyle \sum_{k=1}^n k^3 = (n(n+1)/2)^2 \le n^4" /> なので</p>
                        <BlockMath math="\frac{1}{s_n^3}\sum_{k=1}^n E|X_k|^3 \le \frac{n^4/4}{(n^3/9)^{3/2}} = \frac{27}{4\sqrt{n}} \to 0" />
                        <p>となり、リアプノフ条件が成り立つ。Corollary 9.2-1 より、<InlineMath math="S_n/s_n" /> は標準正規分布に分布収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p><InlineMath math="X_1, \ldots, X_{100}" /> を標準正規分布の i.i.d. 列とし、<InlineMath math="V = X_1^2 + \cdots + X_{100}^2" /> とする。<InlineMath math="E[X_1^4] = 3" /> を用いて <InlineMath math="X_1^2" /> の平均と分散を求め、中心極限定理による正規近似で <InlineMath math="P(V \le 120)" /> を求めよ。ただし <InlineMath math="\Phi(1.414) \approx 0.921" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E[X_1^2] = 1" />、<InlineMath math="\mathrm{Var}(X_1^2) = E[X_1^4] - (E[X_1^2])^2 = 3 - 1 = 2" /> である。<InlineMath math="V" /> は i.i.d. 列 <InlineMath math="X_i^2" /> の和なので、平均は 100、分散は 200 である。中心極限定理（Theorem 9.1-1）より</p>
                        <BlockMath math="P(V \le 120) \approx \Phi\Big(\frac{20}{\sqrt{200}}\Big) = \Phi(1.414) \approx 0.921" />
                        <p>である。<InlineMath math="V" /> は自由度 100 のカイ二乗分布に従い、正確な値は約 0.916 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2" />（<InlineMath math="0 < \sigma^2 < \infty" />）の i.i.d. 列とし、<InlineMath math="Z_n = (S_n - n\mu)/(\sigma\sqrt{n})" /> とする。<InlineMath math="Z_n" /> はどんな確率変数にも確率収束しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>ある確率変数 <InlineMath math="Z" /> について <InlineMath math="Z_n \xrightarrow{P} Z" /> と仮定する。<InlineMath math="|Z_{2n} - Z_n| \le |Z_{2n} - Z| + |Z - Z_n|" /> より <InlineMath math="Z_{2n} - Z_n \xrightarrow{P} 0" /> であり、Theorem 6.4-1 より <InlineMath math="Z_{2n} - Z_n \xrightarrow{d} 0" /> である。Theorem 6.4-3 を有界連続関数 <InlineMath math="\cos(tx)" />、<InlineMath math="\sin(tx)" /> に適用すると、すべての <InlineMath math="t" /> で <InlineMath math="\varphi_{Z_{2n} - Z_n}(t) \to 1" /> である。</p>
                        <p className="mt-4">一方、<InlineMath math="Z_n' = (X_{n+1} + \cdots + X_{2n} - n\mu)/(\sigma\sqrt{n})" /> とおくと、<InlineMath math="Z_{2n} = (Z_n + Z_n')/\sqrt{2}" /> であり、<InlineMath math="Z_n" /> と <InlineMath math="Z_n'" /> は互いに素な添字の組の関数なので独立で、同じ分布をもつ。よって <InlineMath math="a = 1/\sqrt{2} - 1" /> とおくと</p>
                        <BlockMath math="\begin{aligned} Z_{2n} - Z_n &= aZ_n + \frac{Z_n'}{\sqrt{2}}, \\ \varphi_{Z_{2n} - Z_n}(t) &= \varphi_{Z_n}(at)\,\varphi_{Z_n}\Big(\frac{t}{\sqrt{2}}\Big) \end{aligned}" />
                        <p>である（Theorem 7.3-4、Proposition 7.1-1）。中心極限定理（Theorem 9.1-1）と Theorem 6.4-3 より、各 <InlineMath math="s" /> で <InlineMath math="\varphi_{Z_n}(s) \to e^{-s^2/2}" /> なので</p>
                        <BlockMath math="\varphi_{Z_{2n} - Z_n}(t) \to \exp\Big(-\frac{(a^2 + 1/2)t^2}{2}\Big)" />
                        <p>である。<InlineMath math="a^2 + 1/2 = 2 - \sqrt{2} > 0" /> なので、<InlineMath math="t \ne 0" /> で右辺は 1 より小さく、前段の結論と矛盾する。よって <InlineMath math="Z_n" /> は確率収束しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2" />（<InlineMath math="0 < \sigma^2 < \infty" />）の i.i.d. 列とし、<InlineMath math="Y_k = X_k - \mu" />、<InlineMath math="s_n^2 = n\sigma^2" /> とおく。すべての <InlineMath math="\varepsilon > 0" /> について</p>
                    <BlockMath math="\lim_{n \to \infty}\frac{1}{s_n^2}\sum_{k=1}^n E\big[Y_k^2\mathbf{1}_{\{|Y_k| > \varepsilon s_n\}}\big] = 0" />
                    <p>が成り立つことを示し、これを用いて <InlineMath math="(S_n - n\mu)/(\sigma\sqrt{n})" /> が標準正規分布に分布収束することを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Y_k" /> は同分布なので、左辺の和の各項は等しく</p>
                        <BlockMath math="\begin{aligned} &\frac{1}{s_n^2}\sum_{k=1}^n E\big[Y_k^2\mathbf{1}_{\{|Y_k| > \varepsilon s_n\}}\big] \\ &= \frac{1}{\sigma^2}E\big[Y_1^2\mathbf{1}_{\{|Y_1| > \varepsilon\sigma\sqrt{n}\}}\big] \end{aligned}" />
                        <p>である。<InlineMath math="W_n = Y_1^2\mathbf{1}_{\{|Y_1| > \varepsilon\sigma\sqrt{n}\}}" /> とおく。各 <InlineMath math="\omega" /> で <InlineMath math="Y_1(\omega)" /> は有限なので、<InlineMath math="\varepsilon\sigma\sqrt{n} \ge |Y_1(\omega)|" /> となる <InlineMath math="n" /> 以降は <InlineMath math="W_n(\omega) = 0" /> であり、<InlineMath math="W_n \to 0" /> が各点で成り立つ。また <InlineMath math="0 \le W_n \le Y_1^2" /> で <InlineMath math="E[Y_1^2] = \sigma^2 < \infty" /> なので、優収束定理（Theorem 3.2-2 (3)）より <InlineMath math="E[W_n] \to 0" /> である。よってリンデベルグ条件が成り立つ。</p>
                        <p className="mt-4"><InlineMath math="Y_k" /> は独立で <InlineMath math="E[Y_k] = 0" />、<InlineMath math="E[Y_k^2] = \sigma^2" /> であり、<InlineMath math="Y_1 + \cdots + Y_n = S_n - n\mu" />、<InlineMath math="s_n = \sigma\sqrt{n}" /> である。したがって、リンデベルグの中心極限定理（Theorem 9.2-1）より <InlineMath math="(S_n - n\mu)/(\sigma\sqrt{n})" /> は標準正規分布に分布収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="X_1, X_2, \ldots" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2" />（<InlineMath math="0 < \sigma^2 < \infty" />）の i.i.d. 列とし、<InlineMath math="g : \mathbb{R} \to \mathbb{R}" /> を連続で、点 <InlineMath math="\mu" /> で微分可能な関数とする。このとき</p>
                    <BlockMath math="\sqrt{n}\big(g(\bar{X}_n) - g(\mu)\big) \xrightarrow{d} g'(\mu)\,W" />
                    <p>を示せ。ただし <InlineMath math="W \sim \mathcal{N}(0, \sigma^2)" /> である（デルタ法）。</p>
                    <ExerciseSolution>
                        <p>関数 <InlineMath math="h" /> を、<InlineMath math="x \ne \mu" /> では <InlineMath math="h(x) = (g(x) - g(\mu))/(x - \mu)" />、<InlineMath math="x = \mu" /> では <InlineMath math="h(\mu) = g'(\mu)" /> と定める。<InlineMath math="h" /> は <InlineMath math="\mu" /> 以外で連続、<InlineMath math="\mu" /> でも微分の定義より連続なので可測であり、すべての <InlineMath math="x" /> で <InlineMath math="g(x) - g(\mu) = h(x)(x - \mu)" /> が成り立つ。よって</p>
                        <BlockMath math="\sqrt{n}\big(g(\bar{X}_n) - g(\mu)\big) = h(\bar{X}_n) \cdot \sqrt{n}(\bar{X}_n - \mu)" />
                        <p>である。</p>
                        <p className="mt-4"><b>第 1 因子</b> 大数の弱法則（Theorem 8.2-2）より <InlineMath math="\bar{X}_n \xrightarrow{P} \mu" /> である。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="h" /> の <InlineMath math="\mu" /> での連続性から <InlineMath math="\delta > 0" /> を、<InlineMath math="|x - \mu| < \delta" /> なら <InlineMath math="|h(x) - g'(\mu)| < \varepsilon" /> となるようにとると</p>
                        <BlockMath math="\begin{aligned} &P(|h(\bar{X}_n) - g'(\mu)| \ge \varepsilon) \\ &\le P(|\bar{X}_n - \mu| \ge \delta) \to 0 \end{aligned}" />
                        <p>なので、<InlineMath math="h(\bar{X}_n) \xrightarrow{P} g'(\mu)" /> である。</p>
                        <p className="mt-4"><b>第 2 因子</b> 中心極限定理（Theorem 9.1-1）より <InlineMath math="Z_n = \sqrt{n}(\bar{X}_n - \mu)/\sigma" /> は標準正規分布に従う <InlineMath math="Z" /> に分布収束する。定数列 <InlineMath math="\sigma" /> は <InlineMath math="\sigma" /> に確率収束するので、スラツキーの定理（Theorem 9.3-1 (2)）より <InlineMath math="\sqrt{n}(\bar{X}_n - \mu) = \sigma Z_n \xrightarrow{d} \sigma Z" /> であり、<InlineMath math="\sigma Z \sim \mathcal{N}(0, \sigma^2)" /> である。</p>
                        <p className="mt-4">最後に、スラツキーの定理 (2) を第 2 因子と第 1 因子に適用すると、<InlineMath math="\sqrt{n}(g(\bar{X}_n) - g(\mu)) \xrightarrow{d} g'(\mu)\sigma Z" /> であり、<InlineMath math="\sigma Z" /> は <InlineMath math="W" /> と同じ分布をもつので主張が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
