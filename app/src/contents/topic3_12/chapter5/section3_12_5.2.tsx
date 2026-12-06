import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DesarguesTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                射影幾何の最初の本格的な定理が、デザルグ（17 世紀）による定理です。2 つの三角形が「ある 1 点から見て対応する頂点が一直線上に並ぶ」ならば、「対応する辺の交点が一直線上に並ぶ」というものです。一見、平面の 2 つの三角形についての複雑な主張ですが、射影空間のベクトルの和という見方をすると、証明は 1 行で済みます。この節では、この定理とその逆を証明し、空間の場合との関係を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">デザルグの定理</h2>

            <p className="leading-relaxed">
                2 つの三角形の関係を表す言葉を準備します。以下、2 つの三角形 <InlineMath math="ABC" /> と <InlineMath math="A'B'C'" /> は、どちらも 3 頂点が共線でなく、対応する頂点は相異なり、対応する辺は相異なる直線であるものとします。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (配景的な三角形)">
                <p>直線 <InlineMath math="AA'" />、<InlineMath math="BB'" />、<InlineMath math="CC'" /> が 1 点 <InlineMath math="O" /> で交わるとき、三角形 <InlineMath math="ABC" /> と <InlineMath math="A'B'C'" /> は点 <InlineMath math="O" /> に関して<b>配景的（perspective from a point）</b>であるという。対応する辺の交点 <InlineMath math="AB \cap A'B'" />、<InlineMath math="BC \cap B'C'" />、<InlineMath math="CA \cap C'A'" /> が 1 つの直線上にあるとき、その直線に関して<b>配景的（perspective from a line）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (数値例)">
                <p><InlineMath math="A = (1, 0)" />、<InlineMath math="B = (0, 1)" />、<InlineMath math="C = (1, 1)" /> と、<InlineMath math="A' = (2, 0)" />、<InlineMath math="B' = (0, 3)" />、<InlineMath math="C' = (3, 3)" /> は、原点 <InlineMath math="O" /> に関して配景的である（<InlineMath math="A' = 2A" />、<InlineMath math="B' = 3B" />、<InlineMath math="C' = 3C" />）。対応する辺の交点を求める。</p>
                <p><InlineMath math="AB : x + y = 1" /> と <InlineMath math="A'B' : 3x + 2y = 6" /> の交点は <InlineMath math="(4, -3)" />。<InlineMath math="BC : y = 1" /> と <InlineMath math="B'C' : y = 3" /> は平行で、<InlineMath math="x" /> 軸方向の無限遠点で交わる。<InlineMath math="CA : x = 1" /> と <InlineMath math="C'A' : 3x - y = 6" /> の交点は <InlineMath math="(1, -3)" />。この 3 点はすべて直線 <InlineMath math="y = -3" />（の射影的な延長）上にある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例で見られた現象は、一般に成り立ちます。証明の鍵は、斉次座標の代表ベクトルを「うまく取る」ことです。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (デザルグの定理)">
                <p><InlineMath math="\mathbb{P}^2" /> の 2 つの三角形が点に関して配景的ならば、直線に関して配景的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形の頂点の代表ベクトルを <InlineMath math="a, b, c, a', b', c'" />、点 <InlineMath math="O" /> の代表ベクトルを <InlineMath math="o" /> とする。<InlineMath math="O, A, A'" /> は相異なる共線の 3 点であるから、<InlineMath math="o, a, a'" /> は 2 次元部分空間に属し、どの 2 つも一次独立である。したがって <InlineMath math="o = \lambda a + \mu a'" />（<InlineMath math="\lambda, \mu \neq 0" />）と書け、<InlineMath math="a" /> を <InlineMath math="\lambda a" />、<InlineMath math="a'" /> を <InlineMath math="-\mu a'" /> に取り替える（代表ベクトルの定数倍）と <InlineMath math="o = a - a'" /> となる。同様に <InlineMath math="b, b', c, c'" /> の代表ベクトルを取り替えて</p>
                <BlockMath math="o = a - a' = b - b' = c - c'" />
                <p>とできる。ここから</p>
                <BlockMath math="a - b = a' - b', \qquad b - c = b' - c', \qquad c - a = c' - a'" />
                <p>を得る。<InlineMath math="r = a - b = a' - b'" /> とおくと、<InlineMath math="r \neq 0" />（<InlineMath math="A \neq B" />）で、<InlineMath math="r" /> は <InlineMath math="a, b" /> の張る平面と <InlineMath math="a', b'" /> の張る平面の両方に属するので、<InlineMath math="r" /> が表す点は <InlineMath math="AB \cap A'B'" /> である。同様に <InlineMath math="p = b - c" /> は <InlineMath math="BC \cap B'C'" />、<InlineMath math="q = c - a" /> は <InlineMath math="CA \cap C'A'" /> を表す。</p>
                <p>ところが <InlineMath math="p + q + r = (b - c) + (c - a) + (a - b) = 0" /> であるから、<InlineMath math="p, q, r" /> は一次従属で、3 点は同一直線上にある（Proposition 4.4-2 (3)）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                双対原理（Theorem 4.4-1）を使うと、逆の定理も同時に得られます。デザルグの定理の双対命題が、その逆になっているためです。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (デザルグの定理の逆)">
                <p><InlineMath math="\mathbb{P}^2" /> の 2 つの三角形が直線に関して配景的ならば、点に関して配景的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-1 の双対命題を作る。三角形 <InlineMath math="ABC" /> の双対は、3 本の辺を直線とする（3 直線が共点でない）3 直線の組であり、頂点を結ぶ直線 <InlineMath math="AA'" /> の双対は、対応する 2 つの辺の交点である。「3 直線 <InlineMath math="AA', BB', CC'" /> が共点」の双対は「対応する辺の交点が共線」で、「対応する辺の交点が共線」の双対は「頂点を結ぶ 3 直線が共点」である。よって、Theorem 5.2-1 の双対命題はちょうど Theorem 5.2-2 であり、Theorem 4.4-1 により成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">デザルグの定理と空間</h2>

            <p className="leading-relaxed">
                デザルグの定理は、平面の定理でありながら、空間で見るとほとんど自明になります。実際、デザルグ自身が、空間の場合から平面の場合を導く方法を見いだしました。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (空間でのデザルグの定理)">
                <p><InlineMath math="\mathbb{P}^3" /> で、相異なる 2 つの平面 <InlineMath math="\Pi, \Pi'" /> 上の三角形 <InlineMath math="ABC" />、<InlineMath math="A'B'C'" /> が点 <InlineMath math="O" /> に関して配景的ならば、対応する辺の交点は、2 つの平面の交線 <InlineMath math="\Pi \cap \Pi'" /> 上にある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="O, A, A'" /> が共線であり <InlineMath math="O, B, B'" /> も共線であるから、直線 <InlineMath math="AB" /> と <InlineMath math="A'B'" /> は、<InlineMath math="O, A, B" /> を含む 1 つの平面に含まれる。同一平面上の 2 直線は交わる（Corollary 4.2-1）ので、交点 <InlineMath math="X = AB \cap A'B'" /> が存在する。<InlineMath math="X" /> は直線 <InlineMath math="AB \subset \Pi" /> 上にあり、直線 <InlineMath math="A'B' \subset \Pi'" /> 上にもあるから、<InlineMath math="X \in \Pi \cap \Pi'" /> である。他の 2 つの辺の対についても同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                平面の場合は、この空間の図形を平面に射影したものと見ることで導けます（Theorem 5.2-1 の証明とは別の見方です）。ユークリッド平面でこの定理がもっとも簡単な形で現れるのは、2 つの三角形が相似で、対応する辺が平行になる場合です。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (拡大による例)">
                <p>原点 <InlineMath math="O" /> を中心とする拡大 <InlineMath math="x \mapsto 2x" /> で、<InlineMath math="A = (1, 0)" />、<InlineMath math="B = (0, 1)" /> を <InlineMath math="A' = (2, 0)" />、<InlineMath math="B' = (0, 2)" /> に移すと、<InlineMath math="AB : x + y = 1" /> と <InlineMath math="A'B' : x + y = 2" /> は平行で、方向 <InlineMath math="(1, -1)" /> の無限遠点で交わる。他の 2 組の対応する辺も平行であるから、3 つの交点はすべて無限遠直線上にある。これは Theorem 5.2-1 の「共線」が無限遠直線である場合である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                デザルグの定理の位置づけを補足します。
            </p>

            <ContentBox type="remark" title="デザルグ平面と非デザルグ平面">
                <p>デザルグの定理は、射影平面の公理 (P1)〜(P3) だけからは証明できません。デザルグの定理が成り立たない射影平面（非デザルグ平面）には、モールトン平面などがあります。ヒルベルトは、デザルグの定理が成り立つ射影平面が、斜体（非可換でもよい体）上の座標をもつ平面であることを示しました。さらにパッポスの定理（§5.3）が成り立つと、座標体が可換になります。射影空間の中に含まれる射影平面では、本節の Proposition 5.2-1 のような議論によってデザルグの定理が成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>点に関して配景的な 2 つの三角形は、直線に関して配景的である（Theorem 5.2-1）。</li>
                    <li>証明は、代表ベクトルを <InlineMath math="o = a - a' = b - b' = c - c'" /> と取って、<InlineMath math="p + q + r = 0" /> を使う。</li>
                    <li>逆の定理は、双対原理から従う（Theorem 5.2-2）。</li>
                    <li>空間では、2 つの平面の交線上に対応する辺の交点が並ぶ（Proposition 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
