import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_4_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>ルジャンドル多項式 <InlineMath math="P_m" />、<InlineMath math="P_n" /> の区間 <InlineMath math="(-1,1)" /> での直交関係を、ノルムの値も含めて書け。</p>
                    <ExerciseSolution>
                        <p>次が成り立つ（Theorem 4.2-1）。</p>
                        <BlockMath math="\int_{-1}^1P_mP_n\,dx = \frac{2}{2n+1}\,\delta_{mn}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>モニックな直交多項式系が満たす三項間漸化式の形を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p_{-1} = 0" />、<InlineMath math="p_0 = 1" /> として <InlineMath math="p_{n+1} = (x-\alpha_n)p_n - \beta_np_{n-1}" /> である。<InlineMath math="n \ge 1" /> では <InlineMath math="\beta_n > 0" /> である（Theorem 4.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>公式 <InlineMath math="H_n(x) = (-1)^ne^{x^2}\dfrac{d^n}{dx^n}e^{-x^2}" /> を使って <InlineMath math="H_2" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(e^{-x^2})'' = (4x^2-2)e^{-x^2}" /> なので、<InlineMath math="H_2(x) = 4x^2-2" /> である（Corollary 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="x^3" /> をルジャンドル多項式の一次結合で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_1 = x" />、<InlineMath math="P_3 = (5x^3-3x)/2" /> より <InlineMath math="x^3 = (2P_3 + 3x)/5" /> である。したがって</p>
                        <BlockMath math="x^3 = \frac35P_1 + \frac25P_3" />
                        <p>となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>漸化式 <InlineMath math="H_{n+1} = 2xH_n - 2nH_{n-1}" /> から、モニックなエルミート多項式 <InlineMath math="p_n = 2^{-n}H_n" /> の三項間漸化式を求めよ。</p>
                    <ExerciseSolution>
                        <p>両辺を <InlineMath math="2^{n+1}" /> で割ると、次を得る。</p>
                        <BlockMath math="p_{n+1} = x\,p_n - \frac n2\,p_{n-1}" />
                        <p>よって <InlineMath math="\alpha_n = 0" />、<InlineMath math="\beta_n = n/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>重み <InlineMath math="e^{-x}" />、区間 <InlineMath math="(0,\infty)" /> の2点ガウス型求積公式の分点と重みを求めよ。直交多項式は <InlineMath math="L_2(x) = (x^2-4x+2)/2" /> である。</p>
                    <ExerciseSolution>
                        <p>分点は <InlineMath math="L_2" /> の零点 <InlineMath math="x = 2\mp\sqrt{2}" /> である。<InlineMath math="f = 1" /> と <InlineMath math="f = x" /> で公式が正確であることから、<InlineMath math="\lambda_1 + \lambda_2 = 1" />、<InlineMath math="\lambda_1x_1 + \lambda_2x_2 = 1" /> となる。これを解くと</p>
                        <BlockMath math="\lambda_1 = \frac{2+\sqrt{2}}{4}, \quad \lambda_2 = \frac{2-\sqrt{2}}{4}" />
                        <p>である（Theorem 4.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>2点のガウス＝ルジャンドル公式で <InlineMath math="\displaystyle\int_{-1}^1e^xdx" /> を近似し、誤差の公式 <InlineMath math="f^{(4)}(\xi)/135" /> と実際の誤差を比べよ。</p>
                    <ExerciseSolution>
                        <p>近似値は <InlineMath math="e^{-1/\sqrt{3}} + e^{1/\sqrt{3}} \approx 2.3427" />、真の値は <InlineMath math="e - e^{-1} \approx 2.3504" /> で、誤差は約 <InlineMath math="0.0077" /> である。公式では <InlineMath math="e^{\xi}/135" />（<InlineMath math="-1 < \xi < 1" />）で、およそ <InlineMath math="0.0027" /> から <InlineMath math="0.0201" /> の範囲にある。実際の誤差はこの範囲に入る（Theorem 4.4-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>区間 <InlineMath math="(-a,a)" /> の重み <InlineMath math="w" /> が偶関数ならば、モニックな直交多項式は <InlineMath math="p_n(-x) = (-1)^np_n(x)" /> を満たし、三項間漸化式の <InlineMath math="\alpha_n" /> がすべて <InlineMath math="0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q_n(x) = (-1)^np_n(-x)" /> はモニックな <InlineMath math="n" /> 次多項式である。<InlineMath math="w" /> が偶関数なので、変数を <InlineMath math="-x" /> に置き換えると、<InlineMath math="q_n" /> は <InlineMath math="n" /> 次未満のすべての多項式と直交する。一意性より <InlineMath math="q_n = p_n" /> である。すると <InlineMath math="xp_n^2w" /> は奇関数なので <InlineMath math="\langle xp_n, p_n\rangle = 0" />、すなわち <InlineMath math="\alpha_n = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>モニックな <InlineMath math="n" /> 次多項式 <InlineMath math="q" /> の中で、<InlineMath math="\displaystyle\int_Iq^2w\,dx" /> を最小にするものは直交多項式 <InlineMath math="p_n" /> だけであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r = q - p_n" /> は <InlineMath math="n" /> 次未満なので、<InlineMath math="p_n" /> と直交する。したがって</p>
                        <BlockMath math="\int_Iq^2w\,dx = \int_Ip_n^2w\,dx + \int_Ir^2w\,dx" />
                        <p>である。右辺は <InlineMath math="r = 0" /> のとき、かつそのときに限り最小になる。<InlineMath math="w > 0" /> なので、<InlineMath math="\int r^2w = 0" /> ならば <InlineMath math="r = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="n" /> 次の球面調和関数の空間 <InlineMath math="\mathcal{H}_n" /> の元 <InlineMath math="f" /> について、球面上のすべての点 <InlineMath math="\xi" /> で次の不等式が成り立つことを証明せよ。ノルムは <InlineMath math="L^2(S^2)" /> のものである。</p>
                    <BlockMath math="|f(\xi)| \le \sqrt{\frac{2n+1}{4\pi}}\,\|f\|" />
                    <ExerciseSolution>
                        <p>正規直交基底 <InlineMath math="Y_n^m" /> により <InlineMath math="\displaystyle f = \sum_mc_mY_n^m" /> と書くと、<InlineMath math="\displaystyle \|f\|^2 = \sum|c_m|^2" /> である。コーシー・シュワルツの不等式より</p>
                        <BlockMath math="|f(\xi)|^2 \le \sum_m|c_m|^2\sum_m|Y_n^m(\xi)|^2" />
                        <p>となる。加法定理で <InlineMath math="\eta = \xi" /> とすると、<InlineMath math="P_n(1) = 1" /> より <InlineMath math="\displaystyle \sum_m|Y_n^m(\xi)|^2 = (2n+1)/(4\pi)" /> である。これを代入すれば結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
