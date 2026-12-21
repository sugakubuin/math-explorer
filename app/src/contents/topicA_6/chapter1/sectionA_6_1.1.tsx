import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function ChannelModelAndMotivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">電話、無線通信、ハードディスク、QR コードなど、情報を運ぶ仕組みには、必ず雑音が入ります。送った 0 が 1 に化けたり、記録した記号が読めなくなったりします。符号理論（coding theory）は、このような誤りがあっても、元の情報を正しく取り出せるように、情報をあらかじめ冗長な形に直して送る方法を調べる分野です。</p>

            <p className="leading-relaxed">この節では、情報を送る流れ（情報源、符号器、通信路、復号器、受信者）を数学の言葉で整理します。誤りのモデルとして、記号が独立に確率 <InlineMath math="p" /> で反転する 2 元対称通信路を定めます。そして、同じ記号を繰り返して送るという最も素朴な方法で、誤りが減る代わりに、情報を送る効率が下がることを確かめます。以下、有限体の知識（体論）は、第 2 章で線形符号を扱うときから使います。この節では、記号の集合は単なる有限集合として扱います。</p>

            <p className="leading-relaxed">全体の流れは、次の図のとおりです。情報源の出す情報 <InlineMath math="m" /> を、符号器が符号語 <InlineMath math="c" /> に直し、通信路で雑音が加わって受信語 <InlineMath math="y" /> になり、復号器が <InlineMath math="\hat{c}" /> を推定します。誤りを訂正できるのは、符号語の集合が、誤りで変わった語から元の語を決められるくらいに、離れて並んでいるときです。</p>

            <Figure label="Figure 1.1-1" caption={<>通信の流れ。符号器は情報 <InlineMath math="m" /> を符号語 <InlineMath math="c" /> に、復号器は受信語 <InlineMath math="y" /> を符号語の推定 <InlineMath math="\hat{c}" /> にする。</>}>
                <Fig1_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">符号化と 2 元対称通信路</h2>

            <p className="leading-relaxed">まず、符号そのものを定めます。記号の集合（アルファベット）を <InlineMath math="A" /> とし、長さ <InlineMath math="n" /> の語 <InlineMath math="A^n" /> の部分集合を符号とします。符号に入れる語だけを送ることで、受信側は、符号に入らない語を受け取ったときに、誤りがあったと気づくことができます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (符号)">
                <p>有限集合 <InlineMath math="A" />（<b>アルファベット</b>、<InlineMath math="|A| = q" />）の元を記号とよぶ。<InlineMath math="A^n" /> の空でない部分集合 <InlineMath math="C" /> を、長さ <InlineMath math="n" /> の<b>符号（code）</b>という。<InlineMath math="C" /> の元を<b>符号語（codeword）</b>、符号語の個数を <InlineMath math="M = |C|" /> と書く。<InlineMath math="q = 2" /> のとき<b>2 元符号</b>という。</p>
                <p>送りたい情報 <InlineMath math="m" /> の集合から <InlineMath math="C" /> への単射を<b>符号器（encoder）</b>、受信語から符号語を（あるいは情報を）推定する写像 <InlineMath math="A^n \to C" /> を<b>復号器（decoder）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (3 回繰り返し符号)">
                <p><InlineMath math="A = \{0, 1\}" />、<InlineMath math="n = 3" /> で、<InlineMath math="C = \{000, 111\}" /> とする。情報 <InlineMath math="0" /> を <InlineMath math="000" />、情報 <InlineMath math="1" /> を <InlineMath math="111" /> に符号化する。</p>
                <p className="mt-2">受信語が <InlineMath math="010" /> のとき、0 が 2 個、1 が 1 個なので、多数決で <InlineMath math="000" />（情報 <InlineMath math="0" />）と復号する。これは、真ん中の記号が 1 つだけ反転したと考える復号である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、誤りのモデルを決めます。通信路が、各記号を、独立に確率 <InlineMath math="p" /> で反転させるとします。この単純なモデルが、符号理論の出発点です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (2 元対称通信路)">
                <p>送った記号 <InlineMath math="x \in \{0, 1\}" /> を、各記号ごとに独立に、確率 <InlineMath math="p" /> で反転し、確率 <InlineMath math="1 - p" /> でそのまま受信者に渡す通信路を、<b>2 元対称通信路（binary symmetric channel）</b>といい、<InlineMath math="\mathrm{BSC}(p)" /> と書く。ここで <InlineMath math="0 < p < 1/2" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (BSC での受信語の確率)">
                <p><InlineMath math="p = 0.1" /> の <InlineMath math="\mathrm{BSC}(p)" /> に、<InlineMath math="000" /> を送ったとする。受信語が <InlineMath math="010" /> となるのは、真ん中の記号だけが反転したときなので、確率は次のとおりである。</p>
                <BlockMath math="p(1 - p)^2 = 0.1 \times 0.81 = 0.081" />
                <p>受け取りうる 8 つの語の確率は、反転した個数が <InlineMath math="i" /> 個の語が <InlineMath math="\binom{3}{i}" /> 個あり、各語の確率が <InlineMath math="p^i (1-p)^{3-i}" /> なので、次の表のとおりである。</p>
                <div className="overflow-x-auto my-2">
                    <table className="mx-auto border-collapse text-center">
                        <thead>
                            <tr>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">反転の個数</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">0</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">2</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">3</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">語 1 個の確率</th>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">0.729</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">0.081</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">0.009</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">0.001</td>
                            </tr>
                            <tr>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">語の個数</th>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">3</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">3</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">確率の和は <InlineMath math="0.729 + 3 \times 0.081 + 3 \times 0.009 + 0.001 = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この通信路で、3 回繰り返し符号が、実際にどれだけ誤りを減らすかを調べます。何も符号化せずに 1 記号を送ると、誤り確率は <InlineMath math="p" /> です。これと比べます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (3 回繰り返し符号の誤り確率)">
                <p><InlineMath math="\mathrm{BSC}(p)" /> で、3 回繰り返し符号を多数決で復号したときの、復号の誤り確率は次のとおりで、<InlineMath math="p" /> より小さい。</p>
                <BlockMath math="3p^2 (1 - p) + p^3" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多数決が誤るのは、3 個の記号のうち 2 個以上が反転したときである。ちょうど 2 個が反転する確率は <InlineMath math="3p^2(1-p)" />、3 個が反転する確率は <InlineMath math="p^3" /> なので、誤り確率は <InlineMath math="3p^2(1-p) + p^3 = 3p^2 - 2p^3" /> である。</p>
                <p className="mt-2">これを <InlineMath math="p" /> と比べると、次のようになる。</p>
                <BlockMath math="\begin{aligned} p - (3p^2 - 2p^3) &= p (1 - 3p + 2p^2) \\ &= p (1 - p)(1 - 2p) \end{aligned}" />
                <p><InlineMath math="0 < p < 1/2" /> のとき、これは正である。したがって、誤り確率は <InlineMath math="p" /> より小さい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な数で確かめてみましょう。誤り確率 0.1 の通信路は、10 回に 1 回は記号が化ける、かなり悪い通信路です。</p>

            <ContentBox type="example" title="Example 1.1-3 (p = 0.1 での誤り確率)">
                <p><InlineMath math="p = 0.1" /> のとき、Proposition 1.1-1 の誤り確率は次のとおりである。</p>
                <BlockMath math="3 \times 0.01 \times 0.9 + 0.001 = 0.028" />
                <p>符号化しない場合の <InlineMath math="0.1" /> と比べると、誤りは約 <InlineMath math="1/3.6" /> に減る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">符号化率と誤り確率のトレードオフ</h2>

            <p className="leading-relaxed">繰り返す回数を増やせば、誤りはもっと減ります。しかし、その分だけ、同じ情報を送るのに、たくさんの記号を使います。1 記号あたり、どれだけの情報を運べるかを表す量が、符号化率です。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (符号化率)">
                <p>アルファベットの大きさが <InlineMath math="q" />、長さ <InlineMath math="n" />、符号語の個数が <InlineMath math="M" /> の符号の<b>符号化率（rate）</b>を、次で定める。</p>
                <BlockMath math="R = \frac{\log_q M}{n}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (繰り返し符号と偶数重み符号の符号化率)">
                <p><InlineMath math="n" /> 回繰り返し符号は <InlineMath math="M = 2" /> なので、符号化率は <InlineMath math="1/n" /> である。3 回繰り返し符号では <InlineMath math="1/3" /> になる。</p>
                <p className="mt-2">長さ 8 で、1 の個数が偶数の語全体（<b>偶数重み符号</b>）は <InlineMath math="M = 2^7" /> なので、符号化率は <InlineMath math="7/8" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">繰り返す回数 <InlineMath math="n" /> を増やすと、誤り確率が、どのくらいの速さで小さくなるかを見積もります。ここでは、計算しやすい上界だけを示します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (繰り返し符号の誤り確率の上界)">
                <p><InlineMath math="n" /> を奇数とする。<InlineMath math="\mathrm{BSC}(p)" /> で <InlineMath math="n" /> 回繰り返し符号を多数決で復号したときの誤り確率は、次の値以下である。</p>
                <BlockMath math="\left( 4p(1-p) \right)^{n/2}" />
                <p><InlineMath math="0 < p < 1/2" /> のとき <InlineMath math="4p(1-p) < 1" /> なので、<InlineMath math="n \to \infty" /> で誤り確率は 0 に収束する。一方、符号化率 <InlineMath math="1/n" /> も 0 に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多数決が誤るのは、反転した記号が <InlineMath math="k \ge (n+1)/2" /> 個のときである。反転のパターンのうち、反転した個数が <InlineMath math="k" /> のものの確率は <InlineMath math="p^k (1-p)^{n-k}" /> で、これを次のように書き直す。</p>
                <BlockMath math="p^k (1-p)^{n-k} = \left( p(1-p) \right)^{n/2} \left( \frac{p}{1-p} \right)^{k - n/2}" />
                <p><InlineMath math="p/(1-p) < 1" /> かつ <InlineMath math="k - n/2 > 0" /> なので、最後の因子は 1 以下であり、各パターンの確率は <InlineMath math="(p(1-p))^{n/2}" /> 以下である。反転のパターンは全部で <InlineMath math="2^n" /> 通り以下なので、誤り確率は <InlineMath math="2^n (p(1-p))^{n/2} = (4p(1-p))^{n/2}" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この上界が実際にどのくらいの値になるかを、<InlineMath math="p = 0.1" /> で計算してみましょう。</p>

            <ContentBox type="example" title="Example 1.1-5 (n = 21 での上界)">
                <p><InlineMath math="p = 0.1" /> のとき <InlineMath math="4p(1-p) = 0.36" /> である。<InlineMath math="n = 21" /> では、上界は次のとおりである。</p>
                <BlockMath math="0.36^{10.5} \approx 2.2 \times 10^{-5}" />
                <p>誤り確率は 10 万分の 3 以下になるが、符号化率は <InlineMath math="1/21" /> である。同じ量の情報を送るのに、符号化しない場合の 21 倍の記号が必要になる。</p>
            </ContentBox>

            <p className="leading-relaxed">Proposition 1.1-2 が示すのは、繰り返し符号では、誤りを減らすには、符号化率を犠牲にするしかない、ということです。次の Remark で述べるように、実際には、そうする必要はありません。</p>

            <ContentBox type="remark" title="シャノンの通信路符号化定理と、この科目の目標">
                <p>シャノンは 1948 年に、次の驚くべき事実を示しました。通信路ごとに決まる<b>通信路容量（channel capacity）</b>という値があり、符号化率が通信路容量より小さければ、符号化率を一定に保ったまま、符号を長くして、誤り確率をいくらでも 0 に近づけられます。繰り返し符号のように、符号化率を 0 に近づける必要はありません。この定理の証明は、符号を「でたらめに選ぶ」という存在証明で、具体的な符号の作り方は与えません。</p>
                <p>この科目の目標は、このような良い符号を、代数的な構造（線形空間、多項式、有限体）を使って、具体的に作り、その誤りを効率よく訂正する方法を調べることです。通信路容量そのものは、情報理論で詳しく扱います。この科目でも、§3.5 で、2 元対称通信路の容量 <InlineMath math="1 - h(p)" /> を定め、符号の存在との関係を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、通信を、符号器、通信路、復号器の 3 つに分けて数学的に表し、繰り返し符号が誤りを減らす仕組みと、その代償を調べました。次の節では、符号語どうしの離れ具合を測る道具として、ハミング距離を導入します。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>符号は <InlineMath math="A^n" /> の部分集合で、符号器と復号器を組にして通信に使う（Definition 1.1-1）。</li>
                    <li>2 元対称通信路 <InlineMath math="\mathrm{BSC}(p)" /> は、各記号を独立に確率 <InlineMath math="p" /> で反転する（Definition 1.1-2）。</li>
                    <li>3 回繰り返し符号の誤り確率は <InlineMath math="3p^2 - 2p^3 < p" /> である（Proposition 1.1-1）。</li>
                    <li>繰り返し符号は、誤りを 0 に近づけるが、符号化率も 0 に近づく（Proposition 1.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
