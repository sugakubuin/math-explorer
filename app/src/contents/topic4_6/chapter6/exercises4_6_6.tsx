import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="n" /> 次元多様体の <InlineMath math="k" /> 次微分形式の定義と、局所座標表示を述べよ。</p>
                    <ExerciseSolution>
                        <p>各点に交代 <InlineMath math="k" /> 形式 <InlineMath math="\omega_p \in \Lambda^kT_p^*M" /> を滑らかに対応させたものである。座標では <InlineMath math="\displaystyle \omega = \sum_I\omega_I\,dx^I" />（<InlineMath math="I" /> は添字の増加列）と書ける。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>外微分 <InlineMath math="d" /> を特徴づける3つの性質を述べよ。</p>
                    <ExerciseSolution>
                        <p>関数に対しては通常の微分であること、<InlineMath math="\omega" /> が <InlineMath math="k" /> 次のとき <InlineMath math="d(\omega\wedge\eta) = d\omega\wedge\eta + (-1)^k\omega\wedge d\eta" /> であること、<InlineMath math="d\circ d = 0" /> であることである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>内部積 <InlineMath math="\iota_X\omega" /> の定義と、カルタンの公式を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\iota_X\omega)(Y_2,\ldots,Y_k) = \omega(X,Y_2,\ldots,Y_k)" /> である。カルタンの公式は <InlineMath math="L_X\omega = d\iota_X\omega + \iota_Xd\omega" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\omega = x\,dy\wedge dz" />、<InlineMath math="\eta = y\,dx + z\,dz" /> について <InlineMath math="\omega\wedge\eta" /> と <InlineMath math="d\eta" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega\wedge\eta = xy\,dy\wedge dz\wedge dx = xy\,dx\wedge dy\wedge dz" /> である（<InlineMath math="dz\wedge dz = 0" />）。<InlineMath math="d\eta = dy\wedge dx = -dx\wedge dy" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="F(u,v) = (u, v, uv)" /> による <InlineMath math="\omega = x\,dy\wedge dz" /> の引き戻しを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F^*dy = dv" />、<InlineMath math="F^*dz = v\,du + u\,dv" /> なので</p>
                        <BlockMath math="F^*\omega = u\,dv\wedge(v\,du + u\,dv) = -uv\,du\wedge dv" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\omega = (2xy + z)\,dx + x^2\,dy + x\,dz" /> が閉形式であることを確かめ、<InlineMath math="\omega = df" /> となる <InlineMath math="f" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d\omega" /> の係数は、<InlineMath math="\partial_yx - \partial_zx^2 = 0" />、<InlineMath math="\partial_z(2xy+z) - \partial_xx = 0" />、<InlineMath math="\partial_xx^2 - \partial_y(2xy+z) = 0" /> である。<InlineMath math="f = x^2y + xz" /> とすれば <InlineMath math="df = \omega" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="X = x\,\partial_x + y\,\partial_y" />、<InlineMath math="\Omega = dx\wedge dy" /> について、カルタンの公式で <InlineMath math="L_X\Omega" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\iota_X\Omega = x\,dy - y\,dx" />、<InlineMath math="d(\iota_X\Omega) = 2\,dx\wedge dy" />、<InlineMath math="d\Omega = 0" /> である。よって <InlineMath math="L_X\Omega = 2\,\Omega" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="\mathbb{R}^n" /> の開集合上の形式を <InlineMath math="\displaystyle \omega = \sum\omega_I\,dx^I" /> と書き、<InlineMath math="\displaystyle d\omega = \sum d\omega_I\wedge dx^I" /> と定める。<InlineMath math="d(d\omega) = 0" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>関数 <InlineMath math="f" /> について</p>
                        <BlockMath math="d(df) = \sum_{i,j}\partial_j\partial_if\, dx^j\wedge dx^i" />
                        <p>である。<InlineMath math="i, j" /> を入れ替えた項どうしは、偏微分の順序交換で係数が等しく、<InlineMath math="dx^j\wedge dx^i = -dx^i\wedge dx^j" /> なので打ち消し合う。また <InlineMath math="i = j" /> の項は <InlineMath math="0" /> である。次に <InlineMath math="\displaystyle d\omega = \sum_I\sum_i\partial_i\omega_I\,dx^i\wedge dx^I" /> にもう一度 <InlineMath math="d" /> を施すと、<InlineMath math="\displaystyle \sum_Id(d\omega_I)\wedge dx^I = 0" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="\omega" /> を1次形式とする。<InlineMath math="d\omega(X,Y) = X(\omega(Y)) - Y(\omega(X)) - \omega([X,Y])" /> を用いて、分布 <InlineMath math="D = \mathrm{Ker}\,\omega" />（<InlineMath math="\omega" /> はどの点でも <InlineMath math="0" /> でない）が包合的であることと、<InlineMath math="D" /> の任意の切断 <InlineMath math="X, Y" /> で <InlineMath math="d\omega(X,Y) = 0" /> となることは同値であると示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X, Y" /> を <InlineMath math="D" /> の切断とすると <InlineMath math="\omega(X) = \omega(Y) = 0" /> である。よって公式の右辺の最初の2項は消え</p>
                        <BlockMath math="d\omega(X,Y) = -\omega([X,Y])" />
                        <p>となる。<InlineMath math="[X,Y]" /> が <InlineMath math="D" /> の切断であることは <InlineMath math="\omega([X,Y]) = 0" /> と同じなので、2つの条件は同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>閉じた2次形式 <InlineMath math="\Omega" /> とベクトル場 <InlineMath math="X" /> について、<InlineMath math="X" /> のフローが <InlineMath math="\Omega" /> を保つ（<InlineMath math="L_X\Omega = 0" />）ことと、<InlineMath math="\iota_X\Omega" /> が閉形式であることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>カルタンの公式（Theorem 6.5-1）より</p>
                        <BlockMath math="L_X\Omega = d(\iota_X\Omega) + \iota_X(d\Omega)" />
                        <p>である。<InlineMath math="d\Omega = 0" /> なので <InlineMath math="L_X\Omega = d(\iota_X\Omega)" /> となる。よって左辺が <InlineMath math="0" /> であることと、<InlineMath math="\iota_X\Omega" /> が閉であることは同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
