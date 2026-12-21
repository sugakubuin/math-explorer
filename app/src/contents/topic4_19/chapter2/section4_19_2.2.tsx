import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OptionalSampling() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">公平な賭けを、都合のよい時刻でやめれば得ができるでしょうか。やめる時刻が停止時刻で、しかも有界ならば、答えは否定的です。停止時刻での所持金の平均は、出発点の値のままです。</p>

            <p className="leading-relaxed">この事実を任意抽出定理といいます。定理の応用は広く、到達確率や平均到達時間の計算、過程の最大値の評価などがその代表です。この節では離散時間で証明したあと、近似によって連続時間に拡張します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散時間の任意抽出定理</h2>

            <p className="leading-relaxed">前の節の変換の考え方を使うと、証明は短くすみます。4-18 確率論II の Theorem 4.3-1 は、期待値の形の定理でした。次の定理は、それを、2つの停止時刻の間の条件付き期待値の形に強めたものです。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (任意抽出定理（離散時間）)">
                <p><InlineMath math="X" /> を離散時間の劣マルチンゲール、<InlineMath math="\sigma \leq \tau \leq N" /> を停止時刻とする。このとき次が成り立つ。</p>
                <BlockMath math="E[X_\tau \mid \mathcal{F}_\sigma] \geq X_\sigma" />
                <p className="mt-2"><InlineMath math="X" /> がマルチンゲールならば等号が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|X_\tau| \leq |X_0| + \cdots + |X_N|" /> より可積分である。<InlineMath math="A \in \mathcal{F}_\sigma" /> とし、<InlineMath math="H_k = 1_A 1_{\{ \sigma < k \leq \tau \}}" /> とおく。<InlineMath math="A \cap \{ \sigma \leq k - 1 \}" /> と <InlineMath math="\{ \tau \geq k \}" /> はともに <InlineMath math="\mathcal{F}_{k-1}" /> に属するので、Proposition 2.1-1 より <InlineMath math="H \cdot X" /> は劣マルチンゲールである。<InlineMath math="(H \cdot X)_N = 1_A (X_\tau - X_\sigma)" /> だから、<InlineMath math="E[1_A (X_\tau - X_\sigma)] \geq 0" /> である。マルチンゲールの場合は <InlineMath math="-X" /> にも適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使うと、古典的な確率の問題が数行で解けます。到達確率は 4-18 確率論II で求めたので、ここでは、平均到達時間を求めます。</p>

            <ContentBox type="example" title="Example 2.2-1 (平均到達時間)">
                <p><InlineMath math="S_n" /> を <InlineMath math="-a" /> か <InlineMath math="b" /> に初めて達する時刻 <InlineMath math="\tau" /> で止める（<InlineMath math="a, b" /> は正の整数）。<InlineMath math="\tau < \infty" /> a.s. で、<InlineMath math="b" /> に達する確率が <InlineMath math="a/(a+b)" /> であることは、4-18 確率論II の Example 4.3-4 で示した。<InlineMath math="S_n^2 - n" /> はマルチンゲールだから、<InlineMath math="\min(\tau, n)" /> に定理を使うと <InlineMath math="E[\min(\tau, n)] = E[S_{\min(\tau, n)}^2]" /> である。右辺は <InlineMath math="\max(a, b)^2" /> 以下で有界だから、単調収束定理より <InlineMath math="n \to \infty" /> として <InlineMath math="E \tau = E S_\tau^2" /> を得る。<InlineMath math="S_\tau = b" /> の確率が <InlineMath math="a/(a+b)" />、<InlineMath math="S_\tau = -a" /> の確率が <InlineMath math="b/(a+b)" /> だから、<InlineMath math="E \tau = b^2 \cdot \frac{a}{a+b} + a^2 \cdot \frac{b}{a+b} = ab" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">停止時刻が有界でない場合も、<InlineMath math="\min(\tau, n)" /> に適用してから極限をとる、という手順が基本です。極限の交換には何らかの条件が必要で、その一般的な形は§2.4で扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ドゥーブの最大不等式</h2>

            <p className="leading-relaxed">劣マルチンゲールでは、途中の最大値が最後の値だけで抑えられます。チェビシェフの不等式を道全体に広げた形です。次の定理の第1の不等式は、4-18 確率論II の Theorem 4.3-2 を、事象の上の期待値の形に強めたもので、第2の不等式は、そこからヘルダーの不等式で導かれる、<InlineMath math="p" /> 乗の積分の評価です。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (ドゥーブの最大不等式)">
                <p><InlineMath math="X" /> を非負の劣マルチンゲールとし、<InlineMath math="\displaystyle X_n^* = \max_{k \leq n} X_k" /> とする。<InlineMath math="\lambda > 0" /> と <InlineMath math="p > 1" /> について次が成り立つ。</p>
                <BlockMath math="\lambda P(X_n^* \geq \lambda) \leq E[X_n 1_{\{ X_n^* \geq \lambda \}}]" />
                <BlockMath math="E[(X_n^*)^p] \leq \Big( \frac{p}{p-1} \Big)^p E[X_n^p]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau" /> を <InlineMath math="X_k \geq \lambda" /> となる最初の時刻と <InlineMath math="n" /> の小さいほうとする。<InlineMath math="A = \{ X_n^* \geq \lambda \}" /> は <InlineMath math="\mathcal{F}_\tau" /> に属し、<InlineMath math="A" /> 上で <InlineMath math="X_\tau \geq \lambda" /> である。任意抽出定理より <InlineMath math="\lambda P(A) \leq E[X_\tau 1_A] \leq E[X_n 1_A]" /> を得る。</p>
                <p className="mt-2">次に <InlineMath math="Y = \min(X_n^*, K)" /> とする。<InlineMath math="E[Y^p]" /> は <InlineMath math="p \lambda^{p-1} P(Y \geq \lambda)" /> の積分に等しい。第1の不等式と積分の順序交換より <InlineMath math="E[Y^p] \leq \frac{p}{p-1} E[X_n Y^{p-1}]" /> となる。ヘルダーの不等式より右辺は <InlineMath math="\frac{p}{p-1} (E X_n^p)^{1/p} (E Y^p)^{1 - 1/p}" /> 以下である。両辺を整理して <InlineMath math="K \to \infty" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最もよく使うのは、指数が2の場合です。</p>

            <ContentBox type="example" title="Example 2.2-2 (2次の場合)">
                <p><InlineMath math="M" /> がマルチンゲールならば <InlineMath math="|M|" /> は劣マルチンゲールで、<InlineMath math="p = 2" /> として <InlineMath math="\displaystyle E[\max_{k \leq n} M_k^2] \leq 4 E[M_n^2]" /> を得る。ランダムウォークでは、右辺は <InlineMath math="4n" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">道が右連続な連続時間の場合も、有限個の時刻の集合を細かくしていけば、同じ不等式が <InlineMath math="[0,T]" /> 上の上限について成り立ちます。第4章で確率積分の連続性を示すときに使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続時間の任意抽出定理</h2>

            <p className="leading-relaxed">連続時間では停止時刻を近似します。極限をとるために、条件付き期待値の族が一様可積分であることを使います。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (条件付き期待値の一様可積分性)">
                <p><InlineMath math="Z" /> が可積分ならば、部分シグマ加法族 <InlineMath math="\mathcal{G}" /> をすべて動かした族 <InlineMath math="E[Z \mid \mathcal{G}]" /> は一様可積分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y = E[Z \mid \mathcal{G}]" /> とする。<InlineMath math="A = \{ |Y| > M \}" /> は <InlineMath math="\mathcal{G}" /> の事象だから <InlineMath math="E[|Y| 1_A] \leq E[|Z| 1_A]" /> である。<InlineMath math="P(A) \leq E|Z| / M" /> は <InlineMath math="\mathcal{G}" /> によらず小さくなるので、積分の絶対連続性より右辺は一様に <InlineMath math="0" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使って、定理を連続時間に拡張します。</p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (任意抽出定理（連続時間）)">
                <p><InlineMath math="M" /> を道が右連続なマルチンゲール、<InlineMath math="\sigma \leq \tau \leq T" /> を停止時刻とする。このとき次が成り立つ。</p>
                <BlockMath math="E[M_\tau \mid \mathcal{F}_\sigma] = M_\sigma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau_n = \min(T, \lceil 2^n \tau \rceil 2^{-n})" /> は有限個の値をとる停止時刻で、<InlineMath math="\tau" /> に右から近づく。離散時間の定理より <InlineMath math="M_{\tau_n} = E[M_T \mid \mathcal{F}_{\tau_n}]" /> である。Lemma 2.2-1 より族は一様可積分で、右連続性より <InlineMath math="M_{\tau_n} \to M_\tau" /> だから、ヴィタリの収束定理より <InlineMath math="L^1" /> 収束する。<InlineMath math="A \in \mathcal{F}_\tau \subset \mathcal{F}_{\tau_n}" /> について <InlineMath math="E[M_T 1_A] = E[M_{\tau_n} 1_A]" /> の極限をとり、<InlineMath math="E[M_T \mid \mathcal{F}_\tau] = M_\tau" /> を得る。<InlineMath math="\sigma" /> にも同じ等式を使い、タワー性を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系として、道が右連続なマルチンゲールを停止した過程は、再びマルチンゲールになります。<InlineMath math="\sigma = \min(s, \tau)" /> と <InlineMath math="\min(t, \tau)" /> に定理を使い、<InlineMath math="\tau > s" /> の部分と <InlineMath math="\tau \leq s" /> の部分に分けて確かめられます。</p>

            <ContentBox type="example" title="Example 2.2-3 (指数マルチンゲールの停止)">
                <p><InlineMath math="M_n = \exp(\theta S_n) / (\cosh \theta)^n" /> はマルチンゲールである。<InlineMath math="S_n" /> が <InlineMath math="1" /> に達する時刻 <InlineMath math="\tau" /> で停止すると、<InlineMath math="\theta > 0" /> では値が有界で、<InlineMath math="E[(\cosh \theta)^{-\tau}] = e^{-\theta}" /> が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、定理の仮定が欠かせないことを確認します。</p>

            <ContentBox type="remark" title="条件が崩れる例">
                <p>ランダムウォークが <InlineMath math="1" /> に達する時刻 <InlineMath math="\tau" /> は確率 <InlineMath math="1" /> で有限ですが、<InlineMath math="E[S_\tau] = 1" /> は <InlineMath math="S_0 = 0" /> と一致しません。途中で大きな損失を抱える可能性を許すことが、必勝法の代償です。上の例の式で <InlineMath math="\theta \to 0" /> とすると <InlineMath math="P(\tau < \infty) = 1" /> が確かめられます。</p>
            </ContentBox>

            <p className="leading-relaxed">任意抽出定理と最大不等式は、確率積分の章でも中心的な道具になります。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界な停止時刻では、条件付き期待値の関係がそのまま成り立つ。</li>
                    <li>ドゥーブの不等式は、途中の最大値を終端の値で抑える。</li>
                    <li>連続時間の場合は、停止時刻の近似と一様可積分性で示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
