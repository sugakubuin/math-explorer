import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RegularSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ハウスドルフ性（点と点の分離）をさらに進めて、「点と閉集合」を分離できるようにしたのが<strong>正則空間 (Regular space)</strong> です。
                これにより、局所的に閉集合を避けて動けるような、より「硬い」構造が空間に備わります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則空間の定義</h2>


            <p>
                次に、点と閉集合を開集合で分離できるという条件を定義します。
            </p>
            <ContentBox type="definition" title="Definition 6.3-1 (正則空間 / T3 空間)">
                <p>
                    位相空間 <InlineMath math="X" /> が <strong>正則空間 (Regular space)</strong> であるとは、
                    任意の閉集合 <InlineMath math="F \subset X" /> と、<InlineMath math="F" /> に含まれない点 <InlineMath math="x \notin F" /> に対し、
                    <InlineMath math="x \in U" />, <InlineMath math="F \subset V" /> かつ <strong><InlineMath math="U \cap V = \emptyset" /></strong>
                    を満たす開集合 <InlineMath math="U, V" /> が存在することをいう。
                </p>
                <p className="mt-2">
                    通常、正則空間かつ T1 空間であるものを <strong>T3 空間</strong> と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (距離空間は正則)">
                <p>距離空間 <InlineMath math="(X, d)" /> は正則である。<InlineMath math="F" /> を閉集合、<InlineMath math="x \notin F" /> とすると、<InlineMath math="F" /> が閉集合であるから <InlineMath math="\displaystyle r = d(x, F) = \inf_{y \in F} d(x, y) > 0" /> である。<InlineMath math="U = \{ z \mid d(x, z) < r/2 \}" /> と <InlineMath math="V = \{ z \mid d(z, F) < r/2 \}" /> は開集合であり、<InlineMath math="x \in U" />、<InlineMath math="F \subset V" /> である。<InlineMath math="z \in U \cap V" /> ならば、<InlineMath math="r = d(x, F) \leq d(x, z) + d(z, F) < r/2 + r/2 = r" /> となり矛盾するから、<InlineMath math="U \cap V = \emptyset" /> である。</p>
            </ContentBox>

            <p>
                正則性は、開近傍の中に閉近傍をとれるという言い方でも述べられます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (正則性の近傍による特徴づけ)">
                <p>位相空間 <InlineMath math="X" /> が正則であることは、任意の点 <InlineMath math="x" /> とその任意の開近傍 <InlineMath math="W" /> に対して、<InlineMath math="x \in U \subset \overline{U} \subset W" /> をみたす開集合 <InlineMath math="U" /> が存在することと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Longrightarrow" />) <InlineMath math="F = X \setminus W" /> は閉集合で <InlineMath math="x \notin F" /> であるから、<InlineMath math="x \in U" />、<InlineMath math="F \subset V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> がある。<InlineMath math="U \subset X \setminus V" /> であり、<InlineMath math="X \setminus V" /> は閉集合であるから <InlineMath math="\overline{U} \subset X \setminus V \subset X \setminus F = W" /> である。</p>
                <p className="mt-2">(<InlineMath math="\Longleftarrow" />) <InlineMath math="F" /> を閉集合、<InlineMath math="x \notin F" /> とする。<InlineMath math="W = X \setminus F" /> は <InlineMath math="x" /> の開近傍であるから、<InlineMath math="x \in U \subset \overline{U} \subset W" /> をみたす開集合 <InlineMath math="U" /> がある。<InlineMath math="V = X \setminus \overline{U}" /> は開集合で <InlineMath math="F = X \setminus W \subset V" /> であり、<InlineMath math="U \cap V = \emptyset" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                正則性は、ハウスドルフ性よりも強い条件です。ハウスドルフだが正則でない例を構成します。
            </p>
            <ContentBox type="example" title="Example 6.3-2 (ハウスドルフだが正則でない例：K-位相)">
                <p>実数全体 <InlineMath math="\mathbb{R}" /> において、集合 <InlineMath math="K = \{ 1/n \mid n \in \mathbb{N} \}" /> を考える。通常の開区間 <InlineMath math="(a, b)" /> と <InlineMath math="(a, b) \setminus K" /> の形の集合を開基とする位相を <b>K-位相</b> という。通常の位相より強いので、ハウスドルフである。</p>
                <p className="mt-2"><InlineMath math="K" /> はこの位相で閉集合である。<InlineMath math="\mathbb{R} \setminus K = ((-\infty, 1) \setminus K) \cup (1, \infty)" /> は開集合だからである。しかしこの位相は正則でない。<InlineMath math="0 \notin K" /> であるが、<InlineMath math="0" /> を含む開集合 <InlineMath math="U" /> と <InlineMath math="K" /> を含む開集合 <InlineMath math="V" /> は必ず交わる。実際、<InlineMath math="U" /> は <InlineMath math="0" /> を含む基本開集合 <InlineMath math="(a, b)" /> または <InlineMath math="(a, b) \setminus K" /> を含み、いずれの場合も <InlineMath math="(a, b) \setminus K \subset U" />（<InlineMath math="a < 0 < b" />）である。<InlineMath math="1/n < b" /> をみたす <InlineMath math="n" /> をとると、<InlineMath math="V" /> は <InlineMath math="1/n \in K" /> を含む基本開集合 <InlineMath math="(c, d)" /> を含み（<InlineMath math="1/n \in K" /> なので <InlineMath math="(c', d') \setminus K" /> の形ではありえない）、<InlineMath math="(c, d) \cap (a, b)" /> は空でない開区間である。<InlineMath math="K" /> は可算集合であるから、この開区間は <InlineMath math="K" /> に含まれない点をとり、その点は <InlineMath math="U \cap V" /> に属する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全正則空間（チコノフ空間）</h2>

            <p>
                「集合によって分離する（正則性）」よりもさらに強く、「連続関数によって分離する」ことを要求するのが完全正則性です。
            </p>

            <ContentBox type="definition" title="Definition 6.3-2 (完全正則空間 / T3.5 空間)">
                <p>
                    位相空間 <InlineMath math="X" /> が <strong>完全正則空間 (Completely regular space)</strong> であるとは、
                    任意の閉集合 <InlineMath math="F \subset X" /> と点 <InlineMath math="x \notin F" /> に対し、
                    連続関数 <InlineMath math="f: X \to [0, 1]" /> であって
                    <InlineMath math="f(x) = 0" /> かつ <InlineMath math="f(F) \subset \{1\}" />
                    を満たすものが存在することをいう。
                </p>
                <p className="mt-2 ml-4 text-sm">
                    ※ 完全正則かつ T1 であるものを <strong>チコノフ空間 (Tychonoff space / T3.5 空間)</strong> と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (距離空間は完全正則)">
                <p>距離空間 <InlineMath math="(X, d)" /> は完全正則である。<InlineMath math="F" /> を閉集合、<InlineMath math="x \notin F" /> とし、<InlineMath math="r = d(x, F) > 0" /> とする。<InlineMath math="f(y) = \min\{1, d(x, y)/r\}" /> は連続関数 <InlineMath math="X \to [0, 1]" /> であり、<InlineMath math="f(x) = 0" /> である。<InlineMath math="y \in F" /> ならば <InlineMath math="d(x, y) \geq r" /> であるから <InlineMath math="f(y) = 1" /> である。</p>
            </ContentBox>

            <p>
                完全正則空間は正則であり、ここまでの分離公理は強弱の順に並びます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (分離公理の包含関係)">
                <p>次が成り立つ。</p>
                <p className="mt-2">(1) 完全正則空間は正則空間である。</p>
                <p className="mt-2">(2) T1 空間である正則空間（T3 空間）はハウスドルフ空間（T2 空間）であり、ハウスドルフ空間は T1 空間であり、T1 空間は T0 空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F" /> を閉集合、<InlineMath math="x \notin F" /> とし、<InlineMath math="f: X \to [0, 1]" /> を <InlineMath math="f(x) = 0" />、<InlineMath math="f(F) \subset \{1\}" /> をみたす連続関数とする。<InlineMath math="U = f^{-1}([0, 1/2))" /> と <InlineMath math="V = f^{-1}((1/2, 1])" /> は開集合であり、<InlineMath math="x \in U" />、<InlineMath math="F \subset V" />、<InlineMath math="U \cap V = \emptyset" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> を T3 空間とし、<InlineMath math="x \neq y" /> とする。T1 性より <InlineMath math="\{y\}" /> は閉集合であり（Proposition 6.1-1）、<InlineMath math="x \notin \{y\}" /> であるから、正則性により <InlineMath math="x" /> と <InlineMath math="\{y\}" /> は交わらない開集合で分離される。よって <InlineMath math="X" /> は T2 である。ハウスドルフ空間では、<InlineMath math="x \neq y" /> について <InlineMath math="x \in U" />、<InlineMath math="y \in V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> があり、<InlineMath math="y \notin U" />、<InlineMath math="x \notin V" /> であるから T1 である。T1 ならば T0 であることは定義から明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                ここまでに定義した分離公理の包含関係を、具体例で確認します。
            </p>
            <ContentBox type="example" title="Example 6.3-4 (包含関係の確認)">
                <p><InlineMath math="\mathbb{R}" /> の K-位相はハウスドルフ（T2）であるが正則でない（Example 6.3-2）ので、<InlineMath math="T_2 \implies T_3" /> は成り立たない。余有限位相の無限集合は T1 であるが T2 でない（Example 6.1-3）ので、<InlineMath math="T_1 \implies T_2" /> は成り立たない。Sierpinski 空間は T0 であるが T1 でない（Example 6.1-2）ので、<InlineMath math="T_0 \implies T_1" /> は成り立たない。</p>
            </ContentBox>



            <p>
                分離公理の強さの階層を、整理して確認します。
            </p>
            <ContentBox type="remark" title="分離公理の階層">
                <p>分離公理は、空間の中の「点」や「閉集合」をどれだけ細かく開集合で区別できるかを測る階層をなします。T0、T1 は点の区別、T2 は点どうしの分離、T3 は点と閉集合の分離、T3.5 は連続関数による分離です。この階層は上へ行くほど強い条件になり、本節の例が示すように、逆向きの含意は一般には成り立ちません。次節では、閉集合どうしの分離（正規性）を扱い、T4 ⟹ T3.5 であることを示します。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「正則空間（<InlineMath math="T_3" />）と完全正則空間」の内容を、次にまとめます。続く §6.4 では「正規空間（<InlineMath math="T_4" />）とウリゾーンの補題」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>正則 (T3) 空間</strong>：点と閉集合を開集合で分離できる。</li>
                    <li>開近傍の中に閉近傍が含まれる、という「入れ子構造」を持つ。</li>
                    <li><strong>完全正則 (T3.5) 空間</strong>：点と閉集合を連続関数の値の違いで分離できる。</li>
                    <li>完全正則空間は正則であり、T3 ⟹ T2 ⟹ T1 ⟹ T0 が成り立つ。</li>
                    <li>正則性は、開近傍の中に閉近傍をとれることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
