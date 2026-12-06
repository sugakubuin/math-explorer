import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="m" /> を法として整数 <InlineMath math="a, b" /> が合同であることの定義を述べよ。また、次の合同式の真偽を判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="38 \equiv 14 \pmod{12}" /></p>
                    <p className="mt-2">(2) <InlineMath math="-7 \equiv 5 \pmod{6}" /></p>
                    <p className="mt-2">(3) <InlineMath math="25 \equiv 4 \pmod{8}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> を正の整数とする。<InlineMath math="m \mid (a - b)" /> が成り立つとき、<InlineMath math="a" /> と <InlineMath math="b" /> は <InlineMath math="m" /> を法として合同であるといい、<InlineMath math="a \equiv b \pmod{m}" /> と書く（Definition 4.1-1）。</p>
                        <p className="mt-4">(1) 真である。<InlineMath math="38 - 14 = 24 = 12 \times 2" /> である。</p>
                        <p className="mt-4">(2) 真である。<InlineMath math="-7 - 5 = -12 = 6 \times (-2)" /> である。</p>
                        <p className="mt-4">(3) 偽である。<InlineMath math="25 - 4 = 21" /> は <InlineMath math="8" /> で割り切れない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="m" /> を法とする完全剰余系の定義を述べよ。また、次の集合が <InlineMath math="6" /> を法とする完全剰余系であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\{0, 7, 14, 21, 28, 35\}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\{1, 3, 5, 7, 9, 11\}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> を法とする <InlineMath math="m" /> 個の剰余類のそれぞれから代表を一つずつ選んで得られる <InlineMath math="m" /> 個の整数の集合を、完全剰余系という。言い換えると、どの二つも <InlineMath math="m" /> を法として合同でない <InlineMath math="m" /> 個の整数の集合である（Definition 4.2-2）。</p>
                        <p className="mt-4">(1) <InlineMath math="6" /> で割った余りはそれぞれ <InlineMath math="0, 1, 2, 3, 4, 5" /> であり、すべて異なる。Proposition 4.1-1 より、余りが異なる二数は合同でないので、どの二つも合同でない6個の整数であり、完全剰余系である。</p>
                        <p className="mt-4">(2) <InlineMath math="6" /> で割った余りは <InlineMath math="1, 3, 5, 1, 3, 5" /> である。例えば <InlineMath math="1 \equiv 7 \pmod 6" /> なので、完全剰余系ではない。実際、偶数の剰余類 <InlineMath math="\overline{0}, \overline{2}, \overline{4}" /> の代表が含まれていない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="\mathbb{Z}/m\mathbb{Z}" />（<InlineMath math="m \geq 2" />）の元 <InlineMath math="\overline{a}" /> が乗法の逆元をもつための必要十分条件を述べよ。また、<InlineMath math="\mathbb{Z}/10\mathbb{Z}" /> の可逆元をすべて求め、それぞれの逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\overline{a}" /> が逆元をもつための必要十分条件は <InlineMath math="\gcd(a, m) = 1" /> であり、逆元はもしあればただ一つである（Theorem 4.3-1）。</p>
                        <p className="mt-2"><InlineMath math="0 \leq a \leq 9" /> のうち <InlineMath math="\gcd(a, 10) = 1" /> をみたすのは <InlineMath math="a = 1, 3, 7, 9" /> なので、可逆元は <InlineMath math="\overline{1}, \overline{3}, \overline{7}, \overline{9}" /> である。</p>
                        <BlockMath math="1 \times 1 = 1, \quad 3 \times 7 = 21 \equiv 1, \quad 9 \times 9 = 81 \equiv 1 \pmod{10}" />
                        <p className="mt-2">なので、<InlineMath math="\overline{1}^{-1} = \overline{1}" />、<InlineMath math="\overline{3}^{-1} = \overline{7}" />、<InlineMath math="\overline{7}^{-1} = \overline{3}" />、<InlineMath math="\overline{9}^{-1} = \overline{9}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="3^{100}" /> を <InlineMath math="7" /> で割った余りを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="3^3 = 27 = 28 - 1" /> なので <InlineMath math="3^3 \equiv -1 \pmod 7" /> である。<InlineMath math="100 = 3 \times 33 + 1" /> なので、Corollary 4.1-1 と Theorem 4.1-1 より</p>
                        <BlockMath math="3^{100} = (3^3)^{33} \cdot 3 \equiv (-1)^{33} \cdot 3 = -3 \equiv 4 \pmod 7" />
                        <p className="mt-2">である。Proposition 4.1-1 より、求める余りは <InlineMath math="4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>1次合同方程式 <InlineMath math="12x \equiv 18 \pmod{30}" /> を解け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d = \gcd(12, 30) = 6" /> であり、<InlineMath math="6 \mid 18" /> なので、Theorem 4.4-1 より解をもち、<InlineMath math="30" /> を法としてちょうど <InlineMath math="6" /> 個の解がある。</p>
                        <p className="mt-2"><InlineMath math="12x - 18 = 30k" /> の両辺を <InlineMath math="6" /> で割ると <InlineMath math="2x - 3 = 5k" /> なので、元の方程式は <InlineMath math="2x \equiv 3 \pmod 5" /> と同値である。<InlineMath math="2 \times 3 = 6 \equiv 1 \pmod 5" /> より <InlineMath math="\overline{2}^{-1} = \overline{3}" /> なので、両辺に <InlineMath math="3" /> を掛けて</p>
                        <BlockMath math="x \equiv 9 \equiv 4 \pmod 5" />
                        <p className="mt-2">を得る。よって <InlineMath math="x_0 = 4" /> が一つの解であり、Theorem 4.4-1 より解全体は</p>
                        <BlockMath math="x \equiv 4, \ 9, \ 14, \ 19, \ 24, \ 29 \pmod{30}" />
                        <p className="mt-2">である。例えば <InlineMath math="12 \times 4 - 18 = 30" /> であり、確かに <InlineMath math="30" /> で割り切れる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="3" /> で割ると <InlineMath math="2" /> 余り、<InlineMath math="5" /> で割ると <InlineMath math="3" /> 余り、<InlineMath math="7" /> で割ると <InlineMath math="2" /> 余る整数をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>求める整数は連立合同式 <InlineMath math="x \equiv 2 \pmod 3" />、<InlineMath math="x \equiv 3 \pmod 5" />、<InlineMath math="x \equiv 2 \pmod 7" /> の解である。<InlineMath math="3, 5, 7" /> は2つずつ互いに素なので、中国剰余定理（Theorem 4.4-2）より、解は <InlineMath math="M = 105" /> を法としてただ一つ存在する。</p>
                        <p className="mt-2"><InlineMath math="M_1 = 105/3 = 35" />、<InlineMath math="M_2 = 105/5 = 21" />、<InlineMath math="M_3 = 105/7 = 15" /> とおく。<InlineMath math="35 \equiv 2 \pmod 3" /> の逆元は <InlineMath math="2" />（<InlineMath math="2 \times 2 = 4 \equiv 1" />）、<InlineMath math="21 \equiv 1 \pmod 5" /> の逆元は <InlineMath math="1" />、<InlineMath math="15 \equiv 1 \pmod 7" /> の逆元は <InlineMath math="1" /> である。よって</p>
                        <BlockMath math="\begin{aligned} x &\equiv 2 \cdot 35 \cdot 2 + 3 \cdot 21 \cdot 1 + 2 \cdot 15 \cdot 1 \\ &= 140 + 63 + 30 = 233 \equiv 23 \pmod{105} \end{aligned}" />
                        <p className="mt-2">である。実際 <InlineMath math="23 = 3 \times 7 + 2 = 5 \times 4 + 3 = 7 \times 3 + 2" /> である。求める整数は <InlineMath math="23 + 105t" />（<InlineMath math="t \in \mathbb{Z}" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>正の整数 <InlineMath math="n" /> を十進法で <InlineMath math="\displaystyle n = \sum_{k=0}^{L} c_k 10^k" />（<InlineMath math="0 \leq c_k \leq 9" />）と表す。<InlineMath math="n" /> は各桁の和 <InlineMath math="\displaystyle \sum_{k=0}^{L} c_k" /> と <InlineMath math="9" /> を法として合同であることを示せ。また、これを用いて <InlineMath math="123456789" /> が <InlineMath math="9" /> で割り切れるかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="10 \equiv 1 \pmod 9" /> なので、Corollary 4.1-1 より、すべての <InlineMath math="k \geq 0" /> で <InlineMath math="10^k \equiv 1^k = 1 \pmod 9" /> である。多項式 <InlineMath math="\displaystyle f(x) = \sum_{k=0}^{L} c_k x^k" /> に Corollary 4.1-1 を適用すると</p>
                        <BlockMath math="n = f(10) \equiv f(1) = \sum_{k=0}^{L} c_k \pmod 9" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="123456789" /> の各桁の和は <InlineMath math="1 + 2 + \cdots + 9 = 45 = 9 \times 5" /> なので、<InlineMath math="123456789 \equiv 45 \equiv 0 \pmod 9" /> であり、<InlineMath math="9" /> で割り切れる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="8" /> で割って <InlineMath math="7" /> 余る正の整数は、3つの整数の平方の和として表せないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>任意の整数 <InlineMath math="x" /> について、<InlineMath math="x^2" /> を <InlineMath math="8" /> で割った余りは <InlineMath math="0, 1, 4" /> のいずれかであることを示す。<InlineMath math="x" /> を <InlineMath math="8" /> で割った余りを <InlineMath math="r" /> とすると、Corollary 4.1-1 より <InlineMath math="x^2 \equiv r^2 \pmod 8" /> である。<InlineMath math="r = 0, 1, \ldots, 7" /> について</p>
                        <BlockMath math="\begin{aligned} r^2 &= 0, 1, 4, 9, 16, 25, 36, 49 \\ &\equiv 0, 1, 4, 1, 0, 1, 4, 1 \pmod 8 \end{aligned}" />
                        <p className="mt-2">であり、主張が成り立つ。</p>
                        <p className="mt-2"><InlineMath math="n = x^2 + y^2 + z^2" /> と表せたとすると、Theorem 4.1-1 より <InlineMath math="n \equiv a + b + c \pmod 8" />（<InlineMath math="a, b, c \in \{0, 1, 4\}" />）である。<InlineMath math="a \leq b \leq c" /> として和をすべて挙げると</p>
                        <BlockMath math="\begin{aligned} &0 + 0 + 0 = 0, \ 0 + 0 + 1 = 1, \ 0 + 0 + 4 = 4, \\ &0 + 1 + 1 = 2, \ 0 + 1 + 4 = 5, \ 0 + 4 + 4 = 8, \\ &1 + 1 + 1 = 3, \ 1 + 1 + 4 = 6, \ 1 + 4 + 4 = 9, \\ &4 + 4 + 4 = 12 \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="8" /> で割った余りは <InlineMath math="0, 1, 4, 2, 5, 0, 3, 6, 1, 4" /> である。<InlineMath math="7" /> は現れないので、<InlineMath math="n \equiv 7 \pmod 8" /> となることはない。よって <InlineMath math="8" /> で割って <InlineMath math="7" /> 余る整数は3つの平方の和で表せない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="m" /> を正の整数、<InlineMath math="a" /> を <InlineMath math="\gcd(a, m) = 1" /> をみたす整数とする。<InlineMath math="\{r_1, \ldots, r_m\}" /> が <InlineMath math="m" /> を法とする完全剰余系ならば、<InlineMath math="\{ar_1, \ldots, ar_m\}" /> も <InlineMath math="m" /> を法とする完全剰余系であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Definition 4.2-2 より、<InlineMath math="m" /> 個の整数 <InlineMath math="ar_1, \ldots, ar_m" /> のどの二つも <InlineMath math="m" /> を法として合同でないことを示せばよい。</p>
                        <p className="mt-2"><InlineMath math="i \neq j" /> について <InlineMath math="ar_i \equiv ar_j \pmod m" /> と仮定する。<InlineMath math="\gcd(a, m) = 1" /> なので、合同式の割り算（Proposition 4.1-3）より <InlineMath math="r_i \equiv r_j \pmod m" /> である。これは <InlineMath math="\{r_1, \ldots, r_m\}" /> が完全剰余系であることに反する。</p>
                        <p className="mt-2">よって <InlineMath math="ar_1, \ldots, ar_m" /> はどの二つも合同でない <InlineMath math="m" /> 個の整数であり、<InlineMath math="m" /> を法とする完全剰余系である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="k \geq 3" /> とする。合同方程式 <InlineMath math="x^2 \equiv 1 \pmod{2^k}" /> の解は、<InlineMath math="2^k" /> を法としてちょうど</p>
                    <BlockMath math="x \equiv 1, \quad 2^{k-1} - 1, \quad 2^{k-1} + 1, \quad 2^k - 1 \pmod{2^k}" />
                    <p className="mt-2">の4個であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>4個の数が解であること。<InlineMath math="x = \pm 1 + 2^{k-1}t" />（<InlineMath math="t \in \mathbb{Z}" />）と書ける数について</p>
                        <BlockMath math="x^2 = 1 \pm 2^k t + 2^{2k-2} t^2" />
                        <p className="mt-2">であり、<InlineMath math="k \geq 2" /> より <InlineMath math="2k - 2 \geq k" /> なので <InlineMath math="x^2 \equiv 1 \pmod{2^k}" /> である。挙げた4個の数は <InlineMath math="t = 0, 1" /> と符号 <InlineMath math="\pm" /> の組み合わせで表される。</p>
                        <p className="mt-2">4個の数が互いに合同でないこと。<InlineMath math="k \geq 3" /> では <InlineMath math="2^{k-1} \geq 4" /> なので</p>
                        <BlockMath math="0 < 1 < 2^{k-1} - 1 < 2^{k-1} + 1 < 2^k - 1 < 2^k" />
                        <p className="mt-2">であり、<InlineMath math="0" /> 以上 <InlineMath math="2^k" /> 未満の相異なる4個の整数は <InlineMath math="2^k" /> を法として互いに合同でない（Proposition 4.1-1）。</p>
                        <p className="mt-2">ほかに解がないこと。<InlineMath math="x^2 \equiv 1 \pmod{2^k}" /> とすると、<InlineMath math="x^2" /> は奇数なので <InlineMath math="x" /> は奇数であり、<InlineMath math="x - 1" /> と <InlineMath math="x + 1" /> はどちらも偶数である。両者の差は <InlineMath math="2" /> なので、一方を <InlineMath math="4" /> が割り切れば他方は <InlineMath math="4" /> で割り切れない（両方を <InlineMath math="4" /> が割り切れば <InlineMath math="4 \mid 2" /> となる）。そこで、<InlineMath math="x - 1" /> と <InlineMath math="x + 1" /> のうち <InlineMath math="4" /> で割り切れないほうを <InlineMath math="u" />、他方を <InlineMath math="v" /> とすると、<InlineMath math="u = 2u'" />（<InlineMath math="u'" /> は奇数）である。<InlineMath math="2^k \mid uv = 2u'v" /> より <InlineMath math="2^{k-1} \mid u'v" /> であり、<InlineMath math="\gcd(2^{k-1}, u') = 1" /> なので、ユークリッドの補題（Proposition 2.4-1）より <InlineMath math="2^{k-1} \mid v" /> である。よって <InlineMath math="x \equiv 1" /> または <InlineMath math="x \equiv -1 \pmod{2^{k-1}}" /> であり、<InlineMath math="x" /> は <InlineMath math="\pm 1 + 2^{k-1}t" /> の形である。<InlineMath math="t" /> を <InlineMath math="2" /> で割った余りで分ければ、<InlineMath math="x" /> は <InlineMath math="2^k" /> を法として上の4個のいずれかに合同である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
