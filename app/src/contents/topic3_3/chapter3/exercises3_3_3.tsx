import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_3_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> について、次の定義を述べよ。</p>
                    <p>(1) 非負値単関数 <InlineMath math="s" /> の積分 <InlineMath math="\int s \, d\mu" /></p>
                    <p>(2) 非負値可測関数 <InlineMath math="f: X \to [0, \infty]" /> の積分 <InlineMath math="\int f \, d\mu" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="s" /> の標準形を <InlineMath math="\displaystyle s = \sum_{i=1}^m a_i \mathbf{1}_{A_i}" />（<InlineMath math="a_i \ge 0" /> は相異なり <InlineMath math="A_i = \{s = a_i\}" />）とするとき、</p>
                        <BlockMath math="\int s \, d\mu = \sum_{i=1}^m a_i \mu(A_i)" />
                        <p>と定める。ここで <InlineMath math="0 \cdot \infty = 0" /> と約束する（Definition 3.1-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="0 \le s \le f" /> を満たす単関数 <InlineMath math="s" /> の積分の上限として定める（Definition 3.2-1）。</p>
                        <BlockMath math="\int f \, d\mu = \sup \Bigl\{\int s \, d\mu \Bigm| 0 \le s \le f\Bigr\}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>可測関数 <InlineMath math="f" /> がルベーグ可積分であることの定義と、そのときの積分 <InlineMath math="\int f \, d\mu" /> の定義を述べよ。また、条件 <InlineMath math="\int |f| \, d\mu < \infty" /> を課す理由を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\int |f| \, d\mu < \infty" /> となるとき <InlineMath math="f" /> を可積分といい、正部分 <InlineMath math="f^+" /> と負部分 <InlineMath math="f^-" /> を用いて</p>
                        <BlockMath math="\int f \, d\mu = \int f^+ \, d\mu - \int f^- \, d\mu" />
                        <p>と定める（Definition 3.5-1）。</p>
                        <p className="mt-4"><InlineMath math="|f| = f^+ + f^-" /> と加法性（Corollary 3.3-1）より、<InlineMath math="\int |f| < \infty" /> ならば <InlineMath math="\int f^+" /> と <InlineMath math="\int f^-" /> がともに有限になり、差に <InlineMath math="\infty - \infty" /> が現れない。この条件により、積分が実数として定まり、線形性（Proposition 3.5-1）が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>ルベーグ測度 <InlineMath math="\lambda" /> に関する次の単関数の積分を求めよ。</p>
                    <BlockMath math="s = \mathbf{1}_{[0, 2]} + 2 \cdot \mathbf{1}_{[1, 4]} + 5 \cdot \mathbf{1}_{\mathbb{Q}}" />
                    <ExerciseSolution>
                        <p>集合が重なっていても、非負係数の表示から積分を計算してよい（Lemma 3.1-1）。</p>
                        <BlockMath math="\begin{aligned} \int s \, d\lambda &= 1 \cdot \lambda([0, 2]) + 2 \cdot \lambda([1, 4]) + 5 \cdot \lambda(\mathbb{Q}) \\ &= 2 + 6 + 0 = 8 \end{aligned}" />
                        <p>である。<InlineMath math="\lambda(\mathbb{Q}) = 0" /> なので、有理数上の値 <InlineMath math="5" /> は積分に寄与しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="(0, 1]" /> 上の <InlineMath math="f(x) = x^{-1/2}" /> について、ルベーグ積分 <InlineMath math="\displaystyle \int_{(0, 1]} f \, d\lambda" /> を求めよ。また、マルコフの不等式から得られる <InlineMath math="\lambda(\{f \ge 4\})" /> の上界と、実際の値を比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_n = f \mathbf{1}_{[1/n, 1]}" /> は非負値可測関数の増大列で、各点で <InlineMath math="f" /> に収束する。<InlineMath math="f" /> は <InlineMath math="[1/n, 1]" /> 上で連続なので、Theorem 3.2-1 より</p>
                        <BlockMath math="\int f_n \, d\lambda = \int_{1/n}^1 x^{-1/2} \, dx = 2 - \frac{2}{\sqrt{n}}" />
                        <p>である。単調収束定理（Theorem 3.3-1）より <InlineMath math="\displaystyle \int_{(0, 1]} f \, d\lambda = 2" /> である。</p>
                        <p className="mt-4">マルコフの不等式（Proposition 3.2-2）より</p>
                        <BlockMath math="\lambda(\{f \ge 4\}) \le \frac{1}{4} \int f \, d\lambda = \frac{1}{2}" />
                        <p>である。実際は <InlineMath math="x^{-1/2} \ge 4 \iff x \le 1/16" /> なので <InlineMath math="\lambda(\{f \ge 4\}) = \lambda((0, 1/16]) = 1/16" /> であり、上界 <InlineMath math="1/2" /> よりずっと小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>次の等式を、項別積分を用いて示せ。ただし <InlineMath math="\displaystyle \sum_{n=1}^\infty 1/n^2 = \pi^2/6" /> は用いてよい。</p>
                    <BlockMath math="\int_0^\infty \frac{x}{e^x - 1} \, dx = \frac{\pi^2}{6}" />
                    <ExerciseSolution>
                        <p><InlineMath math="x > 0" /> では <InlineMath math="0 < e^{-x} < 1" /> なので、等比級数より</p>
                        <BlockMath math="\frac{x}{e^x - 1} = \frac{xe^{-x}}{1 - e^{-x}} = \sum_{n=1}^\infty xe^{-nx}" />
                        <p>であり、各項 <InlineMath math="xe^{-nx}" /> は非負値可測関数である。各項の積分は、単調収束定理により <InlineMath math="[0, R]" /> 上の積分の <InlineMath math="R \to \infty" /> での極限であり、部分積分より</p>
                        <BlockMath math="\begin{aligned} \int_0^R xe^{-nx} \, dx &= \frac{1}{n^2} - \Bigl(\frac{R}{n} + \frac{1}{n^2}\Bigr)e^{-nR} \\ &\to \frac{1}{n^2} \end{aligned}" />
                        <p>である。項別積分（Corollary 3.3-2）より</p>
                        <BlockMath math="\int_0^\infty \frac{x}{e^x - 1} \, dx = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>次の極限を求めよ。極限と積分の交換は、根拠を示して正当化せよ。</p>
                    <BlockMath math="\lim_{n \to \infty} \int_0^\infty \Bigl(1 + \frac{x}{n}\Bigr)^{-n} dx" />
                    <ExerciseSolution>
                        <p><b>各点収束</b>：<InlineMath math="x \ge 0" /> を固定すると <InlineMath math="(1 + x/n)^n \to e^x" /> なので、被積分関数 <InlineMath math="f_n(x)" /> は <InlineMath math="e^{-x}" /> に収束する。</p>
                        <p className="mt-4"><b>優関数</b>：<InlineMath math="s > 0" /> の関数 <InlineMath math="\varphi(s) = s \log(1 + x/s)" /> は、<InlineMath math="u = x/s" /> とおくと</p>
                        <BlockMath math="\varphi'(s) = \log(1 + u) - \frac{u}{1 + u} \ge 0" />
                        <p>を満たす（<InlineMath math="u \ge 0" /> で <InlineMath math="\log(1 + u) \ge u/(1 + u)" />）。よって <InlineMath math="(1 + x/n)^n = e^{\varphi(n)}" /> は <InlineMath math="n" /> について増加し、<InlineMath math="n \ge 2" /> のとき</p>
                        <BlockMath math="0 \le f_n(x) \le \Bigl(1 + \frac{x}{2}\Bigr)^{-2} = g(x)" />
                        <p>である。単調収束定理と Theorem 3.2-1 より <InlineMath math="\displaystyle \int_0^\infty g = \lim_R \bigl[-2(1 + x/2)^{-1}\bigr]_0^R = 2 < \infty" /> なので、<InlineMath math="g" /> は可積分である。</p>
                        <p className="mt-4"><b>結論</b>：優収束定理（Theorem 3.6-1）より</p>
                        <BlockMath math="\lim_{n \to \infty} \int_0^\infty f_n \, dx = \int_0^\infty e^{-x} \, dx = 1" />
                        <p>である。実際、<InlineMath math="n \ge 2" /> では <InlineMath math="\displaystyle \int_0^\infty (1 + x/n)^{-n} dx = n/(n - 1)" /> であり、<InlineMath math="1" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f_n(x) = n^2 x e^{-nx}" /> とする。</p>
                    <p>(1) <InlineMath math="f_n" /> は各点で <InlineMath math="0" /> に収束することを示し、<InlineMath math="\displaystyle \lim_n \int_0^1 f_n \, dx" /> を求めよ。</p>
                    <p>(2) この列に対して、ファトゥの補題の不等式が等号にならないことを確かめよ。</p>
                    <p>(3) <InlineMath math="0 < x \le 1" /> について <InlineMath math="\displaystyle \sup_n f_n(x) \ge e^{-2}/x" /> を示し、可積分な優関数が存在しないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f_n(0) = 0" /> である。<InlineMath math="x > 0" /> ならば、指数関数は多項式より速く増大するので <InlineMath math="n^2 e^{-nx} \to 0" /> であり、<InlineMath math="f_n(x) \to 0" /> である。<InlineMath math="t = nx" /> と置換すると、Theorem 3.2-1 と部分積分より</p>
                        <BlockMath math="\int_0^1 n^2 x e^{-nx} \, dx = \int_0^n te^{-t} \, dt = 1 - (n + 1)e^{-n}" />
                        <p>であり、<InlineMath math="n \to \infty" /> で <InlineMath math="1" /> に収束する。</p>
                        <p className="mt-4">(2) <InlineMath math="\liminf f_n = 0" /> なので左辺は <InlineMath math="\int 0 = 0" />、右辺は <InlineMath math="\liminf \int f_n = 1" /> である。ファトゥの補題（Lemma 3.4-1）の不等式 <InlineMath math="0 \le 1" /> は成り立つが、等号ではない。</p>
                        <p className="mt-4">(3) <InlineMath math="0 < x \le 1" /> とし、<InlineMath math="n = \lceil 1/x \rceil" /> とすると、<InlineMath math="1 \le nx < 1 + x \le 2" /> である。よって</p>
                        <BlockMath math="f_n(x) = n \cdot (nx) e^{-nx} \ge n \cdot 1 \cdot e^{-2} \ge \frac{e^{-2}}{x}" />
                        <p>である。優関数 <InlineMath math="g" /> があれば <InlineMath math="\displaystyle g \ge \sup_n f_n \ge e^{-2}/x" /> a.e. であるが、Example 3.5-1 (2)（<InlineMath math="\alpha = 1" />）より <InlineMath math="\displaystyle \int_{(0, 1]} x^{-1} \, dx = \infty" /> なので、<InlineMath math="g" /> は可積分でない。したがって優収束定理（Theorem 3.6-1）の仮定は満たされず、(1) の結果と矛盾しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="f" /> を測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> 上の可積分関数とする。任意の <InlineMath math="\varepsilon > 0" /> について、ある <InlineMath math="\delta > 0" /> があって、<InlineMath math="\mu(E) < \delta" /> を満たすすべての <InlineMath math="E \in \mathcal{A}" /> について</p>
                    <BlockMath math="\int_E |f| \, d\mu < \varepsilon" />
                    <p>が成り立つことを証明せよ（積分の絶対連続性）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_n = \min\{|f|, n\}" /> とおくと、<InlineMath math="g_n" /> は非負値可測関数の増大列で、各点で <InlineMath math="|f|" /> に収束する。単調収束定理（Theorem 3.3-1）より <InlineMath math="\int g_n \to \int |f| < \infty" /> なので、加法性（Corollary 3.3-1）より</p>
                        <BlockMath math="\int (|f| - g_n) \, d\mu = \int |f| \, d\mu - \int g_n \, d\mu \to 0" />
                        <p>である。そこで <InlineMath math="\int (|f| - g_N) < \varepsilon/2" /> となる <InlineMath math="N" /> をとり、<InlineMath math="\delta = \varepsilon/(2N)" /> とおく。</p>
                        <p className="mt-4"><InlineMath math="\mu(E) < \delta" /> ならば、<InlineMath math="g_N \le N" /> と Proposition 3.2-1 より</p>
                        <BlockMath math="\begin{aligned} \int_E |f| &= \int_E (|f| - g_N) + \int_E g_N \\ &\le \int (|f| - g_N) + N\mu(E) \\ &< \frac{\varepsilon}{2} + N \cdot \frac{\varepsilon}{2N} = \varepsilon \end{aligned}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="f_n, f" /> を非負値可測関数とし、<InlineMath math="f_n \to f" /> a.e.、<InlineMath math="\int f \, d\mu < \infty" />、かつ <InlineMath math="\int f_n \, d\mu \to \int f \, d\mu" /> とする。このとき</p>
                    <BlockMath math="\lim_{n \to \infty} \int |f_n - f| \, d\mu = 0" />
                    <p>であることを証明せよ（シェッフェの補題）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\int f_n \to \int f < \infty" /> なので、十分大きい <InlineMath math="n" /> では <InlineMath math="\int f_n < \infty" /> であり、<InlineMath math="f_n" /> は可積分である。以下このような <InlineMath math="n" /> だけを考える。<InlineMath math="f" /> は a.e. で有限なので（Corollary 3.2-1 (2)）、零集合を除いて <InlineMath math="f_n - f" /> は実数値である。</p>
                        <p className="mt-4"><InlineMath math="f_n \ge 0" /> より <InlineMath math="0 \le (f - f_n)^+ \le f" /> であり、<InlineMath math="(f - f_n)^+ \to 0" /> a.e. である。<InlineMath math="f" /> を優関数として優収束定理（Theorem 3.6-1）を使うと</p>
                        <BlockMath math="\int (f - f_n)^+ \, d\mu \to 0" />
                        <p>である。一方、<InlineMath math="|h| = 2h^+ - h" /> を <InlineMath math="h = f - f_n" /> に使い、線形性（Proposition 3.5-1）を適用すると</p>
                        <BlockMath math="\begin{aligned} \int |f_n - f| &= 2\int (f - f_n)^+ - \Bigl(\int f - \int f_n\Bigr) \\ &\to 2 \cdot 0 - 0 = 0 \end{aligned}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="\displaystyle \int_0^\infty e^{-x^2} \, dx = \sqrt{\pi}/2" /> を用いてよいとする。<InlineMath math="t \in \mathbb{R}" /> について</p>
                    <BlockMath math="F(t) = \int_0^\infty e^{-x^2} \cos(tx) \, dx" />
                    <p>とおくとき、<InlineMath math="F(t) = \dfrac{\sqrt{\pi}}{2} e^{-t^2/4}" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（微分）</b>：<InlineMath math="f(x, t) = e^{-x^2}\cos(tx)" /> は <InlineMath math="|f| \le e^{-x^2}" /> なので各 <InlineMath math="t" /> で可積分であり、<InlineMath math="\partial_t f = -xe^{-x^2}\sin(tx)" /> は</p>
                        <BlockMath math="|\partial_t f(x, t)| \le g(x) = xe^{-x^2}" />
                        <p>を満たす。単調収束定理より <InlineMath math="\displaystyle \int_0^\infty g = \lim_R \bigl[-e^{-x^2}/2\bigr]_0^R = 1/2" /> なので、<InlineMath math="g" /> は可積分である。積分記号下の微分（Theorem 3.6-2）より</p>
                        <BlockMath math="F'(t) = -\int_0^\infty xe^{-x^2}\sin(tx) \, dx" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 2（部分積分）</b>：<InlineMath math="R > 0" /> について</p>
                        <BlockMath math="\begin{aligned} &\int_0^R xe^{-x^2}\sin(tx) \, dx \\ &\quad = \Bigl[-\frac{e^{-x^2}}{2}\sin(tx)\Bigr]_0^R + \frac{t}{2}\int_0^R e^{-x^2}\cos(tx) \, dx \end{aligned}" />
                        <p>である。<InlineMath math="R \to \infty" /> とすると、第1項は <InlineMath math="|e^{-R^2}\sin(tR)|/2 \to 0" /> である。両辺の積分は、被積分関数に <InlineMath math="\mathbf{1}_{[0, R]}" /> を掛けたものが可積分関数 <InlineMath math="g" /> および <InlineMath math="e^{-x^2}" /> で押さえられるので、優収束定理により <InlineMath math="[0, \infty)" /> 上の積分に収束する。よって</p>
                        <BlockMath math="\int_0^\infty xe^{-x^2}\sin(tx) \, dx = \frac{t}{2} F(t)" />
                        <p>であり、Step 1 と合わせて <InlineMath math="F'(t) = -\frac{t}{2}F(t)" /> である。</p>
                        <p className="mt-4"><b>Step 3（微分方程式を解く）</b>：<InlineMath math="G(t) = F(t)e^{t^2/4}" /> とおくと</p>
                        <BlockMath math="G'(t) = \Bigl(F'(t) + \frac{t}{2}F(t)\Bigr)e^{t^2/4} = 0" />
                        <p>なので、<InlineMath math="G" /> は定数で <InlineMath math="G(t) = G(0) = F(0) = \sqrt{\pi}/2" /> である。したがって <InlineMath math="F(t) = \frac{\sqrt{\pi}}{2} e^{-t^2/4}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
