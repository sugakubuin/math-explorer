import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuadraticResidues() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1次の合同方程式は解けるようになりました。次は2次方程式 <InlineMath math="x^2 \equiv a \pmod{p}" /> です。本節では、解があるかどうかを表す記号を導入し、計算の基本となる性質を調べます。以下、<InlineMath math="p" /> は奇素数とし、<InlineMath math="P = (p-1)/2" /> とおきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平方剰余とオイラーの規準</h2>
            <p className="leading-relaxed">整数の世界では、<InlineMath math="2" /> や <InlineMath math="3" /> は平方数ではありません。ところが法 <InlineMath math="7" /> では <InlineMath math="3^2 = 9 \equiv 2" /> なので、<InlineMath math="2" /> は「平方数」として振る舞います。そこで、法 <InlineMath math="p" /> で「平方数になる数」と「ならない数」を区別し、その区別を <InlineMath math="\pm 1" /> の値で表す記号を用意します。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (平方剰余とルジャンドル記号)">
                <p><InlineMath math="p" /> で割れない <InlineMath math="a" /> に対し、<InlineMath math="x^2 \equiv a \pmod{p}" /> が解をもつとき <InlineMath math="a" /> を <InlineMath math="p" /> の<b>平方剰余（quadratic residue）</b>、もたないとき<b>平方非剰余（quadratic non-residue）</b>という。<b>ルジャンドル記号（Legendre symbol）</b> <InlineMath math="\left( \dfrac{a}{p} \right)" /> を、平方剰余なら <InlineMath math="1" />、非剰余なら <InlineMath math="-1" />、<InlineMath math="p \mid a" /> なら <InlineMath math="0" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (11の平方剰余)">
                <p><InlineMath math="1^2, \ldots, 5^2" /> を <InlineMath math="11" /> で割った余りは <InlineMath math="1, 4, 9, 5, 3" /> である。<InlineMath math="(11 - x)^2 \equiv x^2" /> なので、平方剰余は <InlineMath math="1, 3, 4, 5, 9" /> の5個で、非剰余は <InlineMath math="2, 6, 7, 8, 10" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">Example 7.2-1 では、<InlineMath math="1" /> から <InlineMath math="10" /> のうち平方剰余が5個、非剰余が5個でした。一般に、<InlineMath math="x" /> と <InlineMath math="p - x" /> の2乗は等しいので、平方剰余は <InlineMath math="1^2, 2^2, \ldots, P^2" /> の余りで尽くされ、高々 <InlineMath math="P" /> 個です。実際、平方剰余と非剰余はちょうど半分ずつあります。このことは、べき乗を使った次の判定法から分かります。この判定法は、2次方程式が解けるかどうかを、<InlineMath math="a^P" /> を計算するだけで判定できるという点でも便利です。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (オイラーの規準)">
                <p>任意の整数 <InlineMath math="a" /> について次が成り立つ。</p>
                <BlockMath math="\left( \frac{a}{p} \right) \equiv a^{P} \pmod{p}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \mid a" /> なら両辺は <InlineMath math="0" /> である。以下 <InlineMath math="p \nmid a" /> とする。原始根 <InlineMath math="g" /> をとり <InlineMath math="a \equiv g^k" /> と書く（Theorem 7.1-1）。<InlineMath math="x = g^j" /> とおくと、<InlineMath math="x^2 \equiv a" /> は <InlineMath math="2j \equiv k \pmod{p-1}" /> となる。<InlineMath math="p - 1" /> は偶数なので、解があるのは <InlineMath math="k" /> が偶数のときに限る。</p>
                <p>一方 <InlineMath math="g^{P}" /> は、2乗すると <InlineMath math="1" /> で、位数の定義から <InlineMath math="1" /> ではないので、<InlineMath math="-1" /> である。よって <InlineMath math="a^{P} \equiv (g^{P})^k = (-1)^k" /> となる。2つを比べると主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">たとえば <InlineMath math="p = 11" />、<InlineMath math="a = 3" /> では <InlineMath math="P = 5" />、<InlineMath math="3^5 = 243 = 22 \cdot 11 + 1" /> なので <InlineMath math="3^5 \equiv 1" /> であり、Example 7.2-1 のとおり <InlineMath math="3" /> は平方剰余です。この規準から、記号の計算規則が従います。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (乗法性と第1補充法則)">
                <p>整数 <InlineMath math="a, b" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \left( \frac{ab}{p} \right) &= \left( \frac{a}{p} \right) \left( \frac{b}{p} \right), \\ \left( \frac{-1}{p} \right) &= (-1)^{P} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>オイラーの規準より両辺は法 <InlineMath math="p" /> で合同である。両辺の値は <InlineMath math="-1, 0, 1" /> のどれかで、<InlineMath math="p \geq 3" /> ではこれらは法 <InlineMath math="p" /> で相異なる。よって等号が成り立つ。第2式は <InlineMath math="a = -1" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第2式は、<InlineMath math="-1" /> が平方剰余になるのは <InlineMath math="p \equiv 1 \pmod{4}" /> のときに限る、ということです。</p>

            <ContentBox type="example" title="Example 7.2-2 (負の1の平方根)">
                <p><InlineMath math="p = 13" /> では <InlineMath math="13 \equiv 1 \pmod{4}" /> で、<InlineMath math="5^2 = 25 \equiv -1" /> である。<InlineMath math="p = 7" /> では <InlineMath math="x^2 \equiv -1" /> は解をもたない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの補題と第2補充法則</h2>
            <p className="leading-relaxed">乗法性により、<InlineMath math="a" /> を素因数分解すれば、ルジャンドル記号は素数 <InlineMath math="q" /> に対する <InlineMath math="\left( \frac{q}{p} \right)" /> の積に帰着します。<InlineMath math="-1" /> については第1補充法則で片付きました。残るのは <InlineMath math="q = 2" /> と奇素数 <InlineMath math="q" /> の場合です。<InlineMath math="2" /> が平方剰余かどうかを調べるには、オイラーの規準を直接使うよりも、ガウスによる次の判定法が便利です。</p>

            <ContentBox type="lemma" title="Lemma 7.2-1 (ガウスの補題)">
                <p><InlineMath math="p \nmid a" /> とする。<InlineMath math="a, 2a, \ldots, Pa" /> を <InlineMath math="p" /> で割った余りのうち、<InlineMath math="p/2" /> より大きいものの個数を <InlineMath math="\nu" /> とすると、次が成り立つ。</p>
                <BlockMath math="\left( \frac{a}{p} \right) = (-1)^{\nu}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="k = 1, \ldots, P" /> について、<InlineMath math="ka \equiv \varepsilon_k r_k" />（<InlineMath math="\varepsilon_k = \pm 1" />、<InlineMath math="1 \leq r_k \leq P" />）と書く。<InlineMath math="\varepsilon_k = -1" /> となるのが、余りが <InlineMath math="p/2" /> より大きい場合で、その個数が <InlineMath math="\nu" /> である。</p>
                <p><InlineMath math="r_k = r_l" /> ならば <InlineMath math="ka \equiv \pm la" /> より <InlineMath math="k \equiv \pm l" /> となり、<InlineMath math="k = l" /> である。よって <InlineMath math="r_1, \ldots, r_P" /> は <InlineMath math="1, \ldots, P" /> の並べ替えである。<InlineMath math="ka" /> をすべて掛けると、次を得る。</p>
                <BlockMath math="a^{P}\, P! \equiv (-1)^{\nu}\, P! \pmod{p}" />
                <p><InlineMath math="P!" /> は <InlineMath math="p" /> と互いに素なので約せて、<InlineMath math="a^P \equiv (-1)^{\nu}" /> となる。オイラーの規準から結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ガウスの補題は、べき乗の計算を「半分より大きい余りの個数を数える」という作業に置き換えます。たとえば <InlineMath math="p = 7" />、<InlineMath math="a = 2" /> では <InlineMath math="2, 4, 6" /> のうち <InlineMath math="7/2" /> より大きいのは <InlineMath math="4, 6" /> の2個なので、<InlineMath math="\left( \frac{2}{7} \right) = 1" /> です（実際 <InlineMath math="3^2 \equiv 2" />）。この補題を <InlineMath math="a = 2" /> に使うと、次が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (第2補充法則)">
                <p>次が成り立つ。</p>
                <BlockMath math="\left( \frac{2}{p} \right) = (-1)^{(p^2 - 1)/8}" />
                <p>すなわち、<InlineMath math="2" /> は <InlineMath math="p \equiv \pm 1 \pmod{8}" /> のとき平方剰余、<InlineMath math="p \equiv \pm 3 \pmod{8}" /> のとき非剰余である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="2, 4, \ldots, 2P" /> はすべて <InlineMath math="p" /> より小さいので、余りはそのままである。<InlineMath math="2k > p/2" /> となる <InlineMath math="k \leq P" /> の個数は <InlineMath math="\nu = P - \lfloor p/4 \rfloor" /> である。<InlineMath math="p = 8m + 1, 8m + 3, 8m + 5, 8m + 7" /> に対し、<InlineMath math="\nu" /> はそれぞれ <InlineMath math="2m" />、<InlineMath math="2m + 1" />、<InlineMath math="2m + 1" />、<InlineMath math="2m + 2" /> である。偶奇は <InlineMath math="(p^2 - 1)/8" /> の偶奇と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="17 \equiv 1 \pmod{8}" /> なので <InlineMath math="2" /> は <InlineMath math="17" /> の平方剰余で、実際 <InlineMath math="6^2 = 36 \equiv 2" /> です。</p>

            <ContentBox type="remark" title="平方剰余の偏り">
                <p>平方剰余は半分ですが、その並び方は不規則に見えます。<InlineMath math="a" /> を固定して <InlineMath math="p" /> を動かすと、<InlineMath math="a" /> が平方剰余になる素数には、法 <InlineMath math="4|a|" /> の剰余で決まる規則があります。この不思議な規則を説明するのが、次節の相互法則です。平方剰余は、素数判定や暗号の方式にも使われます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ルジャンドル記号は、<InlineMath math="x^2 \equiv a" /> の解の有無を表す。</li>
                    <li>オイラーの規準により、記号は <InlineMath math="a^{(p-1)/2}" /> と合同である。</li>
                    <li>記号は乗法的で、<InlineMath math="-1" /> と <InlineMath math="2" /> の値は <InlineMath math="p" /> の剰余で決まる。</li>
                    <li>ガウスの補題は、余りの分布から記号を計算する方法である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
