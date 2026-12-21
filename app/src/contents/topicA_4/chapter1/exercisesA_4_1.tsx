import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_4_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="f(n) = 3n^2 + 5n + 2" /> について、<InlineMath math="f(n) = O(n^2)" /> であることを、定数を具体的に挙げて示せ。また、<InlineMath math="f(n) = O(n^3)" /> であり、<InlineMath math="f(n) = o(n^2)" /> でないことを示せ（Definition 1.1-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \ge 1" /> のとき <InlineMath math="n \le n^2" />、<InlineMath math="1 \le n^2" /> なので、次が成り立つ。</p>
                        <BlockMath math="3n^2 + 5n + 2 \le 3n^2 + 5n^2 + 2n^2 = 10\, n^2" />
                        <p>したがって、<InlineMath math="c = 10" />、<InlineMath math="n_0 = 1" /> ととれて、<InlineMath math="f(n) = O(n^2)" /> である。<InlineMath math="n^2 \le n^3" /> なので、<InlineMath math="f(n) \le 10 n^3" /> となり、<InlineMath math="f(n) = O(n^3)" /> である。</p>
                        <p className="mt-2"><InlineMath math="f(n) = o(n^2)" /> とは、<InlineMath math="\displaystyle\lim_{n \to \infty} f(n)/n^2 = 0" /> となることである。ところが、<InlineMath math="f(n)/n^2 = 3 + 5/n + 2/n^2 \to 3 \ne 0" /> なので、<InlineMath math="f(n) = o(n^2)" /> ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>頂点 <InlineMath math="1, 2, 3, 4" />、辺 <InlineMath math="\{1,2\}, \{1,3\}, \{1,4\}, \{2,3\}, \{3,4\}" /> のグラフ <InlineMath math="G" /> について、ハミルトン経路問題の検証者に、証明書 <InlineMath math="(1, 2, 3, 4)" /> と <InlineMath math="(1, 2, 4, 3)" /> を与える。それぞれ受理されるか判定せよ（Definition 1.2-2）。</p>
                    <ExerciseSolution>
                        <p>検証者は、証明書が頂点の並べ替え（各頂点がちょうど 1 回）であることと、隣り合う頂点が辺で結ばれていることを確かめる。</p>
                        <p>証明書 <InlineMath math="(1, 2, 3, 4)" /> は、並べ替えであり、<InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}" /> がすべて <InlineMath math="G" /> の辺なので、受理される。</p>
                        <p>証明書 <InlineMath math="(1, 2, 4, 3)" /> は、並べ替えであるが、<InlineMath math="\{2, 4\}" /> が <InlineMath math="G" /> の辺でないので、拒否される。なお、拒否されても、<InlineMath math="G" /> にハミルトン経路がないとは限らない（実際、前者の経路がある）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>頂点 <InlineMath math="1, 2, 3, 4" />、辺 <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}" /> のグラフ <InlineMath math="G" /> と、整数 <InlineMath math="k = 2" /> の組 <InlineMath math="(G, 2)" /> を、独立集合問題の入力とみなす。補グラフを使う還元（Example 1.3-1）で、クリーク問題の入力に変換し、両者の答えが一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>補グラフ <InlineMath math="\overline{G}" /> は、<InlineMath math="G" /> にない辺をすべて加えたもので、辺は <InlineMath math="\{1,3\}, \{1,4\}, \{2,4\}" /> である。還元 <InlineMath math="f" /> は <InlineMath math="f(G, 2) = (\overline{G}, 2)" /> である。</p>
                        <p><InlineMath math="G" /> では、<InlineMath math="\{1, 3\}" /> が独立集合（<InlineMath math="\{1,3\}" /> は <InlineMath math="G" /> の辺でない）なので、<InlineMath math="(G, 2)" /> の答えは「はい」である。<InlineMath math="\overline{G}" /> では、<InlineMath math="\{1, 3\}" /> が辺なので、大きさ 2 のクリークで、<InlineMath math="(\overline{G}, 2)" /> の答えも「はい」である。</p>
                        <p><InlineMath math="k = 3" /> でも確かめる。<InlineMath math="G" /> の 3 頂点の組 <InlineMath math="\{1,2,3\}, \{1,2,4\}, \{1,3,4\}, \{2,3,4\}" /> は、それぞれ辺 <InlineMath math="\{1,2\}" />、<InlineMath math="\{1,2\}" />、<InlineMath math="\{3,4\}" />、<InlineMath math="\{2,3\}" /> を含むので、独立集合ではない。<InlineMath math="\overline{G}" /> の辺は 3 本しかなく、大きさ 3 のクリークは、3 頂点の間の 3 本の辺すべてからなる。辺 <InlineMath math="\{1,3\}, \{1,4\}, \{2,4\}" /> は 4 頂点にまたがっていて、3 頂点の間に収まらないので、三角形はない。よって、<InlineMath math="(G, 3)" /> と <InlineMath math="(\overline{G}, 3)" /> の答えは、ともに「いいえ」である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>論理式 <InlineMath math="\varphi = (x \lor y) \land (\lnot x \lor z) \land (\lnot y \lor \lnot z)" /> について、割り当て <InlineMath math="(x, y, z) = (1, 0, 1)" /> と <InlineMath math="(0, 1, 1)" /> が <InlineMath math="\varphi" /> を充たすか調べよ。また、SAT の証明書として割り当てを使うと、検証にかかる時間が、入力の長さの多項式であることを説明せよ（Proposition 1.4-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(1, 0, 1)" /> では、第 1 節 <InlineMath math="x \lor y" /> は <InlineMath math="x = 1" /> で真、第 2 節 <InlineMath math="\lnot x \lor z" /> は <InlineMath math="z = 1" /> で真、第 3 節 <InlineMath math="\lnot y \lor \lnot z" /> は <InlineMath math="y = 0" /> で真である。すべての節が真なので、<InlineMath math="\varphi" /> を充たす。</p>
                        <p><InlineMath math="(0, 1, 1)" /> では、第 3 節が <InlineMath math="\lnot y = 0" />、<InlineMath math="\lnot z = 0" /> で偽なので、充たさない。</p>
                        <p>証明書は、変数ごとに 1 ビットの割り当てで、長さは変数の個数以下である。検証は、論理式を 1 回走査して、各リテラルの値を割り当てから読み、節ごとの論理和と、全体の論理積を計算するだけで、論理式の長さ <InlineMath math="n" /> の多項式時間（多テープ機械なら <InlineMath math="O(n)" />、1 テープ機械でも <InlineMath math="O(n^2)" />）で終わる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="L_1, L_2 \in P" /> ならば、<InlineMath math="L_1 \cap L_2 \in P" /> かつ <InlineMath math="\overline{L_1} \in P" /> であることを証明せよ（Proposition 1.1-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_i" /> を、時間 <InlineMath math="n^{a_i}" /> 以下で判定する、停止する決定性多テープ機械 <InlineMath math="M_i" /> をとる（<InlineMath math="a_i" /> は定数）。</p>
                        <p>(共通部分) 入力を別のテープに写し、<InlineMath math="M_1" /> を実行して、拒否なら拒否する。受理なら、写しておいた入力に対して <InlineMath math="M_2" /> を実行して、その結果を出力する。<InlineMath math="x \in L_1 \cap L_2" /> と、この機械が受理することは同値である。時間は、写しに <InlineMath math="O(n)" />、<InlineMath math="M_1, M_2" /> の実行に <InlineMath math="n^{a_1} + n^{a_2}" /> で、多項式である。</p>
                        <p className="mt-2">(補集合) <InlineMath math="M_1" /> の受理と拒否を入れ替えた機械は、<InlineMath math="M_1" /> と同じ時間で停止し、<InlineMath math="x \notin L_1" /> のときだけ受理する。よって <InlineMath math="\overline{L_1} \in P" /> である。多テープ機械の時間が多項式なら、1 テープ機械でも多項式時間で判定できる（Theorem 1.1-1）ので、P の定義の機械のモデルによらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>言語 <InlineMath math="L \in \mathrm{NP}" /> の検証者 <InlineMath math="V" /> は、長さ <InlineMath math="n" /> の入力に対して、長さ <InlineMath math="n^2" /> 以下の証明書を受け取り、時間 <InlineMath math="n^3" /> 以下で動く。長さ <InlineMath math="n^2" /> 以下の証明書をすべて試して <InlineMath math="L" /> を判定する決定性アルゴリズムの時間を、<InlineMath math="n" /> の式で上から評価せよ。<InlineMath math="n = 10" /> では、1 秒に <InlineMath math="10^9" /> ステップできる計算機で、およそ何年かかるか（Proposition 1.2-1）。</p>
                    <ExerciseSolution>
                        <p>長さ <InlineMath math="k" /> の証明書は <InlineMath math="2^k" /> 個あるので、長さ <InlineMath math="n^2" /> 以下の証明書の個数は <InlineMath math="\displaystyle\sum_{k=0}^{n^2} 2^k = 2^{n^2+1} - 1 < 2^{n^2+1}" /> である。それぞれに <InlineMath math="V" /> を時間 <InlineMath math="n^3" /> 以下で実行するので、全体の時間は次のとおりである。</p>
                        <BlockMath math="< 2^{n^2 + 1} \cdot n^3 = 2^{O(n^2)}" />
                        <p><InlineMath math="n = 10" /> では、<InlineMath math="2^{101} \times 10^3 \approx 2.5 \times 10^{30} \times 10^3 = 2.5 \times 10^{33}" /> ステップである。1 秒に <InlineMath math="10^9" /> ステップなら <InlineMath math="2.5 \times 10^{24}" /> 秒で、1 年を <InlineMath math="3.15 \times 10^7" /> 秒とすると、約 <InlineMath math="8 \times 10^{16}" /> 年である。入力長 10 でも、全探索は現実的でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>2 テープの決定性チューリング機械 <InlineMath math="M" /> が、長さ <InlineMath math="n" /> の入力に対して、高々 <InlineMath math="3n + 2" /> ステップで必ず停止する。時間 <InlineMath math="t(n)" /> の多テープ機械は、時間 <InlineMath math="O(t(n)^2)" /> の 1 テープ機械で模倣できる。この事実を使って、<InlineMath math="M" /> が判定する言語が P に属することを説明せよ。1 テープ機械での模倣にかかるステップ数は、どの程度か（Theorem 1.1-1）。</p>
                    <ExerciseSolution>
                        <p>Theorem 1.1-1 により、時間 <InlineMath math="t(n)" /> の多テープ機械は、時間 <InlineMath math="O(t(n)^2)" /> の 1 テープ機械で模倣できる。<InlineMath math="t(n) = 3n + 2" /> なので、模倣にかかるステップ数は <InlineMath math="O((3n + 2)^2) = O(n^2)" /> である。</p>
                        <p>多項式時間で判定できる言語の全体が P であり（Definition 1.1-3）、<InlineMath math="O(n^2)" /> は多項式なので、<InlineMath math="M" /> が判定する言語は P に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="A \le_p B" /> かつ <InlineMath math="B \in \mathrm{NP}" /> ならば、<InlineMath math="A \in \mathrm{NP}" /> であることを証明せよ（Proposition 1.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A \le_p B" /> の多項式時間の還元を <InlineMath math="f" /> とし、<InlineMath math="|f(x)| \le q(|x|)" />（<InlineMath math="q" /> は多項式）とする。<InlineMath math="B \in \mathrm{NP}" /> なので、<InlineMath math="B" /> の検証者 <InlineMath math="V_B" /> と、多項式 <InlineMath math="p" /> があって、<InlineMath math="y \in B" /> と、長さ <InlineMath math="p(|y|)" /> 以下の証明書 <InlineMath math="c" /> で <InlineMath math="V_B(y, c)" /> が受理することは同値で、<InlineMath math="V_B" /> は時間 <InlineMath math="p(|y| + |c|)" /> 以下で動く。</p>
                        <p className="mt-2"><InlineMath math="A" /> の検証者 <InlineMath math="V_A(x, c)" /> を、「<InlineMath math="f(x)" /> を計算し、<InlineMath math="V_B(f(x), c)" /> の結果を出力する」と定める。<InlineMath math="x \in A" /> であることは、<InlineMath math="f(x) \in B" /> と同値で、これは、長さ <InlineMath math="p(|f(x)|) \le p(q(|x|))" /> 以下の証明書 <InlineMath math="c" /> で <InlineMath math="V_B(f(x), c)" /> が受理することと同値である。証明書の長さの上界 <InlineMath math="p(q(|x|))" /> は <InlineMath math="|x|" /> の多項式である。<InlineMath math="V_A" /> の時間は、<InlineMath math="f" /> の計算の多項式時間と、<InlineMath math="V_B" /> の時間 <InlineMath math="p(q(|x|) + p(q(|x|)))" /> の和で、<InlineMath math="|x|" /> の多項式である。よって <InlineMath math="A \in \mathrm{NP}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>ある NP 完全な言語が P に属するならば、<InlineMath math="P = \mathrm{NP}" /> であることを証明せよ（Theorem 1.3-1）。</p>
                    <ExerciseSolution>
                        <p>NP 完全な言語 <InlineMath math="L" /> が <InlineMath math="L \in P" /> であるとする。<InlineMath math="P \subseteq \mathrm{NP}" /> は、証明書を空にして、決定性機械で判定すればよいので、成り立つ。逆の包含を示す。</p>
                        <p>任意の <InlineMath math="A \in \mathrm{NP}" /> をとる。<InlineMath math="L" /> が NP 困難なので、多項式時間の還元 <InlineMath math="f" /> があって、<InlineMath math="x \in A \Leftrightarrow f(x) \in L" /> である。<InlineMath math="L \in P" /> を判定する多項式時間の機械を <InlineMath math="M_L" /> とすると、「<InlineMath math="f(x)" /> を計算し、<InlineMath math="M_L" /> で判定する」機械が <InlineMath math="A" /> を判定する。<InlineMath math="f" /> の計算が多項式時間で、<InlineMath math="|f(x)|" /> も多項式なので、全体の時間も多項式（多項式の合成は多項式）である。よって <InlineMath math="A \in P" /> であり、<InlineMath math="\mathrm{NP} \subseteq P" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="L_1, L_2 \in \mathrm{NP}" /> ならば、<InlineMath math="L_1 \cup L_2 \in \mathrm{NP}" /> かつ <InlineMath math="L_1 \cap L_2 \in \mathrm{NP}" /> であることを、検証者の言葉で証明せよ（Definition 1.2-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_i" /> の検証者を <InlineMath math="V_i" /> とし、証明書の長さの上界を多項式 <InlineMath math="p_i" /> とする。</p>
                        <p>(共通部分) 証明書を、対 <InlineMath math="(c_1, c_2)" />（区切りを付けて符号化）とし、検証者 <InlineMath math="V(x, (c_1, c_2))" /> を、「<InlineMath math="V_1(x, c_1)" /> と <InlineMath math="V_2(x, c_2)" /> がともに受理するとき受理する」と定める。<InlineMath math="x \in L_1 \cap L_2" /> ならば、各々の証明書をとって受理される。<InlineMath math="V" /> が受理する証明書があれば、<InlineMath math="V_1, V_2" /> がともに受理するので、<InlineMath math="x \in L_1 \cap L_2" /> である。証明書の長さは <InlineMath math="O(p_1 + p_2)" /> で、時間も多項式である。</p>
                        <p className="mt-2">(和集合) 証明書を、<InlineMath math="(i, c)" />（<InlineMath math="i \in \{1, 2\}" />）とし、<InlineMath math="V(x, (i, c))" /> を、「<InlineMath math="V_i(x, c)" /> の結果を出力する」と定める。<InlineMath math="x \in L_1 \cup L_2" /> なら、<InlineMath math="x \in L_i" /> となる <InlineMath math="i" /> と、その証明書 <InlineMath math="c" /> をとって受理される。受理する証明書 <InlineMath math="(i, c)" /> があれば <InlineMath math="x \in L_i" /> である。証明書の長さは <InlineMath math="1 + \max(p_1, p_2)" /> で、時間も多項式である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
