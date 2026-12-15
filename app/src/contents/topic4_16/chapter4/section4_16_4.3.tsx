import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4168 } from '../figures/Figures';

export default function FactoringAlgorithms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素数かどうかの判定は効率的にできることが分かりました。ところが、合成数と分かっても、その因数を見つけることは、まったく別の問題です。素因数分解には、多項式時間の古典的な方法は知られていません。この節では、基本的な方法から順に、その工夫と限界を見ていきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">試し割りと平方の差</h2>

            <p className="leading-relaxed">最も素朴な方法は、小さい数から順に割ってみることです。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (試し割り)">
                <p>合成数 <InlineMath math="n" /> は <InlineMath math="\sqrt{n}" /> 以下の素因数をもつ。よって <InlineMath math="\sqrt{n}" /> 回以下の割り算で素因数が見つかる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = ab" />（<InlineMath math="1 < a \leq b" />）とすると <InlineMath math="a^2 \leq n" /> である。<InlineMath math="a" /> の素因数は <InlineMath math="\sqrt{n}" /> 以下で、<InlineMath math="n" /> を割る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">割り算の回数は、数の大きさの平方根に比例します。桁数で言えば指数的に増えるので、数十桁を超えると現実的でなくなります。それでも、小さい因数を最初に取り除く手段としては有効です。</p>

            <ContentBox type="example" title="Example 4.3-1 (小さい因数)">
                <p><InlineMath math="n = 8051" /> では、<InlineMath math="\sqrt{n} < 90" /> だから、<InlineMath math="89" /> 以下の素数 <InlineMath math="24" /> 個で割れば足りる。<InlineMath math="83" /> で割り切れて <InlineMath math="8051 = 83 \cdot 97" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの因数が近いときは、平方の差で表す方法が有効です。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (平方の合同)">
                <p><InlineMath math="n" /> を合成数とし、<InlineMath math="x^2 \equiv y^2 \pmod n" /> かつ <InlineMath math="x \not\equiv \pm y" /> とする。このとき <InlineMath math="\gcd(x - y, n)" /> は <InlineMath math="n" /> の非自明な約数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> は <InlineMath math="(x-y)(x+y)" /> を割る。<InlineMath math="\gcd(x-y, n) = 1" /> ならば <InlineMath math="n \mid x + y" /> となり、<InlineMath math="\gcd(x-y,n) = n" /> ならば <InlineMath math="x \equiv y" /> となる。どちらも仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平方の差という見方は、割り算とはまったく異なる方向の探索を与えます。2つの平方が法nで等しければ、差か和のどちらかに、nの因数の一部が必ず含まれます。条件を満たす組の見つけ方が、方法の違いになります。</p>

            <ContentBox type="example" title="Example 4.3-2 (平方の差と合同の組み合わせ)">
                <p><InlineMath math="8051 = 90^2 - 7^2 = 83 \cdot 97" /> である。また <InlineMath math="n = 1649" /> では <InlineMath math="41^2 \equiv 32" />、<InlineMath math="43^2 \equiv 200" /> で、積 <InlineMath math="32 \cdot 200 = 80^2" /> である。<InlineMath math="41 \cdot 43 \equiv 114" /> より <InlineMath math="\gcd(114 - 80, 1649) = 17" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">2番目の例の考え方は、現代の篩法の基礎です。小さい素因数だけをもつ数をたくさん集め、掛け合わせて平方数を作ります。</p>

            <p className="leading-relaxed">平方の差の方法は、因数の近さや、小さい素因数だけをもつ数の見つけやすさに頼っていました。まったく別の発想として、剰余の列の偶然の一致を利用する方法があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポラードのrho法と数体篩法</h2>

            <p className="leading-relaxed"><InlineMath math="n" /> の小さい素因数を速く見つける方法が、ポラードの rho 法です。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (rho法)">
                <p><InlineMath math="f(x) = x^2 + 1" /> とし、<InlineMath math="x_0" /> から <InlineMath math="x_{i+1} = f(x_i) \bmod n" /> で列を作る。<InlineMath math="\gcd(x_{2i} - x_i, n)" /> を順に計算し、<InlineMath math="1" /> でも <InlineMath math="n" /> でもない値を因数とする方法を<b>ポラードのrho法</b>（Pollard's rho method）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (8051の分解)">
                <p><InlineMath math="x_0 = 2" /> から始めると、列は <InlineMath math="2, 5, 26, 677, 7474, 2839, 871" /> である。<InlineMath math="i = 3" /> で <InlineMath math="x_6 - x_3 = 194" />、<InlineMath math="\gcd(194, 8051) = 97" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>法 <InlineMath math="97" /> で見た反復列。<InlineMath math="2" /> から始まり、<InlineMath math="5" />、<InlineMath math="26" />、<InlineMath math="95" /> の周期に入る形がギリシャ文字の <InlineMath math="\rho" /> に似ている。</>}>
                <Fig4168 />
            </Figure>

            <p className="leading-relaxed">この方法が速いのは、<InlineMath math="n" /> の素因数 <InlineMath math="p" /> を法とすると、列が少ない回数で繰り返すからです。</p>

            <ContentBox type="proposition" title="Proposition 4.3-3 (周期の検出)">
                <p>有限集合上の写像の反復列 <InlineMath math="x_{i+1} = f(x_i)" /> には、<InlineMath math="x_{2k} = x_k" /> となる <InlineMath math="k \geq 1" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限だから、ある <InlineMath math="\mu \geq 0" /> と <InlineMath math="\lambda \geq 1" /> があって、<InlineMath math="i \geq \mu" /> で <InlineMath math="x_{i+\lambda} = x_i" /> である。<InlineMath math="k" /> を <InlineMath math="\lambda" /> の倍数で <InlineMath math="\mu" /> 以上にとると、<InlineMath math="x_{2k} = x_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">列そのものは法nで計算しますが、実際に意味をもつのは、素因数を法とする値の一致です。素因数は分からないので、差と法nの最大公約数を計算して、一致が起きたことを検出します。なぜ一致が必ず起こるのかを確かめます。</p>

            <ContentBox type="example" title="Example 4.3-4 (法97の周期)">
                <p>法 <InlineMath math="97" /> では列は <InlineMath math="2, 5, 26, 95, 5, \ldots" /> で、<InlineMath math="\mu = 1" />、<InlineMath math="\lambda = 3" /> である。<InlineMath math="k = 3" /> で <InlineMath math="x_6 \equiv x_3" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">繰り返しがいつ起こるかは、列が無作為だと考えると、次の定理で見積もれます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (誕生日のパラドックス)">
                <p><InlineMath math="p" /> 個の元から独立に一様に <InlineMath math="k" /> 回選ぶとき、すべて異なる確率は次の値以下である。</p>
                <BlockMath math="\exp \left( - \frac{k (k-1)}{2p} \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>確率は <InlineMath math="\displaystyle \prod_{i=0}^{k-1} \left( 1 - \frac{i}{p} \right)" /> である。<InlineMath math="1 - u \leq e^{-u}" /> だから、指数の和は <InlineMath math="\displaystyle - \sum_{i < k} i/p" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">周期に入ることは有限性から保証されますが、問題はその速さです。値の並びが無作為であると考えると、一致までの回数は、値の個数の平方根の程度になります。身近な例で、この意外な早さを確かめます。</p>

            <ContentBox type="example" title="Example 4.3-5 (23人の誕生日)">
                <p><InlineMath math="p = 365" />、<InlineMath math="k = 23" /> では、上界は <InlineMath math="e^{-253/365} \approx 0.50" /> である。実際の確率は約 <InlineMath math="0.493" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">したがって、<InlineMath math="\sqrt{p}" /> 程度の回数で衝突が期待できます。最小の素因数は <InlineMath math="\sqrt{n}" /> 以下なので、手間は <InlineMath math="n^{1/4}" /> 程度と見積もれます。ただし、反復列が無作為にふるまうことは仮定であり、証明されてはいません。</p>

            <ContentBox type="remark" title="数体篩法">
                <p>大きな数に対して現在最も速いのは、一般数体篩法です。適当な代数体で小さい素因数だけをもつ元を集め、平方の合同を作ります。計算量はおよそ <InlineMath math="\exp (c (\log n)^{1/3} (\log \log n)^{2/3})" /> で、指数時間より速いものの、多項式時間ではありません。</p>
            </ContentBox>

            <p className="leading-relaxed">素因数分解の方法は、数の性質に応じて使い分けます。小さい因数には試し割りやrho法、近い2因数には平方の差、大きな一般の数には篩法が適しています。この難しさを利用するのが、次の節の暗号です。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>試し割りは <InlineMath math="\sqrt{n}" /> 回、rho法は経験的に <InlineMath math="n^{1/4}" /> 回程度の手間である。</li>
                    <li><InlineMath math="x^2 \equiv y^2" /> で <InlineMath math="x \not\equiv \pm y" /> の組から因数が得られる。</li>
                    <li>大きな数の素因数分解に、古典計算機の多項式時間の方法は知られていない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
