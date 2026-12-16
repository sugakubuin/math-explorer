import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1, Fig4_1_2 } from '../figures/Figures';

export default function GroupActionsAndOrbits() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">正方形の4つの頂点を黒と白で塗り分ける方法は <InlineMath math="2^4 = 16" /> 通りあります。しかし、正方形を回転させて重なる塗り分けを同じとみなすと、種類はずっと少なくなります。たとえば、黒い頂点が1つだけの塗り分けは4通りありますが、回転すればどれも重なるので、1種類です。</p>

            <p className="leading-relaxed">このように「対称性で移り合うものを同じとみなして数える」問題を扱うのが、この章の目標です。回転のような対称性の操作の全体は、合成について「群」と呼ばれる構造をもちます。この節では、群と、群が集合に「作用」することを定義し、同じとみなすものの集まりである軌道について、基本的な定理を証明します。群論の予備知識は仮定しません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群と置換群</h2>

            <p className="leading-relaxed">正方形の回転を2回続けて行うと、また回転になります。何もしない回転があり、どの回転も逆向きに回せば元に戻せます。この性質を抜き出したものが群です。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (群)">
                <p>集合 <InlineMath math="G" /> と、<InlineMath math="G" /> の2元 <InlineMath math="g, h" /> に <InlineMath math="G" /> の元 <InlineMath math="gh" />（<b>積</b>）を対応させる演算が、次の3条件をみたすとき、<InlineMath math="G" /> を <b>群（group）</b>という。</p>
                <p className="mt-2">(1) 結合法則：すべての <InlineMath math="g, h, k \in G" /> に対して、次が成り立つ。</p>
                <BlockMath math="(gh)k = g(hk)" />
                <p>(2) 単位元の存在：すべての <InlineMath math="g \in G" /> に対して次をみたす元 <InlineMath math="e \in G" /> がある。<InlineMath math="e" /> を <b>単位元（identity element）</b>という。</p>
                <BlockMath math="eg = ge = g" />
                <p>(3) 逆元の存在：各 <InlineMath math="g \in G" /> に対して次をみたす元 <InlineMath math="g^{-1} \in G" /> がある。<InlineMath math="g^{-1}" /> を <InlineMath math="g" /> の <b>逆元（inverse）</b>という。</p>
                <BlockMath math="gg^{-1} = g^{-1}g = e" />
                <p><InlineMath math="G" /> の元の個数 <InlineMath math="|G|" /> を、<InlineMath math="G" /> の <b>位数（いすう、order）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (群の例)">
                <p>(1) <InlineMath math="[n]" /> の置換全体は、合成（Definition 1.4-1）を積として群になる。単位元は恒等置換、逆元は逆写像である。これを <b>対称群（symmetric group）</b>といい、<InlineMath math="S_n" /> と書く。位数は <InlineMath math="n!" /> である。</p>
                <p className="mt-2">(2) 正方形をその中心のまわりに <InlineMath math="90^\circ" /> 回す回転を <InlineMath math="r" /> とすると、<InlineMath math="e, r, r^2, r^3" /> の4つの回転は、合成を積として群になる。<InlineMath math="r^4 = e" /> で、<InlineMath math="r" /> の逆元は <InlineMath math="r^3" /> である。これを <InlineMath math="C_4" /> と書く。</p>
                <p className="mt-2">(3) 整数全体 <InlineMath math="\mathbb{Z}" /> は、和 <InlineMath math="a + b" /> を「積」として群になる。単位元は <InlineMath math="0" />、<InlineMath math="a" /> の逆元は <InlineMath math="-a" /> である。この群は無限個の元をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">(1) と (2) では <InlineMath math="gh = hg" /> が成り立つとは限りません。たとえば <InlineMath math="S_3" /> で <InlineMath math="(1\,2)(2\,3) = (1\,2\,3)" /> ですが、<InlineMath math="(2\,3)(1\,2) = (1\,3\,2)" /> です。群の中に、さらに小さな群が含まれていることもよくあります。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (部分群)">
                <p>群 <InlineMath math="G" /> の部分集合 <InlineMath math="H" /> が、次の3条件をみたすとき、<InlineMath math="H" /> を <InlineMath math="G" /> の <b>部分群（subgroup）</b>という。</p>
                <BlockMath math="e \in H, \qquad gh \in H, \qquad g^{-1} \in H" />
                <p>ここで2つ目と3つ目は、すべての <InlineMath math="g, h \in H" /> についての条件である。部分群は、<InlineMath math="G" /> と同じ積で群になる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-2 (正方形の対称性の群 <InlineMath math="D_4" />)</span>}>
                <p>正方形の頂点に反時計回りに <InlineMath math="1, 2, 3, 4" /> と番号をつける。正方形をそれ自身に重ねる動かし方は、4つの回転 <InlineMath math="e, r, r^2, r^3" /> と、4つの裏返し（対称軸についての折り返し）の8個である。対称軸は、2本の対角線（頂点 <InlineMath math="1, 3" /> を通るものと、頂点 <InlineMath math="2, 4" /> を通るもの）と、向かい合う辺の中点を結ぶ2本である。</p>
                <p className="mt-2">この8個は合成について群になり、<b>二面体群（にめんたいぐん、dihedral group）</b>といい <InlineMath math="D_4" /> と書く。<InlineMath math="C_4 = \{e, r, r^2, r^3\}" /> は <InlineMath math="D_4" /> の部分群である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群の作用・軌道・固定部分群</h2>

            <p className="leading-relaxed">回転は正方形を動かすだけでなく、塗り分けた正方形も動かします。群の元がある集合の元を動かし、その動かし方が積とつじつまが合っているとき、群がその集合に作用するといいます。</p>

            <ContentBox type="definition" title="Definition 4.1-3 (群の作用)">
                <p>群 <InlineMath math="G" /> と集合 <InlineMath math="X" /> に対して、<InlineMath math="g \in G" /> と <InlineMath math="x \in X" /> に <InlineMath math="X" /> の元 <InlineMath math="g \cdot x" /> を対応させる写像が、すべての <InlineMath math="g, h \in G" />、<InlineMath math="x \in X" /> について次をみたすとき、これを <InlineMath math="G" /> の <InlineMath math="X" /> への <b>作用（action）</b>という。</p>
                <BlockMath math="e \cdot x = x, \qquad g \cdot (h \cdot x) = (gh) \cdot x" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.1-3 (<InlineMath math="C_4" /> の塗り分けへの作用)</span>}>
                <p>正方形の頂点を黒と白で塗り分ける方法16通りの集合を <InlineMath math="X" /> とする。塗り分けた正方形を <InlineMath math="g \in C_4" /> で回してできる塗り分けを <InlineMath math="g \cdot x" /> とする。何もしなければ変わらず、<InlineMath math="h" /> で回してから <InlineMath math="g" /> で回すことは <InlineMath math="gh" /> で回すことと同じなので、これは作用である。式による正確な定義は §4.4 で与える。</p>
                <p className="mt-2">たとえば、頂点 <InlineMath math="1" /> だけが黒い塗り分けを <InlineMath math="r" /> で回すと、黒い頂点は頂点 <InlineMath math="2" /> の位置に来る。</p>
            </ContentBox>

            <p className="leading-relaxed">作用によって互いに移り合う元を同じとみなすのが、この章の数え方です。そのような元の集まりと、元を動かさない群の元の集まりに名前をつけます。</p>

            <ContentBox type="definition" title="Definition 4.1-4 (軌道と固定部分群)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとする。<InlineMath math="x \in X" /> に対して、次の集合をそれぞれ <InlineMath math="x" /> の <b>軌道（orbit）</b>、<b>固定部分群（stabilizer）</b>という。</p>
                <BlockMath math="\begin{aligned} G \cdot x &= \{g \cdot x : g \in G\}, \\ G_x &= \{g \in G : g \cdot x = x\} \end{aligned}" />
                <p>固定部分群は <b>安定化群</b>とも呼ばれる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 (塗り分けの軌道)">
                <p>Example 4.1-3 の作用を考える。</p>
                <p className="mt-2">(1) 頂点 <InlineMath math="1" /> だけが黒い塗り分けの軌道は、黒い頂点が1つの塗り分け4個からなる。この塗り分けを動かさない回転は <InlineMath math="e" /> だけで、固定部分群は <InlineMath math="\{e\}" /> である。</p>
                <p className="mt-2">(2) 頂点 <InlineMath math="1, 3" /> が黒い塗り分けの軌道は、対角の2頂点が黒い塗り分け2個からなる。固定部分群は <InlineMath math="\{e, r^2\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>Example 4.1-4 の2つの軌道。上段は黒い頂点が1つの軌道（4個）、下段は対角の2頂点が黒い軌道（2個）。矢印は <InlineMath math="r" /> による移り方</>}>
                <Fig4_1_1 />
            </Figure>

            <p className="leading-relaxed">図で、軌道の大きさと固定部分群の大きさを掛けると、どちらも <InlineMath math="4 \cdot 1 = 2 \cdot 2 = 4" /> で、群の位数に一致しています。これが偶然でないことを、この節の最後に示します。その前に、軌道が集合をきれいに分けることと、固定部分群が部分群であることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (軌道による分割)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとき、<InlineMath math="X" /> の各元はいずれかの軌道に属し、相異なる軌道は共通の元をもたない。したがって、<InlineMath math="X" /> は軌道に分割される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e \cdot x = x" /> より、各 <InlineMath math="x" /> は自分の軌道 <InlineMath math="G \cdot x" /> に属する。あとは、2つの軌道 <InlineMath math="G \cdot x" /> と <InlineMath math="G \cdot y" /> が共通の元 <InlineMath math="z" /> をもてば、両者が等しいことを示せばよい。</p>
                <p className="mt-2"><InlineMath math="z = g \cdot x = h \cdot y" /> とする。左から <InlineMath math="g^{-1}" /> を作用させると <InlineMath math="x = g^{-1} \cdot (h \cdot y) = (g^{-1}h) \cdot y" /> である。よって任意の <InlineMath math="k \in G" /> に対して <InlineMath math="k \cdot x = (kg^{-1}h) \cdot y \in G \cdot y" /> となり、<InlineMath math="G \cdot x \subset G \cdot y" /> である。<InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替えると逆の包含も成り立つので、<InlineMath math="G \cdot x = G \cdot y" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">軌道が集合を分割することがわかったので、次は軌道の各元を固定する群の元の集まりを調べます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (固定部分群は部分群)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとき、各 <InlineMath math="x \in X" /> の固定部分群 <InlineMath math="G_x" /> は <InlineMath math="G" /> の部分群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e \cdot x = x" /> より <InlineMath math="e \in G_x" /> である。<InlineMath math="g, h \in G_x" /> なら <InlineMath math="(gh) \cdot x = g \cdot (h \cdot x) = g \cdot x = x" /> なので <InlineMath math="gh \in G_x" /> である。また、次の計算より <InlineMath math="g^{-1} \in G_x" /> である。</p>
                <BlockMath math="g^{-1} \cdot x = g^{-1} \cdot (g \cdot x) = (g^{-1}g) \cdot x = x" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">軌道・固定部分群定理</h2>

            <p className="leading-relaxed">軌道の大きさと固定部分群の大きさの関係が、この節の主定理です。<InlineMath math="x" /> を軌道のある元 <InlineMath math="y" /> に写す群の元が何個あるかを数えると、証明できます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (軌道・固定部分群定理)">
                <p>有限群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとき、各 <InlineMath math="x \in X" /> に対して次が成り立つ。</p>
                <BlockMath math="|G \cdot x|\,|G_x| = |G|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>軌道の元 <InlineMath math="y \in G \cdot x" /> に対して、<InlineMath math="T_y = \{g \in G : g \cdot x = y\}" /> とおく。各 <InlineMath math="g \in G" /> はちょうど1つの <InlineMath math="T_{g \cdot x}" /> に属するので、<InlineMath math="G" /> は <InlineMath math="|G \cdot x|" /> 個の集合 <InlineMath math="T_y" /> に分割される。</p>
                <p className="mt-2">各 <InlineMath math="T_y" /> が <InlineMath math="|G_x|" /> 個の元をもつことを示す。<InlineMath math="y = g_0 \cdot x" /> となる <InlineMath math="g_0" /> を1つとる。<InlineMath math="h \in G_x" /> なら <InlineMath math="(g_0h) \cdot x = g_0 \cdot x = y" /> なので、<InlineMath math="h \mapsto g_0h" /> は <InlineMath math="G_x" /> から <InlineMath math="T_y" /> への写像である。逆に <InlineMath math="g \in T_y" /> なら <InlineMath math="(g_0^{-1}g) \cdot x = g_0^{-1} \cdot y = x" /> なので、<InlineMath math="g \mapsto g_0^{-1}g" /> は <InlineMath math="T_y" /> から <InlineMath math="G_x" /> への写像である。2つは互いに逆写像なので <InlineMath math="|T_y| = |G_x|" /> である。和の法則より <InlineMath math="|G| = |G \cdot x|\,|G_x|" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、群の元を直接すべて数えなくても、群の位数を求める手段になります。立方体の回転の個数を数えてみます。</p>

            <ContentBox type="example" title="Example 4.1-5 (立方体の回転の群)">
                <p>立方体をそれ自身に重ねる回転の全体 <InlineMath math="G" /> は、合成について群になる。<InlineMath math="G" /> は立方体の6つの面に作用する。どの面も回転で上の面に移せるので、上の面の軌道は6面すべてである。上の面を動かさない回転は、上下の面の中心を通る軸のまわりの <InlineMath math="0^\circ, 90^\circ, 180^\circ, 270^\circ" /> の回転の4個である。定理より次を得る。</p>
                <BlockMath math="|G| = 6 \cdot 4 = 24" />
            </ContentBox>

            <Figure label="Figure 4.1-2" caption={<>Example 4.1-5 の立方体。上の面（色つき）を動かさない回転は、上下の面の中心を通る軸（破線）のまわりの4個</>}>
                <Fig4_1_2 />
            </Figure>

            <p className="leading-relaxed">図の軸のまわりの回転のほかにも、立方体の回転には、向かい合う辺の中点を通る軸や、向かい合う頂点を通る軸のまわりの回転があります。それらを全部数え上げても24個になることは、§4.3 で確かめます。</p>

            <ContentBox type="remark" title="ラグランジュの定理との関係">
                <p>軌道・固定部分群定理から、固定部分群の位数 <InlineMath math="|G_x|" /> は群の位数 <InlineMath math="|G|" /> を割り切ることがわかります。実は、有限群のどの部分群 <InlineMath math="H" /> についても、<InlineMath math="|H|" /> は <InlineMath math="|G|" /> を割り切ります。これを <b>ラグランジュの定理</b>といい、群論の最も基本的な定理の1つです。<InlineMath math="H" /> を固定部分群にもつような作用を作れば、この定理から導けます。群論では、作用は群を調べる道具としても使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、群と群の作用を定義し、軌道が集合を分割すること、軌道の大きさと固定部分群の大きさの積が群の位数になることを示しました。次の節では、この定理を使って、軌道の個数を求める公式であるバーンサイドの補題を証明します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群は、結合法則をみたし、単位元と逆元をもつ演算のある集合である</li>
                    <li>群の作用は <InlineMath math="e \cdot x = x" />、<InlineMath math="g \cdot (h \cdot x) = (gh) \cdot x" /> をみたす</li>
                    <li>軌道 <InlineMath math="G \cdot x" /> は集合を分割し、固定部分群 <InlineMath math="G_x" /> は部分群である</li>
                    <li>軌道・固定部分群定理 <InlineMath math="|G \cdot x|\,|G_x| = |G|" /> が成り立つ</li>
                </ul>
            </ContentBox>
        </section>
    );
}
