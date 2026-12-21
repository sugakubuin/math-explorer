import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function InformationGeometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率分布の全体は、1 つの空間とみなせます。たとえば、ベルヌーイ分布の全体は、パラメータ <InlineMath math="p \in (0, 1)" /> で表される曲線で、正規分布の全体は、<InlineMath math="(\mu, \sigma)" /> で表される曲面です。この空間に、距離のような構造を入れて、幾何学の道具で、確率分布の性質を調べる分野を、<b>情報幾何</b>といいます。この節では、その入門として、構造の中心にある 2 つの量を調べます。</p>

            <p className="leading-relaxed">1 つ目は、パラメータを少し動かしたとき、分布がどれだけ変わるかを測る、フィッシャー情報量行列です。2 つ目は、KL ダイバージェンスに関する、ピタゴラスの定理です。指数型分布族の空間では、ユークリッド空間の直角三角形と同じ形の等式が成り立ち、それが、「制約のもとで最も近い分布を求める」問題の解を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィッシャー情報量行列</h2>

            <p className="leading-relaxed">パラメータ <InlineMath math="\theta = (\theta_1, \ldots, \theta_k)" /> をもつ分布の族 <InlineMath math="\{p_\theta\}" /> を考えます。ここでは、<InlineMath math="p_\theta(x) > 0" /> で、<InlineMath math="\theta" /> について何回でも微分できるとします。有限集合上の確率質量関数を扱いますが、連続分布の場合は、和を積分に替えれば、同じ定義と性質が成り立ちます。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (スコア関数とフィッシャー情報量行列)">
                <p><InlineMath math="s_i(x; \theta) = \dfrac{\partial}{\partial \theta_i} \ln p_\theta(x)" /> を、<b>スコア関数</b>（score function）という。そのベクトル <InlineMath math="s = (s_1, \ldots, s_k)" /> について、<InlineMath math="k \times k" /> 行列</p>
                <BlockMath math="g_{ij}(\theta) = E_\theta\bigl[ s_i(X; \theta)\, s_j(X; \theta) \bigr]" />
                <p>を、<b>フィッシャー情報量行列</b>（Fisher information matrix）という。</p>
            </ContentBox>

            <p className="leading-relaxed">スコア関数の期待値は 0 です。実際、<InlineMath math="\displaystyle E_\theta[s_i] = \sum_x \partial_i p_\theta(x) = \partial_i \sum_x p_\theta(x) = \partial_i 1 = 0" /> です。したがって、<InlineMath math="g_{ij}" /> は、スコア関数の共分散行列でもあり、半正定値です。</p>

            <ContentBox type="example" title="Example 6.2-1 (ベルヌーイ分布と正規分布のフィッシャー情報量)">
                <p>(1) ベルヌーイ分布 <InlineMath math="p_p(x) = p^x (1 - p)^{1-x}" /> では、スコア関数は <InlineMath math="s(x; p) = \dfrac{x}{p} - \dfrac{1 - x}{1 - p}" /> で、次のとおりである。</p>
                <BlockMath math="g(p) = p \cdot \frac{1}{p^2} + (1 - p) \cdot \frac{1}{(1 - p)^2} = \frac{1}{p(1 - p)}" />
                <p>(2) 正規分布 <InlineMath math="N(\mu, \sigma^2)" />（パラメータを <InlineMath math="(\mu, \sigma)" /> とする）では、<InlineMath math="Z = (X - \mu)/\sigma" /> とおくと、スコア関数は <InlineMath math="s_\mu = Z/\sigma" />、<InlineMath math="s_\sigma = (Z^2 - 1)/\sigma" /> である。<InlineMath math="E[Z^2] = 1" />、<InlineMath math="E[Z(Z^2 - 1)] = 0" />、<InlineMath math="E[(Z^2 - 1)^2] = 3 - 2 + 1 = 2" /> より、次を得る。</p>
                <BlockMath math="g(\mu, \sigma) = \begin{pmatrix} 1/\sigma^2 & 0 \\ 0 & 2/\sigma^2 \end{pmatrix}" />
            </ContentBox>

            <p className="leading-relaxed">フィッシャー情報量行列は、パラメータを少しずらしたときの、KL ダイバージェンスの大きさを決めます。これが、この行列を、分布の空間の「距離の測り方」（計量）とみなせる理由です。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (KL ダイバージェンスの 2 次近似)">
                <p><InlineMath math="\delta \in \mathbb{R}^k" /> が小さいとき、次が成り立つ。</p>
                <BlockMath math="D(p_\theta \,\|\, p_{\theta + \delta}) = \frac{1}{2}\, \delta^\top g(\theta)\, \delta + O(|\delta|^3)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle F(\delta) = D(p_\theta \,\|\, p_{\theta + \delta}) = \sum_x p_\theta(x) \bigl( \ln p_\theta(x) - \ln p_{\theta + \delta}(x) \bigr)" /> を、<InlineMath math="\delta = 0" /> のまわりでテイラー展開する。<InlineMath math="F(0) = 0" /> である。1 階微分は、<InlineMath math="\displaystyle \partial_{\delta_i} F(0) = -\sum_x p_\theta(x)\, s_i(x; \theta) = -E_\theta[s_i] = 0" /> である。</p>
                <p className="mt-2">2 階微分は、<InlineMath math="\partial_{\delta_i} \partial_{\delta_j} F(0) = -E_\theta\bigl[ \partial_i \partial_j \ln p_\theta \bigr]" /> である。ここで、<InlineMath math="\partial_i \partial_j \ln p = \dfrac{\partial_i \partial_j p}{p} - s_i s_j" /> であり、<InlineMath math="\displaystyle E_\theta\bigl[ \dfrac{\partial_i \partial_j p}{p} \bigr] = \sum_x \partial_i \partial_j p_\theta(x) = \partial_i \partial_j 1 = 0" /> なので、<InlineMath math="\partial_{\delta_i} \partial_{\delta_j} F(0) = E_\theta[s_i s_j] = g_{ij}(\theta)" /> である。したがって、<InlineMath math="F(\delta) = \frac{1}{2} \delta^\top g\, \delta + O(|\delta|^3)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">2 次近似の精度を、ベルヌーイ分布で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-2 (ベルヌーイ分布の近似の精度)">
                <p><InlineMath math="p = 1/2" />、<InlineMath math="\delta = 0.01" /> とする。<InlineMath math="g(1/2) = 1/(1/2 \cdot 1/2) = 4" /> なので、2 次近似は <InlineMath math="\frac{1}{2} \cdot 4 \cdot 0.01^2 = 0.000200" /> である。一方、正確な値は次のとおりである。</p>
                <BlockMath math="D = \frac{1}{2} \ln \frac{0.5}{0.51} + \frac{1}{2} \ln \frac{0.5}{0.49} = \frac{1}{2} \ln \frac{0.25}{0.2499} \approx 0.00020004" />
                <p>近似と正確な値は、有効数字 4 桁まで一致する。誤差は <InlineMath math="O(\delta^3)" /> の約 <InlineMath math="4 \times 10^{-8}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対平坦構造</h2>

            <p className="leading-relaxed">指数型分布族では、分布を指定するパラメータが、2 通りあります。1 つは自然パラメータ <InlineMath math="\theta" />、もう 1 つは、<InlineMath math="T" /> の期待値で定まる期待値パラメータ <InlineMath math="\eta" /> です。両者は、対数分配関数 <InlineMath math="A" /> の微分でつながっています。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (期待値パラメータ)">
                <p>指数型分布族 <InlineMath math="p_\theta = h\, e^{\theta \cdot T - A(\theta)}" /> について、次で定まる <InlineMath math="\eta" /> を、<b>期待値パラメータ</b>（expectation parameter）という。</p>
                <BlockMath math="\eta = \nabla A(\theta) = E_\theta[T]" />
                <p>分布の空間で、<InlineMath math="\theta" /> が 1 次式で動く曲線 <InlineMath math="\theta(t) = \theta_0 + t v" /> を <b>e 直線</b>（指数型の直線）、<InlineMath math="\eta" /> が 1 次式で動く曲線を <b>m 直線</b>（混合型の直線）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (ベルヌーイ分布の 2 つの座標)">
                <p>ベルヌーイ分布では、自然パラメータは <InlineMath math="\theta = \ln \dfrac{p}{1 - p}" />（ロジット）で、期待値パラメータは <InlineMath math="\eta = A'(\theta) = p" /> である（Example 6.1-4）。<InlineMath math="p = 1/2, 3/4, 0.9" /> に対して、<InlineMath math="\theta = 0,\, \ln 3 \approx 1.10,\, \ln 9 \approx 2.20" /> である。e 直線は、<InlineMath math="\theta" /> の等間隔の動き、m 直線は、<InlineMath math="p" /> の等間隔の動き（2 つの分布の混合）である。</p>
            </ContentBox>

            <p className="leading-relaxed">2 つの座標は、無関係ではありません。<InlineMath math="\theta" /> から <InlineMath math="\eta" /> への写像の微分が、フィッシャー情報量行列になる、という、美しい関係があります。ここでは、<InlineMath math="T_1, \ldots, T_k" /> が 1 次従属でない（<InlineMath math="v \cdot T(x)" /> が定数になる <InlineMath math="v \ne 0" /> がない）、無駄のない表し方を仮定します。</p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (フィッシャー情報量行列と座標変換)">
                <p>有限集合上の、無駄のない指数型分布族で、次が成り立つ。</p>
                <p>(1) <InlineMath math="\theta" /> を座標としたフィッシャー情報量行列は、<InlineMath math="g(\theta) = \nabla^2 A(\theta) = \mathrm{Cov}_\theta(T)" /> で、正定値である。</p>
                <p>(2) 写像 <InlineMath math="\theta \mapsto \eta = \nabla A(\theta)" /> は単射で、そのヤコビ行列は <InlineMath math="g(\theta)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\ln p_\theta(x) = \ln h(x) + \theta \cdot T(x) - A(\theta)" /> なので、スコア関数は <InlineMath math="s(x; \theta) = T(x) - \nabla A(\theta)" /> である。Proposition 6.1-1 により、<InlineMath math="\nabla A(\theta) = E_\theta[T]" /> なので、<InlineMath math="g(\theta) = E_\theta\bigl[ (T - E_\theta T)(T - E_\theta T)^\top \bigr] = \mathrm{Cov}_\theta(T) = \nabla^2 A(\theta)" /> である。<InlineMath math="v^\top \mathrm{Cov}_\theta(T) v = \mathrm{Var}_\theta(v \cdot T)" /> が 0 になるのは、<InlineMath math="v \cdot T" /> が定数のときだけで、仮定により <InlineMath math="v = 0" /> に限るので、正定値である。</p>
                <p className="mt-2">(2) <InlineMath math="\theta \mapsto \nabla A(\theta)" /> のヤコビ行列は <InlineMath math="\nabla^2 A(\theta) = g(\theta)" /> で、正定値である。したがって <InlineMath math="A" /> は狭義凸で、<InlineMath math="\theta \ne \theta'" /> なら <InlineMath math="(\nabla A(\theta) - \nabla A(\theta')) \cdot (\theta - \theta') > 0" /> となり、<InlineMath math="\nabla A(\theta) \ne \nabla A(\theta')" /> である。よって単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">座標変換の公式を、ベルヌーイ分布で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-4 (ベルヌーイ分布での確認)">
                <p>ベルヌーイ分布では、<InlineMath math="\eta = p = e^\theta/(1 + e^\theta)" /> なので、<InlineMath math="\partial \eta/\partial \theta = p(1 - p)" /> である。一方、<InlineMath math="\theta" /> を座標としたフィッシャー情報量は、<InlineMath math="p" /> を座標としたもの <InlineMath math="1/(p(1 - p))" /> を、座標変換 <InlineMath math="dp/d\theta = p(1 - p)" /> の 2 乗で変換したもので、次のとおりである。</p>
                <BlockMath math="g(\theta) = \frac{1}{p(1 - p)} \cdot \bigl( p(1 - p) \bigr)^2 = p(1 - p)" />
                <p>これは <InlineMath math="\partial \eta/\partial \theta" /> と一致し、Proposition 6.2-2 のとおりである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ピタゴラスの定理</h2>

            <p className="leading-relaxed">指数型分布族の空間の、最も重要な性質が、KL ダイバージェンスに関するピタゴラスの定理です。<InlineMath math="T" /> の期待値が指定された値になる分布の集合 <InlineMath math="L = \{p : E_p[T] = c\}" /> は、確率の空間の中の「平坦な（m 型の）部分空間」です。基準となる分布 <InlineMath math="r" /> から、この部分空間までの「最短距離」を実現する点 <InlineMath math="q^*" /> は、<InlineMath math="r" /> を指数型にゆがめた分布で、<InlineMath math="L" /> の他のどの点と <InlineMath math="r" /> の間の距離も、<InlineMath math="q^*" /> を経由した 2 辺の和に分解されます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (KL ダイバージェンスのピタゴラスの定理)">
                <p>有限集合 <InlineMath math="\mathcal{X}" /> 上で、<InlineMath math="r(x) > 0" /> の確率質量関数 <InlineMath math="r" /> と、関数 <InlineMath math="T = (T_1, \ldots, T_k)" />、ベクトル <InlineMath math="c" /> をとり、<InlineMath math="L = \{ p : E_p[T] = c \}" /> とおく。ある <InlineMath math="\theta" /> について、</p>
                <BlockMath math="q^*(x) = \frac{r(x)\, e^{\theta \cdot T(x)}}{\sum_y r(y)\, e^{\theta \cdot T(y)}}" />
                <p>が <InlineMath math="L" /> に属するならば、任意の <InlineMath math="p \in L" /> について、次が成り立つ。</p>
                <BlockMath math="D(p \,\|\, r) = D(p \,\|\, q^*) + D(q^* \,\|\, r)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle Z = \sum_y r(y) e^{\theta \cdot T(y)}" /> とおくと、<InlineMath math="\ln \dfrac{q^*(x)}{r(x)} = \theta \cdot T(x) - \ln Z" /> である。任意の <InlineMath math="p \in L" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} D(p \,\|\, r) - D(p \,\|\, q^*) &= \sum_x p(x) \ln \frac{q^*(x)}{r(x)} \\ &= \theta \cdot E_p[T] - \ln Z = \theta \cdot c - \ln Z \end{aligned}" />
                <p>右辺は、<InlineMath math="p \in L" /> の選び方によらない定数である。<InlineMath math="q^* \in L" /> なので、<InlineMath math="p = q^*" /> とおくことができ、左辺は <InlineMath math="D(q^* \,\|\, r) - 0 = D(q^* \,\|\, r)" /> になる。したがって、定数は <InlineMath math="D(q^* \,\|\, r)" /> に等しく、求める等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">ピタゴラスの定理を、3 点上の分布の例で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-5 ({0, 1, 2} 上の平均 3/2 の分布)">
                <p><InlineMath math="r" /> を <InlineMath math="\{0, 1, 2\}" /> 上の一様分布、<InlineMath math="T(x) = x" />、<InlineMath math="c = 3/2" /> とする。<InlineMath math="q^*(x) \propto u^x" /> の平均が <InlineMath math="3/2" /> になる条件は <InlineMath math="\dfrac{u + 2u^2}{1 + u + u^2} = \dfrac{3}{2}" />、すなわち <InlineMath math="u^2 - u - 3 = 0" /> で、<InlineMath math="u = (1 + \sqrt{13})/2 \approx 2.303" /> である。このとき、次のとおりである。</p>
                <BlockMath math="q^* = \frac{(1, u, u^2)}{1 + u + u^2} \approx (0.1162,\ 0.2676,\ 0.6162)" />
                <p><InlineMath math="p = (0, 1/2, 1/2) \in L" /> について、3 つの量を計算する（単位はナット）。</p>
                <BlockMath math="\begin{aligned} D(p \,\|\, r) &= \ln \frac{3}{2} \approx 0.4055 \\ D(p \,\|\, q^*) &\approx \frac{1}{2} \ln \frac{0.5}{0.2676} + \frac{1}{2} \ln \frac{0.5}{0.6162} \approx 0.2081 \\ D(q^* \,\|\, r) &= \sum_x q^*(x) \ln \bigl( 3 q^*(x) \bigr) \approx 0.1974 \end{aligned}" />
                <p>右辺の和は <InlineMath math="0.2081 + 0.1974 = 0.4055" /> で、左辺と一致し、Theorem 6.2-1 の等式が成り立っている。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>Theorem 6.2-1 のピタゴラスの定理の模式図。<InlineMath math="L" /> の上の点 <InlineMath math="p" /> と基準の分布 <InlineMath math="r" /> を結ぶ「斜辺」の長さ <InlineMath math="D(p \,\|\, r)" /> は、<InlineMath math="q^*" /> を経由した 2 辺 <InlineMath math="D(p \,\|\, q^*)" />、<InlineMath math="D(q^* \,\|\, r)" /> の和に等しい。数値は Example 6.2-5（ナット）である。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">Theorem 6.2-1 の右辺の第 1 項 <InlineMath math="D(p \,\|\, q^*)" /> は、0 以上で、<InlineMath math="p = q^*" /> のときだけ 0 になります。したがって、<InlineMath math="L" /> の中で、基準 <InlineMath math="r" /> との KL ダイバージェンスが最小になる点は、ちょうど <InlineMath math="q^*" /> です。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (I 射影)">
                <p>Theorem 6.2-1 の仮定のもとで、<InlineMath math="q^*" /> は、<InlineMath math="L" /> の上で <InlineMath math="p \mapsto D(p \,\|\, r)" /> を最小にする唯一の分布であり、最小値は <InlineMath math="D(q^* \,\|\, r)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-1 より、<InlineMath math="p \in L" /> について <InlineMath math="D(p \,\|\, r) = D(p \,\|\, q^*) + D(q^* \,\|\, r) \ge D(q^* \,\|\, r)" /> である。不等号は、<InlineMath math="D(p \,\|\, q^*) \ge 0" />（Theorem 1.2-1）による。等号は <InlineMath math="D(p \,\|\, q^*) = 0" />、すなわち <InlineMath math="p = q^*" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">I 射影の双対な見方と応用について、補足します。</p>

            <ContentBox type="remark" title="双対な座標での直交性と応用">
                <p>Theorem 6.2-1 の等式は、ユークリッド空間のピタゴラスの定理の類似です。ここで、斜辺と直角を挟む辺は、片方が <InlineMath math="\theta" /> 座標での直線（e 直線：<InlineMath math="r" /> から <InlineMath math="q^*" /> へ）、もう片方が <InlineMath math="\eta" /> 座標での直線（m 直線：<InlineMath math="q^*" /> から <InlineMath math="p" /> へ）になっていて、2 つの座標の「直交」が、直角にあたります。この構造は、期待値最大化（EM）算法や、反復比例法のような、反復計算の収束の証明に使われます。EM 算法は、観測できない変数をもつモデルの推定で、2 つの部分空間への射影を交互に繰り返す算法とみなせます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、フィッシャー情報量行列を定め、指数型分布族に 2 つの座標があることと、KL ダイバージェンスに関するピタゴラスの定理を示しました。次の節では、フィッシャー情報量が、統計的推定の精度の限界を与えることを示します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フィッシャー情報量行列 <InlineMath math="g = E[s s^\top]" /> は、KL ダイバージェンスの 2 次近似 <InlineMath math="D(p_\theta \,\|\, p_{\theta + \delta}) \approx \frac{1}{2} \delta^\top g \delta" /> を与える（Proposition 6.2-1）。</li>
                    <li>指数型分布族では、<InlineMath math="g = \nabla^2 A = \mathrm{Cov}(T)" /> で、<InlineMath math="\theta \mapsto \eta = \nabla A" /> のヤコビ行列に等しい（Proposition 6.2-2）。</li>
                    <li>ピタゴラスの定理 <InlineMath math="D(p \,\|\, r) = D(p \,\|\, q^*) + D(q^* \,\|\, r)" /> から、<InlineMath math="q^*" /> は <InlineMath math="L" /> の上で <InlineMath math="r" /> に最も近い分布（I 射影）である（Theorem 6.2-1、Corollary 6.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
