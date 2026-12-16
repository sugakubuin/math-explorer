import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41911 } from '../figures/Figures';

export default function ReflectionPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ある期間の間に価格が一度でもある水準を超える確率、構造物にかかる力が限界を超える確率など、途中の最大値の分布は応用でとても重要です。最大値は道全体に依存するので、直接計算するのは難しそうに見えます。</p>

            <p className="leading-relaxed">ところがブラウン運動では、美しい対称性の議論で正確な分布が求まります。水準に達した後の道を、その水準を軸に折り返しても、分布が変わらないのです。これが反射原理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反射原理</h2>

            <p className="leading-relaxed">強マルコフ性により、停止時刻から先は過去と独立な対称な過程です。したがって、符号を反転しても分布は変わりません。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (反射原理)">
                <p><InlineMath math="\tau" /> を停止時刻とし、<InlineMath math="t \leq \tau" /> では <InlineMath math="\hat{B}_t = B_t" />、<InlineMath math="t > \tau" /> では <InlineMath math="\hat{B}_t = 2 B_\tau - B_t" /> とする。このとき <InlineMath math="\hat{B}" /> もブラウン運動である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau < \infty" /> の上で、<InlineMath math="B" /> の道は、停止した道 <InlineMath math="B_{\min(t, \tau)}" /> と時刻 <InlineMath math="\tau" /> と増分 <InlineMath math="W" /> から、つなぎ合わせて得られる。<InlineMath math="\hat{B}" /> は同じ操作を <InlineMath math="-W" /> に施したものである。強マルコフ性より <InlineMath math="W" /> は <InlineMath math="(B^\tau, \tau)" /> と独立で、<InlineMath math="-W" /> は <InlineMath math="W" /> と同じ分布をもつ。連続な過程のつなぎ合わせは可測な操作だから、<InlineMath math="B" /> と <InlineMath math="\hat{B}" /> は同じ分布をもつ。<InlineMath math="\tau = \infty" /> の部分では両者は一致する。<InlineMath math="\tau" /> が無限大をとりうる場合も、<InlineMath math="\tau < \infty" /> の事象に強マルコフ性の証明を制限すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>水準 <InlineMath math="a" /> に達した後の道を折り返す。終点が <InlineMath math="b" /> 以下の道は、終点が <InlineMath math="2a - b" /> 以上の道に対応する。</>}>
                <Fig41911 />
            </Figure>

            <p className="leading-relaxed">折り返しによって、「水準に達してから下に戻る」道は「水準を大きく超える」道に移ります。後者は終点の値だけで判定できるので、計算が簡単になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値の分布</h2>

            <p className="leading-relaxed"><InlineMath math="\displaystyle M_t = \max_{s \leq t} B_s" /> とし、<InlineMath math="a > 0" /> に初めて達する時刻を <InlineMath math="\tau_a" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (最大値と終点の同時分布)">
                <p><InlineMath math="a > 0" />、<InlineMath math="b \leq a" /> ならば次が成り立つ。</p>
                <BlockMath math="P(M_t \geq a, B_t \leq b) = P(B_t \geq 2a - b)" />
                <p className="mt-2">また次が成り立つ。</p>
                <BlockMath math="P(M_t \geq a) = 2 P(B_t \geq a) = P(|B_t| \geq a)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau = \tau_a" /> とする。<InlineMath math="\hat{B}" /> が水準 <InlineMath math="a" /> に達する時刻も <InlineMath math="\tau" /> で、<InlineMath math="\{ M_t \geq a \} = \{ \tau \leq t \}" /> である。<InlineMath math="(\tau, \hat{B}_t)" /> と <InlineMath math="(\tau, B_t)" /> の分布は等しく、<InlineMath math="\tau \leq t" /> で <InlineMath math="\hat{B}_t = 2a - B_t" /> だから</p>
                <BlockMath math="P(\tau \leq t, B_t \leq b) = P(\tau \leq t, B_t \geq 2a - b)" />
                <p className="mt-2">となる。<InlineMath math="2a - b \geq a" /> より、右辺の条件 <InlineMath math="\tau \leq t" /> は自動的に成り立つ。これが第1の式である。<InlineMath math="b = a" /> として <InlineMath math="P(B_t > a)" /> を加えると第2の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式がどれくらいの大きさの確率を与えるのか、数値で確かめます。</p>

            <ContentBox type="example" title="Example 3.4-1 (単位時間の最大値)">
                <p><InlineMath math="P(M_1 \geq 1) = 2 P(B_1 \geq 1) \approx 0.317" /> である。終点が <InlineMath math="1" /> 以上である確率 <InlineMath math="0.159" /> の2倍になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">最大値の分布は、絶対値 <InlineMath math="|B_t|" /> の分布と同じです。ただし、過程として <InlineMath math="M_t" /> と <InlineMath math="|B_t|" /> が同じ分布というわけではありません。<InlineMath math="M_t" /> は単調に増えるからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">到達時刻の分布</h2>

            <p className="leading-relaxed">最大値の分布を時間の関数と見れば、到達時刻の分布になります。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (到達時刻の密度)">
                <p><InlineMath math="a > 0" /> に対して <InlineMath math="\tau_a" /> は確率 <InlineMath math="1" /> で有限で、密度は次の式で与えられる。</p>
                <BlockMath math="f_a(t) = \frac{a}{\sqrt{2 \pi t^3}} e^{-a^2 / (2t)}" />
                <p className="mt-2">また <InlineMath math="E[\tau_a] = \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z" /> を標準正規変数とすると <InlineMath math="P(\tau_a \leq t) = P(M_t \geq a) = P(|Z| \geq a/\sqrt{t})" /> である。<InlineMath math="t \to \infty" /> で <InlineMath math="1" /> に近づくので有限で、<InlineMath math="t" /> で微分すると密度を得る。密度は <InlineMath math="t" /> が大きいとき <InlineMath math="t^{-3/2}" /> の定数倍のように振る舞うので、<InlineMath math="t f_a(t)" /> は積分できない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">到達時刻の分布の裾がどれほど重いかを、具体的な数値で見ます。</p>

            <ContentBox type="example" title="Example 3.4-2 (到達時刻の裾)">
                <p><InlineMath math="a = 1" /> で <InlineMath math="t = 100" /> を超えて待つ確率は <InlineMath math="P(|Z| < 0.1) \approx 0.080" /> である。水準はいつか必ず達するが、待ち時間の平均は無限大である。</p>
            </ContentBox>

            <p className="leading-relaxed">平均が無限大であることは、ランダムウォークの場合の <InlineMath math="E S_\tau" /> の逆説と同じ現象を背景にしています。</p>

            <ContentBox type="remark" title="応用上の見方">
                <p>価格がある水準に達すると消滅する契約の価値は、最大値と終点の同時分布で計算できます。反射原理は、対称な過程でのみ直接使えます。ドリフトがある場合は、§4.4の測度変換と組み合わせます。</p>
            </ContentBox>

            <p className="leading-relaxed">対称性と強マルコフ性を組み合わせる方法は、ほかの汎関数の分布を求めるときにも役立ちます。</p>

            <p className="leading-relaxed">途中の最大値という道全体の量が、終点の1次元の分布だけで書けたことは、驚くべき結果です。一般の拡散過程ではこのような閉じた公式はめったになく、偏微分方程式を解くことになります。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>停止時刻以降を折り返しても、ブラウン運動のままである。</li>
                    <li>最大値 <InlineMath math="M_t" /> は <InlineMath math="|B_t|" /> と同じ分布をもつ。</li>
                    <li>到達時刻は確率 <InlineMath math="1" /> で有限だが、平均は無限大である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
