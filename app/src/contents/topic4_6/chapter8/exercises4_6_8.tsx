import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p><InlineMath math="k" /> 次のド・ラームコホモロジーの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>閉 <InlineMath math="k" /> 形式の空間を完全 <InlineMath math="k" /> 形式の空間で割った商ベクトル空間 <InlineMath math="H^k(M) = Z^k/B^k" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>ポアンカレの補題の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>滑らかに可縮な多様体では、<InlineMath math="1" /> 次以上の閉形式はすべて完全である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>開被覆 <InlineMath math="M = U\cup V" /> のマイヤー＝ビートリス完全系列を書け。</p>
                    <ExerciseSolution>
                        <BlockMath math="\begin{aligned} \cdots &\to H^k(M) \to H^k(U)\oplus H^k(V) \\ &\to H^k(U\cap V) \to H^{k+1}(M) \to \cdots \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>2点を除いた平面 <InlineMath math="\mathbb{R}^2\setminus\{p,q\}" /> のコホモロジーの次元を、マイヤー＝ビートリス系列で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U = \mathbb{R}^2\setminus\{p\}" />、<InlineMath math="V = \mathbb{R}^2\setminus\{q\}" /> とすると、<InlineMath math="U\cup V = \mathbb{R}^2" />、<InlineMath math="U\cap V" /> が求める空間 <InlineMath math="X" /> である。<InlineMath math="\mathbb{R}^2" /> の <InlineMath math="H^1, H^2" /> は <InlineMath math="0" /> なので、<InlineMath math="H^1(U)\oplus H^1(V) \cong H^1(X)" /> である。<InlineMath math="U, V" /> は <InlineMath math="S^1" /> と同じコホモロジーをもつので <InlineMath math="\dim H^1(X) = 2" /> である。連結なので <InlineMath math="\dim H^0 = 1" />、<InlineMath math="H^2(X)\cong H^2(U)\oplus H^2(V) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="S^2\times S^1" /> の各次のコホモロジーの次元を求めよ。</p>
                    <ExerciseSolution>
                        <p>円周との直積の公式（Proposition 8.4-1）を使う。<InlineMath math="S^2" /> の次元は <InlineMath math="1,0,1" /> なので、<InlineMath math="S^2\times S^1" /> では <InlineMath math="0" /> 次から <InlineMath math="3" /> 次まで <InlineMath math="1,1,1,1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="T^2" /> 上の閉1次形式 <InlineMath math="\omega = 3\,d\theta_1 + (2 + \cos\theta_2)\,d\theta_2" /> の、2つの円周に関する周期を求めよ。<InlineMath math="\omega" /> は完全か。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\theta_1" /> 方向の周期は <InlineMath math="\displaystyle \int_0^{2\pi}3\,d\theta_1 = 6\pi" />、<InlineMath math="\theta_2" /> 方向は <InlineMath math="\displaystyle \int_0^{2\pi}(2+\cos\theta_2)\,d\theta_2 = 4\pi" /> である。完全形式の周期は <InlineMath math="0" /> なので、完全でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="\mathbb{R}^3\setminus\{0\}" /> の2次形式 <InlineMath math="\omega = (x\,dy\wedge dz + y\,dz\wedge dx + z\,dx\wedge dy)/r^3" />（<InlineMath math="r = |x|" />）は閉形式である。単位球面上の積分を求め、完全かどうか判定せよ。</p>
                    <ExerciseSolution>
                        <p>単位球面上では <InlineMath math="r = 1" /> なので、積分は <InlineMath math="4\pi" /> である。完全ならば閉曲面上の積分は <InlineMath math="0" /> になるので、完全でない。よって <InlineMath math="[\omega] \ne 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>滑らかにホモトピックな写像 <InlineMath math="F, G : M\to N" /> は、コホモロジーに同じ写像を引き起こすことを証明せよ。次のホモトピー公式は用いてよい：<InlineMath math="i_t(p) = (p,t)" /> とし、<InlineMath math="M\times\mathbb{R}" /> の形式 <InlineMath math="\eta" /> に対し、ある線形写像 <InlineMath math="K" /> で <InlineMath math="i_1^*\eta - i_0^*\eta = dK\eta + Kd\eta" /> となる。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H : M\times\mathbb{R}\to N" /> を <InlineMath math="H\circ i_0 = F" />、<InlineMath math="H\circ i_1 = G" /> となる滑らかな写像とする。閉形式 <InlineMath math="\omega" /> に対し、<InlineMath math="d(H^*\omega) = H^*(d\omega) = 0" /> である。公式を <InlineMath math="\eta = H^*\omega" /> に使うと</p>
                        <BlockMath math="G^*\omega - F^*\omega = d(KH^*\omega)" />
                        <p>となる。右辺は完全形式なので、<InlineMath math="[G^*\omega] = [F^*\omega]" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="n \ge 3" /> のとき、<InlineMath math="\mathbb{R}^2\setminus\{0\}" /> と <InlineMath math="\mathbb{R}^n\setminus\{0\}" /> は微分同相でないことを、ド・ラームコホモロジーを用いて証明せよ。さらに、<InlineMath math="\mathbb{R}^2" /> と <InlineMath math="\mathbb{R}^n" /> も微分同相でないことを、接空間の次元を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}^m\setminus\{0\}" /> は <InlineMath math="S^{m-1}" /> と同じコホモロジーをもつ（Example 8.2-2）。Theorem 8.4-1 より <InlineMath math="H^1(\mathbb{R}^2\setminus\{0\}) = \mathbb{R}" /> だが、<InlineMath math="n\ge3" /> では <InlineMath math="H^1(\mathbb{R}^n\setminus\{0\}) = H^1(S^{n-1}) = 0" /> である。微分同相な多様体のコホモロジーは同型なので、両者は微分同相でない。後半は、微分同相写像の微分が接空間の線形同型を与えるので、<InlineMath math="2 = n" /> でなければならないことによる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="n \ge 1" /> とする。境界のないコンパクトな向き付けられた <InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> に対し、積分 <InlineMath math="\displaystyle [\omega]\mapsto\int_M\omega" /> が well-defined な全射 <InlineMath math="H^n(M)\to\mathbb{R}" /> を与えることを示せ。さらに <InlineMath math="M = S^n" /> では同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 形式はすべて閉である。<InlineMath math="\omega' = \omega + d\eta" /> ならば、ストークスの定理より <InlineMath math="\int d\eta = 0" /> なので値は等しい。よって well-defined で線形である。向きに合う体積形式の積分は正なので、定数倍を考えれば全射である。<InlineMath math="M = S^n" /> では <InlineMath math="\dim H^n(S^n) = 1" />（Theorem 8.4-1）なので、<InlineMath math="1" /> 次元の空間から <InlineMath math="\mathbb{R}" /> への全射は同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
