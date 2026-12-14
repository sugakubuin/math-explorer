import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NonsingularCurves() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここからは、1 次元の多様体である曲線に集中します。曲線は、代数幾何の中で理論が最もよく整っている対象です。非特異な曲線では、各点の局所環が離散付値環になります。</p>

            <p className="leading-relaxed">すると、複素解析で正則関数の零点の位数や極の位数を数えたのと同じことが、任意の代数閉体の上でできるようになります。この章では、この位数を基本の道具にして、交点数、関数体、除数を順に調べ、最後にリーマン＝ロッホの定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非特異曲線</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (非特異曲線)">
                <p><InlineMath math="1" /> 次元の既約な準射影多様体を<b>代数曲線</b>という。すべての点が非特異である曲線を<b>非特異曲線</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (非特異曲線の例)">
                <p><InlineMath math="\mathbb{P}^1" /> と円錐曲線 <InlineMath math="V(X_1^2 - X_0 X_2)" />（<InlineMath math="\mathbb{P}^1" /> に同型）は非特異曲線である。<InlineMath math="V(Y^2 Z - X^3)" /> は点 <InlineMath math="(0 : 0 : 1)" /> が特異点なので、非特異曲線でない。</p>
            </ContentBox>

            <p className="leading-relaxed">曲線の上では、真に小さい閉集合は非常に小さくなります。1 次元の中の次元が低い部分は、点しかないからです。つまり、<InlineMath math="0" /> でない関数の零点は有限個しかありません。この事実はこの章で何度も使います。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (真の閉部分集合の有限性)">
                <p>代数曲線 <InlineMath math="C" /> の閉部分集合 <InlineMath math="Z \neq C" /> は有限集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z" /> はネーター空間の閉集合なので、Theorem 1.1-2 と同じ議論で有限個の既約成分をもつ。既約成分 <InlineMath math="W" /> は <InlineMath math="C" /> の真の部分集合なので、<InlineMath math="\{ a \} \subsetneq W \subsetneq C" /> とすると長さ <InlineMath math="2" /> の鎖ができて <InlineMath math="\dim C = 1" /> に反する。よって各成分は 1 点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限性により、空でない開集合の外にある点は有限個です。曲線の大域的な情報は、ほとんど全部が開集合で決まり、残りは有限個の点で調べればよいことになります。次に、各点の局所環の形を調べます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (局所環は離散付値環)">
                <p>非特異曲線 <InlineMath math="C" /> の任意の点 <InlineMath math="P" /> で、<InlineMath math="\mathcal{O}_{C,P}" /> は <InlineMath math="k(C)" /> を商体とする離散付値環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.4-1 により <InlineMath math="\mathcal{O}_{C,P}" /> は整閉な <InlineMath math="1" /> 次元ネーター局所整域なので、DVR である（4-12 可換環論 の Theorem 5.2-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">離散付値環では、<InlineMath math="0" /> でないすべての元が、単元と 1 つの素元の冪の積に書けます。整数を <InlineMath math="2" /> の冪と奇数に分けるのに似ています。この冪の指数が、点における関数の位数です。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (位数と一意化元)">
                <p>DVR <InlineMath math="\mathcal{O}_{C,P}" /> の付値を <InlineMath math="\mathrm{ord}_P : k(C)^{\times} \to \mathbb{Z}" /> と書き、<InlineMath math="P" /> における<b>位数</b>という。<InlineMath math="\mathrm{ord}_P(t) = 1" /> の <InlineMath math="t" /> を<b>一意化元</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (直線上の位数)">
                <p><InlineMath math="\mathbb{A}^1" /> の点 <InlineMath math="a" /> では <InlineMath math="t - a" /> が一意化元である。<InlineMath math="f = t^2 (t - 1)^{-1}" /> は <InlineMath math="\mathrm{ord}_0 f = 2" />、<InlineMath math="\mathrm{ord}_1 f = -1" /> で、他の点では <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\mathrm{ord}_P f > 0" /> なら <InlineMath math="P" /> は零点、<InlineMath math="\mathrm{ord}_P f < 0" /> なら極です。位数の絶対値は、零点や極の重なり具合を表します。これで関数の振る舞いを、点ごとの整数で記録できるようになりました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平面曲線の非特異性</h2>

            <p className="leading-relaxed">理論を使うには、与えられた曲線が非特異かどうかを判定できる必要があります。射影平面の曲線は 1 本の斉次方程式で与えられるので、3 つの偏微分を調べるだけで判定できます。斉次多項式についてのオイラーの公式が、鍵になります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (平面射影曲線の判定法)">
                <p><InlineMath math="F" /> を次数 <InlineMath math="d" /> の既約な斉次多項式、<InlineMath math="C = V(F) \subset \mathbb{P}^2" /> とする。<InlineMath math="P \in C" /> が非特異であることと、次は同値である。</p>
                <BlockMath math="\Big( \frac{\partial F}{\partial X}, \frac{\partial F}{\partial Y}, \frac{\partial F}{\partial Z} \Big)(P) \neq 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P = (a : b : 1)" /> とし、<InlineMath math="f(x, y) = F(x, y, 1)" /> とする。Theorem 4.3-1 により、非特異であることは <InlineMath math="(f_x, f_y)(a, b) \neq 0" /> と同値で、<InlineMath math="f_x" />、<InlineMath math="f_y" /> は <InlineMath math="F_X" />、<InlineMath math="F_Y" /> の値である。オイラーの公式 <InlineMath math="X F_X + Y F_Y + Z F_Z = d F" /> を <InlineMath math="P" /> で評価すると、<InlineMath math="a F_X + b F_Y + F_Z = 0" /> である。よって <InlineMath math="F_X = F_Y = 0" /> なら <InlineMath math="F_Z = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定は、3 つの偏微分の連立方程式に解があるかを調べる作業です。第3章で学んだように、射影平面では <InlineMath math="(0, 0, 0)" /> が点でないことに注意してください。具体的な 3 次曲線で確かめます。</p>

            <ContentBox type="example" title="Example 5.1-3 (3 次曲線の非特異性)">
                <p>標数が <InlineMath math="2" /> でも <InlineMath math="3" /> でもないとする。<InlineMath math="F = Y^2 Z - X^3 + X Z^2" /> では <InlineMath math="F_X = Z^2 - 3 X^2" />、<InlineMath math="F_Y = 2 Y Z" />、<InlineMath math="F_Z = Y^2 + 2 X Z" /> である。これらが同時に <InlineMath math="0" /> になる点はないので、<InlineMath math="V(F)" /> は非特異である。</p>
            </ContentBox>

            <p className="leading-relaxed">非特異性が確認できたら、次は各点の一意化元がほしくなります。一意化元は、点の近くで曲線の座標の役割をします。接線が座標軸に平行かどうかを見るだけで、どの座標を選べばよいかがわかります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (一意化元の見つけ方)">
                <p><InlineMath math="C = V(f) \subset \mathbb{A}^2" /> の点 <InlineMath math="P = (a, b)" /> で <InlineMath math="\partial f/\partial y (P) \neq 0" /> とする。このとき <InlineMath math="x - a" /> は <InlineMath math="P" /> の一意化元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> は <InlineMath math="x - a" />、<InlineMath math="y - b" /> で生成され、<InlineMath math="f" /> の 1 次の項により <InlineMath math="f_x(P) (x - a) + f_y(P) (y - b) = 0" /> である。<InlineMath math="f_y(P) \neq 0" /> なので <InlineMath math="x - a" /> が <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> を生成し、中山の補題（4-12 可換環論 の Theorem 4.3-1）より <InlineMath math="\mathfrak{m} = (x - a)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">微分積分学の陰関数定理で、曲線を一方の座標の関数として表せたことに対応する結果です。楕円曲線の点で、位数まで計算してみます。</p>

            <ContentBox type="example" title="Example 5.1-4 (一意化元の計算)">
                <p><InlineMath math="y^2 = x^3 - x" /> の点 <InlineMath math="(0, 0)" /> では <InlineMath math="\partial f/\partial x = 1" /> なので、<InlineMath math="y" /> が一意化元である。<InlineMath math="x = y^2 (x^2 - 1)^{-1}" /> より <InlineMath math="\mathrm{ord} \, x = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">位数は、曲線の上の関数の振る舞いを測る量です。素数ごとに指数を数える整数論と同じ構造をもっていることに、触れておきます。</p>

            <ContentBox type="remark" title="曲線と数の類似">
                <p><InlineMath math="\mathrm{ord}_P" /> は、整数の素数の指数に似ています。実際、非特異アフィン曲線の座標環はデデキント整域です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、非特異曲線と、点における位数を定義しました。次の節では、位数の考え方を 2 つの曲線の交わりに広げます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非特異曲線の局所環は DVR で、位数と一意化元が定まる。</li>
                    <li>曲線の真の閉部分集合は有限である。</li>
                    <li>平面射影曲線の非特異性は、偏微分で判定できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
