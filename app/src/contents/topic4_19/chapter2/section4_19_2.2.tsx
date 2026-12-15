import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4195 } from '../figures/Figures';

export default function StoppingTimes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">賭けをいつやめるかは、自由に決めてよい要素です。ただし、将来の結果を見てから「やめた」ことにするのは許されません。この当然の制約を式にしたものが、§1.4で定義した停止時刻です。</p>

            <p className="leading-relaxed">この節では、停止時刻どうしを組み合わせても停止時刻になること、連続時間の道が集合に到達する時刻の扱い、そして停止した過程の性質を調べます。これらは、次の節の任意抽出定理を述べるための準備です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">停止時刻の性質</h2>

            <p className="leading-relaxed">離散時間では、<InlineMath math="\{ \tau \leq n \} \in \mathcal{F}_n" /> は <InlineMath math="\{ \tau = n \} \in \mathcal{F}_n" /> がすべての <InlineMath math="n" /> で成り立つことと同じです。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (停止時刻の基本性質)">
                <p><InlineMath math="\sigma, \tau" /> を停止時刻とする。<InlineMath math="\min(\sigma, \tau)" /> と <InlineMath math="\max(\sigma, \tau)" /> は停止時刻であり、<InlineMath math="\mathcal{F}_\tau" /> はシグマ加法族である。<InlineMath math="\sigma \leq \tau" /> ならば <InlineMath math="\mathcal{F}_\sigma \subset \mathcal{F}_\tau" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{ \min(\sigma, \tau) \leq t \}" /> は <InlineMath math="\{ \sigma \leq t \} \cup \{ \tau \leq t \}" />、最大値の場合は共通部分だから、<InlineMath math="\mathcal{F}_t" /> に属する。<InlineMath math="A \in \mathcal{F}_\tau" /> ならば、<InlineMath math="A^c \cap \{ \tau \leq t \}" /> は <InlineMath math="\{ \tau \leq t \}" /> から <InlineMath math="A \cap \{ \tau \leq t \}" /> を除いた集合だから、<InlineMath math="A^c" /> も <InlineMath math="\mathcal{F}_\tau" /> に属する。可算和は明らかに保たれる。<InlineMath math="\sigma \leq \tau" />、<InlineMath math="A \in \mathcal{F}_\sigma" /> ならば、<InlineMath math="A \cap \{ \tau \leq t \} = (A \cap \{ \sigma \leq t \}) \cap \{ \tau \leq t \} \in \mathcal{F}_t" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質の使い道として最も多いのが、有界でない停止時刻を途中で打ち切る操作です。</p>

            <ContentBox type="example" title="Example 2.2-1 (打ち切った到達時刻)">
                <p><InlineMath math="\tau" /> を <InlineMath math="S_n" /> が初めて <InlineMath math="3" /> に達する時刻とすると、<InlineMath math="\min(\tau, 100)" /> は停止時刻で、<InlineMath math="100" /> 以下である。「<InlineMath math="3" /> に達したらやめるが、遅くとも <InlineMath math="100" /> 回でやめる」という規則に当たる。</p>
            </ContentBox>

            <p className="leading-relaxed">有界な停止時刻にすることは、次の節の定理を使うための基本的な工夫です。次に、連続時間の到達時刻を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">到達時刻</h2>

            <p className="leading-relaxed">連続時間で道が集合に初めて入る時刻は、集合が開か閉かで扱いが変わります。開集合の場合には、少し大きい情報系が必要になります。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (右からのフィルトレーション)">
                <p><InlineMath math="\displaystyle \mathcal{F}_{t+} = \bigcap_{u > t} \mathcal{F}_u" /> と定める。すべての <InlineMath math="t" /> で <InlineMath math="\mathcal{F}_{t+} = \mathcal{F}_t" /> であるフィルトレーションは<b>右連続</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (直後に分かる事象)">
                <p>公平な硬貨を1回投げた結果を <InlineMath math="\varepsilon = \pm 1" /> とし、<InlineMath math="X_t = \varepsilon t" /> とする。自然なフィルトレーションは、<InlineMath math="\mathcal{F}_0" /> が自明で、<InlineMath math="t > 0" /> では <InlineMath math="\sigma(\varepsilon)" /> である。よって <InlineMath math="\mathcal{F}_{0+} = \sigma(\varepsilon)" /> は <InlineMath math="\mathcal{F}_0" /> より大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">到達時刻が停止時刻かどうかは、この違いに注意して述べる必要があります。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (到達時刻)">
                <p><InlineMath math="X" /> を道が連続な適合過程、<InlineMath math="\tau_A = \inf \{ t \geq 0 : X_t \in A \}" /> とする。<InlineMath math="A" /> が閉集合ならば <InlineMath math="\tau_A" /> は停止時刻である。<InlineMath math="A" /> が開集合ならば、<InlineMath math="\tau_A" /> はフィルトレーション <InlineMath math="(\mathcal{F}_{t+})" /> の停止時刻である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉集合の場合、道の連続性より、<InlineMath math="\tau_A \leq t" /> は、<InlineMath math="A" /> との距離 <InlineMath math="d(X_s, A)" /> の、<InlineMath math="[0,t]" /> の有理数と <InlineMath math="t" /> にわたる下限が <InlineMath math="0" /> であることと同じである。右辺は <InlineMath math="\mathcal{F}_t" /> の事象である。開集合の場合、道の連続性より <InlineMath math="\{ \tau_A < t \}" /> は、有理数 <InlineMath math="s < t" /> について <InlineMath math="\{ X_s \in A \}" /> の和をとったもので、<InlineMath math="\mathcal{F}_t" /> に属する。<InlineMath math="\{ \tau_A \leq t \}" /> は、<InlineMath math="u > t" /> の有理数について <InlineMath math="\{ \tau_A < u \}" /> の共通部分だから <InlineMath math="\mathcal{F}_{t+}" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">典型的な例は、過程がある区間から出る時刻です。</p>

            <ContentBox type="example" title="Example 2.2-3 (区間からの脱出)">
                <p><InlineMath math="X" /> が連続で <InlineMath math="X_0 = 0" /> のとき、<InlineMath math="\tau = \inf \{ t : |X_t| \geq 1 \}" /> は、閉集合 <InlineMath math="|x| \geq 1" /> への到達時刻だから停止時刻である。連続性より、<InlineMath math="\tau < \infty" /> ならば <InlineMath math="|X_\tau| = 1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">道が連続であれば、到達した瞬間の値は境界の値です。跳びがある場合には、境界を飛び越えることがあるので注意が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">停止した過程</h2>

            <p className="leading-relaxed">停止時刻で値を固定した過程 <InlineMath math="X_t^\tau = X_{\min(t, \tau)}" /> を、<b>停止した過程</b>（stopped process）といいます。まず可測性を確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (停止した値の可測性)">
                <p><InlineMath math="X" /> を道が右連続な適合過程、<InlineMath math="\tau" /> を停止時刻とする。<InlineMath math="X_{\min(t, \tau)}" /> は <InlineMath math="\mathcal{F}_t" /> 可測である。また <InlineMath math="\tau < \infty" /> の上の <InlineMath math="X_\tau" /> は <InlineMath math="\mathcal{F}_\tau" /> 可測である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho = \min(t, \tau)" /> とし、<InlineMath math="\rho_n = \min(t, \lceil 2^n \rho \rceil 2^{-n})" /> とする。<InlineMath math="\rho_n" /> は有限個の値をとり、<InlineMath math="\rho" /> に右から近づく。<InlineMath math="s < t" /> について <InlineMath math="\{ \rho_n \leq s \} = \{ \rho \leq \lfloor 2^n s \rfloor 2^{-n} \} \in \mathcal{F}_s" /> だから停止時刻である。<InlineMath math="X_{\rho_n}" /> は有限個の値の場合分けで <InlineMath math="\mathcal{F}_t" /> 可測で、右連続性より <InlineMath math="X_\rho" /> に収束する。後半は、<InlineMath math="\{ X_\tau \in B \} \cap \{ \tau \leq t \} = \{ X_\rho \in B \} \cap \{ \tau \leq t \} \in \mathcal{F}_t" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この可測性があるので、停止時刻での値の条件付き期待値を考えることができます。離散時間では、停止した過程がマルチンゲールであることもすぐに分かります。</p>

            <p className="leading-relaxed">具体的な場合で、停止した過程がどのような道になるかを見ておきます。</p>

            <ContentBox type="example" title="Example 2.2-4 (目標額でやめる賭け)">
                <p><InlineMath math="S_n" /> を <InlineMath math="\tau = \inf \{ n : S_n = 3 \}" /> で停止すると、到達後はずっと <InlineMath math="3" /> になる。到達前は <InlineMath math="2" /> 以下の値を自由に動く。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>水準に達した時点で値を固定した、停止した過程。</>}>
                <Fig4195 />
            </Figure>

            <ContentBox type="proposition" title="Proposition 2.2-4 (停止したマルチンゲール)">
                <p>離散時間で、<InlineMath math="M" /> がマルチンゲールで <InlineMath math="\tau" /> が停止時刻ならば、停止した過程 <InlineMath math="M^\tau" /> もマルチンゲールである。劣マルチンゲールについても同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H_k = 1_{\{ \tau \geq k \}}" /> は <InlineMath math="\{ \tau \leq k - 1 \}" /> の補集合の定義関数だから <InlineMath math="\mathcal{F}_{k-1}" /> 可測である。<InlineMath math="M_{\min(n, \tau)} = M_0 + (H \cdot M)_n" /> と書けるので、Proposition 2.1-2 が適用できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">「停止する」とは、ある時刻から賭け金を <InlineMath math="0" /> にすることにほかなりません。これだけで、次の節の定理の半分が得られたことになります。</p>

            <ContentBox type="remark" title="平均は停止しても変わらないか">
                <p><InlineMath math="E[M_{\min(n, \tau)}] = E[M_0]" /> はつねに成り立ちます。しかし <InlineMath math="n \to \infty" /> の極限をとって <InlineMath math="E[M_\tau] = E[M_0]" /> とできるとは限りません。上の例では <InlineMath math="M_\tau = 3" /> がつねに成り立ち、出発点 <InlineMath math="0" /> と一致しません。</p>
            </ContentBox>

            <p className="leading-relaxed">停止時刻は、偶然の時刻を扱うための基本の言葉です。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>停止時刻の最小値と最大値は停止時刻で、大きい時刻ほど情報が多い。</li>
                    <li>閉集合への到達時刻は停止時刻、開集合の場合は右連続化した情報系の停止時刻である。</li>
                    <li>離散時間のマルチンゲールは、停止してもマルチンゲールである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
