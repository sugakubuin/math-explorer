import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultidimensionalFourierSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平面の格子模様や結晶の電子密度のように、複数の方向に周期を持つ関数があります。そのような関数は、各変数について周期 <InlineMath math="2\pi" /> を持つ関数、すなわち多次元トーラス上の関数として扱えます。この節では、多重指数を使って多次元のフーリエ級数を定義し、<InlineMath math="L^2" /> 理論が1次元と同様に成り立つことを示します。最後に、トーラス上の偏微分方程式への応用を見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多次元フーリエ係数</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbf{x} = (x_1, \ldots, x_d)" /> と多重指数 <InlineMath math="\mathbf{n} = (n_1, \ldots, n_d) \in \mathbb{Z}^d" /> に対して <InlineMath math="\mathbf{n}\cdot\mathbf{x} = n_1x_1 + \cdots + n_dx_d" /> と書きます。指数関数 <InlineMath math="e^{i\mathbf{n}\cdot\mathbf{x}} = e^{in_1x_1}\cdots e^{in_dx_d}" /> は各変数について周期 <InlineMath math="2\pi" /> を持ちます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (多次元フーリエ係数)">
                <p>各変数について周期 <InlineMath math="2\pi" /> を持つ関数を <InlineMath math="d" /> 次元トーラス <InlineMath math="\mathbb{T}^d = \mathbb{R}^d/(2\pi\mathbb{Z})^d" /> 上の関数と呼ぶ。<InlineMath math="Q = [-\pi, \pi]^d" /> 上で可積分な関数の全体を <InlineMath math="L^1(\mathbb{T}^d)" /> と書く。<InlineMath math="f \in L^1(\mathbb{T}^d)" /> と <InlineMath math="\mathbf{n} \in \mathbb{Z}^d" /> に対して</p>
                <BlockMath math="c_{\mathbf{n}} = \frac{1}{(2\pi)^d}\int_Q f(\mathbf{x})e^{-i\mathbf{n}\cdot\mathbf{x}}\,d\mathbf{x}" />
                <p>を<b>多次元フーリエ係数</b>といい、<InlineMath math="\displaystyle f(\mathbf{x}) \sim \sum_{\mathbf{n}\in\mathbb{Z}^d}c_{\mathbf{n}}e^{i\mathbf{n}\cdot\mathbf{x}}" /> と書く。部分和としては、正方形（立方体）型の</p>
                <BlockMath math="S_N f(\mathbf{x}) = \sum_{\max_j|n_j| \le N}c_{\mathbf{n}}e^{i\mathbf{n}\cdot\mathbf{x}}" />
                <p>を用いる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-1 (<InlineMath math="\cos x\cos y" /> の係数)</span>}>
                <p><InlineMath math="d = 2" />、<InlineMath math="\mathbf{x} = (x, y)" /> とする。オイラーの公式から</p>
                <BlockMath math="\begin{aligned} \cos x\cos y = \frac{1}{4}\big(&e^{i(x+y)} + e^{i(x-y)} \\ &+ e^{i(-x+y)} + e^{-i(x+y)}\big) \end{aligned}" />
                <p>である。各 <InlineMath math="e^{i\mathbf{m}\cdot\mathbf{x}}" /> の係数は <InlineMath math="\mathbf{n} = \mathbf{m}" /> のとき 1、それ以外で 0 なので（積分をフビニの定理で各変数に分け、Proposition 1.1-1 (1) を使う）、<InlineMath math="c_{(1,1)} = c_{(1,-1)} = c_{(-1,1)} = c_{(-1,-1)} = 1/4" /> で他はすべて 0 である。2次元の1つの振動が、格子の4点にスペクトルを持つ。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-2 (<InlineMath math="\sin x + \cos y" /> の係数)</span>}>
                <p><InlineMath math="\sin x = \frac{1}{2i}(e^{ix} - e^{-ix})" /> は <InlineMath math="y" /> によらないので、指数 <InlineMath math="(\pm 1, 0)" /> の成分を持つ。同様に <InlineMath math="\cos y" /> は <InlineMath math="(0, \pm 1)" /> の成分を持つ。よって</p>
                <BlockMath math="c_{(1,0)} = \frac{1}{2i}, \quad c_{(-1,0)} = -\frac{1}{2i}, \quad c_{(0,\pm 1)} = \frac{1}{2}" />
                <p>であり、他はすべて 0 である。1変数の関数の係数は、対応する座標軸上に並ぶ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                変数ごとの関数の積になっている関数では、係数も1次元の係数の積になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (直積型関数の係数)">
                <p><InlineMath math="g, h \in L^1(\mathbb{T})" /> とし、<InlineMath math="f(x, y) = g(x)h(y)" /> とする。このとき <InlineMath math="f \in L^1(\mathbb{T}^2)" /> であり、<InlineMath math="c_{(m,n)}(f) = c_m(g)\,c_n(h)" /> である。<InlineMath math="d" /> 変数でも同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>トネリの定理（測度論）より <InlineMath math="\displaystyle \int_Q|f| = \int|g|\cdot\int|h| < \infty" /> なので <InlineMath math="f \in L^1(\mathbb{T}^2)" /> である。<InlineMath math="e^{-i(mx + ny)} = e^{-imx}e^{-iny}" /> なので、フビニの定理より</p>
                <BlockMath math="\begin{aligned} c_{(m,n)}(f) &= \frac{1}{2\pi}\int_{-\pi}^{\pi}g(x)e^{-imx}dx \\ &\quad \times \frac{1}{2\pi}\int_{-\pi}^{\pi}h(y)e^{-iny}dy \\ &= c_m(g)\,c_n(h) \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                1次元で計算した係数から、2次元の係数がすぐに得られます。
            </p>

            <ContentBox type="example" title={<span>Example 2.4-3 (<InlineMath math="f(x, y) = xy" /> の係数)</span>}>
                <p><InlineMath math="f(x, y) = xy" />（<InlineMath math="-\pi < x, y < \pi" />）とする。Example 1.1-8 より <InlineMath math="x" /> の係数は <InlineMath math="c_m = i(-1)^m/m" />（<InlineMath math="m \neq 0" />）、<InlineMath math="c_0 = 0" /> である。Proposition 2.4-1 より、<InlineMath math="m, n \neq 0" /> のとき</p>
                <BlockMath math="c_{(m,n)} = \frac{i(-1)^m}{m}\cdot\frac{i(-1)^n}{n} = -\frac{(-1)^{m+n}}{mn}" />
                <p>であり、<InlineMath math="m = 0" /> または <InlineMath math="n = 0" /> のとき <InlineMath math="c_{(m,n)} = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多次元パーセバルの等式と応用</h2>

            <p className="leading-relaxed">
                <InlineMath math="Q" /> 上で2乗可積分な関数の全体を <InlineMath math="L^2(\mathbb{T}^d)" /> とし、内積を <InlineMath math="\displaystyle \langle f, g \rangle = (2\pi)^{-d}\int_Q f\bar{g}" /> で定めます。1次元の理論（§1.3）は、次のようにそのまま拡張されます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 2.4-1 (多次元の <InlineMath math="L^2" /> 理論)</span>}>
                <p>(1) <InlineMath math="\{e^{i\mathbf{n}\cdot\mathbf{x}}\}_{\mathbf{n}\in\mathbb{Z}^d}" /> は <InlineMath math="L^2(\mathbb{T}^d)" /> の完全正規直交系である。</p>
                <p>(2) <InlineMath math="f \in L^2(\mathbb{T}^d)" /> ならば <InlineMath math="\|f - S_N f\|_2 \to 0" /> であり、パーセバルの等式</p>
                <BlockMath math="\frac{1}{(2\pi)^d}\int_Q|f(\mathbf{x})|^2\,d\mathbf{x} = \sum_{\mathbf{n}\in\mathbb{Z}^d}|c_{\mathbf{n}}|^2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>直交性</b>：フビニの定理と Proposition 1.1-1 (1) から</p>
                <BlockMath math="\begin{aligned} &\frac{1}{(2\pi)^d}\int_Q e^{i\mathbf{m}\cdot\mathbf{x}}\overline{e^{i\mathbf{n}\cdot\mathbf{x}}}\,d\mathbf{x} \\ &= \prod_{j=1}^d\frac{1}{2\pi}\int_{-\pi}^{\pi}e^{i(m_j - n_j)x_j}dx_j \end{aligned}" />
                <p>であり、これは <InlineMath math="\mathbf{m} = \mathbf{n}" /> のとき 1、それ以外で 0 である。</p>
                <p><b>最良近似</b>：<InlineMath math="\displaystyle \max_j|n_j| \le N" /> の指数関数の一次結合全体を <InlineMath math="T_N" /> とすると、Proposition 1.3-1 と同じ議論で、<InlineMath math="S_N f" /> は <InlineMath math="T_N" /> の中で <InlineMath math="f" /> に最も近く、<InlineMath math="\displaystyle \|f - S_N f\|_2^2 = \|f\|_2^2 - \sum_{\max|n_j|\le N}|c_{\mathbf{n}}|^2" /> である。</p>
                <p><b>一様近似</b>：Lemma 1.3-1 の証明の核 <InlineMath math="k_N" /> を用いて <InlineMath math="K_N(\mathbf{t}) = k_N(t_1)\cdots k_N(t_d)" /> とおく。<InlineMath math="K_N \ge 0" />、平均値は 1 であり、<InlineMath math="K_N" /> は各変数について <InlineMath math="N" /> 次の三角多項式である。各変数について周期的な連続関数 <InlineMath math="g" /> に対して <InlineMath math="\displaystyle P_N(\mathbf{x}) = (2\pi)^{-d}\int_Q g(\mathbf{x} - \mathbf{t})K_N(\mathbf{t})\,d\mathbf{t}" /> は <InlineMath math="T_N" /> に属する。<InlineMath math="\displaystyle \max_j|t_j| \ge \delta" /> となる領域では、ある <InlineMath math="j" /> で <InlineMath math="|t_j| \ge \delta" /> なので、他の因子の平均値が 1 であることから、その領域上の <InlineMath math="(2\pi)^{-d}\int K_N" /> は <InlineMath math="\displaystyle d\cdot\sup_{\delta\le|t|\le\pi}k_N(t)" /> 以下であり、0 に収束する。あとは Lemma 1.3-1 と同様に、<InlineMath math="g" /> の一様連続性を使って <InlineMath math="P_N \to g" />（一様）を得る。</p>
                <p><b>結論</b>：<InlineMath math="(-\pi, \pi)^d" /> にコンパクトな台を持つ連続関数は <InlineMath math="L^2(Q)" /> で稠密であり（測度論）、その周期延長は連続である。Theorem 1.3-1 の証明と同様に、一様近似と最良近似を組み合わせて <InlineMath math="\|f - S_N f\|_2 \to 0" /> を得る。これから完全性が従い、誤差の公式で <InlineMath math="N \to \infty" /> としてパーセバルの等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                直積型の関数では、パーセバルの等式は1次元の等式の積になります。
            </p>

            <ContentBox type="example" title={<span>Example 2.4-4 (<InlineMath math="xy" /> のパーセバルの等式)</span>}>
                <p><InlineMath math="f(x, y) = xy" /> では、左辺は</p>
                <BlockMath math="\frac{1}{4\pi^2}\int_{-\pi}^{\pi}\int_{-\pi}^{\pi}x^2y^2\,dx\,dy = \left(\frac{\pi^2}{3}\right)^2 = \frac{\pi^4}{9}" />
                <p>である。右辺は Example 2.4-3 より</p>
                <BlockMath math="\sum_{m,n\neq 0}\frac{1}{m^2n^2} = \left(2\sum_{m=1}^\infty\frac{1}{m^2}\right)^2 = \left(\frac{\pi^2}{3}\right)^2" />
                <p>であり、<InlineMath math="\sum 1/m^2 = \pi^2/6" /> と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                多次元フーリエ級数の重要な応用は、トーラス上の偏微分方程式です。偏微分は係数への掛け算になるので、方程式が係数ごとの代数方程式に分解されます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (トーラス上の調和関数)">
                <p><InlineMath math="u" /> を各変数について周期 <InlineMath math="2\pi" /> を持つ <InlineMath math="C^2" /> 級関数とする。</p>
                <p>(1) 係数について</p>
                <BlockMath math="c_{\mathbf{n}}(\Delta u) = -|\mathbf{n}|^2c_{\mathbf{n}}(u)" />
                <p>が成り立つ（<InlineMath math="|\mathbf{n}|^2 = n_1^2 + \cdots + n_d^2" />）。</p>
                <p>(2) <InlineMath math="\Delta u = 0" /> ならば <InlineMath math="u" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) フビニの定理で <InlineMath math="x_j" /> についての積分を内側にし、<InlineMath math="x_j" /> について部分積分を2回行う。<InlineMath math="u" /> と <InlineMath math="\partial_ju" /> は <InlineMath math="x_j" /> について周期的なので境界項は消え（Proposition 1.1-3 (3) の証明と同じ）、</p>
                <BlockMath math="c_{\mathbf{n}}(\partial_j^2u) = (in_j)^2c_{\mathbf{n}}(u) = -n_j^2c_{\mathbf{n}}(u)" />
                <p>となる。<InlineMath math="j" /> について足せばよい。</p>
                <p>(2) (1) より <InlineMath math="\mathbf{n} \neq \mathbf{0}" /> で <InlineMath math="c_{\mathbf{n}}(u) = 0" /> である。<InlineMath math="v = u - c_{\mathbf{0}}(u)" /> は係数がすべて 0 なので、パーセバルの等式（Theorem 2.4-1）より <InlineMath math="\|v\|_2 = 0" />、すなわちほとんど至るところ <InlineMath math="v = 0" /> である。<InlineMath math="v" /> は連続なので恒等的に 0 であり、<InlineMath math="u" /> は定数 <InlineMath math="c_{\mathbf{0}}(u)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (1) を使うと、トーラス上のポアソン方程式を係数の割り算で解くことができます。
            </p>

            <ContentBox type="example" title="Example 2.4-5 (トーラス上のポアソン方程式)">
                <p><InlineMath math="\mathbb{T}^2" /> 上で <InlineMath math="-\Delta u = f" />、<InlineMath math="f(x, y) = \cos x\cos 2y" /> を解く。両辺の係数を比べると、Proposition 2.4-2 (1) より <InlineMath math="|\mathbf{n}|^2c_{\mathbf{n}}(u) = c_{\mathbf{n}}(f)" /> である。<InlineMath math="f" /> の係数は <InlineMath math="\mathbf{n} = (\pm 1, \pm 2)" /> で <InlineMath math="1/4" />、他は 0 であり、そこで <InlineMath math="|\mathbf{n}|^2 = 5" /> なので <InlineMath math="c_{(\pm 1, \pm 2)}(u) = 1/20" /> となる。よって</p>
                <BlockMath math="u(x, y) = \frac{1}{5}\cos x\cos 2y + C" />
                <p>である（<InlineMath math="C" /> は任意の定数）。実際 <InlineMath math="-\Delta(\cos x\cos 2y) = (1 + 4)\cos x\cos 2y" /> である。2つの解の差は調和関数なので、Proposition 2.4-2 (2) より解は定数の差を除いて一意である。なお、<InlineMath math="\mathbf{n} = \mathbf{0}" /> の係数を比べると <InlineMath math="c_{\mathbf{0}}(f) = 0" />、すなわち <InlineMath math="f" /> の平均が 0 であることが解の存在に必要である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、多次元に特有の注意を述べます。
            </p>

            <ContentBox type="remark" title="部分和の取り方">
                <p>1次元では部分和の取り方は <InlineMath math="|n| \le N" /> の1通りでしたが、多次元では <InlineMath math="\displaystyle \max_j|n_j| \le N" />（正方形型）、<InlineMath math="|\mathbf{n}| \le R" />（球型）など、さまざまな取り方があります。<InlineMath math="L^2" /> 収束（Theorem 2.4-1）はどの取り方でも成り立ちますが、各点収束や <InlineMath math="L^p" />（<InlineMath math="p \neq 2" />）での収束は取り方によって振る舞いが大きく異なり、球型の部分和は <InlineMath math="d \ge 2" /> では <InlineMath math="L^p" /> で収束しないことがある（フェファーマンの定理）など、1次元にはない難しさがあります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「多次元フーリエ級数」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第3章では「フーリエ変換の基礎」を学びます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多次元トーラス上の関数は、多重指数 <InlineMath math="\mathbf{n} \in \mathbb{Z}^d" /> を用いて <InlineMath math="\sum c_{\mathbf{n}}e^{i\mathbf{n}\cdot\mathbf{x}}" /> と展開される。</li>
                    <li>直積型の関数の係数は1次元の係数の積である。</li>
                    <li><InlineMath math="\{e^{i\mathbf{n}\cdot\mathbf{x}}\}" /> は <InlineMath math="L^2(\mathbb{T}^d)" /> の完全正規直交系であり、パーセバルの等式が成り立つ。</li>
                    <li>ラプラシアンは係数に <InlineMath math="-|\mathbf{n}|^2" /> を掛ける操作になり、トーラス上の調和関数は定数に限られる。ポアソン方程式は係数の割り算で解ける。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
