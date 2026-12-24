import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9b } from '../figures/Figures';

export default function SimplexMethodProcedure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章で、LP の最適解は、基底実行可能解（頂点）の中にあることが分かりました。頂点は有限個ですが、その数は <InlineMath math="\binom{n}{m}" /> のように急速に増えるので、すべてを調べるのは現実的ではありません。単体法（simplex method）は、ある頂点から出発して、目的関数が減るように、隣の頂点へ次々と移ることで、最適な頂点に到達する方法です。1947 年にダンツィクが考案しました。</p>

            <p className="leading-relaxed">この節では、単体法の 1 回の移動の手順を調べます。基底を決めると、目的関数と基底変数が非基底変数の式で書けるので、そこから縮小費用係数が定まります。縮小費用係数が負の変数を非基底から基底に入れ（入基底変数）、制約を破らないぎりぎりまで動かして、基底から出る変数（出基底変数）を決めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底表現と縮小費用係数</h2>

            <p className="leading-relaxed">標準形の LP を、第1章と同じく <InlineMath math="A \in \mathbb{R}^{m \times n}" />（階数 <InlineMath math="m" />）で考えます。基底 <InlineMath math="B" /> を固定すると、制約 <InlineMath math="Ax = b" /> から、基底変数 <InlineMath math="x_B" /> が非基底変数 <InlineMath math="x_N" /> の関数として決まります。</p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (基底表現)">
                <p>基底 <InlineMath math="B" /> について、<InlineMath math="Ax = b" /> を満たす <InlineMath math="x" /> は、次を満たす。</p>
                <BlockMath math="\begin{aligned} x_B &= A_B^{-1} b - A_B^{-1} A_N x_N, \\ c^{\top} x &= c_B^{\top} A_B^{-1} b + \bigl( c_N^{\top} - c_B^{\top} A_B^{-1} A_N \bigr) x_N \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Ax = A_B x_B + A_N x_N = b" /> に左から <InlineMath math="A_B^{-1}" /> をかけると、第 1 式を得る。目的関数 <InlineMath math="c^{\top} x = c_B^{\top} x_B + c_N^{\top} x_N" /> の <InlineMath math="x_B" /> に第 1 式を代入すると、<InlineMath math="c_B^{\top} A_B^{-1} b - c_B^{\top} A_B^{-1} A_N x_N + c_N^{\top} x_N" /> となり、第 2 式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第 2 式の <InlineMath math="x_N" /> の係数が、非基底変数を少し増やしたとき、目的関数がどれだけ変わるかを教えてくれます。これに名前をつけます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (縮小費用係数)">
                <p>基底 <InlineMath math="B" /> と非基底変数の添字 <InlineMath math="j \in N" /> に対して、次で定まる値を<b>縮小費用係数</b>（reduced cost）という。</p>
                <BlockMath math="\bar{c}_j = c_j - c_B^{\top} A_B^{-1} a_j" />
                <p>ここで <InlineMath math="a_j" /> は <InlineMath math="A" /> の第 <InlineMath math="j" /> 列である。基底変数 <InlineMath math="j \in B" /> については <InlineMath math="\bar{c}_j = 0" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (縮小費用係数の計算)">
                <p>Example 1.1-1 を標準形にした問題（<InlineMath math="c = (-3, -4, 0, 0)^{\top}" />、<InlineMath math="A = \begin{pmatrix} 1 & 2 & 1 & 0 \\ 3 & 2 & 0 & 1 \end{pmatrix}" />、<InlineMath math="b = (8, 12)^{\top}" />）で、基底 <InlineMath math="B = \{3, 4\}" /> をとる。<InlineMath math="A_B = I" />、<InlineMath math="c_B = (0, 0)^{\top}" /> なので、縮小費用係数は次のとおりである。</p>
                <BlockMath math="\bar{c}_1 = c_1 - 0 = -3, \qquad \bar{c}_2 = c_2 - 0 = -4" />
                <p>基底解は <InlineMath math="x = (0, 0, 8, 12)" /> で、<InlineMath math="x_1" /> を 1 だけ増やすと目的関数は 3 減り、<InlineMath math="x_2" /> を 1 だけ増やすと 4 減る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">入基底変数と出基底変数</h2>

            <p className="leading-relaxed">縮小費用係数が負の非基底変数 <InlineMath math="x_j" /> を 0 から増やすと、目的関数は減ります。ただし、増やすにつれて基底変数も変わり、どれかが 0 に達すると、それ以上は増やせません。この「ぎりぎりまで増やす」操作が、頂点から頂点への移動に当たります。基底変数が変わる割合は <InlineMath math="u = A_B^{-1} a_j" /> で決まります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (単体法の 1 反復)">
                <p><InlineMath math="B" /> を基底、<InlineMath math="x" /> をその基底実行可能解とする。<InlineMath math="j \in N" /> で <InlineMath math="\bar{c}_j < 0" /> となるものをとり、<InlineMath math="u = A_B^{-1} a_j" /> とする。</p>
                <p>(1) <InlineMath math="u \le 0" /> ならば、LP は非有界である。</p>
                <p className="mt-2">(2) <InlineMath math="u" /> に正の成分があるならば、次のように <InlineMath math="t^{*}" /> と <InlineMath math="i^{*}" /> を定める。ただし <InlineMath math="u_i" /> は基底変数 <InlineMath math="i \in B" /> に対応する <InlineMath math="u" /> の成分である。</p>
                <BlockMath math="t^{*} = \min \Bigl\{ \frac{x_i}{u_i} \ \Bigm|\ i \in B, \ u_i > 0 \Bigr\} = \frac{x_{i^{*}}}{u_{i^{*}}}" />
                <p>このとき、<InlineMath math="x_j = t^{*}" />、<InlineMath math="x_i = x_i - t^{*} u_i" />（<InlineMath math="i \in B" />）、その他を 0 とした <InlineMath math="x'" /> は、基底 <InlineMath math="B' = (B \setminus \{ i^{*} \}) \cup \{ j \}" /> の基底実行可能解で、次が成り立つ。</p>
                <BlockMath math="c^{\top} x' = c^{\top} x + t^{*} \bar{c}_j \le c^{\top} x" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t \ge 0" /> に対し、<InlineMath math="x_j = t" />、他の非基底変数を 0 として、Lemma 2.1-1 により、<InlineMath math="x_B(t) = x_B - t u" /> が <InlineMath math="Ax = b" /> を満たす解である。目的関数の値は、同じ補題により <InlineMath math="c^{\top} x(t) = c^{\top} x + t \bar{c}_j" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="u \le 0" /> ならば、すべての <InlineMath math="t \ge 0" /> で <InlineMath math="x_B(t) \ge x_B \ge 0" /> なので、<InlineMath math="x(t)" /> は実行可能である。<InlineMath math="\bar{c}_j < 0" /> なので、<InlineMath math="t \to \infty" /> で目的関数は <InlineMath math="-\infty" /> に発散し、非有界である。</p>
                <p className="mt-2">(2) <InlineMath math="x_B - t u \ge 0" /> となる最大の <InlineMath math="t" /> は、<InlineMath math="u_i > 0" /> の成分で <InlineMath math="t \le x_i / u_i" /> を課したときの最小値 <InlineMath math="t^{*}" /> である（<InlineMath math="u_i \le 0" /> の成分は減らない）。したがって <InlineMath math="x' = x(t^{*})" /> は実行可能で、目的関数の式から <InlineMath math="c^{\top} x' = c^{\top} x + t^{*} \bar{c}_j" /> となる。<InlineMath math="x'_{i^{*}} = x_{i^{*}} - t^{*} u_{i^{*}} = 0" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="B'" /> が基底であること、すなわち <InlineMath math="a_j" /> と <InlineMath math="B" /> の <InlineMath math="i^{*}" /> 以外の列が一次独立であることを示す。<InlineMath math="a_j = A_B u = \displaystyle\sum_{i \in B} u_i a_i" /> で、<InlineMath math="u_{i^{*}} > 0" /> なので、この式から <InlineMath math="a_{i^{*}}" /> を <InlineMath math="a_j" /> と他の列で表せる。したがって、<InlineMath math="B'" /> の列は、<InlineMath math="B" /> の列と同じ空間を張り、本数が <InlineMath math="m" /> なので一次独立である。<InlineMath math="x'" /> の非基底変数は 0 で、基底 <InlineMath math="B'" /> の基底解と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">比率 <InlineMath math="x_i / u_i" /> を比べて、最小のものを選ぶ操作を<b>比率テスト</b>（ratio test）といいます。Example 2.1-1 の問題で、この反復を実際に実行します。</p>

            <ContentBox type="example" title="Example 2.1-2 (1 回目の反復)">
                <p><InlineMath math="B = \{3, 4\}" />、<InlineMath math="x = (0, 0, 8, 12)" /> から出発する。<InlineMath math="\bar{c}_2 = -4 < 0" /> なので <InlineMath math="j = 2" /> を入れる。<InlineMath math="u = A_B^{-1} a_2 = (2, 2)^{\top}" /> で、比率は <InlineMath math="x_3 / u_1 = 8/2 = 4" />、<InlineMath math="x_4 / u_2 = 12/2 = 6" /> である。最小は 4 で、出る変数は <InlineMath math="x_3" /> になり、<InlineMath math="B' = \{2, 4\}" /> である。新しい解は、<InlineMath math="x_2 = 4" />、<InlineMath math="x_4 = 12 - 4 \cdot 2 = 4" /> で、<InlineMath math="x' = (0, 4, 0, 4)" /> となり、目的関数は <InlineMath math="0 + 4 \cdot (-4) = -16" /> に減る。これは頂点 <InlineMath math="(0, 4)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単体法の全体の手順</h2>

            <p className="leading-relaxed">1 回の反復を繰り返すのが、単体法です。縮小費用係数がすべて 0 以上になったときに止まる、という停止条件の正しさは §2.3 で示します。ここでは手順を整理し、Example 2.1-2 の続きを実行します。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (単体法)">
                <p>標準形の LP と、初期の基底実行可能解（基底 <InlineMath math="B" />）に対して、次の操作を繰り返す方法を<b>単体法</b>（simplex method）という。</p>
                <p>(1) 縮小費用係数 <InlineMath math="\bar{c}_j" />（<InlineMath math="j \in N" />）を計算する。すべて 0 以上ならば停止する。</p>
                <p className="mt-2">(2) <InlineMath math="\bar{c}_j < 0" /> となる <InlineMath math="j" /> を 1 つ選び（入基底変数）、<InlineMath math="u = A_B^{-1} a_j" /> を計算する。</p>
                <p className="mt-2">(3) <InlineMath math="u \le 0" /> ならば、非有界として停止する。そうでなければ、比率テストで出基底変数 <InlineMath math="i^{*}" /> を決める。</p>
                <p className="mt-2">(4) <InlineMath math="B" /> を <InlineMath math="(B \setminus \{ i^{*} \}) \cup \{ j \}" /> に更新し、(1) に戻る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (単体法の実行)">
                <p>Example 2.1-2 の続きで、<InlineMath math="B = \{2, 4\}" />、<InlineMath math="A_B = \begin{pmatrix} 2 & 0 \\ 2 & 1 \end{pmatrix}" />、<InlineMath math="A_B^{-1} = \begin{pmatrix} 1/2 & 0 \\ -1 & 1 \end{pmatrix}" />、<InlineMath math="c_B = (-4, 0)^{\top}" /> である。<InlineMath math="A_B^{-1} a_1 = (1/2, 2)^{\top}" /> で、<InlineMath math="\bar{c}_1 = -3 - (-4)(1/2) = -1 < 0" />、<InlineMath math="j = 1" /> を入れる。比率は <InlineMath math="x_2 / (1/2) = 8" />、<InlineMath math="x_4 / 2 = 2" /> で、出るのは <InlineMath math="x_4" />、<InlineMath math="t^{*} = 2" /> である。新しい解は <InlineMath math="x_1 = 2" />、<InlineMath math="x_2 = 4 - 2 \cdot (1/2) = 3" /> で、<InlineMath math="x'' = (2, 3, 0, 0)" />、目的関数は <InlineMath math="-16 + 2 \cdot (-1) = -18" /> である。</p>
                <p className="mt-2">基底 <InlineMath math="B = \{1, 2\}" /> で、<InlineMath math="c_B^{\top} A_B^{-1} = (-3/2, -1/2)" /> なので、縮小費用係数は <InlineMath math="\bar{c}_3 = 0 + 3/2 = 3/2" />、<InlineMath math="\bar{c}_4 = 0 + 1/2 = 1/2" /> で、どちらも 0 以上である。単体法はここで停止し、最適値は <InlineMath math="-18" />、すなわち元の最大化問題で 18 である。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>単体法がたどる頂点の列。基底 <InlineMath math="\{3, 4\}" /> から <InlineMath math="\{2, 4\}" /> を経て <InlineMath math="\{1, 2\}" /> へ進み、目的関数の値（最小化の形）は <InlineMath math="0" />、<InlineMath math="-16" />、<InlineMath math="-18" /> と減り、<InlineMath math="(2, 3)" /> で止まる。</>}>
                <FigA9b />
            </Figure>

            <p className="leading-relaxed">単体法の手順と 2 回の反復を確かめました。実際に手で計算するときの書き方について、補足します。</p>

            <ContentBox type="remark" title="表計算としての単体法">
                <p>手計算では、上の計算を、<InlineMath math="[A \mid b]" /> に目的関数の行を加えた表（単体表、シンプレックス・タブロー）の掃き出しとして行います。1 回の反復は、表の 1 つの列を、掃き出し法で単位ベクトルにする操作に当たります。次の節で、この対応を詳しく調べます。縮小費用係数 <InlineMath math="3/2, 1/2" /> は、第3章で、制約の「価値」を表す双対変数として現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">1 回の反復で、基底の列が 1 本だけ入れ替わることが分かりました。次の節では、この入れ替えの計算を、行列の掃き出しとして効率よく実行する方法を調べます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基底 <InlineMath math="B" /> を決めると、基底変数と目的関数が非基底変数の式で書け、縮小費用係数 <InlineMath math="\bar{c}_j = c_j - c_B^{\top} A_B^{-1} a_j" /> が定まる。</li>
                    <li>縮小費用係数が負の変数を入基底変数に選び、比率テストで出基底変数を決めると、隣の基底実行可能解へ移れる。このとき目的関数は増えない。</li>
                    <li><InlineMath math="u = A_B^{-1} a_j \le 0" /> ならば、LP は非有界である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
