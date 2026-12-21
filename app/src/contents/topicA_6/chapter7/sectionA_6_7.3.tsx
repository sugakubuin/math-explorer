import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function AlgebraicGeometryCodes() {
    const th = 'border border-slate-300 dark:border-slate-600 px-4 py-1';
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">RS 符号の符号長は、体の元の個数 <InlineMath math="q" /> に抑えられていました。これは、評価する点が、直線 <InlineMath math="\mathbb{F}_q" /> の上の点に限られるからです。ゴッパは、直線のかわりに、代数曲線上の点で、関数を評価する符号を考えました。曲線上の <InlineMath math="\mathbb{F}_q" /> 有理点は、<InlineMath math="q" /> を超える個数あることがあり、より長い符号が得られます。これを、代数幾何符号（AG 符号）といいます。</p>

            <p className="leading-relaxed">この節では、最も簡単な例であるエルミート曲線で、AG 符号を具体的に作ります。そして、最小距離の下界を、多項式の次数の議論だけで、初等的に導きます。一般の理論（リーマン＝ロッホの定理）は、背景だけを紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルミート曲線上の符号</h2>

            <p className="leading-relaxed">以下、<InlineMath math="\mathbb{F}_4 = \{0, 1, \omega, \omega^2\}" />（<InlineMath math="\omega^2 + \omega + 1 = 0" />）上で考えます。曲線は、次の方程式で定まります。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (エルミート曲線)">
                <p><InlineMath math="\mathbb{F}_4" /> 上の<b>エルミート曲線</b>を、次の方程式で定める。</p>
                <BlockMath math="y^2 + y = x^3" />
                <p>この曲線の、<InlineMath math="\mathbb{F}_4" /> 上のアフィン点は 8 個である。関数 <InlineMath math="x" />、<InlineMath math="y" /> は、無限遠の 1 点で極をもち、その位数は、それぞれ 2 と 3 である。単項式 <InlineMath math="x^i y^j" />（<InlineMath math="j \le 1" />）の極の位数を <InlineMath math="\rho(x^i y^j) = 2i + 3j" /> とし、極の位数が <InlineMath math="m" /> 以下の関数の空間を、次のように書く。</p>
                <BlockMath math="L(m) = \operatorname{span}_{\mathbb{F}_4} \{\, x^i y^j \mid 2i + 3j \le m,\ j \le 1 \,\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (8 個の点)">
                <p><InlineMath math="x \in \mathbb{F}_4" /> について、<InlineMath math="x = 0" /> なら <InlineMath math="x^3 = 0" />、<InlineMath math="x \ne 0" /> なら <InlineMath math="x^3 = 1" /> である。また、<InlineMath math="y^2 + y" /> の値は、<InlineMath math="y = 0, 1" /> で 0、<InlineMath math="y = \omega, \omega^2" /> で <InlineMath math="\omega^2 + \omega = 1" /> である。したがって、<InlineMath math="x = 0" /> では <InlineMath math="y = 0, 1" />、<InlineMath math="x \ne 0" /> では <InlineMath math="y = \omega, \omega^2" /> で、次の 8 個の点が得られる。</p>
                <BlockMath math="\begin{aligned} &(0, 0),\ (0, 1),\ (1, \omega),\ (1, \omega^2), \\ &(\omega, \omega),\ (\omega, \omega^2),\ (\omega^2, \omega),\ (\omega^2, \omega^2) \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<><InlineMath math="\mathbb{F}_4" /> 上のエルミート曲線 <InlineMath math="y^2 + y = x^3" /> の 8 個のアフィン点。<InlineMath math="x \in \mathbb{F}_4" /> の各値の上に、ちょうど 2 点がある（Example 7.3-1）。</>}>
                <Fig7_3_1 />
            </Figure>

            <p className="leading-relaxed">AG 符号は、RS 符号と同じ発想で、関数を点で評価した値の並びを、符号語とします。RS 符号では、多項式の次数が制限されていましたが、ここでは、極の位数が制限されます。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (AG 符号)">
                <p>8 個の点 <InlineMath math="P_1, \ldots, P_8" /> の順序を決めて、次の写像で定まる符号を、<b>AG 符号</b> <InlineMath math="C(m)" /> という。</p>
                <BlockMath math="f \in L(m) \ \longmapsto\ \bigl( f(P_1), \ldots, f(P_8) \bigr) \in \mathbb{F}_4^{\,8}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (m = 4 の符号)">
                <p><InlineMath math="m = 4" /> では、<InlineMath math="2i + 3j \le 4" /> を満たす単項式は <InlineMath math="1, x, y, x^2" /> の 4 個で、次元 4 の <InlineMath math="[8, 4]_4" /> 符号が得られる。点を Example 7.3-1 の順に並べると、生成行列の各行は、次の各関数の値である。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}>関数</th>
                                <th className={th}>評価値</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className={th}><InlineMath math="1" /></td><td className={th}><InlineMath math="(1, 1, 1, 1, 1, 1, 1, 1)" /></td></tr>
                            <tr><td className={th}><InlineMath math="x" /></td><td className={th}><InlineMath math="(0, 0, 1, 1, \omega, \omega, \omega^2, \omega^2)" /></td></tr>
                            <tr><td className={th}><InlineMath math="y" /></td><td className={th}><InlineMath math="(0, 1, \omega, \omega^2, \omega, \omega^2, \omega, \omega^2)" /></td></tr>
                            <tr><td className={th}><InlineMath math="x^2" /></td><td className={th}><InlineMath math="(0, 0, 1, 1, \omega^2, \omega^2, \omega, \omega)" /></td></tr>
                        </tbody>
                    </table>
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小距離の下界</h2>

            <p className="leading-relaxed">RS 符号の最小距離は、多項式の根の個数が次数以下であることから出ました。AG 符号では、関数 <InlineMath math="f" /> の零点の個数が、極の位数以下であることを示せれば、同じ議論ができます。ここでは、<InlineMath math="f = a(x) + b(x)\,y" /> と、その共役 <InlineMath math="\bar f = a(x) + b(x)(y + 1)" /> の積（ノルム）が、<InlineMath math="x" /> だけの多項式になることを使います。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (AG 符号の最小距離)">
                <p><InlineMath math="m < 8" /> のとき、<InlineMath math="C(m)" /> の 0 でない符号語の重みは、<InlineMath math="8 - m" /> 以上である。すなわち、次が成り立つ。</p>
                <BlockMath math="d \ge n - m = 8 - m" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>0 でない <InlineMath math="f \in L(m)" /> は、<InlineMath math="f = a(x) + b(x)\,y" />（<InlineMath math="a, b \in \mathbb{F}_4[x]" />）と一意に書け、<InlineMath math="\max(2\deg a,\ 2\deg b + 3) \le m" /> である。<InlineMath math="y" /> の方程式 <InlineMath math="y^2 + y = x^3" /> のもう 1 つの解は <InlineMath math="y + 1" /> なので、<InlineMath math="\bar f = a + b(y + 1)" /> とおき、積を計算する。</p>
                <BlockMath math="\begin{aligned} N &= f \bar f \\ &= a^2 + ab\,(y + y + 1) + b^2 y(y + 1) \\ &= a^2 + ab + b^2 x^3 \in \mathbb{F}_4[x] \end{aligned}" />
                <p><InlineMath math="N" /> の次数を調べる。<InlineMath math="a^2" /> の次数は偶数、<InlineMath math="b^2 x^3" /> の次数は奇数なので、互いに打ち消し合わず、<InlineMath math="ab" /> の次数は、両者の大きい方以下である。したがって、<InlineMath math="\deg N = \max(2\deg a,\ 2\deg b + 3) \le m" /> である。<InlineMath math="f \ne 0" /> のとき、<InlineMath math="f, \bar f \ne 0" /> で、座標環は整域なので、<InlineMath math="N \ne 0" /> である。</p>
                <p className="mt-2"><InlineMath math="f" /> の零点の個数を数える。点 <InlineMath math="P = (x_0, y_0)" /> で <InlineMath math="f(P) = 0" /> なら、<InlineMath math="N(x_0) = f(P) \bar f(P) = 0" /> で、<InlineMath math="x_0" /> は <InlineMath math="N" /> の根である。各 <InlineMath math="x_0" /> の上には、2 点 <InlineMath math="(x_0, y_0), (x_0, y_0 + 1)" /> がある。<InlineMath math="f" /> がその 1 点だけで 0 になる場合は、<InlineMath math="x_0" /> は <InlineMath math="N" /> の根である。2 点とも 0 になる場合は、<InlineMath math="a(x_0) + b(x_0) y_0 = 0 = a(x_0) + b(x_0)(y_0 + 1)" /> から <InlineMath math="a(x_0) = b(x_0) = 0" /> で、<InlineMath math="N = a^2 + ab + b^2 x^3" /> の各項が <InlineMath math="(x - x_0)^2" /> で割り切れるので、<InlineMath math="x_0" /> は <InlineMath math="N" /> の重根である。</p>
                <p className="mt-2">どちらの場合も、<InlineMath math="x_0" /> の上の <InlineMath math="f" /> の零点の個数は、<InlineMath math="N" /> の <InlineMath math="x_0" /> での重複度以下である。したがって、零点の総数は、<InlineMath math="N" /> の根の重複度の和以下で、<InlineMath math="\deg N \le m" /> 以下である。<InlineMath math="m < 8" /> なので、零点は 8 個未満で、符号語は 0 でなく、重みは <InlineMath math="8 - m" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-3 (m = 4 と m = 5 の符号)">
                <p><InlineMath math="m = 4" /> の符号は、<InlineMath math="[8, 4]_4" /> で、Theorem 7.3-1 により <InlineMath math="d \ge 4" /> である。シングルトン限界は <InlineMath math="d \le 8 - 4 + 1 = 5" /> なので、<InlineMath math="d" /> は 4 か 5 である。<InlineMath math="4^4 = 256" /> 個の符号語の重みを、計算機ですべて調べると、最小の重みは 4 であった。</p>
                <p className="mt-2"><InlineMath math="m = 5" /> では、<InlineMath math="xy" />（極の位数 5）が加わり、次元 5 の <InlineMath math="[8, 5]_4" /> 符号が得られ、<InlineMath math="d \ge 3" /> である。同じく、<InlineMath math="4^5 = 1024" /> 個の符号語を調べると、最小の重みは 3 であった。いずれも、下界が、実際の最小距離に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="種数、リーマン＝ロッホの定理、漸近的に良い符号">
                <p>曲線には、種数 <InlineMath math="g" /> という整数が定まります。エルミート曲線 <InlineMath math="y^2 + y = x^3" /> の種数は 1 です。リーマン＝ロッホの定理により、AG 符号の次元は <InlineMath math="k \ge m - g + 1" /> と評価され、最小距離は <InlineMath math="d \ge n - m" /> です。したがって、パラメータは、シングルトン限界 <InlineMath math="n - k + 1" /> から、高々 <InlineMath math="g" /> だけ離れます。</p>
                <p>Example 7.3-3 では、<InlineMath math="m = 4" /> で <InlineMath math="k + d = 8" />、<InlineMath math="n + 1 - g = 8" /> です。RS 符号は、符号長 <InlineMath math="q = 4" /> 以下でしたが、この符号は <InlineMath math="n = 8" /> で、<InlineMath math="q" /> を超えています。</p>
                <p>種数が大きい曲線で、有理点の個数が種数に比べて十分多いものを使うと、ツファスマン＝ブラデュット＝ジンク（Tsfasman–Vlăduţ–Zink）が、<InlineMath math="q" /> が 49 以上の平方数のとき、ギルバート＝ヴァルシャモフの限界を超える漸近的に良い符号が得られることを示しました（証明は省きます）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、エルミート曲線上の AG 符号を作り、最小距離の下界を、ノルムの次数から導きました。最後の節では、量子情報の誤り訂正に進みます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>AG 符号は、曲線上の点で関数を評価した値の並びで、符号長が <InlineMath math="q" /> を超えられる（Definition 7.3-2）。</li>
                    <li>エルミート曲線 <InlineMath math="y^2 + y = x^3" /> 上の <InlineMath math="C(m)" /> は、<InlineMath math="m < 8" /> で <InlineMath math="d \ge 8 - m" /> である（Theorem 7.3-1）。</li>
                    <li>シングルトン限界との差は、曲線の種数で抑えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
