import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>線形作用素が有界であることの定義と、連続性との関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>定数 <InlineMath math="C" /> があってすべての <InlineMath math="x" /> で <InlineMath math="\|Tx\| \le C\|x\|" /> となることである（Definition 3.1-1）。線形作用素では、有界であること、全点で連続であること、原点で連続であることは同値である（Theorem 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>作用素の一様収束と強収束の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|T_n - T\| \to 0" /> が一様収束、すべての <InlineMath math="x" /> で <InlineMath math="\|T_n x - Tx\| \to 0" /> が強収束である（Definition 3.4-1）。一様収束すれば強収束するが、逆は成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="\mathbb{K}^2" /> に <InlineMath math="\|\cdot\|_\infty" /> を与える。第1行が <InlineMath math="(2, -1)" />、第2行が <InlineMath math="(0, 1)" /> の行列の作用素ノルムを求めよ。</p>
                    <ExerciseSolution>
                        <p>行の絶対値和は <InlineMath math="3" /> と <InlineMath math="1" /> である。Proposition 3.3-1 より作用素ノルムは <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\displaystyle \varphi(f) = \int_0^1 f(t)\,dt - f(0)" /> で定まる <InlineMath math="C[0,1]" />（一様ノルム）上の汎関数の作用素ノルムを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\varphi(f)| \le \|f\|_\infty + \|f\|_\infty = 2\|f\|_\infty" /> なので <InlineMath math="\|\varphi\| \le 2" /> である。<InlineMath math="f_n(t) = \min(-1 + 2nt, 1)" /> をとると、<InlineMath math="\|f_n\|_\infty = 1" />、<InlineMath math="f_n(0) = -1" />、<InlineMath math="\displaystyle \int_0^1 f_n = 1 - 1/n" /> である。よって <InlineMath math="\varphi(f_n) = 2 - 1/n \to 2" /> となり、<InlineMath math="\|\varphi\| = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\displaystyle (Tf)(s) = \int_0^1 st\, f(t)\,dt" /> を <InlineMath math="L^2(0,1)" /> 上で考える。作用素ノルムを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u(s) = s" /> とすると <InlineMath math="\displaystyle Tf = \bigl(\int_0^1 tf(t)\,dt\bigr)u" /> である。コーシー＝シュワルツの不等式より</p>
                        <BlockMath math="\|Tf\|_2 \le \|u\|_2 \cdot \|f\|_2 \cdot \|u\|_2 = \frac13 \|f\|_2" />
                        <p>であり、<InlineMath math="f = u" /> で等号が成り立つ。よって <InlineMath math="\|T\| = 1/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="T \in B(C[0,1])" /> を <InlineMath math="\displaystyle (Tf)(s) = \frac12\int_0^s f(t)\,dt" /> で定める。<InlineMath math="(I - T)u = 1" /> の解を、ノイマン級数を使って求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|T\| \le 1/2 < 1" /> なので <InlineMath math="\displaystyle u = \sum_{n \ge 0} T^n 1" /> である（Theorem 3.2-2）。帰納的に <InlineMath math="(T^n 1)(s) = (s/2)^n/n!" /> となるので</p>
                        <BlockMath math="u(s) = \sum_{n=0}^\infty \frac{(s/2)^n}{n!} = e^{s/2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\ell^2" /> の左シフトの反復 <InlineMath math="S_l^n" /> は <InlineMath math="0" /> に強収束するが、一様収束しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \|S_l^n x\|^2 = \sum_{k > n}|x_k|^2 \to 0" /> なので強収束する。一方 <InlineMath math="S_l^n e_{n+1} = e_1" /> なので <InlineMath math="\|S_l^n\| = 1" /> であり、<InlineMath math="\|S_l^n - 0\| \to 0" /> とはならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="X \ne \{0\}" /> をバナッハ空間とする。<InlineMath math="S, T \in B(X)" /> は <InlineMath math="ST - TS = I" /> を満たすことができないことを示せ。</p>
                    <ExerciseSolution>
                        <p>成り立つと仮定する。帰納法で <InlineMath math="ST^{n} - T^{n}S = nT^{n-1}" /> が成り立つ（<InlineMath math="T^0 = I" />）。実際、<InlineMath math="ST^{n+1} - T^{n+1}S = (ST^n - T^nS)T + T^n(ST - TS) = (n+1)T^n" /> である。ノルムをとると</p>
                        <BlockMath math="n\|T^{n-1}\| \le 2\|S\|\,\|T\|\,\|T^{n-1}\|" />
                        <p>となる。すべての <InlineMath math="n" /> で <InlineMath math="T^{n-1} \ne 0" /> ならば <InlineMath math="n \le 2\|S\|\|T\|" /> となり矛盾する。ある <InlineMath math="n" /> で <InlineMath math="T^n = 0" /> とし、最小のものをとると、上の等式の左辺は <InlineMath math="0" /> なので <InlineMath math="nT^{n-1} = 0" /> となり、最小性に反する。<InlineMath math="n = 1" /> の場合は <InlineMath math="I = 0" /> となり <InlineMath math="X \ne \{0\}" /> に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="X" /> をノルム空間、<InlineMath math="Y \ne \{0\}" /> とする。<InlineMath math="B(X,Y)" /> がバナッハ空間で、<InlineMath math="\varphi \in X^*" /> が <InlineMath math="0" /> でないならば、<InlineMath math="Y" /> もバナッハ空間であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi(x_0) = 1" /> となる <InlineMath math="x_0" /> をとる。<InlineMath math="(y_n)" /> を <InlineMath math="Y" /> のコーシー列とし、<InlineMath math="T_n x = \varphi(x) y_n" /> とおく。<InlineMath math="\|T_m - T_n\| \le \|\varphi\|\,\|y_m - y_n\|" /> なので <InlineMath math="(T_n)" /> は <InlineMath math="B(X,Y)" /> のコーシー列であり、ある <InlineMath math="T" /> に収束する。このとき <InlineMath math="y_n = T_n x_0 \to Tx_0" /> なので、<InlineMath math="(y_n)" /> は <InlineMath math="Y" /> で収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="X, Y" /> をバナッハ空間、<InlineMath math="T_n, T \in B(X,Y)" /> とする。<InlineMath math="T_n" /> が <InlineMath math="T" /> に強収束し、<InlineMath math="\sup\|T_n\| < \infty" /> ならば、任意のコンパクト集合 <InlineMath math="K \subset X" /> 上で <InlineMath math="T_n x \to Tx" /> は一様収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle M = \sup_n\|T_n\|" /> とすると <InlineMath math="\|T\| \le M" /> である。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="K" /> は全有界なので有限個の点 <InlineMath math="x_1, \ldots, x_N \in K" /> を、<InlineMath math="K" /> が <InlineMath math="B(x_j, \varepsilon)" /> の和に含まれるようにとれる。大きい <InlineMath math="n" /> ですべての <InlineMath math="j" /> に対し <InlineMath math="\|T_n x_j - Tx_j\| < \varepsilon" /> となる。<InlineMath math="x \in B(x_j, \varepsilon) \cap K" /> に対して</p>
                        <BlockMath math="\begin{aligned} \|T_n x - Tx\| &\le \|T_n(x - x_j)\| \\ &\quad + \|T_n x_j - Tx_j\| \\ &\quad + \|T(x_j - x)\| \\ &\le (2M + 1)\varepsilon \end{aligned}" />
                        <p>となり、評価は <InlineMath math="x \in K" /> によらない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
