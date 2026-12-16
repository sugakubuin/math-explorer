import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>アフィン接続の定義（3つの条件）と、クリストッフェル記号の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>アフィン接続は、<InlineMath math="(X,Y) \mapsto \nabla_XY" /> で、(1) <InlineMath math="X" /> について関数係数で線形、(2) <InlineMath math="Y" /> について <InlineMath math="\mathbb{R}" /> 線形、(3) 積の法則 <InlineMath math="\nabla_X(fY) = (Xf)Y + f\nabla_XY" /> を満たすものである（Definition 2.1-1）。クリストッフェル記号は <InlineMath math="\displaystyle \nabla_{\partial_i}\partial_j = \sum_k\Gamma^k_{ij}\partial_k" /> で定まる関数 <InlineMath math="\Gamma^k_{ij}" /> である（Definition 2.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>ねじれテンソルの定義を述べ、レビ＝チビタ接続を特徴づける2つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>ねじれテンソルは <InlineMath math="T(X,Y) = \nabla_XY - \nabla_YX - [X,Y]" /> である（Definition 2.2-1）。レビ＝チビタ接続は、ねじれなし（<InlineMath math="T = 0" />）かつ計量的（<InlineMath math="X\,g(Y,Z) = g(\nabla_XY,Z) + g(Y,\nabla_XZ)" />）なアフィン接続で、ただ1つ存在する（Theorem 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>曲線 <InlineMath math="c" /> に沿うベクトル場が平行であることの定義を述べよ。また、初期値を与えると平行なベクトル場がただ1つ定まる理由を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="DV/dt = 0" /> を満たすとき平行である（Definition 2.1-4）。成分で書くと <InlineMath math="dV^k/dt = -\sum\Gamma^k_{ij}(c(t))\,\dot c^iV^j" /> という線形常微分方程式で、係数が滑らかなので、初期値に対して区間全体で解がただ1つ存在する（Theorem 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>平面 <InlineMath math="\mathbb{R}^2" /> 上の計量 <InlineMath math="g = e^{2u(x,y)}(dx^2+dy^2)" /> のクリストッフェル記号をすべて求めよ。さらに <InlineMath math="u = -\log y" /> のとき、Example 2.3-3 と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_{ij} = e^{2u}\delta_{ij}" /> より <InlineMath math="\partial_kg_{ij} = 2u_ke^{2u}\delta_{ij}" /> である（<InlineMath math="u_k = \partial_ku" />）。Proposition 2.3-1 より</p>
                        <BlockMath math="\begin{aligned} \Gamma^k_{ij} &= \tfrac12e^{-2u}\bigl(2u_ie^{2u}\delta_{jk} + 2u_je^{2u}\delta_{ik} \\ &\qquad - 2u_ke^{2u}\delta_{ij}\bigr) \\ &= u_i\delta_{jk} + u_j\delta_{ik} - u_k\delta_{ij} \end{aligned}" />
                        <p>である。成分を書き下すと次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \Gamma^x_{xx} &= u_x, \quad \Gamma^x_{xy} = u_y, \quad \Gamma^x_{yy} = -u_x, \\ \Gamma^y_{xx} &= -u_y, \quad \Gamma^y_{xy} = u_x, \quad \Gamma^y_{yy} = u_y \end{aligned}" />
                        <p><InlineMath math="u = -\log y" /> では <InlineMath math="u_x = 0" />、<InlineMath math="u_y = -1/y" /> なので、<InlineMath math="\Gamma^x_{xy} = -1/y" />、<InlineMath math="\Gamma^y_{xx} = 1/y" />、<InlineMath math="\Gamma^y_{yy} = -1/y" /> で、他は <InlineMath math="0" /> である。これは Example 2.3-3 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="\mathbb{R}^3" /> の標準計量を球座標 <InlineMath math="(r,\theta,\phi)" /> で書き、ラプラシアン <InlineMath math="\Delta f" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g = dr^2 + r^2d\theta^2 + r^2\sin^2\theta\,d\phi^2" /> で <InlineMath math="\sqrt{\det g} = r^2\sin\theta" /> である。Proposition 2.4-2 より</p>
                        <BlockMath math="\begin{aligned} \Delta f &= \frac{1}{r^2\sin\theta}\Bigl[\partial_r(r^2\sin\theta\,f_r) \\ &\qquad + \partial_\theta(\sin\theta\,f_\theta) + \partial_\phi\Bigl(\frac{f_\phi}{\sin\theta}\Bigr)\Bigr] \\ &= f_{rr} + \frac2rf_r + \frac{1}{r^2}\Bigl(\frac{1}{\sin\theta}\partial_\theta(\sin\theta\,f_\theta) + \frac{f_{\phi\phi}}{\sin^2\theta}\Bigr) \end{aligned}" />
                        <p>である。最後の括弧は、Example 2.4-5 の球面のラプラシアンである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="S^2" /> の緯線 <InlineMath math="c(t) = (\theta_0,t)" />（<InlineMath math="0 \le t \le 2\pi" />）に沿って、<InlineMath math="V(0) = \partial_\theta" /> を平行移動せよ。1周して戻ったときのベクトルは、正規直交基底 <InlineMath math="(\partial_\theta,\ \partial_\phi/\sin\theta_0)" /> に関して、どれだけ回転しているか。</p>
                    <ExerciseSolution>
                        <p>Example 2.3-2 の記号で、平行の条件は次のとおりである（<InlineMath math="s = \sin\theta_0" />、<InlineMath math="\kappa = \cos\theta_0" />）。</p>
                        <BlockMath math="\begin{aligned} \dot V^\theta - s\kappa\,V^\phi &= 0, \\ \dot V^\phi + \frac{\kappa}{s}\,V^\theta &= 0 \end{aligned}" />
                        <p>第1式を微分して第2式を代入すると <InlineMath math="\ddot V^\theta = -\kappa^2V^\theta" /> となる。<InlineMath math="V^\theta(0) = 1" />、<InlineMath math="V^\phi(0) = 0" /> より</p>
                        <BlockMath math="V^\theta = \cos(\kappa t), \qquad V^\phi = -\frac{\sin(\kappa t)}{s}" />
                        <p>である。正規直交基底での成分は <InlineMath math="(V^\theta,\ sV^\phi) = (\cos\kappa t,\ -\sin\kappa t)" /> で、長さは <InlineMath math="1" /> のまま保たれる。<InlineMath math="t = 2\pi" /> では、ベクトルは基底に対して角 <InlineMath math="-2\pi\cos\theta_0" /> だけ回転している。赤道（<InlineMath math="\theta_0 = \pi/2" />）では回転せず、極に近い緯線ほど大きく回転する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>上半平面 <InlineMath math="\mathbb{H}^2" /> のラプラシアンが <InlineMath math="\Delta f = y^2(f_{xx}+f_{yy})" /> であることを示し、<InlineMath math="f = y^s" />（<InlineMath math="s" /> は実数）が <InlineMath math="\Delta f = s(s-1)f" /> を満たすことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_{ij} = y^{-2}\delta_{ij}" /> で <InlineMath math="\sqrt{\det g} = y^{-2}" />、<InlineMath math="g^{ij} = y^2\delta_{ij}" /> である。Proposition 2.4-2 より</p>
                        <BlockMath math="\begin{aligned} \Delta f &= y^2\Bigl[\partial_x\bigl(y^{-2}y^2f_x\bigr) + \partial_y\bigl(y^{-2}y^2f_y\bigr)\Bigr] \\ &= y^2(f_{xx}+f_{yy}) \end{aligned}" />
                        <p>である。<InlineMath math="f = y^s" /> では <InlineMath math="f_{xx} = 0" />、<InlineMath math="f_{yy} = s(s-1)y^{s-2}" /> なので、<InlineMath math="\Delta f = s(s-1)y^s = s(s-1)f" /> である。特に <InlineMath math="s = 0,1" /> では <InlineMath math="\Delta f = 0" /> で、<InlineMath math="1" /> と <InlineMath math="y" /> は調和関数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="(M,g_M)" /> と <InlineMath math="(N,g_N)" /> のリーマン多様体の積 <InlineMath math="M\times N" /> に、計量 <InlineMath math="g = g_M + g_N" /> を与える。<InlineMath math="M" /> の座標 <InlineMath math="(x^i)" /> と <InlineMath math="N" /> の座標 <InlineMath math="(y^a)" /> の組を <InlineMath math="M\times N" /> の座標とする。このとき、<InlineMath math="g" /> のレビ＝チビタ接続のクリストッフェル記号は、<InlineMath math="M" /> と <InlineMath math="N" /> のものと一致し、それ以外の成分は <InlineMath math="0" /> であることを証明せよ。また、これを用いて、曲線 <InlineMath math="(c_1(t),c_2(t))" /> に沿う平行移動は、各成分の曲線に沿う平行移動の組であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_{ij}" /> は <InlineMath math="x" /> だけ、<InlineMath math="g_{ab}" /> は <InlineMath math="y" /> だけの関数で、混合成分 <InlineMath math="g_{ia} = 0" /> である。Proposition 2.3-1 の公式を使う。添字がすべて <InlineMath math="M" /> の座標のとき、<InlineMath math="\Gamma^k_{ij}" /> の式には <InlineMath math="g_{jl},g_{il},g_{ij}" /> の <InlineMath math="x" /> での偏微分だけが現れ、<InlineMath math="g^{kl}" /> も <InlineMath math="M" /> の逆行列なので、<InlineMath math="M" /> のクリストッフェル記号に等しい。<InlineMath math="N" /> も同様である。</p>
                        <p>添字に <InlineMath math="M" /> の座標と <InlineMath math="N" /> の座標が混ざるとき、たとえば <InlineMath math="\Gamma^k_{ia}" /> では、公式の右辺に <InlineMath math="\partial_ig_{al} = 0" />、<InlineMath math="\partial_ag_{il}" /> は <InlineMath math="y" /> による <InlineMath math="g_{il}(x)" /> の微分なので <InlineMath math="0" />、<InlineMath math="\partial_lg_{ia} = 0" /> が現れる。<InlineMath math="g^{kl}" /> は上と同様にブロック対角なので、この成分は <InlineMath math="0" /> である。<InlineMath math="\Gamma^a_{ij}" />、<InlineMath math="\Gamma^i_{ab}" /> など、他の混合成分も同様に <InlineMath math="0" /> になる。</p>
                        <p>曲線 <InlineMath math="c = (c_1,c_2)" /> に沿うベクトル場 <InlineMath math="V = (V_1,V_2)" /> の共変微分は、Definition 2.1-3 の式で、混合成分が <InlineMath math="0" /> なので次のようになる。</p>
                        <BlockMath math="\frac{DV}{dt} = \Bigl(\frac{D_1V_1}{dt},\ \frac{D_2V_2}{dt}\Bigr)" />
                        <p>よって <InlineMath math="V" /> が平行であることは、<InlineMath math="V_1" /> が <InlineMath math="c_1" /> に沿って、<InlineMath math="V_2" /> が <InlineMath math="c_2" /> に沿って、それぞれ平行であることと同値である。初期値が与えられたとき平行移動の一意性（Theorem 2.1-1）から、平行移動は成分ごとの平行移動の組である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>リーマン多様体 <InlineMath math="(M,g)" /> のレビ＝チビタ接続 <InlineMath math="\nabla" /> について、任意のベクトル場 <InlineMath math="X,Y,Z" /> に対して次を証明せよ。</p>
                    <BlockMath math="(\mathcal{L}_Xg)(Y,Z) = g(\nabla_YX,Z) + g(Y,\nabla_ZX)" />
                    <p>特に <InlineMath math="X" /> がキリング場であることは、任意の <InlineMath math="Y,Z" /> について <InlineMath math="g(\nabla_YX,Z) + g(\nabla_ZX,Y) = 0" /> が成り立つことと同値である。</p>
                    <ExerciseSolution>
                        <p>4-6 多様体論 の Theorem 5.4-2 より <InlineMath math="(\mathcal{L}_Xg)(Y,Z) = X\,g(Y,Z) - g([X,Y],Z) - g(Y,[X,Z])" /> である。計量的の条件で <InlineMath math="X\,g(Y,Z) = g(\nabla_XY,Z) + g(Y,\nabla_XZ)" /> とし、ねじれなしより <InlineMath math="[X,Y] = \nabla_XY - \nabla_YX" />、<InlineMath math="[X,Z] = \nabla_XZ - \nabla_ZX" /> を代入する。</p>
                        <BlockMath math="\begin{aligned} (\mathcal{L}_Xg)(Y,Z) &= g(\nabla_XY,Z) + g(Y,\nabla_XZ) \\ &\quad - g(\nabla_XY - \nabla_YX,Z) - g(Y,\nabla_XZ - \nabla_ZX) \\ &= g(\nabla_YX,Z) + g(Y,\nabla_ZX) \end{aligned}" />
                        <p>が得られる。後半は、<InlineMath math="\mathcal{L}_Xg = 0" /> がこの式の右辺が <InlineMath math="0" /> であることと同値であることによる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>閉じた、連結な、向きづけられたリーマン多様体 <InlineMath math="M" /> 上の滑らかな関数 <InlineMath math="f" /> が、実数 <InlineMath math="\lambda" /> について <InlineMath math="\Delta f = \lambda f" /> を満たし、定数でないとする。このとき <InlineMath math="\lambda < 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 2.4-1 で <InlineMath math="h = f" /> とおくと</p>
                        <BlockMath math="\lambda\int_Mf^2\,dV = \int_Mf\,\Delta f\,dV = -\int_M|\mathrm{grad}\,f|^2\,dV" />
                        <p>である。<InlineMath math="f" /> は定数でなく、<InlineMath math="M" /> は連結なので、<InlineMath math="df \ne 0" /> となる点があり、そこの近傍で <InlineMath math="|\mathrm{grad}\,f| > 0" /> である。よって右辺は負である。一方 <InlineMath math="f \ne 0" /> より <InlineMath math="\int f^2\,dV > 0" /> なので、<InlineMath math="\lambda < 0" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
