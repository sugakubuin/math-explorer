import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerCharacteristic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">第1章では、有限 CW 複体のオイラー標数を、胞体の個数の交代和として定めました。この値が、胞体分割のとり方によらないことは、まだ示していません。本節では、ホモロジー群の階数（ベッチ数）の交代和でオイラー標数を定義し直します。この定義は、空間そのものから決まるので、ホモトピー不変であることが明らかです。そして、単体的複体では、単体の個数の交代和と一致することを示します。さらに、完全系列から、オイラー標数の加法性が従います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモロジーによるオイラー標数</h2>

            <p className="leading-relaxed">すべての <InlineMath math="H_n(X)" /> が有限生成で、<InlineMath math="n" /> が大きいところでは0となる空間を考えます。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (ホモロジーによるオイラー標数)">
                <p>すべての <InlineMath math="H_n(X)" /> が有限生成アーベル群で、<InlineMath math="n" /> が十分大きいとき <InlineMath math="H_n(X) = 0" /> となる空間 <InlineMath math="X" /> に対し、ベッチ数 <InlineMath math="b_n = \mathrm{rank}\, H_n(X)" /> の交代和を、<b>ホモロジーによるオイラー標数</b>といい、<InlineMath math="\chi_H(X)" /> と書く。</p>
                <BlockMath math="\chi_H(X) = \sum_{n \ge 0} (-1)^n b_n" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (ホモロジーによるオイラー標数の例)">
                <p>(1) 可縮な空間では、<InlineMath math="b_0 = 1" /> で他は0なので、<InlineMath math="\chi_H = 1" /> である。</p>
                <p>(2) 球面 <InlineMath math="S^n" /> では、<InlineMath math="b_0 = b_n = 1" />（<InlineMath math="n \ge 1" />）なので、<InlineMath math="\chi_H(S^n) = 1 + (-1)^n" /> である。</p>
                <p>(3) トーラス <InlineMath math="T^2" /> では、<InlineMath math="b_0, b_1, b_2 = 1, 2, 1" /> なので、<InlineMath math="\chi_H(T^2) = 0" /> である。実射影平面では、<InlineMath math="b_0 = 1" />、<InlineMath math="b_1 = b_2 = 0" /> なので、<InlineMath math="\chi_H(\mathbb{R}P^2) = 1" /> である（Example 4.2-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">ホモトピー同値な空間は、同じホモロジー群をもつので、次が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (ホモトピー不変性)">
                <p><InlineMath math="X \simeq Y" /> で、一方に <InlineMath math="\chi_H" /> が定義されるならば、他方にも定義され、<InlineMath math="\chi_H(X) = \chi_H(Y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.2-2 により、<InlineMath math="H_n(X) \cong H_n(Y)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限なチェイン複体では、階数の交代和を、チェイン群と、ホモロジー群のどちらで数えても、同じ値になります。</p>

            <ContentBox type="lemma" title="Lemma 4.5-1 (オイラー＝ポアンカレの公式)">
                <p><InlineMath math="C_*" /> が、有限生成自由アーベル群からなるチェイン複体で、<InlineMath math="n" /> が大きいところと <InlineMath math="n < 0" /> では <InlineMath math="C_n = 0" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\sum_{n} (-1)^n\, \mathrm{rank}\, C_n = \sum_{n} (-1)^n\, \mathrm{rank}\, H_n(C_*)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全系列 <InlineMath math="0 \to Z_n \to C_n \to B_{n-1} \to 0" /> と <InlineMath math="0 \to B_n \to Z_n \to H_n \to 0" /> に、階数の加法性を使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} \mathrm{rank}\, C_n &= \mathrm{rank}\, Z_n + \mathrm{rank}\, B_{n-1} \\ \mathrm{rank}\, Z_n &= \mathrm{rank}\, B_n + \mathrm{rank}\, H_n \end{aligned}" />
                <p>よって、<InlineMath math="\mathrm{rank}\, C_n = \mathrm{rank}\, H_n + \mathrm{rank}\, B_n + \mathrm{rank}\, B_{n-1}" /> である。交代和をとると、<InlineMath math="\mathrm{rank}\, B_n" /> の項は、隣り合う <InlineMath math="n" /> で打ち消し合い、右辺の交代和だけが残る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を、単体的複体に適用します。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (単体的オイラー標数との一致)">
                <p>有限な単体的複体 <InlineMath math="K" /> の <InlineMath math="n" /> 次元単体の個数を <InlineMath math="s_n" /> とすると、次が成り立つ。</p>
                <BlockMath math="\chi_H(|K|) = \sum_{n \ge 0} (-1)^n s_n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_n(K)" /> は、<InlineMath math="s_n" /> 個の単体を基底とする自由アーベル群で、階数は <InlineMath math="s_n" /> である。Lemma 4.5-1 より、<InlineMath math="\sum (-1)^n s_n = \sum (-1)^n b_n(K)" /> で、Theorem 4.2-1 より、<InlineMath math="b_n(K) = \mathrm{rank}\, H_n(|K|)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、具体的な三角形分割で確かめます。</p>

            <ContentBox type="example" title="Example 4.5-2 (単体の個数の交代和)">
                <p>(1) 9頂点のトーラス <InlineMath math="K_T" /> は、頂点9、辺27、三角形18なので、<InlineMath math="9 - 27 + 18 = 0" /> で、<InlineMath math="1 - 2 + 1 = 0" /> と一致する。</p>
                <p>(2) 6頂点の実射影平面 <InlineMath math="K_P" /> は、頂点6、辺15、三角形10なので、<InlineMath math="6 - 15 + 10 = 1" /> で、<InlineMath math="b_0 - b_1 + b_2 = 1 - 0 + 0 = 1" /> と一致する（<InlineMath math="H_1 = \mathbb{Z}/2" /> は階数に寄与しない）。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理から、単体の個数の交代和は、三角形分割のとり方によらない位相不変量であることがわかります（Corollary 4.2-1）。第5章で、CW 複体の場合に、同じことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー標数の加法性</h2>

            <p className="leading-relaxed">長完全系列から、オイラー標数の、切り貼りに対する性質が導かれます。そのために、有限な完全系列での階数の交代和を調べます。</p>

            <ContentBox type="lemma" title="Lemma 4.5-2 (完全系列の階数の交代和)">
                <p>有限生成アーベル群の有限な完全系列 <InlineMath math="0 \to V_m \to V_{m-1} \to \cdots \to V_0 \to 0" /> に対し、次が成り立つ。</p>
                <BlockMath math="\sum_{i=0}^{m} (-1)^i\, \mathrm{rank}\, V_i = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像 <InlineMath math="V_i \to V_{i-1}" /> の像を <InlineMath math="W_i" /> とおく（<InlineMath math="W_{m+1} = 0" />、<InlineMath math="W_0 = 0" />）。完全性から、<InlineMath math="0 \to W_{i+1} \to V_i \to W_i \to 0" /> は短完全系列で、<InlineMath math="\mathrm{rank}\, V_i = \mathrm{rank}\, W_{i+1} + \mathrm{rank}\, W_i" /> である。交代和をとると、隣り合う項が打ち消し合い、0になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、切り貼りに関する加法性が従います。</p>

            <ContentBox type="proposition" title="Proposition 4.5-2 (対とマイヤー＝ビートリス列のオイラー標数)">
                <p>(1) <InlineMath math="A \subset X" /> で、<InlineMath math="H_*(A)" />、<InlineMath math="H_*(X)" /> がともに有限生成で、有限個を除いて0とする。このとき、<InlineMath math="H_*(X, A)" /> も同様で、次が成り立つ。</p>
                <BlockMath math="\chi_H(X) = \chi_H(A) + \chi_H(X, A)" />
                <p>(2) <InlineMath math="X = \mathrm{int}\, A \cup \mathrm{int}\, B" /> で、<InlineMath math="A, B, A \cap B" /> の <InlineMath math="H_*" /> が有限生成で、有限個を除いて0ならば、<InlineMath math="X" /> も同様で、次が成り立つ。</p>
                <BlockMath math="\chi_H(X) = \chi_H(A) + \chi_H(B) - \chi_H(A \cap B)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 長完全系列（Theorem 3.4-1）で、<InlineMath math="H_n(X, A)" /> は、<InlineMath math="H_n(X)" /> の商群と <InlineMath math="H_{n-1}(A)" /> の部分群の拡大なので、有限生成で、有限個を除いて0である。長完全系列を、<InlineMath math="H_n(A) \to H_n(X) \to H_n(X, A) \to H_{n-1}(A)" /> の順に並べ、Lemma 4.5-2 を使う。符号は、<InlineMath math="H_n(A)" /> が <InlineMath math="(-1)^n" />、<InlineMath math="H_n(X)" /> が <InlineMath math="(-1)^{n+1}" />、<InlineMath math="H_n(X, A)" /> が <InlineMath math="(-1)^n" /> になる。よって、<InlineMath math="\chi_H(A) - \chi_H(X) + \chi_H(X, A) = 0" /> である。</p>
                <p>(2) マイヤー＝ビートリス完全系列（Theorem 4.1-1）について、同様に、<InlineMath math="H_n(A \cap B)" /> を <InlineMath math="(-1)^n" />、<InlineMath math="H_n(A) \oplus H_n(B)" /> を <InlineMath math="(-1)^{n+1}" />、<InlineMath math="H_n(X)" /> を <InlineMath math="(-1)^n" /> の符号にとる。Lemma 4.5-2 より、<InlineMath math="\chi_H(A \cap B) - (\chi_H(A) + \chi_H(B)) + \chi_H(X) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">加法性を使って、オイラー標数を計算します。</p>

            <ContentBox type="example" title="Example 4.5-3 (加法性の応用)">
                <p>(1) 球面 <InlineMath math="S^n" /> を、2つの可縮な開集合 <InlineMath math="A, B" />（<InlineMath math="A \cap B \simeq S^{n-1}" />）の和とみなすと、<InlineMath math="\chi_H(S^n) = 1 + 1 - \chi_H(S^{n-1}) = 2 - \chi_H(S^{n-1})" /> で、<InlineMath math="\chi_H(S^0) = 2" /> から、<InlineMath math="\chi_H(S^n) = 1 + (-1)^n" /> を得る。</p>
                <p>(2) 楔和では、Proposition 4.1-3 より、<InlineMath math="\chi_H(X \vee Y) = \chi_H(X) + \chi_H(Y) - 1" /> である。これは、Proposition 1.4-2 (2) と同じ形である。</p>
                <p>(3) 懸垂では、Proposition 4.1-2 より、被約ベッチ数の次数が1つずれるので、<InlineMath math="\chi_H(\Sigma X) = 2 - \chi_H(X)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、この不変量の特徴を述べておきます。</p>

            <ContentBox type="remark" title="オイラー標数の位置づけ">
                <p>オイラー標数は、ベッチ数の情報を、1つの整数にまとめた不変量です。ホモロジー群の捩れ部分群や、個々のベッチ数の情報は失われるので、オイラー標数が等しくても、空間が同相とは限りません（例えば、円周 <InlineMath math="S^1" /> とトーラス <InlineMath math="T^2" /> は、ともに <InlineMath math="\chi_H = 0" /> だが、<InlineMath math="b_1" /> が異なるので、ホモトピー同値でない）。一方、計算は、胞体や単体の個数を数えるだけで済みます。第5章で、CW 複体のオイラー標数が、胞体の個数の交代和と一致することを示し、第5.6節のレフシェッツ数では、恒等写像のレフシェッツ数が、オイラー標数と一致することを見ます。積空間の場合の乗法性は、第7.4節のキュネットの公式から従います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ホモロジーによるオイラー標数 <InlineMath math="\chi_H" /> は、ベッチ数の交代和で、ホモトピー不変である（Definition 4.5-1、Proposition 4.5-1）。</li>
                    <li>有限なチェイン複体では、チェイン群の階数の交代和と、ベッチ数の交代和が等しい（Lemma 4.5-1）。</li>
                    <li>有限な単体的複体では、<InlineMath math="\chi_H" /> は、単体の個数の交代和と一致する（Theorem 4.5-1）。</li>
                    <li>対とマイヤー＝ビートリス列に対して、オイラー標数の加法性が成り立つ（Proposition 4.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
