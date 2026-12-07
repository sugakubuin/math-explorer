import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>関手 <InlineMath math="F, G \colon \mathcal{C} \to \mathcal{D}" /> の間の自然変換の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>各対象 <InlineMath math="A" /> に射 <InlineMath math="\theta_A \colon FA \to GA" /> を対応させ、任意の <InlineMath math="f \colon A \to B" /> で次を満たすものである（Definition 3.1-1）。</p>
                        <BlockMath math="G f \circ \theta_A = \theta_B \circ F f" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>自然同型の定義と、圏同値の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての成分が同型射である自然変換を自然同型という（Definition 3.1-2）。関手 <InlineMath math="F" /> が圏同値であるとは、関手 <InlineMath math="G" /> と自然同型 <InlineMath math="\mathrm{Id} \cong GF" />、<InlineMath math="FG \cong \mathrm{Id}" /> が存在することである（Definition 3.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>圏同値を、関手の性質だけを使って特徴づける条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>充満忠実かつ本質的全射であることである（Theorem 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>集合 <InlineMath math="X" /> に、1元の列を作る写像 <InlineMath math="s_X \colon X \to X^{\ast}" />、<InlineMath math="x \mapsto (x)" /> を考える。ここで <InlineMath math="X^{\ast}" /> は <InlineMath math="X" /> の元の有限列全体で、写像 <InlineMath math="f" /> は列の各項に適用する。<InlineMath math="s" /> が自然変換 <InlineMath math="\mathrm{Id}_{\mathbf{Set}} \Rightarrow (-)^{\ast}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \colon X \to Y" />、<InlineMath math="x \in X" /> とする。<InlineMath math="(-)^{\ast}" /> で <InlineMath math="f" /> を移した写像を <InlineMath math="f^{\ast}" /> と書くと、<InlineMath math="f^{\ast}(s_X x) = (f(x))" /> である。一方 <InlineMath math="s_Y(f x) = (f(x))" /> である。よって <InlineMath math="f^{\ast} s_X = s_Y f" /> が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>恒等関手 <InlineMath math="\mathrm{Id}_{\mathbf{Set}}" /> から自分自身への自然変換は、恒等変換だけであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\theta \colon \mathrm{Id} \Rightarrow \mathrm{Id}" /> とする。集合 <InlineMath math="X" /> と <InlineMath math="x \in X" /> に対し、<InlineMath math="x" /> を指す写像 <InlineMath math="u \colon \{\ast\} \to X" /> をとる。自然性 <InlineMath math="u \circ \theta_{\{\ast\}} = \theta_X \circ u" /> を <InlineMath math="\ast" /> に適用する。<InlineMath math="\theta_{\{\ast\}}" /> は1点集合の恒等写像なので、<InlineMath math="x = \theta_X(x)" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>群準同型 <InlineMath math="\varphi, \psi \colon \mathbb{Z} \to S_3" /> を関手 <InlineMath math="\mathbf{B}\mathbb{Z} \to \mathbf{B}S_3" /> とみる。<InlineMath math="\varphi(1) = (1\,2)" />、<InlineMath math="\psi(1) = (1\,3)" /> とするとき、自然変換 <InlineMath math="\varphi \Rightarrow \psi" /> をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>自然変換は <InlineMath math="c (1\,2) c^{-1} = (1\,3)" /> を満たす <InlineMath math="c \in S_3" /> である（Example 3.1-2）。<InlineMath math="c (1\,2) c^{-1} = (c(1)\, c(2))" /> なので、<InlineMath math="\{c(1), c(2)\} = \{1, 3\}" /> が条件である。よって <InlineMath math="c" /> は、<InlineMath math="c(1) = 1, c(2) = 3" /> の互換 <InlineMath math="(2\,3)" /> と、<InlineMath math="c(1) = 3, c(2) = 1" /> の巡回置換の2つである。後者は <InlineMath math="1 \mapsto 3 \mapsto 2 \mapsto 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\theta \colon F \Rightarrow G" /> が自然同型で、<InlineMath math="F" /> が忠実ならば、<InlineMath math="G" /> も忠実であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f, f' \colon A \to B" /> で <InlineMath math="Gf = Gf'" /> とする。自然性により <InlineMath math="Ff = \theta_B^{-1}\, Gf\, \theta_A" /> であり、<InlineMath math="f'" /> も同様である。よって <InlineMath math="Ff = Ff'" /> となり、<InlineMath math="F" /> の忠実性から <InlineMath math="f = f'" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>圏 <InlineMath math="\mathcal{C}" /> の恒等関手からの自然変換 <InlineMath math="\mathrm{Id}_{\mathcal{C}} \Rightarrow \mathrm{Id}_{\mathcal{C}}" /> 全体は、垂直合成について可換なモノイドになることを示せ。ただし <InlineMath math="\mathcal{C}" /> は小圏とする。</p>
                    <ExerciseSolution>
                        <p>自然変換は垂直合成について閉じており、結合的で、<InlineMath math="\mathrm{id}" /> を単位元にもつので、モノイドをなす。可換性を示す。<InlineMath math="\theta, \tau" /> を2つの自然変換とする。射 <InlineMath math="\tau_A \colon A \to A" /> についての <InlineMath math="\theta" /> の自然性は次のようになる。</p>
                        <BlockMath math="\tau_A \circ \theta_A = \theta_A \circ \tau_A" />
                        <p>左辺は <InlineMath math="(\tau \theta)_A" />、右辺は <InlineMath math="(\theta \tau)_A" /> である。よって <InlineMath math="\tau \theta = \theta \tau" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>圏の同値は推移的であることを示せ。すなわち、<InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> と <InlineMath math="H \colon \mathcal{D} \to \mathcal{E}" /> が圏同値ならば、<InlineMath math="HF" /> も圏同値である。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-1 により、<InlineMath math="HF" /> が充満忠実かつ本質的全射であることを示せばよい。<InlineMath math="(HF)_{A, B}" /> は全単射 <InlineMath math="F_{A, B}" /> と <InlineMath math="H_{FA, FB}" /> の合成なので全単射である。<InlineMath math="E \in \mathcal{E}" /> に対し、<InlineMath math="HD \cong E" /> となる <InlineMath math="D" /> と、<InlineMath math="FA \cong D" /> となる <InlineMath math="A" /> がある。<InlineMath math="H" /> は同型を保つので <InlineMath math="HFA \cong HD \cong E" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="\mathbf{Mat}_k" /> のように、同型な対象が等しい圏を骨格的という。骨格的な圏 <InlineMath math="\mathcal{S}, \mathcal{T}" /> の間の圏同値 <InlineMath math="F" /> は、圏の同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-1 により <InlineMath math="F" /> は充満忠実かつ本質的全射である。<InlineMath math="T" /> を <InlineMath math="\mathcal{T}" /> の対象とすると <InlineMath math="FS \cong T" /> となる <InlineMath math="S" /> があり、<InlineMath math="\mathcal{T}" /> は骨格的なので <InlineMath math="FS = T" /> である。よって対象の上で全射である。<InlineMath math="FS = FS'" /> ならば <InlineMath math="FS \cong FS'" /> なので、Proposition 2.3-1 により <InlineMath math="S \cong S'" /> であり、<InlineMath math="\mathcal{S}" /> は骨格的なので <InlineMath math="S = S'" /> である。よって対象の上で全単射となり、Proposition 2.3-2 により <InlineMath math="F" /> は圏の同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
