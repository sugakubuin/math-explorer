import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function LagrangeTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.1 で、部分群 <InlineMath math="H" /> の左剰余類が群 <InlineMath math="G" /> を同じ大きさのピースに分割することを示しました。ピースの個数を数えれば、ただちに群論でもっとも基本的な定理の一つ、ラグランジュの定理が得られます。本節ではこの定理を証明し、元の位数や部分群の積の大きさへの帰結を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数とラグランジュの定理</h2>

            <p>
                分割のピースの個数に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (指数)">
                <p><InlineMath math="H \leq G" /> について、<InlineMath math="H" /> の左剰余類全体の集合 <InlineMath math="G/H" /> の濃度を、<InlineMath math="H" /> の <InlineMath math="G" /> における<b>指数（index）</b>といい、<InlineMath math="[G : H]" /> と書く。記号 <InlineMath math="|G : H|" /> も使われる。Proposition 3.1-3 より、これは右剰余類の個数とも等しい。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (指数の計算)">
                <p>(1) 正の整数 <InlineMath math="n" /> について、<InlineMath math="n\mathbb{Z}" /> の剰余類は <InlineMath math="0 + n\mathbb{Z}, 1 + n\mathbb{Z}, \ldots, (n - 1) + n\mathbb{Z}" /> の <InlineMath math="n" /> 個なので、<InlineMath math="[\mathbb{Z} : n\mathbb{Z}] = n" /> である。</p>
                <p className="mt-2">(2) Example 3.1-2 より <InlineMath math="[S_3 : \langle (1\,2) \rangle] = 3" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="[\mathbb{R} : \mathbb{Z}]" /> は無限である。<InlineMath math="0 \leq x < y < 1" /> なら <InlineMath math="0 < y - x < 1" /> なので <InlineMath math="y - x \notin \mathbb{Z}" />、すなわち <InlineMath math="x + \mathbb{Z} \neq y + \mathbb{Z}" /> であり、<InlineMath math="[0, 1)" /> の点の数だけ異なる剰余類がある。</p>

            </ContentBox>

            <p>
                有限群では、各剰余類の大きさが <InlineMath math="|H|" /> で、剰余類が <InlineMath math="G" /> を分割するので、次の定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (ラグランジュの定理)">
                <p><InlineMath math="G" /> を有限群、<InlineMath math="H" /> をその部分群とすると</p>
                <BlockMath math="|G| = [G : H] \, |H|" />
                <p className="mt-2">が成り立つ。とくに <InlineMath math="|H|" /> は <InlineMath math="|G|" /> を割り切る。この定理を<b>ラグランジュの定理（Lagrange's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> は有限なので、左剰余類は有限個であり、<InlineMath math="k = [G : H]" /> 個の相異なる左剰余類を <InlineMath math="a_1H, \ldots, a_kH" /> とする。Corollary 3.1-1 より、これらは <InlineMath math="G" /> の分割をなすので</p>
                <BlockMath math="|G| = |a_1H| + |a_2H| + \cdots + |a_kH|" />
                <p className="mt-2">である。Proposition 3.1-2 より各 <InlineMath math="|a_iH|" /> は <InlineMath math="|H|" /> に等しいので、<InlineMath math="|G| = k|H| = [G : H]\,|H|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>ラグランジュの定理。<InlineMath math="G" /> は、大きさ <InlineMath math="|H|" /> の左剰余類 <InlineMath math="a_1H, \ldots, a_kH" />（<InlineMath math="k = [G:H]" />）に分かれる。</>}>
                <Fig3_2_1 />
            </Figure>

            <p>
                この定理により、部分群の候補を位数だけで大きく絞り込めます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (部分群の位数の制限)">
                <p>(1) <InlineMath math="|S_3| = 6" /> なので、<InlineMath math="S_3" /> の部分群の位数は <InlineMath math="1, 2, 3, 6" /> のいずれかである。Example 2.4-5 で求めた 6 個の部分群の位数は、実際に <InlineMath math="1, 2, 2, 2, 3, 6" /> である。<InlineMath math="S_3" /> に位数 <InlineMath math="4" /> や <InlineMath math="5" /> の部分群がないことは、部分群を調べなくても定理から直接わかる。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群の位数は <InlineMath math="12" /> の約数に限る。これは Theorem 2.3-2 とも整合する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">元の位数への帰結</h2>

            <p>
                元 <InlineMath math="a" /> が生成する部分群 <InlineMath math="\langle a \rangle" /> の位数は <InlineMath math="\mathrm{ord}(a)" /> でした。そこにラグランジュの定理を適用すると、元の位数について次の結論が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (元の位数は群の位数の約数)">
                <p><InlineMath math="G" /> を有限群とする。各 <InlineMath math="a \in G" /> について、<InlineMath math="\mathrm{ord}(a)" /> は <InlineMath math="|G|" /> を割り切り、</p>
                <BlockMath math="a^{|G|} = e" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> が有限なので <InlineMath math="\langle a \rangle" /> も有限であり、Proposition 2.3-1 より <InlineMath math="|\langle a \rangle| = \mathrm{ord}(a)" /> である。ラグランジュの定理（Theorem 3.2-1）を <InlineMath math="\langle a \rangle \leq G" /> に適用すると <InlineMath math="\mathrm{ord}(a) \mid |G|" /> である。再び Proposition 2.3-1 より <InlineMath math="a^{|G|} = e" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                群の位数がわかっていれば、各元の位数の候補が決まります。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (元の位数の候補)">
                <p>(1) 位数 <InlineMath math="35" /> の群 <InlineMath math="G" /> の元の位数は、<InlineMath math="35 = 5 \times 7" /> の約数 <InlineMath math="1, 5, 7, 35" /> のいずれかである。位数 <InlineMath math="1" /> の元は <InlineMath math="e" /> だけなので、<InlineMath math="e" /> 以外の元の位数は <InlineMath math="5, 7, 35" /> のいずれかである。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times}" /> は位数 <InlineMath math="4" /> の群なので、すべての元が <InlineMath math="a^4 = \overline{1}" /> をみたす。実際には Example 1.2-5 より <InlineMath math="a^2 = \overline{1}" /> がすでに成り立っており、元の位数は <InlineMath math="4" /> の約数 <InlineMath math="1, 2" /> に収まっている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分群の積の大きさ</h2>

            <p>
                二つの部分群 <InlineMath math="H, K" /> から作った集合 <InlineMath math="HK = \{hk \mid h \in H, k \in K\}" /> は、一般には部分群になりません。しかしその元の個数は、剰余類を数えることで正確に求められます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (部分群の積の元の個数)">
                <p><InlineMath math="G" /> を有限群、<InlineMath math="H, K" /> をその部分群とすると、<InlineMath math="HK = \{hk \mid h \in H, k \in K\}" /> について</p>
                <BlockMath math="|HK| = \frac{|H||K|}{|H \cap K|}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle HK = \bigcup_{h \in H} hK" /> であり、各 <InlineMath math="hK" /> は <InlineMath math="K" /> の左剰余類なので、Corollary 3.1-1 より相異なるものどうしは交わらず、Proposition 3.1-2 より各々 <InlineMath math="|K|" /> 個の元をもつ。よって、<InlineMath math="h \in H" /> にわたって相異なる <InlineMath math="hK" /> の個数を <InlineMath math="m" /> とすると <InlineMath math="|HK| = m|K|" /> である。</p>
                <p className="mt-2"><InlineMath math="h, h' \in H" /> について、Corollary 3.1-1 より <InlineMath math="hK = h'K \Leftrightarrow h^{-1}h' \in K" /> である。<InlineMath math="h^{-1}h'" /> は <InlineMath math="H" /> に属するので、これは <InlineMath math="h^{-1}h' \in H \cap K" />、すなわち <InlineMath math="H" /> の部分群 <InlineMath math="H \cap K" /> による左剰余類として <InlineMath math="h(H \cap K) = h'(H \cap K)" /> であることと同値である。したがって <InlineMath math="m = [H : H \cap K]" /> であり、ラグランジュの定理より <InlineMath math="m = |H|/|H \cap K|" /> である。以上より <InlineMath math="|HK| = |H||K|/|H \cap K|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式とラグランジュの定理を組み合わせると、<InlineMath math="HK" /> が部分群でないことを数だけで判定できる場合があります。
            </p>

            <ContentBox type="example" title={<span>Example 3.2-4 (<InlineMath math="HK" /> が部分群にならない例)</span>}>
                <p><InlineMath math="S_3" /> で <InlineMath math="H = \langle (1\,2) \rangle" />、<InlineMath math="K = \langle (1\,3) \rangle" /> とする。<InlineMath math="H \cap K = \{e\}" /> なので、Proposition 3.2-1 より <InlineMath math="|HK| = 2 \cdot 2 / 1 = 4" /> である。実際</p>
                <BlockMath math="\begin{aligned} HK &= \{e, (1\,3), (1\,2), (1\,2)(1\,3)\} \\ &= \{e, (1\,3), (1\,2), (1\,3\,2)\} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="4" /> は <InlineMath math="6" /> の約数でないので、ラグランジュの定理より <InlineMath math="HK" /> は <InlineMath math="S_3" /> の部分群ではない。</p>

            </ContentBox>

            <p>
                ラグランジュの定理は「部分群の位数は群の位数の約数」と主張しますが、その逆は成り立つでしょうか。
            </p>

            <ContentBox type="remark" title="ラグランジュの定理の逆">
                <p><InlineMath math="|G|" /> の約数 <InlineMath math="d" /> が与えられたとき、位数 <InlineMath math="d" /> の部分群がいつも存在するとは限りません。巡回群では存在しますが（Theorem 2.3-2）、位数 <InlineMath math="12" /> の交代群 <InlineMath math="A_4" /> は位数 <InlineMath math="6" /> の部分群をもたないことが §7.2 で示されます。一方、<InlineMath math="d" /> が素数のとき（コーシーの定理）や素数の累乗で特別な条件をみたすとき（シローの定理）には部分群の存在が保証され、これらはより進んだ群論で扱います。なお、ラグランジュ自身は 1771 年に方程式の解の置換を研究する中でこの定理の原型を得ており、群の概念が整備されたのはその後のことです。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ラグランジュの定理」の内容を、次にまとめます。続く §3.3 では「ラグランジュの定理の応用」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分群 <InlineMath math="H" /> の左剰余類の個数を指数 <InlineMath math="[G : H]" /> という。</li>
                    <li>ラグランジュの定理：有限群 <InlineMath math="G" /> の部分群 <InlineMath math="H" /> について <InlineMath math="|G| = [G : H]\,|H|" /> であり、<InlineMath math="|H|" /> は <InlineMath math="|G|" /> の約数である。</li>
                    <li>有限群の元の位数は群の位数の約数であり、<InlineMath math="a^{|G|} = e" /> が成り立つ。</li>
                    <li>有限群の部分群 <InlineMath math="H, K" /> について <InlineMath math="|HK| = |H||K|/|H \cap K|" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
