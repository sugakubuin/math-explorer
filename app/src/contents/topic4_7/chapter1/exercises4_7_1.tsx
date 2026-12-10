import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_7_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>多様体上のリーマン計量の定義と、リーマン距離の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>リーマン計量は、滑らかな対称 <InlineMath math="(0,2)" /> テンソル場 <InlineMath math="g" /> で、各点 <InlineMath math="p" /> で <InlineMath math="g_p" /> が <InlineMath math="T_pM" /> 上の内積（正定値）になるものである（Definition 1.1-1）。連結なリーマン多様体の2点 <InlineMath math="p,q" /> に対し、リーマン距離は <InlineMath math="p" /> から <InlineMath math="q" /> への区分的に滑らかな曲線の長さ <InlineMath math="\int|c'|\,dt" /> の下限である（Definition 1.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>リーマン多様体の間の写像が、等長写像、局所等長写像であることの定義をそれぞれ述べ、違いを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f : (M,g) \to (N,h)" /> が局所等長写像であるとは、局所微分同相で <InlineMath math="f^*h = g" />、すなわち <InlineMath math="h(df\,v,df\,w) = g(v,w)" /> を満たすことである。さらに <InlineMath math="f" /> が微分同相ならば等長写像である（Definition 1.3-2）。局所等長写像は単射とは限らない。たとえば <InlineMath math="(s,t)\mapsto(\cos s,\sin s,t)" /> は平面から円柱への局所等長写像だが、等長写像ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>キリング場の定義を述べ、局所座標での条件（キリング方程式）を書け。</p>
                    <ExerciseSolution>
                        <p>リーマン計量 <InlineMath math="g" /> に対し <InlineMath math="\mathcal{L}_Xg = 0" /> を満たすベクトル場 <InlineMath math="X" /> がキリング場である（Definition 1.4-1）。局所座標で次が成り立つことと同値である（Proposition 1.4-2）。</p>
                        <BlockMath math="X^k\frac{\partial g_{ij}}{\partial x^k} + g_{kj}\frac{\partial X^k}{\partial x^i} + g_{ik}\frac{\partial X^k}{\partial x^j} = 0" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>上半平面 <InlineMath math="\mathbb{H}^2" /> の曲線 <InlineMath math="c(t) = (\cos t,\sin t)" />（<InlineMath math="\pi/4 \le t \le 3\pi/4" />）の長さを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c'(t) = (-\sin t,\cos t)" /> のユークリッドの長さは <InlineMath math="1" /> で、<InlineMath math="y = \sin t" /> なので、計量での速さは <InlineMath math="1/\sin t" /> である。よって次を得る。</p>
                        <BlockMath math="L(c) = \int_{\pi/4}^{3\pi/4}\frac{dt}{\sin t} = \Bigl[\log\tan\frac t2\Bigr]_{\pi/4}^{3\pi/4}" />
                        <p><InlineMath math="\tan(3\pi/8) = \sqrt2+1" />、<InlineMath math="\tan(\pi/8) = \sqrt2-1" /> なので、</p>
                        <BlockMath math="L(c) = \log\frac{\sqrt2+1}{\sqrt2-1} = \log(3+2\sqrt2) = 2\log(1+\sqrt2)" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="\mathbb{R}^3" /> の標準計量を球座標 <InlineMath math="(r,\theta,\phi)" /> で表し、体積形式を求めよ。それを用いて半径 <InlineMath math="R" /> の球の体積を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x,y,z) = (r\sin\theta\cos\phi,\ r\sin\theta\sin\phi,\ r\cos\theta)" /> に対し、<InlineMath math="\partial_r,\partial_\theta,\partial_\phi" /> は互いに直交し、長さはそれぞれ <InlineMath math="1,\ r,\ r\sin\theta" /> である。したがって</p>
                        <BlockMath math="g = dr^2 + r^2d\theta^2 + r^2\sin^2\theta\,d\phi^2" />
                        <p>で、<InlineMath math="\det g_{ij} = r^4\sin^2\theta" /> より <InlineMath math="dV = r^2\sin\theta\,dr\wedge d\theta\wedge d\phi" /> である。球の体積は</p>
                        <BlockMath math="\int_0^R\!\!\int_0^\pi\!\!\int_0^{2\pi}r^2\sin\theta\,d\phi\,d\theta\,dr = \frac{4\pi R^3}{3}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="S^2" /> の座標 <InlineMath math="(\theta,\phi)" /> で、ベクトル場 <InlineMath math="X = \cos\phi\,\partial_\theta - \cot\theta\sin\phi\,\partial_\phi" /> がキリング場であることを、キリング方程式で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_{\theta\theta} = 1" />、<InlineMath math="g_{\phi\phi} = \sin^2\theta" />、<InlineMath math="g_{\theta\phi} = 0" />、<InlineMath math="X^\theta = \cos\phi" />、<InlineMath math="X^\phi = -\cot\theta\sin\phi" /> である。</p>
                        <BlockMath math="\begin{aligned} (\mathcal{L}_Xg)_{\theta\theta} &= 2g_{\theta\theta}\,\partial_\theta X^\theta = 0, \\ (\mathcal{L}_Xg)_{\theta\phi} &= g_{\phi\phi}\,\partial_\theta X^\phi + g_{\theta\theta}\,\partial_\phi X^\theta \\ &= \sin^2\theta\cdot\frac{\sin\phi}{\sin^2\theta} - \sin\phi = 0, \\ (\mathcal{L}_Xg)_{\phi\phi} &= X^\theta\,\partial_\theta g_{\phi\phi} + 2g_{\phi\phi}\,\partial_\phi X^\phi \\ &= 2\cos\phi\sin\theta\cos\theta - 2\sin\theta\cos\theta\cos\phi = 0 \end{aligned}" />
                        <p>ここで <InlineMath math="\partial_\theta\cot\theta = -1/\sin^2\theta" /> を用いた。よって <InlineMath math="X" /> はキリング場である（Proposition 1.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>ヘリコイド <InlineMath math="f(u,v) = (u\cos v,\ u\sin v,\ v)" /> の <InlineMath math="\mathbb{R}^3" /> の標準計量による誘導計量を求め、領域 <InlineMath math="0 \le u \le 1,\ 0 \le v \le 2\pi" /> の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_u = (\cos v,\sin v,0)" />、<InlineMath math="f_v = (-u\sin v,u\cos v,1)" /> より <InlineMath math="g_{uu} = 1" />、<InlineMath math="g_{uv} = 0" />、<InlineMath math="g_{vv} = u^2+1" /> である。よって <InlineMath math="g = du^2 + (1+u^2)dv^2" /> で、<InlineMath math="dV = \sqrt{1+u^2}\,du\wedge dv" /> である。面積は次のとおりである。</p>
                        <BlockMath math="2\pi\int_0^1\sqrt{1+u^2}\,du = \pi\bigl(\sqrt2 + \log(1+\sqrt2)\bigr)" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>向きづけられたリーマン多様体の間の、向きを保つ等長写像 <InlineMath math="f : (M,g) \to (N,h)" /> は、体積形式を保つ、すなわち <InlineMath math="f^*dV_h = dV_g" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p \in M" /> の周りの正の向きのチャート <InlineMath math="x" /> と、<InlineMath math="f(p)" /> の周りの正の向きのチャート <InlineMath math="y" /> をとる。<InlineMath math="f" /> の成分表示のヤコビ行列を <InlineMath math="J = (\partial f^k/\partial x^i)" /> とする。<InlineMath math="f" /> は向きを保つので <InlineMath math="\det J > 0" /> である。<InlineMath math="f^*h = g" /> を成分で書くと、<InlineMath math="G = J^{T}H(f)J" /> である（<InlineMath math="G = (g_{ij})" />、<InlineMath math="H = (h_{kl})" />）。よって</p>
                        <BlockMath math="\sqrt{\det G} = \sqrt{\det H(f)}\,\det J" />
                        <p>である。一方、<InlineMath math="f^*(dy^1\wedge\cdots\wedge dy^n) = \det J\,dx^1\wedge\cdots\wedge dx^n" /> なので</p>
                        <BlockMath math="\begin{aligned} f^*dV_h &= \sqrt{\det H(f)}\,\det J\,dx^1\wedge\cdots\wedge dx^n \\ &= \sqrt{\det G}\,dx^1\wedge\cdots\wedge dx^n \\ &= dV_g \end{aligned}" />
                        <p>となる。<InlineMath math="p" /> は任意なので、<InlineMath math="f^*dV_h = dV_g" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="X" /> を <InlineMath math="(M,g)" /> のキリング場、<InlineMath math="\lambda" /> を <InlineMath math="M" /> 上の滑らかな正値関数とする。<InlineMath math="X\lambda = 0" /> ならば、<InlineMath math="X" /> は共形な計量 <InlineMath math="\lambda g" /> のキリング場でもあることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.4-2 の式で、<InlineMath math="\lambda g" /> の成分を使う。</p>
                        <BlockMath math="\begin{aligned} (\mathcal{L}_X(\lambda g))_{ij} &= X^k\partial_k(\lambda g_{ij}) + \lambda g_{kj}\partial_iX^k + \lambda g_{ik}\partial_jX^k \\ &= (X\lambda)g_{ij} + \lambda(\mathcal{L}_Xg)_{ij} \end{aligned}" />
                        <p>である。仮定より <InlineMath math="X\lambda = 0" /> かつ <InlineMath math="\mathcal{L}_Xg = 0" /> なので、これは <InlineMath math="0" /> である。よって <InlineMath math="X" /> は <InlineMath math="\lambda g" /> のキリング場である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>上半平面 <InlineMath math="\mathbb{H}^2" /> の2点 <InlineMath math="p = (x_1,y_1)" />、<InlineMath math="q = (x_2,y_2)" /> について、リーマン距離が <InlineMath math="d(p,q) \ge |\log(y_2/y_1)|" /> を満たすことを証明せよ。また <InlineMath math="x_1 = x_2" /> のとき等号が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> から <InlineMath math="q" /> への区分的に滑らかな曲線 <InlineMath math="c = (x(t),y(t))" />（<InlineMath math="a \le t \le b" />）に対し、速さは <InlineMath math="\sqrt{x'^2+y'^2}/y \ge |y'|/y" /> である（Example 1.2-3 と同様）。よって</p>
                        <BlockMath math="L(c) \ge \int_a^b\frac{|y'|}{y}\,dt \ge \left|\int_a^b\frac{y'}{y}\,dt\right| = \left|\log\frac{y_2}{y_1}\right|" />
                        <p>である。下限をとって <InlineMath math="d(p,q) \ge |\log(y_2/y_1)|" /> を得る。<InlineMath math="x_1 = x_2" /> のときは、鉛直な線分 <InlineMath math="c(t) = (x_1,t)" />（<InlineMath math="t" /> は <InlineMath math="y_1" /> から <InlineMath math="y_2" /> まで）の長さが <InlineMath math="\displaystyle \left|\int_{y_1}^{y_2}dt/t\right| = |\log(y_2/y_1)|" /> なので、等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
