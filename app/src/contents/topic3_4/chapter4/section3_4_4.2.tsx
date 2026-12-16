import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function DistributionsSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                定数関数 <InlineMath math="1" /> や <InlineMath math="\cos x" /> は可積分でないので、第3章の意味ではフーリエ変換を持ちません。しかし工学では「定数の変換はデルタ関数」「余弦波の変換は2本の線スペクトル」と言われます。この節では、関数を「試験関数に作用させたときの値」で捉え直すことで、これらの主張に厳密な意味を与えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">緩増加超関数とデルタ関数</h2>

            <p className="leading-relaxed">
                関数 <InlineMath math="f" /> は、シュワルツ空間の関数 <InlineMath math="\phi" />（試験関数）に対する積分 <InlineMath math="\int f\phi" /> の値によって決まります。そこで、試験関数に数を対応させる線形な規則そのものを一般化された関数と考えます。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.2-1 (緩増加超関数 <InlineMath math="\mathcal{S}'" />)</span>}>
                <p>線形写像 <InlineMath math="T: \mathcal{S} \to \mathbb{C}" /> で、ある定数 <InlineMath math="C > 0" /> と整数 <InlineMath math="N \ge 0" /> について、すべての <InlineMath math="\phi \in \mathcal{S}" /> で</p>
                <BlockMath math="|T(\phi)| \le C\sum_{k,m\le N}\|\phi\|_{k,m}" />
                <p>を満たすものを<b>緩増加超関数（tempered distribution）</b>といい、その全体を <InlineMath math="\mathcal{S}'" /> と書く。<InlineMath math="T_j, T \in \mathcal{S}'" /> について、すべての <InlineMath math="\phi \in \mathcal{S}" /> で <InlineMath math="T_j(\phi) \to T(\phi)" /> となるとき、<InlineMath math="T_j" /> は <InlineMath math="\mathcal{S}'" /> の意味で <InlineMath math="T" /> に<b>収束する</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (関数が定める超関数)">
                <p>(1) 可測関数 <InlineMath math="f" /> がある <InlineMath math="C, N" /> について <InlineMath math="|f(x)| \le C(1 + |x|)^N" /> を満たすとする（多項式程度の増大）。<InlineMath math="T_f(\phi) = \int f\phi\,dx" /> とおくと、<InlineMath math="\int dx/(1 + x^2) = \pi" /> を使うと（Proposition 4.1-1 (2) と同じ評価）</p>
                <BlockMath math="|T_f(\phi)| \le C\pi\sup_x(1 + x^2)(1 + |x|)^N|\phi(x)|" />
                <p>であり、右辺は <InlineMath math="(1 + x^2)(1 + |x|)^N \le 2^{N+1}(1 + |x|^{N+2})" /> から有限個のセミノルムで抑えられる。よって <InlineMath math="T_f \in \mathcal{S}'" /> である。<InlineMath math="f \in L^1" /> ならば <InlineMath math="|T_f(\phi)| \le \|f\|_1\|\phi\|_{0,0}" /> なので、やはり <InlineMath math="T_f \in \mathcal{S}'" /> である。以後 <InlineMath math="T_f" /> を単に <InlineMath math="f" /> と書く。</p>
                <p>(2) <InlineMath math="e^x" /> は <InlineMath math="\mathcal{S}'" /> の元を定めない。実際、<InlineMath math="\phi(x) = e^{-\sqrt{1 + x^2}}" /> は <InlineMath math="\mathcal{S}" /> に属するが（導関数はすべて <InlineMath math="e^{-\sqrt{1 + x^2}}" /> と多項式程度の関数の積で、指数的に減衰する）、<InlineMath math="x \to \infty" /> で <InlineMath math="x - \sqrt{1 + x^2} \to 0" /> なので <InlineMath math="e^x\phi(x) \to 1" /> となり、<InlineMath math="\int e^x\phi\,dx" /> は発散する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                関数から来ない超関数の最も重要な例が、1点での値を取り出すデルタ関数です。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (ディラックのデルタ関数)">
                <p><InlineMath math="\delta(\phi) = \phi(0)" /> で定まる写像 <InlineMath math="\delta" /> を<b>ディラックのデルタ関数（Dirac delta）</b>という。<InlineMath math="|\delta(\phi)| \le \|\phi\|_{0,0}" /> なので <InlineMath math="\delta \in \mathcal{S}'" /> である。<InlineMath math="a \in \mathbb{R}" /> に対して <InlineMath math="\delta_a(\phi) = \phi(a)" /> とおき、<InlineMath math="a" /> に置かれたデルタ関数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (近似単位元のデルタ関数への収束)">
                <p>ポアソン核 <InlineMath math="P_\varepsilon(x) = \frac{\varepsilon}{\pi(x^2 + \varepsilon^2)}" /> は偶関数なので <InlineMath math="P_\varepsilon(\phi) = \int P_\varepsilon(y)\phi(-y)\,dy = (P_\varepsilon * \phi)(0)" /> である。<InlineMath math="\phi" /> は有界連続なので、Proposition 3.3-2 (2) より <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="P_\varepsilon(\phi) \to \phi(0) = \delta(\phi)" /> となる。すなわち <InlineMath math="P_\varepsilon \to \delta" />（<InlineMath math="\mathcal{S}'" /> の意味）である。熱核 <InlineMath math="G_t(x) = (4\pi t)^{-1/2}e^{-x^2/(4t)}" /> も、<InlineMath math="t \to 0" /> で同様に <InlineMath math="\delta" /> に収束する。どちらも関数としての各点の極限は <InlineMath math="x \neq 0" /> で 0、<InlineMath math="x = 0" /> で <InlineMath math="\infty" /> であり、関数の範囲では意味を持たない。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>ポアソン核 <InlineMath math="\displaystyle P_{\varepsilon}(x)=\frac{\varepsilon}{\pi(x^2+\varepsilon^2)}" /> は、<InlineMath math="\varepsilon\to0" /> でデルタ関数に集中する。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">
                超関数の微分は、部分積分の公式 <InlineMath math="\int f'\phi = -\int f\phi'" /> を定義として採用します。これにより、跳びのある関数も微分できるようになります。
            </p>

            <ContentBox type="definition" title="Definition 4.2-3 (超関数の微分と多項式倍)">
                <p><InlineMath math="T \in \mathcal{S}'" /> と多項式 <InlineMath math="P" /> に対して</p>
                <BlockMath math="T'(\phi) = -T(\phi'), \qquad (PT)(\phi) = T(P\phi)" />
                <p>と定める。<InlineMath math="\|\phi'\|_{k,m} = \|\phi\|_{k,m+1}" /> であり、<InlineMath math="P\phi" /> のセミノルムも <InlineMath math="\phi" /> の有限個のセミノルムで抑えられるので（Proposition 4.1-1 の証明）、<InlineMath math="T'" />、<InlineMath math="PT" /> は再び <InlineMath math="\mathcal{S}'" /> に属する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (跳びのある関数の微分)">
                <p>(1) ヘヴィサイド関数 <InlineMath math="H = \mathbf{1}_{[0,\infty)}" /> について <InlineMath math="\displaystyle H'(\phi) = -\int_0^\infty\phi'\,dx = \phi(0)" /> なので <InlineMath math="H' = \delta" /> である。</p>
                <p>(2) <InlineMath math="|x|" /> について、各半直線で部分積分すると（境界項は <InlineMath math="x\phi(x) \to 0" /> と原点での値 0 により消える）</p>
                <BlockMath math="-\int|x|\phi'\,dx = \int_0^\infty\phi\,dx - \int_{-\infty}^0\phi\,dx" />
                <p>なので <InlineMath math="|x|' = \mathrm{sgn}\,x" /> である。</p>
                <p>(3) <InlineMath math="\mathrm{sgn}\,x" /> について <InlineMath math="\displaystyle -\int_0^\infty\phi' + \int_{-\infty}^0\phi' = \phi(0) + \phi(0)" /> なので <InlineMath math="(\mathrm{sgn}\,x)' = 2\delta" /> である。原点での跳びの大きさ 2 が、デルタ関数の係数として現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                滑らかな関数に対しては、超関数としての微分は通常の微分と一致します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (通常の微分との整合性)">
                <p><InlineMath math="f" /> を <InlineMath math="C^1" /> 級関数とし、ある <InlineMath math="C, N" /> について <InlineMath math="|f(x)| + |f'(x)| \le C(1 + |x|)^N" /> とする。このとき、超関数としての微分 <InlineMath math="(T_f)'" /> は <InlineMath math="T_{f'}" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\phi \in \mathcal{S}" />、<InlineMath math="R > 0" /> とする。有限区間での部分積分により</p>
                <BlockMath math="\begin{aligned} \int_{-R}^{R}f'\phi\,dx &= f(R)\phi(R) - f(-R)\phi(-R) \\ &\quad - \int_{-R}^{R}f\phi'\,dx \end{aligned}" />
                <p>である。<InlineMath math="|f(\pm R)\phi(\pm R)| \le C(1 + R)^N|\phi(\pm R)| \to 0" />（<InlineMath math="\phi" /> は急減少）であり、<InlineMath math="f'\phi" /> と <InlineMath math="f\phi'" /> は Example 4.2-1 と同様に可積分である。<InlineMath math="R \to \infty" /> とすると <InlineMath math="\int f'\phi = -\int f\phi'" />、すなわち <InlineMath math="T_{f'}(\phi) = (T_f)'(\phi)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                多項式のような増大する関数でも、部分積分の境界項が消えることを直接確かめてみます。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-4 (<InlineMath math="x^2" /> の超関数としての微分)</span>}>
                <p><InlineMath math="f(x) = x^2" /> とする。部分積分で</p>
                <BlockMath math="-\int_{-R}^{R}x^2\phi'\,dx = -\big[x^2\phi\big]_{-R}^{R} + \int_{-R}^{R}2x\phi\,dx" />
                <p>であり、境界項は <InlineMath math="R \to \infty" /> で 0 に収束する。よって <InlineMath math="(x^2)' = 2x" /> が超関数としても成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超関数のフーリエ変換</h2>

            <p className="leading-relaxed">
                乗法公式 <InlineMath math="\int\hat{f}\phi = \int f\hat{\phi}" />（Lemma 3.2-1）を定義として採用すると、超関数のフーリエ変換が定まります。
            </p>

            <ContentBox type="definition" title="Definition 4.2-4 (超関数のフーリエ変換)">
                <p><InlineMath math="T \in \mathcal{S}'" /> に対して、<InlineMath math="\hat{T}(\phi) = T(\hat{\phi})" />（<InlineMath math="\phi \in \mathcal{S}" />）と定め、<InlineMath math="\hat{T}" />（または <InlineMath math="\mathcal{F}T" />）を <InlineMath math="T" /> の<b>フーリエ変換</b>という。Theorem 4.1-1 の証明の評価から、<InlineMath math="\hat{\phi}" /> のセミノルムは <InlineMath math="\phi" /> の有限個のセミノルムで抑えられるので、<InlineMath math="\hat{T} \in \mathcal{S}'" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-5 (デルタ関数と定数の変換)">
                <p>(1) <InlineMath math="\hat{\delta}(\phi) = \hat{\phi}(0) = \int\phi\,dx" /> なので、<InlineMath math="\hat{\delta} = 1" />（定数関数 1 が定める超関数）である。</p>
                <p>(2) 反転公式（<InlineMath math="x = 0" />）より <InlineMath math="\hat{1}(\phi) = \int\hat{\phi}(\xi)\,d\xi = 2\pi\phi(0)" /> なので、<InlineMath math="\hat{1} = 2\pi\delta" /> である。</p>
                <p>1点に集中した <InlineMath math="\delta" /> はすべての周波数を均等に含み、どこにも減衰しない定数は周波数 0 だけに集中する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この定義は可積分関数に対する従来の変換を拡張しており、演算規則もそのまま引き継がれます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (超関数のフーリエ変換の性質)">
                <p>(1) <InlineMath math="f \in L^1(\mathbb{R})" /> ならば、超関数 <InlineMath math="f" /> の変換は関数 <InlineMath math="\hat{f}" /> が定める超関数に一致する。</p>
                <p>(2) <InlineMath math="\mathcal{F}: \mathcal{S}' \to \mathcal{S}'" /> は全単射である。</p>
                <p>(3) <InlineMath math="T \in \mathcal{S}'" /> について、<InlineMath math="\widehat{T'} = i\xi\hat{T}" />、<InlineMath math="\widehat{xT} = i(\hat{T})'" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 乗法公式（Lemma 3.2-1）より <InlineMath math="\hat{T}_f(\phi) = \int f\hat{\phi} = \int\hat{f}\phi = T_{\hat{f}}(\phi)" /> である。</p>
                <p>(2) <InlineMath math="(GT)(\phi) = T(\mathcal{F}^{-1}\phi)" /> と定めると、Theorem 4.1-1 より <InlineMath math="GT \in \mathcal{S}'" /> である。<InlineMath math="(G\hat{T})(\phi) = T(\mathcal{F}\mathcal{F}^{-1}\phi) = T(\phi)" />、<InlineMath math="\widehat{GT}(\phi) = T(\mathcal{F}^{-1}\mathcal{F}\phi) = T(\phi)" /> なので、<InlineMath math="G" /> は <InlineMath math="\mathcal{F}" /> の逆写像である。</p>
                <p>(3) Proposition 3.1-2 (2) より <InlineMath math="(\hat{\phi})' = \mathcal{F}[-ix\phi]" /> なので</p>
                <BlockMath math="\widehat{T'}(\phi) = -T\big((\hat{\phi})'\big) = T\big(\mathcal{F}[ix\phi]\big) = \hat{T}(i\xi\phi)" />
                <p>であり、<InlineMath math="\widehat{T'} = i\xi\hat{T}" /> である（試験関数の変数を <InlineMath math="\xi" /> と書いた）。また Proposition 3.1-2 (1) より <InlineMath math="x\hat{\phi}(x) = -i\widehat{\phi'}(x)" /> なので</p>
                <BlockMath math="\widehat{xT}(\phi) = T(x\hat{\phi}) = -i\hat{T}(\phi') = i(\hat{T})'(\phi)" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                これらの規則を使うと、デルタ関数の微分や三角関数の変換が計算できます。
            </p>

            <ContentBox type="example" title="Example 4.2-6 (デルタ関数の微分と三角関数の変換)">
                <p>(1) Proposition 4.2-2 (3) と Example 4.2-5 より <InlineMath math="\widehat{\delta'} = i\xi\hat{\delta} = i\xi" /> である。直接にも <InlineMath math="\widehat{\delta'}(\phi) = -(\hat{\phi})'(0) = \int ix\phi(x)\,dx" /> と確かめられる。</p>
                <p>(2) <InlineMath math="a \in \mathbb{R}" /> とする。反転公式より</p>
                <BlockMath math="\widehat{e^{iax}}(\phi) = \int e^{iax}\hat{\phi}(x)\,dx = 2\pi\phi(a)" />
                <p>なので <InlineMath math="\widehat{e^{iax}} = 2\pi\delta_a" /> である。</p>
                <p>(3) <InlineMath math="\cos ax = (e^{iax} + e^{-iax})/2" /> なので <InlineMath math="\widehat{\cos ax} = \pi(\delta_a + \delta_{-a})" /> である。周波数 <InlineMath math="\pm a" /> の2本の線スペクトルになる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、超関数を導入した意義をまとめます。
            </p>

            <ContentBox type="remark" title="超関数の意義">
                <p>超関数を使うと、定数関数、多項式、三角関数のように可積分でない関数にもフーリエ変換が定まり、変換は <InlineMath math="\mathcal{S}'" /> 上の全単射になります。工学で使われるインパルス（<InlineMath math="\delta" />）、インパルス応答、周期信号の線スペクトルは、すべてこの枠組みで厳密に扱えます。たとえば線形フィルタ <InlineMath math="u = h * f" /> に <InlineMath math="f = \delta" /> を入力すると出力は <InlineMath math="h" /> 自身になり、これがインパルス応答と呼ばれる理由です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「緩増加超関数とデルタ関数」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「多次元フーリエ変換」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>緩増加超関数は、<InlineMath math="\mathcal{S}" /> 上の線形汎関数で有限個のセミノルムで抑えられるものであり、多項式程度に増大する関数や <InlineMath math="L^1" /> 関数を含む。</li>
                    <li>デルタ関数 <InlineMath math="\delta(\phi) = \phi(0)" /> は関数ではないが、ポアソン核や熱核の極限として現れる。</li>
                    <li>微分は <InlineMath math="T'(\phi) = -T(\phi')" /> で定義され、<InlineMath math="H' = \delta" />、<InlineMath math="(\mathrm{sgn}\,x)' = 2\delta" /> となる。滑らかな関数では通常の微分と一致する。</li>
                    <li>フーリエ変換は <InlineMath math="\hat{T}(\phi) = T(\hat{\phi})" /> で定義され、<InlineMath math="\hat{\delta} = 1" />、<InlineMath math="\hat{1} = 2\pi\delta" />、<InlineMath math="\widehat{\cos ax} = \pi(\delta_a + \delta_{-a})" /> となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
