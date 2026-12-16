import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_6_1 } from '../figures/Figures';

export default function EulerZigzagNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">数を並べるとき、大小がジグザグに交互に入れ替わる並べ方を考えます。たとえば <InlineMath math="3, 1, 4, 2" /> は「下がる、上がる、下がる」と交互になっています。このような順列を交互順列といい、その個数をオイラー数といいます。</p>

            <p className="leading-relaxed">交互順列の個数は、意外なところに現れます。1879年にアンドレは、その指数型母関数が三角関数の正割 <InlineMath math="\sec x = 1/\cos x" /> と正接 <InlineMath math="\tan x" /> の和になることを発見しました。数え上げの問題と三角関数が結びつく、美しい例です。</p>

            <p className="leading-relaxed">この節では、最大の数の位置で順列を2つに分けて漸化式を導き、前の節と同じく微分方程式を経由して、アンドレの定理を証明します。三角関数も、収束を使わない形式的冪級数として扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交互順列とその漸化式</h2>

            <p className="leading-relaxed">交互順列には、最初に下がる型と最初に上がる型があります。後で示すように両者は同数なので、どちらで数えても同じです。</p>

            <ContentBox type="definition" title="Definition 2.6-1 (交互順列とオイラー数)">
                <p>相異なる数の列 <InlineMath math="w_1, w_2, \ldots, w_n" /> が</p>
                <BlockMath math="w_1 > w_2 < w_3 > w_4 < \cdots" />
                <p>をみたす（大小が交互に入れ替わり、最初は下がる）とき <b>下上型</b>、不等号の向きがすべて逆のとき <b>上下型</b>という。両者をあわせて <b>交互順列（alternating permutation）</b>という。長さ0と1の列は、どちらの型でもあるとする。</p>
                <p className="mt-2"><InlineMath math="[n]" /> の順列で下上型のものの個数を <b>オイラー数（Euler zigzag number）</b>といい、<InlineMath math="E_n" /> と書く。<InlineMath math="E_0 = E_1 = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.6-1 (<InlineMath math="E_4" /> の一覧)</span>}>
                <p><InlineMath math="[4]" /> の下上型の順列 <InlineMath math="w_1 > w_2 < w_3 > w_4" /> では、<InlineMath math="4" /> は両隣より大きくなければならないので、位置1か位置3にある。位置1なら残りは <InlineMath math="w_2 < w_3 > w_4" /> で <InlineMath math="w_3 = 3" /> となり、<InlineMath math="4132" /> と <InlineMath math="4231" /> の2個である。位置3なら <InlineMath math="w_4" /> を選び、残り2個を大きい順に並べて、<InlineMath math="2143" />、<InlineMath math="3142" />、<InlineMath math="3241" /> の3個である。よって <InlineMath math="E_4 = 5" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.6-1" caption={<>Example 2.6-1 の下上型の順列5個を折れ線で表したもの。どれも「下がる、上がる、下がる」とジグザグになる</>}>
                <Fig2_6_1 />
            </Figure>

            <p className="leading-relaxed">図の折れ線を上下にひっくり返すと、上下型の折れ線になります。これを式で表すと、各数 <InlineMath math="i" /> を <InlineMath math="n + 1 - i" /> に置き換える操作です。</p>

            <ContentBox type="proposition" title="Proposition 2.6-1 (2つの型は同数)">
                <p><InlineMath math="[n]" /> の上下型の順列の個数は、下上型の個数 <InlineMath math="E_n" /> に等しい。より一般に、相異なる <InlineMath math="n" /> 個の数の集合の順列で、上下型のものと下上型のものはどちらも <InlineMath math="E_n" /> 個ある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[n]" /> の順列 <InlineMath math="w_1 \cdots w_n" /> に、<InlineMath math="(n+1-w_1)\cdots(n+1-w_n)" /> を対応させる。この対応は2回行うと元に戻るので全単射で、すべての不等号の向きを逆にする。よって上下型と下上型を入れ替え、両者は同数である。</p>
                <p className="mt-2">相異なる <InlineMath math="n" /> 個の数の集合 <InlineMath math="X" /> の場合は、<InlineMath math="X" /> の元を小さい順に <InlineMath math="1, \ldots, n" /> と付け替えると、大小関係を保ったまま <InlineMath math="[n]" /> の順列と1対1に対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">オイラー数の漸化式は、最大の数 <InlineMath math="n + 1" /> の位置で順列を左右に分けて得られます。最大の数の両隣はそれより小さいので、そこから外側に向かって読むと、左右どちらも「下がって始まるジグザグ」になります。ただし、左右を合わせた全体が下上型か上下型かは、左側の長さの偶奇で決まります。そこで両方の型をまとめて数えます。</p>

            <ContentBox type="proposition" title="Proposition 2.6-2 (オイラー数の漸化式)">
                <p><InlineMath math="n \ge 1" /> に対して、次が成り立つ。</p>
                <BlockMath math="2E_{n+1} = \sum_{k=0}^{n}\binom{n}{k}E_k E_{n-k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n + 1 \ge 2" /> なので、<InlineMath math="[n+1]" /> の順列が上下型と下上型の両方であることはない（<InlineMath math="w_1" /> と <InlineMath math="w_2" /> の大小が決まる）。よって、どちらかの型である順列は <InlineMath math="2E_{n+1}" /> 個ある（Proposition 2.6-1）。</p>
                <p className="mt-2">そのような順列 <InlineMath math="w" /> で、<InlineMath math="n + 1" /> が位置 <InlineMath math="k + 1" /> にあるとする。左側 <InlineMath math="w_1 \cdots w_k" /> と右側 <InlineMath math="w_{k+2} \cdots w_{n+1}" /> は、<InlineMath math="n+1" /> の隣から外向きに読むと、どちらも次の形になる。</p>
                <BlockMath math="w_k < w_{k-1} > w_{k-2} < \cdots, \qquad w_{k+2} < w_{k+3} > \cdots" />
                <p>すなわち、外向きに読んだ左側と右側は、どちらも上下型である。逆に、<InlineMath math="[n]" /> を左側の値の集合 <InlineMath math="L" />（<InlineMath math="k" /> 個）と右側の値の集合に分け、それぞれを外向きに読んで上下型になるように並べ、間に <InlineMath math="n+1" /> を置くと、全体は交互順列になる（全体の型は <InlineMath math="k" /> の偶奇で決まる）。</p>
                <p className="mt-2">この対応は全単射である。<InlineMath math="L" /> の選び方は <InlineMath math="\binom{n}{k}" /> 通り、左側の並べ方は <InlineMath math="E_k" /> 通り、右側の並べ方は <InlineMath math="E_{n-k}" /> 通り（Proposition 2.6-1）なので、<InlineMath math="k" /> について足して等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば <InlineMath math="n = 3" /> とすると、<InlineMath math="E_0 = E_1 = E_2 = 1" />、<InlineMath math="E_3 = 2" /> から、<InlineMath math="2E_4 = 2 + 3 + 3 + 2 = 10" /> となり、Example 2.6-1 の <InlineMath math="E_4 = 5" /> と一致します。続けて <InlineMath math="E_5 = 16" />、<InlineMath math="E_6 = 61" /> が求まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正接・正割と指数型母関数</h2>

            <p className="leading-relaxed">漸化式の右辺は二項畳み込みなので、指数型母関数 <InlineMath math="\displaystyle y = \sum E_n x^n/n!" /> の言葉では <InlineMath math="y^2" /> になります。左辺は微分に対応するので、<InlineMath math="y" /> は微分方程式 <InlineMath math="2y' = 1 + y^2" /> をみたします。この方程式の解として三角関数が現れます。そこで、三角関数を形式的冪級数として定義します。</p>

            <ContentBox type="definition" title="Definition 2.6-2 (三角関数の形式的冪級数)">
                <p>形式的冪級数 <InlineMath math="\sin x" />、<InlineMath math="\cos x" /> を次で定める。</p>
                <BlockMath math="\begin{aligned} \sin x &= \sum_{m \ge 0}(-1)^m\frac{x^{2m+1}}{(2m+1)!}, \\ \cos x &= \sum_{m \ge 0}(-1)^m\frac{x^{2m}}{(2m)!} \end{aligned}" />
                <p><InlineMath math="\cos x" /> の定数項は <InlineMath math="1" /> なので逆元をもつ（Proposition 2.1-1）。<b>正割（secant）</b> <InlineMath math="\sec x" /> と <b>正接（tangent）</b> <InlineMath math="\tan x" /> を次で定める。</p>
                <BlockMath math="\sec x = \frac{1}{\cos x}, \qquad \tan x = \sin x \cdot \sec x" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-2 (正割と正接の最初の項)">
                <p><InlineMath math="\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots" /> の逆元を <InlineMath math="1 + c_2x^2 + c_4x^4 + \cdots" /> とおいて積を <InlineMath math="1" /> にすると、<InlineMath math="c_2 = \frac{1}{2}" />、<InlineMath math="c_4 = \frac{1}{2}c_2 - \frac{1}{24} = \frac{5}{24}" /> である。これに <InlineMath math="\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots" /> を掛けると、次を得る。</p>
                <BlockMath math="\begin{aligned} \sec x &= 1 + \frac{x^2}{2} + \frac{5x^4}{24} + \cdots, \\ \tan x &= x + \frac{x^3}{3} + \frac{2x^5}{15} + \cdots \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">関数としての三角関数では、微分の公式と <InlineMath math="\sin^2 x + \cos^2 x = 1" /> が成り立ちました。形式的冪級数でも同じことを、係数の計算と形式微分の性質から示します。</p>

            <ContentBox type="lemma" title="Lemma 2.6-1 (三角関数の級数の性質)">
                <p>形式的冪級数として、次が成り立つ。</p>
                <p className="mt-2">(1) 微分の公式</p>
                <BlockMath math="(\sin x)' = \cos x, \qquad (\cos x)' = -\sin x" />
                <p>(2) 平方の和</p>
                <BlockMath math="\sin^2 x + \cos^2 x = 1" />
                <p>(3) 定数項が <InlineMath math="0" /> でない級数 <InlineMath math="A" /> の逆元の微分</p>
                <BlockMath math="\Bigl(\frac{1}{A}\Bigr)' = -\frac{A'}{A^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\sin x" /> の <InlineMath math="x^{2m+1}" /> の項 <InlineMath math="(-1)^m x^{2m+1}/(2m+1)!" /> を微分すると <InlineMath math="(-1)^m x^{2m}/(2m)!" /> で、<InlineMath math="\cos x" /> の項になる。<InlineMath math="\cos x" /> の <InlineMath math="x^{2m}" /> の項（<InlineMath math="m \ge 1" />）を微分すると <InlineMath math="(-1)^m x^{2m-1}/(2m-1)!" /> で、これは <InlineMath math="-\sin x" /> の <InlineMath math="x^{2(m-1)+1}" /> の項である。</p>
                <p className="mt-2">(2) <InlineMath math="P = \sin^2 x + \cos^2 x" /> とおく。積の法則と (1) より <InlineMath math="P' = 2\sin x\cos x - 2\cos x\sin x = 0" /> なので、Proposition 2.1-3 (3) より <InlineMath math="P" /> は定数で、その値は定数項 <InlineMath math="0 + 1 = 1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="A \cdot (1/A) = 1" /> を微分すると、積の法則より <InlineMath math="A'(1/A) + A(1/A)' = 0" /> である。両辺に <InlineMath math="1/A" /> を掛けて整理すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで準備が整いました。オイラー数の指数型母関数と <InlineMath math="\sec x + \tan x" /> が同じ微分方程式と初期値をみたすことを示します。</p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (アンドレの定理)">
                <p>オイラー数の指数型母関数について、次が成り立つ。</p>
                <BlockMath math="\sum_{n \ge 0}E_n\frac{x^n}{n!} = \sec x + \tan x" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を <InlineMath math="y" /> とする。<InlineMath math="\displaystyle 2y' = \sum_n 2E_{n+1}x^n/n!" /> である。Proposition 2.4-2 より <InlineMath math="y^2" /> の <InlineMath math="x^n/n!" /> の係数は <InlineMath math="\displaystyle \sum_k\binom{n}{k}E_kE_{n-k}" /> で、これは Proposition 2.6-2 より <InlineMath math="n \ge 1" /> で <InlineMath math="2E_{n+1}" /> に等しく、<InlineMath math="n = 0" /> では <InlineMath math="E_0^2 = 1" />（<InlineMath math="2E_1 = 2" />）である。よって次を得る。</p>
                <BlockMath math="2y' = 1 + y^2, \qquad y(0) = 1" />
                <p>次に <InlineMath math="z = \sec x + \tan x" /> とする。Lemma 2.6-1 (3) と (1) より <InlineMath math="(\sec x)' = \sin x\sec^2 x = \tan x\sec x" /> であり、積の法則より <InlineMath math="(\tan x)' = \cos x\sec x + \sin x\tan x\sec x = 1 + \tan^2 x" /> である。また (2) の両辺に <InlineMath math="\sec^2 x" /> を掛けると <InlineMath math="1 + \tan^2 x = \sec^2 x" /> である。これらを使うと次のようになる。</p>
                <BlockMath math="\begin{aligned} 2z' &= 2\tan x\sec x + 2\sec^2 x, \\ 1 + z^2 &= 1 + \sec^2 x + 2\sec x\tan x + \tan^2 x \\ &= 2\sec^2 x + 2\sec x\tan x \end{aligned}" />
                <p>よって <InlineMath math="2z' = 1 + z^2" />、<InlineMath math="z(0) = 1 + 0 = 1" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="2Y' = 1 + Y^2" />、<InlineMath math="Y(0) = 1" /> をみたす級数 <InlineMath math="\displaystyle Y = \sum y_nx^n" /> はただ1つである。実際、<InlineMath math="x^n" /> の係数を比べると <InlineMath math="2(n+1)y_{n+1}" /> は <InlineMath math="y_0, \ldots, y_n" /> の多項式で表されるので、<InlineMath math="y_0 = 1" /> から係数が順に決まる。よって <InlineMath math="y = z" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\sec x" /> は偶数次の項だけ、<InlineMath math="\tan x" /> は奇数次の項だけをもつので、偶数番目のオイラー数は <InlineMath math="\sec x" /> から、奇数番目は <InlineMath math="\tan x" /> から読み取れます。</p>

            <ContentBox type="example" title="Example 2.6-3 (係数の読み取り)">
                <p>Example 2.6-2 より、次のようになる。</p>
                <BlockMath math="\begin{aligned} &\sec x + \tan x \\ &\quad = 1 + x + \frac{x^2}{2} + \frac{x^3}{3} + \frac{5x^4}{24} + \frac{2x^5}{15} + \cdots \end{aligned}" />
                <p>係数に <InlineMath math="n!" /> を掛けると <InlineMath math="1, 1, 1, 2, 5, 16" /> となり、<InlineMath math="E_0, \ldots, E_5" /> と一致する（<InlineMath math="3! \cdot \frac{1}{3} = 2" />、<InlineMath math="5! \cdot \frac{2}{15} = 16" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">交互順列の個数は、三角関数の展開係数として現れました。この数には、似た名前の数がいくつかあるので注意が必要です。</p>

            <ContentBox type="remark" title="名前の似た数との区別">
                <p>偶数番目の <InlineMath math="E_{2m}" /> はセカント数（secant number）、奇数番目の <InlineMath math="E_{2m+1}" /> はタンジェント数（tangent number）とも呼ばれます。「オイラー数」という名前は、順列の上昇の個数を数える別の数（Eulerian number）にも使われるので、文献を読むときは定義を確かめる必要があります。また、微分積分学で学ぶ関数としての <InlineMath math="\sec x" />、<InlineMath math="\tan x" /> のマクローリン展開の係数は、ここで求めた形式的冪級数の係数と一致します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、交互順列を最大の数の位置で分けて漸化式を導き、その指数型母関数が <InlineMath math="\sec x + \tan x" /> であることを微分方程式の解の一意性から示しました。これで第2章を終えます。母関数は、漸化式を解く道具であると同時に、数え上げの対象どうしの関係を式の関係として見せてくれる道具でもありました。次の章では、集合の重なりを足し引きして数える包除原理と、その一般化であるメビウス反転を学びます。</p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>大小が交互に入れ替わる順列が交互順列で、下上型の個数がオイラー数 <InlineMath math="E_n" /> である</li>
                    <li>最大の数の位置で分けると <InlineMath math="\displaystyle 2E_{n+1} = \sum_k\binom{n}{k}E_kE_{n-k}" /> が得られる</li>
                    <li>三角関数を形式的冪級数として定義すると、微分の公式と <InlineMath math="\sin^2 x + \cos^2 x = 1" /> が成り立つ</li>
                    <li>指数型母関数は微分方程式 <InlineMath math="2y' = 1 + y^2" /> をみたし、<InlineMath math="\sec x + \tan x" /> に等しい</li>
                </ul>
            </ContentBox>
        </section>
    );
}
