import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_10_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>向き付けられた連結な閉多様体 <InlineMath math="M, N" />（同じ次元）の間の、滑らかな写像 <InlineMath math="f : M \to N" /> の写像度の定義を述べよ。また、それが正則値のとり方によらないことを、主張として述べよ。（Definition 5.1-1, Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y \in N" /> を正則値とする。<InlineMath math="f^{-1}(y)" /> の各点 <InlineMath math="x" /> で、<InlineMath math="df_x : T_xM \to T_yN" /> は同型で、向きを保つとき <InlineMath math="+1" />、反転するとき <InlineMath math="-1" /> を、符号 <InlineMath math="\mathrm{sign}(x)" /> とする。<InlineMath math="f" /> の<b>写像度</b>は、次で定める（Definition 5.1-1）。</p>
                        <BlockMath math="\deg f = \sum_{x \in f^{-1}(y)} \mathrm{sign}(x)" />
                        <p>この値は、正則値 <InlineMath math="y" /> のとり方によらず、<InlineMath math="f" /> のホモトピー類のみで定まる（Theorem 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>ホップの次数定理の主張を述べよ。（Theorem 5.2-2）</p>
                    <ExerciseSolution>
                        <p>連続写像 <InlineMath math="f, g : S^n \to S^n" /> は、<InlineMath math="\deg f = \deg g" /> のときに限り、ホモトピックである（Theorem 5.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>ポアンカレ＝ホップの定理の主張を述べよ。（Theorem 5.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> を、向き付けられた閉多様体とし、<InlineMath math="v" /> を、孤立した零点のみをもつ <InlineMath math="M" /> 上のベクトル場とする。このとき、零点の指数の総和は、<InlineMath math="M" /> のオイラー標数に等しい。</p>
                        <BlockMath math="\sum_{p : v(p) = 0} \mathrm{ind}_p(v) = \chi(M)" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>自然数 <InlineMath math="k" /> に対し、<InlineMath math="f_k : S^1 \to S^1" />、<InlineMath math="f_k(z) = z^k" /> の写像度を求めよ。また、<InlineMath math="\bar f(z) = \bar z" /> の写像度を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^1 \subset \mathbb{C}" /> の点を <InlineMath math="z = e^{i\theta}" /> と書くと、<InlineMath math="f_k(e^{i\theta}) = e^{ik\theta}" /> である。<InlineMath math="df_k = k\,d\theta" /> は、すべての点で零でないので、すべての点が正則点で、<InlineMath math="1" /> は正則値である。</p>
                        <p><InlineMath math="f_k^{-1}(1)" /> は、<InlineMath math="k" /> 個の点 <InlineMath math="e^{2\pi i j / k}" />（<InlineMath math="j = 0, \dots, k-1" />）で、各点で微分は <InlineMath math="k > 0" /> 倍なので、符号は <InlineMath math="+1" /> である。したがって、<InlineMath math="\deg f_k = k" /> である（Definition 5.1-1）。</p>
                        <p><InlineMath math="\bar f(e^{i\theta}) = e^{-i\theta}" /> では、微分が <InlineMath math="-1" /> 倍で、<InlineMath math="1" /> の逆像は <InlineMath math="1" /> 自身のみなので、<InlineMath math="\deg \bar f = -1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>対蹠写像 <InlineMath math="A : S^n \to S^n" />、<InlineMath math="A(x) = -x" /> の写像度が <InlineMath math="(-1)^{n+1}" /> であることを示せ。（Proposition 5.2-1）</p>
                    <ExerciseSolution>
                        <p>座標 <InlineMath math="x_j" /> の符号だけを反転する鏡映を <InlineMath math="r_j" /> とする。<InlineMath math="r_j" /> は全単射で、微分は <InlineMath math="T_xS^n" /> の向きを反転するので、<InlineMath math="\deg r_j = -1" /> である（Definition 5.1-1）。</p>
                        <p><InlineMath math="A = r_1 \circ r_2 \circ \cdots \circ r_{n+1}" /> である。写像度は合成で積になるので（Proposition 5.1-2）、次のようになる。</p>
                        <BlockMath math="\deg A = (-1)^{n+1}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\mathbb{R}^2" /> 上のベクトル場 <InlineMath math="v(x, y) = (x, -y)" /> の零点 <InlineMath math="0" /> での指数を、写像 <InlineMath math="v / |v| : S^1 \to S^1" /> の写像度として求めよ。同様に、<InlineMath math="w(x, y) = (-x, -y)" /> についても求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v / |v|" /> は、<InlineMath math="(x, y) \mapsto (x, -y)" /> を <InlineMath math="S^1" /> に制限した写像で、鏡映である。したがって、写像度は <InlineMath math="-1" /> で、指数は <InlineMath math="-1" /> である（Definition 5.3-1、鞍点）。</p>
                        <p><InlineMath math="w / |w|" /> は、<InlineMath math="S^1" /> 上の対蹠写像で、写像度は <InlineMath math="(-1)^{2} = 1" /> である（問題 5.5）。したがって、指数は <InlineMath math="+1" /> である（沈点）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>偶数次元球面 <InlineMath math="S^{2k}" /> 上には、零点をもたない連続なベクトル場が存在しないことを、ポアンカレ＝ホップの定理から導け。また、<InlineMath math="S^{2k+1}" /> 上には、零点をもたないベクトル場が存在することを、具体的に示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\chi(S^{2k}) = 2 \ne 0" /> である。零点をもたない滑らかなベクトル場があれば、零点の指数の総和は空和 <InlineMath math="0" /> となり、ポアンカレ＝ホップの定理（Theorem 5.4-1）に反する。連続なベクトル場は、滑らかなもので近似できるので、同様に存在しない（Corollary 2.5-1、Corollary 5.4-1）。</p>
                        <p><InlineMath math="S^{2k+1} \subset \mathbb{R}^{2k+2}" /> 上では、<InlineMath math="v(x) = (-x_2, x_1, -x_4, x_3, \dots, -x_{2k+2}, x_{2k+1})" /> を考える。<InlineMath math="\langle v(x), x \rangle = 0" /> なので接ベクトルで、<InlineMath math="|v(x)| = |x| = 1" /> より零点をもたない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>滑らかな写像 <InlineMath math="f : S^n \to S^n" /> が、不動点をもたないならば、<InlineMath math="f" /> は対蹠写像にホモトピックで、<InlineMath math="\deg f = (-1)^{n+1}" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le t \le 1" /> に対し、<InlineMath math="G_t(x) = (1 - t) f(x) - t x" /> とおく。ある <InlineMath math="x, t" /> で <InlineMath math="G_t(x) = 0" /> とすると、<InlineMath math="(1 - t) f(x) = t x" /> で、両辺の長さを比べて <InlineMath math="1 - t = t" />、すなわち <InlineMath math="t = 1/2" /> となる。このとき <InlineMath math="f(x) = x" /> で、<InlineMath math="f" /> が不動点をもたないことに反する。</p>
                        <p>したがって、<InlineMath math="G_t(x) \ne 0" /> で、<InlineMath math="H_t = G_t / |G_t| : S^n \to S^n" /> は、滑らかなホモトピーである。<InlineMath math="H_0 = f" />、<InlineMath math="H_1 = -\mathrm{id} = A" /> なので、<InlineMath math="f \simeq A" /> である。</p>
                        <p>写像度はホモトピー不変なので（Theorem 5.1-1）、<InlineMath math="\deg f = \deg A = (-1)^{n+1}" /> である（Proposition 5.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>円板 <InlineMath math="D^{n+1}" /> から、境界 <InlineMath math="S^n" /> への、滑らかなレトラクション（<InlineMath math="r|_{S^n} = \mathrm{id}" />）は存在しないことを証明せよ。（Example 5.1-4）</p>
                    <ExerciseSolution>
                        <p>そのような <InlineMath math="r" /> が存在したとする。<InlineMath math="h_t : S^n \to S^n" /> を、<InlineMath math="h_t(x) = r(tx)" />（<InlineMath math="0 \le t \le 1" />）で定める。これは、<InlineMath math="r" /> が滑らかで、<InlineMath math="tx \in D^{n+1}" /> なので、滑らかなホモトピーである。</p>
                        <p><InlineMath math="h_1 = r|_{S^n} = \mathrm{id}" />、<InlineMath math="h_0 \equiv r(0)" /> は定値写像である。定値写像は、定値と異なる点が正則値（逆像が空集合）で、写像度は <InlineMath math="0" /> である。恒等写像の写像度は <InlineMath math="1" /> である（各点の逆像が1点で、微分が恒等）。</p>
                        <p>写像度はホモトピー不変なので（Theorem 5.1-1）、<InlineMath math="0 = \deg h_0 = \deg h_1 = 1" /> となり、矛盾する。したがって、レトラクションは存在しない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="M" /> を、<InlineMath math="n" /> 次元の閉多様体、<InlineMath math="v" /> を、孤立した零点のみをもつベクトル場とする。各零点 <InlineMath math="p" /> で、<InlineMath math="\mathrm{ind}_p(-v) = (-1)^n \mathrm{ind}_p(v)" /> が成り立つことを証明し、これと、ポアンカレ＝ホップの定理から、<InlineMath math="n" /> が奇数のとき <InlineMath math="\chi(M) = 0" /> を導け。</p>
                    <ExerciseSolution>
                        <p>零点 <InlineMath math="p" /> のまわりの座標で、<InlineMath math="v" /> を <InlineMath math="\mathbb{R}^n" /> の写像と見る。<InlineMath math="p" /> を中心とする小さな球面 <InlineMath math="S^{n-1}" /> 上で、<InlineMath math="\mathrm{ind}_p(v) = \deg (v / |v|)" /> である（Definition 5.3-1）。</p>
                        <p><InlineMath math="-v / |-v| = A \circ (v / |v|)" />（<InlineMath math="A" /> は <InlineMath math="S^{n-1}" /> の対蹠写像）なので、写像度の積の性質（Proposition 5.1-2）と、<InlineMath math="\deg A = (-1)^n" />（Proposition 5.2-1）により、<InlineMath math="\mathrm{ind}_p(-v) = (-1)^n \mathrm{ind}_p(v)" /> を得る。</p>
                        <p><InlineMath math="v" /> と <InlineMath math="-v" /> の零点は同じで、ポアンカレ＝ホップの定理（Theorem 5.4-1）により、次が成り立つ。</p>
                        <BlockMath math="\chi(M) = \sum_p \mathrm{ind}_p(-v) = (-1)^n \sum_p \mathrm{ind}_p(v) = (-1)^n \chi(M)" />
                        <p><InlineMath math="n" /> が奇数ならば、<InlineMath math="\chi(M) = -\chi(M)" /> となり、<InlineMath math="\chi(M) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
