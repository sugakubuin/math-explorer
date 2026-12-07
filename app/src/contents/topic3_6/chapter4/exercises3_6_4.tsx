import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>汎関数 <InlineMath math="J" /> の第二変分 <InlineMath math="\delta^2J[u; \eta]" /> の定義を述べよ。また、<InlineMath math="\displaystyle J[u] = \int_0^1(u'^2 + u^2)\,dx" /> の第二変分を求めよ。</p>
                    <ExerciseSolution>
                        <p>第二変分は <InlineMath math="\varepsilon \mapsto J[u + \varepsilon\eta]" /> の <InlineMath math="\varepsilon = 0" /> での 2 階微分係数</p>
                        <BlockMath math="\delta^2J[u; \eta] = \frac{d^2}{d\varepsilon^2}J[u + \varepsilon\eta]\Big|_{\varepsilon = 0}" />
                        <p>である（Definition 4.1-1）。<InlineMath math="F = p^2 + u^2" /> では <InlineMath math="F_{uu} = 2" />、<InlineMath math="F_{uu'} = 0" />、<InlineMath math="F_{u'u'} = 2" /> なので、Proposition 4.1-1 から</p>
                        <BlockMath math="\delta^2J[u; \eta] = 2\int_0^1(\eta^2 + \eta'^2)\,dx" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>積分汎関数 <InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u')\,dx" /> の弱極小 <InlineMath math="u" /> が満たすルジャンドル条件を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> が <InlineMath math="C^2" /> 級で <InlineMath math="u" /> が弱極小なら、<InlineMath math="[a, b]" /> 全体で</p>
                        <BlockMath math="F_{u'u'}(x, u(x), u'(x)) \ge 0" />
                        <p>が成り立つ（Theorem 4.2-1）。弱極大なら不等号が逆になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>ヤコビ方程式に関する点 <InlineMath math="a" /> の共役点の定義を述べよ。また、ヤコビ方程式が <InlineMath math="h'' + 4h = 0" /> のとき、<InlineMath math="a = 0" /> の最初の共役点を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(a) = 0" />、<InlineMath math="h'(a) = 1" /> を満たすヤコビ方程式の解 <InlineMath math="h_a" /> が <InlineMath math="c > a" /> で 0 になるとき、<InlineMath math="c" /> を <InlineMath math="a" /> の共役点という（Definition 4.3-2）。</p>
                        <p className="mt-4"><InlineMath math="h'' + 4h = 0" />、<InlineMath math="h(0) = 0" />、<InlineMath math="h'(0) = 1" /> の解は <InlineMath math="h_0 = \frac{1}{2}\sin 2x" /> で、正の最初の零点は <InlineMath math="2x = \pi" />、すなわち <InlineMath math="x = \pi/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="F = (1 + x^2)u'^2 + 2xuu'" /> について、第二変分の標準形の係数 <InlineMath math="P = F_{u'u'}" />、<InlineMath math="Q = F_{uu} - \frac{d}{dx}F_{uu'}" /> を求め、ヤコビ方程式を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_{u'} = 2(1 + x^2)u' + 2xu" /> なので <InlineMath math="F_{u'u'} = 2(1 + x^2)" />、<InlineMath math="F_{uu'} = 2x" /> である。また <InlineMath math="F_u = 2xu'" /> なので <InlineMath math="F_{uu} = 0" /> である。よって</p>
                        <BlockMath math="\begin{aligned} P &= 2(1 + x^2), \\ Q &= 0 - \frac{d}{dx}(2x) = -2 \end{aligned}" />
                        <p>である（Proposition 4.1-2）。<InlineMath math="P > 0" /> なので、ヤコビ方程式（Definition 4.3-1）は</p>
                        <BlockMath math="-\big(2(1 + x^2)h'\big)' - 2h = 0" />
                        <p>すなわち <InlineMath math="((1 + x^2)h')' + h = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1\big(\frac{u'^4}{4} - u'^2\big)\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = m" /> とする。直線 <InlineMath math="u = mx" /> が停留関数であることを示し、ルジャンドル条件が成り立つ <InlineMath math="m" /> の範囲を求めよ。また <InlineMath math="m = 0" /> のとき <InlineMath math="u = 0" /> は弱極小か。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> は <InlineMath math="u'" /> だけの関数なので、E-L 方程式は <InlineMath math="\frac{d}{dx}F_{u'} = 0" /> である。<InlineMath math="u = mx" /> では <InlineMath math="u'" /> が定数なので <InlineMath math="F_{u'}" /> も定数で、方程式を満たす。端点条件も満たすので停留関数である（Theorem 2.1-1）。</p>
                        <p className="mt-4"><InlineMath math="F_{u'u'} = 3u'^2 - 2 = 3m^2 - 2" /> なので、ルジャンドル条件 <InlineMath math="F_{u'u'} \ge 0" /> は <InlineMath math="|m| \ge \sqrt{2/3}" /> のときに成り立つ。</p>
                        <p className="mt-4"><InlineMath math="m = 0" /> では <InlineMath math="F_{u'u'} = -2 < 0" /> なので、Theorem 4.2-1 から <InlineMath math="u = 0" /> は弱極小でない。実際、<InlineMath math="\displaystyle \delta^2J[0; \eta] = -2\int_0^1\eta'^2\,dx < 0" />（<InlineMath math="\eta \ne 0" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^T(u'^2 - 4u^2)\,dx" />、<InlineMath math="u(0) = u(T) = 0" /> の停留関数 <InlineMath math="u = 0" /> について、<InlineMath math="T" /> の値によって <InlineMath math="u = 0" /> が最小点かどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = 2" />、<InlineMath math="Q = -8" /> なので、ヤコビ方程式は <InlineMath math="h'' + 4h = 0" /> で、<InlineMath math="0" /> の共役点は <InlineMath math="\pi/2" /> である（問題 4.3）。<InlineMath math="J" /> は 2 次式なので <InlineMath math="J[\eta] = \frac{1}{2}\delta^2J[0; \eta]" /> である。</p>
                        <p className="mt-4">(1) <InlineMath math="T < \pi/2" />：<InlineMath math="(0, T]" /> に共役点がないので、Theorem 4.3-2 から <InlineMath math="\eta \ne 0" /> で <InlineMath math="J[\eta] > 0" /> であり、<InlineMath math="u = 0" /> は唯一の最小点である。</p>
                        <p className="mt-4">(2) <InlineMath math="T = \pi/2" />：<InlineMath math="\eta = \sin 2x" /> で</p>
                        <BlockMath math="J[\eta] = \int_0^{\pi/2}(4\cos^22x - 4\sin^22x)\,dx = 0" />
                        <p>となるので、最小点は一意でない。それでも <InlineMath math="J \ge 0" /> であり、<InlineMath math="u = 0" /> は最小点である。実際、任意の <InlineMath math="\eta" /> と <InlineMath math="0 < \lambda < 1" /> に対し、<InlineMath math="\eta_\lambda(x) = \eta(x/\lambda)" /> は <InlineMath math="[0, \lambda\pi/2]" /> 上の許容関数で、(1) と <InlineMath math="x = \lambda s" /> の置換から</p>
                        <BlockMath math="0 \le \lambda\int_0^{\pi/2}\Big(\frac{\eta'(s)^2}{\lambda^2} - 4\eta(s)^2\Big)\,ds" />
                        <p>である。<InlineMath math="\lambda \to 1" /> とすれば <InlineMath math="J[\eta] \ge 0" /> を得る。</p>
                        <p className="mt-4">(3) <InlineMath math="T > \pi/2" />：<InlineMath math="\eta = \sin(\pi x/T)" /> とすると</p>
                        <BlockMath math="J[\eta] = \frac{T}{2}\Big(\frac{\pi^2}{T^2} - 4\Big) < 0" />
                        <p>なので最小点でない。これは共役点 <InlineMath math="\pi/2" /> が <InlineMath math="(0, T)" /> にあること（Theorem 4.3-1）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\displaystyle J[u] = \int_1^2 x^2u'^2\,dx" />、<InlineMath math="u(1) = 1" />、<InlineMath math="u(2) = 1/2" /> の停留関数を求め、それが最小点であることを示して最小値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = x^2p^2" /> は <InlineMath math="u" /> を含まないので、E-L 方程式は <InlineMath math="(x^2u')' = 0" />、すなわち <InlineMath math="x^2u' = c" /> である。積分して <InlineMath math="u = -c/x + d" /> で、境界条件から <InlineMath math="-c + d = 1" />、<InlineMath math="-c/2 + d = 1/2" />、よって <InlineMath math="c = -1" />、<InlineMath math="d = 0" /> で <InlineMath math="u = 1/x" /> である。</p>
                        <p className="mt-4"><InlineMath math="1 \le x \le 2" /> で <InlineMath math="x^2 > 0" /> なので、<InlineMath math="(u, p) \mapsto x^2p^2" /> は凸関数である（<InlineMath math="u" /> を含まず、<InlineMath math="p" /> について 2 次で係数が正）。Theorem 4.1-2 から <InlineMath math="u = 1/x" /> は最小点で、最小値は</p>
                        <BlockMath math="J\Big[\frac{1}{x}\Big] = \int_1^2 x^2\cdot\frac{1}{x^4}\,dx = \Big[-\frac{1}{x}\Big]_1^2 = \frac{1}{2}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="F(x, u, p) = e^{p}" /> の過剰関数 <InlineMath math="E(x, u, p, q)" /> を求め、常に <InlineMath math="E \geq 0" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_p = e^p" /> なので、Definition 4.4-3 より次を得る。</p>
                        <BlockMath math="\begin{aligned} E &= e^q - e^p - (q - p) e^p \\ &= e^p \bigl( e^{q - p} - 1 - (q - p) \bigr) \end{aligned}" />
                        <p>任意の実数 <InlineMath math="t" /> で <InlineMath math="e^t \geq 1 + t" /> なので、<InlineMath math="E \geq 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="0 < T < \pi" /> とする。<InlineMath math="\eta(0) = \eta(T) = 0" /> を満たす任意の <InlineMath math="C^2" /> 級関数 <InlineMath math="\eta" /> について</p>
                    <BlockMath math="\int_0^T\eta'^2\,dx \ge \int_0^T\eta^2\,dx" />
                    <p>が成り立ち、等号は <InlineMath math="\eta \equiv 0" /> のときに限ることを、平方完成によって証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（正の補助関数）</b> <InlineMath math="\delta = (\pi - T)/2 > 0" /> とし、<InlineMath math="h(x) = \sin(x + \delta)" /> とおく。<InlineMath math="0 \le x \le T" /> なら <InlineMath math="x + \delta \in [\delta, \pi - \delta]" /> なので <InlineMath math="h > 0" /> であり、<InlineMath math="h'' + h = 0" /> を満たす。<InlineMath math="w = h'/h = \cot(x + \delta)" /> は <InlineMath math="[0, T]" /> で <InlineMath math="C^1" /> 級で</p>
                        <BlockMath math="w' = -\frac{1}{\sin^2(x + \delta)} = -1 - w^2" />
                        <p>である。</p>
                        <p><b>Step 2（平方完成）</b> <InlineMath math="\eta(0) = \eta(T) = 0" /> から <InlineMath math="\displaystyle \int_0^T(w\eta^2)'\,dx = 0" />、すなわち <InlineMath math="\int 2w\eta\eta' = -\int w'\eta^2" /> なので</p>
                        <BlockMath math="\begin{aligned} \int_0^T(\eta' - w\eta)^2\,dx &= \int_0^T\big(\eta'^2 + w'\eta^2 + w^2\eta^2\big)\,dx \\ &= \int_0^T\big(\eta'^2 - \eta^2\big)\,dx \end{aligned}" />
                        <p>である。左辺は 0 以上なので不等式が成り立つ。</p>
                        <p><b>Step 3（等号）</b> 等号なら <InlineMath math="\eta' = w\eta" /> で、<InlineMath math="(\eta/h)' = (\eta'h - \eta h')/h^2 = 0" /> なので <InlineMath math="\eta = kh" /> である。<InlineMath math="\eta(0) = 0" />、<InlineMath math="h(0) = \sin\delta \ne 0" /> から <InlineMath math="k = 0" /> である。これは Theorem 4.3-2 の証明を <InlineMath math="F = u'^2 - u^2" /> で具体的に実行したものである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="F(x, p)" /> は <InlineMath math="u" /> を含まない <InlineMath math="C^3" /> 級関数で、<InlineMath math="F_{pp} > 0" /> を満たすとする。<InlineMath math="\displaystyle J[u] = \int_a^b F(x, u')\,dx" /> の任意の極値曲線について、<InlineMath math="a" /> の共役点が存在しないことを証明せよ。さらに、固定端条件を満たす極値曲線は <InlineMath math="J" /> の最小点であることを示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（ヤコビ方程式）</b> <InlineMath math="F_{uu} = F_{uu'} = 0" /> なので <InlineMath math="Q = 0" />、<InlineMath math="P = F_{pp}(x, u') > 0" /> である。ヤコビ方程式は <InlineMath math="(Ph')' = 0" /> で、<InlineMath math="h(a) = 0" />、<InlineMath math="h'(a) = 1" /> の解は <InlineMath math="Ph' = P(a)" /> から</p>
                        <BlockMath math="h_a(x) = P(a)\int_a^x\frac{dt}{P(t)}" />
                        <p>である。被積分関数は正なので、<InlineMath math="x > a" /> で <InlineMath math="h_a(x) > 0" /> であり、共役点は存在しない（Definition 4.3-2）。</p>
                        <p><b>Step 2（最小点）</b> <InlineMath math="F" /> は <InlineMath math="p" /> について凸（<InlineMath math="F_{pp} > 0" />）で <InlineMath math="u" /> を含まないので、各 <InlineMath math="x" /> で <InlineMath math="(u, p)" /> について凸である。実際、<InlineMath math="(u, p)" /> についてのヘッセ行列は <InlineMath math="\mathrm{diag}(0, F_{pp})" /> で半正定値である。Theorem 4.1-2 から、E-L 方程式を満たす許容関数は最小点である。</p>
                        <p className="mt-4">Step 1 と Theorem 4.3-2 からは第二変分の正値性も従い、凸性による大域的な結論と整合している。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={11}>
                    <p>ヤコビ方程式が <InlineMath math="-h'' + Q(x)h = 0" />（<InlineMath math="P \equiv 1" />、<InlineMath math="Q" /> は連続）の形で、定数 <InlineMath math="k > 0" /> について <InlineMath math="Q \ge -k^2" /> が成り立つとする。<InlineMath math="a" /> の共役点 <InlineMath math="c" /> が存在すれば <InlineMath math="c \ge a + \pi/k" /> であることを証明せよ（シュトゥルムの比較定理の一種）。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（設定）</b> <InlineMath math="h = h_a" /> とし、<InlineMath math="c" /> を <InlineMath math="h" /> の <InlineMath math="a" /> より右の最初の零点とする。<InlineMath math="c < a + \pi/k" /> と仮定して矛盾を導く。<InlineMath math="h'(a) = 1" /> なので <InlineMath math="(a, c)" /> で <InlineMath math="h > 0" /> である。<InlineMath math="h'(c) = 0" /> なら解の一意性から <InlineMath math="h \equiv 0" /> となるので <InlineMath math="h'(c) \ne 0" /> で、<InlineMath math="h" /> は <InlineMath math="c" /> の左で正なので <InlineMath math="h'(c) < 0" /> である。<InlineMath math="v = \sin(k(x - a))" /> は <InlineMath math="v'' = -k^2v" /> を満たし、<InlineMath math="(a, c]" /> で <InlineMath math="v > 0" /> である。</p>
                        <p><b>Step 2（ロンスキアンの計算）</b> <InlineMath math="h'' = Qh" /> を使うと</p>
                        <BlockMath math="(h'v - hv')' = h''v - hv'' = (Q + k^2)hv" />
                        <p>で、<InlineMath math="(a, c)" /> では右辺は 0 以上である。<InlineMath math="[a, c]" /> で積分すると、<InlineMath math="h(a) = v(a) = h(c) = 0" /> から</p>
                        <BlockMath math="h'(c)v(c) = \int_a^c(Q + k^2)hv\,dx \ge 0" />
                        <p>である。</p>
                        <p><b>Step 3（矛盾）</b> 左辺は <InlineMath math="h'(c) < 0" />、<InlineMath math="v(c) > 0" /> から負なので、矛盾する。よって <InlineMath math="c \ge a + \pi/k" /> である。たとえば <InlineMath math="F = u'^2 - u^2" />（<InlineMath math="P = 2" />、<InlineMath math="Q = -2" />、2 で割ると <InlineMath math="k = 1" />）では共役点は <InlineMath math="a + \pi" /> で、評価の等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={12}>
                    <p><InlineMath math="\displaystyle J[u] = \int_0^1 u'^4\, dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> とする。<InlineMath math="u_0 = x" /> が、条件を満たすすべての <InlineMath math="C^1" /> 級関数の中で最小値を与えることを、極値曲線の場を用いて証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = p^4" /> のオイラー＝ラグランジュ方程式は <InlineMath math="(4 u'^3)' = 0" /> で、直線はその解である。傾き <InlineMath math="1" /> の平行線 <InlineMath math="u = x + c" /> は平面全体を覆うので、<InlineMath math="\pi = 1" /> は場の勾配関数であり、<InlineMath math="u_0" /> はこの場に埋め込まれる。</p>
                        <p>過剰関数は次のようになる。</p>
                        <BlockMath math="E = q^4 - 1 - 4 (q - 1) = (q - 1)^2 (q^2 + 2q + 3)" />
                        <p><InlineMath math="q^2 + 2q + 3 = (q+1)^2 + 2 > 0" /> なので <InlineMath math="E \geq 0" /> である。Theorem 4.4-2 より、すべての許容関数 <InlineMath math="u" /> で <InlineMath math="J[u] \geq J[u_0] = 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
