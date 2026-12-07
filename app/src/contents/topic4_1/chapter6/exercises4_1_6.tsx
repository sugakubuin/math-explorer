import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>内積の公理を述べよ（第1変数について線形とする）。</p>
                    <ExerciseSolution>
                        <p>第1変数についての線形性、共役対称性 <InlineMath math="\langle y,x\rangle = \overline{\langle x,y\rangle}" />、正定値性 <InlineMath math="\langle x,x\rangle \ge 0" />（等号は <InlineMath math="x=0" /> に限る）である（Definition 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>コーシー＝シュワルツの不等式と、等号が成り立つ条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\langle x,y\rangle| \le \|x\|\,\|y\|" /> であり、等号は <InlineMath math="x" /> と <InlineMath math="y" /> が1次従属のときに限る（Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ノルムが内積から定まるための必要十分条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>平行四辺形法則 <InlineMath math="\|x+y\|^2 + \|x-y\|^2 = 2\|x\|^2 + 2\|y\|^2" /> がすべての <InlineMath math="x,y" /> で成り立つことである（Theorem 6.2-2、Theorem 6.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="f(t) = 1" />、<InlineMath math="g(t) = t" /> とする。<InlineMath math="\langle f,g\rangle" />、<InlineMath math="\|f\|" />、<InlineMath math="\|g\|" /> を求め、コーシー＝シュワルツの不等式を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \langle f,g\rangle = \int_0^1 t\,dt = 1/2" />、<InlineMath math="\|f\| = 1" />、<InlineMath math="\|g\| = 1/\sqrt{3}" /> である。<InlineMath math="1/2 = 0.5" />、<InlineMath math="1/\sqrt{3} \approx 0.577" /> なので不等式が成り立つ。<InlineMath math="f, g" /> は1次独立なので真の不等号になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="C[0,1]" /> の一様ノルムは内積から定まらないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(t) = 1" />、<InlineMath math="g(t) = t" /> とすると <InlineMath math="\|f+g\|_\infty = 2" />、<InlineMath math="\|f-g\|_\infty = 1" />、<InlineMath math="\|f\|_\infty = \|g\|_\infty = 1" /> である。左辺は <InlineMath math="4 + 1 = 5" />、右辺は <InlineMath math="4" /> で一致しない。Theorem 6.2-2 より内積から定まらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\ell^2" /> で <InlineMath math="M = \{x \mid x_1 = x_2\}" /> の直交補空間を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> は <InlineMath math="e_1 + e_2" /> と <InlineMath math="e_3, e_4, \ldots" /> を含み、これらの張る閉部分空間に一致する。<InlineMath math="y \in M^\perp" /> の条件は <InlineMath math="y_k = 0" />（<InlineMath math="k \ge 3" />）と <InlineMath math="y_1 + y_2 = 0" /> である。よって <InlineMath math="M^\perp = \mathbb{K}(e_1 - e_2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="L^2(-1,1)" /> において、<InlineMath math="1" />、<InlineMath math="t" />、<InlineMath math="t^2 - 1/3" /> のノルムを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|1\|^2 = 2" />、<InlineMath math="\|t\|^2 = 2/3" /> より <InlineMath math="\|1\| = \sqrt{2}" />、<InlineMath math="\|t\| = \sqrt{2/3}" /> である。また</p>
                        <BlockMath math="\int_{-1}^1 \Bigl(t^2 - \frac13\Bigr)^2 dt = \frac25 - \frac49 + \frac29 = \frac{8}{45}" />
                        <p>より <InlineMath math="\|t^2 - 1/3\| = \sqrt{8/45}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>内積空間の点列について、<InlineMath math="x_n \rightharpoonup x" /> かつ <InlineMath math="\|x_n\| \to \|x\|" /> ならば <InlineMath math="x_n \to x" /> であることを示せ。ここで弱収束は、すべての <InlineMath math="y" /> で <InlineMath math="\langle x_n, y\rangle \to \langle x,y\rangle" /> を含む。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = x" /> に対する弱収束より <InlineMath math="\langle x_n, x\rangle \to \|x\|^2" /> である。Proposition 6.1-1 より</p>
                        <BlockMath math="\begin{aligned} \|x_n - x\|^2 &= \|x_n\|^2 - 2\,\mathrm{Re}\,\langle x_n, x\rangle \\ &\quad + \|x\|^2 \end{aligned}" />
                        <p>であり、右辺は <InlineMath math="\|x\|^2 - 2\|x\|^2 + \|x\|^2 = 0" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>ヒルベルト空間は一様凸である、すなわち <InlineMath math="\|x\|, \|y\| \le 1" /> かつ <InlineMath math="\|x - y\| \ge \varepsilon" /> ならば <InlineMath math="\|(x+y)/2\| \le \sqrt{1 - \varepsilon^2/4}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>平行四辺形法則より</p>
                        <BlockMath math="\begin{aligned} \Bigl\|\frac{x+y}{2}\Bigr\|^2 &= \frac{\|x\|^2 + \|y\|^2}{2} - \Bigl\|\frac{x-y}{2}\Bigr\|^2 \\ &\le 1 - \frac{\varepsilon^2}{4} \end{aligned}" />
                        <p>となる。平方根をとれば主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>内積空間の線形写像 <InlineMath math="T : V \to V" /> が、直交する任意の2元を直交する2元に写すならば、定数 <InlineMath math="c \ge 0" /> があって <InlineMath math="\|Tx\| = c\|x\|" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dim V \le 1" /> なら明らかである。単位ベクトル <InlineMath math="u, v" /> が直交するとする。<InlineMath math="u + v" /> と <InlineMath math="u - v" /> も直交するので <InlineMath math="\langle Tu + Tv, Tu - Tv\rangle = 0" /> であり、<InlineMath math="\langle Tu, Tv\rangle = 0" /> と合わせて <InlineMath math="\|Tu\|^2 - \|Tv\|^2 = 0" /> となる。次に任意の単位ベクトル <InlineMath math="u, w" /> をとる。<InlineMath math="w = \alpha u + \beta v" />（<InlineMath math="v" /> は <InlineMath math="u" /> に直交する単位ベクトル、<InlineMath math="|\alpha|^2 + |\beta|^2 = 1" />）と書くと、<InlineMath math="Tu \perp Tv" /> より <InlineMath math="\|Tw\|^2 = |\alpha|^2\|Tu\|^2 + |\beta|^2\|Tv\|^2 = \|Tu\|^2" /> である。（<InlineMath math="w" /> が <InlineMath math="u" /> の定数倍の場合は直ちに従う。）よって単位ベクトル上で <InlineMath math="\|Tu\|" /> は一定値 <InlineMath math="c" /> をとり、斉次性から結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
