import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41910 } from '../figures/Figures';

export default function BrownianStrongMarkov() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ブラウン運動は、固定した時刻 <InlineMath math="s" /> から先を見ると、そこから出発する新しいブラウン運動になります。これは増分の独立性そのものです。</p>

            <p className="leading-relaxed">では、時刻を偶然のものにしても同じでしょうか。たとえば、初めて水準 <InlineMath math="1" /> に達した瞬間から先は、過去と無関係な新しいブラウン運動でしょうか。答えは肯定的で、これが強マルコフ性です。最大値の分布の計算など、多くの結果がこの性質に基づいています。以下では <InlineMath math="B" /> を <InlineMath math="(\mathcal{F}_t)" /> ブラウン運動とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ性と強マルコフ性</h2>

            <p className="leading-relaxed">固定した時刻の場合は、定義からほぼ直ちに分かります。停止時刻の場合には、直後の情報まで含めたシグマ加法族を使います。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (停止時刻の直後までの情報)">
                <p>停止時刻 <InlineMath math="\tau" /> に対して、すべての <InlineMath math="t > 0" /> で <InlineMath math="A \cap \{ \tau < t \} \in \mathcal{F}_t" /> となる事象 <InlineMath math="A" /> の全体を <InlineMath math="\mathcal{F}_{\tau +}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (出発時刻の場合)">
                <p><InlineMath math="\tau = 0" /> のとき、<InlineMath math="\mathcal{F}_{0+}" /> は、すべての <InlineMath math="t > 0" /> で <InlineMath math="\mathcal{F}_t" /> に属する事象の全体である。「どんなに短い区間 <InlineMath math="(0, \varepsilon)" /> の中にも <InlineMath math="B_t > 0" /> となる時刻がある」という事象は、これに属する。</p>
            </ContentBox>

            <p className="leading-relaxed">この情報系は <InlineMath math="\mathcal{F}_\tau" /> を含むので、次の定理は通常の形の強マルコフ性より強い主張です。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (強マルコフ性)">
                <p><InlineMath math="\tau" /> を確率 <InlineMath math="1" /> で有限な停止時刻とし、<InlineMath math="W_t = B_{\tau + t} - B_\tau" /> とする。このとき <InlineMath math="W" /> はブラウン運動で、<InlineMath math="\mathcal{F}_{\tau +}" /> と独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau_n = (\lfloor 2^n \tau \rfloor + 1) 2^{-n}" /> とする。<InlineMath math="A \in \mathcal{F}_{\tau +}" /> について、<InlineMath math="A \cap \{ \tau_n = k 2^{-n} \}" /> は、<InlineMath math="A \cap \{ \tau < k 2^{-n} \}" /> から <InlineMath math="A \cap \{ \tau < (k-1) 2^{-n} \}" /> を除いたものだから <InlineMath math="\mathcal{F}_{k 2^{-n}}" /> に属する。</p>
                <p className="mt-2">有限個の時刻 <InlineMath math="t_1, \ldots, t_m" /> と有界連続関数 <InlineMath math="f" /> をとる。時刻 <InlineMath math="k 2^{-n}" /> からの増分は <InlineMath math="\mathcal{F}_{k 2^{-n}}" /> と独立でブラウン運動の分布をもつので、<InlineMath math="k" /> について和をとると</p>
                <BlockMath math="\begin{aligned} &E[1_A f(B_{\tau_n + t_i} - B_{\tau_n})] \\ &= P(A) E[f(B_{t_i})] \end{aligned}" />
                <p className="mt-2">となる。ここで <InlineMath math="f" /> の引数は <InlineMath math="i = 1, \ldots, m" /> の組である。<InlineMath math="\tau_n \to \tau" /> と道の連続性、有界収束定理より、左辺は <InlineMath math="E[1_A f(W_{t_i})]" /> に収束する。よって <InlineMath math="W" /> の有限次元分布はブラウン運動のもので、<InlineMath math="\mathcal{F}_{\tau +}" /> と独立である。道は明らかに連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>水準に初めて達した時刻から先を切り出すと、原点から出発する新しいブラウン運動になる。</>}>
                <Fig41910 />
            </Figure>

            <p className="leading-relaxed">証明では、停止時刻を右側から近似したことが重要です。左側から近似すると、将来の情報を使わないという性質が保てません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブルーメンタールの0-1法則</h2>

            <p className="leading-relaxed"><InlineMath math="\tau = 0" /> の場合の強マルコフ性は、意外な結論を導きます。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (ブルーメンタールの0-1法則)">
                <p><InlineMath math="B" /> の自然なフィルトレーション <InlineMath math="(\mathcal{F}_t^B)" /> について、<InlineMath math="A \in \mathcal{F}_{0+}^B" /> ならば <InlineMath math="P(A)" /> は <InlineMath math="0" /> か <InlineMath math="1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定理を <InlineMath math="\tau = 0" /> に使うと、<InlineMath math="W = B" /> は <InlineMath math="\mathcal{F}_{0+}^B" /> と独立である。<InlineMath math="A" /> は <InlineMath math="B" /> の値で定まる事象でもあるので、<InlineMath math="A" /> は自分自身と独立で、<InlineMath math="P(A) = P(A)^2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この法則を使うと、出発直後の道の様子を確率1で言い切ることができます。</p>

            <ContentBox type="example" title="Example 3.3-2 (出発直後の振動)">
                <p><InlineMath math="A" /> を、どの <InlineMath math="\varepsilon > 0" /> についても <InlineMath math="(0, \varepsilon)" /> で <InlineMath math="B" /> が正の値をとるという事象とする。区間 <InlineMath math="[0, 1/n]" /> で正の値をとる事象は減少し、確率は <InlineMath math="P(B_{1/n} > 0) = 1/2" /> 以上だから、<InlineMath math="P(A) \geq 1/2" /> である。0-1法則より <InlineMath math="P(A) = 1" /> となる。<InlineMath math="-B" /> に適用すると、負の値もすぐにとる。</p>
            </ContentBox>

            <p className="leading-relaxed">つまりブラウン運動は、出発した直後に原点を無限回横切ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">到達時刻の連鎖</h2>

            <p className="leading-relaxed">強マルコフ性を使うと、到達時刻を独立な部分に分けることができます。</p>

            <p className="leading-relaxed">水準 <InlineMath math="a" /> に達したあとで水準 <InlineMath math="a + b" /> を目指す状況を考えます。</p>

            <ContentBox type="example" title="Example 3.3-3 (2段階の到達)">
                <p><InlineMath math="\tau_a" /> を水準 <InlineMath math="a > 0" /> に初めて達する時刻とする。<InlineMath math="\tau_{a+b} - \tau_a" /> は、<InlineMath math="W" /> が水準 <InlineMath math="b" /> に達する時刻だから、<InlineMath math="\mathcal{F}_{\tau_a}" /> と独立で、<InlineMath math="\tau_b" /> と同じ分布をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、到達時刻を水準の関数と見ると、独立で定常な増分をもつ過程になります。第5章で述べるレヴィ過程の一例です。</p>

            <ContentBox type="remark" title="強マルコフ性が使えない時刻">
                <p>「区間 <InlineMath math="[0,1]" /> で最大値をとる時刻」は停止時刻ではありません。この時刻から先は、必ず下がるので、新しいブラウン運動にはなりません。定理を使う前に、時刻が停止時刻かを確かめることが大切です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、この定理を使って最大値の分布を求めます。</p>

            <p className="leading-relaxed">強マルコフ性は、時刻を偶然のものに取り替えてもよいという主張です。固定した時刻で証明できる等式の多くが、停止時刻でもそのまま使えるようになります。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>停止時刻以降の増分は、過去と独立な新しいブラウン運動である。</li>
                    <li>出発直後の情報系の事象は、確率が <InlineMath math="0" /> か <InlineMath math="1" /> である。</li>
                    <li>ブラウン運動は、出発直後に正と負の値を無限回とる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
