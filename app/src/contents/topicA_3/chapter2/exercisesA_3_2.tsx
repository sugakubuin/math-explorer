import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_3_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>正規表現 <InlineMath math="r = (ab \mid b)^*" /> について、語 <InlineMath math="abb" />、<InlineMath math="bab" />、<InlineMath math="ba" />、<InlineMath math="aab" /> のそれぞれが <InlineMath math="L(r)" /> に属するか判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L(r)" /> は、<InlineMath math="ab" /> と <InlineMath math="b" /> を、いくつか並べてできる語の全体である（Definition 2.1-1）。</p>
                        <p>語 <InlineMath math="abb = ab \cdot b" /> と <InlineMath math="bab = b \cdot ab" /> は、<InlineMath math="L(r)" /> に属する。</p>
                        <p>語 <InlineMath math="ba" /> は、先頭の <InlineMath math="b" /> のあとに、<InlineMath math="a" /> が単独で残り、<InlineMath math="a" /> は <InlineMath math="ab" /> か <InlineMath math="b" /> の一部にならないので、属さない。語 <InlineMath math="aab" /> は、先頭の <InlineMath math="a" /> の直後が <InlineMath math="a" /> で、<InlineMath math="ab" /> の形にできないので、属さない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上の言語 <InlineMath math="L = \Sigma^*a" />（<InlineMath math="a" /> で終わる語の全体）について、語 <InlineMath math="u, v" /> が同値であるとは、すべての語 <InlineMath math="z" /> について、「<InlineMath math="uz \in L" /> と <InlineMath math="vz \in L" /> が同値」であることとする。<InlineMath math="\varepsilon" /> と <InlineMath math="b" /> が同値で、<InlineMath math="\varepsilon" /> と <InlineMath math="a" /> が同値でないことを示し、同値類の個数を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z = \varepsilon" /> のとき、<InlineMath math="\varepsilon \notin L" /> かつ <InlineMath math="b \notin L" /> である。<InlineMath math="z \ne \varepsilon" /> のとき、<InlineMath math="z" /> が <InlineMath math="a" /> で終わるかどうかだけで、<InlineMath math="z \in L" />、<InlineMath math="bz \in L" />、<InlineMath math="\varepsilon z \in L" /> が決まるので、これらは同値である。よって <InlineMath math="\varepsilon" /> と <InlineMath math="b" /> は同値である（Definition 2.3-2）。</p>
                        <p className="mt-4"><InlineMath math="z = \varepsilon" /> とすると、<InlineMath math="\varepsilon \cdot \varepsilon = \varepsilon \notin L" /> であるが、<InlineMath math="a \cdot \varepsilon = a \in L" /> である。よって <InlineMath math="\varepsilon" /> と <InlineMath math="a" /> は同値でない。</p>
                        <p className="mt-4">語は、<InlineMath math="a" /> で終わるものと、そうでないもの（空語を含む）に分かれる。同じ組の語は、上と同様に同値なので、同値類は 2 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="L_1, L_2" /> が正規言語ならば、差集合 <InlineMath math="L_1 \setminus L_2" /> も正規言語であることを、正規言語の閉包性から導け。</p>
                    <ExerciseSolution>
                        <p>差集合は、補集合を使って、<InlineMath math="L_1 \setminus L_2 = L_1 \cap \overline{L_2}" /> と書ける。正規言語は、補集合と共通部分で閉じているので（Theorem 2.4-1）、<InlineMath math="\overline{L_2}" /> は正規で、さらに <InlineMath math="L_1 \cap \overline{L_2}" /> も正規である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\Sigma = \{0, 1\}" /> 上で、1 の個数が奇数である語の全体を表す正規表現を 1 つ与え、語 <InlineMath math="0111" /> と <InlineMath math="0110" /> について、その正規表現との一致を確かめよ。</p>
                    <ExerciseSolution>
                        <p>次の正規表現が、条件をみたす。</p>
                        <BlockMath math="r = 0^*10^*\,(10^*10^*)^*" />
                        <p>最初の <InlineMath math="0^*10^*" /> が、1 をちょうど 1 個含み、続く <InlineMath math="10^*10^*" /> の各くり返しが、1 をちょうど 2 個含むので、<InlineMath math="r" /> が表す語の 1 の個数は、奇数である。逆に、1 の個数が奇数の語は、最初の 1 までと、そのあとを 2 個ずつ組にすることで、<InlineMath math="r" /> の形に書ける。</p>
                        <p className="mt-4">語 <InlineMath math="0111" /> は、<InlineMath math="0 \cdot 1 \cdot \varepsilon \cdot (1 \cdot \varepsilon \cdot 1 \cdot \varepsilon)" /> と分けられて、<InlineMath math="r" /> に一致する。1 が 3 個で、奇数である。語 <InlineMath math="0110" /> は、1 が 2 個で偶数なので、<InlineMath math="r" /> に一致しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>言語 <InlineMath math="L = \{a^nb^n \mid n \ge 0\}" /> が正規言語でないことを、ポンプの補題を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> が正規言語であると仮定し、ポンプの補題（Theorem 2.2-1）の定数を <InlineMath math="p" /> とする。語 <InlineMath math="w = a^pb^p \in L" /> をとる。<InlineMath math="|w| = 2p \ge p" /> なので、<InlineMath math="w = xyz" />、<InlineMath math="|xy| \le p" />、<InlineMath math="|y| \ge 1" /> で、すべての <InlineMath math="i \ge 0" /> について <InlineMath math="xy^iz \in L" /> となる分解がある。</p>
                        <p className="mt-4"><InlineMath math="|xy| \le p" /> なので、<InlineMath math="x, y" /> は、先頭の <InlineMath math="a^p" /> の部分に含まれ、<InlineMath math="y = a^k" />（<InlineMath math="k \ge 1" />）と書ける。<InlineMath math="i = 2" /> とすると、<InlineMath math="xy^2z = a^{p+k}b^p" /> で、<InlineMath math="a" /> の個数 <InlineMath math="p + k" /> が <InlineMath math="b" /> の個数 <InlineMath math="p" /> より多いので、<InlineMath math="L" /> に属さない。これは矛盾である。したがって、<InlineMath math="L" /> は正規言語でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上の DFA を、次のように定める。状態の集合は <InlineMath math="\{1, 2, 3, 4\}" />、初期状態は <InlineMath math="1" />、受理状態の集合は <InlineMath math="\{3, 4\}" /> で、遷移は次の表のとおりである。この DFA を最小化し、受理する言語を述べよ。</p>
                    <BlockMath math="\begin{array}{c|cc} \delta & a & b \\ \hline 1 & 2 & 3 \\ 2 & 1 & 4 \\ 3 & 3 & 3 \\ 4 & 4 & 3 \end{array}" />
                    <ExerciseSolution>
                        <p>まず、受理状態かどうかで分ける。<InlineMath math="\{1, 2\}" /> と <InlineMath math="\{3, 4\}" /> である（Proposition 2.3-2）。</p>
                        <p className="mt-4"><InlineMath math="\{1, 2\}" /> について、文字 <InlineMath math="a" /> では <InlineMath math="1 \to 2" />、<InlineMath math="2 \to 1" /> で、どちらも同じ組に移る。文字 <InlineMath math="b" /> では <InlineMath math="1 \to 3" />、<InlineMath math="2 \to 4" /> で、どちらも <InlineMath math="\{3, 4\}" /> に移る。<InlineMath math="\{3, 4\}" /> について、文字 <InlineMath math="a" /> では <InlineMath math="3 \to 3" />、<InlineMath math="4 \to 4" />、文字 <InlineMath math="b" /> では <InlineMath math="3 \to 3" />、<InlineMath math="4 \to 3" /> で、どれも <InlineMath math="\{3, 4\}" /> の中である。組はこれ以上分かれない。</p>
                        <p className="mt-4">最小 DFA は 2 状態 <InlineMath math="X = \{1, 2\}" />（初期状態）と <InlineMath math="Y = \{3, 4\}" />（受理状態）で、<InlineMath math="\delta(X, a) = X" />、<InlineMath math="\delta(X, b) = Y" />、<InlineMath math="\delta(Y, a) = \delta(Y, b) = Y" /> である。受理する言語は、<InlineMath math="b" /> を 1 個以上含む語の全体 <InlineMath math="\Sigma^*b\Sigma^*" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>準同型 <InlineMath math="h : \{a, b\}^* \to \{0, 1\}^*" /> を、<InlineMath math="h(a) = 01" />、<InlineMath math="h(b) = 1" /> で定める。次を求めよ。</p>
                    <p>(1) <InlineMath math="h(abba)" /></p>
                    <p>(2) 正規言語 <InlineMath math="L = (ab)^*" /> の像 <InlineMath math="h(L)" /> を表す正規表現</p>
                    <p>(3) <InlineMath math="h^{-1}(\{011\}) = \{w \mid h(w) = 011\}" /></p>
                    <ExerciseSolution>
                        <p>(1) 準同型は文字ごとの像をつなぐので、<InlineMath math="h(abba) = 01 \cdot 1 \cdot 1 \cdot 01 = 011101" /> である（Definition 2.4-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="h(ab) = 011" /> なので、<InlineMath math="h((ab)^*) = (011)^*" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="h(w) = 011" /> であるとする。<InlineMath math="h(w)" /> は 0 で始まるが、<InlineMath math="h(b) = 1" /> は 1 で始まるので、<InlineMath math="w" /> は <InlineMath math="a" /> で始まり、<InlineMath math="w = aw'" /> と書ける。<InlineMath math="h(a) = 01" /> を除いた残りは <InlineMath math="h(w') = 1" /> で、これをみたす語は <InlineMath math="w' = b" /> だけである。したがって <InlineMath math="h^{-1}(\{011\}) = \{ab\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>言語 <InlineMath math="L = \{a^{k^2} \mid k \ge 0\}" /> が正規言語でないことを、ポンプの補題を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> が正規言語であると仮定し、ポンプの補題（Theorem 2.2-1）の定数を <InlineMath math="p" /> とする。語 <InlineMath math="w = a^{p^2} \in L" /> をとると、<InlineMath math="|w| = p^2 \ge p" /> なので、<InlineMath math="w = xyz" />、<InlineMath math="|xy| \le p" />、<InlineMath math="|y| \ge 1" /> で、すべての <InlineMath math="i \ge 0" /> について <InlineMath math="xy^iz \in L" /> となる分解がある。</p>
                        <p className="mt-4"><InlineMath math="i = 2" /> とすると、<InlineMath math="|xy^2z| = p^2 + |y|" /> である。<InlineMath math="1 \le |y| \le |xy| \le p" /> なので、次の不等式が成り立つ。</p>
                        <BlockMath math="p^2 < p^2 + |y| \le p^2 + p < p^2 + 2p + 1 = (p+1)^2" />
                        <p>したがって、<InlineMath math="|xy^2z|" /> は、連続する 2 つの平方数 <InlineMath math="p^2" /> と <InlineMath math="(p+1)^2" /> の間にあり、平方数でない。よって <InlineMath math="xy^2z \notin L" /> となり、矛盾する。したがって <InlineMath math="L" /> は正規言語でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>言語 <InlineMath math="L = \{a^nb^n \mid n \ge 0\}" /> について、語 <InlineMath math="u, v" /> が同値であるとは、すべての語 <InlineMath math="z" /> について、「<InlineMath math="uz \in L" /> と <InlineMath math="vz \in L" /> が同値」であることとする。異なる <InlineMath math="i, j \ge 0" /> に対して、<InlineMath math="a^i" /> と <InlineMath math="a^j" /> が同値でないことを示し、それを用いて、<InlineMath math="L" /> が正規言語でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="i \ne j" /> とし、<InlineMath math="z = b^i" /> をとる。<InlineMath math="a^iz = a^ib^i \in L" /> であるが、<InlineMath math="a^jz = a^jb^i" /> は、<InlineMath math="a" /> と <InlineMath math="b" /> の個数が異なるので <InlineMath math="L" /> に属さない。したがって <InlineMath math="a^i" /> と <InlineMath math="a^j" /> は同値でない（Definition 2.3-2）。</p>
                        <p className="mt-4">よって、語 <InlineMath math="a^0, a^1, a^2, \ldots" /> は、どの 2 つも互いに同値でなく、同値類は無限個ある。ミヒル・ネローデの定理（Theorem 2.3-1）によれば、言語が正規であることと、同値類が有限個であることは同値である。したがって、<InlineMath math="L" /> は正規言語でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>正規言語 <InlineMath math="L" /> に対し、<InlineMath math="L" /> の語の接頭辞の全体 <InlineMath math="\mathrm{Pre}(L) = \{u \mid \text{ある } v \text{ について } uv \in L\}" /> も正規言語であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> を受理する DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> をとる。状態 <InlineMath math="q" /> が<b>生きている</b>とは、ある語 <InlineMath math="v" /> について <InlineMath math="\hat\delta(q, v) \in F" /> となることとし、生きている状態の集合を <InlineMath math="F'" /> とする。<InlineMath math="M' = (Q, \Sigma, \delta, q_0, F')" /> とおく。</p>
                        <p className="mt-4">語 <InlineMath math="u" /> に対して、次の同値が成り立つ。</p>
                        <BlockMath math="\begin{aligned} u \in L(M') &\iff \hat\delta(q_0, u) \in F' \\ &\iff \text{ある } v \text{ について } \hat\delta(\hat\delta(q_0, u), v) \in F \\ &\iff \text{ある } v \text{ について } \hat\delta(q_0, uv) \in F \\ &\iff u \in \mathrm{Pre}(L) \end{aligned}" />
                        <p>3 番目の同値では、拡張遷移関数の連接則（Proposition 1.2-1）を用いた。したがって、<InlineMath math="L(M') = \mathrm{Pre}(L)" /> であり、<InlineMath math="\mathrm{Pre}(L)" /> は DFA で受理されるので、正規言語である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
