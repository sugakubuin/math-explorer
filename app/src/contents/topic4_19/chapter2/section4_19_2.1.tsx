import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4194, Fig4195 } from '../figures/Figures';

export default function MartingaleAndStoppingTime() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">毎回の勝ち負けが公平な賭けでは、これまでの結果がどうであっても、今後の所持金の平均は現在の所持金に等しくなります。この「条件付き期待値が現在の値に一致する」という性質だけを取り出したものがマルチンゲールです。</p>

            <p className="leading-relaxed">簡単な性質に見えますが、ここから、最大値の評価、停止の定理、収束の定理という強力な道具がすべて導かれます。独立性のような強い仮定がいらないので、確率積分や統計、数理ファイナンスの基礎にもなります。この節では、定義と代表的な例、新しいマルチンゲールをつくる方法、そして賭けをやめる時刻である停止時刻の扱いを整理します。離散時間のマルチンゲールの定義と基本的な性質は、4-18 確率論II の §4.3 で扱いました。ここでは、連続時間も含めた形で述べ直し、停止時刻と停止した過程を調べます。これらは、次の節の任意抽出定理の準備です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と例</h2>

            <p className="leading-relaxed">時間の添字は、離散時間なら <InlineMath math="n = 0, 1, 2, \ldots" />、連続時間なら <InlineMath math="t \geq 0" /> とします。フィルトレーションを1つ固定して考えます。離散時間の場合は、4-18 確率論II の Definition 4.3-1 と同じ定義です。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (マルチンゲール)">
                <p>適合した可積分な過程 <InlineMath math="(M_t)" /> が、すべての <InlineMath math="s < t" /> で</p>
                <BlockMath math="E[M_t \mid \mathcal{F}_s] = M_s" />
                <p className="mt-2">を満たすとき、<b>マルチンゲール</b>（martingale）という。等号を <InlineMath math="\geq" /> にしたものを<b>劣マルチンゲール</b>（submartingale）、<InlineMath math="\leq" /> にしたものを<b>優マルチンゲール</b>（supermartingale）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (補償されたポアソン過程)">
                <p><InlineMath math="N" /> を強度 <InlineMath math="\lambda > 0" /> のポアソン過程とし、<InlineMath math="N" /> の自然なフィルトレーションを考える。<InlineMath math="s < t" /> のとき、増分 <InlineMath math="N_t - N_s" /> は <InlineMath math="\mathcal{F}_s" /> と独立で、平均は <InlineMath math="\lambda (t - s)" /> である。したがって <InlineMath math="E[N_t - \lambda t \mid \mathcal{F}_s] = N_s - \lambda s" /> となり、<InlineMath math="N_t - \lambda t" /> は連続時間のマルチンゲールである。<InlineMath math="N_t" /> 自身は、<InlineMath math="E[N_t \mid \mathcal{F}_s] = N_s + \lambda (t - s) \geq N_s" /> だから、劣マルチンゲールである。</p>
            </ContentBox>

            <p className="leading-relaxed">離散時間の代表例は、独立な <InlineMath math="\pm 1" />（確率 <InlineMath math="1/2" /> ずつ）の和 <InlineMath math="S_n" /> で、4-18 確率論II の Example 4.3-1 と Example 4.3-2 で見たように、<InlineMath math="S_n" /> はマルチンゲール、<InlineMath math="S_n^2 - n" /> もマルチンゲールで、<InlineMath math="S_n^2" /> は劣マルチンゲールです。道の様子を、図に示します。</p>

            <Figure label="Figure 2.1-1" caption={<>ランダムウォークの道。位置の平均は出発点のままで、散らばりだけが時間とともに広がる。</>}>
                <Fig4194 />
            </Figure>

            <p className="leading-relaxed">定義の等式は、隣り合う時刻で成り立てば、タワー性を繰り返し使うことで任意の2時刻でも成り立ちます。離散時間で確かめるときは、1歩先だけを計算すれば十分です。</p>

            <p className="leading-relaxed">もう1つの基本的な例は、1つの確率変数の予測値を時間順に並べたものです。可積分な <InlineMath math="Z" /> に対して <InlineMath math="M_n = E[Z \mid \mathcal{F}_n]" /> とおくと、タワー性によりマルチンゲールになります。情報が増えるにつれて予測が更新されていく様子を表しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数と変換</h2>

            <p className="leading-relaxed">マルチンゲールに凸関数をかけると、劣マルチンゲールになります。離散時間の場合は、4-18 確率論II の Proposition 4.3-1 で示しました。その証明は、凸関数を支持直線の上限で表し、条件付き期待値の線形性と単調性を使うもので、連続時間の過程にも、そのまま通用します。劣マルチンゲールに、単調非減少な凸関数をかけた場合も、同じ議論で劣マルチンゲールになります。たとえば <InlineMath math="|M_t|" />、<InlineMath math="M_t^2" />、<InlineMath math="(M_t - a)^+" /> は劣マルチンゲールです。次に、賭け金を毎回変える操作を考えます。</p>

            <ContentBox type="example" title="Example 2.1-2 (賭けの戦略)">
                <p><InlineMath math="H_n" /> を <InlineMath math="n" /> 回目の賭け金とする。<InlineMath math="H_n" /> は <InlineMath math="n-1" /> 回目までの結果で決める。たとえば直前に負けたら賭け金を2倍にする戦略である。所持金の増減は <InlineMath math="(H \cdot S)_n = H_1 \xi_1 + \cdots + H_n \xi_n" /> で、各項の条件付き期待値は <InlineMath math="H_k E[\xi_k] = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の観察は、一般のマルチンゲールと有界な戦略に対して成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (マルチンゲール変換)">
                <p>離散時間で、<InlineMath math="H_n" /> は有界で <InlineMath math="\mathcal{F}_{n-1}" /> 可測とし、<InlineMath math="\displaystyle (H \cdot X)_n = \sum_{k=1}^n H_k (X_k - X_{k-1})" /> とする。<InlineMath math="X" /> がマルチンゲールならば <InlineMath math="H \cdot X" /> もマルチンゲールである。<InlineMath math="H_n \geq 0" /> で <InlineMath math="X" /> が劣マルチンゲールならば <InlineMath math="H \cdot X" /> も劣マルチンゲールである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>取り出し性より</p>
                <BlockMath math="\begin{aligned} &E[(H \cdot X)_{n+1} - (H \cdot X)_n \mid \mathcal{F}_n] \\ &= H_{n+1} E[X_{n+1} - X_n \mid \mathcal{F}_n] \end{aligned}" />
                <p className="mt-2">となる。右辺は、<InlineMath math="X" /> がマルチンゲールならば <InlineMath math="0" />、劣マルチンゲールで <InlineMath math="H_{n+1} \geq 0" /> ならば非負である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公平な賭けは、どんな戦略をとっても公平なままです。有利にする方法はありません。これを積分の形にしたものが、第4章の確率積分です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">賭けをいつやめるかは、自由に決めてよい要素です。ただし、将来の結果を見てから「やめた」ことにするのは許されません。この当然の制約を式にしたものが、§1.4で定義した停止時刻です。ここからは、停止時刻どうしを組み合わせても停止時刻になること、連続時間の道が集合に到達する時刻の扱い、そして停止した過程の性質を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">停止時刻の性質</h2>

            <p className="leading-relaxed">離散時間では、<InlineMath math="\{ \tau \leq n \} \in \mathcal{F}_n" /> は <InlineMath math="\{ \tau = n \} \in \mathcal{F}_n" /> がすべての <InlineMath math="n" /> で成り立つことと同じです。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (停止時刻の基本性質)">
                <p><InlineMath math="\sigma, \tau" /> を停止時刻とする。<InlineMath math="\min(\sigma, \tau)" /> と <InlineMath math="\max(\sigma, \tau)" /> は停止時刻であり、<InlineMath math="\mathcal{F}_\tau" /> はシグマ加法族である。<InlineMath math="\sigma \leq \tau" /> ならば <InlineMath math="\mathcal{F}_\sigma \subset \mathcal{F}_\tau" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{ \min(\sigma, \tau) \leq t \}" /> は <InlineMath math="\{ \sigma \leq t \} \cup \{ \tau \leq t \}" />、最大値の場合は共通部分だから、<InlineMath math="\mathcal{F}_t" /> に属する。<InlineMath math="A \in \mathcal{F}_\tau" /> ならば、<InlineMath math="A^c \cap \{ \tau \leq t \}" /> は <InlineMath math="\{ \tau \leq t \}" /> から <InlineMath math="A \cap \{ \tau \leq t \}" /> を除いた集合だから、<InlineMath math="A^c" /> も <InlineMath math="\mathcal{F}_\tau" /> に属する。可算和は明らかに保たれる。<InlineMath math="\sigma \leq \tau" />、<InlineMath math="A \in \mathcal{F}_\sigma" /> ならば、<InlineMath math="A \cap \{ \tau \leq t \} = (A \cap \{ \sigma \leq t \}) \cap \{ \tau \leq t \} \in \mathcal{F}_t" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質の使い道として最も多いのが、有界でない停止時刻を途中で打ち切る操作です。</p>

            <ContentBox type="example" title="Example 2.1-3 (打ち切った到達時刻)">
                <p><InlineMath math="\tau" /> を <InlineMath math="S_n" /> が初めて <InlineMath math="3" /> に達する時刻とすると、<InlineMath math="\min(\tau, 100)" /> は停止時刻で、<InlineMath math="100" /> 以下である。「<InlineMath math="3" /> に達したらやめるが、遅くとも <InlineMath math="100" /> 回でやめる」という規則に当たる。</p>
            </ContentBox>

            <p className="leading-relaxed">有界な停止時刻にすることは、次の節の定理を使うための基本的な工夫です。次に、連続時間の到達時刻を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">到達時刻</h2>

            <p className="leading-relaxed">連続時間で道が集合に初めて入る時刻は、集合が開か閉かで扱いが変わります。開集合の場合には、少し大きい情報系が必要になります。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (右からのフィルトレーション)">
                <p><InlineMath math="\displaystyle \mathcal{F}_{t+} = \bigcap_{u > t} \mathcal{F}_u" /> と定める。すべての <InlineMath math="t" /> で <InlineMath math="\mathcal{F}_{t+} = \mathcal{F}_t" /> であるフィルトレーションは<b>右連続</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (直後に分かる事象)">
                <p>公平な硬貨を1回投げた結果を <InlineMath math="\varepsilon = \pm 1" /> とし、<InlineMath math="X_t = \varepsilon t" /> とする。自然なフィルトレーションは、<InlineMath math="\mathcal{F}_0" /> が自明で、<InlineMath math="t > 0" /> では <InlineMath math="\sigma(\varepsilon)" /> である。よって <InlineMath math="\mathcal{F}_{0+} = \sigma(\varepsilon)" /> は <InlineMath math="\mathcal{F}_0" /> より大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">到達時刻が停止時刻かどうかは、この違いに注意して述べる必要があります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (到達時刻)">
                <p><InlineMath math="X" /> を道が連続な適合過程、<InlineMath math="\tau_A = \inf \{ t \geq 0 : X_t \in A \}" /> とする。<InlineMath math="A" /> が閉集合ならば <InlineMath math="\tau_A" /> は停止時刻である。<InlineMath math="A" /> が開集合ならば、<InlineMath math="\tau_A" /> はフィルトレーション <InlineMath math="(\mathcal{F}_{t+})" /> の停止時刻である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉集合の場合、道の連続性より、<InlineMath math="\tau_A \leq t" /> は、<InlineMath math="A" /> との距離 <InlineMath math="d(X_s, A)" /> の、<InlineMath math="[0,t]" /> の有理数と <InlineMath math="t" /> にわたる下限が <InlineMath math="0" /> であることと同じである。右辺は <InlineMath math="\mathcal{F}_t" /> の事象である。開集合の場合、道の連続性より <InlineMath math="\{ \tau_A < t \}" /> は、有理数 <InlineMath math="s < t" /> について <InlineMath math="\{ X_s \in A \}" /> の和をとったもので、<InlineMath math="\mathcal{F}_t" /> に属する。<InlineMath math="\{ \tau_A \leq t \}" /> は、<InlineMath math="u > t" /> の有理数について <InlineMath math="\{ \tau_A < u \}" /> の共通部分だから <InlineMath math="\mathcal{F}_{t+}" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">典型的な例は、過程がある区間から出る時刻です。</p>

            <ContentBox type="example" title="Example 2.1-5 (区間からの脱出)">
                <p><InlineMath math="X" /> が連続で <InlineMath math="X_0 = 0" /> のとき、<InlineMath math="\tau = \inf \{ t : |X_t| \geq 1 \}" /> は、閉集合 <InlineMath math="|x| \geq 1" /> への到達時刻だから停止時刻である。連続性より、<InlineMath math="\tau < \infty" /> ならば <InlineMath math="|X_\tau| = 1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">道が連続であれば、到達した瞬間の値は境界の値です。跳びがある場合には、境界を飛び越えることがあるので注意が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">停止した過程</h2>

            <p className="leading-relaxed">停止時刻で値を固定した過程 <InlineMath math="X_t^\tau = X_{\min(t, \tau)}" /> を、<b>停止した過程</b>（stopped process）といいます。まず可測性を確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-4 (停止した値の可測性)">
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

            <ContentBox type="example" title="Example 2.1-6 (目標額でやめる賭け)">
                <p><InlineMath math="S_n" /> を <InlineMath math="\tau = \inf \{ n : S_n = 3 \}" /> で停止すると、到達後はずっと <InlineMath math="3" /> になる。到達前は <InlineMath math="2" /> 以下の値を自由に動く。</p>
            </ContentBox>

            <Figure label="Figure 2.1-2" caption={<>水準に達した時点で値を固定した、停止した過程。</>}>
                <Fig4195 />
            </Figure>

            <ContentBox type="proposition" title="Proposition 2.1-5 (停止したマルチンゲール)">
                <p>離散時間で、<InlineMath math="M" /> がマルチンゲールで <InlineMath math="\tau" /> が停止時刻ならば、停止した過程 <InlineMath math="M^\tau" /> もマルチンゲールである。劣マルチンゲールについても同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H_k = 1_{\{ \tau \geq k \}}" /> は <InlineMath math="\{ \tau \leq k - 1 \}" /> の補集合の定義関数だから <InlineMath math="\mathcal{F}_{k-1}" /> 可測である。<InlineMath math="M_{\min(n, \tau)} = M_0 + (H \cdot M)_n" /> と書けるので、Proposition 2.1-1 が適用できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">「停止する」とは、ある時刻から賭け金を <InlineMath math="0" /> にすることにほかなりません。これだけで、次の節の定理の半分が得られたことになります。</p>

            <ContentBox type="remark" title="マルチンゲールの注意点">
                <p>マルチンゲールは、もとは負けるたびに賭け金を倍にする戦略の名前でした。なお、<InlineMath math="E[M_t]" /> が一定というだけではマルチンゲールではありません。定義は、過去のすべての情報で条件づけた等式を要求します。</p>
                <p className="mt-2">また、<InlineMath math="E[M_{\min(n, \tau)}] = E[M_0]" /> はつねに成り立ちます。しかし <InlineMath math="n \to \infty" /> の極限をとって <InlineMath math="E[M_\tau] = E[M_0]" /> とできるとは限りません。上の例では <InlineMath math="M_\tau = 3" /> がつねに成り立ち、出発点 <InlineMath math="0" /> と一致しません。</p>
            </ContentBox>

            <p className="leading-relaxed">マルチンゲールと停止時刻は、偶然の時刻を扱うための基本の言葉です。ここで用意した例と変換の方法は、次の節以降の証明で道具として使います。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マルチンゲールは、条件付き期待値が現在の値に一致する適合過程である。</li>
                    <li>凸関数をかけると劣マルチンゲールになる。1歩前の情報で決まる係数による変換は、性質を保つ。</li>
                    <li>停止時刻の最小値と最大値は停止時刻で、大きい時刻ほど情報が多い。</li>
                    <li>閉集合への到達時刻は停止時刻、開集合の場合は右連続化した情報系の停止時刻である。</li>
                    <li>離散時間のマルチンゲールは、停止してもマルチンゲールである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
