import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function SourceChannelSeparation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでで、情報理論の 2 つの大きな柱を学びました。情報源を圧縮する限界（エントロピー、率・歪関数）と、通信路で送れる限界（通信路容量）です。実際の通信では、この両方が同時に現れます。情報源の出力を通信路で送り、受け手が元の情報を復元します。このとき、圧縮と通信路の符号化は、一体として設計すべきでしょうか。それとも、別々に設計してもよいのでしょうか。</p>

            <p className="leading-relaxed">この節の結論は、別々に設計して構わない、というものです。情報源の側は、必要な率を決める。通信路の側は、その率が通信路容量以下なら、誤りなく送る。この 2 段階の設計が、一体の設計と同じ限界に達します。これを<b>情報源・通信路分離定理</b>といいます。まず、無歪みの場合、次に、歪みを許す場合を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無歪みの分離定理</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (情報源・通信路符号)">
                <p>有限集合に値をとる独立同分布の情報源 <InlineMath math="V_1, V_2, \ldots" />（分布 <InlineMath math="p(v)" />）と、離散無記憶通信路を考える。長さ <InlineMath math="n" /> の情報源系列を、通信路の <InlineMath math="n" /> 回の使用で送る<b>情報源・通信路符号</b>とは、次の 2 つの写像の組である。</p>
                <p>(1) 符号化：<InlineMath math="v^n \mapsto x^n(v^n) \in \mathcal{X}^n" />。</p>
                <p>(2) 復号：<InlineMath math="y^n \mapsto \hat{v}^n(y^n)" />。</p>
                <p>誤り確率を <InlineMath math="P_e^{(n)} = P(\hat{V}^n \ne V^n)" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (Bernoulli(0.1) の情報源を BSC(0.1) で送る)">
                <p>0.1 の確率で 1 が出る情報源 <InlineMath math="V" /> のエントロピーは <InlineMath math="H(V) = h(0.1) \approx 0.469" /> ビットで、誤り率 0.1 の BSC の容量は <InlineMath math="C = 1 - h(0.1) \approx 0.531" /> ビットである。<InlineMath math="H(V) < C" /> なので、1 回の通信で情報源の 1 記号を送る設定で、誤り確率を 0 に近づけられる。具体的には、情報源をまず約 <InlineMath math="0.5n" /> ビットに圧縮し、それを長さ <InlineMath math="n" /> の通信路符号で送ればよい。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>情報源・通信路分離定理の構成。情報源符号と通信路符号を、別々に設計して、つなげる。</>}>
                <Fig4_4_1 />
            </Figure>

            <p className="leading-relaxed">Figure 4.4-1 のように、情報源の圧縮と通信路の符号化を、独立に設計して、つなぐ方式を<b>分離符号化</b>といいます。次の定理は、分離符号化で、あらゆる符号の限界に達することを示します。逆の主張は、分離していない一般の符号についても成り立つ点が重要です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (情報源・通信路分離定理)">
                <p>独立同分布の情報源 <InlineMath math="V" /> のエントロピーを <InlineMath math="H(V)" />、離散無記憶通信路の容量を <InlineMath math="C" /> とする。</p>
                <p>(1) <InlineMath math="H(V) < C" /> ならば、<InlineMath math="P_e^{(n)} \to 0" /> となる情報源・通信路符号の列が存在する（分離符号化で達成できる）。</p>
                <p>(2) 任意の情報源・通信路符号について、次が成り立つ。特に、<InlineMath math="H(V) > C" /> ならば、誤り確率は 0 に収束しない。</p>
                <BlockMath math="P_e^{(n)} \ge \frac{H(V) - C - 1/n}{\log |\mathcal{V}|}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="H(V) < R < C" /> となる <InlineMath math="R" /> をとる。Theorem 2.2-1 (1) により、符号語が <InlineMath math="M \le 2^{nR}" /> 個で、誤り確率 <InlineMath math="P(g_n(f_n(V^n)) \ne V^n) \to 0" /> の情報源符号がある。Theorem 3.3-2 により、<InlineMath math="2^{nR}" /> 個のメッセージを、通信路で、最大誤り確率 <InlineMath math="\lambda^{(n)} \to 0" /> で送る符号がある。情報源符号の出力 <InlineMath math="f_n(V^n)" /> を、メッセージとして、この通信路符号で送る。誤りは、情報源符号の誤りか、通信路符号の誤りのどちらかなので、次が成り立つ。</p>
                <BlockMath math="P_e^{(n)} \le P\bigl( g_n(f_n(V^n)) \ne V^n \bigr) + \lambda^{(n)} \to 0" />
                <p>(2) 符号化と復号の組を、任意の情報源・通信路符号とする。<InlineMath math="V^n \to X^n \to Y^n \to \hat{V}^n" /> はマルコフ連鎖である。ファノの不等式（Theorem 1.3-3 で <InlineMath math="h(P_e) \le 1" /> とした形）より、<InlineMath math="H(V^n \mid \hat{V}^n) \le 1 + P_e^{(n)}\, n \log |\mathcal{V}|" /> である。データ処理不等式（Theorem 1.3-2）と Lemma 3.3-2 より、<InlineMath math="I(V^n; \hat{V}^n) \le I(X^n; Y^n) \le nC" /> である。これらを使って、次を得る。</p>
                <BlockMath math="\begin{aligned} nH(V) &= H(V^n) = H(V^n \mid \hat{V}^n) + I(V^n; \hat{V}^n) \\ &\le 1 + P_e^{(n)}\, n \log |\mathcal{V}| + nC \end{aligned}" />
                <p>両辺を <InlineMath math="n" /> で割って整理すると、求める不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">分離定理を、ベルヌーイ情報源と BSC の例で見ます。</p>

            <ContentBox type="example" title="Example 4.4-2 (Bernoulli(0.2) を BSC(0.1) で送る)">
                <p>0.2 の確率で 1 が出る情報源のエントロピーは <InlineMath math="H(V) = h(0.2) \approx 0.722" /> ビットで、BSC(0.1) の容量 <InlineMath math="C \approx 0.531" /> より大きい。2 値の情報源なので <InlineMath math="\log |\mathcal{V}| = 1" /> で、Theorem 4.4-1 (2) より、次が成り立つ。</p>
                <BlockMath math="P_e^{(n)} \ge 0.722 - 0.531 - \frac{1}{n} = 0.191 - \frac{1}{n}" />
                <p>よって、<InlineMath math="n" /> が大きいとき、どんな符号を使っても、誤り確率は約 0.19 より小さくできない。情報源の出す情報が、通信路で運べる量を上回っているので、当然の結果である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">歪みのある分離定理</h2>

            <p className="leading-relaxed">誤りを少し許す場合も、同じ結論が成り立ちます。情報源の側が必要な率は、率・歪関数 <InlineMath math="R(D)" /> であり、通信路の側が供給できる率は、容量 <InlineMath math="C" /> です。歪み <InlineMath math="D" /> が達成できるのは、必要な率が、供給できる率を超えないとき、すなわち <InlineMath math="R(D) \le C" /> のときです。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (歪みつき分離定理)">
                <p>独立同分布の情報源 <InlineMath math="V" />（率・歪関数 <InlineMath math="R(D)" />、歪み尺度の最大値は有限）と、離散無記憶通信路（容量 <InlineMath math="C" />）について、情報源の 1 記号を、通信路の 1 回の使用で送る。</p>
                <p>(1) <InlineMath math="R(D) < C" /> ならば、任意の <InlineMath math="\varepsilon > 0" /> について、平均の歪みが <InlineMath math="D + \varepsilon" /> 以下の情報源・通信路符号がある（分離符号化で達成できる）。</p>
                <p>(2) 平均の歪みが <InlineMath math="E[d(V^n, \hat{V}^n)] \le D" /> の符号があれば、<InlineMath math="R(D) \le C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="R(D) < R < C" /> となる <InlineMath math="R" /> をとる。Theorem 4.2-1 により、符号語が <InlineMath math="M \le 2^{nR}" /> 個で、平均歪みが <InlineMath math="D + \varepsilon/2" /> 以下の情報源符号がある。Theorem 3.3-2 により、<InlineMath math="2^{nR}" /> 個のメッセージを、最大誤り確率 <InlineMath math="\lambda^{(n)} \to 0" /> で送る通信路符号がある。通信路でメッセージが正しく伝われば、歪みは情報源符号の歪みと同じで、誤れば、最悪でも <InlineMath math="d_{\max}" /> である。したがって、<InlineMath math="E[d] \le D + \varepsilon/2 + d_{\max} \lambda^{(n)}" /> で、<InlineMath math="n" /> が十分大きいとき、<InlineMath math="D + \varepsilon" /> 以下である。</p>
                <p className="mt-2">(2) <InlineMath math="V^n \to X^n \to Y^n \to \hat{V}^n" /> はマルコフ連鎖で、データ処理不等式と Lemma 3.3-2 より <InlineMath math="I(V^n; \hat{V}^n) \le I(X^n; Y^n) \le nC" /> である。一方、Theorem 4.2-2 の証明の不等式の連鎖（符号語の個数の条件を使わない部分）により、<InlineMath math="\displaystyle I(V^n; \hat{V}^n) \ge \sum_i R(D_i) \ge n R(D)" /> である。よって <InlineMath math="nR(D) \le nC" /> で、<InlineMath math="R(D) \le C" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.4-2 は、有限個の記号の場合で証明しましたが、ガウス情報源とガウス通信路の組み合わせでも、Theorem 4.2-1 と Theorem 3.4-2 を使って、同じ議論で成り立ちます。次の例は、この場合の結果を使います。</p>

            <ContentBox type="example" title="Example 4.4-3 (ガウス情報源をガウス通信路で送る)">
                <p>分散 <InlineMath math="\sigma^2 = 4" /> のガウス情報源の各記号を、<InlineMath math="P/N = 3" /> のガウス通信路の 1 回の使用で送る。通信路容量は <InlineMath math="C = \frac{1}{2} \log (1 + 3) = 1" /> ビットである（Example 3.4-2）。Theorem 4.4-2 により、歪み <InlineMath math="D" /> が達成できる条件は、<InlineMath math="R(D) = \frac{1}{2} \log (4/D) \le 1" /> で、これを解くと次を得る。</p>
                <BlockMath math="D \ge 4 \cdot 2^{-2} = 1" />
                <p>最小の二乗誤差は 1 で、情報源の分散 4 の 4 分の 1 である。一般に、最小の歪みは <InlineMath math="D_{\min} = \sigma^2\, 2^{-2C} = \sigma^2/(1 + P/N)" /> で、SN 比が大きいほど小さくなる。</p>
            </ContentBox>


            <p className="leading-relaxed">分離定理が成り立たない場合について、補足します。</p>

            <ContentBox type="remark" title="分離定理が成り立たない場合">
                <p>分離定理は、「分離符号化が最適である」ことを述べるのであって、「分離符号化でしか最適にならない」ことを述べるのではありません。たとえば、Example 4.4-3 の設定では、圧縮も符号化もせずに、情報源の値 <InlineMath math="V" /> をそのまま、電力が <InlineMath math="P" /> になるよう定数倍して送り、受け手が最小二乗推定で復元しても、二乗誤差は <InlineMath math="\sigma^2 N / (P + N) = 4/4 = 1" /> で、分離符号化の最適値に一致します。遅延が小さい点で、こちらの方が実用的です。</p>
                <p className="mt-2">また、分離定理は、1 つの送り手と 1 つの受け手の通信で、符号の長さを無限大にする極限で成り立つ結果です。複数の送り手がいる通信（多端子通信）では、相関のある情報源を、独立に圧縮してから送る方式が、最適でない例が知られています。符号の長さが有限のときも、情報源と通信路を一体に設計する方が、性能が高くなることがあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、情報源の圧縮と通信路の符号化を、別々に設計しても最適な性能に達することを、無歪みと歪みのある場合で示しました。ここまでは、送り手と受け手が 1 人ずつの通信でした。次の章では、送り手や受け手が複数いる場合の通信を調べます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無歪み：<InlineMath math="H(V) < C" /> なら、圧縮と通信路符号化を別々に行って誤りなく送れる。<InlineMath math="H(V) > C" /> なら、どんな符号でも誤り確率は 0 に収束しない（Theorem 4.4-1）。</li>
                    <li>歪みあり：歪み <InlineMath math="D" /> が達成できる条件は <InlineMath math="R(D) \le C" />（Theorem 4.4-2）。分散 4 のガウス情報源を <InlineMath math="P/N = 3" /> で送ると、最小の歪みは 1。</li>
                    <li>分離符号化は最適だが、唯一の最適とは限らず、多端子や有限長では成り立たない場合がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
