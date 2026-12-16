import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function AffineAndProjective() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">射影空間は、アフィン空間を貼り合わせたものでした。したがって射影代数的集合も、座標を 1 つ <InlineMath math="1" /> にした部分では、普通のアフィン代数的集合になります。局所的な性質は、この部分に移して第1章と第2章の理論で調べられます。</p>

            <p className="leading-relaxed">逆に、アフィン代数的集合を射影空間の中で閉包をとれば、無限遠での様子まで含めた図形が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン開被覆</h2>

            <ContentBox type="theorem" title="Theorem 3.3-1 (アフィン開被覆)">
                <p>射影代数的集合 <InlineMath math="X = V(J)" /> に対して、<InlineMath math="X \cap U_i" /> は、<InlineMath math="x_i = 1" /> を代入した多項式の零点集合であるアフィン代数的集合である。これらは <InlineMath math="X" /> を覆う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="[a] \in U_i" /> は <InlineMath math="a_i = 1" /> の代表をもち、斉次な <InlineMath math="F \in J" /> が消えることは、<InlineMath math="F(a_0, \ldots, 1, \ldots, a_n) = 0" /> と同じである。<InlineMath math="U_i" /> が <InlineMath math="\mathbb{P}^n" /> を覆うので、<InlineMath math="X \cap U_i" /> が <InlineMath math="X" /> を覆う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">斉次多項式の変数の 1 つに <InlineMath math="1" /> を代入して、アフィンの方程式を作る操作を<b>非斉次化</b>といいます。どの変数を <InlineMath math="1" /> にするかで、同じ図形の違う部分が見えます。円錐曲線で試してみます。</p>

            <ContentBox type="example" title="Example 3.3-1 (円錐曲線の非斉次化)">
                <p><InlineMath math="X_1^2 - X_0 X_2 = 0" /> は、<InlineMath math="X_0 = 1" /> では放物線 <InlineMath math="y = x^2" />（<InlineMath math="x = X_1/X_0" />、<InlineMath math="y = X_2/X_0" />）、<InlineMath math="X_1 = 1" /> では双曲線 <InlineMath math="u v = 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>円錐曲線 <InlineMath math="X_1^2 - X_0 X_2 = 0" /> は、座標の取り方で放物線にも双曲線にも見える。</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">同じ 1 本の斉次方程式が、座標の取り方によって放物線にも双曲線にも見えました。違いは、どの直線を無限遠とみなすかだけです。高校で区別した円、放物線、双曲線も、射影平面の中では同じ曲線です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影化と閉包</h2>

            <p className="leading-relaxed">今度は逆向きの操作です。アフィン代数的集合の、射影空間の中での閉包を考えます。方程式の各項に変数 <InlineMath math="x_0" /> を掛けて次数をそろえればよく、<InlineMath math="d" /> 次の多項式 <InlineMath math="f" /> に対して、<InlineMath math="f^h = x_0^d f(x_1/x_0, \ldots, x_n/x_0)" /> を<b>斉次化</b>といいます。</p>

            <p className="leading-relaxed">問題は、閉包を定めるイデアルが何かです。答えは、イデアルに含まれる「すべての」元の斉次化が生成するイデアルです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (射影閉包のイデアル)">
                <p><InlineMath math="Y \subset \mathbb{A}^n = U_0" /> をアフィン代数的集合とする。<InlineMath math="\mathbb{P}^n" /> における閉包 <InlineMath math="\bar{Y}" /> のイデアルは、<InlineMath math="f \in I(Y)" /> の斉次化 <InlineMath math="f^h" /> の全体で生成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in I(Y)" /> の <InlineMath math="f^h" /> は <InlineMath math="Y" /> で消え、閉集合上で消えるので <InlineMath math="\bar{Y}" /> でも消える。逆に斉次な <InlineMath math="F \in I(\bar{Y})" /> をとり、<InlineMath math="f(x) = F(1, x)" /> とすると <InlineMath math="f \in I(Y)" /> である。<InlineMath math="x_0" /> の最大の冪 <InlineMath math="x_0^e" /> で <InlineMath math="F" /> を割ると、<InlineMath math="F = x_0^e f^h" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理では、すべての元を斉次化することが必要でした。生成元だけを斉次化すると、無限遠に余分な成分が現れて、閉包より大きい図形になることがあります。代表的な例を見ておきます。</p>

            <ContentBox type="example" title="Example 3.3-2 (ねじれ 3 次曲線)">
                <p><InlineMath math="Y = \{ (t, t^2, t^3) \}" /> のイデアルは <InlineMath math="(y - x^2, z - x^3)" /> である。斉次化 <InlineMath math="y w - x^2" />、<InlineMath math="z w^2 - x^3" /> の零点は、直線 <InlineMath math="w = x = 0" /> を余分に含む。<InlineMath math="x z - y^2" /> の斉次化も必要である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィンと射影の往復</h2>

            <p className="leading-relaxed">このように、閉包の計算には注意が必要です。それでも、非斉次化と閉包という 2 つの操作は、次の意味で互いに整合します。アフィンの図形は、射影化してから元の部分に制限すると、元に戻ります。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (往復の整合)">
                <p><InlineMath math="Y \subset U_0" /> を閉部分集合とすると <InlineMath math="\bar{Y} \cap U_0 = Y" /> である。また、<InlineMath math="X \subset \mathbb{P}^n" /> が射影代数的集合で、<InlineMath math="X \cap U_0" /> が <InlineMath math="X" /> で稠密なら、<InlineMath math="\overline{X \cap U_0} = X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 1 の主張は、<InlineMath math="Y" /> が <InlineMath math="U_0" /> で閉であることによる。第 2 の主張は、稠密の定義である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">射影化の利点は、アフィンでは見えなかった点が現れることです。曲線が無限に伸びていく方向は、無限遠直線との交点として捉えられます。</p>

            <ContentBox type="example" title="Example 3.3-3 (双曲線の無限遠点)">
                <p><InlineMath math="x y = 1" /> の閉包は <InlineMath math="X Y = Z^2" /> で、無限遠直線 <InlineMath math="Z = 0" /> との交点は <InlineMath math="[1 : 0 : 0]" /> と <InlineMath math="[0 : 1 : 0]" /> である。これは漸近線の方向である。</p>
            </ContentBox>

            <p className="leading-relaxed">双曲線の漸近線の方向が、無限遠の 2 点として現れました。閉包をとる操作は、後の章で交点や完備性を考えるときの基本になります。閉包の方程式を実際に計算する方法にも触れておきます。</p>

            <ContentBox type="remark" title="グレブナー基底">
                <p>閉包のイデアルを計算するには、適当な順序のグレブナー基底を斉次化すれば足りることが知られています。これは計算代数の手法です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、非斉次化と射影閉包により、アフィンと射影を行き来できることを学びました。次の節では、両方を含む多様体のクラスと、その間の射を定めます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射影代数的集合は、アフィン代数的集合 <InlineMath math="X \cap U_i" /> で覆われる。</li>
                    <li>閉包のイデアルは、<InlineMath math="I(Y)" /> のすべての元の斉次化で生成される。</li>
                    <li>生成元の斉次化だけでは不十分なことがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
