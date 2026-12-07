import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> と <InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> が随伴 <InlineMath math="F \dashv G" /> であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>対象 <InlineMath math="A, B" /> について自然な全単射 <InlineMath math="\mathrm{Hom}_{\mathcal{D}}(FA, B) \cong \mathrm{Hom}_{\mathcal{C}}(A, GB)" /> が存在することである（Definition 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>随伴の単位 <InlineMath math="\eta" /> と余単位 <InlineMath math="\varepsilon" /> が満たす三角恒等式を書け。</p>
                    <ExerciseSolution>
                        <p>次の2式である（Theorem 6.1-1）。</p>
                        <BlockMath math="\begin{aligned} \varepsilon_{F A} \circ F \eta_A &= \mathrm{id}_{F A}, \\ G \varepsilon_B \circ \eta_{G B} &= \mathrm{id}_{G B} \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>右随伴と左随伴は、それぞれ極限と余極限のどちらを保存するか。</p>
                    <ExerciseSolution>
                        <p>右随伴は極限を保存し（Theorem 6.3-3）、左随伴は余極限を保存する（Corollary 6.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>自由群の随伴 <InlineMath math="F \dashv U" /> で、<InlineMath math="S = \{a\}" /> のとき、単位 <InlineMath math="\eta_S" /> と、群 <InlineMath math="G" /> の余単位 <InlineMath math="\varepsilon_G" /> を具体的に述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\eta_S \colon \{a\} \to U F \{a\}" /> は、<InlineMath math="a" /> を生成元 <InlineMath math="a" /> に送る。<InlineMath math="F\{a\} \cong \mathbb{Z}" /> である。<InlineMath math="\varepsilon_G \colon F U G \to G" /> は、<InlineMath math="G" /> の元を文字とする語を、<InlineMath math="G" /> の中で実際に掛け合わせた元に送る準同型である（Definition 6.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>単調写像 <InlineMath math="f \colon \mathbb{Z} \to \mathbb{Z}" />、<InlineMath math="f(n) = 2n" /> の右随伴と左随伴を求めよ。</p>
                    <ExerciseSolution>
                        <p>右随伴 <InlineMath math="g" /> は <InlineMath math="2n \leq m \iff n \leq g(m)" /> を満たすので、<InlineMath math="g(m) = \lfloor m/2 \rfloor" /> である。左随伴 <InlineMath math="h" /> は <InlineMath math="h(m) \leq n \iff m \leq 2n" /> を満たすので、<InlineMath math="h(m) = \lceil m/2 \rceil" /> である（Definition 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>忘却関手 <InlineMath math="U \colon \mathbf{Vect}_k \to \mathbf{Set}" /> が右随伴をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p>右随伴をもてば、<InlineMath math="U" /> は余極限、特に始対象を保存する（Corollary 6.3-1）。<InlineMath math="\mathbf{Vect}_k" /> の始対象は零空間で、その台集合は1元である。<InlineMath math="\mathbf{Set}" /> の始対象は空集合なので、保存されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="F \dashv G" /> とする。<InlineMath math="F" /> がエピ射を保存することを、随伴の全単射を使って示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e \colon A \to A'" /> をエピ射とし、<InlineMath math="x, y \colon FA' \to B" /> が <InlineMath math="x\, Fe = y\, Fe" /> を満たすとする。<InlineMath math="\varphi" /> の自然性により <InlineMath math="\varphi(x\, Fe) = \varphi(x)\, e" /> なので、<InlineMath math="\varphi(x)\, e = \varphi(y)\, e" /> である。<InlineMath math="e" /> はエピ射なので <InlineMath math="\varphi(x) = \varphi(y)" /> となり、<InlineMath math="\varphi" /> が単射なので <InlineMath math="x = y" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>随伴 <InlineMath math="F \dashv G" /> について、<InlineMath math="G" /> が充満忠実であるための必要十分条件は、余単位 <InlineMath math="\varepsilon" /> が自然同型であることである。これを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B, B'" /> について、写像 <InlineMath math="G_{B, B'}" /> と全単射 <InlineMath math="\varphi^{-1} \colon \mathrm{Hom}(GB, GB') \to \mathrm{Hom}(FGB, B')" /> の合成を考える。<InlineMath math="b \colon B \to B'" /> に対し、次が成り立つ。</p>
                        <BlockMath math="\varphi^{-1}(G b) = \varepsilon_{B'}\, F G b = b\, \varepsilon_B" />
                        <p>よって合成は <InlineMath math="b \mapsto b\, \varepsilon_B" /> である。<InlineMath math="G" /> が充満忠実であることは、すべての <InlineMath math="B'" /> でこの写像が全単射であること、すなわち <InlineMath math="h^{B} \Rightarrow h^{FGB}" /> が自然同型であることと同値である。これが <InlineMath math="\varepsilon_B" /> の同型性と同値であることを確かめる。</p>
                        <p>全単射ならば、<InlineMath math="B' = FGB" /> での全射性により <InlineMath math="c\, \varepsilon_B = \mathrm{id}_{FGB}" /> となる <InlineMath math="c" /> がある。<InlineMath math="(\varepsilon_B c)\, \varepsilon_B = \varepsilon_B" /> と、<InlineMath math="B' = B" /> での単射性から、<InlineMath math="\varepsilon_B c = \mathrm{id}_B" /> である。逆に <InlineMath math="\varepsilon_B" /> が同型射ならば、<InlineMath math="b \mapsto b\, \varepsilon_B" /> は <InlineMath math="x \mapsto x\, \varepsilon_B^{-1}" /> を逆写像にもつ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>ガロア接続 <InlineMath math="(f, g)" /> について、<InlineMath math="f g f = f" /> および <InlineMath math="g f g = g" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f p \leq f p" /> から <InlineMath math="p \leq g f p" /> を得る（単位）。同様に <InlineMath math="g q \leq g q" /> から <InlineMath math="f g q \leq q" /> を得る（余単位）。</p>
                        <p>第1式を示す。<InlineMath math="p \leq g f p" /> に単調写像 <InlineMath math="f" /> を施すと <InlineMath math="f p \leq f g f p" /> である。一方、第2の不等式で <InlineMath math="q = f p" /> とすると <InlineMath math="f g f p \leq f p" /> である。反対称律により <InlineMath math="f g f p = f p" /> となる。</p>
                        <p><InlineMath math="g f g = g" /> も同様である。<InlineMath math="p = g q" /> として <InlineMath math="g q \leq g f g q" /> であり、<InlineMath math="f g q \leq q" /> に <InlineMath math="g" /> を施すと <InlineMath math="g f g q \leq g q" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>圏 <InlineMath math="\mathcal{C}" /> がすべての <InlineMath math="\mathcal{J}" /> 型の極限をもつとする。定値関手を対応させる <InlineMath math="\Delta \colon \mathcal{C} \to [\mathcal{J}, \mathcal{C}]" /> は右随伴をもち、それは極限をとる関手であることを示せ。ただし <InlineMath math="\mathcal{J}" /> は小圏とする。</p>
                    <ExerciseSolution>
                        <p>各図式 <InlineMath math="D" /> の極限錐を一つ選び、<InlineMath math="\displaystyle \pi^D \colon \Delta(\lim D) \Rightarrow D" /> とする。任意の対象 <InlineMath math="N" /> と自然変換 <InlineMath math="\lambda \colon \Delta N \Rightarrow D" />（すなわち錐）に対し、<InlineMath math="\pi^D_j u = \lambda_j" /> となる <InlineMath math="\displaystyle u \colon N \to \lim D" /> がただ1つある。これは <InlineMath math="\pi^D" /> が、<InlineMath math="\Delta" /> から <InlineMath math="D" /> への「余普遍射」であること、すなわち反対圏で <InlineMath math="D" /> から <InlineMath math="\Delta^{\mathrm{op}}" /> への普遍射であることを意味する。</p>
                        <p>Theorem 6.1-2 を反対圏に適用すると、<InlineMath math="\Delta" /> は右随伴をもち、対象の対応は <InlineMath math="\displaystyle D \mapsto \lim D" /> である。全単射は <InlineMath math="\displaystyle \mathrm{Hom}(N, \lim D) \cong \mathrm{Nat}(\Delta N, D)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
