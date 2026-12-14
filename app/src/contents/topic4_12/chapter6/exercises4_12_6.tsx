import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="\mathbb{Z}/6 \otimes_{\mathbb{Z}} \mathbb{Z}/4" /> と <InlineMath math="\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}/5" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gcd(6, 4) = 2" /> より <InlineMath math="\mathbb{Z}/6 \otimes \mathbb{Z}/4 \cong \mathbb{Z}/2" /> である。<InlineMath math="q \otimes x = (q/5) \otimes 5 x = 0" /> より <InlineMath math="\mathbb{Q} \otimes \mathbb{Z}/5 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="k[x]" /> 加群として <InlineMath math="k[x]/(x) \otimes k[x]/(x - 1)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A/I \otimes A/J \cong A/(I + J)" /> で、<InlineMath math="(x) + (x - 1) = k[x]" /> なので、テンソル積は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="\mathbb{Z}^2" />、<InlineMath math="\mathbb{Z}/3" />、<InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{Z}[1/2]" /> のうち、<InlineMath math="\mathbb{Z}" /> 上平坦なものを答えよ。</p>
                    <ExerciseSolution>
                        <p>単項イデアル整域では平坦はねじれ無しと同値である（Corollary 6.3-1）。よって <InlineMath math="\mathbb{Z}^2" />、<InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{Z}[1/2]" /> は平坦で、<InlineMath math="\mathbb{Z}/3" /> は平坦でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>イデアル <InlineMath math="I" />、<InlineMath math="J" /> に対して <InlineMath math="A/I \otimes_A A/J \cong A/(I + J)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A/I \otimes M \cong M/I M" /> である（Corollary 6.2-1 (1)）。<InlineMath math="M = A/J" /> とすると <InlineMath math="M/IM = A/(I + J)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="M" /> が平坦 <InlineMath math="A" /> 加群で <InlineMath math="I" /> がイデアルならば、<InlineMath math="I \otimes M \cong I M" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \to I \to A" /> は完全なので、平坦性により <InlineMath math="I \otimes M \to A \otimes M \cong M" /> は単射である。像は <InlineMath math="a \otimes m \mapsto a m" /> で生成される <InlineMath math="I M" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="A \to B" /> が忠実平坦で、イデアル <InlineMath math="I" /> が <InlineMath math="I B = B" /> を満たせば、<InlineMath math="I = A" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B \otimes A/I \cong B/I B = 0" /> である。忠実平坦性により <InlineMath math="A/I = 0" /> なので <InlineMath math="I = A" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="M" /> が平坦 <InlineMath math="A" /> 加群、<InlineMath math="B" /> が <InlineMath math="A" /> 代数ならば、<InlineMath math="B \otimes_A M" /> は平坦 <InlineMath math="B" /> 加群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B" /> 加群の単射 <InlineMath math="N' \to N" /> に対して、次の自然な同型がある。</p>
                        <BlockMath math="N \otimes_B (B \otimes_A M) \cong N \otimes_A M" />
                        <p className="mt-2">右辺の写像 <InlineMath math="N' \otimes_A M \to N \otimes_A M" /> は <InlineMath math="M" /> の平坦性により単射なので、左辺も単射である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="0 \to M' \to M \to M'' \to 0" /> が完全で <InlineMath math="M''" /> が平坦ならば、任意の <InlineMath math="A" /> 加群 <InlineMath math="N" /> で <InlineMath math="N \otimes M' \to N \otimes M" /> は単射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>自由加群 <InlineMath math="F" /> による <InlineMath math="0 \to K \to F \to N \to 0" /> をとる。<InlineMath math="z \in N \otimes M'" /> が <InlineMath math="N \otimes M" /> で <InlineMath math="0" /> になるとし、<InlineMath math="y \in F \otimes M'" /> に持ち上げる。<InlineMath math="y" /> の <InlineMath math="F \otimes M" /> での像は、ある <InlineMath math="w \in K \otimes M" /> の像である。<InlineMath math="w" /> の <InlineMath math="K \otimes M''" /> での像は、<InlineMath math="F \otimes M''" /> で <InlineMath math="0" /> である。<InlineMath math="M''" /> は平坦なので <InlineMath math="K \otimes M'' \to F \otimes M''" /> は単射で、<InlineMath math="w" /> は <InlineMath math="K \otimes M''" /> で <InlineMath math="0" /> である。よって <InlineMath math="w" /> は <InlineMath math="w' \in K \otimes M'" /> の像である。<InlineMath math="F" /> は自由なので <InlineMath math="F \otimes M' \to F \otimes M" /> は単射で、<InlineMath math="y" /> は <InlineMath math="w'" /> の像である。よって <InlineMath math="z = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="M" />、<InlineMath math="N" /> が平坦 <InlineMath math="A" /> 加群ならば <InlineMath math="M \otimes N" /> も平坦であり、<InlineMath math="M" />、<InlineMath math="N" /> が忠実平坦ならば <InlineMath math="M \otimes N" /> も忠実平坦であることを示せ。</p>
                    <ExerciseSolution>
                        <p>単射 <InlineMath math="L' \to L" /> に対して、<InlineMath math="M" /> の平坦性で <InlineMath math="L' \otimes M \to L \otimes M" /> は単射、<InlineMath math="N" /> の平坦性で次も単射である。</p>
                        <BlockMath math="(L' \otimes M) \otimes N \to (L \otimes M) \otimes N" />
                        <p className="mt-2">結合の同型により <InlineMath math="M \otimes N" /> は平坦である。忠実の場合、<InlineMath math="L \otimes M \otimes N = 0" /> なら <InlineMath math="N" /> の忠実性で <InlineMath math="L \otimes M = 0" />、<InlineMath math="M" /> の忠実性で <InlineMath math="L = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p>局所環の間の平坦な局所準同型 <InlineMath math="(A, \mathfrak{m}) \to (B, \mathfrak{n})" /> は、忠実平坦で単射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>局所準同型なので <InlineMath math="\mathfrak{m} B \subset \mathfrak{n} \neq B" /> である。<InlineMath math="A" /> の極大イデアルは <InlineMath math="\mathfrak{m}" /> だけなので、Theorem 6.4-1 により忠実平坦である。すると <InlineMath math="I = 0" /> に対して <InlineMath math="I B \cap A = I" /> が成り立つので（Corollary 6.4-2 (2)）、<InlineMath math="A \to B" /> の核は <InlineMath math="0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
