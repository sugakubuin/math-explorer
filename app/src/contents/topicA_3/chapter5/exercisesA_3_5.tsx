import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_3_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>文法 <InlineMath math="S \to AB,\ A \to a,\ B \to b" /> はチョムスキー標準形である。CYK 法で、語 <InlineMath math="ab" /> と <InlineMath math="ba" /> のそれぞれが、この文法で生成されるか判定せよ。</p>
                    <ExerciseSolution>
                        <p>語 <InlineMath math="ab" /> では、<InlineMath math="T[1,1] = \{A\}" />、<InlineMath math="T[2,2] = \{B\}" /> である。<InlineMath math="T[1,2]" /> は、<InlineMath math="T[1,1]" /> の元と <InlineMath math="T[2,2]" /> の元の組 <InlineMath math="AB" /> を右辺にもつ規則から、<InlineMath math="S \to AB" /> により <InlineMath math="\{S\}" /> となる。<InlineMath math="S \in T[1,2]" /> なので、<InlineMath math="ab" /> は生成される（Theorem 5.1-1）。</p>
                        <p className="mt-4">語 <InlineMath math="ba" /> では、<InlineMath math="T[1,1] = \{B\}" />、<InlineMath math="T[2,2] = \{A\}" /> である。右辺が <InlineMath math="BA" /> の規則がないので、<InlineMath math="T[1,2] = \varnothing" /> で、<InlineMath math="S \notin T[1,2]" /> なので、生成されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>文法 <InlineMath math="S \to AB,\ A \to a \mid \varepsilon,\ B \to b" /> について、<InlineMath math="\mathrm{FIRST}(A)" />、<InlineMath math="\mathrm{FIRST}(B)" />、<InlineMath math="\mathrm{FIRST}(S)" />、<InlineMath math="\mathrm{FOLLOW}(S)" />、<InlineMath math="\mathrm{FOLLOW}(A)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>FIRST は、先頭に現れうる終端記号の集合である（Definition 5.2-1）。</p>
                        <BlockMath math="\mathrm{FIRST}(A) = \{a\}, \quad \mathrm{FIRST}(B) = \{b\}" />
                        <p><InlineMath math="A \Rightarrow^* \varepsilon" /> なので、<InlineMath math="S \Rightarrow AB" /> の先頭は、<InlineMath math="A" /> が <InlineMath math="a" /> を出すか、<InlineMath math="A" /> が消えて <InlineMath math="B" /> が <InlineMath math="b" /> を出すかである。よって <InlineMath math="\mathrm{FIRST}(S) = \{a, b\}" /> である。</p>
                        <p>FOLLOW は、導出の途中で、記号の直後に現れうる終端記号（と末尾記号 <InlineMath math="\$" />）の集合である。<InlineMath math="S" /> は開始記号なので <InlineMath math="\mathrm{FOLLOW}(S) = \{\$\}" />、規則 <InlineMath math="S \to AB" /> で <InlineMath math="A" /> の直後に <InlineMath math="B" /> があるので <InlineMath math="\mathrm{FOLLOW}(A) = \mathrm{FIRST}(B) = \{b\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>正規表現 <InlineMath math="r = ab^*" /> について、語 <InlineMath math="cabb" /> と語 <InlineMath math="ba" /> のそれぞれに、<InlineMath math="r" /> が全体一致するか、部分一致するか答えよ。</p>
                    <ExerciseSolution>
                        <p>全体一致は <InlineMath math="w \in L(r)" /> であること、部分一致は、<InlineMath math="w" /> のある部分語が <InlineMath math="L(r)" /> に属することである（Definition 5.3-1）。<InlineMath math="L(r)" /> は、<InlineMath math="a" /> のあとに <InlineMath math="b" /> が 0 個以上続く語の全体である。</p>
                        <p>語 <InlineMath math="cabb" /> は、<InlineMath math="c" /> で始まるので <InlineMath math="L(r)" /> に属さず、全体一致しない。しかし、部分語 <InlineMath math="abb" /> が <InlineMath math="L(r)" /> に属するので、部分一致する。語 <InlineMath math="ba" /> は、部分語 <InlineMath math="a" /> が <InlineMath math="L(r)" /> に属するので、部分一致するが、<InlineMath math="ba \notin L(r)" /> なので全体一致しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>文法 <InlineMath math="S \to AB \mid AC,\ C \to SB,\ A \to a,\ B \to b" /> について、CYK 法で、語 <InlineMath math="abab" /> が生成されるか判定せよ。CYK 表をすべて書け。</p>
                    <ExerciseSolution>
                        <p>長さ 1 の項目は、<InlineMath math="T[1,1] = T[3,3] = \{A\}" />、<InlineMath math="T[2,2] = T[4,4] = \{B\}" /> である（Definition 5.1-1）。長さ 2 の項目は次のとおりである。</p>
                        <BlockMath math="T[1,2] = \{S\}, \quad T[2,3] = \varnothing, \quad T[3,4] = \{S\}" />
                        <p>たとえば <InlineMath math="T[1,2]" /> は、<InlineMath math="AB" /> から <InlineMath math="S \to AB" /> により <InlineMath math="\{S\}" /> である。<InlineMath math="T[2,3]" /> は <InlineMath math="BA" /> を右辺にもつ規則がないので空である。</p>
                        <p className="mt-4">長さ 3 の項目は、分割ごとに調べる。<InlineMath math="T[1,3]" /> は、<InlineMath math="T[1,1] \times T[2,3] = \{A\} \times \varnothing" /> と、<InlineMath math="T[1,2] \times T[3,3] = \{S\} \times \{A\}" /> のどちらにも、対応する規則がないので空である。<InlineMath math="T[2,4]" /> は、<InlineMath math="T[2,2] \times T[3,4] = \{B\} \times \{S\}" /> と、<InlineMath math="T[2,3] \times T[4,4] = \varnothing" /> に、対応する規則がないので空である。</p>
                        <p className="mt-4">長さ 4 の項目 <InlineMath math="T[1,4]" /> は、<InlineMath math="T[1,1] \times T[2,4] = \varnothing" />、<InlineMath math="T[1,2] \times T[3,4] = \{S\} \times \{S\}" />、<InlineMath math="T[1,3] \times T[4,4] = \varnothing" /> で、右辺が <InlineMath math="SS" /> の規則がないので空である。<InlineMath math="S \notin T[1,4]" /> なので、<InlineMath math="abab" /> は生成されない。この文法は、<InlineMath math="\{a^nb^n \mid n \ge 1\}" /> を生成する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>(1) 文法 <InlineMath math="S \to aS \mid b" /> が LL(1) であることを示し、語 <InlineMath math="aab" /> の解析で用いる規則の列を求めよ。</p>
                    <p>(2) 文法 <InlineMath math="S \to aS \mid a" /> が LL(1) でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) 2 つの規則の右辺は、<InlineMath math="aS" /> と <InlineMath math="b" /> で、<InlineMath math="\mathrm{FIRST}(aS) = \{a\}" />、<InlineMath math="\mathrm{FIRST}(b) = \{b\}" /> は、共通する文字がない。どちらの右辺も、空語を導出できない。したがって、Definition 5.2-2 の 3 条件をみたし、LL(1) である。</p>
                        <p className="mt-2">語 <InlineMath math="aab" /> の解析では、先頭の文字が <InlineMath math="a" /> のときに <InlineMath math="S \to aS" />、<InlineMath math="b" /> のときに <InlineMath math="S \to b" /> を用いる。次の順に規則を用いる。</p>
                        <BlockMath math="S \to aS,\quad S \to aS,\quad S \to b" />
                        <p>これは、導出 <InlineMath math="S \Rightarrow aS \Rightarrow aaS \Rightarrow aab" /> に対応する。</p>
                        <p className="mt-4">(2) 2 つの規則の右辺 <InlineMath math="aS" /> と <InlineMath math="a" /> の FIRST は、どちらも <InlineMath math="\{a\}" /> で、共通部分が空でない。条件 (1) をみたさないので、LL(1) でない。実際、先頭の文字 <InlineMath math="a" /> を見ても、どちらの規則を使うかが決まらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>文法 <InlineMath math="S \to aS \mid b" /> を、拡大して <InlineMath math="S' \to S" /> を加える。この文法の LR(0) 項目の集合を、すべての状態について求め、状態の遷移を述べよ。</p>
                    <ExerciseSolution>
                        <p>初期状態は、<InlineMath math="I_0 = \{S' \to \cdot S,\ S \to \cdot aS,\ S \to \cdot b\}" /> である（Definition 5.2-3）。各状態から、記号ごとに <InlineMath math="\mathrm{goto}" /> を計算する。</p>
                        <BlockMath math="\begin{aligned} I_1 &= \mathrm{goto}(I_0, a) = \{S \to a \cdot S,\ S \to \cdot aS,\ S \to \cdot b\} \\ I_2 &= \mathrm{goto}(I_0, b) = \{S \to b \cdot\} \\ I_3 &= \mathrm{goto}(I_0, S) = \{S' \to S \cdot\} \\ I_4 &= \mathrm{goto}(I_1, S) = \{S \to aS \cdot\} \end{aligned}" />
                        <p><InlineMath math="I_1" /> から文字 <InlineMath math="a" /> で <InlineMath math="I_1" /> に、<InlineMath math="b" /> で <InlineMath math="I_2" /> に移る。新しい状態は現れないので、状態は <InlineMath math="I_0, \ldots, I_4" /> の 5 個である。点が右端にある <InlineMath math="I_2, I_3, I_4" /> で、還元などが行われる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>正規表現 <InlineMath math="r = (ab)^*" /> のトンプソンの NFA について、状態数と遷移の本数を求めよ。ただし、文字の部品は、2 状態と 1 本の遷移、クリーネ閉包は、2 つの状態と 4 本の <InlineMath math="\varepsilon" /> 遷移の追加、連接は、<InlineMath math="\varepsilon" /> 遷移 1 本の追加とする。</p>
                    <ExerciseSolution>
                        <p>文字 <InlineMath math="a" /> と <InlineMath math="b" /> の部品は、合わせて 4 状態と 2 本の遷移をもつ。連接 <InlineMath math="ab" /> は、状態を増やさず、<InlineMath math="\varepsilon" /> 遷移を 1 本追加する。クリーネ閉包は、2 つの状態と 4 本の <InlineMath math="\varepsilon" /> 遷移を追加する（Proposition 5.3-1）。</p>
                        <BlockMath math="\text{状態数} = 4 + 2 = 6, \qquad \text{遷移の本数} = 2 + 1 + 4 = 7" />
                        <p>記号と演算の総数は <InlineMath math="m = 4" /> であり、状態数 <InlineMath math="6 \le 2m = 8" />、遷移の本数 <InlineMath math="7 \le 4m = 16" /> となって、上限をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>文脈自由文法 <InlineMath math="G" /> が、次の 3 条件をみたすとする。同じ非終端記号 <InlineMath math="A" /> の、異なる 2 つの規則 <InlineMath math="A \to \alpha" /> と <InlineMath math="A \to \beta" /> のどの組についても、(1) <InlineMath math="\mathrm{FIRST}(\alpha) \cap \mathrm{FIRST}(\beta) = \varnothing" />、(2) <InlineMath math="\alpha" /> と <InlineMath math="\beta" /> のうち、空語を導出できるものは高々 1 つ、(3) <InlineMath math="\beta" /> が空語を導出できるならば <InlineMath math="\mathrm{FIRST}(\alpha) \cap \mathrm{FOLLOW}(A) = \varnothing" />（<InlineMath math="\alpha" /> が空語を導出できる場合も同様）。このとき、<InlineMath math="G" /> は曖昧でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>ある語 <InlineMath math="w" /> が、異なる 2 つの最左導出をもつと仮定する。2 つの導出が初めて異なるステップの直前の文形式は、共通で、左端の非終端記号 <InlineMath math="A" /> を使って <InlineMath math="uA\gamma" />（<InlineMath math="u" /> は終端記号だけの語）と書ける。2 つの導出は、<InlineMath math="A" /> に対して、異なる規則 <InlineMath math="A \to \alpha" /> と <InlineMath math="A \to \beta" /> を用いる。<InlineMath math="w = uv" /> とすると、<InlineMath math="\alpha\gamma \Rightarrow^* v" /> かつ <InlineMath math="\beta\gamma \Rightarrow^* v" /> である。</p>
                        <p className="mt-4"><InlineMath math="uA\gamma" /> は、<InlineMath math="S" /> から導出される文形式なので、<InlineMath math="\gamma" /> の先頭に現れうる終端記号は、<InlineMath math="\mathrm{FOLLOW}(A)" /> に属する。</p>
                        <p className="mt-4"><InlineMath math="v = \varepsilon" /> のとき、<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> は、どちらも空語を導出できるので、条件 (2) に反する。</p>
                        <p className="mt-4"><InlineMath math="v" /> の先頭の文字を <InlineMath math="c" /> とする。<InlineMath math="\alpha\gamma \Rightarrow^* v" /> により、次の (a)(b) のどちらかが成り立つ。(a) <InlineMath math="c \in \mathrm{FIRST}(\alpha)" />。(b) <InlineMath math="\alpha" /> は空語を導出でき、<InlineMath math="c" /> は <InlineMath math="\gamma" /> の先頭から出るので、<InlineMath math="c \in \mathrm{FOLLOW}(A)" />。<InlineMath math="\beta" /> についても、同様に (a')(b') のどちらかが成り立つ。</p>
                        <p className="mt-4">(a) と (a') のとき、<InlineMath math="c \in \mathrm{FIRST}(\alpha) \cap \mathrm{FIRST}(\beta)" /> となり、条件 (1) に反する。(a) と (b') のとき、<InlineMath math="\beta" /> が空語を導出でき、<InlineMath math="c \in \mathrm{FIRST}(\alpha) \cap \mathrm{FOLLOW}(A)" /> となり、条件 (3) に反する。(b) と (a') のときも、同様に条件 (3) に反する。(b) と (b') のとき、<InlineMath math="\alpha, \beta" /> がともに空語を導出でき、条件 (2) に反する。</p>
                        <p className="mt-4">どの場合も矛盾するので、異なる最左導出をもつ語は存在しない。よって <InlineMath math="G" /> は曖昧でない（Corollary 3.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="n \ge 0" /> に対し、語 <InlineMath math="a^n" /> を、<InlineMath math="a" /> と <InlineMath math="aa" /> の並びに分ける方法（並べ方の列）の個数を <InlineMath math="f(n)" /> とする（<InlineMath math="f(0) = 1" />、空の並びが 1 通り）。<InlineMath math="f(n) = F_{n+1}" />（<InlineMath math="F_1 = F_2 = 1" /> のフィボナッチ数）であることと、<InlineMath math="f(n) \ge 2^{\lfloor n/2 \rfloor}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \ge 2" /> とする。並びを、最後のブロックで分類する。最後が <InlineMath math="a" /> のとき、残りは <InlineMath math="a^{n-1}" /> を分ける方法で、<InlineMath math="f(n-1)" /> 通りである。最後が <InlineMath math="aa" /> のとき、残りは <InlineMath math="a^{n-2}" /> を分ける方法で、<InlineMath math="f(n-2)" /> 通りである。2 つの場合は重ならないので、次が成り立つ。</p>
                        <BlockMath math="f(n) = f(n-1) + f(n-2) \quad (n \ge 2)" />
                        <p>また、<InlineMath math="f(0) = 1" />、<InlineMath math="f(1) = 1" />（<InlineMath math="a" /> 1 個）である。<InlineMath math="F_1 = F_2 = 1" /> と同じ漸化式をみたすので、帰納法により <InlineMath math="f(n) = F_{n+1}" /> である（Proposition 5.3-3）。</p>
                        <p className="mt-4">漸化式から、<InlineMath math="f(n) \ge f(n-1)" /> が <InlineMath math="n \ge 2" /> で成り立つ（<InlineMath math="f(n-2) \ge 1" /> による）ので、<InlineMath math="f" /> は単調に増える。したがって <InlineMath math="f(n) = f(n-1) + f(n-2) \ge 2f(n-2)" /> である。この不等式をくり返すと、<InlineMath math="f(2m) \ge 2^mf(0) = 2^m" />、<InlineMath math="f(2m+1) \ge 2^mf(1) = 2^m" /> が得られる。すなわち、<InlineMath math="f(n) \ge 2^{\lfloor n/2 \rfloor}" /> である。よって、バックトラック法が試す並べ方の個数は、<InlineMath math="n" /> について指数的に増える。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>正規表現を構成する記号（文字、<InlineMath math="\varepsilon" />、<InlineMath math="\varnothing" />）と演算（和集合、連接、クリーネ閉包）の総数を <InlineMath math="m" /> とする。トンプソンの構成で、文字、<InlineMath math="\varepsilon" />、<InlineMath math="\varnothing" /> の部品は 2 状態、和集合は 2 つの状態の追加、クリーネ閉包は 2 つの状態の追加、連接は状態の追加なしとして、作られる NFA の状態数が高々 <InlineMath math="2m" /> であることを、構造に関する帰納法で示せ。</p>
                    <ExerciseSolution>
                        <p>正規表現 <InlineMath math="r" /> の部品の総数を <InlineMath math="m(r)" />、NFA の状態数を <InlineMath math="s(r)" /> とし、<InlineMath math="s(r) \le 2m(r)" /> を、<InlineMath math="r" /> の構造に関する帰納法で示す。</p>
                        <p className="mt-4">文字、<InlineMath math="\varepsilon" />、<InlineMath math="\varnothing" /> のとき、<InlineMath math="m(r) = 1" /> で、<InlineMath math="s(r) = 2 \le 2" /> である。</p>
                        <p className="mt-4"><InlineMath math="r = r_1 \mid r_2" /> のとき、<InlineMath math="m(r) = m(r_1) + m(r_2) + 1" /> で、帰納法の仮定により、次のとおりである。</p>
                        <BlockMath math="s(r) = s(r_1) + s(r_2) + 2 \le 2m(r_1) + 2m(r_2) + 2 = 2m(r)" />
                        <p><InlineMath math="r = r_1r_2" /> のとき、<InlineMath math="m(r) = m(r_1) + m(r_2) + 1" /> で、<InlineMath math="s(r) = s(r_1) + s(r_2) \le 2m(r_1) + 2m(r_2) \le 2m(r)" /> である。</p>
                        <p><InlineMath math="r = r_1^*" /> のとき、<InlineMath math="m(r) = m(r_1) + 1" /> で、<InlineMath math="s(r) = s(r_1) + 2 \le 2m(r_1) + 2 = 2m(r)" /> である。</p>
                        <p className="mt-4">よって、すべての正規表現で <InlineMath math="s(r) \le 2m(r)" /> が成り立つ（Proposition 5.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
