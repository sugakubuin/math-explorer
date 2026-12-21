import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function SymbolicIntegration() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">微積分の積分は、公式を知っていて、うまく置換や部分積分を行う技術に見えます。しかし、「ある関数の不定積分が、初等関数（有理関数、指数関数、対数関数などの有限回の合成）で書けるかどうか」は、実は代数的な問題で、アルゴリズムで判定できます。これが、リッシュのアルゴリズムです。</p>

            <p className="leading-relaxed">この節では、微分を、体の上の代数的な演算（微分体）としてとらえます。そして、有理関数の積分を、エルミート簡約とロススタイン＝トレイガーの方法で、完全に計算する方法を示します。最後に、体論IIのリウヴィルの定理から、<InlineMath math="e^{x^2}" /> のような関数が、初等関数で積分できないことを確かめ、リッシュのアルゴリズムの考え方を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分体</h2>

            <p className="leading-relaxed">積分を代数的に扱うために、微分を、体の上の代数的な演算としてとらえます。和とライプニッツ則（積の微分則）を満たす写像 <InlineMath math="D" /> を持つ体を微分体といい、<InlineMath math="D(a) = 0" /> となる元の全体を定数体といいます。これは、4-11 体論II の Definition 7.3-1 で扱いました。たとえば、有理関数体 <InlineMath math="\mathbb{Q}(x)" /> は、通常の微分 <InlineMath math="d/dx" /> に関して微分体で、定数体は <InlineMath math="\mathbb{Q}" /> です（体論II の Example 7.3-1）。商の微分則 <InlineMath math="(a/b)' = (a'b - ab')/b^2" /> は、ライプニッツ則から従うので、この節でも自由に使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理関数の積分</h2>

            <p className="leading-relaxed">有理関数の不定積分は、有理関数の部分と、対数（と逆三角関数）の部分に分けられます。有理関数の部分を、部分積分で先に取り出す方法が、エルミート簡約です。以下、<InlineMath math="K" /> は標数 0 の体（たとえば <InlineMath math="\mathbb{Q}" />）で、微分は <InlineMath math="d/dx" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (エルミート簡約)">
                <p><InlineMath math="A, D \in K[x]" />（<InlineMath math="D \ne 0" />）に対し、<InlineMath math="R \in K(x)" /> と <InlineMath math="E, U \in K[x]" /> で、<InlineMath math="U" /> が平方因子を持たず、次を満たすものが存在する。</p>
                <BlockMath math="\frac{A}{D} = \left( R \right)' + \frac{E}{U}" />
                <p>特に、<InlineMath math="\displaystyle\int \frac{A}{D}\,dx = R + \int \frac{E}{U}\,dx" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D = D_1 D_2^2 \cdots D_m^m" /> を、平方因子を持たない互いに素な <InlineMath math="D_i" /> による分解（平方因子なし分解）とする。<InlineMath math="m \ge 2" /> なら、<InlineMath math="D = W D_m^m" />（<InlineMath math="\gcd(W, D_m) = 1" />）と書く。<InlineMath math="D_m" /> は平方因子を持たず、標数が 0 なので、<InlineMath math="\gcd(D_m, D_m') = 1" /> である（既約因子 <InlineMath math="h" /> が <InlineMath math="D_m = hq" /> と <InlineMath math="D_m'" /> を割ると、<InlineMath math="h \mid h' q" />、<InlineMath math="h \nmid q" /> から <InlineMath math="h \mid h'" />、次数から <InlineMath math="h' = 0" /> で、<InlineMath math="h" /> が定数になり矛盾）。よって <InlineMath math="\gcd(W D_m', D_m) = 1" /> で、ベズーの等式から、次を満たす <InlineMath math="B, C \in K[x]" /> が存在する。</p>
                <BlockMath math="A = -(m - 1)\, B\, W D_m' + C D_m" />
                <p className="mt-2">これを使うと、</p>
                <BlockMath math="\frac{A}{W D_m^m} = -(m-1) \frac{B D_m'}{D_m^m} + \frac{C}{W D_m^{m-1}}" />
                <p className="mt-2">で、<InlineMath math="\left( B / D_m^{m-1} \right)' = B'/D_m^{m-1} - (m - 1) B D_m' / D_m^m" /> から、<InlineMath math="-(m-1) B D_m'/D_m^m = (B/D_m^{m-1})' - B'/D_m^{m-1}" /> となる。したがって、次が成り立つ。</p>
                <BlockMath math="\frac{A}{D} = \left( \frac{B}{D_m^{m-1}} \right)' + \frac{C - W B'}{W D_m^{m-1}}" />
                <p className="mt-2">右辺の分数の分母では、<InlineMath math="D_m" /> のべきが 1 つ減っている。この操作を繰り返すと、分母のべきの総和 <InlineMath math="\sum (i - 1) \deg D_i" /> が真に減るので、有限回で、分母が平方因子を持たない形 <InlineMath math="E/U" /> に到達する。集めた <InlineMath math="B / D_m^{m-1}" /> の和が <InlineMath math="R" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、エルミート簡約を実行します。</p>

            <ContentBox type="example" title="Example 6.3-1 (エルミート簡約の例)">
                <p><InlineMath math="A = 1" />、<InlineMath math="D = (x^2 + 1)^2" /> とする。<InlineMath math="D_2 = x^2 + 1" />、<InlineMath math="W = 1" />、<InlineMath math="m = 2" /> で、<InlineMath math="D_2' = 2x" /> である。<InlineMath math="1 = -B \cdot 2x + C (x^2 + 1)" /> を満たす <InlineMath math="B, C" /> は、<InlineMath math="B = x/2" />、<InlineMath math="C = 1" /> である（<InlineMath math="-x^2 + x^2 + 1 = 1" />）。したがって、次を得る。</p>
                <BlockMath math="\frac{1}{(x^2 + 1)^2} = \left( \frac{x}{2 (x^2 + 1)} \right)' + \frac{1/2}{x^2 + 1}" />
                <p>積分の形では、次のとおりである。</p>
                <BlockMath math="\int \frac{dx}{(x^2 + 1)^2} = \frac{x}{2 (x^2 + 1)} + \frac{1}{2} \int \frac{dx}{x^2 + 1}" />
                <p>実際、右辺の微分は、<InlineMath math="\frac{1 - x^2}{2 (x^2 + 1)^2} + \frac{x^2 + 1}{2 (x^2 + 1)^2} = \frac{1}{(x^2 + 1)^2}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">エルミート簡約のあとに残る、分母が平方因子を持たない部分の積分は、対数の和になります。その係数と対数の中身を、終結式で求めるのが、ロススタイン＝トレイガーの方法です。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ロススタイン＝トレイガーの方法)">
                <p><InlineMath math="K" /> を標数 0 の体、<InlineMath math="A, D \in K[x]" />、<InlineMath math="D" /> を平方因子を持たない monic な多項式で <InlineMath math="\deg A < \deg D" /> とし、<InlineMath math="\gcd(A, D) = 1" /> とする。<InlineMath math="r(z) = \mathrm{Res}_x(D,\ A - z D') \in K[z]" /> の（<InlineMath math="K" /> の代数閉包での）根 <InlineMath math="c" /> について、次が成り立つ。</p>
                <BlockMath math="\int \frac{A}{D}\,dx = \sum_{r(c) = 0} c \log \gcd\bigl( D,\ A - c D' \bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle D = \prod_{i=1}^{m} (x - \alpha_i)" />（<InlineMath math="\alpha_i" /> は相異なる）と、<InlineMath math="K" /> の代数閉包で分解する。部分分数分解で、<InlineMath math="A/D = \sum c_i/(x - \alpha_i)" />、<InlineMath math="c_i = A(\alpha_i)/D'(\alpha_i)" /> である（<InlineMath math="D'(\alpha_i) \ne 0" /> は、<InlineMath math="D" /> が平方因子を持たないことによる）。</p>
                <p className="mt-2">Proposition 3.2-1 により、<InlineMath math="\displaystyle r(z) = \prod_i \bigl( A(\alpha_i) - z D'(\alpha_i) \bigr) = \prod_i D'(\alpha_i) (c_i - z)" /> で、<InlineMath math="r" /> の根は、<InlineMath math="c_1, \ldots, c_m" /> の値の全体である。根 <InlineMath math="c" /> について、<InlineMath math="\alpha_i" /> が <InlineMath math="A - c D'" /> の根であることは、<InlineMath math="c_i = c" /> と同値で、したがって <InlineMath math="\displaystyle \gcd(D, A - c D') = \prod_{i : c_i = c} (x - \alpha_i)" /> である。</p>
                <p className="mt-2">右辺を <InlineMath math="\displaystyle \sum_c c \sum_{i : c_i = c} \log(x - \alpha_i) = \sum_i c_i \log(x - \alpha_i)" /> と書くと、その微分は <InlineMath math="\sum c_i/(x - \alpha_i) = A/D" /> で、積分と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な例で、この方法を実行します。</p>

            <ContentBox type="example" title="Example 6.3-2 (ロススタイン＝トレイガーの例)">
                <p><InlineMath math="\int dx/(x^2 - 1)" /> で、<InlineMath math="A = 1" />、<InlineMath math="D = x^2 - 1" />、<InlineMath math="D' = 2x" /> である。<InlineMath math="r(z) = \mathrm{Res}_x(x^2 - 1,\ 1 - 2z x)" /> は、Proposition 3.2-1 により、<InlineMath math="D" /> の根 <InlineMath math="\pm 1" /> での値の積で、次のようになる。</p>
                <BlockMath math="r(z) = (1 - 2z)(1 + 2z) = 1 - 4z^2" />
                <p>根は <InlineMath math="z = \pm 1/2" /> である。<InlineMath math="c = 1/2" /> では <InlineMath math="\gcd(x^2 - 1, 1 - x) = x - 1" />、<InlineMath math="c = -1/2" /> では <InlineMath math="\gcd(x^2 - 1, 1 + x) = x + 1" /> なので、次を得る。</p>
                <BlockMath math="\int \frac{dx}{x^2 - 1} = \frac{1}{2} \log (x - 1) - \frac{1}{2} \log (x + 1)" />
            </ContentBox>

            <p className="leading-relaxed">有理関数の積分の流れを、2 つの例の数値で、図にまとめます。</p>

            <Figure label="Figure 6.3-1" caption={<>有理関数の積分の流れ。エルミート簡約で有理関数の部分を取り出し（Example 6.3-1）、残りの分母が平方因子を持たない部分を、ロススタイン＝トレイガーの方法で対数の和にする（Example 6.3-2）。</>}>
                <Fig6_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">初等関数で積分できない条件</h2>

            <p className="leading-relaxed">有理関数の積分は、つねに、有理関数と対数の和で書けました。ところが、有理関数以外の関数の積分は、初等関数では書けないことがあります。その判定の基礎になるのが、リウヴィルの定理で、4-11 体論II の Theorem 7.3-1 として、微分体の初等拡大に対して証明しました。特に、指数型の被積分関数については、体論II の Corollary 7.3-1 により、<InlineMath math="\displaystyle\int f e^{g}\,dx" /> が初等関数で書けるならば、<InlineMath math="y' + g' y = f" /> を満たす有理関数 <InlineMath math="y" /> が存在します。たとえば、<InlineMath math="e^{x^2}" /> では、この方程式 <InlineMath math="y' + 2xy = 1" /> に有理関数の解がないことが、体論II の Example 7.3-2 で示されているので、<InlineMath math="\displaystyle\int e^{x^2}\,dx" /> は初等関数で書けません。</p>

            <p className="leading-relaxed">リッシュのアルゴリズムの全体像を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (リッシュのアルゴリズム)">
                <p>リッシュのアルゴリズムは、ここで見た考えを、対数と指数を何重にも重ねた微分体の塔に一般化したものです。各段階で、被積分関数が、その段階の体の元と、対数の項の和で書けるか、というリウヴィルの条件を、微分方程式 <InlineMath math="y' + g' y = f" /> のような、より小さな体の上の問題に帰着して判定します。この過程で、有理関数の積分と、有理関数の解の探索が、基本の部品として使われます。ただし、代数関数を含む場合を含めた完全な実装は複雑で、計算機代数システムは、その一部を実装しています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分体は、和とライプニッツ則を満たす写像を持つ体である（体論II）。有理関数体では、定数体は係数体である。</li>
                    <li>エルミート簡約：有理関数の積分から、有理関数の部分を取り出し、分母が平方因子を持たない部分だけを残す。</li>
                    <li>ロススタイン＝トレイガーの方法：分母が平方因子を持たない部分の積分を、終結式の根を係数とする対数の和で表す。</li>
                    <li>体論IIのリウヴィルの定理により、<InlineMath math="\int f e^g\,dx" /> が初等的であるなら、<InlineMath math="y' + g' y = f" /> の有理関数解が存在する。<InlineMath math="e^{x^2}" /> では、解が存在しないので、初等関数で積分できない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
