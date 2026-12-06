import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_5_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>次の行列 <InlineMath math="A" /> について、<InlineMath math="x' = Ax" /> の原点を鞍点・ノード・スパイラル・中心に分類し、安定性を述べよ。</p>
                    <p className="mt-4">(1) <InlineMath math="A = \begin{pmatrix}1&3\\1&-1\end{pmatrix}" /></p>
                    <p className="mt-4">(2) <InlineMath math="A = \begin{pmatrix}-2&1\\-1&-2\end{pmatrix}" /></p>
                    <p className="mt-4">(3) <InlineMath math="A = \begin{pmatrix}-3&1\\1&-3\end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p>トレース <InlineMath math="\tau" /> と行列式 <InlineMath math="\Delta" /> を使う（Theorem 3.1-1）。</p>
                        <p>(1) <InlineMath math="\Delta = -1 - 3 = -4 < 0" /> なので鞍点で、不安定である。</p>
                        <p>(2) <InlineMath math="\tau = -4" />、<InlineMath math="\Delta = 5" />、<InlineMath math="\tau^2 - 4\Delta = -4 < 0" /> なので安定スパイラルである。固有値は <InlineMath math="-2 \pm i" /> である。</p>
                        <p>(3) <InlineMath math="\tau = -6" />、<InlineMath math="\Delta = 8" />、<InlineMath math="\tau^2 - 4\Delta = 4 > 0" /> なので安定ノードである。固有値は <InlineMath math="-2, -4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>系 <InlineMath math="x' = x(1 - x - y)" />、<InlineMath math="y' = y(x - 1/2)" /> の平衡点をすべて求め、それぞれの線形化を分類せよ。</p>
                    <ExerciseSolution>
                        <p>平衡点は <InlineMath math="(0, 0)" />、<InlineMath math="(1, 0)" />、<InlineMath math="(1/2, 1/2)" /> である。ヤコビ行列は</p>
                        <BlockMath math="Df = \begin{pmatrix}1 - 2x - y&-x\\y&x - 1/2\end{pmatrix}" />
                        <p>である。<InlineMath math="(0, 0)" /> では <InlineMath math="\mathrm{diag}(1, -1/2)" /> で鞍点、<InlineMath math="(1, 0)" /> では <InlineMath math="\begin{pmatrix}-1&-1\\0&1/2\end{pmatrix}" /> で <InlineMath math="\Delta = -1/2 < 0" /> の鞍点である。<InlineMath math="(1/2, 1/2)" /> では</p>
                        <BlockMath math="\begin{pmatrix}-1/2&-1/2\\1/2&0\end{pmatrix}" />
                        <p>で <InlineMath math="\tau = -1/2" />、<InlineMath math="\Delta = 1/4" />、<InlineMath math="\tau^2 - 4\Delta = -3/4 < 0" /> なので安定スパイラルである（Theorem 3.1-1）。双曲型なので、Theorem 3.3-2 から元の系でも <InlineMath math="(1/2, 1/2)" /> は漸近安定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>系 <InlineMath math="x' = -x^3 + y" />、<InlineMath math="y' = -x - y^3" /> の原点での線形化を分類し、線形化だけでは安定性が決まらないことを確かめよ。次に <InlineMath math="V = x^2 + y^2" /> を使って、原点が漸近安定であることを示せ。</p>
                    <ExerciseSolution>
                        <p>線形化は <InlineMath math="\begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> で、<InlineMath math="\tau = 0" />、<InlineMath math="\Delta = 1" /> の中心である。固有値 <InlineMath math="\pm i" /> の実部が 0 なので、線形化では決まらない（§3.2 備考）。一方</p>
                        <BlockMath math="\dot{V} = 2x(-x^3 + y) + 2y(-x - y^3) = -2x^4 - 2y^4" />
                        <p>は負定値なので、<InlineMath math="V" /> は強いリャプノフ関数であり、Theorem 3.3-1 から原点は漸近安定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>系 <InlineMath math="x' = -x + y^2" />、<InlineMath math="y' = -2y + x^2" /> は平面に周期軌道を持たないことを示せ。</p>
                    <ExerciseSolution>
                        <p>右辺を <InlineMath math="f = (f_1, f_2)" /> とすると</p>
                        <BlockMath math="\mathrm{div}f = \frac{\partial f_1}{\partial x} + \frac{\partial f_2}{\partial y} = -1 - 2 = -3 < 0" />
                        <p>である。平面は単連結なので、ベンディクソンの判定法（Theorem 3.4-2 で <InlineMath math="g = 1" />）から、周期軌道は存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix}-1&1\\0&-2\end{pmatrix}" /> について、リャプノフ方程式 <InlineMath math="A^TP + PA = -I" /> を満たす対称行列 <InlineMath math="P" /> を求め、<InlineMath math="P" /> が正定値であることを確かめよ。また <InlineMath math="V = x^TPx" /> について <InlineMath math="\dot{V}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = \begin{pmatrix}p&q\\q&r\end{pmatrix}" /> とおくと</p>
                        <BlockMath math="A^TP + PA = \begin{pmatrix}-2p&p - 3q\\p - 3q&2q - 4r\end{pmatrix}" />
                        <p>である。これを <InlineMath math="-I" /> と等しくおくと <InlineMath math="p = 1/2" />、<InlineMath math="q = 1/6" />、<InlineMath math="r = 1/3" /> となり</p>
                        <BlockMath math="P = \begin{pmatrix}1/2&1/6\\1/6&1/3\end{pmatrix}" />
                        <p>を得る。<InlineMath math="p > 0" />、<InlineMath math="\det P = 1/6 - 1/36 = 5/36 > 0" /> なので正定値である。<InlineMath math="\dot{V} = x^T(A^TP + PA)x = -|x|^2" /> は負定値であり、<InlineMath math="V" /> は強いリャプノフ関数である（Theorem 3.3-2 の証明）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>系 <InlineMath math="x' = x^3 + y^2" />、<InlineMath math="y' = -y + x^2" /> の原点の線形化が双曲型でないことを確かめ、<InlineMath math="V = x" /> を使って原点が不安定であることを示せ。</p>
                    <ExerciseSolution>
                        <p>線形化は <InlineMath math="\mathrm{diag}(0, -1)" /> で、固有値 0 を持つので双曲型ではない。<InlineMath math="V = x" /> は <InlineMath math="V(0) = 0" /> で、原点の任意の近傍に <InlineMath math="V > 0" />（<InlineMath math="x > 0" />）の点がある。<InlineMath math="V > 0" /> の点では</p>
                        <BlockMath math="\dot{V} = x' = x^3 + y^2 > 0" />
                        <p>である。チェタエフの不安定性定理（Theorem 3.3-3）から、原点は不安定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>系 <InlineMath math="x' = x - y - x(x^2 + 2y^2)" />、<InlineMath math="y' = x + y - y(x^2 + 2y^2)" /> を極座標で書き、円環 <InlineMath math="K = \{1/2 \le r \le 2\}" /> に周期軌道が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="xx' + yy' = r^2 - r^2(x^2 + 2y^2)" />、<InlineMath math="xy' - yx' = x^2 + y^2" /> なので</p>
                        <BlockMath math="r' = r\big(1 - r^2(1 + \sin^2\theta)\big), \qquad \theta' = 1" />
                        <p>である。<InlineMath math="r = 1/2" /> では <InlineMath math="1 - (1 + \sin^2\theta)/4 \ge 1/2 > 0" /> なので <InlineMath math="r' > 0" />、<InlineMath math="r = 2" /> では <InlineMath math="1 - 4(1 + \sin^2\theta) < 0" /> なので <InlineMath math="r' < 0" /> である。よって解は <InlineMath math="K" /> の境界で内向きに進み、<InlineMath math="K" /> は正に不変なコンパクト集合である。<InlineMath math="\theta' = 1" /> なので <InlineMath math="K" /> に平衡点はない。ポアンカレ＝ベンディクソンの定理（Theorem 3.4-1）から、<InlineMath math="K" /> に周期軌道が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="F: \mathbb{R}^n \to \mathbb{R}" /> を <InlineMath math="C^2" /> 級とし、勾配系 <InlineMath math="x' = -\nabla F(x)" /> を考える。次を証明せよ。</p>
                    <p className="mt-4">(1) この系は周期軌道を持たない。</p>
                    <p className="mt-4">(2) <InlineMath math="x^*" /> が <InlineMath math="F" /> の狭義の極小点で、ある近傍で <InlineMath math="\nabla F" /> の零点が <InlineMath math="x^*" /> だけならば、<InlineMath math="x^*" /> は漸近安定である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（F の変化率）</b> 解に沿って</p>
                        <BlockMath math="\frac{d}{dt}F(x(t)) = \nabla F\cdot x' = -|\nabla F(x(t))|^2 \le 0" />
                        <p>である。</p>
                        <p><b>Step 2（(1) の証明）</b> 周期 <InlineMath math="T" /> の周期解があるとすると、<InlineMath math="F(x(T)) = F(x(0))" /> から <InlineMath math="\displaystyle \int_0^T|\nabla F(x(t))|^2\,dt = 0" /> である。被積分関数は連続で 0 以上なので恒等的に 0 であり、<InlineMath math="x' = -\nabla F(x) = 0" /> となる。すると <InlineMath math="x" /> は定数で平衡点であり、周期軌道の定義に反する。</p>
                        <p><b>Step 3（(2) の証明）</b> 近傍 <InlineMath math="U" /> を、<InlineMath math="U" /> 上で <InlineMath math="F(x) > F(x^*)" />（<InlineMath math="x \neq x^*" />）かつ <InlineMath math="\nabla F(x) \neq 0" />（<InlineMath math="x \neq x^*" />）となるようにとる。<InlineMath math="V = F - F(x^*)" /> は <InlineMath math="U" /> で正定値で、<InlineMath math="\dot{V} = -|\nabla F|^2" /> は負定値である。Theorem 3.3-1 から <InlineMath math="x^*" /> は漸近安定である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="k > 0" /> とし、<InlineMath math="g" /> を <InlineMath math="C^1" /> 級で <InlineMath math="x \neq 0" /> のとき <InlineMath math="xg(x) > 0" />、かつ <InlineMath math="\displaystyle G(x) = \int_0^xg(s)\,ds" /> が <InlineMath math="|x| \to \infty" /> で <InlineMath math="\infty" /> に発散するものとする。系 <InlineMath math="x' = y" />、<InlineMath math="y' = -g(x) - ky" /> の原点が大域的に漸近安定である（安定であり、すべての解が原点に収束する）ことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（リャプノフ関数）</b> <InlineMath math="V = G(x) + y^2/2" /> とおく。<InlineMath math="xg(x) > 0" /> から <InlineMath math="x \neq 0" /> で <InlineMath math="G(x) > 0" /> なので、<InlineMath math="V" /> は正定値である。</p>
                        <BlockMath math="\dot{V} = g(x)y + y(-g(x) - ky) = -ky^2 \le 0" />
                        <p>なので、Theorem 3.3-1 から原点は安定である。</p>
                        <p><b>Step 2（コンパクトな不変集合）</b> 任意の初期値 <InlineMath math="(x_0, y_0)" /> に対し <InlineMath math="c = V(x_0, y_0)" />、<InlineMath math="K = \{V \le c\}" /> とおく。<InlineMath math="K" /> は閉集合で、<InlineMath math="G \to \infty" />、<InlineMath math="G \ge 0" /> から有界なので、コンパクトである。<InlineMath math="\dot{V} \le 0" /> から <InlineMath math="K" /> は正に不変である。</p>
                        <p><b>Step 3（ラサールの不変原理）</b> <InlineMath math="E = \{\dot{V} = 0\} \cap K = \{y = 0\} \cap K" /> である。<InlineMath math="E" /> に留まる解では <InlineMath math="y \equiv 0" /> なので <InlineMath math="y' = -g(x) = 0" />、すなわち <InlineMath math="x = 0" /> である。よって <InlineMath math="E" /> に含まれる最大の不変集合は <InlineMath math="\{0\}" /> であり、Theorem 3.5-1 から解は原点に収束する。初期値は任意なので、原点は大域的に漸近安定である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="a, b, c, d > 0" /> とし、捕食者-被食者系（ロトカ＝ヴォルテラ方程式）<InlineMath math="x' = x(a - by)" />、<InlineMath math="y' = y(-c + dx)" /> を <InlineMath math="x, y > 0" /> で考える。<InlineMath math="H(x, y) = dx - c\ln x + by - a\ln y" /> は解に沿って一定であることを示し、平衡点 <InlineMath math="(c/d, a/b)" /> は安定だが漸近安定でないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（保存量）</b> 解に沿って</p>
                        <BlockMath math="\begin{aligned} \dot{H} &= \Big(d - \frac{c}{x}\Big)x(a - by) + \Big(b - \frac{a}{y}\Big)y(-c + dx) \\ &= (dx - c)(a - by) + (by - a)(dx - c) = 0 \end{aligned}" />
                        <p>である。</p>
                        <p><b>Step 2（狭義の最小）</b> <InlineMath math="h_1(x) = dx - c\ln x" /> は <InlineMath math="h_1'' = c/x^2 > 0" /> で狭義凸、<InlineMath math="h_1'(c/d) = 0" /> なので <InlineMath math="x = c/d" /> で狭義の最小をとる。<InlineMath math="h_2(y) = by - a\ln y" /> も同様に <InlineMath math="y = a/b" /> で狭義の最小をとる。よって <InlineMath math="V = H - H(c/d, a/b)" /> は平衡点 <InlineMath math="p^*" /> で正定値であり、<InlineMath math="\dot{V} = 0" /> である。Theorem 3.3-1 から <InlineMath math="p^*" /> は安定である。</p>
                        <p><b>Step 3（漸近安定でない）</b> <InlineMath math="p^*" /> にいくら近くても <InlineMath math="p_0 \neq p^*" /> なら <InlineMath math="V(p_0) > 0" /> である。<InlineMath math="V" /> は解に沿って一定なので、<InlineMath math="V(p(t)) = V(p_0) > 0" /> である。もし <InlineMath math="p(t) \to p^*" /> なら、<InlineMath math="V" /> の連続性から <InlineMath math="V(p(t)) \to 0" /> となり矛盾する。よって <InlineMath math="p^*" /> の近くの解は <InlineMath math="p^*" /> に収束せず、<InlineMath math="p^*" /> は漸近安定でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
