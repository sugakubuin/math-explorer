import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ScalarLineIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.1 では曲線の長さを測りました。本節では、曲線上に分布した量、例えば針金の密度を曲線に沿って足し合わせる積分を定義します。これがスカラー場の線積分です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義とパラメータ不変性</h2>

            <p className="leading-relaxed">区間の上の積分では、区間を細かく分け、各部分の値に長さを掛けて足し合わせました。曲線の上でも考え方は同じです。曲線を短い弧に分け、各点の値に弧の長さを掛けて足し、分割を細かくした極限をとります。弧の長さは、速さと時間の増分の積で近似できます。</p>

            <p>
                弧長の定義の被積分関数 <InlineMath math="|\mathbf{r}'(t)|" /> に、スカラー場の値を重みとして掛けます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (スカラー場の線積分)">
                <p><InlineMath math="C" /> を区分的に滑らかな曲線 <InlineMath math="\mathbf{r} : [a, b] \to \mathbb{R}^n" />、<InlineMath math="f" /> を <InlineMath math="C" /> を含む集合上の連続なスカラー場とする。</p>
                <BlockMath math="\int_C f\,ds = \int_a^b f(\mathbf{r}(t))\,|\mathbf{r}'(t)|\,dt" />
                <p className="mt-2">を <InlineMath math="f" /> の <InlineMath math="C" /> に沿った<b>スカラー場の線積分（line integral of a scalar field）</b>という（区分的に滑らかな場合は各区間の積分の和をとる）。<InlineMath math="ds = |\mathbf{r}'(t)|\,dt" /> を<b>線素（弧長要素、line element）</b>という。<InlineMath math="f = 1" /> のとき、線積分は弧長に等しい。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (螺旋上の線積分)">
                <p>螺旋 <InlineMath math="\mathbf{r}(t) = (\cos t, \sin t, t)" />（<InlineMath math="0 \le t \le 2\pi" />）上で <InlineMath math="f = z" /> を積分する。<InlineMath math="|\mathbf{r}'(t)| = |(-\sin t, \cos t, 1)| = \sqrt{2}" /> なので</p>
                <BlockMath math="\int_C z\,ds = \int_0^{2\pi} t\sqrt{2}\,dt = \sqrt{2} \cdot \frac{(2\pi)^2}{2} = 2\sqrt{2}\pi^2" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                この積分は曲線の像だけで決まり、パラメータの選び方や向きにはよりません。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (スカラー場の線積分のパラメータ不変性)">
                <p>Proposition 3.1-1 と同じ仮定のもとで、<InlineMath math="f" /> を <InlineMath math="C" /> 上で連続なスカラー場とすると</p>
                <BlockMath math="\begin{aligned} &\int_c^d f(\tilde{\mathbf{r}}(\tau))\,|\tilde{\mathbf{r}}'(\tau)|\,d\tau \\ &\quad = \int_a^b f(\mathbf{r}(t))\,|\mathbf{r}'(t)|\,dt \end{aligned}" />
                <p className="mt-2">が成り立つ。特に、向きを逆にしても値は変わらない。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\tilde{\mathbf{r}}'(\tau)| = |\mathbf{r}'(\varphi(\tau))|\,|\varphi'(\tau)|" /> であり、<InlineMath math="f(\tilde{\mathbf{r}}(\tau)) = f(\mathbf{r}(\varphi(\tau)))" /> である。Proposition 3.1-1 の証明で <InlineMath math="|\mathbf{r}'(t)|" /> を <InlineMath math="f(\mathbf{r}(t))|\mathbf{r}'(t)|" /> に置き換えれば、同じ置換積分の計算で <InlineMath math="\varphi' > 0" />、<InlineMath math="\varphi' < 0" /> のいずれの場合も等式が得られる。向きの逆転は <InlineMath math="\varphi(\tau) = a + b - \tau" /> の場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                向きを逆にした計算で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (両向きのパラメータでの計算)">
                <p><InlineMath math="(0, 0)" /> から <InlineMath math="(1, 1)" /> への線分 <InlineMath math="\mathbf{r}(t) = (t, t)" />（<InlineMath math="0 \le t \le 1" />）上で <InlineMath math="f = x + y" /> を積分すると、<InlineMath math="|\mathbf{r}'| = \sqrt{2}" /> より <InlineMath math="\displaystyle \int_0^1 2t\sqrt{2}\,dt = \sqrt{2}" /> である。逆向きの <InlineMath math="\tilde{\mathbf{r}}(t) = (1 - t, 1 - t)" /> では <InlineMath math="f = 2 - 2t" />、<InlineMath math="|\tilde{\mathbf{r}}'| = \sqrt{2}" /> なので <InlineMath math="\displaystyle \int_0^1 (2 - 2t)\sqrt{2}\,dt = \sqrt{2}" /> となり、値は一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">スカラー場の線積分は、向きを逆にしても値が変わりません。線素 <InlineMath math="ds" /> が表すのは長さで、つねに正だからです。区間の積分で上端と下端を入れ替えると符号が変わるのとは対照的です。次節で扱うベクトル場の線積分では、向きによって符号が変わります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">質量と重心</h2>

            <p>
                スカラー場の線積分の代表的な応用は、細い針金の質量と重心の計算です。
            </p>

            <ContentBox type="definition" title="Definition 3.2-2 (曲線の質量と重心)">
                <p>曲線 <InlineMath math="C" /> に沿った針金が、連続な線密度（単位長さあたりの質量）<InlineMath math="\rho > 0" /> をもつとする。その<b>質量（mass）</b>と<b>重心（center of mass）</b>を</p>
                <BlockMath math="M = \int_C \rho\,ds, \quad \bar{\mathbf{r}} = \frac{1}{M}\int_C \rho\,\mathbf{r}\,ds" />
                <p className="mt-2">と定める。ベクトル値の積分は成分ごとにとる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (半円の針金の重心)">
                <p>一様な線密度 <InlineMath math="\rho" /> の半円 <InlineMath math="\mathbf{r}(t) = (R\cos t, R\sin t)" />（<InlineMath math="0 \le t \le \pi" />）を考える。<InlineMath math="ds = R\,dt" /> なので <InlineMath math="M = \rho\pi R" /> である。</p>
                <BlockMath math="\begin{aligned} \int_C \rho\,y\,ds &= \rho\int_0^\pi R\sin t \cdot R\,dt \\ &= 2\rho R^2, \\ \int_C \rho\,x\,ds &= \rho\int_0^\pi R\cos t \cdot R\,dt = 0 \end{aligned}" />
                <p className="mt-2">より、重心は <InlineMath math="(0, 2\rho R^2/(\rho\pi R)) = (0, 2R/\pi)" /> である。<InlineMath math="2/\pi \approx 0.64" /> なので、重心は針金の上ではなく内側にある。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 (密度が一様でない棒)">
                <p><InlineMath math="x" /> 軸上の線分 <InlineMath math="[0, L]" /> にある棒が、線密度 <InlineMath math="\rho = x" /> をもつとする。<InlineMath math="\mathbf{r}(t) = (t, 0)" /> とすると <InlineMath math="ds = dt" /> なので</p>
                <BlockMath math="M = \int_0^L t\,dt = \frac{L^2}{2}, \quad \int_C \rho\,x\,ds = \int_0^L t^2\,dt = \frac{L^3}{3}" />
                <p className="mt-2">であり、重心は <InlineMath math="\bar{x} = (L^3/3)/(L^2/2) = 2L/3" /> である。密度の大きい右端の側に寄っている。</p>

            </ContentBox>

            <p className="leading-relaxed">重心の公式は、位置を密度で重みづけして平均したものです。密度が一様ならば、重心は曲線の形だけで決まります。また、半円の例のように、重心は曲線の上にあるとは限りません。</p>

            <p>
                物理量の多くは、同じ形の線積分で表されます。
            </p>

            <ContentBox type="remark" title="区分的な曲線と慣性モーメント">
                <p>正方形の枠のような区分的に滑らかな曲線では、各辺の線積分を足し合わせます。Proposition 3.2-1 より、各辺をどの向きにパラメータ表示しても構いません。また、軸からの距離を <InlineMath math="d(\mathbf{r})" /> とすると、針金のその軸のまわりの慣性モーメントは <InlineMath math="\displaystyle \int_C \rho\,d(\mathbf{r})^2\,ds" /> という線積分で表されます。§5.3 では、同じ考え方を曲面に広げます。</p>

            </ContentBox>

            <p className="leading-relaxed">定数 <InlineMath math="1" /> を積分すると弧長が得られます。したがって、線積分を弧長で割れば、曲線の上の値の平均になります。このように、線積分は曲線の上に分布した量を扱う基本の道具です。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スカラー場の線積分は <InlineMath math="\displaystyle \int_C f\,ds = \int_a^b f(\mathbf{r}(t))|\mathbf{r}'(t)|\,dt" /> であり、<InlineMath math="ds" /> は弧長要素である。</li>
                    <li>スカラー場の線積分はパラメータの取り方にも曲線の向きにもよらない。</li>
                    <li>針金の質量は <InlineMath math="\displaystyle \int_C \rho\,ds" />、重心は <InlineMath math="\displaystyle (1/M)\int_C \rho\,\mathbf{r}\,ds" /> で計算される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
