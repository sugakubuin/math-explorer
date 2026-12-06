import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>1 パラメータ変換群とその無限小生成子の定義を述べよ。また、<InlineMath math="\Phi_s(x, u) = (x, u + sx)" /> が 1 パラメータ変換群であることを確かめ、その生成子を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C^2" /> 級写像の族 <InlineMath math="\Phi_s" /> が <InlineMath math="\Phi_0 = \mathrm{id}" />、<InlineMath math="\Phi_s \circ \Phi_t = \Phi_{s+t}" /> を満たすとき 1 パラメータ変換群という。<InlineMath math="\Phi_s = (X_s, U_s)" /> と書くと、生成子は <InlineMath math="\xi = \partial_sX_s|_{s=0}" />、<InlineMath math="\phi = \partial_sU_s|_{s=0}" /> である（Definition 6.1-1）。</p>
                        <p className="mt-4">与えられた変換では <InlineMath math="\Phi_0(x, u) = (x, u)" /> で、</p>
                        <BlockMath math="\begin{aligned} \Phi_s(\Phi_t(x, u)) &= \Phi_s(x, u + tx) \\ &= (x, u + tx + sx) \\ &= \Phi_{s+t}(x, u) \end{aligned}" />
                        <p>なので 1 パラメータ変換群である。<InlineMath math="X_s = x" />、<InlineMath math="U_s = u + sx" /> を <InlineMath math="s" /> で微分して、生成子は <InlineMath math="(\xi, \phi) = (0, x)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>ネーターの定理が与える保存量 <InlineMath math="I" /> の式を、生成子 <InlineMath math="(\xi, \phi)" />（未知関数 1 個）を用いて書け。また、<InlineMath math="F = \frac{1}{2}u'^2" /> について、生成子 <InlineMath math="(1, 0)" /> と <InlineMath math="(0, 1)" /> に対応する保存量をそれぞれ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I = F_{u'}\phi + (F - u'F_{u'})\xi" /> である（Theorem 6.2-1）。<InlineMath math="F = \frac{1}{2}u'^2" /> では <InlineMath math="F_{u'} = u'" />、<InlineMath math="F - u'F_{u'} = -\frac{1}{2}u'^2" /> である。</p>
                        <p className="mt-4"><InlineMath math="(1, 0)" />（<InlineMath math="x" /> の平行移動）では <InlineMath math="I = -\frac{1}{2}u'^2" />、<InlineMath math="(0, 1)" />（<InlineMath math="u" /> の平行移動）では <InlineMath math="I = u'" /> である。いずれも、E-L 方程式 <InlineMath math="u'' = 0" /> の解（1 次関数）で一定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>汎関数 <InlineMath math="J[u] = \int(u'^2 + u^2)\,dx" /> は、<InlineMath math="x" /> の平行移動 <InlineMath math="(x + s, u)" /> と <InlineMath math="u" /> の平行移動 <InlineMath math="(x, u + s)" /> のそれぞれについて不変か。理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p>Definition 6.1-2 の式 <InlineMath math="\displaystyle \int_a^bF(X, U, U'/X')X'\,dx" /> で調べる。</p>
                        <p className="mt-4"><InlineMath math="(x + s, u)" /> では <InlineMath math="X' = 1" />、<InlineMath math="U = u" /> で、<InlineMath math="F" /> は <InlineMath math="x" /> を含まないので積分は変わらず、不変である。</p>
                        <p className="mt-4"><InlineMath math="(x, u + s)" /> では <InlineMath math="U' = u'" /> だが <InlineMath math="U^2 = (u + s)^2" /> なので、積分は <InlineMath math="\displaystyle \int_a^b(2su + s^2)\,dx" /> だけ変わる。たとえば <InlineMath math="u = 0" /> では <InlineMath math="s^2(b - a) \ne 0" /> なので、不変でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>上半平面 <InlineMath math="u > 0" /> で <InlineMath math="F = \sqrt{1 + u'^2}/u" /> とする。<InlineMath math="J" /> が拡大 <InlineMath math="(e^sx, e^su)" /> で不変であることを示し、ネーターの定理による保存量を求めよ。さらに、円弧 <InlineMath math="(x - x_0)^2 + u^2 = R^2" />（<InlineMath math="u > 0" />）の上で、この保存量と <InlineMath math="x" /> の平行移動に対応する保存量の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X = e^sx" />、<InlineMath math="U = e^su" /> では <InlineMath math="X' = e^s" />、<InlineMath math="U'/X' = u'" /> なので</p>
                        <BlockMath math="F\Big(U, \frac{U'}{X'}\Big)X' = \frac{\sqrt{1 + u'^2}}{e^su}\,e^s = F" />
                        <p>であり、不変である。生成子は <InlineMath math="(\xi, \phi) = (x, u)" /> である。</p>
                        <BlockMath math="\begin{aligned} F_{u'} &= \frac{u'}{u\sqrt{1 + u'^2}}, \\ F - u'F_{u'} &= \frac{1}{u\sqrt{1 + u'^2}} \end{aligned}" />
                        <p>なので、保存量は</p>
                        <BlockMath math="I = \frac{uu' + x}{u\sqrt{1 + u'^2}}" />
                        <p>である。<InlineMath math="x" /> の平行移動 <InlineMath math="(1, 0)" /> に対応する保存量は <InlineMath math="I_1 = 1/(u\sqrt{1 + u'^2})" /> である。</p>
                        <p className="mt-4">円弧では <InlineMath math="uu' = -(x - x_0)" /> なので <InlineMath math="1 + u'^2 = R^2/u^2" />、<InlineMath math="u\sqrt{1 + u'^2} = R" /> である。よって <InlineMath math="I_1 = 1/R" /> である。また <InlineMath math="uu' + x = -(x - x_0) + x = x_0" /> なので <InlineMath math="I = x_0/R" /> である。どちらも円弧上で一定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>空間内の質点のラグランジアン <InlineMath math="L = \frac{m}{2}(\dot{x}^2 + \dot{y}^2 + \dot{z}^2) - V(z)" />（一様な重力場など）について、作用が不変になる 1 パラメータ変換群を 4 つ挙げ、それぞれの保存量をネーターの定理で求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L" /> は <InlineMath math="t" />、<InlineMath math="x" />、<InlineMath math="y" /> を含まず、<InlineMath math="z" /> 軸のまわりの回転で速さと <InlineMath math="z" /> は変わらない。</p>
                        <p className="mt-4">(1) 時間並進 <InlineMath math="(t + s, q)" />、生成子 <InlineMath math="\xi = 1" />、<InlineMath math="\phi = 0" />：<InlineMath math="I = L - \sum\dot{q}_kL_{\dot{q}_k}" />、すなわちエネルギー <InlineMath math="E = \frac{m}{2}|\dot{q}|^2 + V(z)" /> が保存される（Example 6.3-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="x" /> 方向の平行移動、<InlineMath math="\phi = (1, 0, 0)" />：<InlineMath math="I = L_{\dot{x}} = m\dot{x}" />。</p>
                        <p className="mt-4">(3) <InlineMath math="y" /> 方向の平行移動、<InlineMath math="\phi = (0, 1, 0)" />：<InlineMath math="I = m\dot{y}" />。</p>
                        <p className="mt-4">(4) <InlineMath math="z" /> 軸のまわりの回転 <InlineMath math="(x\cos s - y\sin s,\ x\sin s + y\cos s,\ z)" />、<InlineMath math="\phi = (-y, x, 0)" />：</p>
                        <BlockMath math="I = -yL_{\dot{x}} + xL_{\dot{y}} = m(x\dot{y} - y\dot{x})" />
                        <p>（角運動量の <InlineMath math="z" /> 成分）が保存される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\gamma > 0" />、<InlineMath math="\omega > 0" /> とし、<InlineMath math="L = e^{\gamma t}\big(\frac{1}{2}\dot{q}^2 - \frac{1}{2}\omega^2q^2\big)" /> とする。E-L 方程式を求め、それが減衰振動の方程式であることを確かめよ。また、<InlineMath math="E = \frac{1}{2}\dot{q}^2 + \frac{1}{2}\omega^2q^2" /> が解に沿って単調非増加であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_{\dot{q}} = e^{\gamma t}\dot{q}" />、<InlineMath math="L_q = -e^{\gamma t}\omega^2q" /> なので、E-L 方程式は</p>
                        <BlockMath math="\frac{d}{dt}\big(e^{\gamma t}\dot{q}\big) = e^{\gamma t}(\gamma\dot{q} + \ddot{q}) = -e^{\gamma t}\omega^2q" />
                        <p>で、<InlineMath math="e^{\gamma t}" /> で割ると <InlineMath math="\ddot{q} + \gamma\dot{q} + \omega^2q = 0" /> となる。速度に比例する抵抗を受ける振動子の方程式である。</p>
                        <p className="mt-4">この方程式を使うと</p>
                        <BlockMath math="\frac{dE}{dt} = \dot{q}(\ddot{q} + \omega^2q) = -\gamma\dot{q}^2 \le 0" />
                        <p>なので、<InlineMath math="E" /> は単調非増加である。<InlineMath math="L" /> が <InlineMath math="t" /> を含み、時間並進対称性が破れていることに対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>平面内の 2 つの質点 <InlineMath math="(x_1, y_1)" />、<InlineMath math="(x_2, y_2)" /> のラグランジアンを</p>
                    <BlockMath math="\begin{aligned} L &= \frac{m_1}{2}(\dot{x}_1^2 + \dot{y}_1^2) + \frac{m_2}{2}(\dot{x}_2^2 + \dot{y}_2^2) \\ &\quad - V(\rho), \quad \rho = |r_1 - r_2| \end{aligned}" />
                    <p>とする（<InlineMath math="r_k = (x_k, y_k)" />）。両方の質点を同時に回転させる変換で作用が不変であることを示し、対応する保存量を求めよ。</p>
                    <ExerciseSolution>
                        <p>回転行列 <InlineMath math="R_s" /> で <InlineMath math="r_k \mapsto R_sr_k" />（<InlineMath math="k = 1, 2" />）と写す。<InlineMath math="R_s" /> は長さを保つ線形写像なので、<InlineMath math="|R_s\dot{r}_k| = |\dot{r}_k|" />、<InlineMath math="|R_sr_1 - R_sr_2| = |R_s(r_1 - r_2)| = \rho" /> であり、<InlineMath math="L" /> は変わらない。時刻は動かさないので作用は不変である。</p>
                        <p className="mt-4">生成子は <InlineMath math="\xi = 0" />、<InlineMath math="\phi = (-y_1, x_1, -y_2, x_2)" /> なので</p>
                        <BlockMath math="\begin{aligned} I &= -y_1L_{\dot{x}_1} + x_1L_{\dot{y}_1} - y_2L_{\dot{x}_2} + x_2L_{\dot{y}_2} \\ &= m_1(x_1\dot{y}_1 - y_1\dot{x}_1) \\ &\quad + m_2(x_2\dot{y}_2 - y_2\dot{x}_2) \end{aligned}" />
                        <p>が保存される。これは全角運動量である。個々の質点の角運動量は一般には保存されない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="L(t, q, \dot{q})" />（<InlineMath math="q \in \mathbb{R}^n" />）を <InlineMath math="C^2" /> 級とし、<InlineMath math="\displaystyle E = \sum_k\dot{q}_kL_{\dot{q}_k} - L" /> とおく。次を証明せよ。</p>
                    <p>(1) E-L 方程式の任意の <InlineMath math="C^2" /> 級の解に沿って <InlineMath math="\frac{dE}{dt} = -L_t" /> が成り立つ。</p>
                    <p>(2) <InlineMath math="L = T - V(q)" />、<InlineMath math="\displaystyle T = \frac{1}{2}\sum_{j,k}a_{jk}(q)\dot{q}_j\dot{q}_k" />（<InlineMath math="a_{jk} = a_{kj}" /> は <InlineMath math="C^1" /> 級）のとき、<InlineMath math="E = T + V" /> であり、これは解に沿って一定である。</p>
                    <ExerciseSolution>
                        <p>(1) 連鎖律から</p>
                        <BlockMath math="\frac{dL}{dt} = L_t + \sum_kL_{q_k}\dot{q}_k + \sum_kL_{\dot{q}_k}\ddot{q}_k" />
                        <p>である。一方</p>
                        <BlockMath math="\begin{aligned} \frac{d}{dt}\sum_k\dot{q}_kL_{\dot{q}_k} &= \sum_k\ddot{q}_kL_{\dot{q}_k} \\ &\quad + \sum_k\dot{q}_k\frac{d}{dt}L_{\dot{q}_k} \end{aligned}" />
                        <p>で、E-L 方程式 <InlineMath math="\frac{d}{dt}L_{\dot{q}_k} = L_{q_k}" /> を代入して差をとると</p>
                        <BlockMath math="\frac{dE}{dt} = \sum_k\dot{q}_kL_{q_k} - L_t - \sum_kL_{q_k}\dot{q}_k = -L_t" />
                        <p>である。</p>
                        <p className="mt-4">(2) <InlineMath math="a_{jk} = a_{kj}" /> から <InlineMath math="\displaystyle T_{\dot{q}_k} = \sum_ja_{kj}\dot{q}_j" /> なので</p>
                        <BlockMath math="\sum_k\dot{q}_kT_{\dot{q}_k} = \sum_{j,k}a_{kj}\dot{q}_j\dot{q}_k = 2T" />
                        <p>である。<InlineMath math="V" /> は <InlineMath math="\dot{q}" /> を含まないので <InlineMath math="L_{\dot{q}_k} = T_{\dot{q}_k}" /> で、<InlineMath math="E = 2T - (T - V) = T + V" /> である。<InlineMath math="L" /> は <InlineMath math="t" /> を含まないので、(1) から <InlineMath math="dE/dt = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="m > 0" /> とし、<InlineMath math="V \in C^2(\mathbb{R}^n \setminus \{0\})" /> はすべての <InlineMath math="\lambda > 0" /> で <InlineMath math="V(\lambda q) = \lambda^{-2}V(q)" /> を満たすとする。<InlineMath math="L = \frac{m}{2}|\dot{q}|^2 - V(q)" />、<InlineMath math="E = \frac{m}{2}|\dot{q}|^2 + V(q)" /> とおく。次を証明せよ。</p>
                    <p>(1) 作用は変換 <InlineMath math="(t, q) \mapsto (e^{2s}t, e^sq)" /> で不変であり、<InlineMath math="I = m\,q\cdot\dot{q} - 2Et" /> は E-L 方程式の解に沿って一定である。</p>
                    <p>(2) 任意の解について <InlineMath math="m|q(t)|^2 = 2Et^2 + 2I t + m|q(0)|^2" /> が成り立つ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="T = e^{2s}t" />、<InlineMath math="Q = e^sq" /> とすると <InlineMath math="T' = e^{2s}" />、<InlineMath math="Q'/T' = e^{-s}\dot{q}" /> で、斉次性から <InlineMath math="V(e^sq) = e^{-2s}V(q)" /> なので</p>
                        <BlockMath math="\begin{aligned} L\Big(Q, \frac{Q'}{T'}\Big)T' &= \Big(\frac{m}{2}e^{-2s}|\dot{q}|^2 - e^{-2s}V\Big)e^{2s} \\ &= L(q, \dot{q}) \end{aligned}" />
                        <p>であり、作用は不変である。生成子は <InlineMath math="\xi = 2t" />、<InlineMath math="\phi = q" /> である。<InlineMath math="L_{\dot{q}_k} = m\dot{q}_k" />、<InlineMath math="L - \sum\dot{q}_kL_{\dot{q}_k} = -E" /> なので、ネーターの定理（Theorem 6.2-1）から</p>
                        <BlockMath math="I = \sum_km\dot{q}_kq_k - E\cdot 2t = m\,q\cdot\dot{q} - 2Et" />
                        <p>は一定である。</p>
                        <p className="mt-4">(2) <InlineMath math="\frac{d}{dt}(m|q|^2) = 2m\,q\cdot\dot{q} = 2(I + 2Et)" /> で、<InlineMath math="I" /> と <InlineMath math="E" />（<InlineMath math="L" /> は <InlineMath math="t" /> を含まないので保存量）は定数である。<InlineMath math="0" /> から <InlineMath math="t" /> まで積分すると</p>
                        <BlockMath math="m|q(t)|^2 - m|q(0)|^2 = 2It + 2Et^2" />
                        <p>が得られる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="m > 0" />、<InlineMath math="V \in C^2(0, \infty)" /> とし、<InlineMath math="\mathbb{R}^3 \setminus \{0\}" /> 内の質点のラグランジアンを <InlineMath math="L = \frac{m}{2}|\dot{r}|^2 - V(|r|)" /> とする。次を証明せよ。</p>
                    <p>(1) 角運動量ベクトル <InlineMath math="\ell = m\,r \times \dot{r}" /> は E-L 方程式の解に沿って一定である。</p>
                    <p>(2) <InlineMath math="\ell \ne 0" /> なら、運動は原点を通り <InlineMath math="\ell" /> に垂直な平面内で行われる。</p>
                    <p>(3) <InlineMath math="\ell = 0" /> なら、運動は原点を通る 1 本の直線上で行われる。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="r = (x, y, z)" /> とする。<InlineMath math="z" /> 軸のまわりの回転は長さを保つので <InlineMath math="|\dot{r}|" /> と <InlineMath math="|r|" /> を変えず、作用は不変である。生成子 <InlineMath math="\phi = (-y, x, 0)" /> に対するネーターの保存量は <InlineMath math="m(x\dot{y} - y\dot{x}) = \ell_z" /> である。同様に、<InlineMath math="x" /> 軸のまわりの回転（<InlineMath math="\phi = (0, -z, y)" />）から <InlineMath math="m(y\dot{z} - z\dot{y}) = \ell_x" />、<InlineMath math="y" /> 軸のまわりの回転（<InlineMath math="\phi = (z, 0, -x)" />）から <InlineMath math="m(z\dot{x} - x\dot{z}) = \ell_y" /> が保存される。よって <InlineMath math="\ell" /> は一定である。</p>
                        <p className="mt-4">(2) 外積の性質から <InlineMath math="r \cdot (r \times \dot{r}) = 0" /> なので、すべての <InlineMath math="t" /> で <InlineMath math="r(t) \cdot \ell = 0" /> である。<InlineMath math="\ell" /> は一定の非零ベクトルなので、<InlineMath math="r(t)" /> は平面 <InlineMath math="\{r : r \cdot \ell = 0\}" /> 内にある。</p>
                        <p className="mt-4">(3) <InlineMath math="e(t) = r/|r|" /> とおく。<InlineMath math="\frac{d}{dt}|r| = (r \cdot \dot{r})/|r|" /> なので</p>
                        <BlockMath math="\dot{e} = \frac{|r|^2\dot{r} - (r \cdot \dot{r})r}{|r|^3}" />
                        <p>である。ベクトル三重積の公式 <InlineMath math="(r \times \dot{r}) \times r = |r|^2\dot{r} - (r \cdot \dot{r})r" /> から</p>
                        <BlockMath math="\dot{e} = \frac{(r \times \dot{r}) \times r}{|r|^3} = \frac{\ell \times r}{m|r|^3} = 0" />
                        <p>である。よって <InlineMath math="e" /> は一定のベクトル <InlineMath math="e_0" /> で、<InlineMath math="r(t) = |r(t)|e_0" /> は原点を通る直線上にある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
