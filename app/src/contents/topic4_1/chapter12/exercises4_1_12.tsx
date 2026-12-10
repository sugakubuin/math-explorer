import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter12() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="12" number={1}>
                    <p><InlineMath math="C_0" />半群と生成作用素の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T(0) = I" />、<InlineMath math="T(t+s) = T(t)T(s)" /> を満たし、各 <InlineMath math="x" /> で <InlineMath math="T(t)x \to x" />（<InlineMath math="t\to0+" />）となる有界作用素の族が <InlineMath math="C_0" />半群である。生成作用素は <InlineMath math="\displaystyle Ax = \lim_{h\to0+}(T(h)x - x)/h" /> で、極限が存在する <InlineMath math="x" /> を定義域とする。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={2}>
                    <p>縮小半群に対するヒレ＝吉田の定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> が縮小 <InlineMath math="C_0" />半群を生成することは、<InlineMath math="A" /> が稠密に定義された閉作用素で、<InlineMath math="(0,\infty) \subset \rho(A)" /> かつ <InlineMath math="\|(\lambda - A)^{-1}\| \le 1/\lambda" /> となることと同値である（Theorem 12.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={3}>
                    <p>ストーンの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>ヒルベルト空間の強連続ユニタリ群 <InlineMath math="U(t)" /> は、ただ1つの自己共役作用素 <InlineMath math="K" /> により <InlineMath math="U(t) = e^{itK}" /> と表される。逆に自己共役な <InlineMath math="K" /> は、このようなユニタリ群を定める（Theorem 12.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="12" number={4}>
                    <p><InlineMath math="\mathbb{C}^2" /> で <InlineMath math="A = \bigl(\begin{smallmatrix}0 & 1\\ -1 & 0\end{smallmatrix}\bigr)" /> の生成する半群を求め、ユニタリ群であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^2 = -I" /> なので <InlineMath math="e^{tA} = (\cos t)I + (\sin t)A" /> である。これは回転行列で直交（ユニタリ）である。<InlineMath math="A = iK" /> とすると <InlineMath math="K = -iA" /> はエルミート行列である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={5}>
                    <p><InlineMath math="\ell^2" /> で <InlineMath math="T(t)x = (e^{-nt}x_n)_n" /> とする。生成作用素とその定義域、および <InlineMath math="\|T(t)\|" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Ax = (-nx_n)" /> で、<InlineMath math="D(A) = \{x \in \ell^2 \mid (nx_n) \in \ell^2\}" /> である。<InlineMath math="\displaystyle \|T(t)\| = \sup_ne^{-nt} = e^{-t}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={6}>
                    <p>前問の <InlineMath math="A" /> について、<InlineMath math="\lambda > -1" /> に対し <InlineMath math="(\lambda - A)^{-1}" /> を求め、そのノルムを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\lambda - A)^{-1}x = (x_n/(\lambda + n))" /> である。ノルムは <InlineMath math="\displaystyle \sup_n1/(\lambda+n) = 1/(\lambda + 1)" /> で、<InlineMath math="\omega = -1" /> のレゾルベント評価と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={7}>
                    <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="Au = u''" />、<InlineMath math="D(A) = \{u \in H^2 \mid u'(0) = u'(1) = 0\}" /> とする。<InlineMath math="A" /> が散逸的であることを示せ。</p>
                    <ExerciseSolution>
                        <p>部分積分と境界条件より <InlineMath math="\displaystyle \langle Au,u\rangle = [u'\overline{u}]_0^1 - \int_0^1|u'|^2 = -\|u'\|^2 \le 0" /> である。Proposition 12.3-1 より散逸的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="12" number={8}>
                    <p><InlineMath math="C_0" />半群 <InlineMath math="T" /> がノルムについて <InlineMath math="t = 0" /> で連続、すなわち <InlineMath math="\|T(t) - I\| \to 0" />（<InlineMath math="t \to 0+" />）ならば、生成作用素は有界で <InlineMath math="D(A) = X" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle V_h = \frac1h\int_0^hT(s)\,ds" /> はノルム収束の意味で定まり（Proposition 12.1-1）、<InlineMath math="\displaystyle \|V_h - I\| \le \sup_{s\le h}\|T(s) - I\|" /> である。小さい <InlineMath math="h" /> で右辺は <InlineMath math="1" /> 未満なので、<InlineMath math="V_h" /> は可逆である（Theorem 3.2-2）。任意の <InlineMath math="x" /> に対し <InlineMath math="\displaystyle \int_0^hT(s)x\,ds = hV_hx" /> は <InlineMath math="D(A)" /> に属する（Theorem 12.1-2 の証明）。<InlineMath math="V_h" /> は全射なので <InlineMath math="D(A) = X" /> である。<InlineMath math="A" /> は閉作用素で全体で定義されるので、閉グラフ定理より有界である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={9}>
                    <p><InlineMath math="C_0" />半群 <InlineMath math="T" /> の生成作用素を <InlineMath math="A" /> とする。<InlineMath math="x \in D(A)" /> で <InlineMath math="Ax = \lambda x" /> ならば、すべての <InlineMath math="t \ge 0" /> で <InlineMath math="T(t)x = e^{\lambda t}x" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v(t) = e^{\lambda t}x" /> は <InlineMath math="v(t) \in D(A)" />、<InlineMath math="v'(t) = \lambda e^{\lambda t}x = Av(t)" />、<InlineMath math="v(0) = x" /> を満たす。よって <InlineMath math="v" /> は抽象コーシー問題の古典解である。解の一意性（Theorem 12.4-2）より <InlineMath math="v(t) = T(t)x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={10}>
                    <p>ヒルベルト空間 <InlineMath math="H" /> の縮小 <InlineMath math="C_0" />半群の生成作用素を <InlineMath math="A" /> とする。すべての <InlineMath math="T(t)" /> が等長であることは、すべての <InlineMath math="x \in D(A)" /> で <InlineMath math="\mathrm{Re}\,\langle Ax,x\rangle = 0" /> となることと同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in D(A)" /> に対し <InlineMath math="f(t) = \|T(t)x\|^2" /> は微分可能で、<InlineMath math="f'(t) = 2\,\mathrm{Re}\,\langle AT(t)x, T(t)x\rangle" /> である（Theorem 12.1-2）。内積の条件があれば <InlineMath math="T(t)x \in D(A)" /> より <InlineMath math="f' = 0" /> なので <InlineMath math="\|T(t)x\| = \|x\|" /> である。<InlineMath math="D(A)" /> の稠密性と <InlineMath math="T(t)" /> の連続性から、すべての <InlineMath math="x" /> で等長である。逆に等長ならば <InlineMath math="f" /> は定数なので、<InlineMath math="f'(0) = 2\,\mathrm{Re}\,\langle Ax,x\rangle = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
