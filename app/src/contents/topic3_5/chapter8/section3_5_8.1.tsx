import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HarmonicFunctionsIntro() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章では、楕円型方程式の代表であるラプラス方程式 <InlineMath math="\Delta u = 0" /> とポアソン方程式 <InlineMath math="\Delta u = f" /> を扱います。熱方程式の解が時間とともに落ち着いた先の定常状態は、ラプラス方程式を満たします。まず、その解である調和関数を定義し、基本的な例と性質を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定常状態では時間変化がないので、熱方程式の時間微分の項が消えます。重力や静電気のポテンシャルも、物質や電荷のない場所では同じ方程式に従います。そのため、この方程式は物理の広い範囲に現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">調和関数の定義</h2>

            <p className="leading-relaxed">
                <InlineMath math="\Omega" /> を <InlineMath math="\mathbb{R}^n" /> の開集合とします。
            </p>

            <ContentBox type="definition" title="Definition 8.1-1 (ラプラシアンと調和関数)">
                <p><InlineMath math="C^2" /> 関数 <InlineMath math="u" /> に対して</p>
                <BlockMath math="\Delta u = \sum_{i=1}^n\frac{\partial^2u}{\partial x_i^2}" />
                <p>を <InlineMath math="u" /> の<b>ラプラシアン</b>といい、<InlineMath math="\Delta u" />、<InlineMath math="\nabla^2u" /> と書く。<InlineMath math="\Omega" /> で <InlineMath math="\Delta u = 0" /> を満たす <InlineMath math="C^2" /> 関数を <InlineMath math="\Omega" /> 上の<b>調和関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (調和関数の例)">
                <p>(1) <InlineMath math="u = x^2 - y^2" /> は <InlineMath math="u_{xx} + u_{yy} = 2 - 2 = 0" /> である。</p>
                <p>(2) <InlineMath math="u = e^x\cos y" /> は <InlineMath math="u_{xx} = e^x\cos y" />、<InlineMath math="u_{yy} = -e^x\cos y" /> で調和である。</p>
                <p>(3) <InlineMath math="u = \log(x^2 + y^2)" /> は <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> で <InlineMath math="u_x = 2x/(x^2 + y^2)" />、<InlineMath math="u_{xx} = 2(y^2 - x^2)/(x^2 + y^2)^2" /> で、<InlineMath math="u_{yy}" /> はその符号を変えたものなので調和である。</p>
                <p>(4) <InlineMath math="n \ge 3" /> のとき <InlineMath math="u = |x|^{2-n}" /> は <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> で調和である（Proposition 8.1-1 で確かめる）。</p>
                <p>1 次関数と定数も調和である。一方 <InlineMath math="x^2 + y^2" /> は <InlineMath math="\Delta = 4" /> で調和でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                (3) と (4) は原点からの距離だけに依存する関数です。このような球対称な調和関数をすべて求めます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (球対称なラプラシアン)">
                <p><InlineMath math="r = |x|" /> とし、<InlineMath math="\varphi" /> を <InlineMath math="r > 0" /> で <InlineMath math="C^2" /> 級の関数とする。</p>
                <p>(1) <InlineMath math="u(x) = \varphi(r)" /> について <InlineMath math="\Delta u = \varphi'' + \frac{n - 1}{r}\varphi'" /> である。</p>
                <p>(2) <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> の球対称な調和関数は、定数 <InlineMath math="a, b" /> を用いて、<InlineMath math="n \ge 3" /> なら <InlineMath math="a + br^{2-n}" />、<InlineMath math="n = 2" /> なら <InlineMath math="a + b\log r" /> と書けるものに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\partial r/\partial x_i = x_i/r" /> なので <InlineMath math="u_{x_i} = \varphi'x_i/r" /> であり、さらに微分すると</p>
                <BlockMath math="u_{x_ix_i} = \varphi''\frac{x_i^2}{r^2} + \varphi'\Big(\frac{1}{r} - \frac{x_i^2}{r^3}\Big)" />
                <p>である。<InlineMath math="i" /> について和をとり <InlineMath math="\sum x_i^2 = r^2" /> を使うと <InlineMath math="\Delta u = \varphi'' + (n - 1)\varphi'/r" /> を得る。</p>
                <p>(2) (1) から <InlineMath math="\Delta u = r^{1-n}(r^{n-1}\varphi')'" /> なので、<InlineMath math="\Delta u = 0" /> は <InlineMath math="r^{n-1}\varphi' = C" />（定数）と同値である。<InlineMath math="\varphi' = Cr^{1-n}" /> を積分すると、<InlineMath math="n \ge 3" /> なら <InlineMath math="\varphi = a + br^{2-n}" />、<InlineMath math="n = 2" /> なら <InlineMath math="\varphi = a + b\log r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">具体的な境界値問題で使ってみます。</p>

            <p className="leading-relaxed">
                この結果を使うと、球殻での境界値問題が解けます。
            </p>

            <ContentBox type="example" title="Example 8.1-2 (球殻の定常温度)">
                <p>3 次元の球殻 <InlineMath math="1 < r < 2" /> で、内側の球面 <InlineMath math="r = 1" /> の温度を 1、外側 <InlineMath math="r = 2" /> を 0 に保つ。対称性から解を <InlineMath math="u = a + b/r" /> とおくと、<InlineMath math="a + b = 1" />、<InlineMath math="a + b/2 = 0" /> から <InlineMath math="b = 2" />、<InlineMath math="a = -1" /> で</p>
                <BlockMath math="u = \frac{2}{r} - 1" />
                <p>である。中間の <InlineMath math="r = 1.5" /> では <InlineMath math="u = 1/3" /> で、1 次元の場合の直線的な分布（中点で 1/2）より低い。外側ほど面積が大きく、熱が広がりやすいためである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2 次元の調和関数には、複素関数論という強力な道具があります。
            </p>

            <ContentBox type="remark" title="複素解析との接続">
                <p>正則関数 <InlineMath math="f = u + iv" /> の実部と虚部はコーシー＝リーマンの方程式 <InlineMath math="u_x = v_y" />、<InlineMath math="u_y = -v_x" /> を満たすので、<InlineMath math="u_{xx} + u_{yy} = v_{yx} - v_{xy} = 0" /> となり調和です（複素解析）。<InlineMath math="x^2 - y^2 = \mathrm{Re}\,z^2" />、<InlineMath math="\log(x^2 + y^2) = 2\,\mathrm{Re}\log z" /> はその例です。等角写像で領域を変形しても調和性が保たれるので、2 次元の境界値問題の多くは複素解析で解けます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">球対称な解と正則関数という2つの方法で、多くの具体例が手に入りました。次は、個々の例ではなく、すべての調和関数に共通する性質を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">解析性と無限回微分可能性</h2>

            <p className="leading-relaxed">
                調和関数は定義では <InlineMath math="C^2" /> 級ですが、実際にはそれよりはるかに滑らかです。2 次元では、正則関数との関係からこれがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (2 変数の調和関数の解析性)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^2" /> を開集合、<InlineMath math="u" /> を <InlineMath math="\Omega" /> 上の調和関数とする。各点 <InlineMath math="z_0 \in \Omega" /> を中心とし <InlineMath math="\Omega" /> に含まれる開円板 <InlineMath math="D" /> で、<InlineMath math="u" /> は正則関数の実部である。特に <InlineMath math="u" /> は <InlineMath math="C^\infty" /> 級であり、各点の近傍で <InlineMath math="x - x_0" />、<InlineMath math="y - y_0" /> の収束するべき級数で表される（実解析的である）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>共役調和関数。</b> <InlineMath math="P = -u_y" />、<InlineMath math="Q = u_x" /> とおくと <InlineMath math="Q_x - P_y = u_{xx} + u_{yy} = 0" /> である。円板 <InlineMath math="D" /> の中心 <InlineMath math="z_0" /> から点 <InlineMath math="(x, y)" /> まで、まず横に、次に縦に進む折れ線に沿って <InlineMath math="P\,dx + Q\,dy" /> を積分した値を <InlineMath math="v(x, y)" /> とする。<InlineMath math="Q_x = P_y" /> から、先に縦、次に横の順に進んでも同じ値になり（グリーンの定理）、<InlineMath math="v_x = P = -u_y" />、<InlineMath math="v_y = Q = u_x" /> である。</p>
                <p><b>正則関数。</b> <InlineMath math="f = u + iv" /> は <InlineMath math="C^1" /> 級でコーシー＝リーマンの方程式を満たすので、<InlineMath math="D" /> で正則である（複素解析）。</p>
                <p><b>展開。</b> 正則関数は <InlineMath math="D" /> でべき級数 <InlineMath math="f = \sum a_k(z - z_0)^k" /> に展開され、無限回微分可能である。<InlineMath math="u = \mathrm{Re}\,f" /> なので <InlineMath math="u" /> も <InlineMath math="C^\infty" /> 級である。また <InlineMath math="(z - z_0)^k = ((x - x_0) + i(y - y_0))^k" /> を二項展開すると、<InlineMath math="|x - x_0| + |y - y_0|" /> が収束半径より小さい範囲で級数は絶対収束するので、並べ替えて <InlineMath math="x - x_0" />、<InlineMath math="y - y_0" /> のべき級数が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な関数で、正則関数との対応とべき級数展開を見ます。
            </p>

            <ContentBox type="example" title="Example 8.1-3 (正則関数の実部としての調和関数)">
                <p>(1) <InlineMath math="e^z = e^x(\cos y + i\sin y)" /> なので <InlineMath math="e^x\cos y = \mathrm{Re}\,e^z" /> である。<InlineMath math="e^z = \sum z^k/k!" /> の実部をとると、原点の近くで</p>
                <BlockMath math="e^x\cos y = 1 + x + \frac{x^2 - y^2}{2} + \frac{x^3 - 3xy^2}{6} + \cdots" />
                <p>である。各次数の項がそれぞれ調和な多項式になっている。</p>
                <p>(2) <InlineMath math="z^3 = (x + iy)^3" /> を展開すると <InlineMath math="\mathrm{Re}\,z^3 = x^3 - 3xy^2" /> で、<InlineMath math="\Delta(x^3 - 3xy^2) = 6x - 6x = 0" /> と確かめられる。共役調和関数は <InlineMath math="\mathrm{Im}\,z^3 = 3x^2y - y^3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">2階微分までしか仮定していないのに、何回でも微分できることが従うのは、方程式の強い拘束力の現れです。熱方程式の平滑化と似た性質が、定常状態にも見られます。</p>

            <p className="leading-relaxed">
                3 次元以上では複素関数は使えませんが、滑らかさは別の方法で示せます。
            </p>

            <ContentBox type="remark" title="一般次元と楕円型の平滑化">
                <p><InlineMath math="n" /> 次元でも、調和関数は <InlineMath math="C^\infty" /> 級です（Corollary 8.2-1）。さらに実解析的であることも知られています。これは、波動方程式の解が初期値の角をそのまま運び、滑らかになるとは限らないこと（§6.2）と対照的です。方程式が <InlineMath math="C^2" /> 級を仮定するだけで解が自動的に滑らかになる性質は、楕円型方程式の特徴であり、§9.2 で弱解に対して一般化されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「調和関数の定義と基本的性質」の内容を、次にまとめます。続く §8.2 では「平均値定理と最大値原理」に進みます。
            </p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Delta u = 0" /> を満たす <InlineMath math="C^2" /> 関数を調和関数という。</li>
                    <li>球対称な調和関数は <InlineMath math="a + br^{2-n}" />（<InlineMath math="n \ge 3" />）、<InlineMath math="a + b\log r" />（<InlineMath math="n = 2" />）に限る。</li>
                    <li>正則関数の実部と虚部は調和であり、2 次元の調和関数は局所的に正則関数の実部である。</li>
                    <li>調和関数は <InlineMath math="C^\infty" /> 級で、実解析的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
