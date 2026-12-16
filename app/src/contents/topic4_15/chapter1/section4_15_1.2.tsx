import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_1_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">大きな数を素因数に分解するように、表現もより小さな表現に分解して理解したいと考えます。そのためには、表現の中に含まれる小さな表現とは何かを決める必要があります。また、表現どうしを比べるための写像も必要です。この節では、この2つを定め、表現論全体を支えるシューアの補題を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分表現と商表現</h2>

            <p className="leading-relaxed">部分空間をとるだけでは不十分です。群の作用でその部分空間の外に飛び出してしまうと、表現になりません。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (部分表現と既約表現)">
                <p><InlineMath math="V" /> を <InlineMath math="G" /> の表現とする。部分空間 <InlineMath math="W \subset V" /> が、すべての <InlineMath math="g \in G" /> に対して <InlineMath math="gW \subset W" /> を満たすとき、<InlineMath math="W" /> を<b>不変部分空間</b>（invariant subspace）といい、<InlineMath math="W" /> 上に制限した表現を<b>部分表現</b>（subrepresentation）という。このとき商ベクトル空間 <InlineMath math="V / W" /> には</p>
                <BlockMath math="g(v + W) = gv + W" />
                <p className="mt-2">で表現が定まり、これを<b>商表現</b>（quotient representation）という。<InlineMath math="V \neq 0" /> で、不変部分空間が <InlineMath math="0" /> と <InlineMath math="V" /> だけのとき、<InlineMath math="V" /> は<b>既約</b>（irreducible）であるといい、そうでないとき可約であるという。</p>
            </ContentBox>

            <p className="leading-relaxed">商表現の定義が代表元の取り方によらないことは、<InlineMath math="W" /> が不変であることから分かります。<InlineMath math="v - v' \in W" /> ならば <InlineMath math="gv - gv' \in W" /> だからです。</p>

            <ContentBox type="example" title="Example 1.2-1 (置換表現の中の部分表現)">
                <p><InlineMath math="S_3" /> の置換表現 <InlineMath math="\mathbb{C}^3" /> において</p>
                <BlockMath math="\begin{aligned} L &= \mathbb{C}(1, 1, 1), \\ W &= \{ (x, y, z) \mid x + y + z = 0 \} \end{aligned}" />
                <p className="mt-2">は、座標の入れ替えで保たれるので不変部分空間である。<InlineMath math="L" /> は自明表現と同値であり、<InlineMath math="W" /> は 2 次の表現である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="W" /> は、さらに小さな不変部分空間をもつでしょうか。2次の表現の真の不変部分空間は直線なので、すべての元の行列に共通する固有ベクトルがあるかどうかを調べれば分かります。</p>

            <ContentBox type="example" title="Example 1.2-2 (2次の部分表現の既約性)">
                <p><InlineMath math="\omega = e^{2\pi i / 3}" /> とする。巡回置換 <InlineMath math="(1\,2\,3)" /> の <InlineMath math="W" /> における固有ベクトルは、定数倍を除いて</p>
                <BlockMath math="(1, \omega, \omega^2), \quad (1, \omega^2, \omega)" />
                <p className="mt-2">の2つである。互換 <InlineMath math="(1\,2)" /> は最初の2つの座標を入れ替えるので、この2つを定数倍ではなく互いの定数倍に移す。よって共通の固有ベクトルはなく、<InlineMath math="W" /> は既約である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絡作用素とシューアの補題</h2>

            <p className="leading-relaxed">表現を比べるには、ベクトル空間の線形写像のうち、群の作用を尊重するものを使います。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (絡作用素)">
                <p><InlineMath math="V, W" /> を <InlineMath math="G" /> の表現とする。線形写像 <InlineMath math="T : V \to W" /> が、すべての <InlineMath math="g \in G" /> と <InlineMath math="v \in V" /> に対して</p>
                <BlockMath math="T(gv) = g \, T(v)" />
                <p className="mt-2">を満たすとき、<InlineMath math="T" /> を<b>絡作用素</b>（intertwining operator）、<InlineMath math="G" />-準同型、または <InlineMath math="G" />-線形写像という。その全体を <InlineMath math="\mathrm{Hom}_G(V, W)" /> と書き、<InlineMath math="V = W" /> のときは <InlineMath math="\mathrm{End}_G(V)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (座標の和)">
                <p><InlineMath math="S_3" /> の置換表現から自明表現への写像 <InlineMath math="T(x, y, z) = x + y + z" /> は、座標の順序を入れ替えても値が変わらないので絡作用素である。その核は、前の例の <InlineMath math="W" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、絡作用素の核は不変部分空間になります。これは一般に成り立ち、既約性の議論の出発点になります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (核と像)">
                <p><InlineMath math="T \in \mathrm{Hom}_G(V, W)" /> ならば、<InlineMath math="\ker T" /> は <InlineMath math="V" /> の不変部分空間であり、<InlineMath math="\mathrm{Im}\, T" /> は <InlineMath math="W" /> の不変部分空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Tv = 0" /> ならば <InlineMath math="T(gv) = g(Tv) = 0" /> だから <InlineMath math="gv \in \ker T" /> である。また <InlineMath math="g(Tv) = T(gv)" /> だから、<InlineMath math="g" /> は <InlineMath math="\mathrm{Im}\, T" /> の元を <InlineMath math="\mathrm{Im}\, T" /> に移す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">既約な表現には、真の不変部分空間がありません。そのため、既約表現の間の絡作用素は、ほとんど自由がないことになります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (シューアの補題)">
                <p><InlineMath math="V, W" /> を <InlineMath math="G" /> の既約表現とする。</p>
                <p className="mt-2">(1) <InlineMath math="T \in \mathrm{Hom}_G(V, W)" /> は、<InlineMath math="0" /> か同型写像である。</p>
                <p className="mt-2">(2) <InlineMath math="T \in \mathrm{End}_G(V)" /> ならば、ある <InlineMath math="c \in \mathbb{C}" /> が存在して次が成り立つ。</p>
                <BlockMath math="T = c \, \mathrm{id}_V" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="T \neq 0" /> とする。<InlineMath math="\ker T" /> は <InlineMath math="V" /> と異なる不変部分空間だから <InlineMath math="0" /> であり、<InlineMath math="\mathrm{Im}\, T" /> は <InlineMath math="0" /> でない不変部分空間だから <InlineMath math="W" /> である。よって <InlineMath math="T" /> は同型である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{C}" /> は代数閉体だから、<InlineMath math="T" /> は固有値 <InlineMath math="c" /> をもつ。<InlineMath math="T - c \, \mathrm{id}_V" /> は絡作用素で、核が <InlineMath math="0" /> でないから同型ではない。(1) により <InlineMath math="T - c \, \mathrm{id}_V = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(2) の証明では、固有値が存在することを使いました。実数体では固有値がないことがあるので、この結論は成り立ちません。シューアの補題から、可換な群の既約表現は完全に決まります。</p>

            <ContentBox type="corollary" title="Corollary 1.2-1 (可換群の既約表現)">
                <p><InlineMath math="G" /> が可換群ならば、<InlineMath math="G" /> の既約表現はすべて 1 次である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> を既約表現とする。<InlineMath math="G" /> は可換だから、各 <InlineMath math="\rho(g)" /> は <InlineMath math="\rho(h)" /> のすべてと可換であり、絡作用素である。シューアの補題により <InlineMath math="\rho(g)" /> はスカラー倍である。したがってすべての 1 次元部分空間が不変になり、既約性から <InlineMath math="\dim V = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系を使うと、巡回群の既約表現はすぐに列挙できます。生成元の行き先を決めるだけでよいからです。</p>

            <ContentBox type="example" title="Example 1.2-4 (巡回群の既約表現)">
                <p><InlineMath math="C_n = \langle r \rangle" /> の 1 次の表現は、<InlineMath math="\lambda(r)" /> が <InlineMath math="\lambda(r)^n = 1" /> を満たすことで決まる。<InlineMath math="\omega = e^{2\pi i / n}" /> として</p>
                <BlockMath math="\lambda_k(r) = \omega^k \quad (0 \leq k < n)" />
                <p className="mt-2">の <InlineMath math="n" /> 個が、<InlineMath math="C_n" /> の既約表現のすべてである。</p>
            </ContentBox>

            <p className="leading-relaxed">可換群では、既約表現は群の元と同じ個数だけありました。可換でない群では、2次以上の既約表現が現れます。次の節では、一般の表現が既約表現の直和に分解することを示します。</p>

            <ContentBox type="remark" title="実数体上ではスカラーとは限らない">
                <p><InlineMath math="C_4" /> の回転表現を <InlineMath math="\mathbb{R}^2" /> 上で考えると、実数の範囲には不変な直線がないので既約です。しかし、90度の回転そのものが絡作用素であり、これは実数のスカラー倍ではありません。実表現では、自己絡作用素の全体は、実数体、複素数体、四元数体のいずれかに同型な斜体になります。この区別は、有限群の表現論の応用で改めて扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">シューアの補題は、以後のほとんどすべての定理で使います。指標の直交関係、群環の構造、次数の整除性は、どれもこの補題が出発点です。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不変部分空間への制限が部分表現、商空間への作用が商表現である。</li>
                    <li>絡作用素の核と像は、不変部分空間である。</li>
                    <li>既約表現の間の絡作用素は <InlineMath math="0" /> か同型であり、自己絡作用素はスカラー倍である（Theorem 1.2-1）。</li>
                    <li>可換群の既約表現は、すべて1次である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
