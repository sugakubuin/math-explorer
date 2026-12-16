import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_18_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="X_1, \ldots, X_{200}" /> が独立で <InlineMath math="[0, 1]" /> に値をとる。標本平均が期待値より <InlineMath math="0.1" /> 以上大きくなる確率の、ヘフディングの不等式による上界を求めよ。</p>
                    <ExerciseSolution>
                        <p>和が期待値より <InlineMath math="20" /> 以上大きい確率だから、上界は <InlineMath math="\exp(-2 \cdot 20^2 / 200) = e^{-4} \approx 0.018" /> である（Theorem 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>マルチンゲールの定義を述べよ。また、独立で平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2" /> の <InlineMath math="\xi_i" /> の和 <InlineMath math="S_n" /> について、<InlineMath math="S_n^2 - n \sigma^2" /> がマルチンゲールであることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>可積分な適合列で <InlineMath math="E[M_{n+1} \mid \mathcal{F}_n] = M_n" /> を満たすものである（Definition 4.3-1）。</p>
                        <p className="mt-2"><InlineMath math="S_{n+1}^2 = S_n^2 + 2 S_n \xi_{n+1} + \xi_{n+1}^2" /> の条件付き期待値は、<InlineMath math="S_n^2 + 0 + \sigma^2" /> である。<InlineMath math="(n+1)\sigma^2" /> を引くと <InlineMath math="S_n^2 - n\sigma^2" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="[0,1]" /> に値をとる <InlineMath math="n" /> 変数の関数 <InlineMath math="\displaystyle \max_i x_i" /> と <InlineMath math="\displaystyle \frac1n \sum x_i" /> について、有界差分の定数 <InlineMath math="c_i" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>最大値は、1つの座標を変えると最大 <InlineMath math="1" /> 変わるので <InlineMath math="c_i = 1" /> である。平均は最大 <InlineMath math="1/n" /> 変わるので <InlineMath math="c_i = 1/n" /> である（Definition 4.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="N" /> が平均 <InlineMath math="\lambda" /> のポアソン分布に従い、<InlineMath math="a > \lambda" /> とする。チェルノフの方法で次を示せ。</p>
                    <BlockMath math="P(N \geq a) \leq e^{-\lambda} \Big( \frac{e \lambda}{a} \Big)^a" />
                    <ExerciseSolution>
                        <p><InlineMath math="E[e^{\theta N}] = \exp(\lambda (e^{\theta} - 1))" /> だから、<InlineMath math="P(N \geq a) \leq \exp(-\theta a + \lambda (e^{\theta} - 1))" /> である（Proposition 4.1-1）。右辺は <InlineMath math="e^{\theta} = a/\lambda" /> で最小になる。<InlineMath math="a > \lambda" /> より <InlineMath math="\theta > 0" /> である。代入すると <InlineMath math="\exp(-a \log(a/\lambda) + a - \lambda)" /> となり、結論を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p>成功確率 <InlineMath math="0.001" /> の独立な試行を <InlineMath math="10000" /> 回行う。成功回数が平均より <InlineMath math="20" /> 以上多くなる確率を、ベルンシュタインの不等式で評価せよ。</p>
                    <ExerciseSolution>
                        <p>分散の和は <InlineMath math="v = 10000 \times 0.001 \times 0.999 = 9.99" />、<InlineMath math="M = 1" />、<InlineMath math="t = 20" /> である。指数は</p>
                        <BlockMath math="\frac{t^2}{2 (v + M t/3)} = \frac{400}{2 \times 16.66} \approx 12.0" />
                        <p className="mt-2">だから、確率は <InlineMath math="e^{-12}" /> 程度以下である（Theorem 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p>対称ランダムウォーク <InlineMath math="S_n" /> が <InlineMath math="a" /> か <InlineMath math="-b" />（<InlineMath math="a, b" /> は正の整数）に初めて達する時刻を <InlineMath math="\tau" /> とする。<InlineMath math="E[\tau] = ab" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S_n^2 - n" /> はマルチンゲールだから、<InlineMath math="\tau \wedge n" /> に任意抽出定理を使うと <InlineMath math="E[S_{\tau \wedge n}^2] = E[\tau \wedge n]" /> である（Theorem 4.3-1）。<InlineMath math="n \to \infty" /> で、左辺は有界収束定理、右辺は単調収束定理より <InlineMath math="E[S_{\tau}^2] = E[\tau]" /> となる。</p>
                        <p className="mt-2"><InlineMath math="a" /> に達する確率は <InlineMath math="b/(a+b)" /> だから</p>
                        <BlockMath math="E[S_{\tau}^2] = a^2 \frac{b}{a+b} + b^2 \frac{a}{a+b} = ab" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="m" /> 個の独立な値を引き、現れた異なる値の個数を <InlineMath math="Z" /> とする。<InlineMath math="P(Z - EZ \geq t)" /> を評価せよ。</p>
                    <ExerciseSolution>
                        <p>1つの値を変えると <InlineMath math="Z" /> の変化は <InlineMath math="1" /> 以下だから、<InlineMath math="c_i = 1" /> である。マクディアーミッドの不等式より、<InlineMath math="P(Z - EZ \geq t) \leq e^{-2t^2/m}" /> である（Theorem 4.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="X_1, \ldots, X_n" />（<InlineMath math="n \geq 2" />）が平均 <InlineMath math="0" /> で分散パラメータ <InlineMath math="v" /> の劣ガウス型ならば、独立性を仮定せずに次が成り立つことを示せ。</p>
                    <BlockMath math="E \big[ \max_{i \leq n} X_i \big] \leq \sqrt{2 v \log n}" />
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda > 0" /> とする。イェンセンの不等式と、最大値を和で抑えることより</p>
                        <BlockMath math="\begin{aligned} e^{\lambda E \max X_i} &\leq E \big[ e^{\lambda \max X_i} \big] \\ &\leq \sum_i E \big[ e^{\lambda X_i} \big] \leq n e^{\lambda^2 v / 2} \end{aligned}" />
                        <p className="mt-2">である。よって <InlineMath math="E \max X_i \leq (\log n)/\lambda + \lambda v/2" /> となる。<InlineMath math="\lambda = \sqrt{2 (\log n)/v}" /> とすれば結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>非負の劣マルチンゲール <InlineMath math="(M_k)" /> が <InlineMath math="E[M_n^2] < \infty" /> を満たすとする。<InlineMath math="\displaystyle M^* = \max_{k \leq n} M_k" /> について <InlineMath math="E[(M^*)^2] \leq 4 E[M_n^2]" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>ドゥーブの不等式の証明より、<InlineMath math="x > 0" /> で <InlineMath math="x P(M^* \geq x) \leq E[M_n ; M^* \geq x]" /> が成り立つ（Theorem 4.3-2 の Proof）。凸性より各 <InlineMath math="M_k" /> は2乗可積分で、<InlineMath math="E[(M^*)^2]" /> は有限である。裾の公式とフビニの定理より</p>
                        <BlockMath math="\begin{aligned} E[(M^*)^2] &= \int_0^{\infty} 2x P(M^* \geq x) \, dx \\ &\leq 2 E[M_n M^*] \end{aligned}" />
                        <p className="mt-2">である。コーシー＝シュワルツの不等式より右辺は <InlineMath math="2 (E M_n^2)^{1/2} (E (M^*)^2)^{1/2}" /> 以下である。両辺を整理して結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="X" /> を <InlineMath math="\mathbb{R}^n" /> の標準正規ベクトルとし、<InlineMath math="f" /> を有界な勾配をもつ連続微分可能な関数とする。<InlineMath math="\mathrm{Var}(f(X)) \leq E|\nabla f(X)|^2" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>共分散公式で <InlineMath math="g = f" /> とする（Lemma 4.5-1）。コーシー＝シュワルツの不等式より</p>
                        <BlockMath math="\begin{aligned} &E \langle \nabla f(X), \nabla f(X_{\theta}) \rangle \\ &\quad \leq \big( E|\nabla f(X)|^2 \, E|\nabla f(X_{\theta})|^2 \big)^{1/2} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="X_{\theta}" /> は <InlineMath math="X" /> と同じ分布をもつので、右辺は <InlineMath math="E|\nabla f(X)|^2" /> である。<InlineMath math="\theta" /> について <InlineMath math="0" /> から <InlineMath math="1" /> まで積分して結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
