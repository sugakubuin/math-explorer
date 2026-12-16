import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function StrongNullstellensatz() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">方程式 <InlineMath math="x^2 = 0" /> と <InlineMath math="x = 0" /> は、同じ点を解にもちます。零点だけを見ていると、冪の違いは区別できません。第1章で <InlineMath math="I(V(J))" /> が <InlineMath math="J" /> より大きくなることがあったのは、このためです。</p>

            <p className="leading-relaxed">零点定理の強形は、区別できないのはこの違いだけであることを述べます。多項式 <InlineMath math="f" /> が <InlineMath math="V(J)" /> 上で消えるなら、<InlineMath math="f" /> の何乗かが <InlineMath math="J" /> に入ります。証明では、変数を 1 つ増やして弱形に帰着させる、ラビノヴィッチの工夫を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零点定理の強形</h2>

            <ContentBox type="theorem" title="Theorem 2.2-1 (零点定理の強形)">
                <p><InlineMath math="k" /> を代数閉体、<InlineMath math="J" /> を <InlineMath math="k[x_1, \ldots, x_n]" /> のイデアルとすると、次が成り立つ。</p>
                <BlockMath math="I(V(J)) = \sqrt{J}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\supset" /> は、<InlineMath math="f^m \in J" /> なら <InlineMath math="f" /> が <InlineMath math="V(J)" /> で消えることによる。</p>
                <p className="mt-2">逆に <InlineMath math="f \in I(V(J))" />、<InlineMath math="J = (f_1, \ldots, f_r)" /> とし、<InlineMath math="k[x, t]" /> のイデアル <InlineMath math="(f_1, \ldots, f_r, 1 - t f)" /> を考える。これは零点をもたないので、弱形により次の形に書ける。</p>
                <BlockMath math="1 = \sum g_i f_i + h (1 - t f)" />
                <p className="mt-2"><InlineMath math="f \neq 0" /> として <InlineMath math="t = 1/f" /> を代入し、分母を払うと <InlineMath math="\displaystyle f^N = \sum g_i' f_i" /> となる。よって <InlineMath math="f \in \sqrt{J}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理が、代数と幾何を結ぶ中心的な結果です。右辺の根基は純粋に環の操作で、左辺は点の集合を通る操作です。まったく別の手順が同じ答えを与えます。具体的な単項式イデアルで確かめます。</p>

            <ContentBox type="example" title="Example 2.2-1 (根基の計算)">
                <p><InlineMath math="J = (x^2, x y) \subset k[x, y]" /> では <InlineMath math="V(J) = V(x)" /> なので、<InlineMath math="I(V(J)) = (x)" /> である。実際 <InlineMath math="\sqrt{J} = (x)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">単項式イデアルの場合は、指数を <InlineMath math="1" /> に落とせば根基が得られます。一般のイデアルでは計算はもっと大変ですが、定理の主張は変わりません。</p>

            <p className="leading-relaxed">なお、ここでも代数閉体の仮定は欠かせません。実数の範囲では、零点が少なすぎることがあります。</p>

            <ContentBox type="example" title="Example 2.2-2 (実数体での反例)">
                <p><InlineMath math="\mathbb{R}[x, y]" /> の <InlineMath math="J = (x^2 + y^2)" /> では、実の零点は原点だけなので、<InlineMath math="I(V(J)) = (x, y)" /> である。<InlineMath math="\sqrt{J} = J" /> より大きい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">根基と包含関係</h2>

            <p className="leading-relaxed">強形を使うと、2 つの方程式系の零点集合の包含関係を、イデアルの根基の包含で判定できます。図形の比較が、環の計算の問題になります。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (包含の判定)">
                <p>イデアル <InlineMath math="I" />、<InlineMath math="J" /> に対して、<InlineMath math="V(I) \subset V(J)" /> と <InlineMath math="J \subset \sqrt{I}" /> は同値である。特に <InlineMath math="V(I) = V(J)" /> と <InlineMath math="\sqrt{I} = \sqrt{J}" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V(I) \subset V(J)" /> なら <InlineMath math="J \subset I(V(J)) \subset I(V(I)) = \sqrt{I}" /> である。逆は <InlineMath math="V(\sqrt{I}) = V(I)" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系は、ある等式が連立方程式の帰結かどうかを判定する方法と読めます。仮定の方程式の解すべてで <InlineMath math="f = 0" /> となることは、<InlineMath math="f" /> がイデアルの根基に入ることと同じです。</p>

            <ContentBox type="example" title="Example 2.2-3 (帰結の判定)">
                <p><InlineMath math="x^2 + y^2 = 1" /> かつ <InlineMath math="x = 1" /> の解では <InlineMath math="y = 0" /> である。実際 <InlineMath math="y^2 = (x^2 + y^2 - 1) - (x - 1)(x + 1)" /> なので、<InlineMath math="y \in \sqrt{I}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>単位円と直線 <InlineMath math="x = 1" /> の共通点は <InlineMath math="(1, 0)" /> だけである。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">根基に入るかどうかを、冪を 1 つずつ試して調べるのは効率がよくありません。強形の証明で使った変数の追加を使うと、イデアルが <InlineMath math="1" /> を含むかどうかという 1 回の判定に置き換えられます。</p>

            <ContentBox type="corollary" title="Corollary 2.2-2 (根基の所属)">
                <p><InlineMath math="f \in \sqrt{J}" /> と、<InlineMath math="J + (1 - t f) = (1)" />（<InlineMath math="k[x, t]" /> において）は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J + (1 - t f) = (1)" /> なら、上の代入により <InlineMath math="f \in \sqrt{J}" /> である。逆に <InlineMath math="f^m \in J" /> なら、<InlineMath math="1 = t^m f^m + (1 - t^m f^m)" /> の第 2 項は <InlineMath math="1 - t f" /> の倍数なので、<InlineMath math="J + (1 - t f)" /> に <InlineMath math="1" /> が入る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">零点定理は、証明の細部を忘れても、「零点集合が等しければ根基が等しい」という形で使えます。以後の章でも、この形で繰り返し利用します。定理の名前と歴史についても触れておきます。</p>

            <ContentBox type="remark" title="零点定理の歴史">
                <p>ヒルベルトは、不変式環の有限生成性を調べる中で、この定理を証明しました。現在では、代数と幾何の辞書の根拠になる定理とされています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、零点定理の強形を証明し、零点集合の包含を根基で判定できることを見ました。次の節では、この結果を図形と環の対応表としてまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>代数閉体上では、<InlineMath math="I(V(J)) = \sqrt{J}" /> である。</li>
                    <li><InlineMath math="V(I) \subset V(J)" /> は <InlineMath math="J \subset \sqrt{I}" /> と同値である。</li>
                    <li><InlineMath math="f \in \sqrt{J}" /> は、<InlineMath math="J + (1 - t f) = (1)" /> と同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
