import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>汎関数 <InlineMath math="J" /> の <InlineMath math="u" /> における <InlineMath math="\eta" /> 方向の第一変分の定義を述べよ。また、<InlineMath math="\displaystyle J[u] = \int_0^1 u^2\,dx" /> について <InlineMath math="u = x" />、<InlineMath math="\eta = x(1 - x)" /> のときの第一変分を求めよ。</p>
                    <ExerciseSolution>
                        <p>第一変分は、<InlineMath math="\varepsilon \mapsto J[u + \varepsilon\eta]" /> の <InlineMath math="\varepsilon = 0" /> での微分係数</p>
                        <BlockMath math="\delta J[u; \eta] = \frac{d}{d\varepsilon}J[u + \varepsilon\eta]\Big|_{\varepsilon = 0}" />
                        <p>である（Definition 1.3-1）。<InlineMath math="J[u + \varepsilon\eta] = J[u] + 2\varepsilon\int u\eta + \varepsilon^2\int\eta^2" /> なので <InlineMath math="\displaystyle \delta J[u; \eta] = 2\int_0^1 u\eta\,dx" /> であり（Example 1.3-1）、</p>
                        <BlockMath math="\begin{aligned} \delta J[x; x(1 - x)] &= 2\int_0^1(x^2 - x^3)\,dx \\ &= 2\Big(\frac{1}{3} - \frac{1}{4}\Big) = \frac{1}{6} \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>許容関数のクラス <InlineMath math="\mathcal{A}" /> 上の汎関数 <InlineMath math="J" /> について、<InlineMath math="u \in \mathcal{A}" /> が弱極小であること、強極小であることの定義をそれぞれ述べよ。また、強極小ならば弱極小であることを説明せよ。</p>
                    <ExerciseSolution>
                        <p>Definition 1.3-2 による。</p>
                        <p>(1) 弱極小：ある <InlineMath math="\delta > 0" /> があって、<InlineMath math="\|v - u\|_{C^1} = \max|v - u| + \max|v' - u'| < \delta" /> を満たすすべての <InlineMath math="v \in \mathcal{A}" /> で <InlineMath math="J[v] \ge J[u]" /> となること。</p>
                        <p>(2) 強極小：ある <InlineMath math="\delta > 0" /> があって、<InlineMath math="\max|v - u| < \delta" /> を満たすすべての <InlineMath math="v \in \mathcal{A}" /> で <InlineMath math="J[v] \ge J[u]" /> となること。</p>
                        <p className="mt-4"><InlineMath math="u" /> が強極小で、<InlineMath math="\delta" /> を (2) のものとする。<InlineMath math="\|v - u\|_{C^1} < \delta" /> なら <InlineMath math="\max|v - u| \le \|v - u\|_{C^1} < \delta" /> なので、(2) から <InlineMath math="J[v] \ge J[u]" /> である。よって同じ <InlineMath math="\delta" /> で (1) が成り立ち、<InlineMath math="u" /> は弱極小である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p><InlineMath math="[0, 1]" /> 上の次の関数のうち、変分方向（<InlineMath math="C^2" /> 級で両端で 0 となる関数）であるものをすべて選べ。</p>
                    <p>(a) <InlineMath math="x(1 - x)" />　(b) <InlineMath math="\sin(2\pi x)" />　(c) <InlineMath math="x" />　(d) <InlineMath math="|x - 1/2| - 1/2" /></p>
                    <ExerciseSolution>
                        <p>Definition 1.2-2 の 2 条件を確かめる。</p>
                        <p>(a) 多項式なので <InlineMath math="C^2" /> 級で、<InlineMath math="x = 0, 1" /> で 0 である。変分方向である。</p>
                        <p>(b) <InlineMath math="C^\infty" /> 級で、<InlineMath math="\sin 0 = \sin 2\pi = 0" /> である。変分方向である。</p>
                        <p>(c) <InlineMath math="x = 1" /> で値が 1 なので、変分方向でない。</p>
                        <p>(d) 両端で <InlineMath math="1/2 - 1/2 = 0" /> だが、<InlineMath math="x = 1/2" /> で微分できないので <InlineMath math="C^2" /> 級でない。変分方向でない。</p>
                        <p>答えは (a)、(b) である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1(u'^2 + u^2)\,dx" /> について、<InlineMath math="u = x" />、<InlineMath math="\eta = \sin(\pi x)" /> のときの第一変分 <InlineMath math="\delta J[u; \eta]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = p^2 + u^2" /> なので <InlineMath math="F_u = 2u" />、<InlineMath math="F_{u'} = 2u'" /> である。Proposition 1.3-1 から</p>
                        <BlockMath math="\delta J[u; \eta] = \int_0^1(2u\eta + 2u'\eta')\,dx" />
                        <p>である。<InlineMath math="u = x" />、<InlineMath math="u' = 1" />、<InlineMath math="\eta' = \pi\cos(\pi x)" /> を代入する。部分積分から</p>
                        <BlockMath math="\begin{aligned} \int_0^1 x\sin(\pi x)\,dx &= \Big[-\frac{x\cos(\pi x)}{\pi}\Big]_0^1 + \int_0^1\frac{\cos(\pi x)}{\pi}\,dx \\ &= \frac{1}{\pi} + 0 = \frac{1}{\pi} \end{aligned}" />
                        <p>であり、<InlineMath math="\displaystyle \int_0^1\pi\cos(\pi x)\,dx = \sin\pi - \sin 0 = 0" /> である。よって</p>
                        <BlockMath math="\delta J[x; \sin(\pi x)] = \frac{2}{\pi} + 0 = \frac{2}{\pi}" />
                        <p>である。0 でないので、<InlineMath math="u = x" /> は停留関数でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1(u'^2 + u^2)\,dx" /> を <InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> のクラスで考える。<InlineMath math="u = \sinh x/\sinh 1" /> が停留関数であることを、部分積分を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = \sinh 1/\sinh 1 = 1" /> なので <InlineMath math="u" /> は許容関数である。Proposition 1.3-1 から、任意の <InlineMath math="\eta \in C^2_0[0, 1]" /> に対して <InlineMath math="\displaystyle \delta J[u; \eta] = 2\int_0^1(u\eta + u'\eta')\,dx" /> である。第 2 項を部分積分すると</p>
                        <BlockMath math="\int_0^1 u'\eta'\,dx = \big[u'\eta\big]_0^1 - \int_0^1 u''\eta\,dx" />
                        <p>で、<InlineMath math="\eta(0) = \eta(1) = 0" /> から境界項は 0 である。よって</p>
                        <BlockMath math="\delta J[u; \eta] = 2\int_0^1(u - u'')\eta\,dx" />
                        <p>である。<InlineMath math="u'' = \sinh x/\sinh 1 = u" /> なので被積分関数は 0 であり、すべての <InlineMath math="\eta" /> で <InlineMath math="\delta J[u; \eta] = 0" /> となる。よって <InlineMath math="u" /> は停留関数である（Definition 1.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1 u^2\,dx" /> を、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> を満たす <InlineMath math="C^1" /> 級関数のクラスで考える。<InlineMath math="J" /> の下限は 0 であるが、下限を達成する関数は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><b>下限が 0 であること。</b> すべての許容関数で <InlineMath math="J[u] \ge 0" /> である。<InlineMath math="u_n = x^n" />（<InlineMath math="n \ge 1" />）は <InlineMath math="C^1" /> 級で <InlineMath math="u_n(0) = 0" />、<InlineMath math="u_n(1) = 1" /> を満たし、</p>
                        <BlockMath math="J[u_n] = \int_0^1 x^{2n}\,dx = \frac{1}{2n + 1} \to 0" />
                        <p>である。よって下限は 0 である。</p>
                        <p className="mt-4"><b>達成されないこと。</b> <InlineMath math="J[u] = 0" /> とすると、連続関数 <InlineMath math="u^2 \ge 0" /> の積分が 0 なので、<InlineMath math="[0, 1]" /> 上で <InlineMath math="u = 0" /> である。これは <InlineMath math="u(1) = 1" /> に反する。最小化列 <InlineMath math="x^n" /> は、<InlineMath math="x = 1" /> だけで 1 をとる不連続な関数に近づいており、クラスの外に逃げている（§1.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1 u'^3\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> とする。<InlineMath math="u = x" /> と変分方向 <InlineMath math="\eta" /> に対して <InlineMath math="J[x + \varepsilon\eta]" /> を <InlineMath math="\varepsilon" /> の多項式として表し、<InlineMath math="u = x" /> が停留関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x + \varepsilon\eta)' = 1 + \varepsilon\eta'" /> なので、二項展開から</p>
                        <BlockMath math="\begin{aligned} J[x + \varepsilon\eta] &= \int_0^1(1 + \varepsilon\eta')^3\,dx \\ &= 1 + 3\varepsilon\int_0^1\eta'\,dx + 3\varepsilon^2\int_0^1\eta'^2\,dx \\ &\quad + \varepsilon^3\int_0^1\eta'^3\,dx \end{aligned}" />
                        <p>である。<InlineMath math="\displaystyle \int_0^1\eta'\,dx = \eta(1) - \eta(0) = 0" /> なので、1 次の項は消えて</p>
                        <BlockMath math="J[x + \varepsilon\eta] = 1 + 3\varepsilon^2\int_0^1\eta'^2\,dx + \varepsilon^3\int_0^1\eta'^3\,dx" />
                        <p>である。<InlineMath math="\varepsilon" /> の 1 次の係数が第一変分なので（Definition 1.3-1）、すべての <InlineMath math="\eta" /> で <InlineMath math="\delta J[x; \eta] = 0" /> であり、<InlineMath math="u = x" /> は停留関数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="\displaystyle J[u] = \int_a^b u'^2\,dx" /> を、<InlineMath math="u(a) = \alpha" />、<InlineMath math="u(b) = \beta" /> を満たす <InlineMath math="C^2" /> 級関数のクラス <InlineMath math="\mathcal{A}" /> で考える。端点を結ぶ 1 次関数 <InlineMath math="u_0" /> が <InlineMath math="J" /> の唯一の最小点であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（分解）</b> Proposition 1.2-1 から、任意の <InlineMath math="v \in \mathcal{A}" /> は <InlineMath math="v = u_0 + \eta" />（<InlineMath math="\eta \in C^2_0[a, b]" />）と書ける。<InlineMath math="u_0' = m = (\beta - \alpha)/(b - a)" /> は定数である。</p>
                        <p><b>Step 2（展開）</b></p>
                        <BlockMath math="\begin{aligned} J[v] &= \int_a^b(m + \eta')^2\,dx \\ &= J[u_0] + 2m\int_a^b\eta'\,dx + \int_a^b\eta'^2\,dx \end{aligned}" />
                        <p>で、<InlineMath math="\displaystyle \int_a^b\eta'\,dx = \eta(b) - \eta(a) = 0" /> なので</p>
                        <BlockMath math="J[v] = J[u_0] + \int_a^b\eta'^2\,dx \ge J[u_0]" />
                        <p>である。よって <InlineMath math="u_0" /> は最小点である。</p>
                        <p><b>Step 3（一意性）</b> <InlineMath math="J[v] = J[u_0]" /> なら <InlineMath math="\displaystyle \int_a^b\eta'^2\,dx = 0" /> である。<InlineMath math="\eta'^2" /> は連続で非負なので <InlineMath math="\eta' = 0" />、すなわち <InlineMath math="\eta" /> は定数であり、<InlineMath math="\eta(a) = 0" /> から <InlineMath math="\eta = 0" /> である。よって <InlineMath math="v = u_0" /> であり、最小点は唯一である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="F(x, u, p)" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u')\,dx" />、<InlineMath math="u \in C^1[a, b]" /> を固定する。<InlineMath math="\displaystyle \delta J[u; \eta] = \int_a^b(F_u\eta + F_{u'}\eta')\,dx" /> とし、剰余を <InlineMath math="R(\eta) = J[u + \eta] - J[u] - \delta J[u; \eta]" /> とおくと</p>
                    <BlockMath math="\lim_{\|\eta\|_{C^1} \to 0}\frac{|R(\eta)|}{\|\eta\|_{C^1}} = 0" />
                    <p>が成り立つことを証明せよ。ただし <InlineMath math="\eta" /> は <InlineMath math="\eta \ne 0" /> の <InlineMath math="C^1" /> 級関数を動く。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（コンパクト集合）</b> <InlineMath math="M = \max|u| + \max|u'|" /> とし、<InlineMath math="K = [a, b] \times [-M - 1, M + 1]^2" /> とおく。<InlineMath math="\|\eta\|_{C^1} \le 1" />、<InlineMath math="0 \le t \le 1" /> なら点 <InlineMath math="(x, u + t\eta, u' + t\eta')" /> は <InlineMath math="K" /> に属する。<InlineMath math="F_u" />、<InlineMath math="F_{u'}" /> は有界閉集合 <InlineMath math="K" /> 上で一様連続なので、</p>
                        <BlockMath math="\omega(r) = \sup\{|F_u(z) - F_u(w)| + |F_{u'}(z) - F_{u'}(w)|\}" />
                        <p>（上限は <InlineMath math="z, w \in K" />、<InlineMath math="|z - w| \le r" /> でとる）は <InlineMath math="r \to 0" /> で 0 に収束する。</p>
                        <p><b>Step 2（積分形の平均値の定理）</b> 各 <InlineMath math="x" /> で <InlineMath math="g(t) = F(x, u + t\eta, u' + t\eta')" /> に微積分の基本定理を使うと</p>
                        <BlockMath math="\begin{aligned} &F(x, u + \eta, u' + \eta') - F(x, u, u') \\ &\quad = \int_0^1\big(F_u^{(t)}\eta + F_{u'}^{(t)}\eta'\big)\,dt \end{aligned}" />
                        <p>である。ここで <InlineMath math="F_u^{(t)}" /> は <InlineMath math="(x, u + t\eta, u' + t\eta')" /> での値を表す。</p>
                        <p><b>Step 3（評価）</b> <InlineMath math="x" /> について積分して <InlineMath math="\delta J" /> を引くと</p>
                        <BlockMath math="\begin{aligned} |R(\eta)| &\le \int_a^b\!\!\int_0^1|F_u^{(t)} - F_u|\,|\eta|\,dt\,dx \\ &\quad + \int_a^b\!\!\int_0^1|F_{u'}^{(t)} - F_{u'}|\,|\eta'|\,dt\,dx \end{aligned}" />
                        <p>である。<InlineMath math="(x, u + t\eta, u' + t\eta')" /> と <InlineMath math="(x, u, u')" /> の距離は <InlineMath math="|\eta| + |\eta'| \le \|\eta\|_{C^1}" /> 以下なので、各差は <InlineMath math="\omega(\|\eta\|_{C^1})" /> 以下であり、<InlineMath math="|\eta|, |\eta'| \le \|\eta\|_{C^1}" /> である。よって</p>
                        <BlockMath math="\frac{|R(\eta)|}{\|\eta\|_{C^1}} \le (b - a)\,\omega(\|\eta\|_{C^1})" />
                        <p>で、右辺は <InlineMath math="\|\eta\|_{C^1} \to 0" /> で 0 に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="a < b" /> とし、<InlineMath math="u(a) = \alpha" />、<InlineMath math="u(b) = \beta" /> を満たす任意の <InlineMath math="C^1" /> 級関数 <InlineMath math="u" /> について、弧長 <InlineMath math="\displaystyle J[u] = \int_a^b\sqrt{1 + u'^2}\,dx" /> は端点を結ぶ線分の長さ以上であり、等号が成り立つのは <InlineMath math="u" /> が 1 次関数のときに限ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（各点の不等式）</b> <InlineMath math="m = (\beta - \alpha)/(b - a)" /> とする。ベクトル <InlineMath math="(1, p)" /> と <InlineMath math="(1, m)" /> にコーシー＝シュワルツの不等式を使うと、任意の実数 <InlineMath math="p" /> で</p>
                        <BlockMath math="1 + mp \le \sqrt{1 + p^2}\,\sqrt{1 + m^2}" />
                        <p>であり、等号は <InlineMath math="(1, p)" /> と <InlineMath math="(1, m)" /> が同じ向きのとき、すなわち <InlineMath math="p = m" /> のときに限る。</p>
                        <p><b>Step 2（積分）</b> <InlineMath math="p = u'(x)" /> として積分すると</p>
                        <BlockMath math="\begin{aligned} \sqrt{1 + m^2}\,J[u] &\ge \int_a^b(1 + mu')\,dx \\ &= (b - a) + m(\beta - \alpha) \\ &= (b - a)(1 + m^2) \end{aligned}" />
                        <p>である。よって <InlineMath math="J[u] \ge (b - a)\sqrt{1 + m^2}" /> で、右辺は線分の長さ <InlineMath math="\sqrt{(b - a)^2 + (\beta - \alpha)^2}" /> に等しい。</p>
                        <p><b>Step 3（等号）</b> 等号なら、連続関数 <InlineMath math="\sqrt{1 + u'^2}\sqrt{1 + m^2} - (1 + mu') \ge 0" /> の積分が 0 なので、各点で 0 であり、Step 1 から <InlineMath math="u' = m" /> である。よって <InlineMath math="u = \alpha + m(x - a)" /> は 1 次関数である。逆に 1 次関数なら等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
