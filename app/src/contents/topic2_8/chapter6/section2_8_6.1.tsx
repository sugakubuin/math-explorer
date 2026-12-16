import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function FirstIsomorphismTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 5 では、準同型の核が正規部分群であり、正規部分群から商群と自然な射影が作れることを学びました。本節では、この二つを結びつける群論の基本定理、第一同型定理（準同型定理）を証明します。この定理は「準同型の像は、核による商群と同型である」と主張し、商群という抽象的な構成を具体的な群で表す強力な道具になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第一同型定理</h2>

            <p>
                準同型 <InlineMath math="f : G \to G'" /> では、<InlineMath math="a" /> と <InlineMath math="b" /> の値が等しいことと、<InlineMath math="a\,\mathrm{Ker}\, f = b\,\mathrm{Ker}\, f" /> であることが同値でした（Proposition 5.2-1）。つまり <InlineMath math="f" /> の値は、核の剰余類ごとに一つずつ決まっています。このことから次の定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (第一同型定理)">
                <p><InlineMath math="f : G \to G'" /> を準同型とし、<InlineMath math="K = \mathrm{Ker}\, f" /> とおく。このとき</p>
                <BlockMath math="\bar{f} : G/K \to \mathrm{Im}\, f, \qquad \bar{f}(aK) = f(a)" />
                <p className="mt-2">は well-defined な同型写像であり、</p>
                <BlockMath math="G/\mathrm{Ker}\, f \cong \mathrm{Im}\, f" />
                <p className="mt-2">が成り立つ。さらに、自然な射影 <InlineMath math="\pi : G \to G/K" /> と包含写像 <InlineMath math="\iota : \mathrm{Im}\, f \to G'" /> を用いると <InlineMath math="f = \iota \circ \bar{f} \circ \pi" /> である。とくに <InlineMath math="f" /> が全射なら <InlineMath math="G/\mathrm{Ker}\, f \cong G'" /> である。この定理を<b>第一同型定理（first isomorphism theorem）</b>または<b>準同型定理</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-1 より <InlineMath math="K \trianglelefteq G" /> なので、商群 <InlineMath math="G/K" /> が考えられる。</p>
                <p className="mt-2">well-defined と単射性：Proposition 5.2-1 より <InlineMath math="aK = bK \Leftrightarrow f(a) = f(b)" /> である。「<InlineMath math="\Rightarrow" />」は <InlineMath math="\bar{f}" /> が代表の選び方によらず定まることを、「<InlineMath math="\Leftarrow" />」は <InlineMath math="\bar{f}" /> が単射であることを意味する。</p>
                <p className="mt-2">準同型であること：商群の演算の定義より</p>
                <BlockMath math="\begin{aligned} \bar{f}((aK)(bK)) &= \bar{f}(abK) = f(ab) \\ &= f(a)f(b) = \bar{f}(aK)\,\bar{f}(bK) \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">全射であること：<InlineMath math="\mathrm{Im}\, f" /> の元は <InlineMath math="f(a) = \bar{f}(aK)" /> と書ける。</p>
                <p className="mt-2">以上より <InlineMath math="\bar{f}" /> は同型写像である。最後に、<InlineMath math="a \in G" /> について <InlineMath math="(\iota \circ \bar{f} \circ \pi)(a) = \bar{f}(aK) = f(a)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>準同型定理。<InlineMath math="f=\iota\circ\bar{f}\circ\pi" /> であり、<InlineMath math="\bar{f}" /> は同型である。</>}>
                <Fig6_1_1 />
            </Figure>

            <p>
                定理を使うと、商群を「よく知っている群」として同定できます。準同型を一つ見つけ、その核と像を求めればよいのです。
            </p>

            <ContentBox type="example" title="Example 6.1-1 (第一同型定理の応用)">
                <p>(1) <InlineMath math="\det : GL_n(\mathbb{R}) \to \mathbb{R}^{\times}" /> は全射で、核は <InlineMath math="SL_n(\mathbb{R})" /> である（Example 5.1-4）。よって</p>
                <BlockMath math="GL_n(\mathbb{R})/SL_n(\mathbb{R}) \cong \mathbb{R}^{\times}" />
                <p className="mt-2">である。剰余類 <InlineMath math="A\,SL_n(\mathbb{R})" /> は、行列式が <InlineMath math="\det A" /> に等しい行列全体である。</p>
                <p className="mt-2">(2) <InlineMath math="f : \mathbb{R} \to \mathbb{C}^{\times}" />、<InlineMath math="f(x) = e^{2\pi ix}" /> は準同型で、像は単位円 <InlineMath math="S^1" /> 全体、核は <InlineMath math="\{x \mid e^{2\pi ix} = 1\} = \mathbb{Z}" /> である。よって <InlineMath math="\mathbb{R}/\mathbb{Z} \cong S^1" /> であり、Example 4.2-4 で見た「小数部分の足し算」は単位円上の回転の合成と同じ構造をもつ。</p>
                <p className="mt-2">(3) <InlineMath math="z \mapsto |z|" /> は <InlineMath math="\mathbb{C}^{\times}" /> から <InlineMath math="\mathbb{R}^{\times}" /> への準同型で、核は <InlineMath math="S^1" />、像は <InlineMath math="\mathbb{R}_{>0}" /> である（Example 5.1-4）。よって <InlineMath math="\mathbb{C}^{\times}/S^1 \cong \mathbb{R}_{>0}" /> であり、Example 3.1-3 の同心円が半径で区別されることに対応する。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-2 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> の 2 倍写像)</span>}>
                <p><InlineMath math="f : \mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}/6\mathbb{Z}" />、<InlineMath math="f(x) = 2x" /> は準同型である。核は <InlineMath math="2x \equiv 0 \pmod{6}" /> となる <InlineMath math="x" /> 全体で <InlineMath math="\{\overline{0}, \overline{3}\}" />、像は <InlineMath math="\{\overline{0}, \overline{2}, \overline{4}\}" /> である。商群の 3 個の元とその像は</p>
                <BlockMath math="\{\overline{0}, \overline{3}\} \mapsto \overline{0}, \qquad \{\overline{1}, \overline{4}\} \mapsto \overline{2}, \qquad \{\overline{2}, \overline{5}\} \mapsto \overline{4}" />
                <p className="mt-2">であり、<InlineMath math="(\mathbb{Z}/6\mathbb{Z})/\{\overline{0}, \overline{3}\} \cong \{\overline{0}, \overline{2}, \overline{4}\}" /> がたしかに成り立っている。どちらも位数 <InlineMath math="3" /> の群なので <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> と同型である（Corollary 5.3-1）。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準同型定理の応用</h2>

            <p>
                有限群について位数を比べると、準同型の像の大きさについて強い制約が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (像の位数)">
                <p><InlineMath math="G" /> を有限群、<InlineMath math="f : G \to G'" /> を準同型とすると</p>
                <BlockMath math="|G| = |\mathrm{Ker}\, f| \, |\mathrm{Im}\, f|" />
                <p className="mt-2">が成り立つ。とくに <InlineMath math="|\mathrm{Im}\, f|" /> は <InlineMath math="|G|" /> を割り切り、<InlineMath math="G'" /> が有限なら <InlineMath math="|G'|" /> も割り切る。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.1-1 より <InlineMath math="|\mathrm{Im}\, f| = |G/\mathrm{Ker}\, f| = [G : \mathrm{Ker}\, f]" /> であり、ラグランジュの定理（Theorem 3.2-1）より <InlineMath math="|G| = [G : \mathrm{Ker}\, f]\,|\mathrm{Ker}\, f|" /> である。<InlineMath math="\mathrm{Im}\, f \leq G'" /> なので、<InlineMath math="G'" /> が有限なら再びラグランジュの定理より <InlineMath math="|\mathrm{Im}\, f|" /> は <InlineMath math="|G'|" /> を割り切る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この系を使うと、二つの群の間の準同型をすべて求められることがあります。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-3 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> から <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> への準同型)</span>}>
                <p>準同型 <InlineMath math="f : \mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z}" /> をすべて求める。Corollary 6.1-1 より <InlineMath math="|\mathrm{Im}\, f|" /> は <InlineMath math="\gcd(6, 4) = 2" /> の約数である。<InlineMath math="f(\overline{1}) = \overline{k}" /> とおくと <InlineMath math="f(\overline{x}) = x\overline{k}" /> であり、<InlineMath math="\overline{6} = \overline{0}" /> より <InlineMath math="6\overline{k} = \overline{0}" />、すなわち <InlineMath math="4 \mid 6k" /> でなければならないので、<InlineMath math="k" /> は偶数、<InlineMath math="\overline{k} \in \{\overline{0}, \overline{2}\}" /> である。逆に <InlineMath math="k = 0, 2" /> なら <InlineMath math="6k" /> は <InlineMath math="4" /> の倍数なので、<InlineMath math="\overline{x} \mapsto \overline{xk}" /> は代表の選び方によらず定まり、準同型になる。よって準同型は、自明なものと <InlineMath math="\overline{x} \mapsto \overline{2x}" /> の 2 個である。後者の像は <InlineMath math="\{\overline{0}, \overline{2}\}" /> で、位数 <InlineMath math="2" /> である。</p>

            </ContentBox>

            <p>
                §5.4 で予告した、内部自己同型群の構造も決定できます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (内部自己同型群と中心)">
                <p>任意の群 <InlineMath math="G" /> について</p>
                <BlockMath math="\mathrm{Inn}(G) \cong G/Z(G)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.4-2 (2) より、<InlineMath math="g \mapsto \iota_g" /> は <InlineMath math="G" /> から <InlineMath math="\mathrm{Aut}(G)" /> への準同型で、像は <InlineMath math="\mathrm{Inn}(G)" />、核は <InlineMath math="Z(G)" /> である。Theorem 6.1-1 を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な群で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (内部自己同型群の計算)">
                <p>(1) <InlineMath math="Z(S_3) = \{e\}" /> なので <InlineMath math="\mathrm{Inn}(S_3) \cong S_3/\{e\} \cong S_3" /> である（Example 5.4-4 と整合する）。</p>
                <p className="mt-2">(2) アーベル群 <InlineMath math="G" /> では <InlineMath math="Z(G) = G" /> なので <InlineMath math="\mathrm{Inn}(G) \cong G/G" /> は自明な群である。</p>
                <p className="mt-2">(3) Proposition 4.2-3 を言い換えると、<InlineMath math="\mathrm{Inn}(G)" /> が巡回群なら <InlineMath math="G" /> はアーベル群であり、そのとき <InlineMath math="\mathrm{Inn}(G)" /> は自明である。したがって <InlineMath math="\mathrm{Inn}(G)" /> は自明でない巡回群になることはない。</p>

            </ContentBox>

            <p>
                第一同型定理の背後には、次のより一般的な分解の原理があります。核を含む正規部分群で割っても、準同型は商群を経由して書けます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (準同型の分解)">
                <p><InlineMath math="f : G \to G'" /> を準同型、<InlineMath math="N \trianglelefteq G" /> とし、<InlineMath math="N \subset \mathrm{Ker}\, f" /> とする。このとき、<InlineMath math="f = \bar{f} \circ \pi" /> をみたす準同型 <InlineMath math="\bar{f} : G/N \to G'" /> がただ一つ存在する。ここで <InlineMath math="\pi : G \to G/N" /> は自然な射影である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar{f}(aN) = f(a)" /> と定める。<InlineMath math="aN = bN" /> なら <InlineMath math="a^{-1}b \in N \subset \mathrm{Ker}\, f" /> なので <InlineMath math="f(a)^{-1}f(b) = f(a^{-1}b) = e'" />、すなわち <InlineMath math="f(a) = f(b)" /> であり、<InlineMath math="\bar{f}" /> は well-defined である。<InlineMath math="\bar{f}(aN\,bN) = f(ab) = f(a)f(b)" /> より準同型であり、<InlineMath math="\bar{f}(\pi(a)) = f(a)" /> である。</p>
                <p className="mt-2"><InlineMath math="g : G/N \to G'" /> も <InlineMath math="g \circ \pi = f" /> をみたすなら、<InlineMath math="g(aN) = g(\pi(a)) = f(a) = \bar{f}(aN)" /> なので <InlineMath math="g = \bar{f}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、準同型を調べる問題を、より小さな商群からの準同型の問題に帰着できます。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-5 (<InlineMath math="S_3" /> から <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> への準同型)</span>}>
                <p>準同型 <InlineMath math="f : S_3 \to \mathbb{Z}/2\mathbb{Z}" /> を考える。<InlineMath math="(1\,2\,3)" /> の位数は <InlineMath math="3" /> なので、Proposition 5.1-2 (2) と Corollary 3.2-1 より <InlineMath math="\mathrm{ord}(f((1\,2\,3)))" /> は <InlineMath math="3" /> と <InlineMath math="2" /> の公約数、すなわち <InlineMath math="1" /> であり、<InlineMath math="f((1\,2\,3)) = \overline{0}" /> である。よって <InlineMath math="N = \langle (1\,2\,3) \rangle \subset \mathrm{Ker}\, f" /> であり、Proposition 6.1-2 より <InlineMath math="f" /> は位数 <InlineMath math="2" /> の群 <InlineMath math="S_3/N" /> を経由する。<InlineMath math="S_3/N" /> から <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> への準同型は、<InlineMath math="(1\,2)N" /> を <InlineMath math="\overline{0}" /> に写す自明なものと <InlineMath math="\overline{1}" /> に写すものの 2 個である（Example 4.2-3 の演算表と <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> の演算表が一致する）。したがって <InlineMath math="f" /> は自明な準同型か、3-巡回置換と <InlineMath math="e" /> を <InlineMath math="\overline{0}" /> に、互換を <InlineMath math="\overline{1}" /> に写す準同型のどちらかである。後者は §7.1 で学ぶ置換の符号と本質的に同じものである。</p>

            </ContentBox>

            <p>
                第一同型定理の主張は、図式で表すと覚えやすくなります。
            </p>

            <ContentBox type="remark" title="準同型定理を図式で見る">
                <p>Theorem 6.1-1 の分解 <InlineMath math="f = \iota \circ \bar{f} \circ \pi" /> は、</p>
                <BlockMath math="G \xrightarrow{\ \pi\ } G/\mathrm{Ker}\, f \xrightarrow{\ \bar{f}\ } \mathrm{Im}\, f \xrightarrow{\ \iota\ } G'" />
                <p className="mt-2">という三段階の写像の合成として表せます。一段目は「核をつぶす全射」、二段目は「同型」、三段目は「単射な埋め込み」です。どんな準同型も、全射・同型・単射の三つに分解できるわけです。この形の定理は、ベクトル空間の線形写像（次元定理）、環の準同型（環論）など、代数のあらゆる場面で同じ形で現れます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「群の準同型定理（第一同型定理）」を学びました。大切な点を次に整理します。続く §6.2 では「第二同型定理」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第一同型定理：準同型 <InlineMath math="f : G \to G'" /> について <InlineMath math="G/\mathrm{Ker}\, f \cong \mathrm{Im}\, f" /> であり、同型写像は <InlineMath math="a\,\mathrm{Ker}\, f \mapsto f(a)" /> で与えられる。</li>
                    <li><InlineMath math="GL_n(\mathbb{R})/SL_n(\mathbb{R}) \cong \mathbb{R}^{\times}" />、<InlineMath math="\mathbb{R}/\mathbb{Z} \cong S^1" />、<InlineMath math="\mathbb{C}^{\times}/S^1 \cong \mathbb{R}_{>0}" />、<InlineMath math="\mathrm{Inn}(G) \cong G/Z(G)" /> である。</li>
                    <li>有限群では <InlineMath math="|G| = |\mathrm{Ker}\, f|\,|\mathrm{Im}\, f|" /> であり、<InlineMath math="|\mathrm{Im}\, f|" /> は <InlineMath math="|G|" /> と <InlineMath math="|G'|" /> の公約数である。</li>
                    <li><InlineMath math="N \subset \mathrm{Ker}\, f" /> となる正規部分群 <InlineMath math="N" /> について、<InlineMath math="f" /> は <InlineMath math="G/N" /> を経由する準同型にただ一通りに分解する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
