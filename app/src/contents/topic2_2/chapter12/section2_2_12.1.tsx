import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_12_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで積分といえば、「区間 <InlineMath math="[a, b]" /> というまっすぐな直線上」あるいは「平面上の領域 <InlineMath math="D" />」での和をとる操作でした。
                本章ではこれを拡張し、「空間内に曲がりくねって配置された曲線」に沿って関数を積分する<strong>線積分</strong>（Line integral）の概念を導入します。
            </p>
            <p>
                線積分には大きく分けて、スカラー関数を積分する「スカラー場の線積分」と、ベクトル関数を積分する「ベクトル場の線積分」の2種類が存在します。まずは直感的にわかりやすいスカラー場の方から定義しましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スカラー場の線積分の定義</h2>

            <p>
                空間内に曲線状の細い針金があり、その各点での「線密度（単位長さあたりの質量）」がスカラー関数 <InlineMath math="f(x, y, z)" /> で与えられているとします。
                このとき、針金全体の質量はどう求めればよいでしょうか。針金を細かく分割し、それぞれの微小な長さ <InlineMath math="\Delta s" /> にその点での密度 <InlineMath math="f" /> を掛けたものを足し合わせるのが自然です。これがスカラー場の線積分の直感的な意味です。
            </p>

            <ContentBox type="definition" title="Definition 12.1-1 (スカラー場の線積分)">
                <p>
                    <InlineMath math="C" /> を空間内の滑らかな曲線とし、<InlineMath math="f" /> を <InlineMath math="C" /> 上で定義された連続なスカラー関数とする。
                </p>
                <p className="mt-2">
                    曲線 <InlineMath math="C" /> を <InlineMath math="n" /> 個の微小区間に分割し、第 <InlineMath math="i" /> 区間の長さを <InlineMath math="\Delta s_i" />、その区間内の任意の代表点を <InlineMath math="(x_i^*, y_i^*, z_i^*)" /> とする。
                    このとき、分割を無限に細かくした極限（分割の最大幅 <InlineMath math="\to 0" />）が存在するならば、その極限値を <InlineMath math="C" /> に沿った <InlineMath math="f" /> の<b>線積分</b>といい、次のように表す：
                </p>
                <BlockMath math="\begin{aligned} &\int_C f(x, y, z) \, ds \\ &= \lim_{\max \Delta s_i \to 0} \sum_{i=1}^n f(x_i^*, y_i^*, z_i^*) \Delta s_i \end{aligned}" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    （※ <InlineMath math="ds" /> は微小な「弧長要素」を表す。密度を積分すれば質量、<InlineMath math="f=1" /> を積分すれば前章で定義した曲線の「弧長」そのものになる。）
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-1 (針金の質量)">
                <p>線密度 <InlineMath math="f(x,y) = x" /> をもつ右半円の針金 <InlineMath math="x = \cos t" />、<InlineMath math="y = \sin t" />（<InlineMath math="-\dfrac{\pi}{2} \le t \le \dfrac{\pi}{2}" />）の質量を求める。針金を細かく分割して、各小片の質量を（その小片の線密度）×（長さ）で近似して足し合わせたものが定義のリーマン和である。この曲線では <InlineMath math="\|\boldsymbol{r}'(t)\| = 1" /> であるから、後の Proposition 12.1-1 により <InlineMath math="\displaystyle\int_C f\,ds = \int_{-\pi/2}^{\pi/2}\cos t\,dt = \big[\sin t\big]_{-\pi/2}^{\pi/2} = 2" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算公式</h2>

            <p>
                定義はリーマン和の極限でしたが、実際に計算する際には曲線 <InlineMath math="C" /> のパラメータ表示を利用して、よく知っている「1変数の定積分」に帰着させます。
            </p>

            <ContentBox type="proposition" title="Proposition 12.1-1 (線積分の計算：パラメータによる書き直し)">
                <p>
                    曲線 <InlineMath math="C" /> がパラメータ <InlineMath math="t" /> （<InlineMath math="a \le t \le b" />）を用いて、正則曲線 <InlineMath math="\mathbf{r}(t) = (x(t), y(t), z(t))" /> として与えられているとする。
                </p>
                <p className="mt-2">
                    このとき、スカラー関数 <InlineMath math="f" /> の <InlineMath math="C" /> に沿った線積分は次のように計算できる：
                </p>
                <BlockMath math="\int_C f(\mathbf{x}) \, ds = \int_a^b f(\mathbf{r}(t)) \|\mathbf{r}'(t)\| \, dt" />
                <p className="mt-2">
                    成分で書き下せば：
                </p>
                <BlockMath math="\begin{aligned} &\int_C f(x, y, z) \, ds \\ &= \int_a^b f(x(t), y(t), z(t)) \\ &\qquad \times \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 + \left(\frac{dz}{dt}\right)^2} \, dt \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta: a = t_0 < t_1 < \cdots < t_n = b" /> を <InlineMath math="[a,b]" /> の分割とし、<InlineMath math="\Delta t_i = t_i - t_{i-1}" /> とおく。曲線の第 <InlineMath math="i" /> 区間 <InlineMath math="\boldsymbol{r}([t_{i-1}, t_i])" /> の長さ <InlineMath math="\Delta s_i" /> は、Theorem 11.2-1 より <InlineMath math="\Delta s_i = \displaystyle\int_{t_{i-1}}^{t_i}\|\boldsymbol{r}'(t)\|\,dt" /> であり、積分の平均値の定理により、ある <InlineMath math="\xi_i \in [t_{i-1}, t_i]" /> が存在して <InlineMath math="\Delta s_i = \|\boldsymbol{r}'(\xi_i)\|\Delta t_i" /> となる。代表点を <InlineMath math="\boldsymbol{r}(\tau_i)" />（<InlineMath math="\tau_i \in [t_{i-1}, t_i]" />）と取ると、定義のリーマン和は</p>
                <BlockMath math="\sum_{i=1}^n f(\boldsymbol{r}(\tau_i))\,\|\boldsymbol{r}'(\xi_i)\|\,\Delta t_i" />
                <p className="mt-2">である。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{r}" /> は正則であるから、<InlineMath math="m = \min\|\boldsymbol{r}'\| > 0" /> および <InlineMath math="M = \max\|\boldsymbol{r}'\|" /> が存在して <InlineMath math="m\Delta t_i \le \Delta s_i \le M\Delta t_i" /> であり、<InlineMath math="\max\Delta s_i \to 0" /> と <InlineMath math="|\Delta| \to 0" /> は同値である。</p>
                <p className="mt-2"><InlineMath math="\|\boldsymbol{r}'\|" /> は閉区間 <InlineMath math="[a,b]" /> 上で一様連続であり、<InlineMath math="f \circ \boldsymbol{r}" /> は連続なので有界である。<InlineMath math="|f(\boldsymbol{r}(t))| \le K" /> とし、<InlineMath math="\displaystyle \omega(\delta) = \sup_{|t - t'| \le \delta}\big|\,\|\boldsymbol{r}'(t)\| - \|\boldsymbol{r}'(t')\|\,\big|" /> とおくと <InlineMath math="\omega(\delta) \to 0" />（<InlineMath math="\delta \to 0" />）であり、</p>
                <BlockMath math="\begin{aligned} &\left|\sum_{i=1}^n f(\boldsymbol{r}(\tau_i))\big(\|\boldsymbol{r}'(\xi_i)\| - \|\boldsymbol{r}'(\tau_i)\|\big)\Delta t_i\right| \\ &\quad \le K\,\omega(|\Delta|)\,(b - a) \to 0 \end{aligned}" />
                <p className="mt-2">である。一方、<InlineMath math="\displaystyle \sum_{i=1}^n f(\boldsymbol{r}(\tau_i))\|\boldsymbol{r}'(\tau_i)\|\Delta t_i" /> は連続関数 <InlineMath math="f(\boldsymbol{r}(t))\|\boldsymbol{r}'(t)\|" /> のリーマン和であるから、<InlineMath math="|\Delta| \to 0" /> のとき <InlineMath math="\displaystyle\int_a^b f(\boldsymbol{r}(t))\|\boldsymbol{r}'(t)\|\,dt" /> に収束する。したがって、線積分の定義の極限が存在し、その値はこの積分に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                計算公式を具体的な曲線に適用します。
            </p>

            <ContentBox type="example" title="Example 12.1-2 (螺旋に沿った線積分)">
                <p>螺旋 <InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t, t)" />（<InlineMath math="0 \le t \le 2\pi" />）に沿って <InlineMath math="f = x^2 + y^2 + z^2" /> を積分する。<InlineMath math="f(\boldsymbol{r}(t)) = 1 + t^2" />、<InlineMath math="\|\boldsymbol{r}'(t)\| = \sqrt{2}" /> であるから</p>
                <BlockMath math="\int_C f\,ds = \sqrt{2}\int_0^{2\pi}(1 + t^2)\,dt = \sqrt{2}\left(2\pi + \frac{8\pi^3}{3}\right)" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-3 (線分に沿った線積分)">
                <p>線分 <InlineMath math="\boldsymbol{r}(t) = (t, 2t)" />（<InlineMath math="0 \le t \le 1" />）に沿って <InlineMath math="f = xy" /> を積分する。<InlineMath math="f(\boldsymbol{r}(t)) = 2t^2" />、<InlineMath math="\|\boldsymbol{r}'(t)\| = \sqrt{5}" /> であるから、<InlineMath math="\displaystyle\int_C f\,ds = \sqrt{5}\int_0^1 2t^2\,dt = \dfrac{2\sqrt{5}}{3}" /> である。</p>
            </ContentBox>

            <p>
                最後に、積分の値がパラメータの取り方に依存しないことを確認しておきます。
            </p>

            <ContentBox type="remark" title="パラメータの取り方への非依存性">
                <p>
                    同一の幾何学的な曲線 <InlineMath math="C" /> を表すパラメータ表示が複数あったとしても、積分の値は変化しません。なぜなら、置換積分法により <InlineMath math="\|\mathbf{r}'(t)\| dt" /> の部分がうまい具合にパラメータの変更分を吸収し、常に「幾何学的な弧長要素 <InlineMath math="ds" />」として不変に保たれるからです。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「スカラー場の線積分」の内容を、次にまとめます。続く §12.2 では「ベクトル場の線積分（仕事）」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§12.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スカラー場の線積分は、曲線上の各点での関数値と微小な弧長の積を足し合わせた極限として定義される（例：針金の質量の計算）。</li>
                    <li>実際の計算は、曲線のパラメータ表示を用いて <InlineMath math="\displaystyle \int_a^b f(\mathbf{r}(t)) \|\mathbf{r}'(t)\| \, dt" /> という1変数の定積分に帰着させる。</li>
                    <li>スカラー場の線積分の値は、曲線のパラメータの取り方や向きに依存しない。</li>
                    <li>計算公式により、スカラー場の線積分は具体的な曲線上で1変数の定積分として計算できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
