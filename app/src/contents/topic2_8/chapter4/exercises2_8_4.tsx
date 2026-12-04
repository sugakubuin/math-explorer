import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_8_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>正規部分群の定義を述べよ。また、それと同値な条件で、共役を用いて元ごとに確かめる形のものを述べよ。（Proposition 4.1-1）</p>
                    <ExerciseSolution>
                        <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="N" /> が、すべての <InlineMath math="g \in G" /> について <InlineMath math="gN = Ng" /> をみたすとき、<InlineMath math="N" /> を <InlineMath math="G" /> の正規部分群といい、<InlineMath math="N \trianglelefteq G" /> と書く（Definition 4.1-1）。</p>
                        <p className="mt-2">これは、すべての <InlineMath math="g \in G" /> と <InlineMath math="n \in N" /> について</p>
                        <BlockMath math="gng^{-1} \in N" />
                        <p className="mt-2">が成り立つことと同値である（Proposition 4.1-1 (4)）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="N \trianglelefteq G" /> のとき、商群 <InlineMath math="G/N" /> の演算を述べ、単位元と <InlineMath math="aN" /> の逆元を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G/N" /> は左剰余類全体の集合で、演算は</p>
                        <BlockMath math="(aN)(bN) = abN" />
                        <p className="mt-2">で定める。<InlineMath math="N" /> が正規部分群なので、この演算は代表の選び方によらない（Proposition 4.2-1）。単位元は <InlineMath math="N = eN" />、<InlineMath math="aN" /> の逆元は <InlineMath math="a^{-1}N" /> である（Theorem 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>単純群の定義を述べよ。また、<InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> は単純群であり、<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> は単純群でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>単位元だけからなる群でなく、正規部分群が <InlineMath math="\{e\}" /> と自分自身だけである群を単純群という（Definition 4.3-1）。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> の位数 <InlineMath math="7" /> は素数なので、ラグランジュの定理より部分群は <InlineMath math="\{\overline{0}\}" /> と全体だけであり、単純群である。<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では <InlineMath math="\{\overline{0}, \overline{3}\}" /> が部分群であり、アーベル群の部分群は正規なので（Proposition 4.1-2）、自明でない正規部分群をもつ。よって単純群でない。これは Theorem 4.3-1 とも整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="GL_2(\mathbb{R})" /> の対角行列全体 <InlineMath math="D = \{\mathrm{diag}(a, b) \mid ab \neq 0\}" /> は部分群であるが、正規部分群でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{diag}(a, b)\,\mathrm{diag}(c, d)^{-1} = \mathrm{diag}(a/c, b/d) \in D" /> であり、<InlineMath math="I \in D" /> なので、Proposition 2.1-3 より <InlineMath math="D \leq GL_2(\mathbb{R})" /> である。</p>
                        <p className="mt-2"><InlineMath math="g = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" />、<InlineMath math="d = \mathrm{diag}(1, 2)" /> とする。<InlineMath math="g^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}" /> であり</p>
                        <BlockMath math="gdg^{-1} = \begin{pmatrix} 1 & 2 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}" />
                        <p className="mt-2">は対角行列でない。Proposition 4.1-1 (4) の条件が成り立たないので、<InlineMath math="D" /> は正規部分群でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群 <InlineMath math="N = \langle \overline{6} \rangle" /> による商群 <InlineMath math="(\mathbb{Z}/12\mathbb{Z})/N" /> の位数を求めよ。さらに、この商群が巡回群であることを示し、その生成元を一つ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N = \{\overline{0}, \overline{6}\}" /> であり、<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> はアーベル群なので <InlineMath math="N" /> は正規部分群である（Proposition 4.1-2）。商群の位数は <InlineMath math="[\mathbb{Z}/12\mathbb{Z} : N] = 12/2 = 6" /> である（Theorem 4.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{Z}/12\mathbb{Z} = \langle \overline{1} \rangle" /> は巡回群なので、Proposition 4.2-2 (2) より商群も巡回群であり、<InlineMath math="\overline{1} + N" /> が生成元である。実際、<InlineMath math="k(\overline{1} + N) = \overline{k} + N" /> が単位元 <InlineMath math="N" /> になるのは <InlineMath math="\overline{k} \in \{\overline{0}, \overline{6}\}" />、すなわち <InlineMath math="k \equiv 0, 6 \pmod{12}" /> のときなので、<InlineMath math="\overline{1} + N" /> の位数は <InlineMath math="6" /> であり、商群全体を生成する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="S_3" /> において交換子 <InlineMath math="[(1\,2), (1\,3)]" /> を計算し、交換子群 <InlineMath math="[S_3, S_3]" /> を求めよ。ただし <InlineMath math="[a, b] = aba^{-1}b^{-1}" />、積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す置換とする。</p>
                    <ExerciseSolution>
                        <p>互換は自分自身が逆元なので</p>
                        <BlockMath math="\begin{aligned} [(1\,2), (1\,3)] &= (1\,2)(1\,3)(1\,2)(1\,3) \\ &= \bigl((1\,2)(1\,3)\bigr)^2 = (1\,3\,2)^2 \\ &= (1\,2\,3) \end{aligned}" />
                        <p className="mt-2">である（<InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" />）。よって <InlineMath math="[S_3, S_3]" /> は <InlineMath math="(1\,2\,3)" /> を含み、<InlineMath math="N = \langle (1\,2\,3) \rangle = \{e, (1\,2\,3), (1\,3\,2)\} \subset [S_3, S_3]" /> である（Definition 4.4-1）。</p>
                        <p className="mt-2">一方、<InlineMath math="N" /> は指数 <InlineMath math="2" /> なので正規部分群であり（Proposition 3.4-2）、<InlineMath math="S_3/N" /> は位数 <InlineMath math="2" /> の群なので巡回群、とくにアーベル群である。Proposition 4.4-2 より <InlineMath math="[S_3, S_3] \subset N" /> である。以上より <InlineMath math="[S_3, S_3] = \langle (1\,2\,3) \rangle" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbb{R}^{\times}" /> の部分群 <InlineMath math="\mathbb{R}_{>0}" /> が正規部分群であることを示し、商群 <InlineMath math="\mathbb{R}^{\times}/\mathbb{R}_{>0}" /> の元をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}^{\times}" /> はアーベル群なので、部分群 <InlineMath math="\mathbb{R}_{>0}" /> は正規部分群である（Proposition 4.1-2）。</p>
                        <p className="mt-2"><InlineMath math="a > 0" /> なら <InlineMath math="a\mathbb{R}_{>0} = \mathbb{R}_{>0}" />、<InlineMath math="a < 0" /> なら <InlineMath math="a\mathbb{R}_{>0}" /> は負の実数全体 <InlineMath math="= (-1)\mathbb{R}_{>0}" /> である。よって商群の元は</p>
                        <BlockMath math="\mathbb{R}_{>0}, \qquad (-1)\mathbb{R}_{>0}" />
                        <p className="mt-2">の 2 個であり、<InlineMath math="\bigl((-1)\mathbb{R}_{>0}\bigr)^2 = \mathbb{R}_{>0}" /> である。商群は位数 <InlineMath math="2" /> の群で、元は「正か負か」という符号に対応している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="H" /> が有限群で、<InlineMath math="G" /> の位数 <InlineMath math="|H|" /> の部分群は <InlineMath math="H" /> だけであるとする。このとき <InlineMath math="H \trianglelefteq G" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g \in G" /> を任意にとる。<InlineMath math="gHg^{-1} = \{ghg^{-1} \mid h \in H\}" /> は <InlineMath math="G" /> の部分群である。実際、<InlineMath math="e \in gHg^{-1}" /> であり、<InlineMath math="(gh_1g^{-1})(gh_2g^{-1})^{-1} = g(h_1h_2^{-1})g^{-1} \in gHg^{-1}" /> である（Proposition 2.1-3）。</p>
                        <p className="mt-2">また、<InlineMath math="h \mapsto ghg^{-1}" /> は <InlineMath math="H" /> から <InlineMath math="gHg^{-1}" /> への全射で、<InlineMath math="ghg^{-1} = gh'g^{-1}" /> なら簡約法則より <InlineMath math="h = h'" /> なので単射である。よって <InlineMath math="|gHg^{-1}| = |H|" /> である。</p>
                        <p className="mt-2">仮定より位数 <InlineMath math="|H|" /> の部分群は <InlineMath math="H" /> だけなので <InlineMath math="gHg^{-1} = H" /> である。これがすべての <InlineMath math="g" /> で成り立つので、Proposition 4.1-1 より <InlineMath math="H \trianglelefteq G" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="N \trianglelefteq G" /> で <InlineMath math="[G : N] = m" />（有限）とする。すべての <InlineMath math="g \in G" /> について <InlineMath math="g^m \in N" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>商群 <InlineMath math="G/N" /> は位数 <InlineMath math="[G : N] = m" /> の群である（Theorem 4.2-1）。Corollary 3.2-1 より、<InlineMath math="G/N" /> の任意の元 <InlineMath math="x" /> について <InlineMath math="x^m" /> は単位元 <InlineMath math="N" /> に等しい。<InlineMath math="x = gN" /> とすると、商群の演算の定義から帰納法により <InlineMath math="(gN)^m = g^mN" /> なので</p>
                        <BlockMath math="g^mN = N" />
                        <p className="mt-2">であり、Corollary 3.1-1 より <InlineMath math="g^m \in N" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="G" /> を可解群、<InlineMath math="N \trianglelefteq G" /> とする。商群 <InlineMath math="G/N" /> も可解群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\bar{G} = G/N" /> とおく。商群の演算より、<InlineMath math="a, b \in G" /> について</p>
                        <BlockMath math="\begin{aligned} [aN, bN] &= (aN)(bN)(aN)^{-1}(bN)^{-1} \\ &= aba^{-1}b^{-1}N = [a, b]N \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="k" /> についての帰納法で、<InlineMath math="\bar{G}^{(k)} = \{gN \mid g \in G^{(k)}\}" /> を示す（Definition 4.4-2）。<InlineMath math="k = 0" /> では両辺とも <InlineMath math="\bar{G}" /> である。<InlineMath math="k" /> で成り立つとする。<InlineMath math="\bar{G}^{(k+1)}" /> は <InlineMath math="\bar{G}^{(k)}" /> の元どうしの交換子で生成され、上の式と帰納法の仮定より、生成元は <InlineMath math="[a, b]N" />（<InlineMath math="a, b \in G^{(k)}" />）の形の元全体である。Proposition 2.4-3 より、<InlineMath math="\bar{G}^{(k+1)}" /> の元は生成元とその逆元の有限個の積である。商群では <InlineMath math="(g_1N)(g_2N) = g_1g_2N" />、<InlineMath math="(gN)^{-1} = g^{-1}N" /> なので、そのような積は <InlineMath math="gN" />（<InlineMath math="g" /> は <InlineMath math="G^{(k)}" /> の交換子とその逆元の有限個の積）の形の元全体であり、再び Proposition 2.4-3 より、<InlineMath math="g" /> はちょうど <InlineMath math="G^{(k+1)}" /> の元全体を動く。よって <InlineMath math="\bar{G}^{(k+1)} = \{gN \mid g \in G^{(k+1)}\}" /> である。</p>
                        <p className="mt-2"><InlineMath math="G" /> は可解なので <InlineMath math="G^{(r)} = \{e\}" /> となる <InlineMath math="r" /> がある。このとき <InlineMath math="\bar{G}^{(r)} = \{eN\} = \{N\}" /> は単位元だけからなり、<InlineMath math="\bar{G}" /> は可解群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
