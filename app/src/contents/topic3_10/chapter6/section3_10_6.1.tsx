import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function PrimitiveRootsOfUnity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                方程式 <InlineMath math="x^n = 1" /> の解、すなわち 1 の <InlineMath math="n" /> 乗根は、複素数平面では単位円を <InlineMath math="n" /> 等分する点です。この章では、1 の冪根を添加した体（円分体）をガロア理論で調べ、正多角形の作図問題に応用します。この節では、1 の冪根が巡回群をなすことを示し、原始 <InlineMath math="n" /> 乗根の最小多項式である円分多項式が <InlineMath math="\mathbb{Q}" /> 上既約であることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1 の冪根</h2>

            <p className="leading-relaxed">
                1 の冪根のうち、ちょうど <InlineMath math="n" /> 乗して初めて 1 になるものを区別します。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (1 の冪根と原始冪根)">
                <p>体 <InlineMath math="K" /> の元 <InlineMath math="\zeta" /> が</p>
                <BlockMath math="\zeta^n = 1" />
                <p>を満たすとき、<InlineMath math="\zeta" /> を <b>1 の <InlineMath math="n" /> 乗根（<InlineMath math="n" />-th root of unity）</b>といい、その全体を <InlineMath math="\mu_n" />（または <InlineMath math="\mu_n(K)" />）と書く。<InlineMath math="\mu_n" /> は乗法群 <InlineMath math="K^\times" /> の部分群である。乗法群の元としての位数がちょうど <InlineMath math="n" /> である 1 の <InlineMath math="n" /> 乗根を、<b>1 の原始 <InlineMath math="n" /> 乗根（primitive <InlineMath math="n" />-th root of unity）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (複素数の 1 の冪根)">
                <p>(1) <InlineMath math="\mathbb{C}" /> で <InlineMath math="\mu_4 = \{1, i, -1, -i\}" /> であり、位数は順に 1, 4, 2, 4 なので、原始 4 乗根は <InlineMath math="\pm i" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\zeta_n = e^{2\pi i/n}" /> は位数 <InlineMath math="n" /> なので原始 <InlineMath math="n" /> 乗根であり、<InlineMath math="\mu_n = \{1, \zeta_n, \ldots, \zeta_n^{n-1}\}" /> は位数 <InlineMath math="n" /> の巡回群である。<InlineMath math="\zeta_n^k" /> の位数は <InlineMath math="n/\gcd(k, n)" /> なので、<InlineMath math="\zeta_n^k" /> が原始 <InlineMath math="n" /> 乗根であるのは <InlineMath math="\gcd(k, n) = 1" /> のときに限る。たとえば原始 6 乗根は <InlineMath math="\zeta_6, \zeta_6^5" /> の 2 つである。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<><InlineMath math="\mu_4" /> と <InlineMath math="\mu_6" />。赤い点が原始冪根である。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">
                一般の体でも、標数が <InlineMath math="n" /> を割り切らなければ、<InlineMath math="\mathbb{C}" /> と同じ構造が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (1 の冪根の群)">
                <p>体 <InlineMath math="F" /> の標数が <InlineMath math="n" /> を割り切らないとし、<InlineMath math="K" /> を <InlineMath math="x^n - 1" /> の <InlineMath math="F" /> 上の分解体とする。このとき <InlineMath math="\mu_n(K)" /> は位数 <InlineMath math="n" /> の巡回群であり、<InlineMath math="K" /> には 1 の原始 <InlineMath math="n" /> 乗根がちょうど <InlineMath math="\varphi(n)" /> 個ある。ここで <InlineMath math="\varphi" /> はオイラー関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 2.1-4 より <InlineMath math="x^n - 1" /> は重根をもたないので、<InlineMath math="K" /> にちょうど <InlineMath math="n" /> 個の根をもち、<InlineMath math="|\mu_n(K)| = n" /> である。<InlineMath math="\mu_n(K)" /> は体の乗法群の有限部分群なので巡回群である（3-9 環論 の Corollary 11.4-2）。位数 <InlineMath math="n" /> の巡回群の生成元（位数 <InlineMath math="n" /> の元）は <InlineMath math="\varphi(n)" /> 個あり、それがちょうど原始 <InlineMath math="n" /> 乗根である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限体の中の 1 の冪根と、標数が <InlineMath math="n" /> を割り切る場合を比べます。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (有限体の 1 の冪根)">
                <p>(1) <InlineMath math="\mathbb{F}_7" /> では <InlineMath math="2^3 = 8 = 1" />、<InlineMath math="4^3 = 64 = 1" /> なので <InlineMath math="\mu_3 = \{1, 2, 4\}" /> であり、原始 3 乗根は <InlineMath math="2, 4" /> の <InlineMath math="\varphi(3) = 2" /> 個である。<InlineMath math="x^3 - 1" /> は <InlineMath math="\mathbb{F}_7" /> で分解するので、分解体は <InlineMath math="\mathbb{F}_7" /> 自身である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_2" /> 上では <InlineMath math="x^2 - 1 = (x - 1)^2" /> なので、どの拡大体でも <InlineMath math="\mu_2 = \{1\}" /> であり、原始 2 乗根は存在しない。標数 <InlineMath math="p" /> が <InlineMath math="n" /> を割り切ると、Proposition 6.1-1 の結論は成り立たない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円分多項式</h2>

            <p className="leading-relaxed">
                以下では複素数の 1 の冪根を考えます。原始 <InlineMath math="n" /> 乗根だけを根にもつ多項式を定義します。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 (円分多項式)">
                <p><InlineMath math="n \geq 1" /> について、</p>
                <BlockMath math="\Phi_n(x) = \prod_{\substack{1 \leq k \leq n \\ \gcd(k, n) = 1}} (x - \zeta_n^k)" />
                <p>を <InlineMath math="n" /> 次の<b>円分多項式（cyclotomic polynomial）</b>という。根は <InlineMath math="\mathbb{C}" /> の 1 の原始 <InlineMath math="n" /> 乗根全体で、<InlineMath math="\deg \Phi_n = \varphi(n)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (小さな円分多項式)">
                <p>原始 <InlineMath math="n" /> 乗根を書き出すと、</p>
                <BlockMath math="\begin{aligned} \Phi_1 &= x - 1, \quad \Phi_2 = x + 1, \\ \Phi_3 &= (x - \omega)(x - \omega^2) = x^2 + x + 1, \\ \Phi_4 &= (x - i)(x + i) = x^2 + 1, \\ \Phi_6 &= (x + \omega)(x + \omega^2) = x^2 - x + 1 \end{aligned}" />
                <p>である（<InlineMath math="\omega = \zeta_3" />、原始 6 乗根は <InlineMath math="-\omega^2, -\omega" />）。素数 <InlineMath math="p" /> については、<InlineMath math="1" /> 以外の 1 の <InlineMath math="p" /> 乗根はすべて原始的なので</p>
                <BlockMath math="\Phi_p = \frac{x^p - 1}{x - 1} = x^{p-1} + \cdots + x + 1" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例の円分多項式はすべて整数係数でした。これは一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (円分多項式の基本性質)">
                <p>(1) <InlineMath math="\displaystyle x^n - 1 = \prod_{d \mid n} \Phi_d(x)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Phi_n(x)" /> は整数係数のモニック多項式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x^n - 1" /> の根は <InlineMath math="\mu_n" /> の <InlineMath math="n" /> 個の元で、すべて単根である。<InlineMath math="\zeta \in \mu_n" /> の位数 <InlineMath math="d" /> は <InlineMath math="n" /> の約数で、<InlineMath math="\zeta" /> はちょうど 1 つの <InlineMath math="d" /> について原始 <InlineMath math="d" /> 乗根である。逆に <InlineMath math="d \mid n" /> なら原始 <InlineMath math="d" /> 乗根は <InlineMath math="\mu_n" /> に属する。よって両辺は同じ根を重複なくもつモニック多項式で、等しい。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> についての帰納法による。<InlineMath math="\Phi_1 = x - 1" /> である。<InlineMath math="d < n" /> で <InlineMath math="\Phi_d \in \mathbb{Z}[x]" /> がモニックとすると、<InlineMath math="\displaystyle g = \prod_{d \mid n, d < n} \Phi_d" /> は整数係数のモニック多項式で、(1) より <InlineMath math="x^n - 1 = g\,\Phi_n" /> である。<InlineMath math="g" /> はモニックなので、<InlineMath math="\mathbb{Z}[x]" /> で除法の原理が使え（3-9 環論 の Theorem 4.1-2）、<InlineMath math="x^n - 1 = gq + r" />（<InlineMath math="q, r \in \mathbb{Z}[x]" />、<InlineMath math="\deg r < \deg g" />）と書ける。<InlineMath math="\mathbb{C}[x]" /> での割り算の一意性から <InlineMath math="q = \Phi_n" />、<InlineMath math="r = 0" /> であり、<InlineMath math="\Phi_n \in \mathbb{Z}[x]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (1) を使うと、円分多項式を割り算で順に計算できます。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-4 (<InlineMath math="\Phi_{12}" /> の計算)</span>}>
                <p>12 の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> なので、<InlineMath math="x^{12} - 1 = \Phi_1\Phi_2\Phi_3\Phi_4\Phi_6\Phi_{12}" /> である。<InlineMath math="\Phi_1\Phi_2\Phi_3\Phi_6 = x^6 - 1" />（6 の約数についての (1)）なので</p>
                <BlockMath math="\Phi_4\Phi_{12} = \frac{x^{12} - 1}{x^6 - 1} = x^6 + 1" />
                <p>であり、<InlineMath math="\Phi_4 = x^2 + 1" /> で割ると</p>
                <BlockMath math="\Phi_{12} = \frac{x^6 + 1}{x^2 + 1} = x^4 - x^2 + 1" />
                <p>を得る。次数は <InlineMath math="\varphi(12) = 4" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次がこの節の主定理です。<InlineMath math="\Phi_n" /> は <InlineMath math="\zeta_n" /> を根にもつので、既約であれば <InlineMath math="\zeta_n" /> の最小多項式になります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (円分多項式の既約性)">
                <p>すべての <InlineMath math="n \geq 1" /> について、<InlineMath math="\Phi_n(x)" /> は <InlineMath math="\mathbb{Q}" /> 上既約である。したがって <InlineMath math="\mathrm{min}_\mathbb{Q}(\zeta_n) = \Phi_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\zeta" /> を原始 <InlineMath math="n" /> 乗根、<InlineMath math="f = \mathrm{min}_\mathbb{Q}(\zeta)" /> とする。<InlineMath math="f \mid \Phi_n" /> であり、ガウスの補題（3-9 環論 の Theorem 8.2-1）より <InlineMath math="f" /> と <InlineMath math="g = \Phi_n/f" /> は整数係数のモニック多項式である。</p>
                <p className="mt-2">（主張）<InlineMath math="n" /> を割り切らない素数 <InlineMath math="p" /> について、<InlineMath math="f(\zeta^p) = 0" /> である。<InlineMath math="\zeta^p" /> も原始 <InlineMath math="n" /> 乗根なので <InlineMath math="\Phi_n(\zeta^p) = 0" /> である。<InlineMath math="f(\zeta^p) \neq 0" /> と仮定すると <InlineMath math="g(\zeta^p) = 0" /> であり、<InlineMath math="\zeta" /> は <InlineMath math="g(x^p)" /> の根なので <InlineMath math="f(x) \mid g(x^p)" /> となる。<InlineMath math="f" /> はモニックなので、<InlineMath math="g(x^p) = f(x)h(x)" /> で <InlineMath math="h \in \mathbb{Z}[x]" /> である。</p>
                <p className="mt-2">係数を法 <InlineMath math="p" /> で還元し、<InlineMath math="\mathbb{F}_p[x]" /> での像を <InlineMath math="\bar{f}, \bar{g}, \bar{h}" /> と書く。<InlineMath math="\mathbb{F}_p" /> の元 <InlineMath math="a" /> は <InlineMath math="a^p = a" /> を満たすので、Proposition 2.3-1 より <InlineMath math="\bar{g}(x^p) = \bar{g}(x)^p" /> である。よって <InlineMath math="\bar{g}^p = \bar{f}\bar{h}" /> となり、<InlineMath math="\bar{f}" /> の既約因子 <InlineMath math="q" /> は <InlineMath math="\bar{g}" /> を割り切る。すると <InlineMath math="q^2" /> は <InlineMath math="\bar{f}\bar{g} = \overline{\Phi_n}" /> を割り切り、<InlineMath math="\overline{\Phi_n}" /> は <InlineMath math="x^n - 1" /> を割り切るので、<InlineMath math="x^n - 1 \in \mathbb{F}_p[x]" /> は重根をもつ。しかし <InlineMath math="p \nmid n" /> なので、これは Example 2.1-4 に反する。よって <InlineMath math="f(\zeta^p) = 0" /> である。</p>
                <p className="mt-2">任意の原始 <InlineMath math="n" /> 乗根は <InlineMath math="\zeta^k" />（<InlineMath math="\gcd(k, n) = 1" />）と書け、<InlineMath math="k = p_1 p_2 \cdots p_s" /> を素因数分解すると各 <InlineMath math="p_j" /> は <InlineMath math="n" /> を割り切らない。主張を <InlineMath math="\zeta, \zeta^{p_1}, \zeta^{p_1p_2}, \ldots" /> に順に適用すると（それぞれ <InlineMath math="f" /> の根である原始 <InlineMath math="n" /> 乗根なので、その最小多項式は <InlineMath math="f" />）、<InlineMath math="f(\zeta^k) = 0" /> を得る。よって <InlineMath math="f" /> はすべての原始 <InlineMath math="n" /> 乗根を根にもち、<InlineMath math="\deg f \geq \varphi(n) = \deg \Phi_n" /> なので <InlineMath math="f = \Phi_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n" /> が素数の場合には、アイゼンシュタインの判定法による短い証明があります。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-5 (<InlineMath math="\Phi_p" /> の既約性の別証明)</span>}>
                <p>素数 <InlineMath math="p" /> について、<InlineMath math="\Phi_p(x) = (x^p - 1)/(x - 1)" /> に <InlineMath math="x + 1" /> を代入すると</p>
                <BlockMath math="\Phi_p(x + 1) = \frac{(x + 1)^p - 1}{x} = \sum_{k=1}^{p} \binom{p}{k} x^{k-1}" />
                <p>である。最高次係数は <InlineMath math="1" />、他の係数 <InlineMath math="\binom{p}{k}" />（<InlineMath math="1 \leq k \leq p - 1" />）は <InlineMath math="p" /> の倍数で、定数項 <InlineMath math="\binom{p}{1} = p" /> は <InlineMath math="p^2" /> で割り切れない。アイゼンシュタインの判定法より <InlineMath math="\Phi_p(x + 1)" /> は既約で、平行移動は既約性を保つので（3-9 環論 の Proposition 8.4-1）<InlineMath math="\Phi_p" /> も既約である。たとえば <InlineMath math="\Phi_5(x + 1) = x^4 + 5x^3 + 10x^2 + 10x + 5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円分多項式の係数について、興味深い事実を紹介しておきます。
            </p>

            <ContentBox type="remark" title="円分多項式の係数">
                <p>これまでに見た円分多項式の係数はすべて <InlineMath math="0, \pm 1" /> でした。実際 <InlineMath math="n < 105" /> ではこれが成り立ちますが、<InlineMath math="105 = 3 \cdot 5 \cdot 7" /> で初めて例外が現れ、<InlineMath math="\Phi_{105}" /> の <InlineMath math="x^7" /> と <InlineMath math="x^{41}" /> の係数は <InlineMath math="-2" /> です。さらに、円分多項式の係数の絶対値はいくらでも大きくなりうることが知られています。素朴な規則性が予想に反して崩れる、数論的に味わい深い例です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>位数がちょうど <InlineMath math="n" /> の 1 の冪根を原始 <InlineMath math="n" /> 乗根という。標数が <InlineMath math="n" /> を割り切らなければ、<InlineMath math="\mu_n" /> は位数 <InlineMath math="n" /> の巡回群で、原始 <InlineMath math="n" /> 乗根は <InlineMath math="\varphi(n)" /> 個ある。</li>
                    <li>円分多項式 <InlineMath math="\Phi_n" /> は原始 <InlineMath math="n" /> 乗根を根とする次数 <InlineMath math="\varphi(n)" /> の多項式で、<InlineMath math="\displaystyle x^n - 1 = \prod_{d \mid n}\Phi_d" /> を満たし、整数係数である。</li>
                    <li><InlineMath math="\Phi_n" /> は <InlineMath math="\mathbb{Q}" /> 上既約であり、<InlineMath math="\zeta_n" /> の最小多項式である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
