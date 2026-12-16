import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1, Fig4_2_2 } from '../figures/Figures';

export default function ClassicalOrthogonalPolynomials() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">数学や物理で繰り返し現れる直交多項式が、ルジャンドル、チェビシェフ、エルミート、ラゲールの多項式です。本節では母関数を出発点にして、直交性、ノルム、漸化式をまとめて導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">4つの多項式は、区間と重みの違いで区別されます。有界な区間で重みが一様な場合がルジャンドル、実数全体でガウス型の重みがエルミート、半直線で指数型の重みがラゲールです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">母関数による定義</h2>
            <p className="leading-relaxed">多項式の列を1つの関数の展開係数として定めると、列全体の性質を一度に扱えます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (母関数による定義)">
                <p>次の左辺を<b>母関数</b>という。展開の係数として、<b>ルジャンドル多項式</b> <InlineMath math="P_n" />、<b>エルミート多項式</b> <InlineMath math="H_n" />、<b>ラゲール多項式</b> <InlineMath math="L_n^{\alpha}" />（<InlineMath math="\alpha > -1" />、陪（ばい）ラゲール多項式ともいう）を定める。<InlineMath math="\alpha = 0" /> のときは <InlineMath math="L_n" /> と書く。</p>
                <BlockMath math="\begin{aligned} \frac{1}{\sqrt{1-2xt+t^2}} &= \sum_{n=0}^\infty P_n(x)\,t^n \\ e^{2xt-t^2} &= \sum_{n=0}^\infty H_n(x)\,\frac{t^n}{n!} \\ \frac{e^{-xt/(1-t)}}{(1-t)^{\alpha+1}} &= \sum_{n=0}^\infty L_n^{\alpha}(x)\,t^n \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (低い次数)">
                <p>展開すると <InlineMath math="P_0 = 1" />、<InlineMath math="P_1 = x" />、<InlineMath math="P_2 = (3x^2-1)/2" /> である。また <InlineMath math="H_1 = 2x" />、<InlineMath math="H_2 = 4x^2-2" />、<InlineMath math="L_1^{\alpha} = \alpha+1-x" /> となる。<InlineMath math="P_n" />、<InlineMath math="H_n" />、<InlineMath math="L_n^{\alpha}" /> はいずれも <InlineMath math="n" /> 次で、後の2つの最高次の係数は <InlineMath math="2^n" />、<InlineMath math="(-1)^n/n!" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>ルジャンドル多項式 <InlineMath math="P_n" />。</>}>
                <Fig4_2_1 />
            </Figure>
            <p className="leading-relaxed">チェビシェフ多項式は、三角関数を使って定めるのが簡明です。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (チェビシェフ多項式)">
                <p>次の条件で定まる多項式を、それぞれ第1種<b>チェビシェフ多項式</b> <InlineMath math="T_n" />、第2種チェビシェフ多項式 <InlineMath math="U_n" /> という。</p>
                <BlockMath math="\begin{aligned} T_n(\cos\theta) &= \cos n\theta \\ U_n(\cos\theta) &= \frac{\sin(n+1)\theta}{\sin\theta} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (倍角の公式)">
                <p><InlineMath math="T_2 = 2x^2-1" />、<InlineMath math="T_3 = 4x^3-3x" />、<InlineMath math="U_1 = 2x" /> である。加法定理から <InlineMath math="T_{n+1} = 2xT_n - T_{n-1}" /> が成り立つ。</p>
            </ContentBox>

            <Figure label="Figure 4.2-2" caption={<>チェビシェフ多項式 <InlineMath math="T_n" />。</>}>
                <Fig4_2_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">母関数による定義と、三角関数による定義は、見かけは違いますが、どちらも列全体を1つの式で指定しています。展開の係数を比べることで、個々の多項式の性質が取り出せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">直交性とノルム</h2>

            <ContentBox type="theorem" title="Theorem 4.2-1 (直交性とノルム)">
                <p>次の4つの列は、それぞれの区間と重みに関する直交多項式系である。ノルムの2乗は右の値になる。</p>
                <p>(1) <InlineMath math="P_n" />：<InlineMath math="(-1,1)" />、重み <InlineMath math="1" />、<InlineMath math="\;2/(2n+1)" /></p>
                <p>(2) <InlineMath math="T_n" />：<InlineMath math="(-1,1)" />、重み <InlineMath math="(1-x^2)^{-1/2}" />、<InlineMath math="\;\pi/2" />（<InlineMath math="n = 0" /> では <InlineMath math="\pi" />）</p>
                <p>(3) <InlineMath math="H_n" />：<InlineMath math="\mathbb{R}" />、重み <InlineMath math="e^{-x^2}" />、<InlineMath math="\;\sqrt{\pi}\,2^nn!" /></p>
                <p>(4) <InlineMath math="L_n^{\alpha}" />：<InlineMath math="(0,\infty)" />、重み <InlineMath math="x^{\alpha}e^{-x}" />、<InlineMath math="\;\Gamma(n+\alpha+1)/n!" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) は <InlineMath math="x = \cos\theta" /> とおくと <InlineMath math="\displaystyle \int_0^\pi\cos m\theta\cos n\theta\,d\theta" /> になる。他は、母関数 <InlineMath math="G(x,s)" /> と <InlineMath math="G(x,t)" /> の積を積分する。結果が <InlineMath math="st" /> だけの関数になれば、<InlineMath math="s^mt^n" />（<InlineMath math="m \ne n" />）の係数が <InlineMath math="0" /> なので直交性が従い、<InlineMath math="(st)^n" /> の係数からノルムがわかる。小さい正の <InlineMath math="s" />、<InlineMath math="t" /> に対し、積分はそれぞれ次のようになる。</p>
                <BlockMath math="\begin{aligned} \text{(1)}\;& \frac{1}{\sqrt{st}}\log\frac{1+\sqrt{st}}{1-\sqrt{st}} \\ \text{(3)}\;& \sqrt{\pi}\,e^{2st} \\ \text{(4)}\;& \Gamma(\alpha+1)\,(1-st)^{-\alpha-1} \end{aligned}" />
                <p>(1) の原始関数は、<InlineMath math="-\log\bigl(\sqrt{t(1+s^2-2sx)} + \sqrt{s(1+t^2-2tx)}\bigr)/\sqrt{st}" /> である。(3) と (4) は、指数をまとめるとガウス積分とガンマ関数の積分になる。展開して係数を比べればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">低い次数で、ノルムの値を確かめます。</p>

            <ContentBox type="example" title="Example 4.2-3 (ノルムの確認)">
                <p><InlineMath math="H_1 = 2x" /> のノルムの2乗は <InlineMath math="4\int x^2e^{-x^2}dx = 2\sqrt{\pi}" /> で、公式の <InlineMath math="\sqrt{\pi}\cdot2\cdot1!" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ノルムの値は、展開の係数を計算するときの分母になります。関数を直交多項式の和で表すには、内積を計算してノルムの2乗で割ればよいのです。そのため、正確な値を知っておくことが重要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">漸化式</h2>
            <p className="leading-relaxed">母関数を <InlineMath math="t" /> で微分すると、三項間漸化式が得られます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (漸化式)">
                <p><InlineMath math="n \ge 0" /> で次が成り立つ。ただし添字が <InlineMath math="-1" /> の項は <InlineMath math="0" /> とする。</p>
                <BlockMath math="\begin{aligned} (n+1)P_{n+1} &= (2n+1)\,x\,P_n - n\,P_{n-1} \\ H_{n+1} &= 2x\,H_n - 2n\,H_{n-1} \\ (n+1)L_{n+1}^{\alpha} &= (2n+1+\alpha-x)\,L_n^{\alpha} \\ &\quad - (n+\alpha)\,L_{n-1}^{\alpha} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各母関数 <InlineMath math="G" /> は、順に次の方程式を満たす。</p>
                <BlockMath math="\begin{aligned} (1-2xt+t^2)\,\partial_tG &= (x-t)\,G \\ \partial_tG &= (2x-2t)\,G \\ (1-t)^2\,\partial_tG &= \bigl((\alpha+1)(1-t)-x\bigr)G \end{aligned}" />
                <p>両辺の <InlineMath math="t^n" /> の係数を比べる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">漸化式を使うと、低い次数の2つから、任意の次数の多項式が順に計算できます。母関数の満たす簡単な微分方程式が、係数の間の関係に翻訳されたものです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="チェビシェフ多項式の最小性">
                <p>モニックな <InlineMath math="n" /> 次多項式の中で、区間 <InlineMath math="[-1,1]" /> での絶対値の最大値が最も小さいのは <InlineMath math="2^{1-n}T_n" /> です。このため、多項式補間の分点にチェビシェフ多項式の零点を使うと、等間隔の分点で起こる端での激しい振動（ルンゲ現象）を避けられます。</p>
            </ContentBox>
            <p className="leading-relaxed">これら4種類の多項式は、物理の固有値問題や近似理論で繰り返し現れます。次節では、それぞれが満たす微分方程式を統一的に導きます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ルジャンドル、エルミート、ラゲール多項式は母関数で定義できる（Definition 4.2-1）。</li>
                    <li>チェビシェフ多項式は <InlineMath math="\cos n\theta" /> で定まる（Definition 4.2-2）。</li>
                    <li>直交性とノルムは母関数の積の積分から、漸化式は母関数の微分から得られる（Theorem 4.2-1、Proposition 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
