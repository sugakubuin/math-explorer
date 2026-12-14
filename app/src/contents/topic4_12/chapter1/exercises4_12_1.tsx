import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>次の環がネーター環であるか、アルティン環であるかを、理由とともに答えよ。<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/12" />、<InlineMath math="k[x]/(x^3)" />、<InlineMath math="k[x_1, x_2, x_3, \ldots]" />（<InlineMath math="k" /> は体）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}" /> は単項イデアル整域なのでネーター環だが、<InlineMath math="(2) \supset (4) \supset (8) \supset \cdots" /> が止まらないのでアルティン環でない。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{Z}/12" /> と <InlineMath math="k[x]/(x^3)" /> はイデアルが有限個なので、ネーター環かつアルティン環である。</p>
                        <p className="mt-2"><InlineMath math="k[x_1, x_2, \ldots]" /> では <InlineMath math="(x_1) \subsetneq (x_1, x_2) \subsetneq \cdots" /> が止まらないのでネーター環でない。アルティン環はネーター環なので、アルティン環でもない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>体 <InlineMath math="k" /> 上の環 <InlineMath math="A = k[x]/(x^3)" /> の組成列を 1 つ与え、<InlineMath math="A" /> 加群としての長さを求めよ。</p>
                    <ExerciseSolution>
                        <p>次の列が組成列である。</p>
                        <BlockMath math="A \supset (x) \supset (x^2) \supset 0" />
                        <p className="mt-2">各剰余は <InlineMath math="A/(x) \cong k" /> に同型な単純加群なので、長さは <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>環 <InlineMath math="\mathbb{Z}/72" /> を、局所アルティン環の直積に分解せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="72 = 8 \cdot 9" /> で、中国剰余定理により次の同型を得る。</p>
                        <BlockMath math="\mathbb{Z}/72 \cong \mathbb{Z}/8 \times \mathbb{Z}/9" />
                        <p className="mt-2"><InlineMath math="\mathbb{Z}/8" /> は極大イデアル <InlineMath math="(2)" />、<InlineMath math="\mathbb{Z}/9" /> は極大イデアル <InlineMath math="(3)" /> をもつ局所アルティン環である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>ネーター環 <InlineMath math="A" /> の全射な環準同型 <InlineMath math="f : A \to A" /> は単射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>イデアルの列 <InlineMath math="\ker f \subset \ker f^2 \subset \cdots" /> はある <InlineMath math="n" /> で止まる。<InlineMath math="a \in \ker f" /> をとる。<InlineMath math="f^n" /> は全射なので <InlineMath math="a = f^n(b)" /> と書ける。<InlineMath math="f^{n+1}(b) = f(a) = 0" /> より <InlineMath math="b \in \ker f^{n+1} = \ker f^n" /> で、<InlineMath math="a = f^n(b) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p>閉区間 <InlineMath math="[0, 1]" /> 上の実数値連続関数の環はネーター環でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I_n = \{ f \mid f = 0 \text{ on } [0, 1/n] \}" /> はイデアルで、<InlineMath math="I_n \subset I_{n+1}" /> である。関数 <InlineMath math="f(t) = \max (0, t - 1/(n+1))" /> は <InlineMath math="I_{n+1}" /> に入るが、<InlineMath math="t = 1/n" /> で正なので <InlineMath math="I_n" /> に入らない。よって真の昇鎖が無限に続く。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>ネーター環の冪零元根基 <InlineMath math="N" /> は冪零イデアルである（ある <InlineMath math="m" /> で <InlineMath math="N^m = 0" />）ことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N" /> は有限生成で、<InlineMath math="N = (a_1, \ldots, a_r)" /> と書ける。各 <InlineMath math="a_i" /> は冪零で、<InlineMath math="a_i^{n_i} = 0" /> とする。<InlineMath math="\displaystyle m = \sum (n_i - 1) + 1" /> とおくと、<InlineMath math="N^m" /> は <InlineMath math="a_1^{e_1} \cdots a_r^{e_r}" />（<InlineMath math="\displaystyle \sum e_i = m" />）の形の元で生成される。どの項でもある <InlineMath math="i" /> で <InlineMath math="e_i \geq n_i" /> なので <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="A = k[x, y]/(x^2, y^2)" /> はアルティン局所環であることを示し、その長さを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> は <InlineMath math="1, x, y, x y" /> を基底とする <InlineMath math="4" /> 次元の <InlineMath math="k" /> ベクトル空間なので、イデアルの降鎖は止まり、アルティン環である。<InlineMath math="\mathfrak{m} = (x, y)" /> は冪零で <InlineMath math="A/\mathfrak{m} = k" /> なので、<InlineMath math="A" /> は局所環である。次の列の各剰余は <InlineMath math="k" /> に同型なので、長さは <InlineMath math="4" /> である。</p>
                        <BlockMath math="A \supset (x, y) \supset (x y, y) \supset (x y) \supset 0" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>アルティン環には極大イデアルが有限個しかないことを示せ。</p>
                    <ExerciseSolution>
                        <p>極大イデアルの有限個の共通部分の全体は、降鎖条件により極小元 <InlineMath math="\mathfrak{m}_1 \cap \cdots \cap \mathfrak{m}_r" /> をもつ。任意の極大イデアル <InlineMath math="\mathfrak{m}" /> に対して、<InlineMath math="\mathfrak{m} \cap \mathfrak{m}_1 \cap \cdots \cap \mathfrak{m}_r" /> は極小性によりもとの共通部分に等しい。よって <InlineMath math="\mathfrak{m}_1 \cdots \mathfrak{m}_r \subset \mathfrak{m}" /> である。<InlineMath math="\mathfrak{m}" /> は素イデアルなので、ある <InlineMath math="i" /> で <InlineMath math="\mathfrak{m}_i \subset \mathfrak{m}" /> となり、<InlineMath math="\mathfrak{m}_i" /> の極大性から <InlineMath math="\mathfrak{m} = \mathfrak{m}_i" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="M" /> がネーター <InlineMath math="A" /> 加群のとき、<InlineMath math="A/\mathrm{Ann}(M)" /> はネーター環であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> はネーター加群なので有限生成で、生成元を <InlineMath math="m_1, \ldots, m_r" /> とする。次の <InlineMath math="A" /> 線形写像を考える。</p>
                        <BlockMath math="\varphi : A \to M^r, \quad a \mapsto (a m_1, \ldots, a m_r)" />
                        <p className="mt-2"><InlineMath math="\ker \varphi = \mathrm{Ann}(M)" /> なので、<InlineMath math="A/\mathrm{Ann}(M)" /> は <InlineMath math="M^r" /> の部分加群に同型である。<InlineMath math="M^r" /> はネーター加群なので、その部分加群もネーター加群である。<InlineMath math="A/\mathrm{Ann}(M)" /> のイデアルは <InlineMath math="A" /> 部分加群なので、<InlineMath math="A/\mathrm{Ann}(M)" /> はネーター環である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p>ネーター環 <InlineMath math="A" /> の元 <InlineMath math="x" /> に対して、ある <InlineMath math="n" /> で <InlineMath math="(x^n) \cap \mathrm{Ann}(x^n) = 0" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Ann}(x) \subset \mathrm{Ann}(x^2) \subset \cdots" /> はある <InlineMath math="n" /> で止まり、特に <InlineMath math="\mathrm{Ann}(x^n) = \mathrm{Ann}(x^{2n})" /> である。<InlineMath math="a \in (x^n) \cap \mathrm{Ann}(x^n)" /> を <InlineMath math="a = b x^n" /> と書くと、<InlineMath math="x^n a = 0" /> より <InlineMath math="b x^{2n} = 0" /> である。よって <InlineMath math="b \in \mathrm{Ann}(x^{2n}) = \mathrm{Ann}(x^n)" /> で、<InlineMath math="a = b x^n = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
