import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HypergeometricSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">指数関数、対数関数、逆三角関数、楕円積分など、多くの関数は、係数の比が <InlineMath math="n" /> の有理式になるべき級数で表せます。ガウスの超幾何級数は、その中で最も基本となる族です。本節では、級数の収束と、満たす微分方程式を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">超幾何級数の特徴は、隣り合う係数の比が <InlineMath math="n" /> の有理式になることです。指数関数や二項級数もこの性質をもちます。比の分子と分母にどんな1次式が現れるかを指定すれば、級数が定まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">超幾何級数</h2>
            <p className="leading-relaxed">まず、積を短く書く記号を用意します。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (ポッホハンマー記号)">
                <p>複素数 <InlineMath math="a" /> と非負整数 <InlineMath math="n" /> に対し、<InlineMath math="(a)_0 = 1" />、<InlineMath math="n \ge 1" /> では次のように定める。<InlineMath math="(a)_n" /> を<b>ポッホハンマー記号</b>（上昇階乗、シフトされた階乗）という。</p>
                <BlockMath math="(a)_n = a(a+1)\cdots(a+n-1)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (階乗とガンマ関数)">
                <p><InlineMath math="(1)_n = n!" /> である。また <InlineMath math="a" /> が非正整数でなければ、関数等式から <InlineMath math="(a)_n = \Gamma(a+n)/\Gamma(a)" /> となる。<InlineMath math="a = -m" />（<InlineMath math="m" /> は非負整数）のとき、<InlineMath math="n > m" /> では <InlineMath math="(a)_n = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">この記号を使って、超幾何級数を定義します。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (超幾何級数)">
                <p><InlineMath math="c" /> は非正整数でないとする。次の級数を（ガウスの）<b>超幾何級数</b>といい、<InlineMath math="F(a,b;c;z)" /> または <InlineMath math="{}_2F_1(a,b;c;z)" /> と書く。その和が定める関数を<b>超幾何関数</b>という。</p>
                <BlockMath math="F(a,b;c;z) = \sum_{n=0}^\infty\frac{(a)_n(b)_n}{(c)_n\,n!}\,z^n" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (初等関数)">
                <p>係数を計算すると、次の等式が得られる。第2式は一般の二項定理である。</p>
                <BlockMath math="\begin{aligned} F(1,1;2;z) &= -\frac{\log(1-z)}{z} \\ F(a,b;b;z) &= (1-z)^{-a} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (完全楕円積分)">
                <p>第1種完全楕円積分 <InlineMath math="\displaystyle K(k) = \displaystyle\int_0^{\pi/2}\frac{d\theta}{\sqrt{1-k^2\sin^2\theta}}" /> は、被積分関数を展開して <InlineMath math="\sin^{2n}\theta" /> を積分すると、次のように表せる。</p>
                <BlockMath math="K(k) = \frac\pi2\,F\left(\tfrac12,\tfrac12;1;k^2\right)" />
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="a" /> か <InlineMath math="b" /> が非正整数なら、級数は多項式になります。そうでない場合の収束の範囲を調べます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (収束)">
                <p><InlineMath math="a" />、<InlineMath math="b" /> は非正整数でないとする。超幾何級数の収束半径は <InlineMath math="1" /> である。さらに <InlineMath math="\mathrm{Re}(c-a-b) > 0" /> ならば、<InlineMath math="|z| = 1" /> 上でも絶対収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 <InlineMath math="n" /> 項を <InlineMath math="u_nz^n" /> とすると、隣り合う係数の比は</p>
                <BlockMath math="\frac{u_{n+1}}{u_n} = \frac{(a+n)(b+n)}{(c+n)(n+1)} \to 1" />
                <p>なので、収束半径は <InlineMath math="1" /> である。ガウスの公式（Corollary 1.2-1）より <InlineMath math="(a)_n \sim n!\,n^{a-1}/\Gamma(a)" /> であるから、次が成り立つ。</p>
                <BlockMath math="u_n \sim \frac{\Gamma(c)}{\Gamma(a)\Gamma(b)}\,n^{a+b-c-1}" />
                <p>よって <InlineMath math="\mathrm{Re}(c-a-b) > 0" /> なら <InlineMath math="\displaystyle \sum|u_n|" /> は収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">具体例からわかるように、パラメータを選ぶだけで、なじみのある多くの関数が現れます。1つの族についての定理を証明すれば、それらすべての性質を同時に調べたことになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">超幾何微分方程式</h2>
            <p className="leading-relaxed">係数の簡単な漸化式は、微分方程式に翻訳できます。そのために、オイラー作用素 <InlineMath math="\theta = z\,\dfrac{d}{dz}" /> を使います。<InlineMath math="\theta z^n = nz^n" /> が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (超幾何微分方程式)">
                <p><InlineMath math="F(a,b;c;z)" /> は <InlineMath math="|z| < 1" /> で次の方程式を満たす。これを<b>超幾何微分方程式</b>（ガウスの微分方程式）という。</p>
                <BlockMath math="\begin{aligned} &z(1-z)\,y'' + \bigl(c-(a+b+1)z\bigr)y' \\ &\qquad - ab\,y = 0 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>漸化式 <InlineMath math="n(c+n-1)u_n = (a+n-1)(b+n-1)u_{n-1}" /> を使い、添字をずらすと、<InlineMath math="y = F" /> について次が成り立つ。</p>
                <BlockMath math="\theta(\theta+c-1)\,y = z\,(\theta+a)(\theta+b)\,y" />
                <p>左辺は <InlineMath math="z^2y'' + czy'" />、右辺は <InlineMath math="z" /> に <InlineMath math="z^2y'' + (a+b+1)zy' + aby" /> を掛けたものである。両辺を <InlineMath math="z" /> で割って整理すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分しても、超幾何関数の族から外に出ません。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (導関数)">
                <p>超幾何関数の導関数は、パラメータを1つずつ増やした超幾何関数で表せる。</p>
                <BlockMath math="\begin{aligned} &\frac{d}{dz}F(a,b;c;z) \\ &= \frac{ab}{c}\,F(a+1,b+1;c+1;z) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>項別に微分して <InlineMath math="n = m+1" /> とおく。<InlineMath math="(a)_{m+1} = a(a+1)_m" /> などを使うと、右辺の級数になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">方程式は2階なので、もう1つの独立な解があります。</p>

            <ContentBox type="theorem" title="Theorem 3.1-3 (原点での第2の解)">
                <p><InlineMath math="c" /> が整数でないとき、超幾何微分方程式の <InlineMath math="0" /> の近くの解の基底として、<InlineMath math="F(a,b;c;z)" /> と次の関数がとれる。</p>
                <BlockMath math="z^{1-c}\,F(a-c+1,\,b-c+1;\,2-c;\,z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y = z^{1-c}w" /> とおくと、<InlineMath math="\theta y = z^{1-c}(\theta+1-c)w" /> である。これを <InlineMath math="\theta(\theta+c-1)y = z(\theta+a)(\theta+b)y" /> に代入すると</p>
                <BlockMath math="\begin{aligned} &\theta(\theta+1-c)\,w \\ &= z(\theta+a-c+1)(\theta+b-c+1)\,w \end{aligned}" />
                <p>となる。これはパラメータ <InlineMath math="(a-c+1, b-c+1, 2-c)" /> の超幾何方程式である。2つの解は原点でのふるまい <InlineMath math="1" /> と <InlineMath math="z^{1-c}" /> が異なるので、独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分方程式は、級数が収束する円の外で関数を考える手がかりになります。方程式の解は、特異点を避ける道に沿って解析接続できるからです。次節以降では、この延長を具体的な公式で表します。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="名前の由来">
                <p>超幾何という名前は、公比が一定の幾何級数（等比級数）を超える、という意味です。係数の比が <InlineMath math="n" /> の有理式である級数を一般超幾何級数 <InlineMath math="{}_pF_q" /> といい、<InlineMath math="{}_2F_1" /> はその <InlineMath math="p = 2" />、<InlineMath math="q = 1" /> の場合です。ガウスは1812年に、この級数の組織的な研究を発表しました。</p>
            </ContentBox>
            <p className="leading-relaxed">本節で定義した級数と方程式が、本章の出発点です。次節では、積分による表示を用意し、収束円の境界での値を計算します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>超幾何級数 <InlineMath math="F(a,b;c;z)" /> は、多くの初等関数と楕円積分を含む（Definition 3.1-2）。</li>
                    <li>収束半径は <InlineMath math="1" /> で、<InlineMath math="\mathrm{Re}(c-a-b) > 0" /> なら単位円周上でも絶対収束する（Theorem 3.1-1）。</li>
                    <li>超幾何微分方程式を満たし、<InlineMath math="c \notin \mathbb{Z}" /> なら原点の解の基底が書ける（Theorem 3.1-2、Theorem 3.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
