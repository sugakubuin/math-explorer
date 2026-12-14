import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_13_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="k" /> を標数が <InlineMath math="2" /> でない代数閉体とする。<InlineMath math="\mathbb{A}^2" /> の代数的集合 <InlineMath math="X = V(y - x^2, \, y - 1)" /> の点をすべて求め、<InlineMath math="I(X)" /> の生成元を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = 1" /> と <InlineMath math="y = x^2" /> より <InlineMath math="x = \pm 1" /> なので、<InlineMath math="X = \{ (1, 1), (-1, 1) \}" /> である。<InlineMath math="k[x, y]/(y - 1, x^2 - y) \cong k[x]/(x^2 - 1)" /> であり、<InlineMath math="x^2 - 1 = (x-1)(x+1)" /> は重根をもたないので、この環は <InlineMath math="k \times k" /> に同型で被約である。よって次が成り立つ。</p>
                        <BlockMath math="I(X) = (y - 1, \, x^2 - 1)" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>代数閉体 <InlineMath math="k" /> 上の放物線 <InlineMath math="X = V(y - x^2) \subset \mathbb{A}^2" /> が <InlineMath math="\mathbb{A}^1" /> と同型であることを、射と逆射を与えて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi : \mathbb{A}^1 \to X" /> を <InlineMath math="t \mapsto (t, t^2)" />、<InlineMath math="\psi : X \to \mathbb{A}^1" /> を <InlineMath math="(x, y) \mapsto x" /> とする。どちらも多項式で定まる射である。<InlineMath math="\psi (\varphi (t)) = t" /> であり、<InlineMath math="X" /> 上では <InlineMath math="y = x^2" /> なので <InlineMath math="\varphi (\psi (x, y)) = (x, x^2) = (x, y)" /> である。よって <InlineMath math="X \cong \mathbb{A}^1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>代数閉体 <InlineMath math="k" /> 上のアフィン直線 <InlineMath math="\mathbb{A}^1" /> のザリスキー閉集合は、<InlineMath math="\mathbb{A}^1" /> 全体と有限集合に限ることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>閉集合は、<InlineMath math="k[t]" /> のイデアル <InlineMath math="I" /> により <InlineMath math="V(I)" /> と表せる。<InlineMath math="k[t]" /> は PID なので <InlineMath math="I = (f)" /> である。<InlineMath math="f = 0" /> なら <InlineMath math="V(f) = \mathbb{A}^1" /> で、<InlineMath math="f \neq 0" /> なら根は高々 <InlineMath math="\deg f" /> 個である。逆に有限集合 <InlineMath math="\{ a_1, \ldots, a_r \}" /> は <InlineMath math="\displaystyle V ( \prod (t - a_i) )" /> で、閉集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\mathbb{A}^3" /> の代数的集合 <InlineMath math="V(x^2 - y z, \, x z - x)" /> を既約成分に分解せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x z - x = x (z - 1) = 0" /> より、<InlineMath math="x = 0" /> か <InlineMath math="z = 1" /> である。<InlineMath math="x = 0" /> なら <InlineMath math="y z = 0" />、<InlineMath math="z = 1" /> なら <InlineMath math="y = x^2" /> である。よって次の分解を得る。</p>
                        <BlockMath math="\begin{aligned} & V(x, y) \cup V(x, z) \\ & \quad \cup V(z - 1, \, y - x^2) \end{aligned}" />
                        <p className="mt-2">3 つの座標環はいずれも <InlineMath math="k[t]" /> に同型な整域なので、各集合は既約である。どれも他の 1 つに含まれないので、これが既約分解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p>代数閉体 <InlineMath math="k" /> 上で <InlineMath math="C = V(y^2 - x^3)" /> とする。射 <InlineMath math="\varphi : \mathbb{A}^1 \to C" />、<InlineMath math="t \mapsto (t^2, t^3)" /> が全単射であるが、同型でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(a, b) \in C" /> で <InlineMath math="a \neq 0" /> なら <InlineMath math="t = b/a" /> がただ 1 つの原像である。実際 <InlineMath math="t^2 = b^2/a^2 = a" />、<InlineMath math="t^3 = a t = b" /> である。<InlineMath math="a = 0" /> なら <InlineMath math="b = 0" /> で、原像は <InlineMath math="t = 0" /> だけである。よって全単射である。</p>
                        <p className="mt-2">引き戻し <InlineMath math="\varphi^* : k[C] \to k[t]" /> の像は <InlineMath math="k[t^2, t^3]" /> で、<InlineMath math="t" /> を含まない。<InlineMath math="\varphi^*" /> が全射でないので、<InlineMath math="\varphi" /> は同型でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>無限体 <InlineMath math="k" /> 上で、<InlineMath math="\mathbb{A}^2" /> のザリスキー位相は <InlineMath math="\mathbb{A}^1 \times \mathbb{A}^1" /> の直積位相と一致しないことを、対角線を使って示せ。</p>
                    <ExerciseSolution>
                        <p>対角線 <InlineMath math="\Delta = V(x - y)" /> はザリスキー閉集合である。直積位相で閉なら、補集合の点 <InlineMath math="(a, b)" />（<InlineMath math="a \neq b" />）の近傍 <InlineMath math="U \times V" /> で <InlineMath math="\Delta" /> と交わらないものがある。<InlineMath math="U" />、<InlineMath math="V" /> は <InlineMath math="\mathbb{A}^1" /> の空でない開集合で、補集合が有限なので、<InlineMath math="k" /> が無限であることから <InlineMath math="U \cap V \neq \emptyset" /> である。<InlineMath math="c \in U \cap V" /> に対し <InlineMath math="(c, c) \in (U \times V) \cap \Delta" /> となり矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p>代数閉体 <InlineMath math="k" /> 上のアフィン代数的集合の射 <InlineMath math="f : X \to Y" /> と閉部分集合 <InlineMath math="Z = V_Y(J) \subset Y" />（<InlineMath math="J \subset k[Y]" />）に対し、<InlineMath math="f^{-1}(Z)" /> が <InlineMath math="f^*(J)" /> の零点集合であることを示し、<InlineMath math="f" /> が連続であることを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in X" /> に対して、<InlineMath math="x \in f^{-1}(Z)" /> は、すべての <InlineMath math="h \in J" /> で <InlineMath math="h (f(x)) = 0" /> となることと同値である。<InlineMath math="h (f(x)) = (f^* h)(x)" /> なので、これは <InlineMath math="x \in V_X(f^*(J))" /> と同値である。閉集合の逆像が閉なので、<InlineMath math="f" /> は連続である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>位相空間の連続写像 <InlineMath math="f : X \to Y" /> について、<InlineMath math="X" /> が既約ならば像の閉包 <InlineMath math="\overline{f(X)}" /> も既約であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\overline{f(X)} \subset F_1 \cup F_2" />（<InlineMath math="F_1" />、<InlineMath math="F_2" /> は閉集合）とする。<InlineMath math="X = f^{-1}(F_1) \cup f^{-1}(F_2)" /> で、右辺の 2 つは閉集合である。<InlineMath math="X" /> は既約なので、ある <InlineMath math="i" /> で <InlineMath math="X = f^{-1}(F_i)" /> である。このとき <InlineMath math="f(X) \subset F_i" /> で、<InlineMath math="F_i" /> は閉なので <InlineMath math="\overline{f(X)} \subset F_i" /> である。また <InlineMath math="X" /> は空でないので <InlineMath math="\overline{f(X)}" /> も空でない。よって既約である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p>代数閉体上のアフィン代数的集合の射 <InlineMath math="f : X \to Y" /> について、<InlineMath math="f^* : k[Y] \to k[X]" /> が単射であることと、<InlineMath math="f(X)" /> が <InlineMath math="Y" /> で稠密であることが同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h \in k[Y]" /> に対して、<InlineMath math="f^* h = 0" /> はすべての <InlineMath math="x \in X" /> で <InlineMath math="h (f(x)) = 0" /> となること、すなわち <InlineMath math="f(X) \subset V_Y(h)" /> と同値である。</p>
                        <p className="mt-2"><InlineMath math="f(X)" /> が稠密なら、<InlineMath math="f^* h = 0" /> のとき閉集合 <InlineMath math="V_Y(h)" /> は <InlineMath math="f(X)" /> の閉包 <InlineMath math="Y" /> を含むので <InlineMath math="h = 0" /> であり、単射である。</p>
                        <p className="mt-2">逆に <InlineMath math="f(X)" /> が稠密でなければ、閉包 <InlineMath math="F \neq Y" /> がある。点 <InlineMath math="y \in Y \setminus F" /> をとると、<InlineMath math="F" /> は閉なので、<InlineMath math="F" /> 上で <InlineMath math="0" />、<InlineMath math="y" /> で <InlineMath math="0" /> でない <InlineMath math="h \in k[Y]" /> がある。<InlineMath math="h \neq 0" /> かつ <InlineMath math="f^* h = 0" /> なので、単射でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p>体 <InlineMath math="k" /> 上のアフィン空間 <InlineMath math="\mathbb{A}^n" /> の任意の開被覆は、有限部分被覆をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>開被覆を <InlineMath math="\{ U_\lambda \}" /> とし、<InlineMath math="U_\lambda = \mathbb{A}^n \setminus V(I_\lambda)" /> とする。被覆であることは <InlineMath math="\displaystyle \bigcap V(I_\lambda) = \emptyset" />、すなわち <InlineMath math="\displaystyle V ( \sum I_\lambda ) = \emptyset" /> である。ヒルベルトの基底定理により <InlineMath math="\displaystyle \sum I_\lambda" /> は有限生成で、各生成元は有限個の <InlineMath math="I_\lambda" /> の元の和である。よって有限個の <InlineMath math="\lambda_1, \ldots, \lambda_r" /> で <InlineMath math="\displaystyle \sum I_\lambda = I_{\lambda_1} + \cdots + I_{\lambda_r}" /> となる。このとき <InlineMath math="\displaystyle \bigcap_{i} V(I_{\lambda_i}) = V ( \sum I_\lambda ) = \emptyset" /> なので、<InlineMath math="U_{\lambda_1}, \ldots, U_{\lambda_r}" /> が被覆する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
