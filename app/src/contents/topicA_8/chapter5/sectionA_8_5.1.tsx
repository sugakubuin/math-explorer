import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function FactorizationOverFiniteFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有理数や整数の係数の多項式の因数分解は、一見、とても難しい問題に見えます。しかし、素数 <InlineMath math="p" /> を法とした、有限体 <InlineMath math="\mathbb{F}_p" /> 上の多項式なら、係数の取り方が有限通りなので、因数分解を効率よく行う、系統的な方法があります。この方法は、次の節で、整数係数の因数分解の土台として使われます。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="\mathbb{F}_p" /> 上の多項式の因数分解を、3 つの段階に分けて行います。まず平方因子を取り除き、次に、既約因子を次数ごとに分け、最後に、同じ次数の既約因子を互いに分離します。最後の段階には、ベルレカンプ法と、乱数を使うカントール＝ツァッセンハウス法の 2 つがあります。以下、<InlineMath math="p" /> は素数、多項式は monic（最高次の係数が 1）とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">既約因子の次数による分離</h2>

            <p className="leading-relaxed">多項式 <InlineMath math="f = \sum a_k x^k" /> の形式微分 <InlineMath math="f' = \sum k a_k x^{k-1}" /> は、平方因子（<InlineMath math="h^2" /> で割り切れる因子 <InlineMath math="h" />）を見つける道具になります。標数が <InlineMath math="p" /> の場合は、<InlineMath math="f' = 0" /> となる多項式が、<InlineMath math="f" /> が定数でなくても存在するので、その扱いが必要です。ここでは、<InlineMath math="\mathbb{F}_p" /> の元 <InlineMath math="a" /> について <InlineMath math="a^p = a" /> が成り立つこと（フェルマーの小定理）と、<InlineMath math="(a + b)^p = a^p + b^p" /> が成り立つこと（フロベニウス写像）を使います。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (平方因子の判定)">
                <p><InlineMath math="f \in \mathbb{F}_p[x]" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="f' = 0" /> ならば、ある <InlineMath math="g \in \mathbb{F}_p[x]" /> で <InlineMath math="f = g^p" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> が平方因子を持たないことと、<InlineMath math="\gcd(f, f') = 1" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f' = \sum k a_k x^{k-1} = 0" /> は、<InlineMath math="p \nmid k" /> なら <InlineMath math="a_k = 0" /> ということである。したがって <InlineMath math="\displaystyle f = \sum_j a_{pj} x^{pj}" /> で、<InlineMath math="\displaystyle g = \sum_j a_{pj} x^j" /> とおくと、<InlineMath math="a^p = a" /> とフロベニウス写像の性質により、<InlineMath math="\displaystyle g^p = \sum_j a_{pj}^p x^{pj} = f" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> が、定数でない <InlineMath math="h" /> について <InlineMath math="f = h^2 q" /> と書けるとする。<InlineMath math="f' = 2 h h' q + h^2 q'" /> は <InlineMath math="h" /> で割り切れ、<InlineMath math="h \mid \gcd(f, f')" /> となる。逆に、<InlineMath math="f" /> が平方因子を持たないとし、既約な <InlineMath math="h" /> が <InlineMath math="\gcd(f, f')" /> を割ると仮定する。<InlineMath math="f = hq" /> と書くと、<InlineMath math="h \nmid q" /> で、<InlineMath math="f' = h' q + h q'" /> が <InlineMath math="h" /> で割り切れるので、<InlineMath math="h \mid h' q" /> となる。<InlineMath math="h" /> は既約で、<InlineMath math="h \nmid q" /> なので、<InlineMath math="h \mid h'" /> である。<InlineMath math="\deg h' < \deg h" /> から <InlineMath math="h' = 0" /> で、(1) により <InlineMath math="h = k^p" /> となり、<InlineMath math="h" /> が既約であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な多項式で、平方因子を見つけてみます。</p>

            <ContentBox type="example" title="Example 5.1-1 (平方因子の検出)">
                <p><InlineMath math="\mathbb{F}_3" /> 上で、<InlineMath math="f = (x^2 + 1)(x + 1)^3 = x^5 + x^3 + x^2 + 1" /> とする（<InlineMath math="(x + 1)^3 = x^3 + 1" /> による）。形式微分は <InlineMath math="f' = 5x^4 + 3x^2 + 2x = 2x^4 + 2x = 2x(x^3 + 1)" /> で、<InlineMath math="\gcd(f, f')" /> は、<InlineMath math="x^3 + 1 = (x + 1)^3" /> である（<InlineMath math="x^2 + 1" /> と <InlineMath math="x" /> は互いに素）。よって <InlineMath math="\gcd(f, f') \ne 1" /> で、<InlineMath math="f" /> に平方因子 <InlineMath math="x + 1" /> が見つかる。</p>
            </ContentBox>

            <p className="leading-relaxed">平方因子を取り除いたあとは、既約因子を次数ごとに分けます。その鍵になるのが、次の定理です。<InlineMath math="x^{p^d} - x" /> という、特別な多項式の既約因子が、次数で完全に決まります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (x^{p^d} − x の因数分解)">
                <p><InlineMath math="d \ge 1" /> に対し、<InlineMath math="\mathbb{F}_p[x]" /> の多項式 <InlineMath math="x^{p^d} - x" /> は、次数が <InlineMath math="d" /> の約数であるすべての monic 既約多項式の積に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N = x^{p^d} - x" /> とおく。<InlineMath math="N' = p^d x^{p^d - 1} - 1 = -1" /> なので、<InlineMath math="\gcd(N, N') = 1" /> で、Proposition 5.1-1 により <InlineMath math="N" /> は平方因子を持たない。したがって、monic 既約多項式 <InlineMath math="h" />（次数 <InlineMath math="e" />）が <InlineMath math="N" /> を割ることと、<InlineMath math="e \mid d" /> であることが同値であることを示せばよい。</p>
                <p className="mt-2"><InlineMath math="F = \mathbb{F}_p[x]/(h)" /> は <InlineMath math="p^e" /> 個の元を持つ体で、<InlineMath math="\alpha" /> を <InlineMath math="x" /> の類とする。<InlineMath math="h \mid N" /> は、<InlineMath math="\alpha^{p^d} = \alpha" /> と同値である。</p>
                <p className="mt-2">(<InlineMath math="e \mid d" /> ならば) <InlineMath math="F^\times" /> の位数は <InlineMath math="p^e - 1" /> なので、<InlineMath math="\beta \in F" /> について <InlineMath math="\beta^{p^e} = \beta" /> である。これを <InlineMath math="d/e" /> 回繰り返すと <InlineMath math="\beta^{p^d} = \beta" /> となり、特に <InlineMath math="\alpha^{p^d} = \alpha" /> である。</p>
                <p className="mt-2">(<InlineMath math="h \mid N" /> ならば) 写像 <InlineMath math="\beta \mapsto \beta^{p^d}" /> は <InlineMath math="F" /> の環準同型で、<InlineMath math="\mathbb{F}_p" /> の元と <InlineMath math="\alpha" /> を動かさない。<InlineMath math="F" /> の元は <InlineMath math="\alpha" /> の多項式なので、すべての <InlineMath math="\beta \in F" /> について <InlineMath math="\beta^{p^d} = \beta" /> である。乗法群 <InlineMath math="F^\times" /> は巡回群（3-9 環論 の Corollary 11.4-2）で、その生成元 <InlineMath math="\gamma" /> について <InlineMath math="\gamma^{p^d - 1} = 1" /> となり、<InlineMath math="p^e - 1 \mid p^d - 1" /> である。<InlineMath math="d = qe + r" />（<InlineMath math="0 \le r < e" />）と書くと、<InlineMath math="p^d - 1 = p^r (p^{qe} - 1) + (p^r - 1)" /> で、<InlineMath math="p^e - 1" /> は <InlineMath math="p^{qe} - 1" /> を割るので、<InlineMath math="p^e - 1 \mid p^r - 1" /> となる。<InlineMath math="0 \le p^r - 1 < p^e - 1" /> から <InlineMath math="p^r = 1" />、すなわち <InlineMath math="r = 0" /> で、<InlineMath math="e \mid d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 つの具体例で、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 5.1-2 (x^4 − x と x^8 − x の分解)">
                <p><InlineMath math="\mathbb{F}_2" /> 上で、<InlineMath math="x^4 - x = x^{2^2} - x" /> は、次数が 2 の約数（1 と 2）の既約多項式の積である。次数 1 の既約多項式は <InlineMath math="x, x + 1" />、次数 2 の既約多項式は <InlineMath math="x^2 + x + 1" /> だけなので、次のようになる。</p>
                <BlockMath math="x^4 + x = x (x + 1)(x^2 + x + 1)" />
                <p><InlineMath math="x^8 - x = x^{2^3} - x" /> は、次数が 3 の約数（1 と 3）の既約多項式の積で、次数 3 の既約多項式は <InlineMath math="x^3 + x + 1, x^3 + x^2 + 1" /> の 2 つなので、次のようになる。</p>
                <BlockMath math="x^8 + x = x (x + 1)(x^3 + x + 1)(x^3 + x^2 + 1)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数ごとの分離</h2>

            <p className="leading-relaxed">平方因子のない <InlineMath math="f" /> に対し、<InlineMath math="d = 1, 2, 3, \ldots" /> の順に、<InlineMath math="x^{p^d} - x" /> との最大公約数を取っていくと、次数が <InlineMath math="d" /> の既約因子の積が、次々に取り出せます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (distinct-degree 分解)">
                <p>平方因子を持たない monic な <InlineMath math="f \in \mathbb{F}_p[x]" /> に対し、<InlineMath math="f_0 = f" /> とし、<InlineMath math="d = 1, 2, \ldots" /> について、次のように定める。</p>
                <BlockMath math="h_d = \gcd\!\bigl( f_{d-1},\ x^{p^d} - x \bigr), \qquad f_d = \frac{f_{d-1}}{h_d}" />
                <p>このとき、<InlineMath math="h_d" /> は、<InlineMath math="f" /> の次数がちょうど <InlineMath math="d" /> の既約因子すべての積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d" /> に関する帰納法で、<InlineMath math="f_{d-1}" /> が、<InlineMath math="f" /> の次数が <InlineMath math="d" /> 以上の既約因子すべての積であることを示す。<InlineMath math="d = 1" /> では <InlineMath math="f_0 = f" /> で成り立つ。</p>
                <p className="mt-2"><InlineMath math="f_{d-1}" /> は平方因子を持たないので、Theorem 5.1-1 により、<InlineMath math="h_d = \gcd(f_{d-1}, x^{p^d} - x)" /> は、<InlineMath math="f_{d-1}" /> の既約因子のうち、次数が <InlineMath math="d" /> の約数であるものすべての積である。<InlineMath math="f_{d-1}" /> の既約因子の次数は <InlineMath math="d" /> 以上なので、<InlineMath math="d" /> の約数であることは、次数が <InlineMath math="d" /> に等しいことと同値である。したがって <InlineMath math="h_d" /> は、次数がちょうど <InlineMath math="d" /> の既約因子の積で、<InlineMath math="f_d = f_{d-1}/h_d" /> は、次数が <InlineMath math="d + 1" /> 以上の既約因子の積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、手順を追ってみます。</p>

            <ContentBox type="example" title="Example 5.1-3 (distinct-degree 分解の実行)">
                <p><InlineMath math="\mathbb{F}_2" /> 上の <InlineMath math="f = x^5 + x + 1" /> を考える。<InlineMath math="f' = x^4 + 1" /> で、<InlineMath math="f(0) = f(1) = 1" /> なので、<InlineMath math="f" /> は 1 次の因子を持たず、<InlineMath math="\gcd(f, f') = 1" /> で平方因子もない。</p>
                <p className="mt-2"><InlineMath math="d = 1" />：<InlineMath math="h_1 = \gcd(f, x^2 + x) = 1" /> で、次数 1 の因子はない。</p>
                <p className="mt-2"><InlineMath math="d = 2" />：<InlineMath math="h_2 = \gcd(f, x^4 + x) = x^2 + x + 1" /> で、<InlineMath math="f_2 = f / h_2 = x^3 + x^2 + 1" /> である。</p>
                <p className="mt-2"><InlineMath math="f_2" /> の次数は 3 で、次数 2 以下の既約因子を持たない（<InlineMath math="d = 1, 2" /> で取り出し済み）ので、<InlineMath math="f_2" /> は既約である。したがって <InlineMath math="f = (x^2 + x + 1)(x^3 + x^2 + 1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの 3 段階の流れを、この例の数値で、図に表します。</p>

            <Figure label="Figure 5.1-1" caption={<>有限体上の因数分解の 3 段階を、<InlineMath math="\mathbb{F}_2" /> 上の <InlineMath math="f = x^5 + x + 1" /> で追った流れ。平方因子はなく、次数 2 の因子 <InlineMath math="x^2 + x + 1" /> が取り出され、残りの 3 次式は既約なので、同じ次数の因子の分離は不要になる（Example 5.1-3）。</>}>
                <Fig5_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同じ次数の因子の分離</h2>

            <p className="leading-relaxed">次数が同じ既約因子が複数あるとき、それらを分けるには、別の道具が必要です。1 つ目は、<InlineMath math="h^p \equiv h \pmod{f}" /> を満たす多項式 <InlineMath math="h" /> の全体で、これは、<InlineMath math="f" /> の既約因子の個数と同じ次元の空間になります。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (ベルレカンプ部分環)">
                <p>平方因子を持たない monic な <InlineMath math="f \in \mathbb{F}_p[x]" />（次数 <InlineMath math="n" />）に対し、次の集合を<b>ベルレカンプ部分環（Berlekamp subalgebra）</b><InlineMath math="B_f" /> という。</p>
                <BlockMath math="B_f = \{ h \in \mathbb{F}_p[x] : \deg h < n,\ h^p \equiv h \pmod{f} \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (ベルレカンプ部分環の基底)">
                <p><InlineMath math="\mathbb{F}_2" /> 上で <InlineMath math="f = x^5 + x + 1" /> とする。<InlineMath math="\displaystyle h = \sum_{i=0}^{4} h_i x^i" /> の平方は、フロベニウス写像により <InlineMath math="h^2 = \sum h_i x^{2i}" /> である。<InlineMath math="x^{2i}" /> を <InlineMath math="f" /> で割った余りは、<InlineMath math="x^5 \equiv x + 1" /> から、次のようになる。</p>
                <BlockMath math="1,\quad x^2,\quad x^4,\quad x^6 \equiv x^2 + x,\quad x^8 \equiv x^4 + x^3" />
                <p>これらの係数を、<InlineMath math="(1, x, x^2, x^3, x^4)" /> の順に並べた行列を <InlineMath math="Q" /> とする（第 <InlineMath math="i" /> 行が <InlineMath math="x^{2i}" /> に対応する）。<InlineMath math="h \in B_f" /> は、係数ベクトル <InlineMath math="(h_0, \ldots, h_4)" /> が <InlineMath math="h (Q - I) = 0" /> を満たすことと同値である。</p>
                <BlockMath math="Q - I = \begin{pmatrix} 0&0&0&0&0 \\ 0&1&1&0&0 \\ 0&0&1&0&1 \\ 0&1&1&1&0 \\ 0&0&0&1&0 \end{pmatrix}" />
                <p><InlineMath math="\mathbb{F}_2" /> 上で、この連立方程式は、<InlineMath math="h_1 + h_3 = 0" />、<InlineMath math="h_1 + h_2 + h_3 = 0" />、<InlineMath math="h_3 + h_4 = 0" />、<InlineMath math="h_2 = 0" /> となり、<InlineMath math="h_2 = 0" />、<InlineMath math="h_1 = h_3 = h_4" /> で、<InlineMath math="h_0" /> は自由である。したがって、<InlineMath math="B_f" /> の基底は <InlineMath math="1" /> と <InlineMath math="x^4 + x^3 + x" /> で、次元は 2 である。</p>
            </ContentBox>

            <p className="leading-relaxed">次元 2 は、<InlineMath math="f" /> の既約因子の個数 2 と一致しています。これが一般に成り立つことを、中国剰余定理から示します。さらに、<InlineMath math="B_f" /> の元を使うと、<InlineMath math="f" /> を実際に分けられます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (ベルレカンプ法)">
                <p>平方因子を持たない monic な <InlineMath math="f \in \mathbb{F}_p[x]" /> の既約因子が <InlineMath math="r" /> 個であるとき、<InlineMath math="B_f" /> は <InlineMath math="\mathbb{F}_p" /> 上の <InlineMath math="r" /> 次元のベクトル空間である。また、任意の <InlineMath math="h \in B_f" /> について、次が成り立つ。</p>
                <BlockMath math="f = \prod_{s \in \mathbb{F}_p} \gcd(f,\ h - s)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = f_1 \cdots f_r" />（<InlineMath math="f_i" /> は相異なる monic 既約多項式）とする。中国剰余定理（3-9 環論 の Theorem 2.6-2）により、<InlineMath math="\mathbb{F}_p[x]/(f)" /> は、体 <InlineMath math="F_i = \mathbb{F}_p[x]/(f_i)" /> の直積 <InlineMath math="F_1 \times \cdots \times F_r" /> と環として同型で、<InlineMath math="h" /> の類は <InlineMath math="(h_1, \ldots, h_r)" /> に対応する。</p>
                <p className="mt-2"><InlineMath math="h^p \equiv h \pmod{f}" /> は、各 <InlineMath math="i" /> で <InlineMath math="h_i^p = h_i" /> が成り立つことと同値である。体 <InlineMath math="F_i" /> で、多項式 <InlineMath math="X^p - X" /> の根は高々 <InlineMath math="p" /> 個で、<InlineMath math="\mathbb{F}_p" /> の <InlineMath math="p" /> 個の元がすべて根なので、根の全体は <InlineMath math="\mathbb{F}_p" /> である。したがって <InlineMath math="B_f" /> は、<InlineMath math="\mathbb{F}_p^r" /> と同型で、次元は <InlineMath math="r" /> である。</p>
                <p className="mt-2">後半：<InlineMath math="h \in B_f" /> は <InlineMath math="(s_1, \ldots, s_r)" />（<InlineMath math="s_i \in \mathbb{F}_p" />）に対応する。<InlineMath math="f_i \mid h - s" /> は、<InlineMath math="s_i = s" /> と同値なので、<InlineMath math="\displaystyle \gcd(f, h - s) = \prod_{i : s_i = s} f_i" /> である。各 <InlineMath math="i" /> は、ちょうど 1 つの <InlineMath math="s" /> に対応するので、<InlineMath math="\displaystyle \prod_s \gcd(f, h - s) = f_1 \cdots f_r = f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、定数でない <InlineMath math="h \in B_f" /> を見つけることで、<InlineMath math="f" /> が分けられることを意味します。たとえば、Example 5.1-4 の <InlineMath math="h = x^4 + x^3 + x" /> に対し、<InlineMath math="\gcd(f, h) = x^3 + x^2 + 1" /> と <InlineMath math="\gcd(f, h + 1) = x^2 + x + 1" /> で、<InlineMath math="f" /> は 2 つの既約因子に分かれます。</p>

            <p className="leading-relaxed">次の方法は、行列を使わず、乱数を使います。体の元のうち、平方数が丁度半分であることを利用します。</p>

            <ContentBox type="theorem" title="Theorem 5.1-4 (カントール＝ツァッセンハウス法)">
                <p><InlineMath math="p" /> を奇素数、<InlineMath math="q = p^d" /> とする。<InlineMath math="f \in \mathbb{F}_p[x]" /> が、次数がすべて <InlineMath math="d" /> の、相異なる <InlineMath math="r \ge 2" /> 個の monic 既約多項式の積であるとする。次数が <InlineMath math="\deg f" /> 未満の多項式 <InlineMath math="a" /> を一様に選ぶとき、</p>
                <BlockMath math="\gcd\!\bigl( f,\ a^{(q-1)/2} - 1 \bigr)" />
                <p>が <InlineMath math="f" /> の自明でない因子（<InlineMath math="1" /> でも <InlineMath math="f" /> でもない）になる確率は、<InlineMath math="4/9" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = f_1 \cdots f_r" /> とし、<InlineMath math="F_i = \mathbb{F}_p[x]/(f_i)" /> は <InlineMath math="p^d = q" /> 個の元を持つ体である。中国剰余定理により、<InlineMath math="a" /> は <InlineMath math="(a_1, \ldots, a_r) \in F_1 \times \cdots \times F_r" /> に対応し、一様な <InlineMath math="a" /> は、各 <InlineMath math="a_i" /> が <InlineMath math="F_i" /> で独立に一様であることに対応する。</p>
                <p className="mt-2"><InlineMath math="F_i^\times" /> は位数 <InlineMath math="q - 1" /> の巡回群（3-9 環論 の Corollary 11.4-2）で、<InlineMath math="p" /> が奇数なので <InlineMath math="q - 1" /> は偶数である。生成元 <InlineMath math="\gamma" /> について、<InlineMath math="(\gamma^k)^{(q-1)/2}" /> は、<InlineMath math="k" /> が偶数なら 1、奇数なら <InlineMath math="-1" /> である（<InlineMath math="\gamma^{(q-1)/2} \ne 1" /> で、その平方が 1 なので <InlineMath math="-1" />）。したがって、<InlineMath math="a_i^{(q-1)/2} = 1" /> となる確率は <InlineMath math="(q - 1)/(2q)" />、それ以外（<InlineMath math="-1" /> または <InlineMath math="a_i = 0" />）となる確率は <InlineMath math="(q + 1)/(2q)" /> である。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \gcd(f, a^{(q-1)/2} - 1) = \prod_{i : a_i^{(q-1)/2} = 1} f_i" /> が自明になるのは、すべての <InlineMath math="i" /> で 1 になるとき（<InlineMath math="f" />）か、どれも 1 でないとき（<InlineMath math="1" />）である。自明でない確率は、</p>
                <BlockMath math="1 - \left( \frac{q-1}{2q} \right)^r - \left( \frac{q+1}{2q} \right)^r" />
                <p className="mt-2">である。2 つの底の和は 1 なので、<InlineMath math="r" /> が増えるとこの確率は減らず、<InlineMath math="r = 2" /> のとき最小で、その値は <InlineMath math="1 - \dfrac{(q-1)^2 + (q+1)^2}{4q^2} = \dfrac{q^2 - 1}{2q^2}" /> である。これは <InlineMath math="q" /> について増加し、<InlineMath math="q \ge 3" /> で <InlineMath math="8/18 = 4/9" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方法を、最小の場合に近い例で、手で実行してみます。</p>

            <ContentBox type="example" title="Example 5.1-5 (F_7 上の x^3 − 1 の分離)">
                <p><InlineMath math="\mathbb{F}_7" /> 上で、<InlineMath math="f = x^3 - 1 = (x - 1)(x - 2)(x - 4)" /> は、次数 1 の既約因子 3 つの積である（<InlineMath math="1, 2, 4" /> は 1 の 3 乗根）。<InlineMath math="d = 1" />、<InlineMath math="q = 7" /> で、<InlineMath math="a = x + c" /> に対し <InlineMath math="\gcd(f, (x + c)^3 - 1)" /> を求めると、次の表になる。</p>
                <BlockMath math="\begin{array}{c|ccccccc} c & 0 & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline \gcd & f & x-1 & x-2 & x-1 & x+3 & x+3 & x-2 \end{array}" />
                <p><InlineMath math="c = 0" /> では <InlineMath math="f" /> そのもので自明だが、<InlineMath math="c = 1, \ldots, 6" /> では自明でない因子が得られる。たとえば <InlineMath math="c = 1" /> では、<InlineMath math="(x + 1)^3 = 1" /> となる <InlineMath math="x" /> は、<InlineMath math="x + 1 \in \{1, 2, 4\}" /> から <InlineMath math="x \in \{0, 1, 3\}" /> で、<InlineMath math="f" /> の根との共通部分は <InlineMath math="x = 1" /> だけなので、<InlineMath math="x - 1" /> が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の方法についての補足を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (有限体への拡張と計算量)">
                <p>ここでは係数体を <InlineMath math="\mathbb{F}_p" /> としましたが、同じ議論は、<InlineMath math="q" /> 個の元を持つ有限体 <InlineMath math="\mathbb{F}_q" /> 上でも成り立ちます（<InlineMath math="x^{q^d} - x" /> を使います）。実装では、<InlineMath math="x^{p^d}" /> を <InlineMath math="f" /> で割った余りを、繰り返し 2 乗法で計算し、<InlineMath math="p^d" /> を直接は扱いません。このため、次数 <InlineMath math="n" /> の多項式に対し、期待計算量が <InlineMath math="n" /> と <InlineMath math="\log p" /> の多項式で押さえられます。ベルレカンプ法は、<InlineMath math="p" /> が小さいときに有利で、カントール＝ツァッセンハウス法は、<InlineMath math="p" /> が大きいときにも使えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{F}_p" /> 上では、<InlineMath math="f" /> が平方因子を持たないことは、<InlineMath math="\gcd(f, f') = 1" /> と同値である。</li>
                    <li><InlineMath math="x^{p^d} - x" /> は、次数が <InlineMath math="d" /> の約数であるすべての monic 既約多項式の積で、これを使って既約因子を次数ごとに分けられる。</li>
                    <li>ベルレカンプ部分環の次元は既約因子の個数で、その元で <InlineMath math="f" /> を分離できる。</li>
                    <li>カントール＝ツァッセンハウス法は、乱数による <InlineMath math="\gcd" /> で、確率 <InlineMath math="4/9" /> 以上で <InlineMath math="f" /> を分ける。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
