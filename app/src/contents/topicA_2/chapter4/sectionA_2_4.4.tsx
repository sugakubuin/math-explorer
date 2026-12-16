import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function PolyaEnumerationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">バーンサイドの補題は、塗り分けの種類の総数を与えます。しかし、「黒い頂点がちょうど2個の塗り分けは何種類か」のように、色の使い方ごとの内訳を知りたいことがよくあります。これを1つずつ別に数えるのは面倒です。</p>

            <p className="leading-relaxed">ポリアの計数定理は、内訳をすべてまとめた多項式を、巡回指標への代入だけで与えます。この節では、まず塗り分けへの群の作用を式で定義し直し、各塗り分けに色の使い方を記録する「重み」をつけます。そして、重みつきのバーンサイドの補題を経由して、ポリアの計数定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">着色と重み</h2>

            <p className="leading-relaxed">頂点に色を塗ることは、頂点の集合から色の集合への写像を決めることです。この写像を群の元で「動かす」には、元の位置の色を新しい位置に運べばよいのです。<InlineMath math="g" /> で動かした後の位置 <InlineMath math="x" /> には、動かす前に <InlineMath math="g^{-1} \cdot x" /> にあった色が来ます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (着色、着色への作用、重み)">
                <p>群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとし、<InlineMath math="C" /> を有限集合（色の集合）とする。写像 <InlineMath math="f \colon X \to C" /> を <InlineMath math="X" /> の <b>着色（coloring）</b>といい、着色全体の集合を <InlineMath math="C^X" /> と書く。<InlineMath math="g \in G" /> と着色 <InlineMath math="f" /> に対して、着色 <InlineMath math="g \cdot f" /> を次で定める。</p>
                <BlockMath math="(g \cdot f)(x) = f(g^{-1} \cdot x) \qquad (x \in X)" />
                <p className="mt-2">各色 <InlineMath math="c \in C" /> に変数 <InlineMath math="y_c" /> を対応させ、着色 <InlineMath math="f" /> の <b>重み（weight）</b>を次の単項式で定める。</p>
                <BlockMath math="W(f) = \prod_{x \in X}y_{f(x)}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (正方形の頂点の着色の重み)">
                <p>正方形の頂点 <InlineMath math="X = \{1, 2, 3, 4\}" /> を、色 <InlineMath math="C = \{\text{黒}, \text{白}\}" /> で着色する。黒に変数 <InlineMath math="b" />、白に変数 <InlineMath math="w" /> を対応させる。頂点 <InlineMath math="1, 2" /> が黒、頂点 <InlineMath math="3, 4" /> が白の着色 <InlineMath math="f" /> の重みは <InlineMath math="W(f) = b^2w^2" /> である。重みは、黒と白をそれぞれ何個使ったかを記録している。</p>
                <p className="mt-2">この <InlineMath math="f" /> を <InlineMath math="r" /> で回した <InlineMath math="r \cdot f" /> では、頂点 <InlineMath math="2" /> の色は <InlineMath math="f(r^{-1} \cdot 2) = f(1)" /> で黒、頂点 <InlineMath math="3" /> の色は <InlineMath math="f(2)" /> で黒になる。黒い頂点が <InlineMath math="1, 2" /> から <InlineMath math="2, 3" /> に回っており、重みは変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">定義で <InlineMath math="g" /> ではなく <InlineMath math="g^{-1}" /> を使ったのは、作用の条件 <InlineMath math="g \cdot (h \cdot f) = (gh) \cdot f" /> を成り立たせるためです。そのことを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (着色への作用)">
                <p>Definition 4.4-1 の <InlineMath math="(g, f) \mapsto g \cdot f" /> は、<InlineMath math="G" /> の <InlineMath math="C^X" /> への作用である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e^{-1} = e" /> より <InlineMath math="(e \cdot f)(x) = f(x)" /> である。次に、<InlineMath math="(gh)(h^{-1}g^{-1}) = e" /> より <InlineMath math="(gh)^{-1} = h^{-1}g^{-1}" /> である。よって、すべての <InlineMath math="x \in X" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} (g \cdot (h \cdot f))(x) &= (h \cdot f)(g^{-1} \cdot x) \\ &= f(h^{-1} \cdot (g^{-1} \cdot x)) \\ &= f((gh)^{-1} \cdot x) \\ &= ((gh) \cdot f)(x) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">バーンサイドの補題を使うには、各 <InlineMath math="g" /> で動かない着色を数える必要があります。動かない着色は、<InlineMath math="g" /> のサイクルの形で完全に決まります。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (固定される着色)">
                <p>着色 <InlineMath math="f" /> が <InlineMath math="g \cdot f = f" /> をみたすための必要十分条件は、<InlineMath math="f" /> が <InlineMath math="g" /> の定める置換の各サイクル上で一定であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \cdot f = f" /> は、すべての <InlineMath math="x" /> で <InlineMath math="f(g^{-1} \cdot x) = f(x)" /> となることである。<InlineMath math="x" /> を <InlineMath math="g \cdot x" /> に置き換えると、これはすべての <InlineMath math="x" /> で <InlineMath math="f(x) = f(g \cdot x)" /> となることと同値である。</p>
                <p className="mt-2">この条件が成り立てば、<InlineMath math="x" /> を含むサイクル <InlineMath math="x, g \cdot x, g^2 \cdot x, \ldots" /> に沿って <InlineMath math="f" /> の値は等しいので、<InlineMath math="f" /> は各サイクル上で一定である。逆に、各サイクル上で一定なら、<InlineMath math="x" /> と <InlineMath math="g \cdot x" /> は同じサイクルに属するので <InlineMath math="f(x) = f(g \cdot x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">着色の重みは、群の作用で変わりません。<InlineMath math="W(g \cdot f)" /> は <InlineMath math="y_{f(g^{-1} \cdot x)}" /> の積ですが、<InlineMath math="x" /> が <InlineMath math="X" /> 全体を動くとき <InlineMath math="g^{-1} \cdot x" /> も <InlineMath math="X" /> 全体をちょうど1回ずつ動くからです。そこで、軌道 <InlineMath math="O" /> の重み <InlineMath math="W(O)" /> を、<InlineMath math="O" /> に属するどの着色の重みとしても定められます。</p>

            <ContentBox type="lemma" title="Lemma 4.4-2 (重みつきのバーンサイドの補題)">
                <p>着色全体の軌道の集合を <InlineMath math="C^X/G" /> とし、<InlineMath math="g" /> で動かない着色の集合を <InlineMath math="(C^X)^g" /> とすると、次が成り立つ。</p>
                <BlockMath math="\sum_{O \in C^X/G}W(O) = \frac{1}{|G|}\sum_{g \in G}\,\sum_{f \in (C^X)^g}W(f)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 4.2-1 の証明と同じく、<InlineMath math="g \cdot f = f" /> となる組 <InlineMath math="(g, f)" /> を、それぞれ重み <InlineMath math="W(f)" /> をつけて2通りに足す。右辺の和は <InlineMath math="\displaystyle\frac{1}{|G|}\sum_{f}|G_f|\,W(f)" /> に等しい。Theorem 4.1-1 より <InlineMath math="|G_f| = |G|/|G \cdot f|" /> なので、これは次に等しい。</p>
                <BlockMath math="\sum_{f \in C^X}\frac{W(f)}{|G \cdot f|} = \sum_{O \in C^X/G}\,\sum_{f \in O}\frac{W(O)}{|O|} = \sum_{O}W(O)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポリアの計数定理</h2>

            <p className="leading-relaxed">あとは、各 <InlineMath math="g" /> で動かない着色の重みの和を計算すれば完成です。Lemma 4.4-1 より、動かない着色はサイクルごとに色を1つ選ぶことで得られます。長さ <InlineMath math="k" /> のサイクルを色 <InlineMath math="c" /> で塗ると、重みに <InlineMath math="y_c^k" /> が掛かります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ポリアの計数定理)">
                <p>有限群 <InlineMath math="G" /> が <InlineMath math="m" /> 個の元からなる集合 <InlineMath math="X" /> に作用し、色の集合を <InlineMath math="C" /> とする。<InlineMath math="k \ge 1" /> に対して、次の <InlineMath math="p_k" /> を考える。</p>
                <BlockMath math="p_k = \sum_{c \in C}y_c^{\,k}" />
                <p>このとき、着色の軌道の重みの和（<b>在庫（ざいこ、inventory）</b>と呼ぶ）は、次のように巡回指標に代入して得られる。</p>
                <BlockMath math="\sum_{O \in C^X/G}W(O) = Z(G; p_1, p_2, \ldots, p_m)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \in G" /> の定める置換のサイクルを <InlineMath math="\gamma_1, \ldots, \gamma_s" /> とし、長さを <InlineMath math="\ell_1, \ldots, \ell_s" /> とする。Lemma 4.4-1 より、<InlineMath math="g" /> で動かない着色は、各サイクル <InlineMath math="\gamma_i" /> の色 <InlineMath math="a_i \in C" /> を独立に選んで得られ、その重みは <InlineMath math="y_{a_1}^{\ell_1}\cdots y_{a_s}^{\ell_s}" /> である。積を展開すると、すべての選び方にわたる和は次のようになる。</p>
                <BlockMath math="\sum_{f \in (C^X)^g}W(f) = \prod_{i=1}^{s}\Bigl(\sum_{c \in C}y_c^{\,\ell_i}\Bigr) = \prod_{i=1}^{s}p_{\ell_i}" />
                <p>長さ <InlineMath math="k" /> のサイクルは <InlineMath math="c_k(g)" /> 個あるので、右辺は <InlineMath math="p_1^{c_1(g)}\cdots p_m^{c_m(g)}" /> である。これを Lemma 4.4-2 に代入すれば、巡回指標の定義から主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">重みをすべて <InlineMath math="1" /> にすれば、在庫は軌道の個数そのものになります。これは、バーンサイドの補題を巡回指標で言い直したものです。</p>

            <ContentBox type="corollary" title={<span>Corollary 4.4-1 (<InlineMath math="k" /> 色の着色の種類)</span>}>
                <p><InlineMath math="|C| = k" /> のとき、着色の軌道の個数は次のとおりである。</p>
                <BlockMath math="|C^X/G| = Z(G; k, k, \ldots, k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.4-1 で、すべての <InlineMath math="y_c" /> に <InlineMath math="1" /> を代入する。左辺の各 <InlineMath math="W(O)" /> は <InlineMath math="1" /> になるので、左辺は軌道の個数になる。右辺では各 <InlineMath math="p_k" /> が <InlineMath math="k" /> 個の <InlineMath math="1" /> の和、つまり <InlineMath math="|C| = k" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ポリアの計数定理を、正方形の頂点の2色の着色に当てはめ、色の使い方の内訳まで求めます。</p>

            <ContentBox type="example" title="Example 4.4-2 (正方形の頂点の2色の着色の在庫)">
                <p>Example 4.3-2 の <InlineMath math="Z(C_4)" /> に、<InlineMath math="p_k = b^k + w^k" /> を代入する。</p>
                <BlockMath math="\frac{1}{4}\bigl((b + w)^4 + 2(b^4 + w^4) + (b^2 + w^2)^2\bigr)" />
                <p>展開して整理すると、在庫は次のとおりである。</p>
                <BlockMath math="b^4 + b^3w + 2b^2w^2 + bw^3 + w^4" />
                <p>たとえば <InlineMath math="b^2w^2" /> の係数 <InlineMath math="2" /> は、黒2個・白2個の塗り分けが回転で2種類（隣り合う黒と対角の黒）あることを表す。係数の和は <InlineMath math="6" /> で、Example 4.2-2 と一致する。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>Example 4.4-2 の在庫の各項と、対応する塗り分けの代表。<InlineMath math="b^2w^2" /> の係数2は、下の段の2種類に対応する</>}>
                <Fig4_4_1 />
            </Figure>

            <p className="leading-relaxed">図のように、在庫の各項の係数は、その色の使い方での種類の数です。総数だけを求めるバーンサイドの補題に比べて、一度にずっと多くの情報が得られます。</p>

            <ContentBox type="remark" title="レッドフィールドとポリア">
                <p>この定理は、ポリアが1937年の論文で、化学の異性体などの数え上げに応用して広めたことから、ポリアの名で呼ばれます。しかし、実質的に同じ結果は、レッドフィールドが1927年に発表していました。この論文はあまり注目されず、再発見されたのは1960年代になってからです。そのため、「レッドフィールド＝ポリアの定理」と呼ばれることもあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、着色への群の作用と重みを定義し、重みつきのバーンサイドの補題を経由して、ポリアの計数定理を証明しました。色の使い方の内訳をすべて記録した在庫が、巡回指標への代入で得られます。次の節では、この定理をネックレス、盤や立方体の塗り分け、化学の異性体に応用します。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>着色への作用は <InlineMath math="(g \cdot f)(x) = f(g^{-1} \cdot x)" /> で定め、重みは色の使い方を記録する</li>
                    <li><InlineMath math="g" /> で動かない着色は、<InlineMath math="g" /> の各サイクル上で一定な着色である</li>
                    <li>ポリアの計数定理：在庫は <InlineMath math="Z(G; p_1, p_2, \ldots)" />、<InlineMath math="\displaystyle p_k = \sum_c y_c^k" /> である</li>
                    <li><InlineMath math="k" /> 色の着色の種類は <InlineMath math="Z(G; k, \ldots, k)" /> である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
