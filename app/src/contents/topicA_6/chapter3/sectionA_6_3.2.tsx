import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SingletonBoundAndMDS() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ハミング限界は、球を詰めるという体積の議論で得られる、強いけれど、複雑な式の限界でした。これに対して、符号の最小距離 <InlineMath math="d" /> と次元 <InlineMath math="k" /> に、<InlineMath math="d \le n - k + 1" /> という、非常に単純な不等式があります。この限界は、1964 年にシングルトン（Singleton）が示したもので、証明は、座標を削除する、という 1 行の議論で済みます。</p>

            <p className="leading-relaxed">この節では、シングルトン限界を示し、その等号を達成する符号（MDS 符号）を定めます。MDS 符号は、与えられた検査記号の個数で、最小距離が最大になる、最良の符号です。第 6 章で扱うリード＝ソロモン符号が、その代表例です。この節では、MDS 符号が、生成行列や検査行列の言葉で、きれいに特徴づけられることと、2 元では自明なものしかないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シングルトン限界</h2>

            <p className="leading-relaxed">最小距離 <InlineMath math="d" /> の符号で、<InlineMath math="d - 1" /> 個の座標を取り除くと、残りの <InlineMath math="n - d + 1" /> 個の座標だけで、符号語が区別できます。取り除いた座標の個数が <InlineMath math="d - 1" /> なら、2 つの異なる符号語が、残りの座標ですべて一致することは、できないからです。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (シングルトン限界)">
                <p>最小距離 <InlineMath math="d" /> の <InlineMath math="q" /> 元符号について、次が成り立つ。</p>
                <BlockMath math="M \le q^{\,n - d + 1}" />
                <p>特に、線形符号 <InlineMath math="[n, k, d]_q" /> では、次が成り立つ。</p>
                <BlockMath math="d \le n - k + 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号 <InlineMath math="C" /> の語の、最初の <InlineMath math="d - 1" /> 個の座標を取り除く写像 <InlineMath math="\pi : C \to A^{n-d+1}" /> を考える。<InlineMath math="c \ne c'" /> の 2 語は、少なくとも <InlineMath math="d" /> 個の座標で異なるので、取り除いた <InlineMath math="d - 1" /> 個の座標のほかに、少なくとも 1 つ異なる座標が残る。したがって <InlineMath math="\pi(c) \ne \pi(c')" /> で、<InlineMath math="\pi" /> は単射である。像は <InlineMath math="A^{n-d+1}" /> に含まれるので、<InlineMath math="M \le q^{n-d+1}" /> である。線形符号では <InlineMath math="M = q^k" /> なので、<InlineMath math="k \le n - d + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これまでに出てきた符号で、不等式が、どれくらいきつい（等号に近い）かを見てみましょう。</p>

            <ContentBox type="example" title="Example 3.2-1 (シングルトン限界の確認)">
                <p>繰り返し符号 <InlineMath math="[n, 1, n]" /> は、<InlineMath math="d = n = n - 1 + 1" /> で等号が成り立つ。偶数重み符号 <InlineMath math="[n, n - 1, 2]" /> も <InlineMath math="d = 2 = n - (n - 1) + 1" /> で等号が成り立つ。</p>
                <p className="mt-2">ハミング符号 <InlineMath math="[7, 4, 3]" /> は、<InlineMath math="n - k + 1 = 4" /> に対して <InlineMath math="d = 3" /> なので、等号は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">シングルトン限界の等号を達成する符号は、与えられた <InlineMath math="n, k" /> で、最小距離が最大になる符号です。そのような符号を、次のようによびます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (MDS 符号)">
                <p><InlineMath math="[n, k, d]_q" /> 線形符号が、<InlineMath math="d = n - k + 1" /> を満たすとき、<b>MDS 符号（maximum distance separable code）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (MDS 符号の例)">
                <p>繰り返し符号 <InlineMath math="[n, 1, n]" />、偶数重み符号 <InlineMath math="[n, n - 1, 2]" />、語全体 <InlineMath math="\mathbb{F}_q^n = [n, n, 1]" /> は、いずれも MDS 符号である。これらを、<b>自明な MDS 符号</b>という。</p>
                <p className="mt-2">自明でない例として、3 元体 <InlineMath math="\mathbb{F}_3" /> 上の次の生成行列で定まる <InlineMath math="[4, 2, 3]_3" /> 符号がある（テトラコードとよばれる）。</p>
                <BlockMath math="G = \begin{pmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 2 \end{pmatrix}" />
                <p>情報 <InlineMath math="(a, b)" /> の符号語は <InlineMath math="(a, b, a + b, a + 2b)" /> で、<InlineMath math="(a, b) \ne (0, 0)" /> の 8 通りのそれぞれについて、4 つの成分のうち、ちょうど 1 つが 0 になる。したがって、8 個の零でない符号語の重みは、すべて 3 であり、<InlineMath math="d = 3 = 4 - 2 + 1" /> で MDS 符号である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">MDS 符号の性質</h2>

            <p className="leading-relaxed">MDS 符号は、生成行列と検査行列の列の言葉で、すっきり特徴づけられます。「どの <InlineMath math="k" /> 個の座標も、符号語の情報を決める」という、強い性質です。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (MDS 符号の特徴づけ)">
                <p><InlineMath math="[n, k, d]_q" /> 線形符号が、生成行列 <InlineMath math="G" />、検査行列 <InlineMath math="H" /> をもつとき、次の 3 条件は同値である。</p>
                <p>(1) <InlineMath math="C" /> は MDS 符号である（<InlineMath math="d = n - k + 1" />）。</p>
                <p>(2) <InlineMath math="G" /> のどの <InlineMath math="k" /> 個の列も一次独立である。</p>
                <p>(3) <InlineMath math="H" /> のどの <InlineMath math="n - k" /> 個の列も一次独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (3) の同値：Theorem 2.3-2 により、<InlineMath math="d \ge n - k + 1" /> は、<InlineMath math="H" /> のどの <InlineMath math="n - k" /> 個の列も一次独立であることと同値である。Theorem 3.2-1 により <InlineMath math="d \le n - k + 1" /> は常に成り立つので、これが MDS であることと同値である。</p>
                <p className="mt-2">(1) と (2) の同値：<InlineMath math="k" /> 個の座標の集合 <InlineMath math="S" /> に対し、<InlineMath math="G" /> の <InlineMath math="S" /> の列からなる <InlineMath math="k \times k" /> 行列を <InlineMath math="G_S" /> とする。情報 <InlineMath math="u" /> の符号語 <InlineMath math="uG" /> の <InlineMath math="S" /> の成分は <InlineMath math="uG_S" /> である。<InlineMath math="G_S" /> が正則であることは、<InlineMath math="uG_S = 0" /> ならば <InlineMath math="u = 0" /> であること、すなわち、<InlineMath math="S" /> の座標がすべて 0 の零でない符号語がないことと同値である。したがって (2) は、「零でない符号語は、どの <InlineMath math="k" /> 個の座標でも、同時には 0 にならない」と同値である。これは、零でない符号語の 0 の成分が、高々 <InlineMath math="k - 1" /> 個、つまり重みが <InlineMath math="n - k + 1" /> 以上であることと同値で、Theorem 2.1-1 により <InlineMath math="d \ge n - k + 1" /> と同値である。Theorem 3.2-1 と合わせて、(1) と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">先ほどのテトラコードで、(2) の条件を、実際に確かめてみましょう。</p>

            <ContentBox type="example" title="Example 3.2-3 (テトラコードの生成行列の列)">
                <p>Example 3.2-2 の <InlineMath math="G" /> の列は、<InlineMath math="c_1 = (1, 0)^T" />、<InlineMath math="c_2 = (0, 1)^T" />、<InlineMath math="c_3 = (1, 1)^T" />、<InlineMath math="c_4 = (1, 2)^T" /> である。任意の 2 列の組の行列式（<InlineMath math="\mathbb{F}_3" /> の値）は、次のとおり、6 つとも零でない。</p>
                <BlockMath math="\begin{aligned} \det(c_1,c_2) &= 1, & \det(c_1,c_3) &= 1, \\ \det(c_1,c_4) &= 2, & \det(c_2,c_3) &= -1 = 2, \\ \det(c_2,c_4) &= -1 = 2, & \det(c_3,c_4) &= 2 - 1 = 1 \end{aligned}" />
                <p>よって、どの 2 列も一次独立で、<InlineMath math="k = 2" /> の MDS 符号であることが確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">この特徴づけから、MDS 符号の双対も MDS 符号になる、という性質が従います。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (MDS 符号の双対)">
                <p><InlineMath math="C" /> が <InlineMath math="[n, k, n - k + 1]_q" /> の MDS 符号ならば、<InlineMath math="C^\perp" /> は <InlineMath math="[n, n - k, k + 1]_q" /> の MDS 符号である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> が MDS なので、Proposition 3.2-1 により、<InlineMath math="C" /> の検査行列 <InlineMath math="H" /> のどの <InlineMath math="n - k" /> 個の列も一次独立である。Theorem 2.6-1 により、<InlineMath math="H" /> は <InlineMath math="C^\perp" /> の生成行列である。<InlineMath math="C^\perp" /> は <InlineMath math="[n, n - k]" /> 符号であり、生成行列 <InlineMath math="H" /> のどの <InlineMath math="n - k" /> 個の列も一次独立なので、Proposition 3.2-1 (2) により、<InlineMath math="C^\perp" /> は MDS 符号である。最小距離は <InlineMath math="n - (n - k) + 1 = k + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">双対をとることで、自明な MDS 符号どうしが、どう結ばれているかを見てみましょう。</p>

            <ContentBox type="example" title="Example 3.2-4 (繰り返し符号と偶数重み符号)">
                <p>繰り返し符号 <InlineMath math="[n, 1, n]" /> の双対は、偶数重み符号 <InlineMath math="[n, n - 1, 2]" /> である（Example 2.6-1）。Proposition 3.2-2 から、繰り返し符号が MDS であることと、偶数重み符号が MDS であることは、同値である。実際、どちらも MDS である。</p>
            </ContentBox>

            <p className="leading-relaxed">では、MDS 符号は、自明なもの以外にも、いくらでもあるのでしょうか。2 元の場合には、そうではありません。</p>

            <ContentBox type="proposition" title="Proposition 3.2-3 (2 元の MDS 符号)">
                <p>2 元の <InlineMath math="[n, k, d]" /> 符号が MDS ならば、<InlineMath math="k \in \{0, 1, n - 1, n\}" />、すなわち、自明な MDS 符号である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="2 \le k \le n - 2" /> の 2 元 MDS 符号があったとして、矛盾を導く。Theorem 2.2-1 により、座標の並べ替えで、系統的生成行列 <InlineMath math="G = [I_k \mid P]" /> をもつと仮定してよい（並べ替えは MDS 性を変えない）。符号語 <InlineMath math="g_i" /> の、<InlineMath math="P" /> の部分は <InlineMath math="P" /> の第 <InlineMath math="i" /> 行で、<InlineMath math="g_i" /> の重みは <InlineMath math="n - k + 1" /> 以上なので、<InlineMath math="P" /> の第 <InlineMath math="i" /> 行の重みは <InlineMath math="n - k" /> 以上、つまり、<InlineMath math="P" /> の成分は、すべて 1 である。</p>
                <p className="mt-2">すると、<InlineMath math="k \ge 2" /> なので、第 1 行と第 2 行の和 <InlineMath math="g_1 + g_2" /> は、情報の部分の重みが 2、<InlineMath math="P" /> の部分は、すべての成分が <InlineMath math="1 + 1 = 0" /> なので重みが 0 であり、全体の重みは 2 である。ところが MDS 符号の最小距離は <InlineMath math="n - k + 1 \ge 3" />（<InlineMath math="k \le n - 2" />）なので、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題から、2 元では、期待されるパラメータの符号が存在しないことがわかります。</p>

            <ContentBox type="example" title="Example 3.2-5 ([5, 2, 4] の 2 元符号は存在しない)">
                <p>2 元の <InlineMath math="[5, 2, 4]" /> 符号は、<InlineMath math="d = 4 = 5 - 2 + 1" /> なので、存在すれば MDS 符号である。しかし <InlineMath math="k = 2" /> は <InlineMath math="2 \le k \le n - 2 = 3" /> を満たすので、Proposition 3.2-3 により、存在しない。同じ <InlineMath math="n, k" /> でも、符号の記号を 5 元以上の体にとると、MDS 符号が存在する（第 6 章）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="MDS 予想">
                <p><InlineMath math="q" /> 元の MDS 符号は、符号の記号の個数 <InlineMath math="q" /> が大きいときに、豊富に存在します。リード＝ソロモン符号（第 6 章）は、<InlineMath math="n \le q + 1" /> の MDS 符号を与えます。逆に、<InlineMath math="2 \le k \le n - 2" /> の MDS 符号の長さ <InlineMath math="n" /> は、<InlineMath math="q + 1" /> 以下（<InlineMath math="q" /> が偶数で <InlineMath math="k = 3" /> または <InlineMath math="k = q - 1" /> のときのみ <InlineMath math="q + 2" /> まで）であろう、というのが、MDS 予想です。<InlineMath math="q" /> が素数の場合は、2012 年にボール（Ball）によって証明されていますが、一般の <InlineMath math="q" /> では未解決です。この科目では、この予想を扱いません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、シングルトン限界を示し、その等号を達成する MDS 符号を定めて、行列の列の言葉で特徴づけました。2 元の MDS 符号は自明なものしかなく、非自明な MDS 符号は、大きい体の上で考える必要があります。次の節では、符号が存在することを保証する限界、ギルバート＝ヴァルシャモフ限界を調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シングルトン限界は <InlineMath math="d \le n - k + 1" /> で、座標を削除する写像が単射であることから従う（Theorem 3.2-1）。</li>
                    <li>等号を達成する符号が MDS 符号で、生成行列のどの <InlineMath math="k" /> 列も、検査行列のどの <InlineMath math="n - k" /> 列も一次独立である（Definition 3.2-1、Proposition 3.2-1）。</li>
                    <li>MDS 符号の双対は MDS 符号である（Proposition 3.2-2）。</li>
                    <li>2 元の MDS 符号は、自明なものしかない（Proposition 3.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
