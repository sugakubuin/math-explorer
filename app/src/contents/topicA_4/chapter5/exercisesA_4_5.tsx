import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_4_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>3 入力の回路 <InlineMath math="C(x_1, x_2, x_3) = (x_1 \land x_2) \lor \lnot x_3" /> の、<InlineMath math="\land, \lor, \lnot" /> の各ゲートを 1 個と数えたときのサイズと深さを求めよ。また、入力 <InlineMath math="(0, 1, 1)" /> と <InlineMath math="(1, 1, 0)" /> での出力を求めよ（Definition 5.1-1）。</p>
                    <ExerciseSolution>
                        <p>ゲートは、<InlineMath math="x_1 \land x_2" />、<InlineMath math="\lnot x_3" />、最後の <InlineMath math="\lor" /> の 3 個なので、サイズは 3 である。入力から出力への最長の経路は、<InlineMath math="x_1 \to \land \to \lor" />（ゲート 2 個）なので、深さは 2 である。</p>
                        <p><InlineMath math="(0, 1, 1)" /> では、<InlineMath math="0 \land 1 = 0" />、<InlineMath math="\lnot 1 = 0" /> で、<InlineMath math="0 \lor 0 = 0" /> なので、出力は 0 である。<InlineMath math="(1, 1, 0)" /> では、<InlineMath math="1 \land 1 = 1" /> なので、<InlineMath math="1 \lor 1 = 1" /> で、出力は 1 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>シャノンの定理（Theorem 5.1-1）を <InlineMath math="n = 9" /> に適用する。サイズ <InlineMath math="2^n/(4n)" /> 以下の回路で計算できる関数の個数の上界を求めよ。ただし、<InlineMath math="n" /> ビットのブール関数は、全部で <InlineMath math="2^{2^n}" /> 個ある。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 9" /> では、<InlineMath math="2^9/(4 \cdot 9) = 512/36 \approx 14.2" /> なので、サイズ 14 以下の回路を考える。ブール関数の総数は <InlineMath math="2^{2^9} = 2^{512}" /> で、定理により、そのうち計算できるものの割合は <InlineMath math="2^{-2^{8}} = 2^{-256}" /> 以下である。したがって、個数の上界は次のとおりである。</p>
                        <BlockMath math="2^{512} \times 2^{-256} = 2^{256}" />
                        <p>全体の <InlineMath math="2^{512}" /> 個に比べて、ごくわずかで、ほとんどの関数は、サイズ 14 を超える回路を必要とする。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>誤り確率 <InlineMath math="1/3" /> 以下の確率的機械を、独立にくり返して多数決をとると、誤り確率は <InlineMath math="(0.95)^m" /> 以下になる（Lemma 5.3-1）。誤り確率を <InlineMath math="2^{-10}" /> 以下にするには、何回くり返せば足りるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(0.95)^m \le 2^{-10}" /> となる最小の整数 <InlineMath math="m" /> を求める。両辺の自然対数をとり、<InlineMath math="m \ln 0.95 \le -10 \ln 2" /> から、次を得る（<InlineMath math="\ln 0.95 < 0" /> なので不等号が反転する）。</p>
                        <BlockMath math="m \ge \frac{10 \ln 2}{-\ln 0.95} = \frac{6.931}{0.05129} \approx 135.1" />
                        <p>よって、<InlineMath math="m = 136" /> 回で足りる（<InlineMath math="m = 135" /> では <InlineMath math="(0.95)^{135} \approx 9.85 \times 10^{-4} > 2^{-10} \approx 9.77 \times 10^{-4}" /> で、足りない）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="p = 5" /> とし、<InlineMath math="a, b \in \mathbb{F}_5" /> を独立に一様に選んで、<InlineMath math="X_i = ai + b" />（<InlineMath math="i = 0, 1, \ldots, 4" />）とおく。<InlineMath math="(X_1, X_2)" /> が、<InlineMath math="\mathbb{F}_5^2" /> の 25 通りの値をそれぞれちょうど 1 回ずつとることを示し、<InlineMath math="X_1, X_2" /> が独立で、それぞれ一様であることを結論せよ（Proposition 5.4-3）。</p>
                    <ExerciseSolution>
                        <p>値の組 <InlineMath math="(c_1, c_2) \in \mathbb{F}_5^2" /> を任意にとる。<InlineMath math="X_1 = a + b = c_1" /> と <InlineMath math="X_2 = 2a + b = c_2" /> を、<InlineMath math="(a, b)" /> について解くと、辺々を引いて <InlineMath math="a = c_2 - c_1" />、<InlineMath math="b = c_1 - a = 2c_1 - c_2" /> がただ 1 つ決まる（<InlineMath math="\mathbb{F}_5" /> は体で、<InlineMath math="2 - 1 = 1" /> は可逆）。したがって、25 通りの <InlineMath math="(a, b)" /> と、25 通りの <InlineMath math="(c_1, c_2)" /> が 1 対 1 に対応し、各組をとる確率は <InlineMath math="1/25" /> である。</p>
                        <p><InlineMath math="\Pr[X_1 = c_1] = \displaystyle\sum_{c_2} 1/25 = 5/25 = 1/5" /> で、同様に <InlineMath math="\Pr[X_2 = c_2] = 1/5" /> であり、<InlineMath math="\Pr[X_1 = c_1, X_2 = c_2] = 1/25 = \Pr[X_1 = c_1]\Pr[X_2 = c_2]" /> である。よって、<InlineMath math="X_1, X_2" /> は独立で、それぞれ一様である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>3 頂点 <InlineMath math="1, 2, 3" /> の完全グラフ（辺は 3 本）で、各頂点を側 0 か側 1 に入れて、両端が異なる側にある辺（切られる辺）の個数を最大にしたい。ランダムな割り当ての期待値を求め、条件付き期待値の方法（Proposition 5.4-2）で、頂点 1、2、3 の順に側を決めて、期待値以上の切断を求めよ。</p>
                    <ExerciseSolution>
                        <p>各頂点を独立に確率 <InlineMath math="1/2" /> で側 0 か側 1 に入れると、各辺が切られる確率は <InlineMath math="1/2" /> で、期待値は <InlineMath math="3 \times 1/2 = 3/2" /> である。</p>
                        <p>頂点 1 を側 0 に置く（対称性から、どちらでも期待値は変わらない）。次に頂点 2 を決める。側 0 に置くと、辺 <InlineMath math="\{1, 2\}" /> は切られず（0）、残りの 2 辺（頂点 3 が未定）の期待値は <InlineMath math="1/2 + 1/2 = 1" /> で、条件付き期待値は <InlineMath math="0 + 1 = 1" /> である。側 1 に置くと、辺 <InlineMath math="\{1, 2\}" /> が切られ（1）、残りの期待値が 1 で、条件付き期待値は <InlineMath math="1 + 1 = 2" /> である。大きい方の側 1 を選ぶ。</p>
                        <p>頂点 3 は、辺 <InlineMath math="\{1, 3\}" /> と <InlineMath math="\{2, 3\}" /> に関わる。頂点 1 は側 0、頂点 2 は側 1 なので、頂点 3 をどちらに置いても、ちょうど 1 本が切られる。合計 <InlineMath math="1 + 1 = 2" /> で、期待値 <InlineMath math="3/2" /> 以上である。たとえば頂点 3 を側 0 に置く。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>自然数の任意の集合 <InlineMath math="S \subseteq \mathbb{N}" /> について、言語 <InlineMath math="L_S = \{1^n \mid n \in S\}" /> が P/poly に属することを示せ。また、<InlineMath math="S" /> を決定不能な集合にとれば、P/poly が決定不能な言語を含むことを結論せよ（Definition 5.1-2）。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="n" /> について、入力 <InlineMath math="x \in \{0, 1\}^n" /> を受け取る回路 <InlineMath math="C_n" /> を次のように作る。<InlineMath math="n \in S" /> のとき、<InlineMath math="C_n" /> は <InlineMath math="x_1 \land x_2 \land \cdots \land x_n" /> を計算する（<InlineMath math="x = 1^n" /> のときだけ 1）。<InlineMath math="n \notin S" /> のとき、<InlineMath math="C_n" /> は、常に 0 を出力する（たとえば <InlineMath math="x_1 \land \lnot x_1" />）。どちらも、サイズ <InlineMath math="O(n)" /> である。</p>
                        <p><InlineMath math="C_n(x) = 1 \Leftrightarrow x = 1^n \land n \in S" /> なので、回路族 <InlineMath math="\{C_n\}" /> は <InlineMath math="L_S" /> を判定し、サイズは多項式である。したがって、<InlineMath math="L_S \in P/\mathrm{poly}" /> である。</p>
                        <p>回路族は、各 <InlineMath math="n" /> について独立に与えられ、<InlineMath math="n \mapsto C_n" /> が計算できる必要がない。<InlineMath math="S" /> が決定不能なら、<InlineMath math="L_S" /> も決定不能（<InlineMath math="n \in S" /> かどうかは、<InlineMath math="1^n \in L_S" /> かどうかと同じ）だが、上のとおり P/poly に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>言語 <InlineMath math="L \in \mathrm{RP}" /> の確率的機械 <InlineMath math="M" /> は、<InlineMath math="x \in L" /> のとき確率 <InlineMath math="2/3" /> 以上で受理し、<InlineMath math="x \notin L" /> のとき確率 0 で受理する。<InlineMath math="M" /> を独立に <InlineMath math="k" /> 回実行し、1 回でも受理したら受理する機械の誤り確率を式で表せ。誤り確率を <InlineMath math="10^{-6}" /> 以下にする最小の <InlineMath math="k" /> を求めよ（Definition 5.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \notin L" /> のとき、どの実行も確率 0 で受理するので、新しい機械も受理しない。<InlineMath math="x \in L" /> のとき、新しい機械が誤る（拒否する）のは、<InlineMath math="k" /> 回すべてで拒否するときで、実行は独立なので、確率は <InlineMath math="(1 - 2/3)^k = 3^{-k}" /> 以下である。</p>
                        <p><InlineMath math="3^{-k} \le 10^{-6}" /> を解く。<InlineMath math="3^{12} = 531441 < 10^6" />（誤り確率 <InlineMath math="\approx 1.9 \times 10^{-6}" />）で、<InlineMath math="3^{13} = 1594323 > 10^6" /> である。よって <InlineMath math="k = 13" /> が最小で、誤り確率は <InlineMath math="3^{-13} \approx 6.3 \times 10^{-7}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="\mathrm{RP} \subseteq P/\mathrm{poly}" /> であることを証明せよ（Theorem 5.3-2 と同じ考え方）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L \in \mathrm{RP}" /> の確率的機械 <InlineMath math="M(x, r)" />（<InlineMath math="r \in \{0, 1\}^{p(n)}" />）をとる。<InlineMath math="x \notin L" /> なら、<InlineMath math="M" /> はどの <InlineMath math="r" /> でも拒否し、<InlineMath math="x \in L" /> なら、<InlineMath math="r" /> の割合 <InlineMath math="2/3" /> 以上で受理する。</p>
                        <p>機械 <InlineMath math="M'" /> を、「<InlineMath math="n" /> 個の乱数 <InlineMath math="r_1, \ldots, r_n \in \{0, 1\}^{p(n)}" /> を受け取り、<InlineMath math="M(x, r_i)" /> のどれか 1 つでも受理すれば受理する」と定める。<InlineMath math="x \notin L" /> なら、<InlineMath math="M'" /> は常に拒否する。<InlineMath math="x \in L" /> なら、<InlineMath math="M'" /> が拒否する <InlineMath math="(r_1, \ldots, r_n)" /> の割合は、独立性により <InlineMath math="(1/3)^n" /> 以下である。</p>
                        <p className="mt-2">長さ <InlineMath math="n" /> の入力は <InlineMath math="2^n" /> 個ある。乱数列 <InlineMath math="\rho = (r_1, \ldots, r_n)" /> を一様に選んだとき、ある <InlineMath math="x \in L \cap \{0, 1\}^n" /> で、<InlineMath math="M'(x, \rho)" /> が拒否する確率は、合併上界により、次のとおりである。</p>
                        <BlockMath math="\le 2^n \cdot 3^{-n} = (2/3)^n < 1" />
                        <p>したがって、長さ <InlineMath math="n" /> のすべての <InlineMath math="x \in L" /> について、<InlineMath math="M'(x, \rho_n)" /> が受理する乱数列 <InlineMath math="\rho_n" /> が存在する。<InlineMath math="x \notin L" /> では、どんな <InlineMath math="\rho_n" /> でも拒否する。そこで、<InlineMath math="\rho_n" /> を定数として回路に埋め込み、<InlineMath math="M'(\cdot, \rho_n)" /> の決定的な多項式時間の計算を、多項式サイズの回路で実現する（Theorem 5.1-2）。この回路 <InlineMath math="C_n" /> は、長さ <InlineMath math="n" /> のすべての入力で <InlineMath math="L" /> を正しく判定するので、<InlineMath math="L \in P/\mathrm{poly}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>確率変数 <InlineMath math="X_1, \ldots, X_N" /> は、値が 0 か 1 で、<InlineMath math="\Pr[X_i = 1] = 1/2" /> であり、対ごとに独立であるとする（Definition 5.4-2）。<InlineMath math="Y = \displaystyle\sum_{i=1}^N X_i" /> とおくとき、<InlineMath math="\Pr\bigl[\,|Y - N/2| \ge N/4\,\bigr] \le 4/N" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{E}[X_i] = 1/2" /> なので、<InlineMath math="\mathrm{E}[Y] = N/2" /> である。<InlineMath math="Z_i = X_i - 1/2" /> とおくと、<InlineMath math="\mathrm{E}[Z_i] = 0" />、<InlineMath math="Z_i^2 = 1/4" /> であり、<InlineMath math="Y - N/2 = \sum Z_i" /> である。</p>
                        <BlockMath math="\mathrm{E}\bigl[(Y - N/2)^2\bigr] = \sum_{i} \mathrm{E}[Z_i^2] + \sum_{i \ne j} \mathrm{E}[Z_i Z_j]" />
                        <p>対ごとの独立性から、<InlineMath math="i \ne j" /> について <InlineMath math="\mathrm{E}[Z_i Z_j] = \mathrm{E}[Z_i]\,\mathrm{E}[Z_j] = 0" /> である。よって <InlineMath math="\mathrm{E}[(Y - N/2)^2] = N \cdot 1/4 = N/4" /> となる。</p>
                        <p className="mt-2">事象 <InlineMath math="|Y - N/2| \ge N/4" /> の上では <InlineMath math="(Y - N/2)^2 \ge N^2/16" /> なので、事象の指示関数は <InlineMath math="(Y - N/2)^2 / (N^2/16)" /> 以下である。両辺の期待値をとって、次を得る（マルコフの不等式の形）。</p>
                        <BlockMath math="\Pr\bigl[\,|Y - N/2| \ge N/4\,\bigr] \le \frac{N/4}{N^2/16} = \frac{4}{N}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>辺が <InlineMath math="m" /> 本のグラフには、少なくとも <InlineMath math="m/2" /> 本の辺が切られるような、頂点の 2 つの側への割り当てが存在することを、期待値の議論で証明せよ（Proposition 5.4-2 の前提となる事実）。</p>
                    <ExerciseSolution>
                        <p>各頂点を独立に、確率 <InlineMath math="1/2" /> で側 0 か側 1 に入れる。辺 <InlineMath math="\{u, v\}" /> が切られるのは、<InlineMath math="u, v" /> が異なる側に入るときで、4 通りの組合せのうち 2 通りなので、確率 <InlineMath math="1/2" /> である。辺 <InlineMath math="e" /> が切られるとき 1、そうでないとき 0 の確率変数を <InlineMath math="Z_e" /> とすると、切られる辺の個数は <InlineMath math="Z = \displaystyle\sum_e Z_e" /> で、期待値の線形性により、次が成り立つ。</p>
                        <BlockMath math="\mathrm{E}[Z] = \sum_{e} \mathrm{E}[Z_e] = \frac{m}{2}" />
                        <p className="mt-2">すべての割り当てで <InlineMath math="Z < m/2" /> であると仮定すると、<InlineMath math="Z" /> の期待値（各割り当ての値の平均）も <InlineMath math="m/2" /> 未満となり、<InlineMath math="\mathrm{E}[Z] = m/2" /> に矛盾する。したがって、<InlineMath math="Z \ge m/2" /> となる割り当てが存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
