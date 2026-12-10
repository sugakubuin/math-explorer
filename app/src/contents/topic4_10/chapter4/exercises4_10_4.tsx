import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_10_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>向き付けられた多様体 <InlineMath math="X, Y, Z" /> について、<InlineMath math="f : X \to Y" /> が <InlineMath math="Z" /> に横断的な交点の符号と、交差数 <InlineMath math="I(f, Z)" /> の定義を述べよ。ただし、<InlineMath math="X" /> はコンパクトで、<InlineMath math="Z" /> は <InlineMath math="Y" /> の閉部分多様体、<InlineMath math="\dim X + \dim Z = \dim Y" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = z \in Z" /> のとき、横断性より <InlineMath math="df_x(T_xX) \oplus T_zZ = T_zY" /> である。<InlineMath math="df_x" /> による向きと <InlineMath math="T_zZ" /> の向きを、この順に並べた基底が、<InlineMath math="T_zY" /> の向きと一致するとき符号を <InlineMath math="+1" />、逆のとき <InlineMath math="-1" /> と定める（Definition 4.1-1）。</p>
                        <p>横断的な場合の <InlineMath math="I(f, Z)" /> は、<InlineMath math="f^{-1}(Z)" /> の各点の符号の総和である。<InlineMath math="f^{-1}(Z)" /> は、コンパクトな0次元多様体なので、有限集合である。一般の <InlineMath math="f" /> では、<InlineMath math="Z" /> に横断的な、<InlineMath math="f" /> にホモトピックな写像の交差数で定める（Definition 4.1-2, Definition 4.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>交差数のホモトピー不変性の主張を述べよ。（Theorem 4.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_0, f_1 : X \to Y" /> が、滑らかなホモトピーで結ばれるならば、<InlineMath math="I(f_0, Z) = I(f_1, Z)" /> である（Theorem 4.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>閉じた向き付けられた <InlineMath math="n" /> 次元多様体 <InlineMath math="Y" /> の、閉部分多様体 <InlineMath math="X, Z" />（<InlineMath math="\dim X = k" />、<InlineMath math="\dim Z = n - k" />）に対し、<InlineMath math="I(X, Z)" /> と <InlineMath math="I(Z, X)" /> の関係を述べよ。（Proposition 4.1-1）</p>
                    <ExerciseSolution>
                        <p>次が成り立つ（Proposition 4.1-1）。</p>
                        <BlockMath math="I(Z, X) = (-1)^{k(n-k)} I(X, Z)" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>トーラス <InlineMath math="T^2 = S^1 \times S^1" /> の中の、向き付けられた閉曲線 <InlineMath math="a = S^1 \times \{p\}" /> と <InlineMath math="b = \{q\} \times S^1" /> について、<InlineMath math="I(a, b)" /> と <InlineMath math="I(b, a)" /> を求めよ。ただし、<InlineMath math="T^2" /> には、積の向きを、各曲線には、因子の向きを入れる。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a \cap b = \{(q, p)\}" /> の1点で、<InlineMath math="T(a)" /> は第1因子方向、<InlineMath math="T(b)" /> は第2因子方向なので、横断的である。向きを並べた基底は、<InlineMath math="(\partial_1, \partial_2)" /> で、積の向きと一致する。したがって、符号は <InlineMath math="+1" /> で、<InlineMath math="I(a, b) = 1" /> である（Definition 4.1-2）。</p>
                        <p>Proposition 4.1-1 により、<InlineMath math="k = n - k = 1" /> なので、<InlineMath math="I(b, a) = (-1)^{1}\, I(a, b) = -1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>複素射影平面 <InlineMath math="\mathbb{C}P^2" /> の、複素直線 <InlineMath math="L" /> に対し、自己交差数 <InlineMath math="I(L, L)" /> を求めよ。（Proposition 4.2-2）</p>
                    <ExerciseSolution>
                        <p>相異なる2本の複素直線 <InlineMath math="L, L'" /> は、ちょうど1点で横断的に交わる（連立1次方程式の解の一意性）。複素部分多様体の交点の符号は <InlineMath math="+1" /> なので（Proposition 4.2-2）、<InlineMath math="I(L, L') = 1" /> である。</p>
                        <p><InlineMath math="L" /> と <InlineMath math="L'" /> は、ホモロジー類が等しい（<InlineMath math="H_2(\mathbb{C}P^2) \cong \mathbb{Z}" /> の生成元）ので、交差数のホモロジー不変性（Corollary 4.2-1）により、<InlineMath math="I(L, L) = I(L, L') = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>向き付けられた閉曲面 <InlineMath math="\Sigma" /> の中の、向き付けられた閉曲線 <InlineMath math="a" /> について、<InlineMath math="I(a, a) = 0" /> であることを示せ。（Proposition 4.4-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 4.1-1 で <InlineMath math="X = Z = a" />、<InlineMath math="k = 1" />、<InlineMath math="n = 2" /> とすると、<InlineMath math="I(a, a) = (-1)^{1 \cdot 1} I(a, a) = -I(a, a)" /> である。したがって、<InlineMath math="2 I(a, a) = 0" /> で、<InlineMath math="I(a, a) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbb{R}^3" /> の中の、2つの閉曲線 <InlineMath math="Z_1 = \{(x, y, 0) \mid x^2 + y^2 = 1\}" /> と <InlineMath math="Z_2 = \{(1 + \cos t, 0, \sin t)\}" /> について、絡み数の絶対値 <InlineMath math="|\mathrm{lk}(Z_1, Z_2)|" /> を、<InlineMath math="Z_1" /> が張る円板を用いて求めよ。（Theorem 4.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z_1" /> は、単位円板 <InlineMath math="D = \{(x, y, 0) \mid x^2 + y^2 \le 1\}" /> の境界である。<InlineMath math="\mathrm{lk}(Z_1, Z_2) = I(D, Z_2)" /> である（Theorem 4.3-1）。</p>
                        <p><InlineMath math="Z_2" /> が平面 <InlineMath math="z = 0" /> と交わるのは、<InlineMath math="\sin t = 0" />、すなわち <InlineMath math="t = 0, \pi" /> のときで、点はそれぞれ <InlineMath math="(2, 0, 0)" /> と <InlineMath math="(0, 0, 0)" /> である。前者は <InlineMath math="D" /> の外、後者は内部にある。どちらも <InlineMath math="Z_2" /> の速度は <InlineMath math="z" /> 方向（<InlineMath math="\pm(0, 0, 1)" />）で、<InlineMath math="D" /> に横断的である。</p>
                        <p>したがって、<InlineMath math="D \cap Z_2" /> は1点で、符号は <InlineMath math="\pm 1" /> なので、<InlineMath math="|\mathrm{lk}(Z_1, Z_2)| = 1" /> である（ホップ絡み目）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="W" /> をコンパクトな向き付けられた多様体とし、<InlineMath math="X = \partial W" /> とする。滑らかな写像 <InlineMath math="F : W \to Y" /> が、<InlineMath math="Z" /> に横断的で、かつ <InlineMath math="F|_X" /> も <InlineMath math="Z" /> に横断的であるとき、<InlineMath math="I(F|_X, Z) = 0" /> であることを証明せよ。ただし、<InlineMath math="\dim X + \dim Z = \dim Y" /> とする。（Lemma 4.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F \pitchfork Z" /> かつ <InlineMath math="F|_X \pitchfork Z" /> なので、<InlineMath math="C = F^{-1}(Z)" /> は、<InlineMath math="W" /> の、境界つきの部分多様体で、次元は <InlineMath math="\dim W + \dim Z - \dim Y = 1" /> である。境界は <InlineMath math="\partial C = C \cap X = (F|_X)^{-1}(Z)" /> である（Lemma 4.1-1）。</p>
                        <p><InlineMath math="C" /> は、<InlineMath math="W" /> のコンパクトな1次元多様体なので、有限個の円周と、閉区間の非交和である（Theorem 4.1-1）。円周は境界をもたないので、境界の点は、閉区間の端点である。</p>
                        <p>向き付けられた閉区間 <InlineMath math="[0, 1]" /> に、<InlineMath math="C" /> に、<InlineMath math="W" />、<InlineMath math="Z" />、<InlineMath math="Y" /> の向きから誘導される向きを与える。境界点 <InlineMath math="x \in \partial C" /> での交点の符号は、境界の向きの規約により、<InlineMath math="C" /> の向きが <InlineMath math="W" /> から外向きなら <InlineMath math="+1" />、内向きなら <InlineMath math="-1" /> に等しい。閉区間の向きは、一方の端点で外向き、他方で内向きなので、各区間の2端点の符号の和は <InlineMath math="0" /> である。全体で、次を得る。</p>
                        <BlockMath math="I(F|_X, Z) = \sum_{x \in \partial C} \mathrm{sign}(x) = 0" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="M" /> を、向き付けられた閉 <InlineMath math="n" /> 次元多様体とする。<InlineMath math="n" /> が奇数ならば、接束のオイラー数 <InlineMath math="e(TM) = 0" /> であり、したがって <InlineMath math="\chi(M) = 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s" /> を、非退化な零点のみをもつ、<InlineMath math="TM" /> の切断とする（Lemma 4.4-1）。零点 <InlineMath math="p" /> の符号は、<InlineMath math="s" /> の <InlineMath math="p" /> での内在的微分 <InlineMath math="ds_p : T_pM \to T_pM" /> の、行列式の符号である（Definition 4.4-2）。</p>
                        <p>切断 <InlineMath math="-s" /> の零点集合は、<InlineMath math="s" /> のそれと一致し、そこで <InlineMath math="d(-s)_p = -ds_p" /> である。<InlineMath math="n" /> 次元の線型写像では、<InlineMath math="\det(-A) = (-1)^n \det A" /> であり、<InlineMath math="n" /> が奇数なので、各零点の符号が反転する。したがって、<InlineMath math="e(TM)" /> の値は、<InlineMath math="s" /> で計算しても、<InlineMath math="-s" /> で計算しても、それぞれ <InlineMath math="e" /> と <InlineMath math="-e" /> になる。</p>
                        <p>オイラー数は、切断のとり方によらないので（Theorem 4.4-1）、<InlineMath math="e = -e" /> となり、<InlineMath math="e(TM) = 0" /> である。さらに、<InlineMath math="e(TM) = \chi(M)" /> なので（Theorem 4.4-2）、<InlineMath math="\chi(M) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="X, Z" /> を、複素多様体 <InlineMath math="Y" /> の、複素部分多様体とし、<InlineMath math="\dim_{\mathbb{C}} X + \dim_{\mathbb{C}} Z = \dim_{\mathbb{C}} Y" /> とする。<InlineMath math="X" /> と <InlineMath math="Z" /> が、点 <InlineMath math="p" /> で横断的に交わるとき、<InlineMath math="p" /> での交点の符号は <InlineMath math="+1" /> であることを証明せよ。ただし、複素多様体には、複素構造から定まる向きを入れる。（Proposition 4.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V = T_pX" />、<InlineMath math="W = T_pZ" /> は、<InlineMath math="T_pY" /> の複素部分空間で、横断性より <InlineMath math="V \oplus W = T_pY" /> である。<InlineMath math="V" /> の複素基底 <InlineMath math="v_1, \dots, v_k" /> と、<InlineMath math="W" /> の複素基底 <InlineMath math="w_1, \dots, w_l" /> をとる。</p>
                        <p>複素ベクトル空間の複素基底 <InlineMath math="u_1, \dots, u_m" /> に対し、実基底 <InlineMath math="(u_1, iu_1, \dots, u_m, iu_m)" /> が定める向きは、複素基底のとり方によらない。実際、基底変換は <InlineMath math="GL(m, \mathbb{C})" /> の元で、この群は連結なので、実行列式は正である。これが、複素向きである。</p>
                        <p>したがって、<InlineMath math="V" />、<InlineMath math="W" />、<InlineMath math="V \oplus W" /> の向きは、それぞれ、<InlineMath math="(v_1, iv_1, \dots, v_k, iv_k)" />、<InlineMath math="(w_1, iw_1, \dots)" />、<InlineMath math="(v_1, iv_1, \dots, v_k, iv_k, w_1, iw_1, \dots)" /> で与えられ、最後のものは、前2者を並べたものに一致する。ゆえに、符号は <InlineMath math="+1" /> である（Definition 4.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
