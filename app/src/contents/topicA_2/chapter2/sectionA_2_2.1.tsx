import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrdinaryGeneratingFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章では、二項係数やスターリング数、分割数などの数列を、1つずつ数えてきました。この章では、数列 <InlineMath math="a_0, a_1, a_2, \ldots" /> 全体を、1つの式 <InlineMath math="a_0 + a_1 x + a_2 x^2 + \cdots" /> にまとめて扱います。これを母関数（generating function）といいます。</p>

            <p className="leading-relaxed">母関数の利点は、数列についての操作が、式についての計算に置き換わることです。数列を1つずらすことは <InlineMath math="x" /> で割ることに、部分和をとることは <InlineMath math="1 - x" /> で割ることに、2つの数列を「畳み込む」ことは式の積に対応します。数え上げの問題を式の計算に移せば、因数分解や部分分数分解といった代数の道具が使えます。</p>

            <p className="leading-relaxed">ただし、無限に続く和を扱うので、収束の問題を避けなければなりません。そこでこの節では、<InlineMath math="x" /> に数を代入することを考えず、係数の列そのものを計算の対象とする形式的冪級数（けいしきてきべききゅうすう）を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">形式的冪級数</h2>

            <p className="leading-relaxed">多項式は有限個の係数の列でした。その列を無限に伸ばし、和と積を多項式と同じ規則で定めます。積の係数はどれも有限個の和なので、収束を考える必要がありません。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (形式的冪級数)">
                <p>実数の列 <InlineMath math="(a_n)_{n \ge 0}" /> を、変数 <InlineMath math="x" /> を使って次のように書いたものを <b>形式的冪級数（formal power series）</b>という。その全体を <InlineMath math="\mathbb{R}[[x]]" /> と書く。</p>
                <BlockMath math="A = \sum_{n \ge 0} a_n x^n = a_0 + a_1 x + a_2 x^2 + \cdots" />
                <p><InlineMath math="a_n" /> を <InlineMath math="A" /> の <InlineMath math="x^n" /> の <b>係数</b>といい、<InlineMath math="[x^n]A" /> と書く。<InlineMath math="a_0" /> を <b>定数項</b>という。2つの級数は、すべての係数が等しいとき等しいとする。<InlineMath math="\displaystyle B = \sum_n b_n x^n" /> との和と積を、次で定める。</p>
                <BlockMath math="\begin{aligned} A + B &= \sum_{n \ge 0}(a_n + b_n)x^n, \\ AB &= \sum_{n \ge 0}\Bigl(\sum_{k=0}^{n}a_k b_{n-k}\Bigr)x^n \end{aligned}" />
                <p>有限個を除いて係数が <InlineMath math="0" /> の級数は多項式と同じものとみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (等比級数の逆元)">
                <p><InlineMath math="\displaystyle G = \sum_{n \ge 0} x^n = 1 + x + x^2 + \cdots" /> とする。<InlineMath math="(1 - x)G" /> の <InlineMath math="x^n" /> の係数は、<InlineMath math="n = 0" /> では <InlineMath math="1" />、<InlineMath math="n \ge 1" /> では <InlineMath math="1 \cdot 1 + (-1) \cdot 1 = 0" /> である。よって <InlineMath math="(1 - x)G = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">和と積は、多項式の場合と同じく、結合法則、交換法則、分配法則をみたします。これは係数の式を書き下して和の順序を入れ替えれば確かめられます。こうして形式的冪級数は、数と同じように計算できる対象になります。この級数を使って、数列をまとめたものが母関数です。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (通常型母関数)">
                <p>数列 <InlineMath math="(a_n)_{n \ge 0}" /> に対して、形式的冪級数</p>
                <BlockMath math="A(x) = \sum_{n \ge 0} a_n x^n" />
                <p>を、数列 <InlineMath math="(a_n)" /> の <b>通常型母関数（ordinary generating function）</b>という。単に母関数ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (基本的な母関数)">
                <p>(1) 数列 <InlineMath math="a_n = 1" /> の母関数は <InlineMath math="G" /> で、Example 2.1-1 より <InlineMath math="(1-x)G = 1" /> をみたす。</p>
                <p className="mt-2">(2) <InlineMath math="m \ge 0" /> を固定し、<InlineMath math="a_n = \binom{m}{n}" /> とすると、<InlineMath math="n > m" /> では <InlineMath math="a_n = 0" /> なので母関数は多項式で、二項定理（Theorem 1.2-1）より <InlineMath math="(1 + x)^m" /> である。</p>
                <p className="mt-2">(3) 数列 <InlineMath math="a_n = 2^n" /> の母関数 <InlineMath math="A" /> は、<InlineMath math="(1 - 2x)A" /> の係数が <InlineMath math="n \ge 1" /> で <InlineMath math="2^n - 2 \cdot 2^{n-1} = 0" /> なので、<InlineMath math="(1 - 2x)A = 1" /> をみたす。</p>
            </ContentBox>

            <p className="leading-relaxed">例の (1) と (3) で現れた「<InlineMath math="(1 - x)G = 1" />」は、<InlineMath math="G" /> が <InlineMath math="1 - x" /> の逆元であることを意味します。どんな級数が逆元をもつかは、定数項だけで決まります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (逆元の存在)">
                <p>形式的冪級数 <InlineMath math="\displaystyle A = \sum_n a_n x^n" /> に対して <InlineMath math="AB = 1" /> となる <InlineMath math="B" /> が存在するための必要十分条件は、<InlineMath math="a_0 \ne 0" /> である。このとき <InlineMath math="B" /> はただ1つで、<InlineMath math="1/A" /> または <InlineMath math="A^{-1}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="AB = 1" /> の定数項を比べると <InlineMath math="a_0 b_0 = 1" /> なので、<InlineMath math="a_0 \ne 0" /> が必要である。</p>
                <p className="mt-2">逆に <InlineMath math="a_0 \ne 0" /> とする。<InlineMath math="AB = 1" /> は、<InlineMath math="a_0 b_0 = 1" /> と、<InlineMath math="n \ge 1" /> での <InlineMath math="\displaystyle \sum_{k=0}^{n} a_k b_{n-k} = 0" /> を意味する。後者は次のように書き直せる。</p>
                <BlockMath math="b_n = -\frac{1}{a_0}\sum_{k=1}^{n}a_k b_{n-k}" />
                <p>そこで <InlineMath math="b_0 = 1/a_0" /> とし、この式で <InlineMath math="b_1, b_2, \ldots" /> を順に定めると、<InlineMath math="AB = 1" /> をみたす <InlineMath math="B" /> が得られる。条件をみたす <InlineMath math="B" /> の係数は、この式で順に決まってしまうので、<InlineMath math="B" /> はただ1つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆元は、係数の連立方程式を上から順に解いて得られます。よく使う逆元を、具体的に展開しておきます。</p>

            <ContentBox type="example" title="Example 2.1-3 (逆元の展開)">
                <p>実数 <InlineMath math="a" /> に対して、Example 2.1-2 (3) と同じ計算で次が成り立つ。</p>
                <BlockMath math="\frac{1}{1 - ax} = \sum_{n \ge 0}a^n x^n" />
                <p>また、<InlineMath math="\dfrac{1}{(1-x)^2} = G \cdot G" /> の <InlineMath math="x^n" /> の係数は <InlineMath math="\displaystyle\sum_{k=0}^{n}1 \cdot 1 = n + 1" /> なので、次が成り立つ。</p>
                <BlockMath math="\frac{1}{(1-x)^2} = \sum_{n \ge 0}(n+1)x^n" />
            </ContentBox>

            <p className="leading-relaxed">普通の数では、<InlineMath math="ab = 0" /> なら <InlineMath math="a = 0" /> または <InlineMath math="b = 0" /> です。形式的冪級数でも同じことが成り立ちます。この性質は、§2.2 で級数の平方根の符号を決めるときに使います。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (零因子がないこと)">
                <p>形式的冪級数 <InlineMath math="A, B" /> について、次が成り立つ。</p>
                <BlockMath math="AB = 0 \implies A = 0 \ \text{または}\ B = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \ne 0" /> かつ <InlineMath math="B \ne 0" /> とする。<InlineMath math="A" /> の <InlineMath math="0" /> でない係数のうち次数が最小のものを <InlineMath math="a_r" />、<InlineMath math="B" /> のそれを <InlineMath math="b_s" /> とする。<InlineMath math="AB" /> の <InlineMath math="x^{r+s}" /> の係数は <InlineMath math="\displaystyle \sum_{k} a_k b_{r+s-k}" /> で、<InlineMath math="k < r" /> では <InlineMath math="a_k = 0" />、<InlineMath math="k > r" /> では <InlineMath math="b_{r+s-k} = 0" /> なので、<InlineMath math="a_r b_s \ne 0" /> に等しい。よって <InlineMath math="AB \ne 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数列の操作と級数の演算</h2>

            <p className="leading-relaxed">数列 <InlineMath math="a_n" /> に <InlineMath math="n" /> を掛けることは、級数の言葉では「微分して <InlineMath math="x" /> を掛ける」ことに当たります。微分といっても極限は使わず、多項式の微分の公式を係数ごとに当てはめて定義します。</p>

            <ContentBox type="definition" title="Definition 2.1-3 (形式微分)">
                <p>形式的冪級数 <InlineMath math="\displaystyle A = \sum_n a_n x^n" /> に対して、次の級数を <InlineMath math="A" /> の <b>形式微分（formal derivative）</b>といい、<InlineMath math="A'" /> と書く。</p>
                <BlockMath math="A' = \sum_{n \ge 1} n a_n x^{n-1} = \sum_{n \ge 0}(n+1)a_{n+1}x^n" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (等比級数の微分)">
                <p><InlineMath math="\displaystyle G = \sum_n x^n" /> の形式微分は <InlineMath math="\displaystyle G' = \sum_{n \ge 0}(n+1)x^n" /> で、Example 2.1-3 より <InlineMath math="1/(1-x)^2" /> に等しい。すなわち <InlineMath math="G' = G^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">形式微分は、普通の微分と同じ計算規則をみたします。とくに積の微分法則が成り立つことが、後の節で微分方程式を使って母関数を求めるときの基礎になります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (形式微分の性質)">
                <p>形式的冪級数 <InlineMath math="A, B" /> と実数 <InlineMath math="c" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) 線形性</p>
                <BlockMath math="(A + B)' = A' + B', \qquad (cA)' = cA'" />
                <p>(2) 積の法則</p>
                <BlockMath math="(AB)' = A'B + AB'" />
                <p>(3) <InlineMath math="A' = 0" /> ならば、<InlineMath math="A" /> は定数（<InlineMath math="A = a_0" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は定義から直ちに分かる。(2) <InlineMath math="\displaystyle AB = \sum_n c_n x^n" />、<InlineMath math="\displaystyle c_n = \sum_{k=0}^n a_k b_{n-k}" /> とする。<InlineMath math="(AB)'" /> の <InlineMath math="x^{n-1}" /> の係数は、<InlineMath math="n = k + (n-k)" /> と分けて次のようになる。</p>
                <BlockMath math="n c_n = \sum_{k=0}^{n}k a_k b_{n-k} + \sum_{k=0}^{n}a_k (n-k) b_{n-k}" />
                <p>右辺の第1項は <InlineMath math="A'B" /> の、第2項は <InlineMath math="AB'" /> の <InlineMath math="x^{n-1}" /> の係数である。</p>
                <p className="mt-2">(3) <InlineMath math="A' = 0" /> なら、すべての <InlineMath math="n \ge 1" /> で <InlineMath math="n a_n = 0" />、すなわち <InlineMath math="a_n = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">形式微分を含めて、数列の基本的な操作が級数のどの演算に対応するかをまとめます。どれも係数を比べるだけで確かめられますが、母関数を使うときにくり返し現れる対応です。</p>

            <ContentBox type="proposition" title="Proposition 2.1-4 (数列の操作と級数の演算)">
                <p>数列 <InlineMath math="(a_n)" /> の母関数を <InlineMath math="A" /> とする。</p>
                <p className="mt-2">(1) ずらした数列 <InlineMath math="(a_{n+1})_{n \ge 0}" /> の母関数 <InlineMath math="A_1" /> は、<InlineMath math="xA_1 = A - a_0" /> をみたす。</p>
                <p className="mt-2">(2) 部分和の数列 <InlineMath math="s_n = a_0 + a_1 + \cdots + a_n" /> の母関数は、次で与えられる。</p>
                <BlockMath math="\sum_{n \ge 0}s_n x^n = \frac{A}{1 - x}" />
                <p>(3) 数列 <InlineMath math="(n a_n)" /> の母関数は <InlineMath math="xA'" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle xA_1 = \sum_{n \ge 0}a_{n+1}x^{n+1} = \sum_{n \ge 1}a_n x^n = A - a_0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="A \cdot G" /> の <InlineMath math="x^n" /> の係数は <InlineMath math="\displaystyle\sum_{k=0}^{n}a_k \cdot 1 = s_n" /> であり、<InlineMath math="G = 1/(1-x)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\displaystyle xA' = \sum_{n \ge 1}n a_n x^n" /> で、<InlineMath math="n = 0" /> の項は <InlineMath math="0 \cdot a_0 = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数列のずらし、部分和、<InlineMath math="n" /> 倍が、級数の簡単な演算に置き換わりました。これを組み合わせると、和の公式が機械的に導けます。</p>

            <ContentBox type="example" title="Example 2.1-5 (1 から n までの和)">
                <p>数列 <InlineMath math="a_n = 1" /> の母関数 <InlineMath math="G" /> に (3) を使うと、数列 <InlineMath math="n" /> の母関数は <InlineMath math="xG' = x/(1-x)^2" /> である。さらに (2) より、<InlineMath math="s_n = 0 + 1 + \cdots + n" /> の母関数は <InlineMath math="x/(1-x)^3" /> である。</p>
                <p className="mt-2">係数を求めるため、<InlineMath math="1/(1-x)^2 = G^2" /> を微分する。積の法則と <InlineMath math="G' = G^2" /> より <InlineMath math="(G^2)' = 2GG' = 2G^3" /> であり、左辺は <InlineMath math="\displaystyle \sum_n (n+2)(n+1)x^n" /> なので、次を得る。</p>
                <BlockMath math="\frac{1}{(1-x)^3} = \sum_{n \ge 0}\frac{(n+2)(n+1)}{2}x^n" />
                <p>よって <InlineMath math="s_n = [x^{n-1}]\dfrac{1}{(1-x)^3} = \dfrac{(n+1)n}{2}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分分数分解による閉形式</h2>

            <p className="leading-relaxed">母関数が有理式（多項式の比）で表されると、部分分数分解によって <InlineMath math="1/(1-ax)^m" /> の形の和に分けられます。その係数が分かれば、数列の一般項が求まります。</p>

            <ContentBox type="proposition" title={<span>Proposition 2.1-5 (<InlineMath math="1/(1-ax)^m" /> の係数)</span>}>
                <p>実数 <InlineMath math="a" /> と <InlineMath math="m \ge 1" /> に対して、次が成り立つ。</p>
                <BlockMath math="\frac{1}{(1 - ax)^m} = \sum_{n \ge 0}\binom{n + m - 1}{m - 1}a^n x^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積の定義をくり返し使うと、<InlineMath math="m" /> 個の級数の積の <InlineMath math="x^n" /> の係数は、各級数から <InlineMath math="x^{j_1}, \ldots, x^{j_m}" />（<InlineMath math="j_1 + \cdots + j_m = n" />）の係数を選んで掛けたものの和である。<InlineMath math="\displaystyle 1/(1-ax) = \sum_j a^j x^j" />（Example 2.1-3）の <InlineMath math="m" /> 乗では、各選び方の積は <InlineMath math="a^{j_1}\cdots a^{j_m} = a^n" /> である。選び方の個数は、<InlineMath math="j_1 + \cdots + j_m = n" /> の非負整数解の個数で、Proposition 1.1-4 より <InlineMath math="\binom{n+m-1}{m-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="m = 3" />、<InlineMath math="a = 1" /> とすれば、Example 2.1-5 で微分を使って求めた係数 <InlineMath math="\binom{n+2}{2}" /> が再び得られます。次の例では、部分分数分解を使います。</p>

            <ContentBox type="example" title="Example 2.1-6 (部分分数分解)">
                <p>母関数 <InlineMath math="A = \dfrac{1}{(1-x)(1-2x)}" /> の係数を求める。通分すると確かめられるように、次のように分解できる。</p>
                <BlockMath math="\frac{1}{(1-x)(1-2x)} = \frac{2}{1-2x} - \frac{1}{1-x}" />
                <p>Example 2.1-3 より <InlineMath math="[x^n]A = 2 \cdot 2^n - 1 = 2^{n+1} - 1" /> である。一方 Proposition 2.1-4 (2) より、<InlineMath math="A" /> は数列 <InlineMath math="2^n" /> の部分和の母関数なので、<InlineMath math="1 + 2 + \cdots + 2^n = 2^{n+1} - 1" /> も分かる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-7 (分割数の母関数)">
                <p><InlineMath math="k \ge 1" /> に対し、<InlineMath math="1/(1 - x^k) = 1 + x^k + x^{2k} + \cdots" /> である（<InlineMath math="1 - x^k" /> を掛けると <InlineMath math="1" /> になる）。積 <InlineMath math="\displaystyle P_m = \prod_{k=1}^{m}1/(1 - x^k)" /> の <InlineMath math="x^n" /> の係数は、各因子の <InlineMath math="x^n" /> より高い次数の項に影響されないので、Proposition 1.5-2 の多項式の <InlineMath math="x^n" /> の係数と等しい。よってそれは、部分が <InlineMath math="m" /> 以下の <InlineMath math="n" /> の分割の個数であり、<InlineMath math="m \ge n" /> なら <InlineMath math="p(n)" /> に等しい。</p>
                <p className="mt-2">そこで無限積 <InlineMath math="\displaystyle \prod_{k \ge 1}1/(1 - x^k)" /> の <InlineMath math="x^n" /> の係数を、<InlineMath math="m \ge n" /> での <InlineMath math="P_m" /> の係数と定めると（<InlineMath math="m" /> によらない）、次が成り立つ。</p>
                <BlockMath math="\sum_{n \ge 0}p(n)x^n = \prod_{k \ge 1}\frac{1}{1 - x^k}" />
            </ContentBox>

            <p className="leading-relaxed">この節では、形式的冪級数を <InlineMath math="x" /> の値を考えずに計算してきました。それで正しい理由を確認しておきます。</p>

            <ContentBox type="remark" title="収束を考えなくてよい理由">
                <p>形式的冪級数の和・積・逆元・微分は、どの係数も有限個の係数から有限回の計算で決まります。そのため、<InlineMath math="x" /> に数を代入したときに級数が収束するかどうかは、計算の正しさに関係しません。たとえば <InlineMath math="\displaystyle \sum_n n!\,x^n" /> は <InlineMath math="0" /> 以外のどの <InlineMath math="x" /> でも収束しませんが、形式的冪級数としては問題なく扱えます。一方、収束する範囲で <InlineMath math="x" /> に数を代入できれば、微分積分学の道具で係数の大きさを調べることもできます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、形式的冪級数の和・積・逆元・微分を定義し、数列の操作が級数の演算に対応することを確かめました。部分分数分解と <InlineMath math="1/(1-ax)^m" /> の展開を組み合わせると、有理式の母関数から一般項が求まります。次の節では、この方法で、漸化式で定義された数列の一般項を求めます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>形式的冪級数は係数の列で、和と積は多項式と同じ規則で定まり、収束を考えなくてよい</li>
                    <li>定数項が <InlineMath math="0" /> でない級数は逆元をもち、<InlineMath math="AB = 0" /> なら <InlineMath math="A = 0" /> または <InlineMath math="B = 0" /> である</li>
                    <li>形式微分は積の法則をみたし、数列のずらし・部分和・<InlineMath math="n a_n" /> は級数の演算に対応する</li>
                    <li><InlineMath math="1/(1-ax)^m" /> の係数は <InlineMath math="\binom{n+m-1}{m-1}a^n" /> で、部分分数分解と組み合わせて一般項を求める</li>
                </ul>
            </ContentBox>
        </section>
    );
}
