import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41613 } from '../figures/Figures';

export default function LiouvilleTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">無理数は、有理数でどれほど精密に近似できるでしょうか。連分数の理論によれば、どの無理数にも、誤差が分母の2乗の逆数より小さい近似が無限にあります。ところが、代数的な無理数には、それ以上の精度に限界があります。リウヴィルはこの限界を使って、超越数が存在することを、初めて具体的な数で示しました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リウヴィルの定理</h2>

            <p className="leading-relaxed">整数を係数とする多項式の根を代数的数、そうでない複素数を超越数といいます。代数的数 <InlineMath math="\alpha" /> の最小多項式の次数を、<InlineMath math="\alpha" /> の次数といいます。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (リウヴィルの定理)">
                <p><InlineMath math="\alpha" /> を次数 <InlineMath math="d \geq 2" /> の実の代数的数とする。定数 <InlineMath math="c > 0" /> があって、すべての整数 <InlineMath math="p" /> と正の整数 <InlineMath math="q" /> に対して次が成り立つ。</p>
                <BlockMath math="\left| \alpha - \frac{p}{q} \right| > \frac{c}{q^d}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を <InlineMath math="\alpha" /> の最小多項式の整数係数の定数倍とする。<InlineMath math="\delta > 0" /> を、区間 <InlineMath math="[\alpha - \delta, \alpha + \delta]" /> の <InlineMath math="f" /> の根が <InlineMath math="\alpha" /> だけになるようにとり、区間上の <InlineMath math="|f'|" /> の上界を <InlineMath math="M" /> とする。<InlineMath math="|\alpha - p/q| \leq \delta" /> とする。<InlineMath math="f" /> は既約で次数が2以上だから有理数の根をもたず、<InlineMath math="q^d f(p/q)" /> は <InlineMath math="0" /> でない整数である。よって <InlineMath math="|f(p/q)| \geq q^{-d}" /> である。平均値の定理から</p>
                <BlockMath math="|f(p/q)| \leq M \left| \alpha - \frac{p}{q} \right|" />
                <p className="mt-2">となる。<InlineMath math="|\alpha - p/q| > \delta" /> の場合と合わせて、<InlineMath math="c" /> を <InlineMath math="\delta" /> と <InlineMath math="1/M" /> より小さくとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、近似が良すぎることはできないと述べています。具体的な数で、定数まで求めてみます。</p>

            <ContentBox type="example" title="Example 7.1-1 (2の平方根の下界)">
                <p><InlineMath math="\alpha = \sqrt{2}" />、<InlineMath math="|\alpha - p/q| \leq 1" /> とする。<InlineMath math="|p^2 - 2q^2| \geq 1" /> と <InlineMath math="|\sqrt{2} + p/q| < 4" /> から</p>
                <BlockMath math="\left| \sqrt{2} - \frac{p}{q} \right| > \frac{1}{4 q^2}" />
                <p className="mt-2">となる。分母の2乗より本質的に良い近似はできない。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="\sqrt{2}" /> を分母 <InlineMath math="q" /> の分数で近似したときの誤差を両対数で表した図。赤は連分数の近似分数、青の直線は下界 <InlineMath math="1/(4q^2)" /> で、どの点もこの直線より上にある。</>}>
                <Fig41613 />
            </Figure>

            <p className="leading-relaxed">2次の無理数では、指数 <InlineMath math="2" /> がちょうど限界であることが分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リウヴィル数</h2>

            <p className="leading-relaxed">定理の対偶を考えると、非常によく近似できる数は代数的でないと分かります。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (リウヴィル数)">
                <p>実数 <InlineMath math="\alpha" /> が、すべての正の整数 <InlineMath math="n" /> に対して、<InlineMath math="q \geq 2" /> で次を満たす有理数 <InlineMath math="p/q" /> をもつとき、<b>リウヴィル数</b>（Liouville number）という。</p>
                <BlockMath math="0 < \left| \alpha - \frac{p}{q} \right| < \frac{1}{q^n}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (リウヴィルの定数)">
                <BlockMath math="\alpha = \sum_{k=1}^{\infty} 10^{-k!} = 0.110001000000\ldots" />
                <p>は、<InlineMath math="1" /> が現れる位置が急速に離れていく小数である。この数がリウヴィル数であることを次に確かめる。</p>
            </ContentBox>

            <p className="leading-relaxed">この数は、途中で打ち切った有限小数が、とてもよい近似になっています。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (定数がリウヴィル数であること)">
                <p><InlineMath math="\displaystyle \alpha = \sum_{k=1}^{\infty} 10^{-k!}" /> はリウヴィル数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> までの部分和を <InlineMath math="p/q" />（<InlineMath math="q = 10^{n!}" />）とする。残りは正で</p>
                <BlockMath math="\alpha - \frac{p}{q} \leq 2 \cdot 10^{-(n+1)!}" />
                <p className="mt-2">である。<InlineMath math="(n+1)! = n \cdot n! + n!" /> だから、右辺は <InlineMath math="q^{-n} = 10^{-n \cdot n!}" /> より小さい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">打ち切った値が良い近似になる理由は、次に <InlineMath math="1" /> が現れる位置が、直前の位置よりはるかに後ろにあることです。小数点以下で <InlineMath math="0" /> が長く続くほど、打ち切りの誤差は小さくなります。具体的な桁数で、どれくらい良い近似かを確かめます。</p>

            <ContentBox type="example" title="Example 7.1-3 (打ち切りの精度)">
                <p><InlineMath math="n = 2" /> では <InlineMath math="p/q = 11/100" /> で、誤差は約 <InlineMath math="10^{-6}" /> である。<InlineMath math="q^{-2} = 10^{-4}" /> より小さい。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理で、この数が超越数であることが結論されます。</p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (リウヴィル数の超越性)">
                <p>リウヴィル数は超越数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha = a/b" /> が有理数なら、<InlineMath math="p/q \neq \alpha" /> に対して <InlineMath math="|\alpha - p/q| \geq 1/(bq)" /> である。<InlineMath math="2^{n-1} > b" /> となる <InlineMath math="n" /> では <InlineMath math="1/(bq) > q^{-n}" /> だから、条件に反する。よって <InlineMath math="\alpha" /> は無理数である。</p>
                <p className="mt-2"><InlineMath math="\alpha" /> が次数 <InlineMath math="d \geq 2" /> の代数的数なら、Theorem 7.1-1 から <InlineMath math="c/q^d < q^{-n}" /> となり、<InlineMath math="q^{n-d} < 1/c" /> である。<InlineMath math="q \geq 2" /> だから、大きい <InlineMath math="n" /> では成り立たない。よって <InlineMath math="\alpha" /> は超越数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、まず有理数の可能性を除き、次に代数的無理数の可能性を、下界との矛盾で除きました。条件に現れる指数がいくらでも大きくとれることが、次数が何であっても矛盾が出る理由です。同じ構成から、たくさんの超越数が得られます。</p>

            <ContentBox type="example" title="Example 7.1-4 (超越数の個数)">
                <p><InlineMath math="\displaystyle \sum_k a_k 10^{-k!}" />（<InlineMath math="a_k" /> は <InlineMath math="1" /> か <InlineMath math="2" />）も、同じ議論でリウヴィル数である。このような数は非可算個ある。</p>
            </ContentBox>

            <p className="leading-relaxed">超越数は、例外ではなく、実数のほとんどを占めます。代数的数が可算個しかないからです。それでも、特定の数が超越数であることを示すのは難しく、次の節以降でその方法を調べます。</p>

            <ContentBox type="remark" title="カントールの存在証明">
                <p>カントールは、代数的数が可算で、実数が非可算であることから、超越数の存在を示しました。この方法は存在を示すだけで、具体的な数を与えません。リウヴィルの構成は、それより約30年早く、具体例を与えたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">リウヴィル数は超越数の中でも特別な数で、実数直線上の測度は <InlineMath math="0" /> です。ほとんどすべての実数は、指数 <InlineMath math="2" /> をわずかでも超える精度の近似を有限個しかもちません。自然に現れる定数がリウヴィル数でないことは多く、それらの超越性には別の方法が必要です。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>次数 <InlineMath math="d" /> の代数的数は、<InlineMath math="c/q^d" /> より良くは近似できない（Theorem 7.1-1）。</li>
                    <li>すべての冪より良く近似できる数がリウヴィル数である。</li>
                    <li>リウヴィル数は超越数で、<InlineMath math="\displaystyle \sum 10^{-k!}" /> はその例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
