import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_13_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="k[x, y]" /> で、イデアル <InlineMath math="(x y - 1, \, x)" /> が単位イデアルであることを確かめ、零点の様子と合わせて説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y \cdot x - (x y - 1) = 1" /> なので、<InlineMath math="1 \in (x y - 1, x)" /> である。<InlineMath math="x = 0" /> では <InlineMath math="x y - 1 = -1" /> なので共通零点はなく、弱形の零点定理（真のイデアルは零点をもつ）と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="k[x, y]" /> のイデアル <InlineMath math="I = (x^2, y)" /> について、<InlineMath math="I(V(I))" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V(I)" /> は原点だけである。強形の零点定理により <InlineMath math="I(V(I)) = \sqrt{I}" /> である。<InlineMath math="x^2 \in I" /> より <InlineMath math="x \in \sqrt{I}" /> で、<InlineMath math="(x, y)" /> は極大イデアルなので、<InlineMath math="I(V(I)) = (x, y)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="X = V(x y, \, x z) \subset \mathbb{A}^3" /> の既約成分と次元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = 0" /> または <InlineMath math="y = z = 0" /> なので、<InlineMath math="X = V(x) \cup V(y, z)" /> である。<InlineMath math="V(x)" /> は平面で次元 <InlineMath math="2" />、<InlineMath math="V(y, z)" /> は直線で次元 <InlineMath math="1" /> である。次元は成分の次元の最大値なので、<InlineMath math="\dim X = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="A = k[x, y]/(x y - 1)" /> について、<InlineMath math="A" /> が <InlineMath math="k[t]" />（<InlineMath math="t = x + y" />）上の有限生成加群となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> で <InlineMath math="x^2 - t x + 1 = x^2 - x^2 - x y + 1 = 0" /> なので、<InlineMath math="x" /> は <InlineMath math="k[t]" /> 上整である。<InlineMath math="y = t - x" /> より <InlineMath math="A = k[t][x]" /> で、<InlineMath math="A" /> は <InlineMath math="1" />、<InlineMath math="x" /> で生成される。<InlineMath math="t" /> は <InlineMath math="k" /> 上超越的なので（<InlineMath math="A = k[x, x^{-1}]" /> の中で <InlineMath math="x + x^{-1}" /> は定数でない）、ネーターの正規化の一例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="k[x, y]" /> で、<InlineMath math="f" />、<InlineMath math="g" /> が互いに素ならば、<InlineMath math="V(f, g)" /> が有限集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V(f, g)" /> の既約成分 <InlineMath math="W" /> が 1 点でないとする。<InlineMath math="W" /> の素イデアル <InlineMath math="\mathfrak{p}" /> は <InlineMath math="(f, g)" /> を含み、極大でないので高さ <InlineMath math="1" /> である。<InlineMath math="k[x, y]" /> は一意分解整域なので <InlineMath math="\mathfrak{p} = (h)" />（<InlineMath math="h" /> は既約）となる。<InlineMath math="h" /> は <InlineMath math="f" /> と <InlineMath math="g" /> の両方を割り、互いに素であることに反する。よって成分はすべて点で、成分の個数は有限なので、<InlineMath math="V(f, g)" /> は有限である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p>代数閉体 <InlineMath math="k" /> 上の <InlineMath math="X = V(y - x^2, \, z - x^3) \subset \mathbb{A}^3" /> の座標環を求め、<InlineMath math="X" /> の次元が <InlineMath math="1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k[x, y, z]/(y - x^2, z - x^3) \cong k[x]" /> で整域なので、強形の零点定理より <InlineMath math="k[X] \cong k[x]" /> である。<InlineMath math="X" /> は既約で、次元は <InlineMath math="k[x]" /> の次元、すなわち超越次数 <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>代数閉体 <InlineMath math="k" /> 上の多項式 <InlineMath math="f \in k[x_1, \ldots, x_n]" /> がアフィン代数的集合 <InlineMath math="X" /> 上のどの点でも <InlineMath math="0" /> にならないとする。<InlineMath math="f" /> の類が座標環 <InlineMath math="k[X]" /> の単元であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I = I(X)" /> とする。イデアル <InlineMath math="I + (f)" /> の零点は、<InlineMath math="X" /> の点で <InlineMath math="f = 0" /> となるものなので空である。弱形の零点定理により <InlineMath math="I + (f) = (1)" /> である。よって <InlineMath math="g f + h = 1" />（<InlineMath math="h \in I" />）と書け、<InlineMath math="k[X]" /> で <InlineMath math="g f = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>代数閉体 <InlineMath math="k" /> 上のアフィン代数的集合 <InlineMath math="X" /> が連結でないことと、座標環 <InlineMath math="k[X]" /> が <InlineMath math="0" />、<InlineMath math="1" /> でない冪等元をもつことが同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e \in k[X]" /> を <InlineMath math="e^2 = e" />、<InlineMath math="e \neq 0, 1" /> とする。各点で <InlineMath math="e(x) \in \{ 0, 1 \}" /> なので、<InlineMath math="X" /> は <InlineMath math="V(e)" /> と <InlineMath math="V(1 - e)" /> の交わりのない和である。<InlineMath math="e \neq 0, 1" /> なので両方とも空でない。よって連結でない。</p>
                        <p className="mt-2">逆に <InlineMath math="X = X_1 \sqcup X_2" />（空でない閉集合）とする。<InlineMath math="I(X_1) + I(X_2)" /> の零点は <InlineMath math="X_1 \cap X_2 = \emptyset" /> なので、弱形の零点定理より <InlineMath math="(1)" /> である。ここで各イデアルは多項式環の中で考える。<InlineMath math="1 = a + b" />（<InlineMath math="a \in I(X_1)" />、<InlineMath math="b \in I(X_2)" />）とし、<InlineMath math="e" /> を <InlineMath math="a" /> の類とする。<InlineMath math="e" /> は <InlineMath math="X_1" /> で <InlineMath math="0" />、<InlineMath math="X_2" /> で <InlineMath math="1" /> なので、<InlineMath math="e^2 = e" /> で <InlineMath math="e \neq 0, 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p>代数閉体 <InlineMath math="k" /> 上の多項式環 <InlineMath math="k[x_1, \ldots, x_n]" /> の根基イデアル <InlineMath math="I" /> は、<InlineMath math="I" /> を含む極大イデアル全体の共通部分に等しいことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I" /> を含む極大イデアルは、弱形の零点定理より <InlineMath math="\mathfrak{m}_a = (x_1 - a_1, \ldots, x_n - a_n)" />（<InlineMath math="a \in V(I)" />）である。<InlineMath math="f" /> が <InlineMath math="\mathfrak{m}_a" /> に入ることは <InlineMath math="f(a) = 0" /> と同じなので、共通部分は <InlineMath math="I(V(I))" /> である。強形の零点定理より <InlineMath math="I(V(I)) = \sqrt{I} = I" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p>代数閉体 <InlineMath math="k" /> 上の既約多項式 <InlineMath math="f" /> と多項式 <InlineMath math="g" /> について、<InlineMath math="V(f) \subset V(g)" /> であることと、<InlineMath math="f" /> が <InlineMath math="g" /> を割ることが同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が <InlineMath math="g" /> を割れば、明らかに <InlineMath math="V(f) \subset V(g)" /> である。逆に <InlineMath math="V(f) \subset V(g)" /> なら <InlineMath math="g \in I(V(f))" /> で、強形の零点定理より <InlineMath math="g \in \sqrt{(f)}" /> である。<InlineMath math="f" /> は一意分解整域の既約元なので素元で、<InlineMath math="(f)" /> は素イデアルである。よって <InlineMath math="\sqrt{(f)} = (f)" /> で、<InlineMath math="f" /> は <InlineMath math="g" /> を割る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
