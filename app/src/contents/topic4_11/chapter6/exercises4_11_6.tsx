import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_11_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="\mathbb{Q}(\sqrt{3})" /> の順序をすべて挙げ、それぞれで <InlineMath math="1 - \sqrt{3}" /> の符号を答えよ。</p>
                    <ExerciseSolution>
                        <p>順序は、<InlineMath math="\sqrt{3} \mapsto \sqrt{3}" /> と <InlineMath math="\sqrt{3} \mapsto -\sqrt{3}" /> の 2 つの埋め込みに対応する 2 個である。<InlineMath math="1 - \sqrt{3}" /> は前者で負、後者で正である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="\mathbb{F}_p(t)" /> は順序をもつか。理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p>もたない。<InlineMath math="-1" /> は <InlineMath math="1" /> の <InlineMath math="p - 1" /> 個の和で、<InlineMath math="1 = 1^2" /> なので平方和になる（Theorem 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p>スツルム列を使って、<InlineMath math="x^3 - x - 1" /> の実根の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>列は <InlineMath math="x^3 - x - 1" />、<InlineMath math="3 x^2 - 1" />、<InlineMath math="\frac{2}{3} x + 1" />、<InlineMath math="- \frac{23}{4}" /> である。十分小さい点では符号が <InlineMath math="-, +, -, -" /> で <InlineMath math="V = 2" />、十分大きい点では <InlineMath math="+, +, +, -" /> で <InlineMath math="V = 1" /> である。実根は <InlineMath math="1" /> 個である（Theorem 6.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\mathbb{R}(t)" /> に、<InlineMath math="t" /> がすべての実数より大きい順序を入れる。<InlineMath math="t^2 - 5 t" /> の符号を答え、<InlineMath math="1/t" /> がすべての正の実数より小さい正の元であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t^2 - 5 t = t (t - 5)" /> は正の 2 元の積なので正である。<InlineMath math="\varepsilon > 0" /> を実数とすると <InlineMath math="t > 1/\varepsilon > 0" /> なので、<InlineMath math="0 < 1/t < \varepsilon" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p>実閉体 <InlineMath math="R" /> の正の元 <InlineMath math="a" /> と整数 <InlineMath math="n \geq 1" /> に対して、<InlineMath math="x^n = a" /> をみたす正の元が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = x^n - a" /> は <InlineMath math="f(0) = -a < 0" />、<InlineMath math="f(1 + a) = (1 + a)^n - a > 0" /> を満たす。中間値の定理により、<InlineMath math="0" /> と <InlineMath math="1 + a" /> の間に根がある（Corollary 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="F" /> を形式的実体、<InlineMath math="a \in F" /> を平方でない元とする。<InlineMath math="F(\sqrt{a})" /> が形式的実体であることと、<InlineMath math="-a" /> が <InlineMath math="F" /> の平方和でないことが同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle -a = \sum s_i^2" /> なら <InlineMath math="\displaystyle -1 = \sum (s_i / \sqrt{a})^2" /> なので、<InlineMath math="F(\sqrt{a})" /> は形式的実体でない。逆に <InlineMath math="-a" /> が平方和でなければ、平方和の全体 <InlineMath math="T" /> は <InlineMath math="-a" /> を含まないので、<InlineMath math="a" /> を含む順序がある（Theorem 6.1-1）。その順序は <InlineMath math="F(\sqrt{a})" /> に延長できる（Theorem 6.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p>すべての実数で非負の多項式 <InlineMath math="f \in \mathbb{R}[x]" /> は、2 つの多項式の平方の和であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \neq 0" /> を因数分解すると、<InlineMath math="f \geq 0" /> より実根の重複度は偶数で、最高次の係数は正である。残りは <InlineMath math="(x - c)^2 + d^2" /> の形の 2 次式の積である。よって <InlineMath math="f" /> は、平方の式と、<InlineMath math="|g + i h|^2 = g^2 + h^2" /> の形の式の積になる。実際 <InlineMath math="(x - c) + i d" /> の形の複素係数多項式の積を <InlineMath math="g + i h" /> とすればよい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>実数体 <InlineMath math="\mathbb{R}" /> の体としての自己同型は、恒等写像だけであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma" /> を自己同型とする。<InlineMath math="a > 0" /> は <InlineMath math="b \neq 0" /> により <InlineMath math="a = b^2" /> と書けるので、<InlineMath math="\sigma(a) = \sigma(b)^2 > 0" /> である。よって <InlineMath math="\sigma" /> は大小関係を保つ。また <InlineMath math="\sigma" /> は <InlineMath math="\mathbb{Q}" /> の元を固定する。<InlineMath math="\sigma(x) \neq x" /> となる <InlineMath math="x" /> があれば、<InlineMath math="x" /> と <InlineMath math="\sigma(x)" /> の間に有理数 <InlineMath math="r" /> がある。<InlineMath math="x < r" /> なら <InlineMath math="\sigma(x) < r" /> で、<InlineMath math="x > r" /> なら <InlineMath math="\sigma(x) > r" /> なので、矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="F" /> が形式的実体ならば、有理関数体 <InlineMath math="F(t)" /> も形式的実体であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle -1 = \sum (p_i / q)^2" />（<InlineMath math="p_i, q \in F[t]" />、<InlineMath math="q \neq 0" />）とすると <InlineMath math="\displaystyle \sum p_i^2 = - q^2" /> である。<InlineMath math="m" /> を <InlineMath math="\deg p_i" /> の最大値、<InlineMath math="c_i" /> を <InlineMath math="p_i" /> の <InlineMath math="t^m" /> の係数とする。形式的実体では、平方和が <InlineMath math="0" /> なら各項は <InlineMath math="0" /> なので、<InlineMath math="\displaystyle \sum c_i^2 \neq 0" /> である。よって左辺の最高次は <InlineMath math="t^{2 m}" /> で、<InlineMath math="q" /> の最高次の係数 <InlineMath math="b" /> により <InlineMath math="\displaystyle \sum c_i^2 = - b^2" /> となる。これは <InlineMath math="-1" /> が平方和であることを意味し、矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="R" /> を実閉体、<InlineMath math="S" /> を <InlineMath math="R" /> を含む順序体、<InlineMath math="g_1, \ldots, g_m \in R[x_1, \ldots, x_n]" /> とする。ある <InlineMath math="a \in S^n" /> ですべての <InlineMath math="g_j(a) > 0" /> なら、ある <InlineMath math="b \in R^n" /> ですべての <InlineMath math="g_j(b) > 0" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S" /> の実閉包で <InlineMath math="z_j^2 = g_j(a)" /> となる <InlineMath math="z_j \neq 0" /> をとり、<InlineMath math="A = R[a_1, \ldots, a_n, z_1, \ldots, z_m, z_1^{-1}, \ldots, z_m^{-1}]" /> とする。<InlineMath math="A" /> は有限生成な整域で、その商体は実閉体に含まれるので形式的実体である。準同型定理により <InlineMath math="R" /> 代数の準同型 <InlineMath math="\varphi : A \to R" /> がある（Theorem 6.4-1）。<InlineMath math="b_i = \varphi(a_i)" /> とすると、<InlineMath math="g_j(b) = \varphi(z_j)^2" /> で、<InlineMath math="z_j" /> は可逆なので <InlineMath math="\varphi(z_j) \neq 0" /> である。よって <InlineMath math="g_j(b) > 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
