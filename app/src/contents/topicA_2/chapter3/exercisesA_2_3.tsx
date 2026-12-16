import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_2_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>有限集合 <InlineMath math="A_1, A_2, A_3" /> の和集合の元の個数を、各集合とその共通部分の元の個数で表す公式（包除原理）を述べよ。</p>
                    <ExerciseSolution>
                        <p>次が成り立つ（Theorem 3.1-1 の <InlineMath math="n = 3" /> の場合）。</p>
                        <BlockMath math="\begin{aligned} |A_1 \cup A_2 \cup A_3| &= |A_1| + |A_2| + |A_3| \\ &\quad - |A_1 \cap A_2| - |A_1 \cap A_3| \\ &\quad - |A_2 \cap A_3| \\ &\quad + |A_1 \cap A_2 \cap A_3| \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>集合 <InlineMath math="P" /> 上の関係 <InlineMath math="\le" /> が半順序であるための3つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="x, y, z \in P" /> について、次の3条件が成り立つことである（Definition 3.3-1）。</p>
                        <p>(1) 反射律：<InlineMath math="x \le x" /></p>
                        <p>(2) 反対称律：<InlineMath math="x \le y" /> かつ <InlineMath math="y \le x" /> ならば <InlineMath math="x = y" /></p>
                        <p>(3) 推移律：<InlineMath math="x \le y" /> かつ <InlineMath math="y \le z" /> ならば <InlineMath math="x \le z" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>整数論のメビウス関数 <InlineMath math="\mu(n)" /> の定義を述べ、<InlineMath math="\mu(30)" /> と <InlineMath math="\mu(12)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>正の整数 <InlineMath math="n" /> に対して、<InlineMath math="\mu(1) = 1" />、<InlineMath math="n" /> が相異なる <InlineMath math="r" /> 個の素数の積なら <InlineMath math="\mu(n) = (-1)^r" />、<InlineMath math="n" /> がある素数の2乗で割り切れるなら <InlineMath math="\mu(n) = 0" /> と定める（Definition 3.5-1）。</p>
                        <p className="mt-4"><InlineMath math="30 = 2 \cdot 3 \cdot 5" /> は相異なる3個の素数の積なので <InlineMath math="\mu(30) = (-1)^3 = -1" /> である。<InlineMath math="12" /> は <InlineMath math="2^2" /> で割り切れるので <InlineMath math="\mu(12) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="1" /> 以上 <InlineMath math="1000" /> 以下の整数のうち、<InlineMath math="2, 3, 5, 7" /> のどれでも割り切れないものの個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U = [1000]" /> とし、<InlineMath math="A_p" /> を <InlineMath math="p" /> の倍数の集合とする。相異なる素数の積 <InlineMath math="q" /> について、<InlineMath math="q" /> の倍数は <InlineMath math="\lfloor 1000/q \rfloor" /> 個ある。各段の和は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} N_1 &= 500 + 333 + 200 + 142 \\ &= 1175, \\ N_2 &= 166 + 100 + 71 + 66 + 47 + 28 \\ &= 478, \\ N_3 &= 33 + 23 + 14 + 9 = 79, \\ N_4 &= 4 \end{aligned}" />
                        <p>ここで <InlineMath math="N_2" /> は <InlineMath math="q = 6, 10, 14, 15, 21, 35" />、<InlineMath math="N_3" /> は <InlineMath math="q = 30, 42, 70, 105" />、<InlineMath math="N_4" /> は <InlineMath math="q = 210" /> の場合である。篩の公式（Theorem 3.1-2）より、求める個数は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} &1000 - 1175 + 478 - 79 + 4 \\ &= 228 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="[5]" /> の完全順列（固定点をもたない置換）の個数 <InlineMath math="D_5" /> を、公式 <InlineMath math="\displaystyle D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}" /> で求めよ。また、漸化式 <InlineMath math="D_n = (n-1)(D_{n-1} + D_{n-2})" /> と <InlineMath math="D_3 = 2" />、<InlineMath math="D_4 = 9" /> から求めた値と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>公式（Theorem 3.2-1）に <InlineMath math="n = 5" /> を代入する。</p>
                        <BlockMath math="\begin{aligned} D_5 &= 120\Bigl(1 - 1 + \frac{1}{2} - \frac{1}{6} + \frac{1}{24} - \frac{1}{120}\Bigr) \\ &= 60 - 20 + 5 - 1 = 44 \end{aligned}" />
                        <p>漸化式（Proposition 3.2-1）からは、<InlineMath math="D_5 = 4(D_4 + D_3) = 4 \cdot 11 = 44" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>オイラーの <InlineMath math="\phi" /> 関数について、<InlineMath math="\phi(1001)" /> を求めよ。また、<InlineMath math="12" /> のすべての約数 <InlineMath math="d" /> についての和 <InlineMath math="\displaystyle \sum_{d \mid 12}\phi(d)" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1001 = 7 \cdot 11 \cdot 13" /> なので、<InlineMath math="\phi" /> の公式（Theorem 3.2-2）より次のようになる。</p>
                        <BlockMath math="\begin{aligned} \phi(1001) &= 1001 \cdot \frac{6}{7} \cdot \frac{10}{11} \cdot \frac{12}{13} \\ &= 6 \cdot 10 \cdot 12 = 720 \end{aligned}" />
                        <p><InlineMath math="12" /> の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> で、<InlineMath math="\phi" /> の値は <InlineMath math="1, 1, 2, 2, 2, 4" /> である。和は <InlineMath math="12" /> で、ガウスの等式 <InlineMath math="\displaystyle \sum_{d \mid n}\phi(d) = n" />（Proposition 3.5-2）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="[3]" /> の分割全体を細分の順序で並べた分割ポセット <InlineMath math="\Pi_3" /> について、最小元 <InlineMath math="\hat{0} = \{1\}\{2\}\{3\}" /> と最大元 <InlineMath math="\hat{1} = \{1,2,3\}" /> の間のメビウス関数の値 <InlineMath math="\mu(\hat{0}, \hat{1})" /> を、メビウス関数の定義 <InlineMath math="\mu(x,x) = 1" />、<InlineMath math="\displaystyle \mu(x, y) = -\sum_{x \le z < y}\mu(x, z)" /> に従って計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Pi_3" /> の元は、<InlineMath math="\hat{0}" />、<InlineMath math="\hat{1}" /> と、次の3つの分割である。</p>
                        <BlockMath math="\{1,2\}\{3\}, \quad \{1,3\}\{2\}, \quad \{2,3\}\{1\}" />
                        <p>この3つは互いに比較できず、どれも <InlineMath math="\hat{0}" /> より大きく <InlineMath math="\hat{1}" /> より小さい。定義（Definition 3.4-1）より、3つの元 <InlineMath math="a" /> のそれぞれについて <InlineMath math="\mu(\hat{0}, a) = -\mu(\hat{0}, \hat{0}) = -1" /> である。よって次を得る。</p>
                        <BlockMath math="\mu(\hat{0}, \hat{1}) = -(1 - 1 - 1 - 1) = 2" />
                        <p>これは、<InlineMath math="\mu_{\Pi_n}(\hat{0}, \hat{1}) = (-1)^{n-1}(n-1)!" />（Theorem 3.6-2）で <InlineMath math="n = 3" /> とした値 <InlineMath math="2" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="[k]" /> の完全順列の個数を <InlineMath math="D_k" />（<InlineMath math="D_0 = 1" />）とする。すべての <InlineMath math="n \ge 0" /> で <InlineMath math="\displaystyle n! = \sum_{k=0}^{n}\binom{n}{k}D_k" /> が成り立つことを示し、これから次の公式を導け。ただし、すべての <InlineMath math="k" /> で <InlineMath math="\displaystyle a_k = \sum_{j=0}^{k}\binom{k}{j}b_j" /> ならば <InlineMath math="\displaystyle b_k = \sum_{j=0}^{k}(-1)^{k-j}\binom{k}{j}a_j" /> であること（二項反転公式）は用いてよい。</p>
                    <BlockMath math="D_n = \sum_{j=0}^{n}(-1)^{n-j}\binom{n}{j}\,j!" />
                    <ExerciseSolution>
                        <p><InlineMath math="[n]" /> の置換 <InlineMath math="\sigma" /> を、<InlineMath math="\sigma" /> が動かす元の集合 <InlineMath math="M = \{i : \sigma(i) \ne i\}" /> で分類する。<InlineMath math="\sigma" /> は <InlineMath math="M" /> の外の元を固定し、<InlineMath math="M" /> の上では固定点のない置換、すなわち <InlineMath math="M" /> の完全順列を与える。逆に、<InlineMath math="M" /> と <InlineMath math="M" /> の完全順列を選び、<InlineMath math="M" /> の外を固定すれば、動かす元の集合がちょうど <InlineMath math="M" /> の置換が1つ決まる。</p>
                        <p className="mt-4"><InlineMath math="|M| = k" /> となる <InlineMath math="M" /> は <InlineMath math="\binom{n}{k}" /> 個あり、<InlineMath math="k" /> 元集合の完全順列の個数は <InlineMath math="D_k" /> である。置換は全部で <InlineMath math="n!" /> 個なので、和の法則と積の法則より次が成り立つ。</p>
                        <BlockMath math="n! = \sum_{k=0}^{n}\binom{n}{k}D_k" />
                        <p className="mt-4">これは、<InlineMath math="a_k = k!" />、<InlineMath math="b_k = D_k" /> として二項反転公式（Lemma 1.1-2）の仮定がすべての <InlineMath math="k \ge 0" /> で成り立つことを意味する。よって、<InlineMath math="\displaystyle D_n = \sum_{j=0}^{n}(-1)^{n-j}\binom{n}{j}j!" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>正の整数 <InlineMath math="m, n" /> が互いに素ならば、<InlineMath math="\phi(mn) = \phi(m)\phi(n)" /> であることを示せ。ただし、<InlineMath math="N \ge 2" /> の相異なる素因数を <InlineMath math="p_1, \ldots, p_r" /> とするとき <InlineMath math="\displaystyle \phi(N) = N\prod_{i=1}^{r}\Bigl(1 - \frac{1}{p_i}\Bigr)" /> であることは用いてよい。（Theorem 3.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m = 1" /> なら <InlineMath math="\phi(1) = 1" /> より両辺は <InlineMath math="\phi(n)" /> で等しい。<InlineMath math="n = 1" /> も同様なので、<InlineMath math="m, n \ge 2" /> とする。</p>
                        <p className="mt-4"><InlineMath math="m" />、<InlineMath math="n" /> の相異なる素因数の集合を <InlineMath math="P_m" />、<InlineMath math="P_n" /> とする。素数 <InlineMath math="p" /> が <InlineMath math="mn" /> を割り切るのは、<InlineMath math="p" /> が <InlineMath math="m" /> か <InlineMath math="n" /> を割り切るときに限るので、<InlineMath math="mn" /> の素因数の集合は <InlineMath math="P_m \cup P_n" /> である。また、<InlineMath math="m, n" /> は互いに素なので <InlineMath math="P_m \cap P_n = \emptyset" /> である。よって公式より次を得る。</p>
                        <BlockMath math="\begin{aligned} \phi(mn) &= mn\prod_{p \in P_m \cup P_n}\Bigl(1 - \frac{1}{p}\Bigr) \\ &= m\prod_{p \in P_m}\Bigl(1 - \frac{1}{p}\Bigr) \\ &\quad \cdot n\prod_{p \in P_n}\Bigl(1 - \frac{1}{p}\Bigr) \\ &= \phi(m)\,\phi(n) \end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>正の整数 <InlineMath math="n" /> の正の約数の個数を <InlineMath math="\tau(n)" /> とする。すべての <InlineMath math="n" /> で次が成り立つことを示せ。ただし、すべての <InlineMath math="n" /> で <InlineMath math="\displaystyle f(n) = \sum_{d \mid n}g(d)" /> ならば、すべての <InlineMath math="n" /> で <InlineMath math="\displaystyle g(n) = \sum_{d \mid n}\mu(n/d)f(d)" /> であること（メビウス反転公式）は用いてよい。</p>
                    <BlockMath math="\sum_{d \mid n}\mu(d)\,\tau(n/d) = 1" />
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="n" /> で <InlineMath math="g(n) = 1" /> とすると、<InlineMath math="\displaystyle \sum_{d \mid n}g(d)" /> は <InlineMath math="n" /> の約数の個数なので、<InlineMath math="\tau(n)" /> に等しい。よって、<InlineMath math="f = \tau" /> としてメビウス反転公式（Theorem 3.5-3 (2)）が使え、次を得る。</p>
                        <BlockMath math="1 = g(n) = \sum_{d \mid n}\mu(n/d)\,\tau(d)" />
                        <p><InlineMath math="d \mapsto n/d" /> は <InlineMath math="n" /> の約数全体の上の全単射なので、和の添字を <InlineMath math="d" /> から <InlineMath math="n/d" /> に取り替えると、右辺は <InlineMath math="\displaystyle \sum_{d \mid n}\mu(d)\,\tau(n/d)" /> に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p>有限集合 <InlineMath math="A_1, \ldots, A_n" /> に対して、次の不等式が成り立つことを示せ。</p>
                    <BlockMath math="\begin{aligned} \Bigl|\bigcup_{i=1}^{n}A_i\Bigr| &\ge \sum_{i}|A_i| \\ &\quad - \sum_{i < j}|A_i \cap A_j| \end{aligned}" />
                    <ExerciseSolution>
                        <p>和集合の元 <InlineMath math="u" /> が、ちょうど <InlineMath math="m" /> 個（<InlineMath math="m \ge 1" />）の <InlineMath math="A_i" /> に属するとする。<InlineMath math="u" /> は <InlineMath math="\displaystyle \sum_i|A_i|" /> で <InlineMath math="m" /> 回数えられ、<InlineMath math="\displaystyle \sum_{i<j}|A_i \cap A_j|" /> では、<InlineMath math="u" /> を含む <InlineMath math="m" /> 個の集合から2つを選ぶ組の数 <InlineMath math="\binom{m}{2}" /> 回数えられる。和集合に属さない元は、どの項でも数えられない。</p>
                        <p className="mt-4">よって右辺は、和集合の各元 <InlineMath math="u" /> について <InlineMath math="m - \binom{m}{2}" /> を足し合わせたものである。左辺は、各元について <InlineMath math="1" /> を足し合わせたものである。そこで、整数 <InlineMath math="m \ge 1" /> について次を示せばよい。</p>
                        <BlockMath math="m - \binom{m}{2} = \frac{m(3 - m)}{2} \le 1" />
                        <p><InlineMath math="m = 1, 2" /> では値は <InlineMath math="1" />、<InlineMath math="m \ge 3" /> では <InlineMath math="3 - m \le 0" /> より値は <InlineMath math="0" /> 以下である。よって不等式が成り立つ。これは包除原理の和を2段目で打ち切った評価である（§3.1 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
