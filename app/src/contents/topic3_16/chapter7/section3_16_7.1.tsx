import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function DefinitionOfMonads() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">集合の元を「1元集合」に包む操作と、「集合の集合」を合併して1段にする操作。この2つの組のような構造は、数学とプログラミングの多くの場面に現れます。本節では、これをモノイドに似た公理でまとめた、モナドを定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モナドの定義</h2>
            <p className="leading-relaxed">自分自身への関手 <InlineMath math="T \colon \mathcal{C} \to \mathcal{C}" /> を<b>自己関手（endofunctor）</b>といいます。<InlineMath math="T" /> は繰り返し適用でき、<InlineMath math="T^2 = TT" />、<InlineMath math="T^3 = TTT" /> が定まります。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (モナド)">
                <p>圏 <InlineMath math="\mathcal{C}" /> の上の<b>モナド（monad、トリプル triple）</b> <InlineMath math="(T, \eta, \mu)" /> とは、自己関手 <InlineMath math="T" /> と、2つの自然変換</p>
                <BlockMath math="\begin{aligned} \eta &\colon \mathrm{Id}_{\mathcal{C}} \Rightarrow T, \\ \mu &\colon T^2 \Rightarrow T \end{aligned}" />
                <p>の組で、各対象 <InlineMath math="A" /> について次を満たすものである。</p>
                <p>(1) 結合律：</p>
                <BlockMath math="\mu_A \circ T \mu_A = \mu_A \circ \mu_{T A}" />
                <p>(2) 単位律：</p>
                <BlockMath math="\mu_A \circ T \eta_A = \mathrm{id}_{T A} = \mu_A \circ \eta_{T A}" />
                <p><InlineMath math="\eta" /> を<b>単位（unit）</b>、<InlineMath math="\mu" /> を<b>乗法（multiplication）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (べき集合モナド)">
                <p><InlineMath math="T = \mathcal{P}" /> を、像で写像を移す共変なべき集合関手とする。<InlineMath math="\eta_A(a) = \{a\}" />、<InlineMath math="\displaystyle \mu_A(\mathcal{S}) = \bigcup \mathcal{S}" />（<InlineMath math="\mathcal{S}" /> は部分集合の集合）とする。結合律は、集合の3段の入れ子を、内側から合併しても外側から合併しても、同じ集合になることである。単位律は、<InlineMath math="S \subset A" /> について次の2式である。</p>
                <BlockMath math="\begin{aligned} \bigcup \{\{a\} \mid a \in S\} &= S, \\ \bigcup \{S\} &= S \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed">乗法と単位という名前は、モノイドとの類似から来ています。実際、公理は、モノイドの結合法則と単位元の法則を、元の代わりに自然変換で書いた形をしています。</p>
            <p className="leading-relaxed">次の例は、列を扱うモナドです。べき集合モナドと異なり、列では、元の並ぶ順番と重複が区別されます。</p>

            <ContentBox type="example" title="Example 7.1-2 (列のモナド)">
                <p>集合 <InlineMath math="A" /> の元の有限列（空列を含む）の全体を <InlineMath math="T A = A^{\ast}" /> とする。<InlineMath math="\eta_A(a) = (a)" /> は長さ1の列、<InlineMath math="\mu_A" /> は「列の列」を順につないで1つの列にする写像とする。たとえば次のようになる。</p>
                <BlockMath math="\begin{aligned} &\mu_A\bigl(((a, b), (), (c))\bigr) \\ &\quad = (a, b, c) \end{aligned}" />
                <p>つなぐ順序は結果に影響しないので結合律が成り立つ。1元の列に包んでからつないでも元に戻るので、単位律も成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (モノイドの作用のモナド)">
                <p>モノイド <InlineMath math="M" /> を固定し、<InlineMath math="T A = M \times A" /> とする。<InlineMath math="\eta_A(a) = (1, a)" />、<InlineMath math="\mu_A(m, (n, a)) = (m n, a)" /> とする。結合律と単位律は、<InlineMath math="M" /> の結合法則と単位元の法則そのものである。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>モナドの単位律と結合律。一般の場合を示した。</>}>
                <Fig7_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序集合の上のモナド</h2>
            <p className="leading-relaxed">圏が順序集合の場合、モナドはなじみのある概念になります。順序集合を圏とみるときは、<InlineMath math="p \leq q" /> のときにだけ、<InlineMath math="p" /> から <InlineMath math="q" /> への射がただ 1 つあると考えます。このとき、関手は単調写像、自然変換は各点での不等式になり、図式の可換性は自動的に成り立ちます。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (閉包作用素)">
                <p>順序集合 <InlineMath math="P" /> の上の単調写像 <InlineMath math="c \colon P \to P" /> が、任意の <InlineMath math="p \in P" /> で次を満たすとき、<InlineMath math="c" /> を<b>閉包作用素（closure operator）</b>という。</p>
                <BlockMath math="\begin{aligned} p &\leq c(p), \\ c(c(p)) &\leq c(p) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (位相の閉包と部分群の生成)">
                <p>位相空間の部分集合に閉包を対応させる写像は、べき集合の上の閉包作用素である。群の部分集合に、それが生成する部分群を対応させる写像も閉包作用素である。</p>
            </ContentBox>
            <p className="leading-relaxed">閉包作用素とモナドは、同じものです。モナドの単位 <InlineMath math="\eta" /> が不等式 <InlineMath math="p \leq c(p)" /> を、乗法 <InlineMath math="\mu" /> が不等式 <InlineMath math="c(c(p)) \leq c(p)" /> を与えます。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (順序集合のモナド)">
                <p>順序集合を圏とみるとき、その上のモナドは閉包作用素と一対一に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自己関手は単調写像 <InlineMath math="c" /> である。自然変換 <InlineMath math="\eta \colon \mathrm{Id} \Rightarrow c" /> があるとは各 <InlineMath math="p" /> で <InlineMath math="p \leq c(p)" /> であること、<InlineMath math="\mu \colon c^2 \Rightarrow c" /> があるとは <InlineMath math="c(c(p)) \leq c(p)" /> であることである。どちらも、存在すれば一意で、自然性と公理の等式は、射が高々1本なので自動的に成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この命題は、モナドを「閉包をとる操作の一般化」と考える根拠になります。</p>

            <ContentBox type="remark" title="自己関手の圏のモノイド">
                <p>自己関手と自然変換のなす圏では、関手の合成が「積」の役割を果たします。この積に関するモノイドがモナドです。「モナドは自己関手の圏のモノイド対象である」という言い方は、この意味です。関数型プログラミングでは、失敗する可能性や状態の変化をもつ計算を、モナドで表します。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、すべての随伴がモナドを生み出すことを示します。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>モナドは、自己関手と単位・乗法で、結合律と単位律を満たすものである。</li>
                    <li>べき集合、有限列、モノイドとの直積はモナドになる。</li>
                    <li>順序集合の上のモナドは閉包作用素である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
