import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_3_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>文脈自由文法 <InlineMath math="S \to aSb \mid \varepsilon" /> によって、語 <InlineMath math="aaabbb" /> を導出せよ。</p>
                    <ExerciseSolution>
                        <p>規則 <InlineMath math="S \to aSb" /> を 3 回、規則 <InlineMath math="S \to \varepsilon" /> を 1 回用いる（Definition 3.1-1）。</p>
                        <BlockMath math="S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aaaSbbb \Rightarrow aaabbb" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>文脈自由文法 <InlineMath math="S \to SS \mid (S) \mid \varepsilon" /> について、語 <InlineMath math="()()" /> の最左導出を 1 つ書け。</p>
                    <ExerciseSolution>
                        <p>最左導出は、各ステップで、左端の非終端記号を書き換える導出である（Definition 3.1-3）。</p>
                        <BlockMath math="S \Rightarrow SS \Rightarrow (S)S \Rightarrow ()S \Rightarrow ()(S) \Rightarrow ()()" />
                        <p>順に、規則 <InlineMath math="S \to SS" />、<InlineMath math="S \to (S)" />、<InlineMath math="S \to \varepsilon" />、<InlineMath math="S \to (S)" />、<InlineMath math="S \to \varepsilon" /> を、左端の <InlineMath math="S" /> に用いている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="A, B, C" /> を非終端記号、<InlineMath math="a" /> を終端記号とする。次の規則のうち、チョムスキー標準形の規則であるものをすべて選べ。</p>
                    <BlockMath math="A \to BC, \quad A \to a, \quad A \to aB, \quad A \to B, \quad A \to ABC" />
                    <ExerciseSolution>
                        <p>チョムスキー標準形の規則は、右辺が、非終端記号 2 個か、終端記号 1 個の規則である（Definition 3.2-1）。<InlineMath math="A \to BC" /> と <InlineMath math="A \to a" /> が、これにあたる。</p>
                        <p><InlineMath math="A \to aB" /> は、終端記号と非終端記号が混ざっている。<InlineMath math="A \to B" /> は、単位規則である。<InlineMath math="A \to ABC" /> は、右辺が 3 個の非終端記号である。これらは、標準形の規則ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>言語 <InlineMath math="L = \{a^nb^m \mid 0 \le n \le m\}" /> を生成する文脈自由文法を与え、語 <InlineMath math="aabbb" /> を導出せよ。また、与えた文法が <InlineMath math="L" /> を生成する理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>次の文法が、<InlineMath math="L" /> を生成する。</p>
                        <BlockMath math="S \to aSb \mid Sb \mid \varepsilon" />
                        <p>語 <InlineMath math="aabbb" /> は、次のように導出できる。</p>
                        <BlockMath math="S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aaSbbb \Rightarrow aabbb" />
                        <p>3 番目のステップでは、規則 <InlineMath math="S \to Sb" /> を用いた。</p>
                        <p className="mt-4">理由：語 <InlineMath math="a^nb^m" />（<InlineMath math="n \le m" />）は、規則 <InlineMath math="S \to aSb" /> を <InlineMath math="n" /> 回、続けて規則 <InlineMath math="S \to Sb" /> を <InlineMath math="m - n" /> 回、最後に <InlineMath math="S \to \varepsilon" /> を用いて導出できる。逆に、導出の各ステップで、<InlineMath math="a" /> の個数が <InlineMath math="b" /> の個数を超えず、<InlineMath math="a" /> がすべて <InlineMath math="b" /> の左にある形が保たれる。よって、導出される語は <InlineMath math="L" /> に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>文脈自由文法 <InlineMath math="S \to aSb \mid ab" /> を、チョムスキー標準形の文法に変換せよ。</p>
                    <ExerciseSolution>
                        <p>この文法には、空規則も単位規則もない（Lemma 3.2-1、Lemma 3.2-2）。そこで、Lemma 3.2-3 の方法で、2 段階の変換を行う。</p>
                        <p className="mt-4">まず、終端記号を、新しい非終端記号に置き換える。<InlineMath math="A \to a" /> と <InlineMath math="B \to b" /> を加え、規則を <InlineMath math="S \to ASB \mid AB" /> と書き換える。次に、右辺が 3 個の非終端記号の規則 <InlineMath math="S \to ASB" /> を、新しい非終端記号 <InlineMath math="C" /> を用いて、<InlineMath math="S \to AC" /> と <InlineMath math="C \to SB" /> に分ける。結果は、次のとおりである。</p>
                        <BlockMath math="S \to AC \mid AB, \qquad C \to SB, \qquad A \to a, \qquad B \to b" />
                        <p>すべての規則が、右辺が非終端記号 2 個か、終端記号 1 個の形である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>スタック記号を <InlineMath math="Z, A" />（初期スタック記号は <InlineMath math="Z" />）、状態を <InlineMath math="q_0, q_1" /> とする PDA を、次の遷移で定める。入力をすべて読み終え、スタックが空になったとき、受理する。</p>
                    <BlockMath math="\begin{aligned} &\delta(q_0, a, Z) = \{(q_0, AZ)\}, \quad \delta(q_0, a, A) = \{(q_0, AA)\}, \\ &\delta(q_0, b, A) = \{(q_1, \varepsilon)\}, \quad \delta(q_1, b, A) = \{(q_1, \varepsilon)\}, \\ &\delta(q_0, \varepsilon, Z) = \{(q_0, \varepsilon)\}, \quad \delta(q_1, \varepsilon, Z) = \{(q_1, \varepsilon)\} \end{aligned}" />
                    <p>語 <InlineMath math="aabb" />、<InlineMath math="aabbb" />、<InlineMath math="abb" /> のそれぞれが、受理されるか判定せよ。</p>
                    <ExerciseSolution>
                        <p>コンフィギュレーション（状態、残りの入力、スタック）の遷移をたどる（Definition 3.3-1）。語 <InlineMath math="aabb" /> では、次のとおりで、入力を読み終えてスタックが空になるので、受理される。</p>
                        <BlockMath math="\begin{aligned} (q_0, aabb, Z) &\vdash (q_0, abb, AZ) \vdash (q_0, bb, AAZ) \\ &\vdash (q_1, b, AZ) \vdash (q_1, \varepsilon, Z) \vdash (q_1, \varepsilon, \varepsilon) \end{aligned}" />
                        <p>語 <InlineMath math="aabbb" /> では、<InlineMath math="(q_1, b, Z)" /> に至る。ここで使える遷移は、<InlineMath math="\varepsilon" /> を読んで <InlineMath math="Z" /> を下ろす <InlineMath math="(q_1, b, \varepsilon)" /> だけで、スタックが空になるが、入力 <InlineMath math="b" /> が残るので、受理されない（スタックが空だと、それ以上動けない）。</p>
                        <p>語 <InlineMath math="abb" /> では、<InlineMath math="(q_0, abb, Z) \vdash (q_0, bb, AZ) \vdash (q_1, b, Z)" /> となり、同様に入力 <InlineMath math="b" /> が残ったまま止まるので、受理されない。この PDA は、<InlineMath math="\{a^nb^n \mid n \ge 0\}" /> を受理する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="L_1 = \{a^nb^nc^m \mid n, m \ge 0\}" /> と <InlineMath math="L_2 = \{a^mb^nc^n \mid n, m \ge 0\}" /> を、それぞれ生成する文脈自由文法を与えよ。また、共通部分 <InlineMath math="L_1 \cap L_2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_1" /> は、次の文法で生成される。<InlineMath math="X" /> が <InlineMath math="a^nb^n" /> を、<InlineMath math="C" /> が <InlineMath math="c^m" /> を生成する。</p>
                        <BlockMath math="S \to XC, \qquad X \to aXb \mid \varepsilon, \qquad C \to cC \mid \varepsilon" />
                        <p><InlineMath math="L_2" /> は、次の文法で生成される。<InlineMath math="A" /> が <InlineMath math="a^m" /> を、<InlineMath math="Y" /> が <InlineMath math="b^nc^n" /> を生成する。</p>
                        <BlockMath math="S \to AY, \qquad A \to aA \mid \varepsilon, \qquad Y \to bYc \mid \varepsilon" />
                        <p>共通部分は、<InlineMath math="a, b" /> の個数が等しく、<InlineMath math="b, c" /> の個数も等しい語、すなわち <InlineMath math="L_1 \cap L_2 = \{a^nb^nc^n \mid n \ge 0\}" /> である。この言語は、文脈自由でない（問題 8 を参照。Proposition 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>言語 <InlineMath math="L = \{a^nb^nc^n \mid n \ge 0\}" /> が、文脈自由言語でないことを、文脈自由言語のポンプの補題を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> が文脈自由言語であると仮定し、ポンプの補題（Theorem 3.4-1）の定数を <InlineMath math="p" /> とする。語 <InlineMath math="z = a^pb^pc^p \in L" /> をとる。<InlineMath math="|z| \ge p" /> なので、<InlineMath math="z = uvwxy" />、<InlineMath math="|vwx| \le p" />、<InlineMath math="|vx| \ge 1" /> で、すべての <InlineMath math="i \ge 0" /> について <InlineMath math="uv^iwx^iy \in L" /> となる分解がある。</p>
                        <p className="mt-4"><InlineMath math="|vwx| \le p" /> なので、<InlineMath math="vwx" /> は、<InlineMath math="a" /> と <InlineMath math="c" /> の両方を含むことはできない（間に <InlineMath math="b^p" /> があり、その長さが <InlineMath math="p" /> である）。したがって、<InlineMath math="vx" /> に含まれる文字の種類は、高々 2 種類で、<InlineMath math="|vx| \ge 1" /> なので、少なくとも 1 種類は含まれる。</p>
                        <p className="mt-4"><InlineMath math="v" /> か <InlineMath math="x" /> が、2 種類の文字を含むとき、<InlineMath math="uv^2wx^2y" /> では、文字の並びが <InlineMath math="a^*b^*c^*" /> の形をなさなくなり、<InlineMath math="L" /> に属さない。そうでないとき、<InlineMath math="v, x" /> は、それぞれ 1 種類の文字だけからなる。<InlineMath math="i = 2" /> とすると、<InlineMath math="vx" /> に含まれる種類の文字の個数だけが増え、含まれない種類の文字の個数は変わらない。含まれる種類は 1 つか 2 つで、3 種類すべてではないので、3 つの文字の個数が等しくなくなり、<InlineMath math="uv^2wx^2y \notin L" /> である。</p>
                        <p className="mt-4">どちらの場合も、矛盾が生じる。したがって、<InlineMath math="L" /> は文脈自由言語でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>文脈自由文法 <InlineMath math="G : S \to SS \mid a" /> について、<InlineMath math="L(G) = \{a^k \mid k \ge 1\}" /> であることを示せ。また、<InlineMath math="G" /> が曖昧であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) 導出の長さに関する帰納法で、<InlineMath math="S \Rightarrow^* w" />（<InlineMath math="w" /> は終端記号だけの語）ならば、ある <InlineMath math="k \ge 1" /> で <InlineMath math="w = a^k" /> となることを示す。長さ 1 の導出は、規則 <InlineMath math="S \to a" /> だけで、<InlineMath math="w = a" /> である。長さ <InlineMath math="n \ge 2" /> の導出は、最初のステップが <InlineMath math="S \to SS" /> で、残りが、2 つの <InlineMath math="S" /> からの、長さの短い導出に分かれる（Theorem 3.1-1）。帰納法の仮定により、<InlineMath math="w = a^{k_1}a^{k_2}" />（<InlineMath math="k_1, k_2 \ge 1" />）となる。</p>
                        <p className="mt-4">逆に、<InlineMath math="k \ge 1" /> に関する帰納法で、<InlineMath math="S \Rightarrow^* a^k" /> を示す。<InlineMath math="k = 1" /> は、規則 <InlineMath math="S \to a" /> による。<InlineMath math="k \ge 2" /> のとき、<InlineMath math="S \Rightarrow SS" /> のあと、1 つ目の <InlineMath math="S" /> から <InlineMath math="a" />、2 つ目の <InlineMath math="S" /> から、帰納法の仮定により <InlineMath math="a^{k-1}" /> が導出される。よって <InlineMath math="L(G) = \{a^k \mid k \ge 1\}" /> である。</p>
                        <p className="mt-4">(2) 語 <InlineMath math="aaa" /> は、次の 2 つの異なる最左導出をもつ。</p>
                        <BlockMath math="\begin{aligned} &S \Rightarrow SS \Rightarrow aS \Rightarrow aSS \Rightarrow aaS \Rightarrow aaa, \\ &S \Rightarrow SS \Rightarrow SSS \Rightarrow aSS \Rightarrow aaS \Rightarrow aaa \end{aligned}" />
                        <p>2 つの導出は、2 番目のステップで、異なる規則を用いている。1 語に異なる最左導出が 2 つ以上ある文法は、曖昧である（Corollary 3.1-1）。したがって、<InlineMath math="G" /> は曖昧である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>文脈自由文法 <InlineMath math="G = (V, \Sigma, P, S)" /> に対し、各規則 <InlineMath math="A \to \alpha" /> の右辺を反転して <InlineMath math="A \to \alpha^R" /> とした規則の集合を <InlineMath math="P^R" /> とし、<InlineMath math="G^R = (V, \Sigma, P^R, S)" /> とおく。<InlineMath math="L(G^R) = L(G)^R" /> であることを示せ。ただし、<InlineMath math="L(G)^R = \{w^R \mid w \in L(G)\}" /> である。</p>
                    <ExerciseSolution>
                        <p>次の主張を示す：すべての非終端記号 <InlineMath math="A" /> と、終端記号だけの語 <InlineMath math="w" /> について、<InlineMath math="A \Rightarrow^*_G w" /> ならば <InlineMath math="A \Rightarrow^*_{G^R} w^R" /> である。</p>
                        <p className="mt-4">導出のステップ数 <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 1" /> のとき、<InlineMath math="A \to w" /> が <InlineMath math="P" /> の規則なので、<InlineMath math="A \to w^R" /> は <InlineMath math="P^R" /> の規則である。<InlineMath math="n \ge 2" /> のとき、最初のステップを <InlineMath math="A \to X_1 \cdots X_k" />（<InlineMath math="X_i" /> は終端記号か非終端記号）とする。語 <InlineMath math="w" /> は <InlineMath math="w = w_1 \cdots w_k" /> と分かれ、各 <InlineMath math="X_i" /> から <InlineMath math="w_i" /> が、ステップ数が <InlineMath math="n" /> より小さい導出で得られる（Theorem 3.1-1）。<InlineMath math="X_i" /> が終端記号なら <InlineMath math="w_i = X_i" /> で、<InlineMath math="w_i^R = w_i" /> である。<InlineMath math="X_i" /> が非終端記号なら、帰納法の仮定により、<InlineMath math="X_i \Rightarrow^*_{G^R} w_i^R" /> である。</p>
                        <p className="mt-4"><InlineMath math="P^R" /> には、規則 <InlineMath math="A \to X_k \cdots X_1" /> があるので、次の導出が得られる。</p>
                        <BlockMath math="A \Rightarrow_{G^R} X_k \cdots X_1 \Rightarrow^*_{G^R} w_k^R \cdots w_1^R = w^R" />
                        <p>よって主張が成り立つ。特に <InlineMath math="A = S" /> とすると、<InlineMath math="L(G)^R \subseteq L(G^R)" /> である。</p>
                        <p className="mt-4">逆の包含は、<InlineMath math="(G^R)^R = G" /> であることから、上の主張を <InlineMath math="G^R" /> に適用して得られる。<InlineMath math="w \in L(G^R)" /> ならば、<InlineMath math="w^R \in L((G^R)^R) = L(G)" /> であり、<InlineMath math="w = (w^R)^R \in L(G)^R" /> となる。以上により、<InlineMath math="L(G^R) = L(G)^R" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
