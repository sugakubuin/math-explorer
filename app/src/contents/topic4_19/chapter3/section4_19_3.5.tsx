import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BrownianPaths() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ブラウン運動の道は連続です。ではどれくらい滑らかでしょうか。二次変動の結果は、道が非常にぎざぎざしていることを示していました。</p>

            <p className="leading-relaxed">実は、ほとんどすべての道は、どの時刻でも微分できません。19世紀には、連続でありながら至るところ微分できない関数は病的な例と考えられていました。ブラウン運動はそれが「典型的」であることを示しています。この節では微分不可能性を証明し、連続性の強さを正確に測ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">至るところ微分不可能性</h2>

            <p className="leading-relaxed">固定した1点で微分できないことを示すのは簡単です。難しいのは、非可算個のすべての点で同時に示すことです。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (至るところ微分不可能性)">
                <p>確率 <InlineMath math="1" /> で、ブラウン運動の道は、どの時刻 <InlineMath math="s \geq 0" /> でも微分可能でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s \in [0,1]" /> の場合を示せば十分である。<InlineMath math="s" /> で微分可能ならば、整数 <InlineMath math="L" /> と <InlineMath math="\delta > 0" /> があって <InlineMath math="|t - s| < \delta" /> で <InlineMath math="|B_t - B_s| \leq L |t - s|" /> となる。<InlineMath math="n" /> が大きいとし、<InlineMath math="s \in [(k-1)/n, k/n]" /> とする。<InlineMath math="j = k+1, k+2, k+3" /> について、三角不等式より</p>
                <BlockMath math="|B_{j/n} - B_{(j-1)/n}| \leq 7 L / n" />
                <p className="mt-2">が成り立つ。ある <InlineMath math="k \leq n" /> でこの3つがすべて成り立つ事象を <InlineMath math="A_n" /> とする。増分は独立で、各確率は <InlineMath math="14 L / \sqrt{2 \pi n}" /> 以下だから、<InlineMath math="P(A_n)" /> は <InlineMath math="n \cdot n^{-3/2}" /> の定数倍以下で <InlineMath math="0" /> に収束する。上の性質をもつ道は、ある番号以降のすべての <InlineMath math="A_n" /> に属するので、その確率は <InlineMath math="0" /> である。<InlineMath math="L" /> は可算個だから主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明でなぜ3つの増分を使ったのかを、確率の大きさから確認します。</p>

            <ContentBox type="example" title="Example 3.5-1 (増分3つが必要な理由)">
                <p>区間の個数は <InlineMath math="n" /> で、1つの増分が小さい確率は <InlineMath math="n^{-1/2}" /> 程度である。増分が1つや2つでは、和は <InlineMath math="n^{1/2}" /> や <InlineMath math="n^0" /> となり、<InlineMath math="0" /> に近づかない。3つ使うと <InlineMath math="n^{-1/2}" /> となって、初めて結論が出る。</p>
            </ContentBox>

            <p className="leading-relaxed">非可算個の点を、<InlineMath math="n" /> 個の区間にまとめて扱うのがこの証明の工夫です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘルダー連続性</h2>

            <p className="leading-relaxed">微分できなくても、連続性の度合いを指数で測ることはできます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (ヘルダー連続性の限界)">
                <p>確率 <InlineMath math="1" /> で次が成り立つ。</p>
                <p className="mt-2">(1) すべての <InlineMath math="\gamma < 1/2" /> について、道は各有界区間で指数 <InlineMath math="\gamma" /> のヘルダー連続である。</p>
                <p className="mt-2">(2) どの <InlineMath math="\gamma > 1/2" /> についても、道はどの区間の上でも指数 <InlineMath math="\gamma" /> のヘルダー連続でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 正規分布のモーメントより <InlineMath math="E|B_t - B_s|^{2m}" /> は <InlineMath math="|t-s|^m" /> の定数倍である。コルモゴロフの定理より、指数 <InlineMath math="(m-1)/(2m)" /> 未満の連続な修正がある。連続な道どうしの修正は区別できないので、<InlineMath math="B" /> 自身がこの性質をもつ。<InlineMath math="m" /> を大きくし、可算個の指数と区間について和をとる。</p>
                <p className="mt-2">(2) 確率 <InlineMath math="1" /> で、有理数を端点とするすべての区間で、2進分割の二次変動が区間の長さに収束する。道が区間 <InlineMath math="[u,v]" /> で指数 <InlineMath math="\gamma" /> のヘルダー連続で定数が <InlineMath math="K" /> ならば、2乗和は <InlineMath math="K^2 (v-u) |\Delta|^{2\gamma - 1}" /> 以下で <InlineMath math="0" /> に収束し、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の(2)からは、次のこともすぐに分かります。</p>

            <ContentBox type="example" title="Example 3.5-2 (リプシッツ連続でないこと)">
                <p><InlineMath math="\gamma = 1" /> は <InlineMath math="1/2" /> より大きいので、道はどの区間の上でもリプシッツ連続でない。どんなに短い区間にも、いくらでも急な上り下りがある。</p>
            </ContentBox>

            <p className="leading-relaxed">指数がちょうど <InlineMath math="1/2" /> の場合は、次の注意で述べる、より精密な結果が必要になります。</p>

            <ContentBox type="remark" title="重複対数の法則">
                <p>原点の近くの振れ幅は、正確には <InlineMath math="\sqrt{2 t \log \log (1/t)}" /> の大きさであることが知られています。これはヒンチンの重複対数の法則と呼ばれます。<InlineMath math="\sqrt{t}" /> より少しだけ大きいので、指数 <InlineMath math="1/2" /> のヘルダー連続性は成り立ちません。</p>
            </ContentBox>

            <p className="leading-relaxed">道の粗さは欠点ではなく、次の章の確率積分を特徴づける性質です。</p>

            <p className="leading-relaxed">まとめると、ブラウン運動の道は、指数が2分の1より小さい程度には規則的で、それより強い規則性はもちません。指数2分の1という境目は、時間を4倍にすると値の広がりが2倍になるという尺度の性質に対応しています。尺度の性質から道の細かい形を予想する、という見方は、ほかの過程を調べるときにも役立ちます。</p>

            <p className="leading-relaxed">微分できないという性質は、第4章で通常の微積分が使えない理由にもなっています。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ほとんどすべての道は、どの点でも微分できない。</li>
                    <li>指数が <InlineMath math="1/2" /> 未満ならばヘルダー連続で、<InlineMath math="1/2" /> を超える指数では成り立たない。</li>
                    <li>証明には、増分の独立性と二次変動を使う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
