import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MonoidalCategories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">集合の直積やベクトル空間のテンソル積は、2つの対象から新しい対象を作る「掛け算」です。この掛け算をもつ圏がモノイダル圏です。その中でモノイドを考えると、環、代数、モナドが同じ形の概念になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モノイダル圏</h2>
            <p className="leading-relaxed">掛け算の結合法則は、等号ではなく同型として成り立つのが普通です。そこで、同型の選び方が整合することを要求します。</p>

            <ContentBox type="definition" title="Definition 9.3-1 (モノイダル圏)">
                <p>圏 <InlineMath math="\mathcal{V}" />、関手 <InlineMath math="\otimes \colon \mathcal{V} \times \mathcal{V} \to \mathcal{V}" />、単位対象 <InlineMath math="I" /> と、次の自然同型の組を<b>モノイダル圏（monoidal category）</b>という。</p>
                <BlockMath math="\begin{aligned} \alpha &\colon (A \otimes B) \otimes C \cong A \otimes (B \otimes C) \\ \lambda &\colon I \otimes A \cong A \\ \rho &\colon A \otimes I \cong A \end{aligned}" />
                <p>さらに、4つの対象の括弧の付け替えが一致すること（<b>五角形公理</b>）と、<InlineMath math="\alpha" />、<InlineMath math="\lambda" />、<InlineMath math="\rho" /> が <InlineMath math="(A \otimes I) \otimes B" /> で整合すること（<b>三角形公理</b>）を要求する。<InlineMath math="\alpha, \lambda, \rho" /> がすべて恒等射のとき<b>厳密（strict）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-1 (モノイダル圏の例)">
                <p><InlineMath math="(\mathbf{Set}, \times, 1)" />、<InlineMath math="(\mathbf{Ab}, \otimes_{\mathbb{Z}}, \mathbb{Z})" />、<InlineMath math="(\mathbf{Vect}_k, \otimes_k, k)" /> はモノイダル圏である。有限直積をもつ圏は、直積と終対象でモノイダル圏になる。自己関手の圏 <InlineMath math="[\mathcal{C}, \mathcal{C}]" /> は、合成と恒等関手により厳密なモノイダル圏である。</p>
            </ContentBox>
            <p className="leading-relaxed">掛け算があれば、その中でモノイドを定義できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モノイド対象</h2>
            <p className="leading-relaxed">元を使わず、射の言葉でモノイドの公理を書きます。ふつうのモノイドでは、元 <InlineMath math="a, b, c" /> について <InlineMath math="(ab)c = a(bc)" /> と <InlineMath math="1a = a = a1" /> を要求しました。これを、積の写像 <InlineMath math="M \times M \to M" /> と、単位元を選ぶ写像 <InlineMath math="1 \to M" /> についての等式に書き直すと、元を使わない形になります。そのうえで、<InlineMath math="\times" /> を一般の <InlineMath math="\otimes" /> に置き換えます。</p>

            <ContentBox type="definition" title="Definition 9.3-2 (モノイド対象)">
                <p>モノイダル圏の<b>モノイド対象（monoid object）</b>とは、対象 <InlineMath math="M" /> と射 <InlineMath math="\mu \colon M \otimes M \to M" />、<InlineMath math="e \colon I \to M" /> の組で、次を満たすものである。</p>
                <BlockMath math="\begin{aligned} \mu (\mu \otimes \mathrm{id}) &= \mu (\mathrm{id} \otimes \mu)\, \alpha \\ \mu (e \otimes \mathrm{id}) &= \lambda \\ \mu (\mathrm{id} \otimes e) &= \rho \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-2 (環と代数)">
                <p><InlineMath math="(\mathbf{Set}, \times)" /> のモノイド対象は、通常のモノイドである。<InlineMath math="(\mathbf{Ab}, \otimes)" /> のモノイド対象は単位的な環、<InlineMath math="(\mathbf{Vect}_k, \otimes)" /> のモノイド対象は <InlineMath math="k" /> 上の結合的代数である。<InlineMath math="\mu" /> がテンソル積からの射であることが、双線形性すなわち分配法則を表す。</p>
            </ContentBox>
            <p className="leading-relaxed">自己関手の圏に当てはめると、前章のモナドが現れます。</p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (モナドはモノイド対象)">
                <p>圏 <InlineMath math="\mathcal{C}" /> 上のモナドは、モノイダル圏 <InlineMath math="([\mathcal{C}, \mathcal{C}], \circ, \mathrm{Id})" /> のモノイド対象と同じものである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>モノイド対象は、自己関手 <InlineMath math="T" /> と自然変換 <InlineMath math="\mu \colon T T \Rightarrow T" />、<InlineMath math="e \colon \mathrm{Id} \Rightarrow T" /> である。このモノイダル圏で <InlineMath math="\mu \otimes \mathrm{id}_T" /> は <InlineMath math="\mu T" />、<InlineMath math="\mathrm{id}_T \otimes \mu" /> は <InlineMath math="T \mu" /> であり、<InlineMath math="\alpha, \lambda, \rho" /> は恒等射である。よって公理は次の形になる。</p>
                <BlockMath math="\begin{aligned} \mu \circ \mu T &= \mu \circ T \mu \\ \mu \circ e T &= \mathrm{id}_T = \mu \circ T e \end{aligned}" />
                <p>これはモナドの定義（Definition 7.1-1）そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、掛け算の順序を入れ替えられる場合と、写像の集合にあたる対象がある場合を考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称モノイダル閉圏</h2>

            <ContentBox type="definition" title="Definition 9.3-3 (対称性と閉性)">
                <p>モノイダル圏の<b>対称性（symmetry）</b>とは、自然同型 <InlineMath math="\gamma_{A,B} \colon A \otimes B \cong B \otimes A" /> で、<InlineMath math="\gamma_{B,A} \gamma_{A,B} = \mathrm{id}" /> と、<InlineMath math="\alpha" /> との整合条件（六角形公理）を満たすものである。各対象 <InlineMath math="B" /> について <InlineMath math="- \otimes B" /> が右随伴 <InlineMath math="[B, -]" /> をもつとき、<b>閉（closed）</b>であるという。<InlineMath math="[B, C]" /> を<b>内部ホム（internal hom）</b>という。両方を備えたものを<b>対称モノイダル閉圏（symmetric monoidal closed category）</b>という。直積がテンソル積である場合は<b>デカルト閉圏（cartesian closed category）</b>という。</p>
                <BlockMath math="\mathrm{Hom}(A \otimes B, C) \cong \mathrm{Hom}(A, [B, C])" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-3 (内部ホム)">
                <p><InlineMath math="\mathbf{Set}" /> はデカルト閉圏で、<InlineMath math="[B, C]" /> は写像の集合である（Theorem 6.2-1）。<InlineMath math="\mathbf{Vect}_k" /> は対称モノイダル閉圏で、<InlineMath math="[B, C]" /> は線形写像の空間である。<InlineMath math="\mathbf{Vect}_k" /> は直積に関しては閉でない。</p>
            </ContentBox>
            <p className="leading-relaxed">閉であることから、分配法則などが自動的に従います。閉であるとは、<InlineMath math="- \otimes B" /> が右随伴 <InlineMath math="[B, -]" /> をもつことでした。左随伴は余極限を保存する（Corollary 6.3-1）ので、<InlineMath math="- \otimes B" /> は直和などの余極限と可換になります。</p>

            <ContentBox type="proposition" title="Proposition 9.3-2 (閉モノイダル圏の性質)">
                <p>閉モノイダル圏では、<InlineMath math="- \otimes B" /> は余極限を保存する。また、任意の対象 <InlineMath math="C" /> について次の同型がある。</p>
                <BlockMath math="[I, C] \cong C" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は、左随伴が余極限を保存すること（Corollary 6.3-1）から従う。後半は、<InlineMath math="A" /> について自然な次の同型と、米田の原理（Corollary 4.3-1）による。</p>
                <BlockMath math="\begin{aligned} \mathrm{Hom}(A, [I, C]) &\cong \mathrm{Hom}(A \otimes I, C) \\ &\cong \mathrm{Hom}(A, C) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">たとえば、直積の圏が閉でないことは、分配法則の失敗からわかります。</p>

            <ContentBox type="remark" title="整合性定理とその先">
                <p>マックレーンの整合性定理により、<InlineMath math="\alpha, \lambda, \rho" /> から作れる同じ始点と終点の射はすべて一致します。そのため、通常は括弧を省いて議論できます。デカルト閉圏は型付きラムダ計算の意味論になります。テンソル積をもつ表現の圏は量子群や位相的場の理論で使われ、そこでは対称性を組みひも（braiding）に弱めます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>モノイダル圏は、整合的な結合律と単位律をもつテンソル積を備えた圏である。</li>
                    <li>モノイド対象は、環、代数、モナドを統一する。</li>
                    <li>閉圏では内部ホムがあり、テンソル積は余極限を保存する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
