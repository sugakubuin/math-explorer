import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>多様体が向き付け可能であることの定義と、体積形式との関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>どの座標変換のヤコビ行列式も正であるアトラスが存在することである。これは、どの点でも <InlineMath math="0" /> でない <InlineMath math="n" /> 次形式（体積形式）が存在することと同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>境界付き多様体の境界に誘導される向きの定め方を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N" /> を外向きの接ベクトルとする。境界の接空間の基底 <InlineMath math="(v_1,\ldots,v_{n-1})" /> は、<InlineMath math="(N,v_1,\ldots,v_{n-1})" /> が <InlineMath math="M" /> の正の向きのときに正とする。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>一般のストークスの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>向き付けられた <InlineMath math="n" /> 次元境界付き多様体 <InlineMath math="M" /> と、台がコンパクトな <InlineMath math="(n-1)" /> 次形式 <InlineMath math="\omega" /> に対し、<InlineMath math="\displaystyle \int_Md\omega = \int_{\partial M}\omega" /> が成り立つ。境界には誘導される向きを与える。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>単位円板の境界に誘導される向きは反時計回りであることを、点 <InlineMath math="(1,0)" /> で確かめよ。</p>
                    <ExerciseSolution>
                        <p>外向きは <InlineMath math="N = \partial_x" /> である。<InlineMath math="(N, v)" /> が正の向き（行列式が正）になるのは、<InlineMath math="v" /> の <InlineMath math="y" /> 成分が正のときである。<InlineMath math="(1,0)" /> で上向きに進むのは反時計回りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>ストークスの定理を用いて、楕円 <InlineMath math="x^2/a^2 + y^2/b^2 \le 1" /> の面積を、境界の線積分で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega = (x\,dy - y\,dx)/2" /> とすると <InlineMath math="d\omega = dx\wedge dy" /> である。境界を <InlineMath math="(a\cos t, b\sin t)" /> で表すと <InlineMath math="\omega" /> の引き戻しは <InlineMath math="(ab/2)\,dt" /> である。よって面積は <InlineMath math="\displaystyle \int_0^{2\pi}(ab/2)\,dt = \pi ab" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="S^2" /> 上で <InlineMath math="\omega = x\,dy\wedge dz + y\,dz\wedge dx + z\,dx\wedge dy" /> と <InlineMath math="\eta = z\,dx\wedge dy" /> の積分を求めよ。</p>
                    <ExerciseSolution>
                        <p>単位球 <InlineMath math="B" /> にストークスの定理を使う。<InlineMath math="d\omega = 3\,dx\wedge dy\wedge dz" /> なので <InlineMath math="\displaystyle \int_{S^2}\omega = 4\pi" /> である。<InlineMath math="d\eta = dz\wedge dx\wedge dy = dx\wedge dy\wedge dz" /> なので <InlineMath math="\displaystyle \int_{S^2}\eta = 4\pi/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="\mathbb{R}P^2" /> と <InlineMath math="\mathbb{R}P^3" /> は向き付け可能か。理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}P^n" /> が向き付け可能なのは <InlineMath math="n" /> が奇数のときに限る（Theorem 7.2-2）。対蹠写像が <InlineMath math="S^n" /> の向きを保つのは <InlineMath math="n" /> が奇数のときだからである。よって <InlineMath math="\mathbb{R}P^2" /> は向き付け不可能、<InlineMath math="\mathbb{R}P^3" /> は向き付け可能である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>滑らかな多様体が体積形式をもつことと向き付け可能であることは同値であると証明せよ。（Theorem 7.2-1）</p>
                    <ExerciseSolution>
                        <p>向きのついたアトラス <InlineMath math="(U_\alpha, x_\alpha)" /> と従属する1の分割 <InlineMath math="\psi_\alpha" /> をとり、<InlineMath math="\displaystyle \Omega = \sum\psi_\alpha\,dx_\alpha^1\wedge\cdots\wedge dx_\alpha^n" /> とする。1つの正のチャートで表すと、各項の係数は <InlineMath math="\psi_\alpha" /> と正のヤコビ行列式の積である。すべて非負で、少なくとも1つは正なので <InlineMath math="\Omega\ne0" /> である。逆に体積形式 <InlineMath math="\Omega" /> があれば、連結なチャートで <InlineMath math="\Omega = f\,dx^1\wedge\cdots\wedge dx^n" /> と書き、必要なら <InlineMath math="x^1" /> の符号を変えて <InlineMath math="f > 0" /> とする。2つのこのようなチャートでは <InlineMath math="f = g\det(\partial y/\partial x)" />、<InlineMath math="g > 0" /> なので、行列式は正である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="M" /> を境界のないコンパクトな向き付けられた <InlineMath math="n" /> 次元多様体とする。体積形式は完全形式でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>完全かどうかは向きによらず、ストークスの定理はどの向きでも成り立つ。そこで <InlineMath math="M" /> の向きを、体積形式 <InlineMath math="\Omega" /> が定める向きに取り直す。正の向きのチャートでは <InlineMath math="\Omega" /> の係数は正なので、1の分割による定義の各項は非負で、少なくとも1つは正である。よって <InlineMath math="\displaystyle \int_M\Omega > 0" /> である。一方 <InlineMath math="\Omega = d\eta" /> ならば、ストークスの定理より <InlineMath math="\displaystyle \int_M\Omega = 0" /> となる。したがって完全でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>単位閉円板 <InlineMath math="D" /> から境界の円周 <InlineMath math="S^1" /> への滑らかな写像で、<InlineMath math="S^1" /> 上で恒等写像になるものは存在しないことを、ストークスの定理を用いて証明せよ。</p>
                    <ExerciseSolution>
                        <p>そのような <InlineMath math="r : D \to S^1" /> があるとし、<InlineMath math="\omega" /> を <InlineMath math="S^1" /> の体積形式で <InlineMath math="\displaystyle \int_{S^1}\omega = 2\pi" /> のものとする。<InlineMath math="S^1" /> は1次元なので <InlineMath math="d\omega = 0" /> である。<InlineMath math="r" /> は境界で恒等写像だから</p>
                        <BlockMath math="\begin{aligned} 2\pi &= \int_{\partial D}r^*\omega = \int_Dd(r^*\omega) \\ &= \int_Dr^*(d\omega) = 0 \end{aligned}" />
                        <p>となり、矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
