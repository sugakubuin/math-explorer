import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>有界関数 <InlineMath math="f" /> と <InlineMath math="[a, b]" /> の分割 <InlineMath math="\Delta = \{x_0, \ldots, x_n\}" /> に対する上リーマン和 <InlineMath math="U(f, \Delta)" /> と下リーマン和 <InlineMath math="L(f, \Delta)" /> の定義を述べよ。また、分割を細かくしたときの変化と、異なる分割の間の大小関係を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle M_i = \sup_{[x_{i-1}, x_i]} f" />、<InlineMath math="\displaystyle m_i = \inf_{[x_{i-1}, x_i]} f" /> とおき</p>
                        <BlockMath math="\begin{aligned} U(f, \Delta) &= \sum_{i=1}^n M_i(x_i - x_{i-1}), \\ L(f, \Delta) &= \sum_{i=1}^n m_i(x_i - x_{i-1}) \end{aligned}" />
                        <p className="mt-2">と定める（Definition 9.1-2）。</p>
                        <p className="mt-2"><InlineMath math="\Delta_2" /> が <InlineMath math="\Delta_1" /> の細分ならば、<InlineMath math="L(f, \Delta_1) \leq L(f, \Delta_2) \leq U(f, \Delta_2) \leq U(f, \Delta_1)" /> である（Proposition 9.1-1）。任意の 2 つの分割 <InlineMath math="\Delta" />、<InlineMath math="\Delta'" /> について <InlineMath math="L(f, \Delta) \leq U(f, \Delta')" /> である（Proposition 9.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>上積分・下積分とリーマン可積分性の定義を述べよ。また、<InlineMath math="[0, 1]" /> 上のディリクレ関数（有理数で <InlineMath math="1" />、無理数で <InlineMath math="0" />）が可積分でないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p>下和の上限を下積分、上和の下限を上積分という（Definition 9.2-1）。両者が一致するとき <InlineMath math="f" /> はリーマン可積分であるといい、その値を <InlineMath math="\displaystyle \int_a^b f(x)\,dx" /> と書く（Definition 9.2-2）。</p>
                        <p className="mt-2">どの小区間にも有理数と無理数が含まれるので、任意の分割で <InlineMath math="M_i = 1" />、<InlineMath math="m_i = 0" /> である。よって上和は常に <InlineMath math="1" />、下和は常に <InlineMath math="0" /> で、上積分 <InlineMath math="1" /> と下積分 <InlineMath math="0" /> が一致しないので可積分でない（Example 9.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>リーマン可積分であるための必要十分条件を、上和と下和を用いて述べよ。また、この条件から可積分性が保証される関数のクラスを 2 つ挙げよ。</p>
                    <ExerciseSolution>
                        <p>有界関数 <InlineMath math="f" /> が <InlineMath math="[a, b]" /> 上で可積分であるための必要十分条件は、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="U(f, \Delta) - L(f, \Delta) < \varepsilon" /> となる分割 <InlineMath math="\Delta" /> が存在することである（Theorem 9.2-1）。</p>
                        <p className="mt-2">閉区間上の連続関数（Theorem 9.2-2）と、閉区間上の単調関数（Theorem 9.2-3）は可積分である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="f(x) = x" /> と <InlineMath math="[0, 1]" /> の <InlineMath math="n" /> 等分割 <InlineMath math="\Delta_n" /> について、<InlineMath math="U(f, \Delta_n)" /> と <InlineMath math="L(f, \Delta_n)" /> を求めよ。また、<InlineMath math="\displaystyle \int_0^1 x\,dx = \frac{1}{2}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は単調増加なので、小区間 <InlineMath math="\left[\frac{i - 1}{n}, \frac{i}{n}\right]" /> で <InlineMath math="M_i = \frac{i}{n}" />、<InlineMath math="m_i = \frac{i - 1}{n}" /> である。</p>
                        <BlockMath math="\begin{aligned} U(f, \Delta_n) &= \sum_{i=1}^n \frac{i}{n^2} = \frac{n + 1}{2n}, \\ L(f, \Delta_n) &= \sum_{i=1}^n \frac{i - 1}{n^2} = \frac{n - 1}{2n} \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="U - L = \frac{1}{n} \to 0" /> なので可積分である（Theorem 9.2-1）。積分値は <InlineMath math="L(f, \Delta_n)" /> と <InlineMath math="U(f, \Delta_n)" /> の間にあり、両者は <InlineMath math="\frac{1}{2}" /> に収束するので、<InlineMath math="\displaystyle \int_0^1 x\,dx = \frac{1}{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="f(x) = x^2" /> と <InlineMath math="[0, 1]" /> の <InlineMath math="n" /> 等分割について上和と下和を求め、<InlineMath math="\displaystyle \int_0^1 x^2\,dx = \frac{1}{3}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は <InlineMath math="[0, 1]" /> で単調増加なので、<InlineMath math="M_i = \frac{i^2}{n^2}" />、<InlineMath math="m_i = \frac{(i - 1)^2}{n^2}" /> である。<InlineMath math="\displaystyle \sum_{i=1}^n i^2 = \frac{n(n + 1)(2n + 1)}{6}" /> より</p>
                        <BlockMath math="\begin{aligned} U &= \frac{1}{n^3}\sum_{i=1}^n i^2 = \frac{(n + 1)(2n + 1)}{6n^2}, \\ L &= \frac{1}{n^3}\sum_{i=0}^{n-1} i^2 \\ &= \frac{(n - 1)(2n - 1)}{6n^2} \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">どちらも <InlineMath math="\frac{1}{3}" /> に収束し、下積分と上積分はその間にあるので、両者は <InlineMath math="\frac{1}{3}" /> に等しい（Definition 9.2-2、Example 9.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>リーマン和を定積分とみなして、次の極限を求めよ。</p>
                    <BlockMath math="\lim_{n \to \infty}\left(\frac{1}{n + 1} + \frac{1}{n + 2} + \cdots + \frac{1}{2n}\right)" />
                    <ExerciseSolution>
                        <BlockMath math="\sum_{k=1}^n \frac{1}{n + k} = \sum_{k=1}^n \frac{1}{1 + \frac{k}{n}} \cdot \frac{1}{n}" />
                        <p className="mt-2">は、<InlineMath math="f(x) = \frac{1}{1 + x}" /> の <InlineMath math="[0, 1]" /> の <InlineMath math="n" /> 等分割に関するリーマン和（各小区間の右端で評価）である。<InlineMath math="f" /> は連続なので可積分であり（Theorem 9.2-2）、分割の幅が <InlineMath math="0" /> に近づくときリーマン和は積分に収束する（Theorem 9.2-4）。よって</p>
                        <BlockMath math="\lim_{n \to \infty}\sum_{k=1}^n \frac{1}{n + k} = \int_0^1 \frac{dx}{1 + x} = \ln 2" />
                        <p className="mt-2">である（Example 9.2-5）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>次を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \frac{d}{dx}\int_0^{x^2}\sin(t^2)\,dt" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \int_0^\pi \sin x\,dx" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle F(u) = \int_0^u \sin(t^2)\,dt" /> とおくと、第 1 基本定理（Theorem 9.4-1）より <InlineMath math="F'(u) = \sin(u^2)" /> である。合成関数の微分より</p>
                        <BlockMath math="\frac{d}{dx}F(x^2) = F'(x^2) \cdot 2x = 2x\sin(x^4)" />
                        <p className="mt-2">である（Example 9.4-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="G(x) = -\cos x" /> は <InlineMath math="G' = \sin x" /> をみたすので、第 2 基本定理（Theorem 9.4-2）より <InlineMath math="\displaystyle \int_0^\pi \sin x\,dx = -\cos\pi + \cos 0 = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p><InlineMath math="[0, 1]" /> 上の関数 <InlineMath math="f" /> を、<InlineMath math="x = \frac{1}{2}" /> で <InlineMath math="f\left(\frac{1}{2}\right) = 1" />、それ以外の点で <InlineMath math="f(x) = 0" /> と定める。<InlineMath math="f" /> は可積分で <InlineMath math="\displaystyle \int_0^1 f(x)\,dx = 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < \delta < \frac{1}{2}" /> について分割 <InlineMath math="\Delta_\delta = \left\{0, \frac{1}{2} - \delta, \frac{1}{2} + \delta, 1\right\}" /> を考える。両端の小区間では <InlineMath math="f = 0" /> なので <InlineMath math="M_i = m_i = 0" /> である。中央の小区間では <InlineMath math="M_2 = 1" />、<InlineMath math="m_2 = 0" /> である。よって</p>
                        <BlockMath math="U(f, \Delta_\delta) = 2\delta, \qquad L(f, \Delta_\delta) = 0" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta < \frac{\varepsilon}{2}" /> とすれば <InlineMath math="U - L < \varepsilon" /> なので、Theorem 9.2-1 より可積分である。</p>
                        <p className="mt-2">任意の分割で、どの小区間にも <InlineMath math="f = 0" /> となる点があるので、下和は常に <InlineMath math="0" /> であり、下積分は <InlineMath math="0" /> である。可積分なので積分値も <InlineMath math="0" /> である（Example 9.2-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p><InlineMath math="f" /> を <InlineMath math="[a, b]" /> 上の連続関数で、<InlineMath math="f \geq 0" /> かつ <InlineMath math="\displaystyle \int_a^b f(x)\,dx = 0" /> とする。<InlineMath math="[a, b]" /> 上で <InlineMath math="f \equiv 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>ある <InlineMath math="c \in [a, b]" /> で <InlineMath math="f(c) > 0" /> と仮定する。連続性より、<InlineMath math="|x - c| < \delta" /> かつ <InlineMath math="x \in [a, b]" /> ならば <InlineMath math="f(x) > \frac{f(c)}{2}" /> となる <InlineMath math="\delta > 0" /> がある（Definition 4.1-1）。<InlineMath math="[a, b]" /> と <InlineMath math="(c - \delta, c + \delta)" /> の共通部分は、長さ <InlineMath math="\eta > 0" /> の閉区間 <InlineMath math="[p, q]" /> を含む。</p>
                        <p className="mt-2">積分の区間加法性（Proposition 9.3-3）と単調性（Proposition 9.3-2）より</p>
                        <BlockMath math="\int_a^b f(x)\,dx \geq \int_p^q f(x)\,dx \geq \frac{f(c)}{2}\eta > 0" />
                        <p className="mt-2">である。最初の不等号は <InlineMath math="[a, p]" />、<InlineMath math="[q, b]" /> 上の積分が <InlineMath math="f \geq 0" /> より非負であることによる。これは仮定に反するので、<InlineMath math="f \equiv 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="f" />、<InlineMath math="g" /> を <InlineMath math="[a, b]" /> 上の可積分関数とする。次のコーシー＝シュワルツの不等式を示せ。</p>
                    <BlockMath math="\left(\int_a^b f(x)g(x)\,dx\right)^2 \leq \int_a^b f(x)^2\,dx \int_a^b g(x)^2\,dx" />
                    <ExerciseSolution>
                        <p><InlineMath math="f^2" />、<InlineMath math="g^2" />、<InlineMath math="fg" /> は可積分である（Proposition 9.3-4、Proposition 9.3-5）。<InlineMath math="\displaystyle A = \int_a^b f^2" />、<InlineMath math="\displaystyle B = \int_a^b fg" />、<InlineMath math="\displaystyle C = \int_a^b g^2" /> とおく。任意の実数 <InlineMath math="t" /> について <InlineMath math="(tf + g)^2 \geq 0" /> なので、線形性（Proposition 9.3-1）と単調性（Proposition 9.3-2）より</p>
                        <BlockMath math="0 \leq \int_a^b (tf + g)^2\,dx = At^2 + 2Bt + C" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="A > 0" /> のとき、この 2 次式がすべての <InlineMath math="t" /> で非負なので判別式は <InlineMath math="0" /> 以下であり、<InlineMath math="B^2 \leq AC" /> である。</p>
                        <p className="mt-2"><InlineMath math="A = 0" /> のとき、<InlineMath math="2Bt + C \geq 0" /> がすべての <InlineMath math="t" /> で成り立つ。<InlineMath math="B \neq 0" /> ならば <InlineMath math="t = -\frac{C + 1}{2B}" /> で左辺は <InlineMath math="-1" /> となり矛盾するので、<InlineMath math="B = 0" /> であり、不等式は成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
