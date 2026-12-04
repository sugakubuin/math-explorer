import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>位相空間 <InlineMath math="(X, \mathcal{O})" /> の部分集合 <InlineMath math="A" /> 上の相対位相の定義を述べよ。また、部分空間 <InlineMath math="A" /> の閉集合はどのように表されるか述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 5.1-1 より、相対位相とは <InlineMath math="\mathcal{O}_A = \{ U \cap A \mid U \in \mathcal{O} \}" /> で定まる <InlineMath math="A" /> 上の位相である。</p>
                        <p className="mt-2">Proposition 5.1-2 (1) より、<InlineMath math="F \subset A" /> が <InlineMath math="A" /> の閉集合であることは、<InlineMath math="X" /> のある閉集合 <InlineMath math="E" /> によって <InlineMath math="F = E \cap A" /> と書けることと同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>2つの位相空間 <InlineMath math="X, Y" /> の積位相の定義を述べ、その開基を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 5.2-1 より、積位相とは、射影 <InlineMath math="p_X, p_Y" /> による集合族 <InlineMath math="\{ p_X^{-1}(U) \mid U \in \mathcal{O}_X \} \cup \{ p_Y^{-1}(V) \mid V \in \mathcal{O}_Y \}" /> を準開基として生成される <InlineMath math="X \times Y" /> 上の位相である。</p>
                        <p className="mt-2">Proposition 5.2-1 より、<InlineMath math="\{ U \times V \mid U \in \mathcal{O}_X,\ V \in \mathcal{O}_Y \}" /> がその開基である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>同値関係 <InlineMath math="\sim" /> による位相空間 <InlineMath math="X" /> の商位相の定義と、商写像の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 5.3-1 より、商位相とは、自然な射影 <InlineMath math="\pi: X \to X/\sim" /> による終位相、すなわち <InlineMath math="V \subset X/\sim" /> が開集合であることを <InlineMath math="\pi^{-1}(V)" /> が <InlineMath math="X" /> の開集合であることで定めた位相である。</p>
                        <p className="mt-2">Definition 5.3-2 より、全射 <InlineMath math="p: X \to Y" /> が商写像であるとは、<InlineMath math="V \subset Y" /> が開集合であることと <InlineMath math="p^{-1}(V)" /> が開集合であることが同値であることをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{R}" /> の通常の位相から誘導される次の部分空間について、指定された事実を示せ。</p>
                    <p>(1) <InlineMath math="A = [0, 1]" /> において、<InlineMath math="[0, 1/2)" /> は開集合であるが、<InlineMath math="\mathbb{R}" /> の開集合ではない。</p>
                    <p>(2) <InlineMath math="\mathbb{Z}" /> の相対位相は離散位相である。</p>
                    <p>(3) <InlineMath math="B = \{0\} \cup \{ 1/n \mid n \in \mathbb{N} \}" /> において、各 <InlineMath math="\{1/n\}" /> は開集合であるが、<InlineMath math="\{0\}" /> は開集合でない。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="[0, 1/2) = (-1, 1/2) \cap [0, 1]" /> であり、<InlineMath math="(-1, 1/2)" /> は <InlineMath math="\mathbb{R}" /> の開集合なので、Definition 5.1-1 より <InlineMath math="A" /> の開集合である。一方、<InlineMath math="0 \in [0, 1/2)" /> を含む開区間は負の数を含むので <InlineMath math="[0, 1/2)" /> に含まれず、<InlineMath math="[0, 1/2)" /> は <InlineMath math="\mathbb{R}" /> の開集合でない。</p>
                        <p className="mt-4">(2) <InlineMath math="n \in \mathbb{Z}" /> に対し、<InlineMath math="\{n\} = (n - 1/2, n + 1/2) \cap \mathbb{Z}" /> であるから、<InlineMath math="\{n\}" /> は <InlineMath math="\mathbb{Z}" /> の開集合である。任意の部分集合は1点集合の和集合なので開集合であり、相対位相は離散位相である。</p>
                        <p className="mt-4">(3) <InlineMath math="n \in \mathbb{N}" /> に対し、<InlineMath math="\varepsilon_n = \frac{1}{2}\left( \frac{1}{n} - \frac{1}{n+1} \right)" /> とおく。<InlineMath math="B" /> の点で <InlineMath math="1/n" /> に最も近いものは <InlineMath math="1/(n-1)" /> と <InlineMath math="1/(n+1)" /> のうちの近い方であり、その距離は <InlineMath math="1/n - 1/(n+1) = 2\varepsilon_n" /> 以上であるから、<InlineMath math="(1/n - \varepsilon_n,\ 1/n + \varepsilon_n) \cap B = \{1/n\}" /> である。よって各 <InlineMath math="\{1/n\}" /> は <InlineMath math="B" /> の開集合である。一方、<InlineMath math="0" /> を含む任意の開区間 <InlineMath math="(-\varepsilon, \varepsilon)" /> は、<InlineMath math="1/n < \varepsilon" /> となる <InlineMath math="1/n \in B" /> を含むので、<InlineMath math="(-\varepsilon, \varepsilon) \cap B \neq \{0\}" /> である。したがって <InlineMath math="\{0\}" /> は <InlineMath math="B" /> の開集合でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathbb{R}" /> の部分空間 <InlineMath math="A = (0, 1]" /> において、<InlineMath math="S_1 = (0, 1/2)" /> と <InlineMath math="S_2 = (0, 1)" /> の <InlineMath math="A" /> における閉包 <InlineMath math="\overline{S_1}^A" />、<InlineMath math="\overline{S_2}^A" /> を求めよ。（Proposition 5.1-2）</p>
                    <ExerciseSolution>
                        <p>Proposition 5.1-2 (2) より、<InlineMath math="\overline{S}^A = \overline{S} \cap A" /> である（右辺の <InlineMath math="\overline{S}" /> は <InlineMath math="\mathbb{R}" /> での閉包）。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{R}" /> での閉包は <InlineMath math="\overline{S_1} = [0, 1/2]" />、<InlineMath math="\overline{S_2} = [0, 1]" /> であるから、</p>
                        <p className="mt-2 ml-4"><InlineMath math="\overline{S_1}^A = [0, 1/2] \cap (0, 1] = (0, 1/2]" />、<InlineMath math="\overline{S_2}^A = [0, 1] \cap (0, 1] = (0, 1]" /></p>
                        <p>である。特に、<InlineMath math="S_2 = (0, 1)" /> は <InlineMath math="A" /> で稠密であり、<InlineMath math="0 \notin A" /> なので <InlineMath math="A" /> における閉包に <InlineMath math="0" /> は現れない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>積空間 <InlineMath math="\mathbb{R} \times \mathbb{R}" />（各因子に通常の位相）において、開円板 <InlineMath math="D = \{ (x, y) \mid x^2 + y^2 < 1 \}" /> は開集合であることを、積位相の開基を用いて示せ。（Proposition 5.2-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 5.2-1 より、<InlineMath math="D" /> の各点が、<InlineMath math="D" /> に含まれる開区間の直積（開長方形）に含まれることを示せばよい。</p>
                        <p className="mt-2"><InlineMath math="(x, y) \in D" /> とし、<InlineMath math="\varepsilon = 1 - \sqrt{x^2 + y^2} > 0" />、<InlineMath math="\delta = \varepsilon/2" /> とおく。開長方形 <InlineMath math="R = (x - \delta, x + \delta) \times (y - \delta, y + \delta)" /> の点 <InlineMath math="(x', y')" /> について、<InlineMath math="\mathbb{R}^2" /> の三角不等式より</p>
                        <p className="mt-2 ml-4"><InlineMath math="\sqrt{x'^2 + y'^2} \leq \sqrt{x^2 + y^2} + \sqrt{(x' - x)^2 + (y' - y)^2} < \sqrt{x^2 + y^2} + \sqrt{2}\,\delta" /></p>
                        <p>であり、<InlineMath math="\sqrt{2}\,\delta = \varepsilon/\sqrt{2} < \varepsilon" /> であるから、<InlineMath math="\sqrt{x'^2 + y'^2} < 1" />、すなわち <InlineMath math="R \subset D" /> である。したがって <InlineMath math="D" /> は開長方形の和集合として表され、積位相の開集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>閉区間 <InlineMath math="[0, 1]" /> の両端点を同一視する同値関係 <InlineMath math="0 \sim 1" />（他の点は自分自身とのみ同値）による商空間を <InlineMath math="Q = [0, 1]/\!\sim" />、射影を <InlineMath math="\pi" /> とする。<InlineMath math="U = [0, 1/3) \cup (2/3, 1]" /> に対して <InlineMath math="\pi(U)" /> は <InlineMath math="Q" /> の開集合であるが、<InlineMath math="W = [0, 1/3)" /> に対して <InlineMath math="\pi(W)" /> は開集合でないことを示せ。（Definition 5.3-1）</p>
                    <ExerciseSolution>
                        <p>Definition 5.3-1 より、<InlineMath math="V \subset Q" /> が開集合であることは、<InlineMath math="\pi^{-1}(V)" /> が <InlineMath math="[0, 1]" /> の開集合であることと同値である。</p>
                        <p className="mt-2"><InlineMath math="U" /> は <InlineMath math="0, 1" /> をともに含むので、<InlineMath math="\pi^{-1}(\pi(U)) = U" /> である。<InlineMath math="U = ((-1, 1/3) \cup (2/3, 2)) \cap [0, 1]" /> は <InlineMath math="[0, 1]" /> の開集合であるから、<InlineMath math="\pi(U)" /> は <InlineMath math="Q" /> の開集合である。</p>
                        <p className="mt-2"><InlineMath math="W = [0, 1/3)" /> は <InlineMath math="0" /> を含み <InlineMath math="1" /> を含まないので、<InlineMath math="\pi^{-1}(\pi(W)) = W \cup \{1\} = [0, 1/3) \cup \{1\}" /> である。この集合は <InlineMath math="1" /> を含むが、<InlineMath math="1" /> を含む <InlineMath math="[0, 1]" /> の開集合は <InlineMath math="(1 - \varepsilon, 1]" /> を含み、それは <InlineMath math="[0, 1/3) \cup \{1\}" /> に含まれない。よって <InlineMath math="\pi^{-1}(\pi(W))" /> は <InlineMath math="[0, 1]" /> の開集合でなく、<InlineMath math="\pi(W)" /> は <InlineMath math="Q" /> の開集合でない。</p>
                        <p className="mt-2">開集合の像が開集合とは限らないこと（<InlineMath math="\pi" /> が開写像でないこと）が確認できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>写像 <InlineMath math="p: \mathbb{R} \to S^1" />、<InlineMath math="p(t) = (\cos 2\pi t, \sin 2\pi t)" /> について、次を示せ。</p>
                    <p>(1) <InlineMath math="|s - t| \le 1/2" /> ならば <InlineMath math="|p(s) - p(t)| \ge 4|s - t|" /> である。</p>
                    <p>(2) <InlineMath math="p" /> は開写像である。</p>
                    <p>(3) 同値関係 <InlineMath math="s \sim t \iff s - t \in \mathbb{Z}" /> による商空間 <InlineMath math="\mathbb{R}/\mathbb{Z}" /> は <InlineMath math="S^1" /> と同相である。（Proposition 5.4-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="u = s - t" /> とおく。加法定理より</p>
                        <BlockMath math="\begin{aligned} |p(s) - p(t)|^2 &= 2 - 2\cos 2\pi u \\ &= 4\sin^2 \pi u \end{aligned}" />
                        <p>であるから、<InlineMath math="|p(s) - p(t)| = 2|\sin \pi u|" /> である。<InlineMath math="\sin" /> は <InlineMath math="[0, \pi/2]" /> で上に凸であるから、この区間で <InlineMath math="\sin x \ge (2/\pi) x" /> が成り立つ。<InlineMath math="|u| \le 1/2" /> のとき <InlineMath math="\pi|u| \in [0, \pi/2]" /> であるから、<InlineMath math="2|\sin \pi u| = 2\sin \pi|u| \ge 4|u|" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="O \subset \mathbb{R}" /> を開集合とし、<InlineMath math="p(O)" /> の点 <InlineMath math="p(t_0)" />（<InlineMath math="t_0 \in O" />）をとる。<InlineMath math="(t_0 - \delta, t_0 + \delta) \subset O" /> をみたす <InlineMath math="0 < \delta \le 1/2" /> をとる。<InlineMath math="q \in S^1" /> が <InlineMath math="|q - p(t_0)| < 4\delta" /> をみたすとする。<InlineMath math="p" /> は周期 <InlineMath math="1" /> の全射であるから、<InlineMath math="q = p(s)" /> かつ <InlineMath math="|s - t_0| \le 1/2" /> となる <InlineMath math="s" /> がある。(1) より <InlineMath math="4|s - t_0| \le |q - p(t_0)| < 4\delta" /> であるから <InlineMath math="s \in O" /> であり、<InlineMath math="q \in p(O)" /> である。よって <InlineMath math="S^1" /> の開集合 <InlineMath math="S^1 \cap B(p(t_0), 4\delta)" /> が <InlineMath math="p(O)" /> に含まれ、<InlineMath math="p(O)" /> は <InlineMath math="S^1" /> の開集合である。</p>
                        <p className="mt-4">(3) <InlineMath math="p" /> は連続な全射であり、(2) より開写像であるから、Proposition 5.3-1 より商写像である。<InlineMath math="p(s) = p(t)" /> は <InlineMath math="\cos 2\pi s = \cos 2\pi t" /> かつ <InlineMath math="\sin 2\pi s = \sin 2\pi t" />、すなわち <InlineMath math="s - t \in \mathbb{Z}" /> と同値である。よって <InlineMath math="p" /> が定める同値関係は <InlineMath math="\sim" /> に一致し、Proposition 5.3-2 より <InlineMath math="\mathbb{R}/\mathbb{Z} \cong S^1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="p: X \to Y" /> を商写像とする。写像 <InlineMath math="f: Y \to Z" /> が連続であることは、合成 <InlineMath math="f \circ p: X \to Z" /> が連続であることと同値であることを証明せよ。（Theorem 5.3-1）</p>
                    <ExerciseSolution>
                        <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="p" /> は連続であり（商写像の定義 Definition 5.3-2 で、開集合の逆像が開集合）、連続写像の合成は連続である（Proposition 3.3-1）。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="f \circ p" /> が連続であるとする。<InlineMath math="W" /> を <InlineMath math="Z" /> の開集合とすると、<InlineMath math="p^{-1}(f^{-1}(W)) = (f \circ p)^{-1}(W)" /> は <InlineMath math="X" /> の開集合である。<InlineMath math="p" /> は商写像なので、Definition 5.3-2 より、<InlineMath math="p^{-1}(f^{-1}(W))" /> が開集合であることは <InlineMath math="f^{-1}(W)" /> が <InlineMath math="Y" /> の開集合であることを意味する。<InlineMath math="W" /> は任意であるから、<InlineMath math="f" /> は連続である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>位相空間の間の連続な全射 <InlineMath math="p: X \to Y" /> が開写像または閉写像であるならば、<InlineMath math="p" /> は商写像であることを証明せよ。また、これを用いて、射影 <InlineMath math="p_1: \mathbb{R} \times \mathbb{R} \to \mathbb{R}" /> が商写像であることを示せ。（Proposition 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V \subset Y" /> が開集合ならば、<InlineMath math="p" /> の連続性より <InlineMath math="p^{-1}(V)" /> は開集合である。逆向きを示す。<InlineMath math="p^{-1}(V)" /> が開集合であるとする。</p>
                        <p className="mt-2"><InlineMath math="p" /> が開写像の場合：<InlineMath math="p" /> は全射なので <InlineMath math="V = p(p^{-1}(V))" /> であり、開集合 <InlineMath math="p^{-1}(V)" /> の像として <InlineMath math="V" /> は開集合である。</p>
                        <p className="mt-2"><InlineMath math="p" /> が閉写像の場合：<InlineMath math="p^{-1}(Y \setminus V) = X \setminus p^{-1}(V)" /> は閉集合であり、<InlineMath math="p" /> は全射なので <InlineMath math="Y \setminus V = p(p^{-1}(Y \setminus V))" /> は閉集合である。よって <InlineMath math="V" /> は開集合である。</p>
                        <p className="mt-2">いずれの場合も、<InlineMath math="V" /> が開集合であることと <InlineMath math="p^{-1}(V)" /> が開集合であることが同値となり、<InlineMath math="p" /> は商写像である（Definition 5.3-2）。</p>
                        <p className="mt-2">後半：射影 <InlineMath math="p_1: \mathbb{R} \times \mathbb{R} \to \mathbb{R}" /> は連続な全射であり（Definition 5.2-1）、開写像である（Proposition 5.2-2）。よって前半より商写像である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
