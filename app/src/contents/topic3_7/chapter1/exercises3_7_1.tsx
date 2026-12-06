import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_7_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>確率空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> の定義（コルモゴロフの公理）を述べよ。また、公理から <InlineMath math="P(\emptyset) = 0" /> と <InlineMath math="P(A^c) = 1 - P(A)" /> を導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{F}" /> は <InlineMath math="\Omega" /> 上の <InlineMath math="\sigma" />-加法族（<InlineMath math="\Omega" /> を含み、補集合と可算和で閉じた族）であり、<InlineMath math="P : \mathcal{F} \to [0,1]" /> は <InlineMath math="P(\Omega) = 1" /> と <InlineMath math="\sigma" />-加法性（互いに素な <InlineMath math="A_n \in \mathcal{F}" /> について <InlineMath math="P(\bigcup A_n) = \sum P(A_n)" />）を満たす関数である（Definition 1.2-1、Definition 1.3-1）。</p>
                        <p className="mt-4"><InlineMath math="A_n = \emptyset" />（すべての <InlineMath math="n" />）は互いに素なので、<InlineMath math="\displaystyle P(\emptyset) = \sum_{n=1}^\infty P(\emptyset)" /> である。右辺が有限な値 <InlineMath math="P(\emptyset) \in [0,1]" /> に収束するのは <InlineMath math="P(\emptyset) = 0" /> のときに限る。</p>
                        <p className="mt-4">次に、<InlineMath math="A_1 = A" />、<InlineMath math="A_2 = A^c" />、<InlineMath math="A_n = \emptyset" />（<InlineMath math="n \ge 3" />）は互いに素で和が <InlineMath math="\Omega" /> なので、<InlineMath math="1 = P(\Omega) = P(A) + P(A^c)" /> となる。よって <InlineMath math="P(A^c) = 1 - P(A)" /> である（Proposition 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>公正なサイコロを 1 回投げる。<InlineMath math="A = \{1, 2, 3\}" />、<InlineMath math="B = \{2, 4, 6\}" /> とするとき、<InlineMath math="A \cup B" />、<InlineMath math="A \cap B" />、<InlineMath math="A \setminus B" /> を求め、それぞれの確率と条件付き確率 <InlineMath math="P(A \mid B)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>集合演算をすると</p>
                        <BlockMath math="\begin{aligned} A \cup B &= \{1, 2, 3, 4, 6\}, \\ A \cap B &= \{2\}, \\ A \setminus B &= \{1, 3\} \end{aligned}" />
                        <p>である。一様な確率 <InlineMath math="P(C) = |C|/6" />（Example 1.3-1）より、確率はそれぞれ <InlineMath math="5/6" />、<InlineMath math="1/6" />、<InlineMath math="2/6 = 1/3" /> である。包除原理でも <InlineMath math="P(A \cup B) = 1/2 + 1/2 - 1/6 = 5/6" /> と確かめられる。条件付き確率は</p>
                        <BlockMath math="P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{1/6}{1/2} = \frac{1}{3}" />
                        <p>である（Definition 1.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>事象列の上極限 <InlineMath math="\displaystyle \limsup_n A_n" /> と下極限 <InlineMath math="\displaystyle \liminf_n A_n" /> の定義を述べよ。また、<InlineMath math="\mathbb{R}" /> の部分集合の列</p>
                    <BlockMath math="A_n = \begin{cases} [1/n,\ 2] & (n \text{ が偶数}) \\ [-1/n,\ 0] & (n \text{ が奇数}) \end{cases}" />
                    <p>の上極限と下極限を求めよ。</p>
                    <ExerciseSolution>
                        <p>定義は <InlineMath math="\displaystyle \limsup_n A_n = \bigcap_{n} \bigcup_{k \ge n} A_k" />、<InlineMath math="\displaystyle \liminf_n A_n = \bigcup_{n} \bigcap_{k \ge n} A_k" /> である。前者は無限個の <InlineMath math="A_k" /> に属する点の集合、後者はある番号から先のすべての <InlineMath math="A_k" /> に属する点の集合である（Definition 1.1-4）。</p>
                        <p className="mt-4">上極限：<InlineMath math="x \in (0, 2]" /> なら、<InlineMath math="1/k \le x" /> となる偶数 <InlineMath math="k" /> は無限個あるので <InlineMath math="x" /> は上極限に属する。<InlineMath math="x = 0" /> はすべての奇数番目の <InlineMath math="A_k" /> に属する。<InlineMath math="x < 0" /> なら、<InlineMath math="-1/k \le x" /> となる <InlineMath math="k" /> は有限個しかなく、偶数番目には属さない。<InlineMath math="x > 2" /> はどの <InlineMath math="A_k" /> にも属さない。よって <InlineMath math="\displaystyle \limsup_n A_n = [0, 2]" /> である。</p>
                        <p className="mt-4">下極限：偶数番目の集合はすべて <InlineMath math="(0, 2]" /> に、奇数番目の集合はすべて <InlineMath math="[-1, 0]" /> に含まれ、この 2 つは交わらない。ある番号から先のすべての <InlineMath math="A_k" /> に属するには偶数番目と奇数番目の両方に属する必要があるので、そのような点はない。よって <InlineMath math="\displaystyle \liminf_n A_n = \emptyset" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>事象 <InlineMath math="A_1, \ldots, A_n" /> に対して、ボンフェローニの不等式</p>
                    <BlockMath math="P\Big(\bigcap_{k=1}^n A_k\Big) \ge 1 - \sum_{k=1}^n P(A_k^c)" />
                    <p>を示せ。また、<InlineMath math="P(A) = 0.9" />、<InlineMath math="P(B) = 0.8" /> のとき <InlineMath math="P(A \cap B)" /> のとりうる値の範囲を求めよ。</p>
                    <ExerciseSolution>
                        <p>ド・モルガンの法則より <InlineMath math="\displaystyle \big(\bigcap_k A_k\big)^c = \bigcup_k A_k^c" /> である。余事象の公式と劣加法性（Proposition 1.3-1 (3)(6)）から</p>
                        <BlockMath math="\begin{aligned} P\Big(\bigcap_k A_k\Big) &= 1 - P\Big(\bigcup_k A_k^c\Big) \\ &\ge 1 - \sum_k P(A_k^c) \end{aligned}" />
                        <p>を得る。</p>
                        <p className="mt-4">後半：上の不等式から <InlineMath math="P(A \cap B) \ge 1 - 0.1 - 0.2 = 0.7" /> である。また単調性から <InlineMath math="P(A \cap B) \le P(B) = 0.8" /> である。<InlineMath math="[0,1]" /> 上の一様な確率で <InlineMath math="A = [0, 0.9]" /> とし、<InlineMath math="B = [0.2, 1]" /> なら <InlineMath math="P(A \cap B) = 0.7" />、<InlineMath math="B = [0, 0.8]" /> なら <InlineMath math="P(A \cap B) = 0.8" /> となり、<InlineMath math="B = [c, c + 0.8]" />（<InlineMath math="0.1 \le c \le 0.2" />）とすれば <InlineMath math="A \cap B = [c, 0.9]" /> で <InlineMath math="P(A \cap B) = 0.9 - c" /> となるので、その間のすべての値もとる。よって範囲は <InlineMath math="[0.7, 0.8]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>1 年を 365 日とし、各人の誕生日は 365 日のどれも等確率で、互いに無関係に決まるとする（<InlineMath math="\Omega = \{1, \ldots, 365\}^n" /> 上の一様な確率）。<InlineMath math="n" /> 人のうち誕生日が同じ 2 人がいる確率 <InlineMath math="p_n" /> を式で表し、<InlineMath math="p_{23} > 1/2" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>余事象は「<InlineMath math="n" /> 人の誕生日がすべて異なる」で、その元の個数は <InlineMath math="365 \cdot 364 \cdots (365 - n + 1)" /> である。よって</p>
                        <BlockMath math="p_n = 1 - \prod_{k=0}^{n-1} \frac{365 - k}{365}" />
                        <p>である（Proposition 1.3-1 (3)）。<InlineMath math="n = 23" /> で積を計算すると <InlineMath math="\displaystyle \prod_{k=0}^{22}(365-k)/365 \approx 0.4927" /> なので、<InlineMath math="p_{23} \approx 0.5073 > 1/2" /> である。</p>
                        <p className="mt-4">手計算で確かめるには、<InlineMath math="1 - x \le e^{-x}" /> を使って</p>
                        <BlockMath math="\prod_{k=0}^{22}\Big(1 - \frac{k}{365}\Big) \le \exp\Big(-\frac{0 + 1 + \cdots + 22}{365}\Big)" />
                        <p>と評価すればよい。<InlineMath math="0 + 1 + \cdots + 22 = 253" /> であり、<InlineMath math="253/365 = 0.693150\ldots" /> は <InlineMath math="\log 2 = 0.693147\ldots" /> よりわずかに大きい。よって右辺は <InlineMath math="e^{-\log 2} = 1/2" /> より小さく、積は <InlineMath math="1/2" /> 未満である。したがって <InlineMath math="p_{23} > 1/2" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>ある工場では製品の 60% を機械 I、40% を機械 II で作り、不良品の割合はそれぞれ 2%、5% である。無作為に選んだ製品が不良品である確率と、不良品であったときにそれが機械 II で作られた確率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M_1, M_2" /> を機械 I、II で作られる事象、<InlineMath math="D" /> を不良品である事象とする。<InlineMath math="M_1, M_2" /> は <InlineMath math="\Omega" /> の分割なので、全確率の公式（Theorem 1.4-1）より</p>
                        <BlockMath math="P(D) = 0.02 \times 0.6 + 0.05 \times 0.4 = 0.032" />
                        <p>である。ベイズの定理（Theorem 1.4-2）より</p>
                        <BlockMath math="P(M_2 \mid D) = \frac{0.05 \times 0.4}{0.032} = \frac{0.020}{0.032} = 0.625" />
                        <p>である。機械 II の生産割合は 40% だが、不良品の中では 62.5% を占める。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\Omega = \{1, 2, 3, 4\}" />、<InlineMath math="\mathcal{G} = \{\{1\}, \{2\}\}" /> とする。<InlineMath math="\mathcal{G}" /> が生成する <InlineMath math="\sigma" />-加法族 <InlineMath math="\sigma(\mathcal{G})" /> の元をすべて書き出せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{1\}" /> と <InlineMath math="\{2\}" /> を含む <InlineMath math="\sigma" />-加法族は、<InlineMath math="\{1\} \cup \{2\} = \{1, 2\}" /> の補集合 <InlineMath math="\{3, 4\}" /> を含む。よって分割 <InlineMath math="B_1 = \{1\}" />、<InlineMath math="B_2 = \{2\}" />、<InlineMath math="B_3 = \{3, 4\}" /> の各集合を含む。逆に、この分割が生成する <InlineMath math="\sigma" />-加法族は <InlineMath math="\{1\}, \{2\}" /> を含むので、<InlineMath math="\sigma(\mathcal{G}) = \sigma(\{B_1, B_2, B_3\})" /> である。Example 1.2-3 より、これは <InlineMath math="B_i" /> の和全体で、<InlineMath math="2^3 = 8" /> 個の元</p>
                        <BlockMath math="\begin{aligned} &\emptyset,\ \{1\},\ \{2\},\ \{3,4\},\ \{1,2\}, \\ &\{1,3,4\},\ \{2,3,4\},\ \Omega \end{aligned}" />
                        <p>からなる。<InlineMath math="\{3\}" /> は含まれないので、この <InlineMath math="\sigma" />-加法族では 3 と 4 の目は区別されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>確率空間上の任意の事象列 <InlineMath math="\{A_n\}" /> について、次の不等式を証明せよ。</p>
                    <BlockMath math="\begin{aligned} P\big(\liminf_n A_n\big) &\le \liminf_{n\to\infty} P(A_n) \\ &\le \limsup_{n\to\infty} P(A_n) \le P\big(\limsup_n A_n\big) \end{aligned}" />
                    <p>とくに <InlineMath math="\displaystyle \lim_n A_n" /> が存在すれば <InlineMath math="\displaystyle P(\lim_n A_n) = \lim_n P(A_n)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle C_n = \bigcap_{k \ge n} A_k" />、<InlineMath math="\displaystyle D_n = \bigcup_{k \ge n} A_k" /> とおく。<InlineMath math="C_n" /> は増加列で <InlineMath math="\displaystyle \bigcup_n C_n = \liminf A_n" />、<InlineMath math="D_n" /> は減少列で <InlineMath math="\displaystyle \bigcap_n D_n = \limsup A_n" /> である。確率測度の連続性（Theorem 1.3-1）より</p>
                        <BlockMath math="\begin{aligned} P(\liminf A_n) &= \lim_{n\to\infty} P(C_n), \\ P(\limsup A_n) &= \lim_{n\to\infty} P(D_n) \end{aligned}" />
                        <p>である。<InlineMath math="C_n \subset A_n \subset D_n" /> と単調性から <InlineMath math="P(C_n) \le P(A_n) \le P(D_n)" /> である。左側の不等式で <InlineMath math="n \to \infty" /> の下極限をとると、<InlineMath math="P(C_n)" /> は収束するので</p>
                        <BlockMath math="P(\liminf A_n) = \lim_n P(C_n) \le \liminf_n P(A_n)" />
                        <p>となる。同様に右側の不等式の上極限をとると <InlineMath math="\displaystyle \limsup_n P(A_n) \le \lim_n P(D_n) = P(\limsup A_n)" /> である。中央の不等式は数列の下極限と上極限の一般的な関係である。</p>
                        <p className="mt-4"><InlineMath math="\lim A_n" /> が存在すれば両端が <InlineMath math="P(\lim A_n)" /> に等しいので、間にある下極限と上極限も等しく、<InlineMath math="P(A_n)" /> は <InlineMath math="P(\lim A_n)" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="(\Omega, \mathcal{F})" /> を可測空間とし、<InlineMath math="P : \mathcal{F} \to [0,1]" /> は <InlineMath math="P(\Omega) = 1" /> で有限加法的であるとする。さらに、<InlineMath math="B_1 \supset B_2 \supset \cdots" />、<InlineMath math="\displaystyle \bigcap_n B_n = \emptyset" /> となる任意の事象列について <InlineMath math="P(B_n) \to 0" /> が成り立つとする。このとき <InlineMath math="P" /> は <InlineMath math="\sigma" />-加法的、すなわち確率測度であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A_1, A_2, \ldots \in \mathcal{F}" /> を互いに素とし、<InlineMath math="\displaystyle A = \bigcup_k A_k" /> とおく。<InlineMath math="\displaystyle B_n = A \setminus \bigcup_{k=1}^n A_k = \bigcup_{k > n} A_k" /> とおくと、<InlineMath math="B_n \in \mathcal{F}" /> は減少列である。<InlineMath math="\omega \in A" /> ならある <InlineMath math="k" /> で <InlineMath math="\omega \in A_k" /> となり、<InlineMath math="n \ge k" /> では <InlineMath math="\omega \notin B_n" /> である。よって <InlineMath math="\displaystyle \bigcap_n B_n = \emptyset" /> であり、仮定から <InlineMath math="P(B_n) \to 0" /> となる。</p>
                        <p className="mt-4"><InlineMath math="A" /> は互いに素な <InlineMath math="A_1, \ldots, A_n, B_n" /> の和なので、有限加法性より</p>
                        <BlockMath math="P(A) = \sum_{k=1}^n P(A_k) + P(B_n)" />
                        <p>である。<InlineMath math="n \to \infty" /> とすると <InlineMath math="P(B_n) \to 0" /> なので、右辺の部分和は <InlineMath math="P(A)" /> に収束する。すなわち <InlineMath math="\displaystyle P(A) = \sum_{k=1}^\infty P(A_k)" /> であり、<InlineMath math="\sigma" />-加法性が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>有理数 <InlineMath math="q" /> を右端とする半直線の族 <InlineMath math="\mathcal{P}_{\mathbb{Q}} = \{(-\infty, q] : q \in \mathbb{Q}\}" /> は <InlineMath math="\mathcal{B}(\mathbb{R})" /> を生成すること、すなわち <InlineMath math="\sigma(\mathcal{P}_{\mathbb{Q}}) = \mathcal{B}(\mathbb{R})" /> を示せ。ただし、半直線全体 <InlineMath math="\{(-\infty, x] : x \in \mathbb{R}\}" /> が <InlineMath math="\mathcal{B}(\mathbb{R})" /> を生成することは用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{P} = \{(-\infty, x] : x \in \mathbb{R}\}" /> とおくと、仮定（Theorem 1.2-1）より <InlineMath math="\sigma(\mathcal{P}) = \mathcal{B}(\mathbb{R})" /> である。<InlineMath math="\mathcal{P}_{\mathbb{Q}} \subset \mathcal{P}" /> なので <InlineMath math="\sigma(\mathcal{P}_{\mathbb{Q}}) \subset \sigma(\mathcal{P}) = \mathcal{B}(\mathbb{R})" /> である。</p>
                        <p className="mt-4">逆を示す。<InlineMath math="x \in \mathbb{R}" /> を任意にとり、<InlineMath math="x < q_n" />、<InlineMath math="q_n \to x" /> となる有理数の減少列 <InlineMath math="q_n" />（たとえば <InlineMath math="q_n \in (x, x + 1/n)" /> を選び、必要なら <InlineMath math="\min(q_1, \ldots, q_n)" /> に置き換える）をとる。このとき</p>
                        <BlockMath math="(-\infty, x] = \bigcap_{n=1}^\infty (-\infty, q_n]" />
                        <p>である。実際、<InlineMath math="y \le x" /> ならすべての <InlineMath math="n" /> で <InlineMath math="y \le x < q_n" /> であり、<InlineMath math="y > x" /> なら <InlineMath math="q_n \to x" /> より <InlineMath math="q_n < y" /> となる <InlineMath math="n" /> がある。右辺は <InlineMath math="\sigma(\mathcal{P}_{\mathbb{Q}})" /> の元の可算個の共通部分なので、<InlineMath math="\sigma(\mathcal{P}_{\mathbb{Q}})" /> に属する（Proposition 1.2-1）。よって <InlineMath math="\mathcal{P} \subset \sigma(\mathcal{P}_{\mathbb{Q}})" /> であり、最小性から <InlineMath math="\mathcal{B}(\mathbb{R}) = \sigma(\mathcal{P}) \subset \sigma(\mathcal{P}_{\mathbb{Q}})" /> となる。</p>
                        <p className="mt-4">以上より <InlineMath math="\sigma(\mathcal{P}_{\mathbb{Q}}) = \mathcal{B}(\mathbb{R})" /> である。このことから、<InlineMath math="\mathcal{B}(\mathbb{R})" /> は可算個の集合で生成される（可算生成である）ことがわかる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
