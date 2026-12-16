import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420aa } from '../figures/Figures';

export default function UniformlyMostPowerful() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">実際の問題の多くは、対立仮説が1点ではありません。「平均が基準より大きい」のような形では、大きさはいくつでもあり得ます。どの値が真であっても最強力になる検定があれば、理想的です。</p>

            <p className="leading-relaxed">前の節の例では、棄却の境界が対立仮説の値に依存しませんでした。この性質をもつ族を特徴づけると、片側の問題には理想的な検定があることが分かります。両側の問題では、そのような検定はありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調尤度比</h2>

            <ContentBox type="definition" title="Definition 6.3-1 (一様最強力検定)">
                <p>水準 <InlineMath math="\alpha" /> の検定 <InlineMath math="\varphi^*" /> が、水準 <InlineMath math="\alpha" /> の任意の検定 <InlineMath math="\varphi" /> とすべての <InlineMath math="\theta \in \Theta_1" /> について <InlineMath math="E_\theta \varphi^* \geq E_\theta \varphi" /> を満たすとき、<b>一様最強力検定</b>（UMP 検定）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (正規分布の片側検定)">
                <p>分散が既知の正規母集団で <InlineMath math="\mu \leq \mu_0" /> と <InlineMath math="\mu > \mu_0" /> を比べる。前の節の棄却域 <InlineMath math="\bar{X} > \mu_0 + z_\alpha \sigma / \sqrt{n}" /> は対立する値によらず、すべての <InlineMath math="\mu_1 > \mu_0" /> で最強力である。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質は、尤度比がある統計量の単調な関数になることから生じます。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (単調尤度比)">
                <p>1次元パラメータの族が統計量 <InlineMath math="T" /> に関して<b>単調尤度比</b>をもつとは、任意の <InlineMath math="\theta_1 < \theta_2" /> について、比 <InlineMath math="p_{\theta_2}(x)/p_{\theta_1}(x)" /> が <InlineMath math="T(x)" /> の単調非減少な関数であることをいう（分母が <InlineMath math="0" /> の点では値を無限大とする）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (指数型分布族)">
                <p>密度が <InlineMath math="h(x) \exp(\eta(\theta) T(x) - B(\theta))" /> で <InlineMath math="\eta" /> が増加関数ならば、比は <InlineMath math="\exp((\eta(\theta_2) - \eta(\theta_1)) T(x))" /> の定数倍で、単調尤度比をもつ。二項分布、ポアソン分布、指数分布が含まれる。</p>
            </ContentBox>

            <p className="leading-relaxed">単調尤度比をもつ族では、統計量が大きい方に傾くほど、期待値も大きくなります。</p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (期待値の単調性)">
                <p>単調尤度比をもつ族で、<InlineMath math="\psi" /> が有界な単調非減少関数ならば、<InlineMath math="E_\theta \psi(T)" /> は <InlineMath math="\theta" /> の単調非減少関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta_1 < \theta_2" /> とし、<InlineMath math="A = \{ p_{\theta_2} > p_{\theta_1} \}" />、<InlineMath math="B = \{ p_{\theta_2} < p_{\theta_1} \}" /> とする。比が <InlineMath math="1" /> を超える点の <InlineMath math="T" /> は、<InlineMath math="1" /> 未満の点の <InlineMath math="T" /> より大きい。よって <InlineMath math="\displaystyle b = \sup_B \psi(T)" /> は <InlineMath math="\displaystyle a = \inf_A \psi(T)" /> 以下である。2つの密度の積分はともに <InlineMath math="1" /> だから、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} & E_{\theta_2} \psi - E_{\theta_1} \psi \\ &\geq (a - b) \int_A (p_{\theta_2} - p_{\theta_1}) \, d\nu \geq 0 \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使うと、前の節の検定が片側仮説全体で最強力であることを示せます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (カーリン＝ルービンの定理)">
                <p>単調尤度比をもつ族で、<InlineMath math="H_0 : \theta \leq \theta_0" />、<InlineMath math="H_1 : \theta > \theta_0" /> とする。<InlineMath math="T > c" /> で <InlineMath math="1" />、<InlineMath math="T = c" /> で <InlineMath math="\gamma" />、<InlineMath math="T < c" /> で <InlineMath math="0" /> とし、<InlineMath math="E_{\theta_0} \varphi^* = \alpha" /> となる検定 <InlineMath math="\varphi^*" /> は、水準 <InlineMath math="\alpha" /> の一様最強力検定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi^*" /> は <InlineMath math="T" /> の単調非減少関数だから、前の補題より <InlineMath math="E_\theta \varphi^*" /> は増加し、<InlineMath math="H_0" /> の上の上限は <InlineMath math="\alpha" /> である。<InlineMath math="\theta_1 > \theta_0" /> をとると、比は <InlineMath math="T" /> の増加関数だから、<InlineMath math="\varphi^*" /> は <InlineMath math="\theta_0" /> と <InlineMath math="\theta_1" /> の間のネイマン＝ピアソン型である。<InlineMath math="H_0" /> 全体で水準を守る検定は <InlineMath math="\theta_0" /> でも水準を守るので、検出力は <InlineMath math="\varphi^*" /> 以下になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">両側検定</h2>

            <ContentBox type="proposition" title="Proposition 6.3-1 (両側検定の一様最強力検定の不在)">
                <p>分散が既知の正規母集団で <InlineMath math="H_0 : \mu = \mu_0" />、<InlineMath math="H_1 : \mu \neq \mu_0" /> とする。水準 <InlineMath math="\alpha" /> の一様最強力検定は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一様最強力な <InlineMath math="\varphi" /> があるとする。<InlineMath math="\mu_1 > \mu_0" /> では最強力検定の一意性より、<InlineMath math="\varphi" /> は右側の棄却域の指示関数とほとんど至るところ一致する。<InlineMath math="\mu_1 < \mu_0" /> では左側の棄却域の指示関数と一致する。2つは異なるので矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">そこで、検定の範囲を制限します。すべての対立仮説で検出力が水準以上の検定を<b>不偏検定</b>といいます。正規分布の平均の両側検定は、不偏検定の中では一様最強力になります。</p>

            <p className="leading-relaxed">次の図は、片側の検定と両側の検定の検出力関数を比べたものです。片側の検定は右側で有利ですが、左側では検出力がほぼ <InlineMath math="0" /> になります。</p>

            <Figure label="Figure 6.3-1" caption={<>片側検定と両側検定の検出力関数</>}>
                <Fig420aa />
            </Figure>

            <ContentBox type="remark" title="仮説の向きの選び方">
                <p>片側か両側かは、データを見る前に問題の性質から決めます。データを見てから片側を選ぶと、実際の第1種の誤りの確率は、表示の2倍近くになり得ます。</p>
            </ContentBox>

            <p className="leading-relaxed">単調尤度比の条件は、統計量が大きいほど大きいパラメータを支持する、という順序の整合性を述べています。この性質が成り立たない族もあります。コーシー分布の位置の族では、非常に大きい観測値に対して2つのパラメータの尤度の比がほぼ <InlineMath math="1" /> になるので、比は単調になりません。このような族では、最強力な棄却域の形が対立仮説の値ごとに変わります。</p>

            <p className="leading-relaxed">次の節では、複数のパラメータがある一般の場合の検定を扱います。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての対立仮説の値で最強力な検定を一様最強力検定という。</li>
                    <li>単調尤度比をもつ族の片側仮説では、統計量のしきい値による検定が一様最強力である。</li>
                    <li>両側仮説では一様最強力検定は一般に存在せず、不偏性などの制限を加える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
