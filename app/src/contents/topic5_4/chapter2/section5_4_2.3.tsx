import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigWeylSphere } from '../figures/Figures';

export default function HeatKernelWeyl() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">熱は、温度の高いところから低いところへ流れ、時間がたつと一様になります。この現象を表す熱方程式 <InlineMath math="\partial_tu = \Delta u" /> の解は、初期の温度分布 <InlineMath math="f" /> に、「点 <InlineMath math="y" /> の熱が、時間 <InlineMath math="t" /> のあいだに、点 <InlineMath math="x" /> へ届く量」<InlineMath math="p_t(x,y)" /> を掛けて、積分したものです。この <InlineMath math="p_t(x,y)" /> を熱核といいます。前の節で、ラプラス＝ベルトラミ作用素の固有関数が完全系をなすことを示したので、熱核は、固有値と固有関数から、級数として書き下せます。</p>

            <p className="leading-relaxed">この節では、まず、熱核が級数として収束して滑らかになること、非負で全質量が <InlineMath math="1" /> であることを示します。次に、時間が小さいときの熱核の挙動（ミナクシサンダラム＝プレイジェルの展開）を述べ、対角線上の値 <InlineMath math="p_t(x,x)" /> の第 1 項が体積を、第 2 項がスカラー曲率を与えることを見ます。最後に、固有値の個数を数える関数 <InlineMath math="N(\lambda)" /> の漸近挙動（ワイルの法則）を、熱トレースとタウバー型の補題から導きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">熱核</h2>

            <p className="leading-relaxed">熱核は、固有関数展開を使って、次のように定義します。熱作用素 <InlineMath math="e^{t\Delta}" /> は、固有関数の係数に <InlineMath math="e^{-t\lambda_j}" /> を掛ける作用素で、<InlineMath math="t > 0" /> で、固有値の大きい成分ほど、速く減衰します。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (熱作用素と熱核)">
                <p><InlineMath math="f \in L^2(M)" /> の固有関数展開を <InlineMath math="f = \sum c_j\varphi_j" /> とする。<InlineMath math="t > 0" /> に対し、<b>熱作用素（heat operator）</b>を、次で定める。</p>
                <BlockMath math="e^{t\Delta}f = \sum_{j=0}^\infty e^{-t\lambda_j}c_j\varphi_j" />
                <p>また、次で定まる <InlineMath math="p_t(x, y)" /> を<b>熱核（heat kernel）</b>という。</p>
                <BlockMath math="p_t(x, y) = \sum_{j=0}^\infty e^{-t\lambda_j}\varphi_j(x)\varphi_j(y)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (円周の熱核)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> では、正規化した固有関数は、<InlineMath math="e^{im\theta}/\sqrt{2\pi}" />（<InlineMath math="m \in \mathbb{Z}" />）で、固有値は <InlineMath math="m^2" /> である。熱核は、次になる。</p>
                <BlockMath math="p_t(\theta, \theta') = \frac{1}{2\pi}\sum_{m \in \mathbb{Z}}e^{-m^2t}e^{im(\theta - \theta')}" />
                <p>対角線上では、<InlineMath math="\displaystyle p_t(\theta, \theta) = \dfrac{1}{2\pi}\displaystyle\sum_me^{-m^2t}" /> である。<InlineMath math="t = 0.1" /> では、<InlineMath math="\displaystyle\sum_me^{-0.1m^2} = 5.6050" /> で、<InlineMath math="\sqrt{\pi/0.1} = 5.6050" /> と一致する（ポアソンの和公式による。小さい <InlineMath math="t" /> では <InlineMath math="\sqrt{\pi/t}" /> が、誤差は <InlineMath math="e^{-\pi^2/t}" /> 程度である）。したがって、<InlineMath math="p_{0.1}(\theta, \theta) = \dfrac{1}{2\pi}\sqrt{\dfrac{\pi}{0.1}} = \dfrac{1}{\sqrt{4\pi \cdot 0.1}}" /> となり、実数直線の熱核の対角線上の値 <InlineMath math="(4\pi t)^{-1/2}" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">級数の収束は、固有関数の上界（Proposition 2.2-3）から、<InlineMath math="t > 0" /> のとき、急速に減衰する指数 <InlineMath math="e^{-t\lambda_j}" /> が勝つことで保証されます。そのためには、固有値が <InlineMath math="\lambda_j \to \infty" /> のとき、<InlineMath math="j" /> の多項式の速さ以上に大きくなることを使いたいのですが、ここでは、ワイルの法則（後述）を使わずに、熱作用素の <InlineMath math="L^2" /> から <InlineMath math="C^0" /> への有界性から直接導きます。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (楕円型評価)">
                <p>整数 <InlineMath math="s \ge 1" /> に対し、定数 <InlineMath math="C_s" /> が存在して、<InlineMath math="u \in C^\infty(M)" /> について、次が成り立つ。</p>
                <BlockMath math="\|u\|_{H^{2s}} \le C_s\|(1 - \Delta)^su\|_{L^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s = 1" /> のとき: 1 の分割と座標近傍で、Proposition 2.2-3 の証明と同様に、5-2 偏微分方程式 の Theorem 2.3-1 を適用すると、<InlineMath math="\|u\|_{H^2} \le C(\|\Delta u\|_{L^2} + \|u\|_{H^1})" /> である。グリーンの公式により、<InlineMath math="\|\nabla u\|^2 = -(\Delta u, u) \le \|\Delta u\|\|u\|" /> で、<InlineMath math="\|u\|_{H^1}^2 \le \|u\|^2 + \|\Delta u\|\|u\| \le \tfrac32\|u\|^2 + \tfrac12\|\Delta u\|^2" /> である。さらに、<InlineMath math="\|(1 - \Delta)u\|^2 = \|u\|^2 + 2\|\nabla u\|^2 + \|\Delta u\|^2 \ge \|u\|^2 + \|\Delta u\|^2" /> なので、<InlineMath math="\|u\|_{H^2} \le C\|(1 - \Delta)u\|" /> である。<InlineMath math="s \ge 2" /> では、<InlineMath math="\|u\|_{H^{2s}} \le C(\|\Delta u\|_{H^{2s-2}} + \|u\|_{L^2}) \le C'\|(1 - \Delta)u\|_{H^{2s-2}}" /> に、<InlineMath math="s - 1" /> のときを <InlineMath math="(1 - \Delta)u" /> に適用して、帰納的に示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題から、熱作用素の滑らかさの評価が出ます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (熱核の性質)">
                <p>連結な閉リーマン多様体 <InlineMath math="(M, g)" /> について、次が成り立つ。</p>
                <p>(1) 級数 <InlineMath math="p_t(x, y)" /> は、<InlineMath math="(0, \infty) \times M \times M" /> 上で、すべての導関数とともに絶対かつ一様（<InlineMath math="t" /> は閉区間上で）に収束し、<InlineMath math="p_t(x, y) = p_t(y, x)" /> は滑らかである。</p>
                <p>(2) <InlineMath math="(\partial_t - \Delta_x)p_t(x, y) = 0" /> で、<InlineMath math="f \in L^2" /> に対し、<InlineMath math="\displaystyle u(t, x) = \displaystyle\int_Mp_t(x, y)f(y)\,dy = e^{t\Delta}f" /> は熱方程式 <InlineMath math="\partial_tu = \Delta u" /> を満たし、<InlineMath math="t \to 0^+" /> で <InlineMath math="L^2" /> の意味で <InlineMath math="f" /> に収束する。</p>
                <p>(3) <InlineMath math="\displaystyle p_{t+s}(x, y) = \displaystyle\int_Mp_t(x, z)p_s(z, y)\,dz" />（半群性）。</p>
                <p>(4) <InlineMath math="p_t(x, y) \ge 0" /> で、<InlineMath math="\displaystyle\int_Mp_t(x, y)\,dy = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f \in L^2" /> とする。Lemma 2.3-1 と、ソボレフの埋め込み定理（<InlineMath math="2s > n/2" /> の整数 <InlineMath math="s" /> をとる）により、次が成り立つ。</p>
                <BlockMath math="\|e^{t\Delta}f\|_{C^0}^2 \le C\sum_j(1 + \lambda_j)^{2s}e^{-2t\lambda_j}c_j^2 \le K_t^2\|f\|_{L^2}^2" />
                <p>ここで、<InlineMath math="\displaystyle K_t = C^{1/2}\sup_{\lambda \ge 0}(1 + \lambda)^se^{-t\lambda} < \infty" /> である。同様に、<InlineMath math="e^{t\Delta}" /> は、<InlineMath math="L^2" /> から <InlineMath math="C^m" />（任意の <InlineMath math="m" />）への有界作用素で、ノルムが <InlineMath math="t" /> について局所的に有界である。固定した <InlineMath math="x" /> で、<InlineMath math="f \mapsto (e^{t\Delta}f)(x)" /> は、<InlineMath math="L^2" /> 上の有界な線形汎関数で、そのノルムは <InlineMath math="K_t" /> 以下である。この汎関数を表す <InlineMath math="L^2" /> の元は、固有関数展開で、<InlineMath math="\displaystyle p_t(x, \cdot) = \sum_je^{-t\lambda_j}\varphi_j(x)\varphi_j" /> と書け、<InlineMath math="\displaystyle \sum_je^{-2t\lambda_j}\varphi_j(x)^2 \le K_t^2" /> である。<InlineMath math="x" /> について積分すると、<InlineMath math="\displaystyle\sum_je^{-2t\lambda_j} \le \mathrm{vol}(M)K_t^2 < \infty" /> である。コーシー＝シュワルツの不等式により、<InlineMath math="\displaystyle \sum_je^{-t\lambda_j}|\varphi_j(x)\varphi_j(y)|" /> は <InlineMath math="\displaystyle \sum_je^{-t\lambda_j}\varphi_j(x)^2" /> と <InlineMath math="\displaystyle \sum_je^{-t\lambda_j}\varphi_j(y)^2" /> の相乗平均以下で、これは <InlineMath math="K_{t/2}^2" /> 以下である。<InlineMath math="m" /> 階の導関数についても、同様に一様に評価できて、級数は <InlineMath math="C^\infty" /> の位相で収束する。対称性 <InlineMath math="p_t(x, y) = p_t(y, x)" /> は、定義から明らかである。</p>
                <p>(2) 各項が熱方程式を満たし、(1) の収束により項別に微分できる。<InlineMath math="t \to 0^+" /> では、<InlineMath math="\|e^{t\Delta}f - f\|^2 = \sum(1 - e^{-t\lambda_j})^2c_j^2 \to 0" />（優収束定理）である。</p>
                <p>(3) <InlineMath math="\varphi_j" /> の直交性から、<InlineMath math="\displaystyle\int_Mp_t(x, z)p_s(z, y)\,dz = \sum_je^{-(t+s)\lambda_j}\varphi_j(x)\varphi_j(y)" /> である。</p>
                <p>(4) まず、<InlineMath math="f \ge 0" /> が滑らかなとき、<InlineMath math="u = e^{t\Delta}f \ge 0" /> を示す。<InlineMath math="u_- = \max(-u, 0) \in H^1" /> をとると、<InlineMath math="u_- = -u" /> が <InlineMath math="\{u < 0\}" /> 上で成り立つので、次の計算ができる。</p>
                <BlockMath math="\begin{aligned}\frac{1}{2}\frac{d}{dt}\int_Mu_-^2 &= -\int_Mu_-\,\partial_tu = -\int_Mu_-\,\Delta u \\ &= \int_M\langle\nabla u_-, \nabla u\rangle = -\int_M|\nabla u_-|^2 \le 0\end{aligned}" />
                <p><InlineMath math="u_-" /> は <InlineMath math="t = 0" /> で <InlineMath math="0" /> なので、<InlineMath math="u_- \equiv 0" /> である。したがって、<InlineMath math="f \ge 0" /> なら <InlineMath math="\displaystyle\int p_t(x, y)f(y)\,dy \ge 0" /> で、<InlineMath math="f" /> を任意の点の近くで押し上げると、連続な <InlineMath math="p_t(x, y) \ge 0" /> を得る。次に、<InlineMath math="f = 1" /> は、固有値 <InlineMath math="0" /> の固有関数 <InlineMath math="\varphi_0 = \mathrm{vol}(M)^{-1/2}" /> の定数倍なので、<InlineMath math="e^{t\Delta}1 = 1" /> である。したがって、<InlineMath math="\int p_t(x, y)\,dy = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、平坦トーラスの熱核を、円周の熱核の積として具体的に書いてみましょう。</p>

            <ContentBox type="example" title="Example 2.3-2 (平坦トーラスの熱核)">
                <p><InlineMath math="T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" /> の熱核は、円周の熱核の積になる。</p>
                <BlockMath math="p_t(x, y) = \frac{1}{4\pi^2}\sum_{m \in \mathbb{Z}^2}e^{-|m|^2t}e^{im\cdot(x - y)}" />
                <p>対角線上で、<InlineMath math="t = 0.05" /> とすると、<InlineMath math="\displaystyle\sum_{m \in \mathbb{Z}^2}e^{-0.05|m|^2} = 62.8319" /> で、これは <InlineMath math="4\pi^2/(4\pi \cdot 0.05) = 62.8319" /> に一致する（小数点以下 4 桁まで）。この値は、<InlineMath math="\mathbb{R}^2" /> の熱核の対角線上の値 <InlineMath math="(4\pi t)^{-1}" /> を、面積 <InlineMath math="4\pi^2" /> に掛けたものである。一般の <InlineMath math="m" /> では、ポアソンの和公式により、トーラスの熱核は、<InlineMath math="\mathbb{R}^2" /> の熱核を格子 <InlineMath math="2\pi\mathbb{Z}^2" /> で足し合わせたものになる。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、時間が小さいとき、熱核は、局所的には、ユークリッド空間の熱核とほとんど同じ形になります。この性質を、一般の多様体について、定量的に述べたものが、次の漸近展開です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">小さい時間での熱核の漸近展開</h2>

            <p className="leading-relaxed">熱方程式の基本解は、時間が小さいとき、多様体を局所的にユークリッド空間とみなした近似で、よく表されます。補正項には、曲率が現れます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (ミナクシサンダラム＝プレイジェルの展開)">
                <p>連結な閉リーマン多様体 <InlineMath math="(M, g)" /> の熱核の対角線上の値は、<InlineMath math="t \to 0^+" /> で、任意の整数 <InlineMath math="k \ge 0" /> に対し、次の漸近展開をもつ。</p>
                <BlockMath math="\begin{aligned}p_t(x, x) = (4\pi t)^{-n/2}\Bigl(&a_0(x) + a_1(x)t + \cdots \\ &+ a_k(x)t^k + O(t^{k+1})\Bigr)\end{aligned}" />
                <p>ここで、<InlineMath math="a_j(x)" /> は、<InlineMath math="x" /> における計量とその微分だけで決まる局所不変量で、<InlineMath math="a_0 = 1" />、<InlineMath math="a_1 = \dfrac{\mathrm{scal}(x)}{6}" /> である。<InlineMath math="O(t^{k+1})" /> は <InlineMath math="x" /> について一様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。ユークリッド空間の熱核 <InlineMath math="E_t(x, y) = (4\pi t)^{-n/2}e^{-|x-y|^2/4t}" /> を、リーマン計量の測地距離 <InlineMath math="d(x, y)" /> を使って <InlineMath math="E_t(x, y) = (4\pi t)^{-n/2}e^{-d(x, y)^2/4t}" /> のように、局所的に修正した近似解（パラメトリクス）<InlineMath math="\displaystyle H_t = (4\pi t)^{-n/2}e^{-d^2/4t}\sum_{j \le k}t^ju_j(x, y)" /> を作る。熱方程式 <InlineMath math="(\partial_t - \Delta)H_t = 0" /> を満たすように係数 <InlineMath math="u_j" /> を、輸送方程式（<InlineMath math="u_j" /> についての、測地線に沿った常微分方程式）で逐次決める。<InlineMath math="u_0(x, x) = 1" /> で、<InlineMath math="u_1(x, x) = \mathrm{scal}(x)/6" /> となることは、計量を法座標で展開して、<InlineMath math="\Delta e^{-d^2/4t}" /> を計算することによる。次に、<InlineMath math="\chi" /> を、対角線の近くで <InlineMath math="1" /> となる切断関数として、<InlineMath math="\chi H_t" /> を、熱核との差 <InlineMath math="p_t - \chi H_t" /> が、デュアメルの原理により、<InlineMath math="O(t^{k+1-n/2})" /> で小さいことを示す。差は、熱方程式を、右辺 <InlineMath math="O(t^{k+1-n/2})" /> で満たし、初期値が <InlineMath math="0" /> の解であり、<InlineMath math="L^2" /> の評価から、<InlineMath math="C^0" /> の評価が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面と平坦トーラスで、この展開を確かめてみましょう。</p>

            <ContentBox type="example" title={<span>Example 2.3-3 (<InlineMath math="S^2" /> の熱核の展開)</span>}>
                <p>単位球面 <InlineMath math="S^2" /> は、等質（どの点も同等）なので、<InlineMath math="p_t(x, x)" /> は <InlineMath math="x" /> によらず、<InlineMath math="\displaystyle\int_{S^2}p_t(x, x)\,dx = \sum_je^{-t\lambda_j}" /> から、<InlineMath math="\displaystyle p_t(x, x) = \dfrac{1}{4\pi}\displaystyle\sum_{l \ge 0}(2l+1)e^{-l(l+1)t}" /> である。数値計算で、<InlineMath math="t = 0.05" /> のとき、和は <InlineMath math="20.33670" />、<InlineMath math="t = 0.02" /> のとき <InlineMath math="50.33467" /> である。</p>
                <BlockMath math="\sum_{l \ge 0}(2l+1)e^{-l(l+1)t} = \frac{1}{t} + \frac{1}{3} + \frac{t}{15} + \frac{4t^2}{315} + \cdots" />
                <p>右辺は、<InlineMath math="t = 0.05" /> で <InlineMath math="20.33670" />、<InlineMath math="t = 0.02" /> で <InlineMath math="50.33467" /> で、左辺と 7 桁まで一致する。したがって、<InlineMath math="p_t(x, x) = (4\pi t)^{-1}\Bigl(1 + \dfrac{t}{3} + \dfrac{t^2}{15} + \cdots\Bigr)" /> で、<InlineMath math="a_1 = 1/3" /> である。<InlineMath math="S^2" /> のスカラー曲率は <InlineMath math="2" /> なので、<InlineMath math="\mathrm{scal}/6 = 1/3" /> で、Theorem 2.3-2 の <InlineMath math="a_1" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">トーラスでは、曲率が <InlineMath math="0" /> なので、補正項はすべて <InlineMath math="0" /> になるはずです。実際、ポアソンの和公式で、補正は、指数的に小さくなります。</p>

            <ContentBox type="example" title="Example 2.3-4 (平坦トーラスの熱トレース)">
                <p><InlineMath math="T^n = (\mathbb{R}/2\pi\mathbb{Z})^n" /> では、<InlineMath math="\displaystyle\sum_{m \in \mathbb{Z}^n}e^{-t|m|^2} = \Bigl(\sum_{k \in \mathbb{Z}}e^{-tk^2}\Bigr)^n" /> で、円周の場合の等式 <InlineMath math="\displaystyle\sum_ke^{-tk^2} = \sqrt{\pi/t}\,(1 + O(e^{-\pi^2/t}))" /> により、<InlineMath math="\displaystyle\sum_je^{-t\lambda_j} = (\pi/t)^{n/2}(1 + O(e^{-\pi^2/t}))" /> である。<InlineMath math="\mathrm{vol}(T^n)(4\pi t)^{-n/2} = (2\pi)^n(4\pi t)^{-n/2} = (\pi/t)^{n/2}" /> に一致し、<InlineMath math="a_j = 0" />（<InlineMath math="j \ge 1" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">熱核の対角線上の値を、多様体全体で積分すると、スペクトルから決まる量（熱トレース）になります。したがって、次の系を得ます。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (スペクトルから決まる量)">
                <p>熱トレースは、<InlineMath math="t \to 0^+" /> で、次の漸近展開をもつ。</p>
                <BlockMath math="\begin{aligned}\sum_je^{-t\lambda_j} = (4\pi t)^{-n/2}\Bigl(&\mathrm{vol}(M) + \frac{t}{6}\int_M\mathrm{scal}\,\mathrm{vol}_g \\ &+ O(t^2)\Bigr)\end{aligned}" />
                <p>したがって、スペクトルから、次元 <InlineMath math="n" />、体積 <InlineMath math="\mathrm{vol}(M)" />、全スカラー曲率 <InlineMath math="\displaystyle\int_M\mathrm{scal}" /> が決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.3-2 を <InlineMath math="M" /> 上で積分すると、<InlineMath math="\displaystyle\int_Mp_t(x, x)\,dx = \sum_je^{-t\lambda_j}" />（固有関数の正規直交性による）から、展開を得る。展開の最初の項 <InlineMath math="(4\pi t)^{-n/2}\mathrm{vol}(M)" /> の <InlineMath math="t" /> の指数 <InlineMath math="-n/2" /> から <InlineMath math="n" /> が、係数から体積が、次の項から <InlineMath math="\int\mathrm{scal}" /> が決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系から、2 次元では、全ガウス曲率が、スペクトルから決まることがわかります。</p>

            <ContentBox type="example" title="Example 2.3-5 (曲面のオイラー標数)">
                <p><InlineMath math="n = 2" /> では、<InlineMath math="\mathrm{scal} = 2K" />（<InlineMath math="K" /> はガウス曲率）で、ガウス＝ボンネの定理から、<InlineMath math="\displaystyle\int_MK = 2\pi\chi(M)" /> である。したがって、<InlineMath math="\dfrac{1}{6}\displaystyle\int\mathrm{scal} = \dfrac{1}{3}\cdot2\pi\chi(M) = \dfrac{2\pi\chi(M)}{3}" /> で、熱トレースの展開から、次を得る。</p>
                <BlockMath math="\sum_je^{-t\lambda_j} = \frac{\mathrm{area}(M)}{4\pi t} + \frac{\chi(M)}{6} + O(t)" />
                <p><InlineMath math="S^2" /> では、<InlineMath math="\chi = 2" /> で、定数項は <InlineMath math="1/3" />（Example 2.3-3）である。トーラスでは、<InlineMath math="\chi = 0" /> で、定数項は <InlineMath math="0" /> である。したがって、スペクトルから、閉曲面の位相（向きのつく場合はオイラー標数）が決まる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイルの漸近公式</h2>

            <p className="leading-relaxed">熱トレースの <InlineMath math="t \to 0" /> での挙動から、固有値の個数の挙動を取り出します。固有値以下の個数を <InlineMath math="N(\lambda) = \#\{j : \lambda_j \le \lambda\}" />（重複度も数える）とおくと、熱トレースは、<InlineMath math="N" /> のラプラス変換 <InlineMath math="\displaystyle \sum_je^{-t\lambda_j} = \int_0^\infty e^{-t\lambda}dN(\lambda)" /> です。ラプラス変換の挙動から、元の関数の挙動を取り出す補題を、「タウバー型」といい、次のカラマタの補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 2.3-2 (カラマタのタウバー型定理)">
                <p><InlineMath math="N: [0, \infty) \to [0, \infty)" /> は、右連続で単調非減少な階段関数で、<InlineMath math="\displaystyle\int_0^\infty e^{-t\lambda}dN(\lambda) < \infty" />（<InlineMath math="t > 0" />）とする。ある <InlineMath math="a > 0" />、<InlineMath math="A > 0" /> について、次が成り立つとする。</p>
                <BlockMath math="\int_0^\infty e^{-t\lambda}dN(\lambda) \sim At^{-a} \quad (t \to 0^+)" />
                <p>このとき、次が成り立つ。</p>
                <BlockMath math="N(\lambda) \sim \frac{A}{\Gamma(a+1)}\lambda^a \quad (\lambda \to \infty)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F_t(x) = t^aN(x/t)" /> とおき、<InlineMath math="\nu" /> を、分布関数 <InlineMath math="x^a/\Gamma(a+1)" /> をもつ <InlineMath math="[0, \infty)" /> 上の測度とする（<InlineMath math="\nu" /> は原子をもたない）。<InlineMath math="k = 1, 2, \ldots" /> について、<InlineMath math="\displaystyle\int e^{-kx}dF_t(x) = t^a\int e^{-kt\lambda}dN(\lambda) = k^{-a}\bigl((kt)^a\int e^{-kt\lambda}dN\bigr) \to k^{-a}A" /> で、<InlineMath math="\displaystyle\int e^{-kx}d\nu(x) = k^{-a}" /> なので、<InlineMath math="\displaystyle\int e^{-kx}dF_t \to A\int e^{-kx}d\nu" /> である。</p>
                <p><InlineMath math="y = e^{-x}" /> とおくと、<InlineMath math="e^{-kx} = y^k" /> で、上の収束は、任意の多項式 <InlineMath math="P" /> について、<InlineMath math="\displaystyle\int e^{-x}P(e^{-x})\,dF_t \to A\int e^{-x}P(e^{-x})\,d\nu" /> という意味である。ワイエルシュトラスの近似定理と、<InlineMath math="\displaystyle\int e^{-x}dF_t" /> が <InlineMath math="t" /> について有界（<InlineMath math="\to A" />）であることから、<InlineMath math="[0, 1]" /> 上の任意の連続関数 <InlineMath math="g" /> について、<InlineMath math="\displaystyle\int e^{-x}g(e^{-x})\,dF_t \to A\int e^{-x}g(e^{-x})\,d\nu" /> が成り立つ。</p>
                <p>次に、<InlineMath math="[0, 1]" /> 上の連続関数 <InlineMath math="G_\pm" /> を、<InlineMath math="G_-\le 1_{[1/e, 1]} \le G_+" /> で、<InlineMath math="[0, 1/(2e)]" /> 上で <InlineMath math="0" /> で、<InlineMath math="\displaystyle\int(G_+ - G_-)(e^{-x})\,d\nu < \varepsilon" /> となるように選ぶ（<InlineMath math="\nu" /> は原子をもたない）。<InlineMath math="g_\pm(y) = G_\pm(y)/y" /> は <InlineMath math="[0, 1]" /> 上で連続で、<InlineMath math="e^{-x}g_\pm(e^{-x}) = G_\pm(e^{-x})" /> である。<InlineMath math="G_\pm(e^{-x})" /> を <InlineMath math="1_{x \le 1}" /> の上下から挟むと、<InlineMath math="F_t(1) = \displaystyle\int1_{x \le 1}\,dF_t" /> について、<InlineMath math="\limsup F_t(1) \le A\nu[0, 1] + A\varepsilon" />、<InlineMath math="\liminf F_t(1) \ge A\nu[0, 1] - A\varepsilon" /> を得る。<InlineMath math="\varepsilon \to 0" /> として、<InlineMath math="F_t(1) = t^aN(1/t) \to A/\Gamma(a+1)" /> である。<InlineMath math="\lambda = 1/t" /> とおけばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題を、熱トレースの展開に適用すると、固有値の個数に関する、ワイルの法則を得ます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (ワイルの法則)">
                <p>連結な閉リーマン多様体 <InlineMath math="(M, g)" /> について、<InlineMath math="\lambda \to \infty" /> のとき、次が成り立つ。</p>
                <BlockMath math="N(\lambda) \sim \frac{\omega_n\,\mathrm{vol}(M)}{(2\pi)^n}\lambda^{n/2}" />
                <p>ここで、<InlineMath math="\omega_n = \dfrac{\pi^{n/2}}{\Gamma(n/2 + 1)}" /> は <InlineMath math="\mathbb{R}^n" /> の単位球の体積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 2.3-1 により、熱トレースは <InlineMath math="\sim \dfrac{\mathrm{vol}(M)}{(4\pi)^{n/2}}t^{-n/2}" /> である。Lemma 2.3-2 を <InlineMath math="a = n/2" />、<InlineMath math="A = \mathrm{vol}(M)/(4\pi)^{n/2}" /> で適用すると、<InlineMath math="N(\lambda) \sim \dfrac{\mathrm{vol}(M)}{(4\pi)^{n/2}\Gamma(n/2 + 1)}\lambda^{n/2}" /> である。<InlineMath math="(4\pi)^{n/2} = 2^n\pi^{n/2}" /> より、<InlineMath math="\dfrac{1}{(4\pi)^{n/2}\Gamma(n/2+1)} = \dfrac{\pi^{n/2}}{\Gamma(n/2+1)}\cdot\dfrac{1}{(2\pi)^n} = \dfrac{\omega_n}{(2\pi)^n}" /> なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面と平坦トーラスで、ワイルの法則を確かめます。</p>

            <ContentBox type="example" title="Example 2.3-6 (平坦トーラスと球面のワイルの法則)">
                <p><InlineMath math="T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" /> では、<InlineMath math="N(\lambda) = \#\{m \in \mathbb{Z}^2 : |m|^2 \le \lambda\}" /> は、半径 <InlineMath math="\sqrt{\lambda}" /> の円内の格子点の個数で、ガウスの円問題により、<InlineMath math="\sim \pi\lambda" /> である。ワイルの法則では、<InlineMath math="\omega_2 = \pi" />、<InlineMath math="\mathrm{vol} = 4\pi^2" /> から、<InlineMath math="\dfrac{\pi \cdot 4\pi^2}{(2\pi)^2}\lambda = \pi\lambda" /> で一致する。<InlineMath math="\lambda = 100" /> のとき、<InlineMath math="N(100) = 317" /> で、<InlineMath math="\pi \cdot 100 = 314.2" /> である。</p>
                <p><InlineMath math="S^2" /> では、<InlineMath math="\displaystyle N(\lambda) = \displaystyle\sum_{l(l+1) \le \lambda}(2l+1) = (L+1)^2" />（<InlineMath math="L(L+1) \le \lambda < (L+1)(L+2)" />）である。<InlineMath math="N(2) = 4" />、<InlineMath math="N(6) = 9" />、<InlineMath math="N(12) = 16" />、<InlineMath math="N(20) = 25" />、<InlineMath math="N(30) = 36" /> で、ワイルの法則では、<InlineMath math="\omega_2 = \pi" />、<InlineMath math="\mathrm{vol} = 4\pi" /> から、<InlineMath math="\dfrac{\pi \cdot 4\pi}{4\pi^2}\lambda = \lambda" /> で、<InlineMath math="N(30) = 36" /> と <InlineMath math="30" /> はほぼ一致する。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>Example 2.3-6 の <InlineMath math="S^2" /> の固有値の個数 <InlineMath math="N(\lambda)" />（階段）と、ワイルの法則の直線 <InlineMath math="\lambda" />。階段は <InlineMath math="N(2) = 4" />、<InlineMath math="N(6) = 9" />、<InlineMath math="N(12) = 16" />、<InlineMath math="N(20) = 25" />、<InlineMath math="N(30) = 36" /> で、直線の上を、少しずつ離れながら、傾き <InlineMath math="1" /> で追う。</>}>
                <FigWeylSphere />
            </Figure>

            <p className="leading-relaxed">ワイルの法則から、<InlineMath math="k" /> 番目の固有値の大きさがわかります。</p>

            <ContentBox type="corollary" title="Corollary 2.3-2 (固有値の増大度)">
                <p><InlineMath math="k \to \infty" /> のとき、<InlineMath math="\lambda_k" /> の増大度は、次の式で与えられる。</p>
                <BlockMath math="\lambda_k \sim 4\pi^2\Bigl(\frac{k}{\omega_n\,\mathrm{vol}(M)}\Bigr)^{2/n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N(\lambda_k) \ge k+1" />（<InlineMath math="\lambda_0, \ldots, \lambda_k" /> を数える）と、<InlineMath math="N(\lambda_k^-) \le k" /> から、<InlineMath math="N(\lambda_k) \sim k" />（<InlineMath math="k \to \infty" />、重複度の和の幅は <InlineMath math="o(k)" />）で、Theorem 2.3-3 を <InlineMath math="\lambda_k" /> について解けばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系の数値を、<InlineMath math="T^2" /> で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-7 (トーラスでの固有値の増大度)">
                <p><InlineMath math="T^2" /> では、<InlineMath math="\omega_2\mathrm{vol} = \pi \cdot 4\pi^2 = 4\pi^3" /> で、<InlineMath math="\lambda_k \sim 4\pi^2 \cdot k/(4\pi^3) = k/\pi" /> である。Example 2.2-4 の固有値の列から、<InlineMath math="N(10) = 37" />（<InlineMath math="\lambda \le 10" /> の固有値は <InlineMath math="1 + 4 + 4 + 4 + 8 + 4 + 4 + 8 = 37" /> 個）で、<InlineMath math="\lambda_{36} = 10" /> に対し、<InlineMath math="k/\pi = 36/\pi = 11.5" /> で、大きさの程度が合っている。</p>
            </ContentBox>

            <p className="leading-relaxed">ワイルの法則は、領域の面積が、ディリクレ固有値から聞こえることを示した、ワイルの 1911 年の結果を、多様体に拡張したものです。この結果が、スペクトルから、どこまで幾何が決まるかという問いの出発点です。</p>

            <ContentBox type="remark" title="ワイルの法則の精密化と熱不変量">
                <p>ワイルの法則の誤差項は、ヘルマンダー（1968）により、<InlineMath math="N(\lambda) = \dfrac{\omega_n\mathrm{vol}}{(2\pi)^n}\lambda^{n/2} + O(\lambda^{(n-1)/2})" /> と評価されます。この誤差項は、一般には改善できません。球面では、固有値の重複度が大きいので、誤差がこの大きさになります。</p>
                <p>一方、周期的な測地線全体の集合が測度 <InlineMath math="0" /> ならば、境界のある領域では、第 2 項が境界の体積に比例する形で与えられるという、イヴリー（1980）の結果があります。熱核の係数 <InlineMath math="a_j" /> のうち、<InlineMath math="a_2" /> までは、<InlineMath math="|R|^2" />、<InlineMath math="|Ric|^2" />、<InlineMath math="\mathrm{scal}^2" /> の線形結合として計算されており（グレイとウィルモア）、これらの積分も、スペクトルから決まります。</p>
            </ContentBox>

            <p className="leading-relaxed">熱核とワイルの法則は、スペクトルが体積と全スカラー曲率という、大域的な量を記憶していることを示しました。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>熱核 <InlineMath math="p_t(x, y) = \sum e^{-t\lambda_j}\varphi_j(x)\varphi_j(y)" /> は、<InlineMath math="t > 0" /> で滑らかで、対称、非負、<InlineMath math="\int p_t(x, y)\,dy = 1" /> を満たし、半群性 <InlineMath math="p_{t+s} = p_t * p_s" /> をもつ。</li>
                    <li>小さい時間で、<InlineMath math="p_t(x, x) = (4\pi t)^{-n/2}(1 + \frac{\mathrm{scal}}{6}t + O(t^2))" /> と展開される。球面 <InlineMath math="S^2" /> では、<InlineMath math="(4\pi t)^{-1}(1 + t/3 + t^2/15 + \cdots)" /> で、数値で確かめた。</li>
                    <li>スペクトルから、次元、体積、全スカラー曲率が決まる。<InlineMath math="n = 2" /> ではオイラー標数も決まる。</li>
                    <li>カラマタのタウバー型補題により、ワイルの法則 <InlineMath math="N(\lambda) \sim \dfrac{\omega_n\mathrm{vol}}{(2\pi)^n}\lambda^{n/2}" /> を得る。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
