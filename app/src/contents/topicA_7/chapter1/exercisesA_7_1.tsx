import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_7_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>文字 A, B, …, Z を 0, 1, …, 25 に対応させる。ヴィジュネル暗号で、鍵語 BCD を使って平文 HELLO を暗号化せよ。鍵語は文字ごとに繰り返し使う。（Definition 1.1-3）</p>
                    <ExerciseSolution>
                        <p>ヴィジュネル暗号は、平文の <InlineMath math="i" /> 番目の文字に、鍵語の <InlineMath math="i" /> 番目（末尾まで来たら先頭に戻る）の文字の数を、<InlineMath math="\bmod 26" /> で加える。鍵語 BCD は <InlineMath math="(1, 2, 3)" /> である。</p>
                        <BlockMath math="\begin{aligned} \mathrm{H} + 1 &= \mathrm{I}, & \mathrm{E} + 2 &= \mathrm{G}, \\ \mathrm{L} + 3 &= \mathrm{O}, & \mathrm{L} + 1 &= \mathrm{M}, \\ \mathrm{O} + 2 &= \mathrm{Q} \end{aligned}" />
                        <p>したがって、暗号文は IGOMQ である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>暗号方式が完全秘匿であることの定義を述べよ。また、鍵 <InlineMath math="k" /> を 0 から 25 までの整数から一様に選び、1 文字の平文 <InlineMath math="m \in \{0, 1, \dots, 25\}" /> を <InlineMath math="m + k \bmod 26" /> に暗号化する方式が、完全秘匿であることを説明せよ。（Definition 1.3-2）</p>
                    <ExerciseSolution>
                        <p>鍵 <InlineMath math="K" /> を確率変数とする暗号方式が完全秘匿であるとは、任意の 2 つの平文 <InlineMath math="m_0, m_1" /> と任意の暗号文 <InlineMath math="c" /> について、次が成り立つことである。</p>
                        <BlockMath math="\Pr[\mathrm{Enc}_K(m_0) = c] = \Pr[\mathrm{Enc}_K(m_1) = c]" />
                        <p>1 文字のシーザー暗号では、平文 <InlineMath math="m" /> と暗号文 <InlineMath math="c" /> を決めると、<InlineMath math="m + k \equiv c" /> となる鍵は <InlineMath math="k \equiv c - m" /> のただ 1 つである。鍵は一様なので、どの <InlineMath math="m" /> でも <InlineMath math="\Pr[\mathrm{Enc}_K(m) = c] = 1/26" /> となり、右辺は <InlineMath math="m" /> によらない。したがって、この方式は完全秘匿である（Example 1.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>暗号方式が正確であるとは、すべての鍵 <InlineMath math="k" /> とすべての平文 <InlineMath math="m" /> について <InlineMath math="\mathrm{Dec}_k(\mathrm{Enc}_k(m)) = m" /> が成り立つことである。このとき、各鍵 <InlineMath math="k" /> を固定した <InlineMath math="m \mapsto \mathrm{Enc}_k(m)" /> が単射であることを示せ。（Proposition 1.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Enc}_k(m) = \mathrm{Enc}_k(m')" /> とする。両辺に <InlineMath math="\mathrm{Dec}_k" /> を適用すると、正確性（Definition 1.2-2）より、次を得る。</p>
                        <BlockMath math="m = \mathrm{Dec}_k(\mathrm{Enc}_k(m)) = \mathrm{Dec}_k(\mathrm{Enc}_k(m')) = m'" />
                        <p>したがって、<InlineMath math="m \mapsto \mathrm{Enc}_k(m)" /> は単射である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>鍵 <InlineMath math="k" /> を 0 から 25 までの整数から一様に選び、2 文字の平文の各文字に同じ <InlineMath math="k" /> を <InlineMath math="\bmod 26" /> で加えて暗号化する方式を考える。文字 A, B を 0, 1 に対応させる。平文 AA を暗号化して暗号文 BB になる確率と、平文 AB を暗号化して暗号文 BB になる確率を求め、この方式が完全秘匿でないことを示せ。（Example 1.3-4）</p>
                    <ExerciseSolution>
                        <p>平文 AA は <InlineMath math="(0, 0)" /> で、鍵 <InlineMath math="k" /> による暗号文は <InlineMath math="(k, k)" /> である。暗号文 BB は <InlineMath math="(1, 1)" /> なので、<InlineMath math="k = 1" /> のときだけ得られ、確率は <InlineMath math="1/26" /> である。</p>
                        <p>平文 AB は <InlineMath math="(0, 1)" /> で、暗号文は <InlineMath math="(k, k + 1)" /> である。これが <InlineMath math="(1, 1)" /> になるには <InlineMath math="k = 1" /> かつ <InlineMath math="k + 1 = 1" /> が必要だが、両立しない。したがって、確率は 0 である。</p>
                        <p>2 つの確率が異なるので、完全秘匿の定義（Definition 1.3-2）を満たさない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>平文空間と鍵空間がともに <InlineMath math="\{0, 1\}" /> で、<InlineMath math="\mathrm{Enc}_k(m) = m \oplus k" /> とする。鍵は <InlineMath math="\Pr[K = 0] = 3/4" />、<InlineMath math="\Pr[K = 1] = 1/4" /> で選び、平文は <InlineMath math="\Pr[M = 0] = \Pr[M = 1] = 1/2" /> で、鍵と独立に選ぶ。暗号文 <InlineMath math="C = 0" /> を観測したとき、平文が 0 である確率 <InlineMath math="\Pr[M = 0 \mid C = 0]" /> を求め、暗号文が平文の情報を漏らすことを確かめよ。（Proposition 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C = 0" /> となるのは、<InlineMath math="M = K" /> のときである。<InlineMath math="M" /> と <InlineMath math="K" /> は独立なので、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \Pr[C = 0] &= \Pr[M = 0]\Pr[K = 0] + \Pr[M = 1]\Pr[K = 1] \\ &= \tfrac12 \cdot \tfrac34 + \tfrac12 \cdot \tfrac14 = \tfrac12 \end{aligned}" />
                        <p>また、<InlineMath math="\Pr[M = 0, C = 0] = \Pr[M = 0]\Pr[K = 0] = 3/8" /> である。ベイズの定理（条件付き確率の定義）より、次を得る。</p>
                        <BlockMath math="\Pr[M = 0 \mid C = 0] = \frac{3/8}{1/2} = \frac34" />
                        <p>観測前の確率 <InlineMath math="1/2" /> が、観測後に <InlineMath math="3/4" /> に変わるので、暗号文が平文の情報を漏らしている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>8 ビットのワンタイムパッドで、同じ鍵 <InlineMath math="k = 10110010" /> を使って、平文 <InlineMath math="m_1 = 01101001" /> と <InlineMath math="m_2 = 00111100" /> を暗号化した。2 つの暗号文 <InlineMath math="c_1, c_2" /> を求め、<InlineMath math="c_1 \oplus c_2" /> が <InlineMath math="m_1 \oplus m_2" /> に等しいことを確かめよ。さらに、攻撃者が <InlineMath math="m_1" /> を知っているとき、<InlineMath math="m_2" /> が分かることを示せ。（Proposition 1.4-1）</p>
                    <ExerciseSolution>
                        <p>ビットごとの XOR を計算すると、次を得る。</p>
                        <BlockMath math="\begin{aligned} c_1 &= m_1 \oplus k = 11011011, \\ c_2 &= m_2 \oplus k = 10001110 \end{aligned}" />
                        <p>したがって、<InlineMath math="c_1 \oplus c_2 = 01010101" /> である。一方、<InlineMath math="m_1 \oplus m_2 = 01101001 \oplus 00111100 = 01010101" /> となり、一致する。これは <InlineMath math="k \oplus k = 0" /> による一般的な性質である。</p>
                        <BlockMath math="c_1 \oplus c_2 = (m_1 \oplus k) \oplus (m_2 \oplus k) = m_1 \oplus m_2" />
                        <p>攻撃者が <InlineMath math="m_1" /> を知っていれば、<InlineMath math="m_2 = (c_1 \oplus c_2) \oplus m_1" /> として、<InlineMath math="m_2" /> が復元できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>鍵が 56 ビットで、暗号文と平文の組が 1 組知られている暗号を、1 秒に <InlineMath math="10^9" /> 個の鍵を試せる装置 1 台で全数探索する。最悪の場合に必要な時間を、年単位で小数第 1 位まで求めよ。1 年は <InlineMath math="3.156 \times 10^7" /> 秒とする。また、鍵が 8 ビット長くなると、時間は何倍になるか。（Proposition 1.5-1）</p>
                    <ExerciseSolution>
                        <p>鍵の候補は <InlineMath math="2^{56} \approx 7.206 \times 10^{16}" /> 個である。全部を試す時間は、次のとおりである。</p>
                        <BlockMath math="\frac{7.206 \times 10^{16}}{10^9} \approx 7.206 \times 10^{7}\ \text{秒} \approx 2.3\ \text{年}" />
                        <p>鍵が 8 ビット長くなると、候補の数は <InlineMath math="2^8 = 256" /> 倍になるので、時間も 256 倍になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>暗号方式が完全秘匿であるとする。すなわち、任意の <InlineMath math="m_0, m_1, c" /> について <InlineMath math="\Pr[\mathrm{Enc}_K(m_0) = c] = \Pr[\mathrm{Enc}_K(m_1) = c]" /> が成り立つ。このとき、鍵と独立な任意の平文の確率分布 <InlineMath math="M" /> と、<InlineMath math="\Pr[C = c] > 0" /> を満たす任意の暗号文 <InlineMath math="c" /> について、<InlineMath math="\Pr[M = m \mid C = c] = \Pr[M = m]" /> が成り立つことを証明せよ。（Lemma 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p_c" /> を、すべての <InlineMath math="m" /> に共通な値 <InlineMath math="\Pr[\mathrm{Enc}_K(m) = c]" /> とする。完全秘匿性より、この値は <InlineMath math="m" /> によらない。</p>
                        <p><InlineMath math="M" /> と <InlineMath math="K" /> は独立なので、<InlineMath math="\Pr[C = c \mid M = m] = \Pr[\mathrm{Enc}_K(m) = c] = p_c" /> である。全確率の公式（Proposition 1.3-1）より、次が成り立つ。</p>
                        <BlockMath math="\Pr[C = c] = \sum_{m'} \Pr[M = m'] \, p_c = p_c" />
                        <p>したがって、ベイズの定理より、次を得る。</p>
                        <BlockMath math="\begin{aligned} \Pr[M = m \mid C = c] &= \frac{\Pr[C = c \mid M = m]\Pr[M = m]}{\Pr[C = c]} \\ &= \frac{p_c \Pr[M = m]}{p_c} = \Pr[M = m] \end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>平文空間 <InlineMath math="\mathcal{M}" />、鍵空間 <InlineMath math="\mathcal{K}" /> の暗号方式が、正確で、完全秘匿であるとする。このとき <InlineMath math="|\mathcal{K}| \ge |\mathcal{M}|" /> が成り立つことを証明せよ。ただし、鍵は <InlineMath math="\mathcal{K}" /> から一様に選び、暗号化は決定的とする。（Theorem 1.4-2）</p>
                    <ExerciseSolution>
                        <p>背理法で示す。<InlineMath math="|\mathcal{K}| < |\mathcal{M}|" /> と仮定する。平文 <InlineMath math="m_0" /> を 1 つ選び、<InlineMath math="c = \mathrm{Enc}_{k_0}(m_0)" /> となる暗号文 <InlineMath math="c" /> を、ある鍵 <InlineMath math="k_0" /> によって作る。</p>
                        <p>集合 <InlineMath math="S = \{\mathrm{Dec}_k(c) \mid k \in \mathcal{K}\}" /> を考える。<InlineMath math="|S| \le |\mathcal{K}| < |\mathcal{M}|" /> なので、<InlineMath math="m_1 \notin S" /> となる平文 <InlineMath math="m_1" /> が存在する。</p>
                        <p>もし <InlineMath math="\mathrm{Enc}_k(m_1) = c" /> となる鍵 <InlineMath math="k" /> があれば、正確性より <InlineMath math="m_1 = \mathrm{Dec}_k(\mathrm{Enc}_k(m_1)) = \mathrm{Dec}_k(c) \in S" /> となって矛盾する。したがって、次が成り立つ。</p>
                        <BlockMath math="\Pr[\mathrm{Enc}_K(m_1) = c] = 0" />
                        <p>一方、<InlineMath math="\Pr[\mathrm{Enc}_K(m_0) = c] \ge 1/|\mathcal{K}| > 0" /> である。これは完全秘匿性に反する。したがって、<InlineMath math="|\mathcal{K}| \ge |\mathcal{M}|" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>関数 <InlineMath math="f, g : \mathbb{N} \to \mathbb{R}_{\ge 0}" /> が無視できる関数であるとは、任意の多項式 <InlineMath math="p" /> に対して、十分大きいすべての <InlineMath math="n" /> で <InlineMath math="f(n) < 1/p(n)" /> となることである。<InlineMath math="f, g" /> が無視できる関数で、<InlineMath math="q" /> が多項式であるとき、<InlineMath math="f + g" /> と <InlineMath math="q \cdot f" /> が無視できる関数であることを証明せよ。（Proposition 1.5-2）</p>
                    <ExerciseSolution>
                        <p>任意の多項式 <InlineMath math="p" /> を取る。</p>
                        <p>(1) <InlineMath math="f + g" /> について。多項式 <InlineMath math="2p" /> に対して、十分大きいすべての <InlineMath math="n" /> で <InlineMath math="f(n) < 1/(2p(n))" /> と <InlineMath math="g(n) < 1/(2p(n))" /> が成り立つ（それぞれの閾値の大きいほうより大きい <InlineMath math="n" /> を取る）。このとき、次を得る。</p>
                        <BlockMath math="f(n) + g(n) < \frac{1}{2p(n)} + \frac{1}{2p(n)} = \frac{1}{p(n)}" />
                        <p>(2) <InlineMath math="q \cdot f" /> について。<InlineMath math="q" /> は多項式なので、<InlineMath math="q" /> に対して多項式 <InlineMath math="p \cdot q" /> を考えると、<InlineMath math="f" /> が無視できる関数であることから、十分大きい <InlineMath math="n" /> で <InlineMath math="f(n) < 1/(p(n)q(n))" /> である（<InlineMath math="q(n) > 0" /> となる範囲で考える）。このとき、次を得る。</p>
                        <BlockMath math="q(n) f(n) < \frac{q(n)}{p(n) q(n)} = \frac{1}{p(n)}" />
                        <p>(1)、(2) とも、任意の <InlineMath math="p" /> で成り立つので、<InlineMath math="f + g" /> と <InlineMath math="q \cdot f" /> は無視できる関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
