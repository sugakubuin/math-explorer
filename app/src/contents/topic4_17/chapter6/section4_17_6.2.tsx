import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41719 } from '../figures/Figures';

export default function RenewalTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ポアソン過程では、出来事の間隔が指数分布に従いました。しかし、機械の部品の寿命や、バスの運行間隔は、指数分布とは限りません。間隔の分布を一般にしたものが再生過程です。部品が壊れるたびに新品に交換し、そこから同じことが改めて始まる、という状況を表します。</p>

            <p className="leading-relaxed">長い時間では、単位時間あたりの交換回数は、平均寿命の逆数になると予想できます。この直感を、大数の法則と期待値の両方の形で示します。さらに、特定の時刻に交換が起こる確率の極限を、第3章の収束定理から導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再生過程と大数の法則</h2>

            <p className="leading-relaxed">間隔の分布を <InlineMath math="F" /> とします。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (再生過程)">
                <p><InlineMath math="\tau_1, \tau_2, \ldots" /> を正の値をとる独立同分布列とし、<InlineMath math="S_n = \tau_1 + \cdots + \tau_n" /> とする。<InlineMath math="N(t) = \#\lbrace n \geq 1 \mid S_n \leq t \rbrace" /> を<b>再生過程</b>（renewal process）、<InlineMath math="m(t) = \mathbb{E}[N(t)]" /> を<b>再生関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (ポアソン過程)">
                <p>間隔が指数分布なら、再生過程はポアソン過程で、<InlineMath math="m(t) = \lambda t" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">以下では <InlineMath math="\mu = \mathbb{E}[\tau_1] < \infty" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (再生の大数の法則)">
                <p>確率1で次が成り立つ。</p>
                <BlockMath math="\lim_{t \to \infty} \frac{N(t)}{t} = \frac{1}{\mu}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_{N(t)} \leq t < S_{N(t)+1}" /> である。<InlineMath math="\tau_n" /> は有限だから <InlineMath math="N(t) \to \infty" /> で、強大数の法則より <InlineMath math="S_n/n \to \mu" /> である。<InlineMath math="t/N(t)" /> を両側から挟めばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">交換のたびに費用がかかる場合を考えます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (再生報酬定理)">
                <p><InlineMath math="(\tau_i, R_i)" /> が独立同分布で、<InlineMath math="\mathbb{E}|R_1| < \infty" /> とする。確率1で次が成り立つ。</p>
                <BlockMath math="\lim_{t \to \infty} \frac{1}{t} \sum_{i=1}^{N(t)} R_i = \frac{\mathbb{E}[R_1]}{\mathbb{E}[\tau_1]}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和を <InlineMath math="N(t)" /> で割ると、強大数の法則より <InlineMath math="\mathbb{E}[R_1]" /> に収束する。これに <InlineMath math="N(t)/t \to 1/\mu" /> を掛ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">身近な例で、公式の使い方を確かめます。</p>

            <ContentBox type="example" title="Example 6.2-2 (稼働率)">
                <p>稼働時間の平均が <InlineMath math="9" />、修理時間の平均が <InlineMath math="1" /> の機械では、稼働と修理の1組を間隔とし、稼働時間を報酬とする。稼働している時間の割合は <InlineMath math="9/10" /> に収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">期待値についても、同じ極限が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (基本再生定理)">
                <p>次が成り立つ。</p>
                <BlockMath math="\lim_{t \to \infty} \frac{m(t)}{t} = \frac{1}{\mu}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{P}(\tau_1 \geq \delta) > 0" /> となる <InlineMath math="\delta" /> があるので、<InlineMath math="m(t)" /> は有限である。<InlineMath math="N(t)+1" /> は停止時刻だから、ウォルドの等式より</p>
                <BlockMath math="\mu \, (m(t) + 1) = \mathbb{E}[S_{N(t)+1}] > t" />
                <p className="mt-2">で、下極限は <InlineMath math="1/\mu" /> 以上である。間隔を <InlineMath math="\min(\tau_i, M)" /> に打ち切ると、回数は減らず、<InlineMath math="S_{N+1} \leq t + M" /> となる。同じ等式より、上極限は <InlineMath math="1/\mathbb{E}[\min(\tau_1, M)]" /> 以下である。<InlineMath math="M \to \infty" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再生方程式と再生定理</h2>

            <p className="leading-relaxed">最初の再生の時刻で場合分けすると、多くの量が同じ形の方程式を満たします。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (再生方程式)">
                <p>与えられた関数 <InlineMath math="z" /> に対し、未知関数 <InlineMath math="Z" /> の方程式</p>
                <BlockMath math="Z(t) = z(t) + \mathbb{E}[Z(t - \tau_1); \, \tau_1 \leq t]" />
                <p className="mt-2">を<b>再生方程式</b>（renewal equation）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (再生関数の方程式)">
                <p><InlineMath math="m(t)" /> は <InlineMath math="z(t) = F(t)" /> の再生方程式を満たす。最初の再生が <InlineMath math="\tau_1 \leq t" /> なら、回数は <InlineMath math="1" /> と残りの時間の回数の和になるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">解は、再生の時刻すべてにわたる和で表せます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-4 (再生方程式の解)">
                <p><InlineMath math="z" /> が有界な区間で有界ならば、区間ごとに有界な解はただ一つで、<InlineMath math="S_0 = 0" /> として次で与えられる。</p>
                <BlockMath math="Z(t) = \sum_{n=0}^{\infty} \mathbb{E}[z(t - S_n); \, S_n \leq t]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{E}[N(t)] < \infty" /> より級数は収束する。<InlineMath math="n \geq 1" /> の項を <InlineMath math="\tau_1" /> で条件付ければ、方程式を満たす。2つの解の差 <InlineMath math="D" /> は、<InlineMath math="D(t) = \mathbb{E}[D(t - S_n); S_n \leq t]" /> をすべての <InlineMath math="n" /> で満たす。右辺は <InlineMath math="\sup |D| \, \mathbb{P}(S_n \leq t) \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">間隔が整数値の場合には、時刻 <InlineMath math="n" /> に再生が起こる確率の極限が分かります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-5 (離散型の再生定理)">
                <p><InlineMath math="\tau_1" /> が正の整数値で、<InlineMath math="\mathbb{P}(\tau_1 = k) > 0" /> となる <InlineMath math="k" /> の最大公約数が <InlineMath math="1" /> とする。<InlineMath math="u(n)" /> を時刻 <InlineMath math="n" /> が再生時刻である確率とすると、次が成り立つ。</p>
                <BlockMath math="\lim_{n \to \infty} u(n) = \frac{1}{\mu}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直前の再生からの経過時間 <InlineMath math="A_n" /> は、<InlineMath math="a" /> から <InlineMath math="0" /> に確率 <InlineMath math="\mathbb{P}(\tau_1 = a+1 \mid \tau_1 > a)" /> で、残りの確率で <InlineMath math="a+1" /> に移るマルコフ連鎖である。到達できる状態の全体で既約である。<InlineMath math="0" /> への帰還時間は <InlineMath math="\tau_1" /> と同じ分布だから、平均は <InlineMath math="\mu" /> で正再帰的であり、周期は <InlineMath math="1" /> である。<InlineMath math="u(n) = p^{(n)}(0,0)" /> だから、Theorem 3.4-1 より定常分布の値 <InlineMath math="1/\mu" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な分布で、収束の様子を見ます。</p>

            <ContentBox type="example" title="Example 6.2-4 (間隔が1か2の場合)">
                <p><InlineMath math="\tau_1" /> が <InlineMath math="1, 2" /> を確率 <InlineMath math="1/2" /> ずつとると、<InlineMath math="u(n) = (u(n-1) + u(n-2))/2" /> で、<InlineMath math="u(n) = 2/3 + (1/3)(-1/2)^n" /> である。<InlineMath math="\mu = 1.5" /> の逆数に収束する。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>間隔が1か2の場合の再生の確率。振動しながら3分の2に収束する。</>}>
                <Fig41719 />
            </Figure>

            <p className="leading-relaxed">最大公約数の条件がないと、<InlineMath math="u(n)" /> は周期的に振動して収束しません。これは、連鎖の非周期性の条件そのものです。</p>

            <ContentBox type="remark" title="ブラックウェルの定理">
                <p>間隔の分布が格子型でない場合には、長さ <InlineMath math="h" /> の区間の再生回数の期待値が、<InlineMath math="h/\mu" /> に収束します。これがブラックウェルの再生定理です。証明には、この節より進んだ解析が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">再生の考えは、マルコフ連鎖の周回分解の一般化とみることもできます。ある状態に戻る時刻は、再生時刻そのものです。逆に、複雑な過程でも、確率的に振り出しに戻る時刻が見つかれば、独立な周期に分けて解析できます。待ち行列では、客がいなくなった後の最初の到着がその時刻になります。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>再生過程の単位時間あたりの回数は、平均間隔の逆数に収束する。</li>
                    <li>再生方程式の解は、再生時刻にわたる和で表せる。</li>
                    <li>整数値の非周期的な間隔では、再生の確率が <InlineMath math="1/\mu" /> に収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
