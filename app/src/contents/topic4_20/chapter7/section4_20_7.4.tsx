import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420gg } from '../figures/Figures';

export default function NonparametricTests() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの多くの方法は、母集団が正規分布であることを仮定していました。実際のデータは、偏っていたり、極端な値を含んでいたりします。分布の形を指定せずに使える検定があれば、安心して適用できます。</p>

            <p className="leading-relaxed">秘訣は、値そのものではなく、符号や順位を使うことです。仮説のもとでは、符号や順位の分布が母集団の形によらず決まってしまうのです。この節では、代表的な3つの検定と、その考え方の一般化を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">符号検定と符号付き順位検定</h2>

            <p className="leading-relaxed">母集団の分布は連続とします。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (符号付き順位統計量)">
                <p>観測値 <InlineMath math="X_1, \dots, X_n" /> の絶対値を小さい順に順位 <InlineMath math="R_i" /> とする。次を<b>ウィルコクソンの符号付き順位統計量</b>という。</p>
                <BlockMath math="W^+ = \sum_{i : X_i > 0} R_i" />
                <p className="mt-2">正の観測値の個数 <InlineMath math="S^+" /> を使う検定を<b>符号検定</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (5個のデータ)">
                <p>データ <InlineMath math="2.1, -0.5, 1.3, 3.0, -0.9" /> の絶対値の順位は <InlineMath math="4, 1, 3, 5, 2" /> である。<InlineMath math="S^+ = 3" />、<InlineMath math="W^+ = 4 + 3 + 5 = 12" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">符号検定は大きさの情報を捨てます。順位を使うと、大きさの情報の一部を利用できます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (符号付き順位統計量の分布)">
                <p>母集団の分布が <InlineMath math="0" /> について対称ならば、<InlineMath math="W^+" /> は <InlineMath math="\displaystyle \sum_{j=1}^n j \, \epsilon_j" /> と同じ分布をもつ。ここで <InlineMath math="\epsilon_j" /> は独立で、確率 <InlineMath math="1/2" /> ずつ <InlineMath math="0, 1" /> をとる。よって次が成り立つ。</p>
                <BlockMath math="E W^+ = \frac{n (n+1)}{4}" />
                <BlockMath math="V(W^+) = \frac{n (n+1) (2n+1)}{24}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対称性より、<InlineMath math="X_i" /> が正であるかどうかは <InlineMath math="|X_i|" /> と独立で、確率は <InlineMath math="1/2" /> である。順位は絶対値だけで決まるので、絶対値の順に並べかえた符号も独立な公平な硬貨投げになる。平均と分散は和の公式から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この分布は母集団の形を含まないので、小さい <InlineMath math="n" /> では正確な棄却域が数え上げで作れます。大きい <InlineMath math="n" /> では正規近似が使えます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (符号付き順位統計量の漸近正規性)">
                <p>同じ仮定のもとで、<InlineMath math="(W^+ - E W^+)/\sqrt{V(W^+)}" /> は標準正規分布に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="j (\epsilon_j - 1/2)" /> は独立で、分散の和 <InlineMath math="s_n^2" /> は <InlineMath math="n^3/12" /> の大きさである。<InlineMath math="j \leq n" /> の項の絶対値は <InlineMath math="n/2" /> 以下で、<InlineMath math="n" /> が大きいと任意の <InlineMath math="\delta > 0" /> について <InlineMath math="\delta s_n" /> より小さい。よってリンデベルグの条件が自明に成り立ち、中心極限定理（3-7 確率論I の Theorem 9.2-1）が使える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下の図は <InlineMath math="n = 10" /> の場合の正確な分布と正規近似です。小さい <InlineMath math="n" /> でも、近似はかなり良好です。</p>

            <Figure label="Figure 7.4-1" caption={<>大きさ 10 の符号付き順位統計量の分布と正規近似</>}>
                <Fig420gg />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順位和検定</h2>

            <p className="leading-relaxed">2つの独立な標本を比べます。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (マン＝ホイットニーの統計量)">
                <p><InlineMath math="X_1, \dots, X_m" /> と <InlineMath math="Y_1, \dots, Y_n" /> について、次を<b>マン＝ホイットニーのU統計量</b>という。</p>
                <BlockMath math="U = \sum_{i=1}^m \sum_{j=1}^n 1_{\{ Y_j < X_i \}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (順位和との関係)">
                <p>2つを合わせた <InlineMath math="m+n" /> 個の中の <InlineMath math="X_i" /> の順位の和を <InlineMath math="W" /> とすると、<InlineMath math="U = W - m (m+1)/2" /> である。<InlineMath math="W" /> を使う検定を<b>ウィルコクソンの順位和検定</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">順位和と対の個数は同じ情報をもつので、どちらを使っても検定は変わりません。対の個数で考えると、平均と分散が計算しやすくなります。</p>

            <ContentBox type="theorem" title="Theorem 7.4-3 (U統計量の分布)">
                <p>2つの母集団が同じ連続分布をもつとき、次が成り立つ。</p>
                <BlockMath math="E U = \frac{mn}{2}, \quad V(U) = \frac{mn (m+n+1)}{12}" />
                <p className="mt-2">また <InlineMath math="m, n \to \infty" /> で <InlineMath math="m/(m+n) \to \lambda \in (0,1)" /> ならば、標準化した <InlineMath math="U" /> は標準正規分布に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分布を一様分布に変換してよい。指示関数の分散は <InlineMath math="1/4" />、添字を1つだけ共有する2項の共分散は <InlineMath math="1/12" /> である。共有する組の個数を数えると分散の式を得る。</p>
                <p className="mt-2">次の和を考える。</p>
                <BlockMath math="\hat{U} = n \sum_i (X_i - \tfrac{1}{2}) - m \sum_j (Y_j - \tfrac{1}{2})" />
                <p className="mt-2"><InlineMath math="V(\hat{U}) = mn (m+n)/12" /> であり、<InlineMath math="\hat{U}" /> と <InlineMath math="U" /> の共分散も同じ値である。よって <InlineMath math="E (U - E U - \hat{U})^2 = mn/12" /> で、これは <InlineMath math="V(U)" /> に比べて小さい。<InlineMath math="\hat{U}" /> は独立な2つの和の差なので、中心極限定理より標準化すると正規分布に収束する。スルツキーの定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正規母集団では、順位和検定のt検定に対する漸近相対効率は <InlineMath math="3/\pi" />、約 <InlineMath math="0.955" /> です。分布の仮定を外しても失うものはわずかで、裾の重い分布ではt検定よりずっと効率がよくなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">並べかえ検定</h2>

            <p className="leading-relaxed">順位の考え方は、さらに一般化できます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (並べかえ検定の水準)">
                <p>仮説のもとでデータ <InlineMath math="X" /> の分布が、有限個の変換の群 <InlineMath math="G" /> で変わらないとする。統計量 <InlineMath math="T" /> について、次のp値は <InlineMath math="P(p(X) \leq \alpha) \leq \alpha" /> を満たす。</p>
                <BlockMath math="p(x) = \frac{1}{|G|} \sum_{g \in G} 1_{\{ T(gx) \geq T(x) \}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>軌道の中で <InlineMath math="p(y) \leq \alpha" /> となる点は、<InlineMath math="T" /> の大きい方から割合 <InlineMath math="\alpha" /> 以下に限られる。よって <InlineMath math="g" /> を一様に選んで <InlineMath math="p(gx) \leq \alpha" /> となる割合は <InlineMath math="\alpha" /> 以下である。分布の不変性より <InlineMath math="P(p(X) \leq \alpha) = P(p(gX) \leq \alpha)" /> なので、<InlineMath math="g" /> について平均すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの群の差の検定では、群の割り当てを並べかえます。無作為化した実験では、割り当ての無作為さそのものが、この検定の根拠になります。</p>

            <ContentBox type="remark" title="仮定が無くなるわけではない">
                <p>順位和検定が調べるのは、一方の母集団の値が他方より大きくなりやすいかです。分布の形が違うと、中央値が同じでも棄却することがあります。独立性や対称性の仮定は残るので、何を仮定しているかを確かめることが必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の章では、説明変数との関係を調べる回帰分析を扱います。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>符号や順位の分布は、仮説のもとで母集団の形によらない。</li>
                    <li>順位統計量は、大標本では正規分布で近似できる。</li>
                    <li>並べかえ検定は、分布の不変性だけから水準が守られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
