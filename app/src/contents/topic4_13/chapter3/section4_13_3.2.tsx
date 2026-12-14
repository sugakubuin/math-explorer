import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProjectiveVarieties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">次は方程式です。射影空間の点の座標は定数倍だけ動くので、多項式の値は定まりません。それどころか、ある代表では <InlineMath math="0" /> で、別の代表では <InlineMath math="0" /> でない、ということも起こります。</p>

            <p className="leading-relaxed">この問題は、すべての項の次数がそろった斉次多項式に限れば解決します。代表を <InlineMath math="\lambda" /> 倍すると値は <InlineMath math="\lambda^d" /> 倍になるだけなので、零点かどうかは定まります。そこで斉次多項式の共通零点を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">斉次イデアル</h2>

            <p className="leading-relaxed"><InlineMath math="d" /> 次の<b>斉次多項式</b>は、<InlineMath math="F(\lambda a) = \lambda^d F(a)" /> を満たします。一般の多項式は、次数ごとの部分に分けることで、斉次成分の和に一意に表せます。</p>

            <p className="leading-relaxed">方程式の集まりをイデアルとして扱うには、イデアルが斉次成分に分ける操作と相性がよい必要があります。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (斉次イデアル)">
                <p>斉次多項式で生成されるイデアル <InlineMath math="J \subset S = k[x_0, \ldots, x_n]" /> を<b>斉次イデアル</b>という。次の集合を<b>射影代数的集合</b>（<b>射影多様体</b>）という。</p>
                <BlockMath math="V(J) = \{ [a] \mid F(a) = 0 \text{ for all homogeneous } F \in J \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (射影多様体の例)">
                <p><InlineMath math="V(X_0 + X_1 + X_2) \subset \mathbb{P}^2" /> は直線、<InlineMath math="V(X_1^2 - X_0 X_2)" /> は円錐曲線である。<InlineMath math="V(X_1^2 - X_0 X_2)" /> の点は <InlineMath math="[s^2 : s t : t^2]" /> と表せる。</p>
            </ContentBox>

            <p className="leading-relaxed">斉次イデアルは、斉次な元で生成されるイデアルとして定めました。次の補題は、これが「元を斉次成分に分けても、各成分がイデアルに残る」という条件と同じことを述べます。この性質により、議論を次数ごとに進められます。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (斉次成分への分解)">
                <p><InlineMath math="J" /> が斉次イデアルであることと、任意の <InlineMath math="f \in J" /> の斉次成分がすべて <InlineMath math="J" /> に入ることは同値である。また、斉次イデアルの根基は斉次である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>生成元が斉次なら、<InlineMath math="\displaystyle f = \sum g_i F_i" /> の各次数の部分は <InlineMath math="\displaystyle \sum (g_i)_{d - \deg F_i} F_i \in J" /> である。逆は、生成元を斉次成分に分ければよい。根基は、<InlineMath math="f^m \in J" /> なら最高次の成分 <InlineMath math="f_e" /> について <InlineMath math="f_e^m" /> が <InlineMath math="f^m" /> の最高次の成分で <InlineMath math="J" /> に入るので、<InlineMath math="f_e \in \sqrt{J}" /> である。<InlineMath math="f - f_e" /> に繰り返す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">斉次イデアルの零点は、アフィン空間 <InlineMath math="\mathbb{A}^{n+1}" /> で考えると、原点を頂点とする錐になります。射影空間の点は、この錐に含まれる直線です。</p>

            <p className="leading-relaxed">この見方により、零点定理の射影版は、アフィンの零点定理を錐に使って得られます。注意が必要なのは原点です。原点は射影空間の点を与えないので、原点だけが零点の場合は、射影的には空集合になります。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (射影零点定理)">
                <p><InlineMath math="J" /> を斉次イデアル、<InlineMath math="\mathfrak{m}_+ = (x_0, \ldots, x_n)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="V(J) = \emptyset" /> と <InlineMath math="\mathfrak{m}_+ \subset \sqrt{J}" /> または <InlineMath math="J = S" /> は同値である。</p>
                <p className="mt-2">(2) <InlineMath math="V(J) \neq \emptyset" /> なら、<InlineMath math="V(J)" /> で消える斉次多項式が生成するイデアル <InlineMath math="I(V(J))" /> は <InlineMath math="\sqrt{J}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> は原点を通る直線の和で、<InlineMath math="V(J) = \emptyset" /> は <InlineMath math="C \subset \{ 0 \}" /> と同値である。<InlineMath math="C = \emptyset" /> なら <InlineMath math="J = S" />、<InlineMath math="C = \{ 0 \}" /> なら <InlineMath math="\sqrt{J} = \mathfrak{m}_+" /> である（Theorem 2.2-1）。これで (1) が従う。</p>
                <p className="mt-2">(2) <InlineMath math="V(J)" /> で消える次数 <InlineMath math="d > 0" /> の斉次多項式 <InlineMath math="F" /> は、<InlineMath math="C" /> 上（原点を含む）で消えるので <InlineMath math="F \in \sqrt{J}" /> である。次数 <InlineMath math="0" /> の <InlineMath math="0" /> でない元は消えないので、<InlineMath math="I(V(J)) \subset \sqrt{J}" /> である。逆は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アフィンの場合、零点がないのはイデアルが <InlineMath math="1" /> を含むときだけでした。射影の場合は、すべての変数の冪を含むときにも空になります。具体例で確認します。</p>

            <ContentBox type="example" title="Example 3.2-2 (共通零点のない組)">
                <p><InlineMath math="J = (X_0^2, X_1^3, X_2)" /> では <InlineMath math="\mathfrak{m}_+ \subset \sqrt{J}" /> なので、<InlineMath math="V(J) = \emptyset" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">飽和イデアル</h2>

            <p className="leading-relaxed">空集合の例と同じ理由で、異なる斉次イデアルが同じ射影多様体を定めることがあります。違いは低い次数の部分だけに現れ、高い次数では一致します。</p>

            <p className="leading-relaxed">この余分な自由度を取り除くため、イデアルをできるだけ大きくする操作を導入します。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (飽和)">
                <p>斉次イデアル <InlineMath math="J" /> に対して、次のイデアルを <InlineMath math="J" /> の<b>飽和</b>という。<InlineMath math="J = J^{\mathrm{sat}}" /> のとき、<InlineMath math="J" /> は<b>飽和イデアル</b>であるという。</p>
                <BlockMath math="J^{\mathrm{sat}} = \{ f \mid \mathfrak{m}_+^N f \subset J \text{ for some } N \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (飽和の計算)">
                <p><InlineMath math="J = (X_0^2, X_0 X_1) \subset k[X_0, X_1]" /> の飽和は <InlineMath math="(X_0)" /> である。<InlineMath math="X_0 \mathfrak{m}_+ \subset J" /> だからである。<InlineMath math="J" /> と <InlineMath math="(X_0)" /> は同じ点 <InlineMath math="[0 : 1]" /> を定める。</p>
            </ContentBox>

            <p className="leading-relaxed">飽和は、原点にだけ付いた余分な条件を取り除く操作と考えられます。零点集合は変わらず、しかも飽和した根基イデアルと射影代数的集合は 1 対 1 に対応します。これが、アフィンの対応定理の射影版です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (射影の対応)">
                <p><InlineMath math="\mathbb{P}^n" /> の射影代数的集合 <InlineMath math="X \neq \emptyset" /> は、<InlineMath math="\mathfrak{m}_+" /> を含まない根基斉次イデアルと 1 対 1 に対応する。これらは飽和している。また <InlineMath math="V(J) = V(J^{\mathrm{sat}})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対応は Theorem 3.2-1 による。根基イデアル <InlineMath math="J" /> が <InlineMath math="\mathfrak{m}_+" /> を含まなければ、<InlineMath math="\mathfrak{m}_+^N f \subset J" /> から <InlineMath math="(x_i f)^N" /> の形の元が <InlineMath math="J" /> に入り、<InlineMath math="x_i f \in J" /> である。斉次イデアル <InlineMath math="J" /> の素イデアルは斉次で <InlineMath math="\mathfrak{m}_+" /> に含まれ、<InlineMath math="J \neq \mathfrak{m}_+" /> なので、<InlineMath math="J" /> の極小素イデアルは <InlineMath math="\mathfrak{m}_+" /> でない。各素イデアルに対してある <InlineMath math="x_i" /> がそれに入らず、<InlineMath math="f" /> がそれに入る。よって <InlineMath math="f \in J" /> である。</p>
                <p className="mt-2"><InlineMath math="V(J) = V(J^{\mathrm{sat}})" /> は、点 <InlineMath math="a" /> でどれかの <InlineMath math="a_i \neq 0" /> なので、<InlineMath math="x_i^N f \in J" /> から <InlineMath math="f(a) = 0" /> が従うことによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アフィンの場合と同じように、斉次多項式環をイデアルで割った環が定まります。今度は次数の情報をもつ環になり、各次数の部分の次元を数えることで、図形の情報が得られます。この数え方は、第5章のベズーの定理の証明で使います。</p>

            <ContentBox type="definition" title="Definition 3.2-3 (斉次座標環)">
                <p>射影代数的集合 <InlineMath math="X" /> に対して、<InlineMath math="S(X) = S/I(X)" /> を<b>斉次座標環</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 (斉次座標環の例)">
                <p><InlineMath math="X = V(X_1^2 - X_0 X_2)" /> では <InlineMath math="S(X) = k[X_0, X_1, X_2]/(X_1^2 - X_0 X_2)" /> で、<InlineMath math="d \geq 0" /> の次数の部分の次元は <InlineMath math="2 d + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">アフィン代数的集合では、座標環は同型のもとで不変でした。射影の場合はそうではありません。斉次座標環の元は関数ではなく、どのように射影空間に置いたかに依存するからです。この違いを確認しておきます。</p>

            <ContentBox type="remark" title="座標環は射影多様体の不変量でない">
                <p>射影直線と円錐曲線は同型ですが、斉次座標環は同型ではありません。斉次座標環は、多様体と射影空間への埋め込み方の組を表します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、斉次多項式で射影代数的集合を定め、射影版の零点定理を得ました。次の節では、アフィンと射影の間を行き来する方法を調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射影代数的集合は、斉次多項式の共通零点である。</li>
                    <li>射影零点定理により、空でなければ <InlineMath math="I(V(J)) = \sqrt{J}" /> である。</li>
                    <li>射影代数的集合は、<InlineMath math="\mathfrak{m}_+" /> を含まない根基斉次イデアルと対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
