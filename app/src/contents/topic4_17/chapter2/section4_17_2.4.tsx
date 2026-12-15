import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4177 } from '../figures/Figures';

export default function PositiveRecurrencePeriod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">再帰的な状態には必ず戻りますが、戻るまでにかかる時間には大きな違いがあります。平均して有限の時間で戻る場合と、戻ることは確実でも平均が無限大になる場合があります。この違いが、定常分布をもつかどうかを決めます。</p>

            <p className="leading-relaxed">もう一つの問題は、規則的な振動です。たとえば、2つの組を交互に行き来する連鎖では、偶数回後と奇数回後で居場所がまったく異なります。このような周期性があると、分布は落ち着きません。この節では、この2つの性質を定義し、通信類ごとに共通であることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平均再帰時間</h2>

            <p className="leading-relaxed">戻るまでの時間の期待値を考えます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (正再帰性と零再帰性)">
                <p><InlineMath math="m_x = \mathbb{E}_x[T_x]" /> を <InlineMath math="x" /> の<b>平均再帰時間</b>（mean return time）という。<InlineMath math="m_x < \infty" /> のとき <InlineMath math="x" /> は<b>正再帰的</b>（positive recurrent）、再帰的で <InlineMath math="m_x = \infty" /> のとき<b>零再帰的</b>（null recurrent）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (天気の平均再帰時間)">
                <p>天気のモデルで晴れから出発すると、確率 <InlineMath math="0.8" /> で1日後に戻り、確率 <InlineMath math="0.2" /> で雨になった後、平均 <InlineMath math="2.5" /> 日で戻る。よって <InlineMath math="m_0 = 1 + 0.2 \cdot 2.5 = 1.5" /> である。定常分布の <InlineMath math="\pi(0) = 2/3" /> の逆数に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">平均再帰時間と定常分布の逆数の一致は偶然ではなく、第3章で定理として示します。調べるために、経路を帰還の時刻で区切ります。区切られた各部分を<b>周回</b>（excursion）といいます。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (周回の独立性)">
                <p><InlineMath math="x" /> が再帰的で <InlineMath math="X_0 = x" /> とする。<InlineMath math="x" /> に戻る時刻を順に <InlineMath math="0 = \tau_0 < \tau_1 < \tau_2 < \cdots" /> とすると、区間 <InlineMath math="[\tau_{i-1}, \tau_i)" /> の経路は、<InlineMath math="i = 1, 2, \ldots" /> について独立で同じ分布をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau_i" /> は停止時刻で、<InlineMath math="X_{\tau_i} = x" /> である。Theorem 1.4-2 より、<InlineMath math="\tau_i" /> 以後の経路は、それ以前と独立で、<InlineMath math="\mathbb{P}_x" /> に従う。よって次の周回は、それまでの周回と独立で、最初の周回と同じ分布をもつ。帰納法で主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この分解を使うと、正再帰性が通信類の性質であることが示せます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (正再帰性の類性質)">
                <p><InlineMath math="x" /> が正再帰的で <InlineMath math="x \leftrightarrow y" /> ならば、<InlineMath math="y" /> も正再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \neq x" /> とする。1つの周回が <InlineMath math="y" /> を通る確率 <InlineMath math="\alpha" /> は正である。<InlineMath math="y" /> を通る最初の周回の番号を <InlineMath math="K" /> とする。<InlineMath math="K" /> は幾何分布に従い、<InlineMath math="\mathbb{E}[K] = 1/\alpha" /> である。事象 <InlineMath math="\lbrace K \geq i \rbrace" /> は <InlineMath math="i - 1" /> 番目までの周回で定まるので、<InlineMath math="i" /> 番目の長さと独立である。よって</p>
                <BlockMath math="\begin{aligned} \mathbb{E}[\tau_K] &= \sum_{i \geq 1} m_x \, \mathbb{P}(K \geq i) \\ &= \frac{m_x}{\alpha} \end{aligned}" />
                <p className="mt-2">となる。時刻 <InlineMath math="\tau_K" /> までに <InlineMath math="y" /> を通ってから <InlineMath math="x" /> に戻るので、<InlineMath math="x" /> から <InlineMath math="y" /> への平均時間も、<InlineMath math="y" /> から <InlineMath math="x" /> への平均時間も <InlineMath math="m_x/\alpha" /> 以下である。<InlineMath math="y" /> から <InlineMath math="x" /> を経由して戻れば <InlineMath math="m_y \leq 2 m_x/\alpha < \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">状態が有限なら、零再帰は起こりません。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (有限状態の正再帰性)">
                <p>有限状態の既約な連鎖の状態は、すべて正再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N = |S|" /> とする。既約だから、どの状態 <InlineMath math="z" /> からも <InlineMath math="N" /> 回以内に <InlineMath math="x" /> に到達する確率は正で、その最小値を <InlineMath math="\varepsilon > 0" /> とする。マルコフ性を繰り返し使うと <InlineMath math="\mathbb{P}_x(T_x > kN) \leq (1 - \varepsilon)^k" /> である。よって <InlineMath math="m_x \leq N/\varepsilon < \infty" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">無限状態では、零再帰の状態が現れます。</p>

            <ContentBox type="example" title="Example 2.4-2 (対称な歩みの零再帰性)">
                <p>整数上の対称な歩みは再帰的である。<InlineMath math="m_0 < \infty" /> と仮定し、<InlineMath math="1" /> から <InlineMath math="0" /> への平均時間を <InlineMath math="h" /> とすると、対称性より <InlineMath math="m_0 = 1 + h" /> で <InlineMath math="h < \infty" /> である。一方、<InlineMath math="2" /> から <InlineMath math="0" /> への時間は <InlineMath math="1" /> へ、次に <InlineMath math="0" /> への和で平均 <InlineMath math="2h" /> だから、<InlineMath math="h = 1 + (2h + 0)/2 = 1 + h" /> となり矛盾する。よって零再帰的である。</p>
            </ContentBox>

            <p className="leading-relaxed">式 <InlineMath math="h = 1 + h" /> は、1回目の移動で場合分けして得られます。この手法は第4章で体系的に扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期</h2>

            <p className="leading-relaxed">次に、戻れる時刻の規則性を調べます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (周期)">
                <p><InlineMath math="D_x = \lbrace n \geq 1 \mid p^{(n)}(x,x) > 0 \rbrace" /> が空でないとき、その最大公約数 <InlineMath math="d(x)" /> を <InlineMath math="x" /> の<b>周期</b>（period）という。<InlineMath math="d(x) = 1" /> のとき <InlineMath math="x" /> は<b>非周期的</b>（aperiodic）であるといい、すべての状態が非周期的な既約連鎖を非周期的という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (周期2の連鎖)">
                <p>整数上の単純ランダムウォークは、戻るのが偶数回後に限るので、周期 <InlineMath math="2" /> である。<InlineMath math="p(x,x) > 0" /> となる状態は周期 <InlineMath math="1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>周期2の連鎖と非周期的な連鎖。左は2つの組を交互に移り、右はループのために戻る回数が自由になる。</>}>
                <Fig4177 />
            </Figure>

            <p className="leading-relaxed">周期も、通信類の中では共通です。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (周期の類性質)">
                <p><InlineMath math="x \leftrightarrow y" /> ならば <InlineMath math="d(x) = d(y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \neq y" /> とし、<InlineMath math="p^{(k)}(x,y) > 0" />、<InlineMath math="p^{(m)}(y,x) > 0" /> とする。<InlineMath math="k + m \in D_x" /> である。<InlineMath math="n \in D_y" /> ならば <InlineMath math="k + n + m \in D_x" /> である。よって <InlineMath math="d(x)" /> は、この2数の差の <InlineMath math="n" /> を割り切る。したがって <InlineMath math="d(x)" /> は <InlineMath math="d(y)" /> を割り切る。役割を入れ替えて <InlineMath math="d(x) = d(y)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非周期性は、次の形で使います。</p>

            <ContentBox type="lemma" title="Lemma 2.4-2 (十分大きい回数の到達)">
                <p>既約で非周期的な連鎖では、どの <InlineMath math="x, y" /> についても、十分大きいすべての <InlineMath math="n" /> で <InlineMath math="p^{(n)}(x,y) > 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D = D_x" /> は和で閉じている。<InlineMath math="G = \lbrace a - b \mid a, b \in D \cup \lbrace 0 \rbrace \rbrace" /> は差で閉じるので、ある <InlineMath math="g \geq 1" /> の倍数の全体である。<InlineMath math="D \subset G" /> より <InlineMath math="g" /> は <InlineMath math="D" /> の公約数だから <InlineMath math="g = 1" /> で、<InlineMath math="a - b = 1" /> と書ける。<InlineMath math="b = 0" /> なら <InlineMath math="1 \in D" /> である。<InlineMath math="b > 0" /> なら、<InlineMath math="n \geq b^2" /> を <InlineMath math="n = qb + r" />（<InlineMath math="0 \leq r < b" />）とすると、<InlineMath math="q \geq b > r" /> で</p>
                <BlockMath math="n = (q - r) b + r a \in D" />
                <p className="mt-2">となる。<InlineMath math="x" /> から <InlineMath math="y" /> への道を後ろに足せば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な集合で、この補題の意味を確かめます。</p>

            <ContentBox type="example" title="Example 2.4-4 (3と5で作る回数)">
                <p>戻る道の長さが <InlineMath math="3" /> と <InlineMath math="5" /> なら、<InlineMath math="D_x" /> は <InlineMath math="3a + 5b" /> の形の正の整数を含む。<InlineMath math="8, 9, 10" /> が表せるので、<InlineMath math="8" /> 以上の整数はすべて含まれる。</p>
            </ContentBox>

            <p className="leading-relaxed">正再帰性と非周期性がそろった連鎖は、エルゴード的と呼ばれることがあります。次の章では、このような連鎖の分布が定常分布に収束することを示します。</p>

            <ContentBox type="remark" title="周期と固有値">
                <p>周期 <InlineMath math="d" /> の有限な既約連鎖では、<InlineMath math="P" /> は絶対値 <InlineMath math="1" /> の固有値を <InlineMath math="d" /> 個もちます。それらは1の <InlineMath math="d" /> 乗根です。周期性は、行列の固有値に現れるのです。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、既約な連鎖は3種類に分けられました。一時的、零再帰的、正再帰的のいずれかです。そのうえで周期の有無があります。第3章の定理は、この分類に沿って述べられます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平均再帰時間が有限な状態を正再帰的、無限な再帰的状態を零再帰的という。</li>
                    <li>正再帰性と周期は、通信類の性質である。</li>
                    <li>既約で非周期的なら、大きいすべての <InlineMath math="n" /> で <InlineMath math="p^{(n)}(x,y) > 0" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
