import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>命題論理の付値 <InlineMath math="v" /> のもとで、<InlineMath math="\varphi \to \psi" /> が偽になるのはどのような場合かを述べ、<InlineMath math="p \to (q \to p)" /> がトートロジーであることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v(\varphi \to \psi) = \mathrm{F}" /> となるのは、<InlineMath math="v(\varphi) = \mathrm{T}" /> かつ <InlineMath math="v(\psi) = \mathrm{F}" /> のとき、そのときに限る（Definition 1.1-3）。</p>
                        <p><InlineMath math="p \to (q \to p)" /> が偽になるには、<InlineMath math="p" /> が真で <InlineMath math="q \to p" /> が偽でなければならない。しかし <InlineMath math="q \to p" /> が偽ならば <InlineMath math="p" /> は偽であり、矛盾する。よってすべての付値で真である（Definition 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>トートロジー、矛盾式、充足可能な論理式の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての付値で真になる論理式がトートロジー、すべての付値で偽になる論理式が矛盾式、少なくとも一つの付値で真になる論理式が充足可能な論理式である（Definition 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>論理式の集合 <InlineMath math="\Gamma" /> から <InlineMath math="\varphi" /> の形式的証明とはどのような列かを述べよ。ただし推論規則はモーダス・ポネンスのみとする。</p>
                    <ExerciseSolution>
                        <p>有限列 <InlineMath math="\alpha_1, \dots, \alpha_n = \varphi" /> であって、各 <InlineMath math="\alpha_i" /> が、公理であるか、<InlineMath math="\Gamma" /> の要素であるか、前にある <InlineMath math="\alpha_j" /> と <InlineMath math="\alpha_j \to \alpha_i" /> からモーダス・ポネンスで得られるものである（Definition 1.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="(p \to r) \land (q \to r)" /> と <InlineMath math="(p \lor q) \to r" /> が論理的に同値であることを、同値変形で示せ。</p>
                    <ExerciseSolution>
                        <p>含意の書き換え、分配法則、ド・モルガンの法則（Proposition 1.2-2）と置換定理（Theorem 1.2-1）を使う。</p>
                        <BlockMath math="\begin{aligned} (p \to r) \land (q \to r) &\equiv (\neg p \lor r) \land (\neg q \lor r) \\ &\equiv (\neg p \land \neg q) \lor r \\ &\equiv \neg(p \lor q) \lor r \\ &\equiv (p \lor q) \to r \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>3変数の関数で、<InlineMath math="p, q, r" /> のうち真であるものがちょうど2つのときに真となるものを、選言標準形で表せ。</p>
                    <ExerciseSolution>
                        <p>値が真になる組は、<InlineMath math="(\mathrm{T}, \mathrm{T}, \mathrm{F})" />、<InlineMath math="(\mathrm{T}, \mathrm{F}, \mathrm{T})" />、<InlineMath math="(\mathrm{F}, \mathrm{T}, \mathrm{T})" /> の3つである。Theorem 1.2-2 の構成により、次の式を得る。</p>
                        <BlockMath math="\begin{aligned} &(p \land q \land \neg r) \\ &\quad \lor (p \land \neg q \land r) \\ &\quad \lor (\neg p \land q \land r) \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>公理 (H1) <InlineMath math="\alpha \to (\beta \to \alpha)" />、(H2)、モーダス・ポネンスと演繹定理を用いて、<InlineMath math="\{\varphi \to (\psi \to \chi),\ \psi\} \vdash \varphi \to \chi" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>仮定に <InlineMath math="\varphi" /> を加えた <InlineMath math="\{\varphi \to (\psi \to \chi),\ \psi,\ \varphi\}" /> を考える。<InlineMath math="\varphi" /> と <InlineMath math="\varphi \to (\psi \to \chi)" /> にモーダス・ポネンスを使うと <InlineMath math="\psi \to \chi" /> を得る。これと <InlineMath math="\psi" /> から <InlineMath math="\chi" /> を得る。演繹定理（Theorem 1.3-1）により、<InlineMath math="\{\varphi \to (\psi \to \chi),\ \psi\} \vdash \varphi \to \chi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\vdash (p \to q) \to (q \to p)" /> が成り立たないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v(p) = \mathrm{F}" />、<InlineMath math="v(q) = \mathrm{T}" /> とする。このとき <InlineMath math="v(p \to q) = \mathrm{T}" />、<InlineMath math="v(q \to p) = \mathrm{F}" /> なので、全体は偽である。したがってこの式はトートロジーでなく、健全性定理（Theorem 1.4-1）の対偶により証明できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>二項結合子 <InlineMath math="\mid" /> を「<InlineMath math="\varphi \mid \psi" /> が偽になるのは <InlineMath math="\varphi, \psi" /> がともに真のときに限る」と定める（シェーファーの棒記号）。任意の真理関数が <InlineMath math="\mid" /> だけを使う論理式で表せることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>定義から <InlineMath math="\varphi \mid \psi \equiv \neg(\varphi \land \psi)" /> である。したがって次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \neg\varphi &\equiv \varphi \mid \varphi, \\ \varphi \land \psi &\equiv (\varphi \mid \psi) \mid (\varphi \mid \psi), \\ \varphi \lor \psi &\equiv (\varphi \mid \varphi) \mid (\psi \mid \psi) \end{aligned}" />
                        <p>第3式は、右辺が <InlineMath math="\neg(\neg\varphi \land \neg\psi)" /> であり、ド・モルガンの法則から <InlineMath math="\varphi \lor \psi" /> に同値なことによる。任意の真理関数は <InlineMath math="\neg, \land, \lor" /> の論理式で表せる（Theorem 1.2-2）。その論理式の結合子を内側から順に上の右辺で置き換えると、置換定理（Theorem 1.2-1）により値は変わらない。よって <InlineMath math="\mid" /> だけで表せる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="\neg" /> と <InlineMath math="\to" /> で書かれた論理式について、<InlineMath math="\vdash (\varphi \to \psi) \to (\neg\psi \to \neg\varphi)" /> を証明せよ。ただし演繹定理と、<InlineMath math="\{\neg\neg\varphi\} \vdash \varphi" />、<InlineMath math="\{\varphi\} \vdash \neg\neg\varphi" />、公理 (H3) <InlineMath math="(\neg\alpha \to \neg\beta) \to (\beta \to \alpha)" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="\{\varphi \to \psi\} \vdash \neg\neg\varphi \to \neg\neg\psi" /> を示す。<InlineMath math="\{\varphi \to \psi,\ \neg\neg\varphi\}" /> から、二重否定の除去により <InlineMath math="\varphi" />、モーダス・ポネンスにより <InlineMath math="\psi" />、二重否定の導入により <InlineMath math="\neg\neg\psi" /> が得られる（Proposition 1.3-1）。演繹定理（Theorem 1.3-1）により主張を得る。</p>
                        <p>次に (H3) で <InlineMath math="\alpha = \neg\varphi" />、<InlineMath math="\beta = \neg\psi" /> とすると、</p>
                        <BlockMath math="(\neg\neg\varphi \to \neg\neg\psi) \to (\neg\psi \to \neg\varphi)" />
                        <p>は公理である。モーダス・ポネンスにより <InlineMath math="\{\varphi \to \psi\} \vdash \neg\psi \to \neg\varphi" /> となる。もう一度演繹定理を使えば結論を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>各自然数 <InlineMath math="n" /> に命題変数 <InlineMath math="p_n" /> を用意する。論理式の集合 <InlineMath math="\Gamma" /> の任意の有限部分集合が充足可能ならば <InlineMath math="\Gamma" /> が充足可能であることを使って、次を証明せよ。「可算無限個の頂点をもつグラフの任意の有限部分グラフが2色で彩色できる（隣り合う頂点が異なる色になる）ならば、グラフ全体も2色で彩色できる。」</p>
                    <ExerciseSolution>
                        <p>頂点を <InlineMath math="0, 1, 2, \dots" />、辺の集合を <InlineMath math="E" /> とする。命題変数 <InlineMath math="p_n" /> は「頂点 <InlineMath math="n" /> は赤である」を表すとし（偽なら青）、次の集合を考える。</p>
                        <BlockMath math="\Gamma = \{ \neg(p_m \leftrightarrow p_n) \mid \{m, n\} \in E \}" />
                        <p><InlineMath math="\Gamma" /> の有限部分集合 <InlineMath math="\Gamma_0" /> に現れる頂点は有限個である。それらを頂点とする部分グラフは仮定により2色で彩色できるので、その彩色に対応する付値は <InlineMath math="\Gamma_0" /> をすべて真にする。よって <InlineMath math="\Gamma_0" /> は充足可能である。</p>
                        <p>コンパクト性定理（Corollary 1.4-1）により、<InlineMath math="\Gamma" /> 全体を真にする付値 <InlineMath math="v" /> がある。<InlineMath math="v(p_n) = \mathrm{T}" /> なら赤、<InlineMath math="\mathrm{F}" /> なら青と塗れば、どの辺 <InlineMath math="\{m, n\}" /> でも <InlineMath math="v(p_m) \neq v(p_n)" /> であるから、これは全体の彩色である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
