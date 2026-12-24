import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_5_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>区間 <InlineMath math="(0, \pi)" /> 上の、白色雑音（<InlineMath math="q_k = 1" />）で駆動される加法的ノイズの熱方程式の定常解について、点 <InlineMath math="x" /> での分散は <InlineMath math="\displaystyle\sum_{k=1}^\infty\frac{1}{\pi k^2}\sin^2(kx)" /> で与えられる。中点 <InlineMath math="x = \pi/2" /> での値を求めよ。ただし、<InlineMath math="\displaystyle\sum_{k\ \text{奇数}}\frac{1}{k^2} = \frac{\pi^2}{8}" /> を用いてよい。（Proposition 4.1-2、Example 4.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = \pi/2" /> では、<InlineMath math="\sin^2(k\pi/2)" /> は、<InlineMath math="k" /> が奇数のとき <InlineMath math="1" />、偶数のとき <InlineMath math="0" /> である。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} \sum_{k=1}^\infty\frac{\sin^2(k\pi/2)}{\pi k^2} &= \frac1\pi\sum_{k\ \text{奇数}}\frac{1}{k^2} \\ &= \frac1\pi\cdot\frac{\pi^2}{8} = \frac\pi8 \approx 0.3927 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>関数 <InlineMath math="F : \mathbb{R} \to \mathbb{R}" /> が<b>リプシッツ連続</b>であることの定義を述べよ。<InlineMath math="F(x) = \sin x" /> がリプシッツ連続であることを示し、<InlineMath math="F(x) = x^2" /> が <InlineMath math="\mathbb{R}" /> 全体ではリプシッツ連続でないが、各有界区間 <InlineMath math="[-R, R]" /> では局所的にリプシッツ連続であることを示せ。（Definition 4.2-1、Definition 4.5-1）</p>
                    <ExerciseSolution>
                        <p>ある定数 <InlineMath math="L" /> が存在して、すべての <InlineMath math="x, y" /> について <InlineMath math="|F(x) - F(y)| \le L|x - y|" /> が成り立つとき、<InlineMath math="F" /> はリプシッツ連続である。</p>
                        <p><InlineMath math="F = \sin" /> では、平均値の定理により <InlineMath math="|\sin x - \sin y| = |\cos\xi||x - y| \le |x - y|" /> なので、<InlineMath math="L = 1" /> のリプシッツ連続である。</p>
                        <p><InlineMath math="F(x) = x^2" /> では、<InlineMath math="|F(x) - F(y)| = |x + y||x - y|" /> で、<InlineMath math="|x + y|" /> は <InlineMath math="\mathbb{R}" /> で有界でないので、リプシッツ連続でない。<InlineMath math="[-R, R]" /> 上では、<InlineMath math="|x + y| \le 2R" /> なので、<InlineMath math="L = 2R" /> で局所的にリプシッツ連続である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>関数 <InlineMath math="h : [0, 1] \to \mathbb{R}" /> が <InlineMath math="\alpha" /> 次ヘルダー連続（<InlineMath math="0 < \alpha \le 1" />）であることの定義を述べよ。<InlineMath math="h(t) = \sqrt t" /> が <InlineMath math="\dfrac12" /> 次ヘルダー連続で、リプシッツ連続でないことを示せ。また、確率過程 <InlineMath math="X" /> が、ある <InlineMath math="m \ge 2" /> で <InlineMath math="E|X_t - X_s|^{2m} \le C|t - s|^m" /> を満たすとき、コルモゴロフの連続性定理から導かれるヘルダー指数 <InlineMath math="\gamma" /> の範囲を述べよ。（Definition 4.3-1、Theorem 4.3-1）</p>
                    <ExerciseSolution>
                        <p>ある定数 <InlineMath math="C" /> が存在して、すべての <InlineMath math="s, t" /> について <InlineMath math="|h(t) - h(s)| \le C|t - s|^\alpha" /> が成り立つとき、<InlineMath math="h" /> は <InlineMath math="\alpha" /> 次ヘルダー連続である。</p>
                        <p><InlineMath math="\sqrt t" /> では、<InlineMath math="0 \le s \le t" /> について <InlineMath math="\sqrt t - \sqrt s \le \sqrt{t - s}" /> である（両辺を 2 乗して、<InlineMath math="t + s - 2\sqrt{ts} \le t - s" />、すなわち <InlineMath math="s \le \sqrt{ts}" /> に帰着する）。したがって、<InlineMath math="C = 1" /> で <InlineMath math="\dfrac12" /> 次ヘルダー連続である。<InlineMath math="s = 0" /> では、<InlineMath math="\dfrac{\sqrt t - 0}{t - 0} = \dfrac{1}{\sqrt t} \to \infty" />（<InlineMath math="t \to 0" />）なので、リプシッツ連続でない。</p>
                        <p>コルモゴロフの連続性定理は、<InlineMath math="E|X_t - X_s|^p \le C|t - s|^{1+\beta}" /> のとき、<InlineMath math="\gamma < \dfrac\beta p" /> のヘルダー連続な修正が存在することを述べる。ここでは <InlineMath math="p = 2m" />、<InlineMath math="1 + \beta = m" />、つまり <InlineMath math="\beta = m - 1" /> なので、<InlineMath math="\gamma < \dfrac{m - 1}{2m}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>1 次元のブラウン運動 <InlineMath math="B" /> について、<InlineMath math="E|B_t - B_s|^{6} = 15|t - s|^3" /> を用いて、コルモゴロフの連続性定理から、<InlineMath math="B" /> が <InlineMath math="\gamma" /> 次ヘルダー連続な修正をもつ <InlineMath math="\gamma" /> の範囲を求めよ。同様に <InlineMath math="m = 5" />（<InlineMath math="E|B_t - B_s|^{10} = 945|t - s|^5" />）のときの範囲も求め、<InlineMath math="m \to \infty" /> でどの値に近づくかを述べよ。（Theorem 4.3-1、Example 4.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m = 3" />、<InlineMath math="p = 6" /> のとき、<InlineMath math="E|B_t - B_s|^6 = 15|t - s|^3 = 15|t - s|^{1 + 2}" /> なので、<InlineMath math="\beta = 2" /> で、<InlineMath math="\gamma < \dfrac{2}{6} = \dfrac13" /> である。</p>
                        <p><InlineMath math="m = 5" />、<InlineMath math="p = 10" /> のとき、<InlineMath math="\beta = 4" /> で、<InlineMath math="\gamma < \dfrac{4}{10} = \dfrac25" /> である。</p>
                        <p>一般に、<InlineMath math="E|B_t - B_s|^{2m} = (2m - 1)!!\,|t - s|^m" /> で、<InlineMath math="\gamma < \dfrac{m - 1}{2m} = \dfrac12 - \dfrac{1}{2m}" /> である。<InlineMath math="m \to \infty" /> で、これは <InlineMath math="\dfrac12" /> に近づく。したがって、ブラウン運動は、任意の <InlineMath math="\gamma < \dfrac12" /> について <InlineMath math="\gamma" /> 次ヘルダー連続な修正をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\mathbb{R}^d" /> 上の空間に白色（<InlineMath math="\mu(d\xi) = d\xi" />、ルベーグ測度）で、時間にも白色なノイズによる熱方程式のダランの条件 <InlineMath math="\displaystyle\int_{\mathbb{R}^d}\frac{d\xi}{1 + |\xi|^2} < \infty" /> が、<InlineMath math="d = 1" /> で成り立ち、<InlineMath math="d = 2" /> で成り立たないことを示せ。<InlineMath math="d = 1" /> では、積分の値も求めよ。（Theorem 4.4-1、Example 4.4-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d = 1" /> では、次を得る。</p>
                        <BlockMath math="\int_{-\infty}^\infty\frac{d\xi}{1 + \xi^2} = \bigl[\arctan\xi\bigr]_{-\infty}^\infty = \pi < \infty" />
                        <p><InlineMath math="d = 2" /> では、極座標で次を得る。</p>
                        <BlockMath math="\begin{aligned} \int_{\mathbb{R}^2}\frac{d\xi}{1 + |\xi|^2} &= 2\pi\int_0^\infty\frac{r\,dr}{1 + r^2} \\ &= \pi\bigl[\ln(1 + r^2)\bigr]_0^\infty = \infty \end{aligned}" />
                        <p>したがって、ダランの条件は <InlineMath math="d = 1" /> で成り立ち、<InlineMath math="d = 2" /> で成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>幾何ブラウン運動 <InlineMath math="dX = aX\,dt + bX\,dB" />（<InlineMath math="X(0) = x > 0" />）の解 <InlineMath math="X(t) = x\exp\bigl((a - b^2/2)t + bB(t)\bigr)" /> について、<InlineMath math="EX(t)" /> と <InlineMath math="EX(t)^2" /> を求めよ。<InlineMath math="a = -1" />、<InlineMath math="b = 1" />、<InlineMath math="x = 1" />、<InlineMath math="t = 1" /> の値も求めよ。（Example 4.5-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B(t) \sim N(0, t)" /> なので、<InlineMath math="Ee^{cB(t)} = e^{c^2t/2}" /> である。<InlineMath math="c = b" /> とすると、次を得る。</p>
                        <BlockMath math="EX(t) = x\,e^{(a - b^2/2)t}\,e^{b^2t/2} = x\,e^{at}" />
                        <p><InlineMath math="c = 2b" /> とすると、次を得る。</p>
                        <BlockMath math="EX(t)^2 = x^2e^{(2a - b^2)t}\,e^{2b^2t} = x^2e^{(2a + b^2)t}" />
                        <p><InlineMath math="a = -1" />、<InlineMath math="b = 1" />、<InlineMath math="x = 1" />、<InlineMath math="t = 1" /> では、<InlineMath math="EX(1) = e^{-1} \approx 0.368" />、<InlineMath math="EX(1)^2 = e^{-2 + 1} = e^{-1} \approx 0.368" /> である。この例では、平均が減衰するが、2 乗平均は、<InlineMath math="2a + b^2 = -1 < 0" /> なので、同じく減衰する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="dX = -X^3\,dt + dB" />、<InlineMath math="X(0) = 0" /> の解 <InlineMath math="X" /> について、<InlineMath math="m(t) = EX(t)^2" /> とおく。伊藤の公式から <InlineMath math="m'(t) = 1 - 2EX(t)^4" /> であることを用いて、<InlineMath math="m'(t) \le 1 - 2m(t)^2" /> を示し、これから <InlineMath math="m(t) \le \dfrac{1}{\sqrt2}\tanh(\sqrt2\,t)" /> を導け。<InlineMath math="t = 1" /> の上界の値を求めよ。（Theorem 4.5-2、Example 4.5-4）</p>
                    <ExerciseSolution>
                        <p>イェンセンの不等式（または、コーシー＝シュワルツの不等式）により、<InlineMath math="EX^4 \ge (EX^2)^2 = m^2" /> である。したがって、<InlineMath math="m' = 1 - 2EX^4 \le 1 - 2m^2" /> である。</p>
                        <p>比較のため、<InlineMath math="\bar m' = 1 - 2\bar m^2" />、<InlineMath math="\bar m(0) = 0" /> の解を考える。変数分離により、<InlineMath math="\displaystyle\int\dfrac{d\bar m}{1 - 2\bar m^2} = t" /> で、<InlineMath math="\bar m(t) = \dfrac{1}{\sqrt2}\tanh(\sqrt2\,t)" /> である。<InlineMath math="m(0) = \bar m(0) = 0" /> で、<InlineMath math="m' \le 1 - 2m^2" /> なので、比較定理により <InlineMath math="m(t) \le \bar m(t)" /> である。</p>
                        <p><InlineMath math="t = 1" /> では、<InlineMath math="\dfrac{1}{\sqrt2}\tanh(\sqrt2) \approx 0.7071 \times 0.8884 \approx 0.628" /> である。これは、定常状態の <InlineMath math="EX^2 \le \sqrt{EX^4} = \dfrac{1}{\sqrt2} \approx 0.707" /> とも整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>中心化された正規分布に従う確率変数 <InlineMath math="Y \sim N(0, v)" /> について、任意の自然数 <InlineMath math="m" /> で <InlineMath math="EY^{2m} = (2m - 1)!!\,v^m" /> となることを証明せよ。ここで、<InlineMath math="(2m-1)!! = 1 \cdot 3 \cdots (2m - 1)" /> である。これを用いて、<InlineMath math="X_t - X_s" /> が中心化されたガウス変数で、<InlineMath math="E|X_t - X_s|^2 \le C|t - s|^{\theta}" /> を満たすとき、<InlineMath math="E|X_t - X_s|^{2m} \le (2m - 1)!!\,C^m|t - s|^{m\theta}" /> となることを導け。（Proposition 4.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v > 0" /> とし、密度 <InlineMath math="\varphi_v(y) = \dfrac{1}{\sqrt{2\pi v}}e^{-y^2/(2v)}" /> を使う。<InlineMath math="\varphi_v'(y) = -\dfrac yv\varphi_v(y)" /> なので、部分積分により、<InlineMath math="m \ge 1" /> について次を得る。</p>
                        <BlockMath math="\begin{aligned} EY^{2m} &= \int y^{2m-1}\cdot y\varphi_v\,dy = v\int y^{2m-1}\bigl(-\varphi_v'\bigr)\,dy \\ &= v(2m - 1)\int y^{2m-2}\varphi_v\,dy = (2m - 1)\,v\,EY^{2m-2} \end{aligned}" />
                        <p>境界項は、<InlineMath math="y^{2m-1}\varphi_v(y) \to 0" />（<InlineMath math="y \to \pm\infty" />）により消える。<InlineMath math="EY^0 = 1" /> から出発して、帰納法で <InlineMath math="EY^{2m} = (2m - 1)(2m - 3)\cdots1\cdot v^m" /> を得る。<InlineMath math="v = 0" /> のときは自明である。</p>
                        <p><InlineMath math="Y = X_t - X_s" />、<InlineMath math="v = E|X_t - X_s|^2 \le C|t - s|^\theta" /> とすると、<InlineMath math="EY^{2m} = (2m - 1)!!\,v^m \le (2m - 1)!!\,C^m|t - s|^{m\theta}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>区間 <InlineMath math="(0, \pi)" /> 上の白色雑音（<InlineMath math="q_k = 1" />）の加法的ノイズの熱方程式の解 <InlineMath math="X(t, x)" />（<InlineMath math="X(0) = 0" />）について、<InlineMath math="0 < h \le 1" />、<InlineMath math="t \ge 0" />、<InlineMath math="x \in (0, \pi)" /> で、次が成り立つことを証明せよ。</p>
                    <BlockMath math="E|X(t + h, x) - X(t, x)|^2 \le 3\sqrt h" />
                    <p>ただし、第 <InlineMath math="k" /> 成分の増分の分散は、<InlineMath math="(1 - e^{-k^2h})^2\dfrac{1 - e^{-2k^2t}}{2k^2} + \dfrac{1 - e^{-2k^2h}}{2k^2}" /> であることを用いてよい。（Proposition 4.3-2、Example 4.3-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle X(t, x) = \displaystyle\sum_kx_k(t)\sqrt{\tfrac2\pi}\sin(kx)" /> で、成分 <InlineMath math="x_k" /> は互いに独立である。したがって、増分の分散は、次のように評価できる。</p>
                        <BlockMath math="\begin{aligned} E|X(t + h, x) - X(t, x)|^2 &= \sum_k\frac2\pi\sin^2(kx)\,v_k \\ &\le \frac2\pi\sum_kv_k \end{aligned}" />
                        <p>ここで <InlineMath math="v_k" /> は、与えられた第 <InlineMath math="k" /> 成分の増分の分散である。<InlineMath math="a = k^2h" /> とおく。<InlineMath math="(1 - e^{-a})^2 \le \min(1, a)" />、<InlineMath math="1 - e^{-2k^2t} \le 1" />、<InlineMath math="1 - e^{-2a} \le \min(1, 2a)" /> なので、次を得る。</p>
                        <BlockMath math="v_k \le \frac{\min(1, a) + \min(1, 2a)}{2k^2} \le \frac{\min(1, 2k^2h)}{k^2}" />
                        <p><InlineMath math="K = \lfloor h^{-1/2} \rfloor" /> とおく。<InlineMath math="h \le 1" /> なので <InlineMath math="K \ge 1" /> で、<InlineMath math="K \ge \dfrac{h^{-1/2}}{2}" /> である（<InlineMath math="\lfloor y \rfloor \ge y/2" />、<InlineMath math="y \ge 1" />）。<InlineMath math="k \le K" /> の項は、<InlineMath math="\dfrac{2k^2h}{k^2} = 2h" /> 以下で、その和は <InlineMath math="2hK \le 2\sqrt h" /> 以下である。<InlineMath math="k > K" /> の項は <InlineMath math="\dfrac{1}{k^2}" /> 以下で、その和は <InlineMath math="\displaystyle\sum_{k > K}\dfrac{1}{k^2} \le \dfrac1K \le 2\sqrt h" /> 以下である。したがって、<InlineMath math="\displaystyle\sum_kv_k \le 4\sqrt h" /> である。</p>
                        <p>以上から、<InlineMath math="E|X(t + h, x) - X(t, x)|^2 \le \dfrac2\pi\cdot4\sqrt h = \dfrac8\pi\sqrt h < 3\sqrt h" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>1 次元の確率微分方程式 <InlineMath math="dX = F(X)\,dt + dB" />（<InlineMath math="B" /> はブラウン運動）で、<InlineMath math="F" /> が連続で、すべての <InlineMath math="x" /> について <InlineMath math="xF(x) \le 0" /> を満たし、解が時刻 <InlineMath math="T" /> まで存在するとする。このとき、<InlineMath math="E|X(t)|^2 \le |X(0)|^2 + t" />（<InlineMath math="0 \le t \le T" />）が成り立つことを、停止時刻による局所化を用いて証明せよ。（Theorem 4.5-2）</p>
                    <ExerciseSolution>
                        <p>伊藤の公式を <InlineMath math="f(x) = x^2" /> に適用して、次を得る。</p>
                        <BlockMath math="\begin{aligned} &|X(t)|^2 \\ &= |X(0)|^2 + \int_0^t\bigl(2X(s)F(X(s)) + 1\bigr)\,ds \\ &\quad + 2\int_0^tX(s)\,dB(s) \end{aligned}" />
                        <p><InlineMath math="\tau_n = \inf\{t : |X(t)| \ge n\}" /> とおく。<InlineMath math="X" /> は連続なので、<InlineMath math="\tau_n \to \infty" /> である（解が <InlineMath math="[0, T]" /> で存在するなら、<InlineMath math="\tau_n \wedge T" /> は <InlineMath math="T" /> に達する）。<InlineMath math="s \le \tau_n" /> では <InlineMath math="|X(s)| \le n" /> なので、停止した確率積分 <InlineMath math="\displaystyle 2\displaystyle\int_0^{t\wedge\tau_n}X\,dB" /> は、有界な被積分関数のマルチンゲールで、期待値が <InlineMath math="0" /> である。</p>
                        <p>仮定 <InlineMath math="xF(x) \le 0" /> より、<InlineMath math="2XF(X) + 1 \le 1" /> なので、次を得る。</p>
                        <BlockMath math="E|X(t \wedge \tau_n)|^2 \le |X(0)|^2 + E(t \wedge \tau_n) \le |X(0)|^2 + t" />
                        <p><InlineMath math="n \to \infty" /> とすると、<InlineMath math="X(t \wedge \tau_n) \to X(t)" />（<InlineMath math="\tau_n \to \infty" />）で、ファトゥの補題により、<InlineMath math="\displaystyle E|X(t)|^2 \le \liminf_nE|X(t \wedge \tau_n)|^2 \le |X(0)|^2 + t" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
