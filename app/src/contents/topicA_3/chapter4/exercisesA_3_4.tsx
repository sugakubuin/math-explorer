import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_3_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>帰納的可算言語と、帰納的言語（決定可能な言語）の違いを、チューリング機械の動作の違いとして述べよ。</p>
                    <ExerciseSolution>
                        <p>言語 <InlineMath math="L" /> が帰納的可算であるとは、ある機械 <InlineMath math="M" /> があって、<InlineMath math="w \in L" /> ならば <InlineMath math="M" /> が <InlineMath math="w" /> を受理して止まることである。<InlineMath math="w \notin L" /> のときは、<InlineMath math="M" /> は、拒否して止まるか、止まらずに動き続けるかの、どちらでもよい。</p>
                        <p>言語 <InlineMath math="L" /> が帰納的（決定可能）であるとは、すべての入力に対して必ず止まる機械 <InlineMath math="M" /> があって、<InlineMath math="w \in L" /> なら受理して、<InlineMath math="w \notin L" /> なら拒否して止まることである（Definition 4.1-2）。違いは、入力が <InlineMath math="L" /> に属さないときに、止まることを要求するかどうかである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>次の言語は、チョムスキー階層の、型 0 から型 3 のうち、最も限られた型のどれに属するか答えよ。</p>
                    <p>(1) <InlineMath math="(ab)^*" />　(2) <InlineMath math="\{a^nb^n \mid n \ge 0\}" />　(3) <InlineMath math="\{a^nb^nc^n \mid n \ge 0\}" />　(4) <InlineMath math="A_{\mathrm{TM}}" /></p>
                    <ExerciseSolution>
                        <p>(1) 正規言語なので、型 3 である。</p>
                        <p>(2) 正規言語ではなく（ポンプの補題による）、文脈自由言語なので、型 2 である。</p>
                        <p>(3) 文脈自由言語ではないが（ポンプの補題による）、文脈依存言語なので、型 1 である。</p>
                        <p>(4) 決定可能でない（Theorem 4.3-3）ので、文脈依存言語でなく（Theorem 4.2-3）、帰納的可算なので、型 0 である（Theorem 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>次の問題のうち、決定可能なものを選べ。</p>
                    <p>(1) 文脈自由文法 <InlineMath math="G" /> と語 <InlineMath math="w" /> が与えられたとき、<InlineMath math="w \in L(G)" /> か。</p>
                    <p>(2) チューリング機械 <InlineMath math="M" /> が与えられたとき、<InlineMath math="L(M) = \varnothing" /> か。</p>
                    <p>(3) DFA <InlineMath math="M" /> が与えられたとき、<InlineMath math="L(M) = \varnothing" /> か。</p>
                    <p>(4) チューリング機械 <InlineMath math="M" /> と語 <InlineMath math="w" /> が与えられたとき、<InlineMath math="M" /> は <InlineMath math="w" /> で止まるか。</p>
                    <ExerciseSolution>
                        <p>(1) と (3) が決定可能である。(1) は、文脈自由文法の所属問題で、CYK 法などで判定できる（Theorem 4.4-1）。(3) は、初期状態から受理状態への到達可能性を調べればよい（Theorem 2.4-3）。</p>
                        <p>(2) は、チューリング機械の空性問題で、決定可能でない（Theorem 4.4-2）。(4) は、停止性問題で、これも決定可能でない（Theorem 4.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>入力アルファベットを <InlineMath math="\{a\}" />、テープアルファベットを <InlineMath math="\{a, \sqcup\}" /> とするチューリング機械を、次の遷移で定める。初期状態は <InlineMath math="q_0" /> で、書いていない組合せは、拒否状態 <InlineMath math="q_{\mathrm{rej}}" /> へ移る。</p>
                    <BlockMath math="\begin{aligned} &\delta(q_0, a) = (q_1, a, R), \quad \delta(q_0, \sqcup) = (q_{\mathrm{acc}}, \sqcup, R), \\ &\delta(q_1, a) = (q_0, a, R), \quad \delta(q_1, \sqcup) = (q_{\mathrm{rej}}, \sqcup, R) \end{aligned}" />
                    <p>語 <InlineMath math="aaa" /> に対するコンフィギュレーションの列を書き、受理されるか判定せよ。また、この機械が受理する言語を述べよ。</p>
                    <ExerciseSolution>
                        <p>状態を、ヘッドが指す文字の直前に書く（Definition 4.1-1）。</p>
                        <BlockMath math="q_0\,aaa \vdash a\,q_1\,aa \vdash aa\,q_0\,a \vdash aaa\,q_1\,\sqcup \vdash aaa\sqcup\,q_{\mathrm{rej}}" />
                        <p>拒否状態に着くので、<InlineMath math="aaa" /> は受理されない。この機械は、<InlineMath math="a" /> を 1 つ読むごとに、<InlineMath math="q_0" /> と <InlineMath math="q_1" /> を交互に行き来し、空白に着いたとき <InlineMath math="q_0" /> にいれば受理、<InlineMath math="q_1" /> にいれば拒否する。したがって、受理する言語は、<InlineMath math="a" /> の個数が偶数の語の全体 <InlineMath math="\{a^{2k} \mid k \ge 0\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>次の言語が決定可能でないことを、ライスの定理から導け。ここで、<InlineMath math="\langle M \rangle" /> はチューリング機械 <InlineMath math="M" /> の符号である。</p>
                    <p>(1) <InlineMath math="\{\langle M \rangle \mid L(M) \text{ は有限集合}\}" />　(2) <InlineMath math="\{\langle M \rangle \mid L(M) \ne \varnothing\}" /></p>
                    <ExerciseSolution>
                        <p>ライスの定理（Theorem 4.4-3）は、帰納的可算言語の性質 <InlineMath math="\mathcal{P}" /> が自明でない、すなわち、ある帰納的可算言語は <InlineMath math="\mathcal{P}" /> に属し、別のある帰納的可算言語は属さないとき、<InlineMath math="\{\langle M \rangle \mid L(M) \in \mathcal{P}\}" /> が決定可能でないことを述べる。</p>
                        <p className="mt-4">(1) 性質「有限集合である」を <InlineMath math="\mathcal{P}" /> とする。空言語 <InlineMath math="\varnothing" /> は有限なので <InlineMath math="\mathcal{P}" /> に属し、<InlineMath math="\Sigma^*" /> は無限なので属さない。どちらも帰納的可算（実際には決定可能）なので、<InlineMath math="\mathcal{P}" /> は自明でなく、決定可能でない。</p>
                        <p className="mt-4">(2) 性質「空でない」を <InlineMath math="\mathcal{P}" /> とする。<InlineMath math="\Sigma^*" /> は <InlineMath math="\mathcal{P}" /> に属し、<InlineMath math="\varnothing" /> は属さない。したがって、同様に決定可能でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>文脈依存文法 <InlineMath math="G" /> を、次の規則で定める。開始記号は <InlineMath math="S" /> である。</p>
                    <BlockMath math="\begin{aligned} &S \to aSBC \mid aBC, \quad CB \to BC, \\ &aB \to ab, \quad bB \to bb, \quad bC \to bc, \quad cC \to cc \end{aligned}" />
                    <p>この文法で、語 <InlineMath math="aabbcc" /> を導出せよ。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="S \to aSBC" /> と <InlineMath math="S \to aBC" /> を用いて、<InlineMath math="BC" /> を 2 組作る。次に、<InlineMath math="CB \to BC" /> で、<InlineMath math="B" /> を <InlineMath math="C" /> の左に集め、最後に、左から順に終端記号に書き換える（Definition 4.2-1）。</p>
                        <BlockMath math="\begin{aligned} S &\Rightarrow aSBC \Rightarrow aaBCBC \Rightarrow aaBBCC \\ &\Rightarrow aabBCC \Rightarrow aabbCC \Rightarrow aabbcC \Rightarrow aabbcc \end{aligned}" />
                        <p>3 番目の変形では <InlineMath math="CB \to BC" />、4 番目から 7 番目では順に <InlineMath math="aB \to ab" />、<InlineMath math="bB \to bb" />、<InlineMath math="bC \to bc" />、<InlineMath math="cC \to cc" /> を用いた。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="A = \{w \in \{0, 1\}^* \mid |w| \text{ は偶数}\}" />、<InlineMath math="B = \{w \in \{0, 1\}^* \mid w \text{ は } 0 \text{ を含む}\}" /> とする。<InlineMath math="A \le_m B" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>関数 <InlineMath math="f : \{0, 1\}^* \to \{0, 1\}^*" /> を、次のように定める（Definition 4.4-1）。</p>
                        <BlockMath math="f(w) = \begin{cases} 0 & (|w| \text{ が偶数}) \\ 1 & (|w| \text{ が奇数}) \end{cases}" />
                        <p><InlineMath math="f" /> は、入力の長さの偶奇を調べて、<InlineMath math="0" /> か <InlineMath math="1" /> を出力するだけなので、すべての入力で止まる機械で計算できる。また、<InlineMath math="w \in A" /> であることは、<InlineMath math="|w|" /> が偶数であること、すなわち <InlineMath math="f(w) = 0" /> であることと同値で、これは <InlineMath math="f(w) \in B" /> と同値である（<InlineMath math="1 \notin B" />、<InlineMath math="0 \in B" />）。したがって <InlineMath math="A \le_m B" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> と、その補集合 <InlineMath math="\overline{L} = \Sigma^* \setminus L" /> が、ともに帰納的可算ならば、<InlineMath math="L" /> は決定可能であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> を認識する機械を <InlineMath math="M_1" />、<InlineMath math="\overline{L}" /> を認識する機械を <InlineMath math="M_2" /> とする。すなわち、<InlineMath math="w \in L" /> ならば <InlineMath math="M_1" /> は <InlineMath math="w" /> を受理して止まり、<InlineMath math="w \in \overline{L}" /> ならば <InlineMath math="M_2" /> は <InlineMath math="w" /> を受理して止まる。</p>
                        <p className="mt-4">次の機械 <InlineMath math="M" /> を作る。入力 <InlineMath math="w" /> に対し、<InlineMath math="M_1" /> と <InlineMath math="M_2" /> を、<InlineMath math="w" /> で、1 ステップずつ交互に動かす。多テープ機械で、2 つのテープに、それぞれの動作を模倣すればよい（Theorem 4.1-2）。<InlineMath math="M_1" /> が受理したら、<InlineMath math="M" /> は受理して止まる。<InlineMath math="M_2" /> が受理したら、<InlineMath math="M" /> は拒否して止まる。</p>
                        <p className="mt-4">語 <InlineMath math="w" /> は、<InlineMath math="L" /> か <InlineMath math="\overline{L}" /> の、ちょうど一方に属する。<InlineMath math="w \in L" /> ならば、<InlineMath math="M_1" /> が有限ステップで受理し、<InlineMath math="M_2" /> は受理しないので、<InlineMath math="M" /> は受理して止まる。<InlineMath math="w \in \overline{L}" /> ならば、<InlineMath math="M_2" /> が有限ステップで受理し、<InlineMath math="M_1" /> は受理しないので、<InlineMath math="M" /> は拒否して止まる。よって、<InlineMath math="M" /> は、すべての入力で止まり、<InlineMath math="L" /> を決定する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>言語 <InlineMath math="A, B, C" /> について、写像帰着 <InlineMath math="\le_m" /> に関する次の 2 つを示せ。</p>
                    <p>(1) <InlineMath math="A \le_m B" /> かつ <InlineMath math="B \le_m C" /> ならば、<InlineMath math="A \le_m C" /> である。</p>
                    <p>(2) <InlineMath math="A \le_m B" /> ならば、補集合について <InlineMath math="\overline{A} \le_m \overline{B}" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f" /> を <InlineMath math="A \le_m B" /> の帰着、<InlineMath math="g" /> を <InlineMath math="B \le_m C" /> の帰着とし、<InlineMath math="h = g \circ f" /> とおく（Definition 4.4-1）。<InlineMath math="f" /> を計算する機械を動かして出力を得て、それを入力として、<InlineMath math="g" /> を計算する機械を動かす機械は、どちらも、すべての入力で止まるので、すべての入力で止まる。したがって、<InlineMath math="h" /> は計算可能関数である。</p>
                        <p>すべての語 <InlineMath math="w" /> に対し、次が成り立つ。</p>
                        <BlockMath math="w \in A \iff f(w) \in B \iff g(f(w)) \in C" />
                        <p>よって <InlineMath math="A \le_m C" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="f" /> を <InlineMath math="A \le_m B" /> の帰着とする。すべての語 <InlineMath math="w" /> に対し、<InlineMath math="w \in A \iff f(w) \in B" /> である。両辺を否定すると、<InlineMath math="w \notin A \iff f(w) \notin B" />、すなわち <InlineMath math="w \in \overline{A} \iff f(w) \in \overline{B}" /> となる。同じ計算可能関数 <InlineMath math="f" /> が、<InlineMath math="\overline{A} \le_m \overline{B}" /> の帰着になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>1 文字のアルファベット <InlineMath math="\{a\}" /> 上の言語は、非可算個ある。チューリング機械は、可算個しかないことを用いて、<InlineMath math="\{a\}" /> 上の、帰納的可算でない言語が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p>(言語の個数) <InlineMath math="\{a\}" /> 上の語は <InlineMath math="a^n" />（<InlineMath math="n \ge 0" />）の形で、<InlineMath math="a^n \mapsto n" /> は、語の集合から自然数の集合への全単射である。言語は、語の集合の部分集合なので、自然数の集合 <InlineMath math="\mathbb{N}" /> の部分集合と 1 対 1 に対応する。<InlineMath math="\mathbb{N}" /> の部分集合の全体は、カントールの対角線論法により非可算である（Example 1.1-9）。よって、<InlineMath math="\{a\}" /> 上の言語は非可算個ある。</p>
                        <p className="mt-4">(機械の個数) チューリング機械は、有限個の状態、有限個の記号、有限個の遷移の規則で決まるので、有限の長さの文字列として符号化できる（Definition 4.3-2）。有限のアルファベット上の有限の長さの文字列の全体は、可算である。したがって、チューリング機械の全体は可算で、異なる機械は、高々、可算個の言語を認識する。</p>
                        <p className="mt-4">言語が非可算個あり、機械が認識する言語は可算個しかないので、どの機械にも認識されない言語が存在する。すなわち、帰納的可算でない言語が存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
