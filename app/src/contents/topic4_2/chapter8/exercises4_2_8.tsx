import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>ピカールの小定理と大定理の主張をそれぞれ述べよ。</p>
                    <ExerciseSolution>
                        <p>小定理: 定数でない整関数がとらない複素数は高々1つである（Theorem 8.1-3）。大定理: 真性特異点の任意の近傍で、正則関数は高々1つの値を除くすべての複素数を無限回とる（Theorem 8.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>モンテルの基本正規性定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>領域上の正則関数の族で、どの関数も共通の2つの値をとらないものは、球面距離に関して正規である（Theorem 8.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>球面微分の定義を述べ、<InlineMath math="f(z) = z^2" /> の <InlineMath math="z = 1" /> における値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^{\#} = |f'|/(1+|f|^2)" /> である（Definition 8.1-1）。<InlineMath math="z = 1" /> では <InlineMath math="|f'| = 2" />、<InlineMath math="|f|^2 = 1" /> なので <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>整関数 <InlineMath math="f, g" /> が <InlineMath math="e^f + e^g = 1" /> を満たすならば、<InlineMath math="f, g" /> はともに定数であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h = e^f" /> は <InlineMath math="0" /> をとらない。また <InlineMath math="h = 1 - e^g" /> で <InlineMath math="e^g \ne 0" /> だから <InlineMath math="h" /> は <InlineMath math="1" /> もとらない。Theorem 8.1-3 より <InlineMath math="h" /> は定数で、<InlineMath math="e^g = 1 - h" /> も定数である。指数関数の値が定数の連続関数 <InlineMath math="f, g" /> は定数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="\sin z" /> がすべての複素数を無限回とることを、直接の計算で確かめ、ピカールの定理と比較せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sin z = w" /> は <InlineMath math="\zeta = e^{iz}" /> の2次方程式 <InlineMath math="\zeta^2 - 2iw\zeta - 1 = 0" /> になる。根の積は <InlineMath math="-1" /> なので <InlineMath math="\zeta \ne 0" /> で、<InlineMath math="iz = \log\zeta" /> は無限個の値をもつ。よって除外値はない。Corollary 8.2-1 は除外値が高々1つと述べるだけで、実際には <InlineMath math="0" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>族 <InlineMath math="\{nz : n \ge 1\}" /> が <InlineMath math="\mathbb{D}" /> で正規でないことを、マルティの定理で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_n = nz" /> では <InlineMath math="f_n^{\#}(0) = n" /> で、原点の近傍で有界でない。Theorem 8.1-1 より正規でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="f(z) = z^3" /> について <InlineMath math="T(r, f)" /> を <InlineMath math="r \ge 1" /> で計算せよ。</p>
                    <ExerciseSolution>
                        <p>極がないので <InlineMath math="N = 0" /> である。<InlineMath math="|f(re^{i\theta})| = r^3 \ge 1" /> より</p>
                        <BlockMath math="T(r,f) = \frac{1}{2\pi}\int_0^{2\pi}3\log r\,d\theta = 3\log r" />
                        <p>である。Corollary 8.4-1 と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>整関数 <InlineMath math="f" /> が <InlineMath math="f \circ f" /> の固定点をもたないならば、<InlineMath math="f" /> は平行移動 <InlineMath math="z + b" />（<InlineMath math="b \ne 0" />）であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \circ f" /> に固定点がなければ <InlineMath math="f" /> にもない。<InlineMath math="h(z) = (f(f(z)) - z)/(f(z) - z)" /> は整関数である。<InlineMath math="f \circ f" /> に固定点がないので <InlineMath math="h \ne 0" />、また <InlineMath math="h = 1" /> なら <InlineMath math="f(f(z)) = f(z)" /> で、<InlineMath math="f(z)" /> が <InlineMath math="f" /> の固定点となり矛盾する。よって <InlineMath math="h" /> は <InlineMath math="0, 1" /> をとらず、Theorem 8.1-3 より定数 <InlineMath math="c \ne 0, 1" /> である。</p>
                        <p><InlineMath math="f(f(z)) - z = c(f(z) - z)" /> を微分すると</p>
                        <BlockMath math="f'(z)\,(f'(f(z)) - c) = 1 - c" />
                        <p>となる。<InlineMath math="c \ne 1" /> より <InlineMath math="f'" /> は <InlineMath math="0" /> をとらず、<InlineMath math="f'(f(z)) \ne c" /> である。よって <InlineMath math="f' \circ f" /> は <InlineMath math="0, c" /> をとらない整関数で定数である。<InlineMath math="f" /> が定数でなければ <InlineMath math="f(\mathbb{C})" /> は開集合なので <InlineMath math="f'" /> は定数である。<InlineMath math="f" /> が定数なら固定点をもつので除かれる。<InlineMath math="f = az + b" /> は固定点をもたないので <InlineMath math="a = 1" />、<InlineMath math="b \ne 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="f" /> が <InlineMath math="\mathbb{C}" /> 上の有理型関数で、3つの値をとらないならば定数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>とらない値を <InlineMath math="a, b, c" /> とし、<InlineMath math="a, b, c" /> を <InlineMath math="\infty, 0, 1" /> に写すメビウス変換 <InlineMath math="T" /> をとる。<InlineMath math="g = T \circ f" /> は有理型で、<InlineMath math="\infty" /> をとらないので整関数であり、<InlineMath math="0, 1" /> もとらない。Theorem 8.1-3 より <InlineMath math="g" /> は定数で、<InlineMath math="f = T^{-1} \circ g" /> も定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>超越整関数 <InlineMath math="f" /> と、<InlineMath math="0" /> でない多項式 <InlineMath math="P" /> に対し、方程式 <InlineMath math="f(z) = P(z)" /> の解が有限個しかないような <InlineMath math="P" /> は高々1つであることを示せ。</p>
                    <ExerciseSolution>
                        <p>相異なる多項式 <InlineMath math="P_1, P_2" /> がともに有限個の解しかもたないとする。</p>
                        <BlockMath math="g = \frac{f - P_1}{P_2 - P_1}" />
                        <p>は有理型で、極は有限個である。<InlineMath math="f" /> が超越的なので <InlineMath math="g" /> は無限遠に真性特異点をもつ。<InlineMath math="g = 0" /> の解は <InlineMath math="f = P_1" /> の解に含まれ、<InlineMath math="g = 1" /> の解は <InlineMath math="f = P_2" /> の解に含まれるので、ともに有限個である。十分大きな <InlineMath math="|z|" /> の範囲で <InlineMath math="g" /> は正則で <InlineMath math="0, 1" /> をとらないので、ピカールの大定理（Theorem 8.2-2）に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
