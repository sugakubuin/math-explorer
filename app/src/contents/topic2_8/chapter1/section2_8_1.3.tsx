import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AbelianGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.2 では、数の群のように演算の順序によらない群と、対称群や一般線形群のように順序が重要な群の両方を見ました。本節では、この違いを「可換性」として定式化し、可換な群をアーベル群と呼びます。さらに、群が可換かどうかを簡単な等式で判定する方法を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アーベル群の定義と例</h2>

            <p>
                群の公理には交換律が含まれていません。交換律まで成り立つ群には特別な名前がついています。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (アーベル群)">
                <p>群 <InlineMath math="G" /> で、すべての <InlineMath math="a, b \in G" /> について</p>
                <BlockMath math="ab = ba" />
                <p className="mt-2">が成り立つものを<b>アーベル群（Abelian group）</b>または<b>可換群（commutative group）</b>という。アーベル群でない群を<b>非可換群（non-commutative group）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (アーベル群の例)">
                <p>(1) <InlineMath math="(\mathbb{Z}, +)" />、<InlineMath math="(\mathbb{Q}, +)" />、<InlineMath math="\mathbb{Q}^{\times}" />、<InlineMath math="\mathbb{R}^{\times}" />、<InlineMath math="\mu_n" /> はアーベル群である。数の加法と乗法が可換だからである。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> はアーベル群である。実際 <InlineMath math="\overline{a} + \overline{b} = \overline{a + b} = \overline{b + a} = \overline{b} + \overline{a}" /> である。同様に <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^{\times}" /> もアーベル群である。</p>
                <p className="mt-2">(3) アーベル群 <InlineMath math="G, H" /> の直積 <InlineMath math="G \times H" /> は、成分ごとに可換なのでアーベル群である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (非可換群の例)">
                <p>(1) <InlineMath math="S_3" /> は非可換群である。Example 1.2-8 (2) より <InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" />、<InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" /> であり、両者は異なる。</p>
                <p className="mt-2">(2) <InlineMath math="GL_2(\mathbb{R})" /> は非可換群である。Example 1.2-6 (2) で <InlineMath math="AB \neq BA" /> となる行列 <InlineMath math="A, B" /> を見た。</p>

            </ContentBox>

            <p>
                <InlineMath math="S_3" /> が非可換であることは、より大きな対称群にもそのまま引き継がれます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (対称群の可換性)">
                <p><InlineMath math="n \geq 3" /> のとき <InlineMath math="S_n" /> は非可換群である。<InlineMath math="S_1" /> と <InlineMath math="S_2" /> はアーベル群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n \geq 3" /> とし、<InlineMath math="(1\,2), (1\,3) \in S_n" /> を考える。これらは <InlineMath math="1, 2, 3" /> 以外の文字を固定する。文字 <InlineMath math="1" /> の行き先を調べると、<InlineMath math="(1\,2)(1\,3)" /> では <InlineMath math="1 \mapsto 3 \mapsto 3" /> より <InlineMath math="1" /> は <InlineMath math="3" /> に移り、<InlineMath math="(1\,3)(1\,2)" /> では <InlineMath math="1 \mapsto 2 \mapsto 2" /> より <InlineMath math="1" /> は <InlineMath math="2" /> に移る。よって <InlineMath math="(1\,2)(1\,3) \neq (1\,3)(1\,2)" /> であり、<InlineMath math="S_n" /> は非可換である。</p>
                <p className="mt-2"><InlineMath math="S_1 = \{e\}" />、<InlineMath math="S_2 = \{e, (1\,2)\}" /> である。単位元はどの元とも可換であり、元 <InlineMath math="a" /> は自分自身と可換なので、元が 2 個以下の群はアーベル群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                アーベル群では、演算の書き方にも慣習があります。
            </p>

            <ContentBox type="remark" title="加法的記法と乗法的記法">
                <p>アーベル群では、演算を <InlineMath math="a + b" />、単位元を <InlineMath math="0" />、逆元を <InlineMath math="-a" /> と書く加法的記法がよく使われます。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> がその例です。一方、一般の群では演算を <InlineMath math="ab" />、単位元を <InlineMath math="e" />、逆元を <InlineMath math="a^{-1}" /> と書く乗法的記法を使います。記法は見かけだけの違いであり、アーベル群を乗法的に書いても理論は変わりません。たとえば <InlineMath math="\mathbb{Q}^{\times}" /> はアーベル群ですが、ふつう乗法的に書きます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可換性の判定</h2>

            <p>
                群が可換かどうかを、すべての組 <InlineMath math="a, b" /> について <InlineMath math="ab = ba" /> を調べずに判定できる場合があります。以下では <InlineMath math="aa" /> を <InlineMath math="a^2" /> と書きます（累乗の一般的な定義は §1.4 で行います）。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (2 乗による可換性の判定)">
                <p>群 <InlineMath math="G" /> について、次の 2 条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> はアーベル群である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="a, b \in G" /> について</p>
                <BlockMath math="(ab)^2 = a^2 b^2" />
                <p>が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="ba = ab" /> を使うと</p>
                <BlockMath math="(ab)^2 = a(ba)b = a(ab)b = a^2 b^2" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="a, b \in G" /> とする。仮定より <InlineMath math="abab = aabb" /> である。両辺に左から <InlineMath math="a^{-1}" /> を掛けると <InlineMath math="bab = abb" /> となり、さらに右から <InlineMath math="b^{-1}" /> を掛けると <InlineMath math="ba = ab" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                非可換群では、この等式が実際に崩れることを確かめておきます。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-3 (<InlineMath math="S_3" /> で等式が崩れる例)</span>}>
                <p><InlineMath math="S_3" /> で <InlineMath math="a = (1\,2)" />、<InlineMath math="b = (1\,3)" /> とする。Example 1.2-8 より <InlineMath math="ab = (1\,3\,2)" /> である。<InlineMath math="(1\,3\,2)" /> を 2 回施すと <InlineMath math="1 \mapsto 3 \mapsto 2" />、<InlineMath math="2 \mapsto 1 \mapsto 3" />、<InlineMath math="3 \mapsto 2 \mapsto 1" /> なので</p>
                <BlockMath math="(ab)^2 = (1\,2\,3)" />
                <p className="mt-2">である。一方、互換は 2 回施すと元に戻るので <InlineMath math="a^2 = b^2 = e" />、したがって <InlineMath math="a^2 b^2 = e" /> である。<InlineMath math="(ab)^2 \neq a^2 b^2" /> であり、Proposition 1.3-2 と整合する。</p>

            </ContentBox>

            <p>
                次の命題は、すべての元が「2 回で元に戻る」群がかならず可換になることを述べています。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-3 (すべての元の 2 乗が単位元となる群)">
                <p>群 <InlineMath math="G" /> のすべての元 <InlineMath math="a" /> が <InlineMath math="a^2 = e" /> をみたすならば、<InlineMath math="G" /> はアーベル群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a, b \in G" /> とする。仮定を <InlineMath math="ab" /> に使うと <InlineMath math="abab = e" /> である。両辺に左から <InlineMath math="a" />、右から <InlineMath math="b" /> を掛けると</p>
                <BlockMath math="a(abab)b = ab" />
                <p className="mt-2">となる。左辺は <InlineMath math="(aa)ba(bb) = ebae = ba" /> なので、<InlineMath math="ba = ab" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題の仮定をみたす群は、すでにいくつか登場しています。
            </p>

            <ContentBox type="example" title="Example 1.3-4 (条件をみたす群とみたさない群)">
                <p>(1) <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> では、Example 1.2-9 よりすべての元が <InlineMath math="x + x = e" /> をみたす。加法的記法の <InlineMath math="x + x = e" /> は乗法的記法の <InlineMath math="x^2 = e" /> にあたるので、Proposition 1.3-3 よりアーベル群である。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times}" /> では、Example 1.2-5 より <InlineMath math="\overline{3}^2 = \overline{5}^2 = \overline{7}^2 = \overline{1}" /> である。よってアーベル群である。</p>
                <p className="mt-2">(3) 逆は成り立たない。<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> はアーベル群だが、<InlineMath math="\overline{1} + \overline{1} = \overline{2} \neq \overline{0}" /> である。</p>

            </ContentBox>

            <p>
                可換性の有無は、群が表している「操作」の性質を反映しています。
            </p>

            <ContentBox type="remark" title="非可換性の由来">
                <p>本を手に持って「縦軸のまわりに <InlineMath math="90^\circ" /> 回す」操作と「横軸のまわりに <InlineMath math="90^\circ" /> 回す」操作を、順序を変えて続けて行うと、最後の向きが変わります。このように、変換を続けて行う操作は一般に可換ではありません。対称群や一般線形群は変換の合成から作られた群なので、非可換になるのが自然です。一方、数の足し算のように「量を合わせる」操作は可換です。群論では、非可換性こそが豊かな構造の源になります。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「アーベル群（可換群）」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「群の基本的な性質」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての <InlineMath math="a, b" /> で <InlineMath math="ab = ba" /> となる群をアーベル群（可換群）という。数の群、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" />、<InlineMath math="(\mathbb{Z}/n\mathbb{Z})^{\times}" /> はアーベル群である。</li>
                    <li><InlineMath math="n \geq 3" /> の <InlineMath math="S_n" /> と <InlineMath math="GL_2(\mathbb{R})" /> は非可換群である。</li>
                    <li>群がアーベル群であることと、すべての <InlineMath math="a, b" /> で <InlineMath math="(ab)^2 = a^2 b^2" /> が成り立つことは同値である。</li>
                    <li>すべての元が <InlineMath math="a^2 = e" /> をみたす群はアーベル群であるが、逆は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
