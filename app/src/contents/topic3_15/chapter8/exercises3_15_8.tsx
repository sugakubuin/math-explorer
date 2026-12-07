import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>フォン・ノイマン順序数の定義を述べ、<InlineMath math="3" /> を集合として書け。</p>
                    <ExerciseSolution>
                        <p>推移的で、<InlineMath math="\in" /> により整列順序づけられる集合である（Definition 8.1-1）。<InlineMath math="3 = \{0, 1, 2\}" />、すなわち <InlineMath math="\{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>超限帰納法を述べよ。</p>
                    <ExerciseSolution>
                        <p>順序数の性質 <InlineMath math="P" /> が、「すべての <InlineMath math="\beta < \alpha" /> で <InlineMath math="P(\beta)" /> ならば <InlineMath math="P(\alpha)" />」をすべての <InlineMath math="\alpha" /> で満たすならば、すべての順序数が <InlineMath math="P" /> をもつ（Theorem 8.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>基数の定義と、連続体仮説の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>基数は、自分より小さいどの順序数とも全単射をもたない順序数である（Definition 8.3-1）。連続体仮説は <InlineMath math="2^{\aleph_0} = \aleph_1" /> という命題である（Definition 8.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>順序数の演算として、<InlineMath math="(\omega + 1) + \omega" /> と <InlineMath math="(\omega + 1) \cdot 2" /> を簡単な形にせよ。</p>
                    <ExerciseSolution>
                        <p>結合法則（Proposition 8.1-1）と <InlineMath math="1 + \omega = \omega" /> により、次を得る。</p>
                        <BlockMath math="\begin{aligned} (\omega + 1) + \omega &= \omega + (1 + \omega) \\ &= \omega + \omega = \omega \cdot 2 \end{aligned}" />
                        <p>また左分配法則により、</p>
                        <BlockMath math="\begin{aligned} (\omega + 1) \cdot 2 &= (\omega + 1) + (\omega + 1) \\ &= \omega + (1 + \omega) + 1 \\ &= \omega \cdot 2 + 1 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>次の順序数を、<InlineMath math="0" />、後続順序数、極限順序数に分類せよ。<InlineMath math="\omega + 3" />、<InlineMath math="\omega \cdot \omega" />、<InlineMath math="\omega_1" />、<InlineMath math="0" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega + 3 = (\omega + 2) + 1" /> は後続順序数である。<InlineMath math="\omega \cdot \omega" /> と <InlineMath math="\omega_1" /> は最大元をもたないので極限順序数である。<InlineMath math="0" /> は <InlineMath math="0" /> である（Definition 8.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>実数列の全体 <InlineMath math="\mathbb{R}^{\mathbb{N}}" /> の濃度を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\mathbb{R}| = 2^{\aleph_0}" /> と、<InlineMath math="\aleph_0 \cdot \aleph_0 = \aleph_0" />（Theorem 8.3-2）により、次を得る。</p>
                        <BlockMath math="\begin{aligned} |\mathbb{R}^{\mathbb{N}}| &= (2^{\aleph_0})^{\aleph_0} \\ &= 2^{\aleph_0 \cdot \aleph_0} = 2^{\aleph_0} \end{aligned}" />
                        <p>実数列は、実数と同じだけしかない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="\mathbb{R}" /> から <InlineMath math="\mathbb{R}" /> への連続関数の全体の濃度を求めよ。</p>
                    <ExerciseSolution>
                        <p>連続関数は有理数での値で決まるので、個数は <InlineMath math="|\mathbb{R}^{\mathbb{Q}}| = (2^{\aleph_0})^{\aleph_0} = 2^{\aleph_0}" /> 以下である。定数関数が <InlineMath math="2^{\aleph_0}" /> 個あるので、以上でもある。カントール＝ベルンシュタインの定理により、濃度は <InlineMath math="2^{\aleph_0}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>順序数 <InlineMath math="\alpha" /> に対し、写像 <InlineMath math="f \colon \alpha \to \alpha" /> が狭義単調増加ならば、すべての <InlineMath math="\xi < \alpha" /> で <InlineMath math="\xi \leq f(\xi)" /> であることを証明せよ。また、これを使って整列集合はその真の始切片と順序同型にならないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(\xi) < \xi" /> となる <InlineMath math="\xi" /> があるとし、最小のものを <InlineMath math="\mu" /> とする。<InlineMath math="f(\mu) < \mu" /> なので、単調性により <InlineMath math="f(f(\mu)) < f(\mu)" /> である。すると <InlineMath math="f(\mu)" /> も同じ性質をもち、<InlineMath math="\mu" /> の最小性に反する。</p>
                        <p>整列集合 <InlineMath math="W" /> が真の始切片 <InlineMath math="W_m" /> と同型だとする。順序型 <InlineMath math="\alpha" />（Theorem 8.1-2）に移せば、狭義単調増加な <InlineMath math="f \colon \alpha \to \alpha" /> で、値がすべてある <InlineMath math="\mu < \alpha" /> より小さいものが得られる。すると <InlineMath math="f(\mu) < \mu" /> となり、上に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="\omega_1" /> の可算部分集合は、<InlineMath math="\omega_1" /> の中で上に有界であることを、ZFC で証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A \subseteq \omega_1" /> を可算集合とする。<InlineMath math="\displaystyle \beta = \bigcup A" /> は順序数の集合の合併なので順序数で、<InlineMath math="A" /> の上限である。</p>
                        <p>各 <InlineMath math="\alpha \in A" /> は <InlineMath math="\omega_1" /> の元なので可算な順序数である。<InlineMath math="\beta" /> は可算個の可算集合の合併である。選択公理のもとで、可算個の可算集合の合併は可算なので、<InlineMath math="\beta" /> は可算である。したがって <InlineMath math="\beta < \omega_1" /> であり、<InlineMath math="A" /> のすべての元は <InlineMath math="\beta" /> 以下である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="\aleph_0 \leq \kappa" /> を満たす基数 <InlineMath math="\kappa" /> について、<InlineMath math="\kappa^\kappa = 2^\kappa" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2 \leq \kappa" /> なので <InlineMath math="2^\kappa \leq \kappa^\kappa" /> である。逆に、カントールの定理（Theorem 8.3-1）により <InlineMath math="\kappa < 2^\kappa" /> なので、次の評価が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \kappa^\kappa &\leq (2^\kappa)^\kappa \\ &= 2^{\kappa \cdot \kappa} = 2^\kappa \end{aligned}" />
                        <p>最後の等号はヘッセンベルクの定理（Theorem 8.3-2）による。カントール＝ベルンシュタインの定理により、<InlineMath math="\kappa^\kappa = 2^\kappa" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
