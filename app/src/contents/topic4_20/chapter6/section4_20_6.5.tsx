import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420cc } from '../figures/Figures';

export default function PowerSampleSize() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">実験を始める前には、どのくらいのデータを集めればよいかを決める必要があります。少なすぎると、本当にある効果を見逃します。多すぎると、費用や被験者の負担が無駄になります。</p>

            <p className="leading-relaxed">判断の材料になるのが検出力関数です。検出したい最小の差と、その差を見つけ損なってもよい確率を定めると、必要な大きさが計算できます。この節では正規分布の場合に式を導き、複数の検定を同時に行う場合の注意を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">検出力関数</h2>

            <ContentBox type="theorem" title="Theorem 6.5-1 (片側z検定の検出力と標本の大きさ)">
                <p>分散が既知の正規母集団で、<InlineMath math="\sqrt{n} (\bar{X} - \mu_0)/\sigma > z_\alpha" /> のとき <InlineMath math="H_0 : \mu \leq \mu_0" /> を棄却する。検出力関数は次のとおりである。</p>
                <BlockMath math="\beta(\mu) = \Phi \left( \frac{\sqrt{n} (\mu - \mu_0)}{\sigma} - z_\alpha \right)" />
                <p className="mt-2"><InlineMath math="\mu - \mu_0 = d > 0" /> で検出力を <InlineMath math="1 - b" /> 以上にするには、次を満たせばよく、この条件は必要でもある。</p>
                <BlockMath math="n \geq \frac{(z_\alpha + z_b)^2 \sigma^2}{d^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>真の平均が <InlineMath math="\mu" /> のとき、統計量は平均 <InlineMath math="\sqrt{n} (\mu - \mu_0)/\sigma" />、分散 <InlineMath math="1" /> の正規分布に従うので第1の式を得る。<InlineMath math="\beta \geq 1 - b" /> は <InlineMath math="\sqrt{n} d / \sigma - z_\alpha \geq z_b" /> と同値で、これを <InlineMath math="n" /> について解く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">式に典型的な値を入れて、大きさの感覚をつかみます。</p>

            <ContentBox type="example" title="Example 6.5-1 (必要な標本の大きさ)">
                <p><InlineMath math="d = 0.5 \sigma" />、<InlineMath math="\alpha = 0.05" />、検出力 <InlineMath math="0.8" />（<InlineMath math="b = 0.2" />）では、<InlineMath math="z_\alpha = 1.645" />、<InlineMath math="z_b = 0.842" /> より <InlineMath math="n" /> は約 <InlineMath math="24.7" /> 以上である。<InlineMath math="25" /> 個あればよい。</p>
            </ContentBox>

            <p className="leading-relaxed">差 <InlineMath math="d" /> を半分にすると、必要な大きさは4倍になります。下の図は、大きさごとの検出力関数です。</p>

            <Figure label="Figure 6.5-1" caption={<>片側検定の検出力関数（大きさ 10、25、100）</>}>
                <Fig420cc />
            </Figure>

            <p className="leading-relaxed">両側検定では <InlineMath math="z_\alpha" /> を <InlineMath math="z_{\alpha/2}" /> に置きかえた式が、よい近似になります。比率の比較では、分散が <InlineMath math="p" /> に依存することを考慮して、同じ考え方で式を作ります。</p>

            <p className="leading-relaxed">分散が未知の場合の t 検定の検出力は、非心t分布で表されます。実際には、上の式の値より少し大きい値を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多重検定</h2>

            <p className="leading-relaxed">検定をたくさん行うと、どれかが偶然に有意になる可能性が高まります。</p>

            <ContentBox type="example" title="Example 6.5-2 (20回の検定)">
                <p>帰無仮説がすべて正しい独立な検定を水準 <InlineMath math="0.05" /> で <InlineMath math="20" /> 回行うと、少なくとも1つが棄却される確率は <InlineMath math="1 - 0.95^{20}" /> で、約 <InlineMath math="0.64" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">少なくとも1つの誤った棄却が起こる確率を<b>族ごとの第1種の誤り率</b>といいます。最も簡単な抑え方は、水準を分け合うことです。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (ボンフェローニの方法)">
                <p><InlineMath math="m" /> 個の検定をそれぞれ水準 <InlineMath math="\alpha/m" /> で行うと、真の帰無仮説のどれかを棄却する確率は <InlineMath math="\alpha" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>真の帰無仮説の個数を <InlineMath math="m_0 \leq m" /> とする。どれかを棄却する確率は、各検定の棄却の確率の和以下で、<InlineMath math="m_0 \alpha / m \leq \alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方法は検定の間の依存関係を必要としませんが、個数が多いと検出力が低くなります。</p>

            <ContentBox type="remark" title="偽発見率">
                <p>多数の仮説を調べる研究では、誤りを1つも許さない代わりに、棄却したものの中の誤りの割合の期待値を抑える方法が使われます。ベンジャミニ＝ホッホベルクの手順がその代表です。目的に応じて基準を選びます。</p>
            </ContentBox>

            <p className="leading-relaxed">標本の大きさの計算には、分散の値と検出したい差を事前に決める必要があります。分散には、過去の研究や予備調査の値を使うのが一般的です。分散を小さく見積もると必要な数が不足するので、余裕をもたせます。</p>

            <p className="leading-relaxed">次の章では、実際によく使われる個々の検定を、この枠組みに沿って調べます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>検出力関数から、検出したい差と誤り率に応じた標本の大きさが決まる。</li>
                    <li>必要な大きさは、検出したい差の2乗に反比例する。</li>
                    <li>多数の検定では、水準の調整が必要になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
