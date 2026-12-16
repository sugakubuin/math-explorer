import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ModularTransformationOfTheta() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">テータ関数には、<InlineMath math="\tau" /> を <InlineMath math="-1/\tau" /> に取り替える変換公式があります。格子の基底を入れ替える操作に対応し、<InlineMath math="|q|" /> が <InlineMath math="1" /> に近いときの値を、<InlineMath math="|q|" /> が小さいときの値に変換します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed"><InlineMath math="\tau = it" /> で <InlineMath math="t" /> が小さいと、<InlineMath math="q" /> は <InlineMath math="1" /> に近く、級数の収束は遅くなります。ところが <InlineMath math="-1/\tau = i/t" /> では、対応する <InlineMath math="q" /> は非常に小さくなります。変換公式は、遅い級数を速い級数に取り替える道具です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアソンの和公式</h2>
            <p className="leading-relaxed">証明の道具は、関数の整数点での和を、積分の値を係数とする級数に書き換える公式です。係数に現れる <InlineMath math="\hat{f}" /> はフーリエ変換と呼ばれますが、ここでは定義の積分だけを使います。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (ポアソンの和公式)">
                <p><InlineMath math="f" /> は帯 <InlineMath math="|\mathrm{Im}\,z| < a" /> で正則で、定数 <InlineMath math="C" /> により帯の中で <InlineMath math="|f(x + iy)| \le C/(1 + x^2)" /> を満たすとする。<InlineMath math="\displaystyle \hat{f}(\xi) = \int_{-\infty}^\infty f(x)e^{-2\pi ix\xi}dx" /> とすると、実数 <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="\sum_{n \in \mathbb{Z}}f(n + x) = \sum_{k \in \mathbb{Z}}\hat{f}(k)\,e^{2\pi ikx}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle F(z) = \sum_n f(n + z)" /> は仮定より帯の中で広義一様収束し、周期 <InlineMath math="1" /> の正則関数になる。よって <InlineMath math="F(z) = G(e^{2\pi iz})" /> となる、円環の上の正則関数 <InlineMath math="G" /> がある。<InlineMath math="G" /> のローラン展開（3-2 複素解析I の Theorem 6.1-1）より、<InlineMath math="F" /> は実軸上で一様収束する級数 <InlineMath math="\displaystyle \sum c_ke^{2\pi ikx}" /> に展開され、係数は次で与えられる。</p>
                <BlockMath math="\begin{aligned} c_k &= \int_0^1F(x)e^{-2\pi ikx}dx \\ &= \int_{-\infty}^\infty f(x)e^{-2\pi ikx}dx \end{aligned}" />
                <p>2行目では項別に積分し、<InlineMath math="n" /> ごとの区間をつなげた。よって <InlineMath math="c_k = \hat{f}(k)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この公式を、ガウス関数に適用します。</p>

            <ContentBox type="example" title="Example 6.3-1 (ガウス関数)">
                <p><InlineMath math="f(z) = e^{-\pi z^2/t}" />（<InlineMath math="t > 0" />）は Theorem 6.3-1 の仮定を満たす。指数を平方完成し、コーシーの定理で積分路を平行移動すると</p>
                <BlockMath math="\begin{aligned} \hat{f}(\xi) &= e^{-\pi t\xi^2} \\ &\quad \times \int_{-\infty}^\infty e^{-\pi(x + it\xi)^2/t}dx \\ &= \sqrt{t}\,e^{-\pi t\xi^2} \end{aligned}" />
                <p>となる。よって次の等式が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\sum_ne^{-\pi(n+x)^2/t} \\ &= \sqrt{t}\sum_ke^{-\pi tk^2 + 2\pi ikx} \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed">右辺はテータ関数 <InlineMath math="\theta_3(x, it)" /> そのものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ガウス関数は、フーリエ変換してもガウス関数になるという特別な性質をもちます。この性質があるので、和公式の両辺が同じ形の級数になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">変換公式</h2>
            <p className="leading-relaxed">以下、<InlineMath math="\sqrt{-i\tau}" /> は、<InlineMath math="\tau = it" /> のとき <InlineMath math="\sqrt{t} > 0" /> となる分枝とします。</p>

            <ContentBox type="theorem" title={<span>Theorem 6.3-2 (<InlineMath math="\theta_3" /> の変換公式)</span>}>
                <p><InlineMath math="v \in \mathbb{C}" />、<InlineMath math="\tau \in \mathbb{H}" /> に対して次が成り立つ。</p>
                <BlockMath math="\theta_3\left(\frac{v}{\tau}, -\frac1\tau\right) = \sqrt{-i\tau}\;e^{\pi iv^2/\tau}\,\theta_3(v, \tau)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\tau = it" />、<InlineMath math="v" /> を実数とする。Example 6.3-1 の左辺の2乗を展開すると</p>
                <BlockMath math="\sqrt{t}\,\theta_3(v, it) = e^{-\pi v^2/t}\sum_ne^{-\pi n^2/t - 2\pi nv/t}" />
                <p>となる。右辺の和は <InlineMath math="\theta_3(v/\tau, -1/\tau)" /> に等しい。整理すると公式を得る。両辺は <InlineMath math="v" /> と <InlineMath math="\tau" /> の正則関数なので、一致の定理により一般の場合も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">半周期のずらしと組み合わせると、他の3つの公式も得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (他の変換公式)">
                <p><InlineMath math="\tau' = -1/\tau" />、<InlineMath math="A = \sqrt{-i\tau}\,e^{\pi iv^2/\tau}" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \theta_1(v/\tau, \tau') &= -iA\,\theta_1(v, \tau) \\ \theta_2(v/\tau, \tau') &= A\,\theta_4(v, \tau) \\ \theta_4(v/\tau, \tau') &= A\,\theta_2(v, \tau) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta_4(w) = \theta_3(w + 1/2)" /> より、Theorem 6.3-2 の <InlineMath math="v" /> を <InlineMath math="v + \tau/2" /> に置き換え、Proposition 6.1-1 を使うと第3式を得る。第3式の <InlineMath math="\tau" /> と <InlineMath math="\tau'" /> の役割を入れ替えると第2式になる。第1式は、第2式の <InlineMath math="v" /> を <InlineMath math="v - \tau/2" /> に置き換えて同様に計算する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">4つの関数は、この変換で互いに入れ替わります。どれがどれに移るかは、零点である半周期が、基底の取り替えでどう入れ替わるかに対応しています。係数 <InlineMath math="A" /> はすべてに共通なので、比をとると打ち消し合います。</p>

            <p className="leading-relaxed"><InlineMath math="\tau" /> を <InlineMath math="\tau + 1" /> にする変換は、級数からすぐにわかります。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (平行移動の変換)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \theta_3(v, \tau + 1) &= \theta_4(v, \tau) \\ \theta_2(v, \tau + 1) &= e^{\pi i/4}\,\theta_2(v, \tau) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q" /> が <InlineMath math="-q" />、<InlineMath math="q^{1/4}" /> が <InlineMath math="e^{\pi i/4}q^{1/4}" /> に変わる。<InlineMath math="n^2" /> と <InlineMath math="n" /> の偶奇が等しいので第1式が、<InlineMath math="(n + 1/2)^2 = n(n+1) + 1/4" /> で <InlineMath math="n(n+1)" /> が偶数なので第2式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\tau \mapsto -1/\tau" /> と <InlineMath math="\tau \mapsto \tau + 1" /> は <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> を生成するので、すべての基底変換の公式がこれで得られます。</p>

            <ContentBox type="example" title="Example 6.3-2 (収束の加速)">
                <p><InlineMath math="v = 0" />、<InlineMath math="\tau = it" /> とすると <InlineMath math="\theta_3(0, i/t) = \sqrt{t}\,\theta_3(0, it)" /> である。<InlineMath math="t = 0.01" /> では右辺の級数は多数の項が必要だが、左辺は <InlineMath math="1 + 2e^{-100\pi} + \cdots" /> で、<InlineMath math="\theta_3(0, 0.01i) \approx 10" /> とわかる。</p>
            </ContentBox>
            <p className="leading-relaxed">分枝の選び方には注意が必要です。平方根の符号を誤ると、公式全体の符号が変わります。虚軸上で正の値になる分枝を基準にし、そこから解析的に延長すると考えれば、迷うことはありません。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ゼータ関数の関数等式">
                <p>Example 6.3-2 の等式をメリン変換すると、リーマンのゼータ関数の関数等式が得られます。リーマン自身が用いた証明です。テータ関数の変換則は、解析的数論の基本的な道具で、解析的数論で再び登場します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ポアソンの和公式は、整数点での和とフーリエ変換の和を結ぶ（Theorem 6.3-1）。</li>
                    <li><InlineMath math="\tau \mapsto -1/\tau" /> で、<InlineMath math="\theta_3" /> は <InlineMath math="\sqrt{-i\tau}" /> と指数関数の因子を除いて不変である（Theorem 6.3-2）。</li>
                    <li>他のテータ関数の変換と <InlineMath math="\tau \mapsto \tau + 1" /> の変換も得られる（Corollary 6.3-1、Proposition 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
