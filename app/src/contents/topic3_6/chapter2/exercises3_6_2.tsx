import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>変分法の基本補題の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>Lemma 2.1-1 による。<InlineMath math="k \ge 0" /> を整数、<InlineMath math="g \in C[a, b]" /> とする。<InlineMath math="a < x_1 < x_2 < b" /> を満たす任意の区間 <InlineMath math="[x_1, x_2]" /> の外で 0 となる任意の <InlineMath math="C^k" /> 級関数 <InlineMath math="\eta" /> に対して <InlineMath math="\displaystyle \int_a^b g\eta\,dx = 0" /> が成り立つならば、<InlineMath math="[a, b]" /> 上で <InlineMath math="g \equiv 0" /> である。特に、両端で 0 となるすべての <InlineMath math="C^2" /> 級関数 <InlineMath math="\eta" /> について積分が 0 なら <InlineMath math="g \equiv 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>ラグランジアン <InlineMath math="F(x, u, u') = u'^2 - u^2 + 2xu" /> の E-L 方程式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_u = -2u + 2x" />、<InlineMath math="F_{u'} = 2u'" /> なので、E-L 方程式 <InlineMath math="F_u - \frac{d}{dx}F_{u'} = 0" />（Theorem 2.1-1）は</p>
                        <BlockMath math="-2u + 2x - 2u'' = 0" />
                        <p>であり、整理すると <InlineMath math="u'' + u = x" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>ラグランジアン <InlineMath math="F(x, u, u')" /> が <InlineMath math="x" /> を含まないとき、極値曲線に沿って一定となる量（ベルトラミの公式）を述べよ。また、<InlineMath math="F = u\sqrt{1 + u'^2}" /> についてその量を計算せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 2.1-1 (2) から、<InlineMath math="F - u'F_{u'}" /> が一定である。<InlineMath math="F = u\sqrt{1 + u'^2}" /> では <InlineMath math="F_{u'} = uu'/\sqrt{1 + u'^2}" /> なので</p>
                        <BlockMath math="\begin{aligned} F - u'F_{u'} &= \frac{u(1 + u'^2) - uu'^2}{\sqrt{1 + u'^2}} \\ &= \frac{u}{\sqrt{1 + u'^2}} \end{aligned}" />
                        <p>である。これが一定であることから懸垂線が得られる（Example 2.2-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1(u'^2 + 12xu)\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> の停留関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_u = 12x" />、<InlineMath math="F_{u'} = 2u'" /> なので、E-L 方程式（Theorem 2.1-1）は <InlineMath math="12x - 2u'' = 0" />、すなわち <InlineMath math="u'' = 6x" /> である。2 回積分して <InlineMath math="u = x^3 + Bx + C" /> である。<InlineMath math="u(0) = 0" /> から <InlineMath math="C = 0" />、<InlineMath math="u(1) = 1 + B = 1" /> から <InlineMath math="B = 0" /> である。よって停留関数は</p>
                        <BlockMath math="u = x^3" />
                        <p>であり、Theorem 2.1-1 からこれが唯一の停留関数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^{\pi/2}(u'^2 - u^2)\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(\pi/2) = 1" /> の停留関数を求め、そのときの <InlineMath math="J" /> の値を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_u = -2u" />、<InlineMath math="F_{u'} = 2u'" /> なので、E-L 方程式は <InlineMath math="-2u - 2u'' = 0" />、すなわち <InlineMath math="u'' + u = 0" /> である。一般解 <InlineMath math="u = A\cos x + B\sin x" /> に <InlineMath math="u(0) = 0" /> を課すと <InlineMath math="A = 0" />、<InlineMath math="u(\pi/2) = 1" /> から <InlineMath math="B = 1" /> である。停留関数は <InlineMath math="u = \sin x" /> で、</p>
                        <BlockMath math="J[\sin x] = \int_0^{\pi/2}(\cos^2x - \sin^2x)\,dx = \int_0^{\pi/2}\cos 2x\,dx = 0" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>上半平面 <InlineMath math="y > 0" /> で、汎関数 <InlineMath math="J[y] = \int\frac{\sqrt{1 + y'^2}}{y}\,dx" /> の極値曲線は、中心が <InlineMath math="x" /> 軸上にある円の弧であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = \sqrt{1 + y'^2}/y" /> は <InlineMath math="x" /> を含まないので、ベルトラミの公式（Proposition 2.1-1 (2)）が使える。<InlineMath math="F_{y'} = y'/(y\sqrt{1 + y'^2})" /> なので</p>
                        <BlockMath math="F - y'F_{y'} = \frac{1 + y'^2 - y'^2}{y\sqrt{1 + y'^2}} = \frac{1}{y\sqrt{1 + y'^2}} = c" />
                        <p>で、<InlineMath math="c > 0" /> である。<InlineMath math="R = 1/c" /> とおくと <InlineMath math="y^2(1 + y'^2) = R^2" /> である。</p>
                        <p className="mt-4">一方、<InlineMath math="(x - x_0)^2 + y^2 = R^2" /> の上半分 <InlineMath math="y = \sqrt{R^2 - (x - x_0)^2}" /> では <InlineMath math="y' = -(x - x_0)/y" /> なので</p>
                        <BlockMath math="y^2(1 + y'^2) = y^2 + (x - x_0)^2 = R^2" />
                        <p>を満たす。逆に <InlineMath math="y^2(1 + y'^2) = R^2" /> から <InlineMath math="(yy')^2 = R^2 - y^2" /> で、<InlineMath math="w = y^2" /> とおくと <InlineMath math="w'^2 = 4(R^2 - w)" /> である。<InlineMath math="w' \ne 0" /> の区間でこれを解くと <InlineMath math="\sqrt{R^2 - w} = \mp(x - x_0)" />、すなわち <InlineMath math="y^2 = R^2 - (x - x_0)^2" /> である。よって極値曲線は、中心 <InlineMath math="(x_0, 0)" />、半径 <InlineMath math="R" /> の円の弧である。</p>
                        <p className="mt-4">この汎関数は、屈折率が <InlineMath math="1/y" /> の媒質での光路長であり、極値曲線は双曲幾何（ポアンカレの上半平面）の測地線になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1(u''^2 - 24u)\,dx" /> を、<InlineMath math="u(0) = u'(0) = 0" />、<InlineMath math="u(1) = u'(1) = 0" /> のもとで考える。停留関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_u = -24" />、<InlineMath math="F_{u'} = 0" />、<InlineMath math="F_{u''} = 2u''" /> なので、オイラー＝ポアソン方程式（Theorem 2.3-1）は <InlineMath math="-24 + 2u'''' = 0" />、すなわち <InlineMath math="u'''' = 12" /> である。一般解は</p>
                        <BlockMath math="u = \frac{x^4}{2} + Ax^3 + Bx^2 + Cx + D" />
                        <p>である。<InlineMath math="u(0) = u'(0) = 0" /> から <InlineMath math="C = D = 0" /> である。<InlineMath math="x = 1" /> での条件は</p>
                        <BlockMath math="\begin{aligned} u(1) &= \frac{1}{2} + A + B = 0, \\ u'(1) &= 2 + 3A + 2B = 0 \end{aligned}" />
                        <p>で、これを解いて <InlineMath math="A = -1" />、<InlineMath math="B = 1/2" /> を得る。よって</p>
                        <BlockMath math="u = \frac{x^4}{2} - x^3 + \frac{x^2}{2} = \frac{x^2(1 - x)^2}{2}" />
                        <p>である。これは両端固定の梁に一様な荷重をかけたときのたわみ（Example 2.3-1）と同じ形である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="F" /> を 1 変数の <InlineMath math="C^2" /> 級関数で、すべての <InlineMath math="p" /> で <InlineMath math="F''(p) > 0" /> を満たすとする。<InlineMath math="\displaystyle J[u] = \int_a^b F(u')\,dx" /> を、<InlineMath math="u(a) = \alpha" />、<InlineMath math="u(b) = \beta" /> を満たす <InlineMath math="C^1" /> 級関数のクラスで考えると、端点を結ぶ 1 次関数が唯一の最小点であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（接線の不等式）</b> <InlineMath math="m = (\beta - \alpha)/(b - a)" /> とする。テイラーの定理から、任意の <InlineMath math="p" /> に対してある <InlineMath math="\xi" /> があって</p>
                        <BlockMath math="F(p) = F(m) + F'(m)(p - m) + \frac{F''(\xi)}{2}(p - m)^2" />
                        <p>である。<InlineMath math="F'' > 0" /> なので <InlineMath math="F(p) \ge F(m) + F'(m)(p - m)" /> で、等号は <InlineMath math="p = m" /> のときに限る。</p>
                        <p><b>Step 2（積分）</b> <InlineMath math="p = u'(x)" /> として積分すると</p>
                        <BlockMath math="\begin{aligned} J[u] &\ge (b - a)F(m) + F'(m)\int_a^b(u' - m)\,dx \\ &= (b - a)F(m) + F'(m)\big(\beta - \alpha - m(b - a)\big) \end{aligned}" />
                        <p>で、括弧内は 0 である。1 次関数 <InlineMath math="u_0 = \alpha + m(x - a)" /> では <InlineMath math="J[u_0] = (b - a)F(m)" /> なので、<InlineMath math="J[u] \ge J[u_0]" /> である。</p>
                        <p><b>Step 3（一意性）</b> <InlineMath math="J[u] = J[u_0]" /> なら、連続な非負関数 <InlineMath math="F(u') - F(m) - F'(m)(u' - m)" /> の積分が 0 なので、各点で 0 である。Step 1 の等号条件から <InlineMath math="u' = m" /> であり、<InlineMath math="u(a) = \alpha" /> と合わせて <InlineMath math="u = u_0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="g \in C[a, b]" /> が、両端で 0 となるすべての <InlineMath math="C^2" /> 級関数 <InlineMath math="\eta" /> に対して <InlineMath math="\displaystyle \int_a^b g\eta'\,dx = 0" /> を満たすならば、<InlineMath math="g" /> は定数であることを証明せよ（デュ・ボア＝レーモンの補題の滑らかな版）。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（平均 0 の関数への言い換え）</b> <InlineMath math="\varphi \in C^1[a, b]" /> が <InlineMath math="\displaystyle \int_a^b\varphi\,dx = 0" /> を満たすとし、<InlineMath math="\displaystyle \eta(x) = \int_a^x\varphi(t)\,dt" /> とおく。<InlineMath math="\eta' = \varphi" /> は <InlineMath math="C^1" /> 級なので <InlineMath math="\eta" /> は <InlineMath math="C^2" /> 級で、<InlineMath math="\eta(a) = 0" />、<InlineMath math="\displaystyle \eta(b) = \int_a^b\varphi = 0" /> である。仮定から <InlineMath math="\displaystyle \int_a^b g\varphi\,dx = 0" /> である。</p>
                        <p><b>Step 2（一般の関数へ）</b> <InlineMath math="\displaystyle \bar{g} = \frac{1}{b - a}\int_a^b g\,dx" /> とする。任意の <InlineMath math="h \in C^1[a, b]" /> に対し、<InlineMath math="\bar{h}" /> を同様の平均として <InlineMath math="\varphi = h - \bar{h}" /> は平均 0 の <InlineMath math="C^1" /> 級関数なので、Step 1 から</p>
                        <BlockMath math="\begin{aligned} 0 &= \int_a^b g(h - \bar{h})\,dx = \int_a^b gh\,dx - \bar{h}(b - a)\bar{g} \\ &= \int_a^b gh\,dx - \bar{g}\int_a^b h\,dx = \int_a^b(g - \bar{g})h\,dx \end{aligned}" />
                        <p>である。</p>
                        <p><b>Step 3（基本補題）</b> 特に、内部の小区間の外で 0 となる任意の <InlineMath math="C^1" /> 級関数 <InlineMath math="h" /> について <InlineMath math="\int(g - \bar{g})h = 0" /> である。<InlineMath math="g - \bar{g}" /> は連続なので、Lemma 2.1-1（<InlineMath math="k = 1" />）から <InlineMath math="g - \bar{g} \equiv 0" />、すなわち <InlineMath math="g" /> は定数 <InlineMath math="\bar{g}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1(u'^2 + u^2)\,dx" /> を、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> を満たす <InlineMath math="C^2" /> 級関数のクラスで考える。<InlineMath math="u^* = \sinh x/\sinh 1" /> が唯一の最小点であり、最小値が <InlineMath math="\coth 1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（展開）</b> 任意の許容関数は <InlineMath math="u^* + \eta" />（<InlineMath math="\eta \in C^2_0[0, 1]" />）と書ける（Proposition 1.2-1）。展開すると</p>
                        <BlockMath math="\begin{aligned} J[u^* + \eta] &= J[u^*] + 2\int_0^1(u^*\eta + u^{*\prime}\eta')\,dx \\ &\quad + \int_0^1(\eta^2 + \eta'^2)\,dx \end{aligned}" />
                        <p>である。</p>
                        <p><b>Step 2（1 次の項）</b> 中央の積分は <InlineMath math="\frac{1}{2}\delta J[u^*; \eta]" /> である。<InlineMath math="u^*" /> は E-L 方程式 <InlineMath math="u'' = u" /> を満たすので（Example 2.1-3）、Theorem 2.1-1 から停留関数であり、この項は 0 である。よって</p>
                        <BlockMath math="J[u^* + \eta] = J[u^*] + \int_0^1(\eta^2 + \eta'^2)\,dx \ge J[u^*]" />
                        <p>である。等号は連続な非負関数 <InlineMath math="\eta^2 + \eta'^2" /> の積分が 0、すなわち <InlineMath math="\eta \equiv 0" /> のときに限るので、<InlineMath math="u^*" /> は唯一の最小点である。</p>
                        <p><b>Step 3（最小値）</b> 部分積分と <InlineMath math="u^{*\prime\prime} = u^*" /> から</p>
                        <BlockMath math="\int_0^1 u^{*\prime 2}\,dx = \big[u^*u^{*\prime}\big]_0^1 - \int_0^1 u^{*2}\,dx" />
                        <p>なので、<InlineMath math="u^*(0) = 0" />、<InlineMath math="u^*(1) = 1" /> を使って</p>
                        <BlockMath math="\begin{aligned} J[u^*] &= u^*(1)u^{*\prime}(1) - u^*(0)u^{*\prime}(0) \\ &= \frac{\cosh 1}{\sinh 1} = \coth 1 \approx 1.313 \end{aligned}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
