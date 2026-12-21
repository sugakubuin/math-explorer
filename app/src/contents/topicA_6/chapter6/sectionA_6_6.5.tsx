import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ListDecodingOverview() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最小距離 <InlineMath math="d" /> の符号は、誤りが <InlineMath math="\lfloor (d - 1)/2 \rfloor" /> 個以下なら、一意に訂正できます。誤りがそれより多いと、受信語の近くに符号語が複数あり、どれが送られたかを 1 つに決められなくなります。しかし、候補を 1 つに絞らず、近くの符号語を全部出力する、という復号を考えることもできます。これが、リスト復号です。</p>

            <p className="leading-relaxed">この節では、リスト復号を定義し、一意復号の半径を超えると、一般にリストが複数になることを示します。そのうえで、RS 符号に対して、一意復号の半径を超えて訂正する、グルス＝スダン（Guruswami–Sudan）の方法の原理を、補間と根の個数の議論として述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リスト復号</h2>

            <ContentBox type="definition" title="Definition 6.5-1 (リスト復号)">
                <p>符号 <InlineMath math="C" /> と、受信語 <InlineMath math="r" /> に対し、<InlineMath math="d(r, c) \le \tau" /> を満たす符号語 <InlineMath math="c \in C" /> をすべて出力する復号を、半径 <InlineMath math="\tau" /> の<b>リスト復号</b>という。出力される符号語の個数が、すべての <InlineMath math="r" /> について <InlineMath math="L" /> 以下であるとき、リストの大きさが <InlineMath math="L" /> 以下であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (RS_5(4, 2) のリスト)">
                <p>評価点 <InlineMath math="1, 2, 3, 4" /> の <InlineMath math="\mathrm{RS}_5(4, 2)" /> は、<InlineMath math="[4, 2, 3]_5" /> 符号で、一意に訂正できる誤りは 1 個以下である。受信語 <InlineMath math="r = (0, 1, 0, 0)" /> を考える。</p>
                <p className="mt-2">距離 1 以内の符号語は、<InlineMath math="(0, 0, 0, 0)" /> の 1 個だけである。距離 2 以内には、次の 4 個がある。</p>
                <BlockMath math="\begin{aligned} (0, 0, 0, 0)\quad &(\text{距離 } 1), \\ (0, 1, 2, 3),\ (4, 1, 3, 0),\ (2, 1, 0, 4)\quad &(\text{距離 } 2) \end{aligned}" />
                <p>半径 2 のリスト復号では、4 個の符号語が出力される。</p>
            </ContentBox>

            <p className="leading-relaxed">半径が一意復号の限界を超えると、リストが複数になる受信語が、必ず存在します。これは、RS 符号に限らず、すべての符号について成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (一意復号の限界)">
                <p>最小距離 <InlineMath math="d" /> の符号と、整数 <InlineMath math="\tau > (d - 1)/2" /> に対し、距離 <InlineMath math="\tau" /> 以内に 2 個以上の符号語がある受信語が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>距離 <InlineMath math="d" /> の 2 つの符号語 <InlineMath math="c_1, c_2" /> をとる。両者が異なる <InlineMath math="d" /> 個の座標のうち、<InlineMath math="\lceil d/2 \rceil" /> 個では <InlineMath math="c_2" /> の値を、残りの <InlineMath math="\lfloor d/2 \rfloor" /> 個では <InlineMath math="c_1" /> の値をとり、ほかの座標では <InlineMath math="c_1 = c_2" /> の値をとった語を <InlineMath math="r" /> とする。</p>
                <p className="mt-2">このとき、<InlineMath math="d(r, c_1) = \lceil d/2 \rceil" />、<InlineMath math="d(r, c_2) = \lfloor d/2 \rfloor" /> で、どちらも <InlineMath math="\lceil d/2 \rceil" /> 以下である。<InlineMath math="\tau > (d - 1)/2" /> は、整数 <InlineMath math="\tau" /> について <InlineMath math="\tau \ge \lceil d/2 \rceil" /> と同値なので、<InlineMath math="c_1, c_2" /> はどちらも距離 <InlineMath math="\tau" /> 以内にある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.5-2 (半径が大きいとリストも増える)">
                <p>Example 6.5-1 の符号で、<InlineMath math="d = 3" /> である。<InlineMath math="c_1 = (0, 0, 0, 0)" />、<InlineMath math="c_2 = (0, 1, 2, 3)" /> は距離 3 で、Proposition 6.5-1 の方法で作る受信語は、<InlineMath math="c_2" /> の値を 2 座標に、<InlineMath math="c_1" /> の値を 1 座標にとったもの、たとえば <InlineMath math="(0, 1, 2, 0)" /> である。</p>
                <p className="mt-2">符号語の全体は <InlineMath math="25" /> 個で、<InlineMath math="r = (0, 1, 0, 0)" /> から距離 3 以内にあるものは、<InlineMath math="1 + 3 + 11 = 15" /> 個である。半径を増やすほど、リストは急に大きくなり、半径が <InlineMath math="n - k = 2" /> を超えると、一般に意味のある復号ができなくなる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グルス＝スダン復号</h2>

            <p className="leading-relaxed">RS 符号のリスト復号は、次の 2 段階で行います。第 1 段階では、受信語の点 <InlineMath math="(a_i, r_i)" /> をすべて通る、二変数の多項式 <InlineMath math="Q(x, y)" /> を求めます。第 2 段階では、<InlineMath math="Q" /> を <InlineMath math="y" /> の多項式として因数分解し、<InlineMath math="y - f(x)" /> の形の因子から、符号語を取り出します。</p>

            <p className="leading-relaxed"><InlineMath math="Q(x, y) = \sum Q_{ab} x^a y^b" /> に対し、単項式 <InlineMath math="x^a y^b" /> の<b>重み付き次数</b>を <InlineMath math="a + (k - 1) b" /> と定めます。次数 <InlineMath math="k" /> 未満の多項式 <InlineMath math="f" /> を <InlineMath math="y" /> に代入すると、<InlineMath math="x^a f(x)^b" /> の次数が、重み付き次数以下になるからです。<InlineMath math="Q" /> が点 <InlineMath math="(a_i, r_i)" /> で<b>重複度 <InlineMath math="m" /> 以上で 0 になる</b>とは、<InlineMath math="Q(x + a_i, y + r_i)" /> が、全次数 <InlineMath math="m" /> 未満の単項式を含まないことをいいます。</p>

            <ContentBox type="lemma" title="Lemma 6.5-1 (補間多項式の存在)">
                <p><InlineMath math="n" /> 個の点 <InlineMath math="(a_i, r_i)" /> と重複度 <InlineMath math="m" />、重み付き次数 <InlineMath math="D" /> について、重み付き次数が <InlineMath math="D" /> 以下の単項式の個数を <InlineMath math="N(D)" /> とする。次が成り立つならば、各点で重複度 <InlineMath math="m" /> 以上で 0 になる、重み付き次数 <InlineMath math="D" /> 以下の、0 でない <InlineMath math="Q" /> が存在する。</p>
                <BlockMath math="N(D) > n\, \frac{m(m+1)}{2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q" /> の係数 <InlineMath math="Q_{ab}" /> は <InlineMath math="N(D)" /> 個の未知数である。1 つの点で重複度 <InlineMath math="m" /> 以上で 0 になる条件は、<InlineMath math="Q(x + a_i, y + r_i)" /> の、全次数 <InlineMath math="s + u < m" /> の <InlineMath math="m(m+1)/2" /> 個の係数が 0 になることで、各係数は <InlineMath math="Q_{ab}" /> の線形結合なので、<InlineMath math="m(m+1)/2" /> 本の同次の 1 次方程式である。</p>
                <p className="mt-2"><InlineMath math="n" /> 点で、方程式の本数は <InlineMath math="n\,m(m+1)/2" /> で、未知数の個数 <InlineMath math="N(D)" /> より少ない。未知数が方程式より多い同次の連立 1 次方程式は、0 でない解をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、<InlineMath math="Q" /> が、求める符号語に対応する因子をもつことを示します。受信語と多くの点で一致する多項式 <InlineMath math="f" /> があれば、<InlineMath math="Q(x, f(x))" /> が、次数に比べて根が多すぎて、0 になります。</p>

            <ContentBox type="lemma" title="Lemma 6.5-2 (一致点が多いと因子になる)">
                <p>次数 <InlineMath math="k" /> 未満の多項式 <InlineMath math="f" /> が、<InlineMath math="f(a_i) = r_i" /> を <InlineMath math="t" /> 個の <InlineMath math="i" /> で満たし、<InlineMath math="m t > D" /> ならば、<InlineMath math="y - f(x)" /> は <InlineMath math="Q(x, y)" /> を割り切る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x) = Q(x, f(x))" /> とおく。<InlineMath math="Q" /> の重み付き次数が <InlineMath math="D" /> 以下で、<InlineMath math="\deg f \le k - 1" /> なので、各項 <InlineMath math="x^a f(x)^b" /> の次数は <InlineMath math="a + (k-1)b \le D" /> で、<InlineMath math="\deg g \le D" /> である。</p>
                <p className="mt-2"><InlineMath math="f(a_i) = r_i" /> となる <InlineMath math="i" /> では、<InlineMath math="Q(x + a_i, y + r_i)" /> の各項は全次数 <InlineMath math="s + u \ge m" /> で、<InlineMath math="y" /> に <InlineMath math="f(x + a_i) - r_i" />（<InlineMath math="x" /> で割り切れる）を代入すると、各項が <InlineMath math="x^{s+u}" /> で割り切れる。したがって、<InlineMath math="g" /> は <InlineMath math="(x - a_i)^m" /> で割り切れ、<InlineMath math="g" /> の根は重複度を込めて <InlineMath math="mt > D" /> 個以上ある。次数が <InlineMath math="D" /> 以下の多項式が、<InlineMath math="D" /> 個を超える根をもつので、<InlineMath math="g = 0" /> である。<InlineMath math="g = Q(x, f(x)) = 0" /> は、<InlineMath math="y - f(x)" /> が <InlineMath math="K[x][y]" /> で <InlineMath math="Q" /> を割ることと同値である（剰余の定理）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="m = 1" /> の最も簡単な場合で、Example 6.5-1 の受信語に、この 2 段階を適用してみます。</p>

            <ContentBox type="example" title="Example 6.5-3 (m = 1 の補間)">
                <p><InlineMath math="k = 2" />、重み付き次数は <InlineMath math="a + b" /> である。<InlineMath math="D = 2" /> とすると、単項式は <InlineMath math="1, x, x^2, y, xy, y^2" /> の 6 個で、<InlineMath math="N(2) = 6 > n \cdot 1 = 4" /> なので、Lemma 6.5-1 により <InlineMath math="Q" /> が存在する。</p>
                <p className="mt-2">受信語 <InlineMath math="r = (0, 1, 0, 0)" /> の点は、<InlineMath math="(1, 0), (2, 1), (3, 0), (4, 0)" /> である。<InlineMath math="Q = y(y - 1) = y^2 - y" /> は、<InlineMath math="y = 0" /> の 3 点と、<InlineMath math="y = 1" /> の点 <InlineMath math="(2, 1)" /> で 0 になり、重み付き次数 2 の解である。</p>
                <p className="mt-2"><InlineMath math="Q" /> の因子は、<InlineMath math="y - 0" /> と <InlineMath math="y - 1" /> で、<InlineMath math="f = 0" /> と <InlineMath math="f = 1" /> である。<InlineMath math="t = 3" /> のとき、<InlineMath math="mt = 3 > D = 2" /> で、一致点が 3 個以上の <InlineMath math="f" /> は、因子である。<InlineMath math="f = 0" /> は、位置 1, 3, 4 で一致するので、出力される。<InlineMath math="f = 1" />（符号語 <InlineMath math="(1, 1, 1, 1)" />）は、位置 2 でしか一致しないので、除外される。</p>
            </ContentBox>

            <p className="leading-relaxed">この 2 つの補題を組み合わせると、復号できる誤りの個数が、一意復号の限界を超える条件が得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (グルス＝スダン復号)">
                <p><InlineMath math="m" /> を正の整数とする。受信語と <InlineMath math="t" /> 個以上の点で一致する、次数 <InlineMath math="k" /> 未満の多項式 <InlineMath math="f" /> は、次の条件のもとで、リストの大きさ <InlineMath math="D/(k-1)" /> 以下で求まる。ここで <InlineMath math="D" /> は、<InlineMath math="\sqrt{(k-1)\,n\,m(m+1)}" /> 以上の最小の整数である。</p>
                <BlockMath math="t \ge \sqrt{(k-1)\, n \left( 1 + \frac{1}{m} \right)} + \frac{1}{m}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>重み付き次数 <InlineMath math="D" /> 以下の単項式の個数は、<InlineMath math="b" /> を <InlineMath math="0, \ldots, B = \lfloor D/(k-1) \rfloor" /> に固定して数えると、次のようになる。</p>
                <BlockMath math="\begin{aligned} N(D) &= \sum_{b=0}^{B} \bigl( D - (k-1)b + 1 \bigr) \\ &= (B + 1)\left( D + 1 - \frac{(k-1)B}{2} \right) \\ &\ge (B+1)\frac{D + 2}{2} \\ &> \frac{D^2}{2(k-1)} \end{aligned}" />
                <p><InlineMath math="B + 1 > D/(k-1)" /> を使った。<InlineMath math="D \ge \sqrt{(k-1)\,n\,m(m+1)}" /> から <InlineMath math="D^2/(2(k-1)) \ge n\,m(m+1)/2" /> なので、Lemma 6.5-1 の条件が成り立ち、<InlineMath math="Q" /> が存在する。</p>
                <p className="mt-2"><InlineMath math="D < \sqrt{(k-1)\,n\,m(m+1)} + 1" /> で、仮定の不等式の両辺を <InlineMath math="m" /> 倍すると、<InlineMath math="m t \ge \sqrt{(k-1)\,n\,m(m+1)} + 1 > D" /> である。したがって、Lemma 6.5-2 により、一致点が <InlineMath math="t" /> 個以上の <InlineMath math="f" /> について、<InlineMath math="y - f(x)" /> は <InlineMath math="Q" /> の因子である。<InlineMath math="Q" /> の <InlineMath math="y" /> についての次数は、<InlineMath math="(k-1)b \le D" /> から <InlineMath math="D/(k-1)" /> 以下で、因子の個数もこれ以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.5-4 (n = 64, k = 16 での復号半径)">
                <p><InlineMath math="n = 64" />、<InlineMath math="k = 16" /> とする。一意復号の半径は <InlineMath math="(n - k)/2 = 24" /> である。<InlineMath math="(k-1)\,n = 960" /> で、<InlineMath math="\sqrt{960} \approx 30.98" /> である。</p>
                <p className="mt-2"><InlineMath math="m = 1" /> では、<InlineMath math="t \ge \sqrt{1920} + 1 \approx 44.8" /> で、<InlineMath math="t \ge 45" />、誤りは <InlineMath math="64 - 45 = 19" /> 個以下で、一意復号より弱い。<InlineMath math="m = 10" /> では、<InlineMath math="t \ge \sqrt{1056} + 0.1 \approx 32.6" /> で、<InlineMath math="t \ge 33" />、誤りは 31 個以下である。<InlineMath math="m \to \infty" /> の極限では、<InlineMath math="t > \sqrt{960}" /> から <InlineMath math="t \ge 31" /> で、誤りは 33 個以下まで訂正できる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="実用上の意義と多項式時間の復号">
                <p>グルス＝スダンの方法は、補間の段階が線形方程式の求解、因数分解の段階が <InlineMath math="y" /> に関する根の探索なので、どちらも多項式時間で実行できます。実用的な根の探索のアルゴリズムも知られています。</p>
                <p>復号半径は、符号化率 <InlineMath math="R = k/n" /> が小さいほど、一意復号の半径との差が大きくなります。極限で、グルス＝スダンの半径は <InlineMath math="n(1 - \sqrt{R})" /> に近づき、一意復号の <InlineMath math="n(1 - R)/2" /> を上回ります。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、RS 符号を定義し、MDS 性、BCH 符号との関係、ユークリッドの互除法による復号、そして、リスト復号を述べました。次の章では、現代の通信や記憶装置で使われる符号と、量子情報への広がりを、概観します。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一意復号の半径を超えると、複数の符号語が近くにある受信語が存在する（Proposition 6.5-1）。</li>
                    <li>グルス＝スダン復号は、補間（Lemma 6.5-1）と、一致点の個数による因子の判定（Lemma 6.5-2）による。</li>
                    <li>一致点の個数 <InlineMath math="t" /> が <InlineMath math="\sqrt{(k-1)n}" /> 付近を超えれば、多項式時間でリストが求まり、一意復号より多くの誤りを訂正できる（Theorem 6.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
