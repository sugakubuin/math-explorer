import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41923 } from '../figures/Figures';

export default function StochasticControl() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、やめる時刻だけを選びました。より一般には、過程の動きそのものを途中の観測に応じて調整できます。資産の運用比率、装置への入力、在庫の発注量などを、時々刻々決める問題です。</p>

            <p className="leading-relaxed">考え方は同じで、残りの時間の最良の値を現在の状態の関数と見ます。短い時間の後の価値と比べると、この関数が満たす偏微分方程式が得られます。この節では方程式と、解が実際に最適値を与えることを確かめる定理を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制御問題と価値関数</h2>

            <p className="leading-relaxed">制御 <InlineMath math="\alpha" /> は適合した過程で、状態は次の方程式に従うとします。</p>

            <BlockMath math="dX_t = b(X_t, \alpha_t) \, dt + \sigma(X_t, \alpha_t) \, dB_t" />

            <ContentBox type="definition" title="Definition 6.2-1 (価値関数)">
                <p>費用の割合 <InlineMath math="f(x,a)" /> と終端の費用 <InlineMath math="g(x)" /> に対して、時刻 <InlineMath math="t" /> に状態 <InlineMath math="x" /> から出発する費用を次で定める。</p>
                <BlockMath math="J(t,x,\alpha) = E\Big[ \int_t^T f(X_s, \alpha_s) \, ds + g(X_T) \Big]" />
                <p className="mt-2">方程式の解があり期待値が定まる制御（許容制御）全体にわたる下限 <InlineMath math="v(t,x)" /> を、<b>価値関数</b>（value function）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (制御しない場合)">
                <p><InlineMath math="dX = \alpha \, dt + dB" />、<InlineMath math="f = a^2" />、<InlineMath math="g = x^2" /> とする。<InlineMath math="\alpha = 0" /> の費用は <InlineMath math="E (x + B_{T-t})^2 = x^2 + T - t" /> である。最適な制御は、これより小さい値を与えるはずである。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="L^a" /> を、制御の値を <InlineMath math="a" /> に固定したときの生成作用素とします。価値関数が滑らかならば、次の方程式を満たすことが形式的な議論で期待されます。</p>

            <BlockMath math="\partial_t v + \inf_a \big( L^a v + f(x,a) \big) = 0" />

            <p className="leading-relaxed">これを<b>ハミルトン・ヤコビ・ベルマン方程式</b>（HJB方程式）といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">検証定理</h2>

            <p className="leading-relaxed">形式的な導出を正当化するかわりに、方程式の解を見つけてから、それが価値関数であることを確かめる方法があります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (検証定理)">
                <p><InlineMath math="w \in C^{1,2}" /> が HJB方程式と <InlineMath math="w(T,x) = g(x)" /> を満たし、各許容制御について <InlineMath math="\sigma \, \partial_x w" /> の確率積分がマルチンゲールであるとする。このとき <InlineMath math="w \leq v" /> である。さらに、下限を達成する <InlineMath math="a^*(t,x)" /> を <InlineMath math="\alpha_t = a^*(t, X_t)" /> とした制御が許容されるならば、<InlineMath math="w = v" /> で、この制御が最適である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の許容制御について、伊藤の公式の期待値をとると</p>
                <BlockMath math="E g(X_T) - w(t,x) = E \int_t^T (\partial_t w + L^{\alpha_s} w) \, ds" />
                <p className="mt-2">となる。方程式より <InlineMath math="\partial_t w + L^a w \geq -f(x,a)" /> だから、<InlineMath math="w(t,x) \leq J(t,x,\alpha)" /> である。<InlineMath math="\alpha = a^*" /> では不等式が等号になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の使い方は、解の形を予想して代入し、常微分方程式に帰着させるのが典型です。</p>

            <ContentBox type="example" title="Example 6.2-2 (線形2次の制御)">
                <p><InlineMath math="dX = \alpha \, dt + dB" />、<InlineMath math="f = a^2" />、<InlineMath math="g = x^2" /> とする。<InlineMath math="a" /> についての下限は <InlineMath math="a = -\partial_x w / 2" /> で達成される。<InlineMath math="w = P(t) x^2 + q(t)" /> を代入すると <InlineMath math="P' = P^2" />、<InlineMath math="q' = -P" /> で</p>
                <BlockMath math="w = \frac{x^2}{1 + T - t} + \log(1 + T - t)" />
                <p className="mt-2">を得る。最適制御は <InlineMath math="\alpha = -X / (1 + T - t)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>線形2次の制御。制御した道は、残り時間が少なくなるほど強く原点に引き戻される。</>}>
                <Fig41923 />
            </Figure>

            <p className="leading-relaxed"><InlineMath math="T = 1" />、<InlineMath math="x = 1" /> では、最適値は <InlineMath math="0.5 + \log 2 \approx 1.19" /> で、制御しない場合の <InlineMath math="2" /> よりかなり小さくなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">資産運用への応用</h2>

            <p className="leading-relaxed">金融の運用問題は、制御問題の代表例です。</p>

            <ContentBox type="example" title="Example 6.2-3 (対数効用の最適な投資比率)">
                <p>安全資産の金利を <InlineMath math="r" />、危険資産の係数を <InlineMath math="\mu, \sigma" /> とし、資産のうち割合 <InlineMath math="\pi_t" /> を危険資産に投じる。資産 <InlineMath math="W" /> の対数は</p>
                <BlockMath math="\begin{aligned} \log W_T &= \log W_0 + \int_0^T \pi \sigma \, dB \\ &\quad + \int_0^T \Big( r + \pi (\mu - r) - \frac{\pi^2 \sigma^2}{2} \Big) dt \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\pi" /> が有界ならば確率積分の平均は <InlineMath math="0" /> で、各時刻の2次式を最大にする <InlineMath math="\pi = (\mu - r) / \sigma^2" /> が最適である。</p>
            </ContentBox>

            <p className="leading-relaxed">この比率は、マートン比率やケリー基準と呼ばれます。期待収益が高いほど多く投じ、変動が大きいほど控えます。</p>

            <ContentBox type="remark" title="滑らかでない価値関数">
                <p>価値関数は、一般には2回微分できません。そのような場合には、粘性解という弱い意味の解を考えると、価値関数が HJB方程式のただ1つの解であることを示せます。</p>
            </ContentBox>

            <p className="leading-relaxed">最適停止と確率制御は、どちらも後ろ向きに価値を定めるという同じ原理に基づいています。</p>

            <p className="leading-relaxed">方程式を解けない場合でも、価値関数の形を近似して制御を改良していく数値的な方法があります。強化学習の多くは、この考え方と結びついています。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>価値関数は、残り時間の最良の費用を状態の関数として表す。</li>
                    <li>HJB方程式は、制御について下限をとった偏微分方程式である。</li>
                    <li>滑らかな解が見つかれば、検証定理で最適性が確認できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
