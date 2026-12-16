import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubgroupsAndCriteria() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 1 では群の定義と例を学びました。<InlineMath math="\mathbb{Z}" /> の中の偶数全体のように、群の部分集合がそれ自体で群になっていることがよくあります。本節では、このような部分群を定義し、ある部分集合が部分群かどうかを効率よく判定する方法を導きます。さらに、群の可換性の度合いを測る部分群として、中心と中心化群を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分群の定義</h2>

            <p>
                偶数どうしを足すと偶数になり、偶数の符号を変えても偶数です。つまり偶数全体は、整数の加法をそのまま使って群になっています。この状況を一般化します。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (部分群)">
                <p>群 <InlineMath math="G" /> の部分集合 <InlineMath math="H" /> が、<InlineMath math="G" /> の演算によって群になるとき、<InlineMath math="H" /> を <InlineMath math="G" /> の<b>部分群（subgroup）</b>といい、</p>
                <BlockMath math="H \leq G" />
                <p className="mt-2">と書く。<InlineMath math="\{e\}" /> と <InlineMath math="G" /> 自身はつねに <InlineMath math="G" /> の部分群であり、これらを<b>自明な部分群</b>という。<InlineMath math="H \leq G" /> かつ <InlineMath math="H \neq G" /> のとき、<InlineMath math="H" /> を<b>真部分群（proper subgroup）</b>といい <InlineMath math="H < G" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (部分群の例)">
                <p>(1) 偶数全体 <InlineMath math="2\mathbb{Z}" /> は <InlineMath math="(\mathbb{Z}, +)" /> の部分群である。偶数の和は偶数であり、<InlineMath math="0" /> は偶数、偶数 <InlineMath math="a" /> の逆元 <InlineMath math="-a" /> も偶数である。</p>
                <p className="mt-2">(2) 加法について <InlineMath math="\mathbb{Z} \leq \mathbb{Q} \leq \mathbb{R} \leq \mathbb{C}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="1" /> の <InlineMath math="n" /> 乗根の群 <InlineMath math="\mu_n" />（Example 1.2-3）は <InlineMath math="\mathbb{C}^{\times}" /> の部分群である。</p>
                <p className="mt-2">(4) <InlineMath math="\{e, (1\,2)\}" /> は <InlineMath math="S_3" /> の部分群である。<InlineMath math="(1\,2)(1\,2) = e" /> なので積はこの集合に収まり、<InlineMath math="(1\,2)" /> の逆元は自分自身である。</p>

            </ContentBox>

            <p>
                部分群の単位元や逆元が、もとの群の単位元や逆元と別物になることはあるでしょうか。次の命題は、そのような心配がないことを保証します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (部分群の単位元と逆元)">
                <p><InlineMath math="H \leq G" /> とする。<InlineMath math="H" /> の単位元は <InlineMath math="G" /> の単位元 <InlineMath math="e" /> に一致し、<InlineMath math="h \in H" /> の <InlineMath math="H" /> における逆元は <InlineMath math="G" /> における逆元 <InlineMath math="h^{-1}" /> に一致する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> の単位元を <InlineMath math="e_H" /> とする。<InlineMath math="H" /> の中で <InlineMath math="e_H e_H = e_H" /> であり、<InlineMath math="G" /> の中で <InlineMath math="e_H e = e_H" /> である。よって <InlineMath math="e_H e_H = e_H e" /> であり、<InlineMath math="G" /> における左簡約法則（Proposition 1.4-4）より <InlineMath math="e_H = e" /> である。</p>
                <p className="mt-2"><InlineMath math="h \in H" /> の <InlineMath math="H" /> における逆元を <InlineMath math="h'" /> とすると、<InlineMath math="hh' = h'h = e_H = e" /> である。これは <InlineMath math="h'" /> が <InlineMath math="G" /> における <InlineMath math="h" /> の逆元であることを意味するので、逆元の一意性（Proposition 1.4-2）より <InlineMath math="h' = h^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                部分群の定義では「同じ演算で」という点が重要です。部分集合が別の演算で群になっていても、部分群とは呼びません。
            </p>

            <ContentBox type="remark" title="演算を共有することの意味">
                <p>正の実数全体 <InlineMath math="\mathbb{R}_{>0}" /> は乗法について群であり、集合としては <InlineMath math="\mathbb{R}" /> の部分集合です。しかし <InlineMath math="(\mathbb{R}, +)" /> の部分群ではありません。<InlineMath math="\mathbb{R}" /> の加法で見ると、<InlineMath math="1 \in \mathbb{R}_{>0}" /> の逆元 <InlineMath math="-1" /> が <InlineMath math="\mathbb{R}_{>0}" /> に入らないからです。部分群かどうかは、つねに「どの群の、どの演算についての部分群か」を意識して判断します。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分群の判定法</h2>

            <p>
                部分群であることを定義どおりに確かめるには、群の 3 公理をすべて調べる必要があります。しかし結合律はもとの群から受け継がれるので、実際にはもっと少ない条件で済みます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (部分群の判定法 I)">
                <p>群 <InlineMath math="G" /> の空でない部分集合 <InlineMath math="H" /> について、次の 2 条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="H \leq G" /> である。</p>
                <p className="mt-2">(2) 次の (i)、(ii) が成り立つ。</p>
                <p className="mt-2">(i) <InlineMath math="a, b \in H" /> ならば <InlineMath math="ab \in H" /> である。</p>
                <p className="mt-2">(ii) <InlineMath math="a \in H" /> ならば <InlineMath math="a^{-1} \in H" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="H" /> は <InlineMath math="G" /> の演算で群なので、積は <InlineMath math="H" /> に収まり (i) が成り立つ。<InlineMath math="a \in H" /> の <InlineMath math="H" /> における逆元は Proposition 2.1-1 より <InlineMath math="a^{-1}" /> なので、(ii) が成り立つ。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：(i) より <InlineMath math="G" /> の演算は <InlineMath math="H" /> 上の二項演算である。結合律は <InlineMath math="G" /> で成り立つので <InlineMath math="H" /> でも成り立つ。<InlineMath math="H" /> は空でないので <InlineMath math="a \in H" /> がとれ、(ii) より <InlineMath math="a^{-1} \in H" />、(i) より <InlineMath math="e = aa^{-1} \in H" /> である。<InlineMath math="e" /> は <InlineMath math="H" /> の元に対しても単位元として働く。最後に (ii) より、<InlineMath math="H" /> の各元の逆元は <InlineMath math="H" /> に属する。よって <InlineMath math="H" /> は群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二つの条件 (i)、(ii) は、一つの条件にまとめることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (部分群の判定法 II)">
                <p>群 <InlineMath math="G" /> の空でない部分集合 <InlineMath math="H" /> について、<InlineMath math="H \leq G" /> であるための必要十分条件は、</p>
                <BlockMath math="a, b \in H \implies ab^{-1} \in H" />
                <p className="mt-2">が成り立つことである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="H \leq G" /> なら、Proposition 2.1-2 の (ii) より <InlineMath math="b^{-1} \in H" />、(i) より <InlineMath math="ab^{-1} \in H" /> である。</p>
                <p className="mt-2">十分性：<InlineMath math="H" /> は空でないので <InlineMath math="a \in H" /> がとれる。条件で <InlineMath math="b = a" /> とすると <InlineMath math="e = aa^{-1} \in H" /> である。次に <InlineMath math="b \in H" /> について、条件を <InlineMath math="e, b" /> に使うと <InlineMath math="b^{-1} = eb^{-1} \in H" /> であり、(ii) が成り立つ。最後に <InlineMath math="a, b \in H" /> なら <InlineMath math="b^{-1} \in H" /> なので、条件を <InlineMath math="a, b^{-1}" /> に使うと <InlineMath math="a(b^{-1})^{-1} = ab \in H" /> であり、(i) が成り立つ。Proposition 2.1-2 より <InlineMath math="H \leq G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                有限群の場合には、逆元についての条件すら不要になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-4 (有限部分集合の判定法)">
                <p>群 <InlineMath math="G" /> の空でない有限部分集合 <InlineMath math="H" /> が積で閉じている（<InlineMath math="a, b \in H \Rightarrow ab \in H" />）ならば、<InlineMath math="H \leq G" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.1-2 の (ii) を示せばよい。<InlineMath math="a \in H" /> とする。積で閉じていることから <InlineMath math="a, a^2, a^3, \ldots" /> はすべて <InlineMath math="H" /> に属する。<InlineMath math="H" /> は有限集合なので、<InlineMath math="a^i = a^j" /> となる <InlineMath math="1 \leq i < j" /> がある。両辺に <InlineMath math="a^{-i}" /> を掛けると、指数法則（Proposition 1.4-6）より <InlineMath math="a^{m} = e" />（<InlineMath math="m = j - i \geq 1" />）である。<InlineMath math="m = 1" /> なら <InlineMath math="a = e" /> であり、<InlineMath math="a^{-1} = e = a \in H" /> である。<InlineMath math="m \geq 2" /> なら <InlineMath math="a^{-1} = a^{m-1}" /> であり、<InlineMath math="m - 1 \geq 1" /> なので <InlineMath math="a^{-1} \in H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                判定法を使って、いくつかの部分群を確かめてみます。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (判定法による確認)">
                <p>(1) 整数 <InlineMath math="n" /> について <InlineMath math="n\mathbb{Z} = \{nk \mid k \in \mathbb{Z}\}" /> は <InlineMath math="(\mathbb{Z}, +)" /> の部分群である。<InlineMath math="0 \in n\mathbb{Z}" /> であり、<InlineMath math="a = nk" />、<InlineMath math="b = nl" /> なら、加法的記法で <InlineMath math="ab^{-1}" /> にあたる <InlineMath math="a - b = n(k - l)" /> が <InlineMath math="n\mathbb{Z}" /> に属するので、Proposition 2.1-3 が適用できる。</p>
                <p className="mt-2">(2) 行列式が <InlineMath math="1" /> の <InlineMath math="n" /> 次実正方行列全体</p>
                <BlockMath math="SL_n(\mathbb{R}) = \{A \in M_n(\mathbb{R}) \mid \det A = 1\}" />
                <p className="mt-2">は <InlineMath math="GL_n(\mathbb{R})" /> の部分群であり、<b>特殊線形群（special linear group）</b>と呼ばれる（記号 <InlineMath math="SL(n, \mathbb{R})" /> も使われる）。実際 <InlineMath math="I \in SL_n(\mathbb{R})" /> であり、<InlineMath math="A, B \in SL_n(\mathbb{R})" /> なら</p>
                <BlockMath math="\det(AB^{-1}) = \frac{\det A}{\det B} = 1" />
                <p className="mt-2">なので <InlineMath math="AB^{-1} \in SL_n(\mathbb{R})" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (部分群でない例)">
                <p>(1) <InlineMath math="\mathbb{N} = \{1, 2, 3, \ldots\}" /> は和で閉じているが、<InlineMath math="(\mathbb{Z}, +)" /> の部分群ではない。<InlineMath math="1" /> の逆元 <InlineMath math="-1" /> が <InlineMath math="\mathbb{N}" /> に属さないからである。<InlineMath math="\mathbb{N}" /> は無限集合なので Proposition 2.1-4 は適用できず、この例はその命題で有限性の仮定が必要なことを示している。</p>
                <p className="mt-2">(2) <InlineMath math="\{\overline{0}, \overline{1}\} \subset \mathbb{Z}/4\mathbb{Z}" /> は部分群ではない。<InlineMath math="\overline{1} + \overline{1} = \overline{2}" /> がこの集合に属さないからである。</p>
                <p className="mt-2">(3) 奇数全体は <InlineMath math="(\mathbb{Z}, +)" /> の部分群ではない。<InlineMath math="1 + 1 = 2" /> は奇数でない。また単位元 <InlineMath math="0" /> を含まない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中心と中心化群</h2>

            <p>
                非可換群の中にも、すべての元と可換な元や、特定の元と可換な元が存在することがあります。それらを集めた集合は部分群になり、群の可換性を調べる手がかりになります。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (中心と中心化群)">
                <p>群 <InlineMath math="G" /> について、すべての元と可換な元の全体</p>
                <BlockMath math="Z(G) = \{z \in G \mid zg = gz \ (g \in G)\}" />
                <p className="mt-2">を <InlineMath math="G" /> の<b>中心（center）</b>という。元 <InlineMath math="a \in G" /> について、<InlineMath math="a" /> と可換な元の全体</p>
                <BlockMath math="C_G(a) = \{g \in G \mid ga = ag\}" />
                <p className="mt-2">を <InlineMath math="a" /> の<b>中心化群（centralizer）</b>という。記号 <InlineMath math="Z_G(a)" /> も使われる。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.1-4 (<InlineMath math="S_3" /> の中心と中心化群)</span>}>
                <p>(1) アーベル群 <InlineMath math="G" /> では <InlineMath math="Z(G) = G" /> であり、すべての <InlineMath math="a" /> で <InlineMath math="C_G(a) = G" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="Z(S_3) = \{e\}" /> である。実際、単位元以外の各元について可換でない相手が見つかる。Example 1.2-8 (2) より <InlineMath math="(1\,2)" /> と <InlineMath math="(1\,3)" /> は可換でない。<InlineMath math="(1\,2)(2\,3) = (1\,2\,3)" />、<InlineMath math="(2\,3)(1\,2) = (1\,3\,2)" /> より <InlineMath math="(2\,3)" /> は <InlineMath math="(1\,2)" /> と可換でない。Example 1.4-2 より <InlineMath math="(1\,2)(1\,2\,3) = (2\,3)" /> であり、<InlineMath math="(1\,2\,3)(1\,2) = (1\,3)" />（Example 1.4-3 (2)）なので、<InlineMath math="(1\,2\,3)" /> も <InlineMath math="(1\,2)" /> と可換でない。<InlineMath math="(1\,3\,2)" /> についても、Example 1.4-2 より <InlineMath math="(1\,3\,2)(1\,2) = (2\,3)" />、<InlineMath math="(1\,2)(1\,3\,2) = (1\,3)" /> で可換でない。</p>
                <p className="mt-2">(3) <InlineMath math="C_{S_3}((1\,2)) = \{e, (1\,2)\}" /> である。(2) の計算より、<InlineMath math="(1\,2)" /> と可換な元は <InlineMath math="e" /> と <InlineMath math="(1\,2)" /> だけである。</p>

            </ContentBox>

            <p>
                例では中心も中心化群も部分群になっていました。これは一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-5 (中心と中心化群は部分群)">
                <p>群 <InlineMath math="G" /> について、<InlineMath math="Z(G) \leq G" /> であり、各 <InlineMath math="a \in G" /> について <InlineMath math="C_G(a) \leq G" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_G(a)" /> について示す。<InlineMath math="ea = ae" /> より <InlineMath math="e \in C_G(a)" /> であり、空でない。<InlineMath math="x, y \in C_G(a)" /> とする。<InlineMath math="ya = ay" /> の両辺に左右から <InlineMath math="y^{-1}" /> を掛けると <InlineMath math="y^{-1}(ya)y^{-1} = y^{-1}(ay)y^{-1}" />、すなわち <InlineMath math="ay^{-1} = y^{-1}a" /> である。よって</p>
                <BlockMath math="(xy^{-1})a = x(ay^{-1}) = (xa)y^{-1} = a(xy^{-1})" />
                <p className="mt-2">であり、<InlineMath math="xy^{-1} \in C_G(a)" /> である。Proposition 2.1-3 より <InlineMath math="C_G(a) \leq G" /> である。</p>
                <p className="mt-2"><InlineMath math="Z(G)" /> についても、上の議論を各 <InlineMath math="g \in G" /> について行えば、<InlineMath math="x, y \in Z(G)" /> のとき <InlineMath math="xy^{-1}" /> がすべての <InlineMath math="g" /> と可換になることがわかる。よって <InlineMath math="Z(G) \leq G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                行列の群では、中心を具体的に計算できます。
            </p>

            <ContentBox type="example" title={<span>Example 2.1-5 (<InlineMath math="GL_2(\mathbb{R})" /> の中心)</span>}>
                <p><InlineMath math="Z(GL_2(\mathbb{R}))" /> が <InlineMath math="0" /> でないスカラー行列 <InlineMath math="cI" /> 全体であることを示す。スカラー行列がすべての行列と可換なことは、<InlineMath math="(cI)A = cA = A(cI)" /> からわかる。逆に <InlineMath math="A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in Z(GL_2(\mathbb{R}))" /> とし、<InlineMath math="U = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" />、<InlineMath math="L = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}" /> と可換であることを使う。</p>
                <BlockMath math="AU = \begin{pmatrix} a & a + b \\ c & c + d \end{pmatrix}, \qquad UA = \begin{pmatrix} a + c & b + d \\ c & d \end{pmatrix}" />
                <p className="mt-2">を比べると <InlineMath math="c = 0" /> かつ <InlineMath math="a = d" /> である。同様に</p>
                <BlockMath math="AL = \begin{pmatrix} a + b & b \\ c + d & d \end{pmatrix}, \qquad LA = \begin{pmatrix} a & b \\ a + c & b + d \end{pmatrix}" />
                <p className="mt-2">を比べると <InlineMath math="b = 0" /> である。よって <InlineMath math="A = aI" /> であり、<InlineMath math="A" /> は正則なので <InlineMath math="a \neq 0" /> である。</p>

            </ContentBox>

            <p>
                中心は、群が可換群からどれだけ離れているかを表す一つの目安です。
            </p>

            <ContentBox type="remark" title="中心の大きさと可換性">
                <p><InlineMath math="Z(G) = G" /> となるのは <InlineMath math="G" /> がアーベル群のときに限ります。反対に、<InlineMath math="S_3" /> のように <InlineMath math="Z(G) = \{e\}" /> となる群は、可換性がもっとも乏しい群だといえます。<InlineMath math="GL_2(\mathbb{R})" /> の中心はスカラー倍だけで、行列の積が一般に非可換であることを反映しています。中心は §4.1 で正規部分群の例として、§5.4 で内部自己同型の核として再び登場します。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「部分群の定義と判定法」を学びました。大切な点を次に整理します。続く §2.2 では「巡回群」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群 <InlineMath math="G" /> の部分集合 <InlineMath math="H" /> が <InlineMath math="G" /> の演算で群になるとき <InlineMath math="H \leq G" /> と書き、部分群という。部分群の単位元と逆元は <InlineMath math="G" /> のものと一致する。</li>
                    <li>空でない <InlineMath math="H" /> が部分群であることは、積と逆元で閉じていること、また <InlineMath math="a, b \in H \Rightarrow ab^{-1} \in H" /> と同値である。</li>
                    <li>有限な空でない部分集合は、積で閉じていれば部分群である。</li>
                    <li>中心 <InlineMath math="Z(G)" /> と中心化群 <InlineMath math="C_G(a)" /> は部分群であり、<InlineMath math="Z(S_3) = \{e\}" />、<InlineMath math="Z(GL_2(\mathbb{R}))" /> はスカラー行列全体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
