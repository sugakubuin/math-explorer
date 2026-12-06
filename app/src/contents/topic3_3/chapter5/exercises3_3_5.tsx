import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_3_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>可測空間 <InlineMath math="(X, \mathcal{A})" />、<InlineMath math="(Y, \mathcal{B})" /> について、次を答えよ。</p>
                    <p>(1) 直積 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> の定義を述べよ。</p>
                    <p>(2) <InlineMath math="\sigma" />-有限な測度 <InlineMath math="\mu" />、<InlineMath math="\nu" /> の直積測度 <InlineMath math="\mu \otimes \nu" /> を特徴づける性質と、切り口による表示を述べよ。</p>
                    <ExerciseSolution>
                        <p>(1) 可測長方形 <InlineMath math="A \times B" />（<InlineMath math="A \in \mathcal{A}" />、<InlineMath math="B \in \mathcal{B}" />）全体が生成する <InlineMath math="\sigma" />-加法族である（Definition 5.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="\mu \otimes \nu" /> は <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> 上の測度で、すべての可測長方形について <InlineMath math="(\mu \otimes \nu)(A \times B) = \mu(A)\nu(B)" /> をみたすただ一つのものである。さらに <InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" /> について</p>
                        <BlockMath math="(\mu \otimes \nu)(E) = \int_X \nu(E_x) \, d\mu = \int_Y \mu(E^y) \, d\nu" />
                        <p>が成り立つ（Theorem 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="\sigma" />-有限な測度空間の直積上の関数 <InlineMath math="f" /> について、トネリの定理とフビニの定理がそれぞれ <InlineMath math="f" /> に課す仮定を述べ、2つの反復積分が等しいという結論がどちらでも得られることを説明せよ。また、可積分性を確かめずに順序を交換すると誤る例を1つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>トネリの定理（Theorem 5.3-1）は、<InlineMath math="f" /> が直積可測で <InlineMath math="[0, \infty]" /> に値をとることだけを仮定する。積分の値が <InlineMath math="\infty" /> でもよく、2つの反復積分と直積測度による積分はすべて等しい。</p>
                        <p className="mt-4">フビニの定理（Theorem 5.4-1）は、<InlineMath math="f" /> が直積可測で、<InlineMath math="\int |f| \, d(\mu \otimes \nu) < \infty" /> であることを仮定する。このとき a.e. の <InlineMath math="x" /> で切り口が可積分になり、2つの反復積分は直積測度による積分に等しい。</p>
                        <p className="mt-4">例：<InlineMath math="\mathbb{N} \times \mathbb{N}" /> 上で <InlineMath math="a_{n, n} = 1" />、<InlineMath math="a_{n, n+1} = -1" />、それ以外を <InlineMath math="0" /> とすると、行和の和は <InlineMath math="0" />、列和の和は <InlineMath math="1" /> である（Example 5.4-3）。ここでは <InlineMath math="\sum |a_{n, m}| = \infty" /> であり、フビニの定理の仮定がみたされない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>三角形 <InlineMath math="E = \{(x, y) \in \mathbb{R}^2 \mid 0 \le y \le x \le 1\}" /> について、切り口 <InlineMath math="E_x" /> と <InlineMath math="E^y" /> を求め、<InlineMath math="(\lambda \otimes \lambda)(E)" /> を2通りに計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le x \le 1" /> のとき <InlineMath math="E_x = [0, x]" />、それ以外で <InlineMath math="E_x = \emptyset" /> である。<InlineMath math="0 \le y \le 1" /> のとき <InlineMath math="E^y = [y, 1]" />、それ以外で <InlineMath math="E^y = \emptyset" /> である。<InlineMath math="E" /> は閉集合なので直積可測であり、Theorem 5.2-1 より</p>
                        <BlockMath math="\begin{aligned} (\lambda \otimes \lambda)(E) &= \int_0^1 \lambda(E_x) \, dx = \int_0^1 x \, dx = \frac{1}{2} \\ &= \int_0^1 \lambda(E^y) \, dy = \int_0^1 (1 - y) \, dy = \frac{1}{2} \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="X = \{1, 2, 3\}" /> 上の測度 <InlineMath math="\mu" /> を <InlineMath math="\mu(\{1\}) = 1" />、<InlineMath math="\mu(\{2\}) = 2" />、<InlineMath math="\mu(\{3\}) = 3" /> で、<InlineMath math="Y = \{a, b\}" /> 上の測度 <InlineMath math="\nu" /> を <InlineMath math="\nu(\{a\}) = 1" />、<InlineMath math="\nu(\{b\}) = 4" /> で定める（どちらも冪集合上の測度）。</p>
                    <BlockMath math="E = \{(1, a), (2, a), (2, b), (3, b)\}" />
                    <p>について、<InlineMath math="(\mu \otimes \nu)(E)" /> を <InlineMath math="x" /> の切り口と <InlineMath math="y" /> の切り口の2通りで計算し、一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x" /> の切り口は <InlineMath math="E_1 = \{a\}" />、<InlineMath math="E_2 = \{a, b\}" />、<InlineMath math="E_3 = \{b\}" /> なので、<InlineMath math="\nu(E_x)" /> はそれぞれ <InlineMath math="1, 5, 4" /> である。よって</p>
                        <BlockMath math="\int_X \nu(E_x) \, d\mu = 1 \cdot 1 + 5 \cdot 2 + 4 \cdot 3 = 23" />
                        <p>である。<InlineMath math="y" /> の切り口は <InlineMath math="E^a = \{1, 2\}" />、<InlineMath math="E^b = \{2, 3\}" /> なので、<InlineMath math="\mu(E^a) = 3" />、<InlineMath math="\mu(E^b) = 5" /> であり</p>
                        <BlockMath math="\int_Y \mu(E^y) \, d\nu = 3 \cdot 1 + 5 \cdot 4 = 23" />
                        <p>である。両者は一致し、<InlineMath math="(\mu \otimes \nu)(E) = 23" /> である（Theorem 5.2-1）。各点の測度の積 <InlineMath math="1 \cdot 1 + 2 \cdot 1 + 2 \cdot 4 + 3 \cdot 4 = 23" /> とも一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>積分の順序を交換して、次の反復積分の値を求めよ。順序の交換が正当であることも説明せよ。</p>
                    <BlockMath math="I = \int_0^\pi \Bigl(\int_x^\pi \frac{\sin y}{y} \, dy\Bigr) dx" />
                    <ExerciseSolution>
                        <p><InlineMath math="T = \{(x, y) \mid 0 \le x \le y \le \pi, \ y > 0\}" /> とし、<InlineMath math="f(x, y) = \frac{\sin y}{y} \mathbf{1}_T(x, y)" /> とする。<InlineMath math="0 < y \le \pi" /> で <InlineMath math="\sin y \ge 0" /> なので <InlineMath math="f \ge 0" /> であり、<InlineMath math="f" /> はボレル可測である。よってトネリの定理（Theorem 5.3-1）より順序を交換してよい。<InlineMath math="y" /> を固定すると <InlineMath math="x" /> の範囲は <InlineMath math="[0, y]" /> なので</p>
                        <BlockMath math="I = \int_0^\pi \frac{\sin y}{y} \cdot y \, dy = \int_0^\pi \sin y \, dy = 2" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="0 < a < b" /> とする。等式</p>
                    <BlockMath math="\frac{e^{-ax} - e^{-bx}}{x} = \int_a^b e^{-xt} \, dt \quad (x > 0)" />
                    <p>を用いて、次を示せ（フルラーニの積分）。</p>
                    <BlockMath math="\int_0^\infty \frac{e^{-ax} - e^{-bx}}{x} \, dx = \log \frac{b}{a}" />
                    <ExerciseSolution>
                        <p>等式は <InlineMath math="\displaystyle \int_a^b e^{-xt} \, dt = [-e^{-xt}/x]_{t=a}^{t=b}" /> から従う。<InlineMath math="g(x, t) = e^{-xt}" /> は <InlineMath math="(0, \infty) \times [a, b]" /> 上で正の連続関数なので、トネリの定理（Theorem 5.3-1）より</p>
                        <BlockMath math="\begin{aligned} \int_0^\infty \frac{e^{-ax} - e^{-bx}}{x} \, dx &= \int_a^b \Bigl(\int_0^\infty e^{-xt} \, dx\Bigr) dt \\ &= \int_a^b \frac{dt}{t} = \log \frac{b}{a} \end{aligned}" />
                        <p>である。左辺の被積分関数は <InlineMath math="x \to +0" /> で <InlineMath math="b - a" /> に近づき、広義積分を考えなくても非負値関数のルベーグ積分として値が定まる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="a, b, c > 0" /> とする。正則行列による体積の変化の公式 <InlineMath math="\lambda_n(T(E)) = |\det T| \lambda_n(E)" />（Theorem 5.5-1）を用いて、次を求めよ。単位円板の面積 <InlineMath math="\pi" /> と単位球の体積 <InlineMath math="4\pi/3" /> は既知としてよい。</p>
                    <p>(1) 楕円板 <InlineMath math="\{(x, y) \mid x^2/a^2 + y^2/b^2 \le 1\}" /> の面積</p>
                    <p>(2) 楕円体 <InlineMath math="\{(x, y, z) \mid x^2/a^2 + y^2/b^2 + z^2/c^2 \le 1\}" /> の体積</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="T = \mathrm{diag}(a, b)" /> とすると、<InlineMath math="(u, v) \mapsto (au, bv)" /> は単位円板 <InlineMath math="D" /> を楕円板に移す。実際、<InlineMath math="(x, y) = (au, bv)" /> について <InlineMath math="x^2/a^2 + y^2/b^2 = u^2 + v^2" /> である。<InlineMath math="\det T = ab" /> なので、面積は <InlineMath math="ab \cdot \pi = \pi ab" /> である。</p>
                        <p className="mt-4">(2) 同様に <InlineMath math="T = \mathrm{diag}(a, b, c)" /> は単位球を楕円体に移し、<InlineMath math="\det T = abc" /> なので、体積は <InlineMath math="4\pi abc / 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を <InlineMath math="\sigma" />-有限な測度空間、<InlineMath math="f" /> を可測関数、<InlineMath math="0 < p < \infty" /> とする。次を証明せよ。</p>
                    <BlockMath math="\int_X |f|^p \, d\mu = p \int_0^\infty t^{p-1} \mu(\{|f| > t\}) \, dt" />
                    <ExerciseSolution>
                        <p><InlineMath math="E = \{(x, t) \in X \times [0, \infty) \mid t < |f(x)|\}" /> とおく。<InlineMath math="t < |f(x)|" /> となるのは <InlineMath math="t < r < |f(x)|" /> となる有理数 <InlineMath math="r > 0" /> が存在するときなので</p>
                        <BlockMath math="E = \bigcup_{r \in \mathbb{Q}, \, r > 0} \{|f| > r\} \times [0, r)" />
                        <p>であり、<InlineMath math="E" /> は直積可測である。<InlineMath math="g(x, t) = p t^{p-1} \mathbf{1}_E(x, t)" /> は非負値の直積可測関数である（<InlineMath math="t \mapsto pt^{p-1}" /> は <InlineMath math="(0, \infty)" /> 上連続で、<InlineMath math="t = 0" /> は零集合）。</p>
                        <p className="mt-4"><InlineMath math="x" /> を固定すると <InlineMath math="E_x = [0, |f(x)|)" /> なので</p>
                        <BlockMath math="\int_0^\infty g(x, t) \, dt = \int_0^{|f(x)|} p t^{p-1} \, dt = |f(x)|^p" />
                        <p>である（<InlineMath math="|f(x)| = \infty" /> のときも両辺 <InlineMath math="\infty" />）。<InlineMath math="t" /> を固定すると <InlineMath math="E^t = \{|f| > t\}" /> なので</p>
                        <BlockMath math="\int_X g(x, t) \, d\mu = p t^{p-1} \mu(\{|f| > t\})" />
                        <p>である。<InlineMath math="\mu" /> と <InlineMath math="[0, \infty)" /> 上のルベーグ測度はともに <InlineMath math="\sigma" />-有限なので、トネリの定理（Theorem 5.3-1）より2つの反復積分は等しく、主張が従う。<InlineMath math="p = 1" /> の場合が層別表示（Corollary 5.3-1）である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="f, g" /> を <InlineMath math="\mathbb{R}" /> 上の可積分なボレル可測関数とする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="(x, y) \mapsto f(x - y) g(y)" /> は <InlineMath math="\mathcal{B}(\mathbb{R}^2)" /> 可測で、<InlineMath math="\lambda \otimes \lambda" /> について可積分である。</p>
                    <p>(2) a.e. の <InlineMath math="x" /> について <InlineMath math="\displaystyle (f * g)(x) = \int_{\mathbb{R}} f(x - y) g(y) \, dy" /> が定まり、<InlineMath math="f * g" /> は可積分で <InlineMath math="\|f * g\|_1 \le \|f\|_1 \|g\|_1" /> をみたす。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（可測性）</b>：<InlineMath math="s(x, y) = x - y" /> と射影 <InlineMath math="p_2(x, y) = y" /> は連続なので、ボレル集合の逆像はボレル集合である。よって <InlineMath math="f \circ s" /> と <InlineMath math="g \circ p_2" /> は <InlineMath math="\mathcal{B}(\mathbb{R}^2)" /> 可測であり、その積 <InlineMath math="F(x, y) = f(x - y) g(y)" /> も可測である。<InlineMath math="\mathcal{B}(\mathbb{R}^2) = \mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R})" />（Proposition 5.1-3）なので、<InlineMath math="F" /> は直積可測である。</p>
                        <p className="mt-4"><b>Step 2（平行移動不変性）</b>：ボレル集合 <InlineMath math="A" /> について <InlineMath math="\int \mathbf{1}_A(x - y) \, dx = \lambda(A + y) = \lambda(A)" />（Proposition 1.4-2）である。線形性で非負値単関数に、単調収束定理で非負値可測関数に広げると、<InlineMath math="\int |f(x - y)| \, dx = \|f\|_1" /> がすべての <InlineMath math="y" /> で成り立つ。</p>
                        <p className="mt-4"><b>Step 3（可積分性）</b>：<InlineMath math="|F|" /> にトネリの定理（Theorem 5.3-1）を適用し、<InlineMath math="x" /> で先に積分すると、Step 2 より</p>
                        <BlockMath math="\begin{aligned} \int |F| \, d(\lambda \otimes \lambda) &= \int |g(y)| \Bigl(\int |f(x - y)| \, dx\Bigr) dy \\ &= \|f\|_1 \|g\|_1 < \infty \end{aligned}" />
                        <p>である。よって (1) が成り立つ。</p>
                        <p className="mt-4"><b>Step 4（たたみ込み）</b>：フビニの定理（Theorem 5.4-1）より、a.e. の <InlineMath math="x" /> で <InlineMath math="F(x, \cdot)" /> は可積分なので <InlineMath math="(f * g)(x)" /> が定まり、<InlineMath math="f * g" />（残りの零集合では <InlineMath math="0" /> とする）は可積分である。さらに</p>
                        <BlockMath math="\begin{aligned} \|f * g\|_1 &\le \int \Bigl(\int |F(x, y)| \, dy\Bigr) dx \\ &= \int |F| \, d(\lambda \otimes \lambda) = \|f\|_1 \|g\|_1 \end{aligned}" />
                        <p>である。1行目は <InlineMath math="|\int F(x, y) \, dy| \le \int |F(x, y)| \, dy" />、2行目はトネリの定理による。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="A > 0" /> について <InlineMath math="\displaystyle S(A) = \int_0^A \frac{\sin x}{x} \, dx" /> とする。<InlineMath math="(0, A) \times (0, \infty)" /> 上の関数 <InlineMath math="e^{-xy} \sin x" /> を用いて、次を証明せよ。</p>
                    <BlockMath math="\lim_{A \to \infty} S(A) = \frac{\pi}{2}" />
                    <ExerciseSolution>
                        <p><b>Step 1（可積分性）</b>：<InlineMath math="F(x, y) = e^{-xy} \sin x" /> は連続である。<InlineMath math="x \in (0, A)" /> を固定すると</p>
                        <BlockMath math="\int_0^\infty |F(x, y)| \, dy = \frac{|\sin x|}{x} \le 1" />
                        <p>なので、トネリの定理（Theorem 5.3-1）より <InlineMath math="\int |F| \le A < \infty" /> であり、<InlineMath math="F" /> は <InlineMath math="(0, A) \times (0, \infty)" /> 上で可積分である。</p>
                        <p className="mt-4"><b>Step 2（順序交換）</b>：<InlineMath math="\displaystyle \int_0^\infty e^{-xy} \, dy = 1/x" /> より、<InlineMath math="y" /> で先に積分すると <InlineMath math="S(A)" /> になる。<InlineMath math="x" /> で先に積分するため、<InlineMath math="\frac{d}{dx}\bigl[-e^{-xy}(y \sin x + \cos x)\bigr] = (1 + y^2) e^{-xy} \sin x" /> を用いると</p>
                        <BlockMath math="\int_0^A e^{-xy} \sin x \, dx = \frac{1 - e^{-Ay}(y \sin A + \cos A)}{1 + y^2}" />
                        <p>である。フビニの定理（Theorem 5.4-1）より2つの反復積分は等しいので</p>
                        <BlockMath math="\begin{aligned} S(A) &= \int_0^\infty \frac{dy}{1 + y^2} - R(A) = \frac{\pi}{2} - R(A), \\ R(A) &= \int_0^\infty \frac{e^{-Ay}(y \sin A + \cos A)}{1 + y^2} \, dy \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（剰余項の評価）</b>：<InlineMath math="y \ge 0" /> で <InlineMath math="2(1 + y^2) - (y + 1) = 2y^2 - y + 1 > 0" /> なので <InlineMath math="(y + 1)/(1 + y^2) < 2" /> であり</p>
                        <BlockMath math="\begin{aligned} |R(A)| &\le \int_0^\infty \frac{(y + 1)e^{-Ay}}{1 + y^2} \, dy \\ &\le 2 \int_0^\infty e^{-Ay} \, dy = \frac{2}{A} \end{aligned}" />
                        <p>である。よって <InlineMath math="A \to \infty" /> で <InlineMath math="R(A) \to 0" /> となり、<InlineMath math="S(A) \to \pi/2" /> である。なお <InlineMath math="\sin x / x" /> は <InlineMath math="(0, \infty)" /> 上でルベーグ可積分でないので、この極限は広義積分の意味である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
