import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>ノルム空間の部分空間上の有界線形汎関数の拡張について、ハーン＝バナッハの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>部分空間 <InlineMath math="M" /> 上の <InlineMath math="f \in M^*" /> に対し、<InlineMath math="F \in X^*" /> で <InlineMath math="F|_M = f" /> かつ <InlineMath math="\|F\| = \|f\|" /> となるものが存在する（Theorem 4.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>一様有界性定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> がバナッハ空間、<InlineMath math="Y" /> がノルム空間、<InlineMath math="\{T_\lambda\} \subset B(X,Y)" /> がすべての <InlineMath math="x" /> で <InlineMath math="\displaystyle \sup_\lambda\|T_\lambda x\| < \infty" /> を満たすならば、<InlineMath math="\displaystyle \sup_\lambda\|T_\lambda\| < \infty" /> である（Theorem 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>閉作用素の定義を点列を使って述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_n \in D(T)" /> が <InlineMath math="x_n \to x" />、<InlineMath math="Tx_n \to y" /> を満たすとき、常に <InlineMath math="x \in D(T)" /> かつ <InlineMath math="Tx = y" /> となることである（Definition 4.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> に <InlineMath math="\|\cdot\|_\infty" /> を与え、<InlineMath math="M = \{(t,t)\}" />、<InlineMath math="f(t,t) = t" /> とする。<InlineMath math="f" /> のノルムを保つ延長をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|(t,t)\|_\infty = |t|" /> なので <InlineMath math="\|f\| = 1" /> である。延長は <InlineMath math="F(x) = ax_1 + bx_2" /> で、<InlineMath math="M" /> 上の条件は <InlineMath math="a + b = 1" /> である。<InlineMath math="\|\cdot\|_\infty" /> に関する <InlineMath math="F" /> のノルムは <InlineMath math="|a| + |b|" /> なので、条件は <InlineMath math="|a| + |b| = 1" /> である。<InlineMath math="a + b = 1" /> と合わせると <InlineMath math="a \ge 0" />、<InlineMath math="b \ge 0" /> となり、<InlineMath math="F(x) = ax_1 + (1-a)x_2" />（<InlineMath math="0 \le a \le 1" />）がすべてである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="X = C[0,1]" />、<InlineMath math="x_0(t) = t" />、<InlineMath math="M" /> を定数関数全体とする。<InlineMath math="x_0" /> から <InlineMath math="M" /> までの距離を求め、<InlineMath math="M" /> 上 <InlineMath math="0" />、<InlineMath math="\|F\| = 1" />、<InlineMath math="F(x_0)" /> がその距離に等しい汎関数を1つ与えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \max_t |t - c|" /> は <InlineMath math="c = 1/2" /> で最小値 <InlineMath math="1/2" /> をとるので、距離は <InlineMath math="1/2" /> である。<InlineMath math="F(f) = \frac12(f(1) - f(0))" /> とすると、定数関数で <InlineMath math="0" />、<InlineMath math="|F(f)| \le \|f\|_\infty" /> で <InlineMath math="f(t) = 2t - 1" /> に対し <InlineMath math="F(f) = 1" /> なので <InlineMath math="\|F\| = 1" />、また <InlineMath math="F(x_0) = 1/2" /> である（Theorem 4.2-1 の汎関数の具体例）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="a = (a_n)" /> がすべての <InlineMath math="x \in c_0" /> に対し <InlineMath math="\displaystyle \sum a_n x_n" /> を収束させるならば、<InlineMath math="a \in \ell^1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \varphi_N(x) = \sum_{n \le N} a_n x_n" /> は <InlineMath math="c_0" /> 上の有界汎関数で、<InlineMath math="x_n" /> を <InlineMath math="a_n" /> の偏角を打ち消す単位の値にとると <InlineMath math="\displaystyle \|\varphi_N\| = \sum_{n \le N}|a_n|" /> がわかる。<InlineMath math="c_0" /> はバナッハ空間で、各 <InlineMath math="x" /> で <InlineMath math="\varphi_N(x)" /> は収束するので有界である。Theorem 4.3-1 より <InlineMath math="\displaystyle \sup_N \sum_{n\le N}|a_n| < \infty" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="X, Y" /> をバナッハ空間、<InlineMath math="T \in B(X,Y)" /> を単射とする。<InlineMath math="T" /> の値域が閉であることと、ある <InlineMath math="c > 0" /> で <InlineMath math="\|Tx\| \ge c\|x\|" /> が成り立つことは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>値域が閉ならば、<InlineMath math="\mathrm{Ran}\,T" /> はバナッハ空間で、<InlineMath math="T : X \to \mathrm{Ran}\,T" /> は有界な全単射である。Theorem 4.5-1 より逆が有界なので <InlineMath math="\|x\| \le C\|Tx\|" /> となる。逆に評価があるとする。<InlineMath math="Tx_n \to y" /> ならば <InlineMath math="\|x_n - x_m\| \le \|Tx_n - Tx_m\|/c" /> より <InlineMath math="(x_n)" /> はコーシー列で <InlineMath math="x" /> に収束し、<InlineMath math="y = Tx \in \mathrm{Ran}\,T" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="X" /> をノルム空間とする。<InlineMath math="X^*" /> が可分ならば <InlineMath math="X" /> も可分であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X \ne \{0\}" /> としてよい。<InlineMath math="X^*" /> の単位球面も可分距離空間なので、稠密な点列 <InlineMath math="(F_n)" /> をとれる。<InlineMath math="\|F_n\| = 1" /> なので <InlineMath math="\|x_n\| = 1" />、<InlineMath math="|F_n(x_n)| \ge 1/2" /> となる <InlineMath math="x_n" /> がある。<InlineMath math="(x_n)" /> の有限1次結合の閉包を <InlineMath math="M" /> とする。<InlineMath math="M \ne X" /> と仮定すると、Theorem 4.2-1 より <InlineMath math="\|F\| = 1" /> で <InlineMath math="M" /> 上 <InlineMath math="0" /> の <InlineMath math="F" /> がある。<InlineMath math="n" /> を <InlineMath math="\|F - F_n\| < 1/4" /> にとると</p>
                        <BlockMath math="\frac12 \le |F_n(x_n)| = |(F_n - F)(x_n)| < \frac14" />
                        <p>となり矛盾する。よって <InlineMath math="M = X" /> であり、有理係数の1次結合が可算な稠密集合になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="Y, Z" /> をバナッハ空間とする。双線形写像 <InlineMath math="b : X \times Y \to Z" /> が各変数ごとに連続ならば、定数 <InlineMath math="C" /> で <InlineMath math="\|b(x,y)\| \le C\|x\|\,\|y\|" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\|y\| \le 1" /> に対し <InlineMath math="T_y x = b(x,y)" /> とおくと、<InlineMath math="x" /> についての連続性より <InlineMath math="T_y \in B(X,Z)" /> である。固定した <InlineMath math="x" /> に対し、<InlineMath math="y \mapsto b(x,y)" /> は有界作用素なので <InlineMath math="\displaystyle \sup_{\|y\| \le 1}\|T_y x\| < \infty" /> である。Theorem 4.3-1 より <InlineMath math="\displaystyle C = \sup_{\|y\| \le 1}\|T_y\| < \infty" /> となる。斉次性により <InlineMath math="\|b(x,y)\| \le C\|x\|\,\|y\|" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="M" /> を <InlineMath math="C[0,1]" />（一様ノルム）の閉部分空間で、<InlineMath math="M \subset C^1[0,1]" /> を満たすものとする。<InlineMath math="M" /> は有限次元であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D : M \to C[0,1]" />、<InlineMath math="Df = f'" /> を考える。<InlineMath math="M" /> はバナッハ空間である。<InlineMath math="f_n \to f" />、<InlineMath math="f_n' \to g" /> が一様収束すれば <InlineMath math="f' = g" /> なので、<InlineMath math="D" /> のグラフは閉である。Theorem 4.5-2 より <InlineMath math="\|f'\|_\infty \le C\|f\|_\infty" /> となる。したがって <InlineMath math="M" /> の閉単位球 <InlineMath math="B_M" /> の元は一様有界かつ同程度連続であり、アスコリ＝アルツェラの定理（2-3 実解析 の Theorem 7.5-1）より相対コンパクトである。<InlineMath math="B_M" /> は閉なのでコンパクトとなり、Theorem 1.4-2 より <InlineMath math="M" /> は有限次元である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
