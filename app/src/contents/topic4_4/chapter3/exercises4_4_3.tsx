import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_4_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>超幾何級数 <InlineMath math="F(a,b;c;z)" /> の定義を書き、<InlineMath math="a" />、<InlineMath math="b" /> が非正整数でないときの収束半径を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c" /> が非正整数でないとき、<InlineMath math="\displaystyle F(a,b;c;z) = \displaystyle\sum_{n=0}^\infty\frac{(a)_n(b)_n}{(c)_n\,n!}z^n" /> である。収束半径は <InlineMath math="1" /> である（Definition 3.1-2、Theorem 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>超幾何微分方程式の確定特異点と、各点の特性指数を答えよ。</p>
                    <ExerciseSolution>
                        <p>確定特異点は <InlineMath math="0" />、<InlineMath math="1" />、<InlineMath math="\infty" /> である。指数は順に <InlineMath math="(0, 1-c)" />、<InlineMath math="(0, c-a-b)" />、<InlineMath math="(a, b)" /> である（Example 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="F(1,1;3;1)" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c-a-b = 1 > 0" /> なので、ガウスの和公式（Theorem 3.2-2）より次を得る。</p>
                        <BlockMath math="F(1,1;3;1) = \frac{\Gamma(3)\,\Gamma(1)}{\Gamma(2)^2} = 2" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>超幾何級数の定義を使って、<InlineMath math="F(-3,1;2;1)" /> を有限和として計算し、ヴァンデルモンドの公式 <InlineMath math="F(-n,b;c;1) = (c-b)_n/(c)_n" /> の値と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>級数の各項は順に <InlineMath math="1" />、<InlineMath math="-3/2" />、<InlineMath math="1" />、<InlineMath math="-1/4" /> で、和は <InlineMath math="1/4" /> である。公式の値は <InlineMath math="(1)_3/(2)_3 = 6/24 = 1/4" /> で一致する（Corollary 3.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="F(-2,3;1;(1-x)/2)" /> を <InlineMath math="x" /> の多項式として表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w = (1-x)/2" /> とおくと <InlineMath math="F(-2,3;1;w) = 1 - 6w + 6w^2" /> である。代入して整理すると</p>
                        <BlockMath math="F\left(-2,3;1;\frac{1-x}{2}\right) = \frac{3x^2-1}{2}" />
                        <p>となる。これは2次のルジャンドル多項式である（Example 3.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>等式 <InlineMath math="F(1,\tfrac12;\tfrac32;-x^2) = \arctan x/x" /> と、パフ変換 <InlineMath math="F(a,b;c;z) = (1-z)^{-a}F(a,c-b;c;z/(z-1))" /> を使って、<InlineMath math="\arctan x" /> を <InlineMath math="x^2/(1+x^2)" /> を変数とする超幾何関数で表せ。</p>
                    <ExerciseSolution>
                        <p>パラメータは対称なので <InlineMath math="a = \tfrac12" />、<InlineMath math="b = 1" />、<InlineMath math="c = \tfrac32" />、<InlineMath math="z = -x^2" /> にとる。すると次を得る（Theorem 3.4-1）。</p>
                        <BlockMath math="\arctan x = \frac{x}{\sqrt{1+x^2}}\, F\left(\tfrac12,\tfrac12;\tfrac32;\frac{x^2}{1+x^2}\right)" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>クンマー変換を使って、<InlineMath math="M(2;1;z)" /> を指数関数と多項式の積で表せ。</p>
                    <ExerciseSolution>
                        <p>クンマー変換 <InlineMath math="M(a;c;z) = e^zM(c-a;c;-z)" /> で <InlineMath math="a = 2" />、<InlineMath math="c = 1" /> とすると <InlineMath math="M(2;1;z) = e^zM(-1;1;-z)" /> である。<InlineMath math="M(-1;1;-z) = 1+z" /> なので</p>
                        <BlockMath math="M(2;1;z) = (1+z)\,e^z" />
                        <p>となる（Theorem 3.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="c" /> が非正整数でないとき、次の隣接関係式を証明せよ。</p>
                    <BlockMath math="\begin{aligned} &F(a+1,b;c;z) - F(a,b;c;z) \\ &= \frac{bz}{c}\,F(a+1,b+1;c+1;z) \end{aligned}" />
                    <ExerciseSolution>
                        <p><InlineMath math="n \ge 1" /> で <InlineMath math="(a+1)_n - (a)_n = (a+1)_{n-1}\bigl((a+n) - a\bigr) = n\,(a+1)_{n-1}" /> が成り立つ。<InlineMath math="n = 0" /> の項は打ち消し合う。したがって左辺の <InlineMath math="z^n" /> の係数は</p>
                        <BlockMath math="\frac{(a+1)_{n-1}\,(b)_n}{(c)_n\,(n-1)!}" />
                        <p>である。<InlineMath math="(b)_n = b(b+1)_{n-1}" />、<InlineMath math="(c)_n = c(c+1)_{n-1}" /> を代入すると、右辺の <InlineMath math="z^n" /> の係数と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="c" /> は整数でないとする。超幾何微分方程式の解 <InlineMath math="y_1 = F(a,b;c;z)" /> と <InlineMath math="y_2 = z^{1-c}F(a-c+1,b-c+1;2-c;z)" /> のロンスキアン <InlineMath math="W = y_1y_2' - y_1'y_2" /> が、<InlineMath math="0 < z < 1" /> で次の式になることを証明せよ。</p>
                    <BlockMath math="W = (1-c)\,z^{-c}(1-z)^{c-a-b-1}" />
                    <ExerciseSolution>
                        <p>方程式を <InlineMath math="y'' + py' + qy = 0" /> の形にすると</p>
                        <BlockMath math="p = \frac{c}{z} + \frac{c-a-b-1}{1-z}" />
                        <p>である。ロンスキアンは <InlineMath math="W' = -pW" /> を満たすので、定数 <InlineMath math="C" /> により <InlineMath math="W = Cz^{-c}(1-z)^{c-a-b-1}" /> となる。一方 <InlineMath math="y_1 = 1+O(z)" />、<InlineMath math="y_2 = z^{1-c}(1+O(z))" /> より <InlineMath math="W = (1-c)z^{-c}(1+O(z))" /> である。<InlineMath math="z \to 0" /> で比べて <InlineMath math="C = 1-c" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="c" /> は整数でないとする。クンマーの方程式 <InlineMath math="zy'' + (c-z)y' - ay = 0" /> に、解 <InlineMath math="z^{1-c}M(a-c+1;2-c;z)" /> があることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\theta = z\,d/dz" /> とすると、方程式に <InlineMath math="z" /> を掛けたものは <InlineMath math="\theta(\theta+c-1)y = z(\theta+a)y" /> と書ける。<InlineMath math="y = z^{1-c}w" /> とおくと <InlineMath math="\theta y = z^{1-c}(\theta+1-c)w" /> であるから</p>
                        <BlockMath math="\theta(\theta+1-c)\,w = z\,(\theta+a-c+1)\,w" />
                        <p>となる。これはパラメータ <InlineMath math="(a-c+1, 2-c)" /> のクンマーの方程式である。<InlineMath math="2-c" /> は非正整数でないから、<InlineMath math="w = M(a-c+1;2-c;z)" /> はその解である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
