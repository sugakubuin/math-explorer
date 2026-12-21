import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function HammingDistanceAndParameters() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見たように、誤りを訂正するには、符号語どうしが十分に「離れて」いる必要があります。送った符号語 <InlineMath math="c" /> に少しの誤りが入っても、受け取った語が、別の符号語よりも <InlineMath math="c" /> に近ければ、元の符号語を言い当てられるからです。そのためには、2 つの語の「近さ」を測る尺度が必要です。</p>

            <p className="leading-relaxed">この節では、2 つの語で異なる位置の個数であるハミング距離を定め、これが距離の公理を満たすことを確かめます。続いて、符号のどの 2 つの符号語も、この距離でどれだけ離れているかを表す最小距離と、符号の大きさを表す記号 <InlineMath math="(n, M, d)_q" />、<InlineMath math="[n, k, d]_q" /> を導入します。最後に、2 元対称通信路での最尤復号が、受信語に最も近い符号語を選ぶことと一致することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミング距離</h2>

            <p className="leading-relaxed">長さ <InlineMath math="n" /> の 2 つの語を、同じ位置どうしで比べ、異なる位置の個数を数えたものを、ハミング距離とよびます。通信路で反転した記号の個数が、そのまま、送った語と受け取った語の距離になります。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (ハミング距離とハミング重み)">
                <p>アルファベット <InlineMath math="A" /> 上の長さ <InlineMath math="n" /> の語 <InlineMath math="x = (x_1, \ldots, x_n)" />、<InlineMath math="y = (y_1, \ldots, y_n)" /> に対して、異なる位置の個数</p>
                <BlockMath math="d(x, y) = \bigl| \{ i : x_i \ne y_i \} \bigr|" />
                <p>を、<b>ハミング距離（Hamming distance）</b>という。<InlineMath math="A" /> に元 <InlineMath math="0" /> が指定されているときは、<InlineMath math="x" /> の零でない成分の個数を、<InlineMath math="x" /> の<b>ハミング重み（Hamming weight）</b>とよび、<InlineMath math="\mathrm{wt}(x)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (ハミング距離と重みの計算)">
                <p>2 元の語 <InlineMath math="10110" /> と <InlineMath math="11011" /> を位置ごとに比べると、2、3、5 番目が異なるので <InlineMath math="d(10110, 11011) = 3" /> である。重みは <InlineMath math="\mathrm{wt}(10110) = 3" />、<InlineMath math="\mathrm{wt}(11011) = 4" /> である。</p>
                <p className="mt-2"><InlineMath math="A = \{0, 1, 2\}" /> の語 <InlineMath math="1201" /> と <InlineMath math="1021" /> では、2、3 番目が異なるので距離は <InlineMath math="2" /> である。重みは、零でない成分を数えて <InlineMath math="\mathrm{wt}(1201) = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ハミング距離が、「距離」とよぶにふさわしい性質をもつことを確かめます。特に三角不等式は、あとで、半径 <InlineMath math="t" /> の球が交わらないことを示すときに使います。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (ハミング距離は距離の公理を満たす)">
                <p>任意の語 <InlineMath math="x, y, z \in A^n" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &d(x, y) \ge 0, \quad d(x, y) = 0 \Leftrightarrow x = y \\ &d(x, y) = d(y, x) \\ &d(x, z) \le d(x, y) + d(y, z) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非負性と対称性は、定義から明らかである。<InlineMath math="d(x, y) = 0" /> は、異なる位置がないこと、つまり <InlineMath math="x = y" /> と同値である。</p>
                <p className="mt-2">三角不等式を示す。位置 <InlineMath math="i" /> で <InlineMath math="x_i \ne z_i" /> ならば、<InlineMath math="x_i \ne y_i" /> か <InlineMath math="y_i \ne z_i" /> の少なくとも一方が成り立つ。よって、<InlineMath math="x" /> と <InlineMath math="z" /> が異なる位置の集合は、<InlineMath math="x" /> と <InlineMath math="y" /> が異なる位置の集合と、<InlineMath math="y" /> と <InlineMath math="z" /> が異なる位置の集合の、和集合に含まれる。個数を比べて、<InlineMath math="d(x, z) \le d(x, y) + d(y, z)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">三角不等式で等号が成り立つ場合と、成り立たない場合を、2 元の短い語で見てみましょう。</p>

            <ContentBox type="example" title="Example 1.2-2 (三角不等式の等号)">
                <p><InlineMath math="x = 000" />、<InlineMath math="y = 100" />、<InlineMath math="z = 110" /> とすると、<InlineMath math="d(x, z) = 2 = 1 + 1 = d(x, y) + d(y, z)" /> で等号が成り立つ。<InlineMath math="y" /> が、<InlineMath math="x" /> から <InlineMath math="z" /> への「途中」にあるからである。</p>
                <p className="mt-2"><InlineMath math="x = 000" />、<InlineMath math="y = 011" />、<InlineMath math="z = 110" /> とすると、<InlineMath math="d(x, z) = 2" /> で、<InlineMath math="d(x, y) + d(y, z) = 2 + 2 = 4" /> なので、狭義の不等式になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小距離と符号のパラメータ</h2>

            <p className="leading-relaxed">符号の中の、最も近い 2 つの符号語の距離が、その符号の誤り訂正の能力を決めます。これを最小距離とよび、符号の大きさと合わせて、符号の「大きさ」を表す標準的な記号を導入します。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (最小距離と符号のパラメータ)">
                <p>符号語が 2 個以上ある符号 <InlineMath math="C" /> に対して、異なる符号語どうしの距離の最小値</p>
                <BlockMath math="d(C) = \min \{ d(x, y) : x, y \in C,\ x \ne y \}" />
                <p>を、<InlineMath math="C" /> の<b>最小距離（minimum distance）</b>という。長さ <InlineMath math="n" />、符号語の個数 <InlineMath math="M" />、最小距離 <InlineMath math="d" /> の <InlineMath math="q" /> 元符号を、<b><InlineMath math="(n, M, d)_q" /> 符号</b>という。<InlineMath math="k = \log_q M" /> を<b>情報記号数（dimension）</b>とよび、<InlineMath math="k" /> が整数のとき、<InlineMath math="(n, M, d)_q" /> 符号を <InlineMath math="[n, k, d]_q" /> 符号とも書く。<InlineMath math="q = 2" /> のときは添え字を省く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (小さい符号のパラメータ)">
                <p>(1) 3 回繰り返し符号 <InlineMath math="\{000, 111\}" /> は、<InlineMath math="d(000, 111) = 3" /> なので <InlineMath math="(3, 2, 3)" /> 符号であり、<InlineMath math="[3, 1, 3]" /> とも書ける。</p>
                <p className="mt-2">(2) 長さ 3 の偶数重み符号 <InlineMath math="\{000, 011, 101, 110\}" /> は、どの 2 語も距離が 2 以上で、<InlineMath math="[3, 2, 2]" /> 符号である。</p>
                <p className="mt-2">(3) 長さ 3 の語全体 <InlineMath math="\mathbb{F}_2^3" /> は、隣り合う語の距離が 1 なので、<InlineMath math="[3, 3, 1]" /> 符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">長さ 3 の語を立方体の頂点に並べると、ハミング距離は、辺をたどる最短の道の長さになります。(1) の 2 つの符号語は、立方体の向かい合う頂点で、最も離れています。</p>

            <Figure label="Figure 1.2-1" caption={<>長さ 3 の語を立方体の頂点に並べた図。ハミング距離は、辺をたどる最短の道の長さである。赤い頂点が、Example 1.2-3 (1) の符号語 <InlineMath math="000, 111" />。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">次に、2 元対称通信路で、受信語から送信された符号語を推定するとき、どの符号語を選べばよいかを考えます。受信語 <InlineMath math="y" /> を受け取ったとき、確率 <InlineMath math="P(y \mid c)" /> が最大になる符号語 <InlineMath math="c" /> を選ぶ方法を<b>最尤（さいゆう）復号（maximum likelihood decoding、ML 復号）</b>といいます。符号語がすべて同じ確率で送られるとき、これは、誤り確率が最小になる復号です。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (最尤復号と最近傍復号)">
                <p><InlineMath math="\mathrm{BSC}(p)" /> で、符号 <InlineMath math="C \subseteq \{0, 1\}^n" /> の符号語を送り、受信語 <InlineMath math="y" /> を受け取ったとする。このとき、最尤復号は、<InlineMath math="y" /> に最も近い符号語を選ぶ<b>最近傍復号（nearest neighbor decoding）</b>と一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号語 <InlineMath math="c" /> を送って <InlineMath math="y" /> を受け取る確率は、反転した記号が <InlineMath math="d(c, y)" /> 個、反転しなかった記号が <InlineMath math="n - d(c, y)" /> 個なので、次のようになる。</p>
                <BlockMath math="P(y \mid c) = p^{d(c, y)} (1 - p)^{n - d(c, y)}" />
                <p>これを書き直すと <InlineMath math="(1-p)^n \bigl( p/(1-p) \bigr)^{d(c, y)}" /> である。<InlineMath math="0 < p/(1-p) < 1" /> なので、<InlineMath math="P(y \mid c)" /> は <InlineMath math="d(c, y)" /> について狭義単調減少である。よって、<InlineMath math="P(y \mid c)" /> を最大にする <InlineMath math="c" /> は、<InlineMath math="d(c, y)" /> を最小にする <InlineMath math="c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な符号で、最近傍復号と、尤度（ゆうど）の比を計算してみましょう。</p>

            <ContentBox type="example" title="Example 1.2-4 (最近傍復号の計算)">
                <p>長さ 5 の符号 <InlineMath math="C = \{00000, 11100, 00111, 11011\}" /> を考える。符号語どうしの距離は、<InlineMath math="d(00000, 11100) = 3" />、<InlineMath math="d(00000, 00111) = 3" />、<InlineMath math="d(00000, 11011) = 4" />、<InlineMath math="d(11100, 00111) = 4" />、<InlineMath math="d(11100, 11011) = 3" />、<InlineMath math="d(00111, 11011) = 3" /> なので、最小距離は <InlineMath math="3" /> であり、<InlineMath math="C" /> は <InlineMath math="(5, 4, 3)" /> 符号である。</p>
                <p className="mt-2">受信語 <InlineMath math="y = 10100" /> との距離は、<InlineMath math="00000" /> から <InlineMath math="2" />、<InlineMath math="11100" /> から <InlineMath math="1" />、<InlineMath math="00111" /> から <InlineMath math="3" />、<InlineMath math="11011" /> から <InlineMath math="4" /> である。最も近いのは <InlineMath math="11100" /> なので、そう復号する。</p>
                <p className="mt-2"><InlineMath math="p = 0.1" /> のとき、<InlineMath math="11100" /> を送った確率は <InlineMath math="0.1 \times 0.9^4 = 0.06561" />、<InlineMath math="00000" /> を送った確率は <InlineMath math="0.1^2 \times 0.9^3 = 0.00729" /> で、比は <InlineMath math="9" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、2 元対称通信路では、復号とは、符号語の中から受信語に最も近いものを探す作業です。ただし、符号語の個数が多いと、すべての符号語との距離を比べるのは大変です。第 2 章以降で、符号に代数的な構造を入れて、この探索を効率よく行う方法を調べます。</p>

            <ContentBox type="remark" title="ハミング距離以外の距離と、他の通信路">
                <p>ここで使ったハミング距離は、記号が反転する通信路（記号ごとの誤り）に適した尺度です。通信路が違えば、別の尺度が適切になります。たとえば、記号の「ずれ」の大きさが問題になる通信路では、記号を整数とみなした差の絶対値を使うリー距離（Lee distance）が使われます。また、記号が連続して化けるバースト誤りには、第 6 章で扱うリード＝ソロモン符号のように、記号をまとめて 1 つの大きな記号とみなす符号が強いことが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ハミング距離が距離の公理を満たすこと、符号のパラメータ <InlineMath math="(n, M, d)_q" /> と <InlineMath math="[n, k, d]_q" />、そして最尤復号が最近傍復号と一致することを確かめました。次の節では、最小距離から、符号が訂正・検出できる誤りの個数がわかることを示します。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハミング距離 <InlineMath math="d(x, y)" /> は、異なる位置の個数で、距離の公理を満たす（Definition 1.2-1、Proposition 1.2-1）。</li>
                    <li>最小距離 <InlineMath math="d(C)" /> と符号の大きさで、符号を <InlineMath math="(n, M, d)_q" />、<InlineMath math="[n, k, d]_q" /> と表す（Definition 1.2-2）。</li>
                    <li><InlineMath math="\mathrm{BSC}(p)" /> での最尤復号は、最近傍復号と一致する（Proposition 1.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
