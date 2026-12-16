import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RieszRepresentationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §4.6 では、<InlineMath math="L^2" /> 上の有界線形汎関数が内積 <InlineMath math="\langle f, g \rangle" /> で表されることを示しました（Theorem 4.6-3）。この節では、これを <InlineMath math="L^p" /> に一般化し、<InlineMath math="L^p" /> 上の有界線形汎関数がちょうど <InlineMath math="\int fg \, d\mu" />（<InlineMath math="g \in L^q" />）の形をしていることを証明します。証明の鍵はラドン＝ニコディムの定理です。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とし、実数値関数を考えます。<InlineMath math="1 \le p \le \infty" /> の共役指数を <InlineMath math="q" />（<InlineMath math="1/p + 1/q = 1" />）とし、<InlineMath math="\operatorname{sgn} t" /> は <InlineMath math="t > 0, t = 0, t < 0" /> に応じて <InlineMath math="1, 0, -1" /> とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^q" /> による汎関数</h2>

            <p className="leading-relaxed">
                線形汎関数 <InlineMath math="\Phi : L^p \to \mathbb{R}" /> が<b>有界</b>であるとは、<InlineMath math="|\Phi(f)| \le C\|f\|_p" /> となる定数 <InlineMath math="C" /> があることで、そのような <InlineMath math="C" /> の最小値を <InlineMath math="\|\Phi\|" /> と書きます。有界線形汎関数全体を <InlineMath math="L^p" /> の<b>双対空間</b>といい、<InlineMath math="(L^p)^*" /> と書きます。まず、<InlineMath math="L^q" /> の元が双対空間の元を与えることを確かめます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.5-1 (<InlineMath math="L^q" /> が定める汎関数)</span>}>
                <p><InlineMath math="1 \le p \le \infty" />、<InlineMath math="g \in L^q(\mu)" /> とする。<InlineMath math="\displaystyle \Phi_g(f) = \int_X fg \, d\mu" /> は <InlineMath math="L^p(\mu)" /> 上の有界線形汎関数で、<InlineMath math="\|\Phi_g\| \le \|g\|_q" /> である。さらに <InlineMath math="1 < p \le \infty" /> ならば、また <InlineMath math="p = 1" /> で <InlineMath math="\mu" /> が <InlineMath math="\sigma" />-有限ならば、<InlineMath math="\|\Phi_g\| = \|g\|_q" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ヘルダーの不等式（Theorem 4.3-1）より <InlineMath math="|\Phi_g(f)| \le \|fg\|_1 \le \|f\|_p \|g\|_q" /> なので、<InlineMath math="\Phi_g" /> は well-defined な有界線形汎関数で <InlineMath math="\|\Phi_g\| \le \|g\|_q" /> である。等号を示す。<InlineMath math="\|g\|_q > 0" /> としてよい。</p>
                <p>(1) <InlineMath math="1 < p < \infty" /> のとき、<InlineMath math="f = |g|^{q-1} \operatorname{sgn} g" /> とおく。<InlineMath math="(q - 1)p = q" /> より <InlineMath math="|f|^p = |g|^q" /> なので <InlineMath math="\|f\|_p = \|g\|_q^{q/p}" /> であり</p>
                <BlockMath math="\Phi_g(f) = \int |g|^q \, d\mu = \|g\|_q^q = \|g\|_q \|f\|_p" />
                <p>である（<InlineMath math="q - q/p = 1" />）。</p>
                <p>(2) <InlineMath math="p = \infty" />（<InlineMath math="q = 1" />）のとき、<InlineMath math="f = \operatorname{sgn} g" /> とすると <InlineMath math="\|f\|_\infty \le 1" />、<InlineMath math="\Phi_g(f) = \|g\|_1" /> である。</p>
                <p>(3) <InlineMath math="p = 1" />（<InlineMath math="q = \infty" />）で <InlineMath math="\mu" /> が <InlineMath math="\sigma" />-有限のとき、<InlineMath math="0 < \varepsilon < \|g\|_\infty" /> とする。<InlineMath math="A = \{|g| > \|g\|_\infty - \varepsilon\}" /> は <InlineMath math="\mu(A) > 0" /> をみたし、<InlineMath math="\sigma" />-有限性から <InlineMath math="0 < \mu(A') < \infty" /> となる <InlineMath math="A' \subset A" /> がとれる。<InlineMath math="f = \mathbf{1}_{A'} \operatorname{sgn} g / \mu(A')" /> とすると <InlineMath math="\|f\|_1 = 1" /> で</p>
                <BlockMath math="\Phi_g(f) = \frac{1}{\mu(A')} \int_{A'} |g| \, d\mu \ge \|g\|_\infty - \varepsilon" />
                <p>である。<InlineMath math="\varepsilon \to 0" /> として <InlineMath math="\|\Phi_g\| \ge \|g\|_\infty" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p = 2" /> の場合に、ノルムとそれを達成する関数を計算します。
            </p>

            <ContentBox type="example" title="Example 7.5-1 (ノルムの計算)">
                <p><InlineMath math="L^2([0, 1])" /> 上の <InlineMath math="\displaystyle \Phi(f) = \int_0^1 x f(x) \, dx" /> は、<InlineMath math="g(x) = x" /> による <InlineMath math="\Phi_g" /> である。Proposition 7.5-1 より</p>
                <BlockMath math="\|\Phi\| = \|g\|_2 = \Bigl(\int_0^1 x^2 \, dx\Bigr)^{1/2} = \frac{1}{\sqrt{3}}" />
                <p>である。証明の (1) の関数を正規化した <InlineMath math="f = \sqrt{3} x" /> は <InlineMath math="\|f\|_2 = 1" /> をみたし、<InlineMath math="\displaystyle \Phi(f) = \sqrt{3} \int_0^1 x^2 \, dx = 1/\sqrt{3}" /> なので、ノルムが達成される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リースの表現定理</h2>

            <p className="leading-relaxed">
                Proposition 7.5-1 の逆、すなわち <InlineMath math="L^p" /> 上のすべての有界線形汎関数がこの形をしていることを示します。汎関数を特性関数に適用すると符号付き測度が得られ、その密度が求める <InlineMath math="g" /> になります。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 7.5-1 (リースの表現定理（<InlineMath math="L^p" /> 版）)</span>}>
                <p><InlineMath math="\mu" /> を <InlineMath math="\sigma" />-有限な測度とし、<InlineMath math="1 \le p < \infty" /> とする。<InlineMath math="L^p(\mu)" /> 上の任意の有界線形汎関数 <InlineMath math="\Phi" /> に対して、<InlineMath math="g \in L^q(\mu)" /> で</p>
                <BlockMath math="\Phi(f) = \int_X fg \, d\mu \quad (f \in L^p(\mu))" />
                <p>となるものがただ一つ存在し、<InlineMath math="\|\Phi\| = \|g\|_q" /> である。すなわち <InlineMath math="g \mapsto \Phi_g" /> は <InlineMath math="L^q" /> から <InlineMath math="(L^p)^*" /> へのノルムを保つ線形な全単射であり、<InlineMath math="(L^p)^* \cong L^q" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性とノルムの等式は、Proposition 7.5-1 から従う（<InlineMath math="\Phi_g = \Phi_{g'}" /> ならば <InlineMath math="\|g - g'\|_q = \|\Phi_{g - g'}\| = 0" />）。存在を示す。</p>
                <p><b>Step 1（符号付き測度）</b>：まず <InlineMath math="\mu(X) < \infty" /> とする。このとき <InlineMath math="\mathbf{1}_E \in L^p" /> なので <InlineMath math="\nu(E) = \Phi(\mathbf{1}_E)" /> が定まり、線形性から有限加法的である。互いに素な <InlineMath math="E_n" /> の和 <InlineMath math="E" /> と <InlineMath math="F_k = E_1 \cup \dots \cup E_k" /> について、<InlineMath math="p < \infty" /> より</p>
                <BlockMath math="\|\mathbf{1}_E - \mathbf{1}_{F_k}\|_p = \mu(E \setminus F_k)^{1/p} \to 0" />
                <p>なので、<InlineMath math="\displaystyle \sum_{n \le k} \nu(E_n) = \Phi(\mathbf{1}_{F_k}) \to \Phi(\mathbf{1}_E) = \nu(E)" /> である。よって <InlineMath math="\nu" /> は有限な符号付き測度である。<InlineMath math="|\nu(E)| \le \|\Phi\| \mu(E)^{1/p}" /> より、<InlineMath math="\mu(E) = 0" /> ならば <InlineMath math="E" /> は <InlineMath math="\nu" />-零集合であり、<InlineMath math="\nu \ll \mu" /> である。</p>
                <p><b>Step 2（密度）</b>：ジョルダン分解（Theorem 7.2-1）<InlineMath math="\nu = \nu^+ - \nu^-" /> の各項は、ハーン分解 <InlineMath math="(P, N)" /> により <InlineMath math="\nu^+(E) = \nu(E \cap P)" /> などと書けるので、<InlineMath math="\mu" /> に関して絶対連続な有限測度である。ラドン＝ニコディムの定理（Theorem 7.3-1）より <InlineMath math="\nu^\pm = \int g^\pm \, d\mu" /> となる可積分な <InlineMath math="g^\pm \ge 0" /> があり、<InlineMath math="g = g^+ - g^-" /> とおくと <InlineMath math="\Phi(\mathbf{1}_E) = \int \mathbf{1}_E g \, d\mu" /> である。線形性より、単関数 <InlineMath math="s" /> について <InlineMath math="\Phi(s) = \int sg \, d\mu" /> である。有界可測関数 <InlineMath math="h" /> には一様収束する単関数列 <InlineMath math="s_k" />（Theorem 2.3-1）をとると、<InlineMath math="\|s_k - h\|_p \le \sup|s_k - h| \cdot \mu(X)^{1/p} \to 0" /> と優収束定理から <InlineMath math="\Phi(h) = \int hg \, d\mu" /> を得る。</p>
                <p><b>Step 3（<InlineMath math="g \in L^q" />）</b>：<InlineMath math="1 < p < \infty" /> のとき、<InlineMath math="E_n = \{|g| \le n\}" /> と有界関数 <InlineMath math="h_n = |g|^{q-1} \operatorname{sgn} g \cdot \mathbf{1}_{E_n}" /> を考える。<InlineMath math="|h_n|^p = |g|^q \mathbf{1}_{E_n}" /> なので、<InlineMath math="\displaystyle I_n = \int_{E_n} |g|^q < \infty" /> とおくと</p>
                <BlockMath math="I_n = \int h_n g \, d\mu = \Phi(h_n) \le \|\Phi\| I_n^{1/p}" />
                <p>であり、<InlineMath math="I_n^{1/q} \le \|\Phi\|" /> を得る。単調収束定理で <InlineMath math="n \to \infty" /> として <InlineMath math="\|g\|_q \le \|\Phi\|" /> である。<InlineMath math="p = 1" /> のとき、<InlineMath math="t > \|\Phi\|" /> について <InlineMath math="A = \{|g| > t\}" /> とすると</p>
                <BlockMath math="t\mu(A) \le \int_A |g| = \Phi(\mathbf{1}_A \operatorname{sgn} g) \le \|\Phi\| \mu(A)" />
                <p>なので <InlineMath math="\mu(A) = 0" /> であり、<InlineMath math="\|g\|_\infty \le \|\Phi\|" /> である。</p>
                <p><b>Step 4（一般の <InlineMath math="f" />）</b>：<InlineMath math="\Phi" /> と <InlineMath math="\Phi_g" /> はどちらも <InlineMath math="L^p" /> 上連続（Proposition 7.5-1）で、単関数の上で一致する。単関数は <InlineMath math="L^p" /> で稠密（Theorem 4.5-1）なので、<InlineMath math="\Phi = \Phi_g" /> である。</p>
                <p><b>Step 5（<InlineMath math="\sigma" />-有限の場合）</b>：一般の場合は、<InlineMath math="\mu(G_m) < \infty" /> となる増大列 <InlineMath math="G_m \uparrow X" /> をとる。<InlineMath math="G_m" /> の外で <InlineMath math="0" /> となる関数に <InlineMath math="\Phi" /> を制限して Step 1 から 4 を適用すると、<InlineMath math="G_m" /> 上の <InlineMath math="g_m" /> で <InlineMath math="\|g_m\|_q \le \|\Phi\|" /> となるものが得られ、一意性から <InlineMath math="g_{m+1} = g_m" />（<InlineMath math="G_m" /> 上 a.e.）である。これらを貼り合わせた <InlineMath math="g" /> は、単調収束定理より <InlineMath math="\|g\|_q \le \|\Phi\|" /> をみたす。<InlineMath math="f \in L^p" /> について <InlineMath math="f\mathbf{1}_{G_m} \to f" />（<InlineMath math="L^p" />、優収束定理）なので</p>
                <BlockMath math="\Phi(f) = \lim_m \Phi(f \mathbf{1}_{G_m}) = \lim_m \int_{G_m} fg \, d\mu = \int_X fg \, d\mu" />
                <p>である（最後は <InlineMath math="|fg|" /> が可積分であることと優収束定理による）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="1 < p < \infty" /> では、<InlineMath math="L^p" /> の各元が <InlineMath math="\sigma" />-有限な集合の外で <InlineMath math="0" /> であることを使うと、<InlineMath math="\sigma" />-有限性の仮定を外せることが知られています。<InlineMath math="p = 2" /> では、§4.6 の結果と一致します。数列空間の例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 7.5-2 (<InlineMath math="p = 2" /> の場合)</span>}>
                <p><InlineMath math="p = q = 2" /> では、Theorem 7.5-1 の <InlineMath math="\int fg \, d\mu" /> は実数値の内積 <InlineMath math="\langle f, g \rangle" /> であり、ヒルベルト空間のリースの表現定理（Theorem 4.6-3）と一致する。<InlineMath math="\ell^2" />（<InlineMath math="\mathbb{N}" /> 上の数え上げ測度に関する <InlineMath math="L^2" />）上の <InlineMath math="\displaystyle \Phi(x) = \sum_n x_n / n" /> は、<InlineMath math="g = (1/n)_n" /> とすると <InlineMath math="\displaystyle \Phi(x) = \sum_n x_n g_n" /> と表され、</p>
                <BlockMath math="\|\Phi\| = \|g\|_2 = \Bigl(\sum_{n=1}^\infty \frac{1}{n^2}\Bigr)^{1/2} = \frac{\pi}{\sqrt{6}}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.5-3 (<InlineMath math="\ell^1" /> の双対)</span>}>
                <p><InlineMath math="\ell^1" /> は <InlineMath math="\mathbb{N}" /> 上の数え上げ測度（<InlineMath math="\sigma" />-有限）に関する <InlineMath math="L^1" /> である。<InlineMath math="\Phi \in (\ell^1)^*" /> と単位ベクトル <InlineMath math="e_n" />（第 <InlineMath math="n" /> 成分だけ <InlineMath math="1" />）について <InlineMath math="g_n = \Phi(e_n)" /> とおくと、<InlineMath math="|g_n| \le \|\Phi\| \|e_n\|_1 = \|\Phi\|" /> なので <InlineMath math="g = (g_n)" /> は有界数列である。Theorem 7.5-1 より</p>
                <BlockMath math="\Phi(x) = \sum_{n=1}^\infty x_n g_n, \quad \|\Phi\| = \sup_n |g_n|" />
                <p>である。たとえば <InlineMath math="\displaystyle \Phi(x) = \sum_n (-1)^n x_n" /> では <InlineMath math="g_n = (-1)^n" />、<InlineMath math="\|\Phi\| = 1" /> である。こうして <InlineMath math="(\ell^1)^* \cong \ell^\infty" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定理から除いた <InlineMath math="p = \infty" /> の場合について、注意しておきます。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="p = \infty" /> の特殊性と関数解析への展望</span>}>
                <p>Proposition 7.5-1 より <InlineMath math="L^1" /> は <InlineMath math="(L^\infty)^*" /> の中にノルムを保って埋め込まれますが、一般にはこれで尽くされません。たとえば <InlineMath math="\ell^\infty" /> 上には、収束列に対しては極限値を与える有界線形汎関数（バナッハ極限など）がハーン＝バナッハの定理によって存在しますが、これは <InlineMath math="\ell^1" /> の元では表されません。証明の Step 1 で <InlineMath math="p < \infty" /> を使ったのは、まさに可算加法性を得るためでした。双対空間、ハーン＝バナッハの定理、弱位相などの一般論は、関数解析で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「リースの表現定理（<InlineMath math="L^p" />）」について見てきました。最後に、要点をまとめておきます。
            </p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="g \in L^q" /> は <InlineMath math="\Phi_g(f) = \int fg \, d\mu" /> により <InlineMath math="L^p" /> 上の有界線形汎関数を定め、適当な条件のもとで <InlineMath math="\|\Phi_g\| = \|g\|_q" /> である。</li>
                    <li><InlineMath math="\sigma" />-有限な測度空間で <InlineMath math="1 \le p < \infty" /> のとき、<InlineMath math="L^p" /> 上のすべての有界線形汎関数はこの形であり、<InlineMath math="(L^p)^* \cong L^q" /> である（リースの表現定理）。証明にはラドン＝ニコディムの定理を使う。</li>
                    <li><InlineMath math="p = \infty" /> では <InlineMath math="(L^\infty)^*" /> は一般に <InlineMath math="L^1" /> より真に大きい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
