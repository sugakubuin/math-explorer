import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4166 } from '../figures/Figures';

export default function PrimeCountingFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素数は無限にあります。では、ある大きさまでの素数は、どのくらいの割合で現れるのでしょうか。素数は不規則に並んでいるように見えますが、全体を大きく眺めると、驚くほど規則的な密度をもっています。この章では、まず初等的な方法で大まかな評価を得て、次第に精密にし、最後には素数定理を証明します。</p>

            <p className="leading-relaxed">この節では、素数の個数を数える関数を導入し、素朴な議論でどこまで分かるかを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数計数関数と初等的な下界</h2>

            <p className="leading-relaxed">素数の分布は、次の関数の増え方を調べる問題になります。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (素数計数関数)">
                <p>実数 <InlineMath math="x" /> に対し、<InlineMath math="x" /> 以下の素数の個数を <InlineMath math="\pi(x)" /> と書き、<b>素数計数関数</b>（prime-counting function）という。以下、<InlineMath math="p" /> は素数を動く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (小さい値)">
                <p><InlineMath math="\pi(10) = 4" />、<InlineMath math="\pi(100) = 25" />、<InlineMath math="\pi(1000) = 168" /> である。<InlineMath math="x" /> が10倍になるごとに、素数の割合は <InlineMath math="0.4" />、<InlineMath math="0.25" />、<InlineMath math="0.168" /> と下がっていく。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>階段状のグラフが素数計数関数 <InlineMath math="\pi(x)" />、曲線は <InlineMath math="x / \log x" /> である。<InlineMath math="200" /> までの範囲を描いた。</>}>
                <Fig4166 />
            </Figure>

            <p className="leading-relaxed">素数が無限にあることより、少し強い主張は、簡単な数え上げで得られます。整数を平方の部分と平方因子をもたない部分に分けます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (対数による下界)">
                <p>正の整数 <InlineMath math="N" /> に対して、次が成り立つ。</p>
                <BlockMath math="\pi(N) \geq \frac{\log N}{2 \log 2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> 以下の正の整数は <InlineMath math="n = m^2 s" />（<InlineMath math="s" /> は平方因子をもたない）と書ける。<InlineMath math="m" /> は <InlineMath math="\sqrt{N}" /> 以下であり、<InlineMath math="s" /> は <InlineMath math="N" /> 以下の相異なる素数の積だから、<InlineMath math="s" /> の候補は高々 <InlineMath math="2^{\pi(N)}" /> 個である。よって <InlineMath math="N \leq \sqrt{N} \cdot 2^{\pi(N)}" /> である。対数をとれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この下界は、実際の個数よりずっと小さい値しか与えません。<InlineMath math="N = 10^6" /> では約 <InlineMath math="10" /> ですが、実際の素数は <InlineMath math="78498" /> 個あります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素数の逆数の和とオイラー積</h2>

            <p className="leading-relaxed">オイラーは、素数の逆数の和が発散することを示しました。素数が、平方数よりもずっと密に存在することを意味します。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (素数の逆数の和の発散)">
                <p><InlineMath math="x \geq 2" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{p \leq x} \frac{1}{p} \geq \log \log x - 1" />
                <p className="mt-2">特に、素数の逆数の和は発散する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素因数分解の一意性により、<InlineMath math="x" /> 以下の素数にわたる積を展開すると、<InlineMath math="x" /> 以下のすべての整数の逆数が現れる。よって</p>
                <BlockMath math="\prod_{p \leq x} \left( 1 - \frac{1}{p} \right)^{-1} \geq \sum_{n \leq x} \frac{1}{n} \geq \log x" />
                <p className="mt-2">である。<InlineMath math="0 \leq u \leq 1/2" /> では <InlineMath math="-\log (1-u) \leq u + u^2" /> だから、左辺の対数は <InlineMath math="\displaystyle \sum_{p \leq x} \frac{1}{p} + \sum_{p \leq x} \frac{1}{p^2}" /> 以下である。第2の和は <InlineMath math="1" /> 未満なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">発散は非常にゆっくりですが、この定理は素数の密度の下からの情報を与えます。実際の和と比べてみます。</p>

            <ContentBox type="example" title="Example 3.1-2 (部分和の大きさ)">
                <p><InlineMath math="x = 100" /> までの素数の逆数の和は約 <InlineMath math="1.80" /> である。定理の下界 <InlineMath math="\log \log 100 - 1" /> は約 <InlineMath math="0.53" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">逆数の和の発散は、密度が <InlineMath math="0" /> であることの証明にも使えます。一見、反対の向きの情報に見えますが、小さい素数の倍数を除いていくと、残る割合がいくらでも小さくなるのです。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (素数の密度は0)">
                <p><InlineMath math="x \to \infty" /> のとき <InlineMath math="\pi(x)/x \to 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p_1, \ldots, p_k" /> を最初の <InlineMath math="k" /> 個の素数とし、<InlineMath math="m = p_1 \cdots p_k" /> とする。他の素数は <InlineMath math="m" /> と互いに素である。<InlineMath math="m" /> と互いに素な数は、長さ <InlineMath math="m" /> の区間ごとに <InlineMath math="\phi(m)" /> 個だから</p>
                <BlockMath math="\pi(x) \leq k + \phi(m) \left( \frac{x}{m} + 1 \right)" />
                <p className="mt-2">である。<InlineMath math="\displaystyle \frac{\phi(m)}{m} = \prod_{i \leq k} \left( 1 - \frac{1}{p_i} \right) \leq \exp \left( - \sum_{i \leq k} \frac{1}{p_i} \right)" /> は、Theorem 3.1-1 により <InlineMath math="k \to \infty" /> で <InlineMath math="0" /> に収束する。よって主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題の証明では、ある数の倍数を除くという、篩（ふるい）の考え方を使いました。除く素数を増やすほど、残る割合は小さくなります。具体的に3個の素数で実行すると、次のようになります。</p>

            <ContentBox type="example" title="Example 3.1-3 (30を使った評価)">
                <p><InlineMath math="k = 3" />、<InlineMath math="m = 30" /> では <InlineMath math="\phi(30) = 8" /> だから <InlineMath math="\pi(x) \leq 3 + 8 (x/30 + 1)" /> である。大きな <InlineMath math="x" /> では、素数の割合は約 <InlineMath math="0.27" /> 以下になる。</p>
            </ContentBox>

            <p className="leading-relaxed">素数の割合が <InlineMath math="0" /> に近づくことは分かりましたが、その速さはまだ分かりません。次の節で、正しい大きさの程度を決めます。</p>

            <ContentBox type="remark" title="素数の密度の直感">
                <p>ガウスは少年時代に素数表を調べ、<InlineMath math="x" /> の近くの素数の密度がおよそ <InlineMath math="1/\log x" /> であることを予想しました。これは、大きさ <InlineMath math="x" /> の整数を無作為に選ぶと、素数である確率が約 <InlineMath math="1/\log x" /> であるという直感を与えます。100桁の数では、約230個に1個が素数です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の道具は、素因数分解の一意性と数え上げだけでした。それでも、素数が平方数より多く、整数全体に比べれば少ないことが分かりました。残る問題は、その間のどこに位置するのかという点です。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素数の個数は <InlineMath math="\log N / (2 \log 2)" /> 以上である。</li>
                    <li>素数の逆数の和は発散する（Theorem 3.1-1）。</li>
                    <li>素数の割合 <InlineMath math="\pi(x)/x" /> は <InlineMath math="0" /> に収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
