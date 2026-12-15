import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4163 } from '../figures/Figures';

export default function DiscreteLogarithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">原始根がある法では、可逆な剰余類はすべて原始根の冪で表せます。指数を調べることは、掛け算の問題を足し算の問題に直すことを意味します。実数の対数とよく似た道具ですが、大きな違いもあります。対数表にあたるものを作るのは、大きな法では実質的に不可能なのです。この難しさが、現代の暗号の基礎になっています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数の定義と性質</h2>

            <ContentBox type="definition" title="Definition 1.5-1 (指数（離散対数）)">
                <p>法 <InlineMath math="m" /> の原始根 <InlineMath math="g" /> をとる。<InlineMath math="m" /> と互いに素な <InlineMath math="a" /> に対し、<InlineMath math="g^k \equiv a \pmod m" /> となる <InlineMath math="k" /> は法 <InlineMath math="\phi(m)" /> でただ1つ定まる。この <InlineMath math="k" /> を <InlineMath math="g" /> を底とする <InlineMath math="a" /> の<b>指数</b>（index）または<b>離散対数</b>（discrete logarithm）といい、<InlineMath math="\mathrm{ind}_g a" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (法11の指数表)">
                <p><InlineMath math="2" /> の冪は法 <InlineMath math="11" /> で順に <InlineMath math="2, 4, 8, 5, 10, 9, 7, 3, 6, 1" /> となる。たとえば <InlineMath math="\mathrm{ind}_2 8 = 3" />、<InlineMath math="\mathrm{ind}_2 10 = 5" />、<InlineMath math="\mathrm{ind}_2 7 = 7" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>法 <InlineMath math="11" /> で <InlineMath math="2" /> を順に掛ける操作を円形に並べた図。矢印をたどる回数が指数になる。</>}>
                <Fig4163 />
            </Figure>

            <p className="leading-relaxed">指数は、掛け算を足し算に変えます。</p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (指数の性質)">
                <p>法 <InlineMath math="\phi(m)" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{ind}_g (ab) &\equiv \mathrm{ind}_g a + \mathrm{ind}_g b, \\ \mathrm{ind}_g (a^n) &\equiv n \, \mathrm{ind}_g a \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \equiv g^{k}" />、<InlineMath math="b \equiv g^{l}" /> とすると <InlineMath math="ab \equiv g^{k+l}" /> である。指数は法 <InlineMath math="\phi(m)" /> で一意だから第1式が従う。第2式は第1式をくり返せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質を使うと、<InlineMath math="n" /> 乗根の合同式が1次の合同式に直ります。</p>

            <ContentBox type="proposition" title="Proposition 1.5-2 (n乗剰余の判定)">
                <p><InlineMath math="p" /> を素数、<InlineMath math="p \nmid a" />、<InlineMath math="d = \gcd(n, p-1)" /> とする。<InlineMath math="x^n \equiv a \pmod p" /> が解をもつ必要十分条件は <InlineMath math="a^{(p-1)/d} \equiv 1" /> であり、解をもつとき解は <InlineMath math="d" /> 個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>原始根 <InlineMath math="g" /> をとり <InlineMath math="x \equiv g^{y}" /> とおくと、合同式は <InlineMath math="n y \equiv \mathrm{ind}_g a \pmod{p-1}" /> になる。これが解をもつのは <InlineMath math="d" /> が <InlineMath math="\mathrm{ind}_g a" /> を割るときで、解は法 <InlineMath math="p-1" /> で <InlineMath math="d" /> 個である（2-7 整数論I の Theorem 4.4-1）。また <InlineMath math="a^{(p-1)/d} = g^{(p-1) \, \mathrm{ind}_g a / d}" /> だから、この値が <InlineMath math="1" /> になることと <InlineMath math="d \mid \mathrm{ind}_g a" /> は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">可解性の判定は、指数表を作らなくても、1つの冪を計算するだけで実行できます。これは、2次の場合のオイラーの規準を、一般の次数に広げたものです。解の個数まで指数表で確かめてみます。</p>

            <ContentBox type="example" title="Example 1.5-2 (法11の5乗根)">
                <p><InlineMath math="x^5 \equiv 10 \pmod{11}" /> では <InlineMath math="d = 5" /> で、<InlineMath math="10^2 \equiv 1" /> だから解がある。<InlineMath math="5y \equiv 5 \pmod{10}" /> より <InlineMath math="y" /> は奇数である。指数表から解は <InlineMath math="x = 2, 8, 10, 7, 6" /> の5個である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでは、指数表が手に入る小さな法の場合でした。実際の応用で使う法は非常に大きく、表を作ることはできません。指数を求める計算そのものが、どれほど難しいのかを次に考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散対数の計算困難性</h2>

            <p className="leading-relaxed"><InlineMath math="g^k" /> を計算するのは、反復二乗法により速くできます。逆に <InlineMath math="a" /> から <InlineMath math="k" /> を求める効率的な一般的方法は知られていません。素朴な全探索より良い方法の代表が、次の方法です。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (ベビーステップ・ジャイアントステップ法)">
                <p>位数 <InlineMath math="n" /> の巡回群の生成元 <InlineMath math="g" /> と元 <InlineMath math="a" /> に対し、<InlineMath math="g^x = a" /> となる <InlineMath math="x" /> は、<InlineMath math="m = \lceil \sqrt{n} \rceil" /> として、<InlineMath math="O(m)" /> 回の群の演算と <InlineMath math="O(m)" /> 個の記憶で求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" />（<InlineMath math="0 \leq x < n" />）を <InlineMath math="x = im + j" />（<InlineMath math="0 \leq i, j < m" />）と書ける。<InlineMath math="g^x = a" /> は <InlineMath math="g^j = a (g^{-m})^i" /> と同値である。まず <InlineMath math="j = 0, \ldots, m-1" /> の <InlineMath math="g^j" /> を表にする。次に <InlineMath math="i = 0, 1, \ldots" /> について <InlineMath math="a (g^{-m})^i" /> を順に作り、表にあるか調べる。<InlineMath math="i < m" /> で必ず一致が見つかり、<InlineMath math="x = im + j" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">鍵になる発想は、探索を2つの表の照合に分けることです。記憶する量を増やすかわりに、計算の回数を全探索の平方根まで減らします。手で追える大きさの例で手順を実行します。</p>

            <ContentBox type="example" title="Example 1.5-3 (法11での実行)">
                <p><InlineMath math="p = 11" />、<InlineMath math="g = 2" />、<InlineMath math="a = 7" /> とする。<InlineMath math="n = 10" />、<InlineMath math="m = 4" /> で、表は <InlineMath math="2^0, 2^1, 2^2, 2^3" /> すなわち <InlineMath math="1, 2, 4, 8" /> である。<InlineMath math="g^{-4} \equiv 9" /> で、<InlineMath math="a \cdot 9 = 63 \equiv 8" /> は表の <InlineMath math="j = 3" /> にある。よって <InlineMath math="x = 4 + 3 = 7" /> で、<InlineMath math="2^7 = 128 \equiv 7" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法は <InlineMath math="\sqrt{n}" /> に比例する手間がかかります。<InlineMath math="n" /> が <InlineMath math="2^{256}" /> 程度になると <InlineMath math="2^{128}" /> 回の演算が必要で、現実には実行できません。指数を求める難しさは、群の表し方に依存します。加法群 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> では割り算だけで解けますが、有限体の乗法群や楕円曲線の群では難しいと考えられています。</p>

            <ContentBox type="remark" title="ディフィー・ヘルマンの鍵共有">
                <p>離散対数の困難性を使うと、盗聴されている通信路で2人が秘密の鍵を共有できます。一方は <InlineMath math="g^a" /> を、他方は <InlineMath math="g^b" /> を送り、ともに <InlineMath math="g^{ab}" /> を計算します。第三者は <InlineMath math="g^a" /> と <InlineMath math="g^b" /> から <InlineMath math="g^{ab}" /> を作れないと考えられています。1976年に提案されたこの方法は、公開鍵暗号の出発点になりました。</p>
            </ContentBox>

            <p className="leading-relaxed">これで第1章の道具がそろいました。素数の冪に分けること、原始根で指数に直すこと、法の冪を1段ずつ上げることの3つは、以降の章でも繰り返し現れます。次の章では、2次の合同式に焦点を絞り、相互法則を深く調べます。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原始根を底とする指数は、積を和に、冪を定数倍に変える。</li>
                    <li><InlineMath math="x^n \equiv a \pmod p" /> の可解性は <InlineMath math="a^{(p-1)/d} \equiv 1" /> で判定できる。</li>
                    <li>離散対数は、ベビーステップ・ジャイアントステップ法で <InlineMath math="O(\sqrt{n})" /> の手間で求まるが、大きな群では難しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
