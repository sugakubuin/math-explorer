import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>コンパクト作用素の定義を述べ、無限次元バナッハ空間の恒等作用素がコンパクトでない理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>閉単位球の像の閉包がコンパクトな線形作用素である。恒等作用素がコンパクトなら閉単位球がコンパクトになるが、これは有限次元の場合に限る（Theorem 1.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>コンパクト自己共役作用素のスペクトル定理（固有展開）を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> でない実固有値 <InlineMath math="\lambda_n" /> と正規直交な固有ベクトル <InlineMath math="e_n" /> があり、<InlineMath math="\displaystyle Ax = \sum\lambda_n\langle x,e_n\rangle e_n" /> である。固有値が無限個なら <InlineMath math="\lambda_n \to 0" /> である（Theorem 9.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>フレドホルム作用素の指数の定義を述べ、<InlineMath math="\ell^2" /> の右シフトと左シフトの指数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{ind}\,T = \dim\mathrm{Ker}\,T - \dim(Y/\mathrm{Ran}\,T)" /> である。右シフトは <InlineMath math="0 - 1 = -1" />、左シフトは <InlineMath math="1 - 0 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="\ell^2" /> の作用素 <InlineMath math="T(x_1, x_2, x_3, \ldots) = (0, x_1, x_2/2, x_3/3, \ldots)" /> がコンパクトであることを示し、固有値をもたないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T = S_rD" />（<InlineMath math="D" /> は成分 <InlineMath math="1/n" /> の対角作用素）で、<InlineMath math="D" /> はコンパクトなので <InlineMath math="T" /> もコンパクトである。<InlineMath math="Tx = \lambda x" /> とする。<InlineMath math="\lambda \ne 0" /> なら第1成分から <InlineMath math="x_1 = 0" />、順に <InlineMath math="x_n = 0" /> となる。<InlineMath math="\lambda = 0" /> なら <InlineMath math="x_n/n = 0" /> より <InlineMath math="x = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="L^2(0,1)" /> で核 <InlineMath math="k(s,t) = s + t" /> の積分作用素の <InlineMath math="0" /> でない固有値を求めよ。</p>
                    <ExerciseSolution>
                        <p>値域は <InlineMath math="1" /> と <InlineMath math="s" /> の張る空間に含まれる。<InlineMath math="u = \alpha + \beta s" /> とすると <InlineMath math="Ku = (\alpha/2 + \beta/3) + (\alpha + \beta/2)s" /> である。行列の固有方程式は <InlineMath math="(1/2 - \lambda)^2 - 1/3 = 0" /> なので、<InlineMath math="\lambda = 1/2 \pm 1/\sqrt{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>前問の核の積分作用素のHSノルムの2乗を求め、固有値の2乗和と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \int_0^1\int_0^1(s+t)^2 = 1/3 + 1/2 + 1/3 = 7/6" /> である。固有値の2乗和は <InlineMath math="2(1/4 + 1/3) = 7/6" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p><InlineMath math="\displaystyle u - \mu\int_0^1 u(t)\,dt = s" /> を <InlineMath math="\mu \ne 1" /> のとき解き、<InlineMath math="\mu = 1" /> では解がないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle c = \int_0^1 u" /> とすると <InlineMath math="u = s + \mu c" /> であり、積分して <InlineMath math="c = 1/2 + \mu c" /> となる。<InlineMath math="\mu \ne 1" /> なら <InlineMath math="c = 1/(2(1-\mu))" /> で、<InlineMath math="u = s + \mu/(2(1-\mu))" /> である。<InlineMath math="\mu = 1" /> では <InlineMath math="0 = 1/2" /> となり解がない。実際、<InlineMath math="g = s" /> は随伴の斉次解 <InlineMath math="v = 1" /> に直交しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p><InlineMath math="X" /> を無限次元バナッハ空間、<InlineMath math="T \in K(X)" /> とする。<InlineMath math="T" /> は有界な逆をもたないことを、リースの補題とコンパクト性の定義から直接示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^{-1} \in B(X)" /> が存在したと仮定する。リースの補題をくり返し使うと、単位ベクトルの列 <InlineMath math="(x_n)" /> で <InlineMath math="\|x_n - x_m\| \ge 1/2" />（<InlineMath math="n \ne m" />）となるものがとれる。<InlineMath math="\|x_n - x_m\| \le \|T^{-1}\|\,\|Tx_n - Tx_m\|" /> なので <InlineMath math="\|Tx_n - Tx_m\| \ge 1/(2\|T^{-1}\|)" /> である。よって <InlineMath math="(Tx_n)" /> は収束部分列をもたず、<InlineMath math="T" /> のコンパクト性に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>ヒルベルト空間の有界作用素 <InlineMath math="T" /> が <InlineMath math="\displaystyle \sum_k\|T\varphi_k\|^2 < \infty" />（<InlineMath math="(\varphi_k)" /> は完全正規直交系）を満たし、<InlineMath math="B" /> が有界ならば、<InlineMath math="BT" /> と <InlineMath math="TB" /> もヒルベルト＝シュミット作用素であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \sum\|BT\varphi_k\|^2 \le \|B\|^2\sum\|T\varphi_k\|^2 < \infty" /> なので <InlineMath math="BT" /> はHSで、<InlineMath math="\|BT\|_{HS} \le \|B\|\,\|T\|_{HS}" /> である。<InlineMath math="TB" /> については <InlineMath math="(TB)^\ast = B^\ast T^\ast" /> を考える。Theorem 9.4-2 より <InlineMath math="T^\ast" /> はHSなので、前半より <InlineMath math="B^\ast T^\ast" /> はHSであり、その随伴 <InlineMath math="TB" /> もHSである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="T \in B(X)" /> のある冪 <InlineMath math="T^m" /> がコンパクトならば、<InlineMath math="I - T" /> はフレドホルム作用素であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S = I + T + \cdots + T^{m-1}" /> とすると <InlineMath math="S(I - T) = (I - T)S = I - T^m" /> である。<InlineMath math="T^m" /> はコンパクトなので、アトキンソンの定理の条件が <InlineMath math="S" /> をパラメトリックスとして満たされる（Theorem 9.6-1）。したがって <InlineMath math="I - T" /> はフレドホルムである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
