import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420j } from '../figures/Figures';

export default function Sufficiency() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">コインを100回投げて表の確率を推定するとき、表裏の並び順を記録する必要があるでしょうか。直感的には、表の回数だけで十分です。並び順は、確率について何も教えてくれないように思えます。</p>

            <p className="leading-relaxed">この直感を正確にしたのが十分統計量の概念です。統計量の値を知った後では、データの残りの部分の分布がパラメータによらない、という条件で定めます。この節では定義を与え、密度の形だけを見て判定できる定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と例</h2>

            <p className="leading-relaxed">条件付き確率は、第1章の前提である確率論の条件付き期待値で表します。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (十分統計量)">
                <p>統計量 <InlineMath math="T = T(X)" /> が <InlineMath math="\theta" /> に対して<b>十分</b>（sufficient）であるとは、任意の可測集合 <InlineMath math="A" /> に対して、<InlineMath math="\theta" /> によらない可測関数 <InlineMath math="q_A" /> があって、すべての <InlineMath math="\theta" /> で次が成り立つことをいう。</p>
                <BlockMath math="P_\theta(X \in A \mid T) = q_A(T)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (表の回数)">
                <p>ベルヌーイ標本で <InlineMath math="T = X_1 + \dots + X_n" /> とする。表の回数が <InlineMath math="t" /> である列 <InlineMath math="x" /> の確率は <InlineMath math="\theta^t (1-\theta)^{n-t}" /> で、どれも同じである。よって <InlineMath math="T = t" /> のもとで、列は <InlineMath math="\binom{n}{t}" /> 通りの中から等確率に現れ、<InlineMath math="\theta" /> によらない。</p>
            </ContentBox>

            <p className="leading-relaxed">この例は、標本空間を <InlineMath math="T" /> の値で区切ると、各区画の中の確率の配分がパラメータに依存しない、と言いかえられます。下の図は3回投げた場合です。</p>

            <Figure label="Figure 2.5-1" caption={<>3回投げの8通りの結果を表の回数でまとめる</>}>
                <Fig420j />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">支配測度の取りかえ</h2>

            <p className="leading-relaxed">分解定理の証明には、族全体をよく代表する確率測度を作る必要があります。</p>

            <ContentBox type="lemma" title="Lemma 2.5-1 (可算個の分布による代表)">
                <p><InlineMath math="\nu" /> に支配された族 <InlineMath math="\{ P_\theta \}" /> に対して、可算個の <InlineMath math="\theta_i" /> と正の数 <InlineMath math="c_i" />（和は <InlineMath math="1" />）があり、<InlineMath math="\displaystyle \lambda = \sum c_i P_{\theta_i}" /> についてすべての <InlineMath math="P_\theta" /> が絶対連続になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\nu" /> を同値な有限測度に取りかえてよい。集合 <InlineMath math="\{ p_\theta > 0 \}" /> の可算和の <InlineMath math="\nu" /> 測度の上限をとると、上限は可算和をさらに合併することで達成される。それを <InlineMath math="\displaystyle S_0 = \bigcup \{ p_{\theta_i} > 0 \}" /> とする。最大性より、どの <InlineMath math="\theta" /> でも <InlineMath math="\nu(\{ p_\theta > 0 \} \setminus S_0) = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="c_i = 2^{-i}" />（有限個なら正規化する）とする。<InlineMath math="\lambda(N) = 0" /> ならば、各 <InlineMath math="i" /> で <InlineMath math="\nu(N \cap \{ p_{\theta_i} > 0 \}) = 0" /> だから <InlineMath math="\nu(N \cap S_0) = 0" /> である。よって <InlineMath math="P_\theta(N \cap S_0) = 0" /> で、<InlineMath math="S_0" /> の外は <InlineMath math="P_\theta" /> の零集合だから <InlineMath math="P_\theta(N) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分解定理</h2>

            <ContentBox type="theorem" title="Theorem 2.5-1 (フィッシャー＝ネイマンの分解定理)">
                <p><InlineMath math="\nu" /> に支配されたモデルで、<InlineMath math="T" /> が十分であることと、非負の可測関数 <InlineMath math="g_\theta, h" /> があって次の分解が <InlineMath math="\nu" /> についてほとんど至るところ成り立つことは同値である。</p>
                <BlockMath math="p_\theta(x) = g_\theta(T(x)) \, h(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前の補題の <InlineMath math="\lambda" /> をとる。<InlineMath math="\lambda" /> のもとでの期待値を <InlineMath math="E_\lambda" /> と書く。</p>
                <p className="mt-2">分解があるとする。<InlineMath math="\displaystyle k = \sum c_i g_{\theta_i}" /> とおくと <InlineMath math="d\lambda/d\nu = k(T) h" /> だから、<InlineMath math="dP_\theta/d\lambda = r_\theta(T)" />、<InlineMath math="r_\theta = g_\theta / k" /> となる。<InlineMath math="q = \lambda(X \in A \mid T)" /> とすると、<InlineMath math="T" /> の任意の可測集合 <InlineMath math="B" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} & P_\theta(X \in A, \, T \in B) \\ &= E_\lambda [ r_\theta(T) 1_B(T) 1_A(X) ] \\ &= E_\lambda [ r_\theta(T) 1_B(T) q ] \\ &= E_\theta [ 1_B(T) q ] \end{aligned}" />
                <p className="mt-2">よって <InlineMath math="q" /> は <InlineMath math="\theta" /> によらない条件付き確率である。</p>
                <p className="mt-2">逆に十分とする。上の <InlineMath math="q_A" /> は、混合をとることで <InlineMath math="\lambda(X \in A \mid T)" /> にもなる。<InlineMath math="\lambda" /> に関する <InlineMath math="T" /> の分布についての <InlineMath math="P_\theta" /> の <InlineMath math="T" /> の分布の密度を <InlineMath math="r_\theta" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} P_\theta(X \in A) &= E_\theta q_A(T) \\ &= E_\lambda [ r_\theta(T) q_A(T) ] \\ &= E_\lambda [ r_\theta(T) 1_A(X) ] \end{aligned}" />
                <p className="mt-2">したがって <InlineMath math="dP_\theta/d\lambda = r_\theta(T)" /> で、<InlineMath math="h = d\lambda/d\nu" /> とおけば <InlineMath math="p_\theta = r_\theta(T) h" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を使えば、条件付き分布を計算せずに、密度を眺めるだけで十分性が分かります。</p>

            <ContentBox type="example" title="Example 2.5-2 (正規分布と一様分布)">
                <p>正規標本の密度は <InlineMath math="\displaystyle \sum x_i" /> と <InlineMath math="\displaystyle \sum x_i^2" /> を通してだけ <InlineMath math="(\mu, v)" /> に関わるので、この組は十分である。区間 <InlineMath math="(0, \theta)" /> の一様分布では、密度は <InlineMath math="\theta^{-n}" /> に <InlineMath math="\max x_i \leq \theta" /> の指示関数を掛けたものだから、最大値が十分統計量である。</p>
            </ContentBox>

            <p className="leading-relaxed">指数型分布族では、密度の形そのものが分解になっているので、<InlineMath math="\displaystyle \sum T(X_i)" /> は常に十分です。</p>

            <p className="leading-relaxed">十分統計量の1対1の関数も十分です。したがって正規標本では、<InlineMath math="(\bar{X}, S^2)" /> を使っても同じことです。</p>

            <ContentBox type="remark" title="最小十分統計量">
                <p>データ全体はいつでも十分ですが、要約になっていません。十分統計量の中で最も粗いものを最小十分統計量といいます。密度の比 <InlineMath math="p_\theta(x)/p_\theta(y)" /> が <InlineMath math="\theta" /> によらないことと <InlineMath math="T(x) = T(y)" /> が同値になるとき、<InlineMath math="T" /> は最小十分になります。</p>
            </ContentBox>

            <p className="leading-relaxed">十分性は、モデルに対して定まる性質です。同じ統計量でも、考える分布の族を広げると十分でなくなることがあります。たとえば表の回数は、各回が独立で確率が同じというモデルでは十分ですが、確率が回ごとに変わる可能性まで考えるなら、どの回に表が出たかも情報をもちます。データを要約して捨てる前に、仮定したモデルを点検しておくことが大切です。</p>

            <p className="leading-relaxed">次の節では、十分統計量を使って不偏推定量を改良します。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>十分統計量は、値を知れば残りのデータの分布がパラメータによらない統計量である。</li>
                    <li>支配されたモデルでは、密度が <InlineMath math="g_\theta(T(x)) h(x)" /> と分解されることが十分性と同値である。</li>
                    <li>指数型分布族の統計量の和は十分統計量である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
