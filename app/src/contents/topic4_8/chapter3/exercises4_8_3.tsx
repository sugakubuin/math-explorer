import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>行列 <InlineMath math="A" /> の安定部分空間・不安定部分空間・中心部分空間の定義を述べ、<InlineMath math="A" /> が双曲型であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>固有値の実部が負、正、ゼロであるものの一般化固有空間の和を、それぞれ <InlineMath math="E^s,E^u,E^c" /> という（Definition 3.1-1）。<InlineMath math="A" /> が双曲型であるとは、実部がゼロの固有値をもたないこと、すなわち <InlineMath math="E^c = \{0\}" /> であることをいう（Definition 3.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>ハートマン＝グロブマンの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C^1" /> 級のベクトル場の双曲型平衡点 <InlineMath math="p" /> の近傍で、流れ <InlineMath math="\varphi^t" /> は、線形化 <InlineMath math="\dot y = Ay" />（<InlineMath math="A = Df(p)" />）の流れ <InlineMath math="e^{tA}" /> に位相共役である。すなわち、同相写像 <InlineMath math="h" /> で <InlineMath math="h(\varphi^t(x)) = e^{tA}h(x)" /> を満たすものがある（Theorem 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>ベクトル場が構造安定であることの定義と、位相共役との違いを述べよ。</p>
                    <ExerciseSolution>
                        <p>コンパクト多様体上のベクトル場 <InlineMath math="f" /> が構造安定であるとは、<InlineMath math="C^1" /> 近傍の任意のベクトル場の流れが、<InlineMath math="f" /> の流れと位相同値であることをいう（Definition 3.5-2）。位相同値は、軌道を時間の向きを保って写す同相写像の存在だけを要求し、時間の進む速さは保たなくてよい。位相共役は、時間まで保つので、より強い関係である（Definition 3.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>行列 <InlineMath math="A = \begin{pmatrix}1&2\\2&1\end{pmatrix}" /> について、双曲型であることを確かめ、安定部分空間と不安定部分空間を求めよ。</p>
                    <ExerciseSolution>
                        <p>特性方程式 <InlineMath math="(\lambda-1)^2-4 = 0" /> より、固有値は <InlineMath math="3,\ -1" /> で、実部はゼロでないので双曲型である。<InlineMath math="\lambda = -1" /> の固有ベクトルは <InlineMath math="(1,-1)" />、<InlineMath math="\lambda = 3" /> の固有ベクトルは <InlineMath math="(1,1)" /> である。よって <InlineMath math="E^s = \mathrm{span}\{(1,-1)\}" />、<InlineMath math="E^u = \mathrm{span}\{(1,1)\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>系 <InlineMath math="\dot x = -x+y^2,\ \dot y = y" /> の原点の安定集合 <InlineMath math="W^s(0)" /> と不安定集合 <InlineMath math="W^u(0)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y(t) = y_0e^t" /> を第1式に代入すると <InlineMath math="\dot x = -x+y_0^2e^{2t}" /> で、解は次のとおりである。</p>
                        <BlockMath math="x(t) = \Bigl(x_0-\frac{y_0^2}{3}\Bigr)e^{-t}+\frac{y_0^2}{3}e^{2t}" />
                        <p><InlineMath math="t\to+\infty" /> で収束するには <InlineMath math="y_0 = 0" /> が必要十分で、<InlineMath math="W^s(0) = \{y = 0\}" /> である。<InlineMath math="t\to-\infty" /> で <InlineMath math="y\to0" /> は常に成り立ち、<InlineMath math="x" /> が収束するには、<InlineMath math="e^{-t}" /> の係数が <InlineMath math="0" /> であること、すなわち <InlineMath math="x_0 = y_0^2/3" /> が必要十分である。よって <InlineMath math="W^u(0) = \{x = y^2/3\}" /> で、<InlineMath math="E^u" /> に原点で接する放物線である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>系 <InlineMath math="\dot x = y,\ \dot y = x-x^3-cy" />（<InlineMath math="c>0" />）のすべての平衡点を求め、双曲型かどうかと、その型（沈点・鞍点など）を判定せよ。</p>
                    <ExerciseSolution>
                        <p>平衡点は <InlineMath math="y = 0" /> かつ <InlineMath math="x(1-x^2) = 0" /> より <InlineMath math="(0,0)" />、<InlineMath math="(\pm1,0)" /> である。<InlineMath math="Df = \begin{pmatrix}0&1\\1-3x^2&-c\end{pmatrix}" /> で、<InlineMath math="(0,0)" /> では <InlineMath math="\lambda^2+c\lambda-1 = 0" />、根の積が <InlineMath math="-1<0" /> なので符号の異なる実根をもち、鞍点である。<InlineMath math="(\pm1,0)" /> では <InlineMath math="\lambda^2+c\lambda+2 = 0" />、根の和が <InlineMath math="-c<0" />、積が <InlineMath math="2>0" /> なので、2根の実部はともに負で、沈点である。すべて双曲型である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> 上の <InlineMath math="f(\theta) = \sin2\theta" /> が構造安定であることを示せ。また、<InlineMath math="g_\varepsilon(\theta) = \sin^3\theta-\varepsilon\sin\theta" />（<InlineMath math="\varepsilon>0" />）の零点の個数を数え、<InlineMath math="g_0 = \sin^3\theta" /> が構造安定でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の零点は <InlineMath math="0,\pi/2,\pi,3\pi/2" /> で、<InlineMath math="f' = 2\cos2\theta = 2,-2,2,-2" /> と、すべて非退化なので、Proposition 3.5-1 より構造安定である。</p>
                        <p><InlineMath math="g_\varepsilon(\theta) = \sin\theta(\sin^2\theta-\varepsilon)" /> の零点は、<InlineMath math="\sin\theta = 0" />（<InlineMath math="\theta = 0,\pi" />）と <InlineMath math="\sin\theta = \pm\sqrt\varepsilon" />（<InlineMath math="0<\varepsilon<1" /> のとき4個）で、合計6個である。一方 <InlineMath math="g_0 = \sin^3\theta" /> の零点は <InlineMath math="0,\pi" /> の2個のみである。<InlineMath math="\|g_\varepsilon-g_0\|_{C^1}\to0" />（<InlineMath math="\varepsilon\to0" />）なので、零点の個数が違う系が <InlineMath math="g_0" /> にいくらでも近くにある。位相同値な流れは零点の個数が等しいので、<InlineMath math="g_0" /> は構造安定でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>流れ <InlineMath math="\varphi,\psi" /> が、同相写像 <InlineMath math="h" /> によって位相共役であるとき、<InlineMath math="h" /> が <InlineMath math="\varphi" /> の平衡点を <InlineMath math="\psi" /> の平衡点に写し、<InlineMath math="\varphi" /> の最小周期 <InlineMath math="T" /> の周期点を、<InlineMath math="\psi" /> の最小周期 <InlineMath math="T" /> の周期点に写すことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>共役の関係は <InlineMath math="h\circ\varphi^t = \psi^t\circ h" /> である。<InlineMath math="\varphi^t(x) = x" /> ならば <InlineMath math="\psi^t(h(x)) = h(\varphi^t(x)) = h(x)" /> となる。逆に <InlineMath math="\psi^t(h(x)) = h(x)" /> ならば、<InlineMath math="h(\varphi^t(x)) = h(x)" /> となり、<InlineMath math="h" /> の単射性から <InlineMath math="\varphi^t(x) = x" /> である。したがって、<InlineMath math="\{t : \varphi^t(x) = x\}" /> と <InlineMath math="\{t : \psi^t(h(x)) = h(x)\}" /> は同じ集合である。</p>
                        <p>平衡点は、この集合が <InlineMath math="\mathbb{R}" /> 全体となる点、周期点は、ある <InlineMath math="T>0" /> の整数倍全体となる点であるから、<InlineMath math="h" /> は平衡点を平衡点に、最小周期 <InlineMath math="T" /> の周期点を最小周期 <InlineMath math="T" /> の周期点に写す。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="A" /> を双曲型の行列とする。<InlineMath math="e^{tA}x\to0" />（<InlineMath math="t\to+\infty" />）となる点 <InlineMath math="x" /> の全体 <InlineMath math="W^s(0)" /> が、<InlineMath math="E^s" /> に一致することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E^c = \{0\}" /> なので <InlineMath math="x = x_s+x_u" />（<InlineMath math="x_s\in E^s,\ x_u\in E^u" />）と分解できる。<InlineMath math="x\in E^s" /> なら、Proposition 3.1-1 により <InlineMath math="|e^{tA}x|\le Ce^{-at}|x|\to0" /> である。</p>
                        <p>逆に <InlineMath math="e^{tA}x\to0" /> とする。<InlineMath math="e^{tA}" /> は <InlineMath math="E^s,E^u" /> を保つので、射影 <InlineMath math="P_u" /> について <InlineMath math="e^{tA}x_u = P_ue^{tA}x\to0" /> である。ところが <InlineMath math="E^u" /> 上で <InlineMath math="|x_u| = |e^{-tA}e^{tA}x_u|\le Ce^{-at}|e^{tA}x_u|" /> なので、</p>
                        <BlockMath math="|e^{tA}x_u|\ge C^{-1}e^{at}|x_u|" />
                        <p>である。これが <InlineMath math="0" /> に収束するには <InlineMath math="x_u = 0" /> が必要である。よって <InlineMath math="x\in E^s" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="A" /> を双曲型の行列とする。このとき <InlineMath math="\|B-A\|" /> が十分小さい任意の行列 <InlineMath math="B" /> について、<InlineMath math="B" /> も双曲型で、流れ <InlineMath math="e^{tA}" /> と <InlineMath math="e^{tB}" /> が位相共役であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の特性多項式の根の実部の絶対値の最小値を <InlineMath math="2\rho>0" /> とする。特性多項式の根は係数に連続的に依存し、係数は行列の成分に連続的に依存する。したがって、<InlineMath math="\|B-A\|" /> が十分小さければ、<InlineMath math="B" /> の固有値は、<InlineMath math="A" /> の対応する固有値から <InlineMath math="\rho" /> 未満しか離れない（重複度込みで対応する）。このとき <InlineMath math="B" /> の固有値の実部の符号は、対応する <InlineMath math="A" /> の固有値のものと同じで、ゼロにならない。よって <InlineMath math="B" /> は双曲型で、<InlineMath math="\dim E^s(B) = \dim E^s(A)" /> である。</p>
                        <p>Theorem 3.1-1 により、<InlineMath math="e^{tA}" /> と <InlineMath math="e^{tB}" /> は位相共役である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
