import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FourierTransformOnSchwartzSpaceHermite() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> をフレシェ空間として定めました。この節では、フーリエ変換が <InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> のフレシェ空間としての自己同型になることを、連続性の評価を含めて示します。続いて、1 変数のエルミート関数を導入します。エルミート関数は、フーリエ変換の固有関数で、<InlineMath math="L^2(\mathbb{R})" /> の正規直交基底をなし、フーリエ変換の「スペクトル分解」を与えます。</p>

            <p className="leading-relaxed">3-4 フーリエ解析 の Theorem 4.3-1 で、<InlineMath math="n" /> 次元のフーリエ変換と反転公式を、<InlineMath math="\mathcal{S}" /> 上で扱いました。ここでは、その結果を位相の言葉で言い直し、固有関数の具体的な形を調べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> 上のフーリエ変換</h2>

            <ContentBox type="theorem" title={<span>Theorem 3.2-1 (<InlineMath math="\mathcal{S}" /> のフレシェ同型)</span>}>
                <p>フーリエ変換 <InlineMath math="\displaystyle \mathcal{F} f(\xi) = \hat{f}(\xi) = \displaystyle \int_{\mathbb{R}^n} f(x)\, e^{-ix \cdot \xi}\, dx" /> は、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> から自身への連続な線形全単射で、逆写像も連続である。逆写像は、次で与えられる。</p>
                <BlockMath math="\mathcal{F}^{-1} g(x) = \frac{1}{(2\pi)^n} \int_{\mathbb{R}^n} g(\xi)\, e^{ix \cdot \xi}\, d\xi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3-4 フーリエ解析 の Theorem 4.3-1 により、<InlineMath math="\hat{f} \in \mathcal{S}" /> で、上の反転公式が成り立つので、<InlineMath math="\mathcal{F}" /> は全単射である。連続性を示す。<InlineMath math="\partial_\xi^\beta \hat{f} = \mathcal{F}[(-ix)^\beta f]" /> と、<InlineMath math="\mathcal{F}[\partial^\alpha g] = (i\xi)^\alpha \hat{g}" /> から、次を得る。</p>
                <BlockMath math="\xi^\alpha \partial_\xi^\beta \hat{f}(\xi) = (-i)^{|\alpha|}\, \mathcal{F}\bigl[\partial^\alpha\bigl((-ix)^\beta f\bigr)\bigr](\xi)" />
                <p className="mt-2"><InlineMath math="\|\mathcal{F}h\|_\infty \le \|h\|_1" /> と、<InlineMath math="\displaystyle \|h\|_1 \le C_n \displaystyle \sup_x (1 + |x|)^{n+1}|h(x)|" />（<InlineMath math="\displaystyle \int (1 + |x|)^{-n-1}dx < \infty" /> による）から、<InlineMath math="p_{\alpha, \beta}(\hat{f})" /> は、<InlineMath math="f" /> の有限個のセミノルムで評価される（ライプニッツの法則で <InlineMath math="\partial^\alpha(x^\beta f)" /> を展開する）。よって <InlineMath math="\mathcal{F}" /> は連続である。逆変換は、<InlineMath math="\mathcal{F}^{-1}g(x) = (2\pi)^{-n}\hat{g}(-x)" /> なので、同様に連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">フーリエ変換 <InlineMath math="\mathcal{F}" /> が <InlineMath math="\mathcal{S}" /> を自分自身に写すことを、ガウス関数で確かめます。ガウス関数は、<InlineMath math="\mathcal{F}" /> の固有関数にもなっています。</p>

            <ContentBox type="example" title="Example 3.2-1 (ガウス関数の固有性)">
                <p><InlineMath math="f(x) = e^{-|x|^2/2}" /> に対して、<InlineMath math="\hat{f}(\xi) = (2\pi)^{n/2}\, e^{-|\xi|^2/2}" /> である。したがって、<InlineMath math="f" /> は、<InlineMath math="\mathcal{F}" /> の固有関数で、固有値は <InlineMath math="(2\pi)^{n/2}" /> である。<InlineMath math="n = 1" /> で、<InlineMath math="\hat{f}(0) = \displaystyle \int e^{-x^2/2}\, dx = \sqrt{2\pi}" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">フーリエ変換を 2 回施すと、次のようになります。</p>

            <ContentBox type="proposition" title={<span>Proposition 3.2-1 (<InlineMath math="\mathcal{F}" /> の 4 乗)</span>}>
                <p><InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> に対して、<InlineMath math="\mathcal{F}^2 f(x) = (2\pi)^n f(-x)" /> で、<InlineMath math="\mathcal{F}^4 = (2\pi)^{2n}\,\mathrm{Id}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反転公式 <InlineMath math="f(x) = (2\pi)^{-n}\displaystyle \int \hat{f}(\xi)e^{ix \cdot \xi}\, d\xi" /> から、<InlineMath math="(2\pi)^n f(-x) = \displaystyle \int \hat{f}(\xi) e^{-ix \cdot \xi}\, d\xi = \mathcal{F}\hat{f}(x)" /> である。もう一度適用すると、<InlineMath math="\mathcal{F}^4 f = (2\pi)^n \mathcal{F}[f(-\cdot)] = (2\pi)^{2n} f" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 3.2-1 が与える固有値の候補を、具体的に書き下します。</p>

            <ContentBox type="example" title="Example 3.2-2 (固有値の可能性)">
                <p>Proposition 3.2-1 により、<InlineMath math="\mathcal{F}" /> の固有値 <InlineMath math="\lambda" /> は、<InlineMath math="\lambda^4 = (2\pi)^{2n}" /> を満たす。すなわち <InlineMath math="\lambda \in \{(2\pi)^{n/2}\} \cdot \{1, -1, i, -i\}" /> である。Example 3.2-1 のガウス関数は、<InlineMath math="\lambda = (2\pi)^{n/2}" /> の固有関数である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルミート関数</h2>

            <p className="leading-relaxed">固有値 <InlineMath math="\lambda" /> の固有関数を、具体的に構成します。まず、1 変数の場合を扱います。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (エルミート多項式とエルミート関数)">
                <p><InlineMath math="k = 0, 1, 2, \dots" /> に対し、<b>エルミート多項式</b>（Hermite polynomial）<InlineMath math="H_k" /> と<b>エルミート関数</b> <InlineMath math="\psi_k" /> を、次で定める。</p>
                <BlockMath math="H_k(x) = (-1)^k e^{x^2} \frac{d^k}{dx^k} e^{-x^2}, \qquad \psi_k(x) = H_k(x)\, e^{-x^2/2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (低次のエルミート関数)">
                <p><InlineMath math="H_0 = 1" />、<InlineMath math="H_1 = 2x" />、<InlineMath math="H_2 = 4x^2 - 2" /> で、<InlineMath math="\psi_0 = e^{-x^2/2}" />、<InlineMath math="\psi_1 = 2x\, e^{-x^2/2}" />、<InlineMath math="\psi_2 = (4x^2 - 2)\, e^{-x^2/2}" /> である。<InlineMath math="H_k" /> は、<InlineMath math="k" /> 次の多項式で、最高次の係数は <InlineMath math="2^k" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">エルミート多項式は、次の母関数をもちます。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (母関数)">
                <p>すべての <InlineMath math="x, t \in \mathbb{R}" /> について、次が成り立つ。</p>
                <BlockMath math="G(x, t) := e^{2xt - t^2 - x^2/2} = \sum_{k=0}^{\infty} \psi_k(x)\, \frac{t^k}{k!}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e^{-(x - t)^2} = e^{-x^2}e^{2xt - t^2}" /> をテイラー展開する。<InlineMath math="\dfrac{\partial^k}{\partial t^k} e^{-(x - t)^2}\Big|_{t = 0} = (-1)^k \dfrac{d^k}{dx^k}e^{-x^2}" /> なので、<InlineMath math="\displaystyle e^{-(x - t)^2} = \displaystyle \sum_k (-1)^k \frac{d^k}{dx^k}(e^{-x^2}) \frac{t^k}{k!}" /> である。両辺に <InlineMath math="e^{x^2/2}" /> をかけ、<InlineMath math="(-1)^k\dfrac{d^k}{dx^k}e^{-x^2} = H_k(x)e^{-x^2}" /> を使うと、<InlineMath math="\displaystyle e^{2xt - t^2 - x^2/2} = \displaystyle \sum_k H_k(x)e^{-x^2/2}\frac{t^k}{k!}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 3.2-1 の母関数を、<InlineMath math="t" /> のべきに展開して、低次の項を計算します。</p>

            <ContentBox type="example" title="Example 3.2-4 (母関数の低次の項)">
                <p><InlineMath math="G(x, t) = e^{-x^2/2}\bigl(1 + 2xt + (2x^2 - 1)t^2 + \cdots \bigr)" /> で、<InlineMath math="t^2/2!" /> の係数は、<InlineMath math="2(2x^2 - 1)e^{-x^2/2} = \psi_2(x)" /> に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">母関数からは、エルミート関数の直交性と、フーリエ変換の固有関数であることが読み取れます。次の定理が、その結果です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (エルミート関数の性質)">
                <p>次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle \int_{\mathbb{R}} \psi_j\, \psi_k\, dx = \sqrt{\pi}\, 2^k\, k!\,\delta_{jk}" /> である。</li>
                    <li><InlineMath math="\hat{\psi_k} = \sqrt{2\pi}\ (-i)^k\,\psi_k" /> である。</li>
                    <li><InlineMath math="\{\psi_k\}" /> は、<InlineMath math="L^2(\mathbb{R})" /> の完全直交系である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>直交性</b>：<InlineMath math="\displaystyle \int G(x, s)G(x, t)\, dx = e^{-s^2 - t^2}\int e^{-x^2 + 2x(s + t)}\, dx = \sqrt{\pi}\, e^{2st} = \sqrt{\pi}\sum_k \frac{(2st)^k}{k!}" /> である。左辺を Lemma 3.2-1 で展開して、<InlineMath math="s^j t^k" /> の係数を比べると、<InlineMath math="\displaystyle \int \psi_j\psi_k\, dx = \sqrt{\pi}\, 2^k k!\,\delta_{jk}" /> を得る。</p>
                <p className="mt-2"><b>固有性</b>：<InlineMath math="G(x, t) = e^{t^2}e^{-(x - 2t)^2/2}" /> と書ける。<InlineMath math="x" /> について変換すると、<InlineMath math="\hat{G}(\xi, t) = \sqrt{2\pi}\, e^{t^2 - 2it\xi - \xi^2/2}" /> である。一方、<InlineMath math="G(\xi, -it) = e^{-2it\xi + t^2 - \xi^2/2}" /> なので、<InlineMath math="\displaystyle \hat{G}(\xi, t) = \sqrt{2\pi}\, G(\xi, -it) = \sqrt{2\pi}\displaystyle \sum_k (-i)^k\psi_k(\xi)\frac{t^k}{k!}" /> である（和と積分の順序交換は、優収束定理による）。<InlineMath math="t^k" /> の係数を比べて、<InlineMath math="\hat{\psi_k} = \sqrt{2\pi}(-i)^k\psi_k" /> を得る。</p>
                <p className="mt-2"><b>完全性</b>：<InlineMath math="f \in L^2(\mathbb{R})" /> がすべての <InlineMath math="\psi_k" /> に直交するとする。<InlineMath math="\psi_0, \dots, \psi_N" /> の張る空間は、<InlineMath math="e^{-x^2/2}" /> に <InlineMath math="N" /> 次以下の多項式をかけたもの全体なので、<InlineMath math="\displaystyle \int f(x)e^{-x^2/2}x^k\, dx = 0" />（<InlineMath math="k \ge 0" />）である。<InlineMath math="g(z) = \displaystyle \int f(x)e^{-x^2/2}e^{-izx}\, dx" />（<InlineMath math="z \in \mathbb{C}" />）は、整関数で、<InlineMath math="g^{(k)}(0) = (-i)^k\displaystyle \int f e^{-x^2/2}x^k\, dx = 0" /> である。よって <InlineMath math="g \equiv 0" /> で、<InlineMath math="e^{-x^2/2}f \in L^1" /> のフーリエ変換が 0 になり、<InlineMath math="f = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.2-2 の固有値の主張を、<InlineMath math="\psi_1" /> で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-5 (固有値の確認)">
                <p><InlineMath math="\psi_1" /> について、<InlineMath math="\hat{\psi_1} = -i\sqrt{2\pi}\,\psi_1" /> を確かめる。<InlineMath math="\mathcal{F}[xe^{-x^2/2}] = i\dfrac{d}{d\xi}\mathcal{F}[e^{-x^2/2}] = i\sqrt{2\pi}(-\xi)e^{-\xi^2/2}" /> なので、<InlineMath math="\hat{\psi_1} = -2i\sqrt{2\pi}\,\xi\, e^{-\xi^2/2} = -i\sqrt{2\pi}\,\psi_1(\xi)" /> である。また、<InlineMath math="\psi_2" /> では、原点で <InlineMath math="\hat{\psi_2}(0) = \displaystyle \int (4x^2 - 2)e^{-x^2/2}dx = 4\sqrt{2\pi} - 2\sqrt{2\pi} = 2\sqrt{2\pi}" /> で、<InlineMath math="-\sqrt{2\pi}\,\psi_2(0) = 2\sqrt{2\pi}" /> と一致する。<InlineMath math="\|\psi_1\|_2^2 = \displaystyle \int 4x^2e^{-x^2}dx = 2\sqrt{\pi}" /> も、<InlineMath math="\sqrt{\pi}\cdot 2 \cdot 1!" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">1 変数のエルミート関数の積を作ると、<InlineMath math="n" /> 次元に拡張されます。これが次の系です。</p>

            <ContentBox type="corollary" title={<span>Corollary 3.2-1 (<InlineMath math="n" /> 次元のエルミート関数)</span>}>
                <p>多重指数 <InlineMath math="\kappa = (\kappa_1, \dots, \kappa_n)" /> に対し、<InlineMath math="\Psi_\kappa(x) = \psi_{\kappa_1}(x_1)\cdots\psi_{\kappa_n}(x_n)" /> とおく。<InlineMath math="\{\Psi_\kappa\}" /> は、<InlineMath math="L^2(\mathbb{R}^n)" /> の完全直交系で、<InlineMath math="\hat{\Psi_\kappa} = (2\pi)^{n/2}(-i)^{|\kappa|}\Psi_\kappa" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>変換は、積の形の関数を、各変数の変換の積に分けるので、固有値の式は、Theorem 3.2-2 から従う。直交性は、フビニの定理から従う。完全性は、<InlineMath math="f \perp \Psi_\kappa" /> から、1 変数の場合と同様に、<InlineMath math="\displaystyle \int f(x)e^{-|x|^2/2}x^\kappa\, dx = 0" /> がすべての <InlineMath math="\kappa" /> で成り立ち、<InlineMath math="z \in \mathbb{C}^n" /> の関数 <InlineMath math="\displaystyle \int fe^{-|x|^2/2}e^{-iz \cdot x}\, dx" /> の（すべての偏導関数が原点で 0 になる）整関数としての性質により、<InlineMath math="f = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n = 2" /> の場合に、Corollary 3.2-1 の固有値を確かめます。</p>

            <ContentBox type="example" title="Example 3.2-6 (2 次元の固有値)">
                <p><InlineMath math="n = 2" />、<InlineMath math="\Psi_{(1, 1)}(x) = 4x_1x_2\, e^{-|x|^2/2}" /> のとき、<InlineMath math="|\kappa| = 2" /> なので <InlineMath math="\hat{\Psi}_{(1, 1)} = (2\pi)(-i)^2\Psi_{(1, 1)} = -2\pi\,\Psi_{(1, 1)}" /> である。固有値 <InlineMath math="-2\pi" /> は、<InlineMath math="\lambda^4 = (2\pi)^4" /> を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">こうして、<InlineMath math="L^2(\mathbb{R}^n)" /> が、フーリエ変換の固有空間 <InlineMath math="E_j" />（固有値 <InlineMath math="(2\pi)^{n/2}(-i)^j" />）の直交直和に分かれ、各 <InlineMath math="E_j" /> は、<InlineMath math="|\kappa| \equiv j \pmod 4" /> のエルミート関数が張る閉部分空間になります。</p>

            <ContentBox type="remark" title="調和振動子とフーリエ変換">
                <p>エルミート関数は、量子力学の調和振動子 <InlineMath math="H = -\dfrac{d^2}{dx^2} + x^2" /> の固有関数で、<InlineMath math="H\psi_k = (2k + 1)\psi_k" /> を満たします。フーリエ変換が <InlineMath math="H" /> と可換であることが、エルミート関数が固有関数になる背景です。この対応は、フーリエ変換を、位相空間の回転 <InlineMath math="e^{-i\theta H/2}" /> の特別な場合（<InlineMath math="\theta = \pi/2" />）として、分数階フーリエ変換（回転角が一般の <InlineMath math="\theta" />）に拡張する理論の出発点です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="\mathcal{S}" /> 上のフーリエ変換の位相的な性質と、固有関数の完全系を確かめました。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathcal{F}" /> は、<InlineMath math="\mathcal{S}(\mathbb{R}^n)" /> のフレシェ同型で、<InlineMath math="\mathcal{F}^4 = (2\pi)^{2n}" /> である（Theorem 3.2-1、Proposition 3.2-1）。</li>
                    <li>エルミート関数は、<InlineMath math="e^{2xt - t^2 - x^2/2}" /> を母関数とする（Lemma 3.2-1）。</li>
                    <li>エルミート関数は、直交系で、<InlineMath math="\mathcal{F}" /> の固有関数（固有値 <InlineMath math="\sqrt{2\pi}(-i)^k" />）で、完全である（Theorem 3.2-2）。</li>
                    <li><InlineMath math="n" /> 次元では、積の形のエルミート関数が完全直交系になる（Corollary 3.2-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
