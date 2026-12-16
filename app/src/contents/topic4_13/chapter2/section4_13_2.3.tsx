import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Correspondence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">零点定理により、代数的集合を <InlineMath math="I" /> で送ると根基イデアルになり、根基イデアルを <InlineMath math="V" /> で送ると代数的集合になって、2 つの操作は互いに逆になります。</p>

            <p className="leading-relaxed">この節では、この対応を整理した上で、基本開集合の正則関数の環を決定します。第1章で後回しにした、点と極大イデアルの対応や、アフィン代数的集合と環の対応が、ここで完全な形になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対応の定理</h2>

            <ContentBox type="theorem" title="Theorem 2.3-1 (代数と幾何の対応)">
                <p><InlineMath math="V" /> と <InlineMath math="I" /> は、<InlineMath math="\mathbb{A}^n" /> の代数的集合と <InlineMath math="k[x_1, \ldots, x_n]" /> の根基イデアルの間の、包含を逆にする互いに逆な全単射である。この対応で、既約なものは素イデアルに、点は極大イデアルに対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V(I(X)) = X" /> は Proposition 1.1-2 (2)、<InlineMath math="I(V(J)) = J" />（<InlineMath math="J" /> 根基）は Theorem 2.2-1 による。既約性は Theorem 1.1-1、点は Theorem 2.1-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対応では、包含の向きが逆になります。大きいイデアルほど条件が多く、図形は小さくなります。その結果、極大イデアルは点に、素イデアルは既約な部分集合に、極小素イデアルは既約成分に対応します。</p>

            <p className="leading-relaxed">多項式環の代わりに座標環を使っても、同じ対応が成り立ちます。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (座標環のイデアル)">
                <p>代数的集合 <InlineMath math="X" /> の閉部分集合は、<InlineMath math="k[X]" /> の根基イデアルに対応する。既約な閉部分集合は素イデアル、点は極大イデアル、既約成分は極小素イデアルに対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k[X] = k[x]/I(X)" /> の根基イデアルは、<InlineMath math="I(X)" /> を含む根基イデアルに対応する。包含が逆になるので、極大な既約閉部分集合は極小な素イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">座標環の形にしておくと、<InlineMath math="X" /> の中の図形を、<InlineMath math="X" /> を含むアフィン空間を忘れて調べられます。2 本の座標軸の和で、対応を具体的に確かめます。</p>

            <ContentBox type="example" title="Example 2.3-1 (座標軸の和)">
                <p><InlineMath math="X = V(x y)" /> の座標環 <InlineMath math="k[x, y]/(x y)" /> の極小素イデアルは <InlineMath math="(x)" /> と <InlineMath math="(y)" /> で、2 本の座標軸に対応する。<InlineMath math="(x, y - 1)" /> は点 <InlineMath math="(0, 1)" /> に対応する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則関数の環</h2>

            <p className="leading-relaxed">第1章では、正則関数は局所的に分数で表せる関数として定めました。場所ごとに違う表示をもつかもしれない関数を、全体で 1 つの式にまとめられるでしょうか。</p>

            <p className="leading-relaxed">基本開集合 <InlineMath math="D(f)" /> の上では可能で、分母は <InlineMath math="f" /> の冪にできます。証明の要点は、<InlineMath math="D(f)" /> を覆う開集合の分母たちが、零点定理により <InlineMath math="f" /> の冪を組み合わせて作ることです。特に <InlineMath math="f = 1" /> とすると、全体の正則関数は座標環の元に限ることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (基本開集合の正則関数)">
                <p>代数的集合 <InlineMath math="X" /> と <InlineMath math="f \in k[X]" /> に対して、次が成り立つ。</p>
                <BlockMath math="\mathcal{O}_X(D(f)) \cong k[X]_f" />
                <p className="mt-2">特に <InlineMath math="\mathcal{O}_X(X) \cong k[X]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k[X]_f \to \mathcal{O}_X(D(f))" /> は定まり、<InlineMath math="g/f^N" /> が <InlineMath math="0" /> なら <InlineMath math="f g = 0" /> なので単射である。</p>
                <p className="mt-2">全射性：<InlineMath math="\varphi" /> の局所表示は、<InlineMath math="\varphi = g_i/h_i" />（<InlineMath math="D(h_i)" /> 上）の形にとれ、有限個で <InlineMath math="D(f)" /> を覆う（Proposition 1.2-2）。<InlineMath math="g_i" />、<InlineMath math="h_i" /> に <InlineMath math="h_i" /> を掛けると、<InlineMath math="X" /> 全体で <InlineMath math="g_i h_j = g_j h_i" /> としてよい。<InlineMath math="\displaystyle \bigcup D(h_i) = D(f)" /> なので、<InlineMath math="X" /> 上の零点を比べて <InlineMath math="f \in \sqrt{(h_i)}" /> で、<InlineMath math="\displaystyle f^N = \sum a_i h_i" /> と書ける。<InlineMath math="\displaystyle g = \sum a_i g_i" /> とおくと、各 <InlineMath math="j" /> で <InlineMath math="g h_j = g_j f^N" /> となり、<InlineMath math="\varphi = g/f^N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、開集合の性質を調べる道具になります。たとえば、平面から原点を除いた集合では、除いた点の近くで関数が発散することはできません。1 点は、正則関数の定義域の穴としては小さすぎるのです。</p>

            <ContentBox type="example" title="Example 2.3-2 (原点を除いた平面)">
                <p><InlineMath math="U = \mathbb{A}^2 \setminus \{ 0 \} = D(x) \cup D(y)" /> の正則関数は、<InlineMath math="k[x, y]_x" /> と <InlineMath math="k[x, y]_y" /> の両方に入る有理関数である。分母は <InlineMath math="x" /> の冪かつ <InlineMath math="y" /> の冪なので定数で、<InlineMath math="\mathcal{O}(U) = k[x, y]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、どんな環が座標環として現れるかを決めます。座標環は有限生成で、<InlineMath math="0" /> でない冪零元をもちません。零点定理により、この 2 つの条件で十分です。</p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (座標環の特徴づけ)">
                <p><InlineMath math="0" /> でない冪零元をもたない有限生成 <InlineMath math="k" /> 代数は、ある代数的集合の座標環に同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R = k[x_1, \ldots, x_n]/J" /> と表すと、被約性は <InlineMath math="J = \sqrt{J}" /> である。<InlineMath math="X = V(J)" /> とすると <InlineMath math="I(X) = J" /> で、<InlineMath math="k[X] = R" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 1.4-1 と合わせると、アフィン代数的集合の圏は、被約な有限生成 <InlineMath math="k" /> 代数の圏の逆と同値になります。幾何の対象を調べることと、この種の環を調べることは、完全に同じです。</p>

            <p className="leading-relaxed">そのため、環を先に与えて図形を作ることもできます。</p>

            <ContentBox type="example" title="Example 2.3-3 (代数から図形を作る)">
                <p><InlineMath math="R = k[u, v, w]/(u w - v^2)" /> は整域で、<InlineMath math="2" /> 次の錐 <InlineMath math="V(u w - v^2)" /> の座標環である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、生成元を座標、関係式を方程式と読めば、環から図形が復元できます。対応により、図形の問題は環の問題に翻訳できます。</p>

            <p className="leading-relaxed">ただし、冪零元をもつ環は、この枠組みでは図形として現れません。</p>

            <ContentBox type="remark" title="被約でない環">
                <p><InlineMath math="k[x]/(x^2)" /> のような被約でない環は、対応する図形がありません。この情報も含めて扱うのが、スキームの理論です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、代数と幾何の辞書が完成しました。次の節では、この辞書を使って、図形の大きさを表す次元を定義し、計算します。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>代数的集合と根基イデアルは、包含を逆にして対応する。</li>
                    <li>既約なものは素イデアル、点は極大イデアルに対応する。</li>
                    <li><InlineMath math="\mathcal{O}_X(D(f)) \cong k[X]_f" /> で、大域的な正則関数は座標環である。</li>
                    <li>被約な有限生成代数は、すべて座標環になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
