import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function EliminationTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">連立方程式を解くとき、私たちは、変数を 1 つずつ消去していきます。たとえば、<InlineMath math="x + y = 3" /> と <InlineMath math="xy = 2" /> から、<InlineMath math="y = 3 - x" /> を代入して <InlineMath math="x" /> だけの方程式 <InlineMath math="x^2 - 3x + 2 = 0" /> を得る、という具合です。連立一次方程式のガウスの消去法は、これを組織的に行う方法でした。多項式の連立方程式に対して、これに相当する方法が、辞書式順序のグレブナー基底です。</p>

            <p className="leading-relaxed">この節では、イデアルから、一部の変数だけを含む多項式を取り出した消去イデアルを定義し、辞書式順序のグレブナー基底から消去イデアルの基底が読み取れる、という消去定理を証明します。応用として、媒介変数表示された曲線や曲面の方程式を求める、陰関数化を扱います。以下、<InlineMath math="K" /> は体とし、単項式順序は辞書式順序 <InlineMath math="x_1 > x_2 > \cdots > x_n" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">消去定理</h2>

            <p className="leading-relaxed">イデアルの元のうち、前の方の変数を含まない多項式だけを集めたものが、消去イデアルです。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (消去イデアル)">
                <p><InlineMath math="I \subset K[x_1, \ldots, x_n]" /> をイデアルとし、<InlineMath math="0 \le l < n" /> とする。</p>
                <BlockMath math="I_l = I \cap K[x_{l+1}, \ldots, x_n]" />
                <p>を、<InlineMath math="I" /> の<b>第 <InlineMath math="l" /> 消去イデアル（elimination ideal）</b>という。これは <InlineMath math="K[x_{l+1}, \ldots, x_n]" /> のイデアルである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (消去イデアルの元)">
                <p>ねじれ三次曲線のイデアル <InlineMath math="I = \langle y - x^2,\ z - x^3 \rangle \subset K[x, y, z]" /> では、<InlineMath math="y^3 - z^2" /> が第 1 消去イデアル <InlineMath math="I_1 = I \cap K[y, z]" /> に属する。実際、</p>
                <BlockMath math="y^3 - z^2 = (y - x^2)(y^2 + x^2 y + x^4) - (z - x^3)(z + x^3)" />
                <p>と書け、<InlineMath math="I" /> の元で、<InlineMath math="x" /> を含まない。</p>
            </ContentBox>

            <p className="leading-relaxed">辞書式順序は、前の変数を含む項が、後ろの変数だけの項より、つねに大きい順序です。そのため、グレブナー基底の元の先頭項が、後ろの変数だけからなるなら、その元全体が後ろの変数だけの多項式になります。この性質から、消去定理が従います。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (消去定理)">
                <p><InlineMath math="G" /> を、辞書式順序 <InlineMath math="x_1 > \cdots > x_n" /> に関する <InlineMath math="I" /> のグレブナー基底とする。このとき、<InlineMath math="0 \le l < n" /> について、</p>
                <BlockMath math="G_l = G \cap K[x_{l+1}, \ldots, x_n]" />
                <p>は、<InlineMath math="I_l" /> の（辞書式順序 <InlineMath math="x_{l+1} > \cdots > x_n" /> に関する）グレブナー基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G_l \subset I_l" /> は明らかである。<InlineMath math="f \in I_l" /> を 0 でない元とする。<InlineMath math="f \in I" /> なので、<InlineMath math="\mathrm{LT}(f)" /> は、ある <InlineMath math="g \in G" /> の <InlineMath math="\mathrm{LT}(g)" /> で割り切れる。<InlineMath math="f" /> は <InlineMath math="x_{l+1}, \ldots, x_n" /> だけを含むので、<InlineMath math="\mathrm{LT}(g)" /> も、<InlineMath math="x_1, \ldots, x_l" /> を含まない。もし <InlineMath math="g" /> に、<InlineMath math="x_i" />（<InlineMath math="i \le l" />）を含む項があれば、その項は、辞書式順序で <InlineMath math="\mathrm{LT}(g)" /> より真に大きい（<InlineMath math="x_i" /> の指数の比較が先に来て、正になる）ので、<InlineMath math="\mathrm{LT}(g)" /> が先頭項であることに反する。よって <InlineMath math="g \in K[x_{l+1}, \ldots, x_n]" />、すなわち <InlineMath math="g \in G_l" /> である。したがって <InlineMath math="\mathrm{LT}(f) \in \langle \mathrm{LT}(G_l) \rangle" /> で、<InlineMath math="G_l" /> は <InlineMath math="I_l" /> のグレブナー基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">消去定理は、グレブナー基底を 1 回計算すれば、すべての消去イデアルの基底が、同時に読み取れることを述べています。具体例で、この読み取りを確かめます。</p>

            <ContentBox type="example" title="Example 3.1-2 (消去イデアルの読み取り)">
                <p>Example 2.4-1 のねじれ三次曲線の被約グレブナー基底（辞書式順序 <InlineMath math="x > y > z" />）は <InlineMath math="G = \{x^2 - y,\ xy - z,\ xz - y^2,\ y^3 - z^2\}" /> である。<InlineMath math="x" /> を含まない元は <InlineMath math="y^3 - z^2" /> だけなので、<InlineMath math="I_1 = \langle y^3 - z^2 \rangle" /> である。<InlineMath math="y, x" /> を含まない元はないので、<InlineMath math="I_2 = \{0\}" /> である。</p>
                <p className="mt-2">もう 1 つの例として、<InlineMath math="I = \langle x^2 + y + z - 1,\ x + y^2 + z - 1,\ x + y + z^2 - 1 \rangle" /> の、辞書式順序でのグレブナー基底は、</p>
                <BlockMath math="\begin{aligned} g_1 &= x + y + z^2 - 1 \\ g_2 &= y^2 - y - z^2 + z \\ g_3 &= 2 y z^2 + z^4 - z^2 \\ g_4 &= z^6 - 4z^4 + 4z^3 - z^2 \end{aligned}" />
                <p>である。したがって、<InlineMath math="I_1 = \langle g_2, g_3, g_4 \rangle" />、<InlineMath math="I_2 = \langle g_4 \rangle" /> で、<InlineMath math="g_4 = z^2 (z - 1)^2 (z^2 + 2z - 1)" /> と因数分解できる。解の <InlineMath math="z" /> 座標は、この 1 変数多項式の根である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">陰関数化</h2>

            <p className="leading-relaxed">曲線や曲面が、媒介変数 <InlineMath math="t_1, \ldots, t_m" /> で <InlineMath math="x_i = f_i(t_1, \ldots, t_m)" /> と表されているとき、変数 <InlineMath math="t" /> を消去すれば、<InlineMath math="x_1, \ldots, x_n" /> だけの方程式が得られます。これを陰関数化といいます。消去イデアルの元は、媒介変数表示の像のすべての点で 0 になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (陰関数化)">
                <p><InlineMath math="f_1, \ldots, f_n \in K[t_1, \ldots, t_m]" /> とし、<InlineMath math="K[t_1, \ldots, t_m, x_1, \ldots, x_n]" /> のイデアル</p>
                <BlockMath math="I = \langle x_1 - f_1, \ldots, x_n - f_n \rangle" />
                <p>を考える。<InlineMath math="h \in I \cap K[x_1, \ldots, x_n]" /> ならば、<InlineMath math="h" /> は、媒介変数表示の像の点 <InlineMath math="(f_1(a), \ldots, f_n(a))" />（<InlineMath math="a \in K^m" />）のすべてで 0 になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t = a" />、<InlineMath math="x_i = f_i(a)" /> を代入すると、<InlineMath math="I" /> の生成元 <InlineMath math="x_i - f_i" /> はすべて 0 になる。したがって、生成元の多項式係数の一次結合である <InlineMath math="I" /> の元もすべて 0 になる。<InlineMath math="h \in I" /> なので、<InlineMath math="h(f_1(a), \ldots, f_n(a)) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を使って、媒介変数表示から方程式を求めます。変数の順序は、媒介変数 <InlineMath math="t" /> を先頭にして、消去定理を使います。</p>

            <ContentBox type="example" title="Example 3.1-3 (カスプの陰関数化)">
                <p>カスプ（尖点）をもつ曲線 <InlineMath math="x = t^2,\ y = t^3" /> を考える。イデアル <InlineMath math="I = \langle x - t^2,\ y - t^3 \rangle \subset K[t, x, y]" /> の、辞書式順序 <InlineMath math="t > x > y" /> でのグレブナー基底は、</p>
                <BlockMath math="\{\,t^2 - x,\ tx - y,\ ty - x^2,\ x^3 - y^2\,\}" />
                <p>である。<InlineMath math="t" /> を含まない元は <InlineMath math="x^3 - y^2" /> だけなので、消去定理により <InlineMath math="I \cap K[x, y] = \langle y^2 - x^3 \rangle" /> で、曲線は <InlineMath math="y^2 = x^3" /> を満たす。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>カスプ <InlineMath math="y^2 = x^3" />。媒介変数表示 <InlineMath math="(t^2, t^3)" /> の点（<InlineMath math="t = -1.5, -1, -0.5, 0, 0.5, 1, 1.5" />）は、すべてこの曲線の上にある（Example 3.1-3）。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">なお、消去イデアルの零点集合は、媒介変数表示の像を含みますが、像より真に大きいことがあります。次の備考で、その様子を見ます。</p>

            <ContentBox type="remark" title="Remark (像と閉包)">
                <p>一般には、消去イデアルの零点集合は、媒介変数表示の像を含む最小の代数的集合（像のザリスキー閉包）になり、体が代数閉体のときは、解の延長定理（§3.3）を使って示されます。像そのものが閉包に一致しない例として、<InlineMath math="x = t^2" />、<InlineMath math="y = t^2 s" /> のような、<InlineMath math="x = 0" /> で、<InlineMath math="y \ne 0" /> の点が像に入らない例が挙げられます。像が閉包より小さい部分は、より低次元の集合になり、この解析にも、グレブナー基底が使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、2 つの多項式から、変数を 1 つ消去する別の道具として、終結式を調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第 <InlineMath math="l" /> 消去イデアル：<InlineMath math="I \cap K[x_{l+1}, \ldots, x_n]" />。</li>
                    <li>消去定理：辞書式順序のグレブナー基底のうち、<InlineMath math="x_1, \ldots, x_l" /> を含まない元が、消去イデアルのグレブナー基底になる。</li>
                    <li>媒介変数表示から、媒介変数を消去した方程式は、消去イデアルの元として求まる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
