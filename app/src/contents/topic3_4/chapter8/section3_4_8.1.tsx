import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_1 } from '../figures/Figures';

export default function HeatEquationSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章では、これまでに学んだフーリエ変換とラプラス変換を、偏微分方程式に応用します。空間変数について変換すると、偏微分方程式は各周波数ごとの常微分方程式になります。それを解いて逆変換すれば、解が畳み込みの形で得られます。最初の例は、拡散を記述する熱方程式です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ変換による解法と熱核</h2>

            <p className="leading-relaxed">
                無限に長い棒の温度 <InlineMath math="u(x, t)" /> は、熱拡散率 <InlineMath math="\kappa > 0" /> の熱方程式 <InlineMath math="u_t = \kappa u_{xx}" /> に従います。初期温度 <InlineMath math="f" /> から、解の形を形式的に導きます。
            </p>

            <ContentBox type="example" title="Example 8.1-1 (熱核の形式的な導出)">
                <p>初期値問題 <InlineMath math="u_t = \kappa u_{xx}" />、<InlineMath math="u(x, 0) = f(x)" /> を考える。<InlineMath math="x" /> についてのフーリエ変換を <InlineMath math="\hat{u}(\xi, t)" /> とすると、微分は <InlineMath math="(i\xi)^2 = -\xi^2" /> 倍になるので</p>
                <BlockMath math="\frac{\partial\hat{u}}{\partial t} = -\kappa\xi^2\hat{u}, \qquad \hat{u}(\xi, 0) = \hat{f}(\xi)" />
                <p>となる。これは各 <InlineMath math="\xi" /> での1階の常微分方程式であり、解は <InlineMath math="\hat{u}(\xi, t) = e^{-\kappa t\xi^2}\hat{f}(\xi)" /> である。熱核 <InlineMath math="G_t(x) = (4\pi t)^{-1/2}e^{-x^2/(4t)}" /> の変換は <InlineMath math="e^{-t\xi^2}" /> なので（§3.5）、畳み込み定理から</p>
                <BlockMath math="\begin{aligned} u(x, t) &= (G_{\kappa t} * f)(x) \\ &= \int_{\mathbb{R}}\frac{e^{-(x-y)^2/(4\kappa t)}}{\sqrt{4\pi\kappa t}}f(y)\,dy \end{aligned}" />
                <p>が得られる。この導出は、<InlineMath math="u" /> の変換が存在することなどを仮定した形式的なものである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                得られた式が実際に解になることを、変換を使わずに直接確かめます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (熱方程式の解)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}" /> 上の有界可測関数とし、<InlineMath math="t > 0" /> で <InlineMath math="u(x, t) = (G_{\kappa t} * f)(x)" /> とおく。</p>
                <p>(1) <InlineMath math="u" /> は <InlineMath math="\mathbb{R} \times (0, \infty)" /> で <InlineMath math="C^\infty" /> 級であり、<InlineMath math="u_t = \kappa u_{xx}" /> を満たす。</p>
                <p>(2) <InlineMath math="|u(x, t)| \le \sup|f|" /> である。</p>
                <p>(3) <InlineMath math="f" /> が点 <InlineMath math="x" /> で連続ならば、<InlineMath math="t \to +0" /> で <InlineMath math="u(x, t) \to f(x)" /> である。<InlineMath math="f" /> が一様連続ならば、この収束は <InlineMath math="x" /> について一様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K(x, t) = G_{\kappa t}(x) = (4\pi\kappa t)^{-1/2}e^{-x^2/(4\kappa t)}" /> とおく。対数微分により</p>
                <BlockMath math="\begin{aligned} \frac{K_t}{K} &= -\frac{1}{2t} + \frac{x^2}{4\kappa t^2} \\ \frac{K_{xx}}{K} &= \frac{x^2}{4\kappa^2t^2} - \frac{1}{2\kappa t} \end{aligned}" />
                <p>なので <InlineMath math="K_t = \kappa K_{xx}" /> である。<InlineMath math="K" /> の任意の偏導関数は、<InlineMath math="x" /> と <InlineMath math="t^{-1/2}" /> の多項式と <InlineMath math="K" /> の積である。<InlineMath math="|x| \le A" />、<InlineMath math="t_1 \le t \le t_2" />（<InlineMath math="t_1 > 0" />）では、<InlineMath math="|y| \ge 2A" /> のとき <InlineMath math="|x - y| \ge |y|/2" /> なので、<InlineMath math="K(x - y, t)" /> の各偏導関数は <InlineMath math="C(1 + |y|)^me^{-y^2/(16\kappa t_2)}" /> で抑えられる。これに <InlineMath math="\sup|f|" /> を掛けたものは <InlineMath math="y" /> について可積分なので、優収束定理により積分記号下で何回でも微分できる（測度論）。よって <InlineMath math="u" /> は <InlineMath math="C^\infty" /> 級であり</p>
                <BlockMath math="u_t - \kappa u_{xx} = \int(K_t - \kappa K_{xx})(x - y, t)f(y)\,dy = 0" />
                <p>である。</p>
                <p>(2) <InlineMath math="K > 0" />、<InlineMath math="\int K(x, t)\,dx = 1" /> から <InlineMath math="|u| \le \int K(x - y, t)|f(y)|\,dy \le \sup|f|" /> である。</p>
                <p>(3) <InlineMath math="\varepsilon = \sqrt{\kappa t}" /> とおくと <InlineMath math="G_{\kappa t}(x) = \varepsilon^{-1}G_1(x/\varepsilon)" /> であり、<InlineMath math="G_1 \in L^1" />、<InlineMath math="\int G_1 = 1" /> である。よって近似単位元の性質（Proposition 3.3-2 (2)）から主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス関数の初期値では、フーリエ変換で解が閉じた形に求まります。
            </p>

            <ContentBox type="example" title="Example 8.1-2 (ガウス型の初期値)">
                <p><InlineMath math="f(x) = e^{-x^2}" /> とする。<InlineMath math="\hat{f}(\xi) = \sqrt{\pi}e^{-\xi^2/4}" /> なので</p>
                <BlockMath math="\hat{u}(\xi, t) = \sqrt{\pi}\,e^{-(1 + 4\kappa t)\xi^2/4}" />
                <p>である。<InlineMath math="a = 1/(1 + 4\kappa t)" /> とおくと、これは <InlineMath math="\frac{1}{\sqrt{1 + 4\kappa t}}\sqrt{\pi/a}\,e^{-\xi^2/(4a)}" /> であり、<InlineMath math="\mathcal{F}[e^{-ax^2}] = \sqrt{\pi/a}\,e^{-\xi^2/(4a)}" /> から</p>
                <BlockMath math="u(x, t) = \frac{1}{\sqrt{1 + 4\kappa t}}\exp\Big(-\frac{x^2}{1 + 4\kappa t}\Big)" />
                <p>を得る。<InlineMath math="s = 1 + 4\kappa t" /> とおいて <InlineMath math="E = e^{-x^2/s}" /> と書くと</p>
                <BlockMath math="\begin{aligned} u_t &= 4\kappa s^{-1/2}E\Big(\frac{x^2}{s^2} - \frac{1}{2s}\Big) \\ u_{xx} &= s^{-1/2}E\Big(\frac{4x^2}{s^2} - \frac{2}{s}\Big) \end{aligned}" />
                <p>なので <InlineMath math="u_t = \kappa u_{xx}" /> であり、<InlineMath math="u(x, 0) = e^{-x^2}" /> である。最大値 <InlineMath math="(1 + 4\kappa t)^{-1/2}" /> は減少し、幅は <InlineMath math="\sqrt{1 + 4\kappa t}" /> に比例して広がる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                解の公式から、熱方程式に特有の2つの性質が読み取れます。
            </p>

            <ContentBox type="remark" title="熱核の意味：平滑化と無限伝播速度">
                <p>フーリエ変換の側では <InlineMath math="\hat{u} = e^{-\kappa t\xi^2}\hat{f}" /> なので、周波数 <InlineMath math="\xi" /> の成分は <InlineMath math="e^{-\kappa\xi^2t}" /> 倍に減衰し、高周波成分ほど急速に消えます。そのため、初期値が不連続でも <InlineMath math="t > 0" /> では解は <InlineMath math="C^\infty" /> 級になります（平滑化効果）。また、<InlineMath math="f \ge 0" /> で <InlineMath math="f" /> が 0 でない集合の測度が正ならば、熱核は至るところ正なので <InlineMath math="t > 0" /> で <InlineMath math="u(x, t) > 0" /> がすべての <InlineMath math="x" /> で成り立ちます。熱の影響は、どれほど遠くにも瞬時に及ぶことになります（無限伝播速度）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">質量保存と具体的な初期値</h2>

            <p className="leading-relaxed">
                熱は棒の中で広がるだけで、全体の量は変わりません。一方で、広がるにつれて最高温度は下がっていきます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (質量保存と減衰)">
                <p><InlineMath math="f" /> を有界かつ可積分な関数とし、<InlineMath math="u = G_{\kappa t} * f" /> とする。<InlineMath math="t > 0" /> で次が成り立つ。</p>
                <BlockMath math="\int_{\mathbb{R}}u(x, t)\,dx = \int_{\mathbb{R}}f(x)\,dx" />
                <BlockMath math="\sup_x|u(x, t)| \le \frac{\|f\|_1}{\sqrt{4\pi\kappa t}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\int\!\!\int G_{\kappa t}(x - y)|f(y)|\,dy\,dx = \|f\|_1 < \infty" /> なので、フビニの定理（測度論）により積分の順序を交換でき</p>
                <BlockMath math="\int u\,dx = \int f(y)\Big(\int G_{\kappa t}(x - y)\,dx\Big)dy = \int f" />
                <p>である。また <InlineMath math="G_{\kappa t}" /> の最大値は <InlineMath math="(4\pi\kappa t)^{-1/2}" /> なので、<InlineMath math="|u(x, t)| \le (4\pi\kappa t)^{-1/2}\int|f|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                不連続な初期値の例で、解の値と減衰の評価を比べます。誤差関数を <InlineMath math="\displaystyle \mathrm{erf}(z) = \frac{2}{\sqrt{\pi}}\int_0^ze^{-s^2}ds" /> とします。
            </p>

            <ContentBox type="example" title="Example 8.1-3 (矩形の初期値)">
                <p><InlineMath math="f = \mathbf{1}_{[-1,1]}" /> とし、<InlineMath math="c = 2\sqrt{\kappa t}" /> とおく。<InlineMath math="s = (y - x)/c" /> と置換すると</p>
                <BlockMath math="\begin{aligned} u(x, t) &= \frac{1}{\sqrt{\pi}}\int_{(-1-x)/c}^{(1-x)/c}e^{-s^2}ds \\ &= \frac{1}{2}\Big(\mathrm{erf}\frac{1 - x}{c} + \mathrm{erf}\frac{1 + x}{c}\Big) \end{aligned}" />
                <p>である。中心温度は <InlineMath math="u(0, t) = \mathrm{erf}(1/(2\sqrt{\kappa t}))" /> であり、Proposition 8.1-1 の評価 <InlineMath math="2/\sqrt{4\pi\kappa t}" /> と比べると次のようになる。</p>
                <BlockMath math="\begin{array}{c|c|c} \kappa t & u(0, t) & \text{評価} \\ \hline 0.01 & 1.0000 & 5.642 \\ 0.1 & 0.9747 & 1.784 \\ 1 & 0.5205 & 0.5642 \end{array}" />
                <p>時間が短いうちは評価は意味を持たないが（<InlineMath math="|u| \le 1" /> の方が強い）、<InlineMath math="\kappa t" /> が大きくなると、<InlineMath math="\mathrm{erf}(z) \approx 2z/\sqrt{\pi}" />（<InlineMath math="z" /> が小さいとき）から <InlineMath math="u(0, t) \approx 1/\sqrt{\pi\kappa t}" /> となり、評価と一致していく。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<>矩形の初期値 <InlineMath math="\mathbf{1}_{[-1,1]}" /> に対する熱方程式の解（<InlineMath math="\kappa=1" />）。<InlineMath math="t=0.05,0.5,2" /> で、中心の温度 <InlineMath math="u(0,t)=\mathrm{erf}(1/(2\sqrt{t}))" /> が下がる。</>}>
                <Fig8_1_1 />
            </Figure>

            <p className="leading-relaxed">点源の場合を調べます。</p>

            <ContentBox type="example" title="Example 8.1-4 (点源)">
                <p>初期値をデルタ関数 <InlineMath math="\delta" />（原点に置いた単位量の熱）とすると、Example 8.1-1 の導出で <InlineMath math="\hat{f} = 1" /> なので、解は熱核そのもの <InlineMath math="u(x, t) = G_{\kappa t}(x)" /> である。実際、<InlineMath math="G_{\kappa t}" /> は熱方程式を満たし（Theorem 8.1-1 の証明）、<InlineMath math="\int G_{\kappa t} = 1" /> で、<InlineMath math="t \to +0" /> で <InlineMath math="\delta" /> に収束する（§4.2）。<InlineMath math="t > 0" /> ではすべての点で <InlineMath math="G_{\kappa t}(x) > 0" /> であり、例えば <InlineMath math="\kappa t = 0.01" /> でも <InlineMath math="x = 1" /> での値は <InlineMath math="(0.04\pi)^{-1/2}e^{-25} \approx 3.9 \times 10^{-11}" /> と、小さいが正である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>熱方程式を空間方向にフーリエ変換すると <InlineMath math="\hat{u}_t = -\kappa\xi^2\hat{u}" /> となり、解は熱核との畳み込み <InlineMath math="u = G_{\kappa t} * f" /> である。</li>
                    <li>有界可測な初期値に対して <InlineMath math="u" /> は <InlineMath math="C^\infty" /> 級の解で、<InlineMath math="|u| \le \sup|f|" /> を満たし、連続点で初期値に収束する。</li>
                    <li>全熱量は保存され、最大値は <InlineMath math="(4\pi\kappa t)^{-1/2}\|f\|_1" /> 以下に減衰する。</li>
                    <li>高周波成分の急速な減衰による平滑化効果と、無限伝播速度が熱方程式の特徴である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
