import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>関数 <InlineMath math="f" /> の点 <InlineMath math="a" /> を中心とする <InlineMath math="n" /> 次テイラー多項式と、ラグランジュ剰余項によるテイラーの定理を述べよ。また、<InlineMath math="e^x" /> の <InlineMath math="0" /> を中心とする 3 次テイラー多項式と剰余項を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle P_n(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k" /> を <InlineMath math="n" /> 次テイラー多項式、<InlineMath math="R_n(x) = f(x) - P_n(x)" /> を剰余項という（Definition 3.1-1）。適切な微分可能性のもとで、<InlineMath math="a" /> と <InlineMath math="x" /> の間のある <InlineMath math="c" /> について</p>
                        <BlockMath math="R_n(x) = \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1}" />
                        <p className="mt-2">が成り立つ（Theorem 3.1-1）。</p>
                        <p className="mt-2"><InlineMath math="e^x" /> ではすべての導関数が <InlineMath math="e^x" /> なので</p>
                        <BlockMath math="P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}, \qquad R_3(x) = \frac{e^c}{24}x^4" />
                        <p className="mt-2">である（<InlineMath math="c" /> は <InlineMath math="0" /> と <InlineMath math="x" /> の間）（Example 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="e^x" />、<InlineMath math="\sin x" />、<InlineMath math="\cos x" />、<InlineMath math="\ln(1 + x)" /> のマクローリン展開を、成り立つ <InlineMath math="x" /> の範囲とともに述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての実数 <InlineMath math="x" /> で次が成り立つ（Theorem 3.3-1）。</p>
                        <BlockMath math="\begin{aligned} e^x &= \sum_{n=0}^\infty \frac{x^n}{n!}, \\ \sin x &= \sum_{n=0}^\infty \frac{(-1)^n}{(2n + 1)!}x^{2n+1}, \\ \cos x &= \sum_{n=0}^\infty \frac{(-1)^n}{(2n)!}x^{2n} \end{aligned}" />
                        <p className="mt-2">また、<InlineMath math="|x| < 1" /> で次が成り立つ（Theorem 3.3-2）。</p>
                        <BlockMath math="\ln(1 + x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}x^n" />
                        <p className="mt-2">端点 <InlineMath math="x = 1" /> でも成り立ち、<InlineMath math="\ln 2 = 1 - \frac{1}{2} + \frac{1}{3} - \cdots" /> となる（Example 3.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>階乗の優越（Proposition 3.2-2）の内容を述べ、それが <InlineMath math="e^x" /> のマクローリン展開がすべての実数 <InlineMath math="x" /> で成り立つことにどう使われるかを説明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の実数 <InlineMath math="r" /> について <InlineMath math="\displaystyle \lim_{n \to \infty} \frac{r^n}{n!} = 0" /> である（Proposition 3.2-2）。</p>
                        <p className="mt-2"><InlineMath math="e^x" /> のラグランジュ剰余項は、<InlineMath math="0" /> と <InlineMath math="x" /> の間の <InlineMath math="c" /> を用いて <InlineMath math="R_n(x) = \frac{e^c}{(n + 1)!}x^{n+1}" /> である。<InlineMath math="e^c \leq e^{|x|}" /> なので</p>
                        <BlockMath math="|R_n(x)| \leq e^{|x|}\frac{|x|^{n+1}}{(n + 1)!}" />
                        <p className="mt-2">であり、階乗の優越より右辺は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束する。よってテイラー多項式は <InlineMath math="e^x" /> に収束する（§3.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="f(x) = \sqrt{x}" /> の <InlineMath math="a = 4" /> を中心とする 2 次テイラー多項式 <InlineMath math="P_2(x)" /> を求め、<InlineMath math="\sqrt{4.1}" /> の近似値を計算せよ。また、ラグランジュ剰余項を用いて誤差を評価せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f'(x) = \frac{1}{2}x^{-1/2}" />、<InlineMath math="f''(x) = -\frac{1}{4}x^{-3/2}" />、<InlineMath math="f'''(x) = \frac{3}{8}x^{-5/2}" /> であり、<InlineMath math="f(4) = 2" />、<InlineMath math="f'(4) = \frac{1}{4}" />、<InlineMath math="f''(4) = -\frac{1}{32}" /> である。よって</p>
                        <BlockMath math="P_2(x) = 2 + \frac{x - 4}{4} - \frac{(x - 4)^2}{64}" />
                        <p className="mt-2">であり、<InlineMath math="P_2(4.1) = 2 + 0.025 - 0.00015625 = 2.02484375" /> である。</p>
                        <p className="mt-2"><InlineMath math="[4, 4.1]" /> 上で <InlineMath math="|f'''(t)| \leq \frac{3}{8} \cdot 4^{-5/2} = \frac{3}{256}" /> なので、Proposition 3.2-1 より</p>
                        <BlockMath math="|R_2(4.1)| \leq \frac{3}{256} \cdot \frac{(0.1)^3}{3!} = \frac{1}{512000} < 2 \times 10^{-6}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="e" /> を <InlineMath math="\displaystyle \sum_{k=0}^n \frac{1}{k!}" /> で近似するとき、誤差が <InlineMath math="10^{-4}" /> 未満となる最小の <InlineMath math="n" /> を、ラグランジュ剰余項を用いて求めよ。ただし <InlineMath math="2 < e < 3" /> は用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e^x" /> に Theorem 3.1-1 を <InlineMath math="x = 1" /> で用いると、<InlineMath math="0 < c < 1" /> のある <InlineMath math="c" /> について</p>
                        <BlockMath math="e - \sum_{k=0}^n \frac{1}{k!} = \frac{e^c}{(n + 1)!}" />
                        <p className="mt-2">である。<InlineMath math="1 < e^c < e < 3" /> なので、誤差は <InlineMath math="\frac{1}{(n + 1)!}" /> より大きく、<InlineMath math="\frac{3}{(n + 1)!}" /> より小さい。</p>
                        <p className="mt-2"><InlineMath math="\frac{3}{(n + 1)!} < 10^{-4}" />、すなわち <InlineMath math="(n + 1)! > 30000" /> であれば十分である。<InlineMath math="7! = 5040" />、<InlineMath math="8! = 40320" /> なので <InlineMath math="n = 7" /> で十分である。一方 <InlineMath math="n = 6" /> では誤差は <InlineMath math="\frac{1}{7!} = \frac{1}{5040} > 10^{-4}" /> より大きいので不十分である。よって最小の <InlineMath math="n" /> は <InlineMath math="7" /> である（Example 3.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>次のべき級数の収束半径を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{n=0}^\infty n!\,x^n" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{x^n}{n^2}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \sum_{n=0}^\infty 2^nx^{2n}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\left|\frac{(n + 1)!}{n!}\right| = n + 1 \to \infty" /> なので、Proposition 3.3-1 の比による方法で <InlineMath math="R = 0" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\frac{n^2}{(n + 1)^2} \to 1" /> なので <InlineMath math="R = 1" /> である。</p>
                        <p className="mt-4">(3) 奇数次の係数が <InlineMath math="0" /> なので比の方法は直接使えない。根による方法（コーシー＝アダマールの公式）を一般項に適用すると、<InlineMath math="|2^nx^{2n}|^{1/n} = 2x^2" /> である。<InlineMath math="2x^2 < 1" /> で収束し、<InlineMath math="2x^2 > 1" /> で一般項が <InlineMath math="0" /> に収束せず発散するので、<InlineMath math="R = \frac{1}{\sqrt{2}}" /> である（Proposition 3.3-1、Example 3.3-6）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>テイラー展開を用いて、次の極限を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x - \frac{x^2}{2}}{x^3}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{\cos x - 1 + \frac{x^2}{2}}{x^4}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \lim_{x \to 0} \frac{\sin x - x\cos x}{x^3}" /></p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-1 の展開を用いる（Proposition 3.4-1）。</p>
                        <p className="mt-4">(1) 分子は <InlineMath math="\frac{x^3}{6} + o(x^3)" /> なので、極限は <InlineMath math="\frac{1}{6}" /> である。</p>
                        <p className="mt-4">(2) 分子は <InlineMath math="\frac{x^4}{24} + o(x^4)" /> なので、極限は <InlineMath math="\frac{1}{24}" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="\sin x = x - \frac{x^3}{6} + o(x^3)" />、<InlineMath math="x\cos x = x - \frac{x^3}{2} + o(x^3)" /> なので、分子は <InlineMath math="\frac{x^3}{3} + o(x^3)" /> であり、極限は <InlineMath math="\frac{1}{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="x \to \infty" /> のとき、<InlineMath math="\sqrt{x^2 + x} - x" /> の漸近展開を <InlineMath math="1/x" /> の項まで求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x > 0" /> で <InlineMath math="\sqrt{x^2 + x} = x (1 + 1/x)^{1/2}" /> である。<InlineMath math="u = 1/x \to 0" /> としてテイラー展開を使う。</p>
                        <BlockMath math="(1 + u)^{1/2} = 1 + \frac{u}{2} - \frac{u^2}{8} + o(u^2)" />
                        <p><InlineMath math="x" /> を掛けて <InlineMath math="x" /> を引くと、次を得る。</p>
                        <BlockMath math="\sqrt{x^2 + x} - x = \frac{1}{2} - \frac{1}{8x} + o\!\left( \frac{1}{x} \right)" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="e" /> は無理数であることを示せ。ただし <InlineMath math="2 < e < 3" /> は用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e = \frac{p}{q}" />（<InlineMath math="p, q" /> は正の整数）と仮定する。<InlineMath math="e" /> は整数でないので <InlineMath math="q \geq 2" /> としてよい。</p>
                        <p className="mt-2"><InlineMath math="e^x" /> に Theorem 3.1-1 を <InlineMath math="x = 1" />、<InlineMath math="n = q" /> で用いると、<InlineMath math="0 < c < 1" /> のある <InlineMath math="c" /> について</p>
                        <BlockMath math="e - \sum_{k=0}^q \frac{1}{k!} = \frac{e^c}{(q + 1)!}" />
                        <p className="mt-2">である。両辺に <InlineMath math="q!" /> を掛けると</p>
                        <BlockMath math="q!\,e - \sum_{k=0}^q \frac{q!}{k!} = \frac{e^c}{q + 1}" />
                        <p className="mt-2">である。<InlineMath math="q!\,e = (q - 1)!\,p" /> と <InlineMath math="\frac{q!}{k!}" />（<InlineMath math="k \leq q" />）は整数なので、左辺は整数である。一方 <InlineMath math="1 < e^c < 3" />、<InlineMath math="q + 1 \geq 3" /> より右辺は <InlineMath math="0" /> より大きく <InlineMath math="1" /> より小さい。<InlineMath math="0" /> と <InlineMath math="1" /> の間に整数はないので矛盾である。よって <InlineMath math="e" /> は無理数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}" /> 上で 2 回微分可能な関数とし、すべての <InlineMath math="x" /> で <InlineMath math="f''(x) \geq 0" /> とする。任意の <InlineMath math="a, x" /> について</p>
                    <BlockMath math="f(x) \geq f(a) + f'(a)(x - a)" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = a" /> では等号が成り立つ。<InlineMath math="x \neq a" /> のとき、テイラーの定理（Theorem 3.1-1）を <InlineMath math="n = 1" /> で用いると、<InlineMath math="a" /> と <InlineMath math="x" /> の間のある <InlineMath math="c" /> について</p>
                        <BlockMath math="f(x) = f(a) + f'(a)(x - a) + \frac{f''(c)}{2}(x - a)^2" />
                        <p className="mt-2">である。<InlineMath math="f''(c) \geq 0" />、<InlineMath math="(x - a)^2 > 0" /> なので、最後の項は <InlineMath math="0" /> 以上である。よって主張が成り立つ。</p>
                        <p className="mt-2">これは、<InlineMath math="f'' \geq 0" /> の関数のグラフが各点での接線の上側にあることを意味する。<InlineMath math="f(x) = e^x" />、<InlineMath math="a = 0" /> とすると <InlineMath math="e^x \geq 1 + x" />（Proposition 3.4-2）が得られる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p>実数 <InlineMath math="\alpha" /> について <InlineMath math="f(x) = (1 + x)^\alpha" />（<InlineMath math="x > -1" />）とする。正の整数 <InlineMath math="n" /> について</p>
                    <BlockMath math="f^{(n)}(0) = \alpha(\alpha - 1)\cdots(\alpha - n + 1)" />
                    <p className="mt-2">であることを示せ。さらに <InlineMath math="\alpha = -1" /> のとき、<InlineMath math="f" /> のマクローリン級数が <InlineMath math="\displaystyle \sum_{n=0}^\infty (-1)^nx^n" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^{(n)}(x) = \alpha(\alpha - 1)\cdots(\alpha - n + 1)(1 + x)^{\alpha - n}" /> を帰納法で示す。<InlineMath math="n = 1" /> では <InlineMath math="f'(x) = \alpha(1 + x)^{\alpha - 1}" /> で成り立つ。<InlineMath math="n" /> で成り立つとすると</p>
                        <BlockMath math="\begin{aligned} f^{(n+1)}(x) &= \alpha(\alpha - 1)\cdots(\alpha - n + 1) \\ &\qquad \cdot (\alpha - n)(1 + x)^{\alpha - n - 1} \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="n + 1" /> でも成り立つ。<InlineMath math="x = 0" /> を代入して主張を得る。</p>
                        <p className="mt-2"><InlineMath math="\alpha = -1" /> のとき、<InlineMath math="f^{(n)}(0) = (-1)(-2)\cdots(-n) = (-1)^nn!" /> なので、マクローリン級数の係数は <InlineMath math="\frac{f^{(n)}(0)}{n!} = (-1)^n" /> である（Definition 3.1-1）。これは <InlineMath math="|x| < 1" /> での幾何級数 <InlineMath math="\frac{1}{1 + x} = \sum (-1)^nx^n" />（Theorem 3.3-2）と一致し、二項級数（Theorem 3.3-3）の特別な場合になっている。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p><InlineMath math="x \to a" /> で <InlineMath math="f \sim g" /> かつ <InlineMath math="g \to \infty" /> とする。このとき <InlineMath math="\log f \sim \log g" /> であることを示せ。ただし <InlineMath math="f, g" /> は <InlineMath math="a" /> の近くで正とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f/g \to 1" /> なので <InlineMath math="\log (f/g) \to 0" /> である。<InlineMath math="g \to \infty" /> より <InlineMath math="\log g \to \infty" /> であり、<InlineMath math="a" /> の近くで <InlineMath math="\log g > 0" /> となる。次の等式が成り立つ。</p>
                        <BlockMath math="\frac{\log f}{\log g} = 1 + \frac{\log (f/g)}{\log g}" />
                        <p>右辺の第2項は、分子が <InlineMath math="0" /> に、分母が <InlineMath math="\infty" /> に近づくので <InlineMath math="0" /> に収束する。よって <InlineMath math="\log f / \log g \to 1" /> である（Definition 3.5-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
