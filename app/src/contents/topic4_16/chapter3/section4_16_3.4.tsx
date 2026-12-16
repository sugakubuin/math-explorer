import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimesInArithmeticProgressions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="4n+1" /> の形の素数は無限にあるでしょうか。一般に、<InlineMath math="a" /> と <InlineMath math="m" /> が互いに素ならば、<InlineMath math="a, a+m, a+2m, \ldots" /> の中に素数は無限に現れるでしょうか。ディリクレはこの問題を肯定的に解きました。そのために導入した指標とL関数は、解析的整数論の基本的な道具になりました。この節では、この定理を完全に証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレ指標とL関数</h2>

            <p className="leading-relaxed">特定の剰余類の素数だけを取り出すための道具が、指標です。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (ディリクレ指標)">
                <p>群準同型 <InlineMath math="(\mathbb{Z}/m\mathbb{Z})^{\times} \to \mathbb{C}^{\times}" /> を使い、<InlineMath math="\gcd(n, m) = 1" /> の <InlineMath math="n" /> ではその値、他では <InlineMath math="0" /> と定めた関数 <InlineMath math="\chi" /> を、法 <InlineMath math="m" /> の<b>ディリクレ指標</b>（Dirichlet character）という。すべての値が <InlineMath math="1" /> の準同型から得られるものを<b>自明指標</b>といい、<InlineMath math="\chi_0" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (法4の指標)">
                <p>法 <InlineMath math="4" /> の指標は、<InlineMath math="\chi_0" /> と、<InlineMath math="n \equiv 1" /> で <InlineMath math="1" />、<InlineMath math="n \equiv 3" /> で <InlineMath math="-1" />、偶数で <InlineMath math="0" /> となる <InlineMath math="\chi_4" /> の2つである。</p>
            </ContentBox>

            <p className="leading-relaxed">指標は、剰余類を区別するのに十分なだけあります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (指標の直交関係)">
                <p>法 <InlineMath math="m" /> の指標は <InlineMath math="\phi(m)" /> 個ある。<InlineMath math="\gcd(a, m) = 1" /> のとき、次が成り立つ。</p>
                <BlockMath math="\frac{1}{\phi(m)} \sum_{\chi} \overline{\chi(a)} \, \chi(n) = \delta_{n, a}" />
                <p className="mt-2">ここで右辺は、<InlineMath math="n \equiv a \pmod m" /> のとき <InlineMath math="1" />、他では <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>乗法群は巡回群の直積である（3-9 環論 の Theorem 11.4-1）。巡回群の準同型は生成元の行き先の1の冪根で決まるので、指標の個数は群の位数に等しく、単位元でない元 <InlineMath math="u" /> には <InlineMath math="\psi(u) \neq 1" /> となる指標 <InlineMath math="\psi" /> がある。指標の全体に <InlineMath math="\psi" /> を掛けても全体は変わらないので、<InlineMath math="\displaystyle \sum \chi(u) = \psi(u) \sum \chi(u)" /> となり、和は <InlineMath math="0" /> である。<InlineMath math="u" /> を <InlineMath math="n a^{-1}" /> とすれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">直交関係は、指標の和をとると、指定した剰余類だけが残ることを述べています。そのため、ある剰余類の素数についての和は、指標ごとの和の一次結合に書き換えられます。指標ごとの和は積の性質をもつので、解析的に扱えます。そこで、指標を係数とする級数を導入します。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (L関数)">
                <p>指標 <InlineMath math="\chi" /> に対して、次の関数を<b>ディリクレのL関数</b>（Dirichlet L-function）という。</p>
                <BlockMath math="L(s, \chi) = \sum_{n=1}^{\infty} \frac{\chi(n)}{n^s}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (1での値)">
                <p><InlineMath math="L(1, \chi_4) = 1 - 1/3 + 1/5 - 1/7 + \cdots = \pi/4" /> である。<InlineMath math="0" /> でない。</p>
            </ContentBox>

            <p className="leading-relaxed">L関数も、ゼータ関数と同じ性質をもちます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (L関数の性質)">
                <p>(1) <InlineMath math="\mathrm{Re}\, s > 1" /> で、次が成り立つ。</p>
                <BlockMath math="L(s, \chi) = \prod_p \frac{1}{1 - \chi(p) p^{-s}}" />
                <p className="mt-2">(2) <InlineMath math="\chi \neq \chi_0" /> ならば、級数は <InlineMath math="\mathrm{Re}\, s > 0" /> で収束し、正則である。</p>
                <p className="mt-2">(3) 次が成り立つ。</p>
                <BlockMath math="L(s, \chi_0) = \zeta(s) \prod_{p \mid m} (1 - p^{-s})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\chi" /> は完全に乗法的だから、ゼータ関数の場合と同じである。</p>
                <p className="mt-2">(2) Proposition 3.4-1 により、連続する <InlineMath math="m" /> 個の値の和は <InlineMath math="0" /> なので、部分和 <InlineMath math="S(n)" /> は有界である。部分和を使って</p>
                <BlockMath math="\sum_n \frac{\chi(n)}{n^s} = \sum_n S(n) \left( n^{-s} - (n+1)^{-s} \right)" />
                <p className="mt-2">と変形すると、右辺の項は <InlineMath math="C |s| n^{-\mathrm{Re}\, s - 1}" /> 以下だから、広義一様収束する。</p>
                <p className="mt-2">(3) (1) の積で、<InlineMath math="p \mid m" /> の因子が <InlineMath math="1" /> になることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、剰余類を取り出す道具と、その解析的な性質がそろいました。残る問題は、自明でない指標のL関数が1で零にならないかどうかです。もし零になると、対数が負の無限大へ向かい、自明指標の発散を打ち消してしまう可能性があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレの定理の証明</h2>

            <p className="leading-relaxed">定理の本質は、自明でない指標で <InlineMath math="L(1, \chi) \neq 0" /> となることにあります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (L関数の1での非零性)">
                <p><InlineMath math="\chi \neq \chi_0" /> ならば <InlineMath math="L(1, \chi) \neq 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s > 1" /> で <InlineMath math="\displaystyle Z(s) = \prod_{\chi} L(s, \chi)" /> とする。Proposition 3.4-1 から</p>
                <BlockMath math="\log Z(s) = \phi(m) \sum_{p^k \equiv 1} \frac{1}{k p^{ks}} \geq 0" />
                <p className="mt-2">なので <InlineMath math="Z(s) \geq 1" /> である。<InlineMath math="\chi \neq \overline{\chi}" /> で <InlineMath math="L(1,\chi) = 0" /> ならば <InlineMath math="L(1, \overline{\chi}) = 0" /> でもある。<InlineMath math="Z" /> の中の極は <InlineMath math="\chi_0" /> の1位の極だけで、零点は2つあるから、<InlineMath math="s \to 1" /> で <InlineMath math="Z(s) \to 0" /> となり矛盾する。</p>
                <p className="mt-2">次に <InlineMath math="\chi" /> が実数値で <InlineMath math="L(1, \chi) = 0" /> と仮定する。<InlineMath math="\displaystyle a_n = \sum_{d \mid n} \chi(d)" /> は乗法的で <InlineMath math="a_n \geq 0" />、<InlineMath math="n" /> が平方数なら <InlineMath math="a_n \geq 1" /> である。<InlineMath math="\displaystyle F(x) = \sum_{n \leq x} a_n / \sqrt{n}" /> とすると、平方数の項から <InlineMath math="F(x) \geq (\log x)/2" /> である。</p>
                <p className="mt-2">一方 <InlineMath math="y = \sqrt{x}" /> とし、<InlineMath math="\displaystyle F(x) = \sum_{dk \leq x} \chi(d)/\sqrt{dk}" /> を <InlineMath math="d \leq y" /> と <InlineMath math="d > y" /> に分ける。定数 <InlineMath math="c" /> により <InlineMath math="\displaystyle \sum_{k \leq u} k^{-1/2} = 2\sqrt{u} + c + O(u^{-1/2})" /> である。また部分和の有界性から、<InlineMath math="\displaystyle \sum_{y < d \leq z} \chi(d)/\sqrt{d} = O(y^{-1/2})" /> である。これらを使うと</p>
                <BlockMath math="F(x) = 2 \sqrt{x} \sum_{d \leq y} \frac{\chi(d)}{d} + O(1)" />
                <p className="mt-2">となる。和は <InlineMath math="L(1,\chi) + O(1/y)" /> だから、<InlineMath math="F(x) = 2 \sqrt{x} L(1,\chi) + O(1)" /> である。<InlineMath math="L(1,\chi) = 0" /> なら <InlineMath math="F" /> は有界で、下からの評価に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">自明でない指標の場合には、級数が、もとのゼータ関数の収束域よりも広い範囲で収束します。これは、指標の値が打ち消し合うためです。1の近くで有限の値をとることが、後の議論で決定的になります。</p>

            <ContentBox type="example" title="Example 3.4-3 (実指標の係数)">
                <p><InlineMath math="\chi_4" /> では <InlineMath math="a_1 = 1" />、<InlineMath math="a_2 = 1" />、<InlineMath math="a_3 = 0" />、<InlineMath math="a_4 = 1" />、<InlineMath math="a_5 = 2" /> である。<InlineMath math="4 a_n" /> は、<InlineMath math="n" /> を2つの平方数の和に表す方法の個数になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、定理の証明の準備がそろいました。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (ディリクレの算術級数定理)">
                <p><InlineMath math="\gcd(a, m) = 1" /> ならば、<InlineMath math="p \equiv a \pmod m" /> を満たす素数は無限にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s > 1" /> で、Proposition 3.4-1 から</p>
                <BlockMath math="\sum_{p \equiv a} \frac{1}{p^s} = \frac{1}{\phi(m)} \sum_{\chi} \overline{\chi(a)} \sum_p \frac{\chi(p)}{p^s}" />
                <p className="mt-2">である。<InlineMath math="L(s,\chi)" /> の対数 <InlineMath math="\displaystyle \sum_p \sum_k \chi(p^k)/(k p^{ks})" /> と <InlineMath math="\displaystyle \sum_p \chi(p) p^{-s}" /> の差は有界である。<InlineMath math="\chi \neq \chi_0" /> では、<InlineMath math="L(s,\chi)" /> は <InlineMath math="s \to 1" /> で <InlineMath math="0" /> でない値 <InlineMath math="L(1,\chi)" /> に収束するので、この対数は有界にとどまる。一方 <InlineMath math="\chi_0" /> の項は、<InlineMath math="\zeta(s) \to \infty" /> より発散する。よって左辺は <InlineMath math="s \to 1 + 0" /> で無限大になり、和の項は無限個ある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実指標の場合の議論は、解析接続を使わず、約数和の非負性と部分和の評価だけで行いました。非負の係数をもつ級数が小さくなりすぎることはない、という考え方です。その係数を具体的に書き出してみます。</p>

            <ContentBox type="example" title="Example 3.4-4 (法4の素数)">
                <p><InlineMath math="100" /> 以下では、<InlineMath math="p \equiv 1 \pmod 4" /> の素数は <InlineMath math="5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97" /> の11個、<InlineMath math="p \equiv 3" /> の素数は13個である。定理は、どちらも無限に続くことを保証する。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の証明を振り返ると、素数の無限性は、ある級数が発散することとして示されました。オイラーが素数の逆数の和の発散を示した方法を、指標で剰余類に分けたものだと言えます。分けたあとも各剰余類の和が発散するのは、自明でない指標の寄与が有界だからです。</p>

            <ContentBox type="remark" title="素数の偏り">
                <p>素数定理の算術級数版により、<InlineMath math="p \equiv 1" /> と <InlineMath math="p \equiv 3 \pmod 4" /> の素数は、極限では同じ割合になります。ところが実際に数えると、<InlineMath math="3" /> の方が多いことがほとんどです。この現象はチェビシェフの偏りと呼ばれ、L関数の零点の性質と関係しています。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、素数の分布について、初等的な評価から複素解析を使う定理まで進みました。素数は個々には不規則でも、大きな範囲や剰余類ごとに見ると、均等に分布しています。次の章では、個々の大きな数が素数かどうかを判定する方法を考えます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ディリクレ指標の直交関係で、特定の剰余類を取り出せる。</li>
                    <li>自明でない指標では <InlineMath math="L(1,\chi) \neq 0" /> である（Theorem 3.4-1）。</li>
                    <li>互いに素な剰余類には、素数が無限にある（Theorem 3.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
