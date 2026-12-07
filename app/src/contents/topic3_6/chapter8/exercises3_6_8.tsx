import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>多重積分汎関数 <InlineMath math="\displaystyle J[u] = \int_\Omega F(x, u, \nabla u)\,dx" /> のオイラー＝ラグランジュ方程式を書け。また、<InlineMath math="F = \frac{1}{2}|p|^2 + \frac{1}{2}u^2" /> のとき、それを具体的に求めよ。</p>
                    <ExerciseSolution>
                        <p>E-L 方程式は <InlineMath math="\displaystyle F_u - \sum_{i=1}^n\partial_{x_i}F_{p_i}(x, u, \nabla u) = 0" /> である（Theorem 8.2-1）。</p>
                        <p className="mt-4">与えられた <InlineMath math="F" /> では <InlineMath math="F_u = u" />、<InlineMath math="F_{p_i} = p_i" /> なので、<InlineMath math="\displaystyle u - \sum_iu_{x_ix_i} = 0" />、すなわち</p>
                        <BlockMath math="-\Delta u + u = 0" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>ディリクレ原理を述べよ。また、単位正方形 <InlineMath math="(0, 1)^2" /> 上の <InlineMath math="u = x" /> のディリクレ積分 <InlineMath math="D[u] = \frac{1}{2}\int|\nabla u|^2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>境界値 <InlineMath math="g" /> をとる許容関数の中で、調和関数 <InlineMath math="u" />（<InlineMath math="\Delta u = 0" />）はディリクレ積分を最小にし、最小点は <InlineMath math="u" /> だけである（Proposition 8.2-1）。</p>
                        <p className="mt-4"><InlineMath math="\nabla u = (1, 0)" /> なので <InlineMath math="|\nabla u|^2 = 1" /> で、<InlineMath math="D[u] = \frac{1}{2} \cdot 1 = \frac{1}{2}" /> である。<InlineMath math="u = x" /> は調和なので、境界で <InlineMath math="x" /> に等しい関数の中でこの値が最小である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>境界値問題 <InlineMath math="-\Delta u = f" />、<InlineMath math="u|_{\partial\Omega} = 0" /> の弱解の定義を述べよ。また、弱解の定義に <InlineMath math="u" /> の何階までの導関数が現れるかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u \in H^1_0(\Omega)" /> で、すべての <InlineMath math="\eta \in H^1_0(\Omega)" /> について</p>
                        <BlockMath math="\int_\Omega\nabla u \cdot \nabla\eta\,dx = \int_\Omega f\eta\,dx" />
                        <p>を満たすものを弱解という（Definition 8.3-1）。現れるのは <InlineMath math="u" /> の 1 階導関数だけである。方程式 <InlineMath math="-\Delta u = f" /> 自体は 2 階導関数を含むが、部分積分で 1 階分を <InlineMath math="\eta" /> に移している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>次の被積分関数の E-L 方程式を求めよ。</p>
                    <p>(1) <InlineMath math="F = \frac{1}{2}a(x)|p|^2 - f(x)u" />（<InlineMath math="a" /> は正の <InlineMath math="C^1" /> 級関数、<InlineMath math="f" /> は連続関数）</p>
                    <p>(2) <InlineMath math="F = \frac{1}{r}|p|^r" />（<InlineMath math="r \ge 2" />）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="F_u = -f" />、<InlineMath math="F_{p_i} = a(x)p_i" /> なので、E-L 方程式は</p>
                        <BlockMath math="-\mathrm{div}\big(a(x)\nabla u\big) = f" />
                        <p>である。熱伝導率 <InlineMath math="a" /> が場所によって異なる物体の定常温度分布の方程式である。</p>
                        <p className="mt-4">(2) <InlineMath math="r \ge 2" /> なので <InlineMath math="F" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="\partial_{p_i}|p|^r = r|p|^{r-2}p_i" /> から <InlineMath math="F_{p_i} = |p|^{r-2}p_i" /> である。<InlineMath math="F_u = 0" /> なので、E-L 方程式は</p>
                        <BlockMath math="\mathrm{div}\big(|\nabla u|^{r-2}\nabla u\big) = 0" />
                        <p>である。これを <InlineMath math="r" />-ラプラス方程式といい、<InlineMath math="r = 2" /> ではラプラス方程式になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>単位円板で境界値 <InlineMath math="g = x^2 - y^2" /> を考える。調和関数 <InlineMath math="u = x^2 - y^2" /> と、許容関数 <InlineMath math="v = x^2 - y^2 + (1 - x^2 - y^2)" /> のディリクレ積分を求め、ディリクレ原理と整合することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> は <InlineMath math="\Delta u = 2 - 2 = 0" /> で調和であり、Example 8.1-1 から <InlineMath math="D[u] = \pi" /> である。<InlineMath math="w = 1 - x^2 - y^2" /> とおくと <InlineMath math="v = u + w" /> で、</p>
                        <BlockMath math="\nabla u \cdot \nabla w = (2x)(-2x) + (-2y)(-2y) = 4(y^2 - x^2)" />
                        <p>である。円板は <InlineMath math="x" /> と <InlineMath math="y" /> の入れ替えで不変なので、<InlineMath math="\int(y^2 - x^2) = 0" /> である。また <InlineMath math="|\nabla w|^2 = 4r^2" /> から <InlineMath math="D[w] = \pi" /> である。よって</p>
                        <BlockMath math="D[v] = D[u] + \int\nabla u \cdot \nabla w + D[w] = 2\pi" />
                        <p>で、<InlineMath math="D[v] = 2\pi > \pi = D[u]" /> である。調和関数のほうが小さく、ディリクレ原理と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>右半平面 <InlineMath math="x > 0" /> で <InlineMath math="u = \arctan(y/x)" />（つるまき面の一部）とする。<InlineMath math="u" /> が極小曲面方程式 <InlineMath math="(1 + u_y^2)u_{xx} - 2u_xu_yu_{xy} + (1 + u_x^2)u_{yy} = 0" /> を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho = x^2 + y^2" /> とおくと</p>
                        <BlockMath math="u_x = -\frac{y}{\rho}, \qquad u_y = \frac{x}{\rho}" />
                        <p>である。さらに微分すると</p>
                        <BlockMath math="\begin{aligned} u_{xx} &= \frac{2xy}{\rho^2}, \qquad u_{yy} = -\frac{2xy}{\rho^2}, \\ u_{xy} &= \frac{y^2 - x^2}{\rho^2} \end{aligned}" />
                        <p>である。左辺に代入して <InlineMath math="2xy/\rho^2" /> でくくると、括弧内は</p>
                        <BlockMath math="\begin{aligned} &\Big(1 + \frac{x^2}{\rho^2}\Big) + \frac{y^2 - x^2}{\rho^2} - \Big(1 + \frac{y^2}{\rho^2}\Big) \\ &= \frac{x^2 + y^2 - x^2 - y^2}{\rho^2} = 0 \end{aligned}" />
                        <p>となる（第 2 項は <InlineMath math="-2u_xu_yu_{xy} = 2\frac{xy}{\rho^2}\cdot\frac{y^2 - x^2}{\rho^2}" /> から来る）。よって極小曲面方程式を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="f = 1" />（<InlineMath math="0 < x < 1/2" />）、<InlineMath math="f = 0" />（<InlineMath math="1/2 < x < 1" />）とする。<InlineMath math="-u'' = f" /> を各区間で満たし、<InlineMath math="u(0) = u(1) = 0" /> を満たす <InlineMath math="C^1[0, 1]" /> の関数 <InlineMath math="u" /> を求め、<InlineMath math="\eta(0) = \eta(1) = 0" /> を満たす任意の <InlineMath math="C^1" /> 級関数 <InlineMath math="\eta" /> について <InlineMath math="\displaystyle \int_0^1u'\eta'\,dx = \int_0^1f\eta\,dx" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>左の区間では <InlineMath math="u = -\frac{x^2}{2} + Ax" />、右の区間では <InlineMath math="u(1) = 0" /> から <InlineMath math="u = B(1 - x)" /> である。<InlineMath math="x = 1/2" /> で値と導関数が一致する条件は</p>
                        <BlockMath math="\begin{aligned} -\frac{1}{8} + \frac{A}{2} &= \frac{B}{2}, \\ -\frac{1}{2} + A &= -B \end{aligned}" />
                        <p>で、<InlineMath math="A = 3/8" />、<InlineMath math="B = 1/8" /> である。よって</p>
                        <BlockMath math="u = \begin{cases} \frac{3x}{8} - \frac{x^2}{2} & (0 \le x \le \frac{1}{2}) \\ \frac{1 - x}{8} & (\frac{1}{2} \le x \le 1) \end{cases}" />
                        <p>である。各区間で部分積分すると</p>
                        <BlockMath math="\begin{aligned} \int_0^1u'\eta' &= \big[u'\eta\big]_0^{1/2} + \big[u'\eta\big]_{1/2}^1 \\ &\quad - \int_0^1u''\eta \end{aligned}" />
                        <p>で、<InlineMath math="\eta(0) = \eta(1) = 0" /> と <InlineMath math="u'" /> の <InlineMath math="1/2" /> での連続性から境界項は打ち消し合う。<InlineMath math="-u'' = f" />（各区間）なので <InlineMath math="\displaystyle \int_0^1u'\eta' = \int_0^1f\eta" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="-u'' = x" />、<InlineMath math="u(0) = u(1) = 0" /> に対し、基底 <InlineMath math="\varphi = x(1-x)" /> だけを用いたリッツ近似を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle a(\varphi, \varphi) = \int_0^1 (1 - 2x)^2 dx = 1/3" />、<InlineMath math="\displaystyle b = \int_0^1 x \cdot x(1-x)\, dx = 1/12" /> である。Theorem 8.4-2 (1) より <InlineMath math="s/3 = 1/12" />、<InlineMath math="s = 1/4" /> である。</p>
                        <p>よって近似解は <InlineMath math="u_1 = x(1-x)/4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="\Omega" /> を、区分的に滑らかな境界をもつ有界領域とする。<InlineMath math="f \in C(\bar{\Omega})" />、<InlineMath math="g \in C(\partial\Omega)" /> とし、<InlineMath math="u_1, u_2 \in C^2(\bar{\Omega})" /> がともに <InlineMath math="-\Delta u = f" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="u = g" />（<InlineMath math="\partial\Omega" /> 上）を満たすならば、<InlineMath math="u_1 = u_2" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w = u_1 - u_2 \in C^2(\bar{\Omega})" /> とおくと、<InlineMath math="\Omega" /> で <InlineMath math="\Delta w = 0" />、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="w = 0" /> である。<InlineMath math="\mathrm{div}(w\nabla w) = |\nabla w|^2 + w\Delta w" /> に発散定理を使うと</p>
                        <BlockMath math="\int_\Omega|\nabla w|^2\,dx = \int_{\partial\Omega}w\,\partial_\nu w\,dS - \int_\Omega w\Delta w\,dx = 0" />
                        <p>である。<InlineMath math="|\nabla w|^2" /> は連続で 0 以上なので、<InlineMath math="\Omega" /> 上で <InlineMath math="\nabla w = 0" /> である。<InlineMath math="\Omega" /> は連結なので <InlineMath math="w" /> は定数 <InlineMath math="c" /> で、<InlineMath math="w" /> は <InlineMath math="\bar{\Omega}" /> で連続、<InlineMath math="\partial\Omega" /> 上で 0 なので <InlineMath math="c = 0" /> である。よって <InlineMath math="u_1 = u_2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="\Omega \subset \mathbb{R}^2" /> を、区分的に滑らかな境界をもつ有界領域とし、<InlineMath math="\displaystyle A[v] = \int_\Omega\sqrt{1 + |\nabla v|^2}\,dx" /> とする。<InlineMath math="u_0 = ax + by + c" /> とし、<InlineMath math="v \in C^1(\bar{\Omega})" /> が <InlineMath math="\partial\Omega" /> 上で <InlineMath math="v = u_0" /> を満たすならば <InlineMath math="A[v] \ge A[u_0]" /> であり、等号は <InlineMath math="v = u_0" /> のときに限ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（狭義凸性）</b> <InlineMath math="\phi(p) = \sqrt{1 + |p|^2}" />（<InlineMath math="p \in \mathbb{R}^2" />）のヘッセ行列は</p>
                        <BlockMath math="\nabla^2\phi(p) = \frac{(1 + |p|^2)I - pp^{\mathsf{T}}}{(1 + |p|^2)^{3/2}}" />
                        <p>で、<InlineMath math="\xi \ne 0" /> について <InlineMath math="\xi^{\mathsf{T}}\nabla^2\phi\,\xi \propto (1 + |p|^2)|\xi|^2 - (p \cdot \xi)^2 \ge |\xi|^2 > 0" />（コーシー＝シュワルツ）なので正定値である。<InlineMath math="p_0, q \in \mathbb{R}^2" /> に対し、<InlineMath math="h(t) = \phi(p_0 + t(q - p_0))" /> に積分形の剰余つきテイラーの公式を使うと</p>
                        <BlockMath math="\begin{aligned} R(q) &:= \phi(q) - \phi(p_0) - \nabla\phi(p_0)\cdot(q - p_0) \\ &= \int_0^1(1 - t)h''(t)\,dt \end{aligned}" />
                        <p>で、<InlineMath math="q \ne p_0" /> なら <InlineMath math="h'' > 0" /> から <InlineMath math="R(q) > 0" />、<InlineMath math="q = p_0" /> なら <InlineMath math="R = 0" /> である。</p>
                        <p className="mt-4"><b>Step 2（比較）</b> <InlineMath math="p_0 = (a, b) = \nabla u_0" />、<InlineMath math="w = v - u_0" /> とおく。<InlineMath math="w \in C^1(\bar{\Omega})" />、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="w = 0" /> なので、発散定理から <InlineMath math="\displaystyle \int_\Omega w_x\,dx = \int_{\partial\Omega}w\nu_1\,dS = 0" />、同様に <InlineMath math="\displaystyle \int_\Omega w_y = 0" /> である。<InlineMath math="q = \nabla v" /> として Step 1 の式を積分すると、<InlineMath math="\nabla v - p_0 = \nabla w" /> なので</p>
                        <BlockMath math="\begin{aligned} A[v] - A[u_0] &= \nabla\phi(p_0)\cdot\int_\Omega\nabla w\,dx \\ &\quad + \int_\Omega R(\nabla v)\,dx \\ &= \int_\Omega R(\nabla v)\,dx \ge 0 \end{aligned}" />
                        <p>である（<InlineMath math="\nabla\phi(p_0)" /> は定数ベクトル）。</p>
                        <p className="mt-4"><b>Step 3（等号）</b> 等号なら、連続で 0 以上の関数 <InlineMath math="R(\nabla v)" /> の積分が 0 なので <InlineMath math="R(\nabla v) \equiv 0" />、Step 1 から <InlineMath math="\nabla v \equiv p_0" />、すなわち <InlineMath math="\nabla w \equiv 0" /> である。<InlineMath math="\Omega" /> は連結で <InlineMath math="w" /> は境界で 0 なので <InlineMath math="w = 0" />、<InlineMath math="v = u_0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={11}>
                    <p><InlineMath math="L > 0" />、<InlineMath math="f \in C[0, L]" /> とし、<InlineMath math="u \in C^2[0, L]" /> は <InlineMath math="-u'' = f" />、<InlineMath math="u(0) = u(L) = 0" /> を満たすとする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="u(0) = 0" /> を満たす任意の <InlineMath math="v \in C^1[0, L]" /> について <InlineMath math="\displaystyle \int_0^Lv^2\,dx \le \frac{L^2}{2}\int_0^Lv'^2\,dx" /> である。</p>
                    <p>(2) <InlineMath math="\displaystyle \int_0^Lu'^2\,dx \le \frac{L^2}{2}\int_0^Lf^2\,dx" /> である。</p>
                    <p>(3) このような <InlineMath math="u" /> はただ 1 つである。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle v(x) = \int_0^xv'(t)\,dt" /> にコーシー＝シュワルツの不等式を使うと <InlineMath math="\displaystyle v(x)^2 \le x\int_0^Lv'^2\,dt" /> である。<InlineMath math="0" /> から <InlineMath math="L" /> まで積分すると <InlineMath math="\displaystyle \int_0^Lx\,dx = L^2/2" /> から結論を得る（Proposition 8.3-2 の 1 変数版）。</p>
                        <p className="mt-4">(2) <InlineMath math="-u'' = f" /> に <InlineMath math="u" /> を掛けて積分し、<InlineMath math="u(0) = u(L) = 0" /> を使って部分積分すると</p>
                        <BlockMath math="\int_0^Lu'^2\,dx = \int_0^Lfu\,dx" />
                        <p>である。コーシー＝シュワルツの不等式と (1) から</p>
                        <BlockMath math="\begin{aligned} \int_0^Lu'^2 &\le \Big(\int_0^Lf^2\Big)^{1/2}\Big(\int_0^Lu^2\Big)^{1/2} \\ &\le \Big(\int_0^Lf^2\Big)^{1/2}\frac{L}{\sqrt{2}}\Big(\int_0^Lu'^2\Big)^{1/2} \end{aligned}" />
                        <p>である。<InlineMath math="\int u'^2 = 0" /> なら結論は明らかで、そうでなければ両辺を <InlineMath math="(\int u'^2)^{1/2}" /> で割って 2 乗すれば結論を得る。</p>
                        <p className="mt-4">(3) <InlineMath math="u_1, u_2" /> がともに条件を満たすとすると、<InlineMath math="w = u_1 - u_2" /> は <InlineMath math="-w'' = 0" />、<InlineMath math="w(0) = w(L) = 0" /> を満たす。(2) を <InlineMath math="f = 0" /> として <InlineMath math="w" /> に適用すると <InlineMath math="\int w'^2 = 0" />、(1) から <InlineMath math="\int w^2 = 0" /> で、<InlineMath math="w" /> は連続なので <InlineMath math="w = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="8" number={12}>
                    <p>リッツ近似 <InlineMath math="u_n" /> は、すべての <InlineMath math="v \in V_n" /> に対して <InlineMath math="a(u - u_n, v) = 0" /> を満たすこと（ガレルキン直交性）を示し、これを用いて <InlineMath math="\| u \|_a^2 = \| u_n \|_a^2 + \| u - u_n \|_a^2" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 8.4-2 (1) より、各 <InlineMath math="i" /> で <InlineMath math="a(u_n, \varphi_i) = \int f \varphi_i" /> である。一方、解 <InlineMath math="u" /> は部分積分により <InlineMath math="a(u, \varphi_i) = \int f \varphi_i" /> を満たす。引くと <InlineMath math="a(u - u_n, \varphi_i) = 0" /> となり、線形性から任意の <InlineMath math="v \in V_n" /> で成り立つ。</p>
                        <p><InlineMath math="u_n \in V_n" /> なので <InlineMath math="a(u - u_n, u_n) = 0" /> である。<InlineMath math="u = u_n + (u - u_n)" /> として展開すると、次を得る。</p>
                        <BlockMath math="a(u, u) = a(u_n, u_n) + a(u - u_n, u - u_n)" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
