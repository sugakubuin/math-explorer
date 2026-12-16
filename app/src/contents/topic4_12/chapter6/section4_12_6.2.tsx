import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TensorProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">テンソル積には、数の掛け算に似た性質があります。順序や括弧の付け方によらず、直和に対して分配できます。さらに、完全列を右側について保ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本の同型</h2>

            <ContentBox type="proposition" title="Proposition 6.2-1 (基本の同型)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" />、<InlineMath math="N" />、<InlineMath math="P" />、<InlineMath math="N_i" /> に対して、次の自然な同型がある。</p>
                <p className="mt-2">(1) <InlineMath math="M \otimes N \cong N \otimes M" />、<InlineMath math="A \otimes M \cong M" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(M \otimes N) \otimes P \cong M \otimes (N \otimes P)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\displaystyle M \otimes \big( \bigoplus_i N_i \big) \cong \bigoplus_i (M \otimes N_i)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は <InlineMath math="m \otimes n \mapsto n \otimes m" />、<InlineMath math="a \otimes m \mapsto a m" /> が同型を与える。(2) は、<InlineMath math="p" /> を固定して <InlineMath math="m \otimes n \mapsto m \otimes (n \otimes p)" /> を作り、<InlineMath math="(M \otimes N) \times P" /> の双線形写像にする。逆も同じである。(3) は、左辺から右辺へ <InlineMath math="m \otimes (n_i) \mapsto (m \otimes n_i)" />、逆は各成分の埋め込みで作る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">直和との分配法則から、体の上のテンソル積の次元がわかります。次元の掛け算になるという、線形代数で期待する結果です。</p>

            <ContentBox type="example" title="Example 6.2-1 (体上のテンソル積)">
                <p><InlineMath math="k" /> ベクトル空間 <InlineMath math="V" />、<InlineMath math="W" /> の基底を <InlineMath math="v_i" />、<InlineMath math="w_j" /> とすると、(1) と (3) により <InlineMath math="v_i \otimes w_j" /> は <InlineMath math="V \otimes_k W" /> の基底である。有限次元なら次元は積になる。</p>
            </ContentBox>

            <p className="leading-relaxed">テンソル積は、準同型の加群と対になる関係があります。2 変数の写像を、1 変数ずつの写像に分けて考える、という操作にあたります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (随伴同型)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" />、<InlineMath math="N" />、<InlineMath math="P" /> に対して、自然な同型がある。</p>
                <BlockMath math="\mathrm{Hom}_A(M \otimes N, P) \cong \mathrm{Hom}_A(M, \mathrm{Hom}_A(N, P))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺はどちらも双線形写像 <InlineMath math="M \times N \to P" /> の全体と同一視できる。右辺の <InlineMath math="h" /> は <InlineMath math="(m, n) \mapsto h(m)(n)" /> に対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この同型が、右完全性の理由になります。準同型の加群の完全性を通して、テンソル積の完全性がわかります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">右完全性</h2>

            <ContentBox type="theorem" title="Theorem 6.2-2 (右完全性)">
                <p><InlineMath math="M' \to M \to M'' \to 0" /> が完全ならば、任意の <InlineMath math="N" /> に対して次も完全である。</p>
                <BlockMath math="M' \otimes N \to M \otimes N \to M'' \otimes N \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>列 <InlineMath math="B \to C \to D \to 0" /> が完全であることは、任意の <InlineMath math="P" /> で <InlineMath math="0 \to \mathrm{Hom}(D, P) \to \mathrm{Hom}(C, P) \to \mathrm{Hom}(B, P)" /> が完全であることと同値である。必要性は明らかで、十分性は <InlineMath math="P" /> として <InlineMath math="D/\mathrm{Im}" /> や <InlineMath math="C/\mathrm{Im}" /> をとる。随伴同型により、この列は <InlineMath math="\mathrm{Hom}(-, \mathrm{Hom}(N, P))" /> に <InlineMath math="M' \to M \to M'' \to 0" /> を代入したもので、完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右完全性を使うと、イデアルで割る操作と局所化が、テンソル積で表せます。これで、よく知った操作がテンソル積の特別な場合になります。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (剰余と局所化)">
                <p>(1) <InlineMath math="A/I \otimes_A M \cong M/I M" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S^{-1}A \otimes_A M \cong S^{-1}M" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="I \to A \to A/I \to 0" /> に <InlineMath math="\otimes M" /> すると、第 1 の像が <InlineMath math="I M" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(a/s) \otimes m \mapsto a m/s" /> は定義でき、逆は <InlineMath math="m/s \mapsto (1/s) \otimes m" /> である。<InlineMath math="m/s = m'/s'" /> のとき像が一致することは、<InlineMath math="u (s' m - s m') = 0" /> を使って確かめる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">左側の完全性は一般には保たれません。最も簡単な例で確認します。</p>

            <ContentBox type="example" title="Example 6.2-2 (左完全でない例)">
                <p><InlineMath math="0 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}/2 \to 0" />（第 1 の写像は 2 倍）に <InlineMath math="\mathbb{Z}/2" /> をテンソルすると、第 1 の写像 <InlineMath math="\mathbb{Z}/2 \to \mathbb{Z}/2" /> は零写像で、単射でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数のテンソル積</h2>

            <p className="leading-relaxed"><InlineMath math="B" />、<InlineMath math="C" /> を <InlineMath math="A" /> 代数とすると、<InlineMath math="B \otimes_A C" /> は <InlineMath math="(b \otimes c)(b' \otimes c') = b b' \otimes c c'" /> を積とする <InlineMath math="A" /> 代数になります。これは <InlineMath math="B" />、<InlineMath math="C" /> からの <InlineMath math="A" /> 代数の準同型の組を受ける、普遍的な代数です。</p>

            <ContentBox type="example" title="Example 6.2-3 (代数のテンソル積)">
                <p><InlineMath math="A[x] \otimes_A B \cong B[x]" /> である。また <InlineMath math="k[x]/(f) \otimes_k L \cong L[x]/(f)" /> なので、<InlineMath math="\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C}[x]/(x^2 + 1) \cong \mathbb{C} \times \mathbb{C}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">代数のテンソル積は、幾何学の積にあたります。図形の共通部分や、座標を増やす操作が、この言葉で表せます。</p>

            <ContentBox type="remark" title="ファイバー積との対応">
                <p>座標環のテンソル積は、空間のファイバー積の座標環にあたります。体が代数閉体でないときは、テンソル積が整域でなくなることがあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、テンソル積の基本的な同型と右完全性を示しました。次の節では、左側の完全性も保つ加群を調べます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テンソル積は交換、結合、直和との分配をもつ。</li>
                    <li><InlineMath math="\otimes" /> と <InlineMath math="\mathrm{Hom}" /> は随伴で、テンソル積は右完全である。</li>
                    <li><InlineMath math="A/I \otimes M \cong M/IM" />、<InlineMath math="S^{-1}A \otimes M \cong S^{-1}M" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
