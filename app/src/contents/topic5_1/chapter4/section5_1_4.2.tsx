import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH42 } from '../figures/Figures';

export default function HilbertTransform() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ヒルベルト変換は、特異積分作用素の最も基本的な例です。<InlineMath math="\mathbb{R}" /> 上で、関数 <InlineMath math="f" /> を、積分核 <InlineMath math="1/(\pi(x - y))" /> で畳み込む作用素で、核が原点で可積分でないため、コーシーの主値で定義されます。この節では、ヒルベルト変換をフーリエ乗数 <InlineMath math="-i\operatorname{sgn}\xi" /> として表示し、<InlineMath math="L^2" /> での有界性を示します。その後、コトラーの恒等式を使って、<InlineMath math="1 < p < \infty" /> で <InlineMath math="L^p" /> 有界であることを、フーリエ解析だけで証明します。</p>

            <p className="leading-relaxed">第 3 章の結果（<InlineMath math="\mathrm{pv}\,(1/x)" /> のフーリエ変換、超関数と関数の畳み込み）が、ここで使われます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主値積分とフーリエ乗数</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (ヒルベルト変換)">
                <p><InlineMath math="f \in \mathcal{S}(\mathbb{R})" /> に対して、<b>ヒルベルト変換</b>（Hilbert transform）を、次で定める。</p>
                <BlockMath math="Hf(x) = \frac{1}{\pi}\,\mathrm{pv}\!\int_{\mathbb{R}}\frac{f(y)}{x - y}\, dy = \lim_{\varepsilon \to 0}\frac{1}{\pi}\int_{|x - y| > \varepsilon}\frac{f(y)}{x - y}\, dy" />
                <p>すなわち <InlineMath math="Hf = \dfrac{1}{\pi}\,\mathrm{pv}\,\dfrac{1}{x} * f" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (区間の指示関数のヒルベルト変換)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> に対して、<InlineMath math="x \notin [0, 1]" /> では、<InlineMath math="\displaystyle Hf(x) = \dfrac{1}{\pi}\displaystyle \int_0^1\frac{dy}{x - y} = \dfrac{1}{\pi}\log\left|\dfrac{x}{x - 1}\right|" /> である。主値の計算でも、同じ式が <InlineMath math="x \in (0, 1)" /> で成り立つ。<InlineMath math="x = 2" /> のとき <InlineMath math="Hf(2) = \dfrac{\log 2}{\pi} \approx 0.2206" /> である。<InlineMath math="|x| \to \infty" /> では <InlineMath math="Hf(x) \approx \dfrac{1}{\pi x}" /> で、<InlineMath math="x = 0, 1" /> では対数的に発散する。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> のヒルベルト変換 <InlineMath math="Hf(x) = \pi^{-1}\log|x/(x - 1)|" />。<InlineMath math="x = 0, 1" /> で対数的に発散し、遠方では <InlineMath math="1/(\pi x)" /> のように減衰する。</>}>
                <FigH42 />
            </Figure>

            <ContentBox type="theorem" title="Theorem 4.2-1 (フーリエ乗数表示)">
                <p><InlineMath math="f \in \mathcal{S}(\mathbb{R})" /> に対して、次が成り立つ。</p>
                <BlockMath math="\widehat{Hf}(\xi) = -i\operatorname{sgn}(\xi)\,\hat{f}(\xi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.4-1 により、<InlineMath math="\widehat{T * f} = \hat{f}\hat{T}" />（<InlineMath math="T = \mathrm{pv}\,(1/x)" />）で、Theorem 3.3-1 により <InlineMath math="\hat{T} = -i\pi\operatorname{sgn}" /> である。したがって、<InlineMath math="\widehat{Hf} = \dfrac{1}{\pi}\cdot(-i\pi\operatorname{sgn}\xi)\hat{f} = -i\operatorname{sgn}(\xi)\hat{f}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.2-1 の乗数 <InlineMath math="-i\operatorname{sgn}\xi" /> が、三角関数とローレンツ関数にどう働くかを計算します。</p>

            <ContentBox type="example" title="Example 4.2-2 (三角関数とローレンツ関数)">
                <p><InlineMath math="f = \cos x" /> では、<InlineMath math="\hat{f} = \pi(\delta_1 + \delta_{-1})" /> に <InlineMath math="-i\operatorname{sgn}" /> をかけると <InlineMath math="-i\pi(\delta_1 - \delta_{-1})" /> で、これは <InlineMath math="\sin x" /> の変換である。よって <InlineMath math="H\cos = \sin" /> で、同様に <InlineMath math="H\sin = -\cos" /> である。また、<InlineMath math="f(x) = \dfrac{1}{1 + x^2}" /> では、<InlineMath math="\hat{f}(\xi) = \pi e^{-|\xi|}" /> なので、<InlineMath math="\widehat{Hf} = -i\pi\operatorname{sgn}(\xi)e^{-|\xi|}" /> である。逆変換で <InlineMath math="\displaystyle Hf(x) = \displaystyle \int_0^\infty e^{-\xi}\sin(x\xi)\, d\xi = \dfrac{x}{1 + x^2}" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">乗数の絶対値が 1 なので、<InlineMath math="L^2" /> での性質が、そのまま従います。</p>

            <ContentBox type="corollary" title={<span>Corollary 4.2-1 (<InlineMath math="L^2" /> での性質)</span>}>
                <p><InlineMath math="H" /> は、<InlineMath math="L^2(\mathbb{R})" /> 上の有界作用素に一意に拡張され、<InlineMath math="\|Hf\|_2 = \|f\|_2" />（<InlineMath math="f" /> の変換の <InlineMath math="\xi = 0" /> を除いて）である。また、<InlineMath math="H^2 = -\mathrm{Id}" />、<InlineMath math="H^* = -H" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>乗数 <InlineMath math="-i\operatorname{sgn}\xi" /> の絶対値は、<InlineMath math="\xi \ne 0" /> で <InlineMath math="1" /> なので、プランシュレルの等式から、<InlineMath math="\|Hf\|_2 = \|f\|_2" /> である。<InlineMath math="(-i\operatorname{sgn}\xi)^2 = -1" /> から <InlineMath math="H^2 = -\mathrm{Id}" /> である。乗数の複素共役は <InlineMath math="i\operatorname{sgn}\xi" /> で、これは <InlineMath math="-(-i\operatorname{sgn}\xi)" /> なので、<InlineMath math="H^* = -H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 4.2-1 の性質を踏まえ、<InlineMath math="f + iHf" /> が上半平面の解析関数の境界値になる例（解析信号）を見ます。</p>

            <ContentBox type="example" title="Example 4.2-3 (解析信号)">
                <p><InlineMath math="f = \dfrac{1}{1 + x^2}" /> に対し、<InlineMath math="f + iHf = \dfrac{1 + ix}{1 + x^2} = \dfrac{1}{1 - ix}" /> である。これは、上半平面 <InlineMath math="\operatorname{Im}z > 0" /> で解析的な関数 <InlineMath math="\dfrac{1}{1 - iz}" /> の境界値である（極は <InlineMath math="z = -i" /> にある）。一般に <InlineMath math="f + iHf" /> のフーリエ変換は、<InlineMath math="(1 + \operatorname{sgn}\xi)\hat{f}" /> で、正の周波数だけをもつ。この関数を、<b>解析信号</b>とよぶ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コトラーの恒等式と <InlineMath math="L^p" /> 有界性</h2>

            <p className="leading-relaxed"><InlineMath math="L^2" /> から <InlineMath math="L^p" /> に進むために、積の形の恒等式を使います。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (コトラーの恒等式)">
                <p><InlineMath math="f, g \in \mathcal{S}(\mathbb{R})" />（複素数値でもよい）に対して、次が成り立つ。</p>
                <BlockMath math="H\bigl(fHg + gHf\bigr) = Hf\cdot Hg - fg" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_\pm" /> を、<InlineMath math="\hat{f}\mathbf{1}_{\{\pm\xi > 0\}}" /> の逆変換とする。<InlineMath math="f = f_+ + f_-" /> で、<InlineMath math="Hf_+ = -if_+" />、<InlineMath math="Hf_- = if_-" /> である。<InlineMath math="g" /> も同様に分ける。展開すると、<InlineMath math="fHg + gHf = -2if_+g_+ + 2if_-g_-" /> で、<InlineMath math="f_+g_-" /> の項は互いに打ち消し合う。<InlineMath math="f_+g_+" /> の変換は、<InlineMath math="\hat{f_+}" /> と <InlineMath math="\hat{g_+}" /> の畳み込みで、<InlineMath math="[0, \infty)" /> に台をもつので、<InlineMath math="H(f_+g_+) = -if_+g_+" /> である。同様に <InlineMath math="H(f_-g_-) = if_-g_-" /> である。したがって、<InlineMath math="H(fHg + gHf) = -2f_+g_+ - 2f_-g_-" /> を得る。一方、<InlineMath math="Hf\cdot Hg - fg = (-if_+ + if_-)(-ig_+ + ig_-) - (f_+ + f_-)(g_+ + g_-)" /> を展開しても、<InlineMath math="-2f_+g_+ - 2f_-g_-" /> で、一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 4.2-1（コトラーの恒等式）を、<InlineMath math="f = g = \cos x" /> で確かめます。</p>

            <ContentBox type="example" title="Example 4.2-4 (恒等式の確認)">
                <p><InlineMath math="f = g = \cos x" /> （緩増加関数だが、同じ議論が成り立つ）では、<InlineMath math="Hf = \sin x" /> で、左辺は <InlineMath math="H(2\cos x\sin x) = H(\sin 2x) = -\cos 2x" /> である。右辺は <InlineMath math="\sin^2x - \cos^2x = -\cos 2x" /> で、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">コトラーの恒等式を使うと、<InlineMath math="L^p" /> での有界性を、<InlineMath math="p" /> を 2 倍にしながら、<InlineMath math="p = 2" /> から順に示せます。これが、ヒルベルト変換の <InlineMath math="L^p" /> 有界性の証明の骨格です。</p>

            <ContentBox type="theorem" title={<span>Theorem 4.2-2 (ヒルベルト変換の <InlineMath math="L^p" /> 有界性)</span>}>
                <p><InlineMath math="1 < p < \infty" /> に対し、ある定数 <InlineMath math="A_p" /> が存在して、すべての <InlineMath math="f \in \mathcal{S}(\mathbb{R})" /> で、次が成り立つ。</p>
                <BlockMath math="\|Hf\|_p \le A_p\,\|f\|_p" />
                <p>したがって、<InlineMath math="H" /> は、<InlineMath math="L^p(\mathbb{R})" /> 上の有界作用素に拡張される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b><InlineMath math="p = 2^k" /> の場合</b>：<InlineMath math="A_2 = 1" /> である。実数値の <InlineMath math="f \in \mathcal{S}" /> をとる。<InlineMath math="Hf" /> は、滑らかで有界、遠方で <InlineMath math="O(1/x)" /> なので、<InlineMath math="q > 1" /> のとき <InlineMath math="Hf \in L^q" /> である。Lemma 4.2-1 で <InlineMath math="g = f" /> とすると、<InlineMath math="(Hf)^2 = f^2 + 2H(fHf)" /> である。<InlineMath math="p \ge 2" /> の既知の評価 <InlineMath math="\|Hh\|_p \le A_p\|h\|_p" /> とヘルダーの不等式から、次を得る。</p>
                <BlockMath math="\|Hf\|_{2p}^2 = \|(Hf)^2\|_p \le \|f\|_{2p}^2 + 2A_p\|f\|_{2p}\|Hf\|_{2p}" />
                <p className="mt-2"><InlineMath math="x = \|Hf\|_{2p}/\|f\|_{2p}" /> とおくと、<InlineMath math="x^2 \le 1 + 2A_px" /> で、<InlineMath math="x \le A_p + \sqrt{1 + A_p^2}" /> である。よって <InlineMath math="A_{2p} \le A_p + \sqrt{1 + A_p^2}" /> で、複素数値の <InlineMath math="f" /> には、実部と虚部に分けて、定数は 2 倍以下である。これにより、<InlineMath math="p = 2^k" /> で有界性が従う。</p>
                <p className="mt-2"><b><InlineMath math="2 < p < \infty" /></b>：<InlineMath math="2^k \le p \le 2^{k + 1}" /> をとり、リース＝トーリンの補間定理（Theorem 1.2-1）を使う。<b><InlineMath math="1 < p < 2" /></b>：<InlineMath math="H^* = -H" /> と双対性により、<InlineMath math="\|H\|_{p \to p} = \|H\|_{p' \to p'}" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.2-2 の定数の評価を、<InlineMath math="p = 4, 8" /> で数値的に計算します。</p>

            <ContentBox type="example" title="Example 4.2-5 (定数の評価)">
                <p><InlineMath math="A_2 = 1" /> から、<InlineMath math="A_4 \le 1 + \sqrt{2} \approx 2.414" />、<InlineMath math="A_8 \le 2.414 + \sqrt{1 + 5.828} \approx 5.03" /> である。なお、ピヒョリデスは 1972 年に、ヒルベルト変換の最良の定数が <InlineMath math="A_p = \cot\bigl(\pi/(2p^*)\bigr)" />（<InlineMath math="p^* = \max(p, p')" />）であることを示した（この節の議論では使わない）。<InlineMath math="p = 4" /> では <InlineMath math="\cot(\pi/8) = 1 + \sqrt{2} \approx 2.414" /> で、上の評価と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">一方、<InlineMath math="p = 1" /> と <InlineMath math="p = \infty" /> では、有界ではありません。</p>

            <ContentBox type="proposition" title={<span>Proposition 4.2-1 (<InlineMath math="p = 1, \infty" /> での非有界性)</span>}>
                <p><InlineMath math="H" /> は、<InlineMath math="L^1(\mathbb{R})" /> 上でも、<InlineMath math="L^\infty(\mathbb{R})" /> 上でも、有界でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]} \in L^1 \cap L^\infty" /> に対し、Example 4.2-1 により <InlineMath math="Hf(x) = \pi^{-1}\log|x/(x - 1)|" /> である。これは、<InlineMath math="x = 0" /> で対数的に発散するので、<InlineMath math="L^\infty" /> に属さない。また、<InlineMath math="|x| \to \infty" /> で <InlineMath math="|Hf(x)| \sim 1/(\pi|x|)" /> なので、<InlineMath math="L^1" /> に属さない。したがって、<InlineMath math="H" /> は、<InlineMath math="L^1" /> から <InlineMath math="L^1" /> へも、<InlineMath math="L^\infty" /> から <InlineMath math="L^\infty" /> へも、有界でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 4.2-1 の例として、有界な関数でも、変換が有界でなくなることを確かめます。</p>

            <ContentBox type="example" title="Example 4.2-6 (有界関数の変換)">
                <p><InlineMath math="f = \operatorname{sgn}(x)\mathbf{1}_{[-1, 1]}" />（有界）に対し、同様に計算すると <InlineMath math="Hf(x) = \dfrac{1}{\pi}\bigl(2\log|x| - \log|x^2 - 1|\bigr)" /> で、<InlineMath math="x \to 0" /> で <InlineMath math="\dfrac{2}{\pi}\log|x| \to -\infty" /> となる。有界関数のヒルベルト変換は、有界とは限らない。<InlineMath math="p = 1" /> では、弱 <InlineMath math="(1, 1)" /> 型有界性が、代わりに成り立つ（§4.4）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ヒルベルト変換と複素解析の関係を述べます。</p>

            <ContentBox type="remark" title="ヒルベルト変換と複素解析">
                <p>ヒルベルト変換は、複素解析と深く関係しています。実数値の関数 <InlineMath math="f" /> に対し、<InlineMath math="f" /> の上半平面への調和拡張 <InlineMath math="u" /> の共役調和関数 <InlineMath math="v" /> の境界値が <InlineMath math="Hf" /> で、<InlineMath math="u + iv" /> が解析関数になります。<InlineMath math="\mathbb{R}^n" /> では、ヒルベルト変換の代わりに、リース変換（§4.3）を使います。また、ヒルベルト変換の <InlineMath math="L^p" /> 有界性は、フーリエ級数の部分和の <InlineMath math="L^p" /> での収束（<InlineMath math="1 < p < \infty" />）と同値で、調和解析の古典的な結果の 1 つです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、最も基本的な特異積分作用素の、<InlineMath math="L^2" /> と <InlineMath math="L^p" /> での有界性を示しました。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヒルベルト変換は、フーリエ乗数 <InlineMath math="-i\operatorname{sgn}\xi" /> をもつ作用素で、<InlineMath math="L^2" /> で等長である（Theorem 4.2-1、Corollary 4.2-1）。</li>
                    <li>コトラーの恒等式 <InlineMath math="H(fHg + gHf) = HfHg - fg" /> が成り立つ（Lemma 4.2-1）。</li>
                    <li><InlineMath math="1 < p < \infty" /> で <InlineMath math="L^p" /> 有界であり、<InlineMath math="p = 1, \infty" /> では有界でない（Theorem 4.2-2、Proposition 4.2-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
