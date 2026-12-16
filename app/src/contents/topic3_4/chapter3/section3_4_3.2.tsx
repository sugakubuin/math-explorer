import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FourierInverseTransformAndInversion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.1 の Remark「フーリエ級数からの移行」では、関数がそのフーリエ変換から積分 <InlineMath math="\frac{1}{2\pi}\int\hat{f}(\xi)e^{ix\xi}d\xi" /> で復元されると予想しました。この節では、その予想を反転公式として証明します。証明の要点は、<InlineMath math="e^{-\varepsilon|\xi|}" /> という因子を挿入して積分の収束を保証し、その結果現れるポアソン核が <InlineMath math="\varepsilon \to 0" /> で元の関数を再現することです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆変換と乗法公式</h2>

            <p className="leading-relaxed">
                反転公式に現れる積分を、変換として定義しておきます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (逆フーリエ変換)">
                <p><InlineMath math="g \in L^1(\mathbb{R})" /> に対して</p>
                <BlockMath math="\check{g}(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}g(\xi)e^{ix\xi}\,d\xi" />
                <p>を <InlineMath math="g" /> の<b>逆フーリエ変換（inverse Fourier transform）</b>といい、<InlineMath math="\mathcal{F}^{-1}g" /> とも書く。定義から <InlineMath math="\check{g}(x) = \frac{1}{2\pi}\hat{g}(-x)" /> であり、<InlineMath math="\check{g}" /> も有界かつ一様連続である（Theorem 3.1-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (ポアソン核)">
                <p><InlineMath math="\varepsilon > 0" /> とし、<InlineMath math="g(\xi) = e^{-\varepsilon|\xi|}" /> とする。Example 3.1-1 とスケール変換（Proposition 3.1-1 (3)）から <InlineMath math="\hat{g}(x) = \frac{1}{\varepsilon}\cdot\frac{2}{1 + (x/\varepsilon)^2} = \frac{2\varepsilon}{\varepsilon^2 + x^2}" /> であり、これは偶関数なので</p>
                <BlockMath math="\check{g}(x) = \frac{1}{2\pi}\cdot\frac{2\varepsilon}{\varepsilon^2 + x^2} = \frac{\varepsilon}{\pi(x^2 + \varepsilon^2)}" />
                <p>である。この関数を<b>ポアソン核（Poisson kernel）</b>といい <InlineMath math="P_\varepsilon(x)" /> と書く。<InlineMath math="\int P_\varepsilon\,dx = \frac{1}{\pi}\Big[\arctan\frac{x}{\varepsilon}\Big]_{-\infty}^{\infty} = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                変換を2つの関数の間で「受け渡す」次の公式が、反転公式の証明の基礎になります。
            </p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (乗法公式)">
                <p><InlineMath math="f, g \in L^1(\mathbb{R})" /> ならば、次が成り立つ。</p>
                <BlockMath math="\int_{-\infty}^{\infty}\hat{f}(\xi)g(\xi)\,d\xi = \int_{-\infty}^{\infty}f(x)\hat{g}(x)\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>関数 <InlineMath math="(x, \xi) \mapsto f(x)g(\xi)e^{-ix\xi}" /> の絶対値の二重積分は、トネリの定理により <InlineMath math="\|f\|_1\|g\|_1 < \infty" /> である。フビニの定理（測度論）より積分の順序を交換でき、</p>
                <BlockMath math="\begin{aligned} \int\hat{f}(\xi)g(\xi)\,d\xi &= \iint f(x)g(\xi)e^{-ix\xi}\,dx\,d\xi \\ &= \int f(x)\hat{g}(x)\,dx \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                乗法公式は、片側の積分が計算しにくいとき、もう一方に移して計算するのにも使えます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (乗法公式による積分の計算)">
                <p><InlineMath math="f = \mathbf{1}_{[-1,1]}" />、<InlineMath math="g(\xi) = e^{-|\xi|}" /> とすると、<InlineMath math="\hat{f}(\xi) = 2\sin\xi/\xi" />、<InlineMath math="\hat{g}(x) = 2/(1 + x^2)" /> である。乗法公式から</p>
                <BlockMath math="\int_{-\infty}^{\infty}\frac{2\sin\xi}{\xi}e^{-|\xi|}\,d\xi = \int_{-1}^{1}\frac{2}{1 + x^2}\,dx = 4\arctan 1 = \pi" />
                <p>となる。被積分関数は偶関数なので <InlineMath math="\displaystyle \int_0^\infty\frac{\sin\xi}{\xi}e^{-\xi}\,d\xi = \frac{\pi}{4}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反転公式</h2>

            <p className="leading-relaxed">
                ポアソン核で関数を平均すると、<InlineMath math="\varepsilon \to 0" /> で元の関数に戻ります。これは §3.3 の近似単位元の特別な場合ですが、反転公式に必要な形で先に示します。
            </p>

            <ContentBox type="lemma" title="Lemma 3.2-2 (ポアソン核による近似)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> と <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="u_\varepsilon(x) = \int f(x - y)P_\varepsilon(y)\,dy" /> とおく。この積分はほとんどすべての <InlineMath math="x" /> で絶対収束し、<InlineMath math="\varepsilon \to 0" /> のとき <InlineMath math="\|u_\varepsilon - f\|_1 \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x, y) \mapsto f(x - y)P_\varepsilon(y)" /> は可測であり（測度論）、トネリの定理から <InlineMath math="\iint|f(x - y)|P_\varepsilon(y)\,dx\,dy = \|f\|_1" /> なので、積分はほとんどすべての <InlineMath math="x" /> で絶対収束する。<InlineMath math="\int P_\varepsilon = 1" /> を使うと</p>
                <BlockMath math="u_\varepsilon(x) - f(x) = \int\big(f(x - y) - f(x)\big)P_\varepsilon(y)\,dy" />
                <p>である。両辺の絶対値を <InlineMath math="x" /> で積分し、トネリの定理で順序を交換すると、<InlineMath math="\tau_yf(x) = f(x - y)" /> として</p>
                <BlockMath math="\begin{aligned} \|u_\varepsilon - f\|_1 &\le \int\|\tau_yf - f\|_1\,P_\varepsilon(y)\,dy \\ &= \int\|\tau_{\varepsilon z}f - f\|_1\,P_1(z)\,dz \end{aligned}" />
                <p>となる（最後に <InlineMath math="y = \varepsilon z" /> と置換し、<InlineMath math="P_\varepsilon(\varepsilon z)\varepsilon = P_1(z)" /> を使った）。被積分関数は <InlineMath math="2\|f\|_1P_1(z)" /> で抑えられ、平行移動の <InlineMath math="L^1" /> 連続性（測度論）より各 <InlineMath math="z" /> で <InlineMath math="\varepsilon \to 0" /> のとき 0 に収束する。優収束定理より右辺は 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ポアソン核が原点に集中していく様子を、数値で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (ポアソン核の集中)">
                <p><InlineMath math="\delta > 0" /> とすると</p>
                <BlockMath math="\int_{|x|\ge\delta}P_\varepsilon(x)\,dx = 1 - \frac{2}{\pi}\arctan\frac{\delta}{\varepsilon}" />
                <p>である。<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\arctan(\delta/\varepsilon) \to \pi/2" /> なので、これは 0 に収束する。たとえば <InlineMath math="\delta = 0.1" /> のとき、<InlineMath math="\varepsilon = 0.01" /> では約 <InlineMath math="0.063" />、<InlineMath math="\varepsilon = 0.001" /> では約 <InlineMath math="0.0064" /> である。総量 1 の大部分が原点の近くに集まっていく。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上の準備で、反転公式を証明できます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (反転公式)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> かつ <InlineMath math="\hat{f} \in L^1(\mathbb{R})" /> ならば、ほとんどすべての <InlineMath math="x" /> で</p>
                <BlockMath math="f(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}\hat{f}(\xi)e^{ix\xi}\,d\xi" />
                <p>が成り立つ。特に <InlineMath math="f" /> は連続関数とほとんど至るところ等しく、<InlineMath math="f" /> が連続ならすべての <InlineMath math="x" /> で等号が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> と <InlineMath math="\varepsilon > 0" /> を固定し、<InlineMath math="g(\xi) = \frac{1}{2\pi}e^{-\varepsilon|\xi|}e^{ix\xi}" /> とおく。変調則と Example 3.2-1 から <InlineMath math="\hat{g}(y) = \frac{1}{2\pi}\int e^{-\varepsilon|\xi|}e^{i(x-y)\xi}\,d\xi = P_\varepsilon(x - y)" /> である。乗法公式（Lemma 3.2-1）より</p>
                <BlockMath math="\frac{1}{2\pi}\int\hat{f}(\xi)e^{-\varepsilon|\xi|}e^{ix\xi}\,d\xi = \int f(y)P_\varepsilon(x - y)\,dy" />
                <p>が成り立つ。右辺は <InlineMath math="y \mapsto x - y" /> の置換で Lemma 3.2-2 の <InlineMath math="u_\varepsilon(x)" /> に等しい。</p>
                <p>左辺は、<InlineMath math="\hat{f} \in L^1" /> なので優収束定理により、すべての <InlineMath math="x" /> で <InlineMath math="\varepsilon \to 0" /> のとき <InlineMath math="(\hat{f})^\vee(x)" /> に収束する。右辺は Lemma 3.2-2 より <InlineMath math="L^1" /> で <InlineMath math="f" /> に収束するので、ある列 <InlineMath math="\varepsilon_k \to 0" /> に沿ってほとんどすべての <InlineMath math="x" /> で <InlineMath math="f(x)" /> に収束する（測度論）。よってほとんど至るところ <InlineMath math="f = (\hat{f})^\vee" /> である。<InlineMath math="(\hat{f})^\vee" /> は連続であり、<InlineMath math="f" /> も連続なら、ほとんど至るところ等しい2つの連続関数は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                反転公式を既知の変換に適用すると、新しい積分の値が得られます。
            </p>

            <ContentBox type="example" title={<span>Example 3.2-4 (<InlineMath math="e^{-|x|}" /> の反転とポアソン核の変換)</span>}>
                <p><InlineMath math="f(x) = e^{-|x|}" /> は連続で、<InlineMath math="\hat{f} = 2/(1 + \xi^2)" /> は可積分である（<InlineMath math="\int\hat{f} = 2\pi" />）。反転公式から、すべての <InlineMath math="x" /> で</p>
                <BlockMath math="e^{-|x|} = \frac{1}{2\pi}\int_{-\infty}^{\infty}\frac{2e^{ix\xi}}{1 + \xi^2}\,d\xi" />
                <p>である。虚部は奇関数の積分なので 0 であり、<InlineMath math="\displaystyle \int_{-\infty}^\infty\frac{\cos x\xi}{1 + \xi^2}\,d\xi = \pi e^{-|x|}" /> を得る。</p>
                <p>同じ議論を <InlineMath math="e^{-\varepsilon|x|}" />（変換は <InlineMath math="2\varepsilon/(\varepsilon^2 + \xi^2) = 2\pi P_\varepsilon(\xi)" />）に適用すると <InlineMath math="e^{-\varepsilon|x|} = \int P_\varepsilon(\xi)e^{ix\xi}\,d\xi" /> となる。<InlineMath math="P_\varepsilon" /> は偶関数なので、これは <InlineMath math="\widehat{P_\varepsilon}(\xi) = e^{-\varepsilon|\xi|}" /> を意味する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                反転公式から、可積分関数がフーリエ変換で決まることが直ちに従います。
            </p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (一意性)">
                <p><InlineMath math="f \in L^1(\mathbb{R})" /> で <InlineMath math="\hat{f} = 0" /> ならば、ほとんど至るところ <InlineMath math="f = 0" /> である。したがって、<InlineMath math="f, g \in L^1" /> で <InlineMath math="\hat{f} = \hat{g}" /> ならば、ほとんど至るところ <InlineMath math="f = g" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{f} = 0" /> は可積分なので Theorem 3.2-1 を適用でき、ほとんど至るところ <InlineMath math="f = (\hat{f})^\vee = 0" /> である。後半は <InlineMath math="f - g" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                反転公式の仮定 <InlineMath math="\hat{f} \in L^1" /> は、不連続な関数では満たされません。
            </p>

            <ContentBox type="example" title="Example 3.2-5 (反転公式の仮定が満たされない例)">
                <p><InlineMath math="f = \mathbf{1}_{[-1,1]}" /> の変換 <InlineMath math="\hat{f}(\xi) = 2\sin\xi/\xi" /> は可積分でない。実際、区間 <InlineMath math="[k\pi, (k+1)\pi]" /> では <InlineMath math="1/\xi \ge 1/((k+1)\pi)" /> なので</p>
                <BlockMath math="\begin{aligned} &\int_{k\pi}^{(k+1)\pi}\left|\frac{\sin\xi}{\xi}\right|d\xi \\ &\quad\ge \frac{1}{(k+1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin\xi|\,d\xi \\ &\quad= \frac{2}{(k+1)\pi} \end{aligned}" />
                <p>であり、<InlineMath math="k" /> について足すと調和級数になって発散する。このことは Theorem 3.2-1 からも予想できる。<InlineMath math="\hat{f}" /> が可積分なら <InlineMath math="f" /> は連続関数とほとんど至るところ等しいはずだが、跳びを持つ <InlineMath math="\mathbf{1}_{[-1,1]}" /> はそうではないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                反転公式の帰結として、変換を2回施したときの公式を記しておきます。
            </p>

            <ContentBox type="remark" title="二重変換と規格化">
                <p><InlineMath math="f, \hat{f} \in L^1" /> なら、反転公式と <InlineMath math="\check{g}(x) = \frac{1}{2\pi}\hat{g}(-x)" /> から、ほとんどすべての <InlineMath math="x" /> で <InlineMath math="\hat{\hat{f}}(x) = 2\pi f(-x)" /> が成り立ちます。フーリエ変換を4回施すと <InlineMath math="(2\pi)^2" /> 倍の元の関数に戻るわけです。定数 <InlineMath math="2\pi" /> は規格化の流儀によるもので、<InlineMath math="(2\pi)^{-1/2}" /> を変換と逆変換の両方に付ける流儀では <InlineMath math="\hat{\hat{f}}(x) = f(-x)" /> となります。また、Example 3.2-5 のような関数の反転は、§3.4 の <InlineMath math="L^2" /> 理論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「逆フーリエ変換と反転公式」の内容を、次にまとめます。続く §3.3 では「畳み込み定理」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>逆フーリエ変換を <InlineMath math="\check{g}(x) = \frac{1}{2\pi}\int g(\xi)e^{ix\xi}d\xi" /> で定める。<InlineMath math="e^{-\varepsilon|\xi|}" /> の逆変換はポアソン核 <InlineMath math="P_\varepsilon" /> である。</li>
                    <li>乗法公式 <InlineMath math="\int\hat{f}g = \int f\hat{g}" /> はフビニの定理から従う。</li>
                    <li>ポアソン核による平均は <InlineMath math="L^1" /> で元の関数に収束する。</li>
                    <li><InlineMath math="f, \hat{f} \in L^1" /> ならほとんど至るところ <InlineMath math="f = (\hat{f})^\vee" /> であり（反転公式）、可積分関数はフーリエ変換で一意に決まる。</li>
                    <li>不連続な関数では <InlineMath math="\hat{f} \notin L^1" /> となり、反転には <InlineMath math="L^2" /> 理論が必要になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
