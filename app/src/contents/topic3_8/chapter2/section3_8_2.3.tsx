import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EnumerationApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.2 で準備したバーンサイドの補題と彩色の不動点の公式（Proposition 2.2-1）を使って、具体的な数え上げ問題を解きます。手順はいつも同じです。対称性の群を決め、その元を共役類に分け、各共役類の元が部分の集合に定める巡回置換の個数を数えます。この節では、ネックレスや円順列のような 1 次元の問題と、正四面体や立方体の塗り分けのような立体の問題を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円順列とネックレス</h2>

            <p className="leading-relaxed">
                <InlineMath math="n" /> 個のビーズを円形に並べた輪（ネックレス）を考え、ビーズの位置を <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> で表します。回転だけで重なるものを同一視する場合は、巡回群 <InlineMath math="\langle r \rangle" />（<InlineMath math="r(x) = x + 1" />）が作用します。この場合は一般の公式が得られます。以下 <InlineMath math="\varphi(d)" /> は、<InlineMath math="1" /> 以上 <InlineMath math="d" /> 以下で <InlineMath math="d" /> と互いに素な整数の個数（オイラーの関数）を表します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (回転で同一視したネックレスの個数)">
                <p><InlineMath math="n" /> 個のビーズを <InlineMath math="k" /> 色で塗り、回転で重なるものを同一視すると、塗り方は</p>
                <BlockMath math="\frac{1}{n}\sum_{d \mid n}\varphi(d)\,k^{n/d}" />
                <p>通りである。和は <InlineMath math="n" /> の正の約数 <InlineMath math="d" /> すべてについてとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \leq i < n" /> について、回転 <InlineMath math="r^i(x) = x + i" /> の巡回置換の個数 <InlineMath math="c(r^i)" /> を求める。<InlineMath math="x" /> を含む巡回置換の台は <InlineMath math="x" /> の <InlineMath math="\langle r^i \rangle" />-軌道 <InlineMath math="x + \langle \overline{i} \rangle" /> であり、その大きさは <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> における <InlineMath math="\overline{i}" /> の位数 <InlineMath math="n/\gcd(i, n)" /> である（2-8 群論I の Proposition 2.3-2）。よって <InlineMath math="c(r^i) = \gcd(i, n)" /> である。</p>
                <p className="mt-4">次に、<InlineMath math="n" /> の約数 <InlineMath math="d" /> について、<InlineMath math="\gcd(i, n) = n/d" /> となる <InlineMath math="i" /> の個数を数える。このような <InlineMath math="i" /> は <InlineMath math="i = (n/d)j" />（<InlineMath math="0 \leq j < d" />）と書け、条件は <InlineMath math="\gcd(j, d) = 1" /> と同値なので、個数は <InlineMath math="\varphi(d)" /> である（<InlineMath math="d = 1" /> のときは <InlineMath math="i = 0" /> の 1 個で、<InlineMath math="\varphi(1) = 1" />）。Proposition 2.2-1 と Theorem 2.2-1 より</p>
                <BlockMath math="\frac{1}{n}\sum_{i=0}^{n-1}k^{\gcd(i, n)} = \frac{1}{n}\sum_{d \mid n}\varphi(d)\,k^{n/d}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                公式を使って、6 個のビーズの場合を計算します。
            </p>

            <ContentBox type="example" title="Example 2.3-1 (6 個のビーズの 2 色ネックレス：回転のみ)">
                <p><InlineMath math="n = 6" />、<InlineMath math="k = 2" /> とする。6 の約数は <InlineMath math="1, 2, 3, 6" /> で、<InlineMath math="\varphi" /> の値は <InlineMath math="1, 1, 2, 2" /> なので</p>
                <BlockMath math="\begin{aligned} &\frac{1}{6}(1 \cdot 2^6 + 1 \cdot 2^3 + 2 \cdot 2^2 + 2 \cdot 2^1) \\ &= \frac{64 + 8 + 8 + 4}{6} = 14 \end{aligned}" />
                <p>通りである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (6 個のビーズの 2 色ネックレス：裏返しも同一視)">
                <p>ネックレスは裏返すこともできるので、二面体群 <InlineMath math="D_6" />（位数 12）で同一視する。回転の寄与の和は Example 2.3-1 より 84 である。鏡映 <InlineMath math="x \mapsto -x + k" /> の不動点は <InlineMath math="2x \equiv k \pmod 6" /> の解である。<InlineMath math="k" /> が偶数なら解は 2 個（<InlineMath math="x = k/2, k/2 + 3" />）で、残りの 4 個が 2 組入れ替わるので <InlineMath math="c = 4" /> である。<InlineMath math="k" /> が奇数なら解はなく、6 個が 3 組入れ替わるので <InlineMath math="c = 3" /> である。よって</p>
                <BlockMath math="\frac{84 + 3 \cdot 2^4 + 3 \cdot 2^3}{12} = \frac{156}{12} = 13" />
                <p>通りである。回転のみの 14 通りより 1 通り少ないのは、回転では重ならないが裏返すと重なる組が 1 組あるからである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (4 個のビーズの 3 色ネックレス)">
                <p><InlineMath math="n = 4" />、<InlineMath math="k = 3" /> とする。回転 <InlineMath math="e, r, r^2, r^3" /> の巡回置換の個数は <InlineMath math="4, 1, 2, 1" />（Example 2.2-3）なので、回転のみなら</p>
                <BlockMath math="\frac{81 + 3 + 9 + 3}{4} = \frac{96}{4} = 24" />
                <p>通りである。裏返しも同一視すると、鏡映の巡回置換の個数は 3, 3, 2, 2（Example 2.2-4）なので</p>
                <BlockMath math="\frac{96 + 27 + 27 + 9 + 9}{8} = \frac{168}{8} = 21" />
                <p>通りである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                色の塗り分けでなく、異なるものを並べる円順列もバーンサイドの補題で理解できます。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (円順列と数珠順列)">
                <p><InlineMath math="n" /> 個の互いに異なる玉を円形に並べる。位置 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> への玉の割り当ては <InlineMath math="n!" /> 通りある。回転 <InlineMath math="r^i" />（<InlineMath math="i \neq 0" />）で変わらない並べ方は、位置 <InlineMath math="x" /> と <InlineMath math="x + i" /> に同じ玉が置かれることになるので存在しない。よって回転で同一視した並べ方（<b>円順列</b>）は</p>
                <BlockMath math="\frac{n! + 0 + \cdots + 0}{n} = (n - 1)!" />
                <p>通りである。<InlineMath math="n \geq 3" /> なら、どの鏡映も少なくとも 2 つの位置を入れ替えるので、やはり固定する並べ方はない。よって裏返しも同一視した並べ方（<b>数珠順列</b>）は <InlineMath math="n!/(2n) = (n - 1)!/2" /> 通りである。高校で学ぶこれらの公式は、すべての並べ方の軌道の大きさが <InlineMath math="|G|" /> に等しい特別な場合だったのである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">立体の彩色</h2>

            <p className="leading-relaxed">
                立体の塗り分けでは、まず回転群の構造を知る必要があります。正四面体の回転群は、頂点の置換として見ると交代群になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (正四面体の回転群)">
                <p>正四面体をそれ自身に重ねる回転全体のなす群 <InlineMath math="T" /> は、交代群 <InlineMath math="A_4" /> と同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> は 4 つの頂点に推移的に作用し、1 つの頂点を保つ回転は、その頂点と向かい合う面の中心を結ぶ軸のまわりの 3 つの回転だけなので、Theorem 1.4-1 より <InlineMath math="|T| = 4 \times 3 = 12" /> である。4 頂点をすべて固定する回転は、4 頂点が同じ平面上にないので空間全体を固定し、恒等変換に限る。よって頂点への作用は忠実であり、置換表現は <InlineMath math="T" /> から <InlineMath math="S_4" /> の位数 12 の部分群 <InlineMath math="H" /> への同型を与える。</p>
                <p className="mt-4"><InlineMath math="H" /> は <InlineMath math="S_4" /> の指数 2 の部分群なので正規部分群で、商群 <InlineMath math="S_4/H" /> は位数 2 である（2-8 群論I の Proposition 3.4-2）。よって任意の <InlineMath math="g \in S_4" /> について <InlineMath math="(gH)^2 = H" />、すなわち <InlineMath math="g^2 \in H" /> である。3-巡回置換 <InlineMath math="c" /> は <InlineMath math="c = c^4 = (c^2)^2" /> と書けるので <InlineMath math="c \in H" /> である。3-巡回置換全体は <InlineMath math="A_4" /> を生成する（2-8 群論I の Proposition 7.2-2）ので <InlineMath math="A_4 \subset H" /> であり、位数が等しいので <InlineMath math="H = A_4" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                回転を軸の種類で分類すると、塗り分けの数が計算できます。
            </p>

            <ContentBox type="example" title="Example 2.3-5 (正四面体の面の 3 色塗り)">
                <p>正四面体の 4 つの面を 3 色で塗り、回転で重なるものを同一視する。<InlineMath math="T" /> の 12 個の元は次の 3 種類に分かれる。</p>
                <p>(1) 恒等変換 1 個：4 つの面を固定するので <InlineMath math="c = 4" />、不動点は <InlineMath math="3^4 = 81" />。</p>
                <p>(2) 頂点と向かい合う面の中心を結ぶ軸のまわりの <InlineMath math="120^\circ, 240^\circ" /> の回転 8 個：軸上の面を固定し、残りの 3 面を巡回させるので <InlineMath math="c = 2" />、不動点は <InlineMath math="3^2 = 9" />。</p>
                <p>(3) 向かい合う 2 辺の中点を結ぶ軸のまわりの <InlineMath math="180^\circ" /> 回転 3 個：面を 2 組入れ替えるので <InlineMath math="c = 2" />、不動点は 9。</p>
                <p>よって塗り方は</p>
                <BlockMath math="\frac{81 + 8 \times 9 + 3 \times 9}{12} = \frac{180}{12} = 15" />
                <p>通りである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-6 (立方体の面の 2 色塗り)">
                <p>立方体の 6 つの面を 2 色で塗り、回転で重なるものを同一視する。回転群の位数は 24 であり（Example 1.4-1）、その元は次の 5 種類に分かれる。</p>
                <p>(1) 恒等変換 1 個：<InlineMath math="c = 6" />、不動点 <InlineMath math="2^6 = 64" />。</p>
                <p>(2) 向かい合う面の中心を結ぶ軸のまわりの <InlineMath math="90^\circ, 270^\circ" /> の回転 6 個：軸上の 2 面を固定し、側面 4 つを巡回させるので <InlineMath math="c = 3" />、不動点 8。</p>
                <p>(3) 同じ軸のまわりの <InlineMath math="180^\circ" /> 回転 3 個：軸上の 2 面を固定し、側面を 2 組入れ替えるので <InlineMath math="c = 4" />、不動点 16。</p>
                <p>(4) 向かい合う頂点を結ぶ軸のまわりの <InlineMath math="120^\circ, 240^\circ" /> の回転 8 個：面を 3 つずつ巡回させるので <InlineMath math="c = 2" />、不動点 4。</p>
                <p>(5) 向かい合う辺の中点を結ぶ軸のまわりの <InlineMath math="180^\circ" /> 回転 6 個：面を 3 組入れ替えるので <InlineMath math="c = 3" />、不動点 8。</p>
                <p>元の個数は <InlineMath math="1 + 6 + 3 + 8 + 6 = 24" /> で、すべての回転を数え尽くしている。よって塗り方は</p>
                <BlockMath math="\begin{aligned} &\frac{64 + 6 \times 8 + 3 \times 16 + 8 \times 4 + 6 \times 8}{24} \\ &= \frac{240}{24} = 10 \end{aligned}" />
                <p>通りである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                バーンサイドの補題は、塗り方の総数だけでなく、色ごとの個数まで記録する形に一般化できます。
            </p>

            <ContentBox type="remark" title="ポリアの数え上げ定理">
                <p>Example 2.3-6 で、「黒い面がちょうど 2 つの塗り方は何通りか」と問うこともできます。ポリア（1937 年）は、各元 <InlineMath math="g" /> の巡回置換の長さの情報を多項式（巡回指数）にまとめ、その変数に色の母関数を代入すると、色の使い方ごとの塗り方の個数が一度に得られることを示しました。これを<b>ポリアの数え上げ定理</b>といい、化学では異性体の個数の数え上げに使われています。バーンサイドの補題は、すべての色に重み 1 を与えた特別な場合にあたります。詳しくは組合せ論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「数え上げ問題への応用」の内容を、次にまとめます。次の第3章では「シローの定理」を学びます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>回転で同一視した <InlineMath math="n" /> 個のビーズの <InlineMath math="k" /> 色ネックレスは <InlineMath math="\displaystyle \frac{1}{n}\sum_{d \mid n}\varphi(d)k^{n/d}" /> 通りであり、裏返しも同一視するときは二面体群の鏡映の寄与を加える。</li>
                    <li>円順列 <InlineMath math="(n-1)!" /> と数珠順列 <InlineMath math="(n-1)!/2" /> は、恒等変換以外が不動点をもたない場合のバーンサイドの補題である。</li>
                    <li>正四面体の回転群は <InlineMath math="A_4" /> と同型であり、面の 3 色塗りは 15 通りである。</li>
                    <li>立方体の回転群（位数 24）の元を 5 種類に分けると、面の 2 色塗りは 10 通りである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
