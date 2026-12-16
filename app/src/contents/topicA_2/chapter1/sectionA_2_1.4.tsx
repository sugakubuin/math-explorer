import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1, Fig1_4_2 } from '../figures/Figures';

export default function StirlingNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">二項係数は、集合から部分集合を選ぶ方法の数でした。この節では、もう少し複雑な2種類の分け方を数えます。1つは、置換をいくつかの巡回（サイクル）に分ける方法、もう1つは、集合をいくつかの名前のない組（ブロック）に分ける方法です。それぞれの個数を、第1種・第2種のスターリング数といいます。</p>

            <p className="leading-relaxed">どちらのスターリング数も、パスカルの漸化式とよく似た漸化式をみたします。さらに、多項式 <InlineMath math="x^n" /> と下降階乗 <InlineMath math="(x)_n = x(x-1)\cdots(x-n+1)" /> を互いに書き換えるときの係数として現れます。数え上げの量が多項式の係数になるという現象は、第2章の母関数で本格的に使います。</p>

            <p className="leading-relaxed">まず、置換と、その巡回による表し方を準備します。置換の巡回分解は、第4章の巡回指標でも中心的な道具になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">置換と巡回分解</h2>

            <p className="leading-relaxed">順列 <InlineMath math="3\,1\,2" /> は、「1番目に3、2番目に1、3番目に2を置く」という並べ方です。これを、<InlineMath math="1 \mapsto 3" />、<InlineMath math="2 \mapsto 1" />、<InlineMath math="3 \mapsto 2" /> という写像とみると、順列を合成したり、くり返し適用したりできます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (置換と巡回置換)">
                <p>有限集合 <InlineMath math="X" /> から <InlineMath math="X" /> 自身への全単射を、<InlineMath math="X" /> の <b>置換（permutation）</b>という。すべての元を動かさない置換を <b>恒等置換（identity）</b>といい、<InlineMath math="\mathrm{id}" /> と書く。置換 <InlineMath math="\sigma, \tau" /> の合成 <InlineMath math="\sigma\tau" /> は、先に <InlineMath math="\tau" />、次に <InlineMath math="\sigma" /> を適用する置換 <InlineMath math="x \mapsto \sigma(\tau(x))" /> とする。</p>
                <p className="mt-2">相異なる元 <InlineMath math="a_1, \ldots, a_r" /> を <InlineMath math="a_1 \mapsto a_2 \mapsto \cdots \mapsto a_r \mapsto a_1" /> と写し、他の元を動かさない置換を、長さ <InlineMath math="r" /> の <b>巡回置換（cyclic permutation）</b>または <b>サイクル（cycle）</b>といい、<InlineMath math="(a_1\,a_2\,\cdots\,a_r)" /> と書く（巡回記法）。長さ1のサイクル <InlineMath math="(a)" /> は恒等置換である。2つのサイクルは、現れる元に共通のものがないとき <b>互いに素</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 ([6] の置換)">
                <p>次の表で与えられる <InlineMath math="[6]" /> の置換 <InlineMath math="\sigma" /> を考える。上の段が元、下の段がその行き先である。</p>
                <BlockMath math="\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 3 & 4 & 5 & 2 & 1 & 6 \end{pmatrix}" />
                <p><InlineMath math="1 \mapsto 3 \mapsto 5 \mapsto 1" />、<InlineMath math="2 \mapsto 4 \mapsto 2" />、<InlineMath math="6 \mapsto 6" /> なので、<InlineMath math="\sigma = (1\,3\,5)(2\,4)(6)" /> と書ける。サイクルの個数は3である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>Example 1.4-1 の置換 <InlineMath math="\sigma = (1\,3\,5)(2\,4)(6)" />。各元から行き先へ矢印を引くと、3つの輪に分かれる</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">図のように、置換を矢印で描くと、いくつかの輪に分かれます。どんな置換でもこうなることを示すのが、次の命題です。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (巡回分解)">
                <p>有限集合 <InlineMath math="X" /> の置換 <InlineMath math="\sigma" /> は、互いに素なサイクル（長さ1のものも含め、<InlineMath math="X" /> の各元がちょうど1つに現れるもの）の積に表せる。この表し方は、サイクルの順序と、各サイクルの書き始めの元を除いて、ただ1通りである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in X" /> をとり、<InlineMath math="x, \sigma(x), \sigma^2(x), \ldots" /> を考える。<InlineMath math="X" /> は有限なので、ある <InlineMath math="i < j" /> で <InlineMath math="\sigma^i(x) = \sigma^j(x)" /> となる。<InlineMath math="\sigma" /> は単射なので、両辺に <InlineMath math="\sigma" /> の逆写像を <InlineMath math="i" /> 回適用して <InlineMath math="x = \sigma^{j-i}(x)" /> を得る。そこで <InlineMath math="\sigma^r(x) = x" /> となる最小の <InlineMath math="r \ge 1" /> をとると、<InlineMath math="x, \sigma(x), \ldots, \sigma^{r-1}(x)" /> は相異なり、<InlineMath math="\sigma" /> はこれらをサイクル <InlineMath math="(x\,\sigma(x)\,\cdots\,\sigma^{r-1}(x))" /> と同じように動かす。この集合を <InlineMath math="x" /> の軌跡と呼ぶ。</p>
                <p className="mt-2">2つの軌跡は、共通の元 <InlineMath math="y" /> をもてば、どちらも <InlineMath math="y" /> から <InlineMath math="\sigma" /> を何回か適用して得られる元の全体なので、一致する。よって <InlineMath math="X" /> は互いに交わらない軌跡に分かれ、<InlineMath math="\sigma" /> は各軌跡のサイクルの積である。</p>
                <p className="mt-2">一意性：<InlineMath math="\sigma" /> が互いに素なサイクルの積に表されているとき、<InlineMath math="x" /> を含むサイクルは、<InlineMath math="x" /> から <InlineMath math="\sigma" /> をくり返し適用してたどれるので、<InlineMath math="x" /> の軌跡のサイクルと一致する。よってサイクルの集まりは <InlineMath math="\sigma" /> から決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第1種スターリング数</h2>

            <p className="leading-relaxed">巡回分解が一意なので、置換ごとにサイクルの個数が決まります。<InlineMath math="n" /> 元の置換を、サイクルの個数で分類したときの個数が、第1種スターリング数です。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (第1種スターリング数)">
                <p><InlineMath math="[n]" /> の置換のうち、巡回分解のサイクル（長さ1のものも数える）がちょうど <InlineMath math="k" /> 個のものの個数を、<b>符号なし第1種スターリング数（unsigned Stirling number of the first kind）</b>といい、<InlineMath math="c(n, k)" /> または <InlineMath math="\genfrac{[}{]}{0pt}{}{n}{k}" /> と書く。<InlineMath math="c(0, 0) = 1" /> とし、<InlineMath math="n \ge 1" /> では <InlineMath math="c(n, 0) = 0" />、<InlineMath math="k > n" /> では <InlineMath math="c(n,k) = 0" /> とする。また、次の数を <b>符号付き第1種スターリング数</b>という。</p>
                <BlockMath math="s(n, k) = (-1)^{n-k}c(n, k)" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-2 (<InlineMath math="n = 3" /> の場合)</span>}>
                <p><InlineMath math="[3]" /> の置換は6個ある。恒等置換 <InlineMath math="(1)(2)(3)" /> はサイクル3個、<InlineMath math="(1\,2)(3)" />、<InlineMath math="(1\,3)(2)" />、<InlineMath math="(2\,3)(1)" /> はサイクル2個、<InlineMath math="(1\,2\,3)" />、<InlineMath math="(1\,3\,2)" /> はサイクル1個である。よって <InlineMath math="c(3,1) = 2" />、<InlineMath math="c(3,2) = 3" />、<InlineMath math="c(3,3) = 1" /> で、合計は <InlineMath math="3! = 6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に <InlineMath math="\displaystyle \sum_k c(n,k) = n!" /> です。<InlineMath math="c(n,k)" /> を小さい <InlineMath math="n" /> から計算するには、最後の元 <InlineMath math="n+1" /> がどう入っているかで分類します。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (第1種スターリング数の漸化式)">
                <p><InlineMath math="n \ge 0" />、<InlineMath math="k \ge 1" /> に対して、次が成り立つ。</p>
                <BlockMath math="c(n+1, k) = n\,c(n, k) + c(n, k-1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[n+1]" /> の置換でサイクルが <InlineMath math="k" /> 個のものを、元 <InlineMath math="n+1" /> が長さ1のサイクル <InlineMath math="(n+1)" /> をなすかどうかで分ける。</p>
                <p className="mt-2">なす場合は、それを除くと <InlineMath math="[n]" /> の置換でサイクルが <InlineMath math="k-1" /> 個のものになり、この対応は全単射なので <InlineMath math="c(n, k-1)" /> 個ある。</p>
                <p className="mt-2">なさない場合は、<InlineMath math="n+1" /> を含むサイクルから <InlineMath math="n+1" /> を取り除く（<InlineMath math="\cdots a \mapsto n+1 \mapsto b \cdots" /> を <InlineMath math="a \mapsto b" /> に縮める）と、<InlineMath math="[n]" /> の置換でサイクルが <InlineMath math="k" /> 個のものになる。逆に、<InlineMath math="[n]" /> のそのような置換と元 <InlineMath math="a \in [n]" /> を与えると、<InlineMath math="a" /> の直後に <InlineMath math="n+1" /> を差し込む方法がただ1つある。差し込む位置は <InlineMath math="n" /> 通りなので、<InlineMath math="n\,c(n,k)" /> 個ある。和の法則より漸化式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この漸化式は、多項式 <InlineMath math="x(x+1)\cdots(x+n-1)" /> に因子 <InlineMath math="x + n" /> を掛けるときの係数の変化と同じ形をしています。そのため、第1種スターリング数は次の展開の係数になります。左辺の積を <b>上昇階乗（rising factorial）</b>といい、<InlineMath math="x^{(n)}" /> や <InlineMath math="x^{\overline{n}}" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (上昇階乗と下降階乗の展開)">
                <p><InlineMath math="n \ge 0" /> に対して、多項式として次の等式が成り立つ。</p>
                <BlockMath math="x(x+1)\cdots(x+n-1) = \sum_{k=0}^{n} c(n,k)\,x^k" />
                <BlockMath math="(x)_n = x(x-1)\cdots(x-n+1) = \sum_{k=0}^{n} s(n,k)\,x^k" />
                <p><InlineMath math="n = 0" /> のとき、左辺はどちらも <InlineMath math="1" /> とする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1つ目を <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 0" /> では両辺とも <InlineMath math="1" /> である。<InlineMath math="n" /> で成り立つとすると、</p>
                <BlockMath math="\begin{aligned} &x(x+1)\cdots(x+n) \\ &\quad = (x + n)\sum_{k} c(n,k)\,x^k \\ &\quad = \sum_{k}\bigl(c(n,k-1) + n\,c(n,k)\bigr)x^k \end{aligned}" />
                <p>となり、Theorem 1.4-1 より係数は <InlineMath math="c(n+1,k)" /> である。</p>
                <p className="mt-2">2つ目は、1つ目の <InlineMath math="x" /> に <InlineMath math="-x" /> を代入すると、左辺は <InlineMath math="(-x)(-x+1)\cdots(-x+n-1) = (-1)^n (x)_n" /> になることから従う。実際、両辺に <InlineMath math="(-1)^n" /> を掛けると、<InlineMath math="x^k" /> の係数は <InlineMath math="(-1)^{n+k}c(n,k) = s(n,k)" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの展開を、<InlineMath math="n = 3" /> で書き下してみます。係数がスターリング数の表と一致することを確かめてください。</p>

            <ContentBox type="example" title={<span>Example 1.4-3 (<InlineMath math="n = 3" /> の展開)</span>}>
                <p><InlineMath math="x(x+1)(x+2) = x^3 + 3x^2 + 2x" /> の係数 <InlineMath math="1, 3, 2" /> は、Example 1.4-2 の <InlineMath math="c(3,3), c(3,2), c(3,1)" /> と一致する。また <InlineMath math="(x)_3 = x^3 - 3x^2 + 2x" /> の係数は <InlineMath math="s(3,3) = 1" />、<InlineMath math="s(3,2) = -3" />、<InlineMath math="s(3,1) = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第2種スターリング数</h2>

            <p className="leading-relaxed">次に、集合をいくつかの組に分ける方法を数えます。多項係数との違いは、組に名前がなく、組の大きさも決めていないことです。たとえば4人を2つの部屋に分けるとき、部屋に区別がなければ、「1さんと2さん／3さんと4さん」と「3さんと4さん／1さんと2さん」は同じ分け方です。</p>

            <ContentBox type="definition" title="Definition 1.4-3 (集合の分割と第2種スターリング数)">
                <p>集合 <InlineMath math="X" /> の空でない部分集合の集まり <InlineMath math="\{B_1, \ldots, B_k\}" /> で、互いに交わらず、和集合が <InlineMath math="X" /> であるものを、<InlineMath math="X" /> の <b>分割（set partition）</b>といい、各 <InlineMath math="B_i" /> を <b>ブロック（block）</b>という。ブロックの順序は区別しない。</p>
                <p className="mt-2"><InlineMath math="[n]" /> の分割でブロックがちょうど <InlineMath math="k" /> 個のものの個数を <b>第2種スターリング数（Stirling number of the second kind）</b>といい、<InlineMath math="S(n, k)" /> または <InlineMath math="\genfrac{\{}{\}}{0pt}{}{n}{k}" /> と書く。<InlineMath math="S(0,0) = 1" /> とし、<InlineMath math="n \ge 1" /> では <InlineMath math="S(n, 0) = 0" />、<InlineMath math="k > n" /> では <InlineMath math="S(n,k) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 ([4] を2つのブロックに分ける)">
                <p><InlineMath math="[4]" /> の分割でブロックが2個のものは、1元と3元に分けるもの4個と、2元ずつに分けるもの3個で、次の7個である。よって <InlineMath math="S(4, 2) = 7" /> である。</p>
                <BlockMath math="\begin{aligned} &\{1\}\{2,3,4\},\ \{2\}\{1,3,4\},\ \{3\}\{1,2,4\}, \\ &\{4\}\{1,2,3\},\ \{1,2\}\{3,4\}, \\ &\{1,3\}\{2,4\},\ \{1,4\}\{2,3\} \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 1.4-2" caption={<>Example 1.4-4 の7個の分割。同じ枠で囲んだ元が1つのブロックをなす</>}>
                <Fig1_4_2 />
            </Figure>

            <p className="leading-relaxed">第2種スターリング数にも、最後の元に注目する漸化式があります。第1種との違いは、係数が <InlineMath math="n" /> ではなく <InlineMath math="k" /> になる点です。</p>

            <ContentBox type="theorem" title="Theorem 1.4-3 (第2種スターリング数の漸化式)">
                <p><InlineMath math="n \ge 0" />、<InlineMath math="k \ge 1" /> に対して、次が成り立つ。</p>
                <BlockMath math="S(n+1, k) = k\,S(n, k) + S(n, k-1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[n+1]" /> の分割でブロックが <InlineMath math="k" /> 個のものを、<InlineMath math="\{n+1\}" /> が単独のブロックかどうかで分ける。単独なら、それを除くと <InlineMath math="[n]" /> のブロック <InlineMath math="k-1" /> 個の分割になり、<InlineMath math="S(n,k-1)" /> 個ある。単独でなければ、<InlineMath math="n+1" /> を取り除くと <InlineMath math="[n]" /> のブロック <InlineMath math="k" /> 個の分割になる。逆に、そのような分割と、<InlineMath math="n+1" /> を加えるブロックの選び方 <InlineMath math="k" /> 通りから、もとの分割がただ1つ決まる。よって <InlineMath math="k\,S(n,k)" /> 個ある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第2種スターリング数は、全射の個数と直接結びついています。全射 <InlineMath math="f \colon [n] \to [k]" /> があると、各値の逆像 <InlineMath math="f^{-1}(i) = \{x \mid f(x) = i\}" /> が空でないブロックになり、分割ができるからです。この対応から、<InlineMath math="x^n" /> を下降階乗で表す公式も得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-4 (全射の個数と下降階乗による展開)">
                <p>(1) <InlineMath math="[n]" /> から <InlineMath math="[k]" /> への全射の個数は <InlineMath math="k!\,S(n,k)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="n \ge 0" /> に対して、多項式として次の等式が成り立つ。</p>
                <BlockMath math="x^n = \sum_{k=0}^{n} S(n,k)\,(x)_k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 全射 <InlineMath math="f" /> に、分割 <InlineMath math="\{f^{-1}(1), \ldots, f^{-1}(k)\}" /> と、各ブロックにつけた値の情報を対応させる。逆に、ブロック <InlineMath math="k" /> 個の分割と、ブロックに <InlineMath math="1, \ldots, k" /> を重ならないように割り当てる方法 <InlineMath math="k!" /> 通りを与えると、全射がただ1つ決まる。積の法則より全射は <InlineMath math="k!\,S(n,k)" /> 個である。</p>
                <p className="mt-2">(2) 正の整数 <InlineMath math="x" /> に対して、<InlineMath math="[n]" /> から <InlineMath math="[x]" /> への写像 <InlineMath math="x^n" /> 個を、像の大きさ <InlineMath math="k" /> で分類する。像になる <InlineMath math="k" /> 元集合 <InlineMath math="T" /> の選び方が <InlineMath math="\binom{x}{k}" /> 通り、<InlineMath math="[n]" /> から <InlineMath math="T" /> への全射が (1) より <InlineMath math="k!\,S(n,k)" /> 個なので、次を得る。</p>
                <BlockMath math="x^n = \sum_{k=0}^{n}\binom{x}{k}k!\,S(n,k) = \sum_{k=0}^{n}S(n,k)\,(x)_k" />
                <p>両辺は <InlineMath math="x" /> の多項式で、すべての正の整数 <InlineMath math="x" /> で値が一致する。差の多項式は無限に多くの根をもつので、<InlineMath math="0" /> でない多項式ではありえない（<InlineMath math="0" /> でない <InlineMath math="d" /> 次多項式の根は高々 <InlineMath math="d" /> 個である）。よって多項式として等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(1) と Theorem 1.1-2 を合わせると、第2種スターリング数の明示的な式 <InlineMath math="\displaystyle S(n,k) = \frac{1}{k!}\sum_{j=0}^{k}(-1)^j\binom{k}{j}(k-j)^n" /> が得られます。(2) を小さな値で確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.4-5 (<InlineMath math="n = 3" /> の展開)</span>}>
                <p><InlineMath math="S(3,1) = 1" />、<InlineMath math="S(3,2) = 3" />、<InlineMath math="S(3,3) = 1" /> なので、次が成り立つ。</p>
                <BlockMath math="x^3 = (x)_3 + 3(x)_2 + (x)_1" />
                <p><InlineMath math="x = 2" /> では、左辺は <InlineMath math="8" />、右辺は <InlineMath math="0 + 3 \cdot 2 + 2 = 8" /> で一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">2種類のスターリング数は、多項式の書き換えの向きが逆になっているだけです。このことを、行列の言葉で見直しておきます。</p>

            <ContentBox type="remark" title="2種類のスターリング数は互いに逆">
                <p>Theorem 1.4-2 は「下降階乗を <InlineMath math="x^k" /> で表す係数」、Theorem 1.4-4 (2) は「<InlineMath math="x^n" /> を下降階乗で表す係数」を与えます。一方の書き換えをしてから他方の書き換えをすると元に戻るので、<InlineMath math="S(n,k)" /> を並べた表と <InlineMath math="s(n,k)" /> を並べた表は、行列として互いに逆行列になります。第1種と第2種という呼び名は、この双対（そうつい）な関係を表しています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、置換の巡回分解を使って第1種スターリング数を、集合の分割を使って第2種スターリング数を定義し、どちらも多項式の書き換えの係数になることを示しました。第2章では、ブロックの個数を決めずに分割の総数を数えるベル数を、指数型母関数で調べます。次の節では、集合ではなく整数を分ける方法を数えます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>置換は互いに素なサイクルの積に一意に分解され、サイクルが <InlineMath math="k" /> 個の置換の個数が <InlineMath math="c(n,k)" /> である</li>
                    <li><InlineMath math="c(n+1,k) = n\,c(n,k) + c(n,k-1)" /> で、<InlineMath math="c(n,k)" /> は上昇階乗の展開係数である</li>
                    <li>ブロックが <InlineMath math="k" /> 個の分割の個数が <InlineMath math="S(n,k)" /> で、<InlineMath math="S(n+1,k) = k\,S(n,k) + S(n,k-1)" /> をみたす</li>
                    <li>全射の個数は <InlineMath math="k!\,S(n,k)" /> で、<InlineMath math="\displaystyle x^n = \sum_k S(n,k)(x)_k" /> が成り立つ</li>
                </ul>
            </ContentBox>
        </section>
    );
}
