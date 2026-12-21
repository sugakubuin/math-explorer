import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_8_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>順序体の定義を述べよ。また、複素数体 <InlineMath math="\mathbb{C}" /> は、どのような全順序を入れても順序体にならないことを示せ。（4-11 体論II の §6.1）</p>
                    <ExerciseSolution>
                        <p>体 <InlineMath math="K" /> と、<InlineMath math="K" /> の全順序 <InlineMath math="\le" /> の組が順序体であるとは、次の 2 条件を満たすことである。</p>
                        <p className="mt-2">(1) <InlineMath math="a \le b" /> ならば、任意の <InlineMath math="c \in K" /> について <InlineMath math="a + c \le b + c" /> である。</p>
                        <p className="mt-2">(2) <InlineMath math="0 \le a" /> かつ <InlineMath math="0 \le b" /> ならば、<InlineMath math="0 \le ab" /> である。</p>
                        <p>順序体では、任意の元の平方は 0 以上である（4-11 体論II の §6.1）。<InlineMath math="\mathbb{C}" /> に順序が入ると仮定する。<InlineMath math="i^2 = -1" /> なので、<InlineMath math="-1 \ge 0" /> となる。一方、<InlineMath math="1 = 1^2 > 0" /> なので、両辺に <InlineMath math="-1" /> を加える条件 (1) から <InlineMath math="0 > -1" /> となり、矛盾する。したがって、<InlineMath math="\mathbb{C}" /> は順序体にならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>実閉体 <InlineMath math="R" /> で、方程式 <InlineMath math="a x^2 + b x + c = 0" /> が解をもつ条件を、量化子を使わない式で表した結果を述べよ。それを使って、<InlineMath math="\exists x\,(x^2 + b x + 1 = 0)" /> と同値な、<InlineMath math="b" /> だけの量化子を含まない式を求めよ。（Proposition 6.1-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 6.1-1 より、<InlineMath math="\exists x\,(a x^2 + b x + c = 0)" /> は、次と同値である。</p>
                        <BlockMath math="\bigl( a \ne 0 \land b^2 - 4ac \ge 0 \bigr) \lor \bigl( a = 0 \land b \ne 0 \bigr) \lor \bigl( a = 0 \land b = 0 \land c = 0 \bigr)" />
                        <p><InlineMath math="a = 1" />、<InlineMath math="c = 1" /> を代入する。<InlineMath math="a = 1 \ne 0" /> なので、第 2 項と第 3 項は偽（<InlineMath math="a = 0" /> を含む）で、第 1 項だけが残る。</p>
                        <p>したがって、<InlineMath math="\exists x\,(x^2 + b x + 1 = 0)" /> は <InlineMath math="b^2 - 4 \ge 0" /> と同値である。<InlineMath math="b \le -2" /> または <InlineMath math="b \ge 2" /> とも書ける。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>微分体の定義を述べよ。また、有理関数体 <InlineMath math="\mathbb{Q}(x)" /> で、<InlineMath math="D = d/dx" /> として、<InlineMath math="\bigl( x/(x^2 + 1) \bigr)'" /> を求めよ。（4-11 体論II の Definition 7.3-1）</p>
                    <ExerciseSolution>
                        <p>体 <InlineMath math="K" /> と写像 <InlineMath math="D : K \to K" /> の組 <InlineMath math="(K, D)" /> が微分体であるとは、任意の <InlineMath math="a, b \in K" /> について、次が成り立つことである。</p>
                        <BlockMath math="D(a + b) = D(a) + D(b), \qquad D(ab) = a D(b) + b D(a)" />
                        <p>商の微分則は、<InlineMath math="b \ne 0" /> のとき <InlineMath math="(a/b)' = (a' b - a b')/b^2" /> である。<InlineMath math="a = x" />、<InlineMath math="b = x^2 + 1" /> に使うと、次を得る。</p>
                        <BlockMath math="\left( \frac{x}{x^2 + 1} \right)' = \frac{1 \cdot (x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>実数体 <InlineMath math="\mathbb{R}" /> で、<InlineMath math="\forall y\,(y^2 + x y + 1 > 0)" /> と同値な、<InlineMath math="x" /> だけの量化子を含まない式を求めよ。平方完成を使え。（Corollary 6.1-1）</p>
                    <ExerciseSolution>
                        <p>平方完成すると、次のようになる。</p>
                        <BlockMath math="y^2 + x y + 1 = \left( y + \frac{x}{2} \right)^2 + 1 - \frac{x^2}{4}" />
                        <p><InlineMath math="1 - x^2/4 > 0" /> ならば、任意の <InlineMath math="y" /> について <InlineMath math="(y + x/2)^2 \ge 0" /> なので、<InlineMath math="y^2 + x y + 1 \ge 1 - x^2/4 > 0" /> となる。</p>
                        <p>逆に、<InlineMath math="1 - x^2/4 \le 0" /> ならば、<InlineMath math="y = -x/2" /> で <InlineMath math="y^2 + x y + 1 = 1 - x^2/4 \le 0" /> となり、すべての <InlineMath math="y" /> で正という主張に反する。</p>
                        <p>したがって、<InlineMath math="\forall y\,(y^2 + x y + 1 > 0)" /> は <InlineMath math="x^2 < 4" />、すなわち <InlineMath math="-2 < x < 2" /> と同値である。これは、問題 6.2 と同様に <InlineMath math="\exists y\,(y^2 + x y + 1 = 0) \iff x^2 \ge 4" /> が成り立つことと整合している（<InlineMath math="x^2 \ge 4" /> のとき最小値 <InlineMath math="1 - x^2/4" /> は 0 以下で、中間値の性質から値 0 もとる）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\mathbb{R}^2" /> の多項式の集合 <InlineMath math="F = \{\, y - x^2,\; y - 1 \,\}" /> について、<InlineMath math="x" /> 軸への射影 <InlineMath math="\mathrm{proj}(F)" /> を求め、<InlineMath math="F" /> に符号不変な円筒代数分解のセルの個数を数えよ。（Definition 6.2-1、Definition 6.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> の各多項式は <InlineMath math="y" /> について 1 次で、最高次の係数は定数 1 である。1 次式の判別式は定数で、射影に寄与しない。2 つの多項式の終結式は、次のとおりである。</p>
                        <BlockMath math="\mathrm{Res}_y(y - x^2,\ y - 1) = \det \begin{pmatrix} 1 & -x^2 \\ 1 & -1 \end{pmatrix} = x^2 - 1" />
                        <p>したがって、<InlineMath math="\mathrm{proj}(F) = \{\, x^2 - 1 \,\}" /> で、その実根は <InlineMath math="x = -1, 1" /> である。</p>
                        <p><InlineMath math="x" /> 軸は、次の 5 つのセルに分かれる。</p>
                        <BlockMath math="(-\infty, -1),\ \{-1\},\ (-1, 1),\ \{1\},\ (1, \infty)" />
                        <p>各セルの上で、<InlineMath math="F" /> の 2 つの多項式の根 <InlineMath math="y = x^2" /> と <InlineMath math="y = 1" /> の順序は変わらない（Theorem 6.2-1）。</p>
                        <p><InlineMath math="x < -1" /> または <InlineMath math="x > 1" /> のとき、<InlineMath math="x^2 > 1" /> で、根は相異なる 2 つある。したがって、各 <InlineMath math="x" /> の上の <InlineMath math="y" /> 軸は、根 2 個と区間 3 個の合計 5 個に分かれる。</p>
                        <p><InlineMath math="-1 < x < 1" /> のときも、<InlineMath math="x^2 < 1" /> で、根は相異なる 2 つなので、同様に 5 個である。</p>
                        <p><InlineMath math="x = \pm 1" /> では、<InlineMath math="x^2 = 1" /> で 2 つの根が一致し、根は 1 つなので、根 1 個と区間 2 個の合計 3 個に分かれる。</p>
                        <p>したがって、セルの総数は次のとおりである。</p>
                        <BlockMath math="5 + 3 + 5 + 3 + 5 = 21" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\displaystyle\int \frac{dx}{x^2 - x - 2}" /> を、ロススタイン＝トレイガーの方法で求めよ。（Theorem 6.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = 1" />、<InlineMath math="D = x^2 - x - 2" /> とおく。<InlineMath math="\deg A < \deg D" /> で、<InlineMath math="D = (x - 2)(x + 1)" /> は <InlineMath math="A = 1" /> と互いに素である。<InlineMath math="D' = 2x - 1" /> である。</p>
                        <p>終結式 <InlineMath math="r(z) = \mathrm{Res}_x(D,\ A - z D')" /> を計算する。<InlineMath math="D" /> は monic で根が <InlineMath math="2, -1" /> なので、Proposition 3.2-1 より、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} r(z) &= (1 - z \cdot 3)(1 - z \cdot (-3)) \\ &= 1 - 9 z^2 \end{aligned}" />
                        <p>根は <InlineMath math="z = \pm 1/3" /> である。それぞれについて、最大公約数を求める。</p>
                        <p><InlineMath math="c = 1/3" /> のとき、<InlineMath math="A - c D' = 1 - (2x - 1)/3 = (4 - 2x)/3" /> なので、<InlineMath math="\gcd(D, A - c D') = x - 2" /> である。</p>
                        <p><InlineMath math="c = -1/3" /> のとき、<InlineMath math="A - c D' = 1 + (2x - 1)/3 = (2x + 2)/3" /> なので、<InlineMath math="\gcd = x + 1" /> である。</p>
                        <p>したがって、次を得る。</p>
                        <BlockMath math="\int \frac{dx}{x^2 - x - 2} = \frac{1}{3} \log (x - 2) - \frac{1}{3} \log (x + 1)" />
                        <p>確かめる。右辺を微分すると、<InlineMath math="\frac{1}{3}\left( \frac{1}{x - 2} - \frac{1}{x + 1} \right) = \frac{1}{3} \cdot \frac{3}{(x - 2)(x + 1)} = \frac{1}{x^2 - x - 2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>カラツバ法を使って、<InlineMath math="f = 1 + 2x + 3x^2 + 4x^3" /> と <InlineMath math="g = 4 + 3x + 2x^2 + x^3" /> の積を求めよ。<InlineMath math="m = 2" /> として、<InlineMath math="f = f_0 + f_1 x^m" />、<InlineMath math="g = g_0 + g_1 x^m" /> と分け、次の恒等式を使うこと。（Theorem 6.4-1）</p>
                    <BlockMath math="f_0 g_1 + f_1 g_0 = (f_0 + f_1)(g_0 + g_1) - f_0 g_0 - f_1 g_1" />
                    <ExerciseSolution>
                        <p><InlineMath math="f_0 = 1 + 2x" />、<InlineMath math="f_1 = 3 + 4x" />、<InlineMath math="g_0 = 4 + 3x" />、<InlineMath math="g_1 = 2 + x" /> である。次の 3 つの積を計算する。</p>
                        <BlockMath math="\begin{aligned} f_0 g_0 &= (1 + 2x)(4 + 3x) = 4 + 11x + 6x^2, \\ f_1 g_1 &= (3 + 4x)(2 + x) = 6 + 11x + 4x^2, \\ (f_0 + f_1)(g_0 + g_1) &= (4 + 6x)(6 + 4x) = 24 + 52x + 24x^2 \end{aligned}" />
                        <p>したがって、中間の項は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} f_0 g_1 + f_1 g_0 &= (24 + 52x + 24x^2) \\ &\quad - (4 + 11x + 6x^2) \\ &\quad - (6 + 11x + 4x^2) \\ &= 14 + 30x + 14x^2 \end{aligned}" />
                        <p>積は <InlineMath math="f g = f_0 g_0 + (f_0 g_1 + f_1 g_0) x^2 + f_1 g_1 x^4" /> なので、次を得る。</p>
                        <BlockMath math="\begin{aligned} f g &= (4 + 11x + 6x^2) + (14x^2 + 30x^3 + 14x^4) \\ &\quad + (6x^4 + 11x^5 + 4x^6) \\ &= 4 + 11x + 20x^2 + 30x^3 + 20x^4 + 11x^5 + 4x^6 \end{aligned}" />
                        <p>2 次未満（1 次式）どうしの積が 3 回で済み、普通の方法の 4 回より少ない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>順序体 <InlineMath math="K" /> の標数は 0 であること、すなわち、すべての正の整数 <InlineMath math="n" /> について <InlineMath math="n \cdot 1 = 1 + 1 + \cdots + 1 \ne 0" /> であることを証明せよ。（4-11 体論II の §6.1）</p>
                    <ExerciseSolution>
                        <p>まず、<InlineMath math="1 > 0" /> を示す。<InlineMath math="1 \ne 0" /> で、<InlineMath math="1 = 1 \cdot 1" /> は平方である。順序体で平方は 0 以上である（<InlineMath math="a \ge 0" /> なら <InlineMath math="a^2 \ge 0" />、<InlineMath math="a < 0" /> なら <InlineMath math="-a > 0" /> で <InlineMath math="a^2 = (-a)(-a) \ge 0" />）。したがって、<InlineMath math="1 \ge 0" /> で、<InlineMath math="1 \ne 0" /> なので、<InlineMath math="1 > 0" /> である。</p>
                        <p>次に、<InlineMath math="n \cdot 1 > 0" /> を <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 1" /> は上のとおりである。<InlineMath math="n \cdot 1 > 0" /> とする。<InlineMath math="1 > 0" /> の両辺に <InlineMath math="n \cdot 1" /> を加える条件 (1) から、<InlineMath math="(n + 1) \cdot 1 > n \cdot 1" /> となる。<InlineMath math="n \cdot 1 > 0" /> なので、順序の推移性から <InlineMath math="(n + 1) \cdot 1 > 0" /> である。</p>
                        <p>したがって、すべての正の整数 <InlineMath math="n" /> で <InlineMath math="n \cdot 1 > 0" />、特に <InlineMath math="n \cdot 1 \ne 0" /> で、標数は 0 である。</p>
                        <p>この結果から、有限体は順序体にならないこともわかる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="(K, D)" /> を微分体とする。次の 3 つを証明せよ。ただし、<InlineMath math="a' = D(a)" /> と書く。</p>
                    <p className="mt-2">(1) <InlineMath math="1' = 0" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="b \ne 0" /> のとき、<InlineMath math="(1/b)' = -b'/b^2" /> である。</p>
                    <p className="mt-2">(3) <InlineMath math="C = \{a \in K : a' = 0\}" /> は <InlineMath math="K" /> の部分体である。</p>
                    <p>（4-11 体論II の Definition 7.3-1）</p>
                    <ExerciseSolution>
                        <p className="mt-2">(1) <InlineMath math="1' = (1 \cdot 1)' = 1 \cdot 1' + 1 \cdot 1' = 2 \cdot 1'" /> である。<InlineMath math="1' = 2 \cdot 1'" /> の両辺から <InlineMath math="1'" /> を引くと、<InlineMath math="0 = 1'" /> を得る。</p>
                        <p className="mt-2">(2) <InlineMath math="b \cdot (1/b) = 1" /> の両辺を微分する。左辺は積の微分則から <InlineMath math="b' (1/b) + b (1/b)'" />、右辺は (1) より 0 である。したがって、<InlineMath math="b (1/b)' = -b'/b" /> で、<InlineMath math="b \ne 0" /> で割って、<InlineMath math="(1/b)' = -b'/b^2" /> を得る。</p>
                        <p className="mt-2">(3) <InlineMath math="C" /> が部分体であることを示す。(1) より <InlineMath math="1 \in C" /> である。<InlineMath math="a, b \in C" /> とする。和は <InlineMath math="(a + b)' = a' + b' = 0" /> で、<InlineMath math="a + b \in C" /> である。<InlineMath math="(-a)' = (-1 \cdot a)' = (-1)' a + (-1) a'" /> を考える。<InlineMath math="0 = ((-1) + 1)' = (-1)' + 1' = (-1)'" /> より <InlineMath math="(-1)' = 0" /> なので、<InlineMath math="(-a)' = 0" /> で、<InlineMath math="-a \in C" /> である。積は <InlineMath math="(ab)' = a b' + b a' = 0" /> で、<InlineMath math="ab \in C" /> である。</p>
                        <p>逆元について、<InlineMath math="a \in C" />、<InlineMath math="a \ne 0" /> とする。(2) より <InlineMath math="(1/a)' = -a'/a^2 = 0" /> で、<InlineMath math="1/a \in C" /> である。</p>
                        <p>したがって、<InlineMath math="C" /> は <InlineMath math="K" /> の部分体である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>漸化式 <InlineMath math="T(1) = a" />、<InlineMath math="T(n) = 3\,T(n/2) + b n" />（<InlineMath math="n = 2^k" />、<InlineMath math="k \ge 1" />）を満たす <InlineMath math="T" /> について、<InlineMath math="T(2^k) = (a + 2b) 3^k - 2b \cdot 2^k" /> であることを証明せよ。これから、<InlineMath math="T(n) \le (a + 2b)\, n^{\log_2 3}" /> を導け。ただし、<InlineMath math="a, b > 0" /> とする。（Theorem 6.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k" /> に関する帰納法で、<InlineMath math="T(2^k) = (a + 2b) 3^k - 2b \cdot 2^k" /> を示す。</p>
                        <p><InlineMath math="k = 0" /> のとき、右辺は <InlineMath math="(a + 2b) - 2b = a = T(1)" /> である。</p>
                        <p><InlineMath math="k" /> で成り立つと仮定する。漸化式と帰納法の仮定より、次のようになる。</p>
                        <BlockMath math="\begin{aligned} T(2^{k+1}) &= 3\,T(2^k) + b \cdot 2^{k+1} \\ &= 3 (a + 2b) 3^k - 6b \cdot 2^k + 2b \cdot 2^k \\ &= (a + 2b) 3^{k+1} - 4b \cdot 2^k \\ &= (a + 2b) 3^{k+1} - 2b \cdot 2^{k+1} \end{aligned}" />
                        <p>したがって、<InlineMath math="k + 1" /> でも成り立つ。</p>
                        <p><InlineMath math="n = 2^k" /> とすると、<InlineMath math="3^k = (2^{\log_2 3})^k = n^{\log_2 3}" /> である。<InlineMath math="b > 0" /> なので、<InlineMath math="T(n) = (a + 2b) n^{\log_2 3} - 2b n \le (a + 2b)\, n^{\log_2 3}" /> を得る。</p>
                        <p>したがって、カラツバ法の計算量は <InlineMath math="O(n^{\log_2 3})" /> である。<InlineMath math="\log_2 3 \approx 1.585" /> で、普通の方法の <InlineMath math="n^2" /> より小さい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
