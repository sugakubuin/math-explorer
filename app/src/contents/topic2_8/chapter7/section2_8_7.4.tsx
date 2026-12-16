import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SmallGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.3 で、位数 <InlineMath math="5" /> 以下の群はアーベル群であることを見ました。本節では、位数 <InlineMath math="4" /> と <InlineMath math="8" /> の小さな群を詳しく調べます。位数 <InlineMath math="4" /> の群がクラインの四元群と巡回群の 2 種類であることを示し、非可換な位数 <InlineMath math="8" /> の群として二面体群 <InlineMath math="D_4" /> と四元数群 <InlineMath math="Q_8" /> を比べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クラインの四元群</h2>

            <p>
                Example 1.2-9 で、<InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> が <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> と異なる構造をもつことを見ました。この群と同型な群には名前が付いています。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 (クラインの四元群)">
                <p><InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> と同型な群を<b>クラインの四元群（Klein four-group）</b>という。記号 <InlineMath math="V_4" /> のほか <InlineMath math="V" />、<InlineMath math="K_4" /> も使われる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (クラインの四元群の例)">
                <p>次の群は、どれも位数 <InlineMath math="4" /> で、単位元以外の元の位数が <InlineMath math="2" /> であり、単位元でない相異なる二つの元の積が残りの一つになる。単位元 <InlineMath math="e" /> と元 <InlineMath math="x, y, xy" /> を <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> の <InlineMath math="(\overline{0}, \overline{0})" />、<InlineMath math="(\overline{1}, \overline{0})" />、<InlineMath math="(\overline{0}, \overline{1})" />、<InlineMath math="(\overline{1}, \overline{1})" /> に対応させると演算表が一致するので、すべて <InlineMath math="V_4" /> と同型である。</p>
                <p className="mt-2">(1) <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times} = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}" />：<InlineMath math="3^2 = 9" />、<InlineMath math="5^2 = 25" />、<InlineMath math="7^2 = 49" /> はどれも <InlineMath math="8" /> を法として <InlineMath math="1" /> であり、<InlineMath math="3 \cdot 5 = 15 \equiv 7" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S_4" /> の部分群 <InlineMath math="V = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}" />（Example 7.2-3）。</p>
                <p className="mt-2">(3) 対角行列の群 <InlineMath math="\{\mathrm{diag}(\pm 1, \pm 1)\} \leq GL_2(\mathbb{R})" />：<InlineMath math="\mathrm{diag}(1, -1)\,\mathrm{diag}(-1, 1) = \mathrm{diag}(-1, -1)" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="D_4" /> の部分群 <InlineMath math="\langle r^2, s \rangle = \{e, r^2, s, r^2s\}" />（Example 7.3-4）。</p>

            </ContentBox>

            <p>
                位数 <InlineMath math="4" /> の群は、巡回群とクラインの四元群の 2 種類しかありません。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (位数 4 の群の分類)">
                <p>位数 <InlineMath math="4" /> の群は、<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> と <InlineMath math="V_4" /> のいずれか一方と同型である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> を位数 <InlineMath math="4" /> の群とする。Proposition 3.3-1 より、<InlineMath math="G" /> は位数 <InlineMath math="4" /> の巡回群であるか、単位元以外のすべての元の位数が <InlineMath math="2" /> であるかのどちらかである。前者なら <InlineMath math="G \cong \mathbb{Z}/4\mathbb{Z}" /> である（Theorem 5.3-1）。</p>
                <p className="mt-2">後者とする。<InlineMath math="x \neq e" /> と <InlineMath math="y \notin \{e, x\}" /> をとる。<InlineMath math="xy = e" /> なら <InlineMath math="y = x^{-1} = x" />、<InlineMath math="xy = x" /> なら <InlineMath math="y = e" />、<InlineMath math="xy = y" /> なら <InlineMath math="x = e" /> となるので、<InlineMath math="xy" /> は <InlineMath math="e, x, y" /> のどれとも異なり、<InlineMath math="G = \{e, x, y, xy\}" /> である。<InlineMath math="G" /> はアーベル群で（Proposition 3.3-1）<InlineMath math="x^2 = y^2 = e" /> なので、<InlineMath math="a, b \in \{0, 1\}" /> について</p>
                <BlockMath math="f(x^a y^b) = (\overline{a}, \overline{b})" />
                <p className="mt-2">と定めると、<InlineMath math="x^a y^b \cdot x^c y^d = x^{a+c} y^{b+d}" />（指数は <InlineMath math="2" /> を法として考える）より <InlineMath math="f" /> は準同型であり、全単射でもある。よって <InlineMath math="G \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この分類を使うと、位数 <InlineMath math="4" /> の群がどちらと同型かは、位数 <InlineMath math="4" /> の元があるかどうかだけで判定できます。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (既約剰余類群の判定)">
                <p>(1) <InlineMath math="(\mathbb{Z}/5\mathbb{Z})^{\times} = \{\overline{1}, \overline{2}, \overline{3}, \overline{4}\}" /> では、<InlineMath math="2^2 = 4" />、<InlineMath math="2^3 = 8 \equiv 3" />、<InlineMath math="2^4 = 16 \equiv 1" /> なので <InlineMath math="\overline{2}" /> の位数は <InlineMath math="4" /> であり、<InlineMath math="(\mathbb{Z}/5\mathbb{Z})^{\times} \cong \mathbb{Z}/4\mathbb{Z}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/12\mathbb{Z})^{\times} = \{\overline{1}, \overline{5}, \overline{7}, \overline{11}\}" /> では、<InlineMath math="5^2 = 25" />、<InlineMath math="7^2 = 49" />、<InlineMath math="11^2 = 121" /> がどれも <InlineMath math="12" /> を法として <InlineMath math="1" /> なので、単位元以外の元の位数はすべて <InlineMath math="2" /> であり、<InlineMath math="(\mathbb{Z}/12\mathbb{Z})^{\times} \cong V_4" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">四元数群</h2>

            <p>
                位数 <InlineMath math="8" /> の非可換群として、<InlineMath math="D_4" /> のほかにもう一つ重要な群があります。それは複素行列で表される四元数群です。虚数単位 <InlineMath math="i" /> と区別するため、行列は太字で書きます。
            </p>

            <ContentBox type="definition" title="Definition 7.4-2 (四元数群)">
                <p><InlineMath math="2 \times 2" /> 複素行列</p>
                <BlockMath math="\mathbf{1} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad \mathbf{i} = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}, \quad \mathbf{j} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, \quad \mathbf{k} = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}" />
                <p className="mt-2">とその <InlineMath math="-1" /> 倍からなる 8 個の行列の集合</p>
                <BlockMath math="Q_8 = \{\pm\mathbf{1}, \pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\}" />
                <p className="mt-2">を考える。Proposition 7.4-2 で示すように <InlineMath math="Q_8" /> は行列の積について群をなし、これを<b>四元数群（quaternion group）</b>という。行列の計算から</p>
                <BlockMath math="\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = \mathbf{i}\mathbf{j}\mathbf{k} = -\mathbf{1}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.4-3 (<InlineMath math="Q_8" /> の積と位数)</span>}>
                <p>(1) 行列の積を計算すると</p>
                <BlockMath math="\mathbf{i}\mathbf{j} = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix} = \mathbf{k}, \qquad \mathbf{j}\mathbf{i} = \begin{pmatrix} 0 & -i \\ -i & 0 \end{pmatrix} = -\mathbf{k}" />
                <p className="mt-2">であり、同様に <InlineMath math="\mathbf{j}\mathbf{k} = \mathbf{i}" />、<InlineMath math="\mathbf{k}\mathbf{i} = \mathbf{j}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbf{1}" /> の位数は <InlineMath math="1" />、<InlineMath math="-\mathbf{1}" /> の位数は <InlineMath math="2" /> である。<InlineMath math="\pm\mathbf{i}" />、<InlineMath math="\pm\mathbf{j}" />、<InlineMath math="\pm\mathbf{k}" /> は 2 乗が <InlineMath math="-\mathbf{1}" />、4 乗が <InlineMath math="\mathbf{1}" /> なので位数 <InlineMath math="4" /> である。</p>

            </ContentBox>

            <p>
                例の計算を使って、<InlineMath math="Q_8" /> の構造を決定します。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (四元数群の構造)">
                <p><InlineMath math="Q_8" /> は位数 <InlineMath math="8" /> の非可換群である。<InlineMath math="Q_8" /> の部分群は 6 個で、そのすべてが正規部分群である。また <InlineMath math="Z(Q_8) = \{\pm\mathbf{1}\}" /> であり、<InlineMath math="Q_8/Z(Q_8) \cong V_4" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>群であること：Example 7.4-3 の関係式から <InlineMath math="\mathbf{k}\mathbf{j} = \mathbf{i}\mathbf{j}^2 = -\mathbf{i}" />、<InlineMath math="\mathbf{i}\mathbf{k} = \mathbf{i}^2\mathbf{j} = -\mathbf{j}" /> も得られ、<InlineMath math="-\mathbf{1}" /> はすべての行列と可換である。よって <InlineMath math="Q_8" /> の二つの元の積は <InlineMath math="Q_8" /> に属する。<InlineMath math="\mathbf{i}(-\mathbf{i}) = -\mathbf{i}^2 = \mathbf{1}" /> などから各元の逆元も <InlineMath math="Q_8" /> に属し、<InlineMath math="Q_8" /> は <InlineMath math="GL_2(\mathbb{C})" /> の部分群である。8 個の行列は相異なり、<InlineMath math="\mathbf{i}\mathbf{j} \neq \mathbf{j}\mathbf{i}" /> なので非可換である。</p>
                <p className="mt-2">部分群：位数は <InlineMath math="1, 2, 4, 8" /> のいずれかである。位数 <InlineMath math="2" /> の元は <InlineMath math="-\mathbf{1}" /> だけなので、位数 <InlineMath math="2" /> の部分群は <InlineMath math="\{\pm\mathbf{1}\}" /> だけである。位数 <InlineMath math="4" /> の部分群は、位数 <InlineMath math="2" /> の元を 3 個もてないので Proposition 3.3-1 より巡回群であり、<InlineMath math="\langle \mathbf{i} \rangle" />、<InlineMath math="\langle \mathbf{j} \rangle" />、<InlineMath math="\langle \mathbf{k} \rangle" /> の 3 個である（<InlineMath math="\langle -\mathbf{i} \rangle = \langle \mathbf{i} \rangle" /> など）。これに <InlineMath math="\{\mathbf{1}\}" /> と <InlineMath math="Q_8" /> を合わせて 6 個である。<InlineMath math="\{\pm\mathbf{1}\}" /> は中心に含まれるので正規であり、位数 <InlineMath math="4" /> の部分群は指数 <InlineMath math="2" /> なので正規である（Proposition 3.4-2）。</p>
                <p className="mt-2">中心：<InlineMath math="\pm\mathbf{1}" /> は中心に属する。<InlineMath math="\pm\mathbf{i}" /> は <InlineMath math="\mathbf{j}" /> と、<InlineMath math="\pm\mathbf{j}" /> と <InlineMath math="\pm\mathbf{k}" /> は <InlineMath math="\mathbf{i}" /> と可換でないので、<InlineMath math="Z(Q_8) = \{\pm\mathbf{1}\}" /> である。<InlineMath math="Q_8/Z(Q_8)" /> は位数 <InlineMath math="4" /> で、任意の <InlineMath math="g" /> について <InlineMath math="g^2 \in \{\pm\mathbf{1}\}" /> なので <InlineMath math="(gZ)^2 = Z" /> である。位数 <InlineMath math="4" /> の元がないので、Proposition 7.4-1 より <InlineMath math="V_4" /> と同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位数 8 の群の比較</h2>

            <p>
                <InlineMath math="D_4" /> と <InlineMath math="Q_8" /> はどちらも位数 <InlineMath math="8" /> の非可換群ですが、同型ではありません。同型写像は元の位数を保つので、位数ごとの元の個数を比べれば区別できます。
            </p>

            <ContentBox type="example" title={<span>Example 7.4-4 (<InlineMath math="Q_8 \not\cong D_4" />)</span>}>
                <p><InlineMath math="Q_8" /> で位数 <InlineMath math="2" /> の元は <InlineMath math="-\mathbf{1}" /> の 1 個だけである（Example 7.4-3）。一方 <InlineMath math="D_4" /> で位数 <InlineMath math="2" /> の元は <InlineMath math="r^2" /> と鏡映 <InlineMath math="s, rs, r^2s, r^3s" /> の 5 個である（Example 7.3-2）。同型写像は元の位数を保つので（Proposition 5.3-2）、<InlineMath math="Q_8" /> と <InlineMath math="D_4" /> は同型でない。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.4-5 (位数 8 のアーベル群)">
                <p>位数 <InlineMath math="8" /> のアーベル群</p>
                <BlockMath math="\mathbb{Z}/8\mathbb{Z}, \qquad \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}, \qquad (\mathbb{Z}/2\mathbb{Z})^3" />
                <p className="mt-2">は互いに同型でない。元の位数の最大値を比べると、<InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> では <InlineMath math="\overline{1}" /> の位数が <InlineMath math="8" /> である。<InlineMath math="\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> ではすべての元 <InlineMath math="u" /> が <InlineMath math="4u = 0" /> をみたし、<InlineMath math="(\overline{1}, \overline{0})" /> の位数が <InlineMath math="4" /> なので最大値は <InlineMath math="4" /> である。<InlineMath math="(\mathbb{Z}/2\mathbb{Z})^3" /> ではすべての元 <InlineMath math="u" /> が <InlineMath math="2u = 0" /> をみたすので最大値は <InlineMath math="2" /> である。同型写像は位数を保つので、最大値 <InlineMath math="8, 4, 2" /> が異なる三つの群は同型でない。</p>

            </ContentBox>

            <p>
                位数 <InlineMath math="8" /> の群の全体像と、四元数群の由来について述べておきます。
            </p>

            <ContentBox type="remark" title="位数 8 の群と四元数">
                <p>位数 <InlineMath math="8" /> の群は、同型を除いて Example 7.4-5 の 3 個のアーベル群と、非可換な <InlineMath math="D_4" />、<InlineMath math="Q_8" /> の 5 種類であることが知られています（発展的な群論）。<InlineMath math="Q_8" /> の名前は、ハミルトンが 1843 年に発見した四元数 <InlineMath math="a + bi + cj + dk" />（<InlineMath math="i^2 = j^2 = k^2 = ijk = -1" />）に由来し、<InlineMath math="Q_8" /> はその単位 <InlineMath math="\pm 1, \pm i, \pm j, \pm k" /> からなる群です。四元数は 3 次元の回転の計算に使われ、コンピュータグラフィックスや量子力学のスピンの記述にも現れます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「小さな群の例（<InlineMath math="Q_8" />・<InlineMath math="V_4" />）」を学びました。大切な点を次に整理します。続く §7.5 では「行列群」に進みます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クラインの四元群 <InlineMath math="V_4" /> は <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> と同型な群であり、位数 <InlineMath math="4" /> の群は <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> か <InlineMath math="V_4" /> のどちらかと同型である。</li>
                    <li>四元数群 <InlineMath math="Q_8 = \{\pm\mathbf{1}, \pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\}" /> は位数 <InlineMath math="8" /> の非可換群で、部分群 6 個はすべて正規、<InlineMath math="Z(Q_8) = \{\pm\mathbf{1}\}" /> である。</li>
                    <li><InlineMath math="Q_8" /> と <InlineMath math="D_4" /> は位数 <InlineMath math="2" /> の元の個数（1 個と 5 個）で区別され、同型でない。</li>
                    <li>位数 <InlineMath math="8" /> のアーベル群 <InlineMath math="\mathbb{Z}/8\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="(\mathbb{Z}/2\mathbb{Z})^3" /> は元の位数の最大値で区別される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
