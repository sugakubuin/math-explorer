import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KunnethFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2つの空間の積 <InlineMath math="X \times Y" /> のホモロジー群は、<InlineMath math="X" /> と <InlineMath math="Y" /> のホモロジー群から、どのように決まるのでしょうか。トーラス <InlineMath math="S^1 \times S^1" /> のホモロジー群は、<InlineMath math="H_*(S^1)" /> のテンソル積に見えます。キュネットの公式は、この予想が、捩れ積（Tor）の補正を除いて正しいことを述べます。本節では、チェイン複体のテンソル積に対する、代数的なキュネットの定理を証明し、積空間のチェイン複体が、テンソル積と同値であること（アイレンベルク＝ジルバーの定理）を認めて、空間の積に対する公式を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的キュネットの定理</h2>

            <p className="leading-relaxed">2つのチェイン複体 <InlineMath math="A_*, B_*" /> のテンソル積を、次で定めます。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (チェイン複体のテンソル積)">
                <p>チェイン複体 <InlineMath math="A_*, B_*" /> に対し、次のチェイン複体を、<b>テンソル積（tensor product）</b>といい、<InlineMath math="A_* \otimes B_*" /> と書く。</p>
                <BlockMath math="(A \otimes B)_n = \bigoplus_{i+j=n} A_i \otimes B_j,\qquad \partial (a \otimes b) = \partial a \otimes b + (-1)^i a \otimes \partial b" />
                <p>ここで、<InlineMath math="a \in A_i" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (テンソル積の例)">
                <p><InlineMath math="A" /> を、円周の胞体チェイン複体（<InlineMath math="A_0 = A_1 = \mathbb{Z}" />、<InlineMath math="\partial = 0" />）とすると、<InlineMath math="A \otimes A" /> は、<InlineMath math="(A \otimes A)_0 = \mathbb{Z}" />、<InlineMath math="(A \otimes A)_1 = \mathbb{Z}^2" />、<InlineMath math="(A \otimes A)_2 = \mathbb{Z}" />、<InlineMath math="\partial = 0" /> で、これは、トーラスの胞体チェイン複体と同じである。</p>
            </ContentBox>

            <p className="leading-relaxed">このテンソル積のホモロジー群は、次のように決まります。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (代数的キュネットの定理)">
                <p><InlineMath math="A_*, B_*" /> が、自由アーベル群からなるチェイン複体のとき、すべての <InlineMath math="n" /> で、次の短完全系列がある。</p>
                <BlockMath math="\begin{aligned} 0 \to \bigoplus_{i+j=n} H_i(A) \otimes H_j(B) &\to H_n(A \otimes B) \\ &\to \bigoplus_{i+j=n-1} \mathrm{Tor}(H_i(A), H_j(B)) \to 0 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> のサイクル <InlineMath math="Z_i" />、バウンダリー <InlineMath math="B_i" /> を使い、微分が0のチェイン複体 <InlineMath math="Z_*" />（<InlineMath math="Z_i" /> を <InlineMath math="i" /> 次にもつ）と、<InlineMath math="B'_*" />（<InlineMath math="B_{i-1}" /> を <InlineMath math="i" /> 次にもつ）を考える。短完全系列 <InlineMath math="0 \to Z_* \to A_* \to B'_* \to 0" /> は、チェイン複体の短完全系列で、各次数で分裂する（<InlineMath math="B_{i-1}" /> が自由）。<InlineMath math="B_*" /> のチェイン群は自由なので、<InlineMath math="- \otimes B_*" /> をとっても短完全で、長完全系列を得る。</p>
                <BlockMath math="\begin{aligned} \cdots \to H_{n+1}(B' \otimes B) &\xrightarrow{\ c\ } H_n(Z \otimes B) \to H_n(A \otimes B) \\ &\to H_n(B' \otimes B) \xrightarrow{\ c\ } H_{n-1}(Z \otimes B) \to \cdots \end{aligned}" />
                <p><InlineMath math="Z_i, B_{i-1}" /> が自由で、微分が0なので、<InlineMath math="\displaystyle H_n(Z \otimes B) = \bigoplus_{i+j=n} Z_i \otimes H_j(B)" />、<InlineMath math="\displaystyle H_n(B' \otimes B) = \bigoplus_{i+j=n} B_{i-1} \otimes H_j(B)" /> である。連結準同型 <InlineMath math="c" /> は、<InlineMath math="B_{i-1} \subset Z_{i-1}" /> の包含 <InlineMath math="k_{i-1}" /> から、<InlineMath math="k_{i-1} \otimes 1" /> である。したがって、次の短完全系列を得る。</p>
                <BlockMath math="0 \to \mathrm{coker}(c_{n+1}) \to H_n(A \otimes B) \to \ker(c_n) \to 0" />
                <p><InlineMath math="\mathrm{coker}(k_i \otimes 1 : B_i \otimes H_j(B) \to Z_i \otimes H_j(B)) = H_i(A) \otimes H_j(B)" />（右完全性）で、<InlineMath math="\ker(k_{i-1} \otimes 1 : B_{i-1} \otimes H_j(B) \to Z_{i-1} \otimes H_j(B)) = \mathrm{Tor}(H_{i-1}(A), H_j(B))" />（自由分解 <InlineMath math="0 \to B_{i-1} \to Z_{i-1} \to H_{i-1}(A) \to 0" />）なので、主張の系列を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、簡単な複体で確かめます。</p>

            <ContentBox type="example" title="Example 7.4-2 (代数的キュネットの定理の確認)">
                <p>Example 7.4-1 の <InlineMath math="A \otimes A" /> では、<InlineMath math="H_*(A) = \mathbb{Z}, \mathbb{Z}" /> がともに自由なので、Tor の項が消え、<InlineMath math="\displaystyle H_n(A \otimes A) = \bigoplus_{i+j=n} H_i \otimes H_j" /> で、<InlineMath math="n = 0, 1, 2" /> でそれぞれ、<InlineMath math="\mathbb{Z}, \mathbb{Z}^2, \mathbb{Z}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積空間のホモロジー群</h2>

            <p className="leading-relaxed">空間の積 <InlineMath math="X \times Y" /> の特異チェイン複体は、<InlineMath math="C_*(X) \otimes C_*(Y)" /> と、ホモトピー同値です。これは、アイレンベルク＝ジルバーの定理と呼ばれる、積空間のチェイン複体についての結果です。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (アイレンベルク＝ジルバーの定理)">
                <p>すべての空間 <InlineMath math="X, Y" /> に対し、<InlineMath math="X, Y" /> について自然な鎖ホモトピー同値 <InlineMath math="C_*(X \times Y) \to C_*(X) \otimes C_*(Y)" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>モデルは、標準単体の積 <InlineMath math="\Delta^p \times \Delta^q" /> である。この空間は可縮なので、<InlineMath math="C_*(\Delta^p \times \Delta^q)" /> は無環である。したがって、Lemma 5.6-2 と同じ帰納法（無環モデルの方法）で、<InlineMath math="C_*(X \times Y)" /> と <InlineMath math="C_*(X) \otimes C_*(Y)" /> の間に、自然な鎖写像 <InlineMath math="f, g" /> で、<InlineMath math="f g" /> と <InlineMath math="g f" /> が、恒等写像と、自然に鎖ホモトピックなものを構成できる。具体的には、<InlineMath math="f" /> は、<InlineMath math="\sigma : \Delta^n \to X \times Y" /> を、成分 <InlineMath math="\sigma_X, \sigma_Y" /> の、前の <InlineMath math="p" /> 辺と、後ろの <InlineMath math="q" /> 辺の積（アレクサンダー＝ホイットニー写像 <InlineMath math="\sum \sigma_X|[v_0, \ldots, v_p] \otimes \sigma_Y|[v_p, \ldots, v_n]" />）で、<InlineMath math="g" /> は、単体の積を単体に分割する写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この2つの定理を合わせると、積空間のホモロジー群が決まります。</p>

            <ContentBox type="theorem" title="Theorem 7.4-3 (キュネットの公式)">
                <p>すべての空間 <InlineMath math="X, Y" /> と、すべての <InlineMath math="n" /> について、次の短完全系列がある。</p>
                <BlockMath math="\begin{aligned} 0 \to \bigoplus_{i+j=n} H_i(X) \otimes H_j(Y) &\to H_n(X \times Y) \\ &\to \bigoplus_{i+j=n-1} \mathrm{Tor}(H_i(X), H_j(Y)) \to 0 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_*(X), C_*(Y)" /> は、自由アーベル群からなるチェイン複体なので、Theorem 7.4-1 を適用できる。Theorem 7.4-2 により、<InlineMath math="H_n(X \times Y) \cong H_n(C_*(X) \otimes C_*(Y))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を、具体的な空間に適用します。</p>

            <ContentBox type="example" title="Example 7.4-3 (キュネットの公式の計算例)">
                <p>(1) 球面の積 <InlineMath math="S^m \times S^n" />（<InlineMath math="m, n \ge 1" />）：すべて自由なので、<InlineMath math="\displaystyle H_k = \bigoplus_{i+j=k} H_i(S^m) \otimes H_j(S^n)" /> で、<InlineMath math="m \ne n" /> のとき、<InlineMath math="H_0, H_m, H_n, H_{m+n}" /> が <InlineMath math="\mathbb{Z}" /> である。<InlineMath math="m = n" /> のとき、<InlineMath math="H_n = \mathbb{Z}^2" /> である。</p>
                <p>(2) トーラス <InlineMath math="T^n = (S^1)^n" />：<InlineMath math="H_k(T^n) = \mathbb{Z}^{\binom{n}{k}}" /> である。</p>
                <p>(3) <InlineMath math="\mathbb{R}P^2 \times \mathbb{R}P^2" />：<InlineMath math="H_*(\mathbb{R}P^2) = \mathbb{Z}, \mathbb{Z}/2, 0" /> から、<InlineMath math="H_1 = \mathbb{Z}/2 \oplus \mathbb{Z}/2" />、<InlineMath math="H_2 = \mathbb{Z}/2" />（<InlineMath math="H_1 \otimes H_1" />）、<InlineMath math="H_3 = \mathrm{Tor}(\mathbb{Z}/2, \mathbb{Z}/2) = \mathbb{Z}/2" />、<InlineMath math="H_4 = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">有理数係数では、Tor の項が消えて、ベッチ数とオイラー標数が、積に対して乗法的になります。</p>

            <ContentBox type="corollary" title="Corollary 7.4-1 (ベッチ数とオイラー標数)">
                <p><InlineMath math="X, Y" /> が、ホモロジー群が有限生成で、有限個を除いて0のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} b_n(X \times Y) &= \sum_{i+j=n} b_i(X)\, b_j(Y), \\ \chi_H(X \times Y) &= \chi_H(X)\, \chi_H(Y) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.4-3 で、Tor の項は有限群なので、階数に寄与しない。<InlineMath math="\mathrm{rank}(H_i \otimes H_j) = b_i b_j" /> である。ベッチ数の式は、多項式 <InlineMath math="P_X(t) = \sum b_i t^i" /> の積 <InlineMath math="P_{X \times Y} = P_X P_Y" /> と同値で、<InlineMath math="t = -1" /> を代入すると、<InlineMath math="\chi_H(X \times Y) = \chi_H(X) \chi_H(Y)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">コホモロジーについても、ホモロジー群が自由のときは、同様の分解が得られます。</p>

            <ContentBox type="corollary" title="Corollary 7.4-2 (コホモロジーのキュネット公式)">
                <p><InlineMath math="X, Y" /> が、ホモロジー群がすべて有限生成で自由な空間ならば、すべての <InlineMath math="n" /> で、次が成り立つ。</p>
                <BlockMath math="H^n(X \times Y) \cong \bigoplus_{i+j=n} H^i(X) \otimes H^j(Y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.4-3 で Tor の項が消え、<InlineMath math="H_n(X \times Y) = \bigoplus H_i \otimes H_j" /> は有限生成の自由アーベル群である。Proposition 6.1-3 より、<InlineMath math="H^n(X \times Y) = \mathrm{Hom}(H_n(X \times Y), \mathbb{Z}) = \bigoplus \mathrm{Hom}(H_i \otimes H_j, \mathbb{Z})" /> で、有限生成自由な <InlineMath math="H_i, H_j" /> では、<InlineMath math="\mathrm{Hom}(H_i \otimes H_j, \mathbb{Z}) \cong \mathrm{Hom}(H_i, \mathbb{Z}) \otimes \mathrm{Hom}(H_j, \mathbb{Z})" /> である。再び、Proposition 6.1-3 から、<InlineMath math="H^i(X) \otimes H^j(Y)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">コホモロジーの場合を、トーラスで確かめます。</p>

            <ContentBox type="example" title="Example 7.4-4 (トーラスのコホモロジー)">
                <p>トーラス <InlineMath math="T^2 = S^1 \times S^1" /> では、<InlineMath math="H^*(S^1) = \mathbb{Z}, \mathbb{Z}" /> から、<InlineMath math="H^1(T^2) = H^0 \otimes H^1 \oplus H^1 \otimes H^0 = \mathbb{Z}^2" />、<InlineMath math="H^2 = H^1 \otimes H^1 = \mathbb{Z}" /> である。Theorem 6.4-1 と、群として整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、積構造との関係について、補足します。</p>

            <ContentBox type="remark" title="積構造とキュネットの公式">
                <p>コホモロジーの場合、<InlineMath math="H^i(X) \otimes H^j(Y) \to H^{i+j}(X \times Y)" /> は、外積（クロス積）<InlineMath math="a \times b = \pi_X^* a \cup \pi_Y^* b" /> で与えられ、環の同型にもなります。これを使うと、<InlineMath math="H^*(T^n)" /> は、<InlineMath math="n" /> 個の次数1の生成元をもつ外積環になることがわかります。一般のキュネットの公式では、Tor の項は、<InlineMath math="H_*(X)" /> と <InlineMath math="H_*(Y)" /> の捩れが「ぶつかる」ときに現れ、空間が実射影空間などの場合に重要です。分裂は、一般には、自然ではありません。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チェイン複体のテンソル積のホモロジー群は、ホモロジー群のテンソル積と Tor で決まる（Theorem 7.4-1）。</li>
                    <li>積空間の特異チェイン複体は、テンソル積とホモトピー同値である（Theorem 7.4-2）。</li>
                    <li>キュネットの公式：<InlineMath math="H_n(X \times Y)" /> は、<InlineMath math="H_i(X) \otimes H_j(Y)" /> と、Tor の拡大である（Theorem 7.4-3）。</li>
                    <li>ベッチ数の多項式とオイラー標数は、積に対して乗法的である（Corollary 7.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
