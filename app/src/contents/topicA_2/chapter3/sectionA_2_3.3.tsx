import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function PosetsAndZetaFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">包除原理では、添字の集合 <InlineMath math="I" /> の部分集合の上で和をとりました。整数論では、約数の上で和をとる公式がよく現れます。両者に共通するのは、「小さいもの」から「大きいもの」へ向かう順序の構造です。ただし、どちらの順序でも、比べられない組があります。<InlineMath math="\{1\}" /> と <InlineMath math="\{2\}" /> はどちらも他方を含みませんし、<InlineMath math="2" /> と <InlineMath math="3" /> はどちらも他方を割り切りません。</p>

            <p className="leading-relaxed">このような順序を半順序といいます。この節では半順序集合（ポセット）を定義し、その構造を図示するハッセ図を導入します。さらに、半順序集合の区間の上の関数に積を定め、ゼータ関数という特別な関数を定義します。次の節では、このゼータ関数の逆元としてメビウス関数を導入し、包除原理を一般化していきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半順序集合とハッセ図</h2>

            <p className="leading-relaxed">実数の大小 <InlineMath math="\le" /> がもつ性質のうち、「どの2つも比べられる」を除いた3つを取り出します。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (半順序集合)">
                <p>集合 <InlineMath math="P" /> 上の関係 <InlineMath math="\le" /> が、すべての <InlineMath math="x, y, z \in P" /> について次の3条件をみたすとき、<InlineMath math="\le" /> を <b>半順序（partial order）</b>といい、組 <InlineMath math="(P, \le)" /> を <b>半順序集合（partially ordered set）</b>または <b>ポセット（poset）</b>という。</p>
                <p className="mt-2">(1) 反射律</p>
                <BlockMath math="x \le x" />
                <p>(2) 反対称律</p>
                <BlockMath math="x \le y,\ y \le x \implies x = y" />
                <p>(3) 推移律</p>
                <BlockMath math="x \le y,\ y \le z \implies x \le z" />
                <p><InlineMath math="x \le y" /> かつ <InlineMath math="x \ne y" /> のとき <InlineMath math="x < y" /> と書く。<InlineMath math="x \le y" /> または <InlineMath math="y \le x" /> のとき、<InlineMath math="x, y" /> は <b>比較可能</b>という。どの2元も比較可能な半順序を <b>全順序（total order）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (半順序集合の例)">
                <p>(1) <InlineMath math="[3]" /> の部分集合全体は、包含関係 <InlineMath math="\subset" /> について半順序集合である。<InlineMath math="\{1\}" /> と <InlineMath math="\{2\}" /> は比較可能でないので、全順序ではない。</p>
                <p className="mt-2">(2) <InlineMath math="12" /> の正の約数全体 <InlineMath math="\{1, 2, 3, 4, 6, 12\}" /> は、「<InlineMath math="a" /> が <InlineMath math="b" /> を割り切る」（<InlineMath math="a \mid b" /> と書く）を <InlineMath math="a \le b" /> とすると半順序集合である。反対称律は、<InlineMath math="a \mid b" /> かつ <InlineMath math="b \mid a" /> なら正の整数どうしで <InlineMath math="a = b" /> となることから従う。<InlineMath math="2" /> と <InlineMath math="3" /> は比較可能でない。</p>
                <p className="mt-2">(3) 実数の大小 <InlineMath math="\le" /> は全順序である。</p>
            </ContentBox>

            <p className="leading-relaxed">メビウス関数を定義するには、2つの元の「間にある」元の全体を扱います。また、半順序集合を図で表すには、間に何もない組だけを線で結べば十分です。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (区間とハッセ図)">
                <p>半順序集合 <InlineMath math="P" /> の元 <InlineMath math="x \le y" /> に対して、次の集合を <b>区間（interval）</b>という。</p>
                <BlockMath math="[x, y] = \{z \in P \mid x \le z \le y\}" />
                <p>すべての区間が有限集合であるとき、<InlineMath math="P" /> は <b>局所有限（locally finite）</b>であるという。<InlineMath math="x < y" /> で、<InlineMath math="x < z < y" /> となる <InlineMath math="z" /> がないとき、<InlineMath math="y" /> は <InlineMath math="x" /> を <b>被覆（ひふく）する（cover）</b>といい、<InlineMath math="x \lessdot y" /> と書く。</p>
                <p className="mt-2">有限な半順序集合の各元を点で表し、<InlineMath math="x \lessdot y" /> のとき <InlineMath math="y" /> を <InlineMath math="x" /> より上に置いて線分で結んだ図を、<b>ハッセ図（Hasse diagram）</b>という。<InlineMath math="x < y" /> であることは、<InlineMath math="x" /> から上向きの線分をたどって <InlineMath math="y" /> に着けることと同じである。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.3-2 (<InlineMath math="12" /> の約数のハッセ図)</span>}>
                <p>Example 3.3-1 (2) の半順序集合で、被覆関係は次の7つである。</p>
                <BlockMath math="\begin{aligned} &1 \lessdot 2,\ 1 \lessdot 3,\ 2 \lessdot 4,\ 2 \lessdot 6, \\ &3 \lessdot 6,\ 4 \lessdot 12,\ 6 \lessdot 12 \end{aligned}" />
                <p>たとえば <InlineMath math="1 < 4" /> だが <InlineMath math="1 < 2 < 4" /> なので、<InlineMath math="4" /> は <InlineMath math="1" /> を被覆しない。区間 <InlineMath math="[2, 12] = \{2, 4, 6, 12\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>Example 3.3-2 の <InlineMath math="12" /> の約数の半順序集合のハッセ図。線分は被覆関係を表す</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">図では、<InlineMath math="2" /> と <InlineMath math="3" /> は同じ高さにあり、線分でつながっていません。これが比較可能でないことを表しています。ハッセ図が長方形の格子の形をしているのは偶然ではなく、§3.6 で約数の半順序集合を2つの全順序の「直積」として理解します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接続代数とゼータ関数</h2>

            <p className="leading-relaxed">包除原理や約数についての公式では、「<InlineMath math="x" /> 以下のすべての <InlineMath math="y" /> について足す」という和が現れます。このような和を、区間の上の関数の積として代数的に扱うのが接続代数です。積の形は行列の積によく似ています。</p>

            <ContentBox type="definition" title="Definition 3.3-3 (接続代数)">
                <p><InlineMath math="P" /> を局所有限な半順序集合とする。<InlineMath math="x \le y" /> をみたす組 <InlineMath math="(x, y)" /> ごとに実数 <InlineMath math="f(x, y)" /> を与える関数 <InlineMath math="f" /> の全体を <InlineMath math="I(P)" /> と書く。和を <InlineMath math="(f + g)(x, y) = f(x,y) + g(x,y)" />、積（<b>畳み込み（convolution）</b>）を次で定めたものを、<InlineMath math="P" /> の <b>接続代数（incidence algebra）</b>という。</p>
                <BlockMath math="(f * g)(x, y) = \sum_{z \in [x, y]}f(x, z)\,g(z, y)" />
                <p>また、次の関数 <InlineMath math="\delta \in I(P)" /> を <b>デルタ関数</b>という。</p>
                <BlockMath math="\delta(x, y) = \begin{cases} 1 & (x = y) \\ 0 & (x < y) \end{cases}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (3元の鎖での積)">
                <p>全順序集合 <InlineMath math="0 < 1 < 2" />（3元の鎖という）で、<InlineMath math="\eta(x, y)" /> を <InlineMath math="y" /> が <InlineMath math="x" /> を被覆するとき <InlineMath math="1" />、それ以外は <InlineMath math="0" /> とする。このとき次のようになる。</p>
                <BlockMath math="\begin{aligned} (\eta * \eta)(0, 2) &= \eta(0,0)\eta(0,2) + \eta(0,1)\eta(1,2) \\ &\quad + \eta(0,2)\eta(2,2) = 0 + 1 + 0 = 1 \end{aligned}" />
                <p>これは、<InlineMath math="0" /> から <InlineMath math="2" /> へ被覆関係を2回たどる道 <InlineMath math="0 \lessdot 1 \lessdot 2" /> が1本あることを表す。</p>
            </ContentBox>

            <p className="leading-relaxed">接続代数で最も基本的な関数は、比較可能な組すべてに <InlineMath math="1" /> を与える関数です。リーマンのゼータ関数との類似から（§3.5 の Remark を参照）、ゼータ関数と呼ばれます。</p>

            <ContentBox type="definition" title="Definition 3.3-4 (ゼータ関数)">
                <p>局所有限な半順序集合 <InlineMath math="P" /> の接続代数の元 <InlineMath math="\zeta" /> を、次で定める。これを <InlineMath math="P" /> の <b>ゼータ関数（zeta function）</b>という。</p>
                <BlockMath math="\zeta(x, y) = 1 \quad (x \le y)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-4 (ゼータ関数の積)">
                <p><InlineMath math="\displaystyle (\zeta * \zeta)(x, y) = \sum_{z \in [x, y]}1 = |[x, y]|" /> で、区間の元の個数である。たとえば Example 3.3-2 では <InlineMath math="(\zeta * \zeta)(2, 12) = 4" /> である。<InlineMath math="[n]" /> の部分集合の半順序集合では、<InlineMath math="S \subset T" /> のとき <InlineMath math="S \subset U \subset T" /> となる <InlineMath math="U" /> は <InlineMath math="T \setminus S" /> の部分集合を <InlineMath math="S" /> に加えたものなので、<InlineMath math="(\zeta * \zeta)(S, T) = 2^{|T \setminus S|}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に <InlineMath math="\zeta" /> を <InlineMath math="k" /> 回掛けたものは、<InlineMath math="x = z_0 \le z_1 \le \cdots \le z_k = y" /> となる列の個数を数えます。このように、接続代数の積は、半順序集合の中の列を数える道具になります。積が普通の数の積と同じように計算できることを確かめておきます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (接続代数の積の性質)">
                <p><InlineMath math="f, g, h \in I(P)" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) 結合法則</p>
                <BlockMath math="(f * g) * h = f * (g * h)" />
                <p>(2) <InlineMath math="\delta" /> は単位元である。</p>
                <BlockMath math="\delta * f = f * \delta = f" />
                <p>(3) 分配法則 <InlineMath math="f * (g + h) = f * g + f * h" />、<InlineMath math="(f + g) * h = f * h + g * h" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \le y" /> とする。定義を2回使うと、次のように書ける。</p>
                <BlockMath math="\begin{aligned} &\bigl((f * g) * h\bigr)(x, y) \\ &= \sum_{w \in [x,y]}\sum_{z \in [x,w]}f(x,z)g(z,w)h(w,y) \end{aligned}" />
                <p>これは <InlineMath math="x \le z \le w \le y" /> をみたすすべての組 <InlineMath math="(z, w)" /> にわたる和で、<InlineMath math="(f * (g * h))(x, y)" /> も同じ組にわたる同じ項の和である。区間は有限なので和の順序を入れ替えてよく、両者は等しい。</p>
                <p className="mt-2">(2) <InlineMath math="\displaystyle (\delta * f)(x, y) = \sum_{z}\delta(x, z)f(z, y)" /> で、<InlineMath math="z = x" /> の項だけが残り <InlineMath math="f(x, y)" /> になる。<InlineMath math="f * \delta" /> も同様である。(3) は積の定義が各因子について線形であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">結合法則と単位元の存在により、接続代数は行列の積とよく似た構造をもちます。実際、次のように行列として表せます。</p>

            <ContentBox type="remark" title="接続代数と上三角行列">
                <p>有限な半順序集合では、元を <InlineMath math="x_1, \ldots, x_m" /> と、<InlineMath math="x_i < x_j" /> なら <InlineMath math="i < j" /> となるように並べられます（極小な元を1つずつ取り出していけばよい）。<InlineMath math="f \in I(P)" /> に、<InlineMath math="(i, j)" /> 成分が <InlineMath math="x_i \le x_j" /> なら <InlineMath math="f(x_i, x_j)" />、そうでなければ <InlineMath math="0" /> である行列を対応させると、これは上三角行列で、畳み込みは行列の積になります。この見方では、<InlineMath math="\delta" /> は単位行列で、次の節で導入するメビウス関数は、ゼータ関数の行列の逆行列にあたります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、半順序集合とハッセ図を定義し、区間の上の関数の畳み込みとゼータ関数を導入しました。ゼータ関数は「<InlineMath math="x" /> 以下の元をすべて足す」という操作を表しています。次の節では、その操作を元に戻す関数、すなわちゼータ関数の逆元としてメビウス関数を定義します。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>反射律・反対称律・推移律をみたす関係が半順序で、比較できない組があってよい</li>
                    <li>区間 <InlineMath math="[x, y]" /> と被覆関係を定義し、被覆関係を線分で結んだ図がハッセ図である</li>
                    <li>接続代数は区間上の関数に畳み込み積を入れたもので、結合法則をみたし <InlineMath math="\delta" /> が単位元である</li>
                    <li>ゼータ関数 <InlineMath math="\zeta(x,y) = 1" /> の積 <InlineMath math="\zeta * \zeta" /> は区間の元の個数を数える</li>
                </ul>
            </ContentBox>
        </section>
    );
}
