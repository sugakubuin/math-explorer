import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ApplicationsOfLLL() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">LLL アルゴリズムは、格子の「短いベクトル」を、実際に見つけられる強力な道具です。短いベクトルを探したい問題は、数学の様々な場面にあり、整数の間の関係式を探す問題、多項式の因子の復元、そして暗号の解読が、代表的な応用です。</p>

            <p className="leading-relaxed">この節では、まず、実数の間の整数関係を LLL で見つける方法を調べます。次に、前の節のツァッセンハウスのアルゴリズムの、部分集合の探索を置き換える、因子の復元の仕組みを説明します。最後に、部分和問題に基づく暗号（ナップサック暗号）を、格子の言葉で解読します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整数関係の発見</h2>

            <p className="leading-relaxed">実数 <InlineMath math="x_0, \ldots, x_n" /> の間に、整数係数の一次の関係式があるかどうかを探す問題は、代数的数の最小多項式を、数値から推定する問題などに現れます。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (整数関係)">
                <p>実数 <InlineMath math="x_0, \ldots, x_n" /> に対し、少なくとも 1 つは 0 でない整数 <InlineMath math="a_0, \ldots, a_n" /> で、次を満たすものを、<b>整数関係（integer relation）</b>という。</p>
                <BlockMath math="a_0 x_0 + a_1 x_1 + \cdots + a_n x_n = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (代数的数の最小多項式)">
                <p><InlineMath math="x = \sqrt{2} + \sqrt{3} \approx 3.1462643699" /> のべき <InlineMath math="1, x, x^2, x^3, x^4" /> の間の整数関係を探す。<InlineMath math="N = 10^{12}" /> とし、<InlineMath math="b_i = (e_i,\ \lfloor N x^i \rceil) \in \mathbb{Z}^6" />（<InlineMath math="i = 0, \ldots, 4" />、<InlineMath math="e_i" /> は第 <InlineMath math="i" /> 単位ベクトル、<InlineMath math="\lfloor \cdot \rceil" /> は最も近い整数）が生成する格子に、LLL アルゴリズムを適用すると、簡約基底の最初のベクトルは、次になる。</p>
                <BlockMath math="(1,\ 0,\ -10,\ 0,\ 1,\ 4)" />
                <p>これは、関係 <InlineMath math="1 - 10 x^2 + x^4 = 0" />（<InlineMath math="x^2 = 5 + 2\sqrt{6}" /> から <InlineMath math="x^4 = 49 + 20\sqrt{6}" /> となり、確かに <InlineMath math="49 + 20\sqrt{6} - 50 - 20\sqrt{6} + 1 = 0" /> である）の係数 <InlineMath math="(1, 0, -10, 0, 1)" /> に、最後の成分 4 が付いたものである。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法が働く理由は、格子のベクトルの最後の成分が、関係式の値を、<InlineMath math="N" /> 倍にしたものに近いことにあります。その近さを、評価します。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (整数関係と格子の短いベクトル)">
                <p>実数 <InlineMath math="x_0, \ldots, x_n" /> と、正の整数 <InlineMath math="N" /> に対し、<InlineMath math="b_i = (e_i,\ \lfloor N x_i \rceil) \in \mathbb{Z}^{n+2}" /> が生成する格子の元 <InlineMath math="v = \sum a_i b_i = (a_0, \ldots, a_n, w)" /> について、次が成り立つ。</p>
                <BlockMath math="\left| \sum_{i=0}^{n} a_i x_i \right| \le \frac{1}{N} \left( |w| + \frac{1}{2} \sum_{i=0}^{n} |a_i| \right)" />
                <p>また、<InlineMath math="(a_0, \ldots, a_n)" /> が整数関係ならば、対応する格子の元の最後の成分は、<InlineMath math="|w| \le \frac{1}{2} \sum |a_i|" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon_i = N x_i - \lfloor N x_i \rceil" /> とおくと、<InlineMath math="|\varepsilon_i| \le 1/2" /> で、<InlineMath math="w = \sum a_i \lfloor N x_i \rceil" /> である。したがって、</p>
                <BlockMath math="N \sum a_i x_i = \sum a_i \varepsilon_i + w" />
                <p className="mt-2">である。両辺の絶対値を取り、<InlineMath math="|\sum a_i \varepsilon_i| \le \frac{1}{2} \sum |a_i|" /> を使うと、前半を得る。<InlineMath math="(a_i)" /> が整数関係なら、左辺が 0 なので、<InlineMath math="w = -\sum a_i \varepsilon_i" /> で、後半を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、整数関係は格子の短いベクトルに対応するので、LLL で見つかる可能性が高いことがわかります。もう 1 つの例を見ます。</p>

            <ContentBox type="example" title="Example 5.4-2 (黄金比の関係式)">
                <p>黄金比 <InlineMath math="\varphi = (1 + \sqrt{5})/2 \approx 1.6180339887" /> について、<InlineMath math="1, \varphi, \varphi^2" /> の整数関係を探す。<InlineMath math="N = 1000" /> として、<InlineMath math="\lfloor N \cdot 1 \rceil = 1000" />、<InlineMath math="\lfloor N \varphi \rceil = 1618" />、<InlineMath math="\lfloor N \varphi^2 \rceil = 2618" /> から、基底は次の 3 本である。</p>
                <BlockMath math="(1, 0, 0, 1000),\quad (0, 1, 0, 1618),\quad (0, 0, 1, 2618)" />
                <p>LLL を適用すると、簡約基底の最初のベクトルは <InlineMath math="(-1, -1, 1, 0)" /> で、関係 <InlineMath math="-1 - \varphi + \varphi^2 = 0" />（すなわち <InlineMath math="\varphi^2 = \varphi + 1" />）が得られる。実際、最後の成分は <InlineMath math="-1000 - 1618 + 2618 = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式の因子の復元</h2>

            <p className="leading-relaxed">ツァッセンハウスのアルゴリズムの、部分集合の探索を避けるために、持ち上げた因子 <InlineMath math="h" /> を約数に持つ多項式の格子を作り、その短いベクトルから、真の因子を読み取ります。次の定理は、短いベクトルが、真の因子の倍数になる条件を与えます。ここで、多項式の係数ベクトルの長さを <InlineMath math="\lVert g \rVert" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (レンストラの判定法)">
                <p><InlineMath math="g, v \in \mathbb{Z}[x]" /> を 0 でない多項式とし、<InlineMath math="g" /> は <InlineMath math="\mathbb{Q}" /> 上で既約とする。monic で正の次数の <InlineMath math="h \in \mathbb{Z}[x]" /> があり、<InlineMath math="h" /> が <InlineMath math="g" /> と <InlineMath math="v" /> を、どちらも法 <InlineMath math="p^k" /> で割り切る（すなわち、<InlineMath math="g \equiv h g_1" />、<InlineMath math="v \equiv h v_1 \pmod{p^k}" /> となる整数係数の <InlineMath math="g_1, v_1" /> がある）とする。このとき、</p>
                <BlockMath math="p^k > \lVert g \rVert^{\deg v}\, \lVert v \rVert^{\deg g}" />
                <p>ならば、<InlineMath math="g" /> は <InlineMath math="\mathbb{Q}[x]" /> で <InlineMath math="v" /> を割り切る。特に <InlineMath math="g" /> が monic ならば、<InlineMath math="v" /> の <InlineMath math="g" /> による商は整数係数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> が <InlineMath math="v" /> を割り切らないとすると、<InlineMath math="g" /> は既約なので、<InlineMath math="g" /> と <InlineMath math="v" /> は <InlineMath math="\mathbb{Q}[x]" /> で互いに素で、Theorem 3.2-1 により、終結式 <InlineMath math="R = \mathrm{Res}(g, v)" /> は 0 でない整数である。Theorem 3.2-2 により、<InlineMath math="A g + B v = R" /> となる <InlineMath math="A, B \in \mathbb{Z}[x]" /> がある。</p>
                <p className="mt-2">法 <InlineMath math="p^k" /> で、<InlineMath math="R \equiv h (A g_1 + B v_1)" /> である。<InlineMath math="q = A g_1 + B v_1" /> とおく。<InlineMath math="q \not\equiv 0 \pmod{p^k}" /> と仮定し、<InlineMath math="p^k" /> で割り切れない係数を持つ項のうち、最高次の項を <InlineMath math="q_j x^j" /> とする。<InlineMath math="h" /> は monic なので、<InlineMath math="h q - R" /> の <InlineMath math="x^{j + \deg h}" /> の係数は、<InlineMath math="q_j" /> と <InlineMath math="p^k" /> の倍数の和で、<InlineMath math="p^k" /> で割り切れない。一方、<InlineMath math="j + \deg h \ge 1" /> で、<InlineMath math="R" /> は定数なので、この係数は <InlineMath math="hq - R \equiv 0" /> の係数として <InlineMath math="p^k" /> で割り切れるはずで、矛盾する。よって <InlineMath math="q \equiv 0" />、したがって <InlineMath math="R \equiv 0 \pmod{p^k}" /> で、<InlineMath math="p^k \le |R|" /> である。</p>
                <p className="mt-2">他方、<InlineMath math="R" /> は、シルベスター行列の行列式で、その行は、<InlineMath math="g" /> の係数を並べた <InlineMath math="\deg v" /> 本（長さ <InlineMath math="\lVert g \rVert" />）と、<InlineMath math="v" /> の係数を並べた <InlineMath math="\deg g" /> 本（長さ <InlineMath math="\lVert v \rVert" />）である。<InlineMath math="R \ne 0" /> なので行は一次独立で、Proposition 5.3-2 と <InlineMath math="\lVert b_i^* \rVert \le \lVert b_i \rVert" /> により、<InlineMath math="|R| \le \lVert g \rVert^{\deg v} \lVert v \rVert^{\deg g}" /> である。これは、仮定に反する。</p>
                <p className="mt-2">最後の主張：<InlineMath math="g" /> が monic のとき、<InlineMath math="\mathbb{Z}[x]" /> で、<InlineMath math="v" /> を <InlineMath math="g" /> で割る割り算は、係数の割り算を含まないので、商と余りは整数係数で、余りは <InlineMath math="\mathbb{Q}[x]" /> で 0 なので、0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使って、因子を復元する手順は、次のとおりです。<InlineMath math="f" /> の持ち上げた因子 <InlineMath math="h" />（法 <InlineMath math="p^k" />）に対し、次数が <InlineMath math="m" /> 未満で、<InlineMath math="h" /> で法 <InlineMath math="p^k" /> で割り切れる多項式の全体は、格子をなします。<InlineMath math="h" /> を約数に持つ真の因子 <InlineMath math="g" /> は、この格子の元で、係数が小さいので、短いベクトルになります。LLL でその短いベクトルを見つけ、定理で、それが <InlineMath math="g" /> の倍数であることを確かめます。小さな多項式で、実際に動かしてみます。</p>

            <ContentBox type="example" title="Example 5.4-3 (格子による因子の復元)">
                <p><InlineMath math="f = x^4 - x^3 - 7x - 3" /> とする（実は <InlineMath math="f = (x^2 + x + 3)(x^2 - 2x - 1)" />）。<InlineMath math="p = 5" /> では、<InlineMath math="f \equiv (x + 2)(x - 1)(x^2 - 2x - 1)" /> と平方因子なしに分解する。1 次因子 <InlineMath math="x - 1" /> を、法 <InlineMath math="5^3 = 125" /> に持ち上げると、<InlineMath math="h = x - 91" /> となる（<InlineMath math="91 \equiv 1 \pmod{5}" /> で、<InlineMath math="f(91) \equiv 0 \pmod{125}" />）。</p>
                <p className="mt-2">次数が 3 未満で、<InlineMath math="h" /> が法 125 で割り切る多項式 <InlineMath math="c_0 + c_1 x + c_2 x^2" /> の全体は、係数ベクトル <InlineMath math="(c_0, c_1, c_2)" /> の格子で、次の 3 本が基底をなす。</p>
                <BlockMath math="(125, 0, 0),\quad (-91, 1, 0),\quad (0, -91, 1)" />
                <p>順に、<InlineMath math="125" />、<InlineMath math="h = x - 91" />、<InlineMath math="x h = x^2 - 91 x" /> に対応する。LLL を適用すると、簡約基底は <InlineMath math="(3, 1, 1)" />、<InlineMath math="(-2, -1, 3)" />、<InlineMath math="(4, -10, 1)" /> となり、最初のベクトルは <InlineMath math="v = x^2 + x + 3" /> である。</p>
                <p className="mt-2">実際に割ると、<InlineMath math="f = (x^2 + x + 3)(x^2 - 2x - 1)" /> で、<InlineMath math="v" /> は <InlineMath math="f" /> の真の因子 <InlineMath math="g" /> に等しい。Theorem 5.4-2 の条件は、<InlineMath math="v = g" /> で <InlineMath math="\lVert g \rVert^2 = 11" />、<InlineMath math="\lVert g \rVert^{\deg v} \lVert v \rVert^{\deg g} = 11 \cdot 11 = 121 < 125" /> と成り立つので、この格子で長さの 2 乗が 11 以下の元は、<InlineMath math="g" /> の倍数だけである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ナップサック暗号の解読</h2>

            <p className="leading-relaxed">LLL の有名な応用の 1 つが、部分和問題に基づく暗号の解読です。部分和問題は、いくつかの重みの中から、いくつかを選んで、合計が与えられた値になるようにする問題です。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (部分和問題とナップサック暗号)">
                <p>正の整数 <InlineMath math="a_1, \ldots, a_n" /> と整数 <InlineMath math="s" /> に対し、</p>
                <BlockMath math="\sum_{i=1}^{n} x_i a_i = s \qquad (x_i \in \{0, 1\})" />
                <p>を満たす <InlineMath math="x = (x_1, \ldots, x_n)" /> を求める問題を<b>部分和問題（subset sum problem）</b>という。<InlineMath math="(a_i)" /> を公開鍵、<InlineMath math="x" /> を平文（<InlineMath math="n" /> ビット）、<InlineMath math="s" /> を暗号文とする暗号を、<b>ナップサック暗号（knapsack cryptosystem）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-4 (部分和問題の例)">
                <p><InlineMath math="n = 8" />、<InlineMath math="a = (41309,\ 77124,\ 52611,\ 90377,\ 63958,\ 28845,\ 71290,\ 35672)" />、<InlineMath math="s = 255587" /> とする。この <InlineMath math="s" /> を作る 0 と 1 の組 <InlineMath math="x" /> を、見つけたい。<InlineMath math="2^8 = 256" /> 通りを全部調べる方法もあるが、<InlineMath math="n" /> が大きいと不可能である。答えは <InlineMath math="x = (1, 0, 1, 1, 0, 0, 1, 0)" /> で、確かに <InlineMath math="41309 + 52611 + 90377 + 71290 = 255587" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この問題を、格子の最短ベクトル問題に直します。重みを含む基底ベクトルと、すべて 1 のベクトルを使うと、解が、成分が <InlineMath math="\pm 1" /> の短いベクトルとして現れます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (部分和問題の格子による表現)">
                <p>正の整数 <InlineMath math="N" /> に対し、<InlineMath math="\mathbb{Z}^{n+1}" /> の格子 <InlineMath math="L" /> を、次の <InlineMath math="n + 1" /> 本のベクトルで生成する。</p>
                <BlockMath math="b_i = (2 e_i,\ N a_i) \ (1 \le i \le n), \qquad b_{n+1} = (1, 1, \ldots, 1,\ N s)" />
                <p>(1) <InlineMath math="x" /> が部分和問題の解ならば、<InlineMath math="v_x = b_{n+1} - \sum x_i b_i = (1 - 2x_1, \ldots, 1 - 2x_n,\ 0)" /> は <InlineMath math="L" /> の元で、最後の成分は 0、他の成分は <InlineMath math="\pm 1" /> である。</p>
                <p className="mt-2">(2) 逆に、<InlineMath math="v = \sum z_i b_i + z_{n+1} b_{n+1} \in L" /> の最後の成分が 0 で、他の成分が <InlineMath math="\pm 1" />、かつ <InlineMath math="z_{n+1} = \pm 1" /> ならば、<InlineMath math="z_{n+1} = 1" /> のとき <InlineMath math="x_i = (1 - v_i)/2" /> が、<InlineMath math="z_{n+1} = -1" /> のとき <InlineMath math="x_i = (1 + v_i)/2" /> が、部分和問題の解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="v_x" /> の第 <InlineMath math="i" /> 成分は <InlineMath math="1 - 2x_i = \pm 1" /> で、最後の成分は <InlineMath math="N s - N \sum x_i a_i = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="z_{n+1} = t = \pm 1" /> とする。第 <InlineMath math="i" /> 成分は <InlineMath math="2 z_i + t = v_i" />、最後の成分は <InlineMath math="N (\sum z_i a_i + t s) = 0" /> である。<InlineMath math="z_i = (v_i - t)/2" /> を代入すると、<InlineMath math="\sum (v_i - t) a_i / 2 + t s = 0" /> となる。両辺に <InlineMath math="t" /> を掛け、<InlineMath math="t^2 = 1" /> を使うと、<InlineMath math="\sum (t v_i - 1) a_i / 2 + s = 0" />、すなわち <InlineMath math="\displaystyle \sum_i \frac{1 - t v_i}{2} a_i = s" /> を得る。ここで <InlineMath math="x_i = (1 - t v_i)/2 \in \{0, 1\}" /> は、<InlineMath math="t = 1" /> のとき <InlineMath math="(1 - v_i)/2" />、<InlineMath math="t = -1" /> のとき <InlineMath math="(1 + v_i)/2" /> で、主張のとおりである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 5.4-4 の問題に、この格子を適用します。</p>

            <ContentBox type="example" title="Example 5.4-5 (LLL による解読)">
                <p>Example 5.4-4 で、<InlineMath math="N = 4" /> とする。<InlineMath math="\mathbb{Z}^9" /> の 9 本の基底ベクトルは、<InlineMath math="b_i = (2 e_i,\ 4 a_i)" />（<InlineMath math="i = 1, \ldots, 8" />）と、<InlineMath math="b_9 = (1, \ldots, 1,\ 4 \cdot 255587)" /> である。LLL アルゴリズム（定数 <InlineMath math="3/4" />）を適用すると、簡約基底の最初のベクトルは、次のようになる。</p>
                <BlockMath math="(-1,\ 1,\ -1,\ -1,\ 1,\ 1,\ -1,\ 1,\ 0)" />
                <p>最後の成分は 0 で、他の成分は <InlineMath math="\pm 1" /> である。これは、<InlineMath math="v_x" />（<InlineMath math="x = (1, 0, 1, 1, 0, 0, 1, 0)" />）そのもので、<InlineMath math="z_9 = 1" /> に対応する。Theorem 5.4-3 (2) により、<InlineMath math="x_i = (1 - v_i)/2" /> から、<InlineMath math="x = (1, 0, 1, 1, 0, 0, 1, 0)" /> が復元できる。</p>
            </ContentBox>

            <p className="leading-relaxed">この攻撃の位置づけを、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (低密度の部分和問題)">
                <p>部分和問題の難しさは、重みの大きさ（桁数）に対して、個数 <InlineMath math="n" /> がどれだけ多いか（密度）に依存します。Example 5.4-4 では、<InlineMath math="n = 8" /> で、重みは約 17 ビットなので、密度は約 0.5 です。密度が小さい（低密度の）問題では、解が格子の非常に短いベクトルになり、LLL で見つかります。メルクル＝ヘルマン型のナップサック暗号は、重みに特別な構造を持たせて、低密度に近い状態にしたため、この種の攻撃で解読されました。ここで調べた <InlineMath math="N" /> や格子の選び方は、実際の攻撃では、さまざまに改良されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実数の間の整数関係は、<InlineMath math="(e_i, \lfloor N x_i \rceil)" /> が生成する格子の短いベクトルとして、LLL で見つかる。</li>
                    <li>持ち上げた因子で割り切れる多項式の格子の短いベクトルは、条件 <InlineMath math="p^k > \lVert g \rVert^{\deg v} \lVert v \rVert^{\deg g}" /> のもとで、真の因子の倍数になる。</li>
                    <li>部分和問題の解は、格子の成分が <InlineMath math="\pm 1" /> で、最後の成分が 0 の短いベクトルに対応する。</li>
                    <li>低密度のナップサック暗号は、LLL で解読できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
