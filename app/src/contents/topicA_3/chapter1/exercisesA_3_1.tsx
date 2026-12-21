import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_3_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>アルファベット <InlineMath math="\Sigma = \{a, b\}" /> 上の語 <InlineMath math="w = babb" /> について、接頭辞、接尾辞、反転 <InlineMath math="w^R" />、および文字 <InlineMath math="b" /> の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>接頭辞は、<InlineMath math="w" /> の先頭から取った語で、次の 5 個である（空語を含む）。</p>
                        <BlockMath math="\varepsilon,\ b,\ ba,\ bab,\ babb" />
                        <p>接尾辞は、<InlineMath math="w" /> の末尾から取った語で、次の 5 個である。</p>
                        <BlockMath math="\varepsilon,\ b,\ bb,\ abb,\ babb" />
                        <p>反転は <InlineMath math="w^R = bbab" /> であり、文字 <InlineMath math="b" /> は 3 個ある（Definition 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="\Sigma = \{0, 1\}" /> 上の DFA <InlineMath math="M" /> を、次のように定める。状態の集合は <InlineMath math="\{p, q\}" />、初期状態は <InlineMath math="p" />、受理状態の集合は <InlineMath math="\{q\}" /> で、遷移は <InlineMath math="\delta(p, 0) = p" />、<InlineMath math="\delta(p, 1) = q" />、<InlineMath math="\delta(q, 0) = q" />、<InlineMath math="\delta(q, 1) = p" /> である。語 <InlineMath math="0110" /> と <InlineMath math="1011" /> を、それぞれ <InlineMath math="M" /> が受理するかどうか判定せよ。</p>
                    <ExerciseSolution>
                        <p>語を左から読み、状態をたどる（Definition 1.2-2）。</p>
                        <BlockMath math="p \xrightarrow{0} p \xrightarrow{1} q \xrightarrow{1} p \xrightarrow{0} p" />
                        <p>語 <InlineMath math="0110" /> は、最後の状態が <InlineMath math="p" /> で受理状態でないので、受理されない。</p>
                        <BlockMath math="p \xrightarrow{1} q \xrightarrow{0} q \xrightarrow{1} p \xrightarrow{1} q" />
                        <p>語 <InlineMath math="1011" /> は、最後の状態が <InlineMath math="q" /> なので、受理される。<InlineMath math="M" /> は、1 の個数が奇数である語を受理する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上の NFA を、次のように定める。状態の集合は <InlineMath math="\{q_0, q_1, q_2\}" />、初期状態は <InlineMath math="q_0" />、受理状態の集合は <InlineMath math="\{q_2\}" /> で、遷移は <InlineMath math="\delta(q_0, a) = \{q_0, q_1\}" />、<InlineMath math="\delta(q_0, b) = \{q_0\}" />、<InlineMath math="\delta(q_1, b) = \{q_2\}" /> で、ほかは空集合である。語 <InlineMath math="aab" /> と <InlineMath math="abb" /> が受理されるか判定せよ。</p>
                    <ExerciseSolution>
                        <p>語を読みながら、いる可能性のある状態の集合をたどる（Definition 1.3-1）。語 <InlineMath math="aab" /> では、次のようになる。</p>
                        <BlockMath math="\{q_0\} \xrightarrow{a} \{q_0, q_1\} \xrightarrow{a} \{q_0, q_1\} \xrightarrow{b} \{q_0, q_2\}" />
                        <p>最後の集合に受理状態 <InlineMath math="q_2" /> が含まれるので、<InlineMath math="aab" /> は受理される。語 <InlineMath math="abb" /> では、次のようになる。</p>
                        <BlockMath math="\{q_0\} \xrightarrow{a} \{q_0, q_1\} \xrightarrow{b} \{q_0, q_2\} \xrightarrow{b} \{q_0\}" />
                        <p>最後の集合に受理状態が含まれないので、<InlineMath math="abb" /> は受理されない。この NFA は、<InlineMath math="ab" /> で終わる語を受理する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、<InlineMath math="aa" /> を部分語として含む語の全体を受理する DFA を、遷移表で与えよ。</p>
                    <ExerciseSolution>
                        <p>状態を次の意味で 3 個用意する。<InlineMath math="r_0" /> は「まだ <InlineMath math="aa" /> が現れておらず、最後の文字が <InlineMath math="a" /> でない（空語を含む）」、<InlineMath math="r_1" /> は「まだ <InlineMath math="aa" /> が現れておらず、最後の文字が <InlineMath math="a" /> である」、<InlineMath math="r_2" /> は「すでに <InlineMath math="aa" /> が現れた」である。初期状態は <InlineMath math="r_0" />、受理状態は <InlineMath math="r_2" /> で、遷移は次の表のとおりである。</p>
                        <BlockMath math="\begin{array}{c|cc} \delta & a & b \\ \hline r_0 & r_1 & r_0 \\ r_1 & r_2 & r_0 \\ r_2 & r_2 & r_2 \end{array}" />
                        <p><InlineMath math="r_1" /> で <InlineMath math="a" /> を読むと、<InlineMath math="aa" /> が現れるので <InlineMath math="r_2" /> へ移る。<InlineMath math="r_2" /> は、一度入ると出ない状態である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\Sigma = \{0, 1\}" /> 上の NFA を、次のように定める。状態の集合は <InlineMath math="\{q_0, q_1, q_2\}" />、初期状態は <InlineMath math="q_0" />、受理状態の集合は <InlineMath math="\{q_2\}" /> で、遷移は <InlineMath math="\delta(q_0, 0) = \{q_0, q_1\}" />、<InlineMath math="\delta(q_0, 1) = \{q_0\}" />、<InlineMath math="\delta(q_1, 1) = \{q_2\}" /> で、ほかは空集合である。部分集合構成で、到達可能な状態だけからなる DFA を求めよ。</p>
                    <ExerciseSolution>
                        <p>初期状態 <InlineMath math="A = \{q_0\}" /> から、到達できる状態を順に求める（Theorem 1.3-1）。</p>
                        <BlockMath math="\begin{aligned} A = \{q_0\}: \quad & 0 \to B = \{q_0, q_1\}, \ 1 \to A \\ B = \{q_0, q_1\}: \quad & 0 \to B, \ 1 \to C = \{q_0, q_2\} \\ C = \{q_0, q_2\}: \quad & 0 \to B, \ 1 \to A \end{aligned}" />
                        <p>たとえば、<InlineMath math="B" /> から 1 で移る先は、<InlineMath math="\delta(q_0, 1) \cup \delta(q_1, 1) = \{q_0\} \cup \{q_2\}" /> である。到達可能な状態は <InlineMath math="A, B, C" /> の 3 個で、受理状態は <InlineMath math="q_2" /> を含む <InlineMath math="C" /> である。この DFA は、01 で終わる語を受理する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上の <InlineMath math="\varepsilon" />-NFA を、次のように定める。状態の集合は <InlineMath math="\{p_0, p_1\}" />、初期状態は <InlineMath math="p_0" />、受理状態の集合は <InlineMath math="\{p_1\}" /> で、遷移は <InlineMath math="\delta(p_0, a) = \{p_0\}" />、<InlineMath math="\delta(p_0, \varepsilon) = \{p_1\}" />、<InlineMath math="\delta(p_1, b) = \{p_1\}" /> で、ほかは空集合である。<InlineMath math="\varepsilon" /> 遷移を除去して、同じ言語を受理する NFA を求めよ。また、受理する言語を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varepsilon" /> 閉包は、<InlineMath math="\mathrm{cl}(p_0) = \{p_0, p_1\}" />、<InlineMath math="\mathrm{cl}(p_1) = \{p_1\}" /> である。Theorem 1.4-1 の方法で、新しい遷移 <InlineMath math="\delta'(q, x) = \mathrm{cl}\bigl(\delta(\mathrm{cl}(q), x)\bigr)" /> を求める。</p>
                        <BlockMath math="\begin{aligned} \delta'(p_0, a) &= \mathrm{cl}(\{p_0\}) = \{p_0, p_1\}, \\ \delta'(p_0, b) &= \mathrm{cl}(\{p_1\}) = \{p_1\}, \\ \delta'(p_1, a) &= \varnothing, \\ \delta'(p_1, b) &= \{p_1\} \end{aligned}" />
                        <p>受理状態は、<InlineMath math="\varepsilon" /> 閉包が元の受理状態を含む状態なので、<InlineMath math="p_0" /> と <InlineMath math="p_1" /> の 2 つである。受理する言語は、<InlineMath math="a" /> をいくつか読んだあと <InlineMath math="b" /> をいくつか読む語の全体 <InlineMath math="\{a^ib^j \mid i, j \ge 0\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="L_1 = \{a, ab\}" />、<InlineMath math="L_2 = \{b, ab\}" /> とする。連接 <InlineMath math="L_1L_2" /> と冪 <InlineMath math="L_1^2" /> を、すべての元を書き出して求めよ。また、<InlineMath math="L_1^n" /> の元の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>連接は、各言語から 1 語ずつ選んでつなげた語の集合である（Definition 1.1-5）。</p>
                        <BlockMath math="\begin{aligned} L_1L_2 &= \{ab,\ aab,\ abb,\ abab\}, \\ L_1^2 &= \{aa,\ aab,\ aba,\ abab\} \end{aligned}" />
                        <p>たとえば、<InlineMath math="L_1L_2" /> の <InlineMath math="aab" /> は <InlineMath math="a \cdot ab" /> から、<InlineMath math="abb" /> は <InlineMath math="ab \cdot b" /> から得られる。</p>
                        <p className="mt-4"><InlineMath math="L_1^n" /> の語は、<InlineMath math="a" /> と <InlineMath math="ab" /> を <InlineMath math="n" /> 個並べた語である。このとき、各ブロックは文字 <InlineMath math="a" /> で始まり、<InlineMath math="b" /> は直前の <InlineMath math="a" /> の後にしか現れないので、語から、ブロックの切れ目が、<InlineMath math="a" /> の位置によって一意に決まる。したがって、異なる <InlineMath math="n" /> 個の並べ方は、異なる語を与え、<InlineMath math="|L_1^n| = 2^n" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> について、<InlineMath math="M' = (Q, \Sigma, \delta, q_0, Q \setminus F)" /> が、<InlineMath math="\Sigma^* \setminus L(M)" /> を受理することを示せ。</p>
                    <ExerciseSolution>
                        <p>DFA の遷移関数 <InlineMath math="\delta" /> は、すべての状態と文字の組に対して定まっている。したがって、すべての語 <InlineMath math="w \in \Sigma^*" /> に対して、拡張遷移関数の値 <InlineMath math="\hat\delta(q_0, w) \in Q" /> がただ 1 つ定まる。<InlineMath math="M" /> と <InlineMath math="M'" /> は、遷移関数と初期状態が同じなので、同じ語に対して、読み終えた状態も同じである。</p>
                        <p className="mt-4">よって、次の同値が成り立つ。</p>
                        <BlockMath math="\begin{aligned} w \in L(M') &\iff \hat\delta(q_0, w) \in Q \setminus F \\ &\iff \hat\delta(q_0, w) \notin F \\ &\iff w \notin L(M) \end{aligned}" />
                        <p>したがって <InlineMath math="L(M') = \Sigma^* \setminus L(M)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> が言語 <InlineMath math="L" /> を受理するとする。このとき、<InlineMath math="L^R = \{w^R \mid w \in L\}" /> を受理する <InlineMath math="\varepsilon" />-NFA が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p>新しい状態 <InlineMath math="s" /> を加え、状態の集合を <InlineMath math="Q \cup \{s\}" /> とする。初期状態を <InlineMath math="s" />、受理状態を <InlineMath math="q_0" /> のみとし、遷移を次のように定める。</p>
                        <BlockMath math="\begin{aligned} &\delta'(s, \varepsilon) = F, \\ &\delta'(q', a) = \{q \in Q \mid \delta(q, a) = q'\} \quad (q' \in Q,\ a \in \Sigma) \end{aligned}" />
                        <p>すなわち、<InlineMath math="M" /> の遷移の向きをすべて逆にして、<InlineMath math="s" /> から、<InlineMath math="M" /> の受理状態の各々に <InlineMath math="\varepsilon" /> 遷移を張る。この <InlineMath math="\varepsilon" />-NFA を <InlineMath math="N" /> とする。</p>
                        <p className="mt-4"><InlineMath math="w = a_1 \cdots a_n" /> とする。<InlineMath math="w \in L" /> であるとは、状態の列 <InlineMath math="q_0 \xrightarrow{a_1} q_1 \xrightarrow{a_2} \cdots \xrightarrow{a_n} q_n" /> で <InlineMath math="q_n \in F" /> となるものがあることである。この列を逆にたどると、<InlineMath math="N" /> では、<InlineMath math="s \xrightarrow{\varepsilon} q_n \xrightarrow{a_n} q_{n-1} \to \cdots \xrightarrow{a_1} q_0" /> という経路になる。この経路は、語 <InlineMath math="a_n \cdots a_1 = w^R" /> を読み、受理状態 <InlineMath math="q_0" /> に着く。よって、<InlineMath math="w \in L" /> ならば、<InlineMath math="N" /> は <InlineMath math="w^R" /> を受理する。</p>
                        <p className="mt-4">逆に、<InlineMath math="N" /> が語 <InlineMath math="u = b_1 \cdots b_n" /> を受理するとする。<InlineMath math="s" /> から出る遷移は <InlineMath math="\varepsilon" /> 遷移だけで、<InlineMath math="s" /> に入る遷移はないので、経路は <InlineMath math="s \xrightarrow{\varepsilon} r_0 \xrightarrow{b_1} r_1 \to \cdots \xrightarrow{b_n} r_n = q_0" /> の形で、<InlineMath math="r_0 \in F" /> である。<InlineMath math="\delta'" /> の定義により、各 <InlineMath math="i" /> で <InlineMath math="\delta(r_i, b_i) = r_{i-1}" /> が成り立つので、<InlineMath math="M" /> は <InlineMath math="q_0 = r_n \xrightarrow{b_n} r_{n-1} \to \cdots \xrightarrow{b_1} r_0 \in F" /> と動き、語 <InlineMath math="u^R" /> を受理する。よって <InlineMath math="u^R \in L" />、すなわち <InlineMath math="u \in L^R" /> である。以上により、<InlineMath math="L(N) = L^R" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="n \ge 1" /> とし、<InlineMath math="\Sigma = \{0, 1\}" /> 上の言語 <InlineMath math="L_n" /> を、「長さが <InlineMath math="n" /> 以上で、末尾から <InlineMath math="n" /> 番目の文字が 1 である語」の全体とする。<InlineMath math="L_n" /> を受理するどの DFA も、<InlineMath math="2^n" /> 個以上の状態をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_n" /> を受理する DFA が、<InlineMath math="2^n" /> 個より少ない状態をもつと仮定して、矛盾を導く。長さ <InlineMath math="n" /> の語は <InlineMath math="2^n" /> 個あるので、鳩の巣原理により、異なる 2 つの語 <InlineMath math="u, v" />（<InlineMath math="|u| = |v| = n" />）で、初期状態から読み終えた状態が等しいものがある。<InlineMath math="u \ne v" /> なので、ある位置 <InlineMath math="i" /> で <InlineMath math="u_i \ne v_i" /> となる。必要なら入れ替えて、<InlineMath math="u_i = 1" />、<InlineMath math="v_i = 0" /> としてよい。</p>
                        <p className="mt-4"><InlineMath math="z = 0^{i-1}" /> とおく。語 <InlineMath math="uz" /> の長さは <InlineMath math="n + i - 1" /> で、末尾から <InlineMath math="n" /> 番目の文字は、先頭から <InlineMath math="i" /> 番目の文字、すなわち <InlineMath math="u_i = 1" /> である。よって <InlineMath math="uz \in L_n" /> である。同様に、<InlineMath math="vz" /> の末尾から <InlineMath math="n" /> 番目の文字は <InlineMath math="v_i = 0" /> なので、<InlineMath math="vz \notin L_n" /> である。</p>
                        <p className="mt-4">一方、<InlineMath math="u" /> と <InlineMath math="v" /> を読み終えた状態が等しいので、そこから <InlineMath math="z" /> を読んで着く状態も等しく（Proposition 1.2-1）、<InlineMath math="uz" /> と <InlineMath math="vz" /> は、ともに受理されるか、ともに拒否される。これは、<InlineMath math="uz \in L_n" /> かつ <InlineMath math="vz \notin L_n" /> であることに反する。したがって、DFA の状態数は <InlineMath math="2^n" /> 以上である（Theorem 1.3-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
