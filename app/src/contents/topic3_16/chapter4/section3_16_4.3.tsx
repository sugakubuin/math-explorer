import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function YonedaEmbedding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">米田の補題を hom 関手どうしに適用すると、圏のすべての対象と射が、<InlineMath math="\mathbf{Set}" /> に値をとる関手と自然変換として、過不足なく表されることがわかります。本節ではこの埋め込みと、その使い方を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">米田埋め込み</h2>
            <p className="leading-relaxed">反変関手 <InlineMath math="\mathcal{C}^{\mathrm{op}} \to \mathbf{Set}" /> を <InlineMath math="\mathcal{C}" /> 上の<b>前層（presheaf）</b>といいます。対象 <InlineMath math="A" /> の反変 hom 関手 <InlineMath math="h_A = \mathrm{Hom}(-, A)" /> は前層です。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (米田埋め込み)">
                <p>小圏 <InlineMath math="\mathcal{C}" /> に対し、次の関手を<b>米田埋め込み（Yoneda embedding）</b>という。</p>
                <BlockMath math="y \colon \mathcal{C} \to [\mathcal{C}^{\mathrm{op}}, \mathbf{Set}]" />
                <p>対象 <InlineMath math="A" /> を <InlineMath math="h_A" /> に送り、射 <InlineMath math="g \colon A \to B" /> を、成分が <InlineMath math="f \mapsto g f" /> の自然変換 <InlineMath math="y g \colon h_A \Rightarrow h_B" /> に送る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (順序集合の米田埋め込み)">
                <p>前順序集合 <InlineMath math="P" /> では、<InlineMath math="h_a(x)" /> は <InlineMath math="x \leq a" /> のとき1元、そうでないとき空である。つまり <InlineMath math="h_a" /> は下向き集合 <InlineMath math="\{x \mid x \leq a\}" /> を表す。自然変換 <InlineMath math="h_a \Rightarrow h_b" /> があることは、この下向き集合の包含と同じであり、<InlineMath math="a \leq b" /> と同値である。</p>
            </ContentBox>
            <p className="leading-relaxed">下向き集合の包含が順序を完全に復元するという事実は、一般の圏でも成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (米田埋め込みは充満忠実)">
                <p>米田埋め込み <InlineMath math="y" /> は充満忠実な関手である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y(g' g)" /> の成分は <InlineMath math="f \mapsto g' g f" /> で、<InlineMath math="y g' \circ y g" /> の成分に等しい。恒等射も保つので <InlineMath math="y" /> は関手である。米田の補題（Theorem 4.2-1）を圏 <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> に適用すると、<InlineMath math="\mathrm{Nat}(h_A, F) \cong F A" /> を得る。<InlineMath math="F = h_B" /> とすると次の全単射になる。</p>
                <BlockMath math="\mathrm{Nat}(h_A, h_B) \cong \mathrm{Hom}(A, B)" />
                <p>逆写像は <InlineMath math="g" /> を、成分が <InlineMath math="f \mapsto h_B(f)(g) = g f" /> の変換に送る。これは <InlineMath math="y g" /> である。よって <InlineMath math="y_{A, B}" /> は全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理の直接の結果が、「対象は、そこへの射の全体で決まる」という原理です。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (米田の原理)">
                <p>圏 <InlineMath math="\mathcal{C}" /> の対象 <InlineMath math="A, B" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="h_A \cong h_B" /> ならば <InlineMath math="A \cong B" /> である。</p>
                <p>(2) <InlineMath math="h^A \cong h^B" /> ならば <InlineMath math="A \cong B" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 自然同型 <InlineMath math="\theta \colon h_A \Rightarrow h_B" /> に対し <InlineMath math="g = \theta_A(\mathrm{id}_A)" />、<InlineMath math="g' = \theta^{-1}_B(\mathrm{id}_B)" /> とおく。米田の補題により <InlineMath math="\theta" /> の成分は <InlineMath math="f \mapsto g f" />、<InlineMath math="\theta^{-1}" /> の成分は <InlineMath math="f \mapsto g' f" /> である。<InlineMath math="\theta^{-1} \theta = \mathrm{id}" /> を <InlineMath math="\mathrm{id}_A" /> で評価すると <InlineMath math="g' g = \mathrm{id}_A" /> となる。同様に <InlineMath math="g g' = \mathrm{id}_B" /> である。</p>
                <p>(2) (1) を <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> に適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">系の証明は、小圏でなくても通用することに注意してください。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">米田の原理の応用</h2>
            <p className="leading-relaxed">米田の原理を使うと、2つの対象の同型を、射の集合の自然な対応を調べるだけで示せます。</p>

            <ContentBox type="example" title="Example 4.3-2 (直積の結合法則)">
                <p><InlineMath math="\mathbf{Set}" /> で考える。<InlineMath math="(A \times B) \times C" /> への写像は3つの写像 <InlineMath math="T \to A" />、<InlineMath math="T \to B" />、<InlineMath math="T \to C" /> の組と自然に対応し、<InlineMath math="A \times (B \times C)" /> への写像も同じである。よって <InlineMath math="h_{(A \times B) \times C} \cong h_{A \times (B \times C)}" /> となり、米田の原理から2つの集合は同型である。この議論は、直積をもつ任意の圏で通用する（Chapter 5）。</p>
            </ContentBox>
            <p className="leading-relaxed">次の例では、米田の補題が行列の計算を説明します。</p>

            <ContentBox type="example" title="Example 4.3-3 (行の操作は左からの積)">
                <p><InlineMath math="\mathbf{Mat}_k" /> で <InlineMath math="h_m(n)" /> は <InlineMath math="m \times n" /> 行列の全体である。<InlineMath math="m \times n" /> 行列を <InlineMath math="m \times n" /> 行列に移す操作で、すべての <InlineMath math="n" /> について定義され、右からの行列の積と可換なものは、自然変換 <InlineMath math="\theta \colon h_m \Rightarrow h_m" /> である。米田の補題により、<InlineMath math="E = \theta_m(I_m)" /> として <InlineMath math="\theta_n(M) = E M" /> となる。行の基本変形が、単位行列に同じ変形を施した行列の左からの積になるのは、このためである。</p>
            </ContentBox>
            <p className="leading-relaxed">米田の補題は、群論の古典的な定理も含んでいます。</p>

            <ContentBox type="corollary" title="Corollary 4.3-2 (ケイリーの定理)">
                <p>任意の群 <InlineMath math="G" /> は、集合 <InlineMath math="G" /> の置換全体のなす群の部分群と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{C} = \mathbf{B}G" /> とする。<InlineMath math="h_{\ast}" /> は集合 <InlineMath math="G" /> であり、<InlineMath math="g \in G" /> は右からの積で作用する。米田埋め込みは、<InlineMath math="g" /> を自然変換 <InlineMath math="y g \colon f \mapsto g f" /> に送る。Theorem 4.3-1 により <InlineMath math="y" /> は忠実なので、対応 <InlineMath math="g \mapsto y g" /> は単射である。<InlineMath math="y" /> は関手なので積を保ち、<InlineMath math="g" /> が可逆なので <InlineMath math="y g" /> は置換である。よって <InlineMath math="G" /> は置換群の部分群と同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">米田埋め込みは、抽象的な圏を「集合に値をとる関手の圏」の中で扱えるようにします。</p>

            <ContentBox type="remark" title="前層の圏の利点">
                <p>前層の圏 <InlineMath math="[\mathcal{C}^{\mathrm{op}}, \mathbf{Set}]" /> では、次章で学ぶ極限と余極限が、各対象の値ごとに <InlineMath math="\mathbf{Set}" /> で計算できます。そのため、もとの圏 <InlineMath math="\mathcal{C}" /> に欠けている構成を、まず前層の圏で作り、それが表現可能かどうかを調べる、という方法がとれます。代数幾何のモジュライ問題は、この方法の代表例です。</p>
            </ContentBox>
            <p className="leading-relaxed">次章では、直積や共通部分などの構成を、極限という一つの概念にまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>米田埋め込み <InlineMath math="A \mapsto \mathrm{Hom}(-, A)" /> は充満忠実である。</li>
                    <li>対象は、そこへの射の全体、またはそこからの射の全体で、同型を除き決まる。</li>
                    <li>行の基本変形やケイリーの定理は、米田の補題の例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
