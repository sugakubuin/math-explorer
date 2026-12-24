import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH73 } from '../figures/Figures';

export default function ExponentialSums() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">数論では、整数の性質を、複素数の和 <InlineMath math="\displaystyle \sum_{n \le N}e(f(n))" />（<InlineMath math="e(x) = e^{2\pi ix}" />）の大きさで調べることがよくあります。和の各項の絶対値は 1 で、<InlineMath math="N" /> 個の項があるので、自明な評価は <InlineMath math="N" /> です。項の位相 <InlineMath math="f(n)" /> が、<InlineMath math="n" /> とともに不規則に動くと、項どうしが打ち消し合って、和は <InlineMath math="N" /> よりずっと小さくなります。この打ち消し合い（平方根キャンセル）の程度を測ることが、指数和の評価の中心的な問題で、フーリエ解析の技術がそのまま使われます。</p>

            <p className="leading-relaxed">この節では、等比数列の和、ガウス和、2 次の指数和に対するワイルの階差法、<InlineMath math="L^4" /> ノルムの評価を、順に調べます。最後に、ワイルの不等式の一般形と、円周法、ヴィノグラードフの平均値定理への展望を述べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数和と幾何級数</h2>

            <ContentBox type="definition" title="Definition 7.3-1 (指数和)">
                <p><InlineMath math="e(x) = e^{2\pi ix}" /> とする。実数値関数 <InlineMath math="f" /> に対し、<b>指数和</b>（exponential sum）を、次で定める。</p>
                <BlockMath math="S(f; N) = \sum_{n=1}^Ne\bigl(f(n)\bigr)" />
                <p>実数 <InlineMath math="x" /> に対し、<InlineMath math="\|x\|" /> で、<InlineMath math="x" /> から最も近い整数までの距離を表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (最も簡単な指数和)">
                <p><InlineMath math="f(n) = \alpha n" /> で、<InlineMath math="\alpha = \dfrac{1}{3}" /> のとき、<InlineMath math="N = 3" /> では、<InlineMath math="S = e(1/3) + e(2/3) + e(1) = 0" /> である。<InlineMath math="N = 4" /> では、<InlineMath math="S = e(4/3) = e(1/3)" /> で、<InlineMath math="|S| = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な指数和は、等比数列の和として、閉じた式で評価できます。次の命題がその評価で、以後の議論の出発点になります。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (幾何級数の評価)">
                <p><InlineMath math="\alpha \notin \mathbb{Z}" /> のとき、次が成り立つ。</p>
                <BlockMath math="\left|\sum_{n=1}^Ne(\alpha n)\right| \le \min\!\left(N,\; \frac{1}{2\|\alpha\|}\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>等比数列の和の公式から、<InlineMath math="\displaystyle \left|\displaystyle \sum_{n=1}^Ne(\alpha n)\right| = \left|\dfrac{e(N\alpha) - 1}{e(\alpha) - 1}\right| = \left|\dfrac{\sin\pi N\alpha}{\sin\pi\alpha}\right| \le \dfrac{1}{|\sin\pi\alpha|}" /> である。<InlineMath math="|\sin\pi\alpha| \ge 2\|\alpha\|" />（凹関数 <InlineMath math="\sin" /> の、区間 <InlineMath math="[0, \pi/2]" /> での弦の評価）なので、主張を得る。自明な評価 <InlineMath math="N" /> との小さいほうをとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.3-1 の評価を、<InlineMath math="\alpha = 0.1" />、<InlineMath math="N = 10" /> で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-2 (幾何級数の評価の確認)">
                <p><InlineMath math="\alpha = 0.1" />、<InlineMath math="N = 10" /> では、<InlineMath math="\displaystyle \sum_{n=1}^{10}e(0.1n) = 0" /> で、評価式の右辺は <InlineMath math="\min(10, 1/0.2) = 5" /> である。<InlineMath math="N = 3" /> では、<InlineMath math="|S| = \left|\dfrac{\sin(0.3\pi)}{\sin(0.1\pi)}\right| \approx 2.618" /> で、右辺 <InlineMath math="\min(3, 5) = 3" /> 以下である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス和</h2>

            <p className="leading-relaxed">2 次の位相をもつ最も基本的な指数和が、ガウス和です。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (ガウス和)">
                <p>自然数 <InlineMath math="q" /> と整数 <InlineMath math="a" /> に対し、<b>ガウス和</b>を、次で定める。</p>
                <BlockMath math="G(a, q) = \sum_{x = 0}^{q - 1}e\!\left(\frac{ax^2}{q}\right)" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.3-3 (小さい <InlineMath math="q" /> のガウス和)</span>}>
                <p><InlineMath math="q = 3" />、<InlineMath math="a = 1" /> では、<InlineMath math="x^2 \equiv 0, 1, 1 \pmod 3" /> なので、<InlineMath math="G(1, 3) = 1 + 2e(1/3) = 1 + 2\left(-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i\right) = i\sqrt{3}" /> である。<InlineMath math="q = 5" />、<InlineMath math="a = 1" /> では、<InlineMath math="x^2 \equiv 0, 1, 4, 4, 1" /> なので、<InlineMath math="G(1, 5) = 1 + 4\cos\dfrac{2\pi}{5} = \sqrt{5}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">小さい素数で計算したガウス和の絶対値は、いつも <InlineMath math="\sqrt{p}" /> になっているように見えます。これが一般に成り立つことを示します。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (ガウス和の絶対値)">
                <p><InlineMath math="p" /> を奇素数、<InlineMath math="a" /> を <InlineMath math="p" /> で割り切れない整数とする。このとき、次が成り立つ。</p>
                <BlockMath math="|G(a, p)| = \sqrt{p}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>絶対値の 2 乗を展開し、<InlineMath math="x = y + t" /> とおくと、次を得る。</p>
                <BlockMath math="\begin{aligned}|G(a, p)|^2 &= \sum_{x, y}e\!\left(\frac{a(x^2 - y^2)}{p}\right) \\ &= \sum_te\!\left(\frac{at^2}{p}\right)\sum_ye\!\left(\frac{2aty}{p}\right)\end{aligned}" />
                <p><InlineMath math="p" /> は奇素数で、<InlineMath math="p \nmid a" /> なので、<InlineMath math="2a" /> は <InlineMath math="p" /> を法として可逆である。よって、内側の和は、<InlineMath math="t \equiv 0" /> のとき <InlineMath math="p" />、それ以外では <InlineMath math="0" /> （<InlineMath math="e(2at/p) \neq 1" /> の幾何級数）である。したがって、<InlineMath math="|G(a, p)|^2 = p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>ガウス和 <InlineMath math="G(1, 5)" /> の部分和 <InlineMath math="\displaystyle \sum_{x \le m}e(x^2/5)" />（<InlineMath math="m = 0, \dots, 4" />）が、複素平面で描く折れ線。終点は <InlineMath math="\sqrt{5} \approx 2.236" /> で、<InlineMath math="|G(1, 5)| = \sqrt{5}" /> である（Example 7.3-3）。</>}>
                <FigH73 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイルの階差法</h2>

            <p className="leading-relaxed">一般の 2 次の指数和 <InlineMath math="\sum e(\alpha n^2 + \beta n)" /> を評価するには、「和を 2 乗して、階差をとる」ことで、次数を 1 つ下げます。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (ワイルの階差不等式)">
                <p>任意の実数値関数 <InlineMath math="f" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\left|\sum_{n=1}^Ne\bigl(f(n)\bigr)\right|^2 \le N &+ 2\sum_{h=1}^{N - 1}\Bigl|\sum_{n=1}^{N - h} \\ &\qquad e\bigl(f(n + h) - f(n)\bigr)\Bigr|\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を展開すると、<InlineMath math="\displaystyle \sum_{m, n}e(f(m) - f(n))" /> である。<InlineMath math="m = n + h" /> とおき、<InlineMath math="h" /> ごとに和をとる。<InlineMath math="h = 0" /> の項は <InlineMath math="N" /> である。<InlineMath math="h" /> と <InlineMath math="-h" /> の項は、互いに複素共役である。<InlineMath math="h > 0" /> の項は、<InlineMath math="1 \le n \le N - h" /> についての和 <InlineMath math="\displaystyle \sum_ne(f(n + h) - f(n))" /> である。三角不等式で、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 7.3-1（ワイルの階差不等式）を、<InlineMath math="f(n) = n^2/3" />、<InlineMath math="N = 3" /> で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-4 (階差不等式の確認)">
                <p><InlineMath math="f(n) = n^2/3" />、<InlineMath math="N = 3" /> では、<InlineMath math="e(f(1)) = e(1/3)" />、<InlineMath math="e(f(2)) = e(4/3) = e(1/3)" />、<InlineMath math="e(f(3)) = 1" /> なので、<InlineMath math="|S|^2 = |2e(1/3) + 1|^2 = 3" /> である。右辺は、<InlineMath math="h = 1" /> の和 <InlineMath math="e(f(2) - f(1)) + e(f(3) - f(2)) = 1 + e(2/3)" />（絶対値 1）と、<InlineMath math="h = 2" /> の和 <InlineMath math="e(f(3) - f(1)) = e(2/3)" />（絶対値 1）から、<InlineMath math="3 + 2(1 + 1) = 7" /> なので、<InlineMath math="3 \le 7" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">証明に使う補題を、先に述べます。</p>

            <ContentBox type="lemma" title="Lemma 7.3-2 (ずれた和の評価)">
                <p><InlineMath math="\gcd(b, q) = 1" />、<InlineMath math="|\alpha - b/q| \le q^{-2}" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\sum_{h=1}^H\min\!\left(N, \frac{1}{\|\alpha h\|}\right) \le C\left(\frac{H}{q} + 1\right)\bigl(N + q\log 2q\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h" /> を、長さ <InlineMath math="q" /> のブロック（連続する <InlineMath math="q" /> 個）に分ける。ブロックの数は <InlineMath math="H/q + 1" /> 以下である。ブロック <InlineMath math="h = h_0 + j" />（<InlineMath math="j = 1, \dots, q" />）に対し、<InlineMath math="\alpha = b/q + \theta" />、<InlineMath math="|\theta| \le q^{-2}" /> とおくと、<InlineMath math="\alpha h = \alpha h_0 + \dfrac{bj}{q} + \theta j" /> である。<InlineMath math="\gcd(b, q) = 1" /> なので、<InlineMath math="bj \bmod q" /> は、<InlineMath math="j" /> が動くとき、すべての剰余類を 1 回ずつとる。<InlineMath math="|\theta j| \le 1/q" /> なので、<InlineMath math="\alpha h \bmod 1" /> の <InlineMath math="q" /> 個の点は、等間隔の格子 <InlineMath math="t + k/q" />（<InlineMath math="t = \alpha h_0" />、<InlineMath math="k = 0, \dots, q - 1" />）から、それぞれ <InlineMath math="1/q" /> 以内にある。よって、長さ <InlineMath math="1/q" /> の区間 <InlineMath math="[m/q, (m + 1)/q)" /> に入る点は、高々 4 個である。</p>
                <p><InlineMath math="\|\alpha h\| < 1/q" /> を満たす点は、高々 8 個で、各項は <InlineMath math="N" /> 以下である。<InlineMath math="m \ge 1" /> について、<InlineMath math="\|\alpha h\| \in [m/q, (m + 1)/q)" /> の点は、高々 8 個で、各項は <InlineMath math="q/m" /> 以下である。よって、ブロックの寄与は、<InlineMath math="\displaystyle 8N + 8q\displaystyle \sum_{m=1}^{q/2}\frac{1}{m} \le C(N + q\log 2q)" /> である。ブロックの数を掛けて、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ワイルの階差不等式を使うと、2 次の指数和は、<InlineMath math="\alpha" /> の有理数による近似の仕方で評価できます。次の定理が、その評価です。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (2 次の指数和の評価)">
                <p><InlineMath math="\alpha, \beta \in \mathbb{R}" /> とし、<InlineMath math="\gcd(b, q) = 1" />、<InlineMath math="|2\alpha - b/q| \le q^{-2}" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\left|\sum_{n=1}^Ne(\alpha n^2 + \beta n)\right| \le C\left(\frac{N}{\sqrt{q}} + \sqrt{N} + \sqrt{q}\right)\sqrt{\log 2q}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(n) = \alpha n^2 + \beta n" /> とすると、<InlineMath math="f(n + h) - f(n) = 2\alpha hn + \alpha h^2 + \beta h" /> で、<InlineMath math="n" /> について 1 次である。Lemma 7.3-1 と、Proposition 7.3-1 により、次を得る。</p>
                <BlockMath math="\begin{aligned}|S|^2 &\le N + 2\sum_{h=1}^{N - 1}\min\!\left(N, \frac{1}{2\|2\alpha h\|}\right) \\ &\le N + 2\sum_{h=1}^{N - 1}\min\!\left(N, \frac{1}{\|2\alpha h\|}\right)\end{aligned}" />
                <p>Lemma 7.3-2 を、<InlineMath math="2\alpha" />、<InlineMath math="H = N - 1" /> に適用すると、<InlineMath math="|S|^2 \le N + C\left(\dfrac{N}{q} + 1\right)(N + q\log 2q) \le C'\left(\dfrac{N^2}{q} + N + q\right)\log 2q" /> を得る。平方根をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.3-2 の評価の使い方を、具体的な数値で見ます。</p>

            <ContentBox type="example" title="Example 7.3-5 (評価の使い方)">
                <p><InlineMath math="N = 10^4" /> で、<InlineMath math="2\alpha" /> が、<InlineMath math="q = 100" /> の有理数 <InlineMath math="b/q" /> に、<InlineMath math="q^{-2}" /> 以内で近いとする。<InlineMath math="N/\sqrt{q} = 1000" />、<InlineMath math="\sqrt{N} = 100" />、<InlineMath math="\sqrt{q} = 10" /> なので、Theorem 7.3-2 は、<InlineMath math="|S| \le C\cdot1110\sqrt{\log 200}" /> を与える。自明な評価 <InlineMath math="N = 10^4" /> に比べて、定数 <InlineMath math="C" /> を除いて、約 10 分の 1 である。<InlineMath math="q" /> が <InlineMath math="\sqrt{N}" /> 程度のとき、<InlineMath math="|S| \lesssim N^{3/4}" /> のキャンセルが得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">前の定理の仮定は、有理数による近似の条件でした。このような近似は、任意の実数について必ず存在します。それを保証するのが、ディリクレの近似定理です。</p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (ディリクレの近似定理)">
                <p>実数 <InlineMath math="\alpha" /> と、自然数 <InlineMath math="Q" /> に対し、<InlineMath math="1 \le q \le Q" /> を満たす整数 <InlineMath math="q" /> と、整数 <InlineMath math="b" /> で、次を満たすものが存在する。</p>
                <BlockMath math="\left|\alpha - \frac{b}{q}\right| \le \frac{1}{qQ} \le \frac{1}{q^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q + 1" /> 個の数 <InlineMath math="\{k\alpha\}" />（<InlineMath math="k = 0, \dots, Q" />、小数部分）を、<InlineMath math="Q" /> 個の区間 <InlineMath math="[j/Q, (j + 1)/Q)" /> に入れる。鳩の巣原理により、ある 2 数 <InlineMath math="k < l" /> が、同じ区間に入る。<InlineMath math="q = l - k \le Q" /> とおくと、<InlineMath math="\|q\alpha\| < 1/Q" /> で、ある整数 <InlineMath math="b" /> に対し、<InlineMath math="|q\alpha - b| < 1/Q" />、すなわち <InlineMath math="|\alpha - b/q| < \dfrac{1}{qQ} \le \dfrac{1}{q^2}" /> である（<InlineMath math="q \le Q" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.3-2 を、円周率 <InlineMath math="\pi" /> で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-6 (円周率の近似)">
                <p><InlineMath math="\alpha = \pi" />、<InlineMath math="Q = 7" /> では、<InlineMath math="q = 7" />、<InlineMath math="b = 22" /> が、<InlineMath math="|\pi - 22/7| \approx 0.00126 \le \dfrac{1}{49} \approx 0.0204" /> を満たす。これは、<InlineMath math="q \le Q" /> での最良近似の 1 つである。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^4" /> ノルムと解の個数</h2>

            <p className="leading-relaxed">指数和の <InlineMath math="L^p" /> ノルムは、不定方程式の解の個数と対応します。</p>

            <ContentBox type="lemma" title="Lemma 7.3-3 (約数の個数の評価)">
                <p>任意の <InlineMath math="\varepsilon > 0" /> に対し、定数 <InlineMath math="C_\varepsilon" /> が存在して、すべての自然数 <InlineMath math="m" /> に対し、約数の個数 <InlineMath math="d(m)" /> は、次を満たす。</p>
                <BlockMath math="d(m) \le C_\varepsilon m^\varepsilon" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = \prod p^a" /> と素因数分解すると、<InlineMath math="\dfrac{d(m)}{m^\varepsilon} = \prod\dfrac{a + 1}{p^{a\varepsilon}}" /> である。<InlineMath math="p \ge 2^{1/\varepsilon}" /> では、<InlineMath math="p^{a\varepsilon} \ge 2^a \ge a + 1" /> なので、因子は 1 以下である。<InlineMath math="p < 2^{1/\varepsilon}" /> では、因子は <InlineMath math="\displaystyle \sup_a\dfrac{a + 1}{2^{a\varepsilon}} =: c_\varepsilon < \infty" /> 以下で、そのような素数は <InlineMath math="2^{1/\varepsilon}" /> 個未満である。よって、<InlineMath math="C_\varepsilon = c_\varepsilon^{2^{1/\varepsilon}}" /> でよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\alpha" /> について積分すると、指数和の 4 乗の積分が、方程式 <InlineMath math="x^2 + y^2 = z^2 + w^2" /> の解の個数に結びつきます。これを使って、<InlineMath math="L^4" /> ノルムを評価します。</p>

            <ContentBox type="theorem" title={<span>Theorem 7.3-3 (<InlineMath math="L^4" /> ノルムの評価)</span>}>
                <p><InlineMath math="\displaystyle S(\alpha) = \displaystyle \sum_{n=1}^Ne(\alpha n^2)" /> とする。任意の <InlineMath math="\varepsilon > 0" /> に対し、次が成り立つ。</p>
                <BlockMath math="\int_0^1|S(\alpha)|^4\, d\alpha \le N^2 + C_\varepsilon N^{2 + \varepsilon}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|S|^4" /> を展開し、<InlineMath math="\displaystyle \int_0^1e(\alpha m)\, d\alpha = \delta_{m0}" /> を使うと、<InlineMath math="\displaystyle \int_0^1|S|^4\, d\alpha" /> は、方程式 <InlineMath math="x^2 + y^2 = z^2 + w^2" />（<InlineMath math="1 \le x, y, z, w \le N" />）の解の個数 <InlineMath math="\mathcal{N}" /> に等しい。これは、<InlineMath math="x^2 - z^2 = w^2 - y^2" /> と同値である。<InlineMath math="R(M) = \#\{(x, z) : x^2 - z^2 = M\}" /> とおくと、<InlineMath math="\displaystyle \mathcal{N} = \displaystyle \sum_MR(M)^2" /> である。</p>
                <p><InlineMath math="M = 0" /> では、<InlineMath math="x = z" /> で <InlineMath math="R(0) = N" /> である。<InlineMath math="M \neq 0" /> では、<InlineMath math="(x - z)(x + z) = M" /> で、<InlineMath math="x + z > 0" /> なので、<InlineMath math="x - z" /> は <InlineMath math="|M|" /> の約数（符号は <InlineMath math="M" /> の符号）で決まり、<InlineMath math="R(M) \le d(|M|) \le C_\varepsilon N^{2\varepsilon}" /> である（<InlineMath math="|M| < N^2" />）。また、<InlineMath math="\displaystyle \sum_{M \neq 0}R(M) \le N^2" /> なので、<InlineMath math="\displaystyle \sum_{M \neq 0}R(M)^2 \le C_\varepsilon N^{2\varepsilon}N^2" /> である。<InlineMath math="\varepsilon" /> を取り直して、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.3-3 の解の個数を、<InlineMath math="N = 3" /> で、実際に数え上げて確かめます。</p>

            <ContentBox type="example" title={<span>Example 7.3-7 (<InlineMath math="N = 3" /> の解の個数)</span>}>
                <p><InlineMath math="N = 3" /> では、<InlineMath math="x^2 + y^2" />（<InlineMath math="1 \le x, y \le 3" />）の値は、<InlineMath math="2, 5, 5, 10, 10, 8, 13, 13, 18" /> なので、各値の個数は <InlineMath math="r(2) = 1" />、<InlineMath math="r(5) = 2" />、<InlineMath math="r(10) = 2" />、<InlineMath math="r(8) = 1" />、<InlineMath math="r(13) = 2" />、<InlineMath math="r(18) = 1" /> で、<InlineMath math="\mathcal{N} = \sum r(m)^2 = 1 + 4 + 4 + 1 + 4 + 1 = 15" /> である。これは、自明な解 <InlineMath math="(z, w) = (x, y)" />、<InlineMath math="(y, x)" /> だけで、<InlineMath math="2N^2 - N = 15" /> と一致する。非自明な解は、<InlineMath math="N = 7" /> で初めて現れる（<InlineMath math="1^2 + 7^2 = 5^2 + 5^2" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、一般の次数の指数和と、円周法について述べます。</p>

            <ContentBox type="remark" title="円周法とヴィノグラードフの平均値定理">
                <p>ワイルの不等式は、一般の次数 <InlineMath math="k" /> の多項式 <InlineMath math="f" /> に拡張され、<InlineMath math="\alpha" /> が有理数 <InlineMath math="b/q" /> に近いとき（<InlineMath math="q" /> が小さいとき）には、和が大きく、そうでないときには、<InlineMath math="N^{1 - 1/2^{k - 1} + \varepsilon}" /> 程度に小さくなることを示します。この、大きい部分（優弧）と小さい部分（劣弧）への分割が、ハーディとリトルウッドの円周法の核心で、ワーリングの問題（すべての自然数を <InlineMath math="k" /> 乗数の和で表す問題）や、素数の和に関する問題に使われます。2015 年のブルガン、デメテル、グースによる、ヴィノグラードフの平均値定理の証明は、波動の分解（デカップリング）という、調和解析の手法によるものです。</p>
                <p>次の節では、非可換な群の調和解析を概観します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、指数和の基本的な評価と、ワイルの階差法を調べました。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>幾何級数の和は <InlineMath math="\min(N, 1/(2\|\alpha\|))" /> 以下で、ガウス和は <InlineMath math="|G(a, p)| = \sqrt{p}" /> である（Proposition 7.3-1、Theorem 7.3-1）。</li>
                    <li>ワイルの階差法で、2 次の指数和は 1 次の指数和の和に帰着し、有理近似 <InlineMath math="b/q" /> に応じた評価が得られる（Lemma 7.3-1、Theorem 7.3-2）。</li>
                    <li><InlineMath math="\int|S|^4" /> は、方程式 <InlineMath math="x^2 + y^2 = z^2 + w^2" /> の解の個数で、<InlineMath math="N^2 + C_\varepsilon N^{2 + \varepsilon}" /> 以下である（Theorem 7.3-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
