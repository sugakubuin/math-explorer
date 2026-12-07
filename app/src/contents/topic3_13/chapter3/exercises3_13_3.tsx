import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_13_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>円周上の閉じた道 <InlineMath math="\gamma_1(t) = e^{6\pi i t}" />、<InlineMath math="\gamma_2(t) = e^{-4\pi i t}" /> の、<InlineMath math="p(s) = e^{2\pi i s}" /> による持ち上げ（<InlineMath math="0" /> を始点とする）と、巻き数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\tilde{\gamma}_1(t) = 3t" /> は <InlineMath math="p(\tilde{\gamma}_1(t)) = e^{6\pi i t} = \gamma_1(t)" /> を満たし、<InlineMath math="\tilde{\gamma}_1(0) = 0" /> であるから、持ち上げである（一意性は Lemma 3.1-1）。巻き数は <InlineMath math="\tilde{\gamma}_1(1) - \tilde{\gamma}_1(0) = 3" /> である。</p>
                        <p className="mt-4">同様に <InlineMath math="\tilde{\gamma}_2(t) = -2t" /> で、巻き数は <InlineMath math="-2" /> である（Definition 3.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>閉じた道 <InlineMath math="f(t) = 2 + e^{2\pi i t}" />（<InlineMath math="\mathbb{C} \setminus \{0\}" /> の中の道）の原点のまわりの巻き数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\operatorname{Re} f(t) = 2 + \cos 2\pi t \geqq 1 > 0" /> であるから、<InlineMath math="f(t)/|f(t)|" /> は右半円 <InlineMath math="\{\operatorname{Re} z > 0\}" /> の中にある。この集合では、偏角の主値 <InlineMath math="\operatorname{Arg}" /> が連続で、<InlineMath math="s(t) = \operatorname{Arg} f(t)/(2\pi)" /> が <InlineMath math="f/|f|" /> の持ち上げを与える。<InlineMath math="f(0) = f(1)" /> より <InlineMath math="s(1) = s(0)" /> であるから、巻き数は <InlineMath math="0" /> である（Definition 3.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>連続写像 <InlineMath math="f : D^2 \to D^2" />、<InlineMath math="f(x, y) = (y/2,\ x/2)" /> が不動点をもつことを、ブラウワーの不動点定理から述べ、実際に不動点を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|f(x, y)| = \tfrac{1}{2}\sqrt{x^2 + y^2} \leqq \tfrac{1}{2}" /> で、<InlineMath math="f" /> は円板から円板への連続写像であるから、Theorem 3.3-1 により不動点をもつ。</p>
                        <p className="mt-4"><InlineMath math="f(x, y) = (x, y)" /> とすると、<InlineMath math="x = y/2" />、<InlineMath math="y = x/2" /> で、<InlineMath math="x = x/4" /> より <InlineMath math="x = 0" />、<InlineMath math="y = 0" /> である。したがって不動点は原点のみである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="n \in \mathbb{Z}" /> に対し、<InlineMath math="f_n : S^1 \to S^1" />、<InlineMath math="f_n(z) = z^n" /> が誘導する準同型 <InlineMath math="(f_n)_* : \pi_1(S^1, 1) \to \pi_1(S^1, 1)" /> は、<InlineMath math="\mathbb{Z}" /> と同一視して <InlineMath math="m \mapsto nm" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi_1(S^1, 1) \cong \mathbb{Z}" /> の元 <InlineMath math="m" /> は、巻き数が <InlineMath math="m" /> のループの類である（Theorem 3.1-1）。<InlineMath math="m" /> を代表するループ <InlineMath math="\gamma(t) = e^{2\pi i m t}" /> に対し、<InlineMath math="f_n \circ \gamma(t) = e^{2\pi i nm t}" /> で、この巻き数は <InlineMath math="nm" /> である。したがって <InlineMath math="(f_n)_*(m) = nm" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>円環 <InlineMath math="A = \{z \in \mathbb{C} : 1 \leqq |z| \leqq 2\}" /> と、角 <InlineMath math="\theta \not\in 2\pi\mathbb{Z}" /> の回転 <InlineMath math="f(z) = e^{i\theta} z" /> を考える。<InlineMath math="f" /> が <InlineMath math="A" /> から <InlineMath math="A" /> への連続写像で、不動点をもたないことを示せ。これは、ブラウワーの不動点定理が円板に対する定理であることと矛盾しないか、理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|f(z)| = |z|" /> であるから、<InlineMath math="f(A) \subset A" /> で、連続である。<InlineMath math="f(z) = z" /> ならば <InlineMath math="(e^{i\theta} - 1)z = 0" /> で、<InlineMath math="z \ne 0" /> であるから <InlineMath math="e^{i\theta} = 1" /> となり、<InlineMath math="\theta \in 2\pi\mathbb{Z}" /> に反する。したがって不動点はない。</p>
                        <p className="mt-4"><InlineMath math="A" /> は円板と同相でない（<InlineMath math="A \simeq S^1" /> で単連結でない）から、Theorem 3.3-1 の仮定を満たさない。したがって矛盾しない（Example 3.3-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>円周 <InlineMath math="S^1" /> 上の連続関数 <InlineMath math="f : S^1 \to \mathbb{R}" /> に対し、<InlineMath math="f(x) = f(-x)" /> を満たす <InlineMath math="x \in S^1" /> が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(x) = f(x) - f(-x)" /> とおく。<InlineMath math="g(-x) = -g(x)" /> である。ある <InlineMath math="x_0" /> で <InlineMath math="g(x_0) = 0" /> ならば、そこで終わる。そうでなければ、<InlineMath math="g(x_0)" /> と <InlineMath math="g(-x_0)" /> は異符号である。<InlineMath math="S^1" /> は弧状連結であるから、<InlineMath math="x_0" /> から <InlineMath math="-x_0" /> への道 <InlineMath math="\sigma" /> をとると、<InlineMath math="g \circ \sigma : [0, 1] \to \mathbb{R}" /> は連続で、端点で異符号である。中間値の定理により、<InlineMath math="g(\sigma(t)) = 0" /> となる <InlineMath math="t" /> が存在する。この <InlineMath math="x = \sigma(t)" /> が求めるものである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="k \in \mathbb{Z}" /> に対し、<InlineMath math="g_k(z) = z^k" /> は、連続写像 <InlineMath math="S^1 \to S^1" /> である。<InlineMath math="g_k" /> が、連続写像 <InlineMath math="D^2 \to S^1" /> に拡張できるための必要十分条件は、<InlineMath math="k = 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k = 0" /> のとき、<InlineMath math="g_0" /> は定値写像で、<InlineMath math="D^2" /> 全体で定値写像に拡張できる。</p>
                        <p className="mt-4">逆に、拡張 <InlineMath math="G : D^2 \to S^1" /> があるとする。ループ <InlineMath math="e(t) = e^{2\pi i t}" /> について、<InlineMath math="g_k \circ e = G \circ e" /> で、<InlineMath math="e" /> は <InlineMath math="D^2" /> の中で（凸であるから）定値ループと道ホモトピックである。したがって <InlineMath math="G \circ e \simeq_p" /> 定値ループで、<InlineMath math="g_k \circ e(t) = e^{2\pi i k t}" /> の巻き数 <InlineMath math="k" /> は <InlineMath math="0" /> である（Lemma 3.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p>ジョルダン曲線定理の主張を述べよ。また、線分 <InlineMath math="[0, 1]" /> の平面内の補集合は連結成分をいくつもつか答えよ。</p>
                    <ExerciseSolution>
                        <p>単純閉曲線 <InlineMath math="J" /> の補集合 <InlineMath math="\mathbb{R}^2 \setminus J" /> は、有界な成分と非有界な成分の2つの連結成分をもち、どちらの境界も <InlineMath math="J" /> である（Theorem 3.5-2）。</p>
                        <p>線分は弧なので、Theorem 3.5-1 より補集合は連結で、成分は1つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p>連続写像 <InlineMath math="f : S^1 \to S^1" /> が不動点をもたないならば、<InlineMath math="f" /> の巻き数（<InlineMath math="f \circ e" /> の巻き数、<InlineMath math="e(t) = e^{2\pi i t}" />）は <InlineMath math="1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(z) \ne z" /> がすべての <InlineMath math="z \in S^1" /> で成り立つとする。<InlineMath math="0 \leqq t \leqq 1" /> に対し、<InlineMath math="(1 - t)f(z) - tz = 0" /> とすると、<InlineMath math="|f(z)| = |z| = 1" /> より <InlineMath math="1 - t = t" />、すなわち <InlineMath math="t = 1/2" /> で、<InlineMath math="f(z) = z" /> となり、仮定に反する。したがって、</p>
                        <BlockMath math="H(z, t) = \frac{(1 - t)f(z) - tz}{|(1 - t)f(z) - tz|}" />
                        <p>は <InlineMath math="S^1 \times [0, 1] \to S^1" /> の連続写像で、<InlineMath math="H(\cdot, 0) = f" />、<InlineMath math="H(\cdot, 1) = -\mathrm{id}" /> である。ホモトピックな写像の巻き数は等しい（Proposition 2.3-1 と Theorem 3.1-1）。</p>
                        <p className="mt-4"><InlineMath math="z \mapsto -z" /> は、<InlineMath math="z \mapsto z" /> と回転でホモトピックであるから（Example 1.1-2）、巻き数は恒等写像と同じ <InlineMath math="1" /> である。したがって <InlineMath math="f" /> の巻き数は <InlineMath math="1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>連続写像 <InlineMath math="f : D^2 \to \mathbb{C}" /> が、境界 <InlineMath math="S^1" /> 上で <InlineMath math="f(z) = z" /> を満たすならば、任意の <InlineMath math="w \in D^2" />（<InlineMath math="|w| < 1" />）に対し、<InlineMath math="f(z) = w" /> となる <InlineMath math="z \in D^2" /> が存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>ある <InlineMath math="w" />（<InlineMath math="|w| < 1" />）が <InlineMath math="f(D^2)" /> に属さないとする。<InlineMath math="g(z) = (f(z) - w)/|f(z) - w|" /> は、<InlineMath math="D^2 \to S^1" /> の連続写像である。</p>
                        <p className="mt-4"><InlineMath math="z \in S^1" />、<InlineMath math="t \in [0, 1]" /> に対し、<InlineMath math="|z - tw| \geqq 1 - |w| > 0" /> であるから、<InlineMath math="K(z, t) = (z - tw)/|z - tw|" /> は <InlineMath math="S^1" /> の中の連続なホモトピーで、<InlineMath math="K(\cdot, 0) = \mathrm{id}_{S^1}" />、<InlineMath math="K(\cdot, 1) = g|_{S^1}" /> である。したがって <InlineMath math="g|_{S^1} \simeq \mathrm{id}_{S^1}" /> である。</p>
                        <p className="mt-4">一方、<InlineMath math="L(z, t) = g(tz)" /> は <InlineMath math="g|_{S^1}" /> から定値写像 <InlineMath math="g(0)" /> へのホモトピー（<InlineMath math="t = 1" /> が <InlineMath math="g|_{S^1}" />）を与えるから、<InlineMath math="g|_{S^1}" /> は零ホモトピックである。よって <InlineMath math="\mathrm{id}_{S^1}" /> が零ホモトピックとなるが、これは Corollary 3.1-1 に反する。したがって、すべての <InlineMath math="w" /> は <InlineMath math="f(D^2)" /> に属する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p>連続関数 <InlineMath math="f, g : S^2 \to \mathbb{R}" /> に対し、<InlineMath math="f(x) = f(-x)" /> かつ <InlineMath math="g(x) = g(-x)" /> を満たす <InlineMath math="x \in S^2" /> が存在することを証明せよ。また、連続な単射 <InlineMath math="S^2 \to \mathbb{R}^2" /> が存在しないことを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = (f, g) : S^2 \to \mathbb{R}^2" /> は連続写像である。Theorem 3.4-1 により、<InlineMath math="F(x) = F(-x)" /> となる <InlineMath math="x \in S^2" /> が存在する。これは <InlineMath math="f(x) = f(-x)" /> かつ <InlineMath math="g(x) = g(-x)" /> を意味する。</p>
                        <p className="mt-4">連続な単射 <InlineMath math="F : S^2 \to \mathbb{R}^2" /> があったとすると、上の議論により、ある <InlineMath math="x" /> で <InlineMath math="F(x) = F(-x)" /> である。<InlineMath math="x \ne -x" /> であるから、これは <InlineMath math="F" /> の単射性に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p>単純閉曲線 <InlineMath math="J" /> の内部を <InlineMath math="U" /> とする。連続写像で <InlineMath math="J" /> の点を固定するもの <InlineMath math="r \colon \bar{U} \to J" /> は存在しないことを、ジョルダン曲線定理の記号を用いて証明せよ。</p>
                    <ExerciseSolution>
                        <p>そのような <InlineMath math="r" /> があるとする。<InlineMath math="a \in U" /> をとり、非有界な成分の点 <InlineMath math="b" /> をとる。<InlineMath math="f(z) = (z - a)/(z - b)" /> は <InlineMath math="J" /> 上で <InlineMath math="0" /> にならない。</p>
                        <p>写像 <InlineMath math="h \colon \mathbb{C} \to \mathbb{C}" /> を、<InlineMath math="\bar{U}" /> 上では <InlineMath math="r(z)" />、<InlineMath math="U" /> の外では <InlineMath math="z" /> と定める。<InlineMath math="J" /> 上で一致するので連続であり、像は <InlineMath math="a" /> を含まない。大きな円板 <InlineMath math="D \supset \bar{U}" /> 上で <InlineMath math="h - a" /> は <InlineMath math="0" /> にならない連続関数である。</p>
                        <p>持ち上げ性質により、<InlineMath math="h - a" /> は <InlineMath math="D" /> 上で連続な対数をもつ。ところが <InlineMath math="\partial D" /> 上では <InlineMath math="h - a = z - a" /> で回転数が <InlineMath math="1" /> なので、対数はもてない。これは矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
