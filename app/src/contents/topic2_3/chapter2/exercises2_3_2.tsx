import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>集合 <InlineMath math="A \subseteq \mathbb{R}" /> の上限と下限の定義を述べよ。また、<InlineMath math="A = \left\{1 - \frac{1}{n} \;\middle|\; n \in \mathbb{N}\right\}" /> の上限と下限を求め、それぞれ <InlineMath math="A" /> の元であるかどうかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> の上界のうち最小のものを上限 <InlineMath math="\sup A" />、下界のうち最大のものを下限 <InlineMath math="\inf A" /> という（Definition 2.1-2）。</p>
                        <p className="mt-2"><InlineMath math="A = \left\{0, \frac{1}{2}, \frac{2}{3}, \ldots\right\}" /> である。<InlineMath math="\inf A = 0" /> で、<InlineMath math="n = 1" /> のとき <InlineMath math="0 \in A" /> なので最小値でもある。<InlineMath math="\sup A = 1" /> である。<InlineMath math="1" /> は上界であり、<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\frac{1}{n} < \varepsilon" /> となる <InlineMath math="n" /> をとると <InlineMath math="1 - \frac{1}{n} > 1 - \varepsilon" /> なので（Proposition 2.1-1）、<InlineMath math="1" /> より小さい上界はない。<InlineMath math="1 \notin A" /> なので、<InlineMath math="A" /> は最大値をもたない（§2.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>上限の <InlineMath math="\varepsilon" /> による特徴づけと、アルキメデスの原理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s = \sup A" /> であるための必要十分条件は、(i) 任意の <InlineMath math="x \in A" /> について <InlineMath math="x \leq s" />、(ii) 任意の <InlineMath math="\varepsilon > 0" /> についてある <InlineMath math="x \in A" /> が <InlineMath math="s - \varepsilon < x" /> をみたす、の 2 つである（Proposition 2.1-1）。</p>
                        <p className="mt-2">アルキメデスの原理：任意の <InlineMath math="\varepsilon > 0" /> と実数 <InlineMath math="x" /> に対して、<InlineMath math="n\varepsilon > x" /> となる自然数 <InlineMath math="n" /> が存在する（Theorem 2.4-1）。特に <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\frac{1}{n} < \varepsilon" /> となる <InlineMath math="n" /> がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>上限公理（連続性公理）と、そこから導かれる単調収束定理、閉区間縮小法、ボルツァーノ・ワイエルシュトラスの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>上限公理：<InlineMath math="\mathbb{R}" /> の空でない上に有界な部分集合は上限をもつ（Axiom 2.2-1）。</p>
                        <p className="mt-2">単調収束定理：上に有界な単調増加列は収束する（Theorem 2.3-1）。</p>
                        <p className="mt-2">閉区間縮小法：閉区間の列 <InlineMath math="I_1 \supseteq I_2 \supseteq \cdots" /> で長さが <InlineMath math="0" /> に収束するものの共通部分は、ちょうど 1 点からなる（Theorem 2.3-2）。</p>
                        <p className="mt-2">ボルツァーノ・ワイエルシュトラスの定理：有界な実数列は収束する部分列をもつ（Theorem 2.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>次の集合の上限と下限を求め、それぞれ最大値・最小値であるかどうかを答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = \{x \in \mathbb{R} \mid x^2 < 3\}" /></p>
                    <p className="mt-2">(2) <InlineMath math="B = \left\{(-1)^n + \frac{1}{n} \;\middle|\; n \in \mathbb{N}\right\}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="A = (-\sqrt{3}, \sqrt{3})" /> である。<InlineMath math="\sqrt{3}" /> は上界であり、<InlineMath math="0 < \varepsilon < \sqrt{3}" /> に対して <InlineMath math="\sqrt{3} - \frac{\varepsilon}{2} \in A" /> は <InlineMath math="\sqrt{3} - \varepsilon" /> より大きいので、Proposition 2.1-1 より <InlineMath math="\sup A = \sqrt{3}" /> である。同様に <InlineMath math="\inf A = -\sqrt{3}" /> である。どちらも <InlineMath math="A" /> に属さないので、最大値・最小値ではない。</p>
                        <p className="mt-4">(2) <InlineMath math="n" /> が偶数のとき値は <InlineMath math="1 + \frac{1}{n} \leq \frac{3}{2}" /> で、<InlineMath math="n = 2" /> で <InlineMath math="\frac{3}{2}" /> となる。<InlineMath math="n" /> が奇数のとき値は <InlineMath math="-1 + \frac{1}{n} \leq 0" /> である。よって <InlineMath math="\sup B = \frac{3}{2}" /> で、最大値である。</p>
                        <p className="mt-2">奇数の <InlineMath math="n" /> について <InlineMath math="-1 + \frac{1}{n} > -1" /> であり、偶数の <InlineMath math="n" /> の値は正なので、<InlineMath math="-1" /> は下界である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\frac{1}{n} < \varepsilon" /> となる奇数 <InlineMath math="n" /> をとると <InlineMath math="-1 + \frac{1}{n} < -1 + \varepsilon" /> なので、<InlineMath math="\inf B = -1" /> である。<InlineMath math="-1 \notin B" /> なので最小値ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="A = \left\{\frac{m}{n} \;\middle|\; m, n \in \mathbb{N},\ m < n\right\}" /> の上限と下限を求めよ。</p>
                    <ExerciseSolution>
                        <p>すべての元は <InlineMath math="0 < \frac{m}{n} < 1" /> をみたすので、<InlineMath math="0" /> は下界、<InlineMath math="1" /> は上界である（Definition 2.1-1）。</p>
                        <p className="mt-2">上限：<InlineMath math="\varepsilon > 0" /> に対し、アルキメデスの原理（Theorem 2.4-1）より <InlineMath math="\frac{1}{n} < \varepsilon" /> となる <InlineMath math="n \geq 2" /> をとると、<InlineMath math="\frac{n - 1}{n} = 1 - \frac{1}{n} > 1 - \varepsilon" /> である。Proposition 2.1-1 より <InlineMath math="\sup A = 1" /> である。</p>
                        <p className="mt-2">下限：同様に <InlineMath math="\frac{1}{n} < \varepsilon" /> となる <InlineMath math="n \geq 2" /> をとると、<InlineMath math="\frac{1}{n} \in A" /> で <InlineMath math="\frac{1}{n} < 0 + \varepsilon" /> なので、<InlineMath math="\inf A = 0" /> である。どちらも <InlineMath math="A" /> に属さない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>数列 <InlineMath math="\{a_n\}" /> を <InlineMath math="a_1 = 0" />、<InlineMath math="a_{n+1} = \frac{a_n^2 + 2}{3}" /> で定める。<InlineMath math="\{a_n\}" /> は収束し、極限は <InlineMath math="1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \leq a_n < 1" /> を帰納法で示す。<InlineMath math="a_1 = 0" /> で成り立つ。<InlineMath math="0 \leq a_n < 1" /> ならば <InlineMath math="a_{n+1} = \frac{a_n^2 + 2}{3}" /> は <InlineMath math="\frac{2}{3}" /> 以上 <InlineMath math="1" /> 未満である。</p>
                        <p className="mt-2">単調増加であること：</p>
                        <BlockMath math="a_{n+1} - a_n = \frac{a_n^2 - 3a_n + 2}{3} = \frac{(a_n - 1)(a_n - 2)}{3} > 0" />
                        <p className="mt-2">である。<InlineMath math="a_n - 1 < 0" />、<InlineMath math="a_n - 2 < 0" /> だからである。</p>
                        <p className="mt-2">単調収束定理（Theorem 2.3-1）より <InlineMath math="\{a_n\}" /> は収束する。極限を <InlineMath math="\alpha" /> とすると <InlineMath math="0 \leq \alpha \leq 1" /> で、漸化式の極限をとって <InlineMath math="\alpha = \frac{\alpha^2 + 2}{3}" />、すなわち <InlineMath math="(\alpha - 1)(\alpha - 2) = 0" /> である。<InlineMath math="\alpha \leq 1" /> より <InlineMath math="\alpha = 1" /> である（Example 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>閉区間縮小法（二分法）により、<InlineMath math="x^3 = 2" /> の正の解を含む区間を <InlineMath math="[1, 2]" /> から 3 回縮小せよ。また、3 回後の区間の長さを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = x^3 - 2" /> とすると <InlineMath math="f(1) < 0 < f(2)" /> である。区間の中点で符号を調べ、符号が変わる側の半分を残す（Example 2.3-4）。</p>
                        <p className="mt-4">(1) 中点 <InlineMath math="1.5" />：<InlineMath math="1.5^3 = 3.375 > 2" /> なので、<InlineMath math="[1, 1.5]" /> を残す。</p>
                        <p className="mt-4">(2) 中点 <InlineMath math="1.25" />：<InlineMath math="1.25^3 = 1.953125 < 2" /> なので、<InlineMath math="[1.25, 1.5]" /> を残す。</p>
                        <p className="mt-4">(3) 中点 <InlineMath math="1.375" />：<InlineMath math="1.375^3 = 2.599\ldots > 2" /> なので、<InlineMath math="[1.25, 1.375]" /> を残す。</p>
                        <p className="mt-2">3 回後の区間の長さは <InlineMath math="\frac{1}{8}" /> である。この操作を続けると長さ <InlineMath math="2^{-n}" /> の閉区間の縮小列が得られ、閉区間縮小法（Theorem 2.3-2）によりその共通部分の 1 点が <InlineMath math="\sqrt[3]{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="A" />、<InlineMath math="B" /> を <InlineMath math="\mathbb{R}" /> の空でない部分集合とし、すべての <InlineMath math="a \in A" />、<InlineMath math="b \in B" /> について <InlineMath math="a \leq b" /> とする。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="\sup A" /> と <InlineMath math="\inf B" /> が存在し、<InlineMath math="\sup A \leq \inf B" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="\sup A = \inf B" /> であるための必要十分条件は、任意の <InlineMath math="\varepsilon > 0" /> について <InlineMath math="b - a < \varepsilon" /> となる <InlineMath math="a \in A" />、<InlineMath math="b \in B" /> が存在することである。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="B" /> の元は <InlineMath math="A" /> の上界、<InlineMath math="A" /> の元は <InlineMath math="B" /> の下界なので、上限公理（Axiom 2.2-1）と下限公理（Corollary 2.2-1）より <InlineMath math="s = \sup A" />、<InlineMath math="i = \inf B" /> が存在する。各 <InlineMath math="b \in B" /> は <InlineMath math="A" /> の上界なので <InlineMath math="s \leq b" /> である。よって <InlineMath math="s" /> は <InlineMath math="B" /> の下界であり、<InlineMath math="s \leq i" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="s = i" /> とする。<InlineMath math="\varepsilon > 0" /> に対し、Proposition 2.1-1 より <InlineMath math="a > s - \frac{\varepsilon}{2}" /> となる <InlineMath math="a \in A" /> と、<InlineMath math="b < i + \frac{\varepsilon}{2}" /> となる <InlineMath math="b \in B" /> がある。<InlineMath math="b - a < i - s + \varepsilon = \varepsilon" /> である。</p>
                        <p className="mt-2">逆に、条件が成り立つとする。任意の <InlineMath math="\varepsilon > 0" /> について <InlineMath math="a \leq s \leq i \leq b" /> と <InlineMath math="b - a < \varepsilon" /> から <InlineMath math="0 \leq i - s < \varepsilon" /> である。<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="i = s" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>任意の実数 <InlineMath math="a < b" /> について、開区間 <InlineMath math="(a, b)" /> は無限個の有理数を含むことを示せ。</p>
                    <ExerciseSolution>
                        <p>有理数の稠密性（Theorem 2.4-2）より、<InlineMath math="a < q_1 < b" /> となる有理数 <InlineMath math="q_1" /> がある。同じ定理を区間 <InlineMath math="(q_1, b)" /> に適用して <InlineMath math="q_1 < q_2 < b" /> となる有理数 <InlineMath math="q_2" /> を得る。これを繰り返すと</p>
                        <BlockMath math="a < q_1 < q_2 < q_3 < \cdots < b" />
                        <p className="mt-2">となる有理数の列が得られる。これらは互いに異なるので、<InlineMath math="(a, b)" /> は無限個の有理数を含む。</p>
                        <p className="mt-2">無理数についても、Proposition 2.4-2 を用いて同じ議論ができる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>任意の実数 <InlineMath math="x" /> について、<InlineMath math="x" /> に収束する有理数列と、<InlineMath math="x" /> に収束する無理数列がそれぞれ存在することを示せ。</p>
                    <ExerciseSolution>
                        <p>各自然数 <InlineMath math="n" /> について、有理数の稠密性（Theorem 2.4-2）より <InlineMath math="x - \frac{1}{n} < q_n < x" /> となる有理数 <InlineMath math="q_n" /> がある。<InlineMath math="|q_n - x| < \frac{1}{n}" /> なので、<InlineMath math="\varepsilon > 0" /> に対してアルキメデスの原理（Theorem 2.4-1）で <InlineMath math="N > \frac{1}{\varepsilon}" /> をとれば、<InlineMath math="n \geq N" /> で <InlineMath math="|q_n - x| < \varepsilon" /> である。よって <InlineMath math="q_n \to x" /> である（Definition 3.1-1）。</p>
                        <p className="mt-2">無理数の稠密性（Proposition 2.4-2）を用いて、同様に <InlineMath math="x - \frac{1}{n} < r_n < x" /> となる無理数 <InlineMath math="r_n" /> をとれば、<InlineMath math="r_n \to x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
