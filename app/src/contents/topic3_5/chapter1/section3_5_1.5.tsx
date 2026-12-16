import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_5_1 } from '../figures/Figures';

export default function LegendreEquationsAndPolynomials() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                球座標でラプラス方程式を変数分離すると、天頂角 <InlineMath math="\theta" /> の方向に、<InlineMath math="x = \cos\theta" /> を変数とするルジャンドル方程式が現れます。<InlineMath math="\theta \in [0, \pi]" /> 全体で有界な解を求めると、解は多項式に限られます。この節では、べき級数解法（§1.1）からルジャンドル多項式を構成し、ロドリゲスの公式と直交性を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">物理の問題では、解が球面のどの点でも有限であることが要求されます。この要求が、パラメータの値と解の形を強く制限し、多項式という扱いやすい解を選び出します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ルジャンドル方程式の解</h2>

            <p className="leading-relaxed">
                ここでは、パラメータが整数の場合に限って方程式を定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.5-1 (ルジャンドル方程式)">
                <p><InlineMath math="n" /> を 0 以上の整数とする。方程式</p>
                <BlockMath math="(1 - x^2)y'' - 2xy' + n(n+1)y = 0" />
                <p>を<b>ルジャンドル方程式</b>という。<InlineMath math="x = 0" /> は通常点、<InlineMath math="x = \pm 1" /> は確定特異点である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (漸化式と多項式解)">
                <p><InlineMath math="y = \sum a_kx^k" /> を代入すると、<InlineMath math="x^k" /> の係数から</p>
                <BlockMath math="(k+2)(k+1)a_{k+2} - \big(k(k+1) - n(n+1)\big)a_k = 0" />
                <p>を得る。<InlineMath math="n(n+1) - k(k+1) = (n - k)(n + k + 1)" /> なので</p>
                <BlockMath math="a_{k+2} = \frac{(k - n)(k + n + 1)}{(k+2)(k+1)}a_k" />
                <p>である。<InlineMath math="n = 2" />、<InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = 0" /> とすると <InlineMath math="a_2 = (-2)\cdot 3/2 = -3" />、<InlineMath math="a_4 = 0" /> で、多項式解 <InlineMath math="1 - 3x^2" /> を得る。</p>
                <p>また <InlineMath math="p = -2x/(1 - x^2)" />、<InlineMath math="q = n(n+1)/(1 - x^2)" /> について</p>
                <BlockMath math="(x - 1)p = \frac{2x}{1 + x}, \qquad (x - 1)^2q = -\frac{n(n+1)(x - 1)}{1 + x}" />
                <p>は <InlineMath math="x = 1" /> で解析的なので、<InlineMath math="x = 1" /> は確定特異点である。<InlineMath math="x = -1" /> も同様である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                漸化式の分子に因子 <InlineMath math="k - n" /> があるので、<InlineMath math="n" /> と同じ偶奇の級数は <InlineMath math="k = n" /> で途切れます。多項式解はこれだけであり、しかも <InlineMath math="x = 1" /> で 0 になりません。
            </p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (多項式解の存在と一意性)">
                <p>ルジャンドル方程式は <InlineMath math="n" /> 次の多項式解を持ち、0 でない多項式解は定数倍を除いてこれに限る。さらに、0 でない多項式解 <InlineMath math="y" /> は <InlineMath math="y(1) \neq 0" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在と一意性：<InlineMath math="x = 0" /> は通常点なので、解は <InlineMath math="|x| < 1" /> でべき級数 <InlineMath math="\sum a_kx^k" /> に展開され、係数は Example 1.5-1 の漸化式を満たす。<InlineMath math="n" /> と同じ偶奇の添字では、<InlineMath math="k < n" /> で分子は 0 でなく、<InlineMath math="k = n" /> で 0 になる。よって偶奇の一方（<InlineMath math="n" /> が偶数なら <InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = 0" />、奇数なら <InlineMath math="a_0 = 0" />、<InlineMath math="a_1 = 1" />）から、<InlineMath math="a_n \neq 0" /> の <InlineMath math="n" /> 次多項式解が得られる。他方の偶奇の添字 <InlineMath math="k" /> では <InlineMath math="k \neq n" />、<InlineMath math="k + n + 1 > 0" /> なので分子は 0 にならず、最初の係数が 0 でなければすべての係数が 0 でない。したがって多項式解では、その偶奇の部分は 0 でなければならず、多項式解は上の解の定数倍に限る。</p>
                <p><InlineMath math="y(1) \neq 0" />：方程式を <InlineMath math="k" /> 回微分すると、ライプニッツの公式から</p>
                <BlockMath math="\begin{aligned} &(1 - x^2)y^{(k+2)} - 2(k+1)xy^{(k+1)} \\ &+ \big(n(n+1) - k(k+1)\big)y^{(k)} = 0 \end{aligned}" />
                <p>を得る。<InlineMath math="x = 1" /> を代入すると</p>
                <BlockMath math="2(k+1)y^{(k+1)}(1) = \big(n(n+1) - k(k+1)\big)y^{(k)}(1)" />
                <p>である。もし <InlineMath math="y(1) = 0" /> なら、帰納法によりすべての <InlineMath math="k" /> で <InlineMath math="y^{(k)}(1) = 0" /> となる。多項式は <InlineMath math="x = 1" /> でのテイラー展開に等しいので <InlineMath math="y = 0" /> である。よって 0 でない多項式解では <InlineMath math="y(1) \neq 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="y(1) \neq 0" /> なので、<InlineMath math="x = 1" /> での値で正規化できます。
            </p>

            <ContentBox type="definition" title="Definition 1.5-2 (ルジャンドル多項式)">
                <p>ルジャンドル方程式の <InlineMath math="n" /> 次の多項式解で、<InlineMath math="P_n(1) = 1" /> を満たすものを、<InlineMath math="n" /> 次の<b>ルジャンドル多項式</b> <InlineMath math="P_n" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-2 (低次のルジャンドル多項式)">
                <p><InlineMath math="n = 0, 1" /> では <InlineMath math="P_0 = 1" />、<InlineMath math="P_1 = x" /> である。<InlineMath math="n = 2" /> では Example 1.5-1 の <InlineMath math="1 - 3x^2" /> の <InlineMath math="x = 1" /> での値が <InlineMath math="-2" /> なので</p>
                <BlockMath math="P_2(x) = \frac{3x^2 - 1}{2}" />
                <p>である。<InlineMath math="n = 3" /> では <InlineMath math="a_1 = 1" /> から <InlineMath math="a_3 = (-2)\cdot 5/6 = -5/3" /> で、多項式解 <InlineMath math="x - 5x^3/3" /> の <InlineMath math="x = 1" /> での値は <InlineMath math="-2/3" /> なので</p>
                <BlockMath math="P_3(x) = \frac{5x^3 - 3x}{2}" />
                <p>である。</p>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>ルジャンドル多項式 <InlineMath math="P_0=1" />、<InlineMath math="P_1=x" />、<InlineMath math="P_2=(3x^2-1)/2" />、<InlineMath math="P_3=(5x^3-3x)/2" /> のグラフ。すべて <InlineMath math="x=1" /> で値 1 をとる。</>}>
                <Fig1_5_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">低次の多項式は漸化式から順に求められますが、次数が高くなると手間がかかります。また、積分を含む性質を調べるには、まとまった表示があると便利です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ロドリゲスの公式と直交性</h2>

            <p className="leading-relaxed">
                ルジャンドル多項式は、1 つの微分公式でまとめて表せます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (ロドリゲスの公式)">
                <BlockMath math="P_n(x) = \frac{1}{2^nn!}\frac{d^n}{dx^n}(x^2 - 1)^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = (x^2 - 1)^n" /> とおくと <InlineMath math="w' = 2nx(x^2 - 1)^{n-1}" /> なので</p>
                <BlockMath math="(x^2 - 1)w' = 2nxw" />
                <p>である。両辺を <InlineMath math="n + 1" /> 回微分し、ライプニッツの公式を使うと</p>
                <BlockMath math="\begin{aligned} &(x^2 - 1)w^{(n+2)} + 2(n+1)xw^{(n+1)} + n(n+1)w^{(n)} \\ &= 2nxw^{(n+1)} + 2n(n+1)w^{(n)} \end{aligned}" />
                <p>となる。整理すると</p>
                <BlockMath math="(1 - x^2)w^{(n+2)} - 2xw^{(n+1)} + n(n+1)w^{(n)} = 0" />
                <p>であり、<InlineMath math="u = w^{(n)}" /> はルジャンドル方程式を満たす <InlineMath math="n" /> 次多項式である。<InlineMath math="w = (x - 1)^n(x + 1)^n" /> を <InlineMath math="n" /> 回微分して <InlineMath math="x = 1" /> を代入すると、<InlineMath math="(x - 1)^n" /> をちょうど <InlineMath math="n" /> 回微分した項だけが残り、<InlineMath math="u(1) = n!\,2^n" /> である。Proposition 1.5-1 の一意性から <InlineMath math="u/(2^nn!) = P_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                公式を使って、Example 1.5-2 の結果を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 1.5-3 (<InlineMath math="n = 3" /> のロドリゲスの公式)</span>}>
                <p><InlineMath math="(x^2 - 1)^3 = x^6 - 3x^4 + 3x^2 - 1" /> を 3 回微分すると <InlineMath math="120x^3 - 72x" /> である。<InlineMath math="2^3\cdot 3! = 48" /> で割ると</p>
                <BlockMath math="P_3(x) = \frac{120x^3 - 72x}{48} = \frac{5x^3 - 3x}{2}" />
                <p>となり、Example 1.5-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ロドリゲスの公式は、部分積分と相性がよい形をしています。これを使って直交性を示します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-2 (ルジャンドル多項式の直交性)">
                <BlockMath math="\int_{-1}^{1}P_m(x)P_n(x)\,dx = \frac{2}{2n + 1}\delta_{mn}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m \le n" /> としてよい。<InlineMath math="w = (x^2 - 1)^n" /> は <InlineMath math="x = \pm 1" /> で <InlineMath math="n" /> 位の零点を持つので、<InlineMath math="k < n" /> で <InlineMath math="w^{(k)}(\pm 1) = 0" /> である。よって <InlineMath math="Q" /> を多項式として <InlineMath math="n" /> 回部分積分すると、境界項はすべて消えて</p>
                <BlockMath math="\int_{-1}^{1}Q\,w^{(n)}\,dx = (-1)^n\int_{-1}^{1}Q^{(n)}w\,dx" />
                <p>を得る。<InlineMath math="Q = P_m" />、<InlineMath math="m < n" /> なら <InlineMath math="Q^{(n)} = 0" /> なので積分は 0 である。</p>
                <p><InlineMath math="m = n" /> のとき、<InlineMath math="Q = P_n" /> の最高次の係数は <InlineMath math="(2n)!/(2^n(n!)^2)" /> なので <InlineMath math="P_n^{(n)} = (2n)!/(2^nn!)" /> である。よって</p>
                <BlockMath math="\int_{-1}^{1}P_n^2\,dx = \frac{(2n)!}{(2^nn!)^2}\int_{-1}^{1}(1 - x^2)^n\,dx" />
                <p>である。<InlineMath math="\displaystyle I_n = \int_{-1}^1(1 - x^2)^n\,dx" /> とおくと、<InlineMath math="(1 - x^2)^n = (1 - x^2)^{n-1} - x\cdot x(1 - x^2)^{n-1}" /> の第 2 項を部分積分して <InlineMath math="I_n = I_{n-1} - I_n/(2n)" />、すなわち <InlineMath math="I_n = \frac{2n}{2n+1}I_{n-1}" /> を得る。<InlineMath math="I_0 = 2" /> から</p>
                <BlockMath math="I_n = \frac{2^{2n+1}(n!)^2}{(2n+1)!}" />
                <p>である。代入すると <InlineMath math="\int P_n^2 = 2/(2n + 1)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                低次の場合に、積分を直接計算して確かめます。
            </p>

            <ContentBox type="example" title="Example 1.5-4 (直交性の直接計算)">
                <p><InlineMath math="P_2^2 = (9x^4 - 6x^2 + 1)/4" /> と <InlineMath math="\displaystyle \int_{-1}^1x^{2k}\,dx = 2/(2k + 1)" /> から</p>
                <BlockMath math="\int_{-1}^{1}P_2^2\,dx = \frac{1}{4}\Big(\frac{18}{5} - 4 + 2\Big) = \frac{2}{5}" />
                <p>であり、Theorem 1.5-2 の <InlineMath math="2/(2\cdot 2 + 1)" /> と一致する。また <InlineMath math="P_1P_3 = (5x^4 - 3x^2)/2" /> なので</p>
                <BlockMath math="\int_{-1}^{1}P_1P_3\,dx = \frac{1}{2}(2 - 2) = 0" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">直交する多項式の列が得られたので、区間上の関数をこれらの一次結合で表すという考え方が自然に現れます。これは三角関数によるフーリエ展開と同じ発想です。</p>

            <p className="leading-relaxed">
                ルジャンドル多項式は、球対称に近い物理系の解析で中心的な役割を果たします。
            </p>

            <ContentBox type="remark" title="ルジャンドル多項式の応用">
                <p>軸対称なラプラス方程式の解は、球座標で <InlineMath math="r^nP_n(\cos\theta)" /> と <InlineMath math="r^{-n-1}P_n(\cos\theta)" /> の重ね合わせで表されます。たとえば点 <InlineMath math="z = 1" /> にある単位電荷のポテンシャルは、<InlineMath math="r < 1" /> で</p>
                <BlockMath math="\frac{1}{\sqrt{1 - 2r\cos\theta + r^2}} = \sum_{n=0}^{\infty}r^nP_n(\cos\theta)" />
                <p>と展開されます（多重極展開）。<InlineMath math="P_n" /> を一般化した球面調和関数は、量子力学の角運動量や地球の重力場の記述に使われます（特殊関数論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ルジャンドル方程式とルジャンドル多項式」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第2章では「行列指数関数と連立ODE」を学びます。
            </p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ルジャンドル方程式の漸化式は <InlineMath math="k = n" /> で途切れ、<InlineMath math="n" /> 次の多項式解が定数倍を除いて一意に存在する。</li>
                    <li>多項式解は <InlineMath math="x = 1" /> で 0 にならず、<InlineMath math="P_n(1) = 1" /> で正規化したものがルジャンドル多項式である。</li>
                    <li>ロドリゲスの公式 <InlineMath math="P_n = \frac{1}{2^nn!}\frac{d^n}{dx^n}(x^2 - 1)^n" /> が成り立つ。</li>
                    <li><InlineMath math="\displaystyle \int_{-1}^1P_mP_n\,dx = \frac{2}{2n+1}\delta_{mn}" /> であり、部分積分で証明できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
