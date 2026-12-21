import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1, Fig3_2_2 } from '../figures/Figures';

export default function Resultants() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">2 つの方程式 <InlineMath math="f(x) = 0" /> と <InlineMath math="g(x) = 0" /> に共通の解があるかどうかは、<InlineMath math="f" /> と <InlineMath math="g" /> に共通因子があるかどうかと同じです。共通因子の有無は、互除法で調べられますが、係数に変数が含まれるときは、割り算が使いにくくなります。このような場合に便利なのが、終結式です。2 つの多項式の係数だけを使った 1 つの式（行列式）で、共通因子の有無が判定できます。</p>

            <p className="leading-relaxed">この節では、シルベスター行列と終結式を定義し、終結式が 0 であることが、共通因子を持つことと同値であることを示します。さらに、終結式が 2 つの多項式の一次結合で書けること、根を使った積の公式を示して、多変数の方程式から 1 つの変数を消去する道具として使えることを確かめます。以下、<InlineMath math="f = a_m x^m + \cdots + a_0" />、<InlineMath math="g = b_k x^k + \cdots + b_0" /> とし、<InlineMath math="m, k \ge 1" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">終結式の定義</h2>

            <p className="leading-relaxed">終結式は、<InlineMath math="f" /> の係数を並べた行を <InlineMath math="k" /> 本、<InlineMath math="g" /> の係数を並べた行を <InlineMath math="m" /> 本、1 つずつずらして重ねた正方行列の行列式です。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (シルベスター行列と終結式)">
                <p>次の <InlineMath math="(m + k) \times (m + k)" /> 行列 <InlineMath math="\mathrm{Syl}(f, g)" /> を、<InlineMath math="f, g" /> の<b>シルベスター行列（Sylvester matrix）</b>という。</p>
                <BlockMath math="\mathrm{Syl}(f, g) = \begin{pmatrix} a_m & a_{m-1} & \cdots & a_0 & & \\ & \ddots & & & \ddots & \\ & & a_m & a_{m-1} & \cdots & a_0 \\ b_k & b_{k-1} & \cdots & b_0 & & \\ & \ddots & & & \ddots & \\ & & b_k & b_{k-1} & \cdots & b_0 \end{pmatrix}" />
                <p>ここで、上の <InlineMath math="k" /> 行は <InlineMath math="f" /> の係数を 1 つずつ右にずらしたもの、下の <InlineMath math="m" /> 行は <InlineMath math="g" /> の係数を 1 つずつ右にずらしたもので、空白は 0 である。この行列式</p>
                <BlockMath math="\mathrm{Res}(f, g) = \det \mathrm{Syl}(f, g)" />
                <p>を、<InlineMath math="f" /> と <InlineMath math="g" /> の<b>終結式（resultant）</b>という。変数 <InlineMath math="x" /> を明示するときは <InlineMath math="\mathrm{Res}_x(f, g)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (終結式の計算)">
                <p><InlineMath math="f = x^2 - 2" />、<InlineMath math="g = x^2 + 1" /> のとき、<InlineMath math="m = k = 2" /> で、</p>
                <BlockMath math="\mathrm{Syl}(f, g) = \begin{pmatrix} 1 & 0 & -2 & 0 \\ 0 & 1 & 0 & -2 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{pmatrix}" />
                <p>である。第 3 行から第 1 行を、第 4 行から第 2 行を引くと、第 3 行は <InlineMath math="(0, 0, 3, 0)" />、第 4 行は <InlineMath math="(0, 0, 0, 3)" /> になり、上三角行列の行列式として、<InlineMath math="\mathrm{Res}(f, g) = 1 \cdot 1 \cdot 3 \cdot 3 = 9" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>Example 3.2-1 のシルベスター行列。上の 2 行が <InlineMath math="f = x^2 - 2" /> の係数、下の 2 行が <InlineMath math="g = x^2 + 1" /> の係数で、1 つずつ右にずらして並べる。</>}>
                <Fig3_2_1 />
            </Figure>

            <ContentBox type="example" title="Example 3.2-2 (共通根を持つ場合)">
                <p><InlineMath math="f = x^2 - 3x + 2 = (x - 1)(x - 2)" />、<InlineMath math="g = x^2 - 1 = (x - 1)(x + 1)" /> は、共通根 <InlineMath math="1" /> を持つ。</p>
                <BlockMath math="\mathrm{Syl}(f, g) = \begin{pmatrix} 1 & -3 & 2 & 0 \\ 0 & 1 & -3 & 2 \\ 1 & 0 & -1 & 0 \\ 0 & 1 & 0 & -1 \end{pmatrix}" />
                <p>第 3 行から第 1 行を、第 4 行から第 2 行を引くと、下の 2 行は <InlineMath math="(0, 3, -3, 0)" />、<InlineMath math="(0, 0, 3, -3)" /> になる。第 1 列で展開して、</p>
                <BlockMath math="\mathrm{Res}(f, g) = \det \begin{pmatrix} 1 & -3 & 2 \\ 3 & -3 & 0 \\ 0 & 3 & -3 \end{pmatrix} = 9 - 27 + 18 = 0" />
                <p>となる。共通根があるので、終結式は 0 である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共通因子と終結式</h2>

            <p className="leading-relaxed">例で見たとおり、共通根があると、終結式は 0 になります。これは一般に成り立ち、しかも逆も成り立ちます。証明には、シルベスター行列が、ある線形写像の行列であることを使います。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (共通因子の判定)">
                <p><InlineMath math="K" /> を体、<InlineMath math="f, g \in K[x]" /> を次数がそれぞれ <InlineMath math="m, k \ge 1" /> の多項式とする（<InlineMath math="a_m \ne 0" />、<InlineMath math="b_k \ne 0" />）。このとき、</p>
                <BlockMath math="\mathrm{Res}(f, g) = 0 \iff f, g \text{ が正の次数の共通因子を持つ}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次数が <InlineMath math="k" /> 未満の多項式 <InlineMath math="A" /> と、<InlineMath math="m" /> 未満の多項式 <InlineMath math="B" /> の組全体（次元 <InlineMath math="m + k" /> の <InlineMath math="K" /> 上のベクトル空間）から、次数が <InlineMath math="m + k" /> 未満の多項式全体（次元 <InlineMath math="m + k" />）への線形写像 <InlineMath math="\Phi(A, B) = Af + Bg" /> を考える。単項式の基底に関する <InlineMath math="\Phi" /> の行列の各行は、<InlineMath math="x^i f" /> と <InlineMath math="x^j g" /> の係数なので、<InlineMath math="\Phi" /> の行列はシルベスター行列の転置である。したがって、<InlineMath math="\mathrm{Res}(f, g) = 0" /> は、<InlineMath math="\Phi" /> が単射でないこと、すなわち <InlineMath math="Af + Bg = 0" /> を満たす <InlineMath math="(A, B) \ne (0, 0)" /> が存在することと同値である。</p>
                <p className="mt-2">共通因子 <InlineMath math="h" />（正の次数）があり、<InlineMath math="f = h f_1" />、<InlineMath math="g = h g_1" /> とすると、<InlineMath math="\deg g_1 < k" />、<InlineMath math="\deg f_1 < m" /> で、<InlineMath math="(A, B) = (g_1, -f_1)" /> が <InlineMath math="Af + Bg = 0" /> を満たす。逆に、そのような <InlineMath math="(A, B) \ne (0, 0)" /> があるとする。<InlineMath math="Af = -Bg" /> で、どちらか一方が 0 なら他方も 0 になるので、<InlineMath math="A \ne 0" />、<InlineMath math="B \ne 0" /> である。もし <InlineMath math="f, g" /> が互いに素なら、3-9 環論 の Theorem 6.4-1（ベズーの等式）で <InlineMath math="uf + vg = 1" /> と書け、<InlineMath math="A = A u f + A v g = -B u g + A v g" /> は <InlineMath math="g" /> で割り切れる。ところが <InlineMath math="A \ne 0" /> で <InlineMath math="\deg A < k = \deg g" /> なので矛盾する。よって、<InlineMath math="f, g" /> は正の次数の共通因子を持つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">終結式は、係数の環の元（たとえば他の変数の多項式）として計算されます。それが、<InlineMath math="f" /> と <InlineMath math="g" /> のイデアルの元でもあることを示します。これが、終結式が変数を消去する道具になる理由です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (終結式のイデアル所属)">
                <p><InlineMath math="R" /> を整域とし、<InlineMath math="f, g \in R[x]" /> を上のとおりとする。このとき、次数が <InlineMath math="k" /> 未満の <InlineMath math="A \in R[x]" /> と、<InlineMath math="m" /> 未満の <InlineMath math="B \in R[x]" /> で、</p>
                <BlockMath math="A f + B g = \mathrm{Res}(f, g)" />
                <p>を満たすものが存在する。右辺は <InlineMath math="R" /> の元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M = \mathrm{Syl}(f, g)" /> とし、列ベクトル <InlineMath math="v = (x^{m+k-1}, \ldots, x, 1)^T" /> を考える。<InlineMath math="M" /> の各行は <InlineMath math="x^i f" /> と <InlineMath math="x^j g" /> の係数なので、</p>
                <BlockMath math="M v = (x^{k-1} f, \ldots, f,\ x^{m-1} g, \ldots, g)^T" />
                <p>である。<InlineMath math="M" /> の余因子行列 <InlineMath math="\mathrm{adj}(M)" />（成分は <InlineMath math="R" /> の元）を左から掛けると、<InlineMath math="\mathrm{adj}(M) M v = \det(M)\, v" /> である。この最後の成分を比べると、右辺は <InlineMath math="\det(M) \cdot 1 = \mathrm{Res}(f, g)" /> で、左辺は、<InlineMath math="\mathrm{adj}(M)" /> の最後の行の成分 <InlineMath math="c_1, \ldots, c_{m+k}" /> を使って、</p>
                <BlockMath math="\sum_{i=1}^{k} c_i\, x^{k-i} f + \sum_{j=1}^{m} c_{k+j}\, x^{m-j} g" />
                <p>である。<InlineMath math="\displaystyle A = \sum_{i=1}^{k} c_i x^{k-i}" />、<InlineMath math="\displaystyle B = \sum_{j=1}^{m} c_{k+j} x^{m-j}" /> が求めるものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の一次結合を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-3 (一次結合の具体例)">
                <p>Example 3.2-1 の <InlineMath math="f = x^2 - 2" />、<InlineMath math="g = x^2 + 1" /> では、<InlineMath math="g - f = 3" /> なので、</p>
                <BlockMath math="(-3) \cdot f + 3 \cdot g = 9 = \mathrm{Res}(f, g)" />
                <p>である。<InlineMath math="A = -3" />、<InlineMath math="B = 3" /> で、次数はどちらも 2 未満の条件を満たす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">根と消去</h2>

            <p className="leading-relaxed">終結式は、根を使って、積の形で書くこともできます。これは、終結式が 0 になる理由を、根の言葉で説明し、後の節（§6.3）でも使う公式です。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (根による終結式の公式)">
                <p><InlineMath math="f" /> を monic（<InlineMath math="a_m = 1" />）とし、代数閉包での根を <InlineMath math="\alpha_1, \ldots, \alpha_m" /> とする。このとき、</p>
                <BlockMath math="\mathrm{Res}(f, g) = \prod_{i=1}^{m} g(\alpha_i)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像 <InlineMath math="\Phi(A, B) = Af + Bg" /> の行列式（Theorem 3.2-1 の証明で見たとおり <InlineMath math="\mathrm{Res}(f, g)" /> に等しい）を、別の基底で計算する。像の空間の基底を、<InlineMath math="x^{k-1} f, \ldots, f,\ x^{m-1}, \ldots, 1" /> に取り替える。<InlineMath math="f" /> が monic なので、元の単項式の基底からの基底変換行列は、対角成分が 1 の三角行列で、行列式は 1 である。この基底での <InlineMath math="\Phi" /> の行列は、<InlineMath math="(x^i, 0) \mapsto x^i f" /> が基底ベクトルなので、</p>
                <BlockMath math="\begin{pmatrix} I & * \\ 0 & N \end{pmatrix}" />
                <p>の形である。ここで <InlineMath math="N" /> は、<InlineMath math="(0, x^j) \mapsto x^j g" /> を <InlineMath math="f" /> で割った余りを、基底 <InlineMath math="x^{m-1}, \ldots, 1" /> で表した行列、すなわち、剰余環 <InlineMath math="K[x]/(f)" /> での <InlineMath math="g" /> 倍写像の行列である。したがって <InlineMath math="\mathrm{Res}(f, g) = \det N" /> である。</p>
                <p className="mt-2"><InlineMath math="C" /> を <InlineMath math="K[x]/(f)" /> での <InlineMath math="x" /> 倍写像の行列とすると、<InlineMath math="N = g(C)" /> で、<InlineMath math="C" /> の特性多項式は <InlineMath math="f" /> である（最後の列に沿った余因子展開で確かめられる）。代数閉包で <InlineMath math="\displaystyle g = b_k \prod_{l=1}^{k} (x - \beta_l)" /> と分解すると、</p>
                <BlockMath math="\det N = b_k^m \prod_{l=1}^{k} \det(C - \beta_l I)" />
                <p>で、<InlineMath math="\det(C - \beta I) = (-1)^m f(\beta)" /> と、<InlineMath math="\displaystyle f(\beta) = \prod_i (\beta - \alpha_i)" /> から、<InlineMath math="\displaystyle \det N = b_k^m \prod_l \prod_i (\alpha_i - \beta_l)" /> である。一方、<InlineMath math="\displaystyle \prod_i g(\alpha_i) = \prod_i b_k \prod_l (\alpha_i - \beta_l)" /> も同じ値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式から、終結式が 0 になることと、<InlineMath math="f" /> の根のどれかが <InlineMath math="g" /> の根でもあることが、同値であると分かります。次に、多変数の多項式の終結式を、1 つの変数について取ります。共通の零点があれば、その座標では、終結式が 0 になります。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (終結式による消去)">
                <p><InlineMath math="f, g \in K[x_1, \ldots, x_n]" /> を、<InlineMath math="x_1" /> についてそれぞれ <InlineMath math="m, k \ge 1" /> 次とし、<InlineMath math="f = \sum a_i(x') x_1^i" />、<InlineMath math="g = \sum b_j(x') x_1^j" />（<InlineMath math="x' = (x_2, \ldots, x_n)" />）と書く。<InlineMath math="R_1 = \mathrm{Res}_{x_1}(f, g) \in K[x']" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="(c_1, c')" /> が <InlineMath math="f, g" /> の共通零点ならば、<InlineMath math="R_1(c') = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> が代数閉体で、<InlineMath math="a_m(c') \ne 0" /> かつ <InlineMath math="b_k(c') \ne 0" /> かつ <InlineMath math="R_1(c') = 0" /> ならば、<InlineMath math="(c_1, c')" /> が共通零点となる <InlineMath math="c_1" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 3.2-2 を <InlineMath math="R = K[x']" /> として使うと、<InlineMath math="A f + B g = R_1" /> となる <InlineMath math="A, B \in K[x'][x_1]" /> がある。これに <InlineMath math="(c_1, c')" /> を代入すると、<InlineMath math="f, g" /> が 0 なので、<InlineMath math="R_1(c') = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="x' = c'" /> を代入した <InlineMath math="f_0 = f(x_1, c')" />、<InlineMath math="g_0 = g(x_1, c')" /> は、仮定により <InlineMath math="m" /> 次、<InlineMath math="k" /> 次で、シルベスター行列は元の行列に <InlineMath math="c'" /> を代入したものなので、<InlineMath math="\mathrm{Res}(f_0, g_0) = R_1(c') = 0" /> である。Theorem 3.2-1 により、<InlineMath math="f_0, g_0" /> は正の次数の共通因子を持ち、<InlineMath math="K" /> が代数閉体なので、共通根 <InlineMath math="c_1" /> がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円と双曲線の共通点を、終結式で調べてみましょう。変数 <InlineMath math="y" /> を消去すると、<InlineMath math="x" /> だけの方程式が得られます。</p>

            <ContentBox type="example" title="Example 3.2-4 (円と双曲線の共通点)">
                <p><InlineMath math="f = y^2 + (x^2 - 1)" /> と <InlineMath math="g = x y - 1" /> を、<InlineMath math="y" /> について見る（<InlineMath math="m = 2" />、<InlineMath math="k = 1" />）。<InlineMath math="f = 0" /> は円 <InlineMath math="x^2 + y^2 = 1" />、<InlineMath math="g = 0" /> は双曲線 <InlineMath math="xy = 1" /> である。</p>
                <BlockMath math="\mathrm{Res}_y(f, g) = \det \begin{pmatrix} 1 & 0 & x^2 - 1 \\ x & -1 & 0 \\ 0 & x & -1 \end{pmatrix} = x^4 - x^2 + 1" />
                <p>となる。<InlineMath math="x^4 - x^2 + 1 = 0" /> の根は、<InlineMath math="x^2 = (1 \pm \sqrt{3}\, i)/2" /> を満たす 4 個の複素数で、実数の根はない。根では <InlineMath math="x \ne 0" /> なので、Proposition 3.2-2 (2) により、各根 <InlineMath math="x" /> に対して <InlineMath math="y = 1/x" /> が共通零点になり、複素数の共通点が 4 個ある。実数の共通点がないことは、<InlineMath math="|x| |y| = 1" /> のとき <InlineMath math="x^2 + y^2 \ge 2 |xy| = 2 > 1" /> であることとも整合する。</p>
            </ContentBox>

            <Figure label="Figure 3.2-2" caption={<>円 <InlineMath math="x^2 + y^2 = 1" /> と双曲線 <InlineMath math="xy = 1" />。実数の範囲では共有点がない。終結式 <InlineMath math="x^4 - x^2 + 1" /> の根は、すべて複素数である（Example 3.2-4）。</>}>
                <Fig3_2_2 />
            </Figure>

            <p className="leading-relaxed">終結式は、判別式とも深い関係があります。</p>

            <ContentBox type="remark" title="Remark (判別式との関係)">
                <p>多項式 <InlineMath math="f" /> と、その形式微分 <InlineMath math="f'" /> の終結式は、符号と先頭係数の差を除いて、<InlineMath math="f" /> の判別式に一致します。Theorem 3.2-1 により、<InlineMath math="\mathrm{Res}(f, f') = 0" /> であることは、<InlineMath math="f" /> と <InlineMath math="f'" /> が共通因子を持つこと、つまり <InlineMath math="f" /> が重根を持つことと同値です。円筒代数分解（§6.2）では、判別式を、曲線が自分自身と交わる、あるいは接する点を見つける道具として使います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、グレブナー基底による消去と終結式を併用して、連立代数方程式を解く方法を整理します。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>終結式 <InlineMath math="\mathrm{Res}(f, g)" /> は、シルベスター行列の行列式で、係数だけで書ける。</li>
                    <li>体上で、<InlineMath math="\mathrm{Res}(f, g) = 0" /> と、正の次数の共通因子を持つことは同値。</li>
                    <li>終結式は <InlineMath math="Af + Bg" /> の形に書け、monic な <InlineMath math="f" /> では <InlineMath math="\prod g(\alpha_i)" /> に等しい。</li>
                    <li>1 つの変数について終結式を取ると、共通零点の座標では 0 になり、その変数を消去できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
