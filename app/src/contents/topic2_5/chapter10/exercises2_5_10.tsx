import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="10" number={1}>
                    <p>距離空間 <InlineMath math="(X, d)" /> におけるコーシー列の定義と、完備であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 10.1-1 より、点列 <InlineMath math="\{x_n\}" /> がコーシー列であるとは、任意の <InlineMath math="\varepsilon > 0" /> に対して、ある自然数 <InlineMath math="N" /> が存在し、<InlineMath math="m, n > N" /> ならば <InlineMath math="d(x_m, x_n) < \varepsilon" /> が成り立つことをいう。</p>
                        <p className="mt-2">Definition 10.1-2 より、<InlineMath math="X" /> が完備であるとは、<InlineMath math="X" /> の任意のコーシー列が <InlineMath math="X" /> の点に収束することをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={2}>
                    <p><InlineMath math="\mathbb{R}^n" />、<InlineMath math="\mathbb{Q}" />、開区間 <InlineMath math="(0, 1)" />、連続関数空間 <InlineMath math="C[a, b]" />（一様距離）、数列空間 <InlineMath math="\ell^2" /> のうち、完備なものはどれか。それぞれ答えよ。</p>
                    <ExerciseSolution>
                        <p>完備であるのは <InlineMath math="\mathbb{R}^n" />（Theorem 10.2-1）、<InlineMath math="C[a, b]" />（Theorem 10.2-2）、<InlineMath math="\ell^2" />（Theorem 10.2-3）である。</p>
                        <p className="mt-2">完備でないのは <InlineMath math="\mathbb{Q}" />（Example 10.1-2：<InlineMath math="\sqrt{2}" /> に近づく有理数列が <InlineMath math="\mathbb{Q}" /> に極限をもたない）と <InlineMath math="(0, 1)" />（Example 10.1-4：<InlineMath math="1/n" /> が極限をもたない）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={3}>
                    <p>距離空間における縮小写像の定義と、バナッハの不動点定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 10.4-1 より、写像 <InlineMath math="f: X \to X" /> が縮小写像であるとは、ある定数 <InlineMath math="k \in [0, 1)" /> が存在して、任意の <InlineMath math="x, y \in X" /> に対し <InlineMath math="d(f(x), f(y)) \leq k\, d(x, y)" /> が成り立つことをいう。</p>
                        <p className="mt-2">Theorem 10.4-1 より、空でない完備距離空間 <InlineMath math="X" /> 上の縮小写像 <InlineMath math="f" /> は、ただ一つの不動点（<InlineMath math="f(x) = x" /> をみたす点 <InlineMath math="x \in X" />）をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="10" number={4}>
                    <p><InlineMath math="\mathbb{R}" /> の点列 <InlineMath math="\displaystyle x_n = \sum_{k=1}^{n} \frac{1}{k^2}" /> はコーシー列であること、および <InlineMath math="\displaystyle y_n = \sum_{k=1}^{n} \frac{1}{k}" /> はコーシー列でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_n" /> について：<InlineMath math="m > n" /> のとき、<InlineMath math="k \geq 2" /> で <InlineMath math="1/k^2 \leq 1/(k(k - 1)) = 1/(k - 1) - 1/k" /> であるから、</p>
                        <p className="mt-2 ml-4"><InlineMath math="\displaystyle |x_m - x_n| = \sum_{k=n+1}^{m} \frac{1}{k^2} \leq \sum_{k=n+1}^{m} \left( \frac{1}{k - 1} - \frac{1}{k} \right) = \frac{1}{n} - \frac{1}{m} < \frac{1}{n}" /></p>
                        <p>である。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="N > 1/\varepsilon" /> をとれば、<InlineMath math="m, n > N" /> のとき <InlineMath math="|x_m - x_n| < \varepsilon" /> となる。よって <InlineMath math="\{x_n\}" /> はコーシー列である（Definition 10.1-1）。<InlineMath math="\mathbb{R}" /> は完備なので、<InlineMath math="\{x_n\}" /> は収束する。</p>
                        <p className="mt-2"><InlineMath math="y_n" /> について：<InlineMath math="\displaystyle y_{2n} - y_n = \sum_{k=n+1}^{2n} \frac{1}{k} \geq n \cdot \frac{1}{2n} = \frac{1}{2}" /> である。したがって <InlineMath math="\varepsilon = 1/2" /> に対して、どの <InlineMath math="N" /> についても <InlineMath math="n > N" /> かつ <InlineMath math="2n > N" /> となる <InlineMath math="m = 2n, n" /> で <InlineMath math="|y_m - y_n| \geq \varepsilon" /> となり、<InlineMath math="\{y_n\}" /> はコーシー列でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={5}>
                    <p><InlineMath math="\mathbb{R}" /> の通常の距離に関する次の部分集合のうち、完備なものを選べ。理由も述べよ。</p>
                    <p><InlineMath math="[0, 1]" />、<InlineMath math="\mathbb{Z}" />、<InlineMath math="(0, 1]" />、<InlineMath math="\mathbb{Q}" />、<InlineMath math="[0, \infty)" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}" /> は完備である（Theorem 10.2-1）。Proposition 10.1-3 より、<InlineMath math="\mathbb{R}" /> の部分集合が完備であることは、閉集合であることと同値である。</p>
                        <p className="mt-2"><InlineMath math="[0, 1]" />、<InlineMath math="\mathbb{Z}" />、<InlineMath math="[0, \infty)" /> は閉集合であるから完備である（<InlineMath math="\mathbb{Z}" /> の補集合は開区間 <InlineMath math="(n, n+1)" /> の和集合、<InlineMath math="[0, \infty)" /> の補集合は <InlineMath math="(-\infty, 0)" /> であり、いずれも開集合）。</p>
                        <p className="mt-2"><InlineMath math="(0, 1]" /> は、<InlineMath math="1/n \to 0 \notin (0, 1]" /> であるから <InlineMath math="\overline{(0, 1]} = [0, 1] \neq (0, 1]" /> であり、閉集合でないので完備でない。<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\overline{\mathbb{Q}} = \mathbb{R}" /> であり閉集合でないので完備でない。</p>
                        <p className="mt-2">したがって、完備なのは <InlineMath math="[0, 1]" />、<InlineMath math="\mathbb{Z}" />、<InlineMath math="[0, \infty)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={6}>
                    <p>次の縮小写像について、不動点を求め、不動点が一意であることを確かめよ。</p>
                    <p>(1) <InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = \frac{x}{2} + 1" /></p>
                    <p>(2) <InlineMath math="g: [0, 1/3] \to [0, 1/3]" />、<InlineMath math="g(x) = x^2" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|f(x) - f(y)| = \frac{1}{2}|x - y|" /> であるから、<InlineMath math="f" /> は <InlineMath math="k = 1/2" /> の縮小写像である。<InlineMath math="\mathbb{R}" /> は完備なので、Theorem 10.4-1 より不動点がただ一つ存在する。<InlineMath math="x/2 + 1 = x" /> を解くと <InlineMath math="x = 2" /> である。初期点 <InlineMath math="x_0 = 0" /> からの逐次近似は <InlineMath math="x_1 = 1,\ x_2 = 3/2,\ x_3 = 7/4,\ \dots" /> であり、Corollary 10.4-1 より <InlineMath math="|x_n - 2| \leq \frac{(1/2)^n}{1 - 1/2} \cdot |x_1 - x_0| = 2^{1-n}" /> と評価できる。</p>
                        <p className="mt-4">(2) <InlineMath math="x, y \in [0, 1/3]" /> に対し、<InlineMath math="|g(x) - g(y)| = |x + y|\,|x - y| \leq \frac{2}{3}|x - y|" /> であるから、<InlineMath math="g" /> は <InlineMath math="k = 2/3" /> の縮小写像である。また <InlineMath math="g(x) \in [0, 1/9] \subset [0, 1/3]" /> である。<InlineMath math="[0, 1/3]" /> は <InlineMath math="\mathbb{R}" /> の閉集合なので完備であり（Proposition 10.1-3）、Theorem 10.4-1 より不動点がただ一つ存在する。<InlineMath math="x^2 = x" /> を解くと <InlineMath math="x = 0, 1" /> であり、<InlineMath math="[0, 1/3]" /> に属するのは <InlineMath math="x = 0" /> のみであるから、不動点は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={7}>
                    <p>(1) <InlineMath math="\mathbb{R}" /> を <InlineMath math="\mathbb{Q}" /> の完備化と見なせること、すなわち包含写像 <InlineMath math="\mathbb{Q} \hookrightarrow \mathbb{R}" /> が完備化の条件を満たすことを確かめよ。</p>
                    <p>(2) 開区間 <InlineMath math="(0, 1)" /> の完備化は閉区間 <InlineMath math="[0, 1]" /> であることを確かめよ。（Definition 10.3-1）</p>
                    <ExerciseSolution>
                        <p>Definition 10.3-1 より、完備化とは、完備距離空間 <InlineMath math="\hat{X}" /> と等長写像 <InlineMath math="\iota: X \to \hat{X}" /> の組で、<InlineMath math="\iota(X)" /> が <InlineMath math="\hat{X}" /> で稠密なものである。</p>
                        <p className="mt-2">(1) 包含写像は距離を保つので等長写像である。<InlineMath math="\mathbb{R}" /> は完備であり（Theorem 10.2-1）、任意の実数 <InlineMath math="x" /> と <InlineMath math="\varepsilon > 0" /> に対して開区間 <InlineMath math="(x - \varepsilon, x + \varepsilon)" /> は有理数を含むので、<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{R}" /> で稠密である（Proposition 2.3-1）。よって条件を満たす。</p>
                        <p className="mt-2">(2) 包含写像 <InlineMath math="(0, 1) \hookrightarrow [0, 1]" /> は等長写像である。<InlineMath math="[0, 1]" /> は <InlineMath math="\mathbb{R}" /> の閉集合なので完備であり（Proposition 10.1-3）、<InlineMath math="\overline{(0, 1)} = [0, 1]" /> であるから、<InlineMath math="(0, 1)" /> は <InlineMath math="[0, 1]" /> で稠密である。よって条件を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={8}>
                    <p>(1) 閉区間 <InlineMath math="[0, 1]" /> は全有界であることを示せ。</p>
                    <p>(2) 実数直線 <InlineMath math="\mathbb{R}" /> は全有界でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="N > 1/\varepsilon" /> となる自然数 <InlineMath math="N" /> をとる。<InlineMath math="x \in [0, 1]" /> に対し、<InlineMath math="|x - k/N| \leq 1/(2N)" /> となる <InlineMath math="k \in \{0, 1, \dots, N\}" /> がある。<InlineMath math="1/(2N) < \varepsilon" /> であるから、<InlineMath math="\displaystyle [0, 1] \subset \bigcup_{k=0}^{N} B(k/N; \varepsilon)" /> となり、有限個の開球で覆える。よって全有界である（Definition 10.5-1）。</p>
                        <p className="mt-4">(2) 有限個の開球 <InlineMath math="B(c_1; 1/2), \dots, B(c_m; 1/2)" /> が <InlineMath math="\mathbb{R}" /> を覆うと仮定する。<InlineMath math="\displaystyle x = \max_i c_i + 1" /> とおくと、すべての <InlineMath math="i" /> について <InlineMath math="|x - c_i| \geq 1 > 1/2" /> であるから、<InlineMath math="x" /> はどの球にも含まれない。これは矛盾である。よって <InlineMath math="\mathbb{R}" /> は半径 <InlineMath math="1/2" /> の有限個の開球で覆えず、全有界でない（Definition 10.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="10" number={9}>
                    <p><InlineMath math="(X, d)" /> を完備距離空間、<InlineMath math="A \subset X" /> とする。<InlineMath math="A" /> に <InlineMath math="d" /> を制限した距離空間が完備であることと、<InlineMath math="A" /> が <InlineMath math="X" /> の閉集合であることは同値であることを証明せよ。（Proposition 10.1-3）</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="A" /> が完備であるとし、<InlineMath math="x \in \overline{A}" /> とする。距離空間では閉包の点は <InlineMath math="A" /> の点列の極限であるから（Proposition 9.2-1 (1)）、<InlineMath math="a_n \in A" /> で <InlineMath math="a_n \to x" /> となるものがある。収束列はコーシー列であるから（Proposition 10.1-1 (1)）、<InlineMath math="\{a_n\}" /> は <InlineMath math="A" /> のコーシー列であり、<InlineMath math="A" /> の完備性より <InlineMath math="a_n \to a \in A" /> となる。距離空間はハウスドルフ空間なので極限は一意であり（Theorem 6.2-1）、<InlineMath math="x = a \in A" /> である。よって <InlineMath math="\overline{A} = A" /> であり、<InlineMath math="A" /> は閉集合である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="A" /> が閉集合であるとし、<InlineMath math="\{a_n\}" /> を <InlineMath math="A" /> のコーシー列とする。<InlineMath math="\{a_n\}" /> は <InlineMath math="X" /> のコーシー列でもあるから、<InlineMath math="X" /> の完備性より <InlineMath math="a_n \to x \in X" /> となる。Proposition 9.2-1 (1) より <InlineMath math="x \in \overline{A} = A" /> であるから、<InlineMath math="\{a_n\}" /> は <InlineMath math="A" /> の点に収束する。よって <InlineMath math="A" /> は完備である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={10}>
                    <p>空でない完備距離空間 <InlineMath math="X" /> 上の縮小写像 <InlineMath math="f" /> は、ただ一つの不動点をもつことを証明せよ。（Theorem 10.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k \in [0, 1)" /> を縮小の定数とする。</p>
                        <p className="mt-2">存在：<InlineMath math="x_0 \in X" /> を任意にとり、<InlineMath math="x_{n+1} = f(x_n)" /> と定める。<InlineMath math="d(x_{n+1}, x_n) = d(f(x_n), f(x_{n-1})) \leq k\, d(x_n, x_{n-1})" /> であるから、繰り返し適用して <InlineMath math="d(x_{n+1}, x_n) \leq k^n d(x_1, x_0)" /> を得る。<InlineMath math="m > n" /> のとき、三角不等式より</p>
                        <p className="mt-2 ml-4"><InlineMath math="\displaystyle d(x_m, x_n) \leq \sum_{i=n}^{m-1} d(x_{i+1}, x_i) \leq \sum_{i=n}^{m-1} k^i d(x_1, x_0) \leq \frac{k^n}{1 - k}\, d(x_1, x_0)" /></p>
                        <p>である。<InlineMath math="k < 1" /> なので右辺は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束し、<InlineMath math="\{x_n\}" /> はコーシー列である。<InlineMath math="X" /> は完備なので <InlineMath math="x = \lim x_n" /> が存在する。縮小写像は連続であるから（Proposition 10.4-1）、<InlineMath math="f(x) = \lim f(x_n) = \lim x_{n+1} = x" /> となり、<InlineMath math="x" /> は不動点である。</p>
                        <p className="mt-2">一意性：<InlineMath math="x, y" /> がともに不動点とすると、<InlineMath math="d(x, y) = d(f(x), f(y)) \leq k\, d(x, y)" /> より <InlineMath math="(1 - k)\, d(x, y) \leq 0" /> である。<InlineMath math="1 - k > 0" /> なので <InlineMath math="d(x, y) = 0" />、すなわち <InlineMath math="x = y" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={11}>
                    <p>有限閉区間 <InlineMath math="[a, b]" /> 上の連続関数全体 <InlineMath math="C[a, b]" /> は、一様距離 <InlineMath math="\displaystyle d_\infty(f, g) = \max_{x \in [a, b]} |f(x) - g(x)|" /> に関して完備であることを証明せよ。（Theorem 10.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{f_n\}" /> を <InlineMath math="C[a, b]" /> のコーシー列とする。</p>
                        <p className="mt-2">各 <InlineMath math="x \in [a, b]" /> について、<InlineMath math="|f_n(x) - f_m(x)| \leq d_\infty(f_n, f_m)" /> であるから、<InlineMath math="\{f_n(x)\}" /> は <InlineMath math="\mathbb{R}" /> のコーシー列である。<InlineMath math="\mathbb{R}" /> は完備なので収束し、その極限を <InlineMath math="f(x)" /> と定める。</p>
                        <p className="mt-2">一様収束：<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="n, m > N" /> ならば <InlineMath math="d_\infty(f_n, f_m) < \varepsilon" /> となる <InlineMath math="N" /> をとる。各 <InlineMath math="x" /> について <InlineMath math="|f_n(x) - f_m(x)| < \varepsilon" />（<InlineMath math="n, m > N" />）であるから、<InlineMath math="m \to \infty" /> として <InlineMath math="|f_n(x) - f(x)| \leq \varepsilon" />（<InlineMath math="n > N" />）を得る。<InlineMath math="x" /> は任意なので、<InlineMath math="n > N" /> ならば <InlineMath math="\displaystyle \sup_x |f_n(x) - f(x)| \leq \varepsilon" /> である。</p>
                        <p className="mt-2">連続性：<InlineMath math="x_0 \in [a, b]" /> と <InlineMath math="\varepsilon > 0" /> をとる。上の結果より、すべての <InlineMath math="x" /> について <InlineMath math="|f_n(x) - f(x)| \leq \varepsilon/3" /> となる <InlineMath math="n" /> がある。<InlineMath math="f_n" /> は連続なので、<InlineMath math="|x - x_0| < \delta" /> ならば <InlineMath math="|f_n(x) - f_n(x_0)| < \varepsilon/3" /> となる <InlineMath math="\delta > 0" /> がある。このとき</p>
                        <p className="mt-2 ml-4"><InlineMath math="|f(x) - f(x_0)| \leq |f(x) - f_n(x)| + |f_n(x) - f_n(x_0)| + |f_n(x_0) - f(x_0)| < \varepsilon" /></p>
                        <p>であり、<InlineMath math="f" /> は <InlineMath math="x_0" /> で連続である。したがって <InlineMath math="f \in C[a, b]" /> であり、<InlineMath math="d_\infty(f_n, f) \leq \varepsilon" />（<InlineMath math="n > N" />）より <InlineMath math="f_n \to f" /> である。よって <InlineMath math="C[a, b]" /> は完備である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={12}>
                    <p>孤立点（<InlineMath math="\{x\}" /> が開集合となる点 <InlineMath math="x" />）をもたない空でない完備距離空間は、非可算集合であることを証明せよ。（Theorem 10.6-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> を孤立点をもたない空でない完備距離空間とし、<InlineMath math="X" /> が可算であると仮定して矛盾を導く。<InlineMath math="X" /> は空でなく、孤立点をもたないので有限集合ではない（有限の距離空間は離散位相をもち、すべての点が孤立点となるため）。したがって <InlineMath math="X = \{x_1, x_2, \dots\}" /> と番号づけられる。</p>
                        <p className="mt-2">距離空間はハウスドルフ空間であるから（Proposition 9.2-2）、1点集合 <InlineMath math="\{x_n\}" /> は閉集合である（Proposition 6.1-1）。したがって <InlineMath math="\overline{\{x_n\}} = \{x_n\}" /> である。<InlineMath math="x_n" /> は孤立点でないので <InlineMath math="\{x_n\}" /> は開集合でなく、その内部は <InlineMath math="\mathrm{Int}(\{x_n\}) = \emptyset" /> である。よって <InlineMath math="\{x_n\}" /> は疎集合である（Definition 10.6-1 (1)）。</p>
                        <p className="mt-2">このとき <InlineMath math="\displaystyle X = \bigcup_{n} \{x_n\}" /> は可算個の疎集合の和集合であるから、<InlineMath math="X" /> は第一類集合である。これは、空でない完備距離空間が第二類集合であるというベールのカテゴリー定理（Theorem 10.6-1）に矛盾する。したがって <InlineMath math="X" /> は非可算である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
