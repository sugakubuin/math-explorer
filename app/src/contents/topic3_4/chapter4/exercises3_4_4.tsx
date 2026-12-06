import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>次の関数がシュワルツ空間 <InlineMath math="\mathcal{S}(\mathbb{R})" />（<InlineMath math="C^\infty" /> 級で、すべての <InlineMath math="k, m \ge 0" /> について <InlineMath math="\sup|x^kf^{(m)}(x)| < \infty" /> となる関数の全体）に属するかどうかを判定せよ。</p>
                    <p>(1) <InlineMath math="x^3e^{-x^2}" /></p>
                    <p>(2) <InlineMath math="1/(1 + x^4)" /></p>
                    <p>(3) <InlineMath math="e^{-x^2}\sin(e^{x^2})" /></p>
                    <ExerciseSolution>
                        <p>(1) 属する。多項式とガウス関数の積であり、導関数はすべて（多項式）<InlineMath math="\times e^{-x^2}" /> の形なので、多項式を掛けても有界である（Example 4.1-1）。</p>
                        <p className="mt-4">(2) 属さない。<InlineMath math="C^\infty" /> 級だが、<InlineMath math="x^5/(1 + x^4)" /> は <InlineMath math="x \to \infty" /> で発散するので <InlineMath math="\sup|x^5f(x)| = \infty" /> である。</p>
                        <p className="mt-4">(3) 属さない。関数自身は <InlineMath math="|f| \le e^{-x^2}" /> と速く減衰するが、</p>
                        <BlockMath math="f'(x) = -2xe^{-x^2}\sin(e^{x^2}) + 2x\cos(e^{x^2})" />
                        <p>であり、第2項は <InlineMath math="\cos(e^{x^2}) = 1" /> となる点（<InlineMath math="x" /> はいくらでも大きく取れる）で <InlineMath math="2x" /> に等しいので、<InlineMath math="f'" /> は有界でない。急減少であるためには、関数だけでなく導関数も減衰する必要がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>超関数の微分 <InlineMath math="T'(\phi) = -T(\phi')" /> を用いて、次を示せ。ここで <InlineMath math="H = \mathbf{1}_{[0,\infty)}" /> はヘヴィサイド関数、<InlineMath math="\delta_a(\phi) = \phi(a)" /> である。</p>
                    <p>(1) <InlineMath math="(xH(x))' = H" />、<InlineMath math="(xH(x))'' = \delta" /></p>
                    <p>(2) <InlineMath math="a < b" /> のとき <InlineMath math="(\mathbf{1}_{[a,b]})' = \delta_a - \delta_b" /></p>
                    <ExerciseSolution>
                        <p>(1) 部分積分（境界項は <InlineMath math="x\phi(x) \to 0" /> と原点での値 0 により消える）で</p>
                        <BlockMath math="-\int_0^\infty x\phi'(x)\,dx = \int_0^\infty\phi(x)\,dx = H(\phi)" />
                        <p>なので <InlineMath math="(xH)' = H" /> である。さらに <InlineMath math="H' = \delta" />（Example 4.2-3）より <InlineMath math="(xH)'' = \delta" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\displaystyle -\int_a^b\phi'\,dx = \phi(a) - \phi(b) = (\delta_a - \delta_b)(\phi)" /> である。区間の左端で上向きの跳び、右端で下向きの跳びがあることに対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>超関数のフーリエ変換 <InlineMath math="\hat{T}(\phi) = T(\hat{\phi})" /> と <InlineMath math="\hat{1} = 2\pi\delta" />、<InlineMath math="\widehat{e^{iax}} = 2\pi\delta_a" />、<InlineMath math="\widehat{xT} = i(\hat{T})'" /> を用いて、次の変換を求めよ（<InlineMath math="a \in \mathbb{R}" />）。</p>
                    <p>(1) <InlineMath math="\delta_a" /></p>
                    <p>(2) <InlineMath math="\sin ax" /></p>
                    <p>(3) <InlineMath math="x" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\widehat{\delta_a}(\phi) = \hat{\phi}(a) = \int\phi(x)e^{-iax}\,dx" /> なので、<InlineMath math="\widehat{\delta_a} = e^{-ia\xi}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\sin ax = (e^{iax} - e^{-iax})/(2i)" /> なので</p>
                        <BlockMath math="\widehat{\sin ax} = \frac{2\pi\delta_a - 2\pi\delta_{-a}}{2i} = -i\pi(\delta_a - \delta_{-a})" />
                        <p>である。</p>
                        <p className="mt-4">(3) <InlineMath math="T = 1" /> とすると <InlineMath math="\hat{x} = i(2\pi\delta)' = 2\pi i\,\delta'" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>2変数関数のフーリエ変換 <InlineMath math="\displaystyle \hat{f}(\xi_1, \xi_2) = \int_{\mathbb{R}^2}f(x, y)e^{-i(x\xi_1 + y\xi_2)}\,dx\,dy" /> について、<InlineMath math="\mathcal{F}[e^{-|x|}] = 2/(1 + \xi^2)" /> を用いて次を求めよ。</p>
                    <p>(1) <InlineMath math="f(x, y) = e^{-|x| - |y|}" /> の変換</p>
                    <p>(2) <InlineMath math="g(x, y) = e^{-|x + y| - |x - y|}" /> の変換。また <InlineMath math="\hat{g}(0, 0) = \int g" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) 直積型なので Proposition 4.3-1 より</p>
                        <BlockMath math="\hat{f}(\xi_1, \xi_2) = \frac{4}{(1 + \xi_1^2)(1 + \xi_2^2)}" />
                        <p>である。</p>
                        <p className="mt-4">(2) <InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> とすると <InlineMath math="g(\mathbf{x}) = f(A\mathbf{x})" /> である。<InlineMath math="|\det A| = 2" />、<InlineMath math="A^{-T} = A^{-1} = \frac{1}{2}A" /> なので、Proposition 4.3-2 より</p>
                        <BlockMath math="\begin{aligned} \hat{g}(\boldsymbol{\xi}) &= \frac{1}{2}\hat{f}\Big(\frac{\xi_1 + \xi_2}{2}, \frac{\xi_1 - \xi_2}{2}\Big) \\ &= \frac{32}{\big(4 + (\xi_1 + \xi_2)^2\big)\big(4 + (\xi_1 - \xi_2)^2\big)} \end{aligned}" />
                        <p>である。<InlineMath math="\hat{g}(0, 0) = 32/16 = 2" /> であり、<InlineMath math="u = x + y" />、<InlineMath math="v = x - y" /> と置換すると（<InlineMath math="dx\,dy = \frac{1}{2}du\,dv" />）<InlineMath math="\int g = \frac{1}{2}\int e^{-|u|}du\int e^{-|v|}dv = \frac{1}{2}\cdot 2\cdot 2 = 2" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="f(x) = e^{-|x|}" /> は <InlineMath math="\|f\|_2 = 1" /> を満たす。<InlineMath math="\hat{f}(\xi) = 2/(1 + \xi^2)" /> を用いて</p>
                    <BlockMath math="\sigma_x^2 = \int x^2|f(x)|^2\,dx, \qquad \sigma_\xi^2 = \frac{1}{2\pi}\int\xi^2|\hat{f}(\xi)|^2\,d\xi" />
                    <p>を計算し、<InlineMath math="\sigma_x\sigma_\xi" /> が不確定性原理の下限 <InlineMath math="1/2" /> より大きいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \int_0^\infty x^2e^{-2x}dx = 2!/2^3 = 1/4" /> なので <InlineMath math="\sigma_x^2 = 2\cdot\frac{1}{4} = \frac{1}{2}" /> である。</p>
                        <p className="mt-4"><InlineMath math="\frac{\xi^2}{(1 + \xi^2)^2} = \frac{1}{1 + \xi^2} - \frac{1}{(1 + \xi^2)^2}" /> であり、<InlineMath math="\int\frac{d\xi}{1 + \xi^2} = \pi" />、<InlineMath math="\int\frac{d\xi}{(1 + \xi^2)^2} = \frac{\pi}{2}" />（<InlineMath math="\xi = \tan\theta" /> と置換）なので</p>
                        <BlockMath math="\sigma_\xi^2 = \frac{4}{2\pi}\Big(\pi - \frac{\pi}{2}\Big) = 1" />
                        <p>である。よって <InlineMath math="\sigma_x\sigma_\xi = 1/\sqrt{2} \approx 0.707 > 1/2" /> である。原点の角のため周波数側の広がりが大きく、ガウス関数より積が大きくなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>超関数の多項式倍 <InlineMath math="(PT)(\phi) = T(P\phi)" /> と微分 <InlineMath math="T'(\phi) = -T(\phi')" /> について、次を示せ。</p>
                    <p>(1) <InlineMath math="x\delta = 0" /></p>
                    <p>(2) <InlineMath math="x\delta' = -\delta" /></p>
                    <p>(3) (2) の両辺のフーリエ変換が一致することを、<InlineMath math="\widehat{\delta'} = i\xi" />、<InlineMath math="\hat{\delta} = 1" />、<InlineMath math="\widehat{xT} = i(\hat{T})'" /> を用いて確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(x\delta)(\phi) = \delta(x\phi) = 0\cdot\phi(0) = 0" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="(x\phi)' = \phi + x\phi'" /> なので</p>
                        <BlockMath math="(x\delta')(\phi) = \delta'(x\phi) = -\big(\phi(0) + 0\cdot\phi'(0)\big) = -\delta(\phi)" />
                        <p>である。</p>
                        <p className="mt-4">(3) 左辺は <InlineMath math="\widehat{x\delta'} = i(\widehat{\delta'})' = i(i\xi)' = i\cdot i = -1" /> であり、右辺は <InlineMath math="-\hat{\delta} = -1" /> である。ここで <InlineMath math="(i\xi)' = i" /> は Proposition 4.2-1 による。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathcal{F}[e^{-x^2}](\xi) = \sqrt{\pi}\,e^{-\xi^2/4}" /> を用いて、<InlineMath math="f(x) = e^{-x^2}\cos x" /> の変換を次の2通りで求め、一致することを確かめよ。</p>
                    <p>(1) <InlineMath math="\cos x = (e^{ix} + e^{-ix})/2" /> と変調の規則による。</p>
                    <p>(2) 積の変換の公式 <InlineMath math="\widehat{gh} = \frac{1}{2\pi}\hat{g} * \hat{h}" /> を、<InlineMath math="g = e^{-x^2}" />、<InlineMath math="\hat{h} = \widehat{\cos x} = \pi(\delta_1 + \delta_{-1})" /> に形式的に適用する（<InlineMath math="\psi * \delta_a = \psi(\cdot - a)" /> とする）。</p>
                    <p>また、<InlineMath math="\int e^{-x^2}\cos x\,dx" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) 変調の規則（Proposition 3.1-1 (2)）より</p>
                        <BlockMath math="\hat{f}(\xi) = \frac{\sqrt{\pi}}{2}\Big(e^{-(\xi - 1)^2/4} + e^{-(\xi + 1)^2/4}\Big)" />
                        <p>である。</p>
                        <p className="mt-4">(2) <InlineMath math="\frac{1}{2\pi}\sqrt{\pi}e^{-\xi^2/4} * \pi(\delta_1 + \delta_{-1})" /> は、<InlineMath math="\frac{\sqrt{\pi}}{2}" /> に <InlineMath math="e^{-\xi^2/4}" /> を <InlineMath math="\pm 1" /> だけ平行移動したものの和を掛けたものであり、(1) と一致する。</p>
                        <p className="mt-4"><InlineMath math="\xi = 0" /> を代入すると</p>
                        <BlockMath math="\int e^{-x^2}\cos x\,dx = \hat{f}(0) = \sqrt{\pi}\,e^{-1/4}" />
                        <p>である（<InlineMath math="\approx 1.380" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>フーリエ変換 <InlineMath math="\mathcal{F}" /> をシュワルツ空間 <InlineMath math="\mathcal{S}" /> 上の写像と考える。<InlineMath math="(Rf)(x) = f(-x)" /> とする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="f \in \mathcal{S}" /> について <InlineMath math="\mathcal{F}\mathcal{F}f = 2\pi Rf" />、<InlineMath math="\mathcal{F}^4f = 4\pi^2f" /> である。</p>
                    <p>(2) <InlineMath math="f \in \mathcal{S}" />、<InlineMath math="f \not\equiv 0" />、<InlineMath math="\mathcal{F}f = \lambda f" /> ならば、<InlineMath math="\lambda \in \{\sqrt{2\pi},\ -i\sqrt{2\pi},\ -\sqrt{2\pi},\ i\sqrt{2\pi}\}" /> である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（二重変換）</b>：<InlineMath math="f \in \mathcal{S}" /> では <InlineMath math="f" /> と <InlineMath math="\hat{f}" /> がともに可積分で <InlineMath math="f" /> は連続なので、反転公式（Theorem 3.2-1）がすべての点で成り立つ。<InlineMath math="x" /> を <InlineMath math="-x" /> に置き換えると</p>
                        <BlockMath math="2\pi f(-x) = \int\hat{f}(\xi)e^{-ix\xi}\,d\xi = \mathcal{F}\hat{f}(x)" />
                        <p>なので <InlineMath math="\mathcal{F}\mathcal{F}f = 2\pi Rf" /> である。</p>
                        <p className="mt-4"><b>Step 2（4回の変換）</b>：<InlineMath math="\mathcal{F}\mathcal{F}f = 2\pi Rf \in \mathcal{S}" /> に Step 1 をもう一度使うと <InlineMath math="\mathcal{F}^4f = 2\pi R(2\pi Rf) = 4\pi^2R^2f = 4\pi^2f" /> である（<InlineMath math="R^2 = I" />）。</p>
                        <p className="mt-4"><b>Step 3（固有値）</b>：<InlineMath math="\mathcal{F}f = \lambda f" /> ならば <InlineMath math="\mathcal{F}^4f = \lambda^4f" /> である。Step 2 と合わせて <InlineMath math="(\lambda^4 - 4\pi^2)f = 0" /> であり、<InlineMath math="f \not\equiv 0" /> なので <InlineMath math="\lambda^4 = 4\pi^2" /> である。この方程式の解は <InlineMath math="\lambda = \sqrt{2\pi}\,i^k" />（<InlineMath math="k = 0, 1, 2, 3" />）であり、主張の4つの値に一致する。</p>
                        <p className="mt-4">（注）<InlineMath math="e^{-x^2/2}" /> は固有値 <InlineMath math="\sqrt{2\pi}" />、<InlineMath math="xe^{-x^2/2}" /> は固有値 <InlineMath math="-i\sqrt{2\pi}" /> の固有関数である（Example 3.5-1、Example 4.1-3）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="T \in \mathcal{S}'" /> が <InlineMath math="T' = 0" />（すなわちすべての <InlineMath math="\phi \in \mathcal{S}" /> で <InlineMath math="T(\phi') = 0" />）を満たすならば、ある定数 <InlineMath math="c" /> について <InlineMath math="T = c" />（すなわち <InlineMath math="T(\phi) = c\int\phi\,dx" />）であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（積分 0 の試験関数は導関数である）</b>：<InlineMath math="g \in \mathcal{S}" />、<InlineMath math="\int g = 0" /> とし、<InlineMath math="\displaystyle \psi(x) = \int_{-\infty}^xg(t)\,dt" /> とおく。<InlineMath math="\psi \in \mathcal{S}" /> を示す。<InlineMath math="\psi" /> は <InlineMath math="C^\infty" /> 級で <InlineMath math="\psi^{(m)} = g^{(m-1)}" />（<InlineMath math="m \ge 1" />）なので、<InlineMath math="m \ge 1" /> のセミノルムは有限である。<InlineMath math="m = 0" /> については、<InlineMath math="k \ge 0" /> に対して <InlineMath math="|g(t)| \le C_k(1 + |t|)^{-k-2}" /> となる定数 <InlineMath math="C_k" /> がある。<InlineMath math="x < 0" /> では</p>
                        <BlockMath math="\begin{aligned} |\psi(x)| &\le \int_{-\infty}^{x}\frac{C_k\,dt}{(1 + |t|)^{k+2}} \\ &= \frac{C_k}{(k+1)(1 + |x|)^{k+1}} \end{aligned}" />
                        <p>であり、<InlineMath math="x > 0" /> では <InlineMath math="\int g = 0" /> より <InlineMath math="\displaystyle \psi(x) = -\int_x^\infty g" /> なので同じ評価が成り立つ。よって <InlineMath math="|x|^k|\psi(x)|" /> は有界であり、<InlineMath math="\psi \in \mathcal{S}" />、<InlineMath math="\psi' = g" /> である。</p>
                        <p className="mt-4"><b>Step 2（一般の試験関数の分解）</b>：<InlineMath math="\phi_0 \in \mathcal{S}" /> を <InlineMath math="\int\phi_0 = 1" /> となるように1つ固定する（たとえば <InlineMath math="\pi^{-1/2}e^{-x^2}" />）。任意の <InlineMath math="\phi \in \mathcal{S}" /> について <InlineMath math="g = \phi - \big(\int\phi\big)\phi_0" /> は <InlineMath math="\mathcal{S}" /> に属し <InlineMath math="\int g = 0" /> なので、Step 1 より <InlineMath math="g = \psi'" />（<InlineMath math="\psi \in \mathcal{S}" />）と書ける。</p>
                        <p className="mt-4"><b>Step 3（結論）</b>：仮定より <InlineMath math="T(g) = T(\psi') = 0" /> なので、<InlineMath math="c = T(\phi_0)" /> とおくと</p>
                        <BlockMath math="T(\phi) = \Big(\int\phi\,dx\Big)T(\phi_0) = c\int\phi\,dx" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="f \in \mathcal{S}" /> について、次のポアソンの和公式を証明せよ。</p>
                    <BlockMath math="\sum_{n\in\mathbb{Z}}f(2\pi n) = \frac{1}{2\pi}\sum_{k\in\mathbb{Z}}\hat{f}(k)" />
                    <p>ただし、周期 <InlineMath math="2\pi" /> の連続関数 <InlineMath math="F" /> のフーリエ級数の部分和 <InlineMath math="\displaystyle S_NF(x) = \sum_{|k|\le N}c_k(F)e^{ikx}" />（<InlineMath math="\displaystyle c_k(F) = \frac{1}{2\pi}\int_0^{2\pi}F(x)e^{-ikx}dx" />）がある点 <InlineMath math="x" /> で収束するならば、その極限は <InlineMath math="F(x)" /> であること（Corollary 1.4-1）を用いてよい。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（周期化）</b>：<InlineMath math="\displaystyle F(x) = \sum_{n\in\mathbb{Z}}f(x + 2\pi n)" /> とおく。<InlineMath math="M = \sup(1 + x^2)|f(x)|" /> とすると、<InlineMath math="|x| \le \pi" />、<InlineMath math="n \neq 0" /> のとき <InlineMath math="|x + 2\pi n| \ge \pi(2|n| - 1) \ge \pi|n|" /> なので <InlineMath math="|f(x + 2\pi n)| \le M/(1 + \pi^2n^2)" /> である。ワイエルシュトラスの M 判定法により、級数は <InlineMath math="[-\pi, \pi]" /> 上で一様収束する。和の定義から <InlineMath math="F(x + 2\pi) = F(x)" /> なので、<InlineMath math="F" /> は周期 <InlineMath math="2\pi" /> の連続関数である。</p>
                        <p className="mt-4"><b>Step 2（フーリエ係数）</b>：一様収束なので項別に積分でき、<InlineMath math="y = x + 2\pi n" /> と置換すると <InlineMath math="e^{-ikx} = e^{-iky}" /> なので</p>
                        <BlockMath math="\begin{aligned} c_k(F) &= \frac{1}{2\pi}\sum_{n}\int_{2\pi n}^{2\pi(n+1)}f(y)e^{-iky}\,dy \\ &= \frac{1}{2\pi}\int_{-\infty}^{\infty}f(y)e^{-iky}\,dy = \frac{\hat{f}(k)}{2\pi} \end{aligned}" />
                        <p>である（<InlineMath math="[0, 2\pi]" /> 上で積分した。周期関数なので区間の取り方によらない）。</p>
                        <p className="mt-4"><b>Step 3（部分和の収束）</b>：Theorem 4.1-1 より <InlineMath math="\hat{f} \in \mathcal{S}" /> なので <InlineMath math="|\hat{f}(k)| \le M'/(1 + k^2)" /> となる定数 <InlineMath math="M'" /> があり、<InlineMath math="\displaystyle \sum_k|\hat{f}(k)| < \infty" /> である。よって <InlineMath math="\displaystyle S_NF(0) = \frac{1}{2\pi}\sum_{|k|\le N}\hat{f}(k)" /> は収束する。</p>
                        <p className="mt-4"><b>Step 4（結論）</b>：Corollary 1.4-1 より、Step 3 の極限は <InlineMath math="\displaystyle F(0) = \sum_nf(2\pi n)" /> に等しい。</p>
                        <p className="mt-4">（注）<InlineMath math="f(x) = e^{-x^2/2}" /> に適用すると <InlineMath math="\displaystyle \sum_ne^{-2\pi^2n^2} = (2\pi)^{-1/2}\sum_ke^{-k^2/2}" /> となる。左辺は <InlineMath math="n = 0" /> の項 1 がほとんどすべてを占める（次の項は <InlineMath math="e^{-2\pi^2} \approx 2.7 \times 10^{-9}" />）のに対し、右辺では <InlineMath math="k = 0, \pm 1, \pm 2, \pm 3" /> の項を足してようやく <InlineMath math="0.99997" /> 程度になる。速く収束する級数が、ゆっくり収束する級数の値を与える。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
