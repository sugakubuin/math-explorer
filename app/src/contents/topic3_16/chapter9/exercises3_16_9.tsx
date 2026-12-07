import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>関手 <InlineMath math="F \colon \mathcal{A} \to \mathcal{C}" />、<InlineMath math="G \colon \mathcal{B} \to \mathcal{C}" /> のコンマ圏 <InlineMath math="(F \downarrow G)" /> の対象と射を述べよ。</p>
                    <ExerciseSolution>
                        <p>対象は射 <InlineMath math="h \colon F a \to G b" /> をもつ組 <InlineMath math="(a, b, h)" /> である。射 <InlineMath math="(a, b, h) \to (a', b', h')" /> は、<InlineMath math="u \colon a \to a'" />、<InlineMath math="v \colon b \to b'" /> で <InlineMath math="G v \circ h = h' \circ F u" /> を満たす組である（Definition 9.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p><InlineMath math="T \colon \mathcal{M} \to \mathcal{A}" /> の <InlineMath math="K \colon \mathcal{M} \to \mathcal{C}" /> に沿う左カン拡張の普遍性を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(L, \eta \colon T \Rightarrow L K)" /> であって、任意の <InlineMath math="(S, \alpha \colon T \Rightarrow S K)" /> に対し、<InlineMath math="\sigma K \circ \eta = \alpha" /> となる <InlineMath math="\sigma \colon L \Rightarrow S" /> がただ1つ存在するものである（Definition 9.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p><InlineMath math="(\mathbf{Ab}, \otimes_{\mathbb{Z}}, \mathbb{Z})" /> のモノイド対象は何か。</p>
                    <ExerciseSolution>
                        <p>単位的な環である。<InlineMath math="\mu" /> は双線形な乗法、<InlineMath math="e \colon \mathbb{Z} \to M" /> は <InlineMath math="1" /> を単位元に送る準同型に対応する（Definition 9.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p>スライス圏 <InlineMath math="\mathbf{Set}/\{1, 2\}" /> が、積圏 <InlineMath math="\mathbf{Set} \times \mathbf{Set}" /> と圏同値であることを説明せよ。</p>
                    <ExerciseSolution>
                        <p>対象 <InlineMath math="h \colon X \to \{1, 2\}" /> に、逆像の組 <InlineMath math="(h^{-1}(1), h^{-1}(2))" /> を対応させる。射は <InlineMath math="h" /> と可換な写像なので、各逆像の間の写像の組とちょうど対応し、この関手は充満忠実である。組 <InlineMath math="(Y, Z)" /> は非交和 <InlineMath math="Y \sqcup Z" /> から得られるので、本質的全射である（Theorem 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="K \colon \mathbb{Z} \to \mathbb{R}" /> を順序集合の包含とし、<InlineMath math="T \colon \mathbb{Z} \to \mathbb{R} \cup \{\pm\infty\}" /> を <InlineMath math="T n = n" /> とする。左カン拡張と右カン拡張を求めよ。</p>
                    <ExerciseSolution>
                        <p>各点公式より、左カン拡張は <InlineMath math="\sup \{ n \in \mathbb{Z} \mid n \leq x \}" />、すなわち床関数 <InlineMath math="\lfloor x \rfloor" /> である。右カン拡張は <InlineMath math="\inf \{ n \mid n \geq x \}" />、すなわち天井関数 <InlineMath math="\lceil x \rceil" /> である（Example 9.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>非交和 <InlineMath math="\sqcup" /> と空集合を使うモノイダル圏 <InlineMath math="(\mathbf{Set}, \sqcup, \emptyset)" /> で、各集合がもつモノイド対象の構造をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e \colon \emptyset \to M" /> はただ1つである。<InlineMath math="\mu \colon M \sqcup M \to M" /> は2つの写像の組である。単位法則は、それぞれの成分が恒等写像であることを要求する。よって <InlineMath math="\mu" /> は2つのコピーを重ねる写像に限り、これは結合法則も満たす。各集合はちょうど1つの構造をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p><InlineMath math="K = \mathrm{Id}_{\mathcal{M}}" /> に沿う <InlineMath math="T" /> の左カン拡張が <InlineMath math="(T, \mathrm{id}_T)" /> であることを、定義から示せ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="S" /> と <InlineMath math="\alpha \colon T \Rightarrow S" /> に対し、条件 <InlineMath math="\sigma K \circ \eta = \alpha" /> は <InlineMath math="\sigma \circ \mathrm{id}_T = \alpha" /> となる。これを満たす <InlineMath math="\sigma" /> は <InlineMath math="\alpha" /> ただ1つである。よって <InlineMath math="(T, \mathrm{id}_T)" /> は普遍性をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p><InlineMath math="P" /> を完備束、<InlineMath math="Q" /> を順序集合とし、単調写像 <InlineMath math="g \colon P \to Q" /> がすべての下限を保つとする。このとき <InlineMath math="g" /> は左随伴をもつ、すなわち単調写像 <InlineMath math="f \colon Q \to P" /> で「<InlineMath math="f(q) \leq p" /> と <InlineMath math="q \leq g(p)" /> が同値」となるものがあることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(q) = \inf \{ p \in P \mid q \leq g(p) \}" /> と定める。<InlineMath math="q \leq g(p)" /> ならば、<InlineMath math="p" /> は集合に属するので <InlineMath math="f(q) \leq p" /> である。</p>
                        <p>逆に <InlineMath math="g" /> は下限を保つので、<InlineMath math="g(f(q)) = \inf \{ g(p) \mid q \leq g(p) \} \geq q" /> である。したがって <InlineMath math="f(q) \leq p" /> ならば、単調性より <InlineMath math="q \leq g(f(q)) \leq g(p)" /> となる。</p>
                        <p>最後に、<InlineMath math="q \leq q'" /> ならば定義の集合が小さくなるので <InlineMath math="f(q) \leq f(q')" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p>関手 <InlineMath math="F \colon \mathcal{A} \to \mathcal{B}" /> が右随伴 <InlineMath math="U" /> をもつとする。<InlineMath math="(L, \eta)" /> が <InlineMath math="T" /> の <InlineMath math="K" /> に沿う左カン拡張ならば、<InlineMath math="(F L, F \eta)" /> は <InlineMath math="F T" /> の左カン拡張であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S \colon \mathcal{C} \to \mathcal{B}" /> と <InlineMath math="\beta \colon F T \Rightarrow S K" /> をとる。随伴により、<InlineMath math="\beta" /> は自然変換 <InlineMath math="\beta^{\flat} \colon T \Rightarrow U S K" /> と一対一に対応する。左カン拡張の普遍性より、<InlineMath math="\tau K \circ \eta = \beta^{\flat}" /> となる <InlineMath math="\tau \colon L \Rightarrow U S" /> がただ1つある。</p>
                        <p>再び随伴により、<InlineMath math="\tau" /> は <InlineMath math="\sigma \colon F L \Rightarrow S" /> と対応する。随伴の自然性から、<InlineMath math="\tau K \circ \eta" /> に対応する射は <InlineMath math="\sigma K \circ F \eta" /> である。よって <InlineMath math="\sigma K \circ F \eta = \beta" /> を満たす <InlineMath math="\sigma" /> がただ1つ存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p>モノイドの圏 <InlineMath math="\mathbf{Mon}" /> を直積でモノイダル圏とみる。そのモノイド対象は可換モノイドであることを証明せよ。（エックマン＝ヒルトンの論法）</p>
                    <ExerciseSolution>
                        <p>モノイド対象は、モノイド <InlineMath math="(M, \cdot, 1)" /> に、準同型 <InlineMath math="\mu \colon M \times M \to M" /> と <InlineMath math="e \colon 1 \to M" /> を与えたものである。<InlineMath math="a \ast b = \mu(a, b)" /> と書く。<InlineMath math="e" /> は準同型なので、<InlineMath math="\ast" /> の単位元は <InlineMath math="1" /> である。<InlineMath math="\mu" /> が準同型であることは、次の交換法則を意味する。</p>
                        <BlockMath math="(a \cdot b) \ast (c \cdot d) = (a \ast c) \cdot (b \ast d)" />
                        <p><InlineMath math="b = c = 1" /> とすると <InlineMath math="a \ast d = a \cdot d" /> となり、2つの演算は一致する。<InlineMath math="a = d = 1" /> とすると <InlineMath math="b \ast c = c \cdot b" /> となる。よって <InlineMath math="b \cdot c = c \cdot b" /> であり、<InlineMath math="M" /> は可換である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
