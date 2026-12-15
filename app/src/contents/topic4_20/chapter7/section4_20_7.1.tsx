import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420dd } from '../figures/Figures';

export default function NormalTests() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第6章で作った枠組みを、実際のデータ解析でよく現れる状況に当てはめます。最も基本的なのは、母集団が正規分布で、平均や分散について調べる場合です。検定統計量の分布は第1章ですでに分かっているので、棄却の境界がそのまま得られます。</p>

            <p className="leading-relaxed">大切なのは、どの状況でどの統計量を使うかを正しく選ぶことです。同じ2組の数値でも、対応があるのかないのかで、使うべき検定は違います。この節では、状況ごとに整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1標本の検定</h2>

            <ContentBox type="definition" title="Definition 7.1-1 (1標本の検定統計量)">
                <p>正規母集団 <InlineMath math="N(\mu, \sigma^2)" /> の無作為標本について、<InlineMath math="\mu_0, \sigma_0" /> を指定された値とする。次をそれぞれ<b>t統計量</b>、<b>カイ二乗統計量</b>という。</p>
                <BlockMath math="T = \frac{\sqrt{n} (\bar{X} - \mu_0)}{S}, \quad V = \frac{(n-1) S^2}{\sigma_0^2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (包装の内容量)">
                <p>表示量 <InlineMath math="500" /> に対し、<InlineMath math="16" /> 個の平均が <InlineMath math="497" />、標準偏差が <InlineMath math="5" /> とする。<InlineMath math="T = 4 \cdot (-3)/5 = -2.4" /> である。自由度 <InlineMath math="15" /> の両側5パーセント点は約 <InlineMath math="2.13" /> なので、平均が <InlineMath math="500" /> という仮説は棄却される。</p>
            </ContentBox>

            <p className="leading-relaxed">統計量の分布は、仮説の値が正しい場合には完全に分かっています。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (1標本の検定の水準)">
                <p><InlineMath math="H_0 : \mu = \mu_0" /> を <InlineMath math="|T| > t_{n-1}(\alpha/2)" /> で棄却する検定、<InlineMath math="H_0 : \sigma = \sigma_0" /> を <InlineMath math="V" /> が <InlineMath math="\chi^2_{n-1}" /> の両側の <InlineMath math="\alpha/2" /> 点の外にあるとき棄却する検定は、どちらもサイズ <InlineMath math="\alpha" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H_0" /> のもとで <InlineMath math="T" /> は <InlineMath math="t_{n-1}" />、<InlineMath math="V" /> は <InlineMath math="\chi^2_{n-1}" /> に従う（スチューデントの定理と正規標本の定理）。残りのパラメータによらず、棄却の確率はちょうど <InlineMath math="\alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下の図は、t検定の両側の棄却域です。</p>

            <Figure label="Figure 7.1-1" caption={<>自由度 15 のt分布と、両側 5 パーセントの棄却域（斜線は観測値の位置）</>}>
                <Fig420dd />
            </Figure>

            <p className="leading-relaxed">平均の検定は、第5章の区間推定と同じ計算です。<InlineMath math="\mu_0" /> が信頼区間の外にあるとき、またそのときに限り棄却されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2標本の検定</h2>

            <p className="leading-relaxed">2組のデータを比べるときは、まず組の作り方を確かめます。</p>

            <ContentBox type="example" title="Example 7.1-2 (対応のあるデータ)">
                <p><InlineMath math="5" /> 人の訓練の前後の得点の差が <InlineMath math="3, 1, 4, 2, 5" /> とする。平均は <InlineMath math="3" />、分散は <InlineMath math="2.5" /> で、<InlineMath math="T = \sqrt{5} \cdot 3 / \sqrt{2.5} \approx 4.24" /> である。自由度 <InlineMath math="4" /> の両側5パーセント点 <InlineMath math="2.78" /> を超える。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ人を2回測ったデータは、独立な2標本ではありません。差をとると個人差が打ち消し合い、少ないデータでも効果が検出できます。</p>

            <p className="leading-relaxed">独立な2標本で分散が共通ならば、第5章の合併した分散を使ったt検定になります。分散が異なる場合は、次の統計量を使います。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (ウェルチの統計量)">
                <p>次を<b>ウェルチの統計量</b>という。</p>
                <BlockMath math="T_W = \frac{\bar{X} - \bar{Y}}{\sqrt{S_X^2 / m + S_Y^2 / n}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (自由度の近似)">
                <p><InlineMath math="T_W" /> は正確にはt分布に従わない。そこで <InlineMath math="a = S_X^2/m" />、<InlineMath math="b = S_Y^2/n" /> として、次の値を自由度とするt分布で近似する。</p>
                <BlockMath math="\nu = \frac{(a+b)^2}{a^2/(m-1) + b^2/(n-1)}" />
                <p className="mt-2"><InlineMath math="a = b" /> で <InlineMath math="m = n" /> ならば <InlineMath math="\nu = 2 (n-1)" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">自由度の近似は実用上よく働きます。大標本では、正当化は簡単です。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (ウェルチの統計量の漸近正規性)">
                <p>2つの母集団の分散は有限で正、平均は等しいとする。<InlineMath math="m, n \to \infty" /> で <InlineMath math="m/(m+n)" /> が <InlineMath math="(0,1)" /> の数に近づくならば、<InlineMath math="T_W" /> は標準正規分布に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各標本の平均に中心極限定理を使う。2つは独立なので、差を真の標準偏差 <InlineMath math="\sqrt{\sigma_X^2/m + \sigma_Y^2/n}" /> で割ったものは標準正規分布に収束する。分散の推定値の比は <InlineMath math="1" /> に確率収束するので、スルツキーの定理を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正規性を仮定していないので、標本が大きければ母集団の形によらず使えます。分散の比の検定にはF分布を使いますが、こちらは正規性からのずれに敏感です。</p>

            <ContentBox type="remark" title="前提の確認">
                <p>t検定は平均の検定であって、平均の分布が正規に近ければ、多少の非正規性には強いことが知られています。一方、分散の検定は裾の形に強く影響されます。事前の検定の結果で方法を切り替えると、全体の水準が保たれないので、初めからウェルチの方法を使うことも多くあります。</p>
            </ContentBox>

            <p className="leading-relaxed">どの検定を使う場合も、まずデータを図にして、外れ値や強い偏りがないかを確かめます。</p>

            <p className="leading-relaxed">次の節では、区分ごとの度数のデータを扱います。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>1標本の平均と分散の検定には、t分布とカイ二乗分布を使う。</li>
                    <li>対応のあるデータは差をとって1標本の検定にする。</li>
                    <li>分散が異なる2標本には、自由度を近似したウェルチの方法を使う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
