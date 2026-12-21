import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CheckPolynomial() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">生成多項式 <InlineMath math="g" /> は、<InlineMath math="x^n - 1" /> の約数でした。残りの因子 <InlineMath math="h = (x^n - 1)/g" /> には、符号語であるかどうかを調べる役割があります。符号語は <InlineMath math="g" /> の倍数で、<InlineMath math="g" /> と <InlineMath math="h" /> の積が <InlineMath math="x^n - 1" /> であることから、符号語に <InlineMath math="h" /> をかけると、<InlineMath math="x^n - 1" /> の倍数になって、<InlineMath math="R_n" /> で零になります。この性質を使って、符号を「検査多項式 <InlineMath math="h" /> との積が零になる語の全体」として特徴づけます。</p>

            <p className="leading-relaxed">この節では、検査多項式を定め、符号語の特徴づけを示します。次に、符号の次元が <InlineMath math="h" /> の次数に等しいこと、検査行列が <InlineMath math="h" /> の係数を並べて作れること、そして双対符号が、<InlineMath math="h" /> の逆多項式で生成される巡回符号になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">検査多項式</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (検査多項式)">
                <p>生成多項式 <InlineMath math="g" /> の巡回符号 <InlineMath math="C" /> に対して、</p>
                <BlockMath math="h(x) = \frac{x^n - 1}{g(x)}" />
                <p>を、<InlineMath math="C" /> の<b>検査多項式（check polynomial）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (g = x^3 + x + 1 の検査多項式)">
                <p><InlineMath math="n = 7" />、<InlineMath math="q = 2" />、<InlineMath math="g = x^3 + x + 1" /> のとき、Example 4.2-1 の因数分解から、次を得る。</p>
                <BlockMath math="h = (x + 1)(x^3 + x^2 + 1) = x^4 + x^2 + x + 1" />
                <p>実際、<InlineMath math="(x + 1)(x^3 + x^2 + 1) = x^4 + x^3 + x + x^3 + x^2 + 1 = x^4 + x^2 + x + 1" /> で、<InlineMath math="g h = x^7 - 1" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">符号語であるための条件を、検査多項式との積で書き直します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (検査多項式による特徴づけ)">
                <p>次数が <InlineMath math="n" /> 未満の多項式 <InlineMath math="c(x)" /> について、次の 2 条件は同値である。</p>
                <p>(1) <InlineMath math="c(x) \in C" /> である。</p>
                <p>(2) <InlineMath math="c(x)\, h(x) \equiv 0 \pmod{x^n - 1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：<InlineMath math="c = m g" /> と書けて、<InlineMath math="c h = m g h = m (x^n - 1) \equiv 0" /> である。</p>
                <p className="mt-2">(2) ならば (1)：<InlineMath math="c h = u (x^n - 1)" /> となる多項式 <InlineMath math="u" /> がある。<InlineMath math="x^n - 1 = g h" /> なので、<InlineMath math="c h = u g h" /> である。<InlineMath math="h \ne 0" /> で、多項式環は整域だから、<InlineMath math="h" /> で割って <InlineMath math="c = u g" /> を得る。よって <InlineMath math="g \mid c" /> で、Theorem 4.2-1 (1) により <InlineMath math="c \in C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定を、<InlineMath math="[7, 4]" /> の符号で試してみましょう。</p>

            <ContentBox type="example" title="Example 4.3-2 (符号語の判定)">
                <p>Example 4.3-1 の符号で、<InlineMath math="c = 1 + x + x^3" /> は <InlineMath math="g" /> 自身で、<InlineMath math="c h = x^7 - 1 \equiv 0" /> なので、符号語である。</p>
                <p className="mt-2"><InlineMath math="c = 1 + x" /> は、<InlineMath math="c h = (1 + x)(x^4 + x^2 + x + 1) = 1 + x^3 + x^4 + x^5" /> で、これは <InlineMath math="x^7 - 1" /> の倍数でなく、<InlineMath math="R_7" /> で零でない。したがって符号語ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次元と検査行列</h2>

            <p className="leading-relaxed">検査多項式 <InlineMath math="h = h_0 + h_1 x + \cdots + h_k x^k" />（<InlineMath math="k = \deg h" />、<InlineMath math="h_k = 1" />）の係数を、逆順に並べて 1 つずつずらした行列を作ると、検査行列になります。<InlineMath math="c h" /> の係数が零である条件が、そのまま、行列の積の条件に書き直せるからです。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (次元と検査行列)">
                <p>巡回符号 <InlineMath math="C" /> の次元は <InlineMath math="k = \deg h = n - \deg g" /> である。次の <InlineMath math="(n - k) \times n" /> 行列 <InlineMath math="H" /> は、<InlineMath math="C" /> の検査行列である。</p>
                <BlockMath math="H = \begin{pmatrix} h_k & h_{k-1} & \cdots & h_0 & 0 & \cdots & 0 \\ 0 & h_k & \cdots & h_1 & h_0 & \cdots & 0 \\ & & \ddots & & & \ddots & \\ 0 & \cdots & 0 & h_k & \cdots & h_1 & h_0 \end{pmatrix}" />
                <p>さらに、双対符号 <InlineMath math="C^\perp" /> は、<InlineMath math="h" /> の逆多項式 <InlineMath math="h^*(x) = x^k h(1/x) = h_0 x^k + h_1 x^{k-1} + \cdots + h_k" /> を <InlineMath math="h_0" /> で割ってモニックにした多項式を、生成多項式とする巡回符号である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次元が <InlineMath math="n - \deg g = \deg h" /> であることは、Theorem 4.2-2 と <InlineMath math="\deg g + \deg h = n" /> による。</p>
                <p className="mt-2">符号語 <InlineMath math="c = (c_0, \ldots, c_{n-1})" /> に対し、積 <InlineMath math="c(x) h(x)" /> の <InlineMath math="x^j" /> の係数は、<InlineMath math="\displaystyle \sum_i c_i h_{j - i}" /> である（<InlineMath math="h_l = 0" />、<InlineMath math="l < 0" /> または <InlineMath math="l > k" />）。<InlineMath math="k \le j \le n - 1" /> について、この積の次数は <InlineMath math="n - 1 + k" /> 以下で、<InlineMath math="x^{n + j}" /> の項は現れないので、<InlineMath math="R_n" /> でも <InlineMath math="x^j" /> の係数は同じで、<InlineMath math="\displaystyle \sum_{i = j - k}^{j} c_i h_{j - i}" /> である。これは、<InlineMath math="c" /> と、<InlineMath math="H" /> の <InlineMath math="(j - k + 1)" /> 番目の行（位置 <InlineMath math="j - k, \ldots, j" /> に <InlineMath math="h_k, \ldots, h_0" /> が並ぶ行）の内積である。したがって、Theorem 4.3-1 により、<InlineMath math="c \in C" /> ならば <InlineMath math="H c^T = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="H" /> は階段状の <InlineMath math="n - k" /> 個の行をもち、各行の最初の零でない成分の位置が異なる（<InlineMath math="h_k = 1" />）ので、階数は <InlineMath math="n - k" /> である。したがって <InlineMath math="\{x : H x^T = 0\}" /> の次元は <InlineMath math="k" /> で、<InlineMath math="C" /> を含み、次元が等しいので、一致する。よって <InlineMath math="H" /> は <InlineMath math="C" /> の検査行列である。</p>
                <p className="mt-2">双対符号は、Theorem 2.6-1 により <InlineMath math="H" /> の行で生成される。巡回シフトは内積を保つので、<InlineMath math="C^\perp" /> も巡回符号である。<InlineMath math="H" /> の第 1 行は多項式 <InlineMath math="h^*(x)" /> に対応し、次数は <InlineMath math="k" />（<InlineMath math="h_k = 1" />）で、<InlineMath math="\dim C^\perp = n - k" /> の巡回符号の生成多項式の次数は <InlineMath math="n - (n - k) = k" /> である。<InlineMath math="h^*" /> は <InlineMath math="C^\perp" /> の次数 <InlineMath math="k" /> の符号語なので、モニックにしたものが生成多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 4.3-1 の符号で、検査行列と双対符号を求めてみましょう。</p>

            <ContentBox type="example" title="Example 4.3-3 ([7, 4] 符号の検査行列と双対符号)">
                <p><InlineMath math="h = 1 + x + x^2 + x^4" />、すなわち <InlineMath math="(h_0, h_1, h_2, h_3, h_4) = (1, 1, 1, 0, 1)" /> である。<InlineMath math="h" /> の係数を逆順に並べて <InlineMath math="(h_4, h_3, h_2, h_1, h_0) = (1, 0, 1, 1, 1)" /> とし、これを 1 つずつずらした 3 行をとる。</p>
                <BlockMath math="H = \begin{pmatrix} 1 & 0 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 1 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 & 1 & 1 & 1 \end{pmatrix}" />
                <p>たとえば符号語 <InlineMath math="g = 1101000" /> との内積は、第 1 行で <InlineMath math="1 + 1 = 0" />、第 2 行で <InlineMath math="1 + 1 = 0" />、第 3 行で <InlineMath math="0" /> で、すべて零である。</p>
                <p className="mt-2">双対符号は、<InlineMath math="h^* = 1 + x^2 + x^3 + x^4" />（語 <InlineMath math="1011100" />）で生成される <InlineMath math="[7, 3]" /> の巡回符号である。<InlineMath math="h^* = (x + 1)(x^3 + x + 1)" /> で、零でない 7 個の符号語の重みはすべて 4 であり、Proposition 2.6-1 のシンプレックス符号 <InlineMath math="[7, 3, 4]" /> の巡回形である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="検査多項式と生成多項式の双対性">
                <p>生成多項式 <InlineMath math="g" /> が <InlineMath math="C" /> を決めるのに対し、検査多項式 <InlineMath math="h" /> は、同じ <InlineMath math="C" /> を決めると同時に、逆多項式を通して、双対符号 <InlineMath math="C^\perp" /> を決めます。符号を作る側（生成）と、符号語を調べる側（検査）の、立場の入れ替わりが、<InlineMath math="x^n - 1 = g h" /> という 1 つの分解で表されます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、検査多項式で符号語を特徴づけ、検査行列と双対符号を求めました。次の節では、これらを使った系統的な符号化と、シンドロームを多項式の剰余で計算する復号を調べます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>検査多項式は <InlineMath math="h = (x^n - 1)/g" /> である（Definition 4.3-1）。</li>
                    <li><InlineMath math="c \in C" /> は、<InlineMath math="c h \equiv 0 \pmod{x^n - 1}" /> と同値である（Theorem 4.3-1）。</li>
                    <li>次元は <InlineMath math="\deg h" /> で、検査行列は <InlineMath math="h" /> の係数を逆順にずらして並べたものである（Theorem 4.3-2）。</li>
                    <li>双対符号は、<InlineMath math="h" /> の逆多項式で生成される巡回符号である（Theorem 4.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
