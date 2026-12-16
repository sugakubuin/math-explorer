import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420y } from '../figures/Figures';

export default function TestingFramework() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">新しい薬に効果があるか、製造ラインの不良率が基準を超えていないか、ある理論の予言が観測と合うか。これらは、値を推定するというより、ある主張をデータが否定できるかを問う問題です。</p>

            <p className="leading-relaxed">仮説検定は、この問いに「棄却する」か「棄却しない」かで答える手続きです。データは偶然に左右されるので、判定が誤ることは避けられません。誤りの確率を前もって管理することが、検定の設計の中心になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">仮説と検定</h2>

            <p className="leading-relaxed">パラメータ空間を2つの部分に分けます。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (仮説と検定関数)">
                <p><InlineMath math="\Theta_0, \Theta_1" /> を <InlineMath math="\Theta" /> の互いに交わらない部分集合とし、<InlineMath math="H_0 : \theta \in \Theta_0" /> を<b>帰無仮説</b>、<InlineMath math="H_1 : \theta \in \Theta_1" /> を<b>対立仮説</b>という。データ <InlineMath math="x" /> を見て <InlineMath math="H_0" /> を棄却する確率を与える可測関数 <InlineMath math="\varphi : \mathcal{X} \to [0, 1]" /> を<b>検定関数</b>という。<InlineMath math="\varphi" /> が指示関数のとき、値が <InlineMath math="1" /> の集合を<b>棄却域</b>という。仮説が1点の場合を<b>単純仮説</b>、それ以外を<b>複合仮説</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (コインの公正さ)">
                <p>コインを <InlineMath math="100" /> 回投げて表の回数を <InlineMath math="T" /> とし、<InlineMath math="H_0 : p = 0.5" /> を <InlineMath math="H_1 : p \neq 0.5" /> に対して調べる。<InlineMath math="|T - 50| \geq 10" /> で棄却するという規則は、棄却域をもつ検定である。</p>
            </ContentBox>

            <p className="leading-relaxed">検定関数の値が <InlineMath math="0" /> と <InlineMath math="1" /> の間をとる場合は、その確率で乱数を使って棄却します。理論上は便利ですが、実際にはあまり使いません。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (誤りの確率と検出力)">
                <p><InlineMath math="H_0" /> が正しいのに棄却する誤りを<b>第1種の誤り</b>、<InlineMath math="H_1" /> が正しいのに棄却しない誤りを<b>第2種の誤り</b>という。<InlineMath math="\beta_\varphi(\theta) = E_\theta \varphi(X)" /> を<b>検出力関数</b>、<InlineMath math="\displaystyle \sup_{\theta \in \Theta_0} \beta_\varphi(\theta)" /> を検定の<b>サイズ</b>という。サイズが <InlineMath math="\alpha" /> 以下の検定を<b>有意水準</b> <InlineMath math="\alpha" /> の検定という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (平均の片側検定)">
                <p><InlineMath math="N(\mu, 1)" /> からの大きさ <InlineMath math="9" /> の標本で、<InlineMath math="\bar{X} > 0.548" /> のとき <InlineMath math="H_0 : \mu = 0" /> を棄却する。サイズは <InlineMath math="P(Z > 1.645)" /> で約 <InlineMath math="0.05" /> である。<InlineMath math="\mu = 0.5" /> のときの検出力は約 <InlineMath math="0.44" />、第2種の誤りの確率は約 <InlineMath math="0.56" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">第1種の誤りを小さくすれば、第2種の誤りは大きくなります。下の図は、この関係を示しています。</p>

            <Figure label="Figure 6.1-1" caption={<>帰無仮説（左）と対立仮説（右）のもとの標本平均の密度と、2種類の誤り</>}>
                <Fig420y />
            </Figure>

            <p className="leading-relaxed">検定では、第1種の誤りを有意水準で抑え、その範囲で検出力を高くします。2つの仮説の扱いは対称ではありません。棄却しないことは、帰無仮説が正しいと示したことではありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">p値と信頼区間</h2>

            <ContentBox type="definition" title="Definition 6.1-3 (p値)">
                <p>大きいほど <InlineMath math="H_0" /> に不利な統計量 <InlineMath math="T" /> で、観測値が <InlineMath math="t" /> のとき、次の値を<b>p値</b>（p-value）という。</p>
                <BlockMath math="p(t) = \sup_{\theta \in \Theta_0} P_\theta(T \geq t)" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (コインのp値)">
                <p><InlineMath math="100" /> 回で表が <InlineMath math="60" /> 回ならば、<InlineMath math="|T - 50|" /> が <InlineMath math="10" /> 以上になる確率は約 <InlineMath math="0.057" /> である。有意水準 <InlineMath math="0.05" /> では棄却しない。</p>
            </ContentBox>

            <p className="leading-relaxed">p値が <InlineMath math="\alpha" /> 以下のときに棄却する検定は、有意水準 <InlineMath math="\alpha" /> をもちます。p値は帰無仮説が正しい確率ではないので、注意が必要です。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (検定と信頼集合の双対性)">
                <p>各 <InlineMath math="\theta_0" /> に対して、<InlineMath math="H_0 : \theta = \theta_0" /> の有意水準 <InlineMath math="\alpha" /> の非確率化検定があり、受容域を <InlineMath math="A(\theta_0)" /> とする。<InlineMath math="C(x) = \{ \theta_0 : x \in A(\theta_0) \}" /> は信頼係数 <InlineMath math="1 - \alpha" /> の信頼集合である。逆に、信頼集合から <InlineMath math="A(\theta_0) = \{ x : \theta_0 \in C(x) \}" /> と定めると、有意水準 <InlineMath math="\alpha" /> の検定が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta_0 \in C(X)" /> であることと <InlineMath math="X \in A(\theta_0)" /> であることは同じ事象である。よって被覆確率は、真の値が <InlineMath math="\theta_0" /> のときの受容の確率に等しい。一方が <InlineMath math="1 - \alpha" /> 以上であることと他方の条件は同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対応により、信頼区間の作り方はそのまま検定の作り方になります。区間に含まれない値は、その値を帰無仮説として棄却されます。</p>

            <ContentBox type="remark" title="有意性と重要性">
                <p>標本が非常に大きいと、実質的には意味のない小さな差でも有意になります。p値だけでなく、効果の大きさの推定値と信頼区間を併せて報告することが勧められます。</p>
            </ContentBox>

            <p className="leading-relaxed">検定の結論は、どちらを帰無仮説にするかに左右されます。慣例では、十分な根拠があるときにだけ主張したい内容を対立仮説に置きます。新薬の試験では、効果がないことを帰無仮説とし、データがそれを強く否定した場合にだけ効果を認めます。</p>

            <p className="leading-relaxed">次の節では、単純仮説どうしの場合に、最良の検定を決定します。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>検定は、データを見て帰無仮説を棄却するかを決める検定関数である。</li>
                    <li>第1種の誤りを有意水準で抑え、検出力を高くするのが基本方針である。</li>
                    <li>検定の受容域を集めると信頼集合が得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
