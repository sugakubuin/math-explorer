import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_13_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>自由積 <InlineMath math="\mathbb{Z} * \mathbb{Z} = \langle a, b \mid\ \rangle" /> の元 <InlineMath math="x = a b a^{-1}" />、<InlineMath math="y = a b^{-1} a" /> について、積 <InlineMath math="xy" /> と <InlineMath math="x^{-1}" /> を、簡約語で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="xy = a b a^{-1} \cdot a b^{-1} a" /> で、<InlineMath math="a^{-1}a" /> を消すと <InlineMath math="a b b^{-1} a" />、さらに <InlineMath math="b b^{-1}" /> を消して <InlineMath math="xy = a a = a^2" /> である。</p>
                        <p className="mt-4"><InlineMath math="x^{-1} = (a b a^{-1})^{-1} = a b^{-1} a^{-1}" /> である（Theorem 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>円周に 2-胞体を、接着写像 <InlineMath math="\varphi(z) = z^3" /> で貼り付けた空間 <InlineMath math="Y = S^1 \cup_\varphi D^2" /> の基本群を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi_1(S^1, 1) = \mathbb{Z}" /> で、<InlineMath math="\omega = [\varphi \circ e] = [t \mapsto e^{6\pi i t}]" /> は、巻き数 3 の元である。Theorem 4.3-1 により、</p>
                        <BlockMath math="\pi_1(Y) \cong \mathbb{Z}/\langle\!\langle 3 \rangle\!\rangle = \mathbb{Z}/3\mathbb{Z}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>胞体の接着 <InlineMath math="X \cup_\varphi D^n" /> の定義を述べよ。また、<InlineMath math="X = S^1" />、<InlineMath math="\varphi = \mathrm{id}_{S^1}" /> のとき、<InlineMath math="X \cup_\varphi D^2" /> は何と同相か。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X \sqcup D^n" /> で、<InlineMath math="u \in S^{n-1} = \partial D^n" /> と <InlineMath math="\varphi(u) \in X" /> を同一視した商空間である（Definition 4.3-1）。<InlineMath math="\varphi = \mathrm{id}_{S^1}" /> のとき、<InlineMath math="D^2" /> の境界が <InlineMath math="S^1" /> と点ごとに同一視されるから、<InlineMath math="X \cup_\varphi D^2 \cong D^2" /> である（Example 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>群 <InlineMath math="G = \langle a, b \mid a^2 = b^3 \rangle" /> について、<InlineMath math="a^2" /> は <InlineMath math="G" /> の中心に属することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a^2" /> は <InlineMath math="a" /> と可換である。また、関係式より <InlineMath math="a^2 = b^3" /> で、<InlineMath math="b^3" /> は <InlineMath math="b" /> と可換であるから、<InlineMath math="a^2" /> は <InlineMath math="b" /> とも可換である。<InlineMath math="G" /> は <InlineMath math="a, b" /> で生成されるから、<InlineMath math="a^2" /> は <InlineMath math="G" /> のすべての元と可換で、中心に属する（Example 4.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>1 点 <InlineMath math="q" /> で <InlineMath math="S^2" /> と <InlineMath math="S^1" /> を貼り合わせた空間 <InlineMath math="X = S^2 \vee S^1" /> の基本群を、ファン・カンペンの定理から求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^2" /> 側の点 <InlineMath math="p \ne q" /> と、<InlineMath math="S^1" /> 側の点 <InlineMath math="r \ne q" /> を選び、<InlineMath math="U = X \setminus \{r\}" />、<InlineMath math="V = X \setminus \{p\}" /> とおく。<InlineMath math="U" /> は <InlineMath math="S^2" /> に、<InlineMath math="S^1 \setminus \{r\}" />（開区間）が <InlineMath math="q" /> で付いたものであるから、<InlineMath math="S^2" /> に変形レトラクトする。<InlineMath math="V" /> は <InlineMath math="S^2 \setminus \{p\} \cong \mathbb{R}^2" /> と <InlineMath math="S^1" /> が <InlineMath math="q" /> で付いたもので、<InlineMath math="\mathbb{R}^2" /> を <InlineMath math="q" /> に縮めることで <InlineMath math="S^1" /> に変形レトラクトする。</p>
                        <p className="mt-4"><InlineMath math="U \cap V = (S^2 \setminus \{p\}) \vee (S^1 \setminus \{r\})" /> は、開円板と開区間を <InlineMath math="q" /> で貼り合わせたもので、<InlineMath math="q" /> に縮められるから、可縮で弧状連結である。<InlineMath math="\pi_1(U) = \pi_1(S^2) = 1" />（Example 4.2-1）、<InlineMath math="\pi_1(V) = \pi_1(S^1) = \mathbb{Z}" /> であるから、Theorem 4.2-1 により、<InlineMath math="\pi_1(X) \cong 1 *_{1} \mathbb{Z} = \mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>自由群 <InlineMath math="F_2 = \langle a, b \rangle" /> で、<InlineMath math="aba^{-1}b^{-1} \ne 1" /> であること、したがって <InlineMath math="F_2" /> が非可換であることを、簡約語の一意性から示せ。</p>
                    <ExerciseSolution>
                        <p>語 <InlineMath math="aba^{-1}b^{-1}" /> は、隣り合う文字が互いに逆元になることがなく、簡約語である。空語も簡約語で、各元はただ 1 つの簡約語で表される（Theorem 4.1-1）。したがって <InlineMath math="aba^{-1}b^{-1} \ne 1" /> で、<InlineMath math="ab \ne ba" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>群 <InlineMath math="\langle a, b \mid aba^{-1}b^{-1} \rangle" /> が <InlineMath math="\mathbb{Z}^2" /> と同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Theta(a) = (1, 0)" />、<InlineMath math="\Theta(b) = (0, 1)" /> は、<InlineMath math="\mathbb{Z}^2" /> が可換であるから、関係式 <InlineMath math="aba^{-1}b^{-1}" /> を <InlineMath math="0" /> に送り、準同型 <InlineMath math="\Theta : G \to \mathbb{Z}^2" /> を定める。関係式から <InlineMath math="ab = ba" /> で、<InlineMath math="G" /> は可換であるから、任意の元は <InlineMath math="a^m b^n" /> と書ける。<InlineMath math="\Theta(a^m b^n) = (m, n)" /> であるから、<InlineMath math="\Theta" /> は全射で、<InlineMath math="\Theta(a^m b^n) = 0" /> ならば <InlineMath math="m = n = 0" /> で単射である。したがって <InlineMath math="G \cong \mathbb{Z}^2" /> である（Example 4.3-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="G, H" /> を、自明でない群とし、<InlineMath math="g \in G \setminus \{1\}" />、<InlineMath math="h \in H \setminus \{1\}" /> とする。自由積 <InlineMath math="G * H" /> の元 <InlineMath math="gh" /> が、無限の位数をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geqq 1" /> に対し、<InlineMath math="(gh)^n = g\,h\,g\,h \cdots g\,h" /> は、<InlineMath math="G \setminus \{1\}" /> と <InlineMath math="H \setminus \{1\}" /> の元が交互に並んだ長さ <InlineMath math="2n" /> の語である。これは簡約語で、長さが <InlineMath math="2n \geqq 2" /> であるから、空語と異なる。簡約語の一意性（Theorem 4.1-1）により、<InlineMath math="(gh)^n \ne 1" /> である。したがって <InlineMath math="gh" /> は無限の位数をもつ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>位相空間 <InlineMath math="X" /> が、2 つの開集合 <InlineMath math="U, V" /> の和で、<InlineMath math="U, V, U \cap V" /> が弧状連結で、<InlineMath math="V" /> が単連結であるとする。このとき、包含写像が導く <InlineMath math="\pi_1(U) \to \pi_1(X)" /> は全射で、その核は、<InlineMath math="\pi_1(U \cap V)" /> の像が生成する正規部分群であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G = \pi_1(U)" />、<InlineMath math="K = \pi_1(U \cap V)" />、<InlineMath math="\varphi = i_U : K \to G" /> とおく。Theorem 4.2-1 により、<InlineMath math="\pi_1(X) \cong G *_K 1" /> で、これは融合積の定義により</p>
                        <BlockMath math="(G * 1)\,/\,\langle\!\langle\, \varphi(k)\,\psi(k)^{-1} : k \in K \,\rangle\!\rangle" />
                        <p>である。<InlineMath math="\psi : K \to 1" /> は自明であるから、関係式は <InlineMath math="\varphi(k) = 1" /> で、<InlineMath math="G * 1 = G" /> であるから、<InlineMath math="\pi_1(X) \cong G/\langle\!\langle \varphi(K) \rangle\!\rangle" /> である。この同型は <InlineMath math="j_U" /> が導くから、<InlineMath math="j_U" /> は全射で、核は <InlineMath math="\varphi(K)" /> を含む最小の正規部分群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="X" /> を弧状連結とし、接着写像 <InlineMath math="\varphi : S^1 \to X" /> が、連続写像 <InlineMath math="\Phi : D^2 \to X" /> に拡張できるとき、<InlineMath math="Y = X \cup_\varphi D^2" /> について、包含写像は同型 <InlineMath math="\pi_1(X, x_0) \cong \pi_1(Y, x_0)" /> を導くことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 4.3-1 により、<InlineMath math="\omega = [c * (\varphi \circ e) * \bar{c}]" /> が自明であることを示せばよい（<InlineMath math="c" /> は <InlineMath math="x_0" /> から <InlineMath math="\varphi(1)" /> への道）。</p>
                        <p className="mt-4"><InlineMath math="\varphi \circ e = \Phi \circ e" /> で、<InlineMath math="e" /> は <InlineMath math="D^2" /> のループで、<InlineMath math="D^2" /> は凸であるから <InlineMath math="e \simeq_p c_1" /> である。<InlineMath math="\Phi" /> を合成して <InlineMath math="\varphi \circ e = \Phi \circ e \simeq_p c_{\varphi(1)}" /> を得る。したがって <InlineMath math="c * (\varphi \circ e) * \bar{c} \simeq_p c * c_{\varphi(1)} * \bar{c} \simeq_p c * \bar{c} \simeq_p c_{x_0}" /> で、<InlineMath math="\omega = 1" /> である。よって <InlineMath math="\langle\!\langle \omega \rangle\!\rangle = 1" /> で、<InlineMath math="\pi_1(X, x_0) \to \pi_1(Y, x_0)" /> は同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
