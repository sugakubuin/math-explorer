import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PlancherelTheoremSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                フーリエ級数ではパーセバルの等式（Theorem 1.3-2）が成り立ちました。フーリエ変換でも、関数の2乗積分と変換の2乗積分は定数倍を除いて等しくなります。この節ではまずこの等式を可積分かつ2乗可積分な関数で示し、それを使ってフーリエ変換を <InlineMath math="L^2(\mathbb{R})" /> 全体に拡張します（プランシュレルの定理）。<InlineMath math="L^2" /> 上ではフーリエ変換は全単射になり、§3.2 で扱えなかった関数の反転も可能になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等長性と <InlineMath math="L^2" /> への拡張</h2>

            <p className="leading-relaxed">
                この節では <InlineMath math="\displaystyle \|f\|_2 = \left(\int_{\mathbb{R}}|f|^2dx\right)^{1/2}" />、<InlineMath math="\displaystyle \langle f, g \rangle = \int_{\mathbb{R}}f\bar{g}\,dx" /> とします（正規化の定数は付けません）。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 3.4-1 (<InlineMath math="L^1 \cap L^2" /> 上の等長性)</span>}>
                <p><InlineMath math="f \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})" /> ならば <InlineMath math="\hat{f} \in L^2(\mathbb{R})" /> であり、次が成り立つ。</p>
                <BlockMath math="\int_{-\infty}^{\infty}|\hat{f}(\xi)|^2\,d\xi = 2\pi\int_{-\infty}^{\infty}|f(x)|^2\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（自己相関関数）</b>：<InlineMath math="\tilde{f}(x) = \overline{f(-x)}" /> とおき、<InlineMath math="g = f * \tilde{f}" /> とする。<InlineMath math="t = -y" /> と置換すると</p>
                <BlockMath math="g(x) = \int f(x - y)\overline{f(-y)}\,dy = \int f(x + t)\overline{f(t)}\,dt" />
                <p>である。コーシー＝シュワルツの不等式より、この積分はすべての <InlineMath math="x" /> で絶対収束して <InlineMath math="|g(x)| \le \|f\|_2^2" /> であり、<InlineMath math="g(0) = \|f\|_2^2" /> である。また <InlineMath math="|g(x) - g(x')| \le \|f(\cdot + x) - f(\cdot + x')\|_2\|f\|_2" /> なので、平行移動の <InlineMath math="L^2" /> 連続性（測度論）から <InlineMath math="g" /> は連続である。Proposition 3.3-1 より <InlineMath math="g \in L^1" /> でもある。</p>
                <p><b>Step 2（変換の計算）</b>：<InlineMath math="\hat{\tilde{f}}(\xi) = \int\overline{f(-x)}e^{-ix\xi}dx = \overline{\int f(t)e^{-it\xi}dt} = \overline{\hat{f}(\xi)}" /> なので、畳み込み定理（Theorem 3.3-1）より <InlineMath math="\hat{g} = \hat{f}\,\overline{\hat{f}} = |\hat{f}|^2 \ge 0" /> である。</p>
                <p><b>Step 3（正則化と極限）</b>：Theorem 3.2-1 の証明と同じく、乗法公式（Lemma 3.2-1）を <InlineMath math="g" /> と <InlineMath math="\frac{1}{2\pi}e^{-\varepsilon|\xi|}" /> に適用すると、<InlineMath math="P_\varepsilon" /> が偶関数であることから</p>
                <BlockMath math="\begin{aligned} \frac{1}{2\pi}\int|\hat{f}(\xi)|^2e^{-\varepsilon|\xi|}\,d\xi &= \int g(y)P_\varepsilon(y)\,dy \\ &= (P_\varepsilon * g)(0) \end{aligned}" />
                <p>となる。<InlineMath math="\varepsilon \to 0" /> とすると、左辺は単調収束定理により <InlineMath math="\frac{1}{2\pi}\int|\hat{f}|^2" /> に収束する。右辺は、<InlineMath math="g" /> が有界で <InlineMath math="0" /> で連続なので、Proposition 3.3-2 (2)（<InlineMath math="K = P_1" />）により <InlineMath math="g(0) = \|f\|_2^2" /> に収束する。よって <InlineMath math="\int|\hat{f}|^2 = 2\pi\|f\|_2^2 < \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この等式を使うと、直接は計算しにくい積分が求まります。
            </p>

            <ContentBox type="example" title="Example 3.4-1 (sinc 関数の2乗積分)">
                <p><InlineMath math="f = \mathbf{1}_{[-1,1]}" /> は <InlineMath math="L^1 \cap L^2" /> に属し、<InlineMath math="\|f\|_2^2 = 2" />、<InlineMath math="\hat{f}(\xi) = 2\sin\xi/\xi" /> である。Theorem 3.4-1 より</p>
                <BlockMath math="\int_{-\infty}^{\infty}\frac{4\sin^2\xi}{\xi^2}\,d\xi = 2\pi\cdot 2" />
                <p>なので、<InlineMath math="\displaystyle \int_{-\infty}^\infty\left(\frac{\sin\xi}{\xi}\right)^2d\xi = \pi" /> である。<InlineMath math="\hat{f}" /> は可積分でない（Example 3.2-5）が、2乗可積分である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^2" /> の関数は可積分とは限らないので、そのフーリエ変換は積分で直接は定義できません。Theorem 3.4-1 の等長性を使って、連続性により拡張します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (プランシュレルの定理)">
                <p><InlineMath math="L^1 \cap L^2" /> 上で <InlineMath math="f \mapsto \hat{f}" /> に一致する有界線形写像 <InlineMath math="\mathcal{F} : L^2(\mathbb{R}) \to L^2(\mathbb{R})" /> がただ1つ存在し、次が成り立つ。</p>
                <p>(1) すべての <InlineMath math="f \in L^2" /> で <InlineMath math="\|\mathcal{F}f\|_2^2 = 2\pi\|f\|_2^2" /> である。</p>
                <p>(2) <InlineMath math="\mathcal{F}f" /> は打ち切り積分 <InlineMath math="\displaystyle \int_{-R}^{R}f(x)e^{-ix\xi}dx" /> の <InlineMath math="R \to \infty" /> での <InlineMath math="L^2" /> 極限である。</p>
                <p>(3) <InlineMath math="\mathcal{F}" /> は全単射であり、逆写像は <InlineMath math="(\mathcal{F}^{-1}g)(x) = \frac{1}{2\pi}(\mathcal{F}g)(-x)" /> で与えられる。<InlineMath math="g \in L^1 \cap L^2" /> では <InlineMath math="\mathcal{F}^{-1}g = \check{g}" /> である。</p>
                <p>(4) <InlineMath math="(\mathcal{F}\mathcal{F}f)(x) = 2\pi f(-x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（拡張）</b>：<InlineMath math="f \in L^2" /> に対して <InlineMath math="f_R = f\mathbf{1}_{[-R,R]}" /> は <InlineMath math="L^1 \cap L^2" /> に属し（コーシー＝シュワルツの不等式）、優収束定理より <InlineMath math="\|f - f_R\|_2 \to 0" /> である。よって <InlineMath math="L^1 \cap L^2" /> は <InlineMath math="L^2" /> で稠密である。Theorem 3.4-1 より <InlineMath math="\|\hat{f}_R - \hat{f}_{R'}\|_2 = \sqrt{2\pi}\|f_R - f_{R'}\|_2" /> なので、<InlineMath math="(\hat{f}_R)" /> は <InlineMath math="L^2" /> のコーシー列であり、<InlineMath math="L^2" /> の完備性（測度論）から極限を持つ。これを <InlineMath math="\mathcal{F}f" /> と定める。<InlineMath math="f" /> に収束する <InlineMath math="L^1 \cap L^2" /> の別の列を使っても、同じ評価から極限は変わらない。こうして定めた <InlineMath math="\mathcal{F}" /> は線形で (1)、(2) を満たし、有界線形写像は稠密な部分空間上の値で決まるので一意である。</p>
                <p><b>Step 2（逆変換の拡張）</b>：<InlineMath math="Rf(x) = f(-x)" /> とおく。<InlineMath math="g \in L^1 \cap L^2" /> では <InlineMath math="\check{g} = \frac{1}{2\pi}R\hat{g}" /> なので、<InlineMath math="\mathcal{G} = \frac{1}{2\pi}R\mathcal{F}" /> は <InlineMath math="L^1 \cap L^2" /> 上で逆変換に一致する有界線形写像である。</p>
                <p><b>Step 3（<InlineMath math="\mathcal{G}\mathcal{F} = I" />）</b>：<InlineMath math="D = \{h \in L^1 \cap L^2 : \hat{h} \in L^1\}" /> とする。<InlineMath math="h \in D" /> なら <InlineMath math="\hat{h}" /> は有界かつ可積分なので <InlineMath math="L^1 \cap L^2" /> に属し、反転公式（Theorem 3.2-1）より <InlineMath math="\mathcal{G}\mathcal{F}h = (\hat{h})^\vee = h" /> である。<InlineMath math="D" /> が稠密であることを示す。<InlineMath math="f \in L^1 \cap L^2" /> に対して <InlineMath math="h_\varepsilon = P_\varepsilon * f" /> とすると、Proposition 3.3-2 (1) より <InlineMath math="h_\varepsilon \in L^1 \cap L^2" /> で <InlineMath math="\|h_\varepsilon - f\|_2 \to 0" /> である。畳み込み定理と <InlineMath math="\widehat{P_\varepsilon} = e^{-\varepsilon|\xi|}" />（Example 3.2-4）から <InlineMath math="\hat{h}_\varepsilon = e^{-\varepsilon|\xi|}\hat{f}" /> であり、これはコーシー＝シュワルツの不等式で可積分なので <InlineMath math="h_\varepsilon \in D" /> である。<InlineMath math="\mathcal{G}\mathcal{F}" /> と <InlineMath math="I" /> は稠密な <InlineMath math="D" /> 上で一致する有界線形写像なので、<InlineMath math="L^2" /> 全体で <InlineMath math="\mathcal{G}\mathcal{F} = I" /> である。</p>
                <p><b>Step 4（結論）</b>：<InlineMath math="\mathcal{G}\mathcal{F} = I" /> は <InlineMath math="\frac{1}{2\pi}R\mathcal{F}\mathcal{F} = I" />、すなわち <InlineMath math="\mathcal{F}\mathcal{F} = 2\pi R" /> を意味し、(4) が従う。また <InlineMath math="\mathcal{F}R = R\mathcal{F}" />（<InlineMath math="L^1 \cap L^2" /> 上で明らかで、連続性で拡張される）を使うと <InlineMath math="\mathcal{F}\mathcal{G} = \frac{1}{2\pi}R\mathcal{F}\mathcal{F} = \frac{1}{2\pi}R\cdot 2\pi R = I" /> である。よって <InlineMath math="\mathcal{F}" /> は全単射で <InlineMath math="\mathcal{F}^{-1} = \mathcal{G}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                可積分でない関数のフーリエ変換が、(4) を使って求まる例を見ます。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (sinc 関数のフーリエ変換)">
                <p><InlineMath math="s(x) = \sin x/x" /> は <InlineMath math="L^2" /> に属するが <InlineMath math="L^1" /> には属さない（Example 3.4-1、Example 3.2-5）。<InlineMath math="f = \mathbf{1}_{[-1,1]}" /> は <InlineMath math="L^1 \cap L^2" /> に属し、<InlineMath math="\mathcal{F}f = 2s" /> である。Theorem 3.4-2 (4) より</p>
                <BlockMath math="\begin{aligned} \mathcal{F}(2s)(\xi) &= \mathcal{F}\mathcal{F}f(\xi) \\ &= 2\pi\mathbf{1}_{[-1,1]}(-\xi) = 2\pi\mathbf{1}_{[-1,1]}(\xi) \end{aligned}" />
                <p>なので、<InlineMath math="\mathcal{F}s = \pi\mathbf{1}_{[-1,1]}" />（ほとんど至るところ）である。Theorem 3.4-2 (2) により、これは打ち切り積分 <InlineMath math="\displaystyle \int_{-R}^{R}\frac{\sin x}{x}e^{-ix\xi}dx" /> の <InlineMath math="L^2" /> 極限である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^2" /> 理論の意義をまとめておきます。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="L^2" /> 理論の意義</span>}>
                <p><InlineMath math="L^1" /> 理論では、反転公式に <InlineMath math="\hat{f} \in L^1" /> という余分な仮定が必要でした。<InlineMath math="L^2" /> 理論では、フーリエ変換は <InlineMath math="L^2" /> からそれ自身への全単射であり、逆変換も同じ形で与えられるので、このような仮定は要りません。<InlineMath math="U = (2\pi)^{-1/2}\mathcal{F}" /> とおくと <InlineMath math="\|Uf\|_2 = \|f\|_2" /> となり、<InlineMath math="U" /> は全単射な等長写像、すなわちユニタリ作用素です。ヒルベルト空間 <InlineMath math="L^2(\mathbb{R})" /> の構造（関数解析）の中で、フーリエ変換は「長さと角度を保つ座標変換」と見なせます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内積の保存</h2>

            <p className="leading-relaxed">
                ノルムが保たれれば、分極恒等式によって内積も保たれます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (プランシュレルの等式（内積版）)">
                <p><InlineMath math="f, g \in L^2(\mathbb{R})" /> ならば、次が成り立つ。</p>
                <BlockMath math="\int_{-\infty}^{\infty}\mathcal{F}f(\xi)\,\overline{\mathcal{F}g(\xi)}\,d\xi = 2\pi\int_{-\infty}^{\infty}f(x)\overline{g(x)}\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>内積は分極恒等式 <InlineMath math="\displaystyle \langle f, g \rangle = \frac{1}{4}\sum_{k=0}^{3}i^k\|f + i^kg\|_2^2" /> によりノルムで表される。<InlineMath math="\mathcal{F}" /> は線形なので <InlineMath math="\mathcal{F}(f + i^kg) = \mathcal{F}f + i^k\mathcal{F}g" /> であり、Theorem 3.4-2 (1) を各項に適用すると <InlineMath math="\langle\mathcal{F}f, \mathcal{F}g\rangle = 2\pi\langle f, g \rangle" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                内積版を使うと、2つの異なる関数を組み合わせた積分も計算できます。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (内積版による積分の計算)">
                <p><InlineMath math="f = \mathbf{1}_{[-1,1]}" />、<InlineMath math="g(x) = e^{-|x|}" /> とする。<InlineMath math="\displaystyle \langle f, g \rangle = \int_{-1}^{1}e^{-|x|}dx = 2(1 - e^{-1})" /> である。変換は <InlineMath math="2\sin\xi/\xi" /> と <InlineMath math="2/(1 + \xi^2)" />（どちらも実数値）なので、Corollary 3.4-1 より</p>
                <BlockMath math="4\int_{-\infty}^{\infty}\frac{\sin\xi}{\xi(1 + \xi^2)}\,d\xi = 2\pi\cdot 2(1 - e^{-1})" />
                <p>となり、<InlineMath math="\displaystyle \int_{-\infty}^\infty\frac{\sin\xi}{\xi(1 + \xi^2)}\,d\xi = \pi(1 - e^{-1})" /> を得る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-4 (sinc 関数の4乗積分)">
                <p><InlineMath math="T = \mathbf{1}_{[-1,1]} * \mathbf{1}_{[-1,1]}" /> は <InlineMath math="T(x) = \max(2 - |x|, 0)" /> であり（Example 3.3-1 と同様）、畳み込み定理から <InlineMath math="\hat{T}(\xi) = 4\sin^2\xi/\xi^2" /> である。<InlineMath math="\displaystyle \|T\|_2^2 = 2\int_0^2(2 - x)^2dx = \frac{16}{3}" /> なので、Theorem 3.4-1 より</p>
                <BlockMath math="16\int_{-\infty}^{\infty}\frac{\sin^4\xi}{\xi^4}\,d\xi = 2\pi\cdot\frac{16}{3}" />
                <p>となり、<InlineMath math="\displaystyle \int_{-\infty}^\infty\left(\frac{\sin\xi}{\xi}\right)^4d\xi = \frac{2\pi}{3}" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.4-1 と Corollary 3.4-1 の物理的な意味を述べておきます。
            </p>

            <ContentBox type="remark" title="エネルギーの保存">
                <p>信号 <InlineMath math="f(t)" /> の2乗積分 <InlineMath math="\int|f(t)|^2dt" /> は、物理的には信号の総エネルギーを表します。プランシュレルの定理は、このエネルギーが周波数ごとのエネルギー密度 <InlineMath math="|\hat{f}(\xi)|^2/(2\pi)" /> の積分に等しいことを述べています。<InlineMath math="|\hat{f}(\xi)|^2" /> をパワースペクトルと呼び、どの周波数にエネルギーが集中しているかを表します。フーリエ級数のパーセバルの等式（Theorem 1.3-2）の連続版にあたります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「プランシュレルの定理」を学びました。大切な点を次に整理します。続く §3.5 では「代表的な関数のフーリエ変換」に進みます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f \in L^1 \cap L^2" /> なら <InlineMath math="\|\hat{f}\|_2^2 = 2\pi\|f\|_2^2" /> である。証明には自己相関 <InlineMath math="f * \tilde{f}" /> の変換が <InlineMath math="|\hat{f}|^2" /> になることを使う。</li>
                    <li>フーリエ変換は <InlineMath math="L^2" /> 全体に一意に拡張され、<InlineMath math="\mathcal{F}f" /> は打ち切り積分の <InlineMath math="L^2" /> 極限である（プランシュレルの定理）。</li>
                    <li><InlineMath math="L^2" /> 上で <InlineMath math="\mathcal{F}" /> は全単射であり、<InlineMath math="\mathcal{F}\mathcal{F}f(x) = 2\pi f(-x)" /> が成り立つ。<InlineMath math="(2\pi)^{-1/2}\mathcal{F}" /> はユニタリである。</li>
                    <li>内積も保存され、<InlineMath math="\int(\sin\xi/\xi)^2 = \pi" /> などの積分が計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
