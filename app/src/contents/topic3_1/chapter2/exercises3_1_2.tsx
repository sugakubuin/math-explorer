import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_1_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>曲線座標系 <InlineMath math="\mathbf{r}(u_1, u_2, u_3)" /> のラメ係数と、直交曲線座標系の定義を述べよ。また、右手系の直交曲線座標系における体積要素をラメ係数で表せ。</p>
                    <ExerciseSolution>
                        <p>自然基底 <InlineMath math="\partial\mathbf{r}/\partial u_i" /> の大きさ <InlineMath math="h_i = |\partial\mathbf{r}/\partial u_i|" /> をラメ係数という（Definition 2.1-2）。自然基底が各点で互いに直交する、すなわち <InlineMath math="i \neq j" /> で <InlineMath math="(\partial\mathbf{r}/\partial u_i) \cdot (\partial\mathbf{r}/\partial u_j) = 0" /> となる曲線座標系を直交曲線座標系という（Definition 2.1-3）。</p>
                        <p className="mt-2">右手系の直交曲線座標系では、ヤコビ行列式は <InlineMath math="h_1 h_2 h_3" /> に等しく、体積要素は</p>
                        <BlockMath math="dV = h_1 h_2 h_3\,du_1\,du_2\,du_3" />
                        <p className="mt-2">である（Proposition 2.1-1）。例えば球座標では <InlineMath math="h_r h_\phi h_\theta = r^2\sin\phi" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>点 <InlineMath math="(-1, 1, \sqrt{6})" /> の円柱座標 <InlineMath math="(r, \theta, z)" /> と球座標 <InlineMath math="(r, \phi, \theta)" /> を求めよ。ただし <InlineMath math="0 < \theta < 2\pi" />、<InlineMath math="0 < \phi < \pi" /> とし、球座標では <InlineMath math="\phi" /> を天頂角、<InlineMath math="\theta" /> を方位角とする。</p>
                    <ExerciseSolution>
                        <p>円柱座標（Definition 2.2-1）：<InlineMath math="r = \sqrt{(-1)^2 + 1^2} = \sqrt{2}" /> であり、<InlineMath math="\cos\theta = -1/\sqrt{2}" />、<InlineMath math="\sin\theta = 1/\sqrt{2}" /> より <InlineMath math="\theta = 3\pi/4" /> である。よって <InlineMath math="(r, \theta, z) = (\sqrt{2}, 3\pi/4, \sqrt{6})" /> である。</p>
                        <p className="mt-2">球座標（Definition 2.3-1）：<InlineMath math="r = \sqrt{1 + 1 + 6} = 2\sqrt{2}" /> であり、<InlineMath math="\cos\phi = z/r = \sqrt{6}/(2\sqrt{2}) = \sqrt{3}/2" /> より <InlineMath math="\phi = \pi/6" /> である。方位角は円柱座標と同じ <InlineMath math="\theta = 3\pi/4" /> である。よって <InlineMath math="(r, \phi, \theta) = (2\sqrt{2}, \pi/6, 3\pi/4)" /> である。</p>
                        <p className="mt-2">検算すると <InlineMath math="r\sin\phi\cos\theta = 2\sqrt{2} \cdot (1/2) \cdot (-1/\sqrt{2}) = -1" />、<InlineMath math="r\sin\phi\sin\theta = 1" />、<InlineMath math="r\cos\phi = 2\sqrt{2} \cdot \sqrt{3}/2 = \sqrt{6}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>球座標 <InlineMath math="(r, \phi, \theta)" /> における勾配の公式を述べよ。また、それを用いて <InlineMath math="f = r^2\cos\phi" /> の勾配を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C^1" /> 級スカラー場 <InlineMath math="f" /> について</p>
                        <BlockMath math="\nabla f = \frac{\partial f}{\partial r}\hat{\mathbf{e}}_r + \frac{1}{r}\frac{\partial f}{\partial\phi}\hat{\mathbf{e}}_\phi + \frac{1}{r\sin\phi}\frac{\partial f}{\partial\theta}\hat{\mathbf{e}}_\theta" />
                        <p className="mt-2">である（Proposition 2.3-2）。</p>
                        <p className="mt-2"><InlineMath math="f = r^2\cos\phi" /> では <InlineMath math="\partial f/\partial r = 2r\cos\phi" />、<InlineMath math="\partial f/\partial\phi = -r^2\sin\phi" />、<InlineMath math="\partial f/\partial\theta = 0" /> なので</p>
                        <BlockMath math="\nabla f = 2r\cos\phi\,\hat{\mathbf{e}}_r - r\sin\phi\,\hat{\mathbf{e}}_\phi" />
                        <p className="mt-2">である。<InlineMath math="f = r \cdot r\cos\phi = rz" /> であり、<InlineMath math="\hat{\mathbf{e}}_z = \cos\phi\,\hat{\mathbf{e}}_r - \sin\phi\,\hat{\mathbf{e}}_\phi" /> を用いると、これは <InlineMath math="z\,\hat{\mathbf{e}}_r + r\,\hat{\mathbf{e}}_z = z\nabla r + r\nabla z" /> と書け、積の微分公式（Proposition 1.4-3 (1)）の結果と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>円柱座標で <InlineMath math="\mathbf{F} = r^2\hat{\mathbf{e}}_\theta" /> と表されるベクトル場の発散と回転を、円柱座標の公式を用いて求めよ。また、<InlineMath math="\mathbf{F}" /> を直交座標で表して回転を直接計算し、結果が一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F_r = F_z = 0" />、<InlineMath math="F_\theta = r^2" /> である。Proposition 2.2-3 より</p>
                        <BlockMath math="\mathrm{div}\,\mathbf{F} = \frac{1}{r}\frac{\partial F_\theta}{\partial\theta} = 0" />
                        <p className="mt-2">である。Proposition 2.2-4 より、<InlineMath math="\hat{\mathbf{e}}_r" /> 成分は <InlineMath math="-\partial F_\theta/\partial z = 0" />、<InlineMath math="\hat{\mathbf{e}}_\theta" /> 成分は <InlineMath math="0" />、<InlineMath math="\hat{\mathbf{e}}_z" /> 成分は</p>
                        <BlockMath math="\frac{1}{r}\frac{\partial(rF_\theta)}{\partial r} = \frac{1}{r}\frac{\partial(r^3)}{\partial r} = 3r" />
                        <p className="mt-2">なので、<InlineMath math="\mathrm{rot}\,\mathbf{F} = 3r\,\hat{\mathbf{e}}_z" /> である。</p>
                        <p className="mt-2">直交座標では <InlineMath math="\hat{\mathbf{e}}_\theta = (-y/r, x/r, 0)" /> なので <InlineMath math="\mathbf{F} = r(-y, x, 0)" />、<InlineMath math="r = \sqrt{x^2 + y^2}" /> である。<InlineMath math="\partial r/\partial x = x/r" /> より、回転の第3成分は</p>
                        <BlockMath math="\frac{\partial(xr)}{\partial x} - \frac{\partial(-yr)}{\partial y} = r + \frac{x^2}{r} + r + \frac{y^2}{r} = 3r" />
                        <p className="mt-2">であり、第1・第2成分は <InlineMath math="z" /> による微分だけを含むので <InlineMath math="0" /> である。両者は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>球座標のラプラシアンの公式を用いて <InlineMath math="\Delta(r^2\cos\phi)" /> を求め、直交座標で <InlineMath math="r^2\cos\phi = z\sqrt{x^2 + y^2 + z^2}" /> として計算した結果と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = r^2\cos\phi" /> とする。Proposition 2.3-5 の各項は</p>
                        <BlockMath math="\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2 \cdot 2r\cos\phi\right) = \frac{6r^2\cos\phi}{r^2} = 6\cos\phi" />
                        <BlockMath math="\begin{aligned} \frac{1}{r^2\sin\phi}\frac{\partial}{\partial\phi}\left(\sin\phi \cdot (-r^2\sin\phi)\right) &= \frac{-2r^2\sin\phi\cos\phi}{r^2\sin\phi} \\ &= -2\cos\phi \end{aligned}" />
                        <p className="mt-2">であり、第3項は <InlineMath math="0" /> である。よって <InlineMath math="\Delta f = 4\cos\phi = 4z/r" /> である。</p>
                        <p className="mt-2">直交座標では、<InlineMath math="f = zr" /> に対して積の微分公式を2回使う。<InlineMath math="\nabla(zr) = r\nabla z + z\nabla r" /> なので（Proposition 1.4-3 (1)）、Proposition 1.4-3 (2) より</p>
                        <BlockMath math="\begin{aligned} \Delta(zr) &= \mathrm{div}(r\nabla z) + \mathrm{div}(z\nabla r) \\ &= (r\Delta z + \nabla r \cdot \nabla z) + (z\Delta r + \nabla z \cdot \nabla r) \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="\Delta z = 0" />、<InlineMath math="\Delta r = 2/r" />（Example 1.4-6 (2)）、<InlineMath math="\nabla r \cdot \nabla z = (\mathbf{r}/r) \cdot \mathbf{e}_3 = z/r" /> なので、<InlineMath math="\Delta(zr) = 2z/r + 2z/r = 4z/r" /> となり一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 上で <InlineMath math="r" /> だけに依存する <InlineMath math="C^2" /> 級関数 <InlineMath math="f = f(r)" /> のうち、<InlineMath math="\Delta f = 1" /> をみたすものをすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>Example 2.3-6 より、<InlineMath math="f = f(r)" /> のラプラシアンは</p>
                        <BlockMath math="\Delta f = \frac{1}{r^2}(r^2 f')'" />
                        <p className="mt-2">である。<InlineMath math="\Delta f = 1" /> は <InlineMath math="(r^2 f')' = r^2" /> と同値である。<InlineMath math="r > 0" /> の区間上で積分すると、定数 <InlineMath math="A" /> を用いて <InlineMath math="r^2 f' = r^3/3 - A" /> となるので、<InlineMath math="f' = r/3 - A/r^2" /> である。もう一度積分して</p>
                        <BlockMath math="f = \frac{r^2}{6} + \frac{A}{r} + B" />
                        <p className="mt-2">を得る（<InlineMath math="A, B" /> は定数）。逆にこの形の関数は <InlineMath math="(r^2 f')' = (r^3/3 - A)' = r^2" /> をみたすので、求める関数はこの形のものに限る。<InlineMath math="r^2/6" /> は1つの特殊解であり、これに球対称な調和関数 <InlineMath math="A/r + B" /> を加えたものが一般解になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="u > 0" />、<InlineMath math="0 < v < \pi" />、<InlineMath math="z \in \mathbb{R}" /> に対して <InlineMath math="x = \cosh u\cos v" />、<InlineMath math="y = \sinh u\sin v" />、<InlineMath math="z = z" /> と定める座標系（楕円柱座標）について、次を示せ。</p>
                    <p className="mt-2">(1) 直交曲線座標系であり、ラメ係数は <InlineMath math="h_u = h_v = \sqrt{\sinh^2 u + \sin^2 v}" />、<InlineMath math="h_z = 1" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="C^2" /> 級関数 <InlineMath math="f" /> のラプラシアンは <InlineMath math="\Delta f = (f_{uu} + f_{vv})/(\sinh^2 u + \sin^2 v) + f_{zz}" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) 自然基底は</p>
                        <BlockMath math="\begin{aligned} \frac{\partial\mathbf{r}}{\partial u} &= (\sinh u\cos v, \cosh u\sin v, 0), \\ \frac{\partial\mathbf{r}}{\partial v} &= (-\cosh u\sin v, \sinh u\cos v, 0), \\ \frac{\partial\mathbf{r}}{\partial z} &= (0, 0, 1) \end{aligned}" />
                        <p className="mt-2">である。最初の2つの内積は <InlineMath math="-\sinh u\cosh u\sin v\cos v + \cosh u\sinh u\sin v\cos v = 0" /> であり、<InlineMath math="\partial\mathbf{r}/\partial z" /> は他の2つと直交するので、直交系である（Definition 2.1-3）。<InlineMath math="\cosh^2 u = 1 + \sinh^2 u" /> より</p>
                        <BlockMath math="\left|\frac{\partial\mathbf{r}}{\partial u}\right|^2 = \sinh^2 u\cos^2 v + (1 + \sinh^2 u)\sin^2 v = \sinh^2 u + \sin^2 v" />
                        <p className="mt-2">であり、<InlineMath math="|\partial\mathbf{r}/\partial v|^2" /> も同じ値になる。<InlineMath math="u > 0" /> より <InlineMath math="\sinh u > 0" /> なので、これは正である（Definition 2.1-2）。</p>
                        <p className="mt-4">(2) <InlineMath math="s = \sinh^2 u + \sin^2 v" /> とおくと <InlineMath math="h_u = h_v = \sqrt{s}" />、<InlineMath math="h_z = 1" />、<InlineMath math="h_u h_v h_z = s" /> である。Theorem 2.4-1 (3) で <InlineMath math="h_v h_z/h_u = 1" />、<InlineMath math="h_z h_u/h_v = 1" />、<InlineMath math="h_u h_v/h_z = s" /> なので</p>
                        <BlockMath math="\begin{aligned} \Delta f &= \frac{1}{s}\left[\frac{\partial^2 f}{\partial u^2} + \frac{\partial^2 f}{\partial v^2} + \frac{\partial}{\partial z}\left(s\frac{\partial f}{\partial z}\right)\right] \\ &= \frac{f_{uu} + f_{vv}}{\sinh^2 u + \sin^2 v} + f_{zz} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="s" /> は <InlineMath math="z" /> によらないので、最後の項で <InlineMath math="s" /> を微分の外に出した。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="(u_1, u_2, u_3)" /> を右手系の直交曲線座標系とし、座標変換は <InlineMath math="C^2" /> 級とする。座標関数 <InlineMath math="u_1" /> のラプラシアンが</p>
                    <BlockMath math="\Delta u_1 = \frac{1}{h_1 h_2 h_3}\frac{\partial}{\partial u_1}\left(\frac{h_2 h_3}{h_1}\right)" />
                    <p className="mt-2">で与えられることを示せ。さらに、球座標の <InlineMath math="r" /> に適用して <InlineMath math="\Delta r = 2/r" /> を導け。</p>
                    <ExerciseSolution>
                        <p>Theorem 2.4-1 (3) を <InlineMath math="f = u_1" /> に適用する。座標変換が <InlineMath math="C^2" /> 級なので逆関数定理より <InlineMath math="u_1" /> は <InlineMath math="C^2" /> 級であり、<InlineMath math="\partial u_1/\partial u_1 = 1" />、<InlineMath math="\partial u_1/\partial u_2 = \partial u_1/\partial u_3 = 0" /> なので、括弧の中の第2・第3項は <InlineMath math="0" /> になり</p>
                        <BlockMath math="\Delta u_1 = \frac{1}{h_1 h_2 h_3}\frac{\partial}{\partial u_1}\left(\frac{h_2 h_3}{h_1} \cdot 1\right)" />
                        <p className="mt-2">を得る。</p>
                        <p className="mt-2">球座標 <InlineMath math="(u_1, u_2, u_3) = (r, \phi, \theta)" /> では <InlineMath math="h_1 = 1" />、<InlineMath math="h_2 = r" />、<InlineMath math="h_3 = r\sin\phi" /> である（Proposition 2.3-1）。<InlineMath math="h_2 h_3/h_1 = r^2\sin\phi" /> なので</p>
                        <BlockMath math="\Delta r = \frac{1}{r^2\sin\phi}\frac{\partial}{\partial r}(r^2\sin\phi) = \frac{2r\sin\phi}{r^2\sin\phi} = \frac{2}{r}" />
                        <p className="mt-2">である。これは Example 1.4-6 (2) で直交座標から求めた値に一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="g" /> を区間 <InlineMath math="(0, \infty)" /> 上の <InlineMath math="C^2" /> 級関数とし、<InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 上で <InlineMath math="f(\mathbf{x}) = g(r)" />（<InlineMath math="r = |\mathbf{x}|" />）とおく。球座標の公式を使わずに、Chapter 1 の積の微分公式だけを用いて</p>
                    <BlockMath math="\nabla f = g'(r)\frac{\mathbf{r}}{r}, \quad \Delta f = g''(r) + \frac{2}{r}g'(r)" />
                    <p className="mt-2">を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{r} \neq \mathbf{0}" /> で <InlineMath math="\nabla r = \mathbf{r}/r" /> である（Example 1.4-4）。連鎖律より <InlineMath math="\nabla f = g'(r)\nabla r = g'(r)\,\mathbf{r}/r" /> である。</p>
                        <p className="mt-2">次に <InlineMath math="h(r) = g'(r)/r" /> とおくと <InlineMath math="\nabla f = h(r)\,\mathbf{r}" /> であり、<InlineMath math="h" /> は <InlineMath math="C^1" /> 級である。Proposition 1.4-3 (2) と <InlineMath math="\mathrm{div}\,\mathbf{r} = 3" /> より</p>
                        <BlockMath math="\begin{aligned} \Delta f &= \mathrm{div}(h(r)\mathbf{r}) \\ &= h(r)\,\mathrm{div}\,\mathbf{r} + \nabla h(r) \cdot \mathbf{r} \\ &= 3h(r) + h'(r)\frac{\mathbf{r}}{r} \cdot \mathbf{r} \\ &= 3h(r) + r\,h'(r) \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="h' = g''/r - g'/r^2" /> なので <InlineMath math="r\,h'(r) = g'' - g'/r" /> であり</p>
                        <BlockMath math="\Delta f = \frac{3g'}{r} + g'' - \frac{g'}{r} = g'' + \frac{2}{r}g'" />
                        <p className="mt-2">を得る。これは Example 2.3-6 で球座標のラプラシアンから得た式と一致する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="n" /> を正の整数とする。<InlineMath math="z" /> 軸の外（<InlineMath math="r > 0" />）で円柱座標を用いて定めた関数</p>
                    <BlockMath math="r^n\cos n\theta, \quad r^n\sin n\theta, \quad r^{-n}\cos n\theta, \quad r^{-n}\sin n\theta" />
                    <p className="mt-2">はいずれも調和関数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m = \pm n" /> とし、<InlineMath math="f = r^m\cos n\theta" /> を考える。<InlineMath math="f" /> は <InlineMath math="z" /> によらないので、Proposition 2.2-5 の第3項は <InlineMath math="0" /> である。第1項は</p>
                        <BlockMath math="\frac{1}{r}\frac{\partial}{\partial r}\left(r \cdot m r^{m-1}\cos n\theta\right) = \frac{1}{r} \cdot m^2 r^{m-1}\cos n\theta = m^2 r^{m-2}\cos n\theta" />
                        <p className="mt-2">であり、第2項は</p>
                        <BlockMath math="\frac{1}{r^2}\frac{\partial^2}{\partial\theta^2}\left(r^m\cos n\theta\right) = -n^2 r^{m-2}\cos n\theta" />
                        <p className="mt-2">である。<InlineMath math="m^2 = n^2" /> なので和は <InlineMath math="0" /> であり、<InlineMath math="\Delta f = 0" /> である。<InlineMath math="\sin n\theta" /> の場合も、<InlineMath math="\theta" /> で2回微分すると <InlineMath math="-n^2" /> 倍になるので同じ計算が成り立つ。</p>
                        <p className="mt-2"><InlineMath math="\theta" /> は <InlineMath math="z" /> 軸の外で局所的にしか連続に定まらないが、<InlineMath math="\cos n\theta" />、<InlineMath math="\sin n\theta" /> は <InlineMath math="\theta" /> を <InlineMath math="2\pi" /> ずらしても変わらないので、これらの関数は <InlineMath math="z" /> 軸の外全体で <InlineMath math="C^\infty" /> 級の関数として定まる。よって調和関数である。<InlineMath math="n = 2" /> の <InlineMath math="r^2\cos 2\theta = x^2 - y^2" /> は Example 2.2-6 (1) の場合である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
