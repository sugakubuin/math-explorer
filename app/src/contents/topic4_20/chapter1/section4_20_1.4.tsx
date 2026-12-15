import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420e } from '../figures/Figures';

export default function OrderStatistics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">平均値は、1個の極端な値に大きく引きずられます。データを小さい順に並べ、真ん中の値を使えば、この影響を避けられます。また、ある製品の最も早い故障や、観測された最大の降水量のように、端の値そのものが関心の対象になる場面もあります。</p>

            <p className="leading-relaxed">並べかえた値は元の観測値の関数ですが、もはや独立ではありません。小さい方から何番目かを指定すると、その前後の値との大小関係が決まるからです。それでも、分布は二項分布の考え方できれいに書けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序統計量の分布</h2>

            <ContentBox type="definition" title="Definition 1.4-1 (順序統計量)">
                <p>実数値の標本 <InlineMath math="X_1, \dots, X_n" /> を小さい順に並べた値を <InlineMath math="X_{(1)} \leq \dots \leq X_{(n)}" /> と書き、<b>順序統計量</b>（order statistics）という。<InlineMath math="n" /> が奇数のとき <InlineMath math="X_{((n+1)/2)}" /> を<b>標本中央値</b>、<InlineMath math="X_{(n)} - X_{(1)}" /> を<b>範囲</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (5個のデータ)">
                <p>データ <InlineMath math="7, 2, 9, 4, 3" /> を並べると <InlineMath math="2, 3, 4, 7, 9" /> である。中央値は <InlineMath math="4" />、範囲は <InlineMath math="7" /> である。<InlineMath math="9" /> が <InlineMath math="900" /> に変わっても中央値は変わらないが、平均値は大きく変わる。</p>
            </ContentBox>

            <p className="leading-relaxed">ある値以下の観測が何個あるかを数えると、分布関数が求まります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (順序統計量の分布関数)">
                <p>母集団の分布関数を <InlineMath math="F" /> とすると、次が成り立つ。</p>
                <BlockMath math="P(X_{(k)} \leq x) = \sum_{j=k}^n \binom{n}{j} F(x)^j (1 - F(x))^{n-j}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> 以下の観測の個数を <InlineMath math="N" /> とすると、<InlineMath math="N" /> は成功確率 <InlineMath math="F(x)" /> の二項分布に従う。<InlineMath math="X_{(k)} \leq x" /> であることは <InlineMath math="N \geq k" /> であることと同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に最大値の分布関数は <InlineMath math="F(x)^n" />、最小値の分布関数は <InlineMath math="1 - (1 - F(x))^n" /> です。母集団が密度をもつときは、順序統計量の密度も書けます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (順序統計量の密度)">
                <p>母集団が密度 <InlineMath math="f" /> をもつとき、<InlineMath math="X_{(k)}" /> は次の密度をもつ。</p>
                <BlockMath math="\begin{aligned} f_{(k)}(x) &= \frac{n!}{(k-1)! \, (n-k)!} F(x)^{k-1} \\ &\quad \times (1 - F(x))^{n-k} f(x) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> は連続だから、<InlineMath math="U_i = F(X_i)" /> は区間 <InlineMath math="(0,1)" /> の一様分布に従う。<InlineMath math="F" /> は単調だから <InlineMath math="U_{(k)} = F(X_{(k)})" /> で、<InlineMath math="U_{(k)}" /> はベータ分布 <InlineMath math="\mathrm{Be}(k, n-k+1)" /> に従う（3-7 確率論I の Theorem 4.5-2）。その密度を <InlineMath math="h" /> とする。</p>
                <p className="mt-2"><InlineMath math="X_{(k)} \leq x" /> ならば <InlineMath math="U_{(k)} \leq F(x)" /> である。逆が成り立たないのは、<InlineMath math="F" /> が定数になる区間に観測値が落ちる場合だけで、その確率は <InlineMath math="0" /> である。よって求める確率は <InlineMath math="\displaystyle \int_0^{F(x)} h(u) \, du" /> に等しい。</p>
                <p className="mt-2">一方、<InlineMath math="F(X_1)" /> が一様分布に従うことと同じ零集合の注意から、次が成り立つ。</p>
                <BlockMath math="\int_{-\infty}^x h(F(y)) f(y) \, dy = \int_0^{F(x)} h(u) \, du" />
                <p className="mt-2">左辺の被積分関数が主張の <InlineMath math="f_{(k)}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">式は、<InlineMath math="k - 1" /> 個が <InlineMath math="x" /> より小さく、1個が <InlineMath math="x" /> の近くにあり、<InlineMath math="n - k" /> 個が大きい、という分け方の数を掛けた形になっています。</p>

            <ContentBox type="example" title="Example 1.4-2 (一様分布の順序統計量)">
                <p>区間 <InlineMath math="(0,1)" /> の一様分布から5個をとると、<InlineMath math="X_{(k)}" /> は <InlineMath math="\mathrm{Be}(k, 6-k)" /> に従い、平均は <InlineMath math="k/6" /> である。5個の点は、平均的には区間を6等分する位置に並ぶ。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、この5つの密度を重ねて描いたものです。</p>

            <Figure label="Figure 1.4-1" caption={<>一様分布からの大きさ5の標本の順序統計量の密度</>}>
                <Fig420e />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">並べかえ全体の分布と最大値の極限</h2>

            <p className="leading-relaxed">順序統計量をまとめた組の分布も、簡単な形になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (順序統計量の結合密度)">
                <p>母集団が密度 <InlineMath math="f" /> をもつとき、<InlineMath math="(X_{(1)}, \dots, X_{(n)})" /> は領域 <InlineMath math="y_1 < \dots < y_n" /> の上で次の密度をもつ。</p>
                <BlockMath math="g(y_1, \dots, y_n) = n! \prod_{i=1}^n f(y_i)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>密度があるので、同じ値が2回現れる確率は <InlineMath math="0" /> である。領域に含まれる可測集合 <InlineMath math="B" /> について、順序統計量が <InlineMath math="B" /> に入る事象は、<InlineMath math="n!" /> 通りの並び方に分かれる。標本の密度は座標の入れ替えで変わらないから、どの並び方の確率も標本自身が <InlineMath math="B" /> に入る確率に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">大きい標本の端の値は、平均とは違う速さで、正規分布でない極限をもつことがあります。</p>

            <ContentBox type="example" title="Example 1.4-3 (一様分布の最大値)">
                <p>区間 <InlineMath math="(0, \theta)" /> の一様分布では <InlineMath math="P(n (\theta - X_{(n)}) > y) = (1 - y/(n \theta))^n" /> で、これは <InlineMath math="e^{-y/\theta}" /> に収束する。最大値と <InlineMath math="\theta" /> の差は <InlineMath math="1/n" /> の大きさで、尺度を整えると指数分布に従う。標本平均の誤差が <InlineMath math="1/\sqrt{n}" /> の大きさであるのと対照的である。</p>
            </ContentBox>

            <p className="leading-relaxed">この速さの違いは、第3章で最尤推定量の性質を調べるときに、正則条件がなぜ必要かを示す例になります。</p>

            <ContentBox type="remark" title="分布を仮定しない方法への入口">
                <p>連続な母集団では、<InlineMath math="F(X_i)" /> は母集団の形によらず一様分布に従います。そのため順位や順序統計量を使うと、分布の形を仮定しない推測ができます。この考え方は、ブートストラップ法で使う経験分布や、第7章のノンパラメトリック検定につながります。</p>
            </ContentBox>

            <p className="leading-relaxed">順序統計量は、分位点の推定にも使います。母集団の <InlineMath math="p" /> 分位点は、<InlineMath math="np" /> 番目の付近の値で推定するのが自然です。分位点の近くで分布関数が狭義に増加していれば、この推定量は標本を大きくすると正しい値に近づきます。</p>

            <p className="leading-relaxed">第1章では、モデルと基本的な統計量の分布を整えました。次の章では、推定の良し悪しを比べる理論に進みます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>順序統計量の分布関数は二項分布の裾で表される。</li>
                    <li>密度がある母集団では、順序統計量の密度はベータ分布の形を変数変換したものになる。</li>
                    <li>端の値は、平均とは異なる速さと極限分布をもつことがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
