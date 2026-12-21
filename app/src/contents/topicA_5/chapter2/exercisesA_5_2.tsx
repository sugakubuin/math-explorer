import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_5_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>独立同分布の 2 値の情報源が、確率 <InlineMath math="0.2" /> で 1 を出す。長さ <InlineMath math="n = 5" /> の系列 <InlineMath math="x^5 = (1, 0, 0, 0, 0)" /> の確率 <InlineMath math="p(x^5)" /> と、<InlineMath math="-\tfrac{1}{5} \log_2 p(x^5)" /> を求めよ。この値と、エントロピー <InlineMath math="H(X)" /> との差を求め、<InlineMath math="x^5" /> が、任意の <InlineMath math="\varepsilon > 0" /> について典型集合 <InlineMath math="A_\varepsilon^{(5)}" /> に入ることを確かめよ（Definition 2.1-1）。ただし、<InlineMath math="\log_2 5 \approx 2.3219" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p(x^5) = 0.2 \times 0.8^4 = 0.08192" /> である。<InlineMath math="0.2 = 1/5" />、<InlineMath math="0.8 = 4/5" /> なので、次が成り立つ。</p>
                        <BlockMath math="-\tfrac{1}{5} \log_2 p(x^5) = \tfrac{1}{5} \bigl( \log_2 5 + 4 (\log_2 5 - 2) \bigr) = \log_2 5 - \tfrac{8}{5} \approx 0.7219" />
                        <p>一方、<InlineMath math="H(X) = 0.2 \log_2 5 + 0.8 (\log_2 5 - 2) = \log_2 5 - 1.6 \approx 0.7219" /> である。2 つの値は等しく、差は 0 である。したがって、すべての <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="x^5 \in A_\varepsilon^{(5)}" /> である。系列の中の 1 の割合が、確率に等しいからである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>符号語の長さが、次の (1)、(2)、(3) である、0 と 1 の語頭符号が存在するか判定せよ。存在するものについては、1 つ具体的に構成せよ（Theorem 2.3-1）。</p>
                    <p>(1) <InlineMath math="1, 2, 3, 3" /></p>
                    <p>(2) <InlineMath math="1, 1, 2" /></p>
                    <p>(3) <InlineMath math="2, 2, 2" /></p>
                    <ExerciseSolution>
                        <p>存在するための必要十分条件は、<InlineMath math="\displaystyle \sum_i 2^{-\ell_i} \le 1" /> である。</p>
                        <p>(1) <InlineMath math="\tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{8} + \tfrac{1}{8} = 1 \le 1" /> なので存在する。たとえば、<InlineMath math="0,\ 10,\ 110,\ 111" /> である。</p>
                        <p>(2) <InlineMath math="\tfrac{1}{2} + \tfrac{1}{2} + \tfrac{1}{4} = 1.25 > 1" /> なので存在しない。</p>
                        <p>(3) <InlineMath math="3 \times \tfrac{1}{4} = 0.75 \le 1" /> なので存在する。たとえば、<InlineMath math="00,\ 01,\ 10" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>確率 <InlineMath math="0.35,\ 0.25,\ 0.2,\ 0.1,\ 0.1" /> の 5 記号に対するハフマン符号の、符号語の長さと期待符号長を求めよ。また、エントロピーとの大小を確かめよ。ただし、エントロピーは <InlineMath math="H \approx 2.159" /> ビットとしてよい（Definition 2.3-1）。</p>
                    <ExerciseSolution>
                        <p>確率の小さい 2 つを併合していく。<InlineMath math="0.1 + 0.1 = 0.2" /> を併合し、残り <InlineMath math="(0.35, 0.25, 0.2, 0.2)" /> から、<InlineMath math="0.2 + 0.2 = 0.4" /> を併合する。次に <InlineMath math="(0.4, 0.35, 0.25)" /> から <InlineMath math="0.35 + 0.25 = 0.6" /> を併合し、最後に <InlineMath math="0.6" /> と <InlineMath math="0.4" /> を併合する。</p>
                        <p>符号語の長さは、<InlineMath math="0.35, 0.25, 0.2" /> の記号が 2、<InlineMath math="0.1, 0.1" /> の記号が 3 である。期待符号長は、次のとおりである。</p>
                        <BlockMath math="L = 0.35 \cdot 2 + 0.25 \cdot 2 + 0.2 \cdot 2 + 0.1 \cdot 3 + 0.1 \cdot 3 = 2.2" />
                        <p><InlineMath math="H \approx 2.159 \le 2.2 < H + 1" /> で、ハフマン符号の期待符号長は、エントロピー以上で、エントロピー <InlineMath math="+ 1" /> 未満である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>確率 <InlineMath math="0.4,\ 0.3,\ 0.2,\ 0.1" /> の 4 記号に、シャノン符号 <InlineMath math="\ell(x) = \lceil -\log_2 p(x) \rceil" /> を作るとき、符号語の長さ、クラフトの和 <InlineMath math="\displaystyle \sum_x 2^{-\ell(x)}" />、期待符号長を求め、<InlineMath math="H(X) \le L < H(X) + 1" /> を確かめよ。ただし、<InlineMath math="H(X) \approx 1.846" /> ビットとしてよい（Corollary 2.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="-\log_2 0.4 \approx 1.32" />、<InlineMath math="-\log_2 0.3 \approx 1.74" />、<InlineMath math="-\log_2 0.2 \approx 2.32" />、<InlineMath math="-\log_2 0.1 \approx 3.32" /> なので、長さは <InlineMath math="2,\ 2,\ 3,\ 4" /> である。</p>
                        <p>クラフトの和は、<InlineMath math="\tfrac{1}{4} + \tfrac{1}{4} + \tfrac{1}{8} + \tfrac{1}{16} = 0.6875 \le 1" /> である。期待符号長は、次のとおりである。</p>
                        <BlockMath math="L = 0.4 \cdot 2 + 0.3 \cdot 2 + 0.2 \cdot 3 + 0.1 \cdot 4 = 2.4" />
                        <p><InlineMath math="1.846 \le 2.4 < 2.846" /> で、不等式が確かめられた。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>確率 <InlineMath math="0.1" /> で 1 が出る、独立同分布の 2 値の情報源を、長さ <InlineMath math="n = 100" /> のブロックごとに、固定長符号化する。典型集合 <InlineMath math="A_\varepsilon^{(n)}" /> の要素数が <InlineMath math="2^{n(H(X) + \varepsilon)}" /> 以下であることを使い、<InlineMath math="\varepsilon = 0.01" /> のとき、典型集合の全要素に符号語を割り当てるのに必要なビット数を求めよ。また、そのビット数が、ブロックの長さに占める割合を求めよ。ただし、<InlineMath math="H(X) \approx 0.469" /> とする（Theorem 2.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n (H(X) + \varepsilon) = 100 \times 0.479 = 47.9" /> なので、典型集合の要素数は <InlineMath math="2^{47.9}" /> 以下である。したがって、符号語の長さを 48 ビットにすれば、典型集合の全要素に別々の符号語を割り当てられる。</p>
                        <p>全系列は <InlineMath math="2^{100}" /> 通りで、100 ビットで表せる。48 ビットは、その <InlineMath math="48\%" /> である。典型でない系列には、誤りとして、1 つの符号語をあてる。典型でない確率は、<InlineMath math="n \to \infty" /> で 0 に近づくので、情報源は 1 記号あたり、約 <InlineMath math="H(X) + \varepsilon = 0.479" /> ビットまで圧縮できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>確率 <InlineMath math="0.9" /> で 0、確率 <InlineMath math="0.1" /> で 1 を出す、独立同分布の情報源を考える。1 記号ずつ符号化する場合のハフマン符号の、1 記号あたりの期待符号長を求めよ。次に、2 記号ずつ（確率 <InlineMath math="0.81,\ 0.09,\ 0.09,\ 0.01" />）符号化する場合のハフマン符号の、1 記号あたりの期待符号長を求めよ。ただし、<InlineMath math="H(X) \approx 0.469" /> とする（Proposition 2.3-1）。</p>
                    <ExerciseSolution>
                        <p>1 記号ずつ符号化すると、2 つの記号に 1 ビットずつ割り当てるしかないので、期待符号長は 1 である。</p>
                        <p>2 記号ずつの場合、<InlineMath math="0.01 + 0.09 = 0.10" /> を併合し、<InlineMath math="0.09 + 0.10 = 0.19" /> を併合し、最後に <InlineMath math="0.81 + 0.19" /> を併合する。符号語の長さは、<InlineMath math="0.81" /> の記号が 1、<InlineMath math="0.09" /> の記号の片方が 2、もう一方が 3、<InlineMath math="0.01" /> の記号が 3 である。期待符号長は、次のとおりである。</p>
                        <BlockMath math="0.81 \cdot 1 + 0.09 \cdot 2 + 0.09 \cdot 3 + 0.01 \cdot 3 = 1.29" />
                        <p>1 記号あたりでは <InlineMath math="1.29/2 = 0.645" /> で、1 より小さい。これは <InlineMath math="H(X) = 0.469 \le 0.645 < H(X) + \tfrac{1}{2}" /> を満たす。ブロックを長くするほど、エントロピーに近づく。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>記号 a、b を、確率 <InlineMath math="p(\mathrm{a}) = 3/4" />、<InlineMath math="p(\mathrm{b}) = 1/4" /> で出す独立同分布の情報源がある。区間 <InlineMath math="[0, 1)" /> を、先頭から a の区間 <InlineMath math="[0, 3/4)" />、b の区間 <InlineMath math="[3/4, 1)" /> に分け、各区間を次の記号について、同じ比で分けていく算術符号を考える。系列 ab に対応する区間を求め、その区間に含まれる最短に近い 2 進小数を使って、符号語を求めよ。符号語の長さは <InlineMath math="\lceil -\log_2 p(x^n) \rceil + 1" /> に等しいことも確かめよ（Definition 2.4-1）。</p>
                    <ExerciseSolution>
                        <p>最初の記号 a で <InlineMath math="[0, 3/4)" /> に絞られる。次の記号 b は、この区間の上側 <InlineMath math="1/4" /> なので、区間は <InlineMath math="[9/16, 3/4)" />（長さ <InlineMath math="3/16 = p(\mathrm{ab})" />）である。</p>
                        <p>符号語の長さは、<InlineMath math="\lceil -\log_2 (3/16) \rceil + 1 = \lceil 2.415 \rceil + 1 = 4" /> である。区間の中点 <InlineMath math="21/32 = 0.65625" /> を、4 ビットに切り捨てると、<InlineMath math="0.1010_2 = 10/16 = 0.625" /> である。</p>
                        <p>符号語 1010 が表す区間は <InlineMath math="[10/16, 11/16)" /> で、これは <InlineMath math="[9/16, 3/4)" /> に含まれる（<InlineMath math="9/16 \le 10/16" />、<InlineMath math="11/16 \le 12/16" />）。したがって、符号語は 1010 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>確率質量関数 <InlineMath math="p" /> の情報源に対して、別の確率質量関数 <InlineMath math="q" />（<InlineMath math="q(x) > 0" />）に合わせて設計した符号、すなわち長さが <InlineMath math="\ell(x) = \lceil -\log q(x) \rceil" /> の語頭符号を使うとする。その期待符号長 <InlineMath math="\displaystyle L = \sum_x p(x) \ell(x)" /> が、次を満たすことを証明せよ。ただし、長さが <InlineMath math="\ell_1, \ldots, \ell_m" /> で、<InlineMath math="\displaystyle \sum_i 2^{-\ell_i} \le 1" /> を満たす語頭符号が存在すること、および <InlineMath math="D(p \,\|\, q) \ge 0" /> を使ってよい（Theorem 2.3-1）。</p>
                    <BlockMath math="H(p) + D(p \,\|\, q) \le L < H(p) + D(p \,\|\, q) + 1" />
                    <ExerciseSolution>
                        <p>まず、符号が存在することを確かめる。<InlineMath math="2^{-\ell(x)} \le 2^{\log q(x)} = q(x)" /> なので、<InlineMath math="\displaystyle \sum_x 2^{-\ell(x)} \le \sum_x q(x) = 1" /> で、Theorem 2.3-1 により、語頭符号が存在する。</p>
                        <p><InlineMath math="-\log q(x) \le \ell(x) < -\log q(x) + 1" /> の各辺に <InlineMath math="p(x)" /> をかけて、<InlineMath math="x" /> について足す。<InlineMath math="p(x) = 0" /> の項は 0 なので、そのまま扱える。</p>
                        <BlockMath math="-\sum_x p(x) \log q(x) \le L < -\sum_x p(x) \log q(x) + 1" />
                        <p>ここで、<InlineMath math="\displaystyle -\sum_x p(x) \log q(x) = \sum_x p(x) \log \tfrac{p(x)}{q(x)} - \sum_x p(x) \log p(x) = D(p \,\|\, q) + H(p)" /> なので、求める不等式を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>独立同分布の情報源 <InlineMath math="X_1, X_2, \ldots" />（エントロピー <InlineMath math="H = H(X)" />）と、<InlineMath math="\varepsilon > 0" /> について、典型集合 <InlineMath math="A_\varepsilon^{(n)}" /> の要素数が、次を満たすことを証明せよ。ただし、<InlineMath math="n \to \infty" /> のとき <InlineMath math="P(X^n \in A_\varepsilon^{(n)}) \to 1" /> となること、および、典型系列 <InlineMath math="x^n" /> について <InlineMath math="2^{-n(H + \varepsilon)} \le p(x^n) \le 2^{-n(H - \varepsilon)}" /> が成り立つことを使ってよい（Theorem 2.1-2）。</p>
                    <p>(1) すべての <InlineMath math="n" /> について、<InlineMath math="|A_\varepsilon^{(n)}| \le 2^{n(H + \varepsilon)}" /></p>
                    <p>(2) 十分大きなすべての <InlineMath math="n" /> について、<InlineMath math="|A_\varepsilon^{(n)}| \ge (1 - \varepsilon)\, 2^{n(H - \varepsilon)}" /></p>
                    <ExerciseSolution>
                        <p>(1) 確率の総和は 1 以下なので、<InlineMath math="\displaystyle 1 \ge \sum_{x^n \in A_\varepsilon^{(n)}} p(x^n) \ge |A_\varepsilon^{(n)}| \cdot 2^{-n(H + \varepsilon)}" /> である。したがって、<InlineMath math="|A_\varepsilon^{(n)}| \le 2^{n(H + \varepsilon)}" /> を得る。</p>
                        <p>(2) <InlineMath math="P(X^n \in A_\varepsilon^{(n)}) \to 1" /> なので、十分大きなすべての <InlineMath math="n" /> について、<InlineMath math="P(X^n \in A_\varepsilon^{(n)}) \ge 1 - \varepsilon" /> である。一方、典型集合の上で <InlineMath math="p(x^n) \le 2^{-n(H - \varepsilon)}" /> なので、次が成り立つ。</p>
                        <BlockMath math="1 - \varepsilon \le \sum_{x^n \in A_\varepsilon^{(n)}} p(x^n) \le |A_\varepsilon^{(n)}| \cdot 2^{-n(H - \varepsilon)}" />
                        <p>したがって、<InlineMath math="|A_\varepsilon^{(n)}| \ge (1 - \varepsilon)\, 2^{n(H - \varepsilon)}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>符号アルファベットが <InlineMath math="D" /> 個の記号（<InlineMath math="D \ge 2" />）の語頭符号で、符号語の長さが <InlineMath math="\ell_1, \ldots, \ell_m" /> であるものについて、次の不等式が成り立つことを証明せよ（クラフトの不等式の <InlineMath math="D" /> 進版、Theorem 2.3-1）。</p>
                    <BlockMath math="\sum_{i=1}^{m} D^{-\ell_i} \le 1" />
                    <ExerciseSolution>
                        <p>最大の長さを <InlineMath math="\ell_{\max}" /> とする。長さ <InlineMath math="\ell_i" /> の符号語 <InlineMath math="w_i" /> を、先頭とする長さ <InlineMath math="\ell_{\max}" /> の記号列は、後ろの <InlineMath math="\ell_{\max} - \ell_i" /> 個の記号が自由なので、ちょうど <InlineMath math="D^{\ell_{\max} - \ell_i}" /> 個ある。</p>
                        <p>語頭符号では、どの符号語も他の符号語の先頭部分にならない。したがって、異なる <InlineMath math="i, j" /> について、<InlineMath math="w_i" /> を先頭とする長さ <InlineMath math="\ell_{\max}" /> の記号列の集合と、<InlineMath math="w_j" /> を先頭とする集合は、共通部分をもたない（共通の記号列があれば、短い方の符号語が長い方の先頭部分になるからである）。</p>
                        <p>長さ <InlineMath math="\ell_{\max}" /> の記号列は全部で <InlineMath math="D^{\ell_{\max}}" /> 個なので、次が成り立つ。</p>
                        <BlockMath math="\sum_{i=1}^{m} D^{\ell_{\max} - \ell_i} \le D^{\ell_{\max}}" />
                        <p>両辺を <InlineMath math="D^{\ell_{\max}}" /> で割ると、求める不等式を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
