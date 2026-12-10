import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>滑らかな多様体の間の写像が滑らかであること、および微分同相写像であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>各点とその像のチャートで表した写像が <InlineMath math="C^\infty" /> 級であるとき滑らかという。滑らかな全単射で逆写像も滑らかなものが微分同相写像である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>点 <InlineMath math="p" /> における接ベクトルを、導分として定義せよ。</p>
                    <ExerciseSolution>
                        <p>線形写像 <InlineMath math="v : C^\infty(M) \to \mathbb{R}" /> で、<InlineMath math="v(fg) = f(p)v(g) + g(p)v(f)" /> を満たすものである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>滑らかな写像 <InlineMath math="F : M \to N" /> の点 <InlineMath math="p" /> における微分 <InlineMath math="dF_p" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="dF_p : T_pM \to T_{F(p)}N" /> は、<InlineMath math="g \in C^\infty(N)" /> に対し <InlineMath math="(dF_pv)(g) = v(g\circ F)" /> で定まる線形写像である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> の点 <InlineMath math="p = (1,2)" /> で、<InlineMath math="v = 3\,\partial_x - \partial_y" /> を関数 <InlineMath math="f = x^2y" /> に作用させよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_x = 2xy" />、<InlineMath math="f_y = x^2" /> で、<InlineMath math="p" /> では <InlineMath math="4" /> と <InlineMath math="1" /> である。よって <InlineMath math="v(f) = 3\cdot4 - 1 = 11" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="F : \mathbb{R}^2 \to \mathbb{R}^2" />、<InlineMath math="F(x,y) = (x^2 - y^2, 2xy)" /> について、<InlineMath math="dF_{(1,1)}(\partial_x)" /> を求めよ。<InlineMath math="dF_p" /> が同型でない点はどこか。</p>
                    <ExerciseSolution>
                        <p>ヤコビ行列は、第1行 <InlineMath math="(2x, -2y)" />、第2行 <InlineMath math="(2y, 2x)" /> である。<InlineMath math="(1,1)" /> では <InlineMath math="dF(\partial_x) = 2\,\partial_u + 2\,\partial_v" /> となる（<InlineMath math="u, v" /> は値域の座標）。行列式は <InlineMath math="4(x^2+y^2)" /> なので、同型でない点は原点だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>平面の極座標で、<InlineMath math="\partial/\partial\theta" /> を直交座標の座標ベクトルで表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> と基底の変換則（Corollary 2.2-1）より</p>
                        <BlockMath math="\begin{aligned} \frac{\partial}{\partial\theta} &= -r\sin\theta\,\frac{\partial}{\partial x} + r\cos\theta\,\frac{\partial}{\partial y} \\ &= -y\,\frac{\partial}{\partial x} + x\,\frac{\partial}{\partial y} \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="F : S^1 \to S^1" /> を <InlineMath math="F(z) = z^2" />（複素数）とする。角座標で <InlineMath math="dF" /> を計算し、<InlineMath math="F" /> が微分同相写像かどうか判定せよ。</p>
                    <ExerciseSolution>
                        <p>角座標では <InlineMath math="\theta \mapsto 2\theta" /> なので、<InlineMath math="dF(\partial_\theta) = 2\,\partial_\theta" /> で各点の微分は同型である。しかし <InlineMath math="F(1) = F(-1)" /> で単射でないから、微分同相写像ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>接ベクトル <InlineMath math="v \in T_pM" /> は、定数関数に対して <InlineMath math="0" /> であり、<InlineMath math="p" /> の近傍で一致する2つの関数に同じ値を与えることを証明せよ。（Lemma 2.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v(1) = v(1\cdot1) = 2v(1)" /> より <InlineMath math="v(1) = 0" /> で、線形性から定数に対して <InlineMath math="0" /> である。次に <InlineMath math="h" /> が <InlineMath math="p" /> の開近傍 <InlineMath math="O" /> で <InlineMath math="0" /> とする。<InlineMath math="\rho(p) = 1" />、<InlineMath math="\mathrm{supp}\,\rho \subset O" /> の滑らかな <InlineMath math="\rho" /> をとると <InlineMath math="\rho h = 0" /> である。よって</p>
                        <BlockMath math="\begin{aligned} 0 &= v(\rho h) \\ &= \rho(p)v(h) + h(p)v(\rho) = v(h) \end{aligned}" />
                        <p>となる。<InlineMath math="h = f - g" /> とすれば結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>滑らかな写像 <InlineMath math="F : M \to N" />、<InlineMath math="G : N \to P" /> について <InlineMath math="d(G\circ F)_p = dG_{F(p)}\circ dF_p" /> を示し、<InlineMath math="M" /> と <InlineMath math="N" /> が微分同相ならば次元が等しいことを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v \in T_pM" />、<InlineMath math="h \in C^\infty(P)" /> に対し</p>
                        <BlockMath math="\begin{aligned} (d(G\circ F)_pv)h &= v(h\circ G\circ F) \\ &= (dF_pv)(h\circ G) \\ &= (dG(dF_pv))h \end{aligned}" />
                        <p>である。<InlineMath math="F" /> が微分同相なら、<InlineMath math="F^{-1}\circ F = \mathrm{id}" />、<InlineMath math="F\circ F^{-1} = \mathrm{id}" /> にこの式を使うと <InlineMath math="dF_p" /> は逆をもつ線形同型になる。接空間の次元は多様体の次元に等しい（Theorem 2.2-1）ので、次元は一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="M" /> を連結とし、滑らかな <InlineMath math="F : M \to N" /> がすべての点で <InlineMath math="dF_p = 0" /> を満たすならば、<InlineMath math="F" /> は定値写像であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>座標近傍の中の連結な開球では、座標表示の偏導関数がすべて <InlineMath math="0" />（Proposition 2.3-2）なので、<InlineMath math="F" /> は定値である。したがって <InlineMath math="q = F(p_0)" /> の逆像 <InlineMath math="A = F^{-1}(q)" /> は開集合である。<InlineMath math="N" /> はハウスドルフなので <InlineMath math="\{q\}" /> は閉集合で、<InlineMath math="F" /> の連続性より <InlineMath math="A" /> は閉集合でもある。<InlineMath math="A" /> は空でないので、<InlineMath math="M" /> の連結性より <InlineMath math="A = M" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
