import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_1_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>次の <InlineMath math="\mathbb{R}" /> 上の関数が、シュワルツ空間 <InlineMath math="\mathcal{S}(\mathbb{R})" /> に属するかどうかを、理由とともに答えよ。（Definition 3.1-1）</p>
                    <p>(1) <InlineMath math="f_1(x) = x^3e^{-x^2}" /></p>
                    <p>(2) <InlineMath math="f_2(x) = \dfrac{1}{1 + x^2}" /></p>
                    <p>(3) <InlineMath math="f_3(x) = e^{-x^2}\sin\!\left(e^{x^2}\right)" /></p>
                    <p>(4) <InlineMath math="f_4(x) = e^{-|x|}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_1" />：<InlineMath math="C^\infty" /> 級で、導関数は「多項式 <InlineMath math="\times\,e^{-x^2}" />」の形なので、すべての <InlineMath math="x^\alpha\partial^\beta f_1" /> が有界である。<InlineMath math="f_1 \in \mathcal{S}" /> である。</p>
                        <p><InlineMath math="f_2" />：<InlineMath math="C^\infty" /> 級だが、<InlineMath math="x^2f_2(x) \to 1" />（<InlineMath math="|x| \to \infty" />）なので、急減少でない。<InlineMath math="f_2 \notin \mathcal{S}" /> である。</p>
                        <p><InlineMath math="f_3" />：<InlineMath math="f_3'(x) = -2xe^{-x^2}\sin(e^{x^2}) + 2x\cos(e^{x^2})" /> で、第 2 項は <InlineMath math="0" /> に収束しない。<InlineMath math="|xf_3'(x)|" /> は有界でないので、<InlineMath math="f_3 \notin \mathcal{S}" /> である。</p>
                        <p><InlineMath math="f_4" />：<InlineMath math="x = 0" /> で微分可能でないので、<InlineMath math="C^\infty" /> 級でなく、<InlineMath math="f_4 \notin \mathcal{S}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>ヘヴィサイド関数 <InlineMath math="H = \mathbf{1}_{[0, \infty)}" /> を、緩増加超関数と見なす。超関数としての微分 <InlineMath math="H'" /> が、ディラックのデルタ <InlineMath math="\delta" /> に等しいことを、定義から示せ。（Definition 3.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi \in \mathcal{S}" /> に対し、超関数の微分の定義から、次を得る。</p>
                        <BlockMath math="\langle H', \varphi\rangle = -\langle H, \varphi'\rangle = -\int_0^\infty\varphi'(x)\, dx = \varphi(0) = \langle\delta, \varphi\rangle" />
                        <p><InlineMath math="\varphi(x) \to 0" />（<InlineMath math="x \to \infty" />）を使った。したがって、<InlineMath math="H' = \delta" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>エルミート多項式 <InlineMath math="H_k(x) = (-1)^ke^{x^2}\dfrac{d^k}{dx^k}e^{-x^2}" /> について、<InlineMath math="H_0, H_1, H_2, H_3" /> を求め、<InlineMath math="\displaystyle \int_{\mathbb{R}}\psi_1(x)^2\, dx = 2\sqrt{\pi}" />（<InlineMath math="\psi_1 = H_1e^{-x^2/2}" />）を確かめよ。（Definition 3.2-1、Theorem 3.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dfrac{d}{dx}e^{-x^2} = -2xe^{-x^2}" />、<InlineMath math="\dfrac{d^2}{dx^2}e^{-x^2} = (4x^2 - 2)e^{-x^2}" />、<InlineMath math="\dfrac{d^3}{dx^3}e^{-x^2} = (-8x^3 + 12x)e^{-x^2}" /> なので、次を得る。</p>
                        <BlockMath math="H_0 = 1, \qquad H_1 = 2x, \qquad H_2 = 4x^2 - 2, \qquad H_3 = 8x^3 - 12x" />
                        <p><InlineMath math="\displaystyle \int\psi_1^2\, dx = \int4x^2e^{-x^2}\, dx = 4\cdot\dfrac{\sqrt{\pi}}{2} = 2\sqrt{\pi}" /> で、Theorem 3.2-2 の公式 <InlineMath math="\sqrt{\pi}\,2^kk!" />（<InlineMath math="k = 1" />）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>ディラックのデルタの導関数 <InlineMath math="\delta'" />（<InlineMath math="\langle\delta', \varphi\rangle = -\varphi'(0)" />）のフーリエ変換を、定義から求めよ。（Definition 3.3-5）</p>
                    <ExerciseSolution>
                        <p>Definition 3.3-5 により、<InlineMath math="\langle\hat{\delta'}, \varphi\rangle = \langle\delta', \hat{\varphi}\rangle = -\hat{\varphi}'(0)" /> である。<InlineMath math="\hat{\varphi}(\xi) = \displaystyle \int\varphi(x)e^{-ix\xi}\, dx" /> を微分すると、<InlineMath math="\hat{\varphi}'(0) = \displaystyle \int(-ix)\varphi(x)\, dx" /> である。したがって、次を得る。</p>
                        <BlockMath math="\langle\hat{\delta'}, \varphi\rangle = i\int x\varphi(x)\, dx = \langle i\xi, \varphi\rangle" />
                        <p>すなわち、<InlineMath math="\hat{\delta'}(\xi) = i\xi" /> で、これは、<InlineMath math="\hat{\delta} = 1" /> と、導関数のフーリエ変換の公式 <InlineMath math="\widehat{T'} = i\xi\hat{T}" /> から得られる結果と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\mathrm{pv}\,\dfrac{1}{x}" /> のフーリエ変換が <InlineMath math="-i\pi\operatorname{sgn}\xi" /> であることと、<InlineMath math="\mathcal{F}^2T(x) = 2\pi\,T(-x)" /> を使って、符号関数 <InlineMath math="\operatorname{sgn}x" /> のフーリエ変換を求めよ。（Theorem 3.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\widehat{\mathrm{pv}\,(1/x)} = -i\pi\operatorname{sgn}" /> の両辺に <InlineMath math="\mathcal{F}" /> をもう一度作用させる。左辺は、<InlineMath math="\mathcal{F}^2" /> の公式により、<InlineMath math="2\pi\,\mathrm{pv}\,\dfrac{1}{-x} = -2\pi\,\mathrm{pv}\,\dfrac{1}{x}" /> である。右辺は、<InlineMath math="-i\pi\,\widehat{\operatorname{sgn}}" /> である。よって、次を得る。</p>
                        <BlockMath math="\widehat{\operatorname{sgn}}(\xi) = \frac{-2\pi}{-i\pi}\,\mathrm{pv}\,\frac{1}{\xi} = -2i\,\mathrm{pv}\,\frac{1}{\xi}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>エルミート関数 <InlineMath math="\psi_2(x) = (4x^2 - 2)e^{-x^2/2}" /> のフーリエ変換を、<InlineMath math="e^{-x^2/2}" /> のフーリエ変換 <InlineMath math="\sqrt{2\pi}\,e^{-\xi^2/2}" /> と、<InlineMath math="\widehat{x^2f} = -\hat{f}''" /> から直接計算し、<InlineMath math="\hat{\psi_2} = -\sqrt{2\pi}\,\psi_2" /> を確かめよ。（Theorem 3.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = e^{-x^2/2}" /> とおく。<InlineMath math="\hat{f}(\xi) = \sqrt{2\pi}\,e^{-\xi^2/2}" /> で、<InlineMath math="\hat{f}''(\xi) = \sqrt{2\pi}(\xi^2 - 1)e^{-\xi^2/2}" /> である。<InlineMath math="\widehat{x^2f} = -\hat{f}''" /> なので、次を得る。</p>
                        <BlockMath math="\hat{\psi_2} = 4\widehat{x^2f} - 2\hat{f} = \sqrt{2\pi}\,e^{-\xi^2/2}\bigl(-4(\xi^2 - 1) - 2\bigr)" />
                        <p><InlineMath math="-4(\xi^2 - 1) - 2 = -(4\xi^2 - 2)" /> なので、<InlineMath math="\hat{\psi_2}(\xi) = -\sqrt{2\pi}\,\psi_2(\xi)" /> で、Theorem 3.2-2 の <InlineMath math="\hat{\psi_k} = \sqrt{2\pi}(-i)^k\psi_k" />（<InlineMath math="k = 2" />）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>次の超関数の台と特異台を求めよ。（Definition 3.5-2）</p>
                    <p>(1) <InlineMath math="\delta" />（原点のディラックのデルタ）</p>
                    <p>(2) <InlineMath math="\mathrm{pv}\,\dfrac{1}{x}" /></p>
                    <p>(3) <InlineMath math="\mathbf{1}_{[0, 1]}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="\delta" />：原点以外の開集合の上では <InlineMath math="0" /> で、台は <InlineMath math="\{0\}" /> である。原点を含むどの開集合上でも <InlineMath math="C^\infty" /> 関数に等しくないので、特異台も <InlineMath math="\{0\}" /> である。</p>
                        <p><InlineMath math="\mathrm{pv}\,\dfrac{1}{x}" />：<InlineMath math="x \neq 0" /> の上では <InlineMath math="C^\infty" /> 関数 <InlineMath math="1/x" /> に等しいので、特異台は <InlineMath math="\{0\}" /> 以下である。原点では関数にならない（<InlineMath math="1/x" /> は局所可積分でない）ので、特異台は <InlineMath math="\{0\}" /> である。台は、<InlineMath math="x \neq 0" /> で <InlineMath math="1/x \neq 0" /> なので、<InlineMath math="\mathbb{R}" /> 全体である。</p>
                        <p><InlineMath math="\mathbf{1}_{[0, 1]}" />：台は <InlineMath math="[0, 1]" /> である。<InlineMath math="(0, 1)" /> と <InlineMath math="\mathbb{R}\setminus[0, 1]" /> では <InlineMath math="C^\infty" /> 関数（定数）に等しいが、端点 <InlineMath math="0, 1" /> の近傍では <InlineMath math="C^\infty" /> 関数に等しくないので、特異台は <InlineMath math="\{0, 1\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>エルミート多項式 <InlineMath math="H_k" /> の母関数 <InlineMath math="\displaystyle \sum_{k=0}^\infty H_k(x)\frac{t^k}{k!} = e^{2xt - t^2}" /> から、漸化式 <InlineMath math="H_{k + 1}(x) = 2xH_k(x) - 2kH_{k - 1}(x)" />（<InlineMath math="k \ge 1" />）を示せ。（Lemma 3.2-1）</p>
                    <ExerciseSolution>
                        <p>母関数を <InlineMath math="t" /> で微分する。左辺は、次のようになる。</p>
                        <BlockMath math="\sum_{k \ge 1}H_k\frac{t^{k - 1}}{(k - 1)!} = \sum_{k \ge 0}H_{k + 1}\frac{t^k}{k!}" />
                        <p>右辺は、<InlineMath math="\displaystyle (2x - 2t)e^{2xt - t^2} = \displaystyle \sum_{k \ge 0}2xH_k\frac{t^k}{k!} - \sum_{k \ge 0}2H_k\frac{t^{k + 1}}{k!}" /> で、第 2 項は、<InlineMath math="\displaystyle \sum_{k \ge 1}2kH_{k - 1}\frac{t^k}{k!}" /> と書き直せる。<InlineMath math="t^k/k!" /> の係数を比べると、<InlineMath math="H_{k + 1} = 2xH_k - 2kH_{k - 1}" />（<InlineMath math="k \ge 1" />）を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>すべての <InlineMath math="c \in \mathbb{C}" /> について、<InlineMath math="T = \mathrm{pv}\,\dfrac{1}{x} + c\,\delta" /> が、<InlineMath math="\mathcal{S}'(\mathbb{R})" /> で、方程式 <InlineMath math="xT = 1" /> を満たすことを証明せよ。（Definition 3.3-3、Definition 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi \in \mathcal{S}" /> に対し、<InlineMath math="x\varphi \in \mathcal{S}" /> で、主値の定義から、次を得る。</p>
                        <BlockMath math="\begin{aligned}\left\langle x\,\mathrm{pv}\,\frac{1}{x}, \varphi\right\rangle &= \lim_{\varepsilon \to 0^+}\int_{|x| > \varepsilon}\frac{x\varphi(x)}{x}\, dx \\ &= \int_{\mathbb{R}}\varphi(x)\, dx = \langle1, \varphi\rangle\end{aligned}" />
                        <p>また、<InlineMath math="\langle x\delta, \varphi\rangle = \langle\delta, x\varphi\rangle = 0\cdot\varphi(0) = 0" /> なので、<InlineMath math="x\delta = 0" /> である。したがって、<InlineMath math="xT = 1 + c\cdot0 = 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="R > 0" /> とし、<InlineMath math="T = \mathbf{1}_{[-R, R]} \in \mathcal{E}'(\mathbb{R})" /> とする。フーリエ変換 <InlineMath math="\displaystyle \hat{T}(\xi) = \displaystyle \int_{-R}^Re^{-ix\xi}\, dx" /> が、<InlineMath math="\mathbb{C}" /> 全体の整関数 <InlineMath math="\hat{T}(\zeta)" /> に拡張され、すべての <InlineMath math="\zeta \in \mathbb{C}" /> で <InlineMath math="|\hat{T}(\zeta)| \le 2Re^{R|\operatorname{Im}\zeta|}" /> を満たすことを証明せよ。（Theorem 3.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle \hat{T}(\zeta) = \displaystyle \int_{-R}^Re^{-ix\zeta}\, dx" /> を、複素数 <InlineMath math="\zeta" /> に対して定める。被積分関数は、<InlineMath math="\zeta" /> について整関数で、<InlineMath math="x \in [-R, R]" /> について、一様に有界（<InlineMath math="\zeta" /> のコンパクト集合上）である。したがって、積分と微分の順序を交換でき（モレラの定理でもよい）、<InlineMath math="\hat{T}" /> は整関数である。具体的には、<InlineMath math="\zeta \neq 0" /> で <InlineMath math="\hat{T}(\zeta) = \dfrac{2\sin R\zeta}{\zeta}" />、<InlineMath math="\hat{T}(0) = 2R" /> である。</p>
                        <p><InlineMath math="|e^{-ix\zeta}| = e^{x\operatorname{Im}\zeta} \le e^{R|\operatorname{Im}\zeta|}" />（<InlineMath math="|x| \le R" />）なので、次を得る。</p>
                        <BlockMath math="|\hat{T}(\zeta)| \le \int_{-R}^Re^{R|\operatorname{Im}\zeta|}\, dx = 2Re^{R|\operatorname{Im}\zeta|}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
