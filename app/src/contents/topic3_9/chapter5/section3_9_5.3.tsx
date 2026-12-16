import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EuclideanAlgorithm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                整数の最大公約数は、割り算を繰り返すユークリッドの互除法で計算できました。割り算ができるユークリッド整域では、同じ方法が使えます。この節では整域における約数・同伴・最大公約数の概念を定め、互除法が最大公約数とその一次結合による表示を与えることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">約数と最大公約数</h2>

            <p className="leading-relaxed">
                一般の整域には大小関係がないので、「最大」公約数は、すべての公約数で割り切れる公約数として定義します。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (整除・同伴・最大公約数)">
                <p><InlineMath math="D" /> を整域とし、<InlineMath math="a, b \in D" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="b = ac" /> となる <InlineMath math="c \in D" /> が存在するとき、<InlineMath math="a" /> は <InlineMath math="b" /> を<b>割り切る</b>（divide）といい、<InlineMath math="a \mid b" /> と書く。<InlineMath math="a" /> を <InlineMath math="b" /> の約数、<InlineMath math="b" /> を <InlineMath math="a" /> の倍数という。</p>
                <p className="mt-2">(2) <InlineMath math="a \mid b" /> かつ <InlineMath math="b \mid a" /> のとき、<InlineMath math="a" /> と <InlineMath math="b" /> は<b>同伴</b>（associate）であるといい、<InlineMath math="a \sim b" /> と書く。</p>
                <p className="mt-2">(3) <InlineMath math="d \in D" /> が <InlineMath math="d \mid a" />、<InlineMath math="d \mid b" /> を満たし、<InlineMath math="a, b" /> の任意の公約数 <InlineMath math="c" /> について <InlineMath math="c \mid d" /> となるとき、<InlineMath math="d" /> を <InlineMath math="a, b" /> の<b>最大公約数</b>（greatest common divisor）といい、<InlineMath math="\gcd(a, b)" /> と書く。<InlineMath math="\gcd(a, b) \sim 1" /> のとき、<InlineMath math="a, b" /> は<b>互いに素</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (最大公約数と同伴)">
                <p><InlineMath math="\mathbb{Z}" /> で <InlineMath math="12" /> と <InlineMath math="18" /> の公約数は <InlineMath math="\pm 1, \pm 2, \pm 3, \pm 6" /> であり、これらはすべて <InlineMath math="6" /> と <InlineMath math="-6" /> を割り切る。よって <InlineMath math="6" /> と <InlineMath math="-6" /> がともに定義の意味での最大公約数である。<InlineMath math="6 \sim -6" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathbb{Z}[i]" /> で <InlineMath math="1 + i" /> の同伴元は、単元 <InlineMath math="\pm 1, \pm i" /> を掛けた <InlineMath math="1 + i" />、<InlineMath math="-1 - i" />、<InlineMath math="i - 1" />、<InlineMath math="1 - i" /> の 4 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                同伴であることは、単元倍の違いしかないことと同じです。そのため最大公約数は単元倍を除いて一意に定まります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (同伴の特徴づけ)">
                <p>整域 <InlineMath math="D" /> の元 <InlineMath math="a, b" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="a \sim b" /></p>
                <p className="mt-2">(2) <InlineMath math="(a) = (b)" /></p>
                <p className="mt-2">(3) ある単元 <InlineMath math="u" /> について <InlineMath math="a = ub" /></p>
                <p className="mt-2">特に、<InlineMath math="a, b" /> の最大公約数が存在すれば、それは同伴を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Leftrightarrow" /> (2)：<InlineMath math="a \mid b" /> は <InlineMath math="b \in (a)" />、すなわち <InlineMath math="(b) \subset (a)" /> と同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\Rightarrow" /> (3)：<InlineMath math="b = ax" />、<InlineMath math="a = by" /> とする。<InlineMath math="a = 0" /> なら <InlineMath math="b = 0" /> で <InlineMath math="u = 1" /> とすればよい。<InlineMath math="a \neq 0" /> なら <InlineMath math="a = axy" /> から消去法則（Proposition 1.3-2）で <InlineMath math="xy = 1" /> となり、<InlineMath math="y" /> は単元である。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="a = ub" />、<InlineMath math="b = u^{-1}a" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="d, d'" /> がともに最大公約数なら、定義より <InlineMath math="d \mid d'" /> かつ <InlineMath math="d' \mid d" /> なので <InlineMath math="d \sim d'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス整数で同伴であることを確かめてみます。<InlineMath math="\mathbb{Z}[i]" /> の単元は <InlineMath math="\pm 1, \pm i" /> の4つなので、ある元と同伴な元は、その元を <InlineMath math="90^\circ" /> ずつ回転させた4つの元です。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (ガウス整数の同伴)">
                <p><InlineMath math="i(2 + i) = 2i + i^2 = -1 + 2i" /> なので、<InlineMath math="2 + i" /> と <InlineMath math="-1 + 2i" /> は同伴である。一方 <InlineMath math="2 + i" /> と <InlineMath math="2 - i" /> は、<InlineMath math="(2 + i)/(2 - i) = (3 + 4i)/5 \notin \mathbb{Z}[i]" /> なので同伴でない（ノルムはともに 5 だが同伴とは限らない）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">互除法</h2>

            <p className="leading-relaxed">
                互除法の基礎は、<InlineMath math="a = qb + r" /> のとき <InlineMath math="(a, b)" /> と <InlineMath math="(b, r)" /> の公約数が一致するという観察です。<InlineMath math="c" /> が <InlineMath math="a, b" /> を割り切れば <InlineMath math="r = a - qb" /> も割り切り、<InlineMath math="b, r" /> を割り切れば <InlineMath math="a = qb + r" /> も割り切るからです。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ユークリッドの互除法)">
                <p><InlineMath math="D" /> をユークリッド関数 <InlineMath math="\delta" /> をもつ ED とし、<InlineMath math="a, b \in D" />、<InlineMath math="b \neq 0" /> とする。<InlineMath math="r_{-1} = a" />、<InlineMath math="r_0 = b" /> とし、<InlineMath math="r_k \neq 0" /> である限り</p>
                <BlockMath math="r_{k-1} = q_{k+1} r_k + r_{k+1}" />
                <p>（<InlineMath math="r_{k+1} = 0" /> または <InlineMath math="\delta(r_{k+1}) < \delta(r_k)" />）</p>
                <p>と割り算を続ける。このとき、ある <InlineMath math="n \geq 0" /> で <InlineMath math="r_{n+1} = 0" /> となり、<InlineMath math="r_n" /> は <InlineMath math="a, b" /> の最大公約数である。さらに <InlineMath math="r_n = ax + by" /> となる <InlineMath math="x, y \in D" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r_k \neq 0" /> が続く限り <InlineMath math="\delta(r_0) > \delta(r_1) > \cdots" /> は非負整数の狭義減少列なので、有限回で <InlineMath math="r_{n+1} = 0" /> となる。</p>
                <p className="mt-2">冒頭の観察より、各 <InlineMath math="k" /> について <InlineMath math="(r_{k-1}, r_k)" /> の公約数全体と <InlineMath math="(r_k, r_{k+1})" /> の公約数全体は一致する。よって <InlineMath math="(a, b)" /> の公約数全体は <InlineMath math="(r_n, 0)" /> の公約数全体、すなわち <InlineMath math="r_n" /> の約数全体に等しい。したがって <InlineMath math="r_n" /> は公約数であり、任意の公約数は <InlineMath math="r_n" /> を割るので、<InlineMath math="r_n" /> は最大公約数である。</p>
                <p className="mt-2">最後に、<InlineMath math="r_k \in (a, b) = \{ax + by\}" /> を <InlineMath math="k" /> についての帰納法で示す。<InlineMath math="r_{-1} = a" />、<InlineMath math="r_0 = b" /> は明らかで、<InlineMath math="r_{k+1} = r_{k-1} - q_{k+1}r_k" /> は <InlineMath math="(a, b)" /> の 2 元の一次結合なので <InlineMath math="(a, b)" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                3 つのユークリッド整域で、互除法を実行してみます。まず整数です。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (整数の互除法)">
                <p><InlineMath math="a = 252" />、<InlineMath math="b = 198" /> とする。</p>
                <BlockMath math="\begin{aligned} 252 &= 1 \cdot 198 + 54 \\ 198 &= 3 \cdot 54 + 36 \\ 54 &= 1 \cdot 36 + 18 \\ 36 &= 2 \cdot 18 \end{aligned}" />
                <p>より <InlineMath math="\gcd(252, 198) = 18" /> である。下から順に代入すると</p>
                <BlockMath math="\begin{aligned} 18 &= 54 - 36 = 54 - (198 - 3 \cdot 54) \\ &= 4 \cdot 54 - 198 \\ &= 4(252 - 198) - 198 \\ &= 4 \cdot 252 - 5 \cdot 198 \end{aligned}" />
                <p>を得る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (多項式の互除法)">
                <p><InlineMath math="\mathbb{Q}[x]" /> で <InlineMath math="a = x^3 - 1" />、<InlineMath math="b = x^2 - 1" /> とする。</p>
                <BlockMath math="\begin{aligned} x^3 - 1 &= x(x^2 - 1) + (x - 1) \\ x^2 - 1 &= (x + 1)(x - 1) \end{aligned}" />
                <p>より <InlineMath math="\gcd(x^3 - 1, x^2 - 1) = x - 1" /> であり、<InlineMath math="x - 1 = (x^3 - 1) - x(x^2 - 1)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-5 (ガウス整数の互除法)">
                <p><InlineMath math="\mathbb{Z}[i]" /> で <InlineMath math="a = 11 + 3i" />、<InlineMath math="b = 1 + 8i" /> とする（<InlineMath math="N(a) = 130" />、<InlineMath math="N(b) = 65" />）。<InlineMath math="a/b = (35 - 85i)/65" /> に最も近いガウス整数は <InlineMath math="1 - i" /> なので</p>
                <BlockMath math="11 + 3i = (1 - i)(1 + 8i) + (2 - 4i)" />
                <p>である。<InlineMath math="(1 + 8i)/(2 - 4i) = (-30 + 20i)/20" /> から商 <InlineMath math="-1 + i" /> をとると</p>
                <BlockMath math="1 + 8i = (-1 + i)(2 - 4i) + (-1 + 2i)" />
                <p>であり、<InlineMath math="2 - 4i = -2(-1 + 2i)" /> で割り切れる。よって <InlineMath math="\gcd(a, b) \sim -1 + 2i \sim 2 + i" /> である。実際 <InlineMath math="11 + 3i = (2 + i)(5 - i)" />、<InlineMath math="1 + 8i = (2 + i)(2 + 3i)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                3つの例とも、割り算のたびに余りのユークリッド関数の値（絶対値、次数、ノルム）が真に小さくなっています。値は <InlineMath math="0" /> 以上の整数なので、この減少は無限には続かず、互除法は必ず有限回で終わります。互除法は計算機で最大公約数を求める標準的な方法でもあります。
            </p>

            <ContentBox type="remark" title="互除法の効率と応用">
                <p>整数の互除法の割り算の回数は、小さい方の数の桁数の約 5 倍以下であることが知られています（ラメの定理）。したがって非常に大きな整数でも高速に最大公約数が計算できます。互除法で得られる一次結合 <InlineMath math="ax + ny = 1" /> は、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> での <InlineMath math="a" /> の逆元 <InlineMath math="x" /> を与えるので、RSA 暗号の鍵生成などで使われています（暗号理論）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整域での最大公約数は、すべての公約数で割り切れる公約数として定義する。</li>
                    <li>同伴 <InlineMath math="a \sim b" /> は <InlineMath math="(a) = (b)" />、<InlineMath math="a = ub" />（<InlineMath math="u" /> 単元）と同値で、最大公約数は同伴を除いて一意である。</li>
                    <li>ED では割り算を繰り返す互除法が有限回で止まり、最後の <InlineMath math="0" /> でない余りが最大公約数を与える。</li>
                    <li>最大公約数は <InlineMath math="ax + by" /> の形に書け、<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}[x]" />、<InlineMath math="\mathbb{Z}[i]" /> で具体的に計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
