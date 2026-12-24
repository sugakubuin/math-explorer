import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_5_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>可分な無限次元ヒルベルト空間 <InlineMath math="H" /> の完全正規直交系 <InlineMath math="(e_k)_{k \ge 1}" /> に対し、<InlineMath math="Q_se_k = k^{-s}e_k" /> で定まる作用素 <InlineMath math="Q_s" /> を考える。共分散作用素の類 <InlineMath math="L_1^+(H)" />（正値・自己共役でトレース族の作用素）の定義を述べよ。また、<InlineMath math="Q_s" /> が <InlineMath math="L_1^+(H)" /> に属するための <InlineMath math="s" /> の条件を求め、<InlineMath math="s = 2" /> のとき <InlineMath math="\mathrm{Tr}\,Q_2" /> の値を求めよ。（Definition 1.1-1、Example 1.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_1^+(H)" /> は、<InlineMath math="H" /> 上の有界な自己共役作用素 <InlineMath math="Q" /> で、すべての <InlineMath math="x \in H" /> について <InlineMath math="\langle Qx, x \rangle \ge 0" /> を満たし、トレース <InlineMath math="\displaystyle \mathrm{Tr}\,Q = \displaystyle\sum_{k=1}^\infty\langle Qe_k, e_k \rangle" /> が有限であるものの全体である。</p>
                        <p><InlineMath math="Q_s" /> は正値で自己共役であり、<InlineMath math="\displaystyle \mathrm{Tr}\,Q_s = \displaystyle\sum_{k=1}^\infty k^{-s}" /> である。この級数は <InlineMath math="s > 1" /> のとき収束し、<InlineMath math="s \le 1" /> のとき発散するので、<InlineMath math="Q_s \in L_1^+(H)" /> となる条件は <InlineMath math="s > 1" /> である。</p>
                        <p><InlineMath math="s = 2" /> のとき、バーゼル問題の値から、次を得る。</p>
                        <BlockMath math="\mathrm{Tr}\,Q_2 = \sum_{k=1}^\infty\frac{1}{k^2} = \frac{\pi^2}{6} \approx 1.645" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>ヒルベルト空間 <InlineMath math="H" /> 上のガウス測度 <InlineMath math="N(m, Q)" /> の定義を、特性関数を用いて述べよ。また、<InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="m = 0" />、<InlineMath math="Q = \mathrm{diag}(1, 0)" /> のとき、<InlineMath math="N(m, Q)" /> がどのような測度かを説明せよ。（Definition 1.1-2、Example 1.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m \in H" />、<InlineMath math="Q \in L_1^+(H)" /> とする。<InlineMath math="H" /> 上のボレル確率測度 <InlineMath math="\mu" /> が、すべての <InlineMath math="h \in H" /> について、次を満たすとき、<InlineMath math="\mu" /> を <InlineMath math="N(m, Q)" /> という。</p>
                        <BlockMath math="\int_He^{i\langle x, h \rangle}\,\mu(dx) = \exp\Bigl(i\langle m, h \rangle - \frac12\langle Qh, h \rangle\Bigr)" />
                        <p><InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="Q = \mathrm{diag}(1, 0)" /> では、<InlineMath math="h = (h_1, h_2)" /> について <InlineMath math="\langle Qh, h \rangle = h_1^2" /> なので、特性関数は <InlineMath math="e^{-h_1^2/2}" /> である。これは、<InlineMath math="x_1" /> が標準正規分布に従い、<InlineMath math="x_2 = 0" /> である分布の特性関数と一致する。したがって、<InlineMath math="N(m, Q)" /> は、<InlineMath math="x_1" /> 軸の上に集中した標準正規分布で、<InlineMath math="\mathbb{R}^2" /> の密度関数をもたない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p><InlineMath math="L^2(0, 1)" /> 上のブラウン運動の分布 <InlineMath math="\mu" /> のキャメロン＝マーティン空間 <InlineMath math="H_\mu" /> は、<InlineMath math="h(0) = 0" /> を満たす絶対連続な関数 <InlineMath math="h" /> で、<InlineMath math="h' \in L^2(0, 1)" /> となるものの全体であり、<InlineMath math="\|h\|_{H_\mu} = \|h'\|_{L^2(0,1)}" /> である。関数 <InlineMath math="h(t) = t^2" /> が <InlineMath math="H_\mu" /> に属することを示し、<InlineMath math="\|h\|_{H_\mu}^2" /> の値を求めよ。また、<InlineMath math="h(t) = t^{\beta}" />（<InlineMath math="0 < \beta < 1" />）が <InlineMath math="H_\mu" /> に属するための <InlineMath math="\beta" /> の条件を求めよ。（Example 1.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(t) = t^2" /> は <InlineMath math="h(0) = 0" /> で、<InlineMath math="h'(t) = 2t \in L^2(0, 1)" /> なので、<InlineMath math="H_\mu" /> に属する。このとき、次を得る。</p>
                        <BlockMath math="\|h\|_{H_\mu}^2 = \int_0^14t^2\,dt = \frac43" />
                        <p><InlineMath math="h(t) = t^\beta" /> では <InlineMath math="h'(t) = \beta t^{\beta - 1}" /> で、<InlineMath math="\displaystyle\int_0^1\beta^2t^{2\beta - 2}\,dt" /> が有限であることと、<InlineMath math="2\beta - 2 > -1" />、すなわち <InlineMath math="\beta > \dfrac12" /> であることは同値である。したがって、<InlineMath math="H_\mu" /> に属する条件は <InlineMath math="\dfrac12 < \beta < 1" /> である。<InlineMath math="\beta = \dfrac12" /> では、積分が <InlineMath math="\displaystyle\int_0^1\frac{dt}{4t} = \infty" /> となり、属さない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="L^2(0, 1)" /> 上のブラウン運動の共分散作用素 <InlineMath math="Q" /> の固有値は、<InlineMath math="\lambda_k = \dfrac{1}{(k - 1/2)^2\pi^2}" />（<InlineMath math="k = 1, 2, \ldots" />）である。このとき、<InlineMath math="\mathrm{Tr}\,Q = \dfrac12" /> となることを、<InlineMath math="\displaystyle\sum_{k=1}^\infty\frac{1}{(2k - 1)^2} = \frac{\pi^2}{8}" /> を用いて確かめよ。また、最初の項 <InlineMath math="\lambda_1" /> の値と、<InlineMath math="\lambda_1" /> がトレースに占める割合を求めよ。（Example 1.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda_k = \dfrac{4}{(2k - 1)^2\pi^2}" /> なので、次を得る。</p>
                        <BlockMath math="\mathrm{Tr}\,Q = \frac{4}{\pi^2}\sum_{k=1}^\infty\frac{1}{(2k - 1)^2} = \frac{4}{\pi^2}\cdot\frac{\pi^2}{8} = \frac12" />
                        <p>これは、<InlineMath math="Q" /> の積分核 <InlineMath math="\min(s, t)" /> の対角上の積分 <InlineMath math="\displaystyle\int_0^1t\,dt = \dfrac12" /> とも一致する。</p>
                        <p><InlineMath math="\lambda_1 = \dfrac{4}{\pi^2} \approx 0.4053" /> なので、<InlineMath math="\lambda_1" /> がトレースに占める割合は、<InlineMath math="\dfrac{0.4053}{0.5} \approx 81\%" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="L^2(0, 1)" /> 上のブラウン運動の分布 <InlineMath math="\mu" /> と、<InlineMath math="a(t) = 2t" /> について、<InlineMath math="\mu_a(B) = \mu(B - a)" /> とする。事象 <InlineMath math="A = \{x : x(1) > 2\}" /> について、<InlineMath math="\mu(A)" /> と <InlineMath math="\mu_a(A)" /> を求めよ。また、キャメロン＝マーティンの定理による密度 <InlineMath math="\dfrac{d\mu_a}{d\mu}" /> を用いて、<InlineMath math="\mu_a(A)" /> を積分で表し、値が一致することを確かめよ。標準正規分布の分布関数を <InlineMath math="\Phi" /> とし、<InlineMath math="\Phi(2) \approx 0.97725" /> を用いてよい。（Theorem 1.2-1、Example 1.2-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mu" /> のもとで <InlineMath math="x(1) \sim N(0, 1)" /> なので、<InlineMath math="\mu(A) = 1 - \Phi(2) \approx 0.0228" /> である。<InlineMath math="\mu_a" /> のもとでは <InlineMath math="x(1) \sim N(2, 1)" /> なので、<InlineMath math="\mu_a(A) = P(N(0, 1) + 2 > 2) = \dfrac12" /> である。</p>
                        <p><InlineMath math="a \in H_\mu" /> で <InlineMath math="\displaystyle \|a\|_{H_\mu}^2 = \displaystyle\int_0^14\,dt = 4" /> である。Theorem 1.2-1 より、密度は <InlineMath math="\dfrac{d\mu_a}{d\mu} = \exp\bigl(2x(1) - 2\bigr)" /> である。したがって、<InlineMath math="z = x(1)" /> とし、<InlineMath math="\varphi" /> を標準正規分布の密度として、次を得る。</p>
                        <BlockMath math="\begin{aligned} \mu_a(A) &= \int_2^\infty e^{2z - 2}\varphi(z)\,dz = \int_2^\infty\varphi(z - 2)\,dz \\ &= P(N(0, 1) > 0) = \frac12 \end{aligned}" />
                        <p>ここで <InlineMath math="e^{2z - 2}\varphi(z) = \dfrac{1}{\sqrt{2\pi}}e^{-(z-2)^2/2}" /> を用いた。2 つの値は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="H" /> の完全正規直交系 <InlineMath math="(e_k)" /> と、独立な 1 次元ブラウン運動 <InlineMath math="(\beta_k)" /> により、<InlineMath math="\displaystyle W(t) = \displaystyle\sum_{k=1}^\infty\sqrt{\lambda_k}\,\beta_k(t)\,e_k" /> で <InlineMath math="Q" />-ウィーナー過程を定める。<InlineMath math="\lambda_k = k^{-2}" /> のとき、<InlineMath math="E\|W(t)\|^2" /> と <InlineMath math="E\|W(t) - W(s)\|^2" />（<InlineMath math="s < t" />）を <InlineMath math="s" />、<InlineMath math="t" /> で表せ。<InlineMath math="s = 0.5" />、<InlineMath math="t = 2" /> の値も求めよ。（Definition 1.3-1、Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E\beta_k(t)^2 = t" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned} E\|W(t)\|^2 &= \sum_{k=1}^\infty\lambda_k\,E\beta_k(t)^2 = t\sum_{k=1}^\infty\frac{1}{k^2} \\ &= \frac{\pi^2}{6}\,t \end{aligned}" />
                        <p>増分 <InlineMath math="\beta_k(t) - \beta_k(s)" /> は <InlineMath math="N(0, t - s)" /> に従うので、同様に次を得る。</p>
                        <BlockMath math="E\|W(t) - W(s)\|^2 = \frac{\pi^2}{6}(t - s)" />
                        <p><InlineMath math="s = 0.5" />、<InlineMath math="t = 2" /> では、<InlineMath math="1.5 \cdot \dfrac{\pi^2}{6} \approx 2.467" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="H" /> 上のガウス測度 <InlineMath math="\mu = N(0, Q)" />、<InlineMath math="Qe_k = \lambda_ke_k" /> のもとで、第 1 座標 <InlineMath math="x_1 = \langle x, e_1 \rangle" /> を与えたときの条件付き期待値 <InlineMath math="E[x \mid x_1]" /> を求め、<InlineMath math="E\|x - E[x \mid x_1]\|^2" /> を <InlineMath math="\lambda_k" /> で表せ。<InlineMath math="Q" /> がブラウン運動の共分散作用素（<InlineMath math="\lambda_k = \dfrac{1}{(k - 1/2)^2\pi^2}" />、<InlineMath math="\mathrm{Tr}\,Q = \dfrac12" />）のとき、その値を求めよ。（Definition 1.4-3、Example 1.4-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mu" /> のもとで、座標 <InlineMath math="x_k = \sqrt{\lambda_k}\,\xi_k" />（<InlineMath math="\xi_k" /> は独立な標準正規変数）なので、<InlineMath math="x_k" />（<InlineMath math="k \ge 2" />）は <InlineMath math="x_1" /> と独立で、平均が <InlineMath math="0" /> である。したがって、<InlineMath math="E[x \mid x_1] = x_1e_1" /> である。</p>
                        <p>このとき、<InlineMath math="\displaystyle x - E[x \mid x_1] = \displaystyle\sum_{k \ge 2}x_ke_k" /> なので、次を得る。</p>
                        <BlockMath math="E\|x - E[x \mid x_1]\|^2 = \sum_{k \ge 2}\lambda_k = \mathrm{Tr}\,Q - \lambda_1" />
                        <p>ブラウン運動では、<InlineMath math="\dfrac12 - \dfrac{4}{\pi^2} \approx 0.5 - 0.4053 = 0.0947" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="\dim H = \infty" /> とし、<InlineMath math="\mu = N(0, Q)" />、<InlineMath math="Qe_k = \lambda_ke_k" />、すべての <InlineMath math="k" /> で <InlineMath math="\lambda_k > 0" /> とする。キャメロン＝マーティン空間 <InlineMath math="\displaystyle H_\mu = \Bigl\{h \in H : \displaystyle\sum_k\frac{h_k^2}{\lambda_k} < \infty\Bigr\}" />（<InlineMath math="h_k = \langle h, e_k \rangle" />）について、<InlineMath math="\mu(H_\mu) = 0" /> を証明せよ。（Proposition 1.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mu" /> のもとで、座標 <InlineMath math="x_k = \langle x, e_k \rangle" /> は独立で、<InlineMath math="x_k \sim N(0, \lambda_k)" /> である。<InlineMath math="\xi_k = x_k/\sqrt{\lambda_k}" /> とおくと、<InlineMath math="(\xi_k)" /> は独立な標準正規変数の列である。</p>
                        <p><InlineMath math="x \in H_\mu" /> であることは、<InlineMath math="\displaystyle\sum_k\frac{x_k^2}{\lambda_k} = \sum_k\xi_k^2 < \infty" /> と同値である。<InlineMath math="\xi_k^2" /> は独立同分布で、平均 <InlineMath math="E\xi_k^2 = 1" /> をもつので、大数の強法則により、ほとんど確実に <InlineMath math="\displaystyle \dfrac1n\displaystyle\sum_{k \le n}\xi_k^2 \to 1" /> である。</p>
                        <p>したがって、ほとんど確実に <InlineMath math="\displaystyle\sum_{k \le n}\xi_k^2 \ge \dfrac n2" />（<InlineMath math="n" /> が十分大きいとき）となり、<InlineMath math="\displaystyle\sum_k\xi_k^2 = \infty" /> である。よって、<InlineMath math="\mu(H_\mu) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="\mu = N(0, Q)" />、<InlineMath math="Q \in L_1^+(H)" /> とする。このとき、次を証明せよ。</p>
                    <BlockMath math="\begin{aligned} &\int_H\|x\|^2\,\mu(dx) = \mathrm{Tr}\,Q, \\ &\int_H\|x\|^4\,\mu(dx) = (\mathrm{Tr}\,Q)^2 + 2\,\mathrm{Tr}(Q^2) \end{aligned}" />
                    <p>（Example 1.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Qe_k = \lambda_ke_k" /> とし、<InlineMath math="x_k = \langle x, e_k \rangle = \sqrt{\lambda_k}\,\xi_k" />（<InlineMath math="\xi_k" /> は独立な標準正規変数）と書く。<InlineMath math="\displaystyle \|x\|^2 = \displaystyle\sum_k\lambda_k\xi_k^2" /> である。</p>
                        <p>単調収束定理より、<InlineMath math="\displaystyle E\|x\|^2 = \displaystyle\sum_k\lambda_kE\xi_k^2 = \sum_k\lambda_k = \mathrm{Tr}\,Q" /> である。特に <InlineMath math="\|x\|^2" /> は可積分である。</p>
                        <p><InlineMath math="\xi_k^2" /> の分散は <InlineMath math="E\xi_k^4 - 1 = 2" /> である。独立性から、部分和 <InlineMath math="\displaystyle S_n = \displaystyle\sum_{k \le n}\lambda_k\xi_k^2" /> の分散は <InlineMath math="\displaystyle 2\displaystyle\sum_{k \le n}\lambda_k^2" /> である。<InlineMath math="S_n \to \|x\|^2" /> は <InlineMath math="L^2" /> で収束する（<InlineMath math="\displaystyle\sum\lambda_k^2 \le (\mathrm{Tr}\,Q)^2 < \infty" /> により、分散の和が有限）。したがって、極限で次を得る。</p>
                        <BlockMath math="\mathrm{Var}\bigl(\|x\|^2\bigr) = 2\sum_k\lambda_k^2 = 2\,\mathrm{Tr}(Q^2)" />
                        <p>以上から、<InlineMath math="E\|x\|^4 = \mathrm{Var}(\|x\|^2) + (E\|x\|^2)^2 = 2\,\mathrm{Tr}(Q^2) + (\mathrm{Tr}\,Q)^2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="W" /> を <InlineMath math="Q" />-ウィーナー過程とし、<InlineMath math="T > 0" /> とする。<InlineMath math="\|W(t)\|" /> が劣マルチンゲールであることと、実数値の劣マルチンゲールに対するドゥーブの <InlineMath math="L^2" /> 不等式 <InlineMath math="\displaystyle E\Bigl[\displaystyle\sup_{t \le T}M_t^2\Bigr] \le 4E[M_T^2]" />（<InlineMath math="M_t \ge 0" /> が連続な劣マルチンゲールのとき）を用いて、次を証明せよ。</p>
                    <BlockMath math="E\Bigl[\sup_{t \le T}\|W(t)\|^2\Bigr] \le 4T\,\mathrm{Tr}\,Q" />
                    <p>（Proposition 1.4-4、Example 1.4-6）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W" /> は <InlineMath math="H" /> 値のマルチンゲールである。<InlineMath math="s \le t" /> について、条件付き期待値の性質（ノルムの凸性、Proposition 1.4-3）より、<InlineMath math="\|W(s)\| = \|E[W(t) \mid \mathcal{F}_s]\| \le E[\|W(t)\| \mid \mathcal{F}_s]" /> である。したがって、<InlineMath math="M_t = \|W(t)\|" /> は、非負で連続な劣マルチンゲールである。</p>
                        <p>ドゥーブの <InlineMath math="L^2" /> 不等式を <InlineMath math="M" /> に適用すると、次を得る。</p>
                        <BlockMath math="E\Bigl[\sup_{t \le T}\|W(t)\|^2\Bigr] \le 4E\|W(T)\|^2" />
                        <p>Example 1.3-1 と同様に、<InlineMath math="\displaystyle E\|W(T)\|^2 = \displaystyle\sum_k\lambda_kE\beta_k(T)^2 = T\,\mathrm{Tr}\,Q" /> である。したがって、<InlineMath math="\displaystyle E\Bigl[\displaystyle\sup_{t \le T}\|W(t)\|^2\Bigr] \le 4T\,\mathrm{Tr}\,Q" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
