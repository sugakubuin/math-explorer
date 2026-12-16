import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RationalContinuedFractions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 1 のユークリッドの互除法は、最大公約数を求めるだけでなく、分数を特別な形に書き直す手段にもなります。Chapter 8 では、この形である連分数を学び、実数を分数で近似する理論へと進みます。本節では有理数の連分数展開と互除法の関係を明らかにし、連分数を途中で打ち切った近似分数が簡単な漸化式で計算できることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限連分数と互除法</h2>

            <p>
                <InlineMath math="67/24" /> を「整数部分 + <InlineMath math="1" /> より小さい部分」に分けると <InlineMath math="67/24 = 2 + 19/24" /> です。<InlineMath math="19/24 = 1/(24/19)" /> と逆数にして同じことをくり返すと、分数の中に分数が入れ子になった形が現れます。
            </p>

            <ContentBox type="definition" title="Definition 8.1-1 (有限連分数)">
                <p>実数 <InlineMath math="a_0" /> と正の実数 <InlineMath math="a_1, \ldots, a_n" /> に対し</p>
                <BlockMath math="\begin{aligned} [a_0; a_1, a_2, \ldots, a_n] &= a_0 \\ &\quad + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cfrac{1}{\ddots + \cfrac{1}{a_n}}}} \end{aligned}" />
                <p className="mt-2">と定め、これを<b>有限連分数（finite continued fraction）</b>という。帰納的には <InlineMath math="[a_0] = a_0" />、<InlineMath math="[a_0; a_1, \ldots, a_n] = a_0 + 1/[a_1; a_2, \ldots, a_n]" /> である。特に <InlineMath math="a_0" /> が整数で <InlineMath math="a_1, \ldots, a_n" /> が正の整数のとき、<b>単純連分数（simple continued fraction）</b>または<b>正則連分数</b>といい、<InlineMath math="a_k" /> を<b>部分商（partial quotient）</b>という。以下、特に断らない限り連分数は単純連分数を指す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (有限連分数の計算)">
                <p><InlineMath math="[2; 3, 4]" /> を内側から計算すると</p>
                <BlockMath math="\begin{aligned} [2; 3, 4] &= 2 + \cfrac{1}{3 + \cfrac{1}{4}} \\ &= 2 + \cfrac{1}{\frac{13}{4}} = 2 + \frac{4}{13} = \frac{30}{13} \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                逆に、有理数はいつでも有限単純連分数で表せます。その部分商は、互除法の商そのものです。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (有理数の連分数展開)">
                <p>すべての有理数は有限単純連分数で表せる。具体的には、<InlineMath math="b > 0" /> として <InlineMath math="a/b" /> に互除法 <InlineMath math="r_{k-1} = r_k q_k + r_{k+1}" />（<InlineMath math="r_0 = a" />、<InlineMath math="r_1 = b" />）を適用し、商を <InlineMath math="q_1, \ldots, q_{n+1}" /> とすると</p>
                <BlockMath math="\frac{a}{b} = [q_1; q_2, \ldots, q_{n+1}]" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分母 <InlineMath math="b" /> についての強い帰納法で示す。除法の原理（Theorem 1.3-1）により <InlineMath math="a = bq_1 + r_2" />、<InlineMath math="0 \leq r_2 < b" /> と書ける。</p>
                <p className="mt-2"><InlineMath math="r_2 = 0" /> なら <InlineMath math="a/b = q_1 = [q_1]" /> であり、互除法もここで終わる。</p>
                <p className="mt-2"><InlineMath math="r_2 > 0" /> なら</p>
                <BlockMath math="\frac{a}{b} = q_1 + \frac{r_2}{b} = q_1 + \cfrac{1}{\frac{b}{r_2}}" />
                <p className="mt-2">である。<InlineMath math="b/r_2" /> の分母 <InlineMath math="r_2" /> は <InlineMath math="b" /> より小さいので、帰納法の仮定より <InlineMath math="b/r_2 = [q_2; q_3, \ldots, q_{n+1}]" /> と、<InlineMath math="(b, r_2)" /> の互除法の商で表される。<InlineMath math="b > r_2" /> より <InlineMath math="q_2 \geq 1" /> であり、それ以降の商も正である。よって <InlineMath math="a/b = [q_1; q_2, \ldots, q_{n+1}]" /> は単純連分数である（<InlineMath math="q_1" /> は負の整数でもよい）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                冒頭の <InlineMath math="67/24" /> で、互除法と連分数の対応を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 8.1-2 (<InlineMath math="67/24" /> の展開)</span>}>
                <p>互除法を行うと</p>
                <BlockMath math="\begin{aligned} 67 &= 24 \times 2 + 19, & 24 &= 19 \times 1 + 5, & 19 &= 5 \times 3 + 4, \\ 5 &= 4 \times 1 + 1, & 4 &= 1 \times 4 \end{aligned}" />
                <p className="mt-2">なので、商は <InlineMath math="2, 1, 3, 1, 4" /> であり、<InlineMath math="67/24 = [2; 1, 3, 1, 4]" /> である。検算として内側から計算すると、<InlineMath math="1 + 1/4 = 5/4" />、<InlineMath math="3 + 4/5 = 19/5" />、<InlineMath math="1 + 5/19 = 24/19" />、<InlineMath math="2 + 19/24 = 67/24" /> となり、途中に互除法の数 <InlineMath math="5, 19, 24" /> が現れる。</p>

            </ContentBox>

            <p>
                有理数の連分数展開は、ほとんど一意に決まります。ただし最後の部分商には <InlineMath math="a_n = (a_n - 1) + 1/1" /> という書き換えの余地があるので、それを排除する条件をつけます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (有限連分数の一意性)">
                <p>有理数 <InlineMath math="x" /> の単純連分数表示 <InlineMath math="x = [a_0; a_1, \ldots, a_n]" /> で、<InlineMath math="n \geq 1" /> のとき <InlineMath math="a_n \geq 2" /> をみたすものはただ一つである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="n \geq 1" />、<InlineMath math="a_n \geq 2" /> のとき <InlineMath math="t = [a_1; \ldots, a_n] > 1" /> であることを <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> なら <InlineMath math="t = a_1 \geq 2 > 1" /> である。<InlineMath math="n \geq 2" /> なら、帰納法の仮定より <InlineMath math="[a_2; \ldots, a_n] > 1" /> なので <InlineMath math="t = a_1 + 1/[a_2; \ldots, a_n] > a_1 \geq 1" /> である。</p>
                <p className="mt-2"><InlineMath math="x = [a_0; a_1, \ldots, a_n] = [b_0; b_1, \ldots, b_m]" /> をともに条件をみたす表示とし、<InlineMath math="n" /> についての帰納法で一致を示す。<InlineMath math="n = 0" /> なら <InlineMath math="x = a_0" /> は整数である。もし <InlineMath math="m \geq 1" /> なら、上で示したことから <InlineMath math="t' = [b_1; \ldots, b_m] > 1" /> であり、<InlineMath math="x = b_0 + 1/t'" />、<InlineMath math="0 < 1/t' < 1" /> なので <InlineMath math="x" /> は整数でない。これは矛盾なので <InlineMath math="m = 0" />、<InlineMath math="b_0 = a_0" /> である。</p>
                <p className="mt-2"><InlineMath math="n \geq 1" /> なら、同様に <InlineMath math="m \geq 1" /> であり、<InlineMath math="x = a_0 + 1/t = b_0 + 1/t'" />（<InlineMath math="t, t' > 1" />）である。<InlineMath math="0 < 1/t, 1/t' < 1" /> なので <InlineMath math="a_0" /> と <InlineMath math="b_0" /> はどちらも <InlineMath math="x" /> 以下の最大の整数であり、<InlineMath math="a_0 = b_0" /> である。すると <InlineMath math="t = t'" />、すなわち <InlineMath math="[a_1; \ldots, a_n] = [b_1; \ldots, b_m]" /> であり、帰納法の仮定（項数が一つ少ない場合）より <InlineMath math="n = m" />、<InlineMath math="a_i = b_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最後の部分商の条件がないと、一意性は崩れます。
            </p>

            <ContentBox type="example" title="Example 8.1-3 (条件がない場合)">
                <p><InlineMath math="4 = 3 + \frac{1}{1}" /> なので</p>
                <BlockMath math="[2; 1, 3, 1, 4] = [2; 1, 3, 1, 3, 1]" />
                <p className="mt-2">である。右辺は最後の部分商が <InlineMath math="1" /> で、Proposition 8.1-1 の条件をみたさない。一般に <InlineMath math="a_n \geq 2" /> なら <InlineMath math="[\ldots, a_n] = [\ldots, a_n - 1, 1]" /> と2通りに書ける。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">近似分数とその漸化式</h2>

            <p>
                連分数を途中で打ち切ると、もとの数の近似値が得られます。<InlineMath math="67/24 = 2.7916\ldots" /> に対し、<InlineMath math="[2] = 2" />、<InlineMath math="[2; 1] = 3" />、<InlineMath math="[2; 1, 3] = 11/4 = 2.75" />、<InlineMath math="[2; 1, 3, 1] = 14/5 = 2.8" /> と、しだいに近づいていきます。
            </p>

            <ContentBox type="definition" title="Definition 8.1-2 (近似分数)">
                <p>単純連分数 <InlineMath math="[a_0; a_1, \ldots, a_n]" /> について、<InlineMath math="0 \leq k \leq n" /> に対し <InlineMath math="C_k = [a_0; a_1, \ldots, a_k]" /> を第 <InlineMath math="k" /> <b>近似分数（convergent）</b>という。また数列 <InlineMath math="p_k" />、<InlineMath math="q_k" /> を</p>
                <BlockMath math="\begin{aligned} p_{-2} &= 0, & p_{-1} &= 1, & p_k &= a_k p_{k-1} + p_{k-2}, \\ q_{-2} &= 1, & q_{-1} &= 0, & q_k &= a_k q_{k-1} + q_{k-2} \end{aligned}" />
                <p className="mt-2">（<InlineMath math="k \geq 0" />）で定める。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.1-4 (<InlineMath math="67/24" /> の近似分数)</span>}>
                <p><InlineMath math="67/24 = [2; 1, 3, 1, 4]" /> について、漸化式で <InlineMath math="p_k" />、<InlineMath math="q_k" /> を計算すると次のようになる。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="k = 0" />（<InlineMath math="a_0 = 2" />）：<InlineMath math="p_0 = 2 \cdot 1 + 0 = 2" />、<InlineMath math="q_0 = 2 \cdot 0 + 1 = 1" /></li>
                    <li><InlineMath math="k = 1" />（<InlineMath math="a_1 = 1" />）：<InlineMath math="p_1 = 1 \cdot 2 + 1 = 3" />、<InlineMath math="q_1 = 1 \cdot 1 + 0 = 1" /></li>
                    <li><InlineMath math="k = 2" />（<InlineMath math="a_2 = 3" />）：<InlineMath math="p_2 = 3 \cdot 3 + 2 = 11" />、<InlineMath math="q_2 = 3 \cdot 1 + 1 = 4" /></li>
                    <li><InlineMath math="k = 3" />（<InlineMath math="a_3 = 1" />）：<InlineMath math="p_3 = 11 + 3 = 14" />、<InlineMath math="q_3 = 4 + 1 = 5" /></li>
                    <li><InlineMath math="k = 4" />（<InlineMath math="a_4 = 4" />）：<InlineMath math="p_4 = 4 \cdot 14 + 11 = 67" />、<InlineMath math="q_4 = 4 \cdot 5 + 4 = 24" /></li>
                </ul>
                <p className="mt-2">一方、近似分数を直接計算すると <InlineMath math="C_0 = 2" />、<InlineMath math="C_1 = 3" />、<InlineMath math="C_2 = 2 + 1/(1 + 1/3) = 11/4" />、<InlineMath math="C_3 = 14/5" />、<InlineMath math="C_4 = 67/24" /> であり、すべての <InlineMath math="k" /> で <InlineMath math="C_k = p_k / q_k" /> となっている。</p>

            </ContentBox>

            <p>
                例で観察した <InlineMath math="C_k = p_k/q_k" /> を証明します。帰納法を進めるために、最後の項を正の実数 <InlineMath math="x" /> に置き換えた形で示します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (近似分数の漸化式)">
                <p>整数 <InlineMath math="a_0" /> と正の整数 <InlineMath math="a_1, a_2, \ldots" /> から Definition 8.1-2 の <InlineMath math="p_k, q_k" /> を作る。<InlineMath math="k \geq 1" /> と正の実数 <InlineMath math="x" /> について</p>
                <BlockMath math="[a_0; a_1, \ldots, a_{k-1}, x] = \frac{x p_{k-1} + p_{k-2}}{x q_{k-1} + q_{k-2}}" />
                <p className="mt-2">が成り立つ。特に、すべての <InlineMath math="k \geq 0" /> について <InlineMath math="C_k = p_k / q_k" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 1" /> のとき、<InlineMath math="p_0 = a_0" />、<InlineMath math="q_0 = 1" />、<InlineMath math="p_{-1} = 1" />、<InlineMath math="q_{-1} = 0" /> なので</p>
                <BlockMath math="[a_0; x] = a_0 + \frac{1}{x} = \frac{xa_0 + 1}{x} = \frac{x p_0 + p_{-1}}{x q_0 + q_{-1}}" />
                <p className="mt-2">である。</p>
                <p className="mt-2"><InlineMath math="k \geq 2" /> とし、<InlineMath math="k - 1" /> で成り立つとする。<InlineMath math="[a_0; \ldots, a_{k-1}, x] = [a_0; \ldots, a_{k-2}, y]" />、<InlineMath math="y = a_{k-1} + 1/x > 0" /> と書き直せるので、帰納法の仮定より</p>
                <BlockMath math="[a_0; \ldots, a_{k-1}, x] = \frac{y p_{k-2} + p_{k-3}}{y q_{k-2} + q_{k-3}}" />
                <p className="mt-2">である。分子は <InlineMath math="a_{k-1}p_{k-2} + p_{k-3} + p_{k-2}/x = p_{k-1} + p_{k-2}/x" />、分母も同様に <InlineMath math="q_{k-1} + q_{k-2}/x" /> なので、分子と分母に <InlineMath math="x" /> を掛けて主張を得る。</p>
                <p className="mt-2">最後に、<InlineMath math="C_0 = a_0 = p_0/q_0" /> であり、<InlineMath math="k \geq 1" /> では <InlineMath math="x = a_k" /> とおくと <InlineMath math="C_k = (a_k p_{k-1} + p_{k-2})/(a_k q_{k-1} + q_{k-2}) = p_k/q_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                隣り合う近似分数の分子と分母は、交差して掛けると差がちょうど <InlineMath math="\pm 1" /> になります。この性質は、近似分数の理論全体の要です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-3 (近似分数の行列式)">
                <p>すべての <InlineMath math="k \geq -1" /> について</p>
                <BlockMath math="p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}" />
                <p className="mt-2">が成り立つ。特に <InlineMath math="k \geq 0" /> で <InlineMath math="\gcd(p_k, q_k) = 1" /> であり、<InlineMath math="p_k/q_k" /> は既約分数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k = -1" /> のとき <InlineMath math="p_{-1}q_{-2} - p_{-2}q_{-1} = 1 \cdot 1 - 0 \cdot 0 = 1 = (-1)^{-2}" /> である。<InlineMath math="k \geq 0" /> では漸化式を代入して</p>
                <BlockMath math="\begin{aligned} &p_k q_{k-1} - p_{k-1} q_k \\ &\quad = (a_k p_{k-1} + p_{k-2}) q_{k-1} \\ &\qquad - p_{k-1}(a_k q_{k-1} + q_{k-2}) \\ &\quad = p_{k-2} q_{k-1} - p_{k-1} q_{k-2} \\ &\quad = -(p_{k-1} q_{k-2} - p_{k-2} q_{k-1}) \end{aligned}" />
                <p className="mt-2">なので、<InlineMath math="k - 1" /> の場合の値の <InlineMath math="-1" /> 倍になる。帰納法により <InlineMath math="(-1)^{k-1}" /> である。この等式は <InlineMath math="p_k \cdot q_{k-1} + q_k \cdot (-p_{k-1}) = \pm 1" /> の形なので、Theorem 2.4-1 より <InlineMath math="p_k" /> と <InlineMath math="q_k" /> は互いに素である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="67/24" /> の表で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.1-5 (行列式の確認)">
                <p>Example 8.1-4 の表から</p>
                <BlockMath math="\begin{aligned} p_1 q_0 - p_0 q_1 &= 3 \cdot 1 - 2 \cdot 1 = 1 \\ &= (-1)^0, \\ p_4 q_3 - p_3 q_4 &= 67 \cdot 5 - 14 \cdot 24 \\ &= 335 - 336 = -1 = (-1)^3 \end{aligned}" />
                <p className="mt-2">であり、Theorem 8.1-3 のとおりである。</p>

            </ContentBox>

            <p>
                この行列式の性質から、ベズーの等式の係数が連分数から読み取れることがわかります。互除法を逆にたどる §2.1 の計算は、実は連分数の近似分数を計算していたのです。
            </p>

            <ContentBox type="corollary" title="Corollary 8.1-1 (連分数による1次不定方程式の解法)">
                <p>既約分数 <InlineMath math="a/b" />（<InlineMath math="b > 0" />）の単純連分数展開を <InlineMath math="[a_0; a_1, \ldots, a_n]" />（<InlineMath math="n \geq 1" />）とすると</p>
                <BlockMath math="a q_{n-1} - b p_{n-1} = (-1)^{n-1}" />
                <p className="mt-2">が成り立つ。したがって <InlineMath math="x = (-1)^{n-1} q_{n-1}" />、<InlineMath math="y = (-1)^n p_{n-1}" /> は <InlineMath math="ax + by = 1" /> の整数解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.1-2 より <InlineMath math="a/b = C_n = p_n/q_n" /> である。Theorem 8.1-3 より <InlineMath math="p_n/q_n" /> は既約分数で <InlineMath math="q_n > 0" /> なので、既約分数の表示は一意であることから <InlineMath math="p_n = a" />、<InlineMath math="q_n = b" /> である（<InlineMath math="a/b = p_n/q_n" /> から <InlineMath math="aq_n = bp_n" /> であり、<InlineMath math="\gcd(a, b) = 1" /> とユークリッドの補題より <InlineMath math="b \mid q_n" />、同様に <InlineMath math="q_n \mid b" /> なので Proposition 1.1-4 より <InlineMath math="q_n = b" />）。Theorem 8.1-3 で <InlineMath math="k = n" /> とすると主張の等式を得る。両辺に <InlineMath math="(-1)^{n-1}" /> を掛ければ、<InlineMath math="x, y" /> が <InlineMath math="ax + by = 1" /> をみたすことがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                §2.2 の1次不定方程式を、連分数で解いてみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.1-6 (<InlineMath math="67x + 24y = 1" /> の解)</span>}>
                <p><InlineMath math="67/24 = [2; 1, 3, 1, 4]" /> で <InlineMath math="n = 4" />、<InlineMath math="p_3 = 14" />、<InlineMath math="q_3 = 5" /> である。Corollary 8.1-1 より <InlineMath math="x = (-1)^3 \cdot 5 = -5" />、<InlineMath math="y = (-1)^4 \cdot 14 = 14" /> であり、</p>
                <BlockMath math="67 \times (-5) + 24 \times 14 = -335 + 336 = 1" />
                <p className="mt-2">と確かめられる。</p>

            </ContentBox>

            <p>
                連分数は互除法の記録を一つの式にまとめたものと見ることができます。この道具は古くから実用にも使われてきました。
            </p>

            <ContentBox type="remark" title="連分数と歯車の設計">
                <p>連分数の考え方は互除法と同じくらい古く、ユークリッドの互除法の商の列がそのまま部分商になります（Theorem 8.1-1）。17世紀のオランダの科学者ホイヘンスは、太陽系の惑星の運行を再現する惑星儀を作る際、公転周期の比を歯数の小さな歯車の比で近似する必要に迫られ、その近似に連分数の近似分数を使いました。近似分数が「分母の小さい分数の中で最も良い近似」を与えるという性質は、§8.3 で証明します。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「有理数の連分数展開」の内容を、次にまとめます。続く §8.2 では「無理数の無限連分数展開」に進みます。
            </p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="[a_0; a_1, \ldots, a_n] = a_0 + 1/[a_1; \ldots, a_n]" /> を有限連分数といい、部分商が整数（<InlineMath math="a_1" /> 以降は正）のものを単純連分数という。</li>
                    <li>有理数は有限単純連分数で表せ、部分商は互除法の商である（Theorem 8.1-1）。最後の部分商を <InlineMath math="2" /> 以上とする表示は一意である（Proposition 8.1-1）。</li>
                    <li>近似分数 <InlineMath math="C_k = [a_0; \ldots, a_k]" /> は <InlineMath math="p_k = a_k p_{k-1} + p_{k-2}" />、<InlineMath math="q_k = a_k q_{k-1} + q_{k-2}" /> により <InlineMath math="C_k = p_k/q_k" /> と計算できる（Theorem 8.1-2）。</li>
                    <li><InlineMath math="p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}" /> であり、近似分数は既約分数である（Theorem 8.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
