import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4193 } from '../figures/Figures';

export default function MarkovProperty() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">多くの過程では、将来の振る舞いは現在の状態が分かれば決まり、そこに至るまでの経緯は影響しません。この「記憶をもたない」という性質をマルコフ性といいます。計算がしやすくなるうえ、偏微分方程式との結びつきの出発点にもなります。</p>

            <p className="leading-relaxed">さらに、現在という時刻が固定の時刻ではなく「初めてある水準に達した瞬間」のような偶然の時刻であっても、同じ性質が成り立つかどうかが問題になります。この節ではそのための用語を整え、離散時間の場合に強マルコフ性を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィルトレーション</h2>

            <p className="leading-relaxed">時刻 <InlineMath math="t" /> までに得られる情報は、シグマ加法族で表します。時間が進むと情報は増えるので、増加する族になります。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (フィルトレーション)">
                <p>添字 <InlineMath math="t" /> について増加する部分シグマ加法族の族 <InlineMath math="(\mathcal{F}_t)" /> を<b>フィルトレーション</b>（filtration、情報系）という。各 <InlineMath math="t" /> で <InlineMath math="X_t" /> が <InlineMath math="\mathcal{F}_t" /> 可測であるとき、<InlineMath math="X" /> は <InlineMath math="(\mathcal{F}_t)" /> に<b>適合する</b>（adapted）という。<InlineMath math="\mathcal{F}_t^X = \sigma(X_s : s \leq t)" /> を <InlineMath math="X" /> の<b>自然なフィルトレーション</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (硬貨投げの情報)">
                <p>ランダムウォークの自然なフィルトレーションでは、<InlineMath math="\mathcal{F}_2" /> は最初の2回の結果で決まる4つの事象を最小単位とする。事象 <InlineMath math="\{ S_2 = 0 \}" /> は <InlineMath math="\mathcal{F}_2" /> に属するが、<InlineMath math="\{ S_3 = 1 \}" /> は属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">この用語を使うと、マルコフ性は「過去の情報をすべて与えても、現在の値だけを与えても同じ予測になる」と表せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ性</h2>

            <p className="leading-relaxed">条件付き期待値の性質を使うと、次の定義が自然に書けます。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (マルコフ性)">
                <p><InlineMath math="X" /> が <InlineMath math="(\mathcal{F}_t)" /> に適合し、すべての <InlineMath math="s < t" /> とボレル集合 <InlineMath math="B" /> について</p>
                <BlockMath math="P(X_t \in B \mid \mathcal{F}_s) = P(X_t \in B \mid X_s)" />
                <p className="mt-2">がほとんど確実に成り立つとき、<InlineMath math="X" /> は<b>マルコフ過程</b>（Markov process）であるといい、この性質を<b>マルコフ性</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (ランダムウォーク)">
                <p><InlineMath math="S_{n+1} = S_n + \xi_{n+1}" /> で <InlineMath math="\xi_{n+1}" /> は <InlineMath math="\mathcal{F}_n" /> と独立である。よって <InlineMath math="P(S_{n+1} = j \mid \mathcal{F}_n)" /> は、<InlineMath math="|j - S_n| = 1" /> のとき <InlineMath math="1/2" />、それ以外で <InlineMath math="0" /> となり、<InlineMath math="S_n" /> だけの関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">独立な増分をもつ過程がマルコフ過程になることを示すために、独立性を使った条件付き期待値の計算を補題にしておきます。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (独立な部分の積分)">
                <p><InlineMath math="X" /> は <InlineMath math="\mathcal{G}" /> 可測、<InlineMath math="Y" /> は <InlineMath math="\mathcal{G}" /> と独立とし、<InlineMath math="h(x,y)" /> を有界なボレル関数とする。<InlineMath math="H(x) = E[h(x, Y)]" /> とおくと次が成り立つ。</p>
                <BlockMath math="E[h(X,Y) \mid \mathcal{G}] = H(X)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z" /> を有界な <InlineMath math="\mathcal{G}" /> 可測変数とする。<InlineMath math="Y" /> は <InlineMath math="(X, Z)" /> と独立だから、結合分布は直積になる。フビニの定理より <InlineMath math="E[h(X,Y) Z] = E[H(X) Z]" /> である。<InlineMath math="H(X)" /> は <InlineMath math="\mathcal{G}" /> 可測なので、条件付き期待値の定義から主張が従う。<InlineMath math="Y" /> がベクトルや可算列に値をとる場合も同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使うと、定理の証明は、現在の値と今後の増分を分けるだけになります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (独立増分過程のマルコフ性)">
                <p><InlineMath math="X" /> は <InlineMath math="(\mathcal{F}_t)" /> に適合し、すべての <InlineMath math="s < t" /> で <InlineMath math="X_t - X_s" /> が <InlineMath math="\mathcal{F}_s" /> と独立であるとする。このとき <InlineMath math="X" /> はマルコフ過程である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h(x,y) = 1_B(x + y)" />、<InlineMath math="X_s" /> を可測な部分、<InlineMath math="Y = X_t - X_s" /> とする。補題より <InlineMath math="P(X_t \in B \mid \mathcal{F}_s) = H(X_s)" /> で、右辺は <InlineMath math="\sigma(X_s)" /> 可測である。両辺を <InlineMath math="\sigma(X_s)" /> で条件づければ、タワー性より <InlineMath math="P(X_t \in B \mid X_s) = H(X_s)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第3章のブラウン運動と第5章のポアソン過程は、どちらもこの定理でマルコフ過程になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">停止時刻と強マルコフ性</h2>

            <p className="leading-relaxed">偶然に定まる時刻のうち、「その時刻になったかどうかがその時点の情報で分かる」ものが扱いやすい対象です。</p>

            <ContentBox type="definition" title="Definition 1.4-3 (停止時刻)">
                <p><InlineMath math="[0, \infty]" /> に値をとる確率変数 <InlineMath math="\tau" /> が、すべての <InlineMath math="t" /> で <InlineMath math="\{ \tau \leq t \} \in \mathcal{F}_t" /> を満たすとき、<InlineMath math="\tau" /> を<b>停止時刻</b>（停止時間、マルコフ時刻、stopping time、optional time）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (初めて水準に達する時刻)">
                <p>ランダムウォークで <InlineMath math="\tau = \inf \{ n : S_n = 3 \}" /> とする。<InlineMath math="\{ \tau \leq n \}" /> は <InlineMath math="S_0, \ldots, S_n" /> のどれかが <InlineMath math="3" /> であるという事象だから、<InlineMath math="\mathcal{F}_n" /> に属する。一方「最後に <InlineMath math="0" /> にいる時刻」は、将来を見ないと決まらないので停止時刻ではない。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>水準に初めて達する時刻は、そこまでの道だけで判定できる。</>}>
                <Fig4193 />
            </Figure>

            <p className="leading-relaxed">停止時刻までの情報を表すシグマ加法族 <InlineMath math="\mathcal{F}_\tau" /> は、すべての <InlineMath math="t" /> で <InlineMath math="A \cap \{ \tau \leq t \} \in \mathcal{F}_t" /> となる事象 <InlineMath math="A" /> の全体と定めます。停止時刻を現在の時刻とするマルコフ性が、強マルコフ性です。</p>

            <ContentBox type="definition" title="Definition 1.4-4 (強マルコフ性)">
                <p>時間的に一様な推移をもつマルコフ過程が<b>強マルコフ性</b>（strong Markov property）をもつとは、任意の停止時刻 <InlineMath math="\tau" /> について、<InlineMath math="\{ \tau < \infty \}" /> 上で、<InlineMath math="\tau" /> 以降の過程 <InlineMath math="(X_{\tau + t})" /> の <InlineMath math="\mathcal{F}_\tau" /> に関する条件付き分布が、<InlineMath math="X_\tau" /> を出発点とする同じ過程の分布になることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (到達後の再出発)">
                <p>上の <InlineMath math="\tau" /> について、<InlineMath math="S_{\tau + n} - S_\tau" /> は <InlineMath math="3" /> に到達した後の歩みである。強マルコフ性が成り立てば、これは過去と独立な新しいランダムウォークになる。</p>
            </ContentBox>

            <p className="leading-relaxed">離散時間で、毎回独立な乱数を使って次の状態を決める過程は、この性質をもちます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (離散時間の強マルコフ性)">
                <p><InlineMath math="\xi_1, \xi_2, \ldots" /> を独立同分布とし、<InlineMath math="X_0" /> はこの列と独立で、<InlineMath math="X_{n+1} = f(X_n, \xi_{n+1})" /> とする。<InlineMath math="\tau" /> を、<InlineMath math="X_0" /> と <InlineMath math="\xi_1, \ldots, \xi_n" /> で定まるフィルトレーションの停止時刻とする。このとき <InlineMath math="A \in \mathcal{F}_\tau" /> と列のボレル集合 <InlineMath math="B" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &P(A, \tau < \infty, (\xi_{\tau+1}, \xi_{\tau+2}, \ldots) \in B) \\ &= P(A, \tau < \infty) P((\xi_1, \xi_2, \ldots) \in B) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \in \mathcal{F}_\tau" /> と有限個の座標のボレル集合 <InlineMath math="B" /> をとる。<InlineMath math="A \cap \{ \tau = n \} \in \mathcal{F}_n" /> は <InlineMath math="\xi_{n+1}, \ldots" /> と独立だから</p>
                <BlockMath math="\begin{aligned} &P(A, \tau = n, (\xi_{n+1}, \ldots, \xi_{n+k}) \in B) \\ &= P(A, \tau = n) P((\xi_1, \ldots, \xi_k) \in B) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="n" /> について和をとると主張を得る。<InlineMath math="X_{\tau + n}" /> は <InlineMath math="X_\tau" /> と <InlineMath math="\tau" /> 以降の乱数から同じ規則で作られるので、強マルコフ性が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">連続時間では停止時刻が非可算個の値をとるので、この場合分けは使えません。第3章では2進有理数の時刻で近似して、ブラウン運動の強マルコフ性を示します。</p>

            <ContentBox type="remark" title="マルコフ性と強マルコフ性の違い">
                <p>連続時間では、マルコフ性をもつが強マルコフ性をもたない過程があります。原点から出発すると動き続けるのに、それ以外の時刻に原点を通ると性質が変わるような例です。強マルコフ性は、道と推移の両方の正則性があって初めて得られます。</p>
            </ContentBox>

            <p className="leading-relaxed">強マルコフ性は、到達時刻を含む計算で繰り返し使います。離散時間の定理の形を覚えておくと、連続時間の場合の見通しもよくなります。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フィルトレーションは時刻までの情報を表し、停止時刻はその情報で判定できる偶然の時刻である。</li>
                    <li>独立な増分をもつ適合過程はマルコフ過程である。</li>
                    <li>離散時間の乱数による更新では、強マルコフ性が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
