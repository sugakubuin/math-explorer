import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConjugateGradient() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最急降下法は、条件数が大きいと、ジグザグに進んで、収束が遅くなります。その原因は、直前に進んだ方向で、すでに小さくした成分を、次の反復が、また増やしてしまうことにあります。共役勾配法は、すでに最小化した方向を壊さないように、探索の方向を選ぶ算法です。</p>

            <p className="leading-relaxed">この節では、まず、2 次関数 <InlineMath math="f(x) = \tfrac{1}{2} x^{\top} Q x - b^{\top} x" />（<InlineMath math="Q" /> は <InlineMath math="n \times n" /> の対称な正定値行列）を対象にします。このとき、最小点は連立 1 次方程式 <InlineMath math="Q x = b" /> の解です。共役勾配法は、変数の数 <InlineMath math="n" /> 回以内の反復で、厳密な最小点に到達し、反復回数が <InlineMath math="O(\sqrt{\kappa})" /> のオーダーでも、精度が上がることを示します。以下では、点 <InlineMath math="x" /> での勾配を <InlineMath math="g(x) = Q x - b" /> と書き、<InlineMath math="g_k = g(x_k)" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共役方向</h2>

            <p className="leading-relaxed">2 次関数を、座標軸の方向に 1 つずつ最小化すると、<InlineMath math="Q" /> が対角行列のときは、<InlineMath math="n" /> 回で最小点に着きます。<InlineMath math="Q" /> が対角行列でないときに、同じことを可能にするのが、次の共役性です。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (共役な方向)">
                <p>対称な正定値行列 <InlineMath math="Q" /> に対し、ベクトル <InlineMath math="d_0, \ldots, d_{k}" /> が、次を満たすとき、これらは <InlineMath math="Q" />-<b>共役</b>（Q-conjugate）であるという。</p>
                <BlockMath math="d_i^{\top} Q d_j = 0 \quad (i \ne j)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (共役な方向の例)">
                <p><InlineMath math="Q = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> に対し、<InlineMath math="d_0 = (1, 0)" />、<InlineMath math="d_1 = (1, -2)" /> は、<InlineMath math="Q d_1 = (0, -3)" /> なので、<InlineMath math="d_0^{\top} Q d_1 = 0" /> で、<InlineMath math="Q" />-共役である。<InlineMath math="d_0 \cdot d_1 = 1 \ne 0" /> なので、通常の意味では直交していない。</p>
            </ContentBox>

            <p className="leading-relaxed">0 でない共役な方向は、必ず線形独立です。したがって、<InlineMath math="n" /> 次元では、共役な方向は、高々 <InlineMath math="n" /> 個です。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (共役な方向の独立性)">
                <p>0 でない <InlineMath math="Q" />-共役なベクトル <InlineMath math="d_0, \ldots, d_k" /> は、線形独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \sum_j c_j d_j = 0" /> とする。<InlineMath math="d_i^{\top} Q" /> を左から掛けると、共役性により、<InlineMath math="c_i \, d_i^{\top} Q d_i = 0" /> である。<InlineMath math="Q" /> は正定値なので <InlineMath math="d_i^{\top} Q d_i > 0" /> で、<InlineMath math="c_i = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共役な方向に沿って、厳密な直線探索で進むと、<InlineMath math="n" /> 回で最小点に到達します。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (共役方向法)">
                <p><InlineMath math="d_0, \ldots, d_{n-1}" /> を、0 でない <InlineMath math="Q" />-共役なベクトルとする。任意の <InlineMath math="x_0" /> から、次の反復を行うと、<InlineMath math="x_n = x^{*}" /> である。</p>
                <BlockMath math="x_{k+1} = x_k + \alpha_k d_k, \qquad \alpha_k = - \frac{g_k^{\top} d_k}{d_k^{\top} Q d_k}" />
                <p>ここで、<InlineMath math="\alpha_k" /> は、直線上で <InlineMath math="f" /> を最小にするステップ幅である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 7.3-1 により、<InlineMath math="d_0, \ldots, d_{n-1}" /> は <InlineMath math="\mathbb{R}^n" /> の基底である。よって、<InlineMath math="\displaystyle x^{*} - x_0 = \sum_j c_j d_j" /> と書け、<InlineMath math="d_k^{\top} Q" /> を掛けると、次を得る。</p>
                <BlockMath math="c_k = \frac{d_k^{\top} Q (x^{*} - x_0)}{d_k^{\top} Q d_k}" />
                <p className="mt-2">一方、<InlineMath math="\displaystyle x_k - x_0 = \sum_{j < k} \alpha_j d_j" /> なので、共役性により <InlineMath math="d_k^{\top} Q (x_k - x_0) = 0" /> である。<InlineMath math="g_k = Q x_k - b = Q (x_k - x^{*})" /> を使うと、<InlineMath math="d_k^{\top} g_k = d_k^{\top} Q (x_0 - x^{*})" /> で、<InlineMath math="\alpha_k = c_k" /> を得る。したがって、<InlineMath math="\displaystyle x_n = x_0 + \sum_j \alpha_j d_j = x_0 + \sum_j c_j d_j = x^{*}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 7.3-1 の共役な方向で、定理を確かめます。</p>

            <ContentBox type="example" title="Example 7.3-2 (共役方向法の動作)">
                <p>Example 7.3-1 の <InlineMath math="Q" />、<InlineMath math="b = (3, 0)" />、<InlineMath math="x_0 = 0" /> とする。最小点は <InlineMath math="x^{*} = (2, -1)" /> である。<InlineMath math="g_0 = (-3, 0)" />、<InlineMath math="\alpha_0 = 3/2" /> で、<InlineMath math="x_1 = (3/2, 0)" /> である。次に、<InlineMath math="g_1 = (0, 3/2)" />、<InlineMath math="g_1^{\top} d_1 = -3" />、<InlineMath math="d_1^{\top} Q d_1 = 6" /> で、<InlineMath math="\alpha_1 = 1/2" />、<InlineMath math="x_2 = (3/2, 0) + \tfrac{1}{2} (1, -2) = (2, -1)" /> となり、2 回で最小点に到達する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共役勾配法</h2>

            <p className="leading-relaxed">共役な方向を、先に全部用意するのは、手間がかかります。共役勾配法は、勾配から出発して、共役な方向を、1 つずつ作ります。次の方向は、新しい勾配と、直前の方向の組合せで決めます。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (共役勾配法)">
                <p>初期点 <InlineMath math="x_0" /> に対し、<InlineMath math="d_0 = -g_0" /> とし、<InlineMath math="g_k \ne 0" /> の間、次の反復を行う算法を、<b>共役勾配法</b>（conjugate gradient method、CG 法）という。</p>
                <BlockMath math="\begin{aligned} \alpha_k &= \frac{\|g_k\|^2}{d_k^{\top} Q d_k}, & x_{k+1} &= x_k + \alpha_k d_k \\ g_{k+1} &= g_k + \alpha_k Q d_k, & \beta_k &= \frac{\|g_{k+1}\|^2}{\|g_k\|^2} \\ d_{k+1} &= -g_{k+1} + \beta_k d_k \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-3 (共役勾配法の動作)">
                <p>Example 7.3-1 の <InlineMath math="Q" />、<InlineMath math="b = (3, 0)" />、<InlineMath math="x_0 = 0" /> とする。<InlineMath math="g_0 = (-3, 0)" />、<InlineMath math="d_0 = (3, 0)" />、<InlineMath math="Q d_0 = (6, 3)" />、<InlineMath math="d_0^{\top} Q d_0 = 18" /> で、<InlineMath math="\alpha_0 = 9/18 = 1/2" />、<InlineMath math="x_1 = (3/2, 0)" />、<InlineMath math="g_1 = (0, 3/2)" /> である。<InlineMath math="\beta_0 = (9/4)/9 = 1/4" /> で、<InlineMath math="d_1 = (3/4, -3/2)" />、<InlineMath math="Q d_1 = (0, -9/4)" />、<InlineMath math="d_1^{\top} Q d_1 = 27/8" /> である。よって、<InlineMath math="\alpha_1 = (9/4)/(27/8) = 2/3" />、<InlineMath math="x_2 = (3/2, 0) + \tfrac{2}{3} (3/4, -3/2) = (2, -1)" /> で、<InlineMath math="g_2 = 0" /> となり、2 回で最小点に到達する。</p>
            </ContentBox>

            <p className="leading-relaxed">この算法が、実際に共役な方向を作ることを、証明します。あわせて、勾配どうしが直交することと、各ステップが直線探索になっていることも示します。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (共役勾配法の性質)">
                <p>共役勾配法で、<InlineMath math="g_0, \ldots, g_k" /> がすべて 0 でないとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} g_i^{\top} g_j &= 0 \quad (i \ne j \le k) \\ d_i^{\top} Q d_j &= 0 \quad (i \ne j \le k) \\ g_k^{\top} d_i &= 0 \quad (i < k) \end{aligned}" />
                <p>特に、反復は、高々 <InlineMath math="n" /> 回で終わり、最後の点は <InlineMath math="x^{*}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で、3 つの等式が、すべて成り立つことを示す。<InlineMath math="k = 0" /> のときは、示すべきことがない。<InlineMath math="k" /> まで成り立つとして、<InlineMath math="k+1" /> を考える。まず、<InlineMath math="d_i = -g_i + \beta_{i-1} d_{i-1}" /> から、<InlineMath math="g_i^{\top} d_i = -\|g_i\|^2" /> である（<InlineMath math="g_i^{\top} d_{i-1} = 0" /> による）。よって、<InlineMath math="\alpha_k = -g_k^{\top} d_k / (d_k^{\top} Q d_k)" /> で、直線探索のステップ幅である。</p>
                <p className="mt-2">(1) <InlineMath math="g_{k+1}^{\top} d_i = 0" />：<InlineMath math="g_{k+1} = g_k + \alpha_k Q d_k" /> なので、<InlineMath math="i = k" /> では、<InlineMath math="\alpha_k" /> の定義から <InlineMath math="g_{k+1}^{\top} d_k = 0" /> である。<InlineMath math="i < k" /> では、帰納法の仮定から <InlineMath math="g_k^{\top} d_i = 0" />、<InlineMath math="d_k^{\top} Q d_i = 0" /> で、<InlineMath math="g_{k+1}^{\top} d_i = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="g_{k+1}^{\top} g_i = 0" />（<InlineMath math="i \le k" />）：<InlineMath math="g_i" /> は <InlineMath math="d_0, \ldots, d_i" /> の 1 次結合なので、(1) から従う。</p>
                <p className="mt-2">(3) <InlineMath math="d_{k+1}^{\top} Q d_i = 0" />（<InlineMath math="i \le k" />）：<InlineMath math="d_{k+1} = -g_{k+1} + \beta_k d_k" /> である。<InlineMath math="i < k" /> では、<InlineMath math="Q d_i = (g_{i+1} - g_i)/\alpha_i" /> と (2) により <InlineMath math="g_{k+1}^{\top} Q d_i = 0" /> で、<InlineMath math="d_k^{\top} Q d_i = 0" /> と合わせて、<InlineMath math="d_{k+1}^{\top} Q d_i = 0" /> である。<InlineMath math="i = k" /> では、<InlineMath math="g_{k+1}^{\top} Q d_k = g_{k+1}^{\top} (g_{k+1} - g_k)/\alpha_k = \|g_{k+1}\|^2 d_k^{\top} Q d_k / \|g_k\|^2 = \beta_k d_k^{\top} Q d_k" /> なので、<InlineMath math="d_{k+1}^{\top} Q d_k = 0" /> である。</p>
                <p className="mt-2">終了：<InlineMath math="g_0, \ldots, g_k" /> は 0 でない直交するベクトルなので、<InlineMath math="n + 1" /> 個は存在できず、ある <InlineMath math="k \le n" /> で <InlineMath math="g_k = Q x_k - b = 0" />、すなわち <InlineMath math="x_k = x^{*}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.3-2 は、共役勾配法が、有限回で、厳密解に到達することを示しています。実際の問題では、<InlineMath math="n" /> が非常に大きいので、<InlineMath math="n" /> 回より、ずっと少ない回数で、十分な精度を得られるかが大切です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束の速さ</h2>

            <p className="leading-relaxed">共役勾配法の <InlineMath math="k" /> 回目の点は、それまでの勾配が張る空間で、関数の値を最小にする点です。これを、クリロフ部分空間 <InlineMath math="K_k = \operatorname{span} \{ g_0, Q g_0, \ldots, Q^{k-1} g_0 \}" /> を使って、正確に述べます。</p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (部分空間での最適性)">
                <p><InlineMath math="g_0, \ldots, g_{k-1} \ne 0" /> のとき、<InlineMath math="\operatorname{span} \{ d_0, \ldots, d_{k-1} \} = K_k" /> で、<InlineMath math="x_k" /> は、アフィン部分空間 <InlineMath math="x_0 + K_k" /> の上で、<InlineMath math="f" /> を最小にする点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半：帰納法による。<InlineMath math="\operatorname{span} \{ d_0, \ldots, d_{k-1} \} = K_k" /> とすると、<InlineMath math="g_k = g_{k-1} + \alpha_{k-1} Q d_{k-1} \in K_{k+1}" /> で、<InlineMath math="d_k = -g_k + \beta_{k-1} d_{k-1} \in K_{k+1}" /> である。<InlineMath math="d_0, \ldots, d_k" /> は、Proposition 7.3-1 により、線形独立な <InlineMath math="k + 1" /> 個のベクトルで、<InlineMath math="\dim K_{k+1} \le k + 1" /> なので、<InlineMath math="\operatorname{span} \{ d_0, \ldots, d_k \} = K_{k+1}" /> である。</p>
                <p className="mt-2">後半：<InlineMath math="y \in x_0 + K_k" /> に対し、<InlineMath math="f(y) = f(x_k) + g_k^{\top} (y - x_k) + \tfrac{1}{2} (y - x_k)^{\top} Q (y - x_k)" /> である。<InlineMath math="y - x_k \in K_k" /> で、Theorem 7.3-2 により <InlineMath math="g_k" /> は <InlineMath math="d_0, \ldots, d_{k-1}" /> と直交するので、第 2 項は 0 で、第 3 項は 0 以上である。よって <InlineMath math="f(y) \ge f(x_k)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この最適性から、チェビシェフ多項式を使って、収束の速さが評価できます。誤差は、<InlineMath math="Q" />-ノルム <InlineMath math="\|v\|_Q = \sqrt{v^{\top} Q v}" /> で測ります。<InlineMath math="f(x) - f(x^{*}) = \tfrac{1}{2} \|x - x^{*}\|_Q^2" /> なので、これは関数値の誤差と同じです。</p>

            <ContentBox type="theorem" title="Theorem 7.3-3 (共役勾配法の収束率)">
                <p><InlineMath math="Q" /> の最小固有値を <InlineMath math="m" />、最大固有値を <InlineMath math="L" />、<InlineMath math="\kappa = L/m" /> とすると、共役勾配法の誤差は、次を満たす。</p>
                <BlockMath math="\|x_k - x^{*}\|_Q \le 2 \left( \frac{\sqrt{\kappa} - 1}{\sqrt{\kappa} + 1} \right)^k \|x_0 - x^{*}\|_Q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e_0 = x_0 - x^{*}" /> とおくと、<InlineMath math="g_0 = Q e_0" /> なので、<InlineMath math="x_k \in x_0 + K_k" /> は、<InlineMath math="x_k - x^{*} = p(Q) e_0" /> と書ける。ここで、<InlineMath math="p" /> は、次数が <InlineMath math="k" /> 以下で、<InlineMath math="p(0) = 1" /> の多項式である。逆に、このような <InlineMath math="p" /> は、すべて、<InlineMath math="x_0 + K_k" /> の点に対応する。Proposition 7.3-2 により、<InlineMath math="x_k" /> は、<InlineMath math="\|x - x^{*}\|_Q" /> を最小にするので、このような任意の <InlineMath math="p" /> について、<InlineMath math="\|x_k - x^{*}\|_Q \le \|p(Q) e_0\|_Q" /> である。</p>
                <p className="mt-2"><InlineMath math="Q" /> の固有ベクトルによる展開 <InlineMath math="\displaystyle e_0 = \sum_i c_i u_i" /> を使うと、<InlineMath math="\displaystyle \|p(Q) e_0\|_Q^2 = \sum_i \lambda_i p(\lambda_i)^2 c_i^2" /> で、これは <InlineMath math="\displaystyle \max_{\lambda \in [m, L]} p(\lambda)^2 \cdot \|e_0\|_Q^2" /> 以下である。</p>
                <p className="mt-2">チェビシェフ多項式 <InlineMath math="T_k" /> は、<InlineMath math="T_k(\cos \theta) = \cos (k \theta)" /> で定まり、<InlineMath math="|z| \le 1" /> で <InlineMath math="|T_k(z)| \le 1" />、<InlineMath math="z \ge 1" /> で <InlineMath math="T_k(z) = \cosh (k \operatorname{arccosh} z) \ge \tfrac{1}{2} (z + \sqrt{z^2 - 1})^k" /> を満たす。</p>
                <BlockMath math="p(\lambda) = \frac{T_k\bigl( (L + m - 2 \lambda)/(L - m) \bigr)}{T_k\bigl( (L + m)/(L - m) \bigr)}" />
                <p className="mt-2">とおくと、<InlineMath math="p(0) = 1" /> で、<InlineMath math="\lambda \in [m, L]" /> のとき分子の引数は <InlineMath math="[-1, 1]" /> に入り、<InlineMath math="|p(\lambda)| \le 1/T_k(z_0)" />（<InlineMath math="z_0 = (\kappa + 1)/(\kappa - 1)" />）である。<InlineMath math="z_0 + \sqrt{z_0^2 - 1} = (\sqrt{\kappa} + 1)/(\sqrt{\kappa} - 1)" /> なので、<InlineMath math="1/T_k(z_0) \le 2 ((\sqrt{\kappa} - 1)/(\sqrt{\kappa} + 1))^k" /> で、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最急降下法の収束率 <InlineMath math="(\kappa - 1)/(\kappa + 1)" /> と、共役勾配法の収束率を、条件数が大きい場合で比べます。</p>

            <ContentBox type="example" title="Example 7.3-4 (収束率の比較)">
                <p><InlineMath math="\kappa = 100" /> のとき、最急降下法（最適なステップ幅）の収束率は <InlineMath math="99/101 \approx 0.980" /> で、誤差を 10 分の 1 にするのに、約 115 回かかる。共役勾配法の収束率は <InlineMath math="(10 - 1)/(10 + 1) = 9/11 \approx 0.818" /> で、誤差を 10 分の 1 にするには、約 11.5 回で足りる（定数 2 を無視した目安）。</p>
            </ContentBox>

            <p className="leading-relaxed">共役勾配法の使い方と、一般の関数への拡張を、備考にまとめます。</p>

            <ContentBox type="remark" title="共役勾配法の応用と拡張">
                <p>共役勾配法は、行列 <InlineMath math="Q" /> を、ベクトルに掛ける演算（<InlineMath math="Q d_k" />）だけを使い、<InlineMath math="Q" /> の成分を保存する必要がありません。そのため、変数の数が数百万の、疎な連立 1 次方程式を、解くのに使われます。条件数を小さくする変換（前処理）と組み合わせるのが、一般的です。2 次関数でない関数には、<InlineMath math="\beta_k" /> の式を、勾配だけで書き換えた、非線形共役勾配法（フレッチャー・リーブス法、ポラック・リビエール法）があります。この場合は、直線探索が必要で、<InlineMath math="n" /> 回で終わる保証は、一般にありません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、共役方向を作る共役勾配法と、その収束の速さを示しました。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="Q" />-共役な方向に沿って、厳密な直線探索を行うと、<InlineMath math="n" /> 回で 2 次関数の最小点に到達する。</li>
                    <li>共役勾配法は、勾配と直前の方向から、共役な方向を作る。勾配は互いに直交し、高々 <InlineMath math="n" /> 回で厳密解に到達する。</li>
                    <li><InlineMath math="x_k" /> は、<InlineMath math="x_0 + K_k" /> での最小点で、誤差は、収束率 <InlineMath math="(\sqrt{\kappa} - 1)/(\sqrt{\kappa} + 1)" /> で減る。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
