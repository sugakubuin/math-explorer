import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_10_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>滑らかな写像 <InlineMath math="f : M \to N" /> について、臨界点、臨界値、正則値の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="p \in M" /> で微分 <InlineMath math="df_p : T_pM \to T_{f(p)}N" /> が全射でないとき、<InlineMath math="p" /> を<b>臨界点</b>という。臨界点の像 <InlineMath math="f(p)" /> を<b>臨界値</b>といい、臨界値でない点 <InlineMath math="y \in N" /> を<b>正則値</b>という（Definition 1.1-1）。</p>
                        <p>正則値 <InlineMath math="y" /> の逆像 <InlineMath math="f^{-1}(y)" /> が空のときも、<InlineMath math="y" /> は正則値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>サードの定理の主張を述べ、そこから従う、正則値全体の集合の性質を述べよ。（Theorem 1.2-1）</p>
                    <ExerciseSolution>
                        <p>滑らかな写像 <InlineMath math="f : M \to N" /> の臨界値全体の集合は、<InlineMath math="N" /> の中で測度ゼロである（Theorem 1.2-1）。</p>
                        <p>したがって、正則値全体の集合は、<InlineMath math="N" /> で稠密である（Corollary 1.2-1）。測度ゼロの集合は内点をもたないので、その補集合は稠密になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>滑らかな写像 <InlineMath math="f : M \to N" /> と、部分多様体 <InlineMath math="Z \subset N" /> について、<InlineMath math="f" /> が <InlineMath math="Z" /> に横断的であることの定義を述べよ。さらに、横断的であるとき <InlineMath math="f^{-1}(Z)" /> がもつ性質を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) \in Z" /> を満たすすべての <InlineMath math="x \in M" /> について、次が成り立つとき、<InlineMath math="f" /> は <InlineMath math="Z" /> に<b>横断的</b>であるといい、<InlineMath math="f \pitchfork Z" /> と書く（Definition 1.3-1）。</p>
                        <BlockMath math="df_x(T_xM) + T_{f(x)}Z = T_{f(x)}N" />
                        <p>このとき、<InlineMath math="f^{-1}(Z)" /> は <InlineMath math="M" /> の部分多様体で、その余次元は、<InlineMath math="Z" /> の <InlineMath math="N" /> における余次元に等しい（Theorem 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}" /> を、<InlineMath math="f(x, y) = x^3 - 3x + y^2" /> で定める。<InlineMath math="f" /> の臨界点と臨界値をすべて求め、<InlineMath math="0" /> が正則値であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>微分は <InlineMath math="df = (3x^2 - 3)\,dx + 2y\,dy" /> である。これが全射でないための条件は <InlineMath math="df = 0" /> で、<InlineMath math="3x^2 - 3 = 0" /> かつ <InlineMath math="y = 0" /> となる。したがって、臨界点は <InlineMath math="(1, 0)" /> と <InlineMath math="(-1, 0)" /> である（Definition 1.1-1）。</p>
                        <p>臨界値は、次の2つである。</p>
                        <BlockMath math="\begin{aligned} f(1, 0) &= -2, \\ f(-1, 0) &= 2 \end{aligned}" />
                        <p><InlineMath math="0" /> はこのどちらでもないので、正則値である。したがって、Theorem 1.3-1 により、<InlineMath math="f^{-1}(0)" /> は <InlineMath math="\mathbb{R}^2" /> の1次元部分多様体である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="f : \mathbb{R} \to \mathbb{R}^2" /> を <InlineMath math="f(t) = (t, t^2)" /> で定め、実数 <InlineMath math="a" /> に対し、直線 <InlineMath math="Z_a = \{(x, y) \mid y = a\}" /> を考える。<InlineMath math="f \pitchfork Z_a" /> となるための、<InlineMath math="a" /> の条件を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(t) \in Z_a" /> となるのは、<InlineMath math="t^2 = a" /> のときである。</p>
                        <p><InlineMath math="a < 0" /> のとき、交点がないので、横断的である（条件が空虚に成り立つ）。</p>
                        <p><InlineMath math="a > 0" /> のとき、<InlineMath math="t = \pm\sqrt{a}" /> で、<InlineMath math="df_t(\partial_t) = (1, 2t)" /> は、<InlineMath math="T Z_a = \mathbb{R}(1, 0)" /> と一次独立である（<InlineMath math="2t \ne 0" />）。したがって、両者で <InlineMath math="\mathbb{R}^2" /> を張るので、横断的である。</p>
                        <p><InlineMath math="a = 0" /> のとき、<InlineMath math="t = 0" /> で、<InlineMath math="df_0(\partial_t) = (1, 0) \in T Z_0" /> となり、和は1次元にとどまるので、横断的でない（Definition 1.3-1）。</p>
                        <p>以上より、求める条件は <InlineMath math="a \ne 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="M" /> を <InlineMath math="m" /> 次元多様体、<InlineMath math="Z" /> を <InlineMath math="N" /> の <InlineMath math="k" /> 次元部分多様体とし、<InlineMath math="\dim N = n" /> とする。<InlineMath math="f : M \to N" /> が <InlineMath math="Z" /> に横断的で、<InlineMath math="m + k < n" /> ならば、<InlineMath math="f(M) \cap Z = \emptyset" /> であることを示せ。また、これを用いて、横断的な写像 <InlineMath math="S^1 \to \mathbb{R}^3" /> が、1点 <InlineMath math="\{q\}" /> を通らないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>横断的ならば、<InlineMath math="f^{-1}(Z)" /> は <InlineMath math="M" /> の部分多様体で、次元は <InlineMath math="m - (n - k) = m + k - n" /> である（Theorem 1.3-1）。<InlineMath math="m + k < n" /> のとき、これは負なので、<InlineMath math="f^{-1}(Z) = \emptyset" />、すなわち <InlineMath math="f(M) \cap Z = \emptyset" /> である（Proposition 1.3-1）。</p>
                        <p>後半は、<InlineMath math="m = 1" />、<InlineMath math="k = 0" />、<InlineMath math="n = 3" /> の場合で、<InlineMath math="1 + 0 < 3" /> だから、像は点 <InlineMath math="q" /> を通らない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="m < n" /> とし、<InlineMath math="f : \mathbb{R}^m \to \mathbb{R}^n" /> を滑らかな写像とする。サードの定理を用いて、<InlineMath math="f(\mathbb{R}^m)" /> が <InlineMath math="\mathbb{R}^n" /> で測度ゼロであることを示せ。</p>
                    <ExerciseSolution>
                        <p>各点 <InlineMath math="x" /> で、<InlineMath math="df_x : \mathbb{R}^m \to \mathbb{R}^n" /> の像の次元は高々 <InlineMath math="m < n" /> なので、全射でない。したがって、すべての点が臨界点であり、<InlineMath math="f(\mathbb{R}^m)" /> は、臨界値全体の集合に等しい。サードの定理（Theorem 1.2-1）により、これは測度ゼロである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="M, N" /> を滑らかな多様体とし、<InlineMath math="\dim M < \dim N" /> とする。任意の滑らかな写像 <InlineMath math="f : M \to N" /> は全射でないことを証明せよ。（Corollary 1.2-2）</p>
                    <ExerciseSolution>
                        <p>仮定より、<InlineMath math="df_x" /> は、すべての点で全射でないので、すべての点が臨界点であり、<InlineMath math="f(M)" /> は、臨界値全体の集合に等しい。サードの定理（Theorem 1.2-1）により、<InlineMath math="f(M)" /> は <InlineMath math="N" /> で測度ゼロである。</p>
                        <p>一方、<InlineMath math="N" /> は空でないので、ある座標近傍 <InlineMath math="\varphi : U \to \mathbb{R}^n" /> をもち、<InlineMath math="\varphi(U)" /> は空でない開集合である。空でない開集合は測度ゼロではないので、<InlineMath math="N" /> は測度ゼロでない（Definition 1.2-2）。したがって、<InlineMath math="f(M) \ne N" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="M" /> をコンパクトな <InlineMath math="n" /> 次元多様体、<InlineMath math="N" /> を <InlineMath math="n" /> 次元多様体、<InlineMath math="f : M \to N" /> を滑らかな写像とし、<InlineMath math="y \in N" /> を正則値とする。<InlineMath math="f^{-1}(y)" /> が有限集合であることを証明せよ。（Proposition 1.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y" /> は正則値なので、<InlineMath math="f^{-1}(y)" /> は、次元 <InlineMath math="n - n = 0" /> の部分多様体、すなわち離散集合である（Theorem 1.3-1）。</p>
                        <p><InlineMath math="f^{-1}(y)" /> は、<InlineMath math="M" /> の閉集合（連続写像による閉集合 <InlineMath math="\{y\}" /> の逆像）で、<InlineMath math="M" /> がコンパクトなので、コンパクトである。コンパクトな離散集合は、各点を含む開集合で、他の点を含まないもので覆えるので、有限部分被覆の存在から、有限集合である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>前問と同じ仮定のもとで、<InlineMath math="y" /> の近傍 <InlineMath math="U" /> が存在して、すべての <InlineMath math="y' \in U" /> に対し、<InlineMath math="\# f^{-1}(y') = \# f^{-1}(y)" /> が成り立つことを証明せよ。（Proposition 1.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^{-1}(y) = \{x_1, \dots, x_k\}" /> とする（前問より有限である）。各 <InlineMath math="x_i" /> で <InlineMath math="df_{x_i}" /> は同型なので、逆関数定理により、互いに交わらない開近傍 <InlineMath math="V_i \ni x_i" /> と、開近傍 <InlineMath math="W_i \ni y" /> で、<InlineMath math="f|_{V_i} : V_i \to W_i" /> が微分同相になるものが存在する。</p>
                        <p><InlineMath math="\displaystyle C = M \setminus \bigcup_i V_i" /> はコンパクトで、<InlineMath math="y \notin f(C)" /> である（<InlineMath math="f^{-1}(y)" /> の点はすべて <InlineMath math="V_i" /> に含まれる）。<InlineMath math="f(C)" /> は閉集合なので、次の集合は、<InlineMath math="y" /> の開近傍である。</p>
                        <BlockMath math="U = \Bigl( \bigcap_{i=1}^k W_i \Bigr) \setminus f(C)" />
                        <p><InlineMath math="y' \in U" /> とする。<InlineMath math="y' \notin f(C)" /> なので、<InlineMath math="f^{-1}(y')" /> の点は、すべて <InlineMath math="\bigcup V_i" /> の中にある。各 <InlineMath math="V_i" /> 上で、<InlineMath math="f" /> は <InlineMath math="W_i \ni y'" /> への全単射なので、<InlineMath math="V_i" /> にちょうど1点ある。したがって、<InlineMath math="\# f^{-1}(y') = k" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
