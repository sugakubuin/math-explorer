import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SimplicialAndSingularHomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">第2章では、単体的複体 <InlineMath math="K" /> のホモロジー群を、頂点の組合せだけから定義しました。第3章では、任意の空間に対して、連続写像で定まる特異ホモロジー群を定義しました。2つの定義は、見かけが違いますが、<InlineMath math="K" /> が有限ならば、同じ結果を与えます。本節では、これを、対の長完全系列と切除定理（Theorem 3.5-2）、および五項補題から示します。その結果、単体ホモロジー群は、三角形分割のとり方によらない、多面体の位相不変量になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単体の相対ホモロジー</h2>

            <p className="leading-relaxed">証明の核心は、1つの単体 <InlineMath math="\Delta^m" /> と、その境界 <InlineMath math="\partial \Delta^m" /> の対のホモロジー群です。恒等写像 <InlineMath math="\iota_m : \Delta^m \to \Delta^m" /> を、特異 <InlineMath math="m" /> 単体とみなします。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (標準単体の相対ホモロジー)">
                <p><InlineMath math="m \ge 1" /> について、次が成り立つ。</p>
                <BlockMath math="H_k(\Delta^m, \partial \Delta^m) \cong \begin{cases} \mathbb{Z} & (k = m) \\ 0 & (k \ne m) \end{cases}" />
                <p>さらに、<InlineMath math="k = m" /> のとき、<InlineMath math="\iota_m" /> は相対サイクルで、その類 <InlineMath math="[\iota_m]" /> は、この群の生成元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta^m" /> は可縮なので、Theorem 3.4-1 と Proposition 3.2-2 から、連結準同型 <InlineMath math="\partial : H_k(\Delta^m, \partial \Delta^m) \to \tilde{H}_{k-1}(\partial \Delta^m)" /> は同型である。<InlineMath math="\partial \Delta^m \cong S^{m-1}" /> なので、Theorem 3.5-3 より、群の構造が決まる。</p>
                <p>生成元の主張を、<InlineMath math="m" /> に関する帰納法で示す。<InlineMath math="m = 1" /> のとき、<InlineMath math="\partial \iota_1 = [e_1] - [e_0]" /> は、<InlineMath math="\tilde{H}_0(\{e_0, e_1\}) \cong \mathbb{Z}" /> の生成元である。<InlineMath math="m \ge 2" /> のとき、<InlineMath math="e_i" /> の向かいの面を <InlineMath math="F_i" /> とし、<InlineMath math="\Lambda = F_1 \cup \cdots \cup F_m" /> とおく。<InlineMath math="\Lambda" /> は、頂点 <InlineMath math="e_0" /> に関して星形で、可縮である。したがって、<InlineMath math="\tilde{H}_{m-1}(\partial \Delta^m) \to H_{m-1}(\partial \Delta^m, \Lambda)" /> は同型である。商空間 <InlineMath math="\partial \Delta^m / \Lambda" /> は <InlineMath math="F_0 / \partial F_0" /> と同相なので、Theorem 3.5-2 より、<InlineMath math="H_{m-1}(F_0, \partial F_0) \to H_{m-1}(\partial \Delta^m, \Lambda)" /> も同型である。</p>
                <p><InlineMath math="\displaystyle \partial \iota_m = \sum_i (-1)^i \delta^i" /> のうち、<InlineMath math="i \ge 1" /> の項は <InlineMath math="\Lambda" /> に含まれるので、<InlineMath math="\partial \iota_m" /> の類は、<InlineMath math="\delta^0 : \Delta^{m-1} \to F_0" /> の類にうつる。帰納法の仮定より、<InlineMath math="[\delta^0]" /> は <InlineMath math="H_{m-1}(F_0, \partial F_0)" /> の生成元である。したがって、<InlineMath math="[\iota_m]" /> は生成元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を用いて、主定理を示します。頂点に全順序を与えた単体的複体 <InlineMath math="K" /> に対し、Proposition 3.1-5 の鎖写像 <InlineMath math="\varphi : C_*(K) \to C_*(|K|)" /> を使います。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (単体ホモロジーと特異ホモロジーの一致)">
                <p>有限な単体的複体 <InlineMath math="K" /> に対し、すべての <InlineMath math="n" /> で、次は同型である。</p>
                <BlockMath math="\varphi_* : H_n(K) \to H_n(|K|)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> の単体の個数に関する帰納法で示す。<InlineMath math="K = \emptyset" /> は明らか。<InlineMath math="K \ne \emptyset" /> とし、次元が最大の単体 <InlineMath math="\sigma" /> を1つ選ぶ。<InlineMath math="\sigma" /> は、他の単体の面ではないので、<InlineMath math="K' = K \setminus \{\sigma\}" /> は部分複体で、帰納法の仮定より、<InlineMath math="\varphi_* : H_n(K') \to H_n(|K'|)" /> は同型である。<InlineMath math="m = \dim \sigma" /> とおく。</p>
                <p>(i) <InlineMath math="m = 0" /> のとき、<InlineMath math="\sigma" /> は孤立点で、<InlineMath math="K = K' \sqcup \{\sigma\}" /> である。単体側も特異側も、直和に分解し（Proposition 3.1-3）、1点のホモロジー群は、両側で <InlineMath math="\mathbb{Z}" /> である（Example 3.1-3）。よって、同型である。</p>
                <p>(ii) <InlineMath math="m \ge 1" /> のとき、<InlineMath math="K'" /> は <InlineMath math="\partial \sigma" /> のすべての面を含むので、空でない。短完全系列 <InlineMath math="0 \to C_*(K') \to C_*(K) \to C_*(K)/C_*(K') \to 0" /> と、特異チェインの対 <InlineMath math="(|K|, |K'|)" /> の短完全系列を、<InlineMath math="\varphi" /> で結ぶと、長完全系列の間の可換図式を得る（Proposition 3.3-1）。五項補題（Proposition 3.3-2）より、相対項の写像 <InlineMath math="\varphi_* : H_n(C_*(K)/C_*(K')) \to H_n(|K|, |K'|)" /> が、すべての <InlineMath math="n" /> で同型であることを示せばよい。</p>
                <p>左辺は、<InlineMath math="\sigma" /> を基底とする <InlineMath math="m" /> 次の <InlineMath math="\mathbb{Z}" /> だけからなり、<InlineMath math="\partial \sigma \in C_*(K')" /> なので、<InlineMath math="n = m" /> のときだけ <InlineMath math="\mathbb{Z}" />（生成元 <InlineMath math="[\sigma]" />）、他は0である。右辺は、商空間 <InlineMath math="|K| / |K'|" /> が <InlineMath math="\sigma / \partial \sigma" /> と同相なので、Theorem 3.5-2 により、<InlineMath math="H_n(\sigma, \partial \sigma) \cong H_n(\Delta^m, \partial \Delta^m)" /> と同型である。Lemma 4.2-1 より、これも <InlineMath math="n = m" /> のときだけ <InlineMath math="\mathbb{Z}" />、他は0で、<InlineMath math="\varphi(\sigma)" /> は、<InlineMath math="\iota_m" /> をアフィン同相 <InlineMath math="\Delta^m \to \sigma" /> で移したものなので、生成元である。よって、<InlineMath math="\varphi_*" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、具体的な複体で確認します。</p>

            <ContentBox type="example" title="Example 4.2-1 (定理の確認)">
                <p>(1) 三角形の周 <InlineMath math="K = \{[0], [1], [2], [0,1], [1,2], [0,2]\}" /> では、<InlineMath math="H_1(K) = \mathbb{Z}" /> は、サイクル <InlineMath math="z = [0,1] + [1,2] - [0,2]" /> で生成される。<InlineMath math="\varphi(z)" /> は、3つの辺を順にたどる円周の1周を表す特異チェインで、<InlineMath math="H_1(S^1) \cong \mathbb{Z}" /> の生成元である。</p>
                <p>(2) 9頂点のトーラス <InlineMath math="K_T" /> では、<InlineMath math="H_1(K_T) \cong \mathbb{Z}^2" />（Proposition 2.4-4）なので、トーラス <InlineMath math="T^2" /> の特異ホモロジー群は、<InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_1 = \mathbb{Z}^2" />、<InlineMath math="H_2 = \mathbb{Z}" /> である。</p>
                <p>(3) 6頂点の実射影平面 <InlineMath math="K_P" /> では、<InlineMath math="H_1(K_P) = \mathbb{Z}/2" />（Proposition 2.4-5）なので、<InlineMath math="H_1(\mathbb{R}P^2) \cong \mathbb{Z}/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角形分割によらないホモロジー群</h2>

            <p className="leading-relaxed">空間 <InlineMath math="X" /> の三角形分割は、1つとは限りません（Definition 2.1-4）。定理から、ホモロジー群は、どの三角形分割を選んでも同じ結果になります。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (三角形分割の不変性)">
                <p><InlineMath math="K, L" /> が有限な単体的複体で、<InlineMath math="|K|" /> と <InlineMath math="|L|" /> がホモトピー同値（特に、同相）ならば、すべての <InlineMath math="n" /> で、次が成り立つ。</p>
                <BlockMath math="H_n(K) \cong H_n(L)" />
                <p>特に、ベッチ数と捩れ部分群は、<InlineMath math="K" /> と <InlineMath math="L" /> で一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 より、<InlineMath math="H_n(K) \cong H_n(|K|)" />、<InlineMath math="H_n(L) \cong H_n(|L|)" /> で、Theorem 3.2-2（ホモトピー同値）より、<InlineMath math="H_n(|K|) \cong H_n(|L|)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">三角形分割が異なる例を見ます。</p>

            <ContentBox type="example" title="Example 4.2-2 (異なる三角形分割)">
                <p><InlineMath math="S^2" /> の三角形分割として、四面体の境界（頂点4、辺6、面4）と、八面体の境界（頂点6、辺12、面8）がある。どちらも <InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_1 = 0" />、<InlineMath math="H_2 = \mathbb{Z}" /> で、<InlineMath math="4 - 6 + 4 = 6 - 12 + 8 = 2" /> である。一方で、トーラスの9頂点の三角形分割 <InlineMath math="K_T" /> は、<InlineMath math="9 - 27 + 18 = 0" /> で、球面とは、ホモロジー群が異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">以上を踏まえて、2つのホモロジー理論の役割を整理します。</p>

            <ContentBox type="remark" title="単体ホモロジーの位置づけ">
                <p>特異ホモロジーは、定義が一般的で、ホモトピー不変性や切除定理が使える反面、チェイン群が巨大で、直接の計算には向きません。単体ホモロジーは、有限生成のチェイン群で、計算機で計算できる反面、三角形分割の選び方に依存して見えます。Theorem 4.2-1 は、この2つを結びつけ、一方の長所を、もう一方に持ち込みます。第5章の胞体ホモロジーは、さらに少ない生成元で、同じ群を与えます。無限複体に対しても、コンパクト集合が有限部分複体に含まれることから、同様の同型が成り立ちますが、本書では扱いません。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="(\Delta^m, \partial \Delta^m)" /> の相対ホモロジーは <InlineMath math="m" /> 次の <InlineMath math="\mathbb{Z}" /> で、<InlineMath math="\iota_m" /> が生成元である（Lemma 4.2-1）。</li>
                    <li>有限な単体的複体では、単体ホモロジーと特異ホモロジーが同型である（Theorem 4.2-1）。</li>
                    <li>三角形分割のとり方によらず、ホモロジー群は位相空間の不変量である（Corollary 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
