import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CoordinateRing() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">図形を調べる有力な方法は、その上の関数を調べることです。位相空間では連続関数を考えましたが、代数幾何で自然なのは、多項式で表される関数です。</p>

            <p className="leading-relaxed">代数的集合 <InlineMath math="X" /> の上では、差が <InlineMath math="I(X)" /> に入る 2 つの多項式は同じ関数になります。そこで剰余環を考えたものが座標環です。座標環は、図形の情報を環の言葉で表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">座標環</h2>

            <ContentBox type="definition" title="Definition 1.3-1 (座標環)">
                <p>代数的集合 <InlineMath math="X \subset \mathbb{A}^n" /> に対して、次の環を <InlineMath math="X" /> の<b>座標環</b>という。</p>
                <BlockMath math="k[X] = k[x_1, \ldots, x_n]/I(X)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (座標環の例)">
                <p>(1) 放物線 <InlineMath math="X = V(y - x^2)" /> では <InlineMath math="k[X] = k[x, y]/(y - x^2) \cong k[x]" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="X = V(x y)" /> では、<InlineMath math="x y = 0" /> なので <InlineMath math="k[X]" /> は整域でない。</p>
            </ContentBox>

            <p className="leading-relaxed">座標環の元は、代表の取り方によらない値をもつので、<InlineMath math="X" /> 上の関数とみなせます。図形の性質がそのまま環の性質に現れることを、次の命題で確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (座標環の性質)">
                <p><InlineMath math="k[X]" /> の元は <InlineMath math="X" /> 上の関数を定め、その対応は単射である。また <InlineMath math="k[X]" /> は <InlineMath math="0" /> でない冪零元をもたない有限生成 <InlineMath math="k" /> 代数で、<InlineMath math="X" /> が既約であることと <InlineMath math="k[X]" /> が整域であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f - g \in I(X)" /> は <InlineMath math="f" />、<InlineMath math="g" /> が <InlineMath math="X" /> 上で同じ値をとることである。被約性は <InlineMath math="I(X)" /> が根基イデアルであること（Proposition 1.1-2）、既約性は Theorem 1.1-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">関数だけでなく、点そのものも座標環の中に見つけられます。点 <InlineMath math="a" /> で <InlineMath math="0" /> になる関数の全体は、値を取る準同型の核なので、極大イデアルになります。異なる点からは異なる極大イデアルが得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (点と極大イデアル)">
                <p>点 <InlineMath math="a \in X" /> に対して、<InlineMath math="\mathfrak{m}_a = \{ f \in k[X] \mid f(a) = 0 \}" /> は <InlineMath math="k[X]" /> の極大イデアルで、<InlineMath math="k[X]/\mathfrak{m}_a \cong k" /> である。異なる点には異なる極大イデアルが対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>値をとる写像 <InlineMath math="k[X] \to k" />、<InlineMath math="f \mapsto f(a)" /> は全射な環準同型で、核は <InlineMath math="\mathfrak{m}_a" /> である。よって <InlineMath math="\mathfrak{m}_a" /> は極大である。<InlineMath math="a \neq b" /> なら、ある座標が異なり、<InlineMath math="x_i - a_i" /> は <InlineMath math="\mathfrak{m}_a" /> に入り <InlineMath math="\mathfrak{m}_b" /> に入らない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このように点から極大イデアルが作れます。逆に、座標環のすべての極大イデアルが点から来ることは、自明ではありません。ここで代数閉体の仮定が本質的に効きます。これは零点定理の内容で、第2章で示します。</p>

            <ContentBox type="example" title="Example 1.3-2 (点の極大イデアル)">
                <p>放物線の座標環 <InlineMath math="k[x]" /> では、点 <InlineMath math="(t, t^2)" /> に極大イデアル <InlineMath math="(x - t)" /> が対応する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則関数と有理関数</h2>

            <p className="leading-relaxed">座標環の元は <InlineMath math="X" /> 全体で定義された関数です。一方、<InlineMath math="1/x" /> のように、分母が <InlineMath math="0" /> にならない範囲でだけ意味をもつ関数も必要になります。</p>

            <p className="leading-relaxed">そこで、開集合の各点の近くで多項式の商として書ける関数を考えます。商の形は場所ごとに違ってよい、という点が大切です。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (正則関数)">
                <p><InlineMath math="U" /> を代数的集合 <InlineMath math="X" /> の開集合とする。関数 <InlineMath math="\varphi : U \to k" /> が、各点の近くで <InlineMath math="\varphi = g/h" />（<InlineMath math="g, h" /> は多項式で <InlineMath math="h" /> は零点をもたない）と書けるとき、<InlineMath math="\varphi" /> は <InlineMath math="U" /> 上の<b>正則関数</b>であるという。その全体を <InlineMath math="\mathcal{O}_X(U)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (多項式で書けない正則関数)">
                <p><InlineMath math="X = V(x w - y z) \subset \mathbb{A}^4" />、<InlineMath math="U = X \setminus V(y, w)" /> とする。<InlineMath math="y \neq 0" /> で <InlineMath math="x/y" />、<InlineMath math="w \neq 0" /> で <InlineMath math="z/w" /> と定めると、重なりでは <InlineMath math="x w = y z" /> より一致し、<InlineMath math="U" /> 上の正則関数になる。</p>
            </ContentBox>

            <p className="leading-relaxed">商の形が場所ごとに違ってよいと、1 本の式で書けない関数が現れます。こうした関数をまとめて扱うため、既約な場合には座標環の商体を考えます。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (関数体)">
                <p>既約な代数的集合 <InlineMath math="X" /> に対して、整域 <InlineMath math="k[X]" /> の商体を <InlineMath math="k(X)" /> と書き、<InlineMath math="X" /> の<b>関数体</b>という。その元を<b>有理関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (関数体の例)">
                <p><InlineMath math="k(\mathbb{A}^n) = k(x_1, \ldots, x_n)" /> である。放物線の関数体は <InlineMath math="k(x)" /> で、直線と同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">座標環が整域なので、商体の中では分数の等しさを自由に計算できます。次の命題は、開集合上の正則関数がこの体の中に自然に埋め込まれることを述べます。これにより、異なる開集合の上の関数も同じ場所で比較できます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (正則関数と関数体)">
                <p><InlineMath math="X" /> を既約とし、<InlineMath math="U \neq \emptyset" /> を開集合とする。<InlineMath math="\mathcal{O}_X(U)" /> は <InlineMath math="k(X)" /> の部分環とみなせる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点の近くの表示 <InlineMath math="g/h" /> は <InlineMath math="k(X)" /> の元を定める。2 つの表示 <InlineMath math="g/h" />、<InlineMath math="g'/h'" /> が重なる開集合上で一致すれば、<InlineMath math="g h' - g' h" /> は空でない開集合上で消えるので <InlineMath math="k[X]" /> で <InlineMath math="0" /> である（Theorem 1.2-1）。任意の 2 点の近傍は交わるので、元は 1 つに定まる。同じ元を与える正則関数は、値が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正則関数は、開集合ごとに環を与え、小さい開集合への制限や、重なりで一致する関数の貼り合わせができます。この見方は、第6章で触れる層という形に発展します。</p>

            <ContentBox type="remark" title="関数で図形を復元する">
                <p>座標環がわかれば、点は極大イデアル、部分集合はイデアルとして復元できます。図形を調べることと環を調べることが、同じことになります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、図形の上の関数として座標環と正則関数を導入しました。次の節では、図形の間の写像を定め、座標環との対応を調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>座標環 <InlineMath math="k[X] = k[x_1, \ldots, x_n]/I(X)" /> は、<InlineMath math="X" /> 上の多項式関数の環である。</li>
                    <li>点には極大イデアル <InlineMath math="\mathfrak{m}_a" /> が対応する。</li>
                    <li>正則関数は、局所的に多項式の分数で書ける関数である。</li>
                    <li>既約な <InlineMath math="X" /> では、有理関数の体が関数体 <InlineMath math="k(X)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
