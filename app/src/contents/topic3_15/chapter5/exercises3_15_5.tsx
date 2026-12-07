import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>一階述語論理の完全性定理を述べ、無矛盾な理論についてのどのような主張と結び付くかを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Gamma \models \varphi" /> ならば <InlineMath math="\Gamma \vdash \varphi" /> である（Theorem 5.1-1）。この定理の核心は、「無矛盾な理論はモデルをもつ」という主張（Theorem 5.2-2）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>極大無矛盾な理論の定義と、証人をもつ理論の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>無矛盾で、すべての文 <InlineMath math="\sigma" /> について <InlineMath math="\sigma" /> か <InlineMath math="\neg\sigma" /> を含む理論が極大無矛盾である。自由変数が高々 <InlineMath math="x" /> の任意の <InlineMath math="\varphi" /> について、<InlineMath math="\exists x\, \varphi \to \varphi[c/x]" /> が属するような定数 <InlineMath math="c" /> がある理論は、証人をもつ（Definition 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>コンパクト性定理と、下方レーベンハイム＝スコーレムの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>理論の任意の有限部分集合がモデルをもてば、全体がモデルをもつ（Theorem 5.3-1）。可算な言語の理論がモデルをもてば、高々可算なモデルをもつ（Theorem 5.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>言語 <InlineMath math="\{<\}" /> の理論 <InlineMath math="T" /> を全順序の公理とする。「無限下降列 <InlineMath math="a_0 > a_1 > a_2 > \cdots" /> をもたない」という性質は、一階の理論で表せないことを、<InlineMath math="\mathrm{Th}(\mathbb{N}, <)" /> に新しい定数を加えて示せ。</p>
                    <ExerciseSolution>
                        <p>定数 <InlineMath math="c_0, c_1, \dots" /> を加え、<InlineMath math="T' = \mathrm{Th}(\mathbb{N}, <) \cup \{c_{n+1} < c_n \mid n \in \mathbb{N}\}" /> とする。有限部分集合は、十分大きい自然数から下る有限列で満たせる。コンパクト性定理（Theorem 5.3-1）により <InlineMath math="T'" /> にはモデルがあり、その中に無限下降列がある。したがって、<InlineMath math="(\mathbb{N}, <)" /> で真な文をすべて満たしながら無限下降列をもつ構造があるので、この性質は一階の理論では表せない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>理論 <InlineMath math="T" /> と文 <InlineMath math="\sigma" /> が、「<InlineMath math="\sigma" /> は <InlineMath math="T" /> のすべての無限モデルで真」を満たすとする。このとき、ある <InlineMath math="N" /> が存在して、<InlineMath math="\sigma" /> は元が <InlineMath math="N" /> 個以上の <InlineMath math="T" /> のすべてのモデルで真であることを示せ。</p>
                    <ExerciseSolution>
                        <p>仮定により <InlineMath math="T \cup \{\lambda_n \mid n \geq 2\} \models \sigma" /> である。帰結の有限性（Corollary 5.3-1）により、有限個の <InlineMath math="T" /> の文と <InlineMath math="\lambda_2, \dots, \lambda_N" /> から <InlineMath math="\sigma" /> が帰結する。元が <InlineMath math="N" /> 個以上の <InlineMath math="T" /> のモデルはこれらをすべて満たすので、<InlineMath math="\sigma" /> が真である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>言語 <InlineMath math="\{c_n \mid n \in \mathbb{N}\}" /> の理論 <InlineMath math="T = \{c_m \neq c_n \mid m \neq n\}" /> は、<InlineMath math="\aleph_0" />-範疇的でないが <InlineMath math="\aleph_1" />-範疇的であることを示せ。</p>
                    <ExerciseSolution>
                        <p>モデルは、相異なる元 <InlineMath math="c_n^{\mathcal{M}}" /> と、残りの元からなる集合である。モデルの同型類は、残りの元の濃度で決まる。可算モデルでは、残りが <InlineMath math="0" /> 個の場合と <InlineMath math="1" /> 個の場合などがあり、互いに同型でない。濃度 <InlineMath math="\aleph_1" /> のモデルでは、定数の解釈は可算個なので、残りの濃度は必ず <InlineMath math="\aleph_1" /> である。残りの間の全単射と定数の対応を合わせれば、同型写像が得られる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>上の問いの理論 <InlineMath math="T" /> が完全であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> は無限個の相異なる元を要求するので、有限モデルをもたない。言語は可算で、<InlineMath math="\aleph_1" />-範疇的である。ウォシュ＝ヴォートの判定法（Theorem 5.4-3）により、<InlineMath math="T" /> は完全である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={8}>
                    <p>節 <InlineMath math="\{P(x), Q(x)\}" />、<InlineMath math="\{\neg P(a)\}" />、<InlineMath math="\{\neg Q(y), R(f(y))\}" />、<InlineMath math="\{\neg R(z)\}" /> の集合が充足不可能であることを、導出によって示せ。ここで <InlineMath math="x, y, z" /> は変数、<InlineMath math="a" /> は定数である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{P(x), Q(x)\}" /> と <InlineMath math="\{\neg P(a)\}" /> を mgu <InlineMath math="x \mapsto a" /> で導出して <InlineMath math="\{Q(a)\}" /> を得る。</p>
                        <p><InlineMath math="\{Q(a)\}" /> と <InlineMath math="\{\neg Q(y), R(f(y))\}" /> を <InlineMath math="y \mapsto a" /> で導出して <InlineMath math="\{R(f(a))\}" /> を得る。</p>
                        <p>最後に <InlineMath math="\{\neg R(z)\}" /> と <InlineMath math="z \mapsto f(a)" /> で導出して空節を得る。Theorem 5.5-3 より、この節の集合は充足不可能である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={9}>
                    <p>体の理論を <InlineMath math="T_{\mathrm{fld}}" /> とする。文 <InlineMath math="\sigma" /> が標数 <InlineMath math="0" /> のすべての体で成り立つならば、ある <InlineMath math="N" /> が存在して、<InlineMath math="\sigma" /> は標数が <InlineMath math="N" /> より大きいすべての体で成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>素数 <InlineMath math="p" /> に対し、<InlineMath math="\chi_p" /> を「<InlineMath math="1" /> を <InlineMath math="p" /> 回足すと <InlineMath math="0" /> でない」という文とする。<InlineMath math="T_0 = T_{\mathrm{fld}} \cup \{\chi_p \mid p \text{ は素数}\}" /> のモデルは、ちょうど標数 <InlineMath math="0" /> の体である。仮定から <InlineMath math="T_0 \models \sigma" /> である。</p>
                        <p>帰結の有限性（Corollary 5.3-1）により、有限個の <InlineMath math="\chi_p" /> と体の公理から <InlineMath math="\sigma" /> が帰結する。そこに現れる素数の最大値を <InlineMath math="N" /> とする。標数が <InlineMath math="N" /> より大きい素数の体は、これらの <InlineMath math="\chi_p" /> をすべて満たし、標数 <InlineMath math="0" /> の体も満たす。したがって、そのような体では <InlineMath math="\sigma" /> が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>グラフ（2項述語 <InlineMath math="E" />）が連結であるという性質は、一階の文の集合では表せないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>連結なグラフの全体がちょうどモデルの全体となる理論 <InlineMath math="T" /> があると仮定する。定数 <InlineMath math="a, b" /> を加え、各 <InlineMath math="n" /> について「<InlineMath math="a" /> から <InlineMath math="b" /> への長さ <InlineMath math="n" /> 以下の道がない」を述べる文 <InlineMath math="\delta_n" /> をとる。<InlineMath math="\delta_n" /> は、量化子 <InlineMath math="n - 1" /> 個以下を使って一階で書ける。</p>
                        <p><InlineMath math="T' = T \cup \{\delta_n \mid n \geq 1\}" /> の有限部分集合は、十分長い道のグラフ（連結）の両端を <InlineMath math="a, b" /> と解釈すれば満たせる。コンパクト性定理（Theorem 5.3-1）により <InlineMath math="T'" /> はモデル <InlineMath math="G" /> をもつ。<InlineMath math="G" /> は <InlineMath math="T" /> のモデルなので連結であり、<InlineMath math="a" /> から <InlineMath math="b" /> へ有限の長さの道がある。しかし、すべての <InlineMath math="\delta_n" /> を満たすので、そのような道はない。矛盾である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={11}>
                    <p>可算な言語の理論 <InlineMath math="T" /> が完全でないならば、<InlineMath math="T" /> の高々可算なモデルで、互いにある文の真偽が異なる2つが存在することを証明せよ。ただし <InlineMath math="T" /> は無矛盾とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> は無矛盾で完全でないので、<InlineMath math="T \vdash \sigma" /> でも <InlineMath math="T \vdash \neg\sigma" /> でもない文 <InlineMath math="\sigma" /> がある。Theorem 4.2-1 (3) の対偶により、<InlineMath math="T \cup \{\neg\sigma\}" /> と <InlineMath math="T \cup \{\sigma\}" /> はともに無矛盾である。モデル存在定理（Theorem 5.2-2）により、それぞれ高々可算なモデル <InlineMath math="\mathcal{M}_1, \mathcal{M}_2" /> がある。両者は <InlineMath math="T" /> のモデルで、<InlineMath math="\sigma" /> の真偽が異なる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={12}>
                    <p>言語は等号をもたず、定数記号をもつとする。<InlineMath math="\psi(\bar{x})" /> を量化子を含まない論理式とする。<InlineMath math="\exists \bar{x}\, \psi(\bar{x})" /> が妥当ならば、有限個の基礎項の組 <InlineMath math="\bar{t}_1, \dots, \bar{t}_n" /> で <InlineMath math="\psi(\bar{t}_1) \lor \cdots \lor \psi(\bar{t}_n)" /> が妥当になるものがあることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\exists \bar{x}\, \psi" /> が妥当なので、その否定と同値な全称の文 <InlineMath math="\forall \bar{x}\, \neg\psi(\bar{x})" /> は充足不可能である。エルブランの定理（Theorem 5.5-1）より、有限個の基礎例 <InlineMath math="\neg\psi(\bar{t}_1), \dots, \neg\psi(\bar{t}_n)" /> の集合が充足不可能である。したがって、どの構造もある <InlineMath math="i" /> について <InlineMath math="\psi(\bar{t}_i)" /> を満たす。これは <InlineMath math="\psi(\bar{t}_1) \lor \cdots \lor \psi(\bar{t}_n)" /> が妥当であることを意味する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
