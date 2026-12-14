import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Examples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">理論で分解の存在はわかりましたが、与えられたイデアルを実際に分解するのは一般には大変です。単項式で生成されるイデアルには、機械的な計算方法があります。理論を手で確かめる格好の材料です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単項式イデアルの分解</h2>

            <p className="leading-relaxed">単項式で生成されるイデアルを<b>単項式イデアル</b>といいます。以下、<InlineMath math="R = k[x_1, \ldots, x_n]" /> とします。多項式がこのイデアルに入るかどうかは、項ごとに割り切れるかを見れば判定できます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (単項式イデアルの所属判定)">
                <p>単項式 <InlineMath math="u_1, \ldots, u_r" /> で生成されるイデアル <InlineMath math="I" /> に、多項式 <InlineMath math="f" /> が属することと、<InlineMath math="f" /> の各項の単項式が、ある <InlineMath math="u_i" /> で割り切れることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は明らかである。<InlineMath math="\displaystyle f = \sum g_i u_i" /> の右辺を単項式に展開すると、現れる単項式はすべてある <InlineMath math="u_i" /> の倍数なので、<InlineMath math="f" /> の項もそうである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定法から、次の分解の規則が得られます。互いに素な 2 つの単項式の積を生成元に含むイデアルは、2 つのイデアルの共通部分に分かれます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (単項式の分解規則)">
                <p><InlineMath math="I" /> を単項式イデアル、<InlineMath math="u" />、<InlineMath math="v" /> を共通の変数をもたない単項式とすると、次が成り立つ。</p>
                <BlockMath math="I + (u v) = (I + (u)) \cap (I + (v))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺が右辺に含まれることは明らかである。右辺は単項式イデアルの共通部分なので、Lemma 3.4-1 により単項式 <InlineMath math="w" /> について調べればよい。<InlineMath math="w" /> が <InlineMath math="I" /> の生成元で割れればよい。そうでなければ <InlineMath math="w" /> は <InlineMath math="u" /> と <InlineMath math="v" /> の両方で割れ、互いに素なので <InlineMath math="u v" /> で割れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この規則を繰り返すと、すべての生成元を変数の冪にできます。最後に現れるイデアルは準素なので、それ以上分ける必要はありません。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (変数の冪で生成されるイデアル)">
                <p><InlineMath math="Q = (x_1^{a_1}, \ldots, x_r^{a_r})" />（<InlineMath math="a_i \geq 1" />）は <InlineMath math="(x_1, \ldots, x_r)" /> 準素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = k[x_{r+1}, \ldots, x_n]" /> とおくと、<InlineMath math="R/Q" /> は <InlineMath math="B" /> 上の自由加群である。<InlineMath math="g \in R/Q" /> が <InlineMath math="(x_1, \ldots, x_r)" /> に入らないなら、<InlineMath math="g = g_0 + h" />（<InlineMath math="0 \neq g_0 \in B" />、<InlineMath math="h" /> は冪零）と書ける。<InlineMath math="g f = 0" /> なら <InlineMath math="g_0 f = -h f" /> で、繰り返すと <InlineMath math="g_0^N f = (-h)^N f = 0" /> となる。<InlineMath math="R/Q" /> は自由なので <InlineMath math="f = 0" /> である。よって零因子は <InlineMath math="(x_1, \ldots, x_r)" /> に入り、冪零である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">例で計算します。分解の結果が、図形の既約成分とどう対応するかを見てください。</p>

            <ContentBox type="example" title="Example 3.4-1 (3 本の座標軸)">
                <p><InlineMath math="I = (x y, y z, z x)" /> では、<InlineMath math="x y" /> を分けて <InlineMath math="I = (x, y z) \cap (y, z x)" /> となる。さらに分けて整理すると、次を得る。</p>
                <BlockMath math="I = (x, y) \cap (y, z) \cap (x, z)" />
                <p className="mt-2">これは 3 本の座標軸の和集合の分解である。</p>
            </ContentBox>

            <p className="leading-relaxed">非孤立成分も、同じ方法で現れます。平面の中に直線が埋もれているような場合です。</p>

            <ContentBox type="example" title="Example 3.4-2 (平面と直線の和)">
                <p><InlineMath math="I = (x^2, x y)" /> に <InlineMath math="u = x" />、<InlineMath math="v = y" /> を使うと <InlineMath math="I = (x) \cap (x^2, y)" /> を得る。幾何学的には、直線 <InlineMath math="x = 0" /> の上の原点に、「余分な厚み」がある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素イデアルの冪と記号冪</h2>

            <p className="leading-relaxed">素イデアルの冪は準素でないことがあるのでした。最後に、この場合の分解を、2 次の錐で計算します。</p>

            <ContentBox type="example" title="Example 3.4-3 (2 次の錐の分解)">
                <p><InlineMath math="A = k[x, y, z]/(x y - z^2)" />、<InlineMath math="\mathfrak{p} = (x, z)" />、<InlineMath math="\mathfrak{m} = (x, y, z)" /> とする。<InlineMath math="\mathfrak{p}^2 = (x^2, x z, x y)" /> で、次の分解がある。</p>
                <BlockMath math="\mathfrak{p}^2 = (x) \cap \mathfrak{m}^2" />
                <p className="mt-2"><InlineMath math="(x)" /> は <InlineMath math="\mathfrak{p}" /> 準素で（剰余環は <InlineMath math="k[y, z]/(z^2)" />）、<InlineMath math="\mathfrak{m}^2" /> は <InlineMath math="\mathfrak{m}" /> 準素である。次数で分けると、<InlineMath math="(x)" /> の元で 2 次以上のものが <InlineMath math="x \mathfrak{m}" /> になることから等式が従う。</p>
            </ContentBox>

            <p className="leading-relaxed">素イデアルの冪の <InlineMath math="\mathfrak{p}" /> 準素成分には、名前があります。冪そのものの代わりに使うと、準素という性質が保たれます。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (記号冪)">
                <p>素イデアル <InlineMath math="\mathfrak{p}" /> の冪の <InlineMath math="\mathfrak{p}" /> 準素成分を<b>記号冪（symbolic power）</b>といい、<InlineMath math="\mathfrak{p}^{(n)}" /> と書く。第二一意性定理により、次の形で表される。</p>
                <BlockMath math="\mathfrak{p}^{(n)} = \{ a \mid s a \in \mathfrak{p}^n \text{ for some } s \notin \mathfrak{p} \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-4 (記号冪の例)">
                <p>上の例の <InlineMath math="\mathfrak{p} = (x, z)" /> では <InlineMath math="\mathfrak{p}^{(2)} = (x)" /> である。<InlineMath math="\mathfrak{p}^2 = (x^2, x y, x z)" /> より真に大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">準素分解は、代数的な分解と図形の分解を対応させます。その対応をまとめておきます。</p>

            <ContentBox type="remark" title="既約成分との対応">
                <p>零点集合の既約成分は、孤立素イデアルに対応します。非孤立素イデアルは、図形の中に埋め込まれた点や曲線を表し、零点集合だけからは見えません。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、ネーター環のイデアルを準素イデアルに分解し、その一意性の範囲を調べました。次の章では、局所化を使って、素イデアルの近くだけを取り出す方法を整えます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単項式イデアルは、生成元を互いに素な積に分けることで分解できる。</li>
                    <li>変数の冪で生成されるイデアルは準素である。</li>
                    <li>素イデアルの冪の <InlineMath math="\mathfrak{p}" /> 準素成分を記号冪という。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
