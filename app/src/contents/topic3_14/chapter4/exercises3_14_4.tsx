import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_14_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>正則曲面片 <InlineMath math="\sigma(u, v)" /> と単位法ベクトル <InlineMath math="N" /> に対する、第二基本形式の係数 <InlineMath math="\ell, m, n" /> と、第二基本形式 <InlineMath math="\mathrm{II}(w)" />（<InlineMath math="w = a\sigma_u + b\sigma_v" />）の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\ell = \langle \sigma_{uu}, N \rangle" />、<InlineMath math="m = \langle \sigma_{uv}, N \rangle" />、<InlineMath math="n = \langle \sigma_{vv}, N \rangle" /> で、</p>
                        <BlockMath math="\mathrm{II}(w) = \ell a^2 + 2m\,ab + nb^2" />
                        <p>である（Definition 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>形状作用素、主曲率、ガウス曲率 <InlineMath math="K" />、平均曲率 <InlineMath math="H" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>単位法ベクトル <InlineMath math="N" /> に対し、<InlineMath math="S_p = -dN_p: T_pS \to T_pS" /> を形状作用素という（Definition 4.2-1）。その 2 つの固有値 <InlineMath math="\kappa_1 \ge \kappa_2" /> が主曲率である（Definition 4.2-2）。</p>
                        <BlockMath math="K = \kappa_1\kappa_2 = \det S_p, \qquad H = \frac{\kappa_1 + \kappa_2}{2} = \frac{1}{2}\,\mathrm{tr}\,S_p" />
                        <p>が、それぞれガウス曲率と平均曲率である（Definition 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>点 <InlineMath math="p" /> における主曲率を <InlineMath math="\kappa_1, \kappa_2" />、主方向の正規直交基底を <InlineMath math="e_1, e_2" /> とする。単位接ベクトル <InlineMath math="w = \cos\psi\,e_1 + \sin\psi\,e_2" /> の方向の法曲率を、<InlineMath math="\kappa_1, \kappa_2, \psi" /> で表せ。</p>
                    <ExerciseSolution>
                        <p>オイラーの公式（Theorem 4.4-2）により、</p>
                        <BlockMath math="\kappa_n(w) = \kappa_1\cos^2\psi + \kappa_2\sin^2\psi" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>曲面 <InlineMath math="z = u^2 + 2v^2" /> の原点における、第一基本形式の係数、第二基本形式の係数（<InlineMath math="N = (0, 0, 1)" /> とする）、主曲率、ガウス曲率、平均曲率を求めよ。</p>
                    <ExerciseSolution>
                        <p>グラフ <InlineMath math="f = u^2 + 2v^2" /> は、原点で <InlineMath math="f_u = f_v = 0" />、<InlineMath math="f_{uu} = 2" />、<InlineMath math="f_{uv} = 0" />、<InlineMath math="f_{vv} = 4" /> である。Example 3.1-2 により <InlineMath math="E = G = 1" />、<InlineMath math="F = 0" />、また <InlineMath math="W = 1" /> である。Example 4.1-2 により、</p>
                        <BlockMath math="\ell = 2, \quad m = 0, \quad n = 4" />
                        <p>である。形状作用素の行列は <InlineMath math="g^{-1}h = \mathrm{diag}(2, 4)" />（Proposition 4.2-2）で、主曲率は <InlineMath math="\kappa_1 = 4" />、<InlineMath math="\kappa_2 = 2" /> である。よって、</p>
                        <BlockMath math="K = 4 \cdot 2 = 8, \qquad H = \frac{4 + 2}{2} = 3" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>円柱 <InlineMath math="\sigma(u, v) = (a\cos v,\ a\sin v,\ u)" />（<InlineMath math="a > 0" />）で、<InlineMath math="N = (-\cos v, -\sin v, 0)" /> とするとき、<InlineMath math="E, F, G" />、<InlineMath math="\ell, m, n" />、<InlineMath math="K" />、<InlineMath math="H" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma_u = (0, 0, 1)" />、<InlineMath math="\sigma_v = a(-\sin v, \cos v, 0)" /> で、<InlineMath math="E = 1" />、<InlineMath math="F = 0" />、<InlineMath math="G = a^2" /> である。2 階偏微分は <InlineMath math="\sigma_{uu} = \sigma_{uv} = 0" />、<InlineMath math="\sigma_{vv} = -a(\cos v, \sin v, 0)" /> で、</p>
                        <BlockMath math="\ell = 0, \quad m = 0, \quad n = \langle \sigma_{vv}, N \rangle = a" />
                        <p>である。Proposition 4.3-1 により、</p>
                        <BlockMath math="\begin{aligned} K &= \frac{\ell n - m^2}{EG - F^2} = 0, \\ H &= \frac{G\ell - 2Fm + En}{2(EG - F^2)} = \frac{1}{2a} \end{aligned}" />
                        <p>を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>曲面 <InlineMath math="z = uv" /> の点 <InlineMath math="(1, 1, 1)" /> における、ガウス曲率 <InlineMath math="K" /> と平均曲率 <InlineMath math="H" /> を求めよ（<InlineMath math="N = (-f_u, -f_v, 1)/W" /> とする）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = uv" /> で、<InlineMath math="f_u = v" />、<InlineMath math="f_v = u" />、<InlineMath math="f_{uu} = f_{vv} = 0" />、<InlineMath math="f_{uv} = 1" /> である。点 <InlineMath math="(1, 1)" /> では、<InlineMath math="f_u = f_v = 1" /> で、</p>
                        <BlockMath math="E = 2, \quad F = 1, \quad G = 2, \quad W = \sqrt{3}" />
                        <p>である。Example 4.1-2 より <InlineMath math="\ell = n = 0" />、<InlineMath math="m = 1/\sqrt{3}" /> で、<InlineMath math="EG - F^2 = 3" /> である。Proposition 4.3-1 により、</p>
                        <BlockMath math="K = \frac{0 - 1/3}{3} = -\frac{1}{9}, \qquad H = \frac{-2\cdot 1\cdot\frac{1}{\sqrt{3}}}{2\cdot 3} = -\frac{1}{3\sqrt{3}}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>点 <InlineMath math="p" /> の主曲率が <InlineMath math="\kappa_1 = 3" />、<InlineMath math="\kappa_2 = -1" /> であるとする。主方向 <InlineMath math="e_1" /> から角 <InlineMath math="\pi/6" /> の方向の法曲率と、法曲率が <InlineMath math="0" /> になる方向（<InlineMath math="e_1" /> からの角 <InlineMath math="\psi \in [0, \pi)" />）を求めよ。</p>
                    <ExerciseSolution>
                        <p>オイラーの公式（Theorem 4.4-2）により、<InlineMath math="\kappa_n = 3\cos^2\psi - \sin^2\psi" /> である。<InlineMath math="\psi = \pi/6" /> では、</p>
                        <BlockMath math="\kappa_n = 3\cdot\frac{3}{4} - \frac{1}{4} = 2" />
                        <p>である。<InlineMath math="\kappa_n = 0" /> となるのは <InlineMath math="3\cos^2\psi = \sin^2\psi" />、すなわち <InlineMath math="\tan^2\psi = 3" /> のときで、<InlineMath math="\psi \in [0, \pi)" /> では <InlineMath math="\psi = \pi/3,\ 2\pi/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={8}>
                    <p>曲面 <InlineMath math="\sigma(u, v) = (u, v, uv)" /> について、原点での漸近方向と主方向を求めよ。</p>
                    <ExerciseSolution>
                        <p>原点では <InlineMath math="\sigma_u = (1,0,0)" />、<InlineMath math="\sigma_v = (0,1,0)" /> なので <InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> である。<InlineMath math="\sigma_{uv} = (0,0,1)" /> より <InlineMath math="\ell = n = 0" />、<InlineMath math="m = 1" /> となる。</p>
                        <p>漸近方向は <InlineMath math="2ab = 0" /> より <InlineMath math="(1, 0)" /> と <InlineMath math="(0, 1)" /> である（Definition 4.5-1）。主方向の方程式は <InlineMath math="-a^2 + b^2 = 0" /> なので（Proposition 4.5-1）、<InlineMath math="(1, 1)" /> と <InlineMath math="(1, -1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={9}>
                    <p>グラフ <InlineMath math="z = f(u, v)" /> の点 <InlineMath math="p = (u_0, v_0, f(u_0, v_0))" /> で <InlineMath math="f_u = f_v = 0" /> であるとき、<InlineMath math="p" /> におけるガウス曲率は、<InlineMath math="K = f_{uu}f_{vv} - f_{uv}^2" />（ヘッセ行列の行列式）であることを証明せよ。また、<InlineMath math="K > 0" /> の点では、<InlineMath math="f" /> が極値をとることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> で <InlineMath math="f_u = f_v = 0" /> であるから、Example 3.1-2 により <InlineMath math="E = G = 1" />、<InlineMath math="F = 0" />、また <InlineMath math="W = 1" /> である。Example 4.1-2 により <InlineMath math="\ell = f_{uu}" />、<InlineMath math="m = f_{uv}" />、<InlineMath math="n = f_{vv}" /> である。Proposition 4.3-1 から、</p>
                        <BlockMath math="K = \frac{\ell n - m^2}{EG - F^2} = f_{uu}f_{vv} - f_{uv}^2" />
                        <p>である。</p>
                        <p className="mt-4"><InlineMath math="K > 0" /> のとき、<InlineMath math="p" /> は楕円点で、Proposition 4.3-2 により、曲面は <InlineMath math="p" /> の近くで、接平面 <InlineMath math="z = f(u_0, v_0)" /> の片側にある。すなわち、<InlineMath math="f(u, v) - f(u_0, v_0)" /> は <InlineMath math="(u_0, v_0)" /> の近傍で（<InlineMath math="(u_0, v_0)" /> を除いて）符号が一定で、<InlineMath math="f" /> は <InlineMath math="(u_0, v_0)" /> で極値をとる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>回転面 <InlineMath math="\sigma(u, v) = (h(u)\cos v,\ h(u)\sin v,\ k(u))" /> で、<InlineMath math="h > 0" />、<InlineMath math="h'^2 + k'^2 = 1" /> とするとき、ガウス曲率は <InlineMath math="K = -h''/h" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="E = h'^2 + k'^2 = 1" />、<InlineMath math="F = 0" />、<InlineMath math="G = h^2" /> である。<InlineMath math="\sigma_u \times \sigma_v = h\,(-k'\cos v,\ -k'\sin v,\ h')" /> で、大きさは <InlineMath math="h" /> であるから、</p>
                        <BlockMath math="N = (-k'\cos v,\ -k'\sin v,\ h')" />
                        <p>である。<InlineMath math="\sigma_{uu} = (h''\cos v, h''\sin v, k'')" />、<InlineMath math="\sigma_{uv} = (-h'\sin v, h'\cos v, 0)" />、<InlineMath math="\sigma_{vv} = (-h\cos v, -h\sin v, 0)" /> との内積をとって、</p>
                        <BlockMath math="\ell = -h''k' + k''h', \quad m = 0, \quad n = hk'" />
                        <p>を得る。<InlineMath math="h'^2 + k'^2 = 1" /> を微分すると <InlineMath math="h'h'' + k'k'' = 0" /> で、</p>
                        <BlockMath math="\ell k' = k'k''h' - h''k'^2 = -h'^2h'' - h''k'^2 = -h''" />
                        <p>が成り立つ。Proposition 4.3-1 により、</p>
                        <BlockMath math="K = \frac{\ell n - m^2}{EG - F^2} = \frac{\ell\,hk'}{h^2} = \frac{\ell k'}{h} = -\frac{h''}{h}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={11}>
                    <p>点 <InlineMath math="p" /> が臍点であることは、<InlineMath math="p" /> でのすべての単位接ベクトル方向の法曲率が、等しいことと同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>主曲率を <InlineMath math="\kappa_1 \ge \kappa_2" />、主方向の正規直交基底を <InlineMath math="e_1, e_2" /> とする。</p>
                        <p className="mt-4">(<InlineMath math="\Rightarrow" />) 臍点では <InlineMath math="\kappa_1 = \kappa_2 = \kappa" /> で、Theorem 4.4-2 により、すべての <InlineMath math="\psi" /> で <InlineMath math="\kappa_n = \kappa(\cos^2\psi + \sin^2\psi) = \kappa" /> で、一定である。</p>
                        <p className="mt-4">(<InlineMath math="\Leftarrow" />) すべての単位接ベクトルで <InlineMath math="\kappa_n = c" />（定数）とする。<InlineMath math="w = e_1" />（<InlineMath math="\psi = 0" />）に対して、Theorem 4.4-2 により <InlineMath math="\kappa_n = \kappa_1" /> で、<InlineMath math="w = e_2" />（<InlineMath math="\psi = \pi/2" />）に対して <InlineMath math="\kappa_n = \kappa_2" /> である。したがって <InlineMath math="\kappa_1 = c = \kappa_2" /> で、<InlineMath math="p" /> は臍点である（Definition 4.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="4" number={12}>
                    <p>曲面 <InlineMath math="S_1, S_2" /> が曲線 <InlineMath math="C" /> に沿って一定の角度で交わるとする。<InlineMath math="C" /> が <InlineMath math="S_1" /> の曲率線ならば、<InlineMath math="S_2" /> の曲率線でもあることを証明せよ。（ヨアヒムスタールの定理）ただし <InlineMath math="S_1, S_2" /> は <InlineMath math="C" /> 上で接していないとする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N_1, N_2" /> を単位法ベクトル、<InlineMath math="T" /> を <InlineMath math="C" /> の単位接ベクトルとし、弧長で微分する。角度が一定なので <InlineMath math="\langle N_1, N_2 \rangle" /> は定数で、<InlineMath math="\langle N_1', N_2 \rangle + \langle N_1, N_2' \rangle = 0" /> である。</p>
                        <p><InlineMath math="C" /> は <InlineMath math="S_1" /> の曲率線なので、ロドリーグの公式より <InlineMath math="N_1' = -\lambda T" /> である。<InlineMath math="T" /> は <InlineMath math="S_2" /> の接ベクトルでもあるので <InlineMath math="\langle T, N_2 \rangle = 0" /> となり、<InlineMath math="\langle N_1, N_2' \rangle = 0" /> を得る。</p>
                        <p>一方 <InlineMath math="|N_2| = 1" /> より <InlineMath math="\langle N_2, N_2' \rangle = 0" /> である。<InlineMath math="N_1, N_2" /> は一次独立で、<InlineMath math="N_2'" /> は両方に直交するので、<InlineMath math="N_2'" /> は <InlineMath math="N_1 \times N_2" /> の方向、すなわち <InlineMath math="T" /> の方向を向く。よって <InlineMath math="N_2' = -\mu T" /> となり、Theorem 4.5-2 より <InlineMath math="C" /> は <InlineMath math="S_2" /> の曲率線である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
