import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41924 } from '../figures/Figures';

export default function MathematicalFinance() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">将来のある日に、決まった価格で株を買える権利は、いくらで売り買いすべきでしょうか。一見すると、株価の上昇の見込みや、買い手の好みに依存しそうです。</p>

            <p className="leading-relaxed">ところが、株と預金の売買で権利の支払いを完全に再現できるならば、権利の価格は再現に必要な元手に等しくなければなりません。そうでなければ、安いほうを買って高いほうを売ることで、確実な利益が得られてしまいます。この節では、この考えを確率積分で定式化します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">市場のモデル</h2>

            <p className="leading-relaxed">預金の価格を <InlineMath math="A_t = e^{rt}" />、株価を <InlineMath math="dS = \mu S \, dt + \sigma S \, dB" />（<InlineMath math="\sigma > 0" />）とします。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (自己資金調達戦略と同値マルチンゲール測度)">
                <p>預金を <InlineMath math="\phi_t" /> 単位、株を <InlineMath math="\psi_t" /> 単位保有するときの資産は <InlineMath math="V = \phi A + \psi S" /> である。<InlineMath math="dV = \phi \, dA + \psi \, dS" /> が成り立つ戦略を<b>自己資金調達戦略</b>という。<InlineMath math="P" /> と同じ零集合をもち、割引株価 <InlineMath math="\tilde{S}_t = e^{-rt} S_t" /> がマルチンゲールになる測度 <InlineMath math="Q" /> を<b>同値マルチンゲール測度</b>（リスク中立測度）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (買って持ち続ける戦略)">
                <p><InlineMath math="\phi = c_1" />、<InlineMath math="\psi = c_2" /> が定数ならば、<InlineMath math="dV = c_1 \, dA + c_2 \, dS" /> がそのまま成り立つ。一方、外から資金を足して株を買い増すと、この式は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">このような測度が実際に存在することを、第4章の結果から示します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (同値マルチンゲール測度の存在)">
                <p><InlineMath math="\theta = -(\mu - r)/\sigma" /> の確率指数関数を密度とする測度 <InlineMath math="Q" /> は同値マルチンゲール測度で、<InlineMath math="W_t = B_t - \theta t" /> は <InlineMath math="Q" /> のもとでブラウン運動である。また次が成り立つ。</p>
                <BlockMath math="d\tilde{S}_t = \sigma \tilde{S}_t \, dW_t" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta" /> は定数だからノヴィコフの条件を満たし、ギルサノフの定理より <InlineMath math="W" /> は <InlineMath math="Q" /> ブラウン運動である。積の公式より <InlineMath math="d\tilde{S} = \tilde{S} ((\mu - r) \, dt + \sigma \, dB)" /> で、<InlineMath math="dB = dW + \theta \, dt" /> を代入する。<InlineMath math="\tilde{S}" /> は幾何ブラウン運動だからマルチンゲールである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\mu - r" /> を <InlineMath math="\sigma" /> で割った量は、危険1単位あたりの超過収益で、市場価格づけの鍵になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複製による価格づけ</h2>

            <p className="leading-relaxed">満期 <InlineMath math="T" /> に <InlineMath math="h(S_T)" /> を支払う証券を考えます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (複製と価格公式)">
                <p><InlineMath math="E_Q [h(S_T)^2] < \infty" /> ならば、満期の資産が <InlineMath math="h(S_T)" /> となる自己資金調達戦略があり、その資産は次で与えられる。</p>
                <BlockMath math="V_t = e^{-r(T-t)} E_Q [h(S_T) \mid \mathcal{F}_t]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_t = E_Q [e^{-rT} h(S_T) \mid \mathcal{F}_t]" /> とする。<InlineMath math="W" /> の情報系は <InlineMath math="B" /> のものと同じだから、表現定理より <InlineMath math="\displaystyle M = M_0 + \int H \, dW" /> と書ける。<InlineMath math="\psi = H / (\sigma \tilde{S})" />、<InlineMath math="\phi = M - \psi \tilde{S}" /> とおくと <InlineMath math="V = e^{rt} M" /> である。積の公式より <InlineMath math="dV = r V \, dt + e^{rt} H \, dW" /> で、<InlineMath math="\phi \, dA + \psi \, dS" /> を計算すると同じ式になる。満期では <InlineMath math="V_T = h(S_T)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">価格の式には、株価の平均的な成長率 <InlineMath math="\mu" /> が現れません。価格は、<InlineMath math="Q" /> という別の確率のもとでの割引した平均です。</p>

            <ContentBox type="example" title="Example 6.3-2 (株そのものの受け渡し)">
                <p><InlineMath math="h(s) = s" /> ならば <InlineMath math="V_t = e^{-r(T-t)} E_Q [S_T \mid \mathcal{F}_t] = S_t" /> である。複製戦略は、株を1単位持ち続けることである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブラック・ショールズの公式</h2>

            <p className="leading-relaxed">支払いが <InlineMath math="(S_T - K)^+" /> の、価格 <InlineMath math="K" /> で買う権利に適用します。<InlineMath math="\Phi" /> を標準正規分布の分布関数とします。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (ブラック・ショールズの公式)">
                <p>現在の株価を <InlineMath math="s" /> とすると、買う権利の時刻 <InlineMath math="0" /> の価格は</p>
                <BlockMath math="C = s \Phi(d_1) - K e^{-rT} \Phi(d_2)" />
                <p className="mt-2">である。ここで次のようにおく。</p>
                <BlockMath math="d_1 = \frac{\log(s/K) + (r + \sigma^2/2) T}{\sigma \sqrt{T}}" />
                <p className="mt-2">また <InlineMath math="d_2 = d_1 - \sigma \sqrt{T}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q" /> のもとで、<InlineMath math="Z" /> を標準正規変数として <InlineMath math="S_T = s \exp((r - \sigma^2/2) T + \sigma \sqrt{T} Z)" /> である。<InlineMath math="S_T > K" /> は <InlineMath math="Z > -d_2" /> と同じである。<InlineMath math="K" /> の項の割引した期待値は <InlineMath math="K e^{-rT} \Phi(d_2)" /> になる。<InlineMath math="S_T" /> の項は、指数の因子を正規密度にまとめると平均が <InlineMath math="\sigma \sqrt{T}" /> だけずれて、<InlineMath math="s P(Z > -d_2 - \sigma \sqrt{T}) = s \Phi(d_1)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式に代表的な数値を入れて、価格の大きさを見ます。</p>

            <ContentBox type="example" title="Example 6.3-3 (数値の計算)">
                <p><InlineMath math="s = K = 100" />、<InlineMath math="r = 0.05" />、<InlineMath math="\sigma = 0.2" />、<InlineMath math="T = 1" /> では <InlineMath math="d_1 = 0.35" />、<InlineMath math="d_2 = 0.15" /> である。<InlineMath math="\Phi(0.35) \approx 0.6368" />、<InlineMath math="\Phi(0.15) \approx 0.5596" /> より、価格は約 <InlineMath math="10.45" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>買う権利の価格と満期の支払い。満期前の価格は、折れ線より上の滑らかな曲線になる。</>}>
                <Fig41924 />
            </Figure>

            <ContentBox type="remark" title="偏微分方程式との関係">
                <p>価格を時刻と株価の関数 <InlineMath math="c(t,s)" /> と書くと、<InlineMath math="\partial_t c + r s \, \partial_s c + \sigma^2 s^2 \partial_{ss} c / 2 = r c" /> を満たします。これはファインマン・カッツの公式に対応する方程式です。株の保有量は <InlineMath math="\partial_s c" /> で、デルタと呼ばれます。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、確率積分、表現定理、測度変換が1つの公式に結びつきました。</p>

            <p className="leading-relaxed">ここで扱った市場は、危険資産が1つで雑音も1つという、最も簡単な場合です。雑音の数が取引できる資産の数より多いと、すべての支払いを複製することはできず、価格は1つに定まりません。変動の大きさ自体が偶然に変化するモデルがその例です。価格の理論が数学のどの定理に支えられているかを意識すると、モデルの限界も見えてきます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>同値マルチンゲール測度のもとで、割引株価はマルチンゲールになる。</li>
                    <li>表現定理により支払いは複製でき、価格は割引した期待値である。</li>
                    <li>買う権利の価格は、ブラック・ショールズの公式で与えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
