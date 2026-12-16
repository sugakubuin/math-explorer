import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>リーマン曲率テンソルの定義を述べ、4つの対称性（反対称性が2つ、ビアンキ恒等式、対組の対称性）を挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R(X,Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X,Y]}Z" /> である（Definition 4.1-1）。<InlineMath math="R(X,Y,Z,W) = g(R(X,Y)Z,W)" /> とおくと、<InlineMath math="R(X,Y,Z,W) = -R(Y,X,Z,W)" />、<InlineMath math="R(X,Y,Z,W) = -R(X,Y,W,Z)" />、<InlineMath math="R(X,Y)Z + R(Y,Z)X + R(Z,X)Y = 0" />、<InlineMath math="R(X,Y,Z,W) = R(Z,W,X,Y)" /> が成り立つ（Proposition 4.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>断面曲率の定義を述べ、<InlineMath math="\mathbb{R}^n" />、<InlineMath math="S^n" />、<InlineMath math="\mathbb{H}^n" /> の断面曲率を答えよ。</p>
                    <ExerciseSolution>
                        <p>平面 <InlineMath math="\sigma" /> の基底 <InlineMath math="X,Y" /> に対し、<InlineMath math="K(\sigma) = g(R(X,Y)Y,X)/(|X|^2|Y|^2 - g(X,Y)^2)" /> である（Definition 4.2-1）。<InlineMath math="\mathbb{R}^n" /> では <InlineMath math="0" />、<InlineMath math="S^n" /> では <InlineMath math="1" />、<InlineMath math="\mathbb{H}^n" /> では <InlineMath math="-1" /> である（Example 4.2-1、Example 4.2-3、Example 4.2-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>リッチテンソルとスカラー曲率の定義を述べ、<InlineMath math="S^n" /> のスカラー曲率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \mathrm{Ric}(Y,Z) = \sum_ig(R(e_i,Y)Z,e_i)" />、<InlineMath math="\displaystyle S = \sum_i\mathrm{Ric}(e_i,e_i)" /> である（Definition 4.3-1、Definition 4.3-2）。<InlineMath math="S^n" /> では <InlineMath math="\mathrm{Ric} = (n-1)g" /> なので、<InlineMath math="S = n(n-1)" /> である（Example 4.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>上半平面 <InlineMath math="\mathbb{H}^2" />（<InlineMath math="g = (dx^2+dy^2)/y^2" />）で、<InlineMath math="R(\partial_x,\partial_y)\partial_y" /> を、クリストッフェル記号から直接計算し、断面曲率が <InlineMath math="-1" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Gamma^x_{xy} = -1/y" />、<InlineMath math="\Gamma^y_{xx} = 1/y" />、<InlineMath math="\Gamma^y_{yy} = -1/y" /> で、他は <InlineMath math="0" /> である。Definition 4.1-2 の公式で <InlineMath math="(i,j,k) = (x,y,y)" /> とすると、<InlineMath math="l = x" /> の成分は</p>
                        <BlockMath math="\begin{aligned} R^x{}_{yxy} &= \partial_x\Gamma^x_{yy} - \partial_y\Gamma^x_{xy} + \Gamma^y_{yy}\Gamma^x_{xy} - \Gamma^x_{xy}\Gamma^x_{yx} \\ &= 0 - \frac{1}{y^2} + \frac{1}{y^2} - \frac{1}{y^2} = -\frac{1}{y^2} \end{aligned}" />
                        <p>である。<InlineMath math="l = y" /> の成分は <InlineMath math="0" /> である。よって <InlineMath math="R(\partial_x,\partial_y)\partial_y = -y^{-2}\partial_x" /> で、<InlineMath math="g(R(\partial_x,\partial_y)\partial_y,\partial_x) = -y^{-4}" /> である。分母は <InlineMath math="g_{xx}g_{yy} = y^{-4}" /> なので、<InlineMath math="K = -1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>積 <InlineMath math="S^2\times\mathbb{R}" /> を、積計量で考える。リッチテンソルとスカラー曲率を求め、アインシュタイン多様体でないことを示せ。また、<InlineMath math="\mathbb{R}" /> 方向を含む平面の断面曲率を求めよ。</p>
                    <ExerciseSolution>
                        <p>積の曲率テンソルは、各因子の曲率テンソルの直和である（Example 4.3-3）。<InlineMath math="\mathbb{R}" /> は平坦で <InlineMath math="\mathrm{Ric}_\mathbb{R} = 0" />、<InlineMath math="S^2" /> では <InlineMath math="\mathrm{Ric} = g_{S^2}" /> なので、<InlineMath math="\mathrm{Ric} = g_{S^2} \oplus 0" /> で、スカラー曲率は <InlineMath math="S = 2" /> である。</p>
                        <p><InlineMath math="\mathrm{Ric} = \lambda g" /> なら、<InlineMath math="\mathbb{R}" /> 方向のベクトル <InlineMath math="\partial_t" /> で <InlineMath math="0 = \lambda" />、<InlineMath math="S^2" /> 方向で <InlineMath math="1 = \lambda" /> となり矛盾する。よってアインシュタイン多様体でない。<InlineMath math="\partial_t" /> を含む平面の断面曲率は、<InlineMath math="R(\cdot,\partial_t)\partial_t = 0" /> と、<InlineMath math="R(\partial_t,\cdot) = 0" /> より、すべて <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>単位球面 <InlineMath math="S^2 \subset \mathbb{R}^3" /> で、<InlineMath math="p" /> と <InlineMath math="v \perp p" />、<InlineMath math="|v| = 1" />、<InlineMath math="w \perp p,v" />、<InlineMath math="w \ne 0" /> をとる。<InlineMath math="S^2" /> の指数写像は <InlineMath math="\exp_p(u) = \cos|u|\, p + \sin|u|\, u/|u|" /> で与えられる（Example 3.3-2）。この式から <InlineMath math="J(t) = d(\exp_p)_{tv}(tw)" /> を求めよ。さらに、<InlineMath math="\gamma_v(t_0)" />（<InlineMath math="t_0 > 0" />）が <InlineMath math="p" /> の共役点であることは、<InlineMath math="d(\exp_p)_{t_0 v}" /> が正則でないことと同値である（Proposition 4.4-2）。これを用いて、測地線 <InlineMath math="\gamma_v" /> に沿った最初の共役点を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\exp_p(u) = \cos|u|\,p + \sin|u|\,u/|u|" /> で、<InlineMath math="u = t(v+sw)" /> とする。<InlineMath math="|u| = t\sqrt{1+s^2}" /> は、<InlineMath math="s = 0" /> で <InlineMath math="s" /> について臨界的なので、<InlineMath math="s" /> による微分で、<InlineMath math="|u|" /> の微分を含む項は消える。</p>
                        <BlockMath math="J(t) = \frac{\partial}{\partial s}\Bigl|_{s=0}\exp_p(t(v+sw)) = \sin t\;w" />
                        <p>である（<InlineMath math="u/|u| = (v+sw)/\sqrt{1+s^2}" /> の <InlineMath math="s" /> による微分は <InlineMath math="w" />）。<InlineMath math="J(t) = 0" /> となる最小の <InlineMath math="t > 0" /> は <InlineMath math="t = \pi" /> である。</p>
                        <p>この <InlineMath math="t" /> で <InlineMath math="d(\exp_p)_{tv}" /> が退化するかを確かめる。<InlineMath math="T_pS^2" /> の基底 <InlineMath math="v,w" /> の像は、<InlineMath math="d(\exp_p)_{tv}(v) = \gamma_v'(t)" />（単位ベクトル）と、<InlineMath math="d(\exp_p)_{tv}(w) = J(t)/t = (\sin t/t)\,w" /> である。<InlineMath math="w" /> は <InlineMath math="\gamma_v'(t) = -\sin t\,p+\cos t\,v" /> と直交する。<InlineMath math="0<t<\pi" /> では <InlineMath math="\sin t/t \ne 0" /> なので、2つの像は直交する非零ベクトルで、一次独立となり、<InlineMath math="d(\exp_p)_{tv}" /> は正則である。<InlineMath math="t = \pi" /> では <InlineMath math="d(\exp_p)_{\pi v}(w) = 0" /> で退化する。したがって、最初の共役点は <InlineMath math="\gamma_v(\pi) = -p" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbb{R}^2" /> で、<InlineMath math="X(0) = a = (a_1,a_2)" />、<InlineMath math="(\nabla X)_0 = \begin{pmatrix}0 & -b\\ b & 0\end{pmatrix}" /> となるキリング場 <InlineMath math="X" /> を求め、<InlineMath math="\mathbb{R}^2" /> のキリング場全体の次元が <InlineMath math="3" /> であることを導け。ただし、連結なリーマン多様体上のキリング場 <InlineMath math="X" /> は、1点 <InlineMath math="p" /> での値 <InlineMath math="X(p)" /> と <InlineMath math="(\nabla X)_p" /> で決まることを用いてよい（Theorem 4.4-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X = (a_1 - by,\ a_2 + bx)" /> を考える。<InlineMath math="\partial_iX_j + \partial_jX_i = 0" /> が成り立つので、<InlineMath math="\mathcal{L}_Xg = 0" /> で、キリング場である。なお、キリング方程式は <InlineMath math="g(\nabla_YX,Z)+g(Y,\nabla_ZX) = 0" /> と同値で、<InlineMath math="(\nabla X)_0" /> は交代行列になる。そのため、<InlineMath math="(\nabla X)_0" /> の与え方は、<InlineMath math="b" /> 1つの自由度だけである。<InlineMath math="X(0) = a" />、<InlineMath math="(\nabla X)_0 = (\partial_jX_i)" /> が与えられた行列になる。Theorem 4.4-1 より、キリング場は <InlineMath math="(X(0),(\nabla X)_0)" /> で決まるので、すべてのキリング場がこの形である。パラメータは <InlineMath math="a_1,a_2,b" /> の3つなので、次元は <InlineMath math="3 = 2\cdot3/2" /> で、上限に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>リーマン多様体 <InlineMath math="(M,g_1)" /> と <InlineMath math="(N,g_2)" /> の積 <InlineMath math="M\times N" />（積計量 <InlineMath math="g = g_1 + g_2" />）で、各因子から持ち上げたベクトル場 <InlineMath math="X_1,Y_1,Z_1" />（<InlineMath math="M" /> から）、<InlineMath math="X_2,Y_2,Z_2" />（<InlineMath math="N" /> から）について、次を証明せよ。</p>
                    <p>(1) <InlineMath math="R(X_1,Y_1)Z_1 = R^M(X_1,Y_1)Z_1" /> で、<InlineMath math="R(X_1,Y_2) = 0" /> である。</p>
                    <p>(2) <InlineMath math="\mathrm{Ric} = \mathrm{Ric}^M \oplus \mathrm{Ric}^N" /> で、<InlineMath math="X_1,Y_2" /> が張る平面の断面曲率は <InlineMath math="0" /> である。</p>
                    <ExerciseSolution>
                        <p>接続 <InlineMath math="\widetilde\nabla" /> を、持ち上げたベクトル場に対し <InlineMath math="\widetilde\nabla_{X_1}Y_1 = \nabla^M_{X_1}Y_1" />、<InlineMath math="\widetilde\nabla_{X_2}Y_2 = \nabla^N_{X_2}Y_2" />、<InlineMath math="\widetilde\nabla_{X_1}Y_2 = \widetilde\nabla_{X_2}Y_1 = 0" /> として、関数係数の線形性と積の法則で拡張して定める。<InlineMath math="[X_1,Y_2] = 0" /> なので、ねじれなしは各因子のねじれなしと一致する。計量的の条件も、各因子で成り立ち、混合項は、<InlineMath math="g(X_1,Y_2) = 0" /> より成り立つ。よってレビ＝チビタ接続の一意性（Theorem 2.2-1）から、<InlineMath math="\widetilde\nabla = \nabla" /> である。</p>
                        <p>(1) <InlineMath math="R(X_1,Y_1)Z_1 = \nabla_{X_1}\nabla_{Y_1}Z_1 - \nabla_{Y_1}\nabla_{X_1}Z_1 - \nabla_{[X_1,Y_1]}Z_1" /> で、すべての項は <InlineMath math="M" /> 内の式なので、<InlineMath math="R^M(X_1,Y_1)Z_1" /> に等しい。<InlineMath math="R(X_1,Y_2)Z_1" /> では、<InlineMath math="[X_1,Y_2] = 0" /> で、<InlineMath math="\nabla_{Y_2}Z_1 = 0" /> かつ <InlineMath math="\nabla_{X_1}Z_1" /> が <InlineMath math="M" /> から持ち上げたベクトル場なので <InlineMath math="\nabla_{Y_2}\nabla_{X_1}Z_1 = 0" /> となり、<InlineMath math="R(X_1,Y_2)Z_1 = 0 - 0 - 0 = 0" /> である。<InlineMath math="Z_2" /> についても同様である。</p>
                        <p>(2) 正規直交基底を、各因子の正規直交基底の和集合ととると、(1) より、トレースは各因子のトレースの和で、リッチテンソルは直和になる。<InlineMath math="g(R(X_1,Y_2)Y_2,X_1) = 0" /> なので、断面曲率は <InlineMath math="0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>断面曲率が <InlineMath math="0" /> 以下であるリーマン多様体で、測地線 <InlineMath math="\gamma" /> に沿う <InlineMath math="J(0) = 0" /> のヤコビ場 <InlineMath math="J" /> は、すべての <InlineMath math="t \ge 0" /> で <InlineMath math="|J(t)| \ge t\,|J'(0)|" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="J'(0) = 0" /> なら <InlineMath math="J \equiv 0" /> で自明である。<InlineMath math="J'(0) \ne 0" /> とする。<InlineMath math="J(t) = tJ'(0) + O(t^2)" /> で、<InlineMath math="J \ne 0" /> が <InlineMath math="(0,\infty)" /> 上で成り立つ（Proposition 4.4-3）。<InlineMath math="h = |J|" /> とおくと、<InlineMath math="(0,\infty)" /> で滑らかで、</p>
                        <BlockMath math="\begin{aligned} h'' &= \frac{|J'|^2 + g(J'',J)}{h} - \frac{g(J,J')^2}{h^3} \\ &\ge \frac{g(J'',J)}{h} = -\frac{g(R(J,\gamma')\gamma',J)}{h} \\ &\ge 0 \end{aligned}" />
                        <p>である（コーシー＝シュワルツの不等式 <InlineMath math="g(J,J')^2 \le h^2|J'|^2" /> と、断面曲率が <InlineMath math="0" /> 以下であることによる）。したがって <InlineMath math="h'" /> は単調非減少で、<InlineMath math="h(t) = t|J'(0)| + O(t^2)" /> より <InlineMath math="h'(0^+) = |J'(0)|" /> である。よって <InlineMath math="h'(t) \ge |J'(0)|" /> で、<InlineMath math="h(0^+) = 0" /> と合わせて <InlineMath math="\displaystyle h(t) = \int_0^th'\,ds \ge t\,|J'(0)|" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>断面曲率が定数 <InlineMath math="\kappa > 0" /> の <InlineMath math="n" /> 次元リーマン多様体で、単位速さの測地線 <InlineMath math="\gamma" /> に沿う <InlineMath math="J(0) = 0" /> のヤコビ場 <InlineMath math="J" /> がゼロになる時刻 <InlineMath math="t_0 > 0" /> は、<InlineMath math="t_0 \in (\pi/\sqrt\kappa)\mathbb{Z}" /> に限ることを証明せよ。したがって、最初の共役点は <InlineMath math="\gamma(\pi/\sqrt\kappa)" /> である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma'" /> と、それに直交する平行な単位ベクトル場 <InlineMath math="E_2,\ldots,E_n" /> からなる、<InlineMath math="\gamma" /> に沿う平行な正規直交基底をとる。<InlineMath math="\displaystyle J = \sum_ia_i(t)E_i" />（<InlineMath math="E_1 = \gamma'" />）と書く。Proposition 4.2-2 より <InlineMath math="\displaystyle R(J,\gamma')\gamma' = \kappa\bigl(J - g(J,\gamma')\gamma'\bigr) = \kappa\sum_{i\ge2}a_iE_i" /> なので、ヤコビ方程式は次のようになる。</p>
                        <BlockMath math="a_1'' = 0, \qquad a_i'' + \kappa\,a_i = 0 \quad (i \ge 2)" />
                        <p><InlineMath math="J(0) = 0" /> より、<InlineMath math="a_1 = bt" />、<InlineMath math="a_i = c_i\sin(\sqrt\kappa\,t)/\sqrt\kappa" /> である。<InlineMath math="J(t_0) = 0" /> とすると、<InlineMath math="a_1(t_0) = bt_0 = 0" /> から <InlineMath math="b = 0" /> である。<InlineMath math="J \not\equiv 0" /> なので、ある <InlineMath math="c_i \ne 0" /> があり、<InlineMath math="\sin(\sqrt\kappa\,t_0) = 0" />、すなわち <InlineMath math="t_0 \in (\pi/\sqrt\kappa)\mathbb{Z}" /> である。逆に、<InlineMath math="t_0 = \pi/\sqrt\kappa" /> では、<InlineMath math="J = \sin(\sqrt\kappa\,t)E_2/\sqrt\kappa" /> が <InlineMath math="J(0) = J(t_0) = 0" /> を満たすので、<InlineMath math="\gamma(t_0)" /> は共役点である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
