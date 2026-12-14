import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WellPosednessConcept() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                物理現象を偏微分方程式でモデル化するとき、データ（初期値や境界値）は測定値であり、必ず誤差を含みます。データのわずかな誤差で解が大きく変わるなら、その問題を解いても意味のある予測は得られません。この節では、アダマールが提唱した「適切な問題」の概念を述べ、これまでの章の結果をその観点から整理します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解が存在しなければ模型が誤っており、複数あれば予測ができません。さらに、入力のわずかな違いで結果が大きく変わるなら、測定に基づく計算は信用できません。この3点を条件としてまとめます。</p>
            <p className="leading-relaxed">この基準は、解き方の技術とは別に、問題そのものの良し悪しを判断するものです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">適切問題の定義</h2>

            <p className="leading-relaxed">
                適切性は 3 つの条件からなります。
            </p>

            <ContentBox type="definition" title="Definition 9.4-1 (適切問題)">
                <p>偏微分方程式とデータの組からなる問題が、次の 3 条件を満たすとき、<b>アダマールの意味で適切</b>（well-posed）であるという。</p>
                <p>(1) 存在：許容されるすべてのデータに対して解が存在する。</p>
                <p>(2) 一意性：解はただ一つである。</p>
                <p>(3) 連続依存性：データの小さな変化に対して、解の変化も小さい。</p>
                <p>いずれかを満たさない問題を<b>不適切</b>（ill-posed）であるという。(3) の「小さい」は、データと解の空間のノルムを指定して初めて意味を持つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-1 (これまでの適切な問題)">
                <p>(1) 波動方程式の初期境界値問題（両端固定）では、エネルギー法から一意性と、初期値の差のエネルギーによる解の差の評価が得られた（Theorem 6.4-1、Proposition 6.4-1）。</p>
                <p>(2) 熱方程式の初期境界値問題では、最大値原理から一意性と、データの差の最大値による解の差の評価が得られた（Theorem 7.5-2、Proposition 7.5-1）。</p>
                <p>(3) ラプラス方程式のディリクレ問題では、最大値原理から一意性と <InlineMath math="\sup|u_1 - u_2| \le \sup|g_1 - g_2|" /> が得られた（Theorem 8.2-3）。</p>
                <p>いずれも、存在（級数解やグリーン関数による構成）と合わせて適切な問題である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでの章で学んだ基本的な問題は、方程式の型に合った条件を課すことで適切になっていました。条件の課し方を誤ると、何が起こるかを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">不適切な問題の例</h2>

            <p className="leading-relaxed">
                ラプラス方程式に、ディリクレ条件の代わりに初期値問題型の条件（値と法線微分の両方を境界の一部で与える）を課すと、状況は一変します。
            </p>

            <ContentBox type="example" title="Example 9.4-2 (アダマールの例)">
                <p>上半平面で <InlineMath math="\Delta u = 0" />、<InlineMath math="u(x, 0) = 0" />、<InlineMath math="u_y(x, 0) = \sin(nx)/n" /> とする。</p>
                <BlockMath math="u_n(x, y) = \frac{\sinh(ny)\sin(nx)}{n^2}" />
                <p>は <InlineMath math="\Delta u_n = (n^2 - n^2)u_n = 0" />、<InlineMath math="u_n(x, 0) = 0" />、<InlineMath math="\partial_yu_n(x, 0) = \sin(nx)/n" /> を満たす（この問題はコーシー＝コワレフスカヤの定理の仮定を満たし、解は一意である）。データの大きさは <InlineMath math="1/n" /> で、<InlineMath math="n \to \infty" /> で 0 に近づく。一方、<InlineMath math="n = 10" />、<InlineMath math="y = 1" /> では</p>
                <BlockMath math="\max_x|u_{10}(x, 1)| = \frac{\sinh 10}{100} \approx 110" />
                <p>であり、大きさ <InlineMath math="0.1" /> のデータから大きさ約 110 の解が生じる。<InlineMath math="n \to \infty" /> では <InlineMath math="e^n/n^2 \to \infty" /> のように増大するので、データ 0 の解 <InlineMath math="u = 0" /> の近くで連続依存性が破れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-3 (後退熱方程式)">
                <p>後退熱方程式 <InlineMath math="u_t = -u_{xx}" />（<InlineMath math="0 < x < \pi" />、両端 0）で、初期値 <InlineMath math="\sin(nx)/n" /> の解は</p>
                <BlockMath math="u_n = \frac{e^{n^2t}\sin(nx)}{n}" />
                <p>である（Example 7.1-3）。初期値の大きさ <InlineMath math="1/n" /> に対し、<InlineMath math="t = 1" /> での大きさは <InlineMath math="e^{n^2}/n" /> で、<InlineMath math="n = 3" /> でも <InlineMath math="e^9/3 \approx 2700" /> である。どんなに短い時間 <InlineMath math="t > 0" /> でも <InlineMath math="e^{n^2t}/n \to \infty" /> なので、連続依存性が破れる。現在の温度分布から過去を推定する問題は不適切である。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの例では、データの細かい振動が、解では大きく増幅されました。どんなに小さな誤差にも細かい振動は含まれうるので、そのまま計算すると結果は意味を失います。</p>

            <p className="leading-relaxed">
                不適切な問題は、数学的な病理ではなく、応用の現場で日常的に現れます。
            </p>

            <ContentBox type="remark" title="不適切問題の正則化">
                <p>CT（コンピュータ断層撮影）、地下構造の探査、画像のぼけの除去など、観測された結果から原因を推定する逆問題の多くは不適切です。こうした問題では、解に滑らかさなどの先験的な条件を課して安定な近似解を求めます。代表的な方法がチホノフ正則化で、観測誤差に応じて正則化の強さを調整します。これらは偏微分方程式で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">適切かどうかは、方程式だけでなく、条件の課し方との組み合わせで決まります。偏微分方程式を扱うときは、解く前にこの点を確かめることが大切です。これで本トピックを締めくくります。</p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>適切な問題とは、解の存在、一意性、データへの連続依存性を満たす問題である。</li>
                    <li>波動方程式・熱方程式の初期境界値問題とラプラス方程式のディリクレ問題は適切である。</li>
                    <li>ラプラス方程式のコーシー問題（アダマールの例）と後退熱方程式は、連続依存性が破れる不適切な問題である。</li>
                    <li>不適切な逆問題は、正則化によって安定に近似される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
