import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420f } from '../figures/Figures';

export default function EstimatorProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">未知のパラメータをデータから言い当てる量を作るのは簡単です。平均値を使ってもよいし、中央値でも、最初の1個の値でも構いません。問題は、どれがよいかです。推定の良し悪しを比べるには、基準を言葉にする必要があります。</p>

            <p className="leading-relaxed">推定量は確率変数なので、当たり外れは偶然に左右されます。そこで、分布の中心が正しい位置にあるか、散らばりがどのくらい小さいか、データを増やすと正しい値に近づくか、という点を調べます。この節では、これらの基準を順に定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不偏性と平均二乗誤差</h2>

            <p className="leading-relaxed">推定したい量は、パラメータそのものとは限らないので、<InlineMath math="g(\theta)" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (推定量と偏り)">
                <p><InlineMath math="g(\theta) \in \mathbb{R}" /> の推定に使う統計量 <InlineMath math="W = W(X)" /> を<b>推定量</b>（estimator）という。次の量を<b>偏り</b>（バイアス）と<b>平均二乗誤差</b>（MSE）という。</p>
                <BlockMath math="b_\theta(W) = E_\theta W - g(\theta)" />
                <BlockMath math="\mathrm{MSE}_\theta(W) = E_\theta (W - g(\theta))^2" />
                <p className="mt-2">すべての <InlineMath math="\theta" /> で <InlineMath math="b_\theta(W) = 0" /> となるとき、<InlineMath math="W" /> を<b>不偏推定量</b>（unbiased estimator）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (平均の推定)">
                <p>母平均 <InlineMath math="\mu" /> の推定では、<InlineMath math="\bar{X}" /> も最初の観測値 <InlineMath math="X_1" /> も不偏である。平均二乗誤差はそれぞれ <InlineMath math="\sigma^2/n" /> と <InlineMath math="\sigma^2" /> で、<InlineMath math="\bar{X}" /> の方がずっと小さい。</p>
            </ContentBox>

            <p className="leading-relaxed">不偏性だけでは推定量は決まりません。誤差の大きさは、ばらつきと偏りの2つの部分に分かれます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (偏りと分散の分解)">
                <p>次が成り立つ。</p>
                <BlockMath math="\mathrm{MSE}_\theta(W) = V_\theta(W) + b_\theta(W)^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W - g(\theta) = (W - E_\theta W) + b_\theta(W)" /> の両辺を2乗して期待値をとる。交差する項は <InlineMath math="E_\theta (W - E_\theta W) = 0" /> より消える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">偏りを少し許して分散を大きく減らせば、全体の誤差は小さくなることがあります。</p>

            <ContentBox type="example" title="Example 2.1-2 (分散の推定)">
                <p>正規母集団で <InlineMath math="\displaystyle Q = \sum (X_i - \bar{X})^2" /> とする。<InlineMath math="Q / \sigma^2" /> は <InlineMath math="\chi^2_{n-1}" /> に従うから、推定量 <InlineMath math="cQ" /> の平均二乗誤差は次のとおりである。</p>
                <BlockMath math="\sigma^4 \left( 2 (n-1) c^2 + ((n-1) c - 1)^2 \right)" />
                <p className="mt-2">最小になるのは <InlineMath math="c = 1/(n+1)" /> で、不偏な <InlineMath math="c = 1/(n-1)" /> ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">不偏推定量がそもそも存在しない場合もあります。1回の成功確率を <InlineMath math="p" /> とする二項分布の観測では、どんな推定量の期待値も <InlineMath math="p" /> の多項式なので、<InlineMath math="1/p" /> の不偏推定量は作れません。</p>

            <p className="leading-relaxed">次の図は、二項分布の割合の推定で、2つの推定量の平均二乗誤差を比べたものです。どちらが常に勝つ、ということはありません。</p>

            <Figure label="Figure 2.1-1" caption={<>大きさ 16 の標本での平均二乗誤差（標本比率と、中央に寄せた推定量）</>}>
                <Fig420f />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">大標本の性質</h2>

            <p className="leading-relaxed">標本の大きさを増やしたときのふるまいも重要な基準です。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (一致性と漸近正規性)">
                <p>大きさ <InlineMath math="n" /> の標本による推定量 <InlineMath math="W_n" /> が、すべての <InlineMath math="\theta" /> で <InlineMath math="g(\theta)" /> に確率収束するとき、<b>一致推定量</b>（consistent estimator）という。<InlineMath math="\sqrt{n} (W_n - g(\theta))" /> が <InlineMath math="N(0, v(\theta))" /> に分布収束するとき、<b>漸近正規</b>であるといい、<InlineMath math="v(\theta)" /> を<b>漸近分散</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (標本平均と不偏分散)">
                <p>第1章で示したように、<InlineMath math="\bar{X}" /> と <InlineMath math="S^2" /> は母平均と母分散の一致推定量である。中心極限定理より、<InlineMath math="\bar{X}" /> は漸近分散 <InlineMath math="\sigma^2" /> の漸近正規推定量である。</p>
            </ContentBox>

            <p className="leading-relaxed">平均二乗誤差が <InlineMath math="0" /> に近づけば、マルコフの不等式より確率収束が従います。偏りと分散がともに消えることを確かめれば、一致性が分かります。</p>

            <p className="leading-relaxed">パラメータが複数あるときは、推定量はベクトルになります。第1章の特性関数を使うと、中心極限定理もそのまま多次元に広がります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (多次元の中心極限定理)">
                <p><InlineMath math="X_1, X_2, \dots" /> を <InlineMath math="\mathbb{R}^k" /> に値をとる独立同分布な確率ベクトルとし、平均 <InlineMath math="\mu" />、共分散行列 <InlineMath math="\Sigma" /> をもつとする。次の収束が成り立つ。</p>
                <BlockMath math="\sqrt{n} \, (\bar{X}_n - \mu) \to N_k(0, \Sigma)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を <InlineMath math="Z_n" /> とする。<InlineMath math="t" /> を固定すると、<InlineMath math="t^\top Z_n" /> は分散 <InlineMath math="t^\top \Sigma t" /> の独立同分布な変数の和を標準化した形である。この分散が正ならば1次元の中心極限定理より、<InlineMath math="0" /> ならば <InlineMath math="t^\top Z_n = 0" /> より、次が成り立つ。</p>
                <BlockMath math="E e^{i t^\top Z_n} \to e^{-t^\top \Sigma t / 2}" />
                <p className="mt-2">Theorem 1.3-1 の連続性定理より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正規分布に近づく量に、定数へ収束する行列を掛ける操作もよく現れます。</p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (多次元のスルツキーの定理)">
                <p><InlineMath math="Z_n" /> が <InlineMath math="Z" /> に分布収束し、行列 <InlineMath math="A_n" /> とベクトル <InlineMath math="b_n" /> がそれぞれ定数の <InlineMath math="A, b" /> に確率収束するとき、<InlineMath math="A_n Z_n + b_n" /> は <InlineMath math="AZ + b" /> に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="AZ_n + b" /> の分布収束は、有界連続関数との合成を考えれば分かる。コンパクトな台をもつ関数を使うと、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="M" /> がとれて、すべての大きい <InlineMath math="n" /> で <InlineMath math="P(|Z_n| > M) < \varepsilon" /> となる。よって次の量は <InlineMath math="0" /> に確率収束する。</p>
                <BlockMath math="(A_n - A) Z_n + (b_n - b)" />
                <p className="mt-2">2つの特性関数の差の絶対値は、この量を <InlineMath math="D_n" /> として <InlineMath math="E \min(2, |t| \, |D_n|)" /> 以下だから、<InlineMath math="0" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ベクトル値の連続関数 <InlineMath math="h" /> についても、<InlineMath math="Z_n" /> が <InlineMath math="Z" /> に分布収束すれば <InlineMath math="h(Z_n)" /> は <InlineMath math="h(Z)" /> に分布収束します。定義の関数に <InlineMath math="h" /> を合成するだけです。これらは第3章と第7章で使います。</p>

            <ContentBox type="remark" title="基準の使い分け">
                <p>不偏性と平均二乗誤差は、標本の大きさを固定した基準です。一致性と漸近正規性は、大きさを増やす極限の基準です。どちらか一方がよくても他方がよいとは限らないので、目的に応じて使い分けます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、データがパラメータについてもつ情報の量を定めます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平均二乗誤差は分散と偏りの2乗の和である。</li>
                    <li>不偏推定量は一意でなく、存在しないこともあり、誤差が最小とも限らない。</li>
                    <li>多次元の中心極限定理は、特性関数の収束を1次元に帰着して得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
