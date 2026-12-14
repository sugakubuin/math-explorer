import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_3 } from '../figures/Figures';

export default function DefinitionOfTransversality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面上の2本の曲線が交わるとき、ほんの少し動かしても、交点が残るかどうかは、交わり方によります。直交する2直線の交点は、少し動かしても残りますが、接する2つの曲線の交点は、動かすと消えたり、2点に分かれたりします。前者のような「安定な」交わり方を、微分幾何の言葉で述べたものが、横断性です。本節では、写像と部分多様体の横断性を定義し、横断的な逆像が部分多様体になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像と部分多様体の横断性</h2>

            <p className="leading-relaxed">正則値の逆像（1点の逆像）が部分多様体になるという事実を、1点の代わりに部分多様体の逆像へ一般化します。条件は、「微分の像と、部分多様体の接空間が、合わせて全体の接空間を張る」ことです。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (写像と部分多様体の横断性)">
                <p><InlineMath math="f : M \to N" /> を滑らかな写像、<InlineMath math="W \subset N" /> を部分多様体とする。<InlineMath math="f(p) \in W" /> となるすべての <InlineMath math="p \in M" /> について、次が成り立つとき、<InlineMath math="f" /> は <InlineMath math="W" /> に<b>横断的（transversal）</b>であるといい、<InlineMath math="f \pitchfork W" /> と書く。</p>
                <BlockMath math="df_p(T_pM) + T_{f(p)}W = T_{f(p)}N" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (横断性の例)">
                <p>(1) <InlineMath math="W = \{y\}" /> が1点のとき、<InlineMath math="T_yW = 0" /> なので、<InlineMath math="f \pitchfork \{y\}" /> は、<InlineMath math="f^{-1}(y)" /> の各点で <InlineMath math="df_p" /> が全射であること、すなわち <InlineMath math="y" /> が正則値であることと同値である。</p>
                <p>(2) <InlineMath math="f : \mathbb{R} \to \mathbb{R}^2" />、<InlineMath math="f(t) = (t, t^2)" /> と、<InlineMath math="W = \{y = 0\}" /> を考える。<InlineMath math="f(t) \in W" /> となるのは <InlineMath math="t = 0" /> で、<InlineMath math="df_0(\partial_t) = (1, 0)" /> は <InlineMath math="T W" /> に含まれ、<InlineMath math="df_0(T_0\mathbb{R}) + T W = T W \ne \mathbb{R}^2" /> である。したがって <InlineMath math="f" /> は <InlineMath math="W" /> に横断的でない。一方、<InlineMath math="f_1(t) = (t, t^2 - 1)" /> では、<InlineMath math="t = \pm 1" /> で <InlineMath math="df(\partial_t) = (1, \pm 2)" /> となり、<InlineMath math="(1, \pm 2)" /> と <InlineMath math="(1, 0)" /> は一次独立なので、<InlineMath math="f_1 \pitchfork W" /> である。</p>
                <p>(3) <InlineMath math="f(M) \cap W = \emptyset" /> のときは、横断性の条件を課す点がないので、<InlineMath math="f \pitchfork W" /> が（空虚に）成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">包含写像に対して横断性を考えると、2つの部分多様体の横断性が得られます。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (部分多様体どうしの横断性)">
                <p><InlineMath math="X, Y" /> を <InlineMath math="M" /> の部分多様体とする。包含写像 <InlineMath math="i_X : X \to M" /> が <InlineMath math="Y" /> に横断的であるとき、<InlineMath math="X" /> と <InlineMath math="Y" /> は<b>横断的に交わる</b>といい、<InlineMath math="X \pitchfork Y" /> と書く。これは、すべての <InlineMath math="p \in X \cap Y" /> について、次が成り立つことと同値である。</p>
                <BlockMath math="T_pX + T_pY = T_pM" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (部分多様体の横断性)">
                <p>(1) <InlineMath math="\mathbb{R}^2" /> の <InlineMath math="x" /> 軸と <InlineMath math="y" /> 軸は、原点で <InlineMath math="T X + T Y = \mathbb{R} e_1 + \mathbb{R} e_2 = \mathbb{R}^2" /> なので、横断的に交わる。</p>
                <p>(2) <InlineMath math="\mathbb{R}^3" /> の2つの座標平面 <InlineMath math="\{z = 0\}" /> と <InlineMath math="\{y = 0\}" /> は、交線 <InlineMath math="x" /> 軸上の各点で、接空間の和が <InlineMath math="\mathrm{span}(e_1, e_2) + \mathrm{span}(e_1, e_3) = \mathbb{R}^3" /> なので、横断的に交わる。</p>
                <p>(3) <InlineMath math="\mathbb{R}^3" /> の2つの直線 <InlineMath math="\{y = z = 0\}" /> と <InlineMath math="\{x = z = 0\}" /> は、原点で交わるが、接空間の和は <InlineMath math="\mathrm{span}(e_1, e_2)" /> で <InlineMath math="\mathbb{R}^3" /> に一致しない。したがって横断的でない。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 1.3-2 (3) は、次元の事情で、2直線が <InlineMath math="\mathbb{R}^3" /> の中で「交わらないのが一般的」であるのに、偶然交わっている場合に当たります。この点は §1.3 の後半で、次元の条件としてまとめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">横断的な逆像</h2>

            <p className="leading-relaxed">横断性の最大の利点は、逆像が再び部分多様体になることです。証明には、部分多様体を局所的に、沈め込みの零点集合として表す補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (部分多様体の局所定義関数)">
                <p><InlineMath math="W \subset N" /> を <InlineMath math="n - k" /> 次元の部分多様体とする。任意の <InlineMath math="q \in W" /> に対し、<InlineMath math="q" /> の開近傍 <InlineMath math="V \subset N" /> と、滑らかな沈め込み <InlineMath math="\psi : V \to \mathbb{R}^k" /> で、<InlineMath math="W \cap V = \psi^{-1}(0)" /> となるものがある。このとき、すべての <InlineMath math="y \in W \cap V" /> で <InlineMath math="T_yW = \ker d\psi_y" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分多様体の定義（4-6 多様体論 の Definition 3.3-2）より、<InlineMath math="q" /> のまわりのチャート <InlineMath math="(V, \chi)" /> で、<InlineMath math="\chi(W \cap V) = \chi(V) \cap (\mathbb{R}^{n-k} \times \{0\})" /> となるものがある。<InlineMath math="\chi" /> の後ろ <InlineMath math="k" /> 個の成分を <InlineMath math="\psi : V \to \mathbb{R}^k" /> とする。<InlineMath math="\chi" /> は微分同相なので、<InlineMath math="\psi" /> は沈め込みで、<InlineMath math="W \cap V = \psi^{-1}(0)" /> である。さらに、<InlineMath math="W \cap V" /> 上で <InlineMath math="\psi" /> は定数 <InlineMath math="0" /> なので、<InlineMath math="T_yW \subset \ker d\psi_y" /> で、両者の次元はともに <InlineMath math="n - k" /> なので、等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、横断的な逆像が部分多様体になることを示します。これは正則値定理の一般化であり、以後のすべての構成の基礎になります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (横断的な逆像)">
                <p><InlineMath math="f : M \to N" /> を滑らかな写像、<InlineMath math="W \subset N" /> を余次元 <InlineMath math="k" /> の部分多様体とし、<InlineMath math="f \pitchfork W" /> とする。このとき、<InlineMath math="f^{-1}(W)" /> は、空であるか、<InlineMath math="M" /> の余次元 <InlineMath math="k" /> の部分多様体で、各 <InlineMath math="p \in f^{-1}(W)" /> で、次が成り立つ。</p>
                <BlockMath math="T_p f^{-1}(W) = (df_p)^{-1}\bigl(T_{f(p)}W\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \in f^{-1}(W)" /> とし、Lemma 1.3-1 の <InlineMath math="V, \psi" /> を、<InlineMath math="f(p)" /> のまわりでとる。<InlineMath math="U = f^{-1}(V)" /> は <InlineMath math="p" /> を含む開集合で、<InlineMath math="f^{-1}(W) \cap U = (\psi \circ f|_U)^{-1}(0)" /> である。<InlineMath math="0" /> が <InlineMath math="\psi \circ f|_U : U \to \mathbb{R}^k" /> の正則値であることを示す。</p>
                <p><InlineMath math="p' \in U" /> が <InlineMath math="\psi f(p') = 0" /> を満たすならば、<InlineMath math="f(p') \in W \cap V" /> で、横断性より <InlineMath math="df_{p'}(T_{p'}M) + T_{f(p')}W = T_{f(p')}N" /> である。両辺に <InlineMath math="d\psi_{f(p')}" /> を施す。<InlineMath math="d\psi" /> は沈め込みで、<InlineMath math="d\psi(T_{f(p')}W) = 0" /> なので、<InlineMath math="d\psi(df_{p'}(T_{p'}M)) = d\psi(T_{f(p')}N) = \mathbb{R}^k" /> となり、<InlineMath math="d(\psi \circ f)_{p'}" /> は全射である。したがって <InlineMath math="0" /> は正則値で、正則値定理（4-6 多様体論 の Theorem 3.4-1）より、<InlineMath math="f^{-1}(W) \cap U" /> は <InlineMath math="U" /> の余次元 <InlineMath math="k" /> の部分多様体で、その接空間は <InlineMath math="\ker d(\psi \circ f)_{p'} = (df_{p'})^{-1}(\ker d\psi_{f(p')}) = (df_{p'})^{-1}(T_{f(p')}W)" /> である。</p>
                <p>部分多様体であるという性質は局所的で、<InlineMath math="f^{-1}(W)" /> の各点がこのような <InlineMath math="U" /> で覆われるので、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の特別な場合として、部分多様体どうしの交わりが得られます。交わりの次元は、次元の足し算と引き算だけで決まります。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (横断的な交わり)">
                <p><InlineMath math="X, Y" /> を <InlineMath math="M" /> の部分多様体で、<InlineMath math="X \pitchfork Y" /> とする。このとき <InlineMath math="X \cap Y" /> は、空であるか、<InlineMath math="M" /> の部分多様体で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{codim}\,(X \cap Y) &= \mathrm{codim}\, X + \mathrm{codim}\, Y, \\ T_p(X \cap Y) &= T_pX \cap T_pY \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-1 を、<InlineMath math="f = i_X : X \to M" /> に適用する。<InlineMath math="X \cap Y = i_X^{-1}(Y)" /> は、<InlineMath math="X" /> の余次元 <InlineMath math="\mathrm{codim}\, Y" /> の部分多様体で、接空間は <InlineMath math="(di_X)^{-1}(T_pY) = T_pX \cap T_pY" /> である。したがって <InlineMath math="\dim (X \cap Y) = \dim X - \mathrm{codim}\, Y" /> となり、<InlineMath math="M" /> での余次元は、<InlineMath math="\dim M - \dim X + \mathrm{codim}\, Y = \mathrm{codim}\, X + \mathrm{codim}\, Y" /> である。部分多様体 <InlineMath math="X" /> の部分多様体は、<InlineMath math="M" /> の部分多様体でもある（<InlineMath math="X" /> に適合した <InlineMath math="M" /> のチャートの上で、さらに <InlineMath math="X \cap Y" /> に適合したチャートをとればよい）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例で、定理の内容を具体的に確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (球面と平面の交わり)">
                <p>単位球面 <InlineMath math="S^2 \subset \mathbb{R}^3" /> と、平面 <InlineMath math="P_c = \{z = c\}" /> を考える。<InlineMath math="p = (x, y, c) \in S^2 \cap P_c" /> での接空間は、<InlineMath math="T_pS^2 = p^\perp" />、<InlineMath math="T_pP_c = e_3^\perp" /> である。<InlineMath math="T_pS^2 = T_pP_c" /> となるのは、<InlineMath math="p^\perp = e_3^\perp" />、すなわち <InlineMath math="p = \pm e_3" /> のとき、<InlineMath math="c = \pm 1" /> である。したがって、<InlineMath math="|c| < 1" /> のとき、<InlineMath math="T_pS^2 + T_pP_c = \mathbb{R}^3" /> で横断的に交わり、<InlineMath math="S^2 \cap P_c" /> は、余次元 <InlineMath math="1 + 1 = 2" /> の部分多様体、すなわち円周である。<InlineMath math="|c| > 1" /> のときは空集合で、空虚に横断的である。<InlineMath math="c = \pm 1" /> のときは、交わりが1点で、横断的でない。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>球面と平面の交わり。</>}>
                <Fig1_3_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次元の条件と横断性の性質</h2>

            <p className="leading-relaxed">横断性は、次元についての制約をもたらします。たとえば、<InlineMath math="\mathbb{R}^3" /> の中の2本の曲線は、ふつうは交わらないはずです。この直観を、次の命題が正確に述べます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (次元の条件)">
                <p><InlineMath math="f : M \to N" /> が <InlineMath math="W" /> に横断的で、<InlineMath math="f(M) \cap W \ne \emptyset" /> ならば、<InlineMath math="\dim M \ge \mathrm{codim}\, W" /> である。特に、<InlineMath math="\dim M < \mathrm{codim}\, W" /> のとき、<InlineMath math="f \pitchfork W" /> であることは <InlineMath math="f(M) \cap W = \emptyset" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(p) \in W" /> となる点 <InlineMath math="p" /> をとる。横断性より、<InlineMath math="df_p" /> と商写像 <InlineMath math="T_{f(p)}N \to T_{f(p)}N / T_{f(p)}W" /> の合成は全射である。商空間の次元は <InlineMath math="\mathrm{codim}\, W" /> なので、定義域の次元について <InlineMath math="\dim M \ge \mathrm{codim}\, W" /> である。後半は、前半の対偶と、交わらない場合に空虚に横断的になること（Example 1.3-1 (3)）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な次元の数え上げで、命題の内容を確かめます。</p>

            <ContentBox type="example" title="Example 1.3-4 (一般の位置にある曲線)">
                <p>(1) <InlineMath math="f : \mathbb{R} \to \mathbb{R}^3" />（曲線）と、直線 <InlineMath math="W \subset \mathbb{R}^3" /> について、<InlineMath math="\dim M = 1 < 2 = \mathrm{codim}\, W" /> である。したがって、<InlineMath math="f \pitchfork W" /> となるのは、曲線が直線と交わらないときに限る。Example 1.3-2 (3) のように交わる2直線は、横断的でない。</p>
                <p>(2) <InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^3" />（曲面）と、直線 <InlineMath math="W" /> については、<InlineMath math="\dim M = 2 = \mathrm{codim}\, W" /> なので、横断的な交わりが可能である。実際、<InlineMath math="f(x, y) = (x, y, 0)" /> と <InlineMath math="W = z" /> 軸は、原点で <InlineMath math="df(T) + TW = \mathrm{span}(e_1, e_2) + \mathbb{R} e_3 = \mathbb{R}^3" /> で横断的に交わり、Corollary 1.3-1 より、交わりは余次元 <InlineMath math="1 + 2 = 3" /> の部分多様体、すなわち孤立点である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、横断性が、沈め込みとの合成によって保たれることを示します。これは、以後の議論（たとえば、パラメータ族への応用）で、さまざまな場所で必要になる基本的な性質です。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (沈め込みとの合成)">
                <p><InlineMath math="g : P \to M" /> が沈め込み、<InlineMath math="f : M \to N" /> が <InlineMath math="W" /> に横断的ならば、<InlineMath math="f \circ g" /> も <InlineMath math="W" /> に横断的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(g(p)) \in W" /> となる <InlineMath math="p \in P" /> をとる。<InlineMath math="g" /> が沈め込みなので、<InlineMath math="dg_p(T_pP) = T_{g(p)}M" /> で、<InlineMath math="d(f \circ g)_p(T_pP) = df_{g(p)}(T_{g(p)}M)" /> である。<InlineMath math="f \pitchfork W" /> より、これと <InlineMath math="T_{f(g(p))}W" /> の和は <InlineMath math="T_{f(g(p))}N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">合成の具体例を見ておきます。</p>

            <ContentBox type="example" title="Example 1.3-5 (沈め込みとの合成の例)">
                <p>射影 <InlineMath math="\mathrm{pr}_1 : M \times S \to M" /> は沈め込みである。したがって、<InlineMath math="f : M \to N" /> が <InlineMath math="W" /> に横断的ならば、<InlineMath math="f \circ \mathrm{pr}_1 : M \times S \to N" /> も <InlineMath math="W" /> に横断的で、その逆像は <InlineMath math="f^{-1}(W) \times S" /> である（Theorem 1.3-1）。特に <InlineMath math="W" /> が1点 <InlineMath math="y" /> で <InlineMath math="y" /> が <InlineMath math="f" /> の正則値ならば、逆像 <InlineMath math="f^{-1}(y) \times S" /> は <InlineMath math="M \times S" /> の部分多様体である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで、横断性の意味を、少し広い視点から整理しておきます。</p>

            <ContentBox type="remark" title="横断性と一般の位置">
                <p>横断性は、「一般の位置にある」という日常的な言葉に、数学的な意味を与える概念です。物理や幾何では、「2本の曲線は一般には交わらない」「2つの曲面は一般に曲線で交わる」といった表現を使いますが、これらはすべて、横断性と Corollary 1.3-1 の次元の公式に従っています。さらに、横断的な交わりは、小さな変形で保たれる（安定である）という重要な性質をもちます。次節の横断性定理では、任意の写像を、少し動かして横断的にできることを示します。第4章の交差数は、横断的な交点の符号つきの個数として定義されます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、横断性の基本的な定義と性質がそろいました。本節の内容をまとめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>写像 <InlineMath math="f" /> が部分多様体 <InlineMath math="W" /> に横断的であるとは、<InlineMath math="f^{-1}(W)" /> の各点で <InlineMath math="df(TM) + TW = TN" /> が成り立つことである。<InlineMath math="W" /> が1点のときは正則値の条件に一致する。</li>
                    <li>横断的な逆像 <InlineMath math="f^{-1}(W)" /> は、余次元が <InlineMath math="W" /> と等しい部分多様体になり、接空間は <InlineMath math="df^{-1}(TW)" /> である。</li>
                    <li>横断的な交わり <InlineMath math="X \cap Y" /> の余次元は、<InlineMath math="\mathrm{codim}\, X + \mathrm{codim}\, Y" /> で、接空間は <InlineMath math="T X \cap T Y" /> である。</li>
                    <li>横断的であるとき、<InlineMath math="\dim M \ge \mathrm{codim}\, W" /> である。沈め込みとの合成は、横断性を保つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
