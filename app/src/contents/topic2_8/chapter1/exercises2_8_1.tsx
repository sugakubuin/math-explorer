import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_8_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>群の定義を述べよ。（Definition 1.1-5）</p>
                    <ExerciseSolution>
                        <p>集合 <InlineMath math="G" /> と <InlineMath math="G" /> 上の二項演算 <InlineMath math="(a, b) \mapsto ab" /> の組で、次の 3 条件をみたすものを群という（Definition 1.1-5）。</p>
                        <p className="mt-4">(1) 結合律：すべての <InlineMath math="a, b, c \in G" /> について <InlineMath math="(ab)c = a(bc)" /> が成り立つ。</p>
                        <p className="mt-4">(2) 単位元の存在：すべての <InlineMath math="a \in G" /> について <InlineMath math="ea = ae = a" /> となる <InlineMath math="e \in G" /> が存在する。</p>
                        <p className="mt-4">(3) 逆元の存在：各 <InlineMath math="a \in G" /> に対して <InlineMath math="ab = ba = e" /> となる <InlineMath math="b \in G" /> が存在する。</p>
                        <p className="mt-2">結合律だけをみたすものが半群、さらに単位元をもつものがモノイドであり（Definition 1.1-3、Definition 1.1-4）、群はすべての元が逆元をもつモノイドである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>既約剰余類群 <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times}" /> の元をすべて挙げ、各元の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times}" /> は <InlineMath math="8" /> と互いに素な剰余類全体なので（Definition 1.2-2）</p>
                        <BlockMath math="(\mathbb{Z}/8\mathbb{Z})^{\times} = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}" />
                        <p className="mt-2">である。<InlineMath math="3^2 = 9" />、<InlineMath math="5^2 = 25" />、<InlineMath math="7^2 = 49" /> はどれも <InlineMath math="8" /> を法として <InlineMath math="1" /> に合同なので、<InlineMath math="\overline{3}^2 = \overline{5}^2 = \overline{7}^2 = \overline{1}" /> である。よって各元の逆元は自分自身であり、<InlineMath math="\overline{1}^{-1} = \overline{1}" />、<InlineMath math="\overline{3}^{-1} = \overline{3}" />、<InlineMath math="\overline{5}^{-1} = \overline{5}" />、<InlineMath math="\overline{7}^{-1} = \overline{7}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>アーベル群の定義を述べよ。また、置換 <InlineMath math="(1\,2)" /> と <InlineMath math="(1\,3)" /> の積を計算して、<InlineMath math="S_3" /> がアーベル群でないことを確かめよ。ただし積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す置換とする。</p>
                    <ExerciseSolution>
                        <p>群 <InlineMath math="G" /> のすべての元 <InlineMath math="a, b" /> について <InlineMath math="ab = ba" /> が成り立つとき、<InlineMath math="G" /> をアーベル群（可換群）という（Definition 1.3-1）。</p>
                        <p className="mt-2"><InlineMath math="(1\,2)(1\,3)" /> は <InlineMath math="(1\,3)" /> を先に施すので、<InlineMath math="1 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 2 \mapsto 1" /> となり、<InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> である。<InlineMath math="(1\,3)(1\,2)" /> は <InlineMath math="1 \mapsto 2 \mapsto 2" />、<InlineMath math="2 \mapsto 1 \mapsto 3" />、<InlineMath math="3 \mapsto 3 \mapsto 1" /> となり、<InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" /> である。<InlineMath math="(1\,3\,2) \neq (1\,2\,3)" /> なので <InlineMath math="S_3" /> はアーベル群でない（Example 1.2-8）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>整数全体 <InlineMath math="\mathbb{Z}" /> 上の演算 <InlineMath math="a * b = a + b - 1" /> について、<InlineMath math="(\mathbb{Z}, *)" /> が群であることを示し、単位元と <InlineMath math="a" /> の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a + b - 1" /> は整数なので、<InlineMath math="*" /> は <InlineMath math="\mathbb{Z}" /> 上の二項演算である（Definition 1.1-1）。</p>
                        <p className="mt-4">(1) 結合律：</p>
                        <BlockMath math="\begin{aligned} (a * b) * c &= (a + b - 1) + c - 1 \\ &= a + b + c - 2, \\ a * (b * c) &= a + (b + c - 1) - 1 \\ &= a + b + c - 2 \end{aligned}" />
                        <p className="mt-2">なので <InlineMath math="(a * b) * c = a * (b * c)" /> である。</p>
                        <p className="mt-4">(2) 単位元：<InlineMath math="a * 1 = a + 1 - 1 = a" />、<InlineMath math="1 * a = a" /> なので、<InlineMath math="1" /> が単位元である。</p>
                        <p className="mt-4">(3) 逆元：<InlineMath math="a * (2 - a) = a + (2 - a) - 1 = 1" />、<InlineMath math="(2 - a) * a = 1" /> なので、<InlineMath math="a" /> の逆元は <InlineMath math="2 - a" /> である。</p>
                        <p className="mt-2">以上より <InlineMath math="(\mathbb{Z}, *)" /> は群である（Definition 1.1-5）。<InlineMath math="a * b = b * a" /> なのでアーベル群でもある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>次のそれぞれが群であるかどうかを判定し、群でない場合は群の公理のどれが成り立たないかを答えよ。</p>
                    <p className="mt-2">(1) 非負整数全体 <InlineMath math="\{0, 1, 2, \ldots\}" /> と加法</p>
                    <p className="mt-2">(2) <InlineMath math="0" /> でない有理数全体 <InlineMath math="\mathbb{Q}^{\times}" /> と乗法</p>
                    <p className="mt-2">(3) 整数全体 <InlineMath math="\mathbb{Z}" /> と減法 <InlineMath math="(a, b) \mapsto a - b" /></p>
                    <p className="mt-2">(4) <InlineMath math="2 \times 2" /> 実行列全体と行列の積</p>
                    <ExerciseSolution>
                        <p>(1) 加法は結合的で、<InlineMath math="0" /> が単位元である。しかし <InlineMath math="1" /> に対して <InlineMath math="1 + x = 0" /> となる非負整数 <InlineMath math="x" /> はないので、逆元の存在が成り立たない。これは群でなくモノイドである（Definition 1.1-4）。</p>
                        <p className="mt-4">(2) 有理数の積は結合的で、<InlineMath math="1" /> が単位元であり、<InlineMath math="a \neq 0" /> の逆元は <InlineMath math="1/a \in \mathbb{Q}^{\times}" /> である。よって群である（Definition 1.2-1）。</p>
                        <p className="mt-4">(3) <InlineMath math="(1 - 1) - 1 = -1" />、<InlineMath math="1 - (1 - 1) = 1" /> なので結合律が成り立たず、群でない。</p>
                        <p className="mt-4">(4) 行列の積は結合的で、単位行列 <InlineMath math="I" /> が単位元である。しかし零行列 <InlineMath math="O" /> は <InlineMath math="OX = I" /> となる <InlineMath math="X" /> をもたないので、逆元の存在が成り立たない。これは群でなくモノイドである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b" /> について <InlineMath math="(ab)^{-1} = b^{-1}a^{-1}" /> が成り立つことを示せ。また、<InlineMath math="S_3" /> で <InlineMath math="a = (1\,2)" />、<InlineMath math="b = (1\,3)" /> とするとき、<InlineMath math="(ab)^{-1} \neq a^{-1}b^{-1}" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>結合律を使うと</p>
                        <BlockMath math="\begin{aligned} (ab)(b^{-1}a^{-1}) &= a(bb^{-1})a^{-1} \\ &= aa^{-1} = e, \\ (b^{-1}a^{-1})(ab) &= b^{-1}(a^{-1}a)b \\ &= b^{-1}b = e \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="b^{-1}a^{-1}" /> は <InlineMath math="ab" /> の逆元である。逆元はただ一つなので（Proposition 1.4-2）、<InlineMath math="(ab)^{-1} = b^{-1}a^{-1}" /> である（Proposition 1.4-3）。</p>
                        <p className="mt-2"><InlineMath math="S_3" /> では、互換は 2 回施すと元に戻るので <InlineMath math="a^{-1} = a" />、<InlineMath math="b^{-1} = b" /> である。問題 1.3 の計算より <InlineMath math="ab = (1\,3\,2)" /> なので、<InlineMath math="(ab)^{-1} = (1\,2\,3)" /> である。一方 <InlineMath math="a^{-1}b^{-1} = (1\,2)(1\,3) = (1\,3\,2)" /> であり、<InlineMath math="(ab)^{-1} \neq a^{-1}b^{-1}" /> である。正しい等式 <InlineMath math="(ab)^{-1} = b^{-1}a^{-1} = (1\,3)(1\,2) = (1\,2\,3)" /> とはたしかに一致している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="S_3" /> において、方程式 <InlineMath math="(1\,2\,3)\,x = (1\,2)" /> と <InlineMath math="y\,(1\,2\,3) = (1\,2)" /> を解け。ただし積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す置換とする。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.4-5 より、解はそれぞれ <InlineMath math="x = (1\,2\,3)^{-1}(1\,2)" />、<InlineMath math="y = (1\,2)(1\,2\,3)^{-1}" /> でただ一つに定まる。<InlineMath math="(1\,2\,3)^{-1} = (1\,3\,2)" /> である。</p>
                        <p className="mt-4">(1) <InlineMath math="x = (1\,3\,2)(1\,2)" /> は <InlineMath math="(1\,2)" /> を先に施すので、<InlineMath math="1 \mapsto 2 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 3" />、<InlineMath math="3 \mapsto 3 \mapsto 2" /> となり、<InlineMath math="x = (2\,3)" /> である。検算すると <InlineMath math="(1\,2\,3)(2\,3)" /> は <InlineMath math="1 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 3 \mapsto 1" />、<InlineMath math="3 \mapsto 2 \mapsto 3" /> より <InlineMath math="(1\,2)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="y = (1\,2)(1\,3\,2)" /> は <InlineMath math="(1\,3\,2)" /> を先に施すので、<InlineMath math="1 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 2 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 2" /> となり、<InlineMath math="y = (1\,3)" /> である。</p>
                        <p className="mt-2"><InlineMath math="x \neq y" /> であり、非可換群では左から掛ける方程式と右から掛ける方程式の解が異なりうる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>群 <InlineMath math="G" /> のすべての元 <InlineMath math="a, b" /> について <InlineMath math="(ab)^{-1} = a^{-1}b^{-1}" /> が成り立つならば、<InlineMath math="G" /> はアーベル群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.4-3 より <InlineMath math="(ab)^{-1} = b^{-1}a^{-1}" /> なので、仮定から、すべての <InlineMath math="a, b \in G" /> について</p>
                        <BlockMath math="b^{-1}a^{-1} = a^{-1}b^{-1}" />
                        <p className="mt-2">が成り立つ。任意の <InlineMath math="x, y \in G" /> をとり、この式で <InlineMath math="a = x^{-1}" />、<InlineMath math="b = y^{-1}" /> とおくと、<InlineMath math="(x^{-1})^{-1} = x" />（Proposition 1.4-3）より</p>
                        <BlockMath math="yx = xy" />
                        <p className="mt-2">を得る。よって <InlineMath math="G" /> はアーベル群である（Definition 1.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> について、写像 <InlineMath math="L_a : G \to G" />、<InlineMath math="L_a(x) = ax" /> は全単射であることを示せ。さらに、これを用いて、有限群の演算表の各行には <InlineMath math="G" /> のすべての元がちょうど 1 回ずつ現れることを示せ。（Proposition 1.4-8）</p>
                    <ExerciseSolution>
                        <p>単射性：<InlineMath math="L_a(x) = L_a(y)" />、すなわち <InlineMath math="ax = ay" /> なら、左簡約法則（Proposition 1.4-4）より <InlineMath math="x = y" /> である。</p>
                        <p className="mt-2">全射性：<InlineMath math="y \in G" /> に対して <InlineMath math="x = a^{-1}y" /> とおくと <InlineMath math="L_a(x) = aa^{-1}y = y" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="L_a" /> は全単射である。</p>
                        <p className="mt-2">演算表の <InlineMath math="a" /> の行には、列の元 <InlineMath math="x" /> を動かしたときの積 <InlineMath math="ax = L_a(x)" /> が並ぶ（Definition 1.4-2）。<InlineMath math="L_a" /> は単射なので、異なる列には異なる元が現れ、同じ元が 2 回現れることはない。<InlineMath math="L_a" /> は全射なので、<InlineMath math="G" /> のすべての元がどこかの列に現れる。よって各行には <InlineMath math="G" /> のすべての元がちょうど 1 回ずつ現れる。列についても <InlineMath math="R_a(x) = xa" /> で同様である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>群 <InlineMath math="G, H" /> について、直積 <InlineMath math="G \times H" /> がアーベル群であるための必要十分条件は、<InlineMath math="G" /> と <InlineMath math="H" /> がともにアーベル群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>直積の演算は成分ごとの演算 <InlineMath math="(g, h)(g', h') = (gg', hh')" /> である（Definition 1.2-6）。<InlineMath math="G, H" /> の単位元を <InlineMath math="e_G, e_H" /> と書く。</p>
                        <p className="mt-2">十分性：<InlineMath math="G, H" /> がアーベル群なら、</p>
                        <BlockMath math="\begin{aligned} (g, h)(g', h') &= (gg', hh') \\ &= (g'g, h'h) = (g', h')(g, h) \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="G \times H" /> はアーベル群である。</p>
                        <p className="mt-2">必要性：<InlineMath math="G \times H" /> がアーベル群とする。<InlineMath math="a, b \in G" /> について、<InlineMath math="(a, e_H)" /> と <InlineMath math="(b, e_H)" /> は可換なので</p>
                        <BlockMath math="\begin{aligned} (ab, e_H) &= (a, e_H)(b, e_H) \\ &= (b, e_H)(a, e_H) = (ba, e_H) \end{aligned}" />
                        <p className="mt-2">であり、第 1 成分を比べて <InlineMath math="ab = ba" /> である。よって <InlineMath math="G" /> はアーベル群である。<InlineMath math="H" /> についても <InlineMath math="(e_G, c)" />、<InlineMath math="(e_G, d)" /> を考えれば同様である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
