import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig11_2_1 } from '../figures/Figures';

export default function Section2_2_11_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で「曲線の長さ（弧長）」という概念を先取りして定義しました。本節では、その弧長の定義を厳密に与え、それが速度ベクトルの大きさの積分によって計算できることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弧長の定義</h2>

            <p>
                曲線の長さは、直感的には「曲線に沿って細かく定点を打ち、それらを超短い線分で結んだ折れ線の長さの極限」として定義されます。
            </p>

            <ContentBox type="definition" title="Definition 11.2-1 (曲線の弧長)">
                <p>
                    <InlineMath math="[a, b]" /> 上で定義された曲線 <InlineMath math="\mathbf{r}(t)" /> （<InlineMath math="\mathbb{R}^n" />）について考える。
                    区間の分割 <InlineMath math="\Delta: a = t_0 < t_1 < \dots < t_N = b" /> をとる。これに対応する曲線上の点列 <InlineMath math="\mathbf{r}(t_0), \mathbf{r}(t_1), \dots, \mathbf{r}(t_N)" /> を結ぶ折れ線の長さの総和
                </p>
                <BlockMath math="L(\Delta) = \sum_{i=1}^N \|\mathbf{r}(t_i) - \mathbf{r}(t_{i-1})\|" />
                <p className="mt-2">
                    を考える。分割の最大幅 <InlineMath math="\displaystyle |\Delta| = \max_i (t_i - t_{i-1})" /> を <InlineMath math="0" /> に近づけたときの極限が存在するとき、その極限値 <InlineMath math="L" /> を曲線の<b>弧長</b>（Arc length）という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.2-1 (折れ線近似による弧長)">
                <p><InlineMath math="\boldsymbol{r}(t) = (t, t)" />（<InlineMath math="0 \le t \le 1" />）では、任意の分割に対して折れ線の長さは <InlineMath math="\displaystyle \sum_i\sqrt{2}\,\Delta t_i = \sqrt{2}" /> となる。したがって弧長は <InlineMath math="\sqrt{2}" /> である。また、単位円に内接する正 <InlineMath math="N" /> 角形の周長は <InlineMath math="2N\sin\dfrac{\pi}{N}" /> であり、<InlineMath math="N \to \infty" /> のとき <InlineMath math="2\pi" /> に近づく。</p>
            </ContentBox>

            <Figure label="Figure 11.2-1" caption={<>折れ線の長さ。直線 <InlineMath math="\boldsymbol{r}(t)=(t,t)" /> では <InlineMath math="\sqrt{2}" />、単位円に内接する正 <InlineMath math="N" /> 角形の周長は <InlineMath math="2\pi" /> に近づく。</>}>
                <Fig11_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">弧長の計算公式</h2>

            <p>
                折れ線の長さの極限が実際に積分で計算できることを、次の定理で示します。
            </p>

            <ContentBox type="theorem" title="Theorem 11.2-1 (弧長の積分公式)">
                <p>
                    曲線 <InlineMath math="\mathbf{r}: [a, b] \to \mathbb{R}^n" /> が <InlineMath math="C^1" /> 級であるとき、その弧長 <InlineMath math="L" /> は存在し、次の定積分で与えられる：
                </p>
                <BlockMath math="\begin{aligned} L &= \int_a^b \|\mathbf{r}'(t)\| \, dt \\ &= \int_a^b \sqrt{(x_1'(t))^2 + \dots + (x_n'(t))^2} \, dt \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> を任意に取る。<InlineMath math="\boldsymbol{r}'" /> は閉区間 <InlineMath math="[a,b]" /> 上で連続なので一様連続であり、ある <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="|t - t'| < \delta" /> ならば <InlineMath math="\|\boldsymbol{r}'(t) - \boldsymbol{r}'(t')\| < \varepsilon" /> が成り立つ。</p>
                <p className="mt-2">分割 <InlineMath math="\Delta: a = t_0 < t_1 < \cdots < t_N = b" /> を <InlineMath math="|\Delta| < \delta" /> となるように取る。各成分に微分積分学の基本定理を用いると <InlineMath math="\boldsymbol{r}(t_i) - \boldsymbol{r}(t_{i-1}) = \displaystyle\int_{t_{i-1}}^{t_i}\boldsymbol{r}'(t)\,dt" /> であるから、<InlineMath math="\Delta t_i = t_i - t_{i-1}" /> として</p>
                <BlockMath math="\begin{aligned} &\big\|\boldsymbol{r}(t_i) - \boldsymbol{r}(t_{i-1}) - \boldsymbol{r}'(t_i)\Delta t_i\big\| \\ &\quad = \left\|\int_{t_{i-1}}^{t_i}\big(\boldsymbol{r}'(t) - \boldsymbol{r}'(t_i)\big)\,dt\right\| \\ &\quad \le \varepsilon\,\Delta t_i \end{aligned}" />
                <p className="mt-2">が成り立つ。三角不等式より <InlineMath math="\Big|\,\|\boldsymbol{r}(t_i) - \boldsymbol{r}(t_{i-1})\| - \|\boldsymbol{r}'(t_i)\|\Delta t_i\Big| \le \varepsilon\,\Delta t_i" /> であり、<InlineMath math="i" /> について足し合わせると</p>
                <BlockMath math="\left|L(\Delta) - \sum_{i=1}^N\|\boldsymbol{r}'(t_i)\|\Delta t_i\right| \le \varepsilon(b - a)" />
                <p className="mt-2">を得る。<InlineMath math="\displaystyle \sum_{i=1}^N\|\boldsymbol{r}'(t_i)\|\Delta t_i" /> は連続関数 <InlineMath math="\|\boldsymbol{r}'(t)\|" /> のリーマン和であるから、<InlineMath math="|\Delta| \to 0" /> のとき <InlineMath math="\displaystyle\int_a^b\|\boldsymbol{r}'(t)\|\,dt" /> に収束する。<InlineMath math="\varepsilon" /> は任意であったから、<InlineMath math="L(\Delta)" /> も同じ値に収束し、弧長 <InlineMath math="L" /> が存在して <InlineMath math="L = \displaystyle\int_a^b\|\boldsymbol{r}'(t)\|\,dt" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                弧長の積分は、被積分関数に平方根が含まれるため、解析的に（初等関数で）積分を計算できる例は非常に限られています。
                ここでは計算可能な代表的な例として、螺旋、グラフ、サイクロイドを扱います。
            </p>

            <ContentBox type="example" title="Example 11.2-2 (円柱螺旋の弧長)">
                <p>
                    空間内の曲線 <InlineMath math="\mathbf{r}(t)" /> が次のように与えられているとする（<InlineMath math="a > 0, c > 0" />）。
                </p>
                <BlockMath math="\mathbf{r}(t) = \begin{pmatrix} a \cos t \\ a \sin t \\ ct \end{pmatrix} \quad (0 \le t \le 2\pi)" />
                <p className="mt-2">
                    この曲線（円柱底面から高さ <InlineMath math="2\pi c" /> まで1周する螺旋）の長さ <InlineMath math="L" /> を求める。
                </p>
                <p className="font-bold text-slate-700 dark:text-slate-300 mt-4">[解答]</p>
                <p className="mt-2">
                    速度ベクトル <InlineMath math="\mathbf{r}'(t)" /> は
                </p>
                <BlockMath math="\mathbf{r}'(t) = \begin{pmatrix} -a \sin t \\ a \cos t \\ c \end{pmatrix}" />
                <p className="mt-2">
                    その大きさは
                </p>
                <BlockMath math="\begin{aligned}
                                    \|\mathbf{r}'(t)\| &= \sqrt{(-a \sin t)^2 + (a \cos t)^2 + c^2} \\
                                    &= \sqrt{a^2(\sin^2 t + \cos^2 t) + c^2} \\
                                    &= \sqrt{a^2 + c^2}
                                \end{aligned}" />
                <p className="mt-2">
                    驚くべきことに、この螺旋は<strong>速度の大きさが常に一定</strong>（<InlineMath math="\sqrt{a^2+c^2}" />）の曲線である。
                    したがって、区間 <InlineMath math="[0, 2\pi]" /> における弧長は、
                </p>
                <BlockMath math="\begin{aligned}
                                    L &= \int_0^{2\pi} \|\mathbf{r}'(t)\| \, dt = \int_0^{2\pi} \sqrt{a^2 + c^2} \, dt \\
                                    &= \left[ \sqrt{a^2 + c^2} \, t \right]_0^{2\pi} = 2\pi\sqrt{a^2 + c^2}
                                \end{aligned}" />
                <p className="mt-2">
                    となる。
                    なお、<InlineMath math="c=0" /> とすると <InlineMath math="L = 2\pi a" /> となり、これは半径 <InlineMath math="a" /> の円周の長さに一致する。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.2-3 (グラフの弧長)">
                <p>関数 <InlineMath math="y = f(x)" /> のグラフを <InlineMath math="\boldsymbol{r}(x) = (x, f(x))" /> とみると、<InlineMath math="\|\boldsymbol{r}'(x)\| = \sqrt{1 + f'(x)^2}" /> であるから、<InlineMath math="[a,b]" /> での弧長は <InlineMath math="\displaystyle\int_a^b\sqrt{1 + f'(x)^2}\,dx" /> である。たとえば <InlineMath math="f(x) = \cosh x" /> では <InlineMath math="\sqrt{1 + \sinh^2 x} = \cosh x" /> であるから、<InlineMath math="[0,1]" /> での弧長は <InlineMath math="\displaystyle\int_0^1\cosh x\,dx = \sinh 1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.2-4 (サイクロイドの弧長)">
                <p>サイクロイド <InlineMath math="\boldsymbol{r}(t) = (t - \sin t,\ 1 - \cos t)" />（<InlineMath math="0 \le t \le 2\pi" />）では、<InlineMath math="\boldsymbol{r}'(t) = (1 - \cos t, \sin t)" /> であり、<InlineMath math="\|\boldsymbol{r}'(t)\|^2 = 2 - 2\cos t = 4\sin^2\dfrac{t}{2}" /> より <InlineMath math="\|\boldsymbol{r}'(t)\| = 2\sin\dfrac{t}{2}" /> である（<InlineMath math="0 \le t \le 2\pi" /> で <InlineMath math="\sin\dfrac{t}{2} \ge 0" />）。よって <InlineMath math="L = \displaystyle\int_0^{2\pi}2\sin\frac{t}{2}\,dt = \left[-4\cos\frac{t}{2}\right]_0^{2\pi} = 8" /> である。</p>
            </ContentBox>

            <p>
                一方で、弧長の積分がこのように初等的に計算できる曲線は限られています。
            </p>

            <ContentBox type="remark" title="楕円の周長について">
                <p>
                    螺旋のように綺麗に積分できるのは稀です。例えば楕円 <InlineMath math="\mathbf{r}(t) = (a \cos t, b \sin t)" /> の周長を求めようとすると、
                </p>
                <BlockMath math="L = \int_0^{2\pi} \sqrt{a^2 \sin^2 t + b^2 \cos^2 t} \, dt" />
                <p className="mt-2">
                    となり、これは<strong>第2種完全楕円積分</strong>と呼ばれる特殊関数になり、サインやコサインなどの初等関数で表すことはできません（楕円積分の名前の由来です）。多くの弧長計算は数値積分に頼ることになります。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「曲線の弧長の計算」の内容を、次にまとめます。続く §11.3 では「パラメータ曲面と面積要素」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲線の弧長は、曲線を微小な線分で近似した折れ線の長さの極限として定義される。</li>
                    <li><InlineMath math="C^1" /> 級曲線の弧長は、速度ベクトルの大きさ <InlineMath math="\|\mathbf{r}'(t)\|" /> の定積分として計算できる。</li>
                    <li>弧長の積分は解析的に計算できる例が限られており、楕円の周長などは特殊関数（楕円積分）を必要とする。</li>
                    <li>折れ線近似の極限として定義される弧長は、<InlineMath math="C^1" /> 級曲線では速さの積分で計算でき、グラフやサイクロイドにも適用できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
