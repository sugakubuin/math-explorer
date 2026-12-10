import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>はめ込みと沈め込みの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての点で微分が単射な滑らかな写像がはめ込み、すべての点で全射なものが沈め込みである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>埋め込みの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>はめ込みであって、部分空間の位相をもつ像への同相写像であるものを埋め込みという。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>滑らかな写像の正則値の定義を述べ、<InlineMath math="f(x,y) = x^2 + y^2" /> の臨界値を求めよ。</p>
                    <ExerciseSolution>
                        <p>逆像のすべての点で微分が全射である値を正則値という。<InlineMath math="df = (2x, 2y)" /> が全射でないのは原点だけなので、臨界値は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="F : \mathbb{R}^2 \to \mathbb{R}^3" />、<InlineMath math="F(u,v) = (u, v, u^2 - v^2)" /> が埋め込みであることを示せ。</p>
                    <ExerciseSolution>
                        <p>ヤコビ行列の上の2行は単位行列なので、微分は単射である。<InlineMath math="F" /> は像への全単射で、逆写像は <InlineMath math="(x,y,z) \mapsto (x,y)" /> という連続写像の制限である。よって埋め込みである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="c" /> がどの値のとき、<InlineMath math="\{(x,y,z) \mid x^2 + y^2 - z^2 = c\}" /> が正則値定理により部分多様体になるか。また点 <InlineMath math="(1,0,0)" />（<InlineMath math="c = 1" />）の接空間を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="df = (2x, 2y, -2z)" /> は原点でのみ <InlineMath math="0" /> で、原点が逆像に含まれるのは <InlineMath math="c = 0" /> のときである。よって <InlineMath math="c \ne 0" /> で部分多様体になる。<InlineMath math="(1,0,0)" /> では <InlineMath math="\mathrm{Ker}\,df = \{(v_1,v_2,v_3) \mid v_1 = 0\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="F : \mathbb{R}^3 \to \mathbb{R}^2" />、<InlineMath math="F(x,y,z) = (x^2+y^2+z^2, z)" /> の正則値 <InlineMath math="(1,0)" /> の逆像を求めよ。値 <InlineMath math="(1,1)" /> は正則値か。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F^{-1}(1,0)" /> は <InlineMath math="z = 0" /> 上の単位円周である。ヤコビ行列の行は <InlineMath math="(2x,2y,2z)" /> と <InlineMath math="(0,0,1)" /> で、階数が <InlineMath math="2" /> でないのは <InlineMath math="x = y = 0" /> の点である。<InlineMath math="F^{-1}(1,0)" /> にそのような点はないので正則値である。<InlineMath math="(1,1)" /> の逆像は点 <InlineMath math="(0,0,1)" /> で、そこは臨界点なので正則値でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^2" />、<InlineMath math="f(x,y) = (e^x\cos y, e^x\sin y)" /> が局所微分同相であるが、微分同相でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>ヤコビ行列式は <InlineMath math="e^{2x} \ne 0" /> なので、逆関数定理より各点の近くで微分同相である。しかし <InlineMath math="f(x,y) = f(x,y+2\pi)" /> なので単射でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>行列 <InlineMath math="A" /> で <InlineMath math="A^\top A = I" /> を満たすものの全体 <InlineMath math="O(n)" /> は、<InlineMath math="n(n-1)/2" /> 次元の部分多様体であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F(A) = A^\top A" /> を、<InlineMath math="n" /> 次実行列の空間から対称行列の空間への滑らかな写像とする。<InlineMath math="dF_A(H) = A^\top H + H^\top A" /> である。<InlineMath math="A \in O(n)" /> と対称行列 <InlineMath math="S" /> に対し <InlineMath math="H = AS/2" /> とおくと</p>
                        <BlockMath math="dF_A(H) = \frac{S}{2} + \frac{S}{2} = S" />
                        <p>なので <InlineMath math="dF_A" /> は全射で、<InlineMath math="I" /> は正則値である。正則値定理（Theorem 3.4-1）より <InlineMath math="O(n) = F^{-1}(I)" /> は部分多様体で、次元は <InlineMath math="n^2 - n(n+1)/2 = n(n-1)/2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>コンパクトな多様体 <InlineMath math="N" /> からの単射なはめ込み <InlineMath math="F : N \to M" /> は埋め込みであることを示せ。また、<InlineMath math="N" /> がコンパクトでないと成り立たない例を挙げて理由を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F : N \to F(N)" /> は連続な全単射である。<InlineMath math="N" /> の閉集合はコンパクトで、その像はコンパクト、したがってハウスドルフ空間 <InlineMath math="M" /> で閉である。よって逆写像は連続で、<InlineMath math="F" /> は埋め込みである。反例は <InlineMath math="\beta(t) = (\sin 2t, \sin t)" />、<InlineMath math="t \in (-\pi,\pi)" /> である。単射なはめ込みだが、像は8の字形のコンパクト集合で、開区間はコンパクトでないので同相でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="M" /> を空でないコンパクトな多様体、<InlineMath math="N" /> を連結な多様体で次元が等しいとする。滑らかな沈め込み <InlineMath math="F : M \to N" /> は全射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>沈め込みは開写像である（Corollary 3.2-2）ので、<InlineMath math="F(M)" /> は <InlineMath math="N" /> の開集合である。<InlineMath math="M" /> はコンパクトなので <InlineMath math="F(M)" /> はコンパクトで、ハウスドルフ空間 <InlineMath math="N" /> の閉集合である。<InlineMath math="F(M)" /> は空でなく開かつ閉なので、<InlineMath math="N" /> の連結性より <InlineMath math="F(M) = N" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
