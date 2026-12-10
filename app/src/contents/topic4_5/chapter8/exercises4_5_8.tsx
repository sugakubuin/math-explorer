import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_5_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" />、<InlineMath math="\gamma > 0" /> の近接作用素の定義を述べ、<InlineMath math="f = 0" /> の場合を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{prox}_{\gamma f}(x)" /> は <InlineMath math="f(u) + \|u - x\|^2/(2\gamma)" /> のただ1つの最小点である。<InlineMath math="f = 0" /> では <InlineMath math="x" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p><InlineMath math="x = (3, -0.5, -2)" /> に、しきい値 <InlineMath math="1" /> のソフトしきい値処理を行え。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(2, 0, -1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p><InlineMath math="K = \mathbb{R}^2_+" /> に対し、<InlineMath math="x = (2,-3)" /> のモロー分解 <InlineMath math="x = P_Kx + P_{K^\circ}x" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_Kx = (2,0)" />、<InlineMath math="P_{K^\circ}x = (0,-3)" /> で、和は <InlineMath math="x" />、内積は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="f(x) = x^2/2 - x" /> の近接作用素と、モロー包絡の勾配を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p - 1 + (p - x)/\gamma = 0" /> より <InlineMath math="p = (x + \gamma)/(1+\gamma)" /> である。勾配は</p>
                        <BlockMath math="\frac{x - p}{\gamma} = \frac{x - 1}{1+\gamma}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="x = (3,4)" />、<InlineMath math="\gamma = 2" /> に対し、<InlineMath math="\mathrm{prox}_{\gamma\|\cdot\|}(x)" /> と <InlineMath math="\gamma P_B(x/\gamma)" /> を計算し、和が <InlineMath math="x" /> になることを確かめよ。<InlineMath math="B" /> は閉単位球である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|x\| = 5" /> なので <InlineMath math="\mathrm{prox} = (1 - 2/5)x = (9/5, 12/5)" /> である。<InlineMath math="x/\gamma" /> のノルムは <InlineMath math="5/2 > 1" /> なので <InlineMath math="P_B(x/\gamma) = (3/5,4/5)" />、<InlineMath math="\gamma" /> 倍は <InlineMath math="(6/5, 8/5)" /> である。和は <InlineMath math="(3,4)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="f(x) = |x|" /> に劣勾配法を <InlineMath math="x_0 = 1" />、固定の刻み幅 <InlineMath math="t = 0.4" /> で適用し、<InlineMath math="x_1" /> から <InlineMath math="x_4" /> を求めよ。何が起こるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_1 = 0.6" />、<InlineMath math="x_2 = 0.2" />、<InlineMath math="x_3 = -0.2" />、<InlineMath math="x_4 = 0.2" /> である。以後 <InlineMath math="\pm0.2" /> を振動し、最小点に収束しない。収束させるには刻み幅を <InlineMath math="0" /> に近づける必要がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="f(x) = (x-3)^2/2" />、<InlineMath math="g = |\cdot|" /> に、<InlineMath math="\gamma = 1/2" /> の前向き後向き分割を <InlineMath math="x_0 = 0" /> から適用し、<InlineMath math="x_1, x_2" /> を求めよ。極限は何か。</p>
                    <ExerciseSolution>
                        <p>反復は、<InlineMath math="s = x_k - (x_k - 3)/2" /> にしきい値 <InlineMath math="1/2" /> のソフトしきい値処理をするものである。<InlineMath math="x_1 = 1" />、<InlineMath math="x_2 = 3/2" /> である。以後 <InlineMath math="x_{k+1} = x_k/2 + 1" /> で、極限は <InlineMath math="2" /> である。これは <InlineMath math="f + g" /> の最小点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" />、<InlineMath math="p = \mathrm{prox}_f x" />、<InlineMath math="q = \mathrm{prox}_f y" /> とする。<InlineMath math="\|p - q\|^2 \le \langle x - y, p - q\rangle" /> を、劣勾配の定義から証明せよ。</p>
                    <ExerciseSolution>
                        <p>最適性条件と和の公式より <InlineMath math="x - p \in \partial f(p)" />、<InlineMath math="y - q \in \partial f(q)" /> である。劣勾配不等式</p>
                        <BlockMath math="\begin{aligned} f(q) &\ge f(p) + \langle x - p, q - p\rangle, \\ f(p) &\ge f(q) + \langle y - q, p - q\rangle \end{aligned}" />
                        <p>を足すと <InlineMath math="0 \ge \langle (x - y) - (p - q), q - p\rangle" /> となる。整理すると結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^n" /> 上の微分可能な凸関数で、<InlineMath math="\nabla f" /> が定数 <InlineMath math="L" /> のリプシッツ連続とし、最小点 <InlineMath math="\bar{x}" /> をもつとする。勾配法 <InlineMath math="x_{k+1} = x_k - \nabla f(x_k)/L" /> について</p>
                    <BlockMath math="f(x_N) - f(\bar{x}) \le \frac{L\|x_0 - \bar{x}\|^2}{2N}" />
                    <p>を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_k = \nabla f(x_k)" /> とする。リプシッツ性と微積分の基本定理より <InlineMath math="f(x_{k+1}) \le f(x_k) - \|g_k\|^2/(2L)" /> である。凸性より <InlineMath math="f(x_k) \le f(\bar{x}) + \langle g_k, x_k - \bar{x}\rangle" /> なので</p>
                        <BlockMath math="\begin{aligned} &f(x_{k+1}) - f(\bar{x}) \\ &\le \langle g_k, x_k - \bar{x}\rangle - \frac{\|g_k\|^2}{2L} \\ &= \frac{L}{2}\bigl(\|x_k - \bar{x}\|^2 - \|x_{k+1} - \bar{x}\|^2\bigr) \end{aligned}" />
                        <p>となる。<InlineMath math="k = 0" /> から <InlineMath math="N-1" /> まで足し、<InlineMath math="f(x_k)" /> が単調非増加であることを使うと結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="T : \mathbb{R}^n \to \mathbb{R}^n" /> を非拡大写像とする。<InlineMath math="S = (I + T)/2" /> は</p>
                    <BlockMath math="\begin{aligned} &\|Sx - Sy\|^2 \\ &\quad \le \langle x - y, Sx - Sy\rangle \end{aligned}" />
                    <p>を満たすことを示せ。さらに <InlineMath math="T" /> が不動点をもつならば、<InlineMath math="z_{k+1} = Sz_k" /> が <InlineMath math="T" /> のある不動点に収束することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = x - y" />、<InlineMath math="b = Tx - Ty" /> とすると、<InlineMath math="\|b\| \le \|a\|" /> より</p>
                        <BlockMath math="\Bigl\|\frac{a+b}{2}\Bigr\|^2 - \Bigl\langle a, \frac{a+b}{2}\Bigr\rangle = \frac{\|b\|^2 - \|a\|^2}{4} \le 0" />
                        <p>である。<InlineMath math="S" /> の不動点は <InlineMath math="T" /> の不動点と一致し、<InlineMath math="s" /> をその1つとする。示した不等式を変形すると</p>
                        <BlockMath math="\begin{aligned} &\|z_{k+1} - s\|^2 + \|z_k - z_{k+1}\|^2 \\ &\quad \le \|z_k - s\|^2 \end{aligned}" />
                        <p>となる。よって距離は単調非増加で、<InlineMath math="z_k - z_{k+1} \to 0" /> である。有界列 <InlineMath math="z_k" /> の部分列の極限 <InlineMath math="\bar{z}" /> は、<InlineMath math="S" /> の連続性より不動点である。<InlineMath math="s = \bar{z}" /> とすると距離は単調で部分列が <InlineMath math="0" /> に近づくので、<InlineMath math="z_k \to \bar{z}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
