import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_8_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>イデアル <InlineMath math="I, J" /> の和 <InlineMath math="I + J" />、積 <InlineMath math="IJ" />、イデアル商 <InlineMath math="I : J" /> の定義を述べよ。また、<InlineMath math="I = \langle x \rangle" />、<InlineMath math="J = \langle y \rangle" /> について、<InlineMath math="I + J" />、<InlineMath math="IJ" />、<InlineMath math="I \cap J" /> を求めよ。（Definition 4.1-1、Definition 4.1-2）</p>
                    <ExerciseSolution>
                        <p>定義は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} I + J &= \{ f + g : f \in I,\ g \in J \}, \\ IJ &= \Bigl\{ \sum_{k=1}^{r} f_k g_k : f_k \in I,\ g_k \in J,\ r \ge 1 \Bigr\}, \\ I : J &= \{ f : fg \in I \ \ (\text{すべての } g \in J) \} \end{aligned}" />
                        <p><InlineMath math="I = \langle x \rangle" />、<InlineMath math="J = \langle y \rangle" /> のとき、<InlineMath math="I + J = \langle x, y \rangle" /> である。積は、生成元どうしの積 <InlineMath math="xy" /> で生成されるので、<InlineMath math="IJ = \langle xy \rangle" /> である。</p>
                        <p>共通部分は、<InlineMath math="x" /> でも <InlineMath math="y" /> でも割り切れる多項式の全体、すなわち <InlineMath math="xy" /> で割り切れる多項式の全体である。したがって、<InlineMath math="I \cap J = \langle xy \rangle" /> で、この場合は <InlineMath math="IJ = I \cap J" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>イデアル <InlineMath math="I \subset K[x_1, \ldots, x_n]" /> のヒルベルト関数 <InlineMath math="\mathrm{HF}_I(d)" /> の定義を述べよ。また、<InlineMath math="I = \langle x^2, y^2 \rangle \subset K[x, y]" /> について、<InlineMath math="\mathrm{HF}_I(0), \mathrm{HF}_I(1), \mathrm{HF}_I(2), \mathrm{HF}_I(3)" /> を求めよ。（Definition 4.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V_d" /> を次数 <InlineMath math="d" /> 以下の多項式全体のなすベクトル空間とするとき、次のように定める。</p>
                        <BlockMath math="\mathrm{HF}_I(d) = \dim_K V_d / (I \cap V_d)" />
                        <p>単項式イデアルでは、<InlineMath math="V_d / (I \cap V_d)" /> の基底は、<InlineMath math="I" /> に属さない次数 <InlineMath math="d" /> 以下の単項式の類である。<InlineMath math="I = \langle x^2, y^2 \rangle" /> に属さない単項式は、<InlineMath math="1, x, y, xy" /> の 4 個だけである。</p>
                        <p>次数が 0 以下のものは <InlineMath math="1" /> の 1 個、次数が 1 以下のものは <InlineMath math="1, x, y" /> の 3 個、次数が 2 以下と 3 以下のものは、どちらも <InlineMath math="1, x, y, xy" /> の 4 個である。したがって、次を得る。</p>
                        <BlockMath math="\mathrm{HF}_I(0) = 1,\quad \mathrm{HF}_I(1) = 3,\quad \mathrm{HF}_I(2) = 4,\quad \mathrm{HF}_I(3) = 4" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>直角三角形 <InlineMath math="ABC" />（<InlineMath math="A = (0, 0)" />、<InlineMath math="B = (u_1, 0)" />、<InlineMath math="C = (0, u_2)" />）と、辺 <InlineMath math="BC" /> の中点 <InlineMath math="M = (x_1, x_2)" /> について、<InlineMath math="MA = MB" /> が成り立つことを、仮定の多項式 <InlineMath math="h_1 = 2x_1 - u_1" />、<InlineMath math="h_2 = 2x_2 - u_2" /> が生成するイデアル <InlineMath math="H" /> を使って示せ。（Definition 4.3-1、Proposition 4.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="MA = MB" /> は、<InlineMath math="MA^2 - MB^2 = 0" /> と同値である。結論の多項式を <InlineMath math="g" /> とおく。</p>
                        <BlockMath math="\begin{aligned} g &= (x_1^2 + x_2^2) - \bigl( (x_1 - u_1)^2 + x_2^2 \bigr) \\ &= 2 u_1 x_1 - u_1^2 \\ &= u_1 (2 x_1 - u_1) \\ &= u_1 h_1 \end{aligned}" />
                        <p>したがって、<InlineMath math="g \in H" /> で、特に <InlineMath math="g \in \sqrt{H}" /> である。Proposition 4.3-1 より、仮定 <InlineMath math="h_1 = h_2 = 0" /> のもとで <InlineMath math="g = 0" />、すなわち <InlineMath math="MA = MB" /> である。</p>
                        <p>同様に、<InlineMath math="MA^2 - MC^2 = 2 u_2 x_2 - u_2^2 = u_2 h_2 \in H" /> なので、<InlineMath math="MA = MC" /> も成り立つ。これで、中点 <InlineMath math="M" /> が 3 つの頂点から等距離にあることがわかる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathbb{Q}[x, y]" /> のイデアル <InlineMath math="I = \langle x - y \rangle" />、<InlineMath math="J = \langle x + y \rangle" /> の共通部分 <InlineMath math="I \cap J" /> を、新しい変数 <InlineMath math="t" /> を使う方法で求めよ。辞書式順序 <InlineMath math="t > x > y" /> で、<InlineMath math="\langle t(x - y),\; (1 - t)(x + y) \rangle" /> のグレブナー基底は <InlineMath math="\{2tx - x - y,\; 2ty - x - y,\; x^2 - y^2\}" /> であることを用いてよい。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 4.1-1 より、<InlineMath math="I \cap J = \bigl( tI + (1 - t)J \bigr) \cap \mathbb{Q}[x, y]" /> である。<InlineMath math="tI + (1 - t)J = \langle t(x - y),\; (1 - t)(x + y) \rangle" /> の、辞書式順序 <InlineMath math="t > x > y" /> でのグレブナー基底のうち、<InlineMath math="t" /> を含まない元が、<InlineMath math="I \cap J" /> の生成元である（消去定理）。</p>
                        <p>与えられたグレブナー基底では、<InlineMath math="t" /> を含まない元は <InlineMath math="x^2 - y^2" /> だけである。したがって、次を得る。</p>
                        <BlockMath math="I \cap J = \langle x^2 - y^2 \rangle" />
                        <p>これは、<InlineMath math="x - y" /> と <InlineMath math="x + y" /> が互いに素な既約多項式であり、共通の倍元が <InlineMath math="(x - y)(x + y) = x^2 - y^2" /> の倍元であることと一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="K[x, y]" /> のイデアル <InlineMath math="I = \langle x^2, xy \rangle" /> と <InlineMath math="J = \langle x, y \rangle" /> について、イデアル商 <InlineMath math="I : J" /> を求めよ。<InlineMath math="I : \langle g \rangle" /> は、<InlineMath math="I \cap \langle g \rangle" /> の生成元を <InlineMath math="g" /> で割ったもので生成され、<InlineMath math="I : J = (I : \langle x \rangle) \cap (I : \langle y \rangle)" /> が成り立つことを用いてよい。（Theorem 4.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g = x" /> について、<InlineMath math="I \subset \langle x \rangle" /> なので、<InlineMath math="I \cap \langle x \rangle = I = \langle x \cdot x,\; x \cdot y \rangle" /> である。<InlineMath math="g = x" /> で割ると、<InlineMath math="I : \langle x \rangle = \langle x, y \rangle" /> を得る。</p>
                        <p><InlineMath math="g = y" /> について、<InlineMath math="I \cap \langle y \rangle" /> を求める。単項式イデアルの共通部分は単項式で生成され、<InlineMath math="x^2" /> は <InlineMath math="y" /> で割り切れないので、<InlineMath math="I \cap \langle y \rangle" /> の単項式は <InlineMath math="xy" /> の倍数だけである。したがって、<InlineMath math="I \cap \langle y \rangle = \langle xy \rangle = \langle y \cdot x \rangle" /> で、<InlineMath math="y" /> で割ると、<InlineMath math="I : \langle y \rangle = \langle x \rangle" /> を得る。</p>
                        <p>したがって、次のとおりである。</p>
                        <BlockMath math="I : J = \langle x, y \rangle \cap \langle x \rangle = \langle x \rangle" />
                        <p>確かめる。<InlineMath math="x \cdot x = x^2 \in I" /> と <InlineMath math="x \cdot y = xy \in I" /> から、<InlineMath math="x \in I : J" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="K[x, y, z]" /> の単項式イデアル <InlineMath math="M = \langle x^2, y^2, z^2 \rangle" /> のヒルベルト関数 <InlineMath math="\mathrm{HF}_M(d)" /> を、すべての <InlineMath math="d \ge 0" /> について求めよ。また、ヒルベルト多項式を求めよ。（Definition 4.2-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> に属さない単項式は、各変数の指数が 0 か 1 の 8 個の単項式 <InlineMath math="x^a y^b z^c" /> (<InlineMath math="a, b, c \in \{0, 1\}" />) である。次数別に数えると、次数 0 が 1 個、次数 1 が 3 個、次数 2 が 3 個、次数 3 が 1 個である。</p>
                        <p>次数が <InlineMath math="d" /> 以下のものの個数は、次のとおりである。</p>
                        <BlockMath math="\mathrm{HF}_M(0) = 1,\quad \mathrm{HF}_M(1) = 4,\quad \mathrm{HF}_M(2) = 7,\quad \mathrm{HF}_M(d) = 8 \ (d \ge 3)" />
                        <p><InlineMath math="d \ge 3" /> で一定の値 8 になる。したがって、ヒルベルト多項式は定数 <InlineMath math="\mathrm{HP}_M(d) = 8" /> である。これは、商環 <InlineMath math="K[x, y, z]/M" /> の次元 8 と一致する（零次元イデアルの場合）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>整数計画問題「<InlineMath math="3 u_1 + 5 u_2 = 30" />、<InlineMath math="u_1, u_2 \in \mathbb{N}" /> のもとで、費用 <InlineMath math="c \cdot u" /> を最小化せよ」を、<InlineMath math="c = (1, 1)" /> と <InlineMath math="c = (1, 3)" /> のそれぞれについて、トーリックイデアル <InlineMath math="I_A = \langle x^5 - y^3 \rangle" />（<InlineMath math="A = (3\ \ 5)" />）を使って解け。（Theorem 4.4-1）</p>
                    <ExerciseSolution>
                        <p>実行可能な解は、<InlineMath math="3 u_1 + 5 u_2 = 30" /> を満たす <InlineMath math="(10, 0),\, (5, 3),\, (0, 6)" /> で、対応する単項式は <InlineMath math="x^{10},\, x^5 y^3,\, y^6" /> である。これらの差は <InlineMath math="x^5 - y^3" /> の倍元で、<InlineMath math="I_A" /> に属する。</p>
                        <p><InlineMath math="c = (1, 1)" /> のとき、単項式 <InlineMath math="x^5" /> の費用は 5、<InlineMath math="y^3" /> の費用は 3 なので、<InlineMath math="x^5" /> の方が大きい。<InlineMath math="x^5 - y^3" /> の先頭項は <InlineMath math="x^5" /> で、グレブナー基底は <InlineMath math="\{x^5 - y^3\}" /> である。<InlineMath math="x^{10}" /> を割ると、<InlineMath math="x^{10} \to x^5 y^3 \to y^6" /> となり、<InlineMath math="y^6" /> はこれ以上割れない。したがって、最適解は <InlineMath math="(0, 6)" />（費用 6）である。</p>
                        <p>確かめる。費用は、<InlineMath math="(10, 0)" /> が 10、<InlineMath math="(5, 3)" /> が 8、<InlineMath math="(0, 6)" /> が 6 である。</p>
                        <p><InlineMath math="c = (1, 3)" /> のとき、<InlineMath math="x^5" /> の費用は 5、<InlineMath math="y^3" /> の費用は 9 で、<InlineMath math="y^3" /> の方が大きい。先頭項は <InlineMath math="y^3" /> で、<InlineMath math="y^6 \to x^5 y^3 \to x^{10}" /> となる。最適解は <InlineMath math="(10, 0)" />（費用 10）である。</p>
                        <p>確かめる。費用は、<InlineMath math="(10, 0)" /> が 10、<InlineMath math="(5, 3)" /> が 14、<InlineMath math="(0, 6)" /> が 18 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I, J" /> が <InlineMath math="I + J = R" /> を満たすならば、<InlineMath math="I \cap J = IJ" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="IJ \subset I \cap J" /> は、<InlineMath math="f \in I" />、<InlineMath math="g \in J" /> のとき、<InlineMath math="fg" /> が <InlineMath math="I" /> にも <InlineMath math="J" /> にも属することによる。これは <InlineMath math="I + J = R" /> によらず成り立つ。</p>
                        <p>逆の包含を示す。<InlineMath math="I + J = R" /> なので、<InlineMath math="1 = a + b" /> となる <InlineMath math="a \in I" />、<InlineMath math="b \in J" /> がある。<InlineMath math="f \in I \cap J" /> を任意にとる。次のように書ける。</p>
                        <BlockMath math="f = f \cdot 1 = f a + f b = a f + f b" />
                        <p>ここで、<InlineMath math="a f" /> は <InlineMath math="a \in I" /> と <InlineMath math="f \in J" /> の積なので <InlineMath math="IJ" /> に属する。また、<InlineMath math="f b" /> は <InlineMath math="f \in I" /> と <InlineMath math="b \in J" /> の積なので <InlineMath math="IJ" /> に属する。したがって、<InlineMath math="f \in IJ" /> である。</p>
                        <p>よって、<InlineMath math="I \cap J \subset IJ" /> で、<InlineMath math="I \cap J = IJ" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="n \ge 1" /> 変数の多項式環 <InlineMath math="K[x_1, \ldots, x_n]" /> で、単項式 <InlineMath math="x^\alpha" /> (<InlineMath math="a = |\alpha| \ge 1" />) が生成する単項式イデアル <InlineMath math="M = \langle x^\alpha \rangle" /> について、<InlineMath math="d \ge a" /> のとき次を証明せよ。</p>
                    <BlockMath math="\mathrm{HF}_M(d) = \binom{d + n}{n} - \binom{d - a + n}{n}" />
                    <p>さらに、これが <InlineMath math="d" /> の <InlineMath math="n - 1" /> 次式であり、最高次の係数が <InlineMath math="a/(n - 1)!" /> であることを示せ。（Theorem 4.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 変数で次数が <InlineMath math="d" /> 以下の単項式の個数は、<InlineMath math="\binom{d + n}{n}" /> である。</p>
                        <p>単項式イデアルのヒルベルト関数は、<InlineMath math="M" /> に属さない次数 <InlineMath math="d" /> 以下の単項式の個数である。<InlineMath math="M" /> に属する単項式は、<InlineMath math="x^\alpha" /> で割り切れる単項式である。そのうち次数 <InlineMath math="d" /> 以下のものは、<InlineMath math="x^\alpha \cdot x^\gamma" /> と書け、<InlineMath math="x^\gamma" /> は次数 <InlineMath math="d - a" /> 以下の単項式である。この対応は全単射なので、個数は <InlineMath math="\binom{d - a + n}{n}" /> である（<InlineMath math="d \ge a" />）。</p>
                        <p>したがって、次を得る。</p>
                        <BlockMath math="\mathrm{HF}_M(d) = \binom{d + n}{n} - \binom{d - a + n}{n}" />
                        <p>次に、<InlineMath math="d" /> についての多項式として展開する。次の式が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \binom{d + n}{n} &= \frac{(d + n)(d + n - 1) \cdots (d + 1)}{n!} \\ &= \frac{d^n + \frac{n(n+1)}{2} d^{n-1} + \cdots}{n!} \end{aligned}" />
                        <p><InlineMath math="d" /> を <InlineMath math="d - a" /> に置き換えると、<InlineMath math="\binom{d - a + n}{n}" /> の展開で、<InlineMath math="d^{n-1}" /> の係数は、<InlineMath math="n(n+1)/2 - na" /> を <InlineMath math="n!" /> で割ったものである（<InlineMath math="(d - a + k)" /> の定数項の和が <InlineMath math="\displaystyle \sum_{k=1}^{n} (k - a) = n(n+1)/2 - na" /> になる）。</p>
                        <p>差をとると、<InlineMath math="d^n" /> の項は打ち消し合い、<InlineMath math="d^{n-1}" /> の係数は <InlineMath math="na/n! = a/(n - 1)!" /> となる。<InlineMath math="a \ge 1" /> なので 0 でない。したがって、<InlineMath math="\mathrm{HF}_M(d)" /> は <InlineMath math="d" /> の <InlineMath math="n - 1" /> 次式で、最高次の係数は <InlineMath math="a/(n - 1)!" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="I, J" /> を <InlineMath math="K[x_1, \ldots, x_n]" /> のイデアルとし、<InlineMath math="t" /> を新しい変数とする。<InlineMath math="K[t, x_1, \ldots, x_n]" /> のイデアル <InlineMath math="tI + (1 - t)J" /> について、次を証明せよ。ただし、<InlineMath math="tI" /> は <InlineMath math="I" /> の生成元に <InlineMath math="t" /> を掛けたものが生成する（<InlineMath math="(1 - t)J" /> も同様の）イデアルとする。（Theorem 4.1-1）</p>
                    <BlockMath math="I \cap J = \bigl( tI + (1 - t)J \bigr) \cap K[x_1, \ldots, x_n]" />
                    <ExerciseSolution>
                        <p><InlineMath math="I = \langle a_1, \ldots, a_r \rangle" />、<InlineMath math="J = \langle b_1, \ldots, b_s \rangle" /> とする。<InlineMath math="tI + (1 - t)J" /> は、<InlineMath math="t a_i" /> と <InlineMath math="(1 - t) b_j" /> が <InlineMath math="K[t, x]" /> で生成するイデアルである。</p>
                        <p>(<InlineMath math="\subset" />) <InlineMath math="f \in I \cap J" /> とする。<InlineMath math="f = t f + (1 - t) f" /> と書ける。<InlineMath math="t f \in tI" />（<InlineMath math="f \in I" /> による）で、<InlineMath math="(1 - t) f \in (1 - t) J" />（<InlineMath math="f \in J" /> による）である。したがって、<InlineMath math="f" /> は <InlineMath math="tI + (1 - t)J" /> に属し、<InlineMath math="t" /> を含まないので、右辺に属する。</p>
                        <p>(<InlineMath math="\supset" />) <InlineMath math="f \in K[x_1, \ldots, x_n]" /> が <InlineMath math="tI + (1 - t)J" /> に属するとする。次のように書ける。</p>
                        <BlockMath math="f = \sum_i p_i(t, x)\, t a_i + \sum_j q_j(t, x)\, (1 - t) b_j" />
                        <p>ここで、<InlineMath math="p_i, q_j \in K[t, x]" /> である。両辺で <InlineMath math="t = 0" /> とおく。左辺は <InlineMath math="t" /> を含まないので <InlineMath math="f" /> のままで、右辺は次のようになる。</p>
                        <BlockMath math="f = \sum_j q_j(0, x)\, b_j \in J" />
                        <p>次に、両辺で <InlineMath math="t = 1" /> とおくと、次を得る。</p>
                        <BlockMath math="f = \sum_i p_i(1, x)\, a_i \in I" />
                        <p>したがって、<InlineMath math="f \in I \cap J" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
