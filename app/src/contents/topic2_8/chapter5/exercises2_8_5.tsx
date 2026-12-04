import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_8_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>群の準同型写像の定義を述べよ。また、準同型 <InlineMath math="f : G \to G'" /> は単位元を単位元に写すことを示せ。</p>
                    <ExerciseSolution>
                        <p>群 <InlineMath math="G, G'" /> の間の写像 <InlineMath math="f : G \to G'" /> が、すべての <InlineMath math="a, b \in G" /> について</p>
                        <BlockMath math="f(ab) = f(a)f(b)" />
                        <p className="mt-2">をみたすとき、<InlineMath math="f" /> を準同型写像（準同型）という（Definition 5.1-1）。</p>
                        <p className="mt-2"><InlineMath math="f(e) = f(ee) = f(e)f(e)" /> の両辺に左から <InlineMath math="f(e)^{-1}" /> を掛けると <InlineMath math="e' = f(e)" /> である（Proposition 5.1-1 (1)）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>準同型 <InlineMath math="f : G \to G'" /> の核と像の定義を述べよ。また、<InlineMath math="\det : GL_n(\mathbb{R}) \to \mathbb{R}^{\times}" /> の核を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G'" /> の単位元を <InlineMath math="e'" /> とすると、核は <InlineMath math="\mathrm{Ker}\, f = \{a \in G \mid f(a) = e'\}" />、像は <InlineMath math="\mathrm{Im}\, f = \{f(a) \mid a \in G\}" /> である（Definition 5.1-2）。</p>
                        <p className="mt-2"><InlineMath math="\det" /> の核は、行列式が <InlineMath math="1" /> の行列全体 <InlineMath math="SL_n(\mathbb{R})" /> である（Example 5.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>群の同型の定義を述べよ。また、<InlineMath math="\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> であるが <InlineMath math="\mathbb{Z}/4\mathbb{Z} \not\cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> であることを、既知の判定法を用いて確かめよ。</p>
                    <ExerciseSolution>
                        <p>全単射な準同型を同型写像といい、<InlineMath math="G" /> から <InlineMath math="G'" /> への同型写像が存在するとき <InlineMath math="G" /> と <InlineMath math="G'" /> は同型であるといって <InlineMath math="G \cong G'" /> と書く（Definition 5.3-1）。</p>
                        <p className="mt-2">Theorem 5.3-2 より、<InlineMath math="\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z} \cong \mathbb{Z}/mn\mathbb{Z}" /> は <InlineMath math="\gcd(m, n) = 1" /> と同値である。<InlineMath math="\gcd(2, 3) = 1" /> なので前者は同型であり、<InlineMath math="\gcd(2, 2) = 2" /> なので後者は同型でない。後者は、<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> には位数 <InlineMath math="4" /> の元 <InlineMath math="\overline{1}" /> があるが <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> の元の位数は <InlineMath math="2" /> 以下であること（Proposition 5.3-2 (3)）からもわかる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> から <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> への準同型をすべて求め、それぞれの核と像を求めよ。</p>
                    <ExerciseSolution>
                        <p>準同型 <InlineMath math="f" /> は <InlineMath math="f(\overline{1}) = \overline{k}" /> で決まり、<InlineMath math="f(\overline{x}) = x\overline{k} = \overline{xk}" /> である（Proposition 5.1-1 (3)）。<InlineMath math="\overline{12} = \overline{0}" /> より <InlineMath math="12\overline{k} = \overline{0}" />、すなわち <InlineMath math="8 \mid 12k" /> が必要で、これは <InlineMath math="2 \mid 3k" />、すなわち <InlineMath math="k" /> が偶数であることと同値である。逆に <InlineMath math="k" /> が偶数なら、<InlineMath math="x \equiv x' \pmod{12}" /> のとき <InlineMath math="xk - x'k" /> は <InlineMath math="12k" /> の倍数で <InlineMath math="8" /> の倍数なので、<InlineMath math="\overline{x} \mapsto \overline{xk}" /> は well-defined な準同型である。よって準同型は <InlineMath math="k = 0, 2, 4, 6" /> の 4 個である。</p>
                        <p className="mt-4">(1) <InlineMath math="k = 0" />：自明な準同型で、核は全体、像は <InlineMath math="\{\overline{0}\}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="k = 2" />：像は <InlineMath math="\{\overline{0}, \overline{2}, \overline{4}, \overline{6}\}" />、核は <InlineMath math="8 \mid 2x" />、すなわち <InlineMath math="4 \mid x" /> となる <InlineMath math="\{\overline{0}, \overline{4}, \overline{8}\}" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="k = 4" />：像は <InlineMath math="\{\overline{0}, \overline{4}\}" />、核は <InlineMath math="8 \mid 4x" />、すなわち <InlineMath math="x" /> が偶数となる <InlineMath math="\{\overline{0}, \overline{2}, \ldots, \overline{10}\}" /> である。</p>
                        <p className="mt-4">(4) <InlineMath math="k = 6" />：<InlineMath math="6x" /> は <InlineMath math="x = 1, 2, 3" /> で <InlineMath math="\overline{6}, \overline{4}, \overline{2}" /> なので像は <InlineMath math="\{\overline{0}, \overline{2}, \overline{4}, \overline{6}\}" />、核は <InlineMath math="8 \mid 6x" />、すなわち <InlineMath math="4 \mid x" /> となる <InlineMath math="\{\overline{0}, \overline{4}, \overline{8}\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="(\mathbb{Z}/9\mathbb{Z})^{\times}" /> が巡回群であることを示し、自己同型群 <InlineMath math="\mathrm{Aut}(\mathbb{Z}/9\mathbb{Z})" /> がどの巡回群と同型かを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\mathbb{Z}/9\mathbb{Z})^{\times} = \{\overline{1}, \overline{2}, \overline{4}, \overline{5}, \overline{7}, \overline{8}\}" /> は位数 <InlineMath math="\phi(9) = 6" /> の群である。<InlineMath math="9" /> を法として</p>
                        <BlockMath math="\begin{aligned} 2^1 &= 2, \quad 2^2 = 4, \quad 2^3 = 8, \quad 2^4 \equiv 7, \\ 2^5 &\equiv 5, \quad 2^6 \equiv 1 \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="\overline{2}" /> の位数は <InlineMath math="6" /> であり、<InlineMath math="(\mathbb{Z}/9\mathbb{Z})^{\times} = \langle \overline{2} \rangle" /> は巡回群である。Theorem 5.3-1 より <InlineMath math="(\mathbb{Z}/9\mathbb{Z})^{\times} \cong \mathbb{Z}/6\mathbb{Z}" /> である。</p>
                        <p className="mt-2">Theorem 5.4-1 より <InlineMath math="\mathrm{Aut}(\mathbb{Z}/9\mathbb{Z}) \cong (\mathbb{Z}/9\mathbb{Z})^{\times}" /> なので、<InlineMath math="\mathrm{Aut}(\mathbb{Z}/9\mathbb{Z}) \cong \mathbb{Z}/6\mathbb{Z}" /> である。生成元は <InlineMath math="x \mapsto 2x" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="S_3" /> の内部自己同型 <InlineMath math="\iota_g(x) = gxg^{-1}" /> について、<InlineMath math="g = (1\,2\,3)" /> のとき、互換 <InlineMath math="(1\,2)" />、<InlineMath math="(1\,3)" />、<InlineMath math="(2\,3)" /> の像を求めよ。ただし積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す置換とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g^{-1} = (1\,3\,2)" /> である。<InlineMath math="g x g^{-1}" /> を、右から順に置換を施して計算する。</p>
                        <p className="mt-4">(1) <InlineMath math="x = (1\,2)" />：<InlineMath math="1 \mapsto 3 \mapsto 3 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 2 \mapsto 3" />、<InlineMath math="3 \mapsto 2 \mapsto 1 \mapsto 2" /> なので、<InlineMath math="\iota_g((1\,2)) = (2\,3)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="x = (1\,3)" />：<InlineMath math="1 \mapsto 3 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 1 \mapsto 3 \mapsto 1" />、<InlineMath math="3 \mapsto 2 \mapsto 2 \mapsto 3" /> なので、<InlineMath math="\iota_g((1\,3)) = (1\,2)" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="x = (2\,3)" />：<InlineMath math="1 \mapsto 3 \mapsto 2 \mapsto 3" />、<InlineMath math="3 \mapsto 2 \mapsto 3 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 1 \mapsto 2" /> なので、<InlineMath math="\iota_g((2\,3)) = (1\,3)" /> である。</p>
                        <p className="mt-2"><InlineMath math="\iota_g" /> は自己同型なので（Proposition 5.4-2 (1)）互換の集合を並べ替えており、ここでは <InlineMath math="(1\,2) \mapsto (2\,3) \mapsto (1\,3) \mapsto (1\,2)" /> と巡回的に写している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>正の整数 <InlineMath math="n" /> について、<InlineMath math="f : \mathbb{C}^{\times} \to \mathbb{C}^{\times}" />、<InlineMath math="f(z) = z^n" /> が準同型であることを示し、その核と像を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}^{\times}" /> はアーベル群なので、Proposition 1.4-7 より <InlineMath math="f(zw) = (zw)^n = z^nw^n = f(z)f(w)" /> であり、<InlineMath math="f" /> は準同型である。</p>
                        <p className="mt-2">核は <InlineMath math="z^n = 1" /> となる <InlineMath math="z" />、すなわち <InlineMath math="1" /> の <InlineMath math="n" /> 乗根全体</p>
                        <BlockMath math="\mathrm{Ker}\, f = \{e^{2\pi ik/n} \mid k = 0, 1, \ldots, n - 1\}" />
                        <p className="mt-2">であり、<InlineMath math="n" /> 個の元からなる。像については、<InlineMath math="0" /> でない複素数 <InlineMath math="w = re^{i\theta}" />（<InlineMath math="r > 0" />）に対して <InlineMath math="z = r^{1/n}e^{i\theta/n}" /> とおくと <InlineMath math="z^n = w" /> なので、<InlineMath math="f" /> は全射であり <InlineMath math="\mathrm{Im}\, f = \mathbb{C}^{\times}" /> である。核が <InlineMath math="\{1\}" /> でないので、<InlineMath math="n \geq 2" /> のとき <InlineMath math="f" /> は単射でない（Proposition 5.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>加法群 <InlineMath math="\mathbb{Z}" /> の自己同型群 <InlineMath math="\mathrm{Aut}(\mathbb{Z})" /> は位数 <InlineMath math="2" /> の群であり、<InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> と同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \in \mathrm{Aut}(\mathbb{Z})" /> とし、<InlineMath math="k = f(1)" /> とおく。Proposition 5.1-1 (3) より <InlineMath math="f(n) = nk" /> なので、<InlineMath math="f" /> は <InlineMath math="k" /> で決まり、像は <InlineMath math="k\mathbb{Z}" /> である。<InlineMath math="f" /> は全射なので <InlineMath math="k\mathbb{Z} = \mathbb{Z}" /> であり、<InlineMath math="1 \in k\mathbb{Z}" /> より <InlineMath math="k" /> は <InlineMath math="1" /> の約数、すなわち <InlineMath math="k = \pm 1" /> である。</p>
                        <p className="mt-2">逆に、<InlineMath math="k = 1" /> なら <InlineMath math="f = \mathrm{id}" />、<InlineMath math="k = -1" /> なら <InlineMath math="f(n) = -n" /> であり、どちらも全単射な準同型なので自己同型である（Definition 5.4-1）。よって <InlineMath math="\mathrm{Aut}(\mathbb{Z}) = \{\mathrm{id}, -\mathrm{id}\}" /> は位数 <InlineMath math="2" /> の群であり、<InlineMath math="2" /> は素数なので Corollary 5.3-1 より <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> と同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>群 <InlineMath math="G" /> について、写像 <InlineMath math="f : G \to G" />、<InlineMath math="f(x) = x^{-1}" /> が自己同型であるための必要十分条件は、<InlineMath math="G" /> がアーベル群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は <InlineMath math="f(f(x)) = x" /> をみたすので全単射である（Proposition 1.4-3 (1)）。よって <InlineMath math="f" /> が自己同型であることは、準同型であることと同値である。</p>
                        <p className="mt-2"><InlineMath math="G" /> がアーベル群なら、Proposition 1.4-3 (2) より</p>
                        <BlockMath math="f(xy) = (xy)^{-1} = y^{-1}x^{-1} = x^{-1}y^{-1} = f(x)f(y)" />
                        <p className="mt-2">であり、<InlineMath math="f" /> は準同型である。</p>
                        <p className="mt-2">逆に <InlineMath math="f" /> が準同型とすると、すべての <InlineMath math="x, y" /> について <InlineMath math="y^{-1}x^{-1} = (xy)^{-1} = f(xy) = f(x)f(y) = x^{-1}y^{-1}" /> である。<InlineMath math="x, y" /> をそれぞれ <InlineMath math="x^{-1}, y^{-1}" /> に置き換えると <InlineMath math="yx = xy" /> であり、<InlineMath math="G" /> はアーベル群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="S_3" /> から <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> への準同型は、自明な準同型（すべての元を <InlineMath math="\overline{0}" /> に写すもの）だけであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f : S_3 \to \mathbb{Z}/3\mathbb{Z}" /> を準同型とする。互換 <InlineMath math="\tau" /> の位数は <InlineMath math="2" /> なので、Proposition 5.1-2 (2) より <InlineMath math="\mathrm{ord}(f(\tau))" /> は <InlineMath math="2" /> を割り切る。一方 <InlineMath math="\mathrm{ord}(f(\tau))" /> は <InlineMath math="|\mathbb{Z}/3\mathbb{Z}| = 3" /> を割り切る（Corollary 3.2-1）。よって <InlineMath math="\mathrm{ord}(f(\tau)) = 1" />、すなわち <InlineMath math="f(\tau) = \overline{0}" /> である。</p>
                        <p className="mt-2"><InlineMath math="S_3" /> は互換 <InlineMath math="(1\,2)" />、<InlineMath math="(2\,3)" /> で生成される（Example 2.4-4）。Proposition 2.4-3 より <InlineMath math="S_3" /> の任意の元はこれらとその逆元の積であり、準同型の性質から <InlineMath math="f" /> の値は <InlineMath math="\overline{0}" /> の和、すなわち <InlineMath math="\overline{0}" /> である。よって <InlineMath math="f" /> は自明な準同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
