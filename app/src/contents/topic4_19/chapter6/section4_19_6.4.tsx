import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41925 } from '../figures/Figures';

export default function ErgodicOutlook() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">1本の長い観測記録から、分布の平均を推定できるでしょうか。大数の法則は、独立な観測についてはそれが可能だと述べています。確率過程の値は時刻どうしで依存しますが、統計的な性質が時間によらなければ、同様の結果が期待できます。</p>

            <p className="leading-relaxed">時間平均が分布の平均に一致するという性質が、エルゴード性です。統計力学で気体の性質を説明するために考えられた概念で、現在は時系列の解析や模擬実験の基礎になっています。この節ではその入り口を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常過程とエルゴード性</h2>

            <p className="leading-relaxed">時刻をずらしても分布が変わらない過程を考えます。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (定常性とエルゴード性)">
                <p>列 <InlineMath math="X = (X_0, X_1, \ldots)" /> について、<InlineMath math="\theta X = (X_1, X_2, \ldots)" /> が <InlineMath math="X" /> と同じ分布をもつとき、<b>定常</b>（stationary）であるという。列の空間の可測集合 <InlineMath math="A" /> で、<InlineMath math="\theta" /> による引き戻しが <InlineMath math="A" /> 自身となるものを不変集合という。事象 <InlineMath math="\{ X \in A \}" /> がすべての不変集合で確率 <InlineMath math="0" /> か <InlineMath math="1" /> をもつとき、<b>エルゴード的</b>（ergodic）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (エルゴード的でない定常列)">
                <p><InlineMath math="Y" /> を <InlineMath math="0" /> と <InlineMath math="1" /> を等確率でとる変数とし、すべての <InlineMath math="n" /> で <InlineMath math="X_n = Y" /> とする。定常だが、時間平均は <InlineMath math="Y" /> のままで <InlineMath math="1/2" /> にならない。「すべての値が <InlineMath math="1" />」という不変集合の確率は <InlineMath math="1/2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (独立同分布列)">
                <p>独立同分布列は定常である。不変集合の事象は、何回ずらしても同じ形で書けるので、どの <InlineMath math="n" /> についても <InlineMath math="X_n" /> 以降だけで定まる。コルモゴロフの0-1法則より確率は <InlineMath math="0" /> か <InlineMath math="1" /> で、エルゴード的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルゴード定理</h2>

            <p className="leading-relaxed">時間平均の収束を示すには、次の不等式が鍵になります。<InlineMath math="f" /> を列の空間の可積分な関数とし、<InlineMath math="S_n = f(X) + f(\theta X) + \cdots + f(\theta^{n-1} X)" /> とおきます。</p>

            <ContentBox type="lemma" title="Lemma 6.4-1 (最大エルゴード補題)">
                <p><InlineMath math="X" /> が定常ならば、<InlineMath math="M_n = \max(0, S_1, \ldots, S_n)" /> について次が成り立つ。</p>
                <BlockMath math="E[f(X) 1_{\{ M_n > 0 \}}] \geq 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1 \leq k \leq n" /> では <InlineMath math="S_k \leq f(X) + M_n(\theta X)" /> である。よって <InlineMath math="M_n > 0" /> の上で <InlineMath math="f(X) \geq M_n(X) - M_n(\theta X)" /> となる。<InlineMath math="M_n = 0" /> の上で右辺は <InlineMath math="0" /> 以下だから、左辺の期待値は <InlineMath math="E[M_n(X) - M_n(\theta X)]" /> 以上である。定常性より、これは <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使うと、時間平均の収束定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (バーコフのエルゴード定理)">
                <p><InlineMath math="X" /> が定常で <InlineMath math="f(X)" /> が可積分ならば、<InlineMath math="S_n / n" /> は確率 <InlineMath math="1" /> で、不変な事象の情報系 <InlineMath math="\mathcal{I}" /> についての条件付き期待値 <InlineMath math="E[f(X) \mid \mathcal{I}]" /> に収束する。エルゴード的ならば、極限は <InlineMath math="E f(X)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> から条件付き期待値を引いて <InlineMath math="E[f \mid \mathcal{I}] = 0" /> としてよい。<InlineMath math="\varepsilon > 0" /> とし、<InlineMath math="\displaystyle D = \{ \limsup S_n / n > \varepsilon \}" /> とする。<InlineMath math="D" /> は不変である。<InlineMath math="g = (f - \varepsilon) 1_D" /> の部分和が正になる <InlineMath math="n" /> がある事象は <InlineMath math="D" /> そのものだから、補題で <InlineMath math="n \to \infty" /> とすると <InlineMath math="E[(f - \varepsilon) 1_D] \geq 0" /> となる。<InlineMath math="E[f 1_D] = 0" /> より <InlineMath math="-\varepsilon P(D) \geq 0" /> で、<InlineMath math="P(D) = 0" /> である。<InlineMath math="-f" /> にも同じ議論を行う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指示関数を選ぶと、定理は頻度についての主張になります。</p>

            <ContentBox type="example" title="Example 6.4-3 (頻度の収束)">
                <p><InlineMath math="f(X) = 1_{\{ X_0 \in C \}}" /> とすると、<InlineMath math="S_n / n" /> は値が <InlineMath math="C" /> に入った時刻の割合である。エルゴード的ならば、この割合は <InlineMath math="P(X_0 \in C)" /> に収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">有限状態の既約なマルコフ連鎖を不変分布から出発させると、エルゴード的な定常列になり、滞在時間の割合が不変分布に収束します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続時間の平均</h2>

            <p className="leading-relaxed">連続時間では、共分散の減衰を使う簡単な形を示します。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (平均エルゴード定理)">
                <p><InlineMath math="X" /> を道が可測な2乗可積分の過程で、平均が定数 <InlineMath math="m" />、共分散が <InlineMath math="\mathrm{Cov}(X_s, X_t) = C(t - s)" /> と時間差だけで定まるとする。<InlineMath math="h \to \infty" /> で <InlineMath math="C(h) \to 0" /> ならば、次が成り立つ。</p>
                <BlockMath math="\frac{1}{T} \int_0^T X_t \, dt \to m \quad (L^2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分散は <InlineMath math="C(t-s)" /> の2重積分を <InlineMath math="T^2" /> で割ったもので、<InlineMath math="|C|" /> の <InlineMath math="[0,T]" /> 上の平均の2倍以下である。<InlineMath math="C(h) \to 0" /> だから、その平均も <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第4章で調べた過程に、この定理を適用します。</p>

            <ContentBox type="example" title="Example 6.4-4 (定常なオルンシュタイン＝ウーレンベック過程)">
                <p><InlineMath math="X_0" /> を不変分布にとると、共分散は <InlineMath math="C(h) = \frac{\sigma^2}{2\lambda} e^{-\lambda |h|}" /> である。指数的に減衰するので、時間平均は平均 <InlineMath math="0" /> に収束し、分散は <InlineMath math="\sigma^2 / (\lambda^2 T)" /> の程度で小さくなる。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>3本の道の時間平均。出発点や偶然が違っても、同じ値に近づく。</>}>
                <Fig41925 />
            </Figure>

            <ContentBox type="remark" title="より進んだ理論">
                <p>確率を保つ変換一般を扱うのがエルゴード理論です。無理数の角度の回転のように、偶然のない決定論的な系でも時間平均が空間平均に一致します。混合性やエントロピーといった概念で、系の乱雑さを分類していきます。</p>
            </ContentBox>

            <p className="leading-relaxed">このトピックで扱った過程の多くは、適当な条件のもとでこのような長時間の性質をもちます。</p>

            <p className="leading-relaxed">このトピックでは、確率過程の構成から始めて、マルチンゲール、ブラウン運動、確率積分、マルコフ過程と進み、最後に長時間の振る舞いに触れました。どの話題も、情報の流れと条件付き期待値という共通の言葉で書かれています。この言葉は、より進んだ解析や応用の分野でも、そのまま使うことができます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>定常過程は、時間をずらしても分布が変わらない。</li>
                    <li>エルゴード的な定常列では、時間平均が期待値に収束する。</li>
                    <li>共分散が減衰すれば、時間平均は2乗平均で収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
