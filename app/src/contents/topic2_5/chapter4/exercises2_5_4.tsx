import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>位相空間の間の写像 <InlineMath math="f: X \to Y" /> が同相写像であることの定義を述べよ。また、2つの空間が同相であるとはどういうことか述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 4.1-1 より、<InlineMath math="f" /> が同相写像であるとは、次の3条件を満たすことをいう。</p>
                        <p className="mt-2">(1) <InlineMath math="f" /> は全単射である。</p>
                        <p className="mt-2">(2) <InlineMath math="f" /> は連続である。</p>
                        <p className="mt-2">(3) 逆写像 <InlineMath math="f^{-1}: Y \to X" /> も連続である。</p>
                        <p className="mt-2"><InlineMath math="X" /> から <InlineMath math="Y" /> への同相写像が存在するとき、<InlineMath math="X" /> と <InlineMath math="Y" /> は同相であるといい、<InlineMath math="X \cong Y" /> と表す。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>開写像と閉写像の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 4.1-2 より、写像 <InlineMath math="f: X \to Y" /> が開写像であるとは、<InlineMath math="X" /> の任意の開集合 <InlineMath math="U" /> に対して <InlineMath math="f(U)" /> が <InlineMath math="Y" /> の開集合となることをいう。</p>
                        <p className="mt-2">閉写像であるとは、<InlineMath math="X" /> の任意の閉集合 <InlineMath math="F" /> に対して <InlineMath math="f(F)" /> が <InlineMath math="Y" /> の閉集合となることをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>位相的不変量と埋め込みの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 4.3-1 より、位相空間の性質 <InlineMath math="P" /> が位相的不変量であるとは、同相な2つの空間 <InlineMath math="X, Y" /> について、<InlineMath math="X" /> が <InlineMath math="P" /> を満たすならば <InlineMath math="Y" /> も <InlineMath math="P" /> を満たすことをいう。</p>
                        <p className="mt-2">Definition 4.4-1 より、写像 <InlineMath math="f: X \to Y" /> が埋め込みであるとは、<InlineMath math="f" /> が <InlineMath math="X" /> から像 <InlineMath math="f(X)" />（<InlineMath math="Y" /> からの相対位相を入れたもの）への同相写像であることをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>次の同相を示せ。</p>
                    <p>(1) 実数 <InlineMath math="a < b" />、<InlineMath math="c < d" /> に対し、<InlineMath math="(a, b) \cong (c, d)" />。</p>
                    <p>(2) <InlineMath math="\mathbb{R} \cong (0, \infty)" />。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f(x) = c + \frac{d - c}{b - a}(x - a)" /> とおく。<InlineMath math="f" /> は狭義増加な一次関数であり、<InlineMath math="f(a) = c" />、<InlineMath math="f(b) = d" /> であるから、<InlineMath math="(a, b)" /> から <InlineMath math="(c, d)" /> への全単射を与える。逆写像 <InlineMath math="f^{-1}(y) = a + \frac{b - a}{d - c}(y - c)" /> も一次関数である。一次関数は連続であるから、その制限も連続であり（Proposition 3.3-2）、<InlineMath math="f" /> は同相写像である。よって <InlineMath math="(a, b) \cong (c, d)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\exp: \mathbb{R} \to (0, \infty)" /> は連続な全単射であり、逆写像 <InlineMath math="\ln: (0, \infty) \to \mathbb{R}" /> も連続である。よって <InlineMath math="\exp" /> は同相写像であり、<InlineMath math="\mathbb{R} \cong (0, \infty)" /> である（Example 4.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>恒等写像 <InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}_{\mathrm{dis}}) \to (\mathbb{R}, \mathcal{O}_{\mathrm{std}})" />（<InlineMath math="\mathcal{O}_{\mathrm{dis}}" /> は離散位相、<InlineMath math="\mathcal{O}_{\mathrm{std}}" /> は通常の位相）は連続な全単射であるが、同相写像でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{id}" /> は全単射であり、離散位相ではすべての部分集合が開集合であるから、<InlineMath math="\mathrm{id}" /> は連続である（Proposition 3.1-2）。</p>
                        <p className="mt-2">もし <InlineMath math="\mathrm{id}" /> が同相写像ならば、Proposition 4.1-2 より開写像である。しかし <InlineMath math="\{0\}" /> は <InlineMath math="\mathcal{O}_{\mathrm{dis}}" /> の開集合であるのに、像 <InlineMath math="\mathrm{id}(\{0\}) = \{0\}" /> は通常の位相の開集合ではない（<InlineMath math="0" /> を含む開区間は <InlineMath math="\{0\}" /> に含まれない）。よって <InlineMath math="\mathrm{id}" /> は開写像でなく、同相写像でない。</p>
                        <p className="mt-2">この例は、全単射で連続であっても、逆写像の連続性が別に必要であることを示している（Definition 4.1-1 (3)）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>位相空間の間の同相写像について、次を示せ。（Proposition 4.1-1）</p>
                    <p>(1) <InlineMath math="f: X \to Y" /> が同相写像ならば、<InlineMath math="f^{-1}: Y \to X" /> も同相写像である。</p>
                    <p>(2) <InlineMath math="f: X \to Y" />、<InlineMath math="g: Y \to Z" /> が同相写像ならば、<InlineMath math="g \circ f: X \to Z" /> も同相写像である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f^{-1}" /> は全単射であり、逆写像は <InlineMath math="(f^{-1})^{-1} = f" /> である。<InlineMath math="f^{-1}" /> も <InlineMath math="f" /> も連続であるから、<InlineMath math="f^{-1}" /> は同相写像である（Definition 4.1-1）。</p>
                        <p className="mt-4">(2) 全単射の合成は全単射である。<InlineMath math="g \circ f" /> は連続写像の合成なので連続であり（Proposition 3.3-1）、逆写像 <InlineMath math="(g \circ f)^{-1} = f^{-1} \circ g^{-1}" /> も連続写像の合成なので連続である。よって <InlineMath math="g \circ f" /> は同相写像である。</p>
                        <p className="mt-4">恒等写像は同相写像であるから、これらを合わせて、同相関係 <InlineMath math="\cong" /> は同値関係である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>第2可算公理は位相的不変量であること、すなわち、同相な空間 <InlineMath math="X \cong Y" /> について、<InlineMath math="X" /> が第2可算公理を満たすならば <InlineMath math="Y" /> も満たすことを示せ。（Proposition 4.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f: X \to Y" /> を同相写像とし、<InlineMath math="\{B_n\}_{n \in \mathbb{N}}" /> を <InlineMath math="X" /> の可算開基とする。Proposition 4.1-2 より、<InlineMath math="f" /> は開写像であるから、各 <InlineMath math="f(B_n)" /> は <InlineMath math="Y" /> の開集合である。</p>
                        <p className="mt-2"><InlineMath math="\{f(B_n)\}" /> が開基であることを示す。<InlineMath math="V" /> を <InlineMath math="Y" /> の開集合とすると、<InlineMath math="f^{-1}(V)" /> は <InlineMath math="X" /> の開集合であるから、<InlineMath math="\displaystyle f^{-1}(V) = \bigcup_{n \in I} B_n" />（<InlineMath math="I \subset \mathbb{N}" />）と表される。<InlineMath math="f" /> は全射であるから、</p>
                        <p className="mt-2 ml-4"><InlineMath math="\displaystyle V = f(f^{-1}(V)) = \bigcup_{n \in I} f(B_n)" /></p>
                        <p>が成り立つ。よって <InlineMath math="\{f(B_n)\}" /> は <InlineMath math="Y" /> の可算開基であり、<InlineMath math="Y" /> は第2可算公理を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>連続な全単射 <InlineMath math="f: X \to Y" /> について、次の3条件が同値であることを証明せよ。（Proposition 4.1-2）</p>
                    <p>(1) <InlineMath math="f" /> は同相写像である。</p>
                    <p>(2) <InlineMath math="f" /> は開写像である。</p>
                    <p>(3) <InlineMath math="f" /> は閉写像である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は全単射なので、<InlineMath math="X" /> の任意の部分集合 <InlineMath math="A" /> に対し <InlineMath math="(f^{-1})^{-1}(A) = f(A)" /> が成り立つ。</p>
                        <p className="mt-2">(1) <InlineMath math="\Leftrightarrow" /> (2)：<InlineMath math="f" /> が連続な全単射であるとき、(1) は <InlineMath math="f^{-1}" /> が連続であること、すなわち <InlineMath math="X" /> の任意の開集合 <InlineMath math="U" /> に対して <InlineMath math="(f^{-1})^{-1}(U) = f(U)" /> が <InlineMath math="Y" /> の開集合であることと同値である。これは <InlineMath math="f" /> が開写像であることに他ならない。</p>
                        <p className="mt-2">(2) <InlineMath math="\Leftrightarrow" /> (3)：<InlineMath math="f" /> が全単射であるから、任意の <InlineMath math="F \subset X" /> に対して <InlineMath math="f(X \setminus F) = Y \setminus f(F)" /> が成り立つ。(2) を仮定し、<InlineMath math="F" /> を閉集合とすると、<InlineMath math="X \setminus F" /> は開集合で、<InlineMath math="f(X \setminus F) = Y \setminus f(F)" /> は開集合となり、<InlineMath math="f(F)" /> は閉集合である。逆に (3) を仮定し、<InlineMath math="U" /> を開集合とすると、<InlineMath math="X \setminus U" /> は閉集合で、<InlineMath math="f(X \setminus U) = Y \setminus f(U)" /> は閉集合となり、<InlineMath math="f(U)" /> は開集合である。</p>
                        <p className="mt-2">以上より、3条件は同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>連続な単射 <InlineMath math="f: X \to Y" /> が開写像であるならば、<InlineMath math="f" /> は埋め込みであることを証明せよ。（Proposition 4.4-1 (3)）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(X)" /> に <InlineMath math="Y" /> からの相対位相を入れる。このとき、全単射 <InlineMath math="\tilde{f}: X \to f(X)" />（<InlineMath math="\tilde{f}(x) = f(x)" />）が同相写像であることを示せばよい（Definition 4.4-1）。</p>
                        <p className="mt-2">連続性：<InlineMath math="f(X)" /> の開集合は <InlineMath math="V \cap f(X)" />（<InlineMath math="V" /> は <InlineMath math="Y" /> の開集合）の形であり、<InlineMath math="\tilde{f}^{-1}(V \cap f(X)) = f^{-1}(V)" /> である。<InlineMath math="f" /> は連続なので、これは <InlineMath math="X" /> の開集合である。よって <InlineMath math="\tilde{f}" /> は連続である。</p>
                        <p className="mt-2">開写像であること：<InlineMath math="U" /> を <InlineMath math="X" /> の開集合とする。<InlineMath math="f" /> は開写像なので <InlineMath math="f(U)" /> は <InlineMath math="Y" /> の開集合であり、<InlineMath math="\tilde{f}(U) = f(U) = f(U) \cap f(X)" /> は <InlineMath math="f(X)" /> の相対位相に関する開集合である。よって <InlineMath math="\tilde{f}" /> は開写像である。</p>
                        <p className="mt-2"><InlineMath math="\tilde{f}" /> は連続な全単射であり開写像であるから、Proposition 4.1-2 より同相写像である。したがって <InlineMath math="f" /> は埋め込みである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>(1) 離散位相を入れた2つの集合 <InlineMath math="X, Y" /> が同相であることは、<InlineMath math="X" /> と <InlineMath math="Y" /> の間に全単射が存在することと同値であることを証明せよ。</p>
                    <p>(2) 2点集合 <InlineMath math="\{0, 1\}" /> に離散位相を入れた空間と、密着位相を入れた空間は同相でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>(1) (<InlineMath math="\Rightarrow" />) 同相写像は全単射である（Definition 4.1-1 (1)）。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="f: X \to Y" /> を全単射とする。離散位相ではすべての部分集合が開集合であるから、<InlineMath math="f" /> も <InlineMath math="f^{-1}" /> も、任意の開集合の逆像が開集合となり連続である（Example 3.1-6 参照）。よって <InlineMath math="f" /> は同相写像である。</p>
                        <p className="mt-4">(2) 離散位相の空間を <InlineMath math="D" />、密着位相の空間を <InlineMath math="I" /> とする。<InlineMath math="f: D \to I" /> を全単射とすると、<InlineMath math="\{0\}" /> は <InlineMath math="D" /> の開集合であるが、<InlineMath math="f(\{0\})" /> は1点集合であり、<InlineMath math="I" /> の開集合 <InlineMath math="\emptyset" />、<InlineMath math="\{0, 1\}" /> のいずれでもないので開集合でない。よって、任意の全単射 <InlineMath math="f: D \to I" /> は開写像でない。同相写像は開写像であるから（Proposition 4.1-2）、<InlineMath math="D" /> から <InlineMath math="I" /> への同相写像は存在せず、<InlineMath math="D \not\cong I" /> である。</p>
                        <p className="mt-2">この例は、同じ濃度をもつ集合でも、位相が異なれば同相とは限らないことを示している。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
