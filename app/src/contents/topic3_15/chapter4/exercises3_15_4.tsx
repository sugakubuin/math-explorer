import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>自然演繹の <InlineMath math="\forall" /> 導入と <InlineMath math="\forall" /> 除去の規則を、必要な条件を含めて述べよ。</p>
                    <ExerciseSolution>
                        <p>導入：<InlineMath math="x" /> が仮定 <InlineMath math="\Gamma" /> で自由でなく、<InlineMath math="\Gamma" /> から <InlineMath math="\varphi" /> が導けるならば、<InlineMath math="\Gamma" /> から <InlineMath math="\forall x\, \varphi" /> が導ける。除去：<InlineMath math="\Gamma" /> から <InlineMath math="\forall x\, \varphi" /> が導けるならば、<InlineMath math="x" /> に代入可能な項 <InlineMath math="t" /> について <InlineMath math="\Gamma" /> から <InlineMath math="\varphi[t/x]" /> が導ける（Definition 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>ヒルベルト流の体系における演繹定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Gamma \cup \{\varphi\} \vdash \psi" /> と <InlineMath math="\Gamma \vdash \varphi \to \psi" /> は同値である（Theorem 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>健全性定理を述べよ。また、理論が無矛盾であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Gamma \vdash \varphi" /> ならば <InlineMath math="\Gamma \models \varphi" /> である（Theorem 4.3-1）。<InlineMath math="\Gamma" /> から証明できない論理式があるとき、<InlineMath math="\Gamma" /> は無矛盾である（Definition 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>自然演繹で <InlineMath math="\exists x\, (P(x) \land Q(x)) \vdash_{\mathrm{N}} \exists x\, P(x) \land \exists x\, Q(x)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(x) \land Q(x)" /> を仮定すると、連言の除去で <InlineMath math="P(x)" /> と <InlineMath math="Q(x)" /> を得る。存在の導入で <InlineMath math="\exists x\, P(x)" /> と <InlineMath math="\exists x\, Q(x)" /> を得て、連言の導入で結論の式を得る（Proposition 4.1-1、Proposition 4.1-2）。</p>
                        <p>結論の式で <InlineMath math="x" /> は自由でないので、存在の消去の規則（Proposition 4.1-2 (2)）を仮定 <InlineMath math="\exists x\, (P(x) \land Q(x))" /> に適用して、結論を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>問いの逆 <InlineMath math="\exists x\, P(x) \land \exists x\, Q(x) \vdash \exists x\, (P(x) \land Q(x))" /> が成り立たないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M = \{0, 1\}" />、<InlineMath math="P^{\mathcal{M}} = \{0\}" />、<InlineMath math="Q^{\mathcal{M}} = \{1\}" /> とする。仮定は真だが、<InlineMath math="P" /> と <InlineMath math="Q" /> を同時に満たす元はないので結論は偽である。健全性定理（Theorem 4.3-1）の対偶により、証明は存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>ヒルベルト流の体系で <InlineMath math="\vdash \forall x\, \forall y\, (x = y \to y = x)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>(E2) で原子論理式 <InlineMath math="\varphi" /> を <InlineMath math="x = x" /> とし、左側の <InlineMath math="x" /> を <InlineMath math="y" /> に置き換えると、次の式は公理である。</p>
                        <BlockMath math="x = y \to (x = x \to y = x)" />
                        <p>(E1) の <InlineMath math="x = x" /> と合わせると、命題論理の推論により <InlineMath math="x = y \to y = x" /> を得る。仮定はないので、一般化定理（Theorem 4.2-2）を <InlineMath math="y" />、<InlineMath math="x" /> の順に使えばよい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\vdash \forall x\, (\varphi \to \psi) \to (\exists x\, \varphi \to \exists x\, \psi)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>同値性（Theorem 4.2-4）により、自然演繹で示せばよい。<InlineMath math="\forall x\, (\varphi \to \psi)" /> と <InlineMath math="\exists x\, \varphi" /> を仮定する。さらに <InlineMath math="\varphi" /> を仮定すると、<InlineMath math="\forall" /> 除去と <InlineMath math="\to" /> 除去で <InlineMath math="\psi" /> を得て、存在の導入で <InlineMath math="\exists x\, \psi" /> を得る。<InlineMath math="x" /> は <InlineMath math="\forall x\, (\varphi \to \psi)" /> と <InlineMath math="\exists x\, \psi" /> で自由でないので、存在の消去で <InlineMath math="\exists x\, \psi" /> を得る。最後に <InlineMath math="\to" /> 導入を2回使う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="x \notin \mathrm{FV}(\varphi)" /> のとき、<InlineMath math="\vdash \forall x\, (\varphi \to \psi) \leftrightarrow (\varphi \to \forall x\, \psi)" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>左から右：<InlineMath math="\forall x\, (\varphi \to \psi)" /> と <InlineMath math="\varphi" /> を仮定する。<InlineMath math="\forall" /> 除去で <InlineMath math="\varphi \to \psi" /> を得て、<InlineMath math="\psi" /> を得る。<InlineMath math="x" /> は2つの仮定で自由でないので、一般化定理（Theorem 4.2-2）により <InlineMath math="\forall x\, \psi" /> を得る。演繹定理を2回使う。</p>
                        <p>右から左：<InlineMath math="\varphi \to \forall x\, \psi" /> と <InlineMath math="\varphi" /> を仮定する。<InlineMath math="\forall x\, \psi" /> を得て、(Q1) で <InlineMath math="\psi" /> を得る。演繹定理により <InlineMath math="\varphi \to \forall x\, \psi" /> から <InlineMath math="\varphi \to \psi" /> が証明できる。<InlineMath math="x" /> は仮定 <InlineMath math="\varphi \to \forall x\, \psi" /> で自由でないので、一般化定理により <InlineMath math="\forall x\, (\varphi \to \psi)" /> を得る。</p>
                        <p>以上と演繹定理により、同値が証明できる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>無矛盾な理論 <InlineMath math="T" /> と文 <InlineMath math="\sigma" /> について、<InlineMath math="T \cup \{\sigma\}" /> と <InlineMath math="T \cup \{\neg\sigma\}" /> の少なくとも一方は無矛盾であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>両方とも矛盾すると仮定する。<InlineMath math="T \cup \{\sigma\}" /> が矛盾するので、<InlineMath math="T \vdash \neg\sigma" /> である。<InlineMath math="T \cup \{\neg\sigma\}" /> が矛盾するので、<InlineMath math="T \vdash \sigma" /> である（Theorem 4.2-1 (3)）。したがって <InlineMath math="T" /> は <InlineMath math="\sigma" /> と <InlineMath math="\neg\sigma" /> の両方を証明するので、矛盾する（Proposition 4.3-2 (1)）。これは <InlineMath math="T" /> の無矛盾性に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>理論の増加列 <InlineMath math="T_0 \subseteq T_1 \subseteq T_2 \subseteq \cdots" /> で各 <InlineMath math="T_n" /> が無矛盾ならば、<InlineMath math="\displaystyle T = \bigcup_n T_n" /> も無矛盾であることを証明せよ。また、<InlineMath math="T" /> がモデルをもたないような増加列で、各 <InlineMath math="T_n" /> がモデルをもつものは存在するかを、健全性と完全性を認めて論ぜよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> の有限部分集合 <InlineMath math="F" /> をとる。<InlineMath math="F" /> の各要素はある <InlineMath math="T_n" /> に属し、列は増加するので、最大の番号を <InlineMath math="N" /> とすれば <InlineMath math="F \subseteq T_N" /> である。<InlineMath math="T_N" /> が無矛盾なので <InlineMath math="F" /> も無矛盾である。Proposition 4.3-2 (2) により <InlineMath math="T" /> は無矛盾である。</p>
                        <p>各 <InlineMath math="T_n" /> がモデルをもてば、健全性により各 <InlineMath math="T_n" /> は無矛盾である（Proposition 4.3-1）。上により <InlineMath math="T" /> は無矛盾となる。完全性定理を認めれば、無矛盾な理論はモデルをもつので、そのような増加列は存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
