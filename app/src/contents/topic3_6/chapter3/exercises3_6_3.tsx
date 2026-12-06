import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p><InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u')\,dx" /> を、<InlineMath math="u(a) = \alpha" /> だけを指定し右端を自由にしたクラスで考える。停留関数が E-L 方程式のほかに満たす条件を述べよ。また、その条件を何と呼ぶか答えよ。</p>
                    <ExerciseSolution>
                        <p>右端で <InlineMath math="F_{u'}(b, u(b), u'(b)) = 0" /> が成り立つ。これを自然境界条件という（Theorem 3.1-1）。部分積分で残る境界項 <InlineMath math="F_{u'}(b)\eta(b)" /> が、<InlineMath math="\eta(b)" /> を任意にとれることから 0 にならなければならないことによる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>右端点が曲線 <InlineMath math="y = \phi(x)" /> 上を動く変分問題で、極値を与える関数が終点 <InlineMath math="x = b" /> で満たす横断性条件を書け。また、弧長汎関数 <InlineMath math="F = \sqrt{1 + u'^2}" /> の場合にそれが何を意味するか答えよ。</p>
                    <ExerciseSolution>
                        <p>横断性条件は（Theorem 3.2-1）</p>
                        <BlockMath math="\big[F + (\phi' - u')F_{u'}\big]_{x = b} = 0" />
                        <p>である。弧長の場合は左辺が <InlineMath math="(1 + u'\phi')/\sqrt{1 + u'^2}" /> となるので、条件は <InlineMath math="1 + u'\phi' = 0" />、すなわち極値曲線と曲線 <InlineMath math="y = \phi(x)" /> が終点で直交することを意味する（Example 3.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>区分的 <InlineMath math="C^1" /> 級関数のクラスにおける強極小が、折れ点 <InlineMath math="c" /> で満たすワイエルシュトラス＝エルドマンの角条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.4-1 から、折れ点 <InlineMath math="c" /> の左右で</p>
                        <BlockMath math="\begin{aligned} F_{u'}\big|_{c-} &= F_{u'}\big|_{c+}, \\ \big(F - u'F_{u'}\big)\big|_{c-} &= \big(F - u'F_{u'}\big)\big|_{c+} \end{aligned}" />
                        <p>が成り立つ。ここで <InlineMath math="c\pm" /> は、<InlineMath math="(c, u(c), u'(c\pm))" /> で評価することを表す。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1(u'^2 + u^2)\,dx" /> を、<InlineMath math="u(0) = 1" /> で右端自由のクラスで考える。停留関数を求めよ。</p>
                    <ExerciseSolution>
                        <p>E-L 方程式は <InlineMath math="2u - 2u'' = 0" />、すなわち <InlineMath math="u'' = u" /> である。自然境界条件（Theorem 3.1-1）は <InlineMath math="F_{u'} = 2u'(1) = 0" /> である。一般解を <InlineMath math="u = A\cosh(x - 1) + B\sinh(x - 1)" /> と書くと、<InlineMath math="u'(1) = B = 0" /> である。<InlineMath math="u(0) = A\cosh 1 = 1" /> から <InlineMath math="A = 1/\cosh 1" /> で</p>
                        <BlockMath math="u = \frac{\cosh(x - 1)}{\cosh 1}" />
                        <p>である。<InlineMath math="u'(1) = \sinh 0/\cosh 1 = 0" /> を満たし、<InlineMath math="u(1) = 1/\cosh 1 \approx 0.648" /> は条件で指定されていない値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>点 <InlineMath math="(0, 2)" /> から放物線 <InlineMath math="y = x^2" /> 上の点 <InlineMath math="(b, b^2)" />（<InlineMath math="b > 0" />）へのグラフ曲線のうち、長さが極値をとるものを横断性条件を用いて求め、その長さを計算せよ。</p>
                    <ExerciseSolution>
                        <p>極値曲線は直線 <InlineMath math="u = 2 + mx" /> である（Example 2.1-2）。横断性条件（Example 3.2-2）は <InlineMath math="1 + m\phi'(b) = 1 + 2mb = 0" /> で、終点の条件は <InlineMath math="2 + mb = b^2" /> である。第 1 式から <InlineMath math="mb = -1/2" /> なので、第 2 式は <InlineMath math="b^2 = 3/2" /> となり、<InlineMath math="b = \sqrt{3/2}" />、<InlineMath math="m = -1/\sqrt{6}" /> である。長さは</p>
                        <BlockMath math="\sqrt{b^2 + (b^2 - 2)^2} = \sqrt{\frac{3}{2} + \frac{1}{4}} = \frac{\sqrt{7}}{2} \approx 1.32" />
                        <p>である。放物線の頂点 <InlineMath math="(0, 0)" /> までの距離 2 より短い。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>梁のエネルギー <InlineMath math="\displaystyle J[u] = \int_0^L\big(\frac{EI}{2}u''^2 - qu\big)\,dx" />（<InlineMath math="q" /> は定数）を、<InlineMath math="u(0) = u(L) = 0" /> だけを指定し <InlineMath math="u'" /> の端点値を自由にしたクラスで考える（両端単純支持）。両端で成り立つ自然境界条件を導き、停留関数と中央のたわみを求めよ。</p>
                    <ExerciseSolution>
                        <p>変分方向は <InlineMath math="\eta(0) = \eta(L) = 0" /> を満たし、<InlineMath math="\eta'" /> の端点値は自由である。Proposition 3.1-1 の証明と同じ部分積分から、両端で <InlineMath math="\eta = 0" /> なので</p>
                        <BlockMath math="\delta J = \int_0^L(EIu'''' - q)\eta\,dx + \big[EIu''\eta'\big]_0^L" />
                        <p>である。両端で <InlineMath math="\eta = \eta' = 0" /> の変分方向から <InlineMath math="EIu'''' = q" /> を得る（Theorem 2.3-1）。次に <InlineMath math="\eta = x(L - x)^2" /> では <InlineMath math="\eta'(0) = L^2" />、<InlineMath math="\eta'(L) = 0" /> なので <InlineMath math="u''(0) = 0" /> を得る。同様に <InlineMath math="\eta = x^2(L - x)" /> から <InlineMath math="u''(L) = 0" /> を得る。これが自然境界条件で、端で曲げモーメントが 0 であることを表す。</p>
                        <p className="mt-4"><InlineMath math="u = \frac{q}{24EI}(x^4 - 2Lx^3 + L^3x)" /> とおくと、<InlineMath math="u'''' = q/(EI)" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(L) = \frac{q}{24EI}(L^4 - 2L^4 + L^4) = 0" /> で、<InlineMath math="u'' = \frac{q}{2EI}x(x - L)" /> は両端で 0 である。2 つの解の差 <InlineMath math="w" /> は <InlineMath math="w'''' = 0" /> を満たす 3 次式で、両端で <InlineMath math="w = w'' = 0" /> となる。<InlineMath math="w''" /> は 1 次式で両端で 0 なので恒等的に 0、すると <InlineMath math="w" /> は 1 次式で両端で 0 なので <InlineMath math="w = 0" /> である。よってこれが唯一の停留関数である。中央のたわみは</p>
                        <BlockMath math="u\Big(\frac{L}{2}\Big) = \frac{qL^4}{24EI}\Big(\frac{1}{16} - \frac{1}{4} + \frac{1}{2}\Big) = \frac{5qL^4}{384EI}" />
                        <p>で、両端固定の場合（Example 2.3-1）の 5 倍である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^3(u'^2 - 1)^2\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(3) = 1" /> とする。<InlineMath math="[0, 2]" /> で <InlineMath math="u = x" />、<InlineMath math="[2, 3]" /> で <InlineMath math="u = 4 - x" /> とした折れ線が最小点であること、および折れ点 <InlineMath math="x = 2" /> で角条件を満たすことを確かめよ。また、直線 <InlineMath math="u = x/3" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><b>最小点であること。</b> 折れ線は連続で <InlineMath math="u(0) = 0" />、<InlineMath math="u(3) = 4 - 3 = 1" /> を満たし、傾きは <InlineMath math="\pm 1" /> なので被積分関数は 0 である。<InlineMath math="J \ge 0" /> なので最小点である。</p>
                        <p className="mt-4"><b>角条件。</b> <InlineMath math="F = (p^2 - 1)^2" /> について</p>
                        <BlockMath math="\begin{aligned} F_{u'} &= 4p(p^2 - 1), \\ F - pF_{u'} &= -(p^2 - 1)(3p^2 + 1) \end{aligned}" />
                        <p>で、<InlineMath math="p = 1" /> と <InlineMath math="p = -1" /> ではどちらも 0 である。よって <InlineMath math="x = 2" /> の両側で値が一致し、Theorem 3.4-1 の角条件を満たす。</p>
                        <p className="mt-4"><b>直線の値。</b> <InlineMath math="u' = 1/3" /> なので</p>
                        <BlockMath math="J\Big[\frac{x}{3}\Big] = 3\Big(\frac{1}{9} - 1\Big)^2 = \frac{64}{27} \approx 2.37" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級、<InlineMath math="g" /> を <InlineMath math="C^1" /> 級の 1 変数関数とし、</p>
                    <BlockMath math="J[u] = \int_a^b F(x, u, u')\,dx + g(u(b))" />
                    <p>を、<InlineMath math="u(a) = \alpha" /> で右端自由の <InlineMath math="C^2" /> 級関数のクラスで考える。停留関数は E-L 方程式と、右端での条件 <InlineMath math="F_{u'}(b, u(b), u'(b)) + g'(u(b)) = 0" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（第一変分）</b> 変分方向 <InlineMath math="\eta" />（<InlineMath math="C^2" /> 級、<InlineMath math="\eta(a) = 0" />）に対し、積分の部分は Proposition 1.3-1 と同様に微分でき、<InlineMath math="g(u(b) + \varepsilon\eta(b))" /> の微分は連鎖律から <InlineMath math="g'(u(b))\eta(b)" /> である。部分積分を行うと</p>
                        <BlockMath math="\begin{aligned} \delta J[u; \eta] &= \int_a^b\Big(F_u - \frac{d}{dx}F_{u'}\Big)\eta\,dx \\ &\quad + \big(F_{u'}(b) + g'(u(b))\big)\eta(b) \end{aligned}" />
                        <p>である。</p>
                        <p><b>Step 2（E-L 方程式）</b> 両端で 0 の変分方向では第 2 項が消えるので、Lemma 2.1-1 から E-L 方程式が成り立つ。</p>
                        <p><b>Step 3（境界条件）</b> すると第 1 項はすべての <InlineMath math="\eta" /> で 0 なので、<InlineMath math="(F_{u'}(b) + g'(u(b)))\eta(b) = 0" /> である。<InlineMath math="\eta = x - a" /> をとると <InlineMath math="\eta(b) = b - a \ne 0" /> なので、<InlineMath math="F_{u'}(b) + g'(u(b)) = 0" /> である。</p>
                        <p className="mt-4">たとえば <InlineMath math="F = u'^2/2" />、<InlineMath math="g(s) = ks^2/2" /> は、右端をばね定数 <InlineMath math="k" /> のばねでつないだ弦を表し、条件 <InlineMath math="u'(b) + ku(b) = 0" /> はロバン型の境界条件である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="F(u, u')" /> は <InlineMath math="x" /> を含まない <InlineMath math="C^2" /> 級関数とし、右端点が水平線 <InlineMath math="y = c" /> 上を動く問題で、<InlineMath math="u" /> が E-L 方程式と横断性条件を満たすとする。このとき、曲線全体で <InlineMath math="F - u'F_{u'} = 0" /> であることを証明せよ。さらに、<InlineMath math="F = \sqrt{1 + y'^2}/\sqrt{y}" />（最速降下線、<InlineMath math="y > 0" />）ではこの条件を満たす極値曲線が存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（横断性条件）</b> <InlineMath math="\phi = c" /> なので <InlineMath math="\phi' = 0" /> で、横断性条件（Theorem 3.2-1）は <InlineMath math="[F - u'F_{u'}]_{x = b} = 0" /> である（Example 3.2-3 (2)）。</p>
                        <p><b>Step 2（第一積分）</b> <InlineMath math="F" /> は <InlineMath math="x" /> を含まないので、ベルトラミの公式（Proposition 2.1-1 (2)）から <InlineMath math="F - u'F_{u'}" /> は極値曲線に沿って一定である。終点で 0 なので、曲線全体で 0 である。</p>
                        <p><b>Step 3（最速降下線）</b> Example 2.2-1 の計算から</p>
                        <BlockMath math="F - y'F_{y'} = \frac{1}{\sqrt{y(1 + y'^2)}} > 0" />
                        <p>であり、決して 0 にならない。よって Step 2 の条件を満たす極値曲線は存在しない。物理的には、水平線に最も早く到達するには鉛直に落下すればよく、それは <InlineMath math="y = y(x)" /> の形のグラフで表せない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="F" /> を <InlineMath math="p = u'" /> だけの <InlineMath math="C^2" /> 級関数とする。2 つの傾き <InlineMath math="p_- \ne p_+" /> がワイエルシュトラス＝エルドマンの角条件を満たすことは、<InlineMath math="y = F(p)" /> のグラフの <InlineMath math="p_-" /> と <InlineMath math="p_+" /> における接線が一致することと同値であることを証明せよ。さらに、<InlineMath math="F(p) = p^2(1 - p)^2" /> では、角条件を満たす組は <InlineMath math="\{p_-, p_+\} = \{0, 1\}" /> に限ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（接線との対応）</b> 点 <InlineMath math="p_0" /> での接線は <InlineMath math="y = F'(p_0)p + (F(p_0) - p_0F'(p_0))" /> で、傾きは <InlineMath math="F_{u'} = F'(p_0)" />、切片は <InlineMath math="F - pF_{u'}" /> である。2 本の直線が一致することは傾きと切片がともに等しいことと同値なので、角条件（Theorem 3.4-1）の 2 つの等式と同値である。</p>
                        <p><b>Step 2（二重接線の決定）</b> <InlineMath math="F(p) = p^4 - 2p^3 + p^2" /> のグラフに、異なる 2 点 <InlineMath math="p_1, p_2" /> で接する直線 <InlineMath math="y = sp + e" /> があるとする。4 次式 <InlineMath math="F(p) - sp - e" /> は <InlineMath math="p_1, p_2" /> を重根に持ち、最高次の係数が 1 なので、<InlineMath math="S = p_1 + p_2" />、<InlineMath math="P = p_1p_2" /> として</p>
                        <BlockMath math="\begin{aligned} F(p) - sp - e &= (p^2 - Sp + P)^2 \\ &= p^4 - 2Sp^3 + (S^2 + 2P)p^2 \\ &\quad - 2SPp + P^2 \end{aligned}" />
                        <p>である。<InlineMath math="p^3" /> の係数から <InlineMath math="S = 1" />、<InlineMath math="p^2" /> の係数から <InlineMath math="S^2 + 2P = 1" />、すなわち <InlineMath math="P = 0" /> である。よって <InlineMath math="p_1, p_2" /> は <InlineMath math="t^2 - t = 0" /> の 2 根 <InlineMath math="0, 1" /> である。逆に <InlineMath math="s = 2SP = 0" />、<InlineMath math="e = -P^2 = 0" /> の直線 <InlineMath math="y = 0" /> は <InlineMath math="p = 0, 1" /> で接する。</p>
                        <p><b>Step 3（結論）</b> Step 1、2 から、角条件を満たす組は <InlineMath math="\{0, 1\}" /> に限る。これは Example 3.4-2 で確かめた折れ線の傾きと一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
