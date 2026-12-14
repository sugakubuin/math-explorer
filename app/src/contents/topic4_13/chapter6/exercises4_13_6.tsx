import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_13_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>射 <InlineMath math="\mathbb{A}^1 \setminus \{ 0 \} \to \mathbb{A}^1" />（包含）が固有でないことを、像を調べて示せ。</p>
                    <ExerciseSolution>
                        <p>固有射は閉写像である。像 <InlineMath math="\mathbb{A}^1 \setminus \{ 0 \}" /> は、閉集合である定義域全体の像だが、<InlineMath math="\mathbb{A}^1" /> で閉でない。よって固有でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>代数閉体上の <InlineMath math="\mathbb{A}^n" />（<InlineMath math="n \geq 1" />）が完備でないことを、正則関数の性質から確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{A}^n" /> は既約で、座標関数 <InlineMath math="x_1" /> は定数でない正則関数である。既約な完備多様体の正則関数は定数なので、<InlineMath math="\mathbb{A}^n" /> は完備でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="\mathrm{Spec} \, \mathbb{Z}" /> の点と閉点をすべて答えよ。</p>
                    <ExerciseSolution>
                        <p>点は素イデアル <InlineMath math="(0)" /> と <InlineMath math="(p)" />（<InlineMath math="p" /> は素数）である。<InlineMath math="(p)" /> は極大イデアルなので閉点である。<InlineMath math="(0)" /> はすべての素イデアルに含まれるので、閉包が全体となる生成点で、閉点ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>代数閉体上の <InlineMath math="Z = V(x_0 - a x_1, \, b x_0 - x_1) \subset \mathbb{P}^1 \times \mathbb{A}^2" />（座標 <InlineMath math="(a, b)" />）の <InlineMath math="\mathbb{A}^2" /> への像を求めよ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="(a, b)" /> が像に入ることは、<InlineMath math="x_0" />、<InlineMath math="x_1" /> の 1 次方程式系が自明でない解をもつことである。係数行列の行列式は <InlineMath math="\det = -1 + a b" /> なので、像は <InlineMath math="V(a b - 1)" /> で、閉集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p>代数閉体上の射 <InlineMath math="\mathbb{A}^1 \to \mathbb{A}^1" />、<InlineMath math="t \mapsto t^2" /> が固有であることを示せ。</p>
                    <ExerciseSolution>
                        <p>座標環の写像は <InlineMath math="k[u] \to k[t]" />、<InlineMath math="u \mapsto t^2" /> である。<InlineMath math="t" /> は <InlineMath math="X^2 - u = 0" /> を満たすので、<InlineMath math="k[t]" /> は <InlineMath math="k[u]" /> 上整である。よって有限射で、有限射は固有である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="X" /> が完備で、射 <InlineMath math="f : X \to Y" /> が全射ならば、<InlineMath math="Y" /> は完備であることを示せ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="T" /> と閉集合 <InlineMath math="W \subset Y \times T" /> をとる。<InlineMath math="W' = (f \times \mathrm{id})^{-1}(W)" /> は <InlineMath math="X \times T" /> の閉集合で、<InlineMath math="X" /> の完備性より、<InlineMath math="T" /> への像は閉である。<InlineMath math="f" /> が全射なので、<InlineMath math="W'" /> の像は <InlineMath math="W" /> の像と一致する。よって <InlineMath math="W" /> の像は閉で、<InlineMath math="Y" /> は完備である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="\mathrm{Spec} \, k[x, y]/(x y)" /> の既約成分の生成点と、原点に対応する点を答えよ。</p>
                    <ExerciseSolution>
                        <p>素イデアルは、極小素イデアル <InlineMath math="(x)" />、<InlineMath math="(y)" /> と、極大イデアル <InlineMath math="(x - a, y)" />、<InlineMath math="(x, y - b)" /> である。既約成分は <InlineMath math="V(x)" /> と <InlineMath math="V(y)" /> の 2 本の直線で、生成点は <InlineMath math="(x)" /> と <InlineMath math="(y)" /> である。原点は <InlineMath math="(x, y)" /> で、両方の成分に含まれる閉点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>固有射 <InlineMath math="f : X \to Y" /> と <InlineMath math="X" /> の閉部分集合 <InlineMath math="Z" /> について、制限 <InlineMath math="f|_Z : Z \to Y" /> も固有であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の射 <InlineMath math="T \to Y" /> に対し、<InlineMath math="Z \times_Y T = (X \times_Y T) \cap (Z \times T)" /> は <InlineMath math="X \times_Y T" /> の閉部分集合である。よって <InlineMath math="Z \times_Y T" /> の閉集合は <InlineMath math="X \times_Y T" /> でも閉で、固有性より <InlineMath math="T" /> への像は閉である。したがって <InlineMath math="f|_Z" /> は固有である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p>射 <InlineMath math="f : X \to Y" />、<InlineMath math="g : Y \to S" /> について、<InlineMath math="g \circ f" /> が固有ならば <InlineMath math="f" /> も固有であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> を、グラフの射 <InlineMath math="\gamma : X \to X \times_S Y" />、<InlineMath math="x \mapsto (x, f(x))" /> と射影 <InlineMath math="p : X \times_S Y \to Y" /> の合成に分ける。</p>
                        <p className="mt-2"><InlineMath math="\gamma" /> の像は、<InlineMath math="X \times_S Y" /> の点で <InlineMath math="f(x) = y" /> を満たすもの全体で、対角線の逆像なので閉である。<InlineMath math="\gamma" /> は像への同型（逆は第 1 射影）なので、閉部分多様体の埋め込みで、固有である。</p>
                        <p className="mt-2"><InlineMath math="p" /> は <InlineMath math="g \circ f" /> の <InlineMath math="g" /> による底の変換なので固有である。固有射の合成は固有なので、<InlineMath math="f = p \circ \gamma" /> は固有である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="X" /> を既約な完備多様体、<InlineMath math="Y" /> を既約な多様体、<InlineMath math="f : X \times Y \to Z" /> を射とする。ある <InlineMath math="y_0 \in Y" /> で <InlineMath math="f(X \times \{ y_0 \})" /> が 1 点ならば、任意の <InlineMath math="y" /> で <InlineMath math="f(x, y)" /> は <InlineMath math="x" /> に依存しないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z_0" /> をその点とし、<InlineMath math="z_0" /> のアフィン開近傍 <InlineMath math="U" /> をとる。<InlineMath math="G = p_2 (f^{-1}(Z \setminus U))" /> は、<InlineMath math="X" /> の完備性より <InlineMath math="Y" /> の閉集合で、<InlineMath math="y_0 \notin G" /> である。<InlineMath math="V = Y \setminus G" /> は空でない開集合である。<InlineMath math="y \in V" /> では <InlineMath math="f(X \times \{ y \}) \subset U" /> で、既約な完備多様体からアフィンへの射は定数なので、像は 1 点である。</p>
                        <p className="mt-2">点 <InlineMath math="x_0 \in X" /> を固定し、<InlineMath math="h(x, y) = f(x_0, y)" /> とすると、<InlineMath math="f" /> と <InlineMath math="h" /> は <InlineMath math="X \times V" /> 上で一致する。<InlineMath math="X \times Y" /> は既約なので <InlineMath math="X \times V" /> は稠密で、一致する点の集合は閉だから、<InlineMath math="f = h" /> である。よって <InlineMath math="f(x, y)" /> は <InlineMath math="x" /> に依存しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
