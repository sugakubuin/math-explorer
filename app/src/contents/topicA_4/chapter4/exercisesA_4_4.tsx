import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_4_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>時間階層定理（Theorem 4.1-2：<InlineMath math="t_2" /> が時間構成可能で <InlineMath math="t_1(n)^2 = o(t_2(n))" /> ならば <InlineMath math="\mathrm{TIME}(t_1) \subsetneq \mathrm{TIME}(t_2)" />）が、次の組 <InlineMath math="(t_1, t_2)" /> に適用できるか判定せよ。<InlineMath math="(n, n^2)" />、<InlineMath math="(n, n^3)" />、<InlineMath math="(n^2, n^4)" />、<InlineMath math="(n^2, n^5)" />。</p>
                    <ExerciseSolution>
                        <p>多項式 <InlineMath math="n^a" /> は時間構成可能である（Example 4.1-1）。条件 <InlineMath math="t_1(n)^2 = o(t_2(n))" /> を、組ごとに調べる。</p>
                        <ul className="list-disc list-inside space-y-1 mt-1">
                            <li><InlineMath math="(n, n^2)" />：<InlineMath math="t_1^2 = n^2" /> は <InlineMath math="o(n^2)" /> でない。適用できない。</li>
                            <li><InlineMath math="(n, n^3)" />：<InlineMath math="t_1^2 = n^2 = o(n^3)" />。適用でき、<InlineMath math="\mathrm{TIME}(n) \subsetneq \mathrm{TIME}(n^3)" /> である。</li>
                            <li><InlineMath math="(n^2, n^4)" />：<InlineMath math="t_1^2 = n^4" /> は <InlineMath math="o(n^4)" /> でない。適用できない。</li>
                            <li><InlineMath math="(n^2, n^5)" />：<InlineMath math="t_1^2 = n^4 = o(n^5)" />。適用でき、<InlineMath math="\mathrm{TIME}(n^2) \subsetneq \mathrm{TIME}(n^5)" /> である。</li>
                        </ul>
                        <p>適用できない組については、この定理から包含が真かどうかは分からない（定理の条件が十分条件であるにすぎない）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>機械 <InlineMath math="M_1, \ldots, M_4" /> の、入力 <InlineMath math="w_1, \ldots, w_4" /> に対する結果（1 は受理、0 は拒否）が次の表のとおりである。対角線の値を反転して作る言語 <InlineMath math="D" /> の行を求め、<InlineMath math="D" /> がどの <InlineMath math="M_i" /> とも異なることを確かめよ（Theorem 4.1-2 の証明の考え方）。</p>
                    <BlockMath math="\begin{array}{c|cccc} & w_1 & w_2 & w_3 & w_4 \\ \hline M_1 & 1 & 0 & 0 & 1 \\ M_2 & 0 & 1 & 1 & 0 \\ M_3 & 1 & 1 & 0 & 0 \\ M_4 & 0 & 0 & 1 & 1 \end{array}" />
                    <ExerciseSolution>
                        <p>対角線の値は、<InlineMath math="M_1(w_1) = 1,\ M_2(w_2) = 1,\ M_3(w_3) = 0,\ M_4(w_4) = 1" /> である。これを反転すると、<InlineMath math="D(w_1) = 0,\ D(w_2) = 0,\ D(w_3) = 1,\ D(w_4) = 0" /> となり、<InlineMath math="D" /> の行は <InlineMath math="(0, 0, 1, 0)" /> である。</p>
                        <p><InlineMath math="D" /> は、<InlineMath math="w_i" /> での値が <InlineMath math="M_i(w_i)" /> の反転なので、各 <InlineMath math="M_i" /> と <InlineMath math="w_i" /> で異なる。たとえば <InlineMath math="M_1" /> とは <InlineMath math="w_1" /> で、<InlineMath math="M_3" /> とは <InlineMath math="w_3" /> で、値が異なる。したがって <InlineMath math="D" /> はどの行とも一致しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>SAT をオラクルとする多項式時間のオラクル機械 <InlineMath math="P^{\mathrm{SAT}}" /> を使って、充足不可能性の言語 UNSAT（充足不可能な論理式の全体）が判定できることを説明せよ。これから、<InlineMath math="\text{co-NP} \subseteq P^{\mathrm{SAT}}" /> が従うことを述べよ（Example 4.3-1）。</p>
                    <ExerciseSolution>
                        <p>入力 <InlineMath math="\varphi" /> をそのままオラクルテープに書き、SAT オラクルに 1 回質問する。答えが「はい」（充足可能）なら拒否し、「いいえ」（充足不可能）なら受理する。これは、答えを反転しただけなので、UNSAT を、質問 1 回の多項式時間で判定する。</p>
                        <p>co-NP の言語 <InlineMath math="A" /> は、<InlineMath math="\overline{A} \in \mathrm{NP}" /> で、SAT は NP 完全なので、<InlineMath math="\overline{A} \le_p \mathrm{SAT}" /> である。還元 <InlineMath math="f" /> を計算し、<InlineMath math="f(x)" /> を SAT オラクルに質問して、答えを反転すれば、<InlineMath math="x \in A" /> を判定できる。よって <InlineMath math="A \in P^{\mathrm{SAT}}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>2 つの論理式 <InlineMath math="\varphi, \psi" /> が、すべての割り当てで同じ値をとる（同値である）かを判定する言語 EQUIV が co-NP に属することを示せ。<InlineMath math="\varphi = x \land y" />、<InlineMath math="\psi = x" /> が同値でないことの証明書を挙げよ（Definition 4.4-1）。</p>
                    <ExerciseSolution>
                        <p>補言語は、<InlineMath math="\overline{\mathrm{EQUIV}} = \{(\varphi, \psi) \mid \exists a:\ \varphi(a) \ne \psi(a)\}" /> である（入力が論理式の組でないものは別に処理する）。証明書を割り当て <InlineMath math="a" /> とし、検証者は <InlineMath math="\varphi(a)" /> と <InlineMath math="\psi(a)" /> を計算して比べる。これは多項式時間である。よって <InlineMath math="\overline{\mathrm{EQUIV}} \in \mathrm{NP}" /> で、EQUIV <InlineMath math="\in \text{co-NP}" /> である。</p>
                        <p><InlineMath math="\varphi = x \land y" />、<InlineMath math="\psi = x" /> では、割り当て <InlineMath math="(x, y) = (1, 0)" /> のとき、<InlineMath math="\varphi = 0" />、<InlineMath math="\psi = 1" /> で値が異なる。よって、この割り当てが、同値でないことの証明書である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>言語 <InlineMath math="B = \{001, 11\}" /> に対し、<InlineMath math="U_B = \{1^n \mid B \text{ は長さ } n \text{ の語を含む}\}" /> とする。<InlineMath math="1^1, 1^2, 1^3, 1^4" /> のうち、<InlineMath math="U_B" /> に属するものを答えよ。また、一般の <InlineMath math="B" /> について、<InlineMath math="U_B \in \mathrm{NP}^B" /> を示せ（Definition 4.3-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B" /> は、長さ 3 の語 <InlineMath math="001" /> と、長さ 2 の語 <InlineMath math="11" /> を含み、長さ 1 や 4 の語を含まない。したがって <InlineMath math="1^2, 1^3 \in U_B" />、<InlineMath math="1^1, 1^4 \notin U_B" /> である。</p>
                        <p>一般の <InlineMath math="B" /> について、<InlineMath math="1^n" /> が入力のとき、非決定性機械は、長さ <InlineMath math="n" /> の語 <InlineMath math="y" /> を非決定的に選んで（<InlineMath math="n" /> ステップ）、オラクルテープに書き、<InlineMath math="B" /> に 1 回質問する。答えが「はい」なら受理する。<InlineMath math="1^n \in U_B" /> ならば、<InlineMath math="B" /> の長さ <InlineMath math="n" /> の語を選んだ経路が受理し、そうでなければ、どの経路も拒否する。時間は <InlineMath math="O(n)" /> である。よって <InlineMath math="U_B \in \mathrm{NP}^B" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="\mathrm{NP} = \text{co-NP}" /> と仮定する。「ある <InlineMath math="k \ge 1" /> について <InlineMath math="\Sigma_k^p = \Pi_k^p" /> ならば <InlineMath math="\mathrm{PH} = \Sigma_k^p" />」という事実を使って、<InlineMath math="\mathrm{PH}" /> を求めよ。また、このとき <InlineMath math="\Sigma_2^p" /> は何と等しいか（Theorem 4.4-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Sigma_1^p = \mathrm{NP}" />、<InlineMath math="\Pi_1^p = \text{co-NP}" /> なので、仮定は <InlineMath math="\Sigma_1^p = \Pi_1^p" /> である。Theorem 4.4-1 を <InlineMath math="k = 1" /> に適用すると、<InlineMath math="\mathrm{PH} = \Sigma_1^p = \mathrm{NP}" /> である。</p>
                        <p><InlineMath math="\Sigma_2^p \subseteq \mathrm{PH} = \mathrm{NP} = \Sigma_1^p \subseteq \Sigma_2^p" /> なので、<InlineMath math="\Sigma_2^p = \mathrm{NP}" /> である（Proposition 4.4-1 (2) により <InlineMath math="\Sigma_1^p \subseteq \Sigma_2^p" />）。多項式階層は、第 1 段に崩壊する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>任意の <InlineMath math="k \ge 1" /> について、<InlineMath math="\mathrm{TIME}(n^k) \subsetneq \mathrm{TIME}(n^{2k+1})" /> であることを、時間階層定理「<InlineMath math="t_2" /> が時間構成可能で <InlineMath math="t_1(n)^2 = o(t_2(n))" /> ならば <InlineMath math="\mathrm{TIME}(t_1) \subsetneq \mathrm{TIME}(t_2)" />」から導け。これを使って、各 <InlineMath math="k" /> について、P に属するが <InlineMath math="\mathrm{TIME}(n^k)" /> に属さない言語が存在することを説明せよ（Theorem 4.1-2）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t_1(n) = n^k" />、<InlineMath math="t_2(n) = n^{2k+1}" /> とおく。<InlineMath math="t_2" /> は時間構成可能であり（Example 4.1-1）、<InlineMath math="t_1(n)^2 = n^{2k} = o(n^{2k+1}) = o(t_2(n))" /> なので、Theorem 4.1-2 により、<InlineMath math="\mathrm{TIME}(n^k) \subsetneq \mathrm{TIME}(n^{2k+1})" /> である。</p>
                        <p>各 <InlineMath math="k" /> について、<InlineMath math="L_k \in \mathrm{TIME}(n^{2k+1}) \setminus \mathrm{TIME}(n^k)" /> がある。<InlineMath math="\mathrm{TIME}(n^{2k+1}) \subseteq P" /> なので <InlineMath math="L_k \in P" /> であり、<InlineMath math="L_k \notin \mathrm{TIME}(n^k)" /> である。つまり、どんな次数 <InlineMath math="k" /> を選んでも、<InlineMath math="n^k" /> 時間では解けない P の言語がある。P は <InlineMath math="\displaystyle\bigcup_k \mathrm{TIME}(n^k)" /> であり、次数に最大の <InlineMath math="k" /> はない。なお、1 つの言語がすべての <InlineMath math="k" /> について <InlineMath math="\mathrm{TIME}(n^k)" /> の外にあるとは主張していない（そのような言語は P に属さない）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>PSPACE 完全な言語 TQBF（Theorem 3.3-1）をオラクルとして <InlineMath math="A = \mathrm{TQBF}" /> とおく。このとき <InlineMath math="P^A = \mathrm{NP}^A = \mathrm{PSPACE}" /> となることを証明せよ（Theorem 4.3-1 (1)）。ただし、<InlineMath math="\mathrm{TQBF} \in \mathrm{PSPACE}" /> を認めてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{PSPACE} \subseteq P^A" />：<InlineMath math="L \in \mathrm{PSPACE}" /> とする。TQBF は PSPACE 完全なので、多項式時間の還元 <InlineMath math="f" /> があって、<InlineMath math="x \in L \Leftrightarrow f(x) \in A" /> である。オラクル機械は、<InlineMath math="f(x)" /> を計算し、オラクルに 1 回質問して、その答えを出力する。よって <InlineMath math="L \in P^A" /> である。</p>
                        <p className="mt-2"><InlineMath math="P^A \subseteq \mathrm{NP}^A" />：決定性機械は、非決定性機械の特別な場合であるから、成り立つ。</p>
                        <p className="mt-2"><InlineMath math="\mathrm{NP}^A \subseteq \mathrm{PSPACE}" />：<InlineMath math="L \in \mathrm{NP}^A" /> を、時間 <InlineMath math="p(n)" /> 以下の非決定性オラクル機械 <InlineMath math="N" /> で判定する。次の決定性機械を考える。<InlineMath math="N" /> の非決定的な選択の列（長さ <InlineMath math="p(n)" /> 以下）を、辞書式順に 1 つずつ試し、各列で <InlineMath math="N" /> を模倣して、<InlineMath math="N" /> が受理する列があれば受理する。1 つの列を模倣するのに必要な領域は、多項式で、次の列では、同じ領域を使い回す。オラクルへの質問は、長さが <InlineMath math="p(n)" /> 以下の論理式で、TQBF <InlineMath math="\in \mathrm{PSPACE}" /> の多項式空間のアルゴリズムで答えられ、この領域も使い回せる。よって全体の空間は、多項式で、<InlineMath math="L \in \mathrm{PSPACE}" /> である。</p>
                        <p className="mt-2">以上から、<InlineMath math="\mathrm{PSPACE} \subseteq P^A \subseteq \mathrm{NP}^A \subseteq \mathrm{PSPACE}" /> となり、3 つのクラスは一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>言語 <InlineMath math="L" /> が <InlineMath math="\Sigma_k^p" /> に属するとは、多項式 <InlineMath math="p" /> と多項式時間の述語 <InlineMath math="R" /> があって、<InlineMath math="x \in L \Leftrightarrow \exists u_1\, \forall u_2\, \exists u_3 \cdots Q_k u_k\, R(x, u_1, \ldots, u_k)" />（<InlineMath math="|u_i| \le p(|x|)" />、量化記号は <InlineMath math="\exists" /> から交互、<InlineMath math="\Pi_k^p" /> では <InlineMath math="\forall" /> から交互）であることをいう。<InlineMath math="\Sigma_2^p = \Pi_2^p" /> ならば <InlineMath math="\Sigma_3^p = \Sigma_2^p" /> であることを証明せよ（Theorem 4.4-1 の場合 <InlineMath math="k = 2" />）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Sigma_2^p \subseteq \Sigma_3^p" /> は、最後に、<InlineMath math="R" /> に現れない変数 <InlineMath math="u_3" /> の <InlineMath math="\exists" /> を加えれば得られる。逆の包含を示す。</p>
                        <p><InlineMath math="L \in \Sigma_3^p" /> とし、<InlineMath math="x \in L \Leftrightarrow \exists u_1\, \forall u_2\, \exists u_3\, R(x, u_1, u_2, u_3)" /> とする。組 <InlineMath math="(x, u_1)" /> についての言語 <InlineMath math="L' = \{(x, u_1) \mid \forall u_2\, \exists u_3\, R(x, u_1, u_2, u_3)\}" /> は、<InlineMath math="\Pi_2^p" /> に属する。仮定 <InlineMath math="\Pi_2^p = \Sigma_2^p" /> により、多項式時間の述語 <InlineMath math="R'" /> があって、次が成り立つ。</p>
                        <BlockMath math="(x, u_1) \in L' \Leftrightarrow \exists v_1\, \forall v_2\, R'(x, u_1, v_1, v_2)" />
                        <p>したがって、<InlineMath math="x \in L \Leftrightarrow \exists u_1\, \exists v_1\, \forall v_2\, R'(x, u_1, v_1, v_2)" /> である。連続する <InlineMath math="\exists u_1\, \exists v_1" /> を、対 <InlineMath math="w = (u_1, v_1)" /> に対する 1 つの <InlineMath math="\exists w" /> にまとめると（<InlineMath math="|w|" /> も多項式）、<InlineMath math="x \in L \Leftrightarrow \exists w\, \forall v_2\, R''(x, w, v_2)" /> となり、<InlineMath math="L \in \Sigma_2^p" /> である。よって <InlineMath math="\Sigma_3^p \subseteq \Sigma_2^p" /> で、両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>問題 9 の定義で、次を証明せよ（Proposition 4.4-1 (1), (2)）。(1) <InlineMath math="\Pi_k^p = \text{co-}\Sigma_k^p" />（すなわち <InlineMath math="L \in \Pi_k^p \Leftrightarrow \overline{L} \in \Sigma_k^p" />）。(2) <InlineMath math="\Sigma_k^p \cup \Pi_k^p \subseteq \Sigma_{k+1}^p \cap \Pi_{k+1}^p" />。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="L \in \Sigma_k^p" /> で、<InlineMath math="x \in L \Leftrightarrow \exists u_1\, \forall u_2 \cdots Q_k u_k\, R" /> とする。否定をとると、<InlineMath math="x \in \overline{L} \Leftrightarrow \forall u_1\, \exists u_2 \cdots \overline{Q_k}\, u_k\, \lnot R" /> である（量化記号を、<InlineMath math="\exists \leftrightarrow \forall" /> と入れ替える）。<InlineMath math="\lnot R" /> も多項式時間の述語なので、<InlineMath math="\overline{L} \in \Pi_k^p" /> である。逆に <InlineMath math="L \in \Pi_k^p" /> なら、同様に <InlineMath math="\overline{L} \in \Sigma_k^p" /> である。これで (1) が示された。</p>
                        <p className="mt-2">(2) <InlineMath math="L \in \Sigma_k^p" /> とする。(a) 式の最後に、<InlineMath math="R" /> に現れない変数 <InlineMath math="u_{k+1}" /> の、<InlineMath math="\Sigma_{k+1}^p" /> が要求する種類の量化記号を加えると、<InlineMath math="L \in \Sigma_{k+1}^p" /> を得る。(b) 式の最初に、<InlineMath math="R" /> に現れない変数 <InlineMath math="u_0" /> の <InlineMath math="\forall" /> を加えると、残りの量化記号は <InlineMath math="\exists, \forall, \ldots" /> の順で、全体は <InlineMath math="\forall \exists \cdots" /> の形の <InlineMath math="k+1" /> 個の量化となり、<InlineMath math="L \in \Pi_{k+1}^p" /> を得る。</p>
                        <p className="mt-2"><InlineMath math="L \in \Pi_k^p" /> の場合も同様に、最後に量化記号を加えて <InlineMath math="\Pi_{k+1}^p" /> に、最初に <InlineMath math="\exists" /> の量化記号を加えて <InlineMath math="\Sigma_{k+1}^p" /> に属することが分かる。よって <InlineMath math="\Sigma_k^p \cup \Pi_k^p \subseteq \Sigma_{k+1}^p \cap \Pi_{k+1}^p" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
