import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function FactoringIntegerPolynomials() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数係数の多項式の因数分解を、前の節の有限体上の因数分解から導く方法があります。素数 <InlineMath math="p" /> を法として、因数分解を行い、その結果を、<InlineMath math="p^2, p^3, \ldots" /> を法とした因数分解に「持ち上げ」て、十分大きな冪（べき）に達したところで、真の整数係数の因子を読み取ります。持ち上げる道具が、ヘンゼルの補題です。</p>

            <p className="leading-relaxed">この節では、まず、整数係数の因数分解と、法 <InlineMath math="p" /> の因数分解の関係を調べ、因子の係数の大きさを評価します。次に、ヘンゼルの補題を証明し、最後に、これらを組み合わせたツァッセンハウスのアルゴリズムを説明します。以下、多項式は monic（最高次の係数が 1）な整数係数のものを中心に扱い、<InlineMath math="\bar{f}" /> は <InlineMath math="f" /> の係数を法 <InlineMath math="p" /> で見た <InlineMath math="\mathbb{F}_p[x]" /> の元とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">法 p での還元と係数の評価</h2>

            <p className="leading-relaxed">整数係数の因数分解は、係数を法 <InlineMath math="p" /> で見ても、そのまま因数分解として残ります。逆に、法 <InlineMath math="p" /> での因数分解は、真の因子の候補を与えます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (還元と因数分解)">
                <p>monic な <InlineMath math="f \in \mathbb{Z}[x]" /> が、monic な <InlineMath math="g, h \in \mathbb{Z}[x]" /> で <InlineMath math="f = gh" /> と因数分解されるなら、<InlineMath math="\bar{f} = \bar{g}\, \bar{h}" /> で、<InlineMath math="\deg \bar{g} = \deg g" /> である。さらに <InlineMath math="\bar{f}" /> が平方因子を持たなければ、<InlineMath math="\bar{g}" /> は、<InlineMath math="\bar{f}" /> の既約因子のうち、いくつかの積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>係数を法 <InlineMath math="p" /> で見る写像 <InlineMath math="\mathbb{Z}[x] \to \mathbb{F}_p[x]" /> は環の準同型なので、<InlineMath math="\bar{f} = \bar{g}\, \bar{h}" /> である。<InlineMath math="g" /> は monic なので、最高次の係数は 1 のままで、次数は変わらない。</p>
                <p className="mt-2"><InlineMath math="\mathbb{F}_p[x]" /> は体上の多項式環なので一意分解整域であり（3-9 環論 の Corollary 8.3-1）、<InlineMath math="\bar{f}" /> は monic 既約多項式の積に、順序を除いて一意に分解される。<InlineMath math="\bar{f}" /> が平方因子を持たなければ、これらの既約因子は相異なり、<InlineMath math="\bar{g}" /> は、<InlineMath math="\bar{f}" /> を割る monic 多項式なので、その既約因子のいくつかの積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆の向き、つまり法 <InlineMath math="p" /> で因数分解できても、整数係数で因数分解できるとは限りません。次の例は、極端な場合です。</p>

            <ContentBox type="example" title="Example 5.2-1 (法 p では必ず分解する多項式)">
                <p><InlineMath math="x^4 + 1" /> は <InlineMath math="\mathbb{Q}" /> 上で既約だが、どの素数 <InlineMath math="p" /> を法としても、既約ではない。たとえば、次のようになる。</p>
                <BlockMath math="\begin{aligned} p = 3 &: (x^2 + x + 2)(x^2 + 2x + 2) \\ p = 5 &: (x^2 + 2)(x^2 + 3) \\ p = 7 &: (x^2 + 3x + 1)(x^2 - 3x + 1) \\ p = 17 &: (x - 2)(x + 2)(x - 8)(x + 8) \end{aligned}" />
                <p>したがって、法 <InlineMath math="p" /> での因数分解だけでは、整数係数での既約性は判定できない。</p>
            </ContentBox>

            <p className="leading-relaxed">真の因子を、法 <InlineMath math="p^k" /> の因子から復元するには、因子の係数が、<InlineMath math="p^k / 2" /> より小さいことを保証する必要があります。そのために、根の大きさを評価します。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (コーシーの根の評価)">
                <p><InlineMath math="f = a_n x^n + \cdots + a_0" />（<InlineMath math="a_n \ne 0" />）の複素数の根 <InlineMath math="z" /> は、次を満たす。</p>
                <BlockMath math="|z| \le 1 + \max_{0 \le i < n} \left| \frac{a_i}{a_n} \right|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle M = \displaystyle\max_{i < n} |a_i / a_n|" /> とおく。<InlineMath math="|z| \le 1" /> なら明らかである。<InlineMath math="|z| > 1" /> とする。<InlineMath math="f(z) = 0" /> から <InlineMath math="\displaystyle z^n = -\sum_{i < n} (a_i / a_n) z^i" /> なので、三角不等式により、</p>
                <BlockMath math="|z|^n \le M \sum_{i=0}^{n-1} |z|^i = M \frac{|z|^n - 1}{|z| - 1} < \frac{M |z|^n}{|z| - 1}" />
                <p className="mt-2">である。<InlineMath math="|z|^n" /> で割って <InlineMath math="|z| - 1 < M" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価から、因子の係数が、具体的に押さえられます。因子の係数は、根の基本対称式（根の積の和）だからです。</p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (因子の係数の評価)">
                <p>monic な <InlineMath math="f \in \mathbb{Z}[x]" /> の、次数 <InlineMath math="m" /> の monic な因子 <InlineMath math="g = x^m + c_{m-1} x^{m-1} + \cdots + c_0 \in \mathbb{Z}[x]" /> について、<InlineMath math="\displaystyle B = 1 + \displaystyle\max_i |a_i|" /> とおくと、次が成り立つ。</p>
                <BlockMath math="|c_{m-j}| \le \binom{m}{j} B^{j} \qquad (1 \le j \le m)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> の根は <InlineMath math="f" /> の根なので、Proposition 5.2-1 により、絶対値が <InlineMath math="B" /> 以下である。<InlineMath math="\displaystyle g = \prod_{i=1}^{m} (x - z_i)" /> を展開すると、<InlineMath math="c_{m-j} = (-1)^j e_j(z_1, \ldots, z_m)" /> で、<InlineMath math="e_j" /> は <InlineMath math="j" /> 個の根の積の、<InlineMath math="\binom{m}{j}" /> 個の和である。各積の絶対値は <InlineMath math="B^j" /> 以下なので、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘンゼルの補題</h2>

            <p className="leading-relaxed">法 <InlineMath math="p" /> での因数分解が、互いに素な 2 つの因子の積であれば、それを、法 <InlineMath math="p^2, p^3, \ldots" /> での因数分解に、一意に持ち上げられます。これを、ヘンゼルの補題といいます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (ヘンゼルの補題)">
                <p><InlineMath math="f, g_0, h_0 \in \mathbb{Z}[x]" /> をすべて monic とし、<InlineMath math="\deg f = \deg g_0 + \deg h_0" />、<InlineMath math="f \equiv g_0 h_0 \pmod{p}" /> で、<InlineMath math="\bar{g}_0, \bar{h}_0" /> が <InlineMath math="\mathbb{F}_p[x]" /> で互いに素であるとする。</p>
                <p className="mt-2">(1) 任意の <InlineMath math="k \ge 1" /> に対し、monic な <InlineMath math="g_k, h_k \in \mathbb{Z}[x]" /> で、<InlineMath math="g_k \equiv g_0" />、<InlineMath math="h_k \equiv h_0 \pmod{p}" />、<InlineMath math="\deg g_k = \deg g_0" />、<InlineMath math="\deg h_k = \deg h_0" /> かつ <InlineMath math="f \equiv g_k h_k \pmod{p^k}" /> となるものが存在する。</p>
                <p className="mt-2">(2) この持ち上げは一意である。すなわち、monic な <InlineMath math="g, g' \in \mathbb{Z}[x]" /> が <InlineMath math="g \equiv g' \equiv g_0 \pmod{p}" />、同じ次数で、ある monic な <InlineMath math="h, h'" /> について <InlineMath math="f \equiv g h \equiv g' h' \pmod{p^k}" /> かつ <InlineMath math="h \equiv h' \equiv h_0 \pmod{p}" /> ならば、<InlineMath math="g \equiv g' \pmod{p^k}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 1" /> は仮定である。<InlineMath math="f \equiv g h \pmod{p^k}" />（<InlineMath math="g = g_k,\ h = h_k" />、次数は <InlineMath math="m, n - m" />）とし、<InlineMath math="e = (f - gh)/p^k \in \mathbb{Z}[x]" /> とおく。<InlineMath math="f" /> と <InlineMath math="gh" /> は monic で次数が等しいので、<InlineMath math="\deg e \le n - 1" /> である。</p>
                <p className="mt-2"><InlineMath math="\bar{g}_0, \bar{h}_0" /> は互いに素なので、<InlineMath math="\mathbb{F}_p[x]" /> でベズーの等式（3-9 環論 の Theorem 6.4-1）<InlineMath math="s \bar{g}_0 + t \bar{h}_0 = 1" /> が成り立つ。<InlineMath math="\bar{g}_0" /> は monic なので、<InlineMath math="\bar{e} t" /> を <InlineMath math="\bar{g}_0" /> で割って、<InlineMath math="\bar{e} t = q \bar{g}_0 + \rho" />（<InlineMath math="\deg \rho < m" />）と書ける。<InlineMath math="\delta g = \rho" />、<InlineMath math="\delta h = \bar{e} s + q \bar{h}_0" /> とおくと、<InlineMath math="\mathbb{F}_p[x]" /> で、次が成り立つ。</p>
                <BlockMath math="\bar{g}_0\, \delta h + \bar{h}_0\, \delta g = \bar{e} (s \bar{g}_0 + t \bar{h}_0) = \bar{e}" />
                <p className="mt-2"><InlineMath math="\deg(\bar{h}_0 \delta g) \le (n - m) + (m - 1) = n - 1" /> と <InlineMath math="\deg \bar{e} \le n - 1" /> から、<InlineMath math="\deg(\bar{g}_0 \delta h) \le n - 1" /> で、<InlineMath math="\bar{g}_0" /> が monic で次数 <InlineMath math="m" /> なので、<InlineMath math="\deg \delta h \le n - m - 1" /> である。<InlineMath math="\delta g, \delta h" /> の係数を、<InlineMath math="0" /> 以上 <InlineMath math="p - 1" /> 以下の整数に持ち上げ、<InlineMath math="g_{k+1} = g + p^k \delta g" />、<InlineMath math="h_{k+1} = h + p^k \delta h" /> とおく。次数と monic であることは保たれ、</p>
                <BlockMath math="f - g_{k+1} h_{k+1} = p^k \bigl( e - g\, \delta h - h\, \delta g \bigr) - p^{2k}\, \delta g\, \delta h \equiv 0 \pmod{p^{k+1}}" />
                <p className="mt-2">である（<InlineMath math="g \equiv g_0" />、<InlineMath math="h \equiv h_0 \pmod{p}" /> と上の等式、<InlineMath math="2k \ge k + 1" /> による）。</p>
                <p className="mt-2">(2) <InlineMath math="g \equiv g' \pmod{p^j}" /> と仮定して、<InlineMath math="\pmod{p^{j+1}}" /> を示す（<InlineMath math="j < k" />。<InlineMath math="j = 1" /> は仮定）。<InlineMath math="g' = g + p^j \delta g" />、<InlineMath math="h' = h + p^j \delta h" /> と書く。両者とも monic で次数が等しいので、<InlineMath math="\deg \delta g < \deg g" /> である。<InlineMath math="g h \equiv g' h' \pmod{p^{j+1}}" /> から、<InlineMath math="p^j (g\, \delta h + h\, \delta g) \equiv 0 \pmod{p^{j+1}}" />（<InlineMath math="2j \ge j + 1" /> による）となり、<InlineMath math="\mathbb{F}_p[x]" /> で <InlineMath math="\bar{g}_0\, \overline{\delta h} + \bar{h}_0\, \overline{\delta g} = 0" /> である。<InlineMath math="\bar{g}_0 \mid \bar{h}_0\, \overline{\delta g}" /> で、<InlineMath math="\bar{g}_0, \bar{h}_0" /> は互いに素なので <InlineMath math="\bar{g}_0 \mid \overline{\delta g}" /> となり、<InlineMath math="\deg \overline{\delta g} < \deg \bar{g}_0" /> から <InlineMath math="\overline{\delta g} = 0" /> である。すなわち <InlineMath math="g' \equiv g \pmod{p^{j+1}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、持ち上げの結果を確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (x^4 + 1 の持ち上げ)">
                <p><InlineMath math="x^4 + 1 \equiv (x^2 + x + 2)(x^2 + 2x + 2) \pmod{3}" /> である。2 つの因子は、法 3 で互いに素なので、Theorem 5.2-2 を使って、法 9 に持ち上げると、次を得る。</p>
                <BlockMath math="\begin{aligned} (x^2 + 4x + 8)(x^2 + 5x + 8) &= x^4 + 9x^3 + 36x^2 + 72x + 64 \\ &\equiv x^4 + 1 \pmod{9} \end{aligned}" />
                <p>実際、右辺の <InlineMath math="9x^3, 36x^2, 72x" /> の係数はすべて 9 の倍数で、<InlineMath math="64 = 63 + 1" /> である。また、2 つの因子を法 3 で見ると、<InlineMath math="x^2 + x + 2" /> と <InlineMath math="x^2 + 2x + 2" /> に戻る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ツァッセンハウスのアルゴリズム</h2>

            <p className="leading-relaxed">法 <InlineMath math="p" /> の既約因子を、法 <InlineMath math="p^k" /> に持ち上げたとき、整数係数の真の既約因子は、持ち上げた因子のいくつかの積として現れます。どの組み合わせが、真の因子に対応するのかを、割り算で試すのが、ツァッセンハウスのアルゴリズムです。</p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (ツァッセンハウスのアルゴリズム)">
                <p>monic な <InlineMath math="f \in \mathbb{Z}[x]" /> と素数 <InlineMath math="p" /> について、<InlineMath math="\bar{f}" /> が平方因子を持たず、<InlineMath math="\bar{f} = \bar{g}_1 \cdots \bar{g}_r" />（<InlineMath math="\bar{g}_i" /> は相異なる monic 既約多項式）とする。Theorem 5.2-2 を繰り返して、monic な <InlineMath math="g_i \in \mathbb{Z}[x]" /> を、<InlineMath math="g_i \equiv \bar{g}_i \pmod{p}" /> かつ <InlineMath math="f \equiv g_1 \cdots g_r \pmod{p^k}" /> となるように選ぶ。<InlineMath math="p^k" /> が、<InlineMath math="f" /> の monic な因子の係数の絶対値の上界（たとえば Corollary 5.2-1）の 2 倍より大きいとする。</p>
                <p className="mt-2">部分集合 <InlineMath math="S \subset \{1, \ldots, r\}" /> に対し、<InlineMath math="\displaystyle g_S = \prod_{i \in S} g_i" /> の係数を、絶対値が <InlineMath math="p^k/2" /> 未満になるように法 <InlineMath math="p^k" /> で簡約した（対称剰余）多項式を <InlineMath math="[g_S]" /> と書く。このとき、<InlineMath math="f" /> の monic 既約因子は、<InlineMath math="\{1, \ldots, r\}" /> の分割 <InlineMath math="S_1, \ldots, S_s" /> を使って、<InlineMath math="[g_{S_1}], \ldots, [g_{S_s}]" /> と書ける。特に、<InlineMath math="[g_S]" /> が <InlineMath math="f" /> を（<InlineMath math="\mathbb{Z}[x]" /> で）割り切る部分集合のうち、要素数が最小のものが、1 つの既約因子に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は monic なので、<InlineMath math="\mathbb{Z}[x]" /> で monic 既約多項式の積 <InlineMath math="f = \varphi_1 \cdots \varphi_s" /> に分解される（3-9 環論 の Corollary 8.3-1）。各 <InlineMath math="\varphi_j" /> について、Theorem 5.2-1 により、<InlineMath math="\displaystyle \bar{\varphi}_j = \prod_{i \in S_j} \bar{g}_i" /> となる部分集合 <InlineMath math="S_j" /> がある。<InlineMath math="\bar{f}" /> が平方因子を持たないので、<InlineMath math="S_1, \ldots, S_s" /> は <InlineMath math="\{1, \ldots, r\}" /> の分割である。</p>
                <p className="mt-2"><InlineMath math="\psi_j = f / \varphi_j" /> とおく。<InlineMath math="\bar{\varphi}_j, \bar{\psi}_j" /> は互いに素で、<InlineMath math="f \equiv \varphi_j \psi_j \equiv g_{S_j} g_{S_j^c} \pmod{p^k}" /> である。Theorem 5.2-2 (2) により <InlineMath math="\varphi_j \equiv g_{S_j} \pmod{p^k}" /> で、<InlineMath math="\varphi_j" /> の係数の絶対値が <InlineMath math="p^k/2" /> 未満なので、<InlineMath math="\varphi_j = [g_{S_j}]" /> である。</p>
                <p className="mt-2">最後の主張：<InlineMath math="[g_S]" /> が <InlineMath math="f" /> を割り切るとすると、それは <InlineMath math="f" /> の monic な因子で、いくつかの <InlineMath math="\varphi_j" />（<InlineMath math="j \in J" />）の積である。法 <InlineMath math="p" /> で見ると、<InlineMath math="\displaystyle S = \bigsqcup_{j \in J} S_j" /> が成り立つ。したがって、割り切る <InlineMath math="S" /> は、<InlineMath math="S_j" /> の和集合で、要素数が最小のものは、1 つの <InlineMath math="S_j" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アルゴリズムは、部分集合を、要素数が小さい順に試し、割り切れたものを取り出して <InlineMath math="f" /> を割り、残りに同じことを繰り返します。最初の例の <InlineMath math="x^4 + 1" /> が、既約であることを確かめます。</p>

            <ContentBox type="example" title="Example 5.2-3 (x^4 + 1 の既約性)">
                <p><InlineMath math="f = x^4 + 1" /> に、<InlineMath math="p = 3" /> を使う。Corollary 5.2-1 で、<InlineMath math="B = 1 + 1 = 2" /> なので、2 次の因子の係数は、<InlineMath math="|c_1| \le \binom{2}{1} \cdot 2 = 4" />、<InlineMath math="|c_0| \le \binom{2}{2} \cdot 2^2 = 4" /> である。<InlineMath math="p^k = 9 > 2 \cdot 4" /> なので、<InlineMath math="k = 2" /> で十分である。Example 5.2-2 の持ち上げの対称剰余は、次のようになる。</p>
                <BlockMath math="x^2 + 4x - 1, \qquad x^2 - 4x - 1" />
                <p>要素数 1 の部分集合は、この 2 つで、割り算をすると、次のようになる。</p>
                <BlockMath math="x^4 + 1 = (x^2 + 4x - 1)(x^2 - 4x + 17) + (18 - 72x)" />
                <p>余り <InlineMath math="18 - 72x" /> は 0 でないので、<InlineMath math="x^2 + 4x - 1" /> は <InlineMath math="f" /> を割り切らない。もう 1 つも、<InlineMath math="x \mapsto -x" /> の対称性により、余りが <InlineMath math="18 + 72x" /> で、割り切らない。要素数 2 の部分集合は <InlineMath math="f" /> 自身なので、<InlineMath math="x^4 + 1" /> は <InlineMath math="\mathbb{Z}[x]" /> で既約である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の流れを、図に表します。</p>

            <Figure label="Figure 5.2-1" caption={<><InlineMath math="f = x^4 + 1" /> に対するツァッセンハウスのアルゴリズムの流れ。法 3 の因数分解、法 9 への持ち上げ、対称剰余、割り算による検査の順に進み、どの部分集合も割り切らないので既約と判定される（Example 5.2-3）。</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">このアルゴリズムの計算量についての注意を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (部分集合の探索とファン・フーイの方法)">
                <p>ツァッセンハウスのアルゴリズムは、持ち上げた因子の個数 <InlineMath math="r" /> に対して、最悪 <InlineMath math="2^r" /> 個の部分集合を試すので、指数時間です。法 <InlineMath math="p" /> で、多くの因子に分かれる多項式（たとえば、ウィルキンソン型の多項式）では、この探索が、実用上の障害になります。ファン・フーイの方法は、この部分集合の探索を、次の節の LLL アルゴリズムで、格子の短いベクトルの探索に置き換え、多項式時間にします。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整数係数の因数分解は、法 <InlineMath math="p" /> でも因数分解として残るが、逆は成り立たない。</li>
                    <li>因子の係数は、根の評価（コーシーの評価）から、具体的に押さえられる。</li>
                    <li>ヘンゼルの補題により、法 <InlineMath math="p" /> での互いに素な因数分解は、法 <InlineMath math="p^k" /> に一意に持ち上がる。</li>
                    <li>ツァッセンハウスのアルゴリズムは、持ち上げた因子の部分集合を、小さい順に試して、整数係数の真の因子を取り出す。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
