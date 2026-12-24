import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_3_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="X = \{u \in C^2[0, \pi] : u(0) = u(\pi) = 0\}" />、<InlineMath math="Y = C[0, \pi]" />、<InlineMath math="F(\lambda, u) = u'' + \lambda(u - u^3)" /> とする。<InlineMath math="(\lambda_0, 0) = (1, 0)" /> で、クランドール＝ラビノヴィッツの定理の 3 つの仮定（核が 1 次元、値域が閉で余次元 1、<InlineMath math="F_{\lambda u}x_0 \notin R(L)" />）が成り立つことを確かめよ。ただし、<InlineMath math="h \in Y" /> に対し、<InlineMath math="v'' + v = h" />、<InlineMath math="v(0) = v(\pi) = 0" /> が解をもつための必要十分条件は <InlineMath math="\displaystyle \int_0^\pi h\sin x\, dx = 0" /> であることを用いてよい。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L = F_u(1, 0) = \dfrac{d^2}{dx^2} + 1" /> である。<InlineMath math="v'' + v = 0" />、<InlineMath math="v(0) = v(\pi) = 0" /> の解は <InlineMath math="v = c\sin x" /> なので、<InlineMath math="N(L) = \operatorname{span}\{\sin x\}" /> で、1 次元である。</p>
                        <p>与えられた可解条件から、<InlineMath math="\displaystyle R(L) = \left\{h \in Y : \displaystyle \int_0^\pi h\sin x\, dx = 0\right\}" /> である。これは <InlineMath math="Y" /> の閉部分空間で、連続な線形汎関数 <InlineMath math="\displaystyle h \mapsto \displaystyle \int_0^\pi h\sin x\, dx" /> の核なので、余次元は 1 である。</p>
                        <p><InlineMath math="F_{\lambda u}(1, 0)x_0 = x_0 = \sin x" /> であり、<InlineMath math="\displaystyle \int_0^\pi\sin^2x\, dx = \dfrac{\pi}{2} \ne 0" /> なので、<InlineMath math="\sin x \notin R(L)" /> である。したがって、3 つの仮定がすべて成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>エラスティカ <InlineMath math="\theta'' + \lambda\sin\theta = 0" />、<InlineMath math="\theta'(0) = \theta'(1) = 0" /> について、<InlineMath math="k = 1" /> で <InlineMath math="\theta(0) = \theta_0 = 1.5" /> の解を考える。<InlineMath math="\kappa = \sin(\theta_0/2) = 0.6816" />、<InlineMath math="K(\kappa) = 1.8252" />、<InlineMath math="E(\kappa) = 1.3682" /> として、荷重 <InlineMath math="\lambda" />、比 <InlineMath math="\lambda/\pi^2" />、最大のたわみ <InlineMath math="y_{\max}" />、縮み <InlineMath math="1 - x(1)" /> を求めよ。また、近似式 <InlineMath math="\lambda/\pi^2 \approx 1 + \theta_0^2/8" /> との差を述べよ。（Theorem 4.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda = 4K^2 = 4 \times 1.8252^2 \approx 13.325" /> であり、<InlineMath math="\pi^2 \approx 9.8696" /> なので、<InlineMath math="\lambda/\pi^2 \approx 1.350" /> である。</p>
                        <p>たわみは <InlineMath math="y_{\max} = \dfrac{\kappa}{K} = \dfrac{0.6816}{1.8252} \approx 0.3735" /> である。縮みは <InlineMath math="2\left(1 - \dfrac{E}{K}\right) = 2\left(1 - \dfrac{1.3682}{1.8252}\right) \approx 0.5007" /> である。</p>
                        <p>近似式では、<InlineMath math="1 + \dfrac{1.5^2}{8} = 1.28125" /> であり、厳密値 <InlineMath math="1.350" /> との差は約 <InlineMath math="0.069" />（約 <InlineMath math="5\%" />）である。傾き <InlineMath math="\theta_0 = 1.5" /> は、<InlineMath math="\theta_0 \to 0" /> の展開が十分によい範囲を超えている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="F(\lambda, u) = u'' + \lambda(u + u^2)" /> を、<InlineMath math="X = \{u \in C^2[0, \pi] : u(0) = u(\pi) = 0\}" /> 上で考える。<InlineMath math="\displaystyle \ell(h) = \dfrac{2}{\pi}\displaystyle \int_0^\pi h\sin x\, dx" /> として、<InlineMath math="\lambda_0 = 1" />、<InlineMath math="x_0 = \sin x" /> における <InlineMath math="a" />、<InlineMath math="b_2" /> を求め、分岐曲線の <InlineMath math="\lambda(s)" /> を <InlineMath math="s" /> の 1 次の項まで書け。（Theorem 4.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_{\lambda u}(1, 0)x_0 = x_0 = \sin x" /> なので、<InlineMath math="\displaystyle a = \ell(\sin x) = \dfrac{2}{\pi}\displaystyle \int_0^\pi\sin^2x\, dx = 1" /> である。</p>
                        <p><InlineMath math="F_{uu}[v, v] = 2\lambda v^2" /> なので、<InlineMath math="F_{uu}[x_0, x_0] = 2\sin^2x" /> であり、次を得る。</p>
                        <BlockMath math="b_2 = \frac{1}{2}\ell(2\sin^2x) = \frac{2}{\pi}\int_0^\pi\sin^3x\, dx = \frac{2}{\pi}\cdot\frac{4}{3} = \frac{8}{3\pi}" />
                        <p><InlineMath math="b_2 \ne 0" /> なので、<InlineMath math="\lambda(s) = 1 - \dfrac{b_2}{a}s + o(s) = 1 - \dfrac{8}{3\pi}s + o(s) \approx 1 - 0.8488s" /> である。ロジスティック型の <InlineMath math="u - u^2" /> では符号が逆で、分岐の向きが反転する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="F(\lambda, x, y) = ((1 - \lambda)x + y^2,\ 2y + x^2)" /> を <InlineMath math="\mathbb{R}^2" /> への写像とする。<InlineMath math="(\lambda, x, y) = (1, 0, 0)" /> の近くで、<InlineMath math="F = 0" /> の解をすべて求め、クランドール＝ラビノヴィッツの定理の分岐曲線 <InlineMath math="(\lambda(s), x(s), y(s))" /> を書け。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p>第 2 成分から <InlineMath math="y = -\dfrac{x^2}{2}" /> である。第 1 成分に代入すると、<InlineMath math="(1 - \lambda)x + \dfrac{x^4}{4} = 0" />、すなわち <InlineMath math="x\left(1 - \lambda + \dfrac{x^3}{4}\right) = 0" /> を得る。</p>
                        <p><InlineMath math="x = 0" /> ならば <InlineMath math="y = 0" /> で、自明解 <InlineMath math="(\lambda, 0, 0)" /> である。<InlineMath math="x \ne 0" /> ならば <InlineMath math="\lambda = 1 + \dfrac{x^3}{4}" /> で、<InlineMath math="x = s" /> とおくと、非自明解は次のとおりである。</p>
                        <BlockMath math="\lambda(s) = 1 + \frac{s^3}{4}, \qquad x(s) = s, \qquad y(s) = -\frac{s^2}{2}" />
                        <p>実際、<InlineMath math="L = F_{(x, y)}(1, 0, 0) = \operatorname{diag}(0, 2)" /> の核は <InlineMath math="x_0 = (1, 0)" /> の 1 次元、値域は第 2 成分の軸で余次元 1 であり、<InlineMath math="F_{\lambda(x, y)}x_0 = (-1, 0) \notin R(L)" /> である。定理の 3 つの仮定が成り立ち、近くの零点は、自明解とこの曲線だけである。<InlineMath math="x_0" /> の成分 <InlineMath math="x(s) = s" /> と <InlineMath math="y(s) = -s^2/2" /> は、<InlineMath math="y = r(s)" /> の形（<InlineMath math="r(0) = 0" />、<InlineMath math="r'(0) = 0" />）になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>エラスティカ（<InlineMath math="k = 1" />）の荷重が <InlineMath math="\lambda = 2\pi^2" /> になるのは、<InlineMath math="K(\kappa) = \dfrac{\pi}{\sqrt{2}} \approx 2.2214" /> のときである。<InlineMath math="K(0.8852) \approx 2.2214" /> と認めて、対応する端点の傾き <InlineMath math="\theta_0" /> を求めよ。また、その結果が、<InlineMath math="\lambda/\pi^2" /> が <InlineMath math="\theta_0" /> の増加関数であることと合っていることを、<InlineMath math="\theta_0 = 2" /> での値 <InlineMath math="\lambda/\pi^2 \approx 1.766" /> と比べて確かめよ。（Theorem 4.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda = 4K^2 = 2\pi^2" /> から <InlineMath math="K = \dfrac{\pi}{\sqrt{2}} \approx 2.2214" /> を得る。<InlineMath math="K(0.8852) \approx 2.2214" /> なので、<InlineMath math="\kappa = 0.8852" /> であり、<InlineMath math="\kappa = \sin\dfrac{\theta_0}{2}" /> から、<InlineMath math="\theta_0 = 2\arcsin 0.8852 \approx 2.174" />（約 <InlineMath math="124.6" /> 度）である。</p>
                        <p><InlineMath math="\theta_0 = 2" /> では <InlineMath math="\lambda/\pi^2 \approx 1.766" /> であり、<InlineMath math="\theta_0 \approx 2.174 > 2" /> では <InlineMath math="\lambda/\pi^2 = 2 > 1.766" /> である。<InlineMath math="K(\kappa)" /> は <InlineMath math="\kappa" /> について増加するので、<InlineMath math="\theta_0" /> が大きいほど荷重が大きいという関係と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="u \in C^2[0, \pi]" /> が、<InlineMath math="u'' + \lambda(u - u^3) = 0" />、<InlineMath math="u(0) = u(\pi) = 0" />、<InlineMath math="\lambda > 0" /> の解であるとする。次の 2 つを示せ。（Theorem 4.1-1）</p>
                    <p>（i）<InlineMath math="u" /> が <InlineMath math="[0, \pi]" /> で最大値 <InlineMath math="M > 0" /> をとるなら <InlineMath math="M \le 1" /> である。</p>
                    <p>（ii）<InlineMath math="u > 0" />（<InlineMath math="0 < x < \pi" />）ならば <InlineMath math="\lambda > 1" /> である。</p>
                    <ExerciseSolution>
                        <p>（i）最大値を、内点 <InlineMath math="x_1 \in (0, \pi)" /> でとる（端点では <InlineMath math="u = 0" /> なので、<InlineMath math="M > 0" /> なら内点である）。<InlineMath math="u'(x_1) = 0" />、<InlineMath math="u''(x_1) \le 0" /> なので、方程式から <InlineMath math="\lambda(M - M^3) = -u''(x_1) \ge 0" /> である。<InlineMath math="\lambda > 0" />、<InlineMath math="M > 0" /> なので、<InlineMath math="1 - M^2 \ge 0" /> であり、<InlineMath math="M \le 1" /> である。</p>
                        <p>（ii）方程式に <InlineMath math="\sin x" /> をかけて <InlineMath math="[0, \pi]" /> で積分する。<InlineMath math="u(0) = u(\pi) = 0" /> を使って 2 回部分積分すると、<InlineMath math="\displaystyle \int_0^\pi u''\sin x\, dx = -\int_0^\pi u\sin x\, dx" /> である。したがって、次を得る。</p>
                        <BlockMath math="(\lambda - 1)\int_0^\pi u\sin x\, dx = \lambda\int_0^\pi u^3\sin x\, dx" />
                        <p><InlineMath math="u > 0" /> のとき、右辺は正で、<InlineMath math="\displaystyle \int_0^\pi u\sin x\, dx > 0" /> なので、<InlineMath math="\lambda - 1 > 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>エラスティカで <InlineMath math="k = 2" />、<InlineMath math="\theta_0 = 1" /> の解の荷重 <InlineMath math="\lambda" /> を、<InlineMath math="\kappa = \sin\dfrac{1}{2}" />、<InlineMath math="K(\kappa) = 1.6750" /> として求めよ。また、<InlineMath math="\theta" /> の零点の個数を述べ、分岐点 <InlineMath math="\lambda_2 = 4\pi^2" /> での展開 <InlineMath math="\lambda \approx 4\pi^2\left(1 + \dfrac{s^2}{8}\right)" />（<InlineMath math="s \approx \theta_0" />）と比べよ。（Theorem 4.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda = 4k^2K^2 = 16 \times 1.6750^2 \approx 44.89" /> である。<InlineMath math="k = 2" /> なので、<InlineMath math="\theta" /> の零点は 2 個である。</p>
                        <p>展開では、<InlineMath math="4\pi^2\left(1 + \dfrac{1}{8}\right) = 39.478 \times 1.125 \approx 44.41" /> である。厳密値 <InlineMath math="44.89" /> との差は約 <InlineMath math="0.48" />（約 <InlineMath math="1\%" />）で、<InlineMath math="k = 1" /> の場合と同じく、展開は、小さい <InlineMath math="\theta_0" /> でよい近似になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="g : U \to \mathbb{R}" /> を、<InlineMath math="(\lambda_0, 0)" /> の近傍 <InlineMath math="U \subset \mathbb{R}^2" /> 上の <InlineMath math="C^2" /> 級の関数で、<InlineMath math="g(\lambda, 0) = 0" />、<InlineMath math="g_x(\lambda_0, 0) = 0" />、<InlineMath math="g_{\lambda x}(\lambda_0, 0) \ne 0" /> を満たすものとする。このとき、<InlineMath math="(\lambda_0, 0)" /> の近傍で、<InlineMath math="x \ne 0" /> の零点は、<InlineMath math="C^1" /> 級の関数 <InlineMath math="\lambda = \varphi(x)" />（<InlineMath math="\varphi(0) = \lambda_0" />）のグラフ上にあることを証明せよ。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(\lambda, 0) = 0" /> なので、<InlineMath math="\displaystyle g(\lambda, x) = \displaystyle \int_0^1\dfrac{d}{dt}g(\lambda, tx)\, dt = x\int_0^1g_x(\lambda, tx)\, dt" /> である。そこで、<InlineMath math="\displaystyle h(\lambda, x) = \displaystyle \int_0^1g_x(\lambda, tx)\, dt" /> とおくと、<InlineMath math="g = xh" /> である。</p>
                        <p><InlineMath math="g \in C^2" /> なので、<InlineMath math="g_x \in C^1" /> であり、<InlineMath math="h" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="h(\lambda_0, 0) = g_x(\lambda_0, 0) = 0" /> で、<InlineMath math="h_\lambda(\lambda_0, 0) = g_{x\lambda}(\lambda_0, 0) \ne 0" /> である。</p>
                        <p>陰関数定理から、<InlineMath math="(\lambda_0, 0)" /> の近傍で、<InlineMath math="h(\lambda, x) = 0" /> の零点は、<InlineMath math="C^1" /> 級の関数 <InlineMath math="\lambda = \varphi(x)" />（<InlineMath math="\varphi(0) = \lambda_0" />）のグラフに限られる。<InlineMath math="x \ne 0" /> のとき、<InlineMath math="g(\lambda, x) = 0" /> と <InlineMath math="h(\lambda, x) = 0" /> は同値なので、<InlineMath math="x \ne 0" /> の零点は、このグラフ上にある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="u \in H_0^1(0, \pi)" /> が、<InlineMath math="u'' + \lambda(u - u^3) = 0" />、<InlineMath math="u(0) = u(\pi) = 0" /> の非自明な解（<InlineMath math="u \not\equiv 0" />）で、<InlineMath math="\lambda > 0" /> であるとする。このとき、<InlineMath math="\lambda > 1" /> であることを証明せよ。ただし、<InlineMath math="H_0^1(0, \pi)" /> の関数 <InlineMath math="v" /> について、<InlineMath math="\displaystyle \int_0^\pi v'^2\, dx \ge \int_0^\pi v^2\, dx" /> が成り立つ（ポアンカレ不等式、最良の定数は <InlineMath math="1" />）ことを用いてよい。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p>方程式に <InlineMath math="u" /> をかけて <InlineMath math="[0, \pi]" /> で積分し、<InlineMath math="u(0) = u(\pi) = 0" /> で部分積分すると、次を得る。</p>
                        <BlockMath math="-\int_0^\pi u'^2\, dx + \lambda\int_0^\pi u^2\, dx - \lambda\int_0^\pi u^4\, dx = 0" />
                        <p>すなわち、<InlineMath math="\displaystyle \int_0^\pi u'^2\, dx = \lambda\int_0^\pi u^2\, dx - \lambda\int_0^\pi u^4\, dx" /> である。ポアンカレ不等式から、左辺は <InlineMath math="\displaystyle \int_0^\pi u^2\, dx" /> 以上なので、次が成り立つ。</p>
                        <BlockMath math="\int_0^\pi u^2\, dx \le \lambda\int_0^\pi u^2\, dx - \lambda\int_0^\pi u^4\, dx" />
                        <p><InlineMath math="u \not\equiv 0" /> で、<InlineMath math="u" /> は連続なので、<InlineMath math="\displaystyle \int_0^\pi u^4\, dx > 0" /> である。<InlineMath math="\lambda > 0" /> なので、上の不等式の右辺は、<InlineMath math="\displaystyle \lambda\int_0^\pi u^2\, dx" /> より真に小さく、次を得る。</p>
                        <BlockMath math="\int_0^\pi u^2\, dx < \lambda\int_0^\pi u^2\, dx" />
                        <p><InlineMath math="\displaystyle \int_0^\pi u^2\, dx > 0" /> で割って、<InlineMath math="\lambda > 1" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>エラスティカの <InlineMath math="k = 1" /> の枝について、<InlineMath math="\kappa = \sin\dfrac{\theta_0}{2}" />（<InlineMath math="0 < \theta_0 < \pi" />）に対し <InlineMath math="\lambda(\theta_0) = 4K(\kappa)^2" /> とおく。<InlineMath math="\lambda" /> は <InlineMath math="(0, \pi)" /> から <InlineMath math="(\pi^2, \infty)" /> への狭義増加な全単射であることを証明せよ。特に、<InlineMath math="\pi^2 < \lambda" /> の各値に対し、この枝の解（<InlineMath math="\theta_0 > 0" />）はただ 1 つである。（Theorem 4.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle K(\kappa) = \displaystyle \int_0^{\pi/2}\dfrac{d\varphi}{\sqrt{1 - \kappa^2\sin^2\varphi}}" /> とする。<InlineMath math="0 \le \kappa_1 < \kappa_2 < 1" /> のとき、各 <InlineMath math="\varphi \in (0, \pi/2]" /> で、<InlineMath math="\dfrac{1}{\sqrt{1 - \kappa_1^2\sin^2\varphi}} < \dfrac{1}{\sqrt{1 - \kappa_2^2\sin^2\varphi}}" /> なので、<InlineMath math="K(\kappa_1) < K(\kappa_2)" /> である。したがって、<InlineMath math="K" /> は <InlineMath math="[0, 1)" /> で狭義増加である。<InlineMath math="\kappa = \sin\dfrac{\theta_0}{2}" /> は、<InlineMath math="\theta_0 \in (0, \pi)" /> で狭義増加で、<InlineMath math="(0, 1)" /> に写すので、<InlineMath math="\lambda(\theta_0) = 4K(\kappa)^2" /> も、<InlineMath math="\theta_0" /> について狭義増加である（<InlineMath math="K > 0" />）。</p>
                        <p><InlineMath math="\kappa = 0" /> では <InlineMath math="K(0) = \dfrac{\pi}{2}" /> で、<InlineMath math="4K(0)^2 = \pi^2" /> である。<InlineMath math="K" /> の狭義増加性から、<InlineMath math="\theta_0 > 0" /> のとき <InlineMath math="\lambda > \pi^2" /> である。</p>
                        <p>被積分関数は連続で、<InlineMath math="\kappa" /> について連続なので、<InlineMath math="K" /> は <InlineMath math="[0, 1)" /> で連続である（積分記号下の極限）。したがって、<InlineMath math="\lambda" /> は <InlineMath math="(0, \pi)" /> で連続である。</p>
                        <p><InlineMath math="\kappa \to 1" /> で、単調収束定理から、<InlineMath math="\displaystyle K(\kappa) \to \displaystyle \int_0^{\pi/2}\dfrac{d\varphi}{\cos\varphi} = \infty" /> である。よって、<InlineMath math="\lambda \to \infty" /> である。</p>
                        <p>連続で狭義増加で、<InlineMath math="\theta_0 \to 0" /> で <InlineMath math="\pi^2" />、<InlineMath math="\theta_0 \to \pi" /> で <InlineMath math="\infty" /> に近づくので、中間値の定理から、<InlineMath math="\lambda" /> は <InlineMath math="(0, \pi)" /> から <InlineMath math="(\pi^2, \infty)" /> への全単射である。各 <InlineMath math="\lambda > \pi^2" /> に対し、<InlineMath math="\theta_0 > 0" /> はただ 1 つに決まる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
