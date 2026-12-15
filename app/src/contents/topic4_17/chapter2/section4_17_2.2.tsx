import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RecurrenceTransience() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">出発した状態へ、いつか必ず戻るでしょうか。戻るとしたら、何度でも戻るでしょうか。この問いは、連鎖の長時間の振る舞いを分ける最も基本的な分かれ道です。酔った人が自宅に帰り着くかという、ランダムウォークの有名な問題もこれにあたります。</p>

            <p className="leading-relaxed">強マルコフ性を使うと、答えは意外に単純になります。一度戻るたびに状況が振り出しに戻るので、戻る回数は、同じ賭けを繰り返して失敗するまでの回数のように分布するのです。この節では、その考えから判定法を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再帰性の定義と判定条件</h2>

            <p className="leading-relaxed">時刻 <InlineMath math="1" /> 以降で <InlineMath math="y" /> を初めて訪れる時刻を <InlineMath math="T_y" />、訪れる回数を <InlineMath math="N_y = \#\lbrace n \geq 1 \mid X_n = y \rbrace" /> とします。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (再帰性と一時性)">
                <p><InlineMath math="\rho_{xy} = \mathbb{P}_x(T_y < \infty)" /> を <InlineMath math="x" /> から <InlineMath math="y" /> への<b>到達確率</b>という。<InlineMath math="\rho_{yy} = 1" /> のとき、状態 <InlineMath math="y" /> は<b>再帰的</b>（recurrent）であるといい、<InlineMath math="\rho_{yy} < 1" /> のとき<b>一時的</b>（transient）、または過渡的であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (吸収と脱出)">
                <p><InlineMath math="p(0,0) = 1/2" />、<InlineMath math="p(0,1) = 1/2" />、<InlineMath math="p(1,1) = 1" /> とする。<InlineMath math="0" /> からは、戻るには最初の移動で <InlineMath math="0" /> に留まるしかないので <InlineMath math="\rho_{00} = 1/2" /> で一時的である。<InlineMath math="1" /> は <InlineMath math="\rho_{11} = 1" /> で再帰的である。</p>
            </ContentBox>

            <p className="leading-relaxed">戻る確率 <InlineMath math="\rho_{yy}" /> が分かると、訪問回数の分布がすべて決まります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (訪問回数と再帰性の判定)">
                <p>(1) <InlineMath math="k \geq 1" /> に対して <InlineMath math="\mathbb{P}_x(N_y \geq k) = \rho_{xy} \, \rho_{yy}^{k-1}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="y" /> が再帰的であることと、次の発散は同値である。</p>
                <BlockMath math="\sum_{n=1}^{\infty} p^{(n)}(y,y) = \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="k = 1" /> は定義である。<InlineMath math="k" /> 回目の訪問の時刻は停止時刻で、その後は <InlineMath math="y" /> から出発する連鎖だから、Theorem 1.4-2 より、さらに訪問する確率は <InlineMath math="\rho_{yy}" /> である。帰納法で主張を得る。</p>
                <p className="mt-2">(2) 回数は指示関数の和だから</p>
                <BlockMath math="\begin{aligned} \mathbb{E}_y[N_y] &= \sum_{n \geq 1} p^{(n)}(y,y) \\ &= \sum_{k \geq 1} \rho_{yy}^{k} \end{aligned}" />
                <p className="mt-2">である。等比級数は、<InlineMath math="\rho_{yy} = 1" /> のときに限り発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の (1) から、再帰的な状態には確率1で無限回戻り、一時的な状態には有限回しか戻らないことが分かります。中間の可能性はありません。</p>

            <ContentBox type="example" title="Example 2.2-2 (期待訪問回数)">
                <p>上の例の状態 <InlineMath math="0" /> では <InlineMath math="p^{(n)}(0,0) = 2^{-n}" /> で、和は <InlineMath math="1" /> である。<InlineMath math="\rho/(1-\rho) = 1" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">判定条件が遷移確率の和で書けたので、行列の冪が計算できる連鎖では、再帰性を解析的に調べられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">類による保存</h2>

            <p className="leading-relaxed">再帰性は、通信類の中では共通の性質です。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (再帰性の類性質)">
                <p><InlineMath math="x" /> が再帰的で <InlineMath math="x \to y" /> ならば、<InlineMath math="y" /> も再帰的で、<InlineMath math="\rho_{xy} = \rho_{yx} = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \neq x" /> とする。<InlineMath math="x" /> から <InlineMath math="y" /> への、途中で <InlineMath math="x" /> を通らない正の確率の道がある。その確率を <InlineMath math="q > 0" /> とすると、マルコフ性より</p>
                <BlockMath math="q \, (1 - \rho_{yx}) \leq \mathbb{P}_x(T_x = \infty) = 0" />
                <p className="mt-2">だから <InlineMath math="\rho_{yx} = 1" /> である。<InlineMath math="p^{(k)}(y,x) > 0" />、<InlineMath math="p^{(m)}(x,y) > 0" /> とすると</p>
                <BlockMath math="\begin{aligned} &p^{(k+n+m)}(y,y) \\ &\quad \geq p^{(k)}(y,x) p^{(n)}(x,x) p^{(m)}(x,y) \end{aligned}" />
                <p className="mt-2">で、<InlineMath math="n" /> の和は発散する。よって <InlineMath math="y" /> は再帰的である。<InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替えると <InlineMath math="\rho_{xy} = 1" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対偶をとると、外へ出たら戻れない道がある状態は一時的だということになります。これで、有限状態の連鎖は完全に分類できます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (有限状態の分類)">
                <p>(1) 閉じていない通信類の状態は一時的である。</p>
                <p className="mt-2">(2) 有限で閉じた通信類の状態は再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \to y" /> で <InlineMath math="y" /> が類の外ならば <InlineMath math="y \to x" /> でない。<InlineMath math="x" /> が再帰的とすると Theorem 2.2-2 に反する。</p>
                <p className="mt-2">(2) 類 <InlineMath math="C" /> の <InlineMath math="x" /> を固定すると、すべての <InlineMath math="n" /> で <InlineMath math="\displaystyle \sum_{y \in C} p^{(n)}(x,y) = 1" /> である。<InlineMath math="n" /> の和は発散し、<InlineMath math="C" /> は有限だから、ある <InlineMath math="y \in C" /> で <InlineMath math="\displaystyle \sum_n p^{(n)}(x,y) = \infty" /> である。一時的なら、この和は有限だから、<InlineMath math="y" /> は再帰的で、類性質から全体が再帰的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限性の仮定は落とせません。無限状態では、閉じた類でも一時的になることがあります。</p>

            <ContentBox type="example" title="Example 2.2-3 (右へ偏った歩み)">
                <p>整数上で右へ確率 <InlineMath math="0.7" />、左へ確率 <InlineMath math="0.3" /> で動くと、全体が1つの閉じた類である。大数の法則より <InlineMath math="X_n/n \to 0.4" /> で、<InlineMath math="X_n \to \infty" /> だから、原点には有限回しか戻らない。</p>
            </ContentBox>

            <p className="leading-relaxed">では、左右が対称なランダムウォークはどうでしょうか。次の節で、次元によって答えが変わることを示します。</p>

            <ContentBox type="remark" title="ギャンブラーの感覚">
                <p>再帰的であっても、戻るまでの時間が短いとは限りません。対称なランダムウォークは必ず原点に戻りますが、戻るまでの時間の期待値は無限大です。この違いは §2.4 で正再帰性として扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">再帰か一時かは、類ごとに決まる定性的な性質です。有限状態では図を見るだけで判定できますが、無限状態では確率の値の微妙な違いが結論を左右します。次の節のランダムウォークは、その代表的な例です。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>再帰性は <InlineMath math="\rho_{yy} = 1" /> で定め、<InlineMath math="p^{(n)}(y,y)" /> の和の発散と同値である。</li>
                    <li>再帰性は通信類の性質である（Theorem 2.2-2）。</li>
                    <li>有限状態では、閉じた類が再帰的で、他の状態は一時的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
