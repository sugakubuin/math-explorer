import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41717 } from '../figures/Figures';

export default function MixingAndSpectralGap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">収束することが分かっても、何回走らせれば十分かが分からなければ、実際の計算には使えません。全変動距離が指定の値以下になるまでの回数を混合時間といいます。状態の数が膨大な場合でも、混合時間が短ければ、少ない計算で良い標本が得られます。</p>

            <p className="leading-relaxed">混合時間を評価する方法は大きく2つあります。可逆な連鎖では固有値を使う方法があります。第2の固有値と1との差、スペクトルギャップが大きいほど、収束は速くなります。もう一つはカップリングの方法で、カードの混ぜ方の解析にも使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">混合時間とスペクトルギャップ</h2>

            <p className="leading-relaxed">有限状態の連鎖で、定常分布 <InlineMath math="\pi" /> があるとします。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (混合時間)">
                <p><InlineMath math="\displaystyle d(n) = \max_x d(p^{(n)}(x, \cdot), \pi)" /> とする。<InlineMath math="\varepsilon > 0" /> に対して</p>
                <BlockMath math="t_{\mathrm{mix}}(\varepsilon) = \min \lbrace n \mid d(n) \leq \varepsilon \rbrace" />
                <p className="mt-2">を<b>混合時間</b>（mixing time）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (天気の混合時間)">
                <p>天気の連鎖では、雨から出発する場合が最悪で <InlineMath math="d(n) = (2/3) \, 0.4^n" /> である。<InlineMath math="\varepsilon = 0.01" /> では <InlineMath math="t_{\mathrm{mix}} = 5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値との関係を述べるため、次の量を定めます。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (スペクトルギャップ)">
                <p>可逆な既約連鎖の固有値を <InlineMath math="1 = \lambda_1 > \lambda_2 \geq \cdots \geq \lambda_N" /> とし、<InlineMath math="\displaystyle \lambda_* = \max_{j \geq 2} |\lambda_j|" /> とする。<InlineMath math="\gamma_* = 1 - \lambda_*" /> を<b>絶対スペクトルギャップ</b>、<InlineMath math="\gamma = 1 - \lambda_2" /> を<b>スペクトルギャップ</b>（spectral gap）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (天気のギャップ)">
                <p>固有値は <InlineMath math="1" /> と <InlineMath math="0.4" /> だから、<InlineMath math="\lambda_* = 0.4" />、<InlineMath math="\gamma_* = \gamma = 0.6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">非周期的なら <InlineMath math="\lambda_* < 1" /> です。このとき、距離は <InlineMath math="\lambda_*^n" /> の速さで減ります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (スペクトルによる評価)">
                <p><InlineMath math="P" /> が可逆で既約な有限連鎖ならば、すべての <InlineMath math="x" /> と <InlineMath math="n" /> で次が成り立つ。</p>
                <BlockMath math="d(p^{(n)}(x, \cdot), \pi) \leq \frac{\lambda_*^{n}}{2} \sqrt{\frac{1 - \pi(x)}{\pi(x)}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>距離の2倍は <InlineMath math="\displaystyle \sum_y \pi(y) |p^{(n)}(x,y)/\pi(y) - 1|" /> で、コーシー・シュワルツの不等式より、2乗は</p>
                <BlockMath math="\sum_y \pi(y) \Bigl( \frac{p^{(n)}(x,y)}{\pi(y)} - 1 \Bigr)^2" />
                <p className="mt-2">以下である。Theorem 3.5-2 の展開と直交性から、これは <InlineMath math="\displaystyle \sum_{j \geq 2} \lambda_j^{2n} f_j(x)^2" /> に等しく、<InlineMath math="\displaystyle \lambda_*^{2n} \sum_{j \geq 2} f_j(x)^2" /> 以下である。<InlineMath math="x" /> の指示関数を基底で展開すると <InlineMath math="\displaystyle \sum_j f_j(x)^2 = 1/\pi(x)" /> で、<InlineMath math="f_1 = 1" /> の項を引けばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">固有値の評価は、下からの評価にも使えます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (下からの評価)">
                <p>同じ仮定のもとで、<InlineMath math="d(n) \geq \lambda_*^n / 2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\lambda_j| = \lambda_*" /> の固有関数 <InlineMath math="f" /> は、定数と直交するので <InlineMath math="\pi(f) = 0" /> である。<InlineMath math="|f(x)| = \max |f|" /> となる <InlineMath math="x" /> をとる。<InlineMath math="\lambda_j^n f(x) = \mathbb{E}_x f(X_n) - \pi(f)" /> で、Proposition 5.1-3 より右辺の絶対値は <InlineMath math="2 \max|f| \, d(n)" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上下の評価を合わせると、混合時間はスペクトルギャップの逆数の程度だと分かります。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (混合時間の上界)">
                <p><InlineMath math="\displaystyle \pi_{\min} = \min_x \pi(x)" /> とすると、次が成り立つ。</p>
                <BlockMath math="t_{\mathrm{mix}}(\varepsilon) \leq \Bigl\lceil \frac{1}{\gamma_*} \log \frac{1}{2 \varepsilon \sqrt{\pi_{\min}}} \Bigr\rceil" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda_* = 1 - \gamma_* \leq e^{-\gamma_*}" /> である。Theorem 5.4-1 の右辺は <InlineMath math="e^{-\gamma_* n}/(2 \sqrt{\pi_{\min}})" /> 以下で、<InlineMath math="n" /> が右辺の値以上なら <InlineMath math="\varepsilon" /> 以下になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>天気の連鎖の全変動距離の減り方。縦軸は対数目盛で、直線の傾きは第2固有値の対数である。</>}>
                <Fig41717 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カードシャッフルの例</h2>

            <p className="leading-relaxed">次は、固有値を使わずに混合時間を評価します。<InlineMath math="N" /> 枚のカードの並びを状態とします。</p>

            <ContentBox type="definition" title="Definition 5.4-3 (ランダム・トゥ・トップ)">
                <p>毎回、<InlineMath math="N" /> 枚のカードから1枚を一様に選び（カードの番号を選ぶ）、一番上へ移す操作を<b>ランダム・トゥ・トップ</b>（random-to-top shuffle）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (3枚の場合)">
                <p>上から <InlineMath math="1, 2, 3" /> の並びでは、選ぶカードに応じて <InlineMath math="123" />、<InlineMath math="213" />、<InlineMath math="312" /> が各 <InlineMath math="1/3" /> の確率で現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">定常分布は、すべての並びの一様分布です。どの並びにも、ちょうど <InlineMath math="N" /> 通りの直前の並びから、確率 <InlineMath math="1/N" /> で移れるからです。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (シャッフルの混合)">
                <p>ランダム・トゥ・トップでは <InlineMath math="d(n) \leq N (1 - 1/N)^n" /> である。特に <InlineMath math="n \geq N \log N + cN" /> ならば <InlineMath math="d(n) \leq e^{-c}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の並びの束と、一様な並びの束に、毎回同じ番号のカードを選ぶ。一度選ばれたカードは、以後、両方の束で同じ位置にある。よって、すべてのカードが1回以上選ばれる時刻 <InlineMath math="\tau" /> の後、2つの束は一致する。Lemma 3.4-1 より <InlineMath math="d(n) \leq \mathbb{P}(\tau > n)" /> である。あるカードが <InlineMath math="n" /> 回選ばれない確率は <InlineMath math="(1-1/N)^n" /> で、和をとる。<InlineMath math="(1-1/N)^n \leq e^{-n/N}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">52枚の場合に、具体的な回数を計算します。</p>

            <ContentBox type="example" title="Example 5.4-4 (52枚のカード)">
                <p><InlineMath math="N = 52" /> では <InlineMath math="N \log N \approx 205" /> である。<InlineMath math="c = 3" /> とすると、<InlineMath math="362" /> 回で距離は <InlineMath math="e^{-3} \approx 0.05" /> 以下になる。</p>
            </ContentBox>

            <p className="leading-relaxed">すべてのカードが選ばれるまでの時間は、景品を全種類集める問題と同じです。混合の時間が、この問題の答えで決まりました。</p>

            <ContentBox type="remark" title="カットオフ現象">
                <p>大きな束では、全変動距離は長い間ほぼ <InlineMath math="1" /> のままで、ある回数の付近で急に <InlineMath math="0" /> に近づきます。これをカットオフ現象といいます。ダイアコニスらは、普通のリフルシャッフルでは、52枚なら7回程度が目安になることを示しました。</p>
            </ContentBox>

            <p className="leading-relaxed">混合時間の評価は、アルゴリズムの計算量の評価そのものです。状態の数が指数的に大きくても、混合時間が変数の数の多項式で抑えられれば、効率よく標本がとれます。このような速い混合を示すことは、数え上げの近似計算の理論の中心的な課題になっています。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>混合時間は、全変動距離が指定値以下になる最小の回数である。</li>
                    <li>可逆な連鎖では、第2固有値の冪が距離の上下を決める。</li>
                    <li>ランダム・トゥ・トップは、約 <InlineMath math="N \log N" /> 回で混ざる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
