import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420v } from '../figures/Figures';

export default function AsymptoticIntervals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">多くのモデルでは、正確なピボット量が見つかりません。それでも推定量が漸近正規ならば、標本が大きいときには近似的なピボット量が使えます。分散を推定値で置きかえて、正規分布の分位点を使うだけです。</p>

            <p className="leading-relaxed">ただし、近似は近似です。同じ漸近理論にもとづく区間でも、有限の標本では性能がかなり違います。この節では一般の方法を述べた後、比率の例で違いを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワルドの区間</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (漸近信頼区間)">
                <p>区間の列 <InlineMath math="C_n" /> が、すべての <InlineMath math="\theta" /> で次を満たすとき、信頼係数 <InlineMath math="1 - \alpha" /> の<b>漸近信頼区間</b>という。</p>
                <BlockMath math="\lim_{n \to \infty} P_\theta(g(\theta) \in C_n) = 1 - \alpha" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (平均の区間)">
                <p>分散が有限な母集団の平均について、<InlineMath math="\bar{X} \pm z_{\alpha/2} S / \sqrt{n}" /> は漸近信頼区間である。第1章のスチューデント化した平均の漸近正規性による。</p>
            </ContentBox>

            <p className="leading-relaxed">平均の区間の作り方は、漸近正規な推定量一般に通用します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ワルドの区間)">
                <p><InlineMath math="\sqrt{n} (\hat{\theta}_n - \theta)" /> が <InlineMath math="N(0, v(\theta))" /> に分布収束し、<InlineMath math="\hat{v}_n" /> が <InlineMath math="v(\theta)" /> の一致推定量で <InlineMath math="v(\theta) > 0" /> とする。次の区間は漸近信頼区間である。</p>
                <BlockMath math="\hat{\theta}_n \pm z_{\alpha/2} \sqrt{\hat{v}_n / n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sqrt{n} (\hat{\theta}_n - \theta) / \sqrt{\hat{v}_n}" /> は、スルツキーの定理より標準正規分布に分布収束する。この量の絶対値が <InlineMath math="z_{\alpha/2}" /> 以下である確率は <InlineMath math="1 - \alpha" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最尤推定量では、<InlineMath math="v(\theta) = 1/I(\theta)" /> なので、<InlineMath math="\hat{v}_n = 1/I(\hat{\theta}_n)" /> を使います。デルタ法と組み合わせれば、関数の区間も同じように作れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">比率の区間</h2>

            <p className="leading-relaxed">成功確率 <InlineMath math="p" /> の区間を作ります。標本の割合を <InlineMath math="\hat{p}" /> とします。</p>

            <ContentBox type="example" title="Example 5.3-2 (ワルドの区間の失敗)">
                <p><InlineMath math="n = 20" /> で成功が1回のとき、ワルドの区間は <InlineMath math="0.05 \pm 0.096" /> で、下端が負になる。成功が0回ならば区間の幅は <InlineMath math="0" /> になり、明らかに不適切である。</p>
            </ContentBox>

            <p className="leading-relaxed">分散を推定値で置きかえずに、不等式を <InlineMath math="p" /> について解くと、改良された区間になります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (ウィルソンの区間)">
                <p><InlineMath math="z = z_{\alpha/2}" /> とする。<InlineMath math="n (\hat{p} - p)^2 \leq z^2 p (1-p)" /> を満たす <InlineMath math="p" /> の全体は、次の中心と半幅をもつ区間である。</p>
                <BlockMath math="c = \frac{\hat{p} + z^2 / (2n)}{1 + z^2 / n}" />
                <BlockMath math="h = \frac{z \sqrt{\hat{p} (1-\hat{p}) / n + z^2 / (4 n^2)}}{1 + z^2 / n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不等式は <InlineMath math="p" /> の2次式 <InlineMath math="(1 + z^2/n) p^2 - (2 \hat{p} + z^2/n) p + \hat{p}^2 \leq 0" /> である。2次の係数は正なので、解は2つの根の間で、中心は軸、半幅は判別式の平方根を使った値になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同じ失敗の例のデータで、区間を比べてみます。</p>

            <ContentBox type="example" title="Example 5.3-3 (ウィルソンの区間の値)">
                <p><InlineMath math="n = 20" />、成功1回で95パーセントの区間は、中心が約 <InlineMath math="0.123" />、半幅が約 <InlineMath math="0.114" /> で、<InlineMath math="[0.009, 0.236]" /> となる。下端が正で、真の値が小さいことを反映した非対称な区間になる。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、被覆確率を <InlineMath math="p" /> の関数として厳密に計算したものです。ワルドの区間は、<InlineMath math="p" /> が端に近いと目標を大きく下回ります。</p>

            <Figure label="Figure 5.3-1" caption={<>大きさ 20 のときの被覆確率（ワルドとウィルソン、目標 0.95）</>}>
                <Fig420v />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分散安定化変換の利用</h2>

            <p className="leading-relaxed">第3章の分散安定化変換を使うと、分散の推定が不要になります。<InlineMath math="\arcsin \sqrt{\hat{p}}" /> の漸近分散は <InlineMath math="1/4" /> なので、この値を中心に <InlineMath math="\pm z/(2 \sqrt{n})" /> の区間を作り、逆変換で <InlineMath math="p" /> の区間にします。前の節の単調な変換の命題により、信頼係数は保たれます。どの方法も、漸近的には同じ被覆確率をもちます。</p>

            <ContentBox type="remark" title="漸近理論の限界">
                <p>ワルドの区間の極限の主張は、<InlineMath math="p" /> を固定したものです。どんなに <InlineMath math="n" /> が大きくても、<InlineMath math="p" /> が <InlineMath math="1/n" /> の程度ならば近似は悪いままです。有限の標本での性能は、シミュレーションや正確な計算で確かめる必要があります。</p>
            </ContentBox>

            <p className="leading-relaxed">区間の良し悪しは、被覆確率と長さの両方で評価します。被覆確率が目標に届いていない区間が短いのは、利点ではありません。まず被覆確率を確かめ、そのうえで短いものを選びます。</p>

            <p className="leading-relaxed">次の節では、漸近分散の式を使わずに分布を近似する方法を調べます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>漸近正規な推定量と分散の一致推定量から、ワルドの区間ができる。</li>
                    <li>比率の区間は、不等式を解くウィルソンの方法がワルドの方法より安定している。</li>
                    <li>漸近的な主張は有限の標本の性能を保証しないので、確かめが必要である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
