import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_2_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="X = \mathbb{R}" /> 上の作用素 <InlineMath math="T: \mathbb{R} \to \mathbb{R}^* = \mathbb{R}" /> として、次の 3 つのうち、単調かつ強圧的なものを答えよ。（Definition 6.1-1）</p>
                    <p>(1) <InlineMath math="T(s) = s^3" />　(2) <InlineMath math="T(s) = -s" />　(3) <InlineMath math="T(s) = \arctan s" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(s^3 - t^3)(s - t) = (s - t)^2(s^2 + st + t^2) \ge 0" /> なので単調である。<InlineMath math="\dfrac{T(s)s}{|s|} = |s|^3/|s| = s^2 \to \infty" /> なので、強圧的でもある。</p>
                        <p>(2) <InlineMath math="(-s + t)(s - t) = -(s - t)^2 < 0" />（<InlineMath math="s \ne t" />）なので、単調でない。</p>
                        <p>(3) <InlineMath math="\arctan" /> は単調増加なので、単調である。しかし、<InlineMath math="\dfrac{T(s)s}{|s|} = |\arctan s| \to \dfrac{\pi}{2}" /> で、<InlineMath math="\infty" /> にならないので、強圧的でない。</p>
                        <p>したがって、(1) だけが、単調かつ強圧的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>バーガース方程式 <InlineMath math="u_t + (u^2/2)_x = 0" /> の、<InlineMath math="(u_l, u_r) = (2, 0)" /> と <InlineMath math="(0, 2)" /> のそれぞれについて、ランキン＝ユゴニオ条件を満たす不連続解 <InlineMath math="s = \dfrac{u_l + u_r}{2}" /> が、エントロピー条件を満たすかどうかを答えよ。（Proposition 6.3-1）</p>
                    <ExerciseSolution>
                        <p>どちらも <InlineMath math="s = 1" /> である。Proposition 6.3-1 の量 <InlineMath math="\dfrac{(u_l - u_r)^3}{12}" /> は、<InlineMath math="(2, 0)" /> で <InlineMath math="\dfrac{8}{12} = \dfrac{2}{3} \ge 0" />、<InlineMath math="(0, 2)" /> で <InlineMath math="-\dfrac{8}{12} < 0" /> である。</p>
                        <p>したがって、<InlineMath math="(2, 0)" /> の不連続解はエントロピー条件を満たし、衝撃波として許される。<InlineMath math="(0, 2)" /> の不連続解は満たさない。この場合の解は、希薄波である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>バーガース方程式 <InlineMath math="u_t + (u^2/2)_x = 0" /> の初期値が、<InlineMath math="u_0(x) = -1" />（<InlineMath math="x < 0" />）、<InlineMath math="u_0(x) = 3" />（<InlineMath math="x > 0" />）であるとき、エントロピー解 <InlineMath math="u(x, t)" /> の、<InlineMath math="(x, t) = (1, 2)" /> での値を求めよ。（Theorem 6.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_l = -1 < 3 = u_r" /> なので、希薄波である。Theorem 6.3-1 により、<InlineMath math="u = u_l = -1" />（<InlineMath math="x < -t" />）、<InlineMath math="u = x/t" />（<InlineMath math="-t \le x \le 3t" />）、<InlineMath math="u = u_r = 3" />（<InlineMath math="x > 3t" />）である。</p>
                        <p><InlineMath math="(x, t) = (1, 2)" /> では、<InlineMath math="-2 \le 1 \le 6" /> なので、<InlineMath math="u = \dfrac{x}{t} = \dfrac{1}{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="-u'' = 24u(1 - u)" />、<InlineMath math="u(0) = u(1) = 0" /> を考える。<InlineMath math="\underline{u} = \dfrac{1}{2}\sin\pi x" /> が下解、<InlineMath math="\bar{u} = 1" /> が上解であることを確かめ、上下解の方法により、<InlineMath math="\dfrac{1}{2}\sin\pi x \le u \le 1" /> をみたす解の存在を結論せよ。（Theorem 6.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(u) = 24u(1 - u)" /> とする。上解：<InlineMath math="\bar{u} = 1" /> では、<InlineMath math="-\bar{u}'' = 0 = f(1)" /> で、境界でも <InlineMath math="\bar{u} = 1 \ge 0" /> である。</p>
                        <p>下解：<InlineMath math="-\underline{u}'' = \dfrac{\pi^2}{2}\sin\pi x" /> で、<InlineMath math="f(\underline{u}) = 12\sin\pi x\Bigl(1 - \dfrac{1}{2}\sin\pi x\Bigr) \ge 12\sin\pi x \cdot \dfrac{1}{2} = 6\sin\pi x" /> である。<InlineMath math="\dfrac{\pi^2}{2} \approx 4.93 \le 6" /> なので、<InlineMath math="-\underline{u}'' \le f(\underline{u})" /> が成り立ち、境界でも <InlineMath math="\underline{u} = 0 \le 0" /> である。</p>
                        <p><InlineMath math="\underline{u} \le \bar{u}" /> で、<InlineMath math="f" /> は <InlineMath math="[0, 1]" /> でリプシッツ連続なので、Theorem 6.1-3 により、<InlineMath math="\dfrac{1}{2}\sin\pi x \le u \le 1" /> をみたす解が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="p = 2" />、<InlineMath math="\lambda_1 = \pi^2" /> とし、<InlineMath math="y(0) = 2\pi^2" /> とする。カプランの爆発定理（Theorem 6.2-1）が与える、爆発時刻 <InlineMath math="T^*" /> の上からの評価 <InlineMath math="\displaystyle \int_{y(0)}^\infty\dfrac{ds}{s^2 - \lambda_1s}" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y(0)^{p - 1} = 2\pi^2 > \pi^2 = \lambda_1" /> なので、定理の仮定は満たされる。<InlineMath math="\dfrac{1}{s^2 - \pi^2s} = \dfrac{1}{\pi^2}\Bigl(\dfrac{1}{s - \pi^2} - \dfrac{1}{s}\Bigr)" /> なので、原始関数は <InlineMath math="\dfrac{1}{\pi^2}\ln\dfrac{s - \pi^2}{s}" /> である。</p>
                        <p><InlineMath math="s \to \infty" /> で <InlineMath math="\ln\dfrac{s - \pi^2}{s} \to 0" /> なので、次を得る。</p>
                        <BlockMath math="\int_{2\pi^2}^\infty\frac{ds}{s^2 - \pi^2s} = -\frac{1}{\pi^2}\ln\frac{2\pi^2 - \pi^2}{2\pi^2} = \frac{\ln2}{\pi^2} \approx 0.0702" />
                        <p>したがって、<InlineMath math="T^* \le \dfrac{\ln2}{\pi^2} \approx 0.070" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>区間 <InlineMath math="(0, 1)" /> で、<InlineMath math="f(u) = 2\pi^2u - u^3" /> とし、<InlineMath math="\displaystyle E[u] = \displaystyle \int_0^1\Bigl(\dfrac{1}{2}u_x^2 - F(u)\Bigr)dx" />（<InlineMath math="F' = f" />、<InlineMath math="F(0) = 0" />）とする。<InlineMath math="a \in \mathbb{R}" /> に対し、<InlineMath math="E[a\sin\pi x]" /> を求め、<InlineMath math="a" /> について最小にせよ。（Theorem 6.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F(u) = \pi^2u^2 - \dfrac{1}{4}u^4" /> である。<InlineMath math="\displaystyle \int_0^1\sin^2\pi x\, dx = \dfrac{1}{2}" />、<InlineMath math="\displaystyle \int_0^1\sin^4\pi x\, dx = \dfrac{3}{8}" /> なので、次を得る。</p>
                        <BlockMath math="E[a\sin\pi x] = \frac{\pi^2}{4}a^2 - \frac{\pi^2}{2}a^2 + \frac{3}{32}a^4 = -\frac{\pi^2}{4}a^2 + \frac{3}{32}a^4" />
                        <p><InlineMath math="b = a^2" /> とすると、<InlineMath math="-\dfrac{\pi^2}{4}b + \dfrac{3}{32}b^2" /> は、<InlineMath math="b = \dfrac{4\pi^2}{3}" /> で最小になり、最小値は <InlineMath math="-\dfrac{\pi^4}{6} \approx -16.2" /> である。<InlineMath math="E[0] = 0" /> より小さいので、リャプノフ汎関数 <InlineMath math="E" /> を下げる方向があり、定常解 <InlineMath math="u = 0" /> は不安定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>区間 <InlineMath math="(-1, 1)" /> で、一階方程式 <InlineMath math="F(u') = u'^2 - 1 = 0" /> を考える。<InlineMath math="u(x) = |x|" /> が、<InlineMath math="x = 0" /> で粘性優解の条件を満たさないことを示せ。（Definition 6.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi \equiv 0" /> をとる。<InlineMath math="u - \varphi = |x|" /> は、<InlineMath math="x_0 = 0" /> で局所極小である。粘性優解であれば、<InlineMath math="F(\varphi'(0)) \ge 0" /> でなければならないが、<InlineMath math="F(0) = 0 - 1 = -1 < 0" /> である。したがって、条件は満たされない。</p>
                        <p>一方、<InlineMath math="1 - |x|" /> は粘性解である（Example 6.4-1）。同じ方程式でも、<InlineMath math="|x|" /> と <InlineMath math="1 - |x|" /> は、粘性解の定義が区別する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>バーガース方程式 <InlineMath math="u_t + (u^2/2)_x = 0" /> で、<InlineMath math="\eta = u^2/2" />、<InlineMath math="q = u^3/3" />（<InlineMath math="q' = \eta'f'" />）とする。<InlineMath math="u_l \ne u_r" /> と <InlineMath math="s = \dfrac{u_l + u_r}{2}" /> について、次の等式を証明せよ。（Proposition 6.3-1）</p>
                    <BlockMath math="s\bigl(\eta(u_r) - \eta(u_l)\bigr) - \bigl(q(u_r) - q(u_l)\bigr) = \frac{(u_l - u_r)^3}{12}" />
                    <ExerciseSolution>
                        <p><InlineMath math="a = u_l" />、<InlineMath math="b = u_r" /> とおく。<InlineMath math="s = \dfrac{a + b}{2}" />、<InlineMath math="\eta(b) - \eta(a) = \dfrac{b^2 - a^2}{2}" />、<InlineMath math="q(b) - q(a) = \dfrac{b^3 - a^3}{3}" /> なので、左辺は次のようになる。</p>
                        <BlockMath math="\begin{aligned}\frac{(a + b)(b^2 - a^2)}{4} - \frac{b^3 - a^3}{3} &= (b - a)\Bigl(\frac{(a + b)^2}{4} \\ &\qquad - \frac{a^2 + ab + b^2}{3}\Bigr)\end{aligned}" />
                        <p>かっこの中は、<InlineMath math="\dfrac{3(a + b)^2 - 4(a^2 + ab + b^2)}{12} = \dfrac{-(a - b)^2}{12}" /> である。したがって、左辺は <InlineMath math="-\dfrac{(b - a)(a - b)^2}{12} = \dfrac{(a - b)^3}{12}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="u" /> を、<InlineMath math="u_t = \Delta u + f(u)" />（<InlineMath math="\Omega \times (0, T^*)" />）、<InlineMath math="u = 0" />（<InlineMath math="\partial\Omega" /> 上）をみたすなめらかな解とし、<InlineMath math="\displaystyle E[u] = \displaystyle \int_\Omega\Bigl(\dfrac{1}{2}|\nabla u|^2 - F(u)\Bigr)dx" />（<InlineMath math="F' = f" />）とする。次を証明せよ。（Theorem 6.2-2）</p>
                    <BlockMath math="\frac{d}{dt}E[u(t)] = -\int_\Omega u_t^2\, dx" />
                    <ExerciseSolution>
                        <p>微分と積分を交換して、次を得る。</p>
                        <BlockMath math="\frac{d}{dt}E[u(t)] = \int_\Omega\bigl(\nabla u \cdot \nabla u_t - f(u)u_t\bigr)dx" />
                        <p><InlineMath math="u = 0" />（<InlineMath math="\partial\Omega" /> 上）から、<InlineMath math="u_t = 0" />（<InlineMath math="\partial\Omega" /> 上）である。グリーンの公式により、<InlineMath math="\displaystyle \int_\Omega\nabla u \cdot \nabla u_t\, dx = -\int_\Omega\Delta u\,u_t\, dx" /> なので、次を得る。</p>
                        <BlockMath math="\frac{d}{dt}E[u(t)] = -\int_\Omega\bigl(\Delta u + f(u)\bigr)u_t\, dx = -\int_\Omega u_t^2\, dx" />
                        <p>最後の等号で、方程式 <InlineMath math="\Delta u + f(u) = u_t" /> を使った。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="p > 1" /> とし、<InlineMath math="X = W_0^{1,p}(0, 1)" /> 上の作用素 <InlineMath math="T: X \to X^*" /> を、<InlineMath math="\displaystyle \langle Tu, v\rangle = \displaystyle \int_0^1|u'|^{p-2}u'v'\, dx" /> で定める。<InlineMath math="T" /> が単調で、<InlineMath math="Tu = Tv" /> ならば <InlineMath math="u = v" /> であることを証明せよ。（Definition 6.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(\xi) = |\xi|^{p-2}\xi" />（<InlineMath math="\xi \in \mathbb{R}" />）とおく。<InlineMath math="g" /> は奇関数で、<InlineMath math="\xi > 0" /> で <InlineMath math="g(\xi) = \xi^{p-1}" /> は狭義単調増加、<InlineMath math="\xi < 0" /> で <InlineMath math="g(\xi) = -|\xi|^{p-1}" /> も狭義単調増加で、<InlineMath math="g(0) = 0" /> なので、<InlineMath math="g" /> は <InlineMath math="\mathbb{R}" /> 上で狭義単調増加である。したがって、<InlineMath math="(g(a) - g(b))(a - b) \ge 0" /> で、等号は <InlineMath math="a = b" /> のときに限る。</p>
                        <p><InlineMath math="u, v \in X" /> に対し、<InlineMath math="\displaystyle \langle Tu - Tv, u - v\rangle = \displaystyle \int_0^1\bigl(g(u') - g(v')\bigr)(u' - v')\, dx \ge 0" /> なので、<InlineMath math="T" /> は単調である。</p>
                        <p><InlineMath math="Tu = Tv" /> とする。<InlineMath math="\langle Tu - Tv, u - v\rangle = 0" /> なので、被積分関数が <InlineMath math="0" /> 以上で積分が <InlineMath math="0" /> であることから、ほとんどいたるところ <InlineMath math="\bigl(g(u') - g(v')\bigr)(u' - v') = 0" /> で、<InlineMath math="u' = v'" /> である。<InlineMath math="u - v \in W_0^{1,p}" /> は、<InlineMath math="(u - v)' = 0" /> で、<InlineMath math="u(0) - v(0) = 0" /> なので、<InlineMath math="u = v" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
