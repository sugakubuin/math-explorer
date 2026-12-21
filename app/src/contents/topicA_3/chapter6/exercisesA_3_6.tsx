import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_3_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上の言語 <InlineMath math="L = \{w \mid |w| \text{ は偶数}\}" /> について、語 <InlineMath math="u, v" /> が統語的に合同であるとは、すべての語 <InlineMath math="x, y" /> について、「<InlineMath math="xuy \in L" /> と <InlineMath math="xvy \in L" /> が同値」であることとする。<InlineMath math="a" /> と <InlineMath math="b" /> が統語的に合同で、<InlineMath math="a" /> と <InlineMath math="\varepsilon" /> が統語的に合同でないことを示し、統語的モノイドの元の個数を述べよ。</p>
                    <ExerciseSolution>
                        <p>語 <InlineMath math="xuy" /> の長さは <InlineMath math="|x| + |u| + |y|" /> である。したがって、<InlineMath math="u, v" /> の長さの偶奇が等しければ、どの <InlineMath math="x, y" /> についても <InlineMath math="xuy" /> と <InlineMath math="xvy" /> の長さの偶奇が等しく、同値である。逆に、<InlineMath math="x = y = \varepsilon" /> とすると、<InlineMath math="u \in L \iff v \in L" /> となるので、<InlineMath math="u, v" /> の長さの偶奇は等しい（Definition 6.1-1）。</p>
                        <p>よって、<InlineMath math="u, v" /> が統語的に合同であることは、長さの偶奇が等しいことと同値である。<InlineMath math="|a| = |b| = 1" /> なので <InlineMath math="a" /> と <InlineMath math="b" /> は合同であり、<InlineMath math="|a| = 1" />、<InlineMath math="|\varepsilon| = 0" /> なので、<InlineMath math="a" /> と <InlineMath math="\varepsilon" /> は合同でない。統語的モノイドは、偶数の長さの語の類と奇数の長さの語の類の 2 元からなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>次の有限モノイドが、非周期的であるか判定せよ。</p>
                    <p>(1) <InlineMath math="M_1 = \{1, g\}" />（<InlineMath math="g^2 = 1" />）　(2) <InlineMath math="M_2 = \{1, e\}" />（<InlineMath math="e^2 = e" />）</p>
                    <ExerciseSolution>
                        <p>非周期的であるとは、ある <InlineMath math="n" /> があって、すべての元 <InlineMath math="x" /> について <InlineMath math="x^n = x^{n+1}" /> となることである（Definition 6.2-2）。</p>
                        <p>(1) <InlineMath math="g" /> の冪は、<InlineMath math="g^n" /> が、<InlineMath math="n" /> が偶数なら <InlineMath math="1" />、奇数なら <InlineMath math="g" /> で、<InlineMath math="g^n \ne g^{n+1}" /> がすべての <InlineMath math="n" /> で成り立つ。よって、非周期的でない。</p>
                        <p>(2) <InlineMath math="n = 1" /> とすると、<InlineMath math="1^1 = 1^2" />、<InlineMath math="e^1 = e^2" /> となるので、非周期的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>状態 <InlineMath math="s_0, s_1" /> をもち、初期状態が <InlineMath math="s_0" />、受理状態の集合が <InlineMath math="\{s_1\}" /> のビュッヒ・オートマトンを考える。文字 <InlineMath math="a" /> を読むと、どちらの状態からも <InlineMath math="s_1" /> へ、文字 <InlineMath math="b" /> を読むと、どちらの状態からも <InlineMath math="s_0" /> へ移る。無限語 <InlineMath math="(ba)^\omega" /> と <InlineMath math="a\,b^\omega" /> について、それぞれ受理されるか判定せよ。</p>
                    <ExerciseSolution>
                        <p>この動きは決定的で、<InlineMath math="s_1" /> にいるのは、直前に <InlineMath math="a" /> を読んだときだけである。受理は、<InlineMath math="s_1" /> を無限回通ることなので、<InlineMath math="a" /> が無限回現れる語が、受理される（Definition 6.3-2）。</p>
                        <p><InlineMath math="(ba)^\omega" /> は、<InlineMath math="a" /> が無限回現れるので、受理される。run は <InlineMath math="s_0, s_0, s_1, s_0, s_1, \ldots" /> で、<InlineMath math="s_1" /> を無限回通る。<InlineMath math="a\,b^\omega" /> は、<InlineMath math="a" /> が 1 回しか現れないので、run が <InlineMath math="s_1" /> を通るのは 1 回だけで、受理されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上の言語 <InlineMath math="L = \{w \mid w \text{ は } a \text{ を含む}\}" /> の統語的モノイドを求めよ。元と、その積の表を書き、非周期的かどうか判定せよ。</p>
                    <ExerciseSolution>
                        <p>語 <InlineMath math="u" /> が <InlineMath math="a" /> を含むなら、どの <InlineMath math="x, y" /> についても <InlineMath math="xuy \in L" /> である。<InlineMath math="u" /> が <InlineMath math="a" /> を含まない（空語を含む）なら、<InlineMath math="xuy \in L" /> と、<InlineMath math="xy \in L" />（すなわち <InlineMath math="x" /> か <InlineMath math="y" /> が <InlineMath math="a" /> を含む）が同値で、<InlineMath math="u" /> には依存しない。したがって、<InlineMath math="a" /> を含まない語はすべて合同で、<InlineMath math="a" /> を含む語もすべて合同である。</p>
                        <p className="mt-4">統語的モノイドは、<InlineMath math="1 = [\varepsilon]" />（<InlineMath math="a" /> を含まない語の類）と、<InlineMath math="0 = [a]" />（<InlineMath math="a" /> を含む語の類）の 2 元で、積の表は次のとおりである。</p>
                        <BlockMath math="\begin{array}{c|cc} & 1 & 0 \\ \hline 1 & 1 & 0 \\ 0 & 0 & 0 \end{array}" />
                        <p><InlineMath math="1^2 = 1" />、<InlineMath math="0^2 = 0" /> なので、<InlineMath math="n = 1" /> で、すべての元が <InlineMath math="x^1 = x^2" /> をみたし、非周期的である。シュッツェンベルジェの定理（Theorem 6.2-1）により、<InlineMath math="L" /> は星なし言語である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上の言語 <InlineMath math="a^*b^*" /> が、星なし言語であることを示せ。</p>
                    <ExerciseSolution>
                        <p>全体 <InlineMath math="\Sigma^*" /> は、空集合の補集合 <InlineMath math="\overline{\varnothing}" /> なので、星なしである。語が <InlineMath math="ba" /> を部分語として含まないことと、<InlineMath math="a" /> がすべて <InlineMath math="b" /> より左にあること、すなわち <InlineMath math="a^*b^*" /> に属することは同値である。したがって、次が成り立つ。</p>
                        <BlockMath math="a^*b^* = \overline{\Sigma^*\{b\}\{a\}\Sigma^*}" />
                        <p>右辺は、星なし言語に、連接と補集合を適用して作られるので、星なしである（Definition 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、<InlineMath math="b" /> が有限回現れ、その後はずっと <InlineMath math="a" /> が続く無限語の全体 <InlineMath math="L = b^*a^\omega" /> を受理するビュッヒ・オートマトンを与え、<InlineMath math="L" /> が <InlineMath math="\omega" /> 正規言語であることを述べよ。</p>
                    <ExerciseSolution>
                        <p>状態を <InlineMath math="p, q" />、初期状態を <InlineMath math="p" />、受理状態を <InlineMath math="q" /> とし、遷移を次のように定める。<InlineMath math="\delta(p, b) = \{p\}" />、<InlineMath math="\delta(p, a) = \{q\}" />、<InlineMath math="\delta(q, a) = \{q\}" /> で、<InlineMath math="q" /> から <InlineMath math="b" /> での遷移はない。</p>
                        <p className="mt-4">語 <InlineMath math="b^ka^\omega" /> は、run が <InlineMath math="p" /> に <InlineMath math="k" /> 回とどまったあと、<InlineMath math="q" /> に移って <InlineMath math="q" /> にとどまり続けるので、受理される。逆に、受理される語の run は、<InlineMath math="q" /> を無限回通る。<InlineMath math="q" /> には <InlineMath math="p" /> から文字 <InlineMath math="a" /> でしか入れず、<InlineMath math="q" /> からは <InlineMath math="a" /> でしか出られないので、語は <InlineMath math="b^ka^\omega" /> の形である。</p>
                        <p className="mt-4"><InlineMath math="U = b^*" />、<InlineMath math="V = \{a\}" /> は正規言語で、<InlineMath math="V" /> は空語を含まず、<InlineMath math="L = UV^\omega" /> なので、<InlineMath math="L" /> は <InlineMath math="\omega" /> 正規言語である（Definition 6.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>位置の順序 <InlineMath math="<" /> と、各文字に対する関係 <InlineMath math="P_a, P_b" /> を用いる MSO で、「すべての <InlineMath math="a" /> の直後に <InlineMath math="b" /> がある」という性質を表す文を与え、語 <InlineMath math="abab" />、<InlineMath math="aab" />、<InlineMath math="ba" />、空語 <InlineMath math="\varepsilon" /> のそれぞれが、この文をみたすか判定せよ。ここで、<InlineMath math="\mathrm{succ}(x, y)" /> は、<InlineMath math="y" /> が <InlineMath math="x" /> の直後の位置であることを表す式である。</p>
                    <ExerciseSolution>
                        <p>次の文が、この性質を表す（Definition 6.4-1）。</p>
                        <BlockMath math="\forall x\,\bigl(P_a(x) \to \exists y\,(\mathrm{succ}(x, y) \land P_b(y))\bigr)" />
                        <p>語 <InlineMath math="abab" /> は、位置 1 の <InlineMath math="a" /> の直後（位置 2）と、位置 3 の <InlineMath math="a" /> の直後（位置 4）が、どちらも <InlineMath math="b" /> なので、みたす。語 <InlineMath math="aab" /> は、位置 1 の <InlineMath math="a" /> の直後が <InlineMath math="a" /> なので、みたさない。語 <InlineMath math="ba" /> は、位置 2 の <InlineMath math="a" /> の直後の位置がないので、みたさない。空語は、<InlineMath math="a" /> の位置がないので、文は空虚に成り立ち、みたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> が言語 <InlineMath math="L" /> を受理し、<InlineMath math="|Q| = n" /> とする。<InlineMath math="L" /> の統語的モノイドの元の個数が、<InlineMath math="n^n" /> 以下であることを示せ。</p>
                    <ExerciseSolution>
                        <p>各語 <InlineMath math="u" /> に対し、写像 <InlineMath math="f_u : Q \to Q" /> を、<InlineMath math="f_u(q) = \hat\delta(q, u)" /> で定める。写像 <InlineMath math="Q \to Q" /> の個数は <InlineMath math="n^n" /> である。</p>
                        <p className="mt-4"><InlineMath math="f_u = f_v" /> ならば、<InlineMath math="u" /> と <InlineMath math="v" /> は、統語的に合同であることを示す。任意の語 <InlineMath math="x, y" /> をとり、<InlineMath math="q = \hat\delta(q_0, x)" /> とおく。拡張遷移関数の連接則（Proposition 1.2-1）により、次のとおりである。</p>
                        <BlockMath math="\hat\delta(q_0, xuy) = f_y\bigl(f_u(q)\bigr), \qquad \hat\delta(q_0, xvy) = f_y\bigl(f_v(q)\bigr)" />
                        <p><InlineMath math="f_u = f_v" /> なので、2 つの状態は等しい。したがって、<InlineMath math="xuy \in L \iff xvy \in L" /> が成り立ち、<InlineMath math="u" /> と <InlineMath math="v" /> は合同である（Definition 6.1-1）。</p>
                        <p className="mt-4">よって、統語的合同の類の個数は、異なる写像 <InlineMath math="f_u" /> の個数以下で、<InlineMath math="n^n" /> 以下である（Theorem 6.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="U \subseteq \Sigma^*" /> を正規言語、<InlineMath math="L \subseteq \Sigma^\omega" /> を <InlineMath math="\omega" /> 正規言語とする。<InlineMath math="UL = \{uw \mid u \in U,\ w \in L\}" /> が <InlineMath math="\omega" /> 正規言語であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> は <InlineMath math="\omega" /> 正規言語なので、正規言語 <InlineMath math="U_1, \ldots, U_k" /> と、空語を含まない正規言語 <InlineMath math="V_1, \ldots, V_k" /> により、<InlineMath math="\displaystyle L = \bigcup_{i=1}^{k} U_iV_i^\omega" /> と書ける（Definition 6.3-3）。</p>
                        <p className="mt-4">語の連接は結合的なので、<InlineMath math="u \in U" /> と、<InlineMath math="U_iV_i^\omega" /> の元 <InlineMath math="s\,v_1v_2\cdots" />（<InlineMath math="s \in U_i" />、<InlineMath math="v_j \in V_i" />）に対し、<InlineMath math="u(s\,v_1v_2\cdots) = (us)\,v_1v_2\cdots" /> である。したがって、次の等式が成り立つ。</p>
                        <BlockMath math="UL = \bigcup_{i=1}^{k} (UU_i)\,V_i^\omega" />
                        <p>正規言語は連接で閉じているので（Theorem 2.4-1）、<InlineMath math="UU_i" /> は正規言語である。<InlineMath math="V_i" /> は、空語を含まない正規言語なので、右辺は <InlineMath math="\omega" /> 正規言語の定義の形をしている。よって、<InlineMath math="UL" /> は <InlineMath math="\omega" /> 正規言語である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、<InlineMath math="a" /> の個数が偶数である語の全体を、MSO の文 <InlineMath math="\varphi" /> で定義し、<InlineMath math="L(\varphi)" /> がちょうどその言語であることを示せ。ここで、<InlineMath math="\mathrm{first}(x)" />、<InlineMath math="\mathrm{last}(x)" />、<InlineMath math="\mathrm{succ}(x, y)" /> は、それぞれ、<InlineMath math="x" /> が先頭の位置、<InlineMath math="x" /> が末尾の位置、<InlineMath math="y" /> が <InlineMath math="x" /> の直後の位置であることを表す式とする。</p>
                    <ExerciseSolution>
                        <p>集合変数 <InlineMath math="X" /> で、「そこまでの <InlineMath math="a" /> の個数が奇数である位置」の集合を表すことにして、次の文を定める。</p>
                        <BlockMath math="\begin{aligned} \varphi \equiv \exists X\,\Bigl(&\forall x\,\bigl(\mathrm{first}(x) \to (x \in X \leftrightarrow P_a(x))\bigr) \\ \land\ &\forall x\,\forall y\,\bigl(\mathrm{succ}(x, y) \to (y \in X \leftrightarrow \lnot(x \in X \leftrightarrow P_a(y)))\bigr) \\ \land\ &\forall x\,\bigl(\mathrm{last}(x) \to x \notin X\bigr)\Bigr) \end{aligned}" />
                        <p>語 <InlineMath math="w = w_1 \cdots w_n" /> に対し、<InlineMath math="c_i" /> を、<InlineMath math="w_1 \cdots w_i" /> に含まれる <InlineMath math="a" /> の個数とする。</p>
                        <p className="mt-4">(<InlineMath math="\Rightarrow" />) <InlineMath math="w \models \varphi" /> とし、<InlineMath math="X" /> を、文をみたす集合とする。<InlineMath math="n = 0" /> なら、<InlineMath math="a" /> は 0 個で偶数である。<InlineMath math="n \ge 1" /> のとき、すべての <InlineMath math="i" /> について、<InlineMath math="i \in X \iff c_i" /> が奇数、であることを、<InlineMath math="i" /> に関する帰納法で示す。<InlineMath math="i = 1" /> は、1 つ目の条件による（<InlineMath math="1 \in X \iff w_1 = a \iff c_1 = 1" />）。<InlineMath math="i \to i + 1" /> は、2 つ目の条件による。<InlineMath math="w_{i+1} = a" /> なら <InlineMath math="c_{i+1} = c_i + 1" /> で偶奇が入れ替わり、<InlineMath math="w_{i+1} \ne a" /> なら <InlineMath math="c_{i+1} = c_i" /> で偶奇が変わらない。これは、<InlineMath math="i+1 \in X" /> が、<InlineMath math="i \in X" /> と <InlineMath math="P_a(i+1)" /> の「同値の否定」に等しいことと一致する。3 つ目の条件により <InlineMath math="n \notin X" /> なので、<InlineMath math="c_n" /> は偶数である。</p>
                        <p className="mt-4">(<InlineMath math="\Leftarrow" />) <InlineMath math="a" /> の個数が偶数であるとする。<InlineMath math="n = 0" /> なら、位置がないので <InlineMath math="X = \varnothing" /> で、3 つの条件が空虚に成り立つ。<InlineMath math="n \ge 1" /> なら、<InlineMath math="X = \{i \mid c_i \text{ は奇数}\}" /> とおく。上の帰納法の議論から、1 つ目と 2 つ目の条件が成り立ち、<InlineMath math="c_n" /> が偶数なので <InlineMath math="n \notin X" /> で、3 つ目の条件も成り立つ。よって <InlineMath math="w \models \varphi" /> である。</p>
                        <p className="mt-4">以上により、<InlineMath math="L(\varphi)" /> は、<InlineMath math="a" /> の個数が偶数である語の全体である（Theorem 6.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
