import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigStrongFeller, FigTVDecay } from '../figures/Figures';

export default function UniquenessAndExponentialMixing() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、不変測度の存在を示しました。この節では、その一意性と、解の分布が不変測度へ指数的な速さで収束すること（指数混合）を扱います。一意性は、ノイズが、状態空間のすべての方向に十分に作用することから従います。この性質は、強フェラー性（遷移確率が初期値について連続になること）と既約性（どの開集合にも到達できること）という、2 つの条件で表します。</p>

            <p className="leading-relaxed">証明の骨子は、ドゥーブの定理にあります。具体的な計算は、オルンシュタイン＝ウーレンベック過程で、ガウス測度の性質（ガウス測度の平行移動に関するキャメロン＝マーティンの定理）を使って行います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強フェラー性と既約性</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (強フェラー性と既約性)">
                <p>遷移確率を <InlineMath math="P_t(x, B) = P(X^x(t) \in B)" /> とする。次の性質を定める。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="P_t" /> が<b>強フェラー</b>（strong Feller）: すべての有界ボレル関数 <InlineMath math="\varphi" /> について、<InlineMath math="P_t\varphi" /> が連続である。</li>
                    <li><InlineMath math="P_t" /> が<b>既約</b>（irreducible）: すべての <InlineMath math="x \in H" />、空でない開集合 <InlineMath math="U" /> について、<InlineMath math="P_t(x, U) > 0" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (有限次元の場合)">
                <p><InlineMath math="H = \mathbb{R}" /> で、<InlineMath math="dx = -x\,dt + d\beta" /> のとき、<InlineMath math="P_t(x, \cdot) = N\bigl(e^{-t}x,\ \dfrac{1 - e^{-2t}}{2}\bigr)" /> である。分散が正なので、<InlineMath math="P_t(x, \cdot)" /> は、<InlineMath math="\mathbb{R}" /> のすべての開集合に正の確率を与え（既約）、密度が <InlineMath math="x" /> に連続に依存するので、有界ボレル関数 <InlineMath math="\varphi" /> について、<InlineMath math="P_t\varphi" /> は連続（強フェラー）である。</p>
            </ContentBox>

            <p className="leading-relaxed">強フェラー性と既約性から、不変測度の一意性が従います。</p>

            <p className="leading-relaxed">ドゥーブの定理は、強フェラー性と既約性の 2 つの性質から、不変測度の一意性を導きます。強フェラー性は、初期値の違いを、確率の連続的な差に変えます。既約性は、どの点からも、どの開集合にも、正の確率で到達できることを保証します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ドゥーブの定理)">
                <p><InlineMath math="P_t" /> が、ある <InlineMath math="t > 0" /> について、強フェラーかつ既約であるとする。このとき、不変測度は、存在すれば、高々 <InlineMath math="1" /> つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。不変測度の全体は凸集合で、その端点（エルゴード的な測度）が互いに特異であることを使う。<InlineMath math="\mu_1 \neq \mu_2" /> を、エルゴード的な不変測度とすると、<InlineMath math="\mu_1(B) = 1" />、<InlineMath math="\mu_2(B) = 0" /> となる可測集合 <InlineMath math="B" /> が存在し、不変性とエルゴード性から、<InlineMath math="P_t(x, B) = 1" />（<InlineMath math="\mu_1" />-ほとんどすべての <InlineMath math="x" />）、<InlineMath math="P_t(x, B) = 0" />（<InlineMath math="\mu_2" />-ほとんどすべての <InlineMath math="x" />）である。</p>
                <p>既約性により、不変測度 <InlineMath math="\mu" /> の台は <InlineMath math="H" /> 全体である（開集合 <InlineMath math="U" /> について <InlineMath math="\mu(U) = \int P_t(y, U)\,\mu(dy) > 0" />）。強フェラー性により <InlineMath math="x \mapsto P_t(x, B)" /> は連続なので、<InlineMath math="\mu_1" /> の台（<InlineMath math="= H" />）で <InlineMath math="1" />、<InlineMath math="\mu_2" /> の台（<InlineMath math="= H" />）で <InlineMath math="0" /> という、矛盾する値をとる。したがって、エルゴード的な不変測度は高々 1 つで、エルゴード分解により、不変測度も高々 1 つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オルンシュタイン＝ウーレンベック過程の強フェラー性</h2>

            <p className="leading-relaxed">ガウス過程では、強フェラー性が、具体的な作用素の条件で表されます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (OU 過程の強フェラー性)">
                <p><InlineMath math="dX = AX\,dt + dW" /> で、各 <InlineMath math="t > 0" /> について <InlineMath math="\displaystyle Q_t = \displaystyle\int_0^tS(r)QS(r)^*\,dr" /> が単射で、<InlineMath math="S(t)H \subset Q_t^{1/2}H" /> とする。このとき、<InlineMath math="P_t" /> は強フェラー、かつ既約である。さらに、<InlineMath math="x, x' \in H" /> について、遷移確率の全変動距離は、次のように評価される。</p>
                <BlockMath math="\begin{aligned} &\|P_t(x, \cdot) - P_t(x', \cdot)\|_{TV} \\ &\le \frac{1}{\sqrt{2\pi}}\,\|Q_t^{-1/2}S(t)\|\,\|x - x'\| \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_t(x, \cdot) = N(S(t)x, Q_t)" /> である（Proposition 3.2-1）。キャメロン＝マーティンの定理（Theorem 1.2-1）により、平行移動 <InlineMath math="a = S(t)(x - x') \in Q_t^{1/2}H" /> のとき、<InlineMath math="N(S(t)x', Q_t)" /> と <InlineMath math="N(S(t)x, Q_t)" /> は互いに絶対連続で、密度は <InlineMath math="\exp\bigl(\langle Q_t^{-1/2}a, Q_t^{-1/2}y\rangle - \tfrac{1}{2}\|Q_t^{-1/2}a\|^2\bigr)" /> である。2 つのガウス測度の全変動距離は、<InlineMath math="\delta = \|Q_t^{-1/2}a\|" />（マハラノビス距離）について <InlineMath math="2\Phi(\delta/2) - 1 \le \delta/\sqrt{2\pi}" />（<InlineMath math="\Phi" /> は標準正規分布関数）である。<InlineMath math="\delta \le \|Q_t^{-1/2}S(t)\|\,\|x - x'\|" /> なので、評価が従う。有界ボレル関数 <InlineMath math="\varphi" /> について、<InlineMath math="|P_t\varphi(x) - P_t\varphi(x')| \le \|\varphi\|_\infty\|P_t(x, \cdot) - P_t(x', \cdot)\|_{TV}" /> なので、<InlineMath math="P_t\varphi" /> は連続（リプシッツ）である。既約性は、<InlineMath math="Q_t" /> が単射で、<InlineMath math="N(S(t)x, Q_t)" /> の台が <InlineMath math="H" /> 全体（キャメロン＝マーティン空間 <InlineMath math="Q_t^{1/2}H" /> が稠密）であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 6.4-1 の主張が実際にどう働くかを、「熱方程式の強フェラー定数」で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-2 (熱方程式の強フェラー定数)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="A = \partial_x^2" />、<InlineMath math="q_k = 1" />（白色雑音）とする。各モードで、<InlineMath math="Q_t" /> の固有値は <InlineMath math="\dfrac{1 - e^{-2k^2t}}{2k^2}" />、<InlineMath math="S(t)" /> の固有値は <InlineMath math="e^{-k^2t}" /> で、<InlineMath math="\displaystyle \|Q_t^{-1/2}S(t)\|^2 = \displaystyle\sup_k\frac{e^{-2k^2t}\cdot2k^2}{1 - e^{-2k^2t}} = \sup_k\frac{2k^2}{e^{2k^2t} - 1}" /> である。<InlineMath math="t = 0.05,\ 0.1,\ 0.5" /> のとき、上限は <InlineMath math="k = 1" /> で達成され、約 <InlineMath math="19.02,\ 9.033,\ 1.164" /> で、平方根は <InlineMath math="4.361,\ 3.006,\ 1.079" /> である。全変動距離の評価の係数 <InlineMath math="1/\sqrt{2\pi}" /> をかけると、<InlineMath math="1.740,\ 1.199,\ 0.430" /> で、<InlineMath math="\|x - x'\|" /> が小さければ、遷移確率が近いことがわかる。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>Example 6.4-2 の強フェラー定数 <InlineMath math="\|Q_t^{-1/2}S(t)\|" />（白色雑音の熱方程式）を <InlineMath math="t" /> の関数として描いた図。<InlineMath math="t \to 0" /> で発散し、<InlineMath math="t" /> が大きくなると単調に減る。<InlineMath math="t = 0.05,\ 0.1,\ 0.5" /> での値 <InlineMath math="4.361,\ 3.006,\ 1.079" /> を点で示した。</>}>
                <FigStrongFeller />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数混合</h2>

            <p className="leading-relaxed">一意な不変測度への収束の速さは、リャプノフ関数と、マイナライゼーション（ある集合から出発した解の分布が、共通の部分を共有すること）で決まります。</p>

            <p className="leading-relaxed">不変測度が一意であることに加えて、不変測度への収束の速さも重要です。全変動距離の評価を使って、初期値の違いの影響が、時間とともに指数関数的に減衰することを示します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (指数混合の十分条件)">
                <p><InlineMath math="P_t" /> が、強フェラーかつ既約で、あるリャプノフ関数 <InlineMath math="\mathcal{V} \ge 1" />（<InlineMath math="\|x\| \to \infty" /> のとき <InlineMath math="\mathcal{V}(x) \to \infty" />）と、<InlineMath math="\gamma < 1" />、<InlineMath math="K > 0" /> について、<InlineMath math="P_t\mathcal{V} \le \gamma\mathcal{V} + K" /> が成り立つとする。このとき、一意な不変測度 <InlineMath math="\mu" /> が存在して、<InlineMath math="c > 0" />、<InlineMath math="C > 0" /> について、次が成り立つ。</p>
                <BlockMath math="\|P_t(x, \cdot) - \mu\|_{TV} \le C\,\mathcal{V}(x)\,e^{-ct}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。リャプノフ関数の条件から、解は、大きな集合 <InlineMath math="\{\mathcal{V} \le R\}" /> に、頻繁に戻る。この集合の上で、強フェラー性と既約性から、遷移確率が共通の測度（マイナライゼーション）<InlineMath math="P_t(x, \cdot) \ge \epsilon\nu(\cdot)" /> を共有する（ドゥーブの定理の定量化）。この 2 つから、ハリスの定理により、<InlineMath math="\mathcal{V}" /> で重みづけた全変動距離で、<InlineMath math="P_t" /> が縮小する。縮小の繰り返しから、指数的な収束が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.4-2 は一般的な主張なので、具体例で感触をつかみます。「1 モードの全変動距離」を見ます。</p>

            <ContentBox type="example" title="Example 6.4-3 (1 モードの全変動距離)">
                <p><InlineMath math="dx = -x\,dt + \sqrt{2}\,d\beta" /> とし、不変測度は <InlineMath math="N(0, 1)" /> である。<InlineMath math="P_t(x, \cdot) = N(e^{-t}x,\ 1 - e^{-2t})" /> で、<InlineMath math="x = 1" /> のとき、数値積分による全変動距離は、<InlineMath math="t = 1,\ 3,\ 5" /> で、約 <InlineMath math="0.1538,\ 0.01988,\ 0.00269" /> である。<InlineMath math="e^{-t}" /> との比は、<InlineMath math="0.418,\ 0.399,\ 0.399" /> で、<InlineMath math="1/\sqrt{2\pi} \approx 0.3989" /> に近づく。したがって、収束は、<InlineMath math="e^{-t}" /> のオーダーの指数的な速さで、速度は、<InlineMath math="A" /> の最小の固有値 <InlineMath math="\lambda_1 = 1" /> で決まる。</p>
            </ContentBox>

            <Figure label="Figure 6.4-2" caption={<>Example 6.4-3 の全変動距離 <InlineMath math="\|P_t(1, \cdot) - N(0, 1)\|_{TV}" /> を、<InlineMath math="t" /> の関数として描いた図（片対数）。直線 <InlineMath math="\frac{1}{\sqrt{2\pi}}e^{-t}" /> にほぼ重なる。<InlineMath math="t = 1,\ 3,\ 5" /> の値 <InlineMath math="0.1538,\ 0.01988,\ 0.00269" /> を点で示した。</>}>
                <FigTVDecay />
            </Figure>

            <ContentBox type="remark" title="平均の収束と分布の収束">
                <p>この例で、分布の収束の速さが、平均の収束 <InlineMath math="e^{-t}x" /> の速さと同じ <InlineMath math="e^{-\lambda_1t}" /> になるのは、ガウス分布の場合の特徴です。非線形な方程式でも、同じ形の評価が成り立ちますが、定数 <InlineMath math="c" /> と <InlineMath math="C" /> は、リャプノフ関数の評価から決まります。</p>
                <p>次の節では、この収束を、関数の言葉（マルコフ半群のスペクトル）で表し、スペクトルギャップと結びつけます。</p>
            </ContentBox>

            <p className="leading-relaxed">「平均の収束と分布の収束」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>強フェラー性（<InlineMath math="P_t\varphi" /> が連続）と既約性（どの開集合にも到達できる）から、ドゥーブの定理により、不変測度は高々 1 つである。</li>
                    <li>OU 過程は、<InlineMath math="S(t)H \subset Q_t^{1/2}H" /> のとき強フェラーで、全変動距離は <InlineMath math="\frac{1}{\sqrt{2\pi}}\|Q_t^{-1/2}S(t)\|\|x - x'\|" /> で抑えられる。白色雑音の熱方程式で、<InlineMath math="t = 0.1" /> のとき、<InlineMath math="\|Q_t^{-1/2}S(t)\| \approx 3.006" /> である。</li>
                    <li>リャプノフ条件と、強フェラー性・既約性から、ハリスの定理で、指数混合 <InlineMath math="\|P_t(x, \cdot) - \mu\|_{TV} \le C\mathcal{V}(x)e^{-ct}" /> が従う。1 モードの OU では、全変動距離は <InlineMath math="0.399e^{-t}" /> に近づく。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
