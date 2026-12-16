import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_1_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>向きつき曲面 <InlineMath math="S" /> の境界 <InlineMath math="\partial S" /> の正の向きについて説明し、ストークスの定理を述べよ。（Definition 7.1-1、Theorem 7.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S" /> が <InlineMath math="D" /> 上のパラメータ表示 <InlineMath math="\mathbf{r}(u, v)" /> をもち、<InlineMath math="\mathbf{n} = \mathbf{N}/|\mathbf{N}|" /> で向きづけられているとき、パラメータ領域の境界 <InlineMath math="\partial D" /> を正の向き（<InlineMath math="D" /> を左手に見る向き）にたどる曲線を <InlineMath math="\mathbf{r}" /> で写したものが <InlineMath math="\partial S" /> の正の向きである。逆向きに2回たどられる部分や1点に退化する部分は除く。これは、法線 <InlineMath math="\mathbf{n}" /> の向きに右ねじが進むように回す向きである（Definition 7.1-1）。</p>
                        <p className="mt-2">ストークスの定理：<InlineMath math="\mathbf{r}" /> が <InlineMath math="C^2" /> 級の正則曲面で <InlineMath math="D" /> にグリーンの定理が成り立ち、<InlineMath math="\mathbf{F}" /> が <InlineMath math="S" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場ならば</p>
                        <BlockMath math="\oint_{\partial S} \mathbf{F} \cdot d\mathbf{r} = \iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S}" />
                        <p className="mt-2">が成り立つ（Theorem 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>渦なし場と湧き出しなし場の定義を述べよ。また、<InlineMath math="\mathbf{F} = (yz, xz, xy)" /> と <InlineMath math="\mathbf{G} = (y, z, x)" /> のそれぞれが、渦なし場か、湧き出しなし場かを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{F}" /> で <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> となるものを渦なし場、<InlineMath math="\mathrm{div}\,\mathbf{F} = 0" /> となるものを湧き出しなし場という（Definition 7.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{F} = (yz, xz, xy)" />：Example 1.3-1 (1) より <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> なので渦なし場である。<InlineMath math="\mathrm{div}\,\mathbf{F} = 0 + 0 + 0 = 0" /> なので湧き出しなし場でもある。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{G} = (y, z, x)" />：<InlineMath math="\mathrm{div}\,\mathbf{G} = 0" /> なので湧き出しなし場である。<InlineMath math="\mathrm{rot}\,\mathbf{G} = (0 - 1,\ 0 - 1,\ 0 - 1) = (-1, -1, -1) \neq \mathbf{0}" /> なので渦なし場ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="\mathbf{F} = (z, x, y)" /> の、<InlineMath math="xy" /> 平面上の単位円を上から見て反時計回りにたどる循環を、ストークスの定理を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>単位円を境界とする曲面として、<InlineMath math="xy" /> 平面上の単位円板を上向き（<InlineMath math="\mathbf{n} = \mathbf{e}_3" />）に向きづけたものをとる。<InlineMath math="\mathbf{r}(u, v) = (u, v, 0)" /> と表すと境界の正の向きは反時計回りである（Definition 7.1-1）。</p>
                        <BlockMath math="\begin{aligned} \mathrm{rot}\,\mathbf{F} &= \left(\frac{\partial y}{\partial y} - \frac{\partial x}{\partial z},\ \frac{\partial z}{\partial z} - \frac{\partial y}{\partial x},\ \frac{\partial x}{\partial x} - \frac{\partial z}{\partial y}\right) \\ &= (1, 1, 1) \end{aligned}" />
                        <p className="mt-2">なので <InlineMath math="\mathrm{rot}\,\mathbf{F} \cdot \mathbf{n} = 1" /> であり、Theorem 7.1-1 より循環は円板の面積 <InlineMath math="\pi" /> である。</p>
                        <p className="mt-2">直接計算でも、<InlineMath math="(\cos t, \sin t, 0)" /> に沿って <InlineMath math="\mathbf{F} = (0, \cos t, \sin t)" />、<InlineMath math="\mathbf{r}' = (-\sin t, \cos t, 0)" /> なので被積分関数は <InlineMath math="\cos^2 t" /> であり、積分は <InlineMath math="\pi" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\mathbf{F} = (y, -x, 0)" /> と、外向き（上向き）に向きづけた単位上半球面 <InlineMath math="S" /> について、ストークスの定理の両辺をそれぞれ計算し、一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>左辺：Example 7.1-1 より、<InlineMath math="\partial S" /> は赤道を上から見て反時計回りにたどる曲線である。<InlineMath math="(\cos t, \sin t, 0)" /> に沿って <InlineMath math="\mathbf{F} = (\sin t, -\cos t, 0)" />、<InlineMath math="\mathbf{r}' = (-\sin t, \cos t, 0)" /> なので、被積分関数は <InlineMath math="-\sin^2 t - \cos^2 t = -1" /> であり、循環は <InlineMath math="-2\pi" /> である。</p>
                        <p className="mt-2">右辺：<InlineMath math="\mathrm{rot}\,\mathbf{F} = (0, 0, -1 - 1) = (0, 0, -2)" /> である。単位球面の外向き単位法線は <InlineMath math="\mathbf{n} = \mathbf{r}" /> なので <InlineMath math="\mathrm{rot}\,\mathbf{F} \cdot \mathbf{n} = -2z" /> であり、Example 5.3-2（<InlineMath math="R = 1" />）より</p>
                        <BlockMath math="\iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} = -2\iint_S z\,dS = -2\pi" />
                        <p className="mt-2">である。両辺は一致する（Theorem 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\mathbf{F} = (z - y^3,\ x^3,\ e^{xyz})" /> とし、<InlineMath math="S" /> を外向き（上向き）に向きづけた単位上半球面とする。曲面を取り替えることにより、<InlineMath math="\displaystyle \iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{F}" /> は <InlineMath math="\mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級ベクトル場である。<InlineMath math="S" /> の正の向きの境界は、赤道を上から見て反時計回りにたどる曲線である（Example 7.1-1）。<InlineMath math="xy" /> 平面上の単位円板 <InlineMath math="S'" /> を上向きに向きづけたものも、同じ向きの同じ境界をもつ。よって Proposition 7.1-1 より、<InlineMath math="S" /> と <InlineMath math="S'" /> を通る回転の流束は等しい。</p>
                        <p className="mt-2"><InlineMath math="S'" /> 上では <InlineMath math="\mathbf{n} = \mathbf{e}_3" /> なので、回転の第3成分だけが必要である。</p>
                        <BlockMath math="(\mathrm{rot}\,\mathbf{F})_3 = \frac{\partial(x^3)}{\partial x} - \frac{\partial(z - y^3)}{\partial y} = 3x^2 + 3y^2" />
                        <p className="mt-2">なので、極座標で</p>
                        <BlockMath math="\begin{aligned} \iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} &= \iint_{S'} 3(x^2 + y^2)\,dS \\ &= 3\int_0^{2\pi}\int_0^1 \rho^3\,d\rho\,d\theta = \frac{3\pi}{2} \end{aligned}" />
                        <p className="mt-2">である。半球面上で直接計算すると <InlineMath math="e^{xyz}" /> を含む項が現れて手間がかかるが、取り替えによってそれを避けられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>一様な磁場 <InlineMath math="\mathbf{B}(t) = (0, 0, B_0 t)" />（<InlineMath math="B_0" /> は定数）の中で、<InlineMath math="xy" /> 平面上の正方形 <InlineMath math="[0, L] \times [0, L]" /> の周に沿った回路（上から見て反時計回り）の起電力を、磁束の時間変化から求めよ。また、電場 <InlineMath math="\mathbf{E} = -(B_0/2)(-y, x, 0)" /> がファラデーの法則 <InlineMath math="\mathrm{rot}\,\mathbf{E} = -\partial\mathbf{B}/\partial t" /> をみたすことを確かめ、回路に沿った <InlineMath math="\mathbf{E}" /> の循環が起電力に一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>回路が囲む正方形を上向きに向きづけると、磁束は <InlineMath math="\Phi(t) = B_0 t \cdot L^2" /> である。Theorem 7.3-2 より起電力は</p>
                        <BlockMath math="\mathcal{E} = -\frac{d\Phi}{dt} = -B_0 L^2" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{E} = (B_0 y/2,\ -B_0 x/2,\ 0)" /> の回転は <InlineMath math="(0, 0, -B_0/2 - B_0/2) = (0, 0, -B_0)" /> であり、<InlineMath math="\partial\mathbf{B}/\partial t = (0, 0, B_0)" /> なので、<InlineMath math="\mathrm{rot}\,\mathbf{E} = -\partial\mathbf{B}/\partial t" /> が成り立つ。</p>
                        <p className="mt-2"><InlineMath math="\mathbf{E}" /> の循環は、<InlineMath math="(-y, x)" /> の循環の <InlineMath math="-B_0/2" /> 倍である。<InlineMath math="(-y, x)" /> の反時計回りの循環は、グリーンの定理（Proposition 4.4-1）より回転の <InlineMath math="z" /> 成分 <InlineMath math="2" /> と面積 <InlineMath math="L^2" /> の積 <InlineMath math="2L^2" /> に等しい。よって <InlineMath math="\mathbf{E}" /> の循環は <InlineMath math="-(B_0/2) \cdot 2L^2 = -B_0 L^2" /> であり、起電力に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="\mathbf{G} = (y, z, x)" /> のベクトルポテンシャルを、公式 <InlineMath math="\displaystyle \mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{G}(t\mathbf{x}) \times \mathbf{x}\,dt" /> を用いて求め、<InlineMath math="\mathrm{rot}\,\mathbf{A} = \mathbf{G}" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{div}\,\mathbf{G} = 0" /> であり、<InlineMath math="\mathbb{R}^3" /> は原点に関して星形なので、Theorem 7.4-1 が適用できる。<InlineMath math="\mathbf{G}(t\mathbf{x}) = t(y, z, x)" /> であり</p>
                        <BlockMath math="\begin{aligned} &(y, z, x) \times (x, y, z) \\ &\quad = (z \cdot z - x \cdot y,\ x \cdot x - y \cdot z,\ y \cdot y - z \cdot x) \\ &\quad = (z^2 - xy,\ x^2 - yz,\ y^2 - zx) \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="\displaystyle \int_0^1 t \cdot t\,dt = 1/3" /> なので</p>
                        <BlockMath math="\mathbf{A} = \frac{1}{3}(z^2 - xy,\ x^2 - yz,\ y^2 - zx)" />
                        <p className="mt-2">である。回転を計算すると</p>
                        <BlockMath math="\begin{aligned} \mathrm{rot}\,\mathbf{A} &= \frac{1}{3}\big(2y - (-y),\ 2z - (-z),\ 2x - (-x)\big) \\ &= (y, z, x) \end{aligned}" />
                        <p className="mt-2">となり、<InlineMath math="\mathbf{G}" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>(1) <InlineMath math="V" /> を標準領域、<InlineMath math="\mathbf{F}" /> を <InlineMath math="V" /> を含む開集合上の <InlineMath math="C^2" /> 級ベクトル場とするとき、<InlineMath math="\displaystyle \iint_{\partial V} \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} = 0" /> を示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="\mathbf{F}" /> が単位球面を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場であるとき、単位球面を外向きに通る <InlineMath math="\mathrm{rot}\,\mathbf{F}" /> の流束は <InlineMath math="0" /> であることを、ストークスの定理を用いて示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\mathrm{rot}\,\mathbf{F}" /> は <InlineMath math="C^1" /> 級なので発散定理（Theorem 6.1-1）が適用でき、Theorem 1.4-1 (2) より</p>
                        <BlockMath math="\iint_{\partial V} \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} = \iiint_V \mathrm{div}(\mathrm{rot}\,\mathbf{F})\,dV = 0" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) 単位球面を、上半球面 <InlineMath math="S_+" /> と下半球面 <InlineMath math="S_-" /> に分ける。どちらも外向きに向きづけ、球座標 <InlineMath math="\mathbf{r}(\phi, \theta)" /> を <InlineMath math="D_+ = [0, \pi/2] \times [0, 2\pi]" />、<InlineMath math="D_- = [\pi/2, \pi] \times [0, 2\pi]" /> に制限した <InlineMath math="C^2" /> 級の正則曲面として表す。法線 <InlineMath math="\mathbf{r}_\phi \times \mathbf{r}_\theta = \sin\phi\,\hat{\mathbf{e}}_r" /> は外向きである（Example 5.1-1）。</p>
                        <p className="mt-2">Example 7.1-1 と同じ議論により、<InlineMath math="S_+" /> の正の向きの境界は赤道 <InlineMath math="\phi = \pi/2" /> を <InlineMath math="\theta" /> が増える向き（上から見て反時計回り）にたどる曲線である。<InlineMath math="S_-" /> では、<InlineMath math="\partial D_-" /> を反時計回りにたどると辺 <InlineMath math="\phi = \pi/2" /> は <InlineMath math="\theta" /> が <InlineMath math="2\pi" /> から <InlineMath math="0" /> へ減る向きにたどられ、辺 <InlineMath math="\phi = \pi" /> は南極に退化し、辺 <InlineMath math="\theta = 0" />、<InlineMath math="\theta = 2\pi" /> は打ち消し合う。よって <InlineMath math="\partial S_-" /> は赤道を上から見て時計回りにたどる曲線であり、<InlineMath math="\partial S_+" /> と逆向きである。</p>
                        <p className="mt-2">Theorem 7.1-1 を <InlineMath math="S_+" />、<InlineMath math="S_-" /> に適用して加えると、Proposition 3.3-1 (2) より</p>
                        <BlockMath math="\begin{aligned} &\iint_{S_+} \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} + \iint_{S_-} \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} \\ &\quad = \oint_{\partial S_+} \mathbf{F} \cdot d\mathbf{r} - \oint_{\partial S_+} \mathbf{F} \cdot d\mathbf{r} \\ &\quad = 0 \end{aligned}" />
                        <p className="mt-2">である。左辺は単位球面を外向きに通る流束である。(2) は <InlineMath math="\mathbf{F}" /> が <InlineMath math="C^1" /> 級であれば成り立ち、(1) より弱い仮定で済む。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場とし、<InlineMath math="U" /> に含まれるすべての円板の周 <InlineMath math="C" /> について <InlineMath math="\displaystyle \oint_C \mathbf{F} \cdot d\mathbf{r} = 0" /> であるとする。<InlineMath math="U" /> 上で <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> であることを示せ。さらに <InlineMath math="U = \mathbb{R}^3" /> ならば <InlineMath math="\mathbf{F}" /> は保存場であることを示せ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="\mathbf{p} \in U" />、単位ベクトル <InlineMath math="\mathbf{m}" />、<InlineMath math="\varepsilon > 0" /> について、円板 <InlineMath math="D_\varepsilon(\mathbf{p}, \mathbf{m})" /> が <InlineMath math="U" /> に含まれるとする。<InlineMath math="(\mathbf{a}, \mathbf{b}, \mathbf{m})" /> が右手系の正規直交基底になるように <InlineMath math="\mathbf{a}, \mathbf{b}" /> をとると、この円板は単位円板 <InlineMath math="D" /> 上のパラメータ表示 <InlineMath math="\mathbf{r}(u, v) = \mathbf{p} + \varepsilon(u\mathbf{a} + v\mathbf{b})" /> をもち、<InlineMath math="\mathbf{r}_u \times \mathbf{r}_v = \varepsilon^2\,\mathbf{a} \times \mathbf{b} = \varepsilon^2\mathbf{m}" /> である。<InlineMath math="\mathbf{r}" /> は <InlineMath math="C^\infty" /> 級の正則曲面であり、単位円板にはグリーンの定理が成り立つので、Theorem 7.1-1 より</p>
                        <BlockMath math="\iint_{D_\varepsilon(\mathbf{p}, \mathbf{m})} \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} = \oint_{\partial D_\varepsilon(\mathbf{p}, \mathbf{m})} \mathbf{F} \cdot d\mathbf{r} = 0" />
                        <p className="mt-2">である。<InlineMath math="\mathrm{rot}\,\mathbf{F}" /> は連続なので、Lemma 7.3-1 より <InlineMath math="U" /> 上で <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> である。</p>
                        <p className="mt-2"><InlineMath math="U = \mathbb{R}^3" /> のとき、<InlineMath math="\mathbb{R}^3" /> は原点に関して星形なので、Theorem 3.4-3 より <InlineMath math="\mathbf{F}" /> はポテンシャルをもち、保存場である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="U \subset \mathbb{R}^3" /> を原点に関して星形な開集合とし、<InlineMath math="\mathbf{A}_1, \mathbf{A}_2" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場とする。<InlineMath math="\mathrm{rot}\,\mathbf{A}_1 = \mathrm{rot}\,\mathbf{A}_2" /> であるための必要十分条件は、<InlineMath math="U" /> 上の <InlineMath math="C^2" /> 級関数 <InlineMath math="\chi" /> が存在して <InlineMath math="\mathbf{A}_2 = \mathbf{A}_1 + \nabla\chi" /> となることであることを示せ。</p>
                    <ExerciseSolution>
                        <p>十分性：<InlineMath math="\mathbf{A}_2 = \mathbf{A}_1 + \nabla\chi" /> で <InlineMath math="\chi" /> が <InlineMath math="C^2" /> 級ならば、Theorem 1.4-1 (1) より <InlineMath math="\mathrm{rot}(\nabla\chi) = \mathbf{0}" /> なので、<InlineMath math="\mathrm{rot}\,\mathbf{A}_2 = \mathrm{rot}\,\mathbf{A}_1" /> である。</p>
                        <p className="mt-2">必要性：<InlineMath math="\mathbf{W} = \mathbf{A}_2 - \mathbf{A}_1" /> とおくと、<InlineMath math="\mathbf{W}" /> は <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場で <InlineMath math="\mathrm{rot}\,\mathbf{W} = \mathbf{0}" /> である。<InlineMath math="U" /> は星形なので、Theorem 3.4-3 より <InlineMath math="C^1" /> 級関数 <InlineMath math="\chi" /> で <InlineMath math="\nabla\chi = \mathbf{W}" /> をみたすものが存在する。<InlineMath math="\chi" /> の偏導関数は <InlineMath math="\mathbf{W}" /> の成分であり <InlineMath math="C^1" /> 級なので、<InlineMath math="\chi" /> は <InlineMath math="C^2" /> 級である。よって <InlineMath math="\mathbf{A}_2 = \mathbf{A}_1 + \nabla\chi" /> である。</p>
                        <p className="mt-2">したがって、星形領域ではベクトルポテンシャルの任意性は勾配場を加える自由度（§7.4 備考）に限られる。例えば <InlineMath math="(-y, x, 0)" /> のベクトルポテンシャルとして、Example 7.4-1 (2) の <InlineMath math="\mathbf{A}_1 = (0, 0, -(x^2 + y^2)/2)" /> と、Theorem 7.4-1 の公式から得られる</p>
                        <BlockMath math="\begin{aligned} \mathbf{A}_2 &= \int_0^1 t^2\,dt\,(-y, x, 0) \times (x, y, z) \\ &= \frac{1}{3}\big(xz,\ yz,\ -(x^2 + y^2)\big) \end{aligned}" />
                        <p className="mt-2">がある。その差は <InlineMath math="\mathbf{A}_2 - \mathbf{A}_1 = (xz/3,\ yz/3,\ (x^2 + y^2)/6) = \nabla\big((x^2 + y^2)z/6\big)" /> であり、確かに勾配場である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
