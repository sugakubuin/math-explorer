import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>ポアソン核 <InlineMath math="P_r(\theta)" /> の式と、単位円周上の連続関数 <InlineMath math="g" /> に対するポアソン積分を述べよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="P_r(\theta) = \frac{1 - r^2}{1 - 2r\cos\theta + r^2}" />
                        <p>で、ポアソン積分は <InlineMath math="\displaystyle u(re^{i\phi}) = \frac{1}{2\pi}\int_0^{2\pi}P_r(\phi - t)g(e^{it})\,dt" /> である（Definition 5.1-1、Theorem 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>劣調和関数の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>値が <InlineMath math="[-\infty,\infty)" /> の連続関数で、各点の値が、その点を中心とする十分小さいすべての円周上の平均以下であるものである（Definition 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>境界点の障壁とは何かを述べよ。</p>
                    <ExerciseSolution>
                        <p>境界点 <InlineMath math="\zeta" /> に対し、<InlineMath math="D" /> の負の劣調和関数で、<InlineMath math="\zeta" /> で <InlineMath math="0" /> に近づき、他の境界点では上極限が負となるものである（Definition 5.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>単位円板で境界値 <InlineMath math="g(e^{it}) = \cos^2 t" /> をもつ調和関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\cos^2 t = 1/2 + (\cos 2t)/2" /> である。<InlineMath math="\cos 2t" /> の解は <InlineMath math="r^2\cos 2\phi = x^2 - y^2" /> だから</p>
                        <BlockMath math="u(x,y) = \frac12 + \frac{x^2 - y^2}{2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="u" /> が <InlineMath math="\mathbb{D}" /> で正の調和関数で <InlineMath math="u(0) = 1" /> のとき、<InlineMath math="u(1/2)" /> のとりうる範囲を求め、両端が実現されることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.1-3 より <InlineMath math="1/3 \le u(1/2) \le 3" /> である。<InlineMath math="u = \mathrm{Re}\,(1+z)/(1-z)" /> は正で <InlineMath math="u(0) = 1" />、<InlineMath math="u(1/2) = 3" /> である。<InlineMath math="z" /> を <InlineMath math="-z" /> に替えた関数では <InlineMath math="u(1/2) = 1/3" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>次の関数が劣調和かどうかを判定せよ。(1) <InlineMath math="u = x^2 - y^2/2" /> (2) <InlineMath math="u = -|z|^2" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\Delta u = 2 - 1 = 1 \ge 0" /> なので劣調和である（Proposition 5.2-2）。</p>
                        <p>(2) <InlineMath math="\Delta u = -4 < 0" /> なので劣調和でない。実際は優調和である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>上半平面 <InlineMath math="\mathbb{H}" /> の <InlineMath math="a \in \mathbb{H}" /> に極をもつグリーン関数を、円板のグリーン関数から求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi(z) = (z - a)/(z - \overline{a})" /> は <InlineMath math="\mathbb{H}" /> を <InlineMath math="\mathbb{D}" /> に写し <InlineMath math="a" /> を <InlineMath math="0" /> に写す。円板で原点に極をもつグリーン関数は <InlineMath math="-\log|w|" /> なので</p>
                        <BlockMath math="g(z,a) = \log\left|\frac{z - \overline{a}}{z - a}\right|" />
                        <p>である。実軸上で値は <InlineMath math="0" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="u_n" /> が <InlineMath math="\mathbb{D}" /> の正の調和関数で <InlineMath math="u_n(0) \to 0" /> ならば、<InlineMath math="u_n \to 0" /> が広義一様に成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>コンパクト集合 <InlineMath math="K \subset \mathbb{D}" /> は <InlineMath math="|z| \le r < 1" /> に含まれる。ハルナックの不等式（Theorem 5.1-3）より、<InlineMath math="z \in K" /> で</p>
                        <BlockMath math="0 < u_n(z) \le \frac{1+r}{1-r}\,u_n(0)" />
                        <p>である。右辺は <InlineMath math="z" /> によらず <InlineMath math="0" /> に近づくので、<InlineMath math="K" /> 上一様に <InlineMath math="u_n \to 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="u" /> が <InlineMath math="\mathbb{C}" /> 全体で劣調和かつ上に有界ならば定数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u \le M" /> とする。定数でなければ、<InlineMath math="u(a) < u(b)" /> となる点がある。<InlineMath math="a" /> の近くで <InlineMath math="u < u(b) - \varepsilon" /> となる半径 <InlineMath math="r_0" /> の円周がある。<InlineMath math="R > r_0" /> に対し、円環 <InlineMath math="r_0 < |z - a| < R" /> で</p>
                        <BlockMath math="h(z) = m + (M - m)\frac{\log(|z-a|/r_0)}{\log(R/r_0)}" />
                        <p>とおく（<InlineMath math="m" /> は内側の円周での <InlineMath math="u" /> の最大値）。<InlineMath math="h" /> は調和で、円環の境界で <InlineMath math="u \le h" /> だから最大値原理より内部でも <InlineMath math="u \le h" /> である。<InlineMath math="R \to \infty" /> で <InlineMath math="h \to m" /> となるので、<InlineMath math="|z - a| > r_0" /> で <InlineMath math="u \le m" /> である。内側の円板でも最大値原理より <InlineMath math="u \le m" /> だから <InlineMath math="u(b) \le m < u(b)" /> となり矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>有界領域 <InlineMath math="D" /> のディリクレ問題の解が存在すれば、それはペロン解 <InlineMath math="u_g" /> に一致することを示せ。</p>
                    <ExerciseSolution>
                        <p>解 <InlineMath math="u" /> は調和で境界値 <InlineMath math="g" /> をもつので <InlineMath math="u \in \mathcal{S}_g" /> であり、<InlineMath math="u \le u_g" /> である。一方、任意の <InlineMath math="v \in \mathcal{S}_g" /> に対し <InlineMath math="v - u" /> は劣調和で、各境界点での上極限は <InlineMath math="0" /> 以下である。最大値原理（Theorem 5.2-1）より <InlineMath math="v \le u" /> となる。上限をとって <InlineMath math="u_g \le u" /> である。よって <InlineMath math="u = u_g" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
