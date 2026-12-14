import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>多項式環 <InlineMath math="k[x, y]" /> のイデアル <InlineMath math="(x^2 y)" /> の最短準素分解と、随伴素イデアルを求めよ。</p>
                    <ExerciseSolution>
                        <p>次の分解がある。</p>
                        <BlockMath math="(x^2 y) = (x^2) \cap (y)" />
                        <p className="mt-2"><InlineMath math="(x^2)" /> は <InlineMath math="(x)" /> 準素、<InlineMath math="(y)" /> は素イデアルなので、随伴素イデアルは <InlineMath math="(x)" /> と <InlineMath math="(y)" /> で、どちらも孤立である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>整数環のイデアル <InlineMath math="(180)" /> の最短準素分解と、各成分の根基を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="180 = 4 \cdot 9 \cdot 5" /> なので <InlineMath math="(180) = (4) \cap (9) \cap (5)" /> である。根基は順に <InlineMath math="(2)" />、<InlineMath math="(3)" />、<InlineMath math="(5)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="k[x, y]" /> のイデアル <InlineMath math="(x^2, y)" /> が準素イデアルであることを示し、その根基を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{(x^2, y)} = (x, y)" /> は極大イデアルなので、<InlineMath math="(x^2, y)" /> は <InlineMath math="(x, y)" /> 準素である（Proposition 3.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="k[x, y]" /> のイデアル <InlineMath math="(x^3, x y)" /> の最短準素分解と随伴素イデアルを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = x" />、<InlineMath math="v = y" /> に分解規則を使うと次を得る（Theorem 3.4-1）。</p>
                        <BlockMath math="(x^3, x y) = (x) \cap (x^3, y)" />
                        <p className="mt-2">随伴素イデアルは <InlineMath math="(x)" />（孤立）と <InlineMath math="(x, y)" />（非孤立）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="k[x, y, z]" /> のイデアル <InlineMath math="(x y, x z)" /> の準素分解を求め、零点集合を説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x y, x z) = (x) \cap (y, z)" /> である。どちらも素イデアルで、零点集合は平面 <InlineMath math="x = 0" /> と <InlineMath math="x" /> 軸の和集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathbb{Z}[x]" /> のイデアル <InlineMath math="(4, x)" /> は準素イデアルだが、素イデアルの冪でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}[x]/(4, x) \cong \mathbb{Z}/4" /> の零因子は冪零なので、<InlineMath math="(4, x)" /> は準素で、根基は <InlineMath math="\mathfrak{m} = (2, x)" /> である。素イデアル <InlineMath math="\mathfrak{p}" /> の冪なら根基が <InlineMath math="\mathfrak{p}" /> なので <InlineMath math="\mathfrak{p} = \mathfrak{m}" /> である。<InlineMath math="\mathfrak{m} \neq (4, x)" /> で、<InlineMath math="\mathfrak{m}^2 = (4, 2x, x^2)" /> は <InlineMath math="x" /> を含まないので、<InlineMath math="(4, x)" /> は <InlineMath math="\mathfrak{m}" /> の冪でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>ネーター環の根基イデアル <InlineMath math="I \neq A" />（<InlineMath math="\sqrt{I} = I" />）は、有限個の素イデアルの共通部分であることを示せ。</p>
                    <ExerciseSolution>
                        <p>準素分解 <InlineMath math="\displaystyle I = \bigcap \mathfrak{q}_i" /> をとると、次が成り立つ。</p>
                        <BlockMath math="I = \sqrt{I} = \bigcap \sqrt{\mathfrak{q}_i}" />
                        <p className="mt-2">各 <InlineMath math="\sqrt{\mathfrak{q}_i}" /> は素イデアルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="A" /> をネーター環、<InlineMath math="M \neq 0" /> を有限生成 <InlineMath math="A" /> 加群とする。<InlineMath math="\mathrm{Ann}(M)" /> を含む極小な素イデアル <InlineMath math="\mathfrak{p}" /> は <InlineMath math="\mathrm{Ass}(M)" /> に属することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> は有限生成で <InlineMath math="\mathrm{Ann}(M) \subset \mathfrak{p}" /> なので <InlineMath math="M_{\mathfrak{p}} \neq 0" /> である。よって <InlineMath math="A_{\mathfrak{p}}" /> 上の随伴素イデアルがある（Theorem 3.3-3）。それは <InlineMath math="\mathrm{Ann}(M)_{\mathfrak{p}}" /> を含むので、極小性により <InlineMath math="\mathfrak{p} A_{\mathfrak{p}}" /> である。そこで <InlineMath math="\mathfrak{p} A_{\mathfrak{p}} = \mathrm{Ann}(m/s)" /> とする。<InlineMath math="\mathfrak{p}" /> は有限生成なので、ある <InlineMath math="t \notin \mathfrak{p}" /> で <InlineMath math="\mathfrak{p} t m = 0" /> となる。逆に <InlineMath math="a t m = 0" /> なら <InlineMath math="a (m/s) = 0" /> なので <InlineMath math="a \in \mathfrak{p}" /> である。よって <InlineMath math="\mathrm{Ann}(t m) = \mathfrak{p}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p>被約なネーター環（冪零元が <InlineMath math="0" /> だけ）では、零因子の全体は極小素イデアルの和集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p>冪零元根基が <InlineMath math="0" /> なので、極小素イデアル <InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_r" /> は有限個で <InlineMath math="0 = \mathfrak{p}_1 \cap \cdots \cap \mathfrak{p}_r" /> である。素イデアルが有限個の素イデアルの共通部分を含めば、その 1 つを含む。極小素イデアルの間に包含はないので、これは最短準素分解である。よって <InlineMath math="\mathrm{Ass}(A) = \{ \mathfrak{p}_i \}" /> で（Theorem 3.3-5）、零因子の全体は <InlineMath math="\displaystyle \bigcup \mathfrak{p}_i" /> である（Theorem 3.3-3）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p>ネーター環のイデアル <InlineMath math="I" /> と元 <InlineMath math="x" /> について、<InlineMath math="(I : x) = I" /> であることと、<InlineMath math="x" /> が <InlineMath math="I" /> のどの随伴素イデアルにも入らないことは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(I : x) = I" /> は、<InlineMath math="x a \in I" /> ならば <InlineMath math="a \in I" /> であること、すなわち <InlineMath math="x" /> が <InlineMath math="A/I" /> の零因子でないことと同値である。零因子の全体は <InlineMath math="\mathrm{Ass}(A/I)" /> の素イデアルの和集合で（Theorem 3.3-3）、<InlineMath math="\mathrm{Ass}(A/I)" /> は <InlineMath math="I" /> の随伴素イデアルの全体である（Theorem 3.3-5）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
