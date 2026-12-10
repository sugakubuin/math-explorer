import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_9_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>2つの円周の非交和 <InlineMath math="X = S^1 \sqcup S^1" /> について、<InlineMath math="H^0(X; \mathbb{Z})" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の弧状連結成分は2個なので、Proposition 6.1-2 より、<InlineMath math="H^0(X; \mathbb{Z})" /> は、各成分上で定数の関数 <InlineMath math="X \to \mathbb{Z}" /> の群で、<InlineMath math="H^0(X; \mathbb{Z}) \cong \mathbb{Z}^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>球面 <InlineMath math="S^2" /> と、複素射影平面 <InlineMath math="\mathbb{C}P^2" /> の、整係数コホモロジー群を求めよ。</p>
                    <ExerciseSolution>
                        <p>ホモロジー群がすべて自由なので、Proposition 6.1-3 より、<InlineMath math="H^n(X; \mathbb{Z}) \cong \mathrm{Hom}(H_n(X), \mathbb{Z})" /> である。<InlineMath math="H^k(S^2; \mathbb{Z})" /> は、<InlineMath math="k = 0, 2" /> で <InlineMath math="\mathbb{Z}" />、それ以外で <InlineMath math="0" /> である。<InlineMath math="H^k(\mathbb{C}P^2; \mathbb{Z})" /> は、<InlineMath math="k = 0, 2, 4" /> で <InlineMath math="\mathbb{Z}" />、それ以外で <InlineMath math="0" /> である（Example 6.1-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>トーラス <InlineMath math="T^2" /> のコホモロジー環の生成元 <InlineMath math="\alpha, \beta \in H^1(T^2; \mathbb{Z})" /> について、<InlineMath math="\alpha \cup \alpha" />、<InlineMath math="\beta \cup \alpha" /> を求めよ。ただし、<InlineMath math="\alpha \cup \beta" /> は <InlineMath math="H^2" /> の生成元であるとする。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.4-1 より、<InlineMath math="\alpha \cup \alpha = 0" />、<InlineMath math="\beta \cup \beta = 0" /> である。また、Theorem 6.3-1 より、次が成り立つ。</p>
                        <BlockMath math="\beta \cup \alpha = (-1)^{1 \cdot 1} \alpha \cup \beta = -\alpha \cup \beta" />
                        <p>したがって、<InlineMath math="\beta \cup \alpha" /> は <InlineMath math="H^2(T^2; \mathbb{Z}) \cong \mathbb{Z}" /> の生成元の <InlineMath math="-1" /> 倍である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>楔和 <InlineMath math="X = S^1 \vee S^1 \vee S^2" /> の整係数コホモロジー群と、カップ積を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 6.4-2 を繰り返し適用して、<InlineMath math="H^0 \cong \mathbb{Z}" />、<InlineMath math="H^1 \cong \mathbb{Z}^2" />、<InlineMath math="H^2 \cong \mathbb{Z}" /> で、ほかは <InlineMath math="0" /> である。<InlineMath math="H^1" /> の基底を、2つの円周に由来する <InlineMath math="\alpha_1, \alpha_2" /> とする。異なる成分に由来する類の積は <InlineMath math="0" /> なので <InlineMath math="\alpha_1 \cup \alpha_2 = 0" /> で、<InlineMath math="\alpha_i \cup \alpha_i" /> は <InlineMath math="S^1" /> のコホモロジー <InlineMath math="H^2(S^1) = 0" /> に由来するので <InlineMath math="0" /> である。したがって、正次数の部分のカップ積は、すべて <InlineMath math="0" /> である。</p>
                        <p>これは、<InlineMath math="T^2" /> とコホモロジー群は一致するが、カップ積 <InlineMath math="H^1 \times H^1 \to H^2" /> が異なる例である（Theorem 6.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>空間 <InlineMath math="X" /> の <InlineMath math="H^6(X; \mathbb{Z})" /> が自由アーベル群であるとき、任意の <InlineMath math="a \in H^3(X; \mathbb{Z})" /> について、<InlineMath math="a \cup a = 0" /> であることを示せ。（Theorem 6.3-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 6.3-1 より、<InlineMath math="a \cup a = (-1)^{3 \cdot 3} a \cup a = -a \cup a" /> である。したがって、<InlineMath math="2 (a \cup a) = 0" /> で、<InlineMath math="a \cup a" /> は <InlineMath math="H^6(X; \mathbb{Z})" /> の、高々位数2の元である。自由アーベル群は捩れをもたないので、<InlineMath math="a \cup a = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>連続写像 <InlineMath math="f, g : S^2 \to S^2" /> の写像度が、それぞれ <InlineMath math="3, -2" /> であるとき、<InlineMath math="(g \circ f)^* : H^2(S^2; \mathbb{Z}) \to H^2(S^2; \mathbb{Z})" /> は、何倍写像か。</p>
                    <ExerciseSolution>
                        <p>Example 6.2-2 (2) より、<InlineMath math="f^*, g^*" /> は、それぞれ <InlineMath math="3" /> 倍、<InlineMath math="-2" /> 倍写像である。Proposition 6.2-1 (1) より、<InlineMath math="(g \circ f)^* = f^* \circ g^*" /> で、これは <InlineMath math="3 \cdot (-2) = -6" /> 倍写像である。これは、<InlineMath math="\deg (g \circ f) = \deg g \cdot \deg f = -6" /> と整合する（Proposition 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>球面 <InlineMath math="S^2" /> を、可縮な2つの開集合 <InlineMath math="A, B" />（<InlineMath math="A \cap B" /> は <InlineMath math="S^1" /> にホモトピー同値）の和とみて、コホモロジーのマイヤー＝ビートリス完全系列から、<InlineMath math="H^k(S^2; \mathbb{Z})" /> を求めよ。ただし、<InlineMath math="H^k(S^1; \mathbb{Z})" /> は、<InlineMath math="k = 0, 1" /> で <InlineMath math="\mathbb{Z}" />、他で <InlineMath math="0" /> であるとしてよい。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.2-2 の完全系列を、低次から書くと、次のようになる。</p>
                        <BlockMath math="\begin{aligned} 0 &\to H^0(S^2) \to H^0(A) \oplus H^0(B) \to H^0(A \cap B) \\ &\to H^1(S^2) \to H^1(A) \oplus H^1(B) \to H^1(A \cap B) \\ &\to H^2(S^2) \to H^2(A) \oplus H^2(B) \end{aligned}" />
                        <p><InlineMath math="A, B" /> は可縮なので、Example 6.2-2 (1) より、<InlineMath math="H^0(A) \oplus H^0(B) \cong \mathbb{Z}^2" /> で、正次数では <InlineMath math="0" /> である。<InlineMath math="H^0(A) \oplus H^0(B) \to H^0(A \cap B) \cong \mathbb{Z}" /> は、差 <InlineMath math="(m, n) \mapsto m - n" /> で、全射で、核は <InlineMath math="\mathbb{Z}" /> である。したがって、<InlineMath math="H^0(S^2) \cong \mathbb{Z}" /> で、<InlineMath math="H^0(A \cap B) \to H^1(S^2)" /> は零写像となり、<InlineMath math="H^1(S^2) \to H^1(A) \oplus H^1(B) = 0" /> と合わせて <InlineMath math="H^1(S^2) = 0" /> である。さらに、<InlineMath math="0 \to H^1(A \cap B) \cong \mathbb{Z} \to H^2(S^2) \to 0" /> より、<InlineMath math="H^2(S^2) \cong \mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>コ境界作用素を <InlineMath math="\delta \varphi = \varphi \circ \partial" /> で定めるとき、<InlineMath math="\delta \circ \delta = 0" /> であること、および、連続写像 <InlineMath math="f : X \to Y" /> が導く引き戻し <InlineMath math="f^\# \varphi = \varphi \circ f_\#" /> が <InlineMath math="\delta" /> と可換であることを証明せよ。（Proposition 6.1-1、Definition 6.2-1）</p>
                    <ExerciseSolution>
                        <p>チェインの境界作用素 <InlineMath math="\partial" /> は、<InlineMath math="\partial \circ \partial = 0" /> を満たす（Proposition 3.1-1）。したがって、コチェイン <InlineMath math="\varphi" /> について、次が成り立つ。</p>
                        <BlockMath math="\delta (\delta \varphi) = (\varphi \circ \partial) \circ \partial = \varphi \circ (\partial \circ \partial) = 0" />
                        <p>また、<InlineMath math="f_\#" /> は鎖写像なので、<InlineMath math="\partial f_\# = f_\# \partial" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} f^\# (\delta \varphi) &= \varphi \circ \partial \circ f_\# \\ &= \varphi \circ f_\# \circ \partial \\ &= \delta (f^\# \varphi) \end{aligned}" />
                        <p>よって、<InlineMath math="f^\#" /> はコチェイン写像である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>位相空間 <InlineMath math="X" /> と、アーベル群 <InlineMath math="G" /> について、<InlineMath math="H^0(X; G)" /> は、<InlineMath math="X" /> の各弧状連結成分上で定数であるような関数 <InlineMath math="X \to G" /> の群に等しいことを証明せよ。（Proposition 6.1-2）</p>
                    <ExerciseSolution>
                        <p>特異0単体は <InlineMath math="X" /> の点と同一視されるので、0次コチェインは関数 <InlineMath math="\varphi : X \to G" /> である。特異0チェインの境界は <InlineMath math="0" /> なので、コバウンダリーは <InlineMath math="0" /> のみで、<InlineMath math="H^0(X; G) = \ker \delta" /> である。</p>
                        <p>特異1単体 <InlineMath math="\sigma : [0, 1] \to X" />（道）について、<InlineMath math="\partial \sigma = \sigma(1) - \sigma(0)" /> なので、<InlineMath math="(\delta \varphi)(\sigma) = \varphi(\sigma(1)) - \varphi(\sigma(0))" /> である。<InlineMath math="\delta \varphi = 0" /> ならば、任意の道の両端で <InlineMath math="\varphi" /> の値が等しいので、<InlineMath math="\varphi" /> は各弧状連結成分上で定数である。逆に、<InlineMath math="\varphi" /> が各弧状連結成分上で定数ならば、すべての道 <InlineMath math="\sigma" /> について、両端が同じ成分に属するので <InlineMath math="(\delta \varphi)(\sigma) = 0" /> で、<InlineMath math="\delta \varphi = 0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="n \ge 1" /> のとき、<InlineMath math="S^n" /> は <InlineMath math="D^{n+1}" /> のレトラクトでないことを、コホモロジーを用いて証明せよ。（Example 6.2-2 (3)）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^n" /> が <InlineMath math="D^{n+1}" /> のレトラクトであると仮定し、包含写像を <InlineMath math="i : S^n \to D^{n+1}" />、レトラクションを <InlineMath math="r : D^{n+1} \to S^n" /> とする。<InlineMath math="r \circ i = \mathrm{id}" /> なので、Proposition 6.2-1 (1) より、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \mathrm{id} &= (r \circ i)^* = i^* \circ r^* : \\ &H^n(S^n) \to H^n(D^{n+1}) \to H^n(S^n) \end{aligned}" />
                        <p>ここで、<InlineMath math="D^{n+1}" /> は可縮なので、<InlineMath math="H^n(D^{n+1}; \mathbb{Z}) = 0" /> である（Example 6.2-2 (1)）。したがって、恒等写像が、<InlineMath math="0" /> を経由することになる。一方、Proposition 6.1-3 と Theorem 3.5-3 より、<InlineMath math="H^n(S^n; \mathbb{Z}) \cong \mathbb{Z} \ne 0" /> で、これは矛盾である。よって、<InlineMath math="S^n" /> は <InlineMath math="D^{n+1}" /> のレトラクトでない。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
