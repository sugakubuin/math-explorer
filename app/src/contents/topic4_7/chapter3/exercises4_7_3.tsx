import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>測地線の定義を述べよ。また、測地線の速さが一定である理由を述べよ。</p>
                    <ExerciseSolution>
                        <p>曲線 <InlineMath math="\gamma" /> が <InlineMath math="D\gamma'/dt = 0" /> を満たすとき、測地線という（Definition 3.1-1）。このとき</p>
                        <BlockMath math="\frac{d}{dt}\,g(\gamma',\gamma') = 2\,g\!\left(\frac{D\gamma'}{dt},\gamma'\right) = 0" />
                        <p>なので、<InlineMath math="|\gamma'|" /> は一定である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>指数写像 <InlineMath math="\exp_p" /> の定義を述べ、<InlineMath math="d(\exp_p)_0" /> を求めよ。この結果から、<InlineMath math="\exp_p" /> について何がいえるか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\exp_p(v) = \gamma_v(1)" /> である（Definition 3.3-1）。<InlineMath math="\exp_p(tv) = \gamma_v(t)" /> なので <InlineMath math="d(\exp_p)_0(v) = \gamma_v'(0) = v" />、すなわち <InlineMath math="d(\exp_p)_0 = \mathrm{id}" /> である。したがって、逆関数定理により、<InlineMath math="\exp_p" /> は原点の近傍から <InlineMath math="p" /> の近傍への微分同相である（Theorem 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>ホップ＝リノウの定理の4つの同値な条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>連結なリーマン多様体 <InlineMath math="M" /> について、次は同値である（Theorem 3.4-1）。(a) <InlineMath math="(M,d)" /> が距離空間として完備。(b) 有界な閉集合がコンパクト。(c) ある点 <InlineMath math="p" /> で <InlineMath math="\exp_p" /> が <InlineMath math="T_pM" /> 全体で定義される。(d) すべての測地線が <InlineMath math="\mathbb{R}" /> 全体で定義される（測地的完備）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>上半平面 <InlineMath math="\mathbb{H}^2" />（計量 <InlineMath math="g = (dx^2+dy^2)/y^2" />）で、<InlineMath math="c" /> を定数として、曲線 <InlineMath math="\gamma(t) = (c,e^t)" /> が単位速さの測地線であることを示せ。また、点 <InlineMath math="(c,a)" /> と <InlineMath math="(c,b)" />（<InlineMath math="0 < a < b" />）の距離を求めよ。</p>
                    <ExerciseSolution>
                        <p>クリストッフェル記号は <InlineMath math="\Gamma^x_{xy} = -1/y" />、<InlineMath math="\Gamma^y_{xx} = 1/y" />、<InlineMath math="\Gamma^y_{yy} = -1/y" /> で、他は <InlineMath math="0" /> である（Example 2.3-3）。<InlineMath math="x = c" />、<InlineMath math="y = e^t" /> のとき、<InlineMath math="x' = 0" /> なので、測地線方程式は次のようになる。</p>
                        <BlockMath math="\begin{aligned} x'' + 2\Gamma^x_{xy}x'y' &= 0, \\ y'' + \Gamma^y_{yy}(y')^2 &= e^t - \frac{e^{2t}}{e^t} = 0 \end{aligned}" />
                        <p>両方とも成り立つので、<InlineMath math="\gamma" /> は測地線である。速さは <InlineMath math="|\gamma'| = e^t/e^t = 1" /> である。<InlineMath math="(c,a) = \gamma(\log a)" />、<InlineMath math="(c,b) = \gamma(\log b)" /> で、<InlineMath math="\gamma" /> は単位速さなので、この間の長さは <InlineMath math="\log(b/a)" /> である。</p>
                        <p>この距離が、実際に <InlineMath math="\log(b/a)" /> に等しいことは、2点を結ぶ任意の曲線 <InlineMath math="(x(t),y(t))" /> について <InlineMath math="\int\sqrt{x'^2+y'^2}/y\,dt \ge \int|y'|/y\,dt \ge \log(b/a)" /> が成り立つことから従う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="S^2" /> の球座標 <InlineMath math="(\theta,\phi)" /> で、単位速さの測地線 <InlineMath math="(\theta(t),\phi(t))" /> について、<InlineMath math="\sin^2\theta\,\dot\phi = c" /> が定数であることを示し、<InlineMath math="\sin\theta \ge |c|" /> が成り立つことを示せ。また <InlineMath math="c = 0" /> のとき、測地線は子午線であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\partial_\phi" /> はキリング場で、<InlineMath math="g(\gamma',\partial_\phi) = \sin^2\theta\,\dot\phi" /> であるから、Proposition 3.2-3 より定数 <InlineMath math="c" /> である。単位速さなので <InlineMath math="\dot\theta^2 + \sin^2\theta\,\dot\phi^2 = 1" /> で、<InlineMath math="\dot\phi = c/\sin^2\theta" /> を代入すると、次を得る。</p>
                        <BlockMath math="\dot\theta^2 = 1 - \frac{c^2}{\sin^2\theta}" />
                        <p>左辺は <InlineMath math="0" /> 以上なので、<InlineMath math="\sin^2\theta \ge c^2" />、すなわち <InlineMath math="\sin\theta \ge |c|" /> である。<InlineMath math="c = 0" /> のとき <InlineMath math="\dot\phi = 0" /> なので、<InlineMath math="\phi" /> は一定で、測地線は子午線（の一部）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>円柱 <InlineMath math="M = S^1\times\mathbb{R}" />（計量 <InlineMath math="d\theta^2 + dz^2" />、<InlineMath math="\theta" /> は <InlineMath math="2\pi" /> を法とする）について、<InlineMath math="p = (0,0)" /> での指数写像を求めよ。さらに <InlineMath math="q = (\pi,0)" /> に対し、<InlineMath math="\exp_p(v) = q" /> となる <InlineMath math="v" /> をすべて求め、<InlineMath math="p" /> から <InlineMath math="q" /> への最短測地線をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>局所的にユークリッド計量なので、測地線は <InlineMath math="\gamma_v(t) = (v_1t \bmod 2\pi,\ v_2t)" /> で、<InlineMath math="\exp_p(v) = (v_1 \bmod 2\pi,\ v_2)" /> である。<InlineMath math="\exp_p(v) = (\pi,0)" /> となるのは <InlineMath math="v_2 = 0" />、<InlineMath math="v_1 \in \pi + 2\pi\mathbb{Z}" /> のときで、<InlineMath math="|v| = |v_1|" /> は <InlineMath math="v_1 = \pm\pi" /> で最小となる。</p>
                        <p>Theorem 3.4-1 より、完備な <InlineMath math="M" /> では、最短測地線は <InlineMath math="\exp_p(v)" />（<InlineMath math="|v| = d(p,q)" />）の形である。<InlineMath math="p" /> から <InlineMath math="q" /> への曲線の長さは <InlineMath math="\pi" /> 以上で（<InlineMath math="\theta" /> の変化量が <InlineMath math="\pi" /> 以上）、<InlineMath math="v = (\pm\pi,0)" /> の測地線がこれを達成する。よって <InlineMath math="d(p,q) = \pi" /> で、最短測地線は、円周を左回りと右回りに半周する2本である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>次の部分多様体は、誘導計量について測地的完備か。理由とともに答えよ。</p>
                    <p>(1) <InlineMath math="\mathbb{R}^3" /> の放物面 <InlineMath math="\{z = x^2+y^2\}" /></p>
                    <p>(2) <InlineMath math="\mathbb{R}^3" /> の <InlineMath math="\{z = 0,\ 0 < x^2+y^2 < 1\}" /></p>
                    <p>(3) <InlineMath math="S^2" /> の開半球 <InlineMath math="\{z > 0\}" /></p>
                    <ExerciseSolution>
                        <p>(1) 放物面は、連続関数 <InlineMath math="z - x^2 - y^2" /> の零点集合として、<InlineMath math="\mathbb{R}^3" /> の閉集合で、埋め込まれた曲面である。<InlineMath math="\mathbb{R}^3" /> は完備なので、Proposition 3.4-1 より完備である。</p>
                        <p>(2) 閉集合でない。実際、点 <InlineMath math="(1/2,0,0)" /> から原点へ向かう直線は、測地線 <InlineMath math="t \mapsto ((1-t)/2,0,0)" /> で、<InlineMath math="t = 1" /> で原点に達して、それ以上延ばせない。よって完備でない。</p>
                        <p>(3) 赤道上の点を通る子午線は <InlineMath math="S^2" /> の測地線で、北極から南へ向かう単位速さの測地線は、時刻 <InlineMath math="\pi/2" /> で赤道に達して開半球から出る。よって完備でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>回転面の計量 <InlineMath math="g = dr^2 + f(r)^2d\phi^2" />（<InlineMath math="f > 0" />）で、曲線 <InlineMath math="r = r_0" /> が（適当にパラメータ付けして）測地線であるための必要十分条件は <InlineMath math="f'(r_0) = 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 2.3-1 より、<InlineMath math="\Gamma^r_{\phi\phi} = -ff'" />、<InlineMath math="\Gamma^\phi_{r\phi} = f'/f" /> （<InlineMath math="\Gamma^\phi_{\phi r}" /> も同じ値）で、他の成分は <InlineMath math="0" /> である。測地線方程式は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \ddot r - ff'\,\dot\phi^2 &= 0, \\ \ddot\phi + \frac{2f'}{f}\,\dot r\dot\phi &= 0 \end{aligned}" />
                        <p>曲線 <InlineMath math="r = r_0" /> を <InlineMath math="\phi = \phi(t)" /> でパラメータ付けする。このとき <InlineMath math="\dot r = \ddot r = 0" /> なので、第1式は <InlineMath math="f(r_0)f'(r_0)\dot\phi^2 = 0" />、第2式は <InlineMath math="\ddot\phi = 0" /> となる。したがって、測地線であるならば、<InlineMath math="\phi" /> は一次関数で、<InlineMath math="\dot\phi \ne 0" /> が定数なので、<InlineMath math="f(r_0)f'(r_0) = 0" /> すなわち <InlineMath math="f'(r_0) = 0" /> である。逆に <InlineMath math="f'(r_0) = 0" /> ならば、<InlineMath math="r = r_0" />、<InlineMath math="\phi = \omega t" /> は両式を満たす。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>完備なリーマン多様体 <InlineMath math="M" /> の任意のキリング場 <InlineMath math="X" /> は、完備なベクトル場であること、すなわち、すべての積分曲線がすべての時刻で定義されることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c : (a,b) \to M" /> を <InlineMath math="X" /> の最大積分曲線とし、<InlineMath math="b < \infty" /> と仮定して矛盾を導く（<InlineMath math="a > -\infty" /> も同様）。Lemma 3.2-2 より、<InlineMath math="g(\nabla_XX,X) = 0" /> である。したがって <InlineMath math="c" /> に沿って</p>
                        <BlockMath math="\frac{d}{dt}\,g(X,X) = 2\,g(\nabla_XX,X) = 0" />
                        <p>で、<InlineMath math="|X|" /> は一定値 <InlineMath math="s" /> をとる。よって <InlineMath math="c" /> の長さは <InlineMath math="s(b-t)" /> で、有限である。<InlineMath math="d(c(t),c(t'))\le s|t-t'|" /> なので、<InlineMath math="c(t)" /> は <InlineMath math="t \to b" /> でコーシー列となり、Theorem 3.4-1 より、<InlineMath math="q \in M" /> に収束する。</p>
                        <p><InlineMath math="q" /> の近傍 <InlineMath math="U" /> と <InlineMath math="\varepsilon > 0" /> があって、<InlineMath math="U" /> の任意の点を始点とする <InlineMath math="X" /> の積分曲線は <InlineMath math="(-\varepsilon,\varepsilon)" /> で存在する（4-6 多様体論 の Theorem 4.3-1 の局所フロー）。<InlineMath math="c(t_1) \in U" /> かつ <InlineMath math="b - t_1 < \varepsilon" /> となる <InlineMath math="t_1" /> をとると、<InlineMath math="c" /> は <InlineMath math="t_1 + \varepsilon > b" /> まで延長でき、<InlineMath math="c" /> の最大性に反する。よって <InlineMath math="b = \infty" /> で、<InlineMath math="X" /> は完備である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="B_\varepsilon(p)" /> を測地球とし、<InlineMath math="r(x) = d(p,x)" /> とおく。このとき <InlineMath math="r" /> は <InlineMath math="B_\varepsilon(p)\setminus\{p\}" /> で滑らかで、<InlineMath math="|\nabla r| = 1" /> であり、<InlineMath math="\nabla r" /> の積分曲線は、<InlineMath math="p" /> から出る単位速さの測地線であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-2 より、<InlineMath math="B_\varepsilon(p)" /> で <InlineMath math="r(\exp_p(v)) = |v|" /> なので、<InlineMath math="r = |\exp_p^{-1}(\cdot)|" /> で、<InlineMath math="v \ne 0" /> で滑らかである。測地極座標 <InlineMath math="(r,u)" /> で、Corollary 3.3-1 より、<InlineMath math="\partial_r = \gamma_u'(r)" /> は単位ベクトルで、測地球面 <InlineMath math="S_r(p)" /> の接ベクトル <InlineMath math="w" /> と直交する。</p>
                        <p>一方、<InlineMath math="dr(\partial_r) = 1" /> で、<InlineMath math="w" /> は <InlineMath math="r" /> の等位面に接するので <InlineMath math="dr(w) = 0" /> である。すべての <InlineMath math="Y" /> について <InlineMath math="g(\partial_r,Y) = dr(Y)" /> が成り立つ（<InlineMath math="Y = \partial_r" /> と <InlineMath math="Y = w" /> で確かめれば十分）ので、<InlineMath math="\nabla r = \partial_r" /> である。よって <InlineMath math="|\nabla r| = 1" /> である。<InlineMath math="\nabla r" /> の積分曲線は、<InlineMath math="r" /> が <InlineMath math="1" /> の割合で増え、<InlineMath math="u" /> が一定の曲線、すなわち <InlineMath math="t \mapsto \gamma_u(t)" /> で、単位速さの測地線である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
