import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>アーベル圏の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>零対象と双積をもつ前加法圏（加法圏）で、すべての射が核と余核をもち、すべてのモノ射がある射の核、すべてのエピ射がある射の余核であるものである（Definition 8.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>加群の列 <InlineMath math="A \xrightarrow{f} B \xrightarrow{g} C" /> が <InlineMath math="B" /> で完全であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Im}\, f = \mathrm{Ker}\, g" /> が成り立つことである（Definition 8.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>鎖複体の条件と、<InlineMath math="n" /> 次ホモロジーの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>鎖複体は <InlineMath math="d_n \colon C_n \to C_{n-1}" /> の列で <InlineMath math="d_n d_{n+1} = 0" /> を満たすものである。<InlineMath math="n" /> 次ホモロジーは <InlineMath math="H_n = \mathrm{Ker}\, d_n / \mathrm{Im}\, d_{n+1}" /> である（Definition 8.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="\mathbf{Ab}" /> の射 <InlineMath math="f \colon \mathbb{Z} \to \mathbb{Z}/6" />、<InlineMath math="f(n) = 2n \bmod 6" /> の核、余核、像を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2n \equiv 0 \pmod 6" /> は <InlineMath math="n \equiv 0 \pmod 3" /> と同値なので、核は <InlineMath math="3\mathbb{Z}" /> である。像は <InlineMath math="\{0, 2, 4\} \cong \mathbb{Z}/3" /> である。余核は <InlineMath math="(\mathbb{Z}/6) / \{0, 2, 4\} \cong \mathbb{Z}/2" /> である（Example 8.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>鎖複体 <InlineMath math="0 \to \mathbb{Z} \xrightarrow{d_2} \mathbb{Z}^2 \xrightarrow{d_1} \mathbb{Z} \to 0" /> を、<InlineMath math="d_2(a) = (2a, 0)" />、<InlineMath math="d_1(x, y) = 3y" /> で定める。次数は左から <InlineMath math="2, 1, 0" /> とする。ホモロジーを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d_1 d_2(a) = 0" /> なので鎖複体である。<InlineMath math="d_2" /> は単射なので <InlineMath math="H_2 = 0" /> である。<InlineMath math="\mathrm{Ker}\, d_1 = \mathbb{Z} \times 0" />、<InlineMath math="\mathrm{Im}\, d_2 = 2\mathbb{Z} \times 0" /> なので <InlineMath math="H_1 \cong \mathbb{Z}/2" /> である。<InlineMath math="\mathrm{Im}\, d_1 = 3\mathbb{Z}" /> なので <InlineMath math="H_0 \cong \mathbb{Z}/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>蛇の補題の図式で、<InlineMath math="\alpha" /> と <InlineMath math="\gamma" /> が単射ならば <InlineMath math="\beta" /> も単射であり、<InlineMath math="\alpha" /> と <InlineMath math="\gamma" /> が全射ならば <InlineMath math="\beta" /> も全射であることを示せ。ただし2つの行はそれぞれ <InlineMath math="0 \to A \to B \to C \to 0" /> の形の短完全系列とする。</p>
                    <ExerciseSolution>
                        <p>蛇の補題（Theorem 8.3-1）により <InlineMath math="0 \to \mathrm{Ker}\, \alpha \to \mathrm{Ker}\, \beta \to \mathrm{Ker}\, \gamma" /> は完全である。両端の核が <InlineMath math="0" /> ならば <InlineMath math="\mathrm{Ker}\, \beta = 0" /> である。同様に <InlineMath math="\mathrm{Coker}\, \alpha \to \mathrm{Coker}\, \beta \to \mathrm{Coker}\, \gamma \to 0" /> が完全なので、両端が <InlineMath math="0" /> ならば <InlineMath math="\mathrm{Coker}\, \beta = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p>前加法圏で、対象 <InlineMath math="A" /> について <InlineMath math="\mathrm{id}_A = 0" /> であることと、<InlineMath math="A" /> が零対象であることは同値であることを示せ。ただし零対象が存在するとする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> が零対象ならば、<InlineMath math="A \to A" /> の射はただ1つなので <InlineMath math="\mathrm{id}_A = 0" /> である。逆に <InlineMath math="\mathrm{id}_A = 0" /> とする。任意の <InlineMath math="f \colon A \to X" /> は <InlineMath math="f = f\, \mathrm{id}_A = 0" />、任意の <InlineMath math="g \colon X \to A" /> は <InlineMath math="g = \mathrm{id}_A\, g = 0" /> である。よって <InlineMath math="A" /> への射と <InlineMath math="A" /> からの射はちょうど1つであり、<InlineMath math="A" /> は零対象である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>アーベル圏の短完全系列 <InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" /> について、<InlineMath math="r f = \mathrm{id}_A" /> となる射 <InlineMath math="r" /> があれば、<InlineMath math="B \cong A \oplus C" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e = \mathrm{id}_B - f r" /> とおく。<InlineMath math="e f = f - f r f = 0" /> である。<InlineMath math="g" /> は <InlineMath math="f" /> の余核なので、<InlineMath math="e = s g" /> となる <InlineMath math="s \colon C \to B" /> がある。<InlineMath math="i_1 = f" />、<InlineMath math="i_2 = s" />、<InlineMath math="p_1 = r" />、<InlineMath math="p_2 = g" /> とおき、双積の条件を確かめる。<InlineMath math="p_1 i_1 = r f = \mathrm{id}_A" />、<InlineMath math="p_2 i_1 = g f = 0" /> である。<InlineMath math="g s g = g e = g - g f r = g" /> と <InlineMath math="g" /> のエピ性から <InlineMath math="g s = \mathrm{id}_C" /> である。<InlineMath math="r s g = r e = r - r f r = 0" /> から <InlineMath math="r s = 0" /> である。最後に <InlineMath math="f r + s g = f r + e = \mathrm{id}_B" /> である。よって <InlineMath math="B" /> は <InlineMath math="A" /> と <InlineMath math="C" /> の双積である（Definition 8.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p>鎖複体の短完全系列 <InlineMath math="0 \to A \to B \to C \to 0" /> で、<InlineMath math="A" /> と <InlineMath math="C" /> のすべてのホモロジーが <InlineMath math="0" /> ならば、<InlineMath math="B" /> のすべてのホモロジーも <InlineMath math="0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>長完全系列（Theorem 8.4-1）の次の部分は完全である。</p>
                        <BlockMath math="H_n(A) \to H_n(B) \to H_n(C)" />
                        <p>仮定により両端は <InlineMath math="0" /> である。<InlineMath math="H_n(B) \to H_n(C) = 0" /> なので、<InlineMath math="H_n(B)" /> 全体がこの射の核である。完全性により、核は <InlineMath math="0 \to H_n(B)" /> の像、すなわち <InlineMath math="0" /> である。よって <InlineMath math="H_n(B) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>加法圏の間の関手 <InlineMath math="F" /> が射の和を保つ（<InlineMath math="F(f + g) = Ff + Fg" />）ならば、<InlineMath math="F" /> は双積を保存することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F(0) = F(0 + 0) = F(0) + F(0)" /> より、<InlineMath math="F" /> は零射を零射に送る。<InlineMath math="S = A \oplus B" /> の射 <InlineMath math="i_1, i_2, p_1, p_2" /> に <InlineMath math="F" /> を施す。<InlineMath math="F" /> は合成と恒等射を保つので、<InlineMath math="Fp_1\, Fi_1 = \mathrm{id}_{FA}" />、<InlineMath math="Fp_2\, Fi_2 = \mathrm{id}_{FB}" /> である。零射を保つので <InlineMath math="Fp_2\, Fi_1 = 0" />、<InlineMath math="Fp_1\, Fi_2 = 0" /> である。和を保つので次が成り立つ。</p>
                        <BlockMath math="Fi_1\, Fp_1 + Fi_2\, Fp_2 = \mathrm{id}_{FS}" />
                        <p>よって <InlineMath math="FS" /> は <InlineMath math="FA" /> と <InlineMath math="FB" /> の双積である（Definition 8.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
