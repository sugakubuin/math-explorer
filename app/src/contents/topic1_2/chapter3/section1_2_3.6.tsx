import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig3_6_1, Fig3_6_2, Fig3_6_3 } from '../figures/Figures';

export default function IntegrationApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                定積分はリーマン和によって「面積」として定義されていましたが、その応用は面積にとどまりません。
                体積や曲線の長さ、物理学における仕事など、多くの量を求めるために積分が用いられます。
                本節では、基礎的な幾何学的な応用である面積、体積、曲線の長さを計算する方法を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 面積の計算
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">面積の計算</h2>

            <p>
                2つの曲線にはさまれた領域の面積は、上の曲線から下の曲線を引いたものを積分することで求められます。
            </p>

            <p className="leading-relaxed">どの応用も、考え方は共通です。求めたい量を、細い部分の量の和として近似し、分割を細かくした極限を定積分で表します。面積であれば、細い部分は縦長の長方形で、その高さは2つの曲線の上下の差です。</p>

            <ContentBox type="proposition" title="Proposition 3.6-1 （曲線で囲まれた面積）">
                <p>
                    区間 <InlineMath math="[a, b]" /> 上で、常に <InlineMath math="f(x) \ge g(x)" /> であるとする。
                    <InlineMath math="f, g" /> は連続とする。このとき、2つの曲線 <InlineMath math="y = f(x)" />、<InlineMath math="y = g(x)" /> と2直線 <InlineMath math="x = a" />、<InlineMath math="x = b" /> で囲まれた図形の面積 <InlineMath math="S" /> は、次で与えられる。
                </p>
                <BlockMath math="S = \int_a^b \Big\{ f(x) - g(x) \Big\} \, dx" />
                <p className="mt-2">
                    上下が途中で入れ替わる場合は、交点で積分区間を分けて各区間で（上の関数）<InlineMath math="-" />（下の関数）を積分する。まとめて書けば次のようになる。
                </p>
                <BlockMath math="S = \int_a^b |f(x) - g(x)|\, dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    曲線で囲まれた図形の面積は、細い長方形の面積の和の極限として定める。<InlineMath math="[a, b]" /> を分割し、各小区間 <InlineMath math="[x_{i-1}, x_i]" /> で、代表点 <InlineMath math="\xi_i" /> における高さ <InlineMath math="f(\xi_i) - g(\xi_i)" /> の長方形で図形を近似すると、面積の和は
                </p>
                <BlockMath math="\sum_{i=1}^n \{f(\xi_i) - g(\xi_i)\} \Delta x_i" />
                <p>
                    となる。これは連続関数 <InlineMath math="f - g" /> のリーマン和なので、分割を細かくすると <InlineMath math="\displaystyle \int_a^b \{f(x) - g(x)\}\,dx" /> に近づく（§3.2）。上下が入れ替わる場合は、高さを <InlineMath math="|f(\xi_i) - g(\xi_i)|" /> にすればよい。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">放物線と直線で囲まれた図形で、手順を確かめます。</p>

            <ContentBox type="example" title="Example 3.6-1 （放物線と直線の間の面積）">
                <p>
                    放物線 <InlineMath math="y = -x^2 + 4x" /> と直線 <InlineMath math="y = x" /> で囲まれた部分の面積を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    まず、交点の <InlineMath math="x" /> 座標を求める。<InlineMath math="-x^2 + 4x = x" /> を整理すると <InlineMath math="x(x-3) = 0" /> なので、交点は <InlineMath math="x = 0" /> と <InlineMath math="x = 3" /> である。
                </p>
                <p>
                    区間 <InlineMath math="[0, 3]" /> では <InlineMath math="(-x^2 + 4x) - x = x(3 - x) \geq 0" /> なので、放物線が上、直線が下にある。<br />
                    面積 <InlineMath math="S" /> は：
                </p>
                <BlockMath math="\begin{aligned} S &= \int_0^3 \{(-x^2 + 4x) - x\} \, dx \\ &= \int_0^3 (-x^2 + 3x) \, dx \\ &= \left[ -\frac{x^3}{3} + \frac{3x^2}{2} \right]_0^3 \\ &= -9 + \frac{27}{2} = \frac{9}{2} \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">この計算では、まず2つのグラフの交点を求めて積分区間を決め、次に区間内でどちらが上にあるかを確かめました。途中で上下が入れ替わる場合は、区間を分けて、それぞれで差をとる必要があります。</p>

            <Figure label="Figure 3.6-1" caption={<>放物線 <InlineMath math="y=-x^2+4x" /> と直線 <InlineMath math="y=x" /> で囲まれた領域。細い帯の高さ <InlineMath math="(-x^2+4x)-x" /> を、<InlineMath math="0" /> から <InlineMath math="3" /> まで足し合わせると、面積 <InlineMath math="9/2" /> になる。</>}>
                <Fig3_6_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 回転体の体積
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">回転体の体積</h2>

            <p>
                平面図形を軸の周りで1回転させてできる立体（円錐や球など）を回転体と呼びます。
                積分の考え方（断面積の寄せ集め）を使えば体積を求められます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.6-2 （円板法・バウムクーヘン法）">
                <p>
                    関数 <InlineMath math="f(x)" /> は <InlineMath math="a \le x \le b" /> で連続で、<InlineMath math="f(x) \ge 0" /> とする。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-4">
                    <li>
                        <strong>円板法（x軸周り）：</strong> <InlineMath math="y = f(x)" /> と <InlineMath math="x" /> 軸にはさまれた領域を <InlineMath math="x" /> 軸の周りに1回転させてできる立体の体積 <InlineMath math="V" /> は：
                        <BlockMath math="V = \pi \int_a^b \{ f(x) \}^2 \, dx" />
                        <p className="text-sm">（切断面の面積が半径 <InlineMath math="f(x)" /> の円なので、<InlineMath math="\pi \{f(x)\}^2" /> を <InlineMath math="dx" /> で積み重ねる）</p>
                    </li>
                    <li>
                        <strong>バウムクーヘン法（y軸周り）：</strong> さらに <InlineMath math="0 \leq a" /> とする。同じ領域を <InlineMath math="y" /> 軸の周りに1回転させてできる立体の体積 <InlineMath math="V" /> は、次で与えられる。
                        <BlockMath math="V = 2\pi \int_a^b x f(x) \, dx" />
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    どちらも、立体を薄い部分に分けて体積を近似し、その和がリーマン和になることを確かめる。
                </p>
                <p>
                    円板法：<InlineMath math="[a, b]" /> を分割し、小区間 <InlineMath math="[x_{i-1}, x_i]" /> の部分の立体を、半径 <InlineMath math="f(\xi_i)" />、厚さ <InlineMath math="\Delta x_i" /> の円板で近似する。体積の和 <InlineMath math="\displaystyle \sum_{i=1}^n \pi f(\xi_i)^2 \Delta x_i" /> は <InlineMath math="\pi f^2" /> のリーマン和なので、<InlineMath math="\displaystyle \pi \int_a^b f(x)^2\,dx" /> に近づく。
                </p>
                <p>
                    バウムクーヘン法：小区間 <InlineMath math="[x_{i-1}, x_i]" /> の部分を <InlineMath math="y" /> 軸の周りに回すと、内径 <InlineMath math="x_{i-1}" />、外径 <InlineMath math="x_i" />、高さがほぼ <InlineMath math="f(\xi_i)" /> の薄い円筒になる。その体積は
                </p>
                <BlockMath math="\pi (x_i^2 - x_{i-1}^2) f(\xi_i) = 2\pi \frac{x_i + x_{i-1}}{2} f(\xi_i) \Delta x_i" />
                <p>
                    である。<InlineMath math="\xi_i = (x_{i-1} + x_i)/2" /> と選べば、これは <InlineMath math="2\pi x f(x)" /> のリーマン和の項であり、和は <InlineMath math="\displaystyle 2\pi \int_a^b x f(x)\,dx" /> に近づく。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円板法を使って、球の体積の公式を導いてみます。</p>

            <ContentBox type="example" title="Example 3.6-2 （球の体積の導出）">
                <p>
                    半径 <InlineMath math="R" /> の半円 <InlineMath math="y = \sqrt{R^2 - x^2}" /> （<InlineMath math="-R \le x \le R" />）と <InlineMath math="x" /> 軸とで囲まれた領域を、
                    <InlineMath math="x" /> 軸周りに回転させてできる球の体積を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>円板法より：</p>
                <BlockMath math="\begin{aligned} V &= \pi \int_{-R}^R \{ \sqrt{R^2 - x^2} \}^2 \, dx \\ &= \pi \int_{-R}^R (R^2 - x^2) \, dx \end{aligned}" />
                <p>被積分関数 <InlineMath math="R^2 - x^2" /> は <InlineMath math="x" /> を <InlineMath math="-x" /> に変えても同じ値をとる（偶関数）。<InlineMath math="x = -t" /> と置換すると <InlineMath math="[-R, 0]" /> での積分は <InlineMath math="[0, R]" /> での積分に等しいので、<InlineMath math="[0, R]" /> での積分を2倍すればよい。</p>
                <BlockMath math="\begin{aligned} V &= 2\pi \int_0^R (R^2 - x^2) \, dx \\ &= 2\pi \left[ R^2 x - \frac{x^3}{3} \right]_0^R \\ &= 2\pi \left( R^3 - \frac{R^3}{3} \right) \\ &= 2\pi \left( \frac{2}{3}R^3 \right) = \frac{4}{3} \pi R^3 \end{aligned}" />
                <p className="mt-2">よく知られた球の体積の公式が、積分から導かれた。</p>
            </ContentBox>

            <p className="leading-relaxed">半径 <InlineMath math="x" /> の位置で切った断面は円板なので、その面積を軸に沿って積分すると体積になります。結果は、球の体積としてよく知られた公式と一致します。公式を覚えていなくても、断面の形が分かれば、同じ方法で体積を計算できます。</p>

            <Figure label="Figure 3.6-2" caption={<>半円 <InlineMath math="y=\sqrt{R^2-x^2}" /> の回転体（円板法）。<InlineMath math="x" /> での断面は半径 <InlineMath math="\sqrt{R^2-x^2}" /> の円板で、体積は <InlineMath math="\tfrac{4}{3}\pi R^3" /> になる。</>}>
                <Fig3_6_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 曲線の長さ
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">曲線の長さ（弧長）</h2>

            <p>
                曲線を微小な直線片の集まりで近似することで長さを求められます。
            </p>

            <p className="leading-relaxed">曲線の長さは、面積や体積と違って、長方形を並べる方法では近似できません。階段状の折れ線は、どれだけ細かくしても、曲線より長いままになることがあります。そこで、曲線上の点を結んだ線分を使います。</p>

            <ContentBox type="theorem" title="Theorem 3.6-1 （曲線の長さ）">
                <p>
                    関数 <InlineMath math="f(x)" /> は <InlineMath math="[a, b]" /> で微分可能で、導関数 <InlineMath math="f'(x)" /> が連続であるとする。曲線の長さを、曲線上の点を結んだ折れ線の長さの、分割を細かくしたときの極限と定めると、<InlineMath math="y = f(x)" />（<InlineMath math="a \leq x \leq b" />）の長さ <InlineMath math="L" /> は次で与えられる。
                </p>
                <BlockMath math="L = \int_a^b \sqrt{ 1 + \{ f'(x) \}^2 } \, dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="[a, b]" /> を <InlineMath math="a = x_0 < x_1 < \cdots < x_n = b" /> と分割し、<InlineMath math="\Delta x_i = x_i - x_{i-1}" />、<InlineMath math="\Delta y_i = f(x_i) - f(x_{i-1})" /> とおく。
                    曲線上の点 <InlineMath math="(x_{i-1}, f(x_{i-1}))" /> と <InlineMath math="(x_i, f(x_i))" /> を結ぶ線分の長さは、三平方の定理より <InlineMath math="\sqrt{(\Delta x_i)^2 + (\Delta y_i)^2}" /> である。
                </p>
                <p>
                    平均値の定理（Theorem 2.7-2）より、<InlineMath math="\Delta y_i = f'(c_i) \Delta x_i" /> となる <InlineMath math="c_i \in (x_{i-1}, x_i)" /> がある。よって線分の長さは
                </p>
                <BlockMath math="\sqrt{(\Delta x_i)^2 + (\Delta y_i)^2} = \sqrt{1 + f'(c_i)^2} \, \Delta x_i" />
                <p>
                    と書ける。折れ線の長さはこれらの和であり、連続関数 <InlineMath math="\sqrt{1 + f'(x)^2}" /> の、代表点 <InlineMath math="c_i" /> によるリーマン和に一致する。分割を細かくすると、これは定積分 <InlineMath math="\displaystyle \int_a^b \sqrt{1 + f'(x)^2}\,dx" /> に近づく（Theorem 3.2-1 による）。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.6-3" caption={<>曲線の長さ。曲線に内接する折れ線の各線分の長さ <InlineMath math="\Delta s = \sqrt{\Delta x^2 + \Delta y^2}" /> を足し、分割を細かくした極限が、弧長である。</>}>
                <Fig3_6_3 />
            </Figure>

            <p className="leading-relaxed">公式の根号のために、長さを具体的に計算できる曲線は多くありません。根号がうまく外れる例を見てみます。</p>

            <ContentBox type="example" title="Example 3.6-3 （曲線の長さの計算）">
                <p>
                    <InlineMath math="\displaystyle y = \frac{2}{3} x^{3/2}" />（<InlineMath math="0 \leq x \leq 3" />）の長さを求める。<InlineMath math="y' = x^{1/2}" /> なので <InlineMath math="1 + (y')^2 = 1 + x" /> であり、
                </p>
                <BlockMath math="\begin{aligned} L &= \int_0^3 \sqrt{1 + x} \, dx = \left[ \frac{2}{3} (1 + x)^{3/2} \right]_0^3 \\ &= \frac{2}{3} (8 - 1) = \frac{14}{3} \end{aligned}" />
                <p>
                    となる。両端を結ぶ線分の長さは <InlineMath math="\sqrt{9 + 12} = \sqrt{21} \approx 4.58" /> で、曲線の長さ <InlineMath math="14/3 \approx 4.67" /> より少し短い。
                </p>
            </ContentBox>

            <p className="leading-relaxed">面積、体積、長さのどれも、同じ考え方で積分の式になりました。最後にこの考え方を整理します。</p>

            <ContentBox type="remark" title="積分の応用に共通する考え方">
                <p>
                    求めたい量を、細い部分ごとの量の和に分けます。各部分の量を「（その点での関数の値）<InlineMath math="\times" />（幅 <InlineMath math="\Delta x_i" />）」の形で近似できれば、和はリーマン和になり、分割を細かくした極限は定積分になります。
                    面積では長方形の高さ、体積では断面積、長さでは <InlineMath math="\sqrt{1 + f'^2}" /> が、その「関数の値」にあたります。物理学の仕事や質量なども、同じ方法で積分の式になります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>面積：</strong> 常に上の関数から下の関数を引き算した積分で求める。</li>
                    <li><strong>回転体の体積：</strong> 軸に垂直な平面で切る（円板法）と、<InlineMath math="\displaystyle \pi \int_a^b f(x)^2 \,dx" /> となる。<InlineMath math="y" /> 軸周りにはバウムクーヘン法も使える（Proposition 3.6-2）。</li>
                    <li><strong>球の体積公式</strong>なども、定積分で導ける。</li>
                    <li><strong>曲線の長さ：</strong> 内接する折れ線の長さと平均値の定理から、<InlineMath math="\displaystyle L = \int_a^b \sqrt{1 + \{f'(x)\}^2}\,dx" /> となる（Theorem 3.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
