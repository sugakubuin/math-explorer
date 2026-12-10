import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_6_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>余接空間の定義と、局所座標の基底 <InlineMath math="dx^i" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>余接空間 <InlineMath math="T_p^*M" /> は接空間 <InlineMath math="T_pM" /> の双対空間である。<InlineMath math="dx^i" /> は座標ベクトル <InlineMath math="\partial/\partial x^j" /> の双対基底で、<InlineMath math="dx^i(\partial/\partial x^j)" /> は <InlineMath math="i = j" /> のとき <InlineMath math="1" />、他は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>関数 <InlineMath math="f" /> の微分 <InlineMath math="df" /> の定義と、局所座標表示を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="df_p(v) = v(f)" /> で定まる1次形式である。座標では <InlineMath math="\displaystyle df = \sum(\partial f/\partial x^i)\,dx^i" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>テンソル場 <InlineMath math="T" /> のベクトル場 <InlineMath math="X" /> に沿うリー微分の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> のフロー <InlineMath math="\theta_t" /> による引き戻しを用いて、<InlineMath math="L_XT = \frac{d}{dt}\big|_{t=0}\theta_t^*T" /> と定める。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="f = x^2y + \sin z" /> の微分を求め、<InlineMath math="v = \partial_x + 2\,\partial_y" /> を点 <InlineMath math="(1,1,0)" /> で代入した値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="df = 2xy\,dx + x^2\,dy + \cos z\,dz" /> である。点 <InlineMath math="(1,1,0)" /> では <InlineMath math="2\,dx + dy + dz" /> なので、値は <InlineMath math="2 + 2 = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\omega = y\,dx + x\,dy" /> の、<InlineMath math="(0,0)" /> から <InlineMath math="(1,1)" /> までの曲線 <InlineMath math="\gamma(t) = (t, t^2)" /> に沿う線積分を求めよ。直線に沿う場合と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma^*\omega = t^2\,dt + t\cdot 2t\,dt = 3t^2\,dt" /> なので積分は <InlineMath math="1" /> である。直線 <InlineMath math="(t,t)" /> では <InlineMath math="2t\,dt" /> で、やはり <InlineMath math="1" /> である。<InlineMath math="\omega = d(xy)" /> なので、端点の値の差 <InlineMath math="1" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="X = x\,\partial_x" /> とする。<InlineMath math="L_X(dx)" /> と <InlineMath math="L_X(\partial_x)" /> を求め、<InlineMath math="dx(\partial_x) = 1" /> と整合することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L_X\,dx = d(Xx) = dx" /> である。<InlineMath math="L_X\partial_x = [x\,\partial_x, \partial_x] = -\partial_x" /> である。積の法則より <InlineMath math="L_X(dx(\partial_x)) = dx(\partial_x) + dx(-\partial_x) = 0" /> で、定数 <InlineMath math="1" /> の微分と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="g = dr\otimes dr + r^2\,d\theta\otimes d\theta" />（<InlineMath math="r > 0" />）について、<InlineMath math="L_{\partial_\theta}g" /> と <InlineMath math="L_{\partial_r}g" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>座標ベクトル場のフローは座標の平行移動なので、リー微分は係数の偏微分である。係数は <InlineMath math="\theta" /> によらないから <InlineMath math="L_{\partial_\theta}g = 0" /> である。<InlineMath math="r" /> で微分して <InlineMath math="L_{\partial_r}g = 2r\,d\theta\otimes d\theta" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="\mathbb{R}^2\setminus\{0\}" /> の1次形式 <InlineMath math="\omega = (x\,dy - y\,dx)/(x^2+y^2)" /> は、どんな滑らかな関数の微分でもないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega = df" /> と仮定する。単位円周を1周する <InlineMath math="\gamma(t) = (\cos t, \sin t)" />、<InlineMath math="0 \le t \le 2\pi" /> に対し、線積分の基本定理（Theorem 5.2-1）より</p>
                        <BlockMath math="\int_\gamma\omega = f(\gamma(2\pi)) - f(\gamma(0)) = 0" />
                        <p>である。一方 <InlineMath math="\gamma^*\omega = (\cos^2t + \sin^2t)\,dt = dt" /> なので、積分は <InlineMath math="2\pi" /> となり矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="\tau : \mathfrak{X}(M) \to C^\infty(M)" /> が和を保ち、<InlineMath math="\tau(fX) = f\,\tau(X)" /> を満たすとする。1次形式 <InlineMath math="\omega" /> で <InlineMath math="\tau(X) = \omega(X)" /> となるものがただ1つ存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X_p = 0" /> ならば <InlineMath math="\tau(X)(p) = 0" /> を示す。<InlineMath math="X" /> が <InlineMath math="p" /> の近傍 <InlineMath math="O" /> で <InlineMath math="0" /> なら、<InlineMath math="O" /> に台をもち <InlineMath math="\rho(p) = 1" /> の関数で <InlineMath math="\rho X = 0" /> なので <InlineMath math="\rho(p)\tau(X)(p) = 0" /> である。よって値は <InlineMath math="p" /> の近くの <InlineMath math="X" /> で決まる。座標で <InlineMath math="\displaystyle X = \sum a^i\partial_i" />、<InlineMath math="a^i(p) = 0" /> とし、<InlineMath math="a^i" />、<InlineMath math="\partial_i" /> を全体に広げると</p>
                        <BlockMath math="\tau(X)(p) = \sum_ia^i(p)\,\tau(\partial_i)(p) = 0" />
                        <p>である。したがって <InlineMath math="\omega_p(v) = \tau(X)(p)" />（<InlineMath math="X_p = v" />）が定まり、線形である。座標の成分 <InlineMath math="\omega_i = \tau(\partial_i)" /> は滑らかである。一意性は、任意の <InlineMath math="v" /> がベクトル場の値であることによる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>ベクトル場 <InlineMath math="X" />、<InlineMath math="(0,2)" /> 型テンソル場 <InlineMath math="g" /> に対し、次の式を示せ。</p>
                    <BlockMath math="\begin{aligned} (L_Xg)(Y,Z) &= X(g(Y,Z)) \\ &\quad - g([X,Y], Z) \\ &\quad - g(Y, [X,Z]) \end{aligned}" />
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> のフローを <InlineMath math="\theta_t" /> とする。引き戻しはテンソルへの代入と両立するので</p>
                        <BlockMath math="\begin{aligned} &\theta_t^*(g(Y,Z)) \\ &\quad = (\theta_t^*g)(\theta_t^*Y, \theta_t^*Z) \end{aligned}" />
                        <p>である。<InlineMath math="t = 0" /> で微分すると、左辺は <InlineMath math="X(g(Y,Z))" />、右辺は多重線形性より</p>
                        <BlockMath math="(L_Xg)(Y,Z) + g(L_XY, Z) + g(Y, L_XZ)" />
                        <p>となる。<InlineMath math="L_XY = [X,Y]" />（Theorem 5.4-1）を代入して移項する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
