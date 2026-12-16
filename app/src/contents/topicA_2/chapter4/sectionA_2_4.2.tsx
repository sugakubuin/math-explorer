import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function BurnsideLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の言葉では、「回転で重なる塗り分けを同じとみなしたときの種類の数」は、群の作用の軌道の個数です。軌道を1つずつ書き出せば数えられますが、塗り分けの数が多くなると、漏れや重複なく書き出すのは困難です。</p>

            <p className="leading-relaxed">バーンサイドの補題は、軌道の個数を、群の各元が動かさない元の個数の平均として与えます。群の元の個数は、ふつう数える対象よりずっと少ないので、この公式は強力です。証明の要は、ある条件をみたす組を2通りに数える「二重計数」と、前の節の軌道・固定部分群定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固定点と二重計数</h2>

            <p className="leading-relaxed">固定部分群は「元 <InlineMath math="x" /> を固定する群の元」の集まりでした。これとは逆向きに、「群の元 <InlineMath math="g" /> が固定する元」の集まりを考えます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (固定点の集合)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとする。<InlineMath math="g \in G" /> に対して、<InlineMath math="g" /> で動かない元の集合を次のように書き、その元を <InlineMath math="g" /> の <b>固定点（fixed point）</b>という。</p>
                <BlockMath math="X^g = \{x \in X : g \cdot x = x\}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-1 (<InlineMath math="C_4" /> の各元の固定点)</span>}>
                <p>正方形の頂点の2色の塗り分け16通りに、<InlineMath math="C_4" /> が回転で作用している（Example 4.1-3）。</p>
                <p className="mt-2">(1) <InlineMath math="e" /> はすべてを固定するので <InlineMath math="|X^e| = 16" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="90^\circ" /> 回しても変わらない塗り分けは、隣どうしの頂点が同じ色のもの、つまり4頂点が同じ色のものである。<InlineMath math="|X^r| = |X^{r^3}| = 2" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="180^\circ" /> 回しても変わらない塗り分けは、頂点 <InlineMath math="1, 3" /> が同じ色で、頂点 <InlineMath math="2, 4" /> も同じ色のものである。<InlineMath math="|X^{r^2}| = 2 \cdot 2 = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">固定点の個数の和と、固定部分群の大きさの和は、同じものを別の順で数えたものです。表の行で数えるか列で数えるかの違い、と考えるとわかりやすいでしょう。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (二重計数)">
                <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとき、次が成り立つ。</p>
                <BlockMath math="\sum_{g \in G}|X^g| = \sum_{x \in X}|G_x|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \cdot x = x" /> をみたす組 <InlineMath math="(g, x) \in G \times X" /> の集合を <InlineMath math="F" /> とする。<InlineMath math="g" /> を先に決めて数えると、各 <InlineMath math="g" /> に対して <InlineMath math="x" /> の選び方は <InlineMath math="|X^g|" /> 通りなので、<InlineMath math="|F|" /> は左辺に等しい。<InlineMath math="x" /> を先に決めて数えると、各 <InlineMath math="x" /> に対して <InlineMath math="g" /> の選び方は <InlineMath math="|G_x|" /> 通りなので、<InlineMath math="|F|" /> は右辺に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">バーンサイドの補題</h2>

            <p className="leading-relaxed">補題の右辺 <InlineMath math="\displaystyle\sum_{x}|G_x|" /> を、軌道・固定部分群定理で書き換えます。1つの軌道の元は、すべて同じ大きさの固定部分群をもつので、軌道ごとにまとめるときれいに計算できます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (バーンサイドの補題)">
                <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとき、軌道の集合を <InlineMath math="X/G" /> と書くと、次が成り立つ。</p>
                <BlockMath math="|X/G| = \frac{1}{|G|}\sum_{g \in G}|X^g|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 4.2-1 と Theorem 4.1-1 より、次が成り立つ。</p>
                <BlockMath math="\sum_{g \in G}|X^g| = \sum_{x \in X}|G_x| = \sum_{x \in X}\frac{|G|}{|G \cdot x|}" />
                <p>Proposition 4.1-1 より、<InlineMath math="X" /> は軌道に分割される。軌道 <InlineMath math="O" /> に属する元 <InlineMath math="x" /> では <InlineMath math="G \cdot x = O" /> なので、軌道 <InlineMath math="O" /> の元についての和は <InlineMath math="|O| \cdot |G|/|O| = |G|" /> である。よって右辺は <InlineMath math="|G|\,|X/G|" /> に等しい。両辺を <InlineMath math="|G|" /> で割れば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を使うと、軌道を1つずつ書き出さなくても、その個数がわかります。Example 4.2-1 の値を代入してみます。</p>

            <ContentBox type="example" title="Example 4.2-2 (正方形の頂点の2色の塗り分け)">
                <p>Example 4.2-1 の値を代入すると、回転で重なるものを同じとみなした塗り分けの種類は次のとおりである。</p>
                <BlockMath math="\frac{1}{4}(16 + 2 + 4 + 2) = 6" />
                <p>実際、全部黒、黒3個、隣り合う黒2個、対角の黒2個、黒1個、全部白の6種類である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption="Example 4.2-2 の6種類の塗り分け。各軌道から1つずつ代表を描いた。下の数は軌道の元の個数で、合計は16">
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">図の軌道の大きさは <InlineMath math="1, 4, 4, 2, 4, 1" /> で、合計は全体の16に一致します。軌道の大きさがそろっていないので、単純に <InlineMath math="16 \div 4" /> とはなりません。色の数や群を変えても、同じ方法で数えられます。</p>

            <ContentBox type="example" title="Example 4.2-3 (3色の塗り分けと裏返し)">
                <p>(1) 3色で塗ると、塗り分けは <InlineMath math="3^4 = 81" /> 通りである。<InlineMath math="r, r^3" /> は4頂点が同じ色の3通り、<InlineMath math="r^2" /> は頂点 <InlineMath math="1, 3" /> と頂点 <InlineMath math="2, 4" /> がそれぞれ同じ色の <InlineMath math="3^2 = 9" /> 通りを固定する。回転で同じとみなすと、種類は次のとおりである。</p>
                <BlockMath math="\frac{1}{4}(81 + 3 + 9 + 3) = 24" />
                <p className="mt-2">(2) 裏返しも許して <InlineMath math="D_4" /> で同じとみなす。対角線を軸とする裏返しは、軸上の2頂点を動かさず、残りの2頂点を入れ替えるので、<InlineMath math="3^3 = 27" /> 通りを固定する。辺の中点を通る軸の裏返しは、2組の頂点をそれぞれ入れ替えるので、<InlineMath math="3^2 = 9" /> 通りを固定する。種類は次のとおりである。</p>
                <BlockMath math="\begin{aligned} &\frac{1}{8}(81 + 3 + 9 + 3 + 27 \cdot 2 + 9 \cdot 2) \\ &= \frac{168}{8} = 21 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">裏返しを許すと、鏡に映した関係にある2つの塗り分けが同じとみなされるので、種類が減ります。24から21へ3種類減ったのは、回転では重ならないが裏返すと重なる組が3組あるからです。たとえば、頂点 <InlineMath math="1, 2, 3, 4" /> を色 <InlineMath math="a, a, b, c" /> の順に塗った塗り分けと、<InlineMath math="a, a, c, b" /> の順に塗った塗り分けがそうです。2回使う色の選び方が3通りあるので、3組になります。</p>

            <ContentBox type="remark" title="「バーンサイドの補題」という名前">
                <p>この補題は、バーンサイドの1897年の群論の教科書に載ったことからこの名で呼ばれます。しかし、同じ内容はそれより前に、コーシー（1845年）やフロベニウス（1887年）が示していました。そのため、「コーシー＝フロベニウスの補題」や、冗談めかして「バーンサイドのものではない補題」と呼ばれることもあります。数学では、定理の名前と最初の発見者が一致しないことはめずらしくありません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、二重計数と軌道・固定部分群定理から、軌道の個数が固定点の個数の平均に等しいことを示しました。次の節では、固定点の個数を効率よく求めるために、群の各元が集合をどう入れ替えるかを、サイクルの長さで記録する方法を学びます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="X^g" /> は <InlineMath math="g" /> で動かない元の集合である</li>
                    <li>組 <InlineMath math="(g, x)" /> を2通りに数えると <InlineMath math="\displaystyle\sum_g |X^g| = \sum_x |G_x|" /> となる</li>
                    <li>バーンサイドの補題：軌道の個数は <InlineMath math="\displaystyle\frac{1}{|G|}\sum_{g}|X^g|" /> である</li>
                    <li>正方形の頂点の2色の塗り分けは、回転で6種類、3色では24種類、裏返しも含めると21種類である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
