import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>随伴作用素の定義式を述べ、<InlineMath math="(ST)^\ast" /> と <InlineMath math="\|T^\ast T\|" /> を <InlineMath math="S, T" /> の言葉で表せ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="x, y" /> で <InlineMath math="\langle Tx,y\rangle = \langle x,T^\ast y\rangle" /> を満たす有界作用素が <InlineMath math="T^\ast" /> である。<InlineMath math="(ST)^\ast = T^\ast S^\ast" />、<InlineMath math="\|T^\ast T\| = \|T\|^2" /> である（Theorem 8.1-1、Theorem 8.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>自己共役作用素、ユニタリ作用素、正規作用素の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>自己共役は <InlineMath math="A^\ast = A" />、ユニタリは <InlineMath math="U^\ast U = UU^\ast = I" />、正規は <InlineMath math="T^\ast T = TT^\ast" /> である。自己共役とユニタリはいずれも正規である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>有界作用素 <InlineMath math="P" /> が直交射影作用素であるための条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P^2 = P" /> かつ <InlineMath math="P^\ast = P" /> である。<InlineMath math="P \ne 0" /> のべき等作用素については、<InlineMath math="\|P\| = 1" /> と言い換えてもよい（Theorem 8.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="\ell^2" /> の作用素 <InlineMath math="T(x_1, x_2, \ldots) = (0, x_1, x_2/2, x_3/3, \ldots)" /> の随伴を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \langle Tx,y\rangle = \sum_n (x_n/n)\overline{y_{n+1}}" /> である。よって <InlineMath math="T^\ast y = (y_2, y_3/2, y_4/3, \ldots)" />、すなわち第 <InlineMath math="n" /> 成分は <InlineMath math="y_{n+1}/n" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="L^2(0,1)" /> の掛け算作用素 <InlineMath math="(Tf)(t) = e^{2\pi it}f(t)" /> がユニタリであることを確かめ、固有値をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^\ast" /> は <InlineMath math="e^{-2\pi it}" /> の掛け算なので <InlineMath math="T^\ast T = TT^\ast = I" /> である。<InlineMath math="Tf = \lambda f" /> ならば <InlineMath math="(e^{2\pi it} - \lambda)f(t) = 0" />（a.e.）となる。<InlineMath math="e^{2\pi it} = \lambda" /> となる <InlineMath math="t" /> は高々2点（<InlineMath math="\lambda = 1" /> のとき端点）なので <InlineMath math="f = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>行列 <InlineMath math="T" /> を <InlineMath math="Te_1 = e_1 + ie_2" />、<InlineMath math="Te_2 = ie_1 + e_2" /> で定める。<InlineMath math="T" /> が正規であることを確かめ、固有値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T = I + iB" />（<InlineMath math="Be_1 = e_2" />、<InlineMath math="Be_2 = e_1" />）で、<InlineMath math="I" /> と <InlineMath math="B" /> は可換な自己共役行列なので正規である（Theorem 8.3-3）。<InlineMath math="B" /> の固有値は <InlineMath math="\pm1" /> なので、<InlineMath math="T" /> の固有値は <InlineMath math="1 \pm i" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="L^2(-1,1)" /> で、<InlineMath math="Pf(t) = (f(t) + f(-t))/2" /> が直交射影であることを確かめ、値域と核を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P^2f = Pf" /> は直接確かめられ、変数変換 <InlineMath math="t \to -t" /> により <InlineMath math="\langle Pf,g\rangle = \langle f,Pg\rangle" /> である。値域は偶関数全体、核は奇関数全体である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="T \in B(H)" /> が、すべての <InlineMath math="x" /> で <InlineMath math="\mathrm{Re}\,\langle Tx,x\rangle \ge \|x\|^2" /> を満たすならば、<InlineMath math="T" /> は可逆で <InlineMath math="\|T^{-1}\| \le 1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>コーシー＝シュワルツの不等式より <InlineMath math="\|x\|^2 \le |\langle Tx,x\rangle| \le \|Tx\|\,\|x\|" /> なので <InlineMath math="\|Tx\| \ge \|x\|" /> である。よって <InlineMath math="T" /> は単射で値域は閉である。<InlineMath math="y \perp \mathrm{Ran}\,T" /> ならば <InlineMath math="\langle Ty,y\rangle = 0" /> なので <InlineMath math="\|y\|^2 \le 0" />、<InlineMath math="y = 0" /> となる。したがって <InlineMath math="T" /> は全単射で、評価 <InlineMath math="\|Tx\| \ge \|x\|" /> より <InlineMath math="\|T^{-1}\| \le 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="T \in B(H)" /> が正規で <InlineMath math="T^2 = T" /> ならば、<InlineMath math="T" /> は直交射影であることを示せ。</p>
                    <ExerciseSolution>
                        <p>正規性より <InlineMath math="\mathrm{Ker}\,T = \mathrm{Ker}\,T^\ast = (\mathrm{Ran}\,T)^\perp" /> である（Theorem 8.3-1、Theorem 8.1-3）。<InlineMath math="T^2 = T" /> より <InlineMath math="\mathrm{Ran}\,T = \mathrm{Ker}(I - T)" /> は閉部分空間である。<InlineMath math="x = Tx + (x - Tx)" /> で、<InlineMath math="Tx \in \mathrm{Ran}\,T" />、<InlineMath math="x - Tx \in \mathrm{Ker}\,T = (\mathrm{Ran}\,T)^\perp" /> である。よって <InlineMath math="T" /> は <InlineMath math="\mathrm{Ran}\,T" /> への直交射影である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="U" /> を <InlineMath math="H" /> のユニタリ作用素、<InlineMath math="M = \mathrm{Ker}(I - U)" /> とする。<InlineMath math="\displaystyle A_n = \frac1n\sum_{k=0}^{n-1}U^k" /> とおくと、すべての <InlineMath math="x" /> で <InlineMath math="A_nx \to P_Mx" /> となることを示せ（フォン・ノイマンの平均エルゴード定理）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in M" /> ならば <InlineMath math="A_nx = x" /> である。<InlineMath math="x = (I - U)y" /> ならば <InlineMath math="A_nx = (y - U^ny)/n" /> なので <InlineMath math="\|A_nx\| \le 2\|y\|/n \to 0" /> である。<InlineMath math="U" /> は正規なので <InlineMath math="\mathrm{Ker}(I - U) = \mathrm{Ker}(I - U^\ast)" /> であり、Theorem 8.1-3 より <InlineMath math="\overline{\mathrm{Ran}(I - U)} = M^\perp" /> である。<InlineMath math="\|A_n\| \le 1" /> と稠密な部分空間上の収束から、<InlineMath math="M^\perp" /> 全体で <InlineMath math="A_nx \to 0" /> となる。<InlineMath math="H = M \oplus M^\perp" /> に分けて足し合わせると <InlineMath math="A_nx \to P_Mx" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
