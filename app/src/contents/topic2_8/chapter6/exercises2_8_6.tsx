import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_8_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>第一同型定理（準同型定理）を述べよ。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f : G \to G'" /> を準同型とすると、</p>
                        <BlockMath math="G/\mathrm{Ker}\, f \cong \mathrm{Im}\, f" />
                        <p className="mt-2">が成り立つ。同型写像は <InlineMath math="a\,\mathrm{Ker}\, f \mapsto f(a)" /> で与えられ、とくに <InlineMath math="f" /> が全射なら <InlineMath math="G/\mathrm{Ker}\, f \cong G'" /> である（Theorem 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>第二同型定理を述べよ。（Theorem 6.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H \leq G" />、<InlineMath math="N \trianglelefteq G" /> ならば、<InlineMath math="HN" /> は <InlineMath math="G" /> の部分群で <InlineMath math="N \trianglelefteq HN" />、<InlineMath math="H \cap N \trianglelefteq H" /> であり（Proposition 6.2-1）、</p>
                        <BlockMath math="H/(H \cap N) \cong HN/N" />
                        <p className="mt-2">が成り立つ（Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> の部分群を、<InlineMath math="8\mathbb{Z}" /> を含む <InlineMath math="\mathbb{Z}" /> の部分群との対応を用いてすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>対応定理（Theorem 6.4-1）より、<InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> の部分群は、<InlineMath math="8\mathbb{Z}" /> を含む <InlineMath math="\mathbb{Z}" /> の部分群 <InlineMath math="H" /> による <InlineMath math="H/8\mathbb{Z}" /> と 1 対 1 に対応する。<InlineMath math="\mathbb{Z}" /> の部分群は <InlineMath math="d\mathbb{Z}" />（<InlineMath math="d \geq 0" />）であり（Corollary 2.2-1）、<InlineMath math="8\mathbb{Z} \subset d\mathbb{Z}" /> は <InlineMath math="d \mid 8" /> と同値である。よって <InlineMath math="d = 1, 2, 4, 8" /> であり、<InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> の部分群は</p>
                        <BlockMath math="\langle \overline{1} \rangle = \mathbb{Z}/8\mathbb{Z}, \quad \langle \overline{2} \rangle, \quad \langle \overline{4} \rangle, \quad \langle \overline{8} \rangle = \{\overline{0}\}" />
                        <p className="mt-2">の 4 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> から <InlineMath math="\mathbb{Z}/18\mathbb{Z}" /> への準同型をすべて求めよ。さらに、それぞれの像の位数が <InlineMath math="\gcd(12, 18) = 6" /> の約数であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>準同型 <InlineMath math="f" /> は <InlineMath math="f(\overline{1}) = \overline{k}" /> で決まり、<InlineMath math="f(\overline{x}) = \overline{xk}" /> である。<InlineMath math="12\overline{k} = \overline{0}" />、すなわち <InlineMath math="18 \mid 12k" /> が必要で、これは <InlineMath math="3 \mid 2k" />、すなわち <InlineMath math="3 \mid k" /> と同値である。逆に <InlineMath math="3 \mid k" /> なら <InlineMath math="12k" /> は <InlineMath math="18" /> の倍数なので、<InlineMath math="\overline{x} \mapsto \overline{xk}" /> は well-defined な準同型である。よって <InlineMath math="k = 0, 3, 6, 9, 12, 15" /> の 6 個である。</p>
                        <p className="mt-2">像は <InlineMath math="\overline{k}" /> が生成する巡回部分群で、その位数は Proposition 2.3-2 より <InlineMath math="18/\gcd(18, k)" /> である。</p>
                        <BlockMath math="\begin{aligned} k &= 0 : 1, \quad k = 3 : 6, \quad k = 6 : 3, \\ k &= 9 : 2, \quad k = 12 : 3, \quad k = 15 : 6 \end{aligned}" />
                        <p className="mt-2">どれも <InlineMath math="6" /> の約数であり、Corollary 6.1-1 より像の位数が <InlineMath math="12" /> と <InlineMath math="18" /> をともに割り切ることと整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>正の整数 <InlineMath math="n" /> について、第一同型定理を用いて次の同型を示せ。ここで <InlineMath math="\mu_n = \{z \in \mathbb{C} \mid z^n = 1\}" /> である。</p>
                    <BlockMath math="\mathbb{C}^{\times}/\mu_n \cong \mathbb{C}^{\times}" />
                    <ExerciseSolution>
                        <p><InlineMath math="f : \mathbb{C}^{\times} \to \mathbb{C}^{\times}" />、<InlineMath math="f(z) = z^n" /> を考える。<InlineMath math="\mathbb{C}^{\times}" /> はアーベル群なので <InlineMath math="f(zw) = z^nw^n = f(z)f(w)" /> であり、<InlineMath math="f" /> は準同型である。核は <InlineMath math="z^n = 1" /> となる <InlineMath math="z" /> 全体 <InlineMath math="\mu_n" /> である。</p>
                        <p className="mt-2">全射であること：<InlineMath math="w = re^{i\theta}" />（<InlineMath math="r > 0" />）に対して <InlineMath math="z = r^{1/n}e^{i\theta/n}" /> とおくと <InlineMath math="z^n = w" /> である。</p>
                        <p className="mt-2">第一同型定理（Theorem 6.1-1）より <InlineMath math="\mathbb{C}^{\times}/\mu_n \cong \mathrm{Im}\, f = \mathbb{C}^{\times}" /> である。商群が元の群と同型になる例であり、無限群では位数の比較による制約がない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>第三同型定理を用いて、<InlineMath math="(\mathbb{Z}/24\mathbb{Z})/(6\mathbb{Z}/24\mathbb{Z})" /> がどの群と同型かを答え、位数を確かめよ。また、剰余類 <InlineMath math="\overline{7} + 6\mathbb{Z}/24\mathbb{Z}" /> が対応する元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="24\mathbb{Z} \subset 6\mathbb{Z}" /> はどちらも <InlineMath math="\mathbb{Z}" /> の正規部分群なので、第三同型定理（Theorem 6.3-1）より</p>
                        <BlockMath math="(\mathbb{Z}/24\mathbb{Z})/(6\mathbb{Z}/24\mathbb{Z}) \cong \mathbb{Z}/6\mathbb{Z}" />
                        <p className="mt-2">である。<InlineMath math="6\mathbb{Z}/24\mathbb{Z} = \{\overline{0}, \overline{6}, \overline{12}, \overline{18}\}" /> は位数 <InlineMath math="4" /> なので、左辺の位数は <InlineMath math="24/4 = 6" /> であり、右辺の位数と一致する（Proposition 6.3-1）。</p>
                        <p className="mt-2">同型写像は <InlineMath math="(k + 24\mathbb{Z}) + 6\mathbb{Z}/24\mathbb{Z} \mapsto k + 6\mathbb{Z}" /> なので、<InlineMath math="\overline{7}" /> の剰余類 <InlineMath math="\{\overline{1}, \overline{7}, \overline{13}, \overline{19}\}" /> は <InlineMath math="7 + 6\mathbb{Z} = 1 + 6\mathbb{Z}" /> に対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>加法群 <InlineMath math="\mathbb{Z}" /> の部分群 <InlineMath math="H = 6\mathbb{Z}" />、<InlineMath math="N = 15\mathbb{Z}" /> に第二同型定理を適用し、得られる同型の両辺の位数を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}" /> はアーベル群なので <InlineMath math="N \trianglelefteq \mathbb{Z}" /> である。加法的記法では <InlineMath math="HN = H + N" /> である。<InlineMath math="H + N" /> は <InlineMath math="6x + 15y" /> の形の整数全体で、<InlineMath math="\gcd(6, 15) = 3" /> の倍数全体 <InlineMath math="3\mathbb{Z}" /> に等しい（<InlineMath math="3 = 6 \cdot 3 + 15 \cdot (-1)" />）。<InlineMath math="H \cap N" /> は <InlineMath math="6" /> と <InlineMath math="15" /> の公倍数全体で、<InlineMath math="\mathrm{lcm}(6, 15) = 30" /> より <InlineMath math="30\mathbb{Z}" /> である。第二同型定理（Theorem 6.2-1）より</p>
                        <BlockMath math="6\mathbb{Z}/30\mathbb{Z} \cong 3\mathbb{Z}/15\mathbb{Z}" />
                        <p className="mt-2">である。左辺の元は <InlineMath math="0, 6, 12, 18, 24" /> の剰余類、右辺の元は <InlineMath math="0, 3, 6, 9, 12" /> の剰余類で、どちらも位数 <InlineMath math="5" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="f : G \to G'" /> を全射準同型とし、<InlineMath math="N' \trianglelefteq G'" /> とする。<InlineMath math="N = f^{-1}(N')" /> とおくと <InlineMath math="N \trianglelefteq G" /> であり、</p>
                    <BlockMath math="G/N \cong G'/N'" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi' : G' \to G'/N'" /> を自然な射影とし、合成 <InlineMath math="\varphi = \pi' \circ f : G \to G'/N'" /> を考える。準同型の合成は準同型であり（Proposition 5.1-2 (1)）、<InlineMath math="\pi'" /> は全射（Theorem 5.2-2）、<InlineMath math="f" /> も全射なので、<InlineMath math="\varphi" /> は全射準同型である。</p>
                        <p className="mt-2">核を求める。<InlineMath math="a \in G" /> について</p>
                        <BlockMath math="\begin{aligned} \varphi(a) = N' &\iff f(a)N' = N' \\ &\iff f(a) \in N' \\ &\iff a \in f^{-1}(N') = N \end{aligned}" />
                        <p className="mt-2">なので <InlineMath math="\mathrm{Ker}\, \varphi = N" /> である。Theorem 5.2-1 より <InlineMath math="N \trianglelefteq G" /> であり、第一同型定理（Theorem 6.1-1）より <InlineMath math="G/N \cong G'/N'" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>正の整数 <InlineMath math="m, n" /> について <InlineMath math="d = \gcd(m, n)" />、<InlineMath math="l = \mathrm{lcm}(m, n)" /> とする。<InlineMath math="m\mathbb{Z} + n\mathbb{Z} = d\mathbb{Z}" />、<InlineMath math="m\mathbb{Z} \cap n\mathbb{Z} = l\mathbb{Z}" /> であることを用いて、第二同型定理から <InlineMath math="dl = mn" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H = m\mathbb{Z}" />、<InlineMath math="N = n\mathbb{Z}" /> とすると、<InlineMath math="\mathbb{Z}" /> はアーベル群なので <InlineMath math="N \trianglelefteq \mathbb{Z}" /> であり、第二同型定理（Theorem 6.2-1）より</p>
                        <BlockMath math="m\mathbb{Z}/l\mathbb{Z} \cong d\mathbb{Z}/n\mathbb{Z}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">一般に正の整数 <InlineMath math="a \mid b" /> について <InlineMath math="[a\mathbb{Z} : b\mathbb{Z}] = b/a" /> である。実際、<InlineMath math="a\mathbb{Z}" /> の元 <InlineMath math="ax" /> の剰余類 <InlineMath math="ax + b\mathbb{Z}" /> は <InlineMath math="x" /> を <InlineMath math="b/a" /> で割った余りで決まり、余り <InlineMath math="0, 1, \ldots, b/a - 1" /> に対応する <InlineMath math="b/a" /> 個の剰余類は相異なる（<InlineMath math="ax - ax' \in b\mathbb{Z}" /> は <InlineMath math="(b/a) \mid (x - x')" /> と同値）。</p>
                        <p className="mt-2"><InlineMath math="m \mid l" />、<InlineMath math="d \mid n" /> なので、両辺の位数を比べて</p>
                        <BlockMath math="\frac{l}{m} = \frac{n}{d}" />
                        <p className="mt-2">であり、<InlineMath math="dl = mn" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="N \trianglelefteq G" /> で <InlineMath math="[G : N] = p" />（<InlineMath math="p" /> は素数）とする。<InlineMath math="N \subsetneq H \subsetneq G" /> をみたす部分群 <InlineMath math="H" /> は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G/N" /> は位数 <InlineMath math="p" /> の群である（Theorem 4.2-1）。素数位数の群の部分群は単位元だけの群と全体だけである（Theorem 3.3-1）。</p>
                        <p className="mt-2"><InlineMath math="N \subset H \leq G" /> とすると、対応定理（Theorem 6.4-1）より <InlineMath math="H/N" /> は <InlineMath math="G/N" /> の部分群なので、<InlineMath math="H/N = \{N\}" /> または <InlineMath math="H/N = G/N" /> である。対応は 1 対 1 なので、前者なら <InlineMath math="H = N" />、後者なら <InlineMath math="H = G" /> である。よって <InlineMath math="N" /> と <InlineMath math="G" /> の間に真に挟まる部分群は存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
