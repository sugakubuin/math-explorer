import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function SolvingRecurrences() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">数え上げの問題では、答えの数列が直接の公式ではなく、漸化式の形で得られることがよくあります。「長さ <InlineMath math="n" /> の場合は、長さ <InlineMath math="n-1" /> と <InlineMath math="n-2" /> の場合から作れる」といった具合です。漸化式があれば順に計算はできますが、一般項の公式や、数の増え方は見えません。</p>

            <p className="leading-relaxed">この節では、漸化式を母関数の等式に書き直して解きます。手順は、(1) 漸化式の両辺に <InlineMath math="x^n" /> を掛けて足し合わせ、母関数がみたす式を作る、(2) その式を母関数について解く、(3) 解いた式を展開して係数を読む、の3段階です。</p>

            <p className="leading-relaxed">線形の漸化式であるフィボナッチ数列では、(2) は1次方程式で、(3) は部分分数分解です。非線形の漸化式をもつカタラン数では、(2) が2次方程式になり、(3) で平方根の級数の展開が必要になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形漸化式とフィボナッチ数</h2>

            <p className="leading-relaxed">最も有名な漸化式から始めます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (フィボナッチ数)">
                <p>次の漸化式で定まる数列 <InlineMath math="(F_n)_{n \ge 0}" /> を <b>フィボナッチ数列（Fibonacci sequence）</b>といい、各項をフィボナッチ数という。</p>
                <BlockMath math="F_0 = 0, \quad F_1 = 1, \quad F_{n+2} = F_{n+1} + F_n \ (n \ge 0)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (盤の敷き詰め)">
                <p>最初の項は <InlineMath math="0, 1, 1, 2, 3, 5, 8, 13, \ldots" /> である。横 <InlineMath math="n" />、縦 <InlineMath math="1" /> の盤を、<InlineMath math="1 \times 1" /> の正方形と <InlineMath math="1 \times 2" /> のドミノで敷き詰める方法の数を <InlineMath math="t_n" /> とする（<InlineMath math="t_0 = 1" />）。右端が正方形なら残りは長さ <InlineMath math="n-1" />、ドミノなら長さ <InlineMath math="n-2" /> の盤の敷き詰めなので、<InlineMath math="t_n = t_{n-1} + t_{n-2}" /> である。<InlineMath math="t_0 = 1 = F_1" />、<InlineMath math="t_1 = 1 = F_2" /> なので、<InlineMath math="t_n = F_{n+1}" /> である。<InlineMath math="n = 4" /> では <InlineMath math="t_4 = F_5 = 5" /> 通りある。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>Example 2.2-1 の <InlineMath math="n = 4" /> の盤の敷き詰め5通り。上の3つは右端が正方形、下の2つは右端がドミノ</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">図の上3つは長さ3の盤の敷き詰めに正方形を足したもの、下2つは長さ2の盤の敷き詰めにドミノを足したもので、漸化式の分類がそのまま見えます。このフィボナッチ数列の一般項を、母関数で求めます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (フィボナッチ数の母関数とビネの公式)">
                <p>フィボナッチ数列の母関数は次で与えられる。</p>
                <BlockMath math="F(x) = \sum_{n \ge 0}F_n x^n = \frac{x}{1 - x - x^2}" />
                <p>さらに <InlineMath math="\varphi = \dfrac{1 + \sqrt{5}}{2}" />、<InlineMath math="\psi = \dfrac{1 - \sqrt{5}}{2}" /> とおくと、次が成り立つ（ビネの公式）。</p>
                <BlockMath math="F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(1 - x - x^2)F(x)" /> の <InlineMath math="x^n" /> の係数は、<InlineMath math="n = 0" /> で <InlineMath math="F_0 = 0" />、<InlineMath math="n = 1" /> で <InlineMath math="F_1 - F_0 = 1" />、<InlineMath math="n \ge 2" /> で <InlineMath math="F_n - F_{n-1} - F_{n-2} = 0" /> である。よって <InlineMath math="(1 - x - x^2)F(x) = x" /> で、<InlineMath math="1 - x - x^2" /> の定数項は <InlineMath math="1" /> なので逆元があり（Proposition 2.1-1）、1つ目の式を得る。</p>
                <p className="mt-2"><InlineMath math="\varphi + \psi = 1" />、<InlineMath math="\varphi\psi = -1" /> なので <InlineMath math="1 - x - x^2 = (1 - \varphi x)(1 - \psi x)" /> である。通分して確かめられるように、</p>
                <BlockMath math="\frac{x}{(1 - \varphi x)(1 - \psi x)} = \frac{1}{\varphi - \psi}\Bigl(\frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x}\Bigr)" />
                <p>であり、<InlineMath math="\varphi - \psi = \sqrt{5}" /> である。Example 2.1-3 より <InlineMath math="x^n" /> の係数を比べて、ビネの公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ビネの公式の右辺には無理数が現れますが、結果はいつも整数です。小さい <InlineMath math="n" /> で確かめます。<InlineMath math="\varphi" /> は <InlineMath math="\varphi^2 = \varphi + 1" /> をみたすので、その冪は <InlineMath math="a + b\sqrt{5}" /> の形で順に計算できます。</p>

            <ContentBox type="example" title={<span>Example 2.2-2 (<InlineMath math="F_5" /> の確認)</span>}>
                <p><InlineMath math="\varphi^2 = \varphi + 1" /> を使うと、<InlineMath math="\varphi^3 = 2 + \sqrt{5}" />、<InlineMath math="\varphi^4 = \dfrac{7 + 3\sqrt{5}}{2}" />、<InlineMath math="\varphi^5 = \dfrac{11 + 5\sqrt{5}}{2}" /> である。<InlineMath math="\psi" /> では <InlineMath math="\sqrt{5}" /> の符号が変わるだけなので、<InlineMath math="\psi^5 = \dfrac{11 - 5\sqrt{5}}{2}" /> であり、次を得る。</p>
                <BlockMath math="F_5 = \frac{\varphi^5 - \psi^5}{\sqrt{5}} = \frac{5\sqrt{5}}{\sqrt{5}} = 5" />
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="|\psi| < 1" /> なので、<InlineMath math="n" /> が大きいとき <InlineMath math="F_n" /> はほぼ <InlineMath math="\varphi^n/\sqrt{5}" /> で、黄金比 <InlineMath math="\varphi \approx 1.618" /> の割合で増えます。同じ方法は、2つ前までの項で決まる一般の線形漸化式に使えます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (3項間の線形漸化式)">
                <p>実数 <InlineMath math="p, q" /> と、数列 <InlineMath math="(a_n)" /> が次の漸化式をみたすとする。</p>
                <BlockMath math="a_{n+2} = p\,a_{n+1} + q\,a_n \quad (n \ge 0)" />
                <p>2次方程式 <InlineMath math="t^2 - pt - q = 0" /> が相異なる実数解 <InlineMath math="\alpha, \beta" /> をもつとき、すべての <InlineMath math="n \ge 0" /> で次が成り立つ。</p>
                <BlockMath math="a_n = \frac{a_1 - \beta a_0}{\alpha - \beta}\,\alpha^n + \frac{\alpha a_0 - a_1}{\alpha - \beta}\,\beta^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>母関数を <InlineMath math="A(x)" /> とする。<InlineMath math="(1 - px - qx^2)A(x)" /> の係数は、<InlineMath math="n \ge 2" /> では漸化式より <InlineMath math="0" /> なので、次を得る。</p>
                <BlockMath math="(1 - px - qx^2)A(x) = a_0 + (a_1 - p a_0)x" />
                <p>解と係数の関係 <InlineMath math="\alpha + \beta = p" />、<InlineMath math="\alpha\beta = -q" /> より <InlineMath math="1 - px - qx^2 = (1 - \alpha x)(1 - \beta x)" /> である。そこで定数 <InlineMath math="A_0, B_0" /> を、次の2式で定める。</p>
                <BlockMath math="\begin{aligned} A_0 &= \frac{a_1 - \beta a_0}{\alpha - \beta}, \\ B_0 &= \frac{\alpha a_0 - a_1}{\alpha - \beta} \end{aligned}" />
                <p>このとき <InlineMath math="A_0 + B_0 = a_0" />、<InlineMath math="A_0\beta + B_0\alpha = (\alpha + \beta)a_0 - a_1 = p a_0 - a_1" /> なので、通分すると次が確かめられる。</p>
                <BlockMath math="\frac{A_0}{1 - \alpha x} + \frac{B_0}{1 - \beta x} = \frac{a_0 + (a_1 - p a_0)x}{(1 - \alpha x)(1 - \beta x)}" />
                <p>右辺は <InlineMath math="A(x)" /> に等しく、Example 2.1-3 より <InlineMath math="x^n" /> の係数は <InlineMath math="A_0\alpha^n + B_0\beta^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式は、特性方程式の2つの根で一般項を表すものです。具体的な漸化式に当てはめてみます。</p>

            <ContentBox type="example" title="Example 2.2-3 (一般項の計算)">
                <p><InlineMath math="a_{n+2} = 5a_{n+1} - 6a_n" />、<InlineMath math="a_0 = 0" />、<InlineMath math="a_1 = 1" /> とする。<InlineMath math="t^2 - 5t + 6 = (t - 3)(t - 2)" /> なので <InlineMath math="\alpha = 3" />、<InlineMath math="\beta = 2" /> で、定理より <InlineMath math="a_n = 3^n - 2^n" /> である。実際 <InlineMath math="a_2 = 5 \cdot 1 - 6 \cdot 0 = 5 = 9 - 4" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カタラン数の漸化式</h2>

            <p className="leading-relaxed">次に、項どうしの積を含む漸化式を考えます。§2.3 で見るように、括弧のつけ方や二分木など、「全体を2つの部分に分け、それぞれが同じ種類の小さな対象になる」構造の個数は、次の漸化式をみたします。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (カタラン数)">
                <p>次の漸化式で定まる数 <InlineMath math="C_n" /> を <b>カタラン数（Catalan number）</b>という。</p>
                <BlockMath math="C_0 = 1, \qquad C_{n+1} = \sum_{k=0}^{n}C_k C_{n-k} \quad (n \ge 0)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (最初の値)">
                <p>漸化式から順に計算すると、次のようになる。</p>
                <BlockMath math="\begin{aligned} C_1 &= C_0C_0 = 1, \\ C_2 &= C_0C_1 + C_1C_0 = 2, \\ C_3 &= 2 + 1 + 2 = 5, \\ C_4 &= 5 + 2 + 2 + 5 = 14, \\ C_5 &= 14 + 5 + 4 + 5 + 14 = 42 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">漸化式の右辺 <InlineMath math="\displaystyle \sum_k C_k C_{n-k}" /> は、母関数の積 <InlineMath math="C(x)^2" /> の係数そのものです。このため、母関数は簡単な2次方程式をみたします。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (カタラン数の母関数の方程式)">
                <p><InlineMath math="\displaystyle C(x) = \sum_{n \ge 0}C_n x^n" /> とすると、次が成り立つ。</p>
                <BlockMath math="x\,C(x)^2 - C(x) + 1 = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1 + xC(x)^2" /> の定数項は <InlineMath math="1 = C_0" /> である。<InlineMath math="n \ge 0" /> について、その <InlineMath math="x^{n+1}" /> の係数は <InlineMath math="C(x)^2" /> の <InlineMath math="x^n" /> の係数 <InlineMath math="\displaystyle \sum_{k=0}^{n}C_kC_{n-k} = C_{n+1}" /> である。よって <InlineMath math="1 + xC(x)^2 = C(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2次方程式を解の公式で解くと <InlineMath math="C(x) = \dfrac{1 - \sqrt{1 - 4x}}{2x}" /> となるはずです。ただし、形式的冪級数としての <InlineMath math="\sqrt{1 - 4x}" /> が何であるかを、まず定めなければなりません。そのために、二項係数の上の数を実数に広げます。</p>

            <ContentBox type="definition" title="Definition 2.2-3 (一般二項係数)">
                <p>実数 <InlineMath math="\alpha" /> と整数 <InlineMath math="n \ge 0" /> に対して、次の数を <b>一般二項係数（generalized binomial coefficient）</b>という。</p>
                <BlockMath math="\binom{\alpha}{n} = \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}, \qquad \binom{\alpha}{0} = 1" />
                <p>形式的冪級数 <InlineMath math="(1 + x)^\alpha" /> を次で定める。</p>
                <BlockMath math="(1 + x)^\alpha = \sum_{n \ge 0}\binom{\alpha}{n}x^n" />
                <p><InlineMath math="\alpha" /> が非負整数 <InlineMath math="m" /> のときは、<InlineMath math="n > m" /> で分子に因子 <InlineMath math="0" /> が現れるので、二項定理の <InlineMath math="(1 + x)^m" /> と一致する。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.2-5 (<InlineMath math="(1 + x)^{1/2}" /> の展開)</span>}>
                <p><InlineMath math="\binom{1/2}{1} = \dfrac{1}{2}" />、<InlineMath math="\binom{1/2}{2} = \dfrac{(1/2)(-1/2)}{2} = -\dfrac{1}{8}" />、<InlineMath math="\binom{1/2}{3} = \dfrac{(1/2)(-1/2)(-3/2)}{6} = \dfrac{1}{16}" /> なので、次のようになる。</p>
                <BlockMath math="(1 + x)^{1/2} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \cdots" />
                <p>この級数を2乗すると、<InlineMath math="x^2" /> の係数は <InlineMath math="\frac{1}{4} - \frac{2}{8} = 0" />、<InlineMath math="x^3" /> の係数は <InlineMath math="\frac{2}{16} - \frac{2}{16} = 0" /> となり、<InlineMath math="1 + x" /> に近づいていく様子が見える。</p>
            </ContentBox>

            <p className="leading-relaxed">例で見たことが、すべての係数で正しいことを示します。鍵は、係数の等式を「<InlineMath math="\alpha" /> と <InlineMath math="\beta" /> の多項式の等式」とみることです。整数のときに成り立つ等式は、多項式として成り立ちます。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (指数法則)">
                <p>実数 <InlineMath math="\alpha, \beta" /> に対して、形式的冪級数として次が成り立つ。</p>
                <BlockMath math="(1 + x)^\alpha (1 + x)^\beta = (1 + x)^{\alpha + \beta}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^n" /> の係数を比べると、示すべきことは次の等式である。</p>
                <BlockMath math="\sum_{k=0}^{n}\binom{\alpha}{k}\binom{\beta}{n-k} = \binom{\alpha + \beta}{n}" />
                <p><InlineMath math="n" /> を固定すると、両辺の差 <InlineMath math="D(\alpha, \beta)" /> は <InlineMath math="\alpha, \beta" /> の多項式である。<InlineMath math="\alpha, \beta" /> が非負整数のとき、この等式はヴァンデルモンドの恒等式（Theorem 1.2-2）なので、<InlineMath math="D = 0" /> である。</p>
                <p className="mt-2">まず非負整数 <InlineMath math="b" /> を固定すると、<InlineMath math="D(\alpha, b)" /> は <InlineMath math="\alpha" /> の多項式で、すべての非負整数を根にもつ。<InlineMath math="0" /> でない多項式の根は有限個なので、<InlineMath math="D(\alpha, b)" /> は多項式として <InlineMath math="0" /> であり、すべての実数 <InlineMath math="\alpha" /> で <InlineMath math="D(\alpha, b) = 0" /> である。次に任意の実数 <InlineMath math="\alpha" /> を固定すると、<InlineMath math="D(\alpha, \beta)" /> は <InlineMath math="\beta" /> の多項式で、すべての非負整数を根にもつので、同じ理由で恒等的に <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、<InlineMath math="1 - 4x" /> の平方根にあたる級数が作れます。あとは、2次方程式の2つの解のどちらがカタラン数の母関数かを、定数項で決めます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (カタラン数の公式)">
                <p>すべての <InlineMath math="n \ge 0" /> で次が成り立つ。</p>
                <BlockMath math="C_n = \frac{1}{n+1}\binom{2n}{n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>級数 <InlineMath math="S" /> を、<InlineMath math="x^m" /> の係数が <InlineMath math="s_m = \binom{1/2}{m}(-4)^m" /> であるものと定める。Lemma 2.2-1 の係数の等式で <InlineMath math="\alpha = \beta = 1/2" /> とし、両辺に <InlineMath math="(-4)^n" /> を掛けると、<InlineMath math="\displaystyle \sum_k s_k s_{n-k} = \binom{1}{n}(-4)^n" /> を得る。よって <InlineMath math="S^2 = 1 - 4x" /> である。</p>
                <p className="mt-2">Proposition 2.2-1 の両辺に <InlineMath math="4x" /> を掛けて整理すると、次のようになる。</p>
                <BlockMath math="(2xC - 1)^2 = 1 - 4x = S^2" />
                <p>よって <InlineMath math="(2xC - 1 - S)(2xC - 1 + S) = 0" /> であり、Proposition 2.1-2 より <InlineMath math="2xC - 1 = S" /> または <InlineMath math="2xC - 1 = -S" /> である。定数項は左辺が <InlineMath math="-1" />、<InlineMath math="S" /> が <InlineMath math="1" /> なので、<InlineMath math="2xC = 1 - S" /> である。</p>
                <p className="mt-2"><InlineMath math="x^{n+1}" /> の係数を比べると <InlineMath math="2C_n = -s_{n+1}" /> である。<InlineMath math="m \ge 1" /> について、</p>
                <BlockMath math="s_m = \frac{1}{m!}\prod_{i=0}^{m-1}(-4)\Bigl(\frac{1}{2} - i\Bigr) = \frac{1}{m!}\prod_{i=0}^{m-1}(4i - 2)" />
                <p>であり、<InlineMath math="i = 0" /> の因子は <InlineMath math="-2" />、残りは <InlineMath math="\displaystyle \prod_{i=1}^{m-1}2(2i - 1) = \dfrac{(2m-2)!}{(m-1)!}" /> である（<InlineMath math="2 \cdot 4 \cdots (2m-2) = 2^{m-1}(m-1)!" /> を使う）。よって次を得る。</p>
                <BlockMath math="s_m = -\frac{2\,(2m-2)!}{(m-1)!\,m!}" />
                <p><InlineMath math="m = n + 1" /> を代入して <InlineMath math="C_n = \dfrac{(2n)!}{n!\,(n+1)!} = \dfrac{1}{n+1}\dbinom{2n}{n}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般二項定理から出てきた公式が、漸化式で計算した値と一致するかを確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.2-6 (<InlineMath math="C_4" /> の確認)</span>}>
                <p><InlineMath math="C_4 = \dfrac{1}{5}\dbinom{8}{4} = \dfrac{70}{5} = 14" /> で、Example 2.2-4 の値と一致する。<InlineMath math="C_5 = \dfrac{1}{6}\dbinom{10}{5} = \dfrac{252}{6} = 42" /> も一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">公式が得られたので、カタラン数がどれくらいの速さで増えるかもわかります。</p>

            <ContentBox type="remark" title="カタラン数の増え方">
                <p>公式から、<InlineMath math="C_{n+1}/C_n = \dfrac{2(2n+1)}{n+2}" /> であり、この比は <InlineMath math="n" /> が大きくなると <InlineMath math="4" /> に近づきます。より詳しく、<InlineMath math="n" /> が大きいとき <InlineMath math="C_n" /> はおよそ <InlineMath math="\dfrac{4^n}{n^{3/2}\sqrt{\pi}}" /> であることが、階乗の近似（スターリングの公式）から分かります。母関数の分母や平方根の中身が <InlineMath math="0" /> になる点（ここでは <InlineMath math="x = 1/4" />）が増え方の底 <InlineMath math="4" /> を決めるという現象は、母関数を解析的に調べる理論の出発点です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、漸化式を母関数の方程式に変えて解く方法を、フィボナッチ数とカタラン数で実行しました。カタラン数では、一般二項係数を使って平方根の級数を作り、零因子がないことで解を選びました。次の節では、カタラン数がどのような対象を数えているのかを、いくつもの具体的な解釈で見ていきます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>漸化式に <InlineMath math="x^n" /> を掛けて足すと、母関数のみたす方程式が得られる</li>
                    <li>フィボナッチ数の母関数は <InlineMath math="x/(1 - x - x^2)" /> で、部分分数分解からビネの公式が出る</li>
                    <li>カタラン数の母関数は <InlineMath math="xC^2 - C + 1 = 0" /> をみたす</li>
                    <li>一般二項係数で <InlineMath math="\sqrt{1 - 4x}" /> を展開すると、<InlineMath math="C_n = \binom{2n}{n}/(n+1)" /> が得られる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
