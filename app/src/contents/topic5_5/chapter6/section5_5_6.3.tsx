import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigTightness } from '../figures/Figures';

export default function ExistenceOfInvariantMeasures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">方程式の解を長い時間追うと、その分布は、初期値の影響を忘れて、ある確率測度に近づくことが期待されます。この極限の測度は、時間発展で不変な測度（不変測度）で、解の長時間の統計的な性質を表します。この節では、不変測度が存在することを、一般的な方法で示します。</p>

            <p className="leading-relaxed">方法は、クリロフ＝ボゴリュボフの手法と、コンパクト性（タイトネス）の組み合わせです。無限次元では、有界な集合がコンパクトとは限らないので、エネルギーの評価と、コンパクトな埋め込みを使う必要があります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ半群と不変測度</h2>

            <ContentBox type="definition" title="Definition 6.3-1 (マルコフ半群と不変測度)">
                <p>方程式の解 <InlineMath math="X^x(t)" />（初期値 <InlineMath math="x \in H" />）に対して、有界連続関数 <InlineMath math="\varphi" /> の<b>マルコフ半群</b> <InlineMath math="P_t" /> を、<InlineMath math="P_t\varphi(x) = E[\varphi(X^x(t))]" /> で定める。<InlineMath math="P_t" /> が <InlineMath math="C_b(H)" /> を <InlineMath math="C_b(H)" /> に写すとき、<b>フェラー性</b>（Feller property）をもつという。<InlineMath math="H" /> 上の確率測度 <InlineMath math="\mu" /> が<b>不変測度</b>（invariant measure）であるとは、すべての <InlineMath math="t \ge 0" /> と <InlineMath math="\varphi \in C_b(H)" /> について、<InlineMath math="\displaystyle\int P_t\varphi\,d\mu = \int\varphi\,d\mu" /> が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (オルンシュタイン＝ウーレンベック過程の不変測度)">
                <p><InlineMath math="dX = AX\,dt + dW" />（<InlineMath math="A" /> は <InlineMath math="Ae_k = -\lambda_ke_k" />、<InlineMath math="Qe_k = q_ke_k" />、<InlineMath math="\sum q_k/\lambda_k < \infty" />）では、<InlineMath math="P_t\varphi(x) = E[\varphi(S(t)x + W_A(t))]" /> で、Theorem 3.2-1 により、<InlineMath math="X^x(t) \to N(0, Q_\infty)" />（<InlineMath math="Q_\infty = \frac{1}{2}(-A)^{-1}Q" />）である。各モードの定常分散は <InlineMath math="\dfrac{q_k}{2\lambda_k}" /> で、<InlineMath math="\mu = N(0, Q_\infty)" /> が不変測度である。<InlineMath math="\lambda_k = k^2" />、<InlineMath math="q_k = 1" /> のとき、第 1 モードの分散は <InlineMath math="\dfrac{1}{2}" />、<InlineMath math="\displaystyle E\|x\|^2 = \displaystyle\sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クリロフ＝ボゴリュボフの定理</h2>

            <p className="leading-relaxed">不変測度の存在は、時間平均した分布の列が、弱収束する部分列をもつことから従います。</p>

            <p className="leading-relaxed">不変測度の存在を示すには、時間平均の測度の列を作り、その極限をとります。極限が不変になることは、時間平均が、時刻の平行移動でほとんど変わらないことから従います。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (クリロフ＝ボゴリュボフ)">
                <p><InlineMath math="P_t" /> がフェラー性をもつとする。ある <InlineMath math="x \in H" /> について、測度の族 <InlineMath math="\displaystyle \mu_T = \dfrac{1}{T}\displaystyle\int_0^T\mathcal{L}(X^x(s))\,ds" />（<InlineMath math="T \ge 1" />）が、タイト（任意の <InlineMath math="\epsilon > 0" /> に対して、コンパクト集合 <InlineMath math="K" /> が存在して、すべての <InlineMath math="T" /> で <InlineMath math="\mu_T(K) \ge 1 - \epsilon" />）であるとする。このとき、<InlineMath math="P_t" /> の不変測度が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>プロホロフの定理（ポーランド空間 <InlineMath math="H" /> 上で、タイトな族は、弱収束する部分列をもつ）により、<InlineMath math="T_n \to \infty" /> で <InlineMath math="\mu_{T_n} \to \mu" />（弱収束）となる <InlineMath math="\mu" /> が存在する。<InlineMath math="\varphi \in C_b(H)" /> と <InlineMath math="t > 0" /> について、<InlineMath math="P_t" /> の半群性から、次の評価が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\Bigl|\int P_t\varphi\,d\mu_T - \int\varphi\,d\mu_T\Bigr| \\ &= \frac{1}{T}\Bigl|\int_T^{T+t}E\varphi(X^x(s))\,ds \\ &\qquad - \int_0^tE\varphi(X^x(s))\,ds\Bigr| \\ &\le \frac{2t\|\varphi\|_\infty}{T} \end{aligned}" />
                <p>フェラー性により <InlineMath math="P_t\varphi \in C_b(H)" /> なので、<InlineMath math="T = T_n \to \infty" /> で、左辺の積分は、それぞれ <InlineMath math="\displaystyle\int P_t\varphi\,d\mu" /> と <InlineMath math="\displaystyle\int\varphi\,d\mu" /> に収束し、右辺は <InlineMath math="0" /> に収束する。したがって、<InlineMath math="\displaystyle\int P_t\varphi\,d\mu = \int\varphi\,d\mu" /> で、<InlineMath math="\mu" /> は不変測度である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.3-1 の主張が実際にどう働くかを、「時間平均の評価」で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-2 (時間平均の評価)">
                <p><InlineMath math="|\varphi| \le 1" /> の関数 <InlineMath math="\varphi" /> で、<InlineMath math="t = 1" /> のとき、評価の右辺は <InlineMath math="\dfrac{2}{T}" /> で、<InlineMath math="T = 10,\ 100,\ 1000" /> のとき、<InlineMath math="0.2,\ 0.02,\ 0.002" /> である。時間平均 <InlineMath math="\mu_T" /> が、<InlineMath math="T" /> が大きくなると、近似的に不変であることを定量的に表す。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">タイトネスとコンパクト性</h2>

            <p className="leading-relaxed">無限次元で、タイトネスを確かめるには、解が、小さな空間に入るという評価と、その空間の <InlineMath math="H" /> へのコンパクトな埋め込みを使います。</p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (コンパクトな埋め込み)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="V = H_0^1(0, \pi)" />（<InlineMath math="\displaystyle \|v\|_V^2 = \sum_kk^2a_k^2" />、<InlineMath math="v = \sum a_ke_k" />）とする。このとき、集合 <InlineMath math="K_R = \{v : \|v\|_V \le R\}" /> は、<InlineMath math="H" /> でコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> は完備なので、<InlineMath math="K_R" /> が全有界であることを示せばよい。<InlineMath math="v \in K_R" /> と <InlineMath math="n \ge 1" /> について、<InlineMath math="\displaystyle\sum_{k > n}a_k^2 \le \frac{1}{n^2}\sum_{k > n}k^2a_k^2 \le \frac{R^2}{n^2}" /> である。したがって、<InlineMath math="\epsilon > 0" /> に対して、<InlineMath math="n > R/\epsilon" /> ととれば、すべての <InlineMath math="v \in K_R" /> が、最初の <InlineMath math="n" /> 成分への射影から <InlineMath math="\epsilon" /> 以内にある。射影像は、有限次元の有界集合なので全有界で、<InlineMath math="K_R" /> も全有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 6.3-1 は一般的な主張なので、具体例で感触をつかみます。「コンパクト性の評価」を見ます。</p>

            <ContentBox type="example" title="Example 6.3-3 (コンパクト性の評価)">
                <p><InlineMath math="R = 10" />、<InlineMath math="n = 50" /> のとき、<InlineMath math="K_{10}" /> の元の、第 <InlineMath math="51" /> 成分以降の <InlineMath math="L^2" /> ノルムの 2 乗は、<InlineMath math="\dfrac{R^2}{n^2} = \dfrac{100}{2500} = 0.04" /> 以下である。<InlineMath math="n = 100" /> では <InlineMath math="0.01" /> となり、周波数を上げると、残りの寄与が小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">エネルギー評価と合わせて、非線形な方程式の不変測度の存在が示せます。</p>

            <p className="leading-relaxed">非線形熱方程式の不変測度は、前の定理の条件を、解のモーメント評価と、コンパクトな埋め込みで確かめて得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (非線形熱方程式の不変測度)">
                <p><InlineMath math="H = L^2(0, \pi)" /> とし、<InlineMath math="dX = (AX + F(X))\,dt + dW" />（<InlineMath math="A = \partial_x^2" />）で、<InlineMath math="F : H \to H" /> がリプシッツ連続、かつ散逸的（<InlineMath math="\langle F(x), x\rangle \le 0" />）であり、<InlineMath math="\mathrm{Tr}\,Q = \sum q_k < \infty" /> とする。このとき、不変測度が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 により、解が存在し、初期値についてリプシッツ連続（グロンウォールの不等式による）なので、<InlineMath math="P_t" /> はフェラー性をもつ。<InlineMath math="x = 0" /> から出発する解について、伊藤の公式（Theorem 2.3-1）を <InlineMath math="\|X\|^2" /> に適用すると、<InlineMath math="\dfrac{d}{dt}E\|X\|^2 = -2E\|X\|_V^2 + 2E\langle F(X), X\rangle + \mathrm{Tr}\,Q \le -2E\|X\|_V^2 + \mathrm{Tr}\,Q" /> が成り立つ。<InlineMath math="[0, T]" /> で積分して、<InlineMath math="E\|X(T)\|^2 \ge 0" /> を使うと、<InlineMath math="\displaystyle \dfrac{1}{T}\displaystyle\int_0^TE\|X(s)\|_V^2\,ds \le \dfrac{\mathrm{Tr}\,Q}{2}" /> が得られる。</p>
                <p>すなわち、<InlineMath math="\mu_T(\|x\|_V > R) \le \dfrac{\mathrm{Tr}\,Q}{2R^2}" /> で、チェビシェフの不等式から、<InlineMath math="\mu_T(K_R) \ge 1 - \dfrac{\mathrm{Tr}\,Q}{2R^2}" />（<InlineMath math="T" /> によらない）である。Lemma 6.3-1 により、<InlineMath math="K_R" /> は <InlineMath math="H" /> でコンパクトなので、<InlineMath math="\{\mu_T\}" /> はタイトである。Theorem 6.3-1 により、不変測度が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 6.3-2 の結論を確かめてみましょう。次の例（具体的な非線形項）です。</p>

            <ContentBox type="example" title="Example 6.3-4 (具体的な非線形項)">
                <p><InlineMath math="F(x) = -\arctan x" />（各点ごと）は、リプシッツ連続（定数 <InlineMath math="1" />）で、<InlineMath math="\displaystyle \langle F(x), x\rangle = -\displaystyle\int_0^\pi x(y)\arctan x(y)\,dy \le 0" /> なので、Theorem 6.3-2 の条件を満たす。<InlineMath math="q_k = k^{-2}" /> のとき、<InlineMath math="\mathrm{Tr}\,Q = \dfrac{\pi^2}{6}" /> で、<InlineMath math="\displaystyle \dfrac{1}{T}\displaystyle\int_0^TE\|X\|_V^2\,ds \le \dfrac{\pi^2}{12} \approx 0.8225" /> である。<InlineMath math="R = 3" /> では <InlineMath math="\mu_T(\|x\|_V > 3) \le \dfrac{0.8225}{9} \approx 0.0914" />、<InlineMath math="R = 10" /> では <InlineMath math="\dfrac{0.8225}{100} \approx 0.0082" /> である。線形の場合（Example 6.3-1）の定常値 <InlineMath math="\dfrac{1}{2}\mathrm{Tr}\,Q = 0.8225" /> と同じ値が、評価の上限となっている。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>Example 6.3-4 のタイトネスの評価 <InlineMath math="\mu_T(\|x\|_V > R) \le 0.8225/R^2" /> を、<InlineMath math="R" /> の関数として描いた図。<InlineMath math="R = 3" /> で <InlineMath math="0.0914" />、<InlineMath math="R = 10" /> で <InlineMath math="0.0082" /> である。コンパクト集合 <InlineMath math="K_R" /> の外側の確率が、<InlineMath math="R" /> とともに <InlineMath math="R^{-2}" /> で小さくなる。</>}>
                <FigTightness />
            </Figure>

            <ContentBox type="remark" title="不変測度の存在と一意性">
                <p>クリロフ＝ボゴリュボフの定理は、不変測度の存在だけを保証し、一意性は示しません。一意でない例は、<InlineMath math="A = 0" />、<InlineMath math="F = 0" />、<InlineMath math="W = 0" /> の、自明な方程式で、すべての点が不動点で、不変測度が無数にあります。一意性は、ノイズが十分に「広く」作用し、解が各点から各点へ到達できることが必要で、これが次の節の、強フェラー性と既約性の条件です。</p>
                <p>次の節では、これらの条件のもとで、不変測度の一意性と、指数的な収束（指数混合）を示します。</p>
            </ContentBox>

            <p className="leading-relaxed">「不変測度の存在と一意性」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マルコフ半群 <InlineMath math="P_t\varphi(x) = E\varphi(X^x(t))" />、不変測度は <InlineMath math="\int P_t\varphi\,d\mu = \int\varphi\,d\mu" /> を満たす測度である。</li>
                    <li>クリロフ＝ボゴリュボフの定理: フェラー性と、時間平均 <InlineMath math="\mu_T" /> のタイトネスから、不変測度が存在する。</li>
                    <li><InlineMath math="V = H_0^1" /> の球 <InlineMath math="K_R" /> は <InlineMath math="L^2" /> でコンパクト。エネルギー評価 <InlineMath math="\frac{1}{T}\int E\|X\|_V^2 \le \mathrm{Tr}\,Q/2" /> から、タイトネスが従い、不変測度が存在する。<InlineMath math="q_k = k^{-2}" /> で上限は <InlineMath math="\pi^2/12 \approx 0.8225" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
