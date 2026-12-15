import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_18_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>次の分布は、最大値の極限としてどの型の吸引域に属するか答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="[0,1]" /> の一様分布。</p>
                    <p className="mt-2">(2) <InlineMath math="x \geq 1" /> で <InlineMath math="P(X > x) = x^{-2}" /> の分布。</p>
                    <p className="mt-2">(3) 指数分布。</p>
                    <ExerciseSolution>
                        <p>(1) ワイブル型 <InlineMath math="\Psi_1" /> である。</p>
                        <p className="mt-2">(2) フレシェ型 <InlineMath math="\Phi_2" /> である。</p>
                        <p className="mt-2">(3) グンベル型 <InlineMath math="\Lambda" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>率 <InlineMath math="2" /> の指数分布（<InlineMath math="P(X > x) = e^{-2x}" />）の最大値 <InlineMath math="M_n" /> について、極限がグンベル分布になる正規化定数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n e^{-2(a_n x + b_n)} = e^{-x}" /> となるようにとればよいので、<InlineMath math="a_n = 1/2" />、<InlineMath math="b_n = (\log n)/2" /> である（Theorem 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p>年最大値がグンベル分布 <InlineMath math="\exp(-e^{-z})" /> に従うとき、再現期間 <InlineMath math="10" /> の再現水準を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\exp(-e^{-z}) = 0.9" /> を解くと <InlineMath math="z = -\log(-\log 0.9) \approx 2.25" /> である（Definition 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="x \geq 1" /> で <InlineMath math="P(X > x) = x^{-3}" /> とする。正規化定数を定め、最大値の極限分布を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_n = n^{1/3}" /> とすると、<InlineMath math="x > 0" /> と大きい <InlineMath math="n" /> で <InlineMath math="n P(X > a_n x) = x^{-3}" /> である。よって <InlineMath math="M_n / n^{1/3}" /> の極限はフレシェ分布 <InlineMath math="\exp(-x^{-3})" /> である（Theorem 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="[0, \theta]" /> の一様分布の最大値について、<InlineMath math="n (M_n - \theta)/\theta" /> の極限分布を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \leq 0" /> で、大きい <InlineMath math="n" /> について</p>
                        <BlockMath math="P\Big( \frac{n (M_n - \theta)}{\theta} \leq x \Big) = \Big( 1 + \frac{x}{n} \Big)^n \to e^x" />
                        <p className="mt-2">である。極限はワイブル分布 <InlineMath math="\Psi_1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p>ロジスティック分布 <InlineMath math="F(x) = 1/(1 + e^{-x})" /> の最大値について、<InlineMath math="M_n - \log n" /> の極限分布を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1 - F(x) = 1/(1 + e^x)" /> だから</p>
                        <BlockMath math="n (1 - F(x + \log n)) = \frac{n}{1 + n e^x} \to e^{-x}" />
                        <p className="mt-2">である。よって極限はグンベル分布 <InlineMath math="\exp(-e^{-x})" /> である（Theorem 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="X" /> が率 <InlineMath math="\lambda" /> の指数分布に従うとき、閾値 <InlineMath math="u" /> の超過分の分布を求め、一般化パレート分布のパラメータを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(X - u > x \mid X > u) = e^{-\lambda (x+u)} / e^{-\lambda u} = e^{-\lambda x}" /> である。これは <InlineMath math="\xi = 0" />、<InlineMath math="\beta = 1/\lambda" /> の一般化パレート分布で、<InlineMath math="u" /> によらない（Definition 6.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>整数値の確率変数 <InlineMath math="X" /> が、すべての整数 <InlineMath math="k \geq 0" /> で <InlineMath math="T(k) = P(X > k) > 0" /> を満たし、<InlineMath math="T(k)/T(k-1) \to 0" /> とする。このとき <InlineMath math="X" /> の分布は、どの極値分布の吸引域にも属さないことを示せ。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="n T(u_n) \to \tau \in (0, \infty)" /> となる <InlineMath math="u_n" /> がないことを示す。<InlineMath math="n_k" /> を <InlineMath math="1/\sqrt{T(k-1) T(k)}" /> の整数部分とする。<InlineMath math="n_k \to \infty" /> で、<InlineMath math="n_k T(k-1) \to \infty" />、<InlineMath math="n_k T(k) \to 0" /> である。<InlineMath math="T(u)" /> の値は、<InlineMath math="T(k-1)" /> 以上か <InlineMath math="T(k)" /> 以下のどちらかなので、<InlineMath math="n_k T(u_{n_k})" /> は正の有限値に収束しない。</p>
                        <p className="mt-2">極値分布 <InlineMath math="G" /> の吸引域に属するならば、<InlineMath math="0 < G(x) < 1" /> となる <InlineMath math="x" /> をとれる。Theorem 6.1-1 より <InlineMath math="n T(a_n x + b_n) \to -\log G(x)" /> となり、上に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p>非増加な <InlineMath math="T(x) = P(X > x)" /> が指数 <InlineMath math="-\alpha < 0" /> の正則変動関数とする。独立な複製の最大値 <InlineMath math="M_n" /> について、<InlineMath math="\log M_n / \log n" /> は <InlineMath math="1/\alpha" /> に確率収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < \alpha' < \alpha < \alpha''" /> とする。正則変動関数の評価より、大きい <InlineMath math="x" /> で <InlineMath math="c x^{-\alpha''} \leq T(x) \leq C x^{-\alpha'}" /> である（Lemma 3.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\beta > 1/\alpha" /> とし、<InlineMath math="\alpha'" /> を <InlineMath math="\beta \alpha' > 1" /> となるようにとる。<InlineMath math="P(M_n > n^{\beta}) \leq n T(n^{\beta}) \leq C n^{1 - \beta \alpha'} \to 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="0 < \beta < 1/\alpha" /> とし、<InlineMath math="\alpha''" /> を <InlineMath math="\beta \alpha'' < 1" /> となるようにとる。<InlineMath math="n T(n^{\beta}) \geq c n^{1 - \beta \alpha''} \to \infty" /> だから</p>
                        <BlockMath math="P(M_n \leq n^{\beta}) = (1 - T(n^{\beta}))^n \leq e^{-n T(n^{\beta})} \to 0" />
                        <p className="mt-2">である。以上より結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="X" /> が一般化パレート分布 <InlineMath math="H_{\xi, \beta}" />（<InlineMath math="0 < \xi < 1" />）に従うとする。閾値 <InlineMath math="u > 0" /> の超過分が <InlineMath math="H_{\xi, \beta + \xi u}" /> に従うことを示し、<InlineMath math="E[X - u \mid X > u]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(X > x) = (1 + \xi x/\beta)^{-1/\xi}" /> だから</p>
                        <BlockMath math="\begin{aligned} P(X - u > x \mid X > u) &= \Big( \frac{\beta + \xi (u + x)}{\beta + \xi u} \Big)^{-1/\xi} \\ &= \Big( 1 + \frac{\xi x}{\beta + \xi u} \Big)^{-1/\xi} \end{aligned}" />
                        <p className="mt-2">となる。期待値は裾の積分で、<InlineMath math="\beta_u = \beta + \xi u" /> とおくと</p>
                        <BlockMath math="E[X - u \mid X > u] = \int_0^{\infty} \Big( 1 + \frac{\xi x}{\beta_u} \Big)^{-1/\xi} dx" />
                        <p className="mt-2">である。<InlineMath math="\xi < 1" /> より積分は収束し、値は <InlineMath math="\beta_u/(1 - \xi)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
