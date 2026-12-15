import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41918 } from '../figures/Figures';

export default function SDEExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一般の確率微分方程式は、解を式で書けるとは限りません。しかし係数が未知の量の1次式である場合には、常微分方程式の定数変化法と同じ方法で解くことができます。</p>

            <p className="leading-relaxed">こうして得られる解は、応用で最もよく使われる過程です。株価のモデルである幾何ブラウン運動、摩擦のある粒子の速度を表すオルンシュタイン＝ウーレンベック過程、両端を固定したブラウン橋がその代表です。この節ではそれぞれの解と分布を求めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">幾何ブラウン運動</h2>

            <p className="leading-relaxed">値の変化率が、平均の成長と揺らぎの和である場合を考えます。</p>

            <ContentBox type="proposition" title="Proposition 4.7-1 (幾何ブラウン運動)">
                <p><InlineMath math="dS_t = \mu S_t \, dt + \sigma S_t \, dB_t" />、<InlineMath math="S_0 = s_0" /> の解はただ1つで、次の式で与えられる。</p>
                <BlockMath math="S_t = s_0 \exp\Big( \Big( \mu - \frac{\sigma^2}{2} \Big) t + \sigma B_t \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="f(t, B_t)" /> とみると、<InlineMath math="\partial_t f = (\mu - \sigma^2/2) f" />、<InlineMath math="\partial_x f = \sigma f" />、<InlineMath math="\partial_{xx} f = \sigma^2 f" /> である。伊藤の公式より <InlineMath math="dS = \mu S \, dt + \sigma S \, dB" /> となる。一意性は Theorem 4.6-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指数の中の <InlineMath math="-\sigma^2/2" /> が、伊藤の公式の修正項です。これが長期の振る舞いを左右します。</p>

            <ContentBox type="example" title="Example 4.7-1 (平均は増えるのに道は減る)">
                <p><InlineMath math="\mu = 0.05" />、<InlineMath math="\sigma = 0.4" /> とする。<InlineMath math="E S_t = s_0 e^{0.05 t}" /> は増加する。一方、指数の中の時間の係数は <InlineMath math="0.05 - 0.08 = -0.03" /> で、<InlineMath math="B_t/t \to 0" /> だから <InlineMath math="S_t \to 0" /> a.s. となる。平均は、まれに現れる非常に大きな値で支えられている。</p>
            </ContentBox>

            <Figure label="Figure 4.7-1" caption={<>幾何ブラウン運動の道。平均は増加していても、多くの道は下がっていく。</>}>
                <Fig41918 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オルンシュタイン＝ウーレンベック過程</h2>

            <p className="leading-relaxed">次は、原点に引き戻す力と雑音をもつ場合です。</p>

            <ContentBox type="proposition" title="Proposition 4.7-2 (オルンシュタイン＝ウーレンベック過程)">
                <p><InlineMath math="\lambda > 0" /> とする。<InlineMath math="dX_t = -\lambda X_t \, dt + \sigma \, dB_t" />、<InlineMath math="X_0 = x" /> の解は</p>
                <BlockMath math="X_t = x e^{-\lambda t} + \sigma \int_0^t e^{-\lambda (t - s)} \, dB_s" />
                <p className="mt-2">で、<InlineMath math="X_t" /> は平均 <InlineMath math="x e^{-\lambda t}" />、分散 <InlineMath math="\sigma^2 (1 - e^{-2 \lambda t}) / (2 \lambda)" /> の正規分布に従う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積の公式より <InlineMath math="d(e^{\lambda t} X_t) = \sigma e^{\lambda t} \, dB_t" /> だから、解の式を得る。非確率的な階段関数の積分は独立な正規変数の和で正規分布に従う。一般の場合はその <InlineMath math="L^2" /> 極限であり、特性関数の極限より正規分布である。分散は等長性で計算する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">時間が経つと、初期値の影響は指数的に消えて、分布は一定の正規分布に近づきます。</p>

            <p className="leading-relaxed">分布がどれくらいの速さで落ち着くかを、数値で確かめます。</p>

            <ContentBox type="example" title="Example 4.7-2 (定常分布)">
                <p><InlineMath math="\lambda = 1" />、<InlineMath math="\sigma = 2" /> では、分散は <InlineMath math="2(1 - e^{-2t})" /> で <InlineMath math="2" /> に近づく。初期値が <InlineMath math="x = 5" /> でも、<InlineMath math="t = 3" /> では平均は約 <InlineMath math="0.25" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の線形方程式とブラウン橋</h2>

            <p className="leading-relaxed">係数が時間に依存する場合も、同じ方法が使えます。</p>

            <ContentBox type="proposition" title="Proposition 4.7-3 (加法的な雑音をもつ線形方程式)">
                <p><InlineMath math="a, c, \sigma" /> を <InlineMath math="[0,T]" /> 上の有界な関数とし、<InlineMath math="\displaystyle A(t) = \int_0^t a \, du" /> とする。<InlineMath math="dX = (a X + c) \, dt + \sigma \, dB" /> の解は次で与えられる。</p>
                <BlockMath math="X_t = e^{A(t)} \Big( X_0 + \int_0^t e^{-A} c \, ds + \int_0^t e^{-A} \sigma \, dB \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e^{A(t)}" /> は滑らかなので、積の公式に修正項は現れない。括弧の中の微分は <InlineMath math="e^{-A} (c \, dt + \sigma \, dB)" /> だから、全体の微分は <InlineMath math="a X \, dt + c \, dt + \sigma \, dB" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式を使うと、終点が固定された過程を、方程式の解として表すことができます。</p>

            <ContentBox type="example" title="Example 4.7-3 (ブラウン橋)">
                <p><InlineMath math="dX = -X/(1-t) \, dt + dB" />、<InlineMath math="X_0 = 0" />（<InlineMath math="t < 1" />）の解は <InlineMath math="\displaystyle X_t = (1-t) \int_0^t dB_s / (1-s)" /> である。等長性より、<InlineMath math="s \leq t" /> で</p>
                <BlockMath math="\mathrm{Cov}(X_s, X_t) = (1-s)(1-t) \int_0^s \frac{du}{(1-u)^2}" />
                <p className="mt-2">となり、値は <InlineMath math="s(1-t)" /> である。これはブラウン橋の共分散である。</p>
            </ContentBox>

            <p className="leading-relaxed">共分散 <InlineMath math="s(1-t)" /> は、<InlineMath math="t \to 1" /> で <InlineMath math="0" /> になります。道が終点 <InlineMath math="0" /> に向かって引き寄せられることを表しています。</p>

            <ContentBox type="remark" title="数値解法">
                <p>解が式で書けない方程式は、時間を区切って <InlineMath math="X_{k+1} = X_k + b \Delta t + \sigma \Delta B_k" /> と逐次計算します。これをオイラー・丸山法といいます。正規乱数を使うだけで実行できます。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで解いた過程は、第5章でマルコフ過程の例として再び登場します。</p>

            <p className="leading-relaxed">3つの過程は、それぞれ典型的な振る舞いを代表しています。幾何ブラウン運動は正の値をとり続けて指数的に増減し、オルンシュタイン＝ウーレンベック過程は平均の周りに落ち着き、ブラウン橋は決められた終点へ戻ります。現象の性質に合わせて、基本の型を選ぶことが出発点になります。</p>

            <ContentBox type="note" title="§4.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>幾何ブラウン運動は指数の形で解け、指数には <InlineMath math="-\sigma^2/2" /> が現れる。</li>
                    <li>オルンシュタイン＝ウーレンベック過程は、正規分布に従い定常分布に近づく。</li>
                    <li>線形方程式は定数変化法で解ける。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
