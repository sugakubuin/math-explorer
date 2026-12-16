import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultiDimensionalSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                画像は2次元、空間の波動や熱伝導は3次元の現象です。この節では、フーリエ変換を <InlineMath math="\mathbb{R}^n" /> 上の関数に拡張します。積 <InlineMath math="x\xi" /> を内積 <InlineMath math="\mathbf{x}\cdot\boldsymbol{\xi}" /> に置き換えるだけで、1次元の理論のほとんどがそのまま成り立ちます。新しく現れるのは、線形変換や回転との関係です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\mathbb{R}^n" /> 上のフーリエ変換</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbf{x} = (x_1, \ldots, x_n)" />、<InlineMath math="\boldsymbol{\xi} = (\xi_1, \ldots, \xi_n)" /> とし、<InlineMath math="\displaystyle \mathbf{x}\cdot\boldsymbol{\xi} = \sum_j x_j\xi_j" /> を内積とします。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (多次元フーリエ変換)">
                <p><InlineMath math="f \in L^1(\mathbb{R}^n)" /> に対して</p>
                <BlockMath math="\hat{f}(\boldsymbol{\xi}) = \int_{\mathbb{R}^n}f(\mathbf{x})e^{-i\mathbf{x}\cdot\boldsymbol{\xi}}\,d\mathbf{x}" />
                <p>を <InlineMath math="f" /> の<b>フーリエ変換</b>という。<InlineMath math="g \in L^1(\mathbb{R}^n)" /> の<b>逆フーリエ変換</b>は</p>
                <BlockMath math="\check{g}(\mathbf{x}) = \frac{1}{(2\pi)^n}\int_{\mathbb{R}^n}g(\boldsymbol{\xi})e^{i\mathbf{x}\cdot\boldsymbol{\xi}}\,d\boldsymbol{\xi}" />
                <p>で定める。係数 <InlineMath math="(2\pi)^{-n}" /> は、1次元の係数 <InlineMath math="(2\pi)^{-1}" /> が各変数ごとに掛かったものである。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-1 (<InlineMath math="n" /> 次元ガウス関数)</span>}>
                <p><InlineMath math="f(\mathbf{x}) = e^{-|\mathbf{x}|^2/2}" /> とする。<InlineMath math="\displaystyle |\mathbf{x}|^2 = \sum_j x_j^2" /> と <InlineMath math="\displaystyle e^{-i\mathbf{x}\cdot\boldsymbol{\xi}} = \prod_j e^{-ix_j\xi_j}" /> より被積分関数は各変数の関数の積に分かれ、フビニの定理と1次元の結果 <InlineMath math="\mathcal{F}[e^{-x^2/2}] = \sqrt{2\pi}\,e^{-\xi^2/2}" />（Example 3.5-1）から</p>
                <BlockMath math="\hat{f}(\boldsymbol{\xi}) = \prod_{j=1}^n\sqrt{2\pi}\,e^{-\xi_j^2/2} = (2\pi)^{n/2}e^{-|\boldsymbol{\xi}|^2/2}" />
                <p>である。1次元と同様、<InlineMath math="e^{-|\mathbf{x}|^2/2}" /> は定数倍を除いて変換で不変である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この計算は、各変数の関数の積に一般化できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (直積型関数の変換)">
                <p><InlineMath math="f_1, \ldots, f_n \in L^1(\mathbb{R})" /> とし、<InlineMath math="f(\mathbf{x}) = f_1(x_1)\cdots f_n(x_n)" /> とおく。このとき <InlineMath math="f \in L^1(\mathbb{R}^n)" /> であり、次が成り立つ。</p>
                <BlockMath math="\hat{f}(\boldsymbol{\xi}) = \hat{f}_1(\xi_1)\cdots\hat{f}_n(\xi_n)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>トネリの定理（測度論）より <InlineMath math="\displaystyle \int|f| = \prod_j\int|f_j| < \infty" /> なので <InlineMath math="f \in L^1(\mathbb{R}^n)" /> である。<InlineMath math="\displaystyle f(\mathbf{x})e^{-i\mathbf{x}\cdot\boldsymbol{\xi}} = \prod_jf_j(x_j)e^{-ix_j\xi_j}" /> は可積分なので、フビニの定理により積分を各変数の積分の積に分けられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                直積型の関数として最も単純な、正方形の定義関数の変換を求めます。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (正方形の定義関数)">
                <p><InlineMath math="\mathbf{1}_{[-1,1]^2}(x, y) = \mathbf{1}_{[-1,1]}(x)\mathbf{1}_{[-1,1]}(y)" /> なので、Proposition 4.3-1 と Example 3.1-2 より</p>
                <BlockMath math="\widehat{\mathbf{1}_{[-1,1]^2}}(\xi_1, \xi_2) = \frac{4\sin\xi_1\sin\xi_2}{\xi_1\xi_2}" />
                <p>である（<InlineMath math="\xi_j = 0" /> では <InlineMath math="\sin\xi_j/\xi_j" /> を 1 と読む）。座標軸の方向にはゆっくり（<InlineMath math="1/|\boldsymbol{\xi}|" /> 程度で）減衰し、対角線の方向には速く（<InlineMath math="1/|\boldsymbol{\xi}|^2" /> 程度で）減衰する。正方形の辺の向きが変換に反映されている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                1次元の基本定理は、フビニの定理によってすべて多次元に拡張されます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (多次元フーリエ変換の基本定理)">
                <p><InlineMath math="f, g \in L^1(\mathbb{R}^n)" /> とする。</p>
                <p>(1) <InlineMath math="|\hat{f}| \le \|f\|_1" /> であり、<InlineMath math="\hat{f}" /> は一様連続で、<InlineMath math="|\boldsymbol{\xi}| \to \infty" /> で <InlineMath math="\hat{f}(\boldsymbol{\xi}) \to 0" /> である（リーマン＝ルベーグの補題）。</p>
                <p>(2) <InlineMath math="f" /> が <InlineMath math="C^1" /> 級で <InlineMath math="\partial_jf \in L^1" /> ならば、<InlineMath math="\widehat{\partial_jf} = i\xi_j\hat{f}" /> である。</p>
                <p>(3) 畳み込み <InlineMath math="(f * g)(\mathbf{x}) = \int f(\mathbf{x} - \mathbf{y})g(\mathbf{y})\,d\mathbf{y}" /> について <InlineMath math="\widehat{f * g} = \hat{f}\hat{g}" /> である。</p>
                <p>(4) <InlineMath math="\hat{f} \in L^1(\mathbb{R}^n)" /> ならば、ほとんどすべての <InlineMath math="\mathbf{x}" /> で <InlineMath math="f = (\hat{f})^\vee" /> である（反転公式）。</p>
                <p>(5) <InlineMath math="f \in L^1 \cap L^2(\mathbb{R}^n)" /> ならば <InlineMath math="\|\hat{f}\|_2^2 = (2\pi)^n\|f\|_2^2" /> である（プランシュレルの等式）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 評価と一様連続性は1次元（Theorem 3.1-1）と同じ証明で示される。リーマン＝ルベーグの補題については、まず直方体 <InlineMath math="\displaystyle Q = \prod_j[\alpha_j, \beta_j]" /> の定義関数では、Proposition 4.3-1 と1次元の計算から</p>
                <BlockMath math="|\widehat{\mathbf{1}_Q}(\boldsymbol{\xi})| \le \prod_j\min\Big(\beta_j - \alpha_j,\ \frac{2}{|\xi_j|}\Big)" />
                <p>である。<InlineMath math="|\boldsymbol{\xi}| \to \infty" /> のとき、ある <InlineMath math="j" /> で <InlineMath math="|\xi_j| \ge |\boldsymbol{\xi}|/\sqrt{n}" /> となるので、右辺は 0 に収束する。直方体の定義関数の線形結合は <InlineMath math="L^1(\mathbb{R}^n)" /> で稠密なので（測度論）、<InlineMath math="|\hat{f} - \hat{h}| \le \|f - h\|_1" /> を使って1次元と同様に結論を得る。</p>
                <p>(2) フビニの定理より、ほとんどすべての <InlineMath math="x_k" />（<InlineMath math="k \neq j" />）を固定したとき、<InlineMath math="x_j \mapsto f" /> と <InlineMath math="x_j \mapsto \partial_jf" /> は可積分である。この1変数関数に Proposition 3.1-2 (1) を使うと <InlineMath math="x_j" /> についての積分で因子 <InlineMath math="i\xi_j" /> が現れ、残りの変数で積分すれば主張を得る。</p>
                <p>(3) 1次元（Theorem 3.3-1）と同じく、フビニの定理と変数変換 <InlineMath math="\mathbf{x} - \mathbf{y} = \mathbf{z}" /> による。</p>
                <p>(4) <InlineMath math="\varepsilon > 0" /> とし、<InlineMath math="G_\varepsilon(\mathbf{x}) = (2\pi\varepsilon)^{-n/2}e^{-|\mathbf{x}|^2/(2\varepsilon)}" /> とおく。Example 4.3-1 とスケール変換から <InlineMath math="(2\pi)^{-n}\int e^{-\varepsilon|\boldsymbol{\xi}|^2/2}e^{i\mathbf{x}\cdot\boldsymbol{\xi}}\,d\boldsymbol{\xi} = G_\varepsilon(\mathbf{x})" /> である。フビニの定理で積分の順序を交換すると</p>
                <BlockMath math="\begin{aligned} &\frac{1}{(2\pi)^n}\int\hat{f}(\boldsymbol{\xi})e^{-\varepsilon|\boldsymbol{\xi}|^2/2}e^{i\mathbf{x}\cdot\boldsymbol{\xi}}\,d\boldsymbol{\xi} \\ &\quad= \int f(\mathbf{y})G_\varepsilon(\mathbf{x} - \mathbf{y})\,d\mathbf{y} = (G_\varepsilon * f)(\mathbf{x}) \end{aligned}" />
                <p>を得る。<InlineMath math="\varepsilon \to 0" /> のとき、左辺は優収束定理により各点で <InlineMath math="(\hat{f})^\vee(\mathbf{x})" /> に収束する。<InlineMath math="G_\varepsilon(\mathbf{x}) = \varepsilon^{-n/2}G_1(\mathbf{x}/\sqrt{\varepsilon})" />、<InlineMath math="\int G_1 = 1" /> なので、Proposition 3.3-2 (1) と同じ証明により右辺は <InlineMath math="L^1" /> で <InlineMath math="f" /> に収束し、部分列はほとんど至るところ収束する。よってほとんど至るところ <InlineMath math="f = (\hat{f})^\vee" /> である。</p>
                <p>(5) Theorem 3.4-1 の証明で、ポアソン核の代わりに <InlineMath math="G_\varepsilon" /> を使う。<InlineMath math="\tilde{f}(\mathbf{x}) = \overline{f(-\mathbf{x})}" />、<InlineMath math="h = f * \tilde{f}" /> とおくと、<InlineMath math="\hat{h} = |\hat{f}|^2" /> であり、<InlineMath math="h" /> は有界連続で <InlineMath math="h(\mathbf{0}) = \|f\|_2^2" /> である。(4) と同じ計算で</p>
                <BlockMath math="\begin{aligned} &\frac{1}{(2\pi)^n}\int|\hat{f}(\boldsymbol{\xi})|^2e^{-\varepsilon|\boldsymbol{\xi}|^2/2}\,d\boldsymbol{\xi} \\ &\quad= (G_\varepsilon * h)(\mathbf{0}) \end{aligned}" />
                <p>となる。<InlineMath math="\varepsilon \to 0" /> とすると、左辺は単調収束定理により <InlineMath math="(2\pi)^{-n}\|\hat{f}\|_2^2" /> に、右辺は <InlineMath math="h" /> の原点での連続性により（Proposition 3.3-2 (2) と同じ証明）<InlineMath math="h(\mathbf{0}) = \|f\|_2^2" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                1次元と同じく、微分則は偏微分方程式を代数方程式に変える道具になります。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (ラプラシアンを含む方程式)">
                <p>ラプラシアン <InlineMath math="\displaystyle \Delta = \sum_j\partial_j^2" /> について、Theorem 4.3-1 (2) を2回使うと、十分滑らかで可積分性を満たす <InlineMath math="u" /> では <InlineMath math="\widehat{\Delta u} = -|\boldsymbol{\xi}|^2\hat{u}" /> である。したがって方程式 <InlineMath math="(1 - \Delta)u = f" /> の解は</p>
                <BlockMath math="\hat{u}(\boldsymbol{\xi}) = \frac{\hat{f}(\boldsymbol{\xi})}{1 + |\boldsymbol{\xi}|^2}" />
                <p>を満たし、微分方程式が代数方程式に変わる。<InlineMath math="n = 1" /> では <InlineMath math="1/(1 + \xi^2)" /> が <InlineMath math="\frac{1}{2}e^{-|x|}" /> の変換なので（Example 3.1-1）、畳み込み定理から <InlineMath math="u = \frac{1}{2}e^{-|x|} * f" /> である。たとえば <InlineMath math="f" /> が連続で可積分なら、この <InlineMath math="u" /> が <InlineMath math="u - u'' = f" /> を満たすことは直接の微分で確かめられる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形変換と球対称関数</h2>

            <p className="leading-relaxed">
                多次元では、変数の線形変換に対する変換の振る舞いが重要になります。1次元のスケール変換（Proposition 3.1-1 (3)）の一般化です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (線形変換との関係)">
                <p><InlineMath math="A" /> を <InlineMath math="n" /> 次の実正則行列とし、<InlineMath math="f \in L^1(\mathbb{R}^n)" /> とする。このとき</p>
                <BlockMath math="\mathcal{F}[f(A\mathbf{x})](\boldsymbol{\xi}) = \frac{1}{|\det A|}\,\hat{f}\big(A^{-T}\boldsymbol{\xi}\big)" />
                <p>である（<InlineMath math="A^{-T} = (A^{-1})^T" />）。特に、<InlineMath math="f" /> が球対称（すべての直交行列 <InlineMath math="O" /> で <InlineMath math="f(O\mathbf{x}) = f(\mathbf{x})" />）ならば、<InlineMath math="\hat{f}" /> も球対称である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>変数変換公式（測度論）により <InlineMath math="\mathbf{y} = A\mathbf{x}" /> と置換すると <InlineMath math="d\mathbf{x} = |\det A|^{-1}d\mathbf{y}" /> であり、<InlineMath math="\mathbf{x}\cdot\boldsymbol{\xi} = A^{-1}\mathbf{y}\cdot\boldsymbol{\xi} = \mathbf{y}\cdot A^{-T}\boldsymbol{\xi}" /> なので</p>
                <BlockMath math="\begin{aligned} &\int f(A\mathbf{x})e^{-i\mathbf{x}\cdot\boldsymbol{\xi}}\,d\mathbf{x} \\ &\quad= \frac{1}{|\det A|}\int f(\mathbf{y})e^{-i\mathbf{y}\cdot A^{-T}\boldsymbol{\xi}}\,d\mathbf{y} \end{aligned}" />
                <p>となる。直交行列 <InlineMath math="O" /> では <InlineMath math="|\det O| = 1" />、<InlineMath math="O^{-T} = O" /> なので、<InlineMath math="f = f \circ O" /> の両辺を変換して <InlineMath math="\hat{f}(\boldsymbol{\xi}) = \hat{f}(O\boldsymbol{\xi})" /> を得る。同じ長さの2つのベクトルは直交行列で互いに写り合うので、<InlineMath math="\hat{f}" /> は <InlineMath math="|\boldsymbol{\xi}|" /> だけの関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                座標軸の方向に伸び縮みさせたガウス関数に、この命題を適用してみます。
            </p>

            <ContentBox type="example" title="Example 4.3-4 (異方的なガウス関数)">
                <p><InlineMath math="g(x, y) = e^{-(x^2 + y^2)}" /> の変換は、Proposition 4.3-1 と Proposition 3.5-1 より <InlineMath math="\hat{g}(\boldsymbol{\xi}) = \pi e^{-|\boldsymbol{\xi}|^2/4}" /> である。<InlineMath math="A = \mathrm{diag}(1, 2)" /> とすると <InlineMath math="e^{-(x^2 + 4y^2)} = g(A\mathbf{x})" /> であり、<InlineMath math="|\det A| = 2" />、<InlineMath math="A^{-T}\boldsymbol{\xi} = (\xi_1, \xi_2/2)" /> なので</p>
                <BlockMath math="\mathcal{F}\big[e^{-(x^2 + 4y^2)}\big](\boldsymbol{\xi}) = \frac{\pi}{2}e^{-\xi_1^2/4 - \xi_2^2/16}" />
                <p>である。<InlineMath math="y" /> 方向に縮んだ関数の変換は、<InlineMath math="\xi_2" /> 方向に広がる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-5 (3次元の指数関数)">
                <p><InlineMath math="n = 3" />、<InlineMath math="f(\mathbf{x}) = e^{-|\mathbf{x}|}" /> とする。<InlineMath math="\hat{f}" /> は球対称なので、<InlineMath math="\rho = |\boldsymbol{\xi}| > 0" /> として <InlineMath math="\boldsymbol{\xi} = (0, 0, \rho)" /> で計算すればよい。極座標 <InlineMath math="(r, \theta, \varphi)" /> で <InlineMath math="\mathbf{x}\cdot\boldsymbol{\xi} = r\rho\cos\theta" /> であり、<InlineMath math="u = \cos\theta" /> と置換すると</p>
                <BlockMath math="\int_0^\pi e^{-ir\rho\cos\theta}\sin\theta\,d\theta = \int_{-1}^{1}e^{-ir\rho u}\,du = \frac{2\sin(r\rho)}{r\rho}" />
                <p>なので</p>
                <BlockMath math="\begin{aligned} \hat{f}(\boldsymbol{\xi}) &= 2\pi\int_0^\infty e^{-r}\,\frac{2\sin(r\rho)}{r\rho}\,r^2\,dr \\ &= \frac{4\pi}{\rho}\int_0^\infty re^{-r}\sin(\rho r)\,dr \end{aligned}" />
                <p>となる。<InlineMath math="\displaystyle \int_0^\infty re^{-(1 - i\rho)r}dr = (1 - i\rho)^{-2} = (1 + i\rho)^2/(1 + \rho^2)^2" /> の虚部を取ると <InlineMath math="\displaystyle \int_0^\infty re^{-r}\sin(\rho r)\,dr = 2\rho/(1 + \rho^2)^2" /> なので</p>
                <BlockMath math="\hat{f}(\boldsymbol{\xi}) = \frac{8\pi}{(1 + |\boldsymbol{\xi}|^2)^2}" />
                <p>である。<InlineMath math="\boldsymbol{\xi} = \mathbf{0}" /> では <InlineMath math="\int e^{-r}4\pi r^2dr = 8\pi" /> となり、連続性とも整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 4.3-5 の計算は、球対称関数一般に適用できます。
            </p>

            <ContentBox type="remark" title="球対称関数の変換とベッセル関数">
                <p>球対称関数 <InlineMath math="f(\mathbf{x}) = f_0(|\mathbf{x}|)" /> の変換は、角度方向の積分を先に済ませると、動径方向の1次元積分（ハンケル変換）に帰着します。3次元では角度の積分が <InlineMath math="\sin(r\rho)/(r\rho)" /> になり、2次元では</p>
                <BlockMath math="\hat{f}(\boldsymbol{\xi}) = 2\pi\int_0^\infty f_0(r)J_0(r\rho)\,r\,dr" />
                <p>のように0次のベッセル関数 <InlineMath math="J_0" /> が現れます。一般の <InlineMath math="n" /> 次元では <InlineMath math="(n/2 - 1)" /> 次のベッセル関数が現れます。円形の開口による回折像などの計算は、この形になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「多次元フーリエ変換」を学びました。大切な点を次に整理します。続く §4.4 では「不確定性原理」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多次元フーリエ変換は <InlineMath math="\hat{f}(\boldsymbol{\xi}) = \int f(\mathbf{x})e^{-i\mathbf{x}\cdot\boldsymbol{\xi}}d\mathbf{x}" /> で定義され、逆変換の係数は <InlineMath math="(2\pi)^{-n}" /> である。</li>
                    <li>直積型関数の変換は1次元変換の積であり、ガウス関数 <InlineMath math="e^{-|\mathbf{x}|^2/2}" /> の変換は <InlineMath math="(2\pi)^{n/2}e^{-|\boldsymbol{\xi}|^2/2}" /> である。</li>
                    <li>リーマン＝ルベーグの補題、微分則、畳み込み定理、反転公式、プランシュレルの等式 <InlineMath math="\|\hat{f}\|_2^2 = (2\pi)^n\|f\|_2^2" /> が成り立つ。</li>
                    <li><InlineMath math="f(A\mathbf{x})" /> の変換は <InlineMath math="|\det A|^{-1}\hat{f}(A^{-T}\boldsymbol{\xi})" /> であり、球対称関数の変換は球対称である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
