import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="A = \mathbb{Z}/12" /> を <InlineMath math="S = \{ 1, 2, 4, 8, \ldots \}" /> で局所化した環を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^{-1}A" /> では <InlineMath math="2" /> が単元で、<InlineMath math="4 \cdot 3 = 0" /> より <InlineMath math="3 = 0" /> となる。<InlineMath math="\mathbb{Z}/3" /> では <InlineMath math="2" /> はすでに単元なので、<InlineMath math="S^{-1}A \cong \mathbb{Z}/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="\mathbb{Z}_{(5)}" /> と <InlineMath math="\mathbb{Z}[1/6]" /> の素イデアルをすべて答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}_{(5)}" /> の素イデアルは <InlineMath math="(0)" /> と <InlineMath math="5 \mathbb{Z}_{(5)}" /> である。<InlineMath math="\mathbb{Z}[1/6]" /> の素イデアルは、<InlineMath math="(0)" /> と、素数 <InlineMath math="p \neq 2, 3" /> に対する <InlineMath math="p \mathbb{Z}[1/6]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="M = \mathbb{Z}/4 \oplus \mathbb{Z}/9" /> について、<InlineMath math="M_{(2)}" />、<InlineMath math="M_{(3)}" />、<InlineMath math="M_{(0)}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(2)" /> では <InlineMath math="9" /> が可逆なので <InlineMath math="\mathbb{Z}/9" /> は消え、<InlineMath math="M_{(2)} \cong \mathbb{Z}/4" /> である。同様に <InlineMath math="M_{(3)} \cong \mathbb{Z}/9" /> である。<InlineMath math="(0)" /> では <InlineMath math="36" /> が可逆なので <InlineMath math="M_{(0)} = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>局所環の冪等元（<InlineMath math="e^2 = e" />）は <InlineMath math="0" /> か <InlineMath math="1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e (1 - e) = 0" /> である。<InlineMath math="e" /> と <InlineMath math="1 - e" /> の和は <InlineMath math="1" /> なので、両方が極大イデアルに入ることはなく、一方は単元である。<InlineMath math="e" /> が単元なら <InlineMath math="e = 1" />、<InlineMath math="1 - e" /> が単元なら <InlineMath math="e = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="(A, \mathfrak{m})" /> を局所環、<InlineMath math="N" /> を有限生成 <InlineMath math="A" /> 加群、<InlineMath math="\varphi : M \to N" /> を準同型とする。<InlineMath math="\varphi" /> が定める <InlineMath math="M/\mathfrak{m}M \to N/\mathfrak{m}N" /> が全射ならば、<InlineMath math="\varphi" /> は全射であることを示せ。</p>
                    <ExerciseSolution>
                        <p>仮定は <InlineMath math="N = \mathrm{Im} \, \varphi + \mathfrak{m} N" /> を意味する。中山の補題の系により <InlineMath math="N = \mathrm{Im} \, \varphi" /> である（Corollary 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p>環 <InlineMath math="A" /> が被約であることと、すべての素イデアル <InlineMath math="\mathfrak{p}" /> で <InlineMath math="A_{\mathfrak{p}}" /> が被約であることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>冪零元根基 <InlineMath math="N" /> は、<InlineMath math="S^{-1}N" /> が <InlineMath math="S^{-1}A" /> の冪零元根基になる（Proposition 4.2-1 (2)）。よって <InlineMath math="A_{\mathfrak{p}}" /> がすべて被約であることは <InlineMath math="N_{\mathfrak{p}} = 0" /> がすべての <InlineMath math="\mathfrak{p}" /> で成り立つことと同値で、局所大域原理により <InlineMath math="N = 0" /> と同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群、<InlineMath math="f \in A" /> とする。<InlineMath math="M_f = 0" /> ならば、ある <InlineMath math="n" /> で <InlineMath math="f^n M = 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>生成元を <InlineMath math="m_1, \ldots, m_r" /> とする。<InlineMath math="M_f = 0" /> より、各 <InlineMath math="i" /> で <InlineMath math="f^{n_i} m_i = 0" /> となる <InlineMath math="n_i" /> がある。<InlineMath math="n = \max n_i" /> とすればよい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>有限生成 <InlineMath math="A" /> 加群 <InlineMath math="M" /> と素イデアル <InlineMath math="\mathfrak{p}" /> について、<InlineMath math="M_{\mathfrak{p}} \neq 0" /> であることと <InlineMath math="\mathrm{Ann}(M) \subset \mathfrak{p}" /> であることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Ann}(M) \not\subset \mathfrak{p}" /> なら、<InlineMath math="s M = 0" /> となる <InlineMath math="s \notin \mathfrak{p}" /> があるので <InlineMath math="M_{\mathfrak{p}} = 0" /> である。逆に <InlineMath math="M_{\mathfrak{p}} = 0" /> とし、生成元を <InlineMath math="m_1, \ldots, m_r" /> とする。各 <InlineMath math="i" /> で <InlineMath math="s_i m_i = 0" /> となる <InlineMath math="s_i \notin \mathfrak{p}" /> がある。<InlineMath math="s = s_1 \cdots s_r" /> は <InlineMath math="\mathfrak{p}" /> に入らず <InlineMath math="s M = 0" /> なので、<InlineMath math="\mathrm{Ann}(M) \not\subset \mathfrak{p}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>整域 <InlineMath math="A" /> の商体の中で、次が成り立つことを示せ。</p>
                    <BlockMath math="A = \bigcap_{\mathfrak{m}} A_{\mathfrak{m}}" />
                    <p className="mt-2">ここで <InlineMath math="\mathfrak{m}" /> は <InlineMath math="A" /> のすべての極大イデアルを動く。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\subset" /> は明らかである。<InlineMath math="x" /> が右辺に属するとし、<InlineMath math="I = \{ a \in A \mid a x \in A \}" /> とする。<InlineMath math="I" /> はイデアルである。各極大イデアル <InlineMath math="\mathfrak{m}" /> に対して <InlineMath math="x = b/s" />（<InlineMath math="s \notin \mathfrak{m}" />）と書けるので、<InlineMath math="s \in I" /> で、<InlineMath math="I \not\subset \mathfrak{m}" /> である。よって <InlineMath math="I = A" /> で、<InlineMath math="x = 1 \cdot x \in A" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="f_1, \ldots, f_n \in A" /> が単位イデアルを生成し、各 <InlineMath math="M_{f_i}" /> が有限生成 <InlineMath math="A_{f_i}" /> 加群ならば、<InlineMath math="M" /> は有限生成 <InlineMath math="A" /> 加群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="M_{f_i}" /> の有限個の生成元は、分子にあたる <InlineMath math="M" /> の元をとってよい。それら全部で生成される部分加群を <InlineMath math="N" /> とすると、<InlineMath math="N" /> は有限生成で、すべての <InlineMath math="i" /> で <InlineMath math="(M/N)_{f_i} = 0" /> である。任意の素イデアル <InlineMath math="\mathfrak{p}" /> はある <InlineMath math="f_i" /> を含まないので、<InlineMath math="(M/N)_{\mathfrak{p}} = 0" /> である。局所大域原理により <InlineMath math="M = N" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
