import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>ペル方程式の定義を述べよ。また、<InlineMath math="(9, 4)" /> と <InlineMath math="(2, 1)" /> がそれぞれ <InlineMath math="x^2 - 5y^2 = 1" /> の解であるかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p>平方数でない正の整数 <InlineMath math="d" /> について、方程式 <InlineMath math="x^2 - dy^2 = 1" /> の整数解を求める問題をペル方程式という。<InlineMath math="(\pm 1, 0)" /> を自明な解、<InlineMath math="x, y > 0" /> である解を正の解という（Definition 9.1-1）。</p>
                        <p className="mt-2"><InlineMath math="9^2 - 5 \times 4^2 = 81 - 80 = 1" /> なので、<InlineMath math="(9, 4)" /> は正の解である。<InlineMath math="2^2 - 5 \times 1^2 = 4 - 5 = -1" /> なので、<InlineMath math="(2, 1)" /> は解ではない（右辺が <InlineMath math="-1" /> の方程式の解である）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p><InlineMath math="\mathbb{Z}[\sqrt{d}]" /> の元のノルムの定義と、ノルムの乗法性を述べよ。また、<InlineMath math="d = 3" /> として <InlineMath math="N(2 + \sqrt{3})" /> と <InlineMath math="(2 + \sqrt{3})^2" /> を計算し、乗法性を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha = x + y\sqrt{d} \in \mathbb{Z}[\sqrt{d}]" /> に対し、<InlineMath math="N(\alpha) = x^2 - dy^2 = \alpha\alpha'" /> をノルムという（Definition 9.1-2）。<InlineMath math="\alpha, \beta \in \mathbb{Z}[\sqrt{d}]" /> について <InlineMath math="N(\alpha\beta) = N(\alpha)N(\beta)" /> が成り立つ（Proposition 9.1-2）。</p>
                        <p className="mt-2"><InlineMath math="N(2 + \sqrt{3}) = 4 - 3 = 1" /> である。<InlineMath math="(2 + \sqrt{3})^2 = 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}" /> であり</p>
                        <BlockMath math="N(7 + 4\sqrt{3}) = 49 - 3 \times 16 = 1 = N(2 + \sqrt{3})^2" />
                        <p className="mt-2">なので、乗法性が成り立っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>ペル方程式の基本解の定義を述べよ。また、<InlineMath math="x^2 - 6y^2 = 1" /> の基本解を求めよ。</p>
                    <ExerciseSolution>
                        <p>ペル方程式の正の解のうち、<InlineMath math="y" /> が最小のものを基本解という（Definition 9.2-2）。</p>
                        <p className="mt-2"><InlineMath math="y = 1, 2, \ldots" /> の順に <InlineMath math="6y^2 + 1" /> が平方数になるかを調べる。<InlineMath math="y = 1" /> では <InlineMath math="7" /> で平方数でない。<InlineMath math="y = 2" /> では <InlineMath math="25 = 5^2" /> である。よって基本解は <InlineMath math="(5, 2)" /> である。実際 <InlineMath math="25 - 24 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="\sqrt{8}" /> の展開の漸化式 <InlineMath math="P_0 = 0" />、<InlineMath math="Q_0 = 1" />、<InlineMath math="a_k = \lfloor (P_k + \sqrt{8})/Q_k \rfloor" />、<InlineMath math="P_{k+1} = a_k Q_k - P_k" />、<InlineMath math="Q_{k+1} = (8 - P_{k+1}^2)/Q_k" /> を計算して <InlineMath math="\sqrt{8}" /> の連分数展開を求めよ。また、近似分数を用いて <InlineMath math="x^2 - 8y^2 = 1" /> の基本解を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2 < \sqrt{8} < 3" />（<InlineMath math="\sqrt{8} = 2.828\ldots" />）に注意して計算する（Definition 9.2-1）。</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li><InlineMath math="k = 0" />：<InlineMath math="a_0 = 2" />。<InlineMath math="P_1 = 2 \cdot 1 - 0 = 2" />、<InlineMath math="Q_1 = (8 - 4)/1 = 4" /></li>
                            <li><InlineMath math="k = 1" />：<InlineMath math="x_1 = (2 + \sqrt{8})/4 = 1.20\ldots" />、<InlineMath math="a_1 = 1" />。<InlineMath math="P_2 = 1 \cdot 4 - 2 = 2" />、<InlineMath math="Q_2 = (8 - 4)/4 = 1" /></li>
                            <li><InlineMath math="k = 2" />：<InlineMath math="x_2 = 2 + \sqrt{8} = 4.82\ldots" />、<InlineMath math="a_2 = 4" />。<InlineMath math="P_3 = 4 \cdot 1 - 2 = 2" />、<InlineMath math="Q_3 = (8 - 4)/1 = 4" /></li>
                        </ul>
                        <p className="mt-2"><InlineMath math="(P_3, Q_3) = (P_1, Q_1)" /> なので以後くり返し、<InlineMath math="\sqrt{8} = [2; \overline{1, 4}]" /> である。</p>
                        <p className="mt-2">近似分数は <InlineMath math="p_0/q_0 = 2/1" />、<InlineMath math="p_1/q_1 = (1 \cdot 2 + 1)/(1 \cdot 1 + 0) = 3/1" /> である。ノルムは</p>
                        <BlockMath math="\begin{aligned} 2^2 - 8 \cdot 1^2 &= -4 = (-1)^1 Q_1, \\ 3^2 - 8 \cdot 1^2 &= 1 = (-1)^2 Q_2 \end{aligned}" />
                        <p className="mt-2">であり（Proposition 9.2-1）、最初にノルムが <InlineMath math="1" /> になるのは <InlineMath math="k = 1" /> である。Corollary 9.2-1 より基本解は <InlineMath math="(3, 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="x^2 - 3y^2 = 1" /> の基本解が <InlineMath math="(2, 1)" /> であることを用いて、正の解を小さい順に4個求めよ。また、4番目の解が実際に解であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_1 = 2" /> なので、Proposition 9.3-1 の3項漸化式は <InlineMath math="x_{n+2} = 4x_{n+1} - x_n" />、<InlineMath math="y_{n+2} = 4y_{n+1} - y_n" /> である。<InlineMath math="(x_1, y_1) = (2, 1)" /> と、<InlineMath math="(2 + \sqrt{3})^2 = 7 + 4\sqrt{3}" /> より <InlineMath math="(x_2, y_2) = (7, 4)" /> なので</p>
                        <BlockMath math="\begin{aligned} x_3 &= 4 \cdot 7 - 2 = 26, & y_3 &= 4 \cdot 4 - 1 = 15, \\ x_4 &= 4 \cdot 26 - 7 = 97, & y_4 &= 4 \cdot 15 - 4 = 56 \end{aligned}" />
                        <p className="mt-2">である。Theorem 9.3-1 より、正の解は <InlineMath math="(2 + \sqrt{3})^n" /> から得られるものに限られ、小さい順に <InlineMath math="(2, 1), (7, 4), (26, 15), (97, 56)" /> である。</p>
                        <p className="mt-2"><InlineMath math="97^2 - 3 \times 56^2 = 9409 - 3 \times 3136 = 9409 - 9408 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="x^2 - 21y^2 = -1" /> が整数解をもたないことを示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="x^2 - 17y^2 = -1" /> の解を一つ見つけ、それを用いて <InlineMath math="x^2 - 17y^2 = 1" /> の正の解を一つ求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="21 = 3 \times 7" /> は、<InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素因数 <InlineMath math="3" /> をもつ。Proposition 9.4-1 より、負のペル方程式 <InlineMath math="x^2 - 21y^2 = -1" /> は整数解をもたない。直接確かめると、解があれば <InlineMath math="x^2 \equiv -1 \equiv 2 \pmod 3" /> となるが、平方数を <InlineMath math="3" /> で割った余りは <InlineMath math="0" /> か <InlineMath math="1" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="4^2 - 17 \times 1^2 = 16 - 17 = -1" /> なので、<InlineMath math="(4, 1)" /> は負のペル方程式の解である。Proposition 9.4-2 より</p>
                        <BlockMath math="(4 + \sqrt{17})^2 = (16 + 17) + 8\sqrt{17} = 33 + 8\sqrt{17}" />
                        <p className="mt-2">であり、<InlineMath math="(33, 8)" /> はペル方程式の正の解である。実際 <InlineMath math="33^2 - 17 \times 8^2 = 1089 - 1088 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="(4, 1)" /> が <InlineMath math="x^2 - 3y^2 = 13" /> の解であることを確かめ、ペル方程式 <InlineMath math="x^2 - 3y^2 = 1" /> の解を用いて別の正の解を一つ求めよ。</p>
                    <p className="mt-2">(2) <InlineMath math="x^2 - 3y^2 = 2" /> は整数解をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="4^2 - 3 \times 1^2 = 16 - 3 = 13" /> である。ペル方程式の解 <InlineMath math="2 + \sqrt{3}" /> を掛けると</p>
                        <BlockMath math="(4 + \sqrt{3})(2 + \sqrt{3}) = 8 + 4\sqrt{3} + 2\sqrt{3} + 3 = 11 + 6\sqrt{3}" />
                        <p className="mt-2">であり、Proposition 9.4-3 より <InlineMath math="(11, 6)" /> も解である。実際 <InlineMath math="121 - 3 \times 36 = 121 - 108 = 13" /> である。</p>
                        <p className="mt-4">(2) 解があるとすると <InlineMath math="x^2 = 3y^2 + 2 \equiv 2 \pmod 3" /> である。<InlineMath math="x \equiv 0, 1, 2 \pmod 3" /> に応じて <InlineMath math="x^2 \equiv 0, 1, 4 \equiv 1 \pmod 3" /> なので、平方数を <InlineMath math="3" /> で割った余りは <InlineMath math="0" /> か <InlineMath math="1" /> であり、<InlineMath math="2" /> にはならない。よって整数解をもたない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="9" number={8}>
                    <p>斜辺の長さが <InlineMath math="65" /> である原始ピタゴラス数をすべて求めよ。ただし2番目の数は偶数とする。</p>
                    <ExerciseSolution>
                        <p>Theorem 9.5-1 より <InlineMath math="m^2 + n^2 = 65" />、<InlineMath math="m > n \geq 1" />、<InlineMath math="\gcd(m, n) = 1" />、偶奇が異なる組を探す。<InlineMath math="65 = 64 + 1 = 49 + 16" /> なので、<InlineMath math="(m, n) = (8, 1), (7, 4)" /> である。</p>
                        <p>対応する組は <InlineMath math="(63, 16, 65)" /> と <InlineMath math="(33, 56, 65)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={9}>
                    <p>正の整数 <InlineMath math="n" /> と <InlineMath math="d = n^2 + 1" /> について、次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="(n, 1)" /> は <InlineMath math="x^2 - dy^2 = -1" /> の解である。</p>
                    <p className="mt-2">(2) ペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> の基本解は <InlineMath math="(2n^2 + 1, 2n)" /> である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n^2 < d < (n + 1)^2" /> なので、<InlineMath math="d" /> は平方数でない正の整数である。</p>
                        <p className="mt-4">(1) <InlineMath math="n^2 - (n^2 + 1) \cdot 1^2 = -1" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\sqrt{d}" /> の連分数展開の最初の部分商を求める。<InlineMath math="n < \sqrt{d} < n + 1" /> より <InlineMath math="a_0 = n" /> であり、完全商は</p>
                        <BlockMath math="x_1 = \frac{1}{\sqrt{n^2 + 1} - n} = \sqrt{n^2 + 1} + n" />
                        <p className="mt-2">である。<InlineMath math="2n < x_1 < 2n + 1" /> より <InlineMath math="a_1 = 2n" /> である。Definition 8.1-2 の漸化式より</p>
                        <BlockMath math="\begin{aligned} p_0 &= n, \quad q_0 = 1, \\ p_1 &= a_1 p_0 + 1 = 2n^2 + 1, \\ q_1 &= a_1 q_0 + 0 = 2n \end{aligned}" />
                        <p className="mt-2">である。ノルムを計算すると</p>
                        <BlockMath math="\begin{aligned} p_0^2 - dq_0^2 &= n^2 - (n^2 + 1) = -1, \\ p_1^2 - dq_1^2 &= (4n^4 + 4n^2 + 1) - (n^2 + 1) \cdot 4n^2 = 1 \end{aligned}" />
                        <p className="mt-2">である。近似分数を順に調べて最初にノルムが <InlineMath math="1" /> となるのは <InlineMath math="k = 1" /> なので、Corollary 9.2-1 より基本解は <InlineMath math="(p_1, q_1) = (2n^2 + 1, 2n)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p>負のペル方程式 <InlineMath math="x^2 - dy^2 = -1" /> が正の解をもつとする。正の解 <InlineMath math="(a, b)" /> のうち <InlineMath math="\eta = a + b\sqrt{d}" /> が最小のものをとると、<InlineMath math="\eta^2" /> はペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> の基本解 <InlineMath math="\varepsilon" /> に等しいことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>補題：<InlineMath math="N(\alpha) = -1" /> かつ <InlineMath math="\alpha > 1" /> ならば、<InlineMath math="\alpha = x + y\sqrt{d}" /> の <InlineMath math="x, y" /> は正である。</b><InlineMath math="\alpha\alpha' = -1" /> より <InlineMath math="\alpha' = -1/\alpha" /> であり、<InlineMath math="-1 < \alpha' < 0" /> である。よって <InlineMath math="x = (\alpha + \alpha')/2 > (1 - 1)/2 = 0" />、<InlineMath math="y = (\alpha - \alpha')/(2\sqrt{d}) > 0" /> である。</p>
                        <p className="mt-2"><b><InlineMath math="\eta < \varepsilon" /> であること。</b><InlineMath math="\eta" /> と <InlineMath math="\varepsilon" /> はノルムが異なるので <InlineMath math="\eta \neq \varepsilon" /> である。<InlineMath math="\eta > \varepsilon" /> と仮定し、<InlineMath math="\gamma = \eta\varepsilon^{-1} = \eta\varepsilon'" /> とおく。<InlineMath math="\varepsilon' \in \mathbb{Z}[\sqrt{d}]" /> なので <InlineMath math="\gamma \in \mathbb{Z}[\sqrt{d}]" /> であり、Proposition 9.1-2 より <InlineMath math="N(\gamma) = N(\eta)N(\varepsilon') = -1" /> である。<InlineMath math="\varepsilon > 1" /> より <InlineMath math="\gamma < \eta" />、仮定より <InlineMath math="\gamma > 1" /> である。補題より <InlineMath math="\gamma" /> は負のペル方程式の正の解を表すが、<InlineMath math="\gamma < \eta" /> は <InlineMath math="\eta" /> の最小性に反する。よって <InlineMath math="\eta < \varepsilon" /> である。</p>
                        <p className="mt-2">結論。Proposition 9.4-2 より <InlineMath math="N(\eta^2) = 1" /> であり、<InlineMath math="\eta > 1" /> より <InlineMath math="\eta^2 > 1" /> である。Lemma 9.3-1 より <InlineMath math="\eta^2" /> はペル方程式の正の解を表すので、Theorem 9.3-1 より <InlineMath math="\eta^2 = \varepsilon^n" />（<InlineMath math="n \geq 1" />）である。一方 <InlineMath math="1 < \eta < \varepsilon" /> より <InlineMath math="\eta^2 < \varepsilon^2" /> なので <InlineMath math="n < 2" />、すなわち <InlineMath math="n = 1" /> である。よって <InlineMath math="\eta^2 = \varepsilon" /> である。</p>
                        <p className="mt-2">なお、正の解 <InlineMath math="(a, b)" /> は <InlineMath math="a, b \geq 1" /> をみたすので、与えられた値以下の <InlineMath math="a + b\sqrt{d}" /> は有限個しかなく、最小の <InlineMath math="\eta" /> は確かに存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={11}>
                    <p><InlineMath math="n^2 + (n + 1)^2 = m^2" /> をみたす正の整数の組 <InlineMath math="(n, m)" /> が無限に存在することを証明せよ。すなわち、直角をはさむ2辺の長さが連続する整数である直角三角形で、3辺の長さがすべて整数のものは無限に存在する。</p>
                    <ExerciseSolution>
                        <p>ペル型の方程式への帰着。<InlineMath math="n^2 + (n + 1)^2 = 2n^2 + 2n + 1" /> なので、等式の両辺を2倍すると <InlineMath math="4n^2 + 4n + 2 = 2m^2" />、すなわち</p>
                        <BlockMath math="(2n + 1)^2 - 2m^2 = -1" />
                        <p className="mt-2">である。逆に、<InlineMath math="x^2 - 2y^2 = -1" /> の正の解 <InlineMath math="(x, y)" /> で <InlineMath math="x \geq 3" /> のものがあれば、<InlineMath math="x^2 = 2y^2 - 1" /> は奇数なので <InlineMath math="x" /> は奇数であり、<InlineMath math="n = (x - 1)/2 \geq 1" />、<InlineMath math="m = y" /> とおくと、上の変形を逆にたどって <InlineMath math="n^2 + (n + 1)^2 = m^2" /> を得る。異なる <InlineMath math="x" /> からは異なる <InlineMath math="n" /> が得られる。</p>
                        <p className="mt-2">解の無限性。<InlineMath math="\varepsilon = 3 + 2\sqrt{2}" /> は <InlineMath math="N(\varepsilon) = 9 - 8 = 1" /> をみたす。<InlineMath math="k \geq 1" /> について <InlineMath math="(1 + \sqrt{2})\varepsilon^k = x_k + y_k\sqrt{2}" /> とおくと、展開した各項の係数は正なので <InlineMath math="x_k, y_k" /> は正の整数であり、Proposition 9.1-2 より</p>
                        <BlockMath math="x_k^2 - 2y_k^2 = N(1 + \sqrt{2})N(\varepsilon)^k = -1" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon > 1" /> より <InlineMath math="(1 + \sqrt{2})\varepsilon^k" /> は <InlineMath math="k" /> について狭義増加なので、表示の一意性（Lemma 8.4-1）から組 <InlineMath math="(x_k, y_k)" /> は互いに異なり、<InlineMath math="x_k = \sqrt{2y_k^2 - 1}" /> も互いに異なる。また <InlineMath math="x_1 + y_1\sqrt{2} = (1 + \sqrt{2})(3 + 2\sqrt{2}) = 7 + 5\sqrt{2}" /> であり、<InlineMath math="x_k \geq x_1 = 7 \geq 3" /> である（<InlineMath math="x_{k+1} = 3x_k + 4y_k > x_k" />）。</p>
                        <p className="mt-2">以上より、<InlineMath math="(n, m) = ((x_k - 1)/2, y_k)" /> は互いに異なる無限個の解を与える。例えば <InlineMath math="k = 1" /> では <InlineMath math="(n, m) = (3, 5)" /> で <InlineMath math="9 + 16 = 25" />、<InlineMath math="k = 2" /> では <InlineMath math="(7 + 5\sqrt{2})(3 + 2\sqrt{2}) = 41 + 29\sqrt{2}" /> より <InlineMath math="(n, m) = (20, 29)" /> で <InlineMath math="400 + 441 = 841 = 29^2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="9" number={12}>
                    <p>任意のピタゴラス数 <InlineMath math="(x, y, z)" /> について、積 <InlineMath math="xyz" /> は <InlineMath math="60" /> で割り切れることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>ピタゴラス数は原始ピタゴラス数の定数倍なので、原始的な場合に示せばよい。Theorem 9.5-1 より、<InlineMath math="xyz = 2mn (m^2 - n^2)(m^2 + n^2)" /> としてよい。</p>
                        <p><InlineMath math="4" /> の整除：<InlineMath math="m, n" /> の一方は偶数なので <InlineMath math="2mn" /> は <InlineMath math="4" /> で割れる。</p>
                        <p><InlineMath math="3" /> の整除：<InlineMath math="3 \nmid mn" /> ならば <InlineMath math="m^2 \equiv n^2 \equiv 1 \pmod 3" /> なので <InlineMath math="3" /> は <InlineMath math="m^2 - n^2" /> を割る。</p>
                        <p><InlineMath math="5" /> の整除：<InlineMath math="5 \nmid mn" /> ならば <InlineMath math="m^2, n^2" /> は法 <InlineMath math="5" /> で <InlineMath math="\pm 1" /> である。よって <InlineMath math="m^2 - n^2" /> か <InlineMath math="m^2 + n^2" /> のどちらかが <InlineMath math="5" /> で割れる。</p>
                        <p><InlineMath math="3, 4, 5" /> は2つずつ互いに素なので、<InlineMath math="xyz" /> は <InlineMath math="60" /> で割り切れる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
