import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_3_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="f(x) = x^3 - x" /> とする。<InlineMath math="\Omega = (-2, 2)" />、<InlineMath math="y = 0.2" /> について、<InlineMath math="y" /> が <InlineMath math="f" /> の正則値であることを確かめ、写像度 <InlineMath math="\deg(f, \Omega, 0.2)" /> を求めよ。（Definition 2.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(\pm 2) = \pm 6" /> なので、<InlineMath math="0.2 \notin f(\partial\Omega)" /> である。方程式 <InlineMath math="x^3 - x = 0.2" /> の解は、数値的に <InlineMath math="x \approx -0.879" />、<InlineMath math="-0.209" />、<InlineMath math="1.088" /> の 3 つで、すべて <InlineMath math="\Omega" /> に入る。</p>
                        <p><InlineMath math="f'(x) = 3x^2 - 1" /> であり、各解で次の値をとる。</p>
                        <BlockMath math="\begin{aligned}f'(-0.879) &\approx 1.32 > 0 \\ f'(-0.209) &\approx -0.87 < 0 \\ f'(1.088) &\approx 2.55 > 0\end{aligned}" />
                        <p>すべて <InlineMath math="f' \ne 0" /> なので、<InlineMath math="0.2" /> は正則値である。符号の和は、<InlineMath math="+1 - 1 + 1 = 1" /> なので、<InlineMath math="\deg(f, \Omega, 0.2) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="B = \{z \in \mathbb{C} : |z| < 2\}" /> とする。<InlineMath math="g(z) = z^3 - 1" /> の写像度 <InlineMath math="\deg(g, B, 0)" /> を、次の 2 通りで求めて一致を確かめよ。（Theorem 2.2-4）</p>
                    <p>（i）零点を直接数える。</p>
                    <p>（ii）<InlineMath math="f(z) = z^3" /> との比較による。</p>
                    <ExerciseSolution>
                        <p>（直接数える方法）<InlineMath math="g" /> の零点は、1 の 3 乗根 <InlineMath math="1" />、<InlineMath math="e^{\pm 2\pi i/3}" /> で、すべて <InlineMath math="B" /> に入る。複素数の微分可能な写像のヤコビ行列式は <InlineMath math="|g'(z)|^2 = 9|z|^4" /> であり、零点では <InlineMath math="9 > 0" /> である。したがって、<InlineMath math="0" /> は正則値で、各零点の符号は <InlineMath math="+1" /> なので、<InlineMath math="\deg(g, B, 0) = 3" /> である。</p>
                        <p>（比較による方法）<InlineMath math="|z| = 2" /> 上で、<InlineMath math="|g(z) - f(z)| = 1" /> であり、<InlineMath math="|f(z) - 0| = |z|^3 = 8" /> である。よって、<InlineMath math="|g - f| < |f - 0|" /> が <InlineMath math="\partial B" /> 上で成り立つ。ルーシェ型定理から、<InlineMath math="\deg(g, B, 0) = \deg(f, B, 0)" /> である。</p>
                        <p><InlineMath math="f(z) = z^3" /> は、正則値 <InlineMath math="y = 1/8" /> に対して、3 つの 3 乗根（ヤコビ行列式が <InlineMath math="9|z|^4 > 0" />）をもつので、<InlineMath math="\deg(f, B, 1/8) = 3" /> である。写像度は <InlineMath math="y" /> について局所一定なので、<InlineMath math="\deg(f, B, 0) = 3" /> になり、2 つの方法の結果は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>単位円周 <InlineMath math="S^1" /> 上の連続関数 <InlineMath math="g(\theta) = \sin\theta + \sin 2\theta" /> について、<InlineMath math="g(\theta) = g(\theta + \pi)" /> となる <InlineMath math="\theta" /> をすべて求めよ。それらが、ボルスク＝ウラムの定理の主張と合っていることを説明せよ。（Theorem 2.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(\theta + \pi) = -\sin\theta + \sin 2\theta" /> である。<InlineMath math="g(\theta) = g(\theta + \pi)" /> から、<InlineMath math="2\sin\theta = 0" /> となり、<InlineMath math="\theta = 0, \pi" /> である。</p>
                        <p>対応する点は、<InlineMath math="(1, 0)" /> と <InlineMath math="(-1, 0)" /> の対蹠点の組で、このとき <InlineMath math="g = \sin 2\theta = 0" /> になる。ボルスク＝ウラムの定理は、<InlineMath math="S^1" /> から <InlineMath math="\mathbb{R}" /> への連続関数について、<InlineMath math="g(x) = g(-x)" /> となる点 <InlineMath math="x" /> の存在を保証する。ここでは、その点が実際に <InlineMath math="x = (\pm 1, 0)" /> として現れている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>任意の <InlineMath math="(a, b) \in \mathbb{R}^2" /> に対し、連立方程式 <InlineMath math="x - \dfrac{1}{2}\sin y = a" />、<InlineMath math="y - \dfrac{1}{2}\cos x = b" /> が解をもつことを、写像度を用いて示せ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G(x, y) = \left(\dfrac{1}{2}\sin y, \dfrac{1}{2}\cos x\right)" />、<InlineMath math="f = I - G" /> とおく。<InlineMath math="\|(x, y)\|_\infty = \max(|x|, |y|)" /> とすると、<InlineMath math="\|G(x, y)\|_\infty \le \dfrac{1}{2}" /> である。</p>
                        <p><InlineMath math="y_0 = (a, b)" /> に対し、<InlineMath math="R > \|y_0\|_\infty + \dfrac{1}{2}" /> をとり、<InlineMath math="\Omega = \{\|x\|_\infty < R\}" /> とする。ホモトピー <InlineMath math="H(t, x) = x - tG(x)" />（<InlineMath math="0 \le t \le 1" />）を考える。<InlineMath math="\|x\|_\infty = R" /> のとき、<InlineMath math="\|H(t, x)\|_\infty \ge R - \dfrac{1}{2} > \|y_0\|_\infty" /> なので、<InlineMath math="H(t, x) \ne y_0" /> である。</p>
                        <p>写像度のホモトピー不変性から、<InlineMath math="\deg(f, \Omega, y_0) = \deg(I, \Omega, y_0) = 1" /> である。<InlineMath math="\|y_0\|_\infty < R" /> より <InlineMath math="y_0 \in \Omega" /> なので、写像度が <InlineMath math="0" /> でないことから、<InlineMath math="f(x) = y_0" /> の解が <InlineMath math="\Omega" /> に存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>無限数列の空間 <InlineMath math="\ell^2" /> の作用素 <InlineMath math="L_1x = (3x_1, \dfrac{x_2}{2}, \dfrac{x_3}{3}, \dots)" /> と <InlineMath math="L_2x = (3x_1, 2x_2, \dfrac{x_3}{2}, \dfrac{x_4}{3}, \dots)" /> について、単位球 <InlineMath math="\Omega = \{\|x\| < 1\}" /> でのルレ＝シャウダー写像度 <InlineMath math="\deg(I - L_1, \Omega, 0)" />、<InlineMath math="\deg(I - L_2, \Omega, 0)" /> を求めよ。（Theorem 2.4-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_1" /> と <InlineMath math="L_2" /> は対角作用素で、対角成分が <InlineMath math="0" /> に収束するのでコンパクトである。固有値は、<InlineMath math="L_1" /> で <InlineMath math="3, \dfrac{1}{2}, \dfrac{1}{3}, \dots" />、<InlineMath math="L_2" /> で <InlineMath math="3, 2, \dfrac{1}{2}, \dfrac{1}{3}, \dots" /> であり、どちらも <InlineMath math="1" /> を固有値にもたない。よって、<InlineMath math="I - L_j" /> は可逆で、唯一の零点 <InlineMath math="0" /> は <InlineMath math="\Omega" /> の内部にある。</p>
                        <p>ルレ＝シャウダーの公式では、<InlineMath math="1" /> より大きい固有値 <InlineMath math="\mu" /> の重複度の総和を <InlineMath math="m" /> として、写像度は <InlineMath math="(-1)^m" /> である。<InlineMath math="L_1" /> では <InlineMath math="m = 1" />（固有値 <InlineMath math="3" />）なので、<InlineMath math="\deg(I - L_1, \Omega, 0) = -1" /> である。<InlineMath math="L_2" /> では <InlineMath math="m = 2" />（固有値 <InlineMath math="3" /> と <InlineMath math="2" />）なので、<InlineMath math="\deg(I - L_2, \Omega, 0) = +1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>多項式 <InlineMath math="p(z) = z^4 + 6z + 3" /> について、<InlineMath math="|z| < 1" /> にある零点の個数と、<InlineMath math="1 < |z| < 2" /> にある零点の個数を、ルーシェ型の定理（Theorem 2.2-4）で求めよ。零点は重複を込めて数える。（Example 2.2-3）</p>
                    <ExerciseSolution>
                        <p>（<InlineMath math="|z| < 1" />）<InlineMath math="f(z) = 6z" />、<InlineMath math="g = p" /> とおく。<InlineMath math="|z| = 1" /> 上で、<InlineMath math="|g - f| = |z^4 + 3| \le 4" /> であり、<InlineMath math="|f| = 6" /> なので、<InlineMath math="|g - f| < |f|" /> である。よって、<InlineMath math="\deg(p, \{|z| < 1\}, 0) = \deg(6z, \{|z| < 1\}, 0) = 1" /> であり、零点は 1 個である。</p>
                        <p>（<InlineMath math="|z| < 2" />）<InlineMath math="f(z) = z^4" /> とおく。<InlineMath math="|z| = 2" /> 上で、<InlineMath math="|p - f| = |6z + 3| \le 15" /> であり、<InlineMath math="|f| = 16" /> である。よって、<InlineMath math="|z| < 2" /> の零点の個数は <InlineMath math="z^4" /> と同じ <InlineMath math="4" /> 個である。</p>
                        <p><InlineMath math="|z| = 1" /> 上に零点があるとすると、<InlineMath math="6z = -(z^4 + 3)" /> から <InlineMath math="6 \le 4" /> となって矛盾するので、零点は <InlineMath math="|z| = 1" /> 上にない。したがって、<InlineMath math="1 < |z| < 2" /> の零点は、<InlineMath math="4 - 1 = 3" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="f : \mathbb{R}^3 \to \mathbb{R}^3" /> を <InlineMath math="f(x) = (x_1^3 + x_2,\ x_2^3 - x_3,\ x_3^3 + x_1)" /> とする。<InlineMath math="f" /> が全射であることを、写像度を用いて示せ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|x\|^2 = x_1^2 + x_2^2 + x_3^2" /> とする。まず、<InlineMath math="\langle f(x), x\rangle = x_1^4 + x_2^4 + x_3^4 + x_1x_2 - x_2x_3 + x_3x_1" /> である。コーシー＝シュワルツの不等式から <InlineMath math="x_1^4 + x_2^4 + x_3^4 \ge \dfrac{1}{3}\|x\|^4" /> であり、<InlineMath math="|x_1x_2| + |x_2x_3| + |x_3x_1| \le \|x\|^2" /> なので、次を得る。</p>
                        <BlockMath math="\langle f(x), x\rangle \ge \frac{1}{3}\|x\|^4 - \|x\|^2" />
                        <p><InlineMath math="H(t, x) = tf(x) + (1 - t)x" /> とおくと、<InlineMath math="\langle H(t, x), x\rangle \ge t\left(\dfrac{1}{3}\|x\|^4 - \|x\|^2\right) + (1 - t)\|x\|^2" /> である。<InlineMath math="R \ge \sqrt{6}" /> ならば <InlineMath math="\dfrac{1}{3}R^4 - R^2 \ge R^2" /> なので、<InlineMath math="\|x\| = R" /> 上で、<InlineMath math="\langle H(t, x), x\rangle \ge R^2" /> であり、<InlineMath math="\|H(t, x)\| \ge R" /> である。</p>
                        <p>任意の <InlineMath math="y" /> に対し、<InlineMath math="R > \max(\sqrt{6}, \|y\|)" /> をとる。<InlineMath math="\|x\| = R" /> 上で <InlineMath math="H(t, x) \ne y" /> なので、ホモトピー不変性から、<InlineMath math="\deg(f, B_R, y) = \deg(I, B_R, y) = 1 \ne 0" /> である。したがって、<InlineMath math="f(x) = y" /> は解をもち、<InlineMath math="f" /> は全射である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な開集合、<InlineMath math="f : \overline{\Omega} \to \mathbb{R}^n" /> を連続とし、<InlineMath math="y \notin f(\partial\Omega)" /> かつ <InlineMath math="\deg(f, \Omega, y) \ne 0" /> とする。連続写像 <InlineMath math="g : \overline{\Omega} \to \mathbb{R}^n" /> が <InlineMath math="\displaystyle \max_{\overline{\Omega}}|g - f| < \operatorname{dist}(y, f(\partial\Omega))" /> を満たすとき、<InlineMath math="g(x) = y" /> は <InlineMath math="\Omega" /> に解をもつことを証明せよ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d = \operatorname{dist}(y, f(\partial\Omega)) > 0" /> とする（<InlineMath math="f(\partial\Omega)" /> はコンパクトで <InlineMath math="y \notin f(\partial\Omega)" /> なので、<InlineMath math="d > 0" /> である）。ホモトピー <InlineMath math="h(t, x) = (1 - t)f(x) + tg(x)" /> を考える。</p>
                        <p><InlineMath math="x \in \partial\Omega" /> のとき、<InlineMath math="|h(t, x) - y| \ge |f(x) - y| - t|g(x) - f(x)| \ge d - \max|g - f| > 0" /> なので、<InlineMath math="h(t, x) \ne y" /> である。</p>
                        <p>写像度のホモトピー不変性から、<InlineMath math="\deg(g, \Omega, y) = \deg(f, \Omega, y) \ne 0" /> である。したがって、写像度の解の存在性から、<InlineMath math="g(x) = y" /> の解が <InlineMath math="\Omega" /> に存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>次数 <InlineMath math="n \ge 1" /> の複素係数の多項式 <InlineMath math="p(z) = z^n + a_{n-1}z^{n-1} + \dots + a_0" /> が、複素数の零点をもつことを、写像度を用いて証明せよ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle R > 1 + \displaystyle \sum_k|a_k|" /> とし、<InlineMath math="B_R = \{|z| < R\}" /> とおく。ホモトピー <InlineMath math="H(t, z) = z^n + t(a_{n-1}z^{n-1} + \dots + a_0)" /> を考える。</p>
                        <p><InlineMath math="|z| = R" /> 上で、<InlineMath math="\displaystyle |H(t, z)| \ge R^n - \displaystyle \sum_k|a_k|R^{n-1} = R^{n-1}\left(R - \sum_k|a_k|\right) > 0" /> である。よって、<InlineMath math="H(t, z) \ne 0" /> であり、<InlineMath math="\deg(p, B_R, 0) = \deg(z^n, B_R, 0)" /> である。</p>
                        <p><InlineMath math="z^n" /> の写像度を求める。<InlineMath math="\varepsilon > 0" /> を小さくとると、<InlineMath math="z^n = \varepsilon" /> の解は、<InlineMath math="n" /> 個の <InlineMath math="n" /> 乗根で、すべて <InlineMath math="B_R" /> に入る。ヤコビ行列式は <InlineMath math="|nz^{n-1}|^2 > 0" /> なので、各解の符号は <InlineMath math="+1" /> であり、<InlineMath math="\deg(z^n, B_R, \varepsilon) = n" /> である。写像度は <InlineMath math="y" /> について局所一定なので、<InlineMath math="\deg(z^n, B_R, 0) = n" /> である。</p>
                        <p>したがって、<InlineMath math="\deg(p, B_R, 0) = n \ne 0" /> であり、<InlineMath math="p(z) = 0" /> は <InlineMath math="B_R" /> に解をもつ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="B = \{x \in \mathbb{R}^n : |x| < 1\}" /> とし、<InlineMath math="f : \overline{B} \to \mathbb{R}^n" /> を連続で <InlineMath math="\partial B" /> 上 <InlineMath math="f(x) = x" /> を満たすものとする。このとき、<InlineMath math="f(\overline{B}) \supset \overline{B}" /> であることを証明せよ。（Theorem 2.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y \in \partial B" /> ならば、<InlineMath math="f(y) = y" /> なので、<InlineMath math="y \in f(\overline{B})" /> である。以下、<InlineMath math="y \in B" /> とする。</p>
                        <p>ホモトピー <InlineMath math="H(t, x) = (1 - t)x + tf(x)" /> を考える。<InlineMath math="x \in \partial B" /> のとき、<InlineMath math="H(t, x) = x" /> なので、<InlineMath math="|H(t, x)| = 1 > |y|" /> であり、<InlineMath math="H(t, x) \ne y" /> である。</p>
                        <p>写像度のホモトピー不変性から、<InlineMath math="\deg(f, B, y) = \deg(I, B, y) = 1 \ne 0" /> である。したがって、<InlineMath math="f(x) = y" /> は <InlineMath math="B" /> に解をもち、<InlineMath math="y \in f(\overline{B})" /> である。<InlineMath math="y \in B" /> は任意だったので、<InlineMath math="B \subset f(\overline{B})" /> であり、両者を合わせて <InlineMath math="\overline{B} \subset f(\overline{B})" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
