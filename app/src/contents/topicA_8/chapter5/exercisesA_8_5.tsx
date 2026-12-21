import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_8_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>素数 <InlineMath math="p" /> と <InlineMath math="d \ge 1" /> について、<InlineMath math="\mathbb{F}_p[x]" /> における多項式 <InlineMath math="x^{p^d} - x" /> の既約分解がどのようなものかを述べよ。それを使って、<InlineMath math="\mathbb{F}_2[x]" /> で <InlineMath math="x^4 - x" /> を既約多項式の積に分解せよ。（Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^{p^d} - x" /> は、次数が <InlineMath math="d" /> の約数である monic な既約多項式すべての積に等しい（Theorem 5.1-1）。</p>
                        <p><InlineMath math="p = 2" />、<InlineMath math="d = 2" /> のとき、次数が 1 か 2 の monic な既約多項式を挙げる。次数 1 のものは <InlineMath math="x" /> と <InlineMath math="x + 1" /> である。次数 2 のものは、<InlineMath math="x^2 + 1 = (x + 1)^2" /> と <InlineMath math="x^2 + x = x(x + 1)" /> が可約なので、<InlineMath math="x^2 + x + 1" /> だけである。</p>
                        <p>したがって、<InlineMath math="x^4 - x = x(x + 1)(x^2 + x + 1)" /> である。実際、<InlineMath math="\mathbb{F}_2" /> で展開すると、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} x(x + 1)(x^2 + x + 1) &= (x^2 + x)(x^2 + x + 1) \\ &= x^4 + x^3 + x^2 + x^3 + x^2 + x \\ &= x^4 + x \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>格子の基底 <InlineMath math="b_1, \ldots, b_n" /> が LLL 簡約基底であるための 2 つの条件（サイズ簡約条件とロヴァース条件）を、グラム・シュミットの直交化 <InlineMath math="b_i^*" /> と係数 <InlineMath math="\mu_{ij}" /> を使って述べよ。（Definition 5.3-4）</p>
                    <ExerciseSolution>
                        <p>グラム・シュミットの直交化を <InlineMath math="\displaystyle b_i^* = b_i - \sum_{j < i} \mu_{ij} b_j^*" />、<InlineMath math="\mu_{ij} = \dfrac{b_i \cdot b_j^*}{b_j^* \cdot b_j^*}" /> とする。次の 2 つの条件を満たすとき、基底は LLL 簡約であるという。</p>
                        <p className="mt-2">(1) サイズ簡約条件。すべての <InlineMath math="j < i" /> について、<InlineMath math="|\mu_{ij}| \le 1/2" /> である。</p>
                        <p className="mt-2">(2) ロヴァース条件。<InlineMath math="2 \le i \le n" /> について、次が成り立つ。</p>
                        <BlockMath math="\lVert b_i^* + \mu_{i,i-1} b_{i-1}^* \rVert^2 \ge \frac{3}{4} \lVert b_{i-1}^* \rVert^2" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>実数 <InlineMath math="x_0, \ldots, x_n" /> の整数関係の定義を述べよ。また、<InlineMath math="x = 1 + \sqrt{2}" /> について、<InlineMath math="1, x, x^2" /> の整数関係を 1 つ求めよ。（Definition 5.4-1）</p>
                    <ExerciseSolution>
                        <p>少なくとも 1 つは 0 でない整数 <InlineMath math="a_0, \ldots, a_n" /> で、次を満たすものを整数関係という。</p>
                        <BlockMath math="a_0 x_0 + a_1 x_1 + \cdots + a_n x_n = 0" />
                        <p><InlineMath math="x = 1 + \sqrt{2}" /> のとき、<InlineMath math="x^2 = 3 + 2\sqrt{2}" /> である。<InlineMath math="x^2 - 2x - 1" /> を計算すると、次のようになる。</p>
                        <BlockMath math="(3 + 2\sqrt{2}) - 2(1 + \sqrt{2}) - 1 = 0" />
                        <p>したがって、<InlineMath math="(a_0, a_1, a_2) = (-1, -2, 1)" /> は <InlineMath math="1, x, x^2" /> の整数関係である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{F}_2[x]" /> の多項式 <InlineMath math="f = x^5 + x^4 + x + 1" /> と <InlineMath math="g = x^4 + x + 1" /> が平方因子をもつかどうかを、<InlineMath math="\gcd(f, f')" /> で判定せよ。また、<InlineMath math="g" /> が既約であることを、<InlineMath math="\gcd(g,\, x^{4} - x)" /> を使って示せ。（Proposition 5.1-1、Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> について、<InlineMath math="f' = 5x^4 + 4x^3 + 1 = x^4 + 1" /> である（<InlineMath math="\mathbb{F}_2" /> で、<InlineMath math="5 = 1" />、<InlineMath math="4 = 0" />）。<InlineMath math="f = (x + 1)(x^4 + 1)" /> と因数分解できるので、<InlineMath math="f' = x^4 + 1" /> は <InlineMath math="f" /> を割り切り、<InlineMath math="\gcd(f, f') = x^4 + 1 \ne 1" /> である。したがって、<InlineMath math="f" /> は平方因子をもつ。実際、<InlineMath math="x^4 + 1 = (x + 1)^4" /> なので、<InlineMath math="f = (x + 1)^5" /> である。</p>
                        <p><InlineMath math="g" /> について、<InlineMath math="g' = 4x^3 + 1 = 1" /> なので、<InlineMath math="\gcd(g, g') = 1" /> で、<InlineMath math="g" /> は平方因子をもたない。</p>
                        <p>次に、<InlineMath math="x^4 - x = x^4 + x = g - 1" /> である。<InlineMath math="\gcd(g, x^4 + x) = \gcd(g, g - 1) = 1" /> である。Theorem 5.1-1 より、<InlineMath math="x^4 - x" /> は、次数が 1 か 2 の monic な既約多項式の積である。<InlineMath math="g" /> がそれらのどれとも共通因子をもたないので、<InlineMath math="g" /> は次数 1 または 2 の既約因子をもたない。</p>
                        <p>4 次式が可約なら、次数が 1 か 2 の因子をもつ。したがって、<InlineMath math="g" /> は既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathbb{F}_5[x]" /> の多項式 <InlineMath math="f = x^4 - 1" /> について、<InlineMath math="h = x^2" /> がベルレカンプ部分環 <InlineMath math="B_f" /> に属することを示し、<InlineMath math="\displaystyle f = \prod_{s \in \mathbb{F}_5} \gcd(f, h - s)" /> により、<InlineMath math="f" /> を分解せよ。（Definition 5.1-1、Theorem 5.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B_f" /> は、次数が <InlineMath math="4" /> 未満で <InlineMath math="h^5 \equiv h \pmod{f}" /> を満たす多項式の全体である。<InlineMath math="f" /> を法として <InlineMath math="x^4 \equiv 1" /> なので、次が成り立つ。</p>
                        <BlockMath math="h^5 = x^{10} = x^2 (x^4)^2 \equiv x^2 = h \pmod{f}" />
                        <p>したがって、<InlineMath math="h \in B_f" /> である。</p>
                        <p>Theorem 5.1-3 より、<InlineMath math="\displaystyle f = \prod_{s=0}^{4} \gcd(f, x^2 - s)" /> である。各 <InlineMath math="s" /> を調べる。</p>
                        <p>(1) <InlineMath math="s = 0" /> のとき、<InlineMath math="\gcd(f, x^2) = 1" /> である（<InlineMath math="f(0) = -1 \ne 0" />）。</p>
                        <p>(2) <InlineMath math="s = 1" /> のとき、<InlineMath math="x^2 - 1" /> は <InlineMath math="f = (x^2 - 1)(x^2 + 1)" /> を割り切るので、<InlineMath math="\gcd = x^2 - 1" /> である。</p>
                        <p>(3) <InlineMath math="s = 2, 3" /> のとき、<InlineMath math="x^2 = 2" /> や <InlineMath math="x^2 = 3" /> を満たす <InlineMath math="x \in \mathbb{F}_5" /> はなく（平方数は <InlineMath math="0, 1, 4" /> だけ）、<InlineMath math="x^2 - s" /> は既約である。<InlineMath math="x^4 = (x^2)^2 = s^2 = 4 \ne 1" /> なので、<InlineMath math="f" /> は <InlineMath math="x^2 - s" /> で割り切れず、<InlineMath math="\gcd = 1" /> である。</p>
                        <p>(4) <InlineMath math="s = 4" /> のとき、<InlineMath math="x^2 - 4 = x^2 + 1" /> は <InlineMath math="f" /> を割り切るので、<InlineMath math="\gcd = x^2 + 1" /> である。</p>
                        <p>したがって、<InlineMath math="f = (x^2 - 1)(x^2 + 1)" /> と分離される。さらに、<InlineMath math="\mathbb{F}_5" /> で <InlineMath math="x^2 - 1 = (x - 1)(x + 1)" />、<InlineMath math="x^2 + 1 = (x - 2)(x - 3)" /> と分解する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>整数係数の多項式 <InlineMath math="f = x^2 - 7" /> は、法 <InlineMath math="3" /> で <InlineMath math="f \equiv (x - 1)(x + 1)" /> と分解する。この分解を、法 <InlineMath math="9" /> の分解 <InlineMath math="f \equiv g_1 h_1 \pmod{9}" /> に持ち上げよ。ここで、<InlineMath math="g_1 \equiv x - 1" />、<InlineMath math="h_1 \equiv x + 1 \pmod{3}" /> で、<InlineMath math="g_1, h_1" /> は monic な 1 次式とする。（Theorem 5.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_1 = x - 1 + 3a" />、<InlineMath math="h_1 = x + 1 + 3b" /> とおく（<InlineMath math="a, b" /> は整数）。次を計算する。</p>
                        <BlockMath math="\begin{aligned} g_1 h_1 &= (x - 1)(x + 1) + 3\bigl( a (x + 1) + b (x - 1) \bigr) + 9ab \\ &\equiv x^2 - 1 + 3\bigl( (a + b) x + (a - b) \bigr) \pmod{9} \end{aligned}" />
                        <p><InlineMath math="f - (x^2 - 1) = -6" /> なので、<InlineMath math="f \equiv g_1 h_1 \pmod{9}" /> は、次と同値である。</p>
                        <BlockMath math="-6 \equiv 3\bigl( (a + b) x + (a - b) \bigr) \pmod{9}" />
                        <p>両辺を 3 で割ると、<InlineMath math="(a + b) x + (a - b) \equiv -2 \pmod{3}" /> となる。係数を比べて、<InlineMath math="a + b \equiv 0" />、<InlineMath math="a - b \equiv -2 \equiv 1 \pmod{3}" /> を得る。これを解くと、<InlineMath math="2a \equiv 1" /> より <InlineMath math="a \equiv 2" />、<InlineMath math="b \equiv 1 \pmod{3}" /> である。</p>
                        <p><InlineMath math="a = 2" />、<InlineMath math="b = 1" /> とすると、<InlineMath math="g_1 = x + 5" />、<InlineMath math="h_1 = x + 4" /> である。確かめる。</p>
                        <BlockMath math="(x + 5)(x + 4) = x^2 + 9x + 20 \equiv x^2 + 2 \equiv x^2 - 7 \pmod{9}" />
                        <p>したがって、<InlineMath math="x^2 - 7 \equiv (x + 5)(x + 4) = (x - 4)(x + 4) \pmod{9}" /> である。持ち上げは、Theorem 5.2-2 により一意である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\mathbb{R}^2" /> の格子の基底 <InlineMath math="b_1 = (2, 1)" />、<InlineMath math="b_2 = (1, 3)" /> について、グラム・シュミットの直交化 <InlineMath math="b_1^*, b_2^*" /> と係数 <InlineMath math="\mu_{21}" /> を求め、<InlineMath math="\det L" /> を 2 通りの方法で求めよ。また、この基底は LLL 簡約基底か。そうでなければ、同じ格子の LLL 簡約基底を求めよ。（Definition 5.3-2、Proposition 5.3-2、Definition 5.3-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="b_1^* = b_1 = (2, 1)" /> で、<InlineMath math="b_1 \cdot b_1 = 5" />、<InlineMath math="b_2 \cdot b_1 = 2 + 3 = 5" /> である。したがって、次のとおりである。</p>
                        <BlockMath math="\mu_{21} = \frac{5}{5} = 1, \qquad b_2^* = b_2 - b_1 = (-1, 2)" />
                        <p>行列式は、基底の行列の行列式の絶対値として、<InlineMath math="|2 \cdot 3 - 1 \cdot 1| = 5" /> である。また、Proposition 5.3-2 より、<InlineMath math="\lVert b_1^* \rVert \lVert b_2^* \rVert = \sqrt{5} \cdot \sqrt{5} = 5" /> である。両者は一致する。</p>
                        <p><InlineMath math="|\mu_{21}| = 1 > 1/2" /> なので、サイズ簡約条件が成り立たず、LLL 簡約基底ではない。</p>
                        <p><InlineMath math="b_2' = b_2 - b_1 = (-1, 2)" /> に取り替える。変換行列は <InlineMath math="\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}" /> で行列式は 1 なので、同じ格子の基底である（Proposition 5.3-1）。新しい基底では、<InlineMath math="b_2' \cdot b_1 = -2 + 2 = 0" /> なので、<InlineMath math="\mu_{21} = 0" /> で、サイズ簡約条件が成り立つ。</p>
                        <p>ロヴァース条件は、<InlineMath math="b_2'^* = b_2'" /> で、<InlineMath math="\lVert b_2'^* \rVert^2 = 5 \ge \tfrac{3}{4} \cdot 5" /> が成り立つ。したがって、<InlineMath math="\{(2, 1), (-1, 2)\}" /> は LLL 簡約基底である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="f \in \mathbb{F}_p[x]" /> を次数 <InlineMath math="n" /> の多項式とし、<InlineMath math="B_f = \{ h : \deg h < n,\ h^p \equiv h \pmod{f} \}" /> とする。<InlineMath math="B_f" /> は <InlineMath math="\mathbb{F}_p" /> 上のベクトル空間で、<InlineMath math="h_1, h_2 \in B_f" /> ならば、<InlineMath math="h_1 h_2" /> を <InlineMath math="f" /> で割った余りも <InlineMath math="B_f" /> に属することを証明せよ。（Definition 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{F}_p[x]" /> では <InlineMath math="(a + b)^p = a^p + b^p" /> が成り立つ（フロベニウス写像）。また、<InlineMath math="c \in \mathbb{F}_p" /> について、<InlineMath math="c^p = c" /> である（フェルマーの小定理）。</p>
                        <p>和について、<InlineMath math="h_1, h_2 \in B_f" /> とする。<InlineMath math="\deg (h_1 + h_2) < n" /> で、<InlineMath math="(h_1 + h_2)^p = h_1^p + h_2^p \equiv h_1 + h_2 \pmod{f}" /> である。したがって、<InlineMath math="h_1 + h_2 \in B_f" /> である。</p>
                        <p>スカラー倍について、<InlineMath math="c \in \mathbb{F}_p" /> とする。<InlineMath math="(c h_1)^p = c^p h_1^p \equiv c h_1 \pmod{f}" /> である。したがって、<InlineMath math="c h_1 \in B_f" /> である。以上より、<InlineMath math="B_f" /> は <InlineMath math="\mathbb{F}_p" /> 上のベクトル空間である。</p>
                        <p>積について、<InlineMath math="r" /> を <InlineMath math="h_1 h_2" /> を <InlineMath math="f" /> で割った余りとする。<InlineMath math="\deg r < n" /> で、<InlineMath math="r \equiv h_1 h_2 \pmod{f}" /> である。次が成り立つ。</p>
                        <BlockMath math="r^p \equiv (h_1 h_2)^p = h_1^p h_2^p \equiv h_1 h_2 \equiv r \pmod{f}" />
                        <p>したがって、<InlineMath math="r \in B_f" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="b_1, \ldots, b_n" /> を <InlineMath math="\mathbb{R}^m" /> の一次独立なベクトルとし、<InlineMath math="L" /> をそれらが生成する格子とする。整数行列 <InlineMath math="U" /> が <InlineMath math="\det U = \pm 1" /> を満たすとき、<InlineMath math="\displaystyle b_i' = \sum_j u_{ij} b_j" /> も <InlineMath math="L" /> の基底であることを証明せよ。（Proposition 5.3-1）</p>
                    <ExerciseSolution>
                        <p>基底の行列を <InlineMath math="B" />（第 <InlineMath math="i" /> 行が <InlineMath math="b_i" />）とし、<InlineMath math="B' = U B" /> と書く。</p>
                        <p>まず、<InlineMath math="b_1', \ldots, b_n'" /> が一次独立であることを示す。<InlineMath math="\displaystyle \sum_i c_i b_i' = 0" /> とすると、<InlineMath math="c = (c_1, \ldots, c_n)" /> について <InlineMath math="c U B = 0" /> である。<InlineMath math="B" /> の行が一次独立なので、<InlineMath math="c U = 0" /> である。<InlineMath math="\det U \ne 0" /> なので <InlineMath math="c = 0" /> である。</p>
                        <p>次に、<InlineMath math="b_i'" /> が生成する格子 <InlineMath math="L'" /> が <InlineMath math="L" /> に等しいことを示す。<InlineMath math="b_i'" /> は <InlineMath math="b_j" /> の整数係数の一次結合なので、<InlineMath math="L' \subset L" /> である。</p>
                        <p>逆の包含を示す。<InlineMath math="U" /> の余因子行列を <InlineMath math="\mathrm{adj}(U)" /> とすると、<InlineMath math="U^{-1} = \mathrm{adj}(U)/\det U = \pm \mathrm{adj}(U)" /> である。余因子行列は整数行列なので、<InlineMath math="U^{-1}" /> は整数行列である。<InlineMath math="B = U^{-1} B'" /> より、各 <InlineMath math="b_i" /> は <InlineMath math="b_j'" /> の整数係数の一次結合である。したがって、<InlineMath math="L \subset L'" /> である。</p>
                        <p>よって、<InlineMath math="L' = L" /> で、<InlineMath math="b_1', \ldots, b_n'" /> は一次独立なので、<InlineMath math="L" /> の基底である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>格子の基底 <InlineMath math="b_1, \ldots, b_n" /> が、すべての <InlineMath math="j < i" /> で <InlineMath math="|\mu_{ij}| \le 1/2" />、すべての <InlineMath math="2 \le i \le n" /> で <InlineMath math="\lVert b_i^* + \mu_{i,i-1} b_{i-1}^* \rVert^2 \ge \tfrac{3}{4} \lVert b_{i-1}^* \rVert^2" /> を満たすとする。このとき、すべての <InlineMath math="i" /> について <InlineMath math="\lVert b_1 \rVert^2 \le 2^{i-1} \lVert b_i^* \rVert^2" /> が成り立つことを証明せよ。さらに、格子の 0 でないベクトルの長さの最小値を <InlineMath math="\lambda_1" /> とするとき、<InlineMath math="\lVert b_1 \rVert \le 2^{(n-1)/2} \lambda_1" /> を導け。ただし、格子の 0 でない元 <InlineMath math="v" /> は <InlineMath math="\displaystyle \lVert v \rVert \ge \min_i \lVert b_i^* \rVert" /> を満たすことを用いてよい。（Theorem 5.3-2、Theorem 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="b_i^*" /> と <InlineMath math="b_{i-1}^*" /> は直交するので、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \lVert b_i^* + \mu_{i,i-1} b_{i-1}^* \rVert^2 &= \lVert b_i^* \rVert^2 \\ &\quad + \mu_{i,i-1}^2 \lVert b_{i-1}^* \rVert^2 \end{aligned}" />
                        <p>ロヴァース条件より、<InlineMath math="\lVert b_i^* \rVert^2 \ge (3/4 - \mu_{i,i-1}^2) \lVert b_{i-1}^* \rVert^2" /> である。<InlineMath math="\mu_{i,i-1}^2 \le 1/4" /> なので、次を得る。</p>
                        <BlockMath math="\lVert b_i^* \rVert^2 \ge \frac{1}{2} \lVert b_{i-1}^* \rVert^2 \qquad (2 \le i \le n)" />
                        <p>これを <InlineMath math="i = 2, 3, \ldots" /> と続けて使うと、<InlineMath math="\lVert b_{i-1}^* \rVert^2 \le 2 \lVert b_i^* \rVert^2" /> から、次のようになる。</p>
                        <BlockMath math="\begin{aligned} \lVert b_1 \rVert^2 &= \lVert b_1^* \rVert^2 \\ &\le 2 \lVert b_2^* \rVert^2 \\ &\le 2^2 \lVert b_3^* \rVert^2 \\ &\le \cdots \le 2^{i-1} \lVert b_i^* \rVert^2 \end{aligned}" />
                        <p>ここで、<InlineMath math="b_1^* = b_1" /> を使った。</p>
                        <p>最小値について、<InlineMath math="\lambda_1" /> を実現するベクトル <InlineMath math="v" /> は、<InlineMath math="\displaystyle \lVert v \rVert \ge \min_i \lVert b_i^* \rVert" /> を満たす。上の不等式より、すべての <InlineMath math="i" /> について、<InlineMath math="\lVert b_i^* \rVert \ge 2^{-(i-1)/2} \lVert b_1 \rVert \ge 2^{-(n-1)/2} \lVert b_1 \rVert" /> である。したがって、次を得る。</p>
                        <BlockMath math="\lambda_1 \ge \min_i \lVert b_i^* \rVert \ge 2^{-(n-1)/2} \lVert b_1 \rVert" />
                        <p>すなわち、<InlineMath math="\lVert b_1 \rVert \le 2^{(n-1)/2} \lambda_1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
