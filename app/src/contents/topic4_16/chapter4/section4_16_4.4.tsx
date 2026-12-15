import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FactoringAndRSA() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素因数分解の難しさは、欠点ではなく、利用できる性質です。掛け算は簡単で、逆の分解は難しいという非対称性が、公開鍵暗号を可能にします。この節では、代表的なRSA暗号を取り上げ、その秘密を知ることが分解とどの程度同じことなのかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">RSAと素因数分解</h2>

            <p className="leading-relaxed">RSA暗号では、相異なる大きな素数 <InlineMath math="p, q" /> の積 <InlineMath math="n = pq" /> と、指数 <InlineMath math="e" /> を公開します。秘密鍵 <InlineMath math="d" /> は <InlineMath math="ed \equiv 1 \pmod{\lambda(n)}" /> を満たす数です。暗号文 <InlineMath math="c = m^e" /> は、<InlineMath math="c^d = m" /> で復号されます。復号が正しいことは、整数論の基礎で学ぶオイラーの定理の応用です。</p>

            <p className="leading-relaxed">秘密鍵の計算には <InlineMath math="\phi(n)" /> か <InlineMath math="\lambda(n)" /> が必要です。<InlineMath math="\phi(n)" /> を知ることは、分解を知ることと同じです。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (オイラー関数と分解)">
                <p><InlineMath math="n = pq" />（<InlineMath math="p \neq q" /> は素数）について、<InlineMath math="n" /> と <InlineMath math="\phi(n)" /> が分かれば、<InlineMath math="p, q" /> は多項式時間で求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\phi(n) = (p-1)(q-1)" /> より <InlineMath math="p + q = n - \phi(n) + 1" /> である。<InlineMath math="p, q" /> は <InlineMath math="x^2 - (p+q) x + n = 0" /> の2根で、解の公式で求まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">オイラー関数の値は、素因数の和の情報をもっています。積と和が分かれば、2つの数は2次方程式の解として定まります。具体的な値で解いてみます。</p>

            <ContentBox type="example" title="Example 4.4-1 (3233の分解)">
                <p><InlineMath math="n = 3233" />、<InlineMath math="\phi(n) = 3120" /> なら <InlineMath math="p + q = 114" /> である。<InlineMath math="x^2 - 114 x + 3233 = 0" /> の判別式は <InlineMath math="114^2 - 4 \cdot 3233 = 64" /> で、根は <InlineMath math="61, 53" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">では、<InlineMath math="\phi(n)" /> を知らずに秘密鍵 <InlineMath math="d" /> だけが漏れたら、どうなるでしょうか。実はこの場合も分解できてしまいます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (秘密鍵からの素因数分解)">
                <p><InlineMath math="n = pq" /> と <InlineMath math="ed \equiv 1 \pmod{\lambda(n)}" /> を満たす <InlineMath math="e, d" /> が分かれば、無作為に選ぶ <InlineMath math="a" /> 1回あたり確率 <InlineMath math="1/2" /> 以上で <InlineMath math="n" /> を分解できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> が <InlineMath math="n" /> と互いに素でなければ、<InlineMath math="\gcd(a, n)" /> が因数である。以下 <InlineMath math="a" /> は単元とする。<InlineMath math="k = ed - 1 = 2^s t" />（<InlineMath math="t" /> は奇数）と書くと <InlineMath math="a^k = 1" /> である。列 <InlineMath math="a^t, a^{2t}, \ldots, a^{2^s t}" /> で初めて <InlineMath math="1" /> になる項の直前が <InlineMath math="-1" /> でなければ、それは <InlineMath math="1" /> の非自明な平方根 <InlineMath math="y" /> で、<InlineMath math="\gcd(y - 1, n)" /> が因数である。</p>
                <p className="mt-2">失敗するのは、<InlineMath math="a^t = 1" /> か、ある項が <InlineMath math="-1" /> のときである。<InlineMath math="b^{2^j t} = -1" /> となる <InlineMath math="b" /> がある最大の <InlineMath math="j < s" /> をとると、失敗する <InlineMath math="a" /> は <InlineMath math="B = \{ a \mid a^{2^j t} = \pm 1 \}" /> に属する。中国剰余定理で、法 <InlineMath math="p" /> では <InlineMath math="b" />、法 <InlineMath math="q" /> では <InlineMath math="1" /> となる元をとると、これは <InlineMath math="B" /> に属さない。<InlineMath math="B" /> は真の部分群だから、その大きさは <InlineMath math="\phi(n)/2" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の方法は、ミラー・ラビン判定法と同じ仕組みです。1の平方根が4個あることを利用して、そのうちの非自明なものを探しています。具体的な鍵で実行してみます。</p>

            <ContentBox type="example" title="Example 4.4-2 (3233の実行)">
                <p><InlineMath math="n = 3233" />、<InlineMath math="e = 17" />、<InlineMath math="d = 2753" /> では <InlineMath math="k = 46800 = 2^4 \cdot 2925" /> である。<InlineMath math="a = 3" /> の列は <InlineMath math="3^{2925} \equiv 2256" />、次が <InlineMath math="794" />、その次が <InlineMath math="1" /> である。<InlineMath math="\gcd(794 - 1, 3233) = 61" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">このため、複数の利用者が同じ <InlineMath math="n" /> を共有して、異なる鍵の組を配ることは危険です。自分の鍵の組から分解ができ、他人の秘密鍵も計算できるからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安全性の根拠と落とし穴</h2>

            <p className="leading-relaxed">RSAを破ることが素因数分解と同じ難しさかどうかは、分かっていません。分解できれば破れますが、分解せずに <InlineMath math="e" /> 乗根を求める方法がないとは証明されていないのです。また、素数の選び方が悪いと、分解は簡単になります。</p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (近い素数の危険)">
                <p><InlineMath math="n = pq" />（<InlineMath math="p, q" /> は奇素数）が <InlineMath math="(p - q)^2 < 8 \sqrt{n}" /> を満たすならば、<InlineMath math="x = \lceil \sqrt{n} \rceil" /> で <InlineMath math="x^2 - n" /> は平方数になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0 = (p+q)/2" /> は整数で、<InlineMath math="x_0^2 - n = ((p-q)/2)^2" /> である。</p>
                <BlockMath math="x_0 - \sqrt{n} = \frac{(p-q)^2}{4 (x_0 + \sqrt{n})} \leq \frac{(p-q)^2}{8 \sqrt{n}} < 1" />
                <p className="mt-2">だから <InlineMath math="x_0 = \lceil \sqrt{n} \rceil" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">鍵の生成では、2つの素数が適度に離れていることを確かめる必要があります。条件を満たしてしまう場合には、公開されている n だけから、ただちに分解できてしまうからです。</p>

            <ContentBox type="example" title="Example 4.4-3 (近い因数の例)">
                <p><InlineMath math="n = 8051" /> では <InlineMath math="\lceil \sqrt{n} \rceil = 90" /> で、<InlineMath math="90^2 - n = 49" /> である。直ちに <InlineMath math="(90 - 7)(90 + 7)" /> と分解できる。</p>
            </ContentBox>

            <p className="leading-relaxed">実際の暗号では、素数の生成法、指数の大きさ、平文の詰め方などに多くの注意が払われています。数学的に正しいことと、安全であることは、同じではありません。</p>

            <ContentBox type="remark" title="量子計算機">
                <p>ショアは1994年に、量子計算機を使えば素因数分解と離散対数が多項式時間で解けることを示しました。大規模な量子計算機が実現すると、RSAや楕円曲線暗号は破られます。そのため、格子の問題などに基づく耐量子暗号への移行が進められています。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、素数の判定は効率的にできる一方、分解は難しいと考えられていることを見ました。次の章では、離散対数の難しさを別の群で利用するために、楕円曲線を導入します。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\phi(n)" /> や秘密鍵を知ることは、<InlineMath math="n" /> の分解を知ることに実質的に等しい（Theorem 4.4-1）。</li>
                    <li>2つの素数が近いと、平方の差の方法ですぐに分解できる。</li>
                    <li>RSAの安全性は、素因数分解の困難さを必要とするが、同値かどうかは未解決である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
