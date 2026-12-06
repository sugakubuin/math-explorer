import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="8" number={1}>
                    <p><InlineMath math="u = x^3 + axy^2" /> が <InlineMath math="\mathbb{R}^2" /> で調和になるように定数 <InlineMath math="a" /> を定めよ。また、そのとき <InlineMath math="u" /> を実部とする正則関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_{xx} = 6x" />、<InlineMath math="u_{yy} = 2ax" /> なので <InlineMath math="\Delta u = (6 + 2a)x = 0" /> から <InlineMath math="a = -3" /> である。このとき <InlineMath math="u = x^3 - 3xy^2 = \mathrm{Re}\,z^3" />（Example 8.1-3）なので、正則関数は <InlineMath math="z^3" />（に純虚数の定数を加えたもの）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p><InlineMath math="u = x^2 - y^2 + 3x + 2" /> の、中心 <InlineMath math="(1, 1)" />、半径 1 の円周上の平均を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> は調和なので、平均値定理（Theorem 8.2-1）から円周上の平均は中心での値</p>
                        <BlockMath math="u(1, 1) = 1 - 1 + 3 + 2 = 5" />
                        <p>に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>単位円板で <InlineMath math="\Delta u = 1" />、境界で <InlineMath math="\partial u/\partial r = c" />（定数）とする。解が存在するための <InlineMath math="c" /> の値を求め、そのときの解をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>適合条件（Theorem 8.3-1）は <InlineMath math="\displaystyle \int_\Omega 1\,dx = \pi" /> と <InlineMath math="\displaystyle \int_{\partial\Omega}c\,dS = 2\pi c" /> が等しいことなので、<InlineMath math="c = 1/2" /> である。<InlineMath math="u = r^2/4" /> は <InlineMath math="\Delta u = u_{rr} + u_r/r = 1/2 + 1/2 = 1" />、<InlineMath math="u_r = r/2 = 1/2" />（<InlineMath math="r = 1" />）を満たすので、解は <InlineMath math="u = (x^2 + y^2)/4 + C" />（<InlineMath math="C" /> は任意定数）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="8" number={4}>
                    <p>平面の円環 <InlineMath math="1 < r < e" /> で、<InlineMath math="r = 1" /> で <InlineMath math="u = 0" />、<InlineMath math="r = e" /> で <InlineMath math="u = 1" /> となる調和関数を求め、<InlineMath math="r = 2" /> での値を求めよ。</p>
                    <ExerciseSolution>
                        <p>境界値が球対称なので、解も球対称である（回転した関数も解で、解は一意なので）。Proposition 8.1-1 から <InlineMath math="u = a + b\log r" /> とおくと、<InlineMath math="a = 0" />、<InlineMath math="a + b = 1" /> で <InlineMath math="u = \log r" /> である。<InlineMath math="r = 2" /> で <InlineMath math="u = \log 2 \approx 0.693" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>単位円板で境界値 <InlineMath math="g = \sin^3\theta" /> のディリクレ問題 <InlineMath math="\Delta u = 0" /> の解を、<InlineMath math="x, y" /> の多項式で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sin 3\theta = 3\sin\theta - 4\sin^3\theta" /> から <InlineMath math="\sin^3\theta = \frac{3\sin\theta - \sin 3\theta}{4}" /> である。各項に <InlineMath math="r^n" /> を掛けて（Example 8.3-2）</p>
                        <BlockMath math="u = \frac{3r\sin\theta - r^3\sin 3\theta}{4}" />
                        <p>である。<InlineMath math="r\sin\theta = y" />、<InlineMath math="r^3\sin 3\theta = \mathrm{Im}\,z^3 = 3x^2y - y^3" /> なので</p>
                        <BlockMath math="u = \frac{3y - 3x^2y + y^3}{4}" />
                        <p>である。原点の値 0 は、境界値 <InlineMath math="\sin^3\theta" /> の平均 0 に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>3 次元の単位球で <InlineMath math="\Delta u = -1" />、境界で <InlineMath math="u = 0" /> の解を求めよ。また、<InlineMath math="\Delta u = -1" /> で境界値が 0 以上の関数 <InlineMath math="v" /> について <InlineMath math="v \ge u" /> であることを、最大値原理を使って示せ。</p>
                    <ExerciseSolution>
                        <p>球対称な解 <InlineMath math="u = A - r^2/6" /> をとると、<InlineMath math="\Delta(r^2) = 6" />（Proposition 8.1-1 (1) で <InlineMath math="n = 3" />）から <InlineMath math="\Delta u = -1" /> である。<InlineMath math="r = 1" /> で 0 になるように <InlineMath math="A = 1/6" /> とすると <InlineMath math="u = (1 - r^2)/6" /> である。</p>
                        <p><InlineMath math="w = u - v" /> は調和で、境界で <InlineMath math="-v \le 0" /> なので、最大値原理（Theorem 8.2-2 (2)）から <InlineMath math="w \le 0" />、すなわち <InlineMath math="v \ge u" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p>単位円板のポアソン核 <InlineMath math="P(x, y) = \frac{1 - |x|^2}{2\pi|x - y|^2}" />（<InlineMath math="|x| < 1" />、<InlineMath math="|y| = 1" />）について、<InlineMath math="\displaystyle \int_{|y|=1}P(x, y)\,dS_y = 1" /> であることを、ディリクレ問題の解の一意性を使って示せ。また <InlineMath math="x = (1/2, 0)" /> のとき、<InlineMath math="y = (1, 0)" /> と <InlineMath math="y = (-1, 0)" /> での <InlineMath math="P" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p>境界値 <InlineMath math="g = 1" /> のディリクレ問題の解は <InlineMath math="u \equiv 1" /> で、Theorem 8.5-1 と Example 8.5-4 から <InlineMath math="u(x) = \int P(x, y)\cdot 1\,dS_y" /> なので、積分は 1 である。</p>
                        <p><InlineMath math="1 - |x|^2 = 3/4" /> で、<InlineMath math="|x - y|^2" /> は <InlineMath math="y = (1, 0)" /> で <InlineMath math="1/4" />、<InlineMath math="y = (-1, 0)" /> で <InlineMath math="9/4" /> なので</p>
                        <BlockMath math="\begin{aligned} y = (1, 0) &: \ P = \frac{3/4}{2\pi\cdot 1/4} = \frac{3}{2\pi} \approx 0.477, \\ y = (-1, 0) &: \ P = \frac{3/4}{2\pi\cdot 9/4} = \frac{1}{6\pi} \approx 0.053 \end{aligned}" />
                        <p>である。近い境界点の値ほど大きな重みで寄与する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="u" /> が <InlineMath math="\mathbb{R}^n" /> 全体で調和かつ有界ならば、<InlineMath math="u" /> は定数であることを証明せよ（リウヴィルの定理）。調和関数の値は、閉包が定義域に含まれる任意の球での球体平均に等しいことを用いてよい。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（平均の差）</b> <InlineMath math="|u| \le M" /> とし、点 <InlineMath math="x" /> を固定する。<InlineMath math="R > |x|" /> とし、<InlineMath math="V_R = \omega_nR^n/n" /> を半径 <InlineMath math="R" /> の球の体積とする。球体平均の性質（Theorem 8.2-1）から</p>
                        <BlockMath math="u(x) - u(0) = \frac{1}{V_R}\Big(\int_{B_R(x)}u\,dy - \int_{B_R(0)}u\,dy\Big)" />
                        <p>である。共通部分の積分は打ち消し合うので、右辺の絶対値は <InlineMath math="M|B_R(x) \triangle B_R(0)|/V_R" /> 以下である（<InlineMath math="\triangle" /> は対称差、<InlineMath math="|\cdot|" /> は体積）。</p>
                        <p><b>Step 2（対称差の評価）</b> 三角不等式から <InlineMath math="B_{R-|x|}(0) \subset B_R(x) \cap B_R(0)" />、<InlineMath math="B_R(x) \cup B_R(0) \subset B_{R+|x|}(0)" /> なので、対称差は円環 <InlineMath math="R - |x| \le |y| \le R + |x|" /> に含まれる。よって</p>
                        <BlockMath math="|u(x) - u(0)| \le M\frac{(R + |x|)^n - (R - |x|)^n}{R^n}" />
                        <p>である。</p>
                        <p><b>Step 3（極限）</b> 右辺は <InlineMath math="M\big((1 + |x|/R)^n - (1 - |x|/R)^n\big)" /> で、<InlineMath math="R \to \infty" /> のとき 0 に収束する。よって <InlineMath math="u(x) = u(0)" /> であり、<InlineMath math="x" /> は任意なので <InlineMath math="u" /> は定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="\Omega" /> を滑らかな境界を持つ有界な開集合とし、<InlineMath math="u_1, u_2 \in C^2(\bar{\Omega})" /> がどちらも <InlineMath math="\Delta u = f" />（<InlineMath math="\Omega" />）、<InlineMath math="u = g" />（<InlineMath math="\partial\Omega" />）を満たすとする。最大値原理を使わずに、発散定理を用いて <InlineMath math="u_1 = u_2" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（差の問題）</b> <InlineMath math="w = u_1 - u_2" /> は <InlineMath math="\Omega" /> で <InlineMath math="\Delta w = 0" />、<InlineMath math="\partial\Omega" /> で <InlineMath math="w = 0" /> を満たす。</p>
                        <p><b>Step 2（エネルギー）</b> <InlineMath math="\mathrm{div}(w\nabla w) = |\nabla w|^2 + w\Delta w" /> に発散定理を使うと</p>
                        <BlockMath math="\int_\Omega|\nabla w|^2\,dx = \int_{\partial\Omega}w\frac{\partial w}{\partial\nu}\,dS - \int_\Omega w\Delta w\,dx = 0" />
                        <p>である（境界で <InlineMath math="w = 0" />、内部で <InlineMath math="\Delta w = 0" />）。</p>
                        <p><b>Step 3（結論）</b> <InlineMath math="|\nabla w|^2" /> は連続で 0 以上なので <InlineMath math="\nabla w = 0" /> であり、<InlineMath math="w" /> は <InlineMath math="\Omega" /> の各連結成分で定数である。各連結成分の境界は <InlineMath math="\partial\Omega" /> に含まれ、<InlineMath math="w" /> は <InlineMath math="\bar{\Omega}" /> で連続なので、その定数は 0 である。よって <InlineMath math="u_1 = u_2" /> である（ノイマン問題では境界で <InlineMath math="w = 0" /> が使えず、定数の不定性が残る（Theorem 8.3-1））。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="\Omega" /> を滑らかな境界を持つ有界な開集合、<InlineMath math="g" /> を <InlineMath math="\partial\Omega" /> 上の関数とし、<InlineMath math="u \in C^2(\bar{\Omega})" /> を <InlineMath math="\Delta u = 0" />、<InlineMath math="u = g" />（<InlineMath math="\partial\Omega" />）の解とする。<InlineMath math="\displaystyle E[w] = \int_\Omega|\nabla w|^2\,dx" /> とおくとき、<InlineMath math="w = g" />（<InlineMath math="\partial\Omega" />）を満たす任意の <InlineMath math="w \in C^2(\bar{\Omega})" /> について <InlineMath math="E[w] \ge E[u]" /> であり、等号は <InlineMath math="w = u" /> のときに限ることを証明せよ（ディリクレの原理）。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（分解）</b> <InlineMath math="v = w - u" /> とおくと <InlineMath math="v \in C^2(\bar{\Omega})" /> で、境界で <InlineMath math="v = 0" /> である。<InlineMath math="|\nabla w|^2 = |\nabla u|^2 + 2\nabla u\cdot\nabla v + |\nabla v|^2" /> から</p>
                        <BlockMath math="E[w] = E[u] + 2\int_\Omega\nabla u\cdot\nabla v\,dx + E[v]" />
                        <p>である。</p>
                        <p><b>Step 2（交差項）</b> <InlineMath math="\mathrm{div}(v\nabla u) = \nabla v\cdot\nabla u + v\Delta u" /> に発散定理を使うと</p>
                        <BlockMath math="\int_\Omega\nabla u\cdot\nabla v\,dx = \int_{\partial\Omega}v\frac{\partial u}{\partial\nu}\,dS - \int_\Omega v\Delta u\,dx = 0" />
                        <p>である（境界で <InlineMath math="v = 0" />、内部で <InlineMath math="\Delta u = 0" />）。</p>
                        <p><b>Step 3（結論）</b> よって <InlineMath math="E[w] = E[u] + E[v] \ge E[u]" /> である。等号が成り立てば <InlineMath math="E[v] = 0" /> で、問題 8.9 の Step 3 と同様に <InlineMath math="v = 0" />、すなわち <InlineMath math="w = u" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
