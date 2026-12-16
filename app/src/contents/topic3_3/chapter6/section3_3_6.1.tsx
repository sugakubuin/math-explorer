import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function BoundedVariation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                微分積分学の基本定理は「微分してから積分すると元に戻る」「積分してから微分すると元に戻る」という2つの主張からなります。ルベーグ積分でこれらがどこまで成り立つかを調べるのがこの章の目標です。その準備として、この節では関数の「振れ幅の総量」である全変動を定め、全変動が有限な関数（有界変動関数）が単調関数の差に分解できることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全変動と有界変動関数</h2>

            <p className="leading-relaxed">
                区間 <InlineMath math="[a, b]" /> の<b>分割</b>とは、有限個の点 <InlineMath math="a = x_0 < x_1 < \dots < x_n = b" /> の組 <InlineMath math="P" /> のことです。分割の各小区間での関数の増減の絶対値を足し合わせ、分割を細かくしたときの上限を考えます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (全変動と有界変動関数)">
                <p><InlineMath math="f : [a, b] \to \mathbb{R}" /> と分割 <InlineMath math="P : a = x_0 < \dots < x_n = b" /> について</p>
                <BlockMath math="V(f, P) = \sum_{i=1}^n |f(x_i) - f(x_{i-1})|" />
                <p>とおき、すべての分割についての上限 <InlineMath math="\displaystyle V_a^b(f) = \sup_P V(f, P)" /> を <InlineMath math="f" /> の <InlineMath math="[a, b]" /> 上の<b>全変動（total variation）</b>という。<InlineMath math="V_a^b(f) < \infty" /> のとき、<InlineMath math="f" /> を<b>有界変動関数（BV 関数、function of bounded variation）</b>という。<InlineMath math="[a, b]" /> 上の有界変動関数全体を <InlineMath math="BV([a, b])" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (全変動の計算)">
                <p>(1) <InlineMath math="f" /> が単調増加ならば、どの分割でも <InlineMath math="|f(x_i) - f(x_{i-1})| = f(x_i) - f(x_{i-1})" /> なので、和は打ち消し合って <InlineMath math="V(f, P) = f(b) - f(a)" /> となる。単調減少の場合も同様で、単調関数では <InlineMath math="V_a^b(f) = |f(b) - f(a)|" /> である。</p>
                <p>(2) <InlineMath math="f(x) = \sin x" /> を <InlineMath math="[0, 2\pi]" /> で考える。分割に点 <InlineMath math="\pi/2" /> と <InlineMath math="3\pi/2" /> を加えても、三角不等式 <InlineMath math="|f(z) - f(x)| \le |f(z) - f(y)| + |f(y) - f(x)|" /> より <InlineMath math="V(f, P)" /> は減らない。加えた後は、<InlineMath math="f" /> が単調な3つの区間 <InlineMath math="[0, \pi/2]" />、<InlineMath math="[\pi/2, 3\pi/2]" />、<InlineMath math="[3\pi/2, 2\pi]" /> ごとに和が打ち消し合うので</p>
                <BlockMath math="V(f, P) \le 1 + 2 + 1 = 4" />
                <p>である。分割 <InlineMath math="0 < \pi/2 < 3\pi/2 < 2\pi" /> でちょうど <InlineMath math="4" /> となるので、<InlineMath math="V_0^{2\pi}(\sin) = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                連続関数であっても、振動が激しいと全変動は無限大になります。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (有界変動でない連続関数)">
                <p><InlineMath math="f(x) = x \sin(1/x)" />（<InlineMath math="0 < x \le 1" />）、<InlineMath math="f(0) = 0" /> とする。<InlineMath math="|f(x)| \le x" /> より <InlineMath math="f" /> は <InlineMath math="0" /> でも連続である。<InlineMath math="x_k = 1/((k + 1/2)\pi)" /> とすると <InlineMath math="\sin(1/x_k) = (-1)^k" /> なので <InlineMath math="f(x_k) = (-1)^k x_k" /> であり、隣り合う2点で符号が逆になる。分割 <InlineMath math="0 < x_N < x_{N-1} < \dots < x_0 < 1" /> をとると</p>
                <BlockMath math="\begin{aligned} V(f, P) &\ge \sum_{k=0}^{N-1} |f(x_k) - f(x_{k+1})| \\ &= \sum_{k=0}^{N-1} (x_k + x_{k+1}) \ge \sum_{k=0}^{N-1} \frac{2}{(2k + 1)\pi} \end{aligned}" />
                <p>である。右辺は調和級数と同様に <InlineMath math="N \to \infty" /> で発散するので、<InlineMath math="V_0^1(f) = \infty" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                全変動は区間について加法的であり、有界変動関数全体はベクトル空間をなします。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (全変動の基本性質)">
                <p>(1) <InlineMath math="a < c < b" /> について <InlineMath math="V_a^b(f) = V_a^c(f) + V_c^b(f)" /> である。</p>
                <p>(2) <InlineMath math="f \in BV([a, b])" /> ならば、すべての <InlineMath math="x \in [a, b]" /> で <InlineMath math="|f(x)| \le |f(a)| + V_a^b(f)" /> であり、<InlineMath math="f" /> は有界である。</p>
                <p>(3) <InlineMath math="f, g \in BV([a, b])" />、<InlineMath math="\alpha \in \mathbb{R}" /> ならば <InlineMath math="f + g" />、<InlineMath math="\alpha f" /> も有界変動であり、<InlineMath math="V_a^b(f + g) \le V_a^b(f) + V_a^b(g)" />、<InlineMath math="V_a^b(\alpha f) = |\alpha| V_a^b(f)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="[a, b]" /> の分割 <InlineMath math="P" /> に点 <InlineMath math="c" /> を加えた分割を <InlineMath math="P'" /> とすると、三角不等式より <InlineMath math="V(f, P) \le V(f, P')" /> である。<InlineMath math="P'" /> は <InlineMath math="[a, c]" /> の分割 <InlineMath math="P_1" /> と <InlineMath math="[c, b]" /> の分割 <InlineMath math="P_2" /> に分かれるので</p>
                <BlockMath math="V(f, P) \le V(f, P_1) + V(f, P_2) \le V_a^c(f) + V_c^b(f)" />
                <p>であり、<InlineMath math="P" /> について上限をとれば <InlineMath math="\le" /> が従う。逆に、<InlineMath math="[a, c]" /> の分割 <InlineMath math="P_1" /> と <InlineMath math="[c, b]" /> の分割 <InlineMath math="P_2" /> を合わせると <InlineMath math="[a, b]" /> の分割になるので、<InlineMath math="V(f, P_1) + V(f, P_2) \le V_a^b(f)" /> である。<InlineMath math="P_1" />、<InlineMath math="P_2" /> について上限をとれば <InlineMath math="\ge" /> が従う。</p>
                <p>(2) <InlineMath math="a < x < b" /> ならば分割 <InlineMath math="a < x < b" /> を、<InlineMath math="x = b" /> ならば分割 <InlineMath math="a < b" /> を考えると、<InlineMath math="|f(x) - f(a)| \le V_a^b(f)" /> である（<InlineMath math="x = a" /> では明らか）。よって <InlineMath math="|f(x)| \le |f(a)| + V_a^b(f)" /> である。</p>
                <p>(3) 各分割で <InlineMath math="V(f + g, P) \le V(f, P) + V(g, P)" />、<InlineMath math="V(\alpha f, P) = |\alpha| V(f, P)" /> が成り立つので、上限をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                変化の速さが一様に抑えられている関数は、有界変動です。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (リプシッツ関数)">
                <p><InlineMath math="f" /> が <InlineMath math="|f(x) - f(y)| \le L|x - y|" /> をみたす（リプシッツ連続である）とする。どの分割でも</p>
                <BlockMath math="V(f, P) \le L \sum_{i=1}^n (x_i - x_{i-1}) = L(b - a)" />
                <p>なので、<InlineMath math="V_a^b(f) \le L(b - a)" /> である。たとえば <InlineMath math="f(x) = |x|" /> は <InlineMath math="L = 1" /> のリプシッツ関数なので、<InlineMath math="V_{-1}^2(f) \le 3" /> である。実際、Proposition 6.1-1 (1) と Example 6.1-1 (1) より</p>
                <BlockMath math="V_{-1}^2(f) = V_{-1}^0(f) + V_0^2(f) = 1 + 2 = 3" />
                <p>であり、評価の等号が成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ジョルダンの分解定理</h2>

            <p className="leading-relaxed">
                単調関数は有界変動であり（Example 6.1-1）、Proposition 6.1-1 (3) より2つの単調増加関数の差も有界変動です。実はその逆が成り立ち、有界変動関数は単調関数の差に限られます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ジョルダンの分解定理)">
                <p><InlineMath math="f \in BV([a, b])" /> ならば、<InlineMath math="[a, b]" /> 上の単調増加関数 <InlineMath math="g, h" /> で <InlineMath math="f = g - h" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x) = V_a^x(f)" />（<InlineMath math="g(a) = 0" />）、<InlineMath math="h = g - f" /> とおく。<InlineMath math="a \le x < y \le b" /> とすると、Proposition 6.1-1 (1) より</p>
                <BlockMath math="g(y) - g(x) = V_x^y(f) \ge |f(y) - f(x)|" />
                <p>である（右辺の不等式は分割 <InlineMath math="x < y" /> を考えればよい）。よって <InlineMath math="g(y) - g(x) \ge 0" /> であり、さらに</p>
                <BlockMath math="h(y) - h(x) = (g(y) - g(x)) - (f(y) - f(x)) \ge 0" />
                <p>である。したがって <InlineMath math="g" /> と <InlineMath math="h" /> は単調増加で、<InlineMath math="f = g - h" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の構成を、<InlineMath math="\sin x" /> について具体的に書き下してみます。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (正弦関数の分解)">
                <p><InlineMath math="f(x) = \sin x" />（<InlineMath math="[0, 2\pi]" /> 上）について、Example 6.1-1 と Proposition 6.1-1 (1) を区間ごとに使うと、<InlineMath math="g(x) = V_0^x(f)" /> は</p>
                <BlockMath math="g(x) = \begin{cases} \sin x & (0 \le x \le \pi/2) \\ 2 - \sin x & (\pi/2 \le x \le 3\pi/2) \\ 4 + \sin x & (3\pi/2 \le x \le 2\pi) \end{cases}" />
                <p>である（区間の境界で値が一致することも確かめられる）。<InlineMath math="h = g - f" /> は</p>
                <BlockMath math="h(x) = \begin{cases} 0 & (0 \le x \le \pi/2) \\ 2 - 2\sin x & (\pi/2 \le x \le 3\pi/2) \\ 4 & (3\pi/2 \le x \le 2\pi) \end{cases}" />
                <p>であり、<InlineMath math="g" /> も <InlineMath math="h" /> も単調増加で、<InlineMath math="\sin x = g(x) - h(x)" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>正弦関数の分解。<InlineMath math="\sin x=g(x)-h(x)" />（<InlineMath math="g(x)=V_0^x(f)" />、<InlineMath math="h=g-f" />）で、<InlineMath math="g" />、<InlineMath math="h" /> はどちらも単調増加である。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">
                単調関数の性質は、分解定理を通して有界変動関数に受け継がれます。まず不連続点について調べます。単調増加関数 <InlineMath math="f" /> は各点で左右の極限 <InlineMath math="f(x-)" />、<InlineMath math="f(x+)" /> をもち、不連続点ではその差（跳び）が正になります。
            </p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (有界変動関数の不連続点)">
                <p><InlineMath math="f \in BV([a, b])" /> の不連続点は高々可算個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="f" /> が単調増加の場合を示す。<InlineMath math="x" /> が不連続点ならば <InlineMath math="f(x-) < f(x+)" /> であり（端点では片側の値を <InlineMath math="f(a)" />、<InlineMath math="f(b)" /> とする）、開区間 <InlineMath math="J_x = (f(x-), f(x+))" /> は空でない。<InlineMath math="x < y" /> ならば <InlineMath math="f(x+) \le f(y-)" /> なので、異なる不連続点の <InlineMath math="J_x" /> は互いに素である。各 <InlineMath math="J_x" /> から有理数を1つ選ぶと、不連続点全体から <InlineMath math="\mathbb{Q}" /> への単射が得られるので、不連続点は高々可算個である。</p>
                <p>一般の場合は、ジョルダンの分解定理（Theorem 6.1-1）より <InlineMath math="f = g - h" /> と書く。<InlineMath math="f" /> の不連続点は <InlineMath math="g" /> か <InlineMath math="h" /> の不連続点なので、高々可算個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                不連続点が可算無限個あり、しかもそれらが集積する例を作れます。
            </p>

            <ContentBox type="example" title="Example 6.1-5 (可算個の跳び)">
                <p><InlineMath math="[0, 1]" /> 上で</p>
                <BlockMath math="f = \sum_{n=1}^\infty 2^{-n} \mathbf{1}_{[1/n, 1]}" />
                <p>とする。各項は単調増加なので <InlineMath math="f" /> も単調増加で、<InlineMath math="0 \le f \le 1" /> である。点 <InlineMath math="1/n" /> の左右で値が変わるのは第 <InlineMath math="n" /> 項だけなので、<InlineMath math="f" /> は <InlineMath math="x = 1/n" /> で跳び <InlineMath math="2^{-n}" /> をもち、それ以外の点 <InlineMath math="x > 0" /> では連続である。また <InlineMath math="0 < x < 1/N" /> ならば <InlineMath math="\displaystyle f(x) \le \sum_{n > N} 2^{-n} = 2^{-N}" /> なので、<InlineMath math="f" /> は <InlineMath math="0" /> で連続である。不連続点 <InlineMath math="\{1/n\}" /> は可算無限個で、<InlineMath math="0" /> に集積する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、全変動の幾何学的な意味に触れておきます。
            </p>

            <ContentBox type="remark" title="全変動と曲線の長さ">
                <p>平面曲線 <InlineMath math="\gamma(t) = (x(t), y(t))" />（<InlineMath math="a \le t \le b" />）の長さは、分割点を結ぶ折れ線の長さ <InlineMath math="\sum |\gamma(t_i) - \gamma(t_{i-1})|" /> の上限として定義されます。<InlineMath math="\max\{|u|, |v|\} \le \sqrt{u^2 + v^2} \le |u| + |v|" /> から、曲線の長さが有限であることは <InlineMath math="x(t)" /> と <InlineMath math="y(t)" /> がともに有界変動であることと同値です。特に関数 <InlineMath math="f" /> のグラフ <InlineMath math="(t, f(t))" /> の長さが有限であることは、<InlineMath math="f" /> が有界変動であることと同値です。Example 6.1-2 の関数のグラフは、連続な曲線でありながら長さが無限大です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「有界変動関数」を学びました。大切な点を次に整理します。続く §6.2 では「絶対連続関数」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分割ごとの増減の絶対値の和の上限を全変動 <InlineMath math="V_a^b(f)" /> といい、有限なとき <InlineMath math="f" /> を有界変動関数という。単調関数とリプシッツ関数は有界変動だが、連続関数でも有界変動とは限らない。</li>
                    <li>全変動は区間について加法的であり、有界変動関数は有界で、ベクトル空間をなす。</li>
                    <li>有界変動関数は2つの単調増加関数の差に書け（ジョルダンの分解定理）、不連続点は高々可算個である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
