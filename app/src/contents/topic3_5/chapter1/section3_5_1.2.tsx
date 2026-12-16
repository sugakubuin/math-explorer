import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RegularSingularPointsAndIndicialEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ベッセル方程式やルジャンドル方程式のように、物理で重要な方程式の多くは、係数が解析的でない点を持ちます。そのような点では解が <InlineMath math="x^{1/2}" /> や <InlineMath math="\ln x" /> のように振る舞うことがあり、通常のべき級数では表せません。この節では特異点を分類し、べき級数を少し一般化すれば扱える「確定特異点」を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">特異点は、解が悪い振る舞いをする可能性のある場所です。しかし、悪さの程度には段階があります。程度の軽いものであれば、級数に非整数の冪を掛けるという小さな修正で解を作れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">特異点の分類</h2>

            <p className="leading-relaxed">
                以下、方程式 <InlineMath math="y'' + p(x)y' + q(x)y = 0" /> を考えます。通常点でない点に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (特異点)">
                <p>方程式 <InlineMath math="y'' + p(x)y' + q(x)y = 0" /> の通常点でない点を<b>特異点</b>（singular point）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (特異点の例)">
                <p>ルジャンドル方程式では <InlineMath math="p = -2x/(1 - x^2)" /> が <InlineMath math="x = \pm 1" /> で定義されないので、<InlineMath math="x = \pm 1" /> は特異点である（Example 1.1-1）。</p>
                <p>ベッセル方程式 <InlineMath math="x^2y'' + xy' + (x^2 - \nu^2)y = 0" /> を <InlineMath math="x^2" /> で割ると</p>
                <BlockMath math="p(x) = \frac{1}{x}, \qquad q(x) = 1 - \frac{\nu^2}{x^2}" />
                <p>であり、<InlineMath math="x = 0" /> は特異点である。それ以外の点はすべて通常点である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                特異点の中には、係数の発散が穏やかなものとそうでないものがあります。両者は解の振る舞いが大きく異なるので、区別します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (確定特異点と不確定特異点)">
                <p>特異点 <InlineMath math="x_0" /> で、<InlineMath math="(x - x_0)p(x)" /> と <InlineMath math="(x - x_0)^2q(x)" /> がともに <InlineMath math="x_0" /> で解析的であるとき、<InlineMath math="x_0" /> を<b>確定特異点</b>（正則特異点、regular singular point）という。そうでない特異点を<b>不確定特異点</b>（非正則特異点、irregular singular point）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (確定特異点と不確定特異点の判定)">
                <p>オイラー方程式 <InlineMath math="x^2y'' + \alpha xy' + \beta y = 0" />（<InlineMath math="\alpha, \beta" /> は定数）では <InlineMath math="p = \alpha/x" />、<InlineMath math="q = \beta/x^2" /> なので</p>
                <BlockMath math="xp(x) = \alpha, \qquad x^2q(x) = \beta" />
                <p>は定数で解析的である。よって <InlineMath math="x = 0" /> は確定特異点である。ベッセル方程式でも <InlineMath math="xp = 1" />、<InlineMath math="x^2q = x^2 - \nu^2" /> なので、<InlineMath math="x = 0" /> は確定特異点である。</p>
                <p>一方 <InlineMath math="y'' + y/x^3 = 0" /> では <InlineMath math="x^2q(x) = 1/x" /> が <InlineMath math="x = 0" /> で有界でないので、<InlineMath math="x = 0" /> は不確定特異点である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                確定特異点の条件は、方程式に <InlineMath math="(x - x_0)^2" /> を掛けたとき、オイラー方程式に「解析的な補正」を加えた形になることを意味しています。
            </p>

            <ContentBox type="remark" title="確定特異点の重要性">
                <p>ベッセル方程式、ルジャンドル方程式、超幾何方程式など、物理や幾何に現れる重要な方程式の特異点は、ほとんどが確定特異点です。リーマン球面上のすべての特異点（無限遠点を含む）が確定特異点である方程式をフックス型といい、超幾何関数の理論の基礎になります。不確定特異点では解が <InlineMath math="e^{1/x}" /> のような本質的な特異性を持つことがあり、級数解法はそのままでは使えません。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分類ができたので、確定特異点で解がどのような形になるかを調べます。鍵になるのは、特異点のごく近くでは、方程式がオイラー方程式とほとんど同じに見えることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">指標方程式の導出</h2>

            <p className="leading-relaxed">
                オイラー方程式は <InlineMath math="y = x^\rho" /> を代入すると解けます。確定特異点のまわりでは、これを一般化した <InlineMath math="y = x^\rho\sum a_nx^n" /> の形の解（フロベニウス級数）を探します。以下、確定特異点を <InlineMath math="x = 0" /> とし、<InlineMath math="xp(x) = \sum p_kx^k" />、<InlineMath math="x^2q(x) = \sum q_kx^k" /> と展開します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-3 (指標方程式)">
                <p><InlineMath math="x = 0" /> を確定特異点とし、<InlineMath math="\displaystyle p_0 = \lim_{x\to 0}xp(x)" />、<InlineMath math="\displaystyle q_0 = \lim_{x\to 0}x^2q(x)" /> とする。<InlineMath math="\rho" /> の 2 次方程式</p>
                <BlockMath math="F(\rho) = \rho(\rho - 1) + p_0\rho + q_0 = 0" />
                <p>を<b>指標方程式</b>（決定方程式、indicial equation）といい、その根を<b>指標</b>（indicial root）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (オイラー方程式の指標)">
                <p>オイラー方程式では <InlineMath math="p_0 = \alpha" />、<InlineMath math="q_0 = \beta" /> なので、指標方程式は <InlineMath math="\rho(\rho - 1) + \alpha\rho + \beta = 0" /> である。これは <InlineMath math="y = x^\rho" /> を代入して <InlineMath math="x^\rho" /> で割った式そのものである。</p>
                <p><InlineMath math="\alpha = 1/2" />、<InlineMath math="\beta = 0" /> とすると <InlineMath math="\rho(\rho - 1/2) = 0" /> で、指標は <InlineMath math="0, 1/2" /> である。<InlineMath math="y = 1" /> は明らかに解であり、<InlineMath math="y = \sqrt{x}" /> では</p>
                <BlockMath math="x^2\cdot\Big(-\frac{1}{4}x^{-3/2}\Big) + \frac{1}{2}x\cdot\frac{1}{2}x^{-1/2} = 0" />
                <p>となって確かに解である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の確定特異点では、フロベニウス級数を代入すると、最低次の係数から指標方程式が、高次の係数から漸化式が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (フロベニウス級数の漸化式)">
                <p><InlineMath math="x = 0" /> を確定特異点とし、<InlineMath math="\displaystyle y = x^\rho\sum_{n\ge 0}a_nx^n" />（<InlineMath math="x > 0" />）を形式的に代入する。<InlineMath math="F" /> を指標方程式の左辺とすると、方程式が満たされることは、すべての <InlineMath math="n \ge 0" /> で</p>
                <BlockMath math="\begin{aligned} &F(\rho + n)a_n \\ &= -\sum_{k=0}^{n-1}\big((\rho + k)p_{n-k} + q_{n-k}\big)a_k \end{aligned}" />
                <p>が成り立つことと同値である。特に <InlineMath math="a_0 \neq 0" /> ならば <InlineMath math="F(\rho) = 0" />、すなわち <InlineMath math="\rho" /> は指標である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>方程式に <InlineMath math="x^2" /> を掛けると</p>
                <BlockMath math="x^2y'' + (xp)\,xy' + (x^2q)\,y = 0" />
                <p>となる。<InlineMath math="y = \sum a_nx^{\rho+n}" /> に対して <InlineMath math="xy' = \sum(\rho + n)a_nx^{\rho+n}" />、<InlineMath math="x^2y'' = \sum(\rho + n)(\rho + n - 1)a_nx^{\rho+n}" /> である。<InlineMath math="xp = \sum p_kx^k" /> との積の <InlineMath math="x^{\rho+n}" /> の係数は <InlineMath math="\displaystyle \sum_{k=0}^{n}(\rho + k)a_kp_{n-k}" />、<InlineMath math="x^2q" /> との積の係数は <InlineMath math="\displaystyle \sum_{k=0}^{n}a_kq_{n-k}" /> である。よって <InlineMath math="x^{\rho+n}" /> の係数は</p>
                <BlockMath math="\begin{aligned} &(\rho + n)(\rho + n - 1)a_n \\ &+ \sum_{k=0}^{n}\big((\rho + k)p_{n-k} + q_{n-k}\big)a_k \end{aligned}" />
                <p>である。和の <InlineMath math="k = n" /> の項 <InlineMath math="((\rho + n)p_0 + q_0)a_n" /> を第 1 項とまとめると <InlineMath math="F(\rho + n)a_n" /> になる。これが 0 であることが主張の等式である。<InlineMath math="n = 0" /> では右辺は空の和なので <InlineMath math="F(\rho)a_0 = 0" /> となり、<InlineMath math="a_0 \neq 0" /> なら <InlineMath math="F(\rho) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                漸化式を実際に使って、初等関数で表せる解を求めてみます。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (指標 1/2 のフロベニウス級数)">
                <p><InlineMath math="x^2y'' + xy' + (x^2 - 1/4)y = 0" /> では <InlineMath math="xp = 1" />、<InlineMath math="x^2q = -1/4 + x^2" /> なので、<InlineMath math="p_0 = 1" />、<InlineMath math="q_0 = -1/4" />、<InlineMath math="q_2 = 1" /> で、他の係数は 0 である。指標方程式は <InlineMath math="\rho^2 - 1/4 = 0" /> で、指標は <InlineMath math="\pm 1/2" /> である。<InlineMath math="\rho = 1/2" /> とすると <InlineMath math="F(1/2 + n) = (n + 1/2)^2 - 1/4 = n(n+1)" /> であり、Proposition 1.2-1 の漸化式は</p>
                <BlockMath math="n(n+1)a_n = -a_{n-2}" />
                <p>となる（<InlineMath math="n = 1" /> では <InlineMath math="2a_1 = 0" />）。<InlineMath math="a_0 = 1" /> とすると <InlineMath math="a_{2k} = (-1)^k/(2k+1)!" /> で、奇数番目は 0 である。よって</p>
                <BlockMath math="y = x^{1/2}\sum_{k\ge 0}\frac{(-1)^kx^{2k}}{(2k+1)!} = \frac{\sin x}{\sqrt{x}}" />
                <p>を得る。これは次数 <InlineMath math="1/2" /> のベッセル方程式の解である（§1.4）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                指標は、解が特異点の近くでどのように振る舞うかを表しています。
            </p>

            <ContentBox type="remark" title="指標の意味">
                <p>フロベニウス級数 <InlineMath math="x^\rho\sum a_nx^n" />（<InlineMath math="a_0 \neq 0" />）は、<InlineMath math="x \to +0" /> で <InlineMath math="a_0x^\rho" /> のように振る舞います。指標が負なら解は原点で発散し、正なら 0 に近づきます。指標が整数でないとき <InlineMath math="x^\rho" /> は <InlineMath math="x < 0" /> に自然には延びないので、ここでは <InlineMath math="x > 0" /> で考えます。<InlineMath math="x < 0" /> では <InlineMath math="|x|^\rho" /> に置き換えれば同様に解が得られます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「確定特異点と指標方程式」を学びました。大切な点を次に整理します。続く §1.3 では「フロベニウス法の解法手順」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>通常点でない点を特異点といい、<InlineMath math="(x - x_0)p" /> と <InlineMath math="(x - x_0)^2q" /> が解析的なものを確定特異点という。</li>
                    <li>確定特異点では、フロベニウス級数 <InlineMath math="x^\rho\sum a_nx^n" /> の形の解を探す。</li>
                    <li>最低次の係数から指標方程式 <InlineMath math="\rho(\rho - 1) + p_0\rho + q_0 = 0" /> が得られ、高次の係数から漸化式 <InlineMath math="F(\rho + n)a_n = \cdots" /> が得られる。</li>
                    <li>指標は解の特異点での振る舞い <InlineMath math="x^\rho" /> を決める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
