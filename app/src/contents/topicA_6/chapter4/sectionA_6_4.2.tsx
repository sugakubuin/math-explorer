import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GeneratorPolynomial() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、巡回符号は、剰余環 <InlineMath math="R_n = \mathbb{F}_q[x]/(x^n - 1)" /> のイデアルであることを示しました。多項式環 <InlineMath math="\mathbb{F}_q[x]" /> は、すべてのイデアルが 1 つの元で生成される単項イデアル整域でした。その商環 <InlineMath math="R_n" /> のイデアルも、同様に 1 つの多項式で生成されます。この多項式を、生成多項式とよびます。</p>

            <p className="leading-relaxed">この節では、巡回符号が、符号に属する最小次数のモニックな多項式（生成多項式）で決まり、その生成多項式は <InlineMath math="x^n - 1" /> の約数であることを示します。これにより、長さ <InlineMath math="n" /> の巡回符号の分類が、<InlineMath math="x^n - 1" /> の因数分解に帰着されます。さらに、生成多項式から、生成行列と、最小距離の上界が得られることを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成多項式</h2>

            <p className="leading-relaxed">零でない巡回符号の符号語を、多項式として見たとき、次数が最小のモニックな（最高次の係数が 1 の）多項式に注目します。他の符号語は、すべてその倍数になる、という性質が、除法の原理から従います。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (生成多項式の存在と一意性)">
                <p><InlineMath math="C" /> を、零でない長さ <InlineMath math="n" /> の巡回符号とする。<InlineMath math="C" /> の符号語のうち、次数が最小のモニックな多項式 <InlineMath math="g(x)" /> がただ 1 つ存在し、次を満たす。</p>
                <p>(1) <InlineMath math="C = \{ m(x) g(x) : \deg m < n - \deg g \}" /> である。</p>
                <p>(2) <InlineMath math="g(x)" /> は <InlineMath math="x^n - 1" /> を割り切る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> の零でない符号語の中で、次数が最小のものをとり、最高次の係数で割って、モニックにしたものを <InlineMath math="g" /> とする（<InlineMath math="C" /> はスカラー倍で閉じているので <InlineMath math="g \in C" />）。一意性：次数が最小のモニックな符号語 <InlineMath math="g, g'" /> が 2 つあれば、<InlineMath math="g - g' \in C" /> は、次数が <InlineMath math="g" /> より小さいので、最小性から <InlineMath math="g - g' = 0" /> である。</p>
                <p className="mt-2">(1) 任意の符号語 <InlineMath math="c" /> を、<InlineMath math="g" /> で割って <InlineMath math="c = m g + r" />（<InlineMath math="\deg r < \deg g" />）と書く。<InlineMath math="C" /> はイデアルなので <InlineMath math="m g \in C" /> であり、<InlineMath math="r = c - m g \in C" /> である。<InlineMath math="g" /> の最小性から <InlineMath math="r = 0" /> である。したがって <InlineMath math="c = m g" /> で、<InlineMath math="\deg c < n" /> から <InlineMath math="\deg m < n - \deg g" /> である。逆に、そのような <InlineMath math="m g" /> は <InlineMath math="C" /> の元である。</p>
                <p className="mt-2">(2) <InlineMath math="x^n - 1" /> を <InlineMath math="g" /> で割って <InlineMath math="x^n - 1 = q g + r" />（<InlineMath math="\deg r < \deg g" />）と書く。<InlineMath math="R_n" /> では <InlineMath math="x^n - 1 = 0" /> なので、<InlineMath math="r \equiv -q g \pmod{x^n - 1}" /> であり、これはイデアル <InlineMath math="C" /> の元である。<InlineMath math="\deg r < \deg g < n" /> なので、<InlineMath math="r" /> は <InlineMath math="C" /> の符号語で、最小性から <InlineMath math="r = 0" /> である。よって <InlineMath math="g \mid x^n - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理に現れた対象に、名前を付けます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (生成多項式)">
                <p>Theorem 4.2-1 の <InlineMath math="g(x)" /> を、巡回符号 <InlineMath math="C" /> の<b>生成多項式（generator polynomial）</b>という。零符号 <InlineMath math="\{0\}" /> の生成多項式は <InlineMath math="x^n - 1" /> と約束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (x^7 - 1 の因数分解と生成多項式)">
                <p><InlineMath math="\mathbb{F}_2" /> 上で、<InlineMath math="x^7 - 1" /> は次のように因数分解される（右辺を展開して確かめられる）。</p>
                <BlockMath math="x^7 - 1 = (x + 1)(x^3 + x + 1)(x^3 + x^2 + 1)" />
                <p><InlineMath math="g = x^3 + x + 1" /> を生成多項式とする符号の符号語は、<InlineMath math="g" /> の倍数で、たとえば <InlineMath math="g = 1 + x + x^3" /> 自身（語 <InlineMath math="1101000" />）、<InlineMath math="x g" />（<InlineMath math="0110100" />）、<InlineMath math="(1 + x) g = 1 + x^2 + x^3 + x^4" />（<InlineMath math="1011100" />）などがある。この符号は、Example 4.1-2 の <InlineMath math="[7, 4]" /> 符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">逆に、<InlineMath math="x^n - 1" /> の約数であれば、どの多項式も、ある巡回符号の生成多項式になります。これで、巡回符号が、すべて数え上げられます。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (巡回符号の分類)">
                <p><InlineMath math="x^n - 1" /> の、モニックな約数 <InlineMath math="g" /> のそれぞれに対して、<InlineMath math="g" /> を生成多項式とする巡回符号がちょうど 1 つ存在する。さらに、<InlineMath math="\gcd(n, q) = 1" /> のとき、<InlineMath math="x^n - 1" /> は重根をもたず、その既約因子を <InlineMath math="r" /> 個とすると、長さ <InlineMath math="n" /> の巡回符号は、全部で <InlineMath math="2^r" /> 個ある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \mid x^n - 1" /> とする。<InlineMath math="g" /> の倍数のなす部分集合 <InlineMath math="C_g = \{ m g \bmod (x^n - 1) \}" /> は、<InlineMath math="R_n" /> のイデアルで、<InlineMath math="g" /> を含む。<InlineMath math="g \mid x^n - 1" /> なので、<InlineMath math="C_g" /> の元は、<InlineMath math="g" /> の倍数のうち次数が <InlineMath math="n" /> 未満のもので、零でない元の次数は <InlineMath math="\deg g" /> 以上である。よって、<InlineMath math="C_g" /> の生成多項式は <InlineMath math="g" /> である。異なる <InlineMath math="g" /> は異なる符号を与えるので（生成多項式で符号が決まる）、対応は全単射である。</p>
                <p className="mt-2"><InlineMath math="\gcd(n, q) = 1" /> とする。<InlineMath math="n" /> は <InlineMath math="\mathbb{F}_q" /> で零でないので、<InlineMath math="x^n - 1" /> の形式的微分 <InlineMath math="n x^{n-1}" /> と <InlineMath math="x^n - 1" /> の共通因子は、定数以外にない（<InlineMath math="n x^{n-1}" /> の因子は <InlineMath math="x" /> の冪だが、<InlineMath math="x \nmid x^n - 1" />）。したがって <InlineMath math="x^n - 1" /> は重根をもたず、異なる既約因子 <InlineMath math="r" /> 個の積である。モニックな約数は、各既約因子を含めるか含めないかで決まるので、<InlineMath math="2^r" /> 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">長さ 7 の 2 元の場合に、巡回符号の個数を数えてみましょう。</p>

            <ContentBox type="example" title="Example 4.2-2 (n = 7 の巡回符号の個数)">
                <p><InlineMath math="n = 7" />、<InlineMath math="q = 2" /> では、<InlineMath math="\gcd(7, 2) = 1" /> で、Example 4.2-1 の因数分解から <InlineMath math="r = 3" /> である。巡回符号は <InlineMath math="2^3 = 8" /> 個で、次元は <InlineMath math="7 - \deg g" /> である。</p>
                <p className="mt-2">生成多項式が 1、<InlineMath math="x + 1" />、<InlineMath math="x^3 + x + 1" />、<InlineMath math="x^3 + x^2 + 1" />、<InlineMath math="(x + 1)(x^3 + x + 1)" />、<InlineMath math="(x + 1)(x^3 + x^2 + 1)" />、<InlineMath math="(x^3 + x + 1)(x^3 + x^2 + 1)" />、<InlineMath math="x^7 - 1" /> のとき、次元はそれぞれ 7、6、4、4、3、3、1、0 である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成行列</h2>

            <p className="leading-relaxed">生成多項式の次数から、符号の次元がわかります。符号語は <InlineMath math="m(x) g(x)" /> で、<InlineMath math="m" /> の次数が <InlineMath math="n - \deg g" /> 未満なので、<InlineMath math="m" /> の係数が情報の記号です。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (次元と基底)">
                <p>生成多項式 <InlineMath math="g" /> の次数を <InlineMath math="r" /> とすると、巡回符号 <InlineMath math="C" /> の次元は <InlineMath math="k = n - r" /> で、次の <InlineMath math="k" /> 個が基底になる。</p>
                <BlockMath math="g,\ x g,\ x^2 g,\ \ldots,\ x^{k-1} g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>これらの多項式は、次数が <InlineMath math="r, r + 1, \ldots, r + k - 1 = n - 1" /> で、互いに異なるので、一次独立である（次数の異なる多項式は一次独立）。Theorem 4.2-1 (1) より、符号語は <InlineMath math="m g" />（<InlineMath math="\deg m \le k - 1" />）で、<InlineMath math="\displaystyle m = \sum_{i<k} m_i x^i" /> なので、これらの一次結合 <InlineMath math="\sum m_i x^i g" /> である。したがって、これらは <InlineMath math="C" /> を生成し、基底をなす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この基底の係数を行として並べると、生成行列になります。<InlineMath math="g" /> の係数を、1 つずつずらしながら並べた形です。</p>

            <ContentBox type="example" title="Example 4.2-3 (g = 1 + x + x^3 の生成行列)">
                <p><InlineMath math="n = 7" />、<InlineMath math="g = 1 + x + x^3" /> の生成行列は、<InlineMath math="g, xg, x^2 g, x^3 g" /> の係数を並べた次の <InlineMath math="4 \times 7" /> 行列である。</p>
                <BlockMath math="G = \begin{pmatrix} 1 & 1 & 0 & 1 & 0 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 1 & 0 & 1 \end{pmatrix}" />
            </ContentBox>

            <p className="leading-relaxed">生成多項式 <InlineMath math="g" /> 自身が符号語なので、符号の最小距離は、<InlineMath math="g" /> の重みを超えません。これは、最小距離の簡単な上界です。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (最小距離の上界)">
                <p>巡回符号の最小距離 <InlineMath math="d" /> は、生成多項式 <InlineMath math="g" /> の、零でない係数の個数 <InlineMath math="\mathrm{wt}(g)" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> は、零でない符号語である。Theorem 2.1-1 により、最小距離は、零でない符号語の最小重みなので、<InlineMath math="d \le \mathrm{wt}(g)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この上界を、Example 4.2-3 の符号で確かめましょう。</p>

            <ContentBox type="example" title="Example 4.2-4 (g の重みと最小距離)">
                <p><InlineMath math="g = x^3 + x + 1" /> は、零でない係数が 3 個で、<InlineMath math="\mathrm{wt}(g) = 3" /> なので、<InlineMath math="d \le 3" /> である。この符号は、ハミング符号 <InlineMath math="[7, 4, 3]" /> と同じ重み分布（<InlineMath math="A_3 = 7" />）をもち、<InlineMath math="d = 3" /> で、上界が達成されている。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="最小距離は根で下から評価する">
                <p>Proposition 4.2-1 は上界で、最小距離そのものは、生成多項式から簡単には計算できません。この下界を与えるのが、§4.5 の根による特徴づけと、第 5 章の BCH 限界です。生成多項式の根が、連続した冪をたくさん含むほど、最小距離が大きくなる、という原理です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、巡回符号が生成多項式で決まり、<InlineMath math="x^n - 1" /> の約数と 1 対 1 に対応することを示し、生成行列を求めました。次の節では、検査行列を、<InlineMath math="x^n - 1" /> の、もう一方の因子である検査多項式から求めます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>零でない巡回符号は、最小次数のモニックな符号語である生成多項式 <InlineMath math="g" /> で決まり、<InlineMath math="g \mid x^n - 1" /> である（Theorem 4.2-1）。</li>
                    <li>巡回符号は、<InlineMath math="x^n - 1" /> のモニックな約数と 1 対 1 に対応する（Corollary 4.2-1）。</li>
                    <li>次元は <InlineMath math="n - \deg g" /> で、<InlineMath math="g, xg, \ldots" /> が基底になる（Theorem 4.2-2）。</li>
                    <li>最小距離は <InlineMath math="\mathrm{wt}(g)" /> 以下である（Proposition 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
