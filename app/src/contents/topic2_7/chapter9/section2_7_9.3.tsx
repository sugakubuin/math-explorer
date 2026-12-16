import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_3_1 } from '../figures/Figures';

export default function StructureOfAllSolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §9.2 で、ペル方程式には基本解があり、連分数で求められることを示しました。本節では、すべての解が基本解のべきとして得られることを証明し、解全体の構造を決定します。あわせて、解を次々に計算する漸化式と、その応用を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本解のべきによる表示</h2>

            <p>
                解 <InlineMath math="(x, y)" /> を数 <InlineMath math="\alpha = x + y\sqrt{d}" /> と同一視すると、正の解かどうかは <InlineMath math="\alpha" /> の大きさだけで判定できます。
            </p>

            <ContentBox type="lemma" title="Lemma 9.3-1 (正の解の判定)">
                <p><InlineMath math="(x, y)" /> を <InlineMath math="x^2 - dy^2 = 1" /> の解とし、<InlineMath math="\alpha = x + y\sqrt{d}" /> とする。このとき、<InlineMath math="\alpha > 1" /> であることと、<InlineMath math="x > 0" /> かつ <InlineMath math="y > 0" /> であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N(\alpha) = \alpha\alpha' = 1" /> より <InlineMath math="\alpha' = x - y\sqrt{d} = 1/\alpha" /> である。</p>
                <p className="mt-2"><InlineMath math="x, y > 0" /> なら <InlineMath math="x, y \geq 1" /> なので <InlineMath math="\alpha \geq 1 + \sqrt{d} > 1" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\alpha > 1" /> なら <InlineMath math="0 < \alpha' = 1/\alpha < 1" /> である。よって</p>
                <BlockMath math="x = \frac{\alpha + \alpha'}{2} > 0, \quad y = \frac{\alpha - \alpha'}{2\sqrt{d}} > 0" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この判定法と基本解の最小性から、解全体が決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (正の解の構造)">
                <p>基本解を <InlineMath math="(x_1, y_1)" /> とし、<InlineMath math="\varepsilon = x_1 + y_1\sqrt{d}" /> とおく。整数 <InlineMath math="x_n, y_n" /> を <InlineMath math="x_n + y_n\sqrt{d} = \varepsilon^n" /> で定めると、ペル方程式の正の解は</p>
                <BlockMath math="(x_n, y_n) \quad (n = 1, 2, 3, \ldots)" />
                <p className="mt-2">ですべてであり、これらは互いに異なる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 9.1-3 の証明より、<InlineMath math="(x_n, y_n)" /> は互いに異なる正の解である。</p>
                <p className="mt-2">逆に <InlineMath math="(x, y)" /> を正の解とし、<InlineMath math="\alpha = x + y\sqrt{d}" /> とする。Definition 9.2-2 より <InlineMath math="\varepsilon" /> は正の解の中で <InlineMath math="x + y\sqrt{d}" /> が最小なので <InlineMath math="\alpha \geq \varepsilon > 1" /> である。<InlineMath math="\varepsilon^n \to \infty" /> なので</p>
                <BlockMath math="\varepsilon^n \leq \alpha < \varepsilon^{n+1}" />
                <p className="mt-2">となる <InlineMath math="n \geq 1" /> がある。<InlineMath math="\varepsilon\varepsilon' = 1" /> より <InlineMath math="\varepsilon^{-1} = \varepsilon' = x_1 - y_1\sqrt{d} \in \mathbb{Z}[\sqrt{d}]" /> なので、<InlineMath math="\beta = \alpha\varepsilon^{-n} = \alpha(\varepsilon')^n" /> は <InlineMath math="\mathbb{Z}[\sqrt{d}]" /> に属し、Proposition 9.1-2 より <InlineMath math="N(\beta) = N(\alpha)N(\varepsilon')^n = 1" /> である。上の不等式を <InlineMath math="\varepsilon^n" /> で割ると <InlineMath math="1 \leq \beta < \varepsilon" /> である。</p>
                <p className="mt-2"><InlineMath math="\beta > 1" /> なら、Lemma 9.3-1 より <InlineMath math="\beta" /> は正の解を表し、<InlineMath math="\beta < \varepsilon" /> は基本解の最小性に反する。よって <InlineMath math="\beta = 1" />、すなわち <InlineMath math="\alpha = \varepsilon^n" /> であり、表示の一意性から <InlineMath math="(x, y) = (x_n, y_n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="d = 2" /> でべきを計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 9.3-1 (<InlineMath math="d = 2" /> の解)</span>}>
                <p><InlineMath math="\varepsilon = 3 + 2\sqrt{2}" /> について</p>
                <BlockMath math="\begin{aligned} \varepsilon^2 &= 17 + 12\sqrt{2}, \\ \varepsilon^3 &= (17 + 12\sqrt{2})(3 + 2\sqrt{2}) \\ &= 51 + 34\sqrt{2} + 36\sqrt{2} + 48 \\ &= 99 + 70\sqrt{2} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="99^2 - 2 \times 70^2 = 9801 - 9800 = 1" /> であり、<InlineMath math="(99, 70)" /> は3番目に小さい正の解である。Theorem 9.3-1 より、<InlineMath math="(3, 2)" /> と <InlineMath math="(17, 12)" /> の間や <InlineMath math="(17, 12)" /> と <InlineMath math="(99, 70)" /> の間に正の解はない。</p>

            </ContentBox>

            <Figure label="Figure 9.3-1" caption={<>ペル方程式 <InlineMath math="x^2-2y^2=1" /> の正の解 <InlineMath math="(3,2),(17,12),(99,70)" />。双曲線上の格子点として、解が並ぶ。</>}>
                <Fig9_3_1 />
            </Figure>

            <p>
                正の解がわかれば、符号を変えたものや共役をとったものも解なので、整数解全体がわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 9.3-1 (整数解全体)">
                <p><InlineMath math="x^2 - dy^2 = 1" /> の整数解全体は</p>
                <BlockMath math="x + y\sqrt{d} = \pm\varepsilon^n \quad (n \in \mathbb{Z})" />
                <p className="mt-2">で与えられる。ここで <InlineMath math="\varepsilon^0 = 1" />、<InlineMath math="\varepsilon^{-n} = (\varepsilon')^n" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pm\varepsilon^n" /> は <InlineMath math="\mathbb{Z}[\sqrt{d}]" /> に属しノルムが <InlineMath math="1" /> なので、解を表す。</p>
                <p className="mt-2">逆に <InlineMath math="(x, y)" /> を解とし <InlineMath math="\alpha = x + y\sqrt{d}" /> とする。<InlineMath math="y = 0" /> なら <InlineMath math="x = \pm 1" /> で <InlineMath math="\alpha = \pm\varepsilon^0" /> である。<InlineMath math="y \neq 0" /> なら <InlineMath math="x^2 = 1 + dy^2 > 1" /> より <InlineMath math="x \neq 0" /> であり、<InlineMath math="(|x|, |y|)" /> は正の解なので、Theorem 9.3-1 よりある <InlineMath math="n \geq 1" /> で <InlineMath math="|x| + |y|\sqrt{d} = \varepsilon^n" /> である。<InlineMath math="\alpha' = 1/\alpha" /> に注意すると、<InlineMath math="x, y" /> の符号に応じて次のようになる。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="x > 0" />、<InlineMath math="y > 0" /> のとき <InlineMath math="\alpha = \varepsilon^n" /></li>
                    <li><InlineMath math="x > 0" />、<InlineMath math="y < 0" /> のとき <InlineMath math="\alpha' = \varepsilon^n" /> なので <InlineMath math="\alpha = \varepsilon^{-n}" /></li>
                    <li><InlineMath math="x < 0" />、<InlineMath math="y < 0" /> のとき <InlineMath math="-\alpha = \varepsilon^n" /> なので <InlineMath math="\alpha = -\varepsilon^n" /></li>
                    <li><InlineMath math="x < 0" />、<InlineMath math="y > 0" /> のとき <InlineMath math="-\alpha' = \varepsilon^n" /> なので <InlineMath math="\alpha = -\varepsilon^{-n}" /></li>
                </ul>
                <p className="mt-2">いずれも <InlineMath math="\pm\varepsilon^n" />（<InlineMath math="n \in \mathbb{Z}" />）の形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の漸化式と応用</h2>

            <p>
                べき <InlineMath math="\varepsilon^n" /> を毎回展開しなくても、解は漸化式で次々に計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (解の漸化式)">
                <p>Theorem 9.3-1 の <InlineMath math="x_n, y_n" /> は、<InlineMath math="x_0 = 1" />、<InlineMath math="y_0 = 0" /> として、<InlineMath math="n \geq 0" /> について</p>
                <BlockMath math="x_{n+1} = x_1 x_n + d y_1 y_n, \quad y_{n+1} = y_1 x_n + x_1 y_n" />
                <p className="mt-2">をみたす。また3項漸化式</p>
                <BlockMath math="x_{n+2} = 2x_1 x_{n+1} - x_n, \quad y_{n+2} = 2x_1 y_{n+1} - y_n" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon^{n+1} = \varepsilon^n \varepsilon = (x_n + y_n\sqrt{d})(x_1 + y_1\sqrt{d}) = (x_1 x_n + dy_1 y_n) + (y_1 x_n + x_1 y_n)\sqrt{d}" /> であり、表示の一意性から前半の漸化式を得る。</p>
                <p className="mt-2"><InlineMath math="\varepsilon + \varepsilon' = 2x_1" />、<InlineMath math="\varepsilon\varepsilon' = 1" /> なので、<InlineMath math="\varepsilon" /> は <InlineMath math="X^2 - 2x_1 X + 1 = 0" /> の解であり、<InlineMath math="\varepsilon^2 = 2x_1\varepsilon - 1" /> である。両辺に <InlineMath math="\varepsilon^n" /> を掛けると</p>
                <BlockMath math="\varepsilon^{n+2} = 2x_1 \varepsilon^{n+1} - \varepsilon^n" />
                <p className="mt-2">であり、有理部分と <InlineMath math="\sqrt{d}" /> の係数を比べて3項漸化式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                3項漸化式を使うと、掛け算をくり返すより速く解が求まります。
            </p>

            <ContentBox type="example" title={<span>Example 9.3-2 (<InlineMath math="d = 2" /> の解の列)</span>}>
                <p><InlineMath math="x_1 = 3" /> なので <InlineMath math="x_{n+2} = 6x_{n+1} - x_n" />、<InlineMath math="y_{n+2} = 6y_{n+1} - y_n" /> である。<InlineMath math="(x_1, y_1) = (3, 2)" />、<InlineMath math="(x_2, y_2) = (17, 12)" /> から</p>
                <BlockMath math="\begin{aligned} x_3 &= 6 \cdot 17 - 3 = 99, & y_3 &= 6 \cdot 12 - 2 = 70, \\ x_4 &= 6 \cdot 99 - 17 = 577, & y_4 &= 6 \cdot 70 - 12 = 408 \end{aligned}" />
                <p className="mt-2">を得る。<InlineMath math="577^2 - 2 \times 408^2 = 332929 - 332928 = 1" /> と確かめられる。</p>

            </ContentBox>

            <p>
                ペル方程式は、一見無関係な問題の答えにもなります。
            </p>

            <ContentBox type="example" title="Example 9.3-3 (平方数である三角数)">
                <p>三角数 <InlineMath math="n(n+1)/2" /> が平方数 <InlineMath math="m^2" /> になる正の整数 <InlineMath math="n, m" /> を求める。<InlineMath math="n(n+1)/2 = m^2" /> の両辺を <InlineMath math="8" /> 倍して <InlineMath math="1" /> を足すと <InlineMath math="4n^2 + 4n + 1 = 8m^2 + 1" /> なので</p>
                <BlockMath math="(2n + 1)^2 - 2(2m)^2 = 1" />
                <p className="mt-2">である。逆に <InlineMath math="x^2 - 2y^2 = 1" /> の正の解では、<InlineMath math="x^2 = 1 + 2y^2" /> は奇数なので <InlineMath math="x" /> は奇数であり、<InlineMath math="x^2 \equiv 1 \pmod 8" /> より <InlineMath math="2y^2 \equiv 0 \pmod 8" />、すなわち <InlineMath math="y" /> は偶数である。よって正の解 <InlineMath math="(x, y)" /> と <InlineMath math="n = (x - 1)/2" />、<InlineMath math="m = y/2" /> が一対一に対応する。Example 9.3-2 の解から</p>
                <BlockMath math="(n, m) = (1, 1), \ (8, 6), \ (49, 35), \ (288, 204), \ \ldots" />
                <p className="mt-2">を得て、平方数である三角数は <InlineMath math="1, 36, 1225, 41616, \ldots" /> である。例えば <InlineMath math="49 \cdot 50/2 = 1225 = 35^2" /> である。</p>

            </ContentBox>

            <p>
                解全体の構造は、代数的に見ると次のように言い表せます。
            </p>

            <ContentBox type="remark" title="解全体の群構造">
                <p>Proposition 9.1-2 より、ノルムが <InlineMath math="1" /> の <InlineMath math="\mathbb{Z}[\sqrt{d}]" /> の元は掛け算で閉じており、逆元 <InlineMath math="\alpha^{-1} = \alpha'" /> もノルム <InlineMath math="1" /> です。したがって、ペル方程式の解全体は掛け算について群（群論）をなします。Corollary 9.3-1 は、この群が符号 <InlineMath math="\{\pm 1\}" /> と、<InlineMath math="\varepsilon" /> で生成される無限巡回群との直積になることを主張しています。この結果は、代数体の単数群の構造を決定するディリクレの単数定理へと一般化され、より進んだ整数論で扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「解全体の構造」について見てきました。最後に、要点をまとめておきます。次の §9.4 では「関連する不定方程式」を扱います。
            </p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>解 <InlineMath math="(x, y)" /> について、<InlineMath math="x + y\sqrt{d} > 1" /> と <InlineMath math="x, y > 0" /> は同値である（Lemma 9.3-1）。</li>
                    <li>基本解を <InlineMath math="\varepsilon = x_1 + y_1\sqrt{d}" /> とすると、正の解はすべて <InlineMath math="\varepsilon^n" />（<InlineMath math="n \geq 1" />）で与えられる（Theorem 9.3-1）。整数解全体は <InlineMath math="\pm\varepsilon^n" />（<InlineMath math="n \in \mathbb{Z}" />）である（Corollary 9.3-1）。</li>
                    <li>解は <InlineMath math="x_{n+2} = 2x_1 x_{n+1} - x_n" />、<InlineMath math="y_{n+2} = 2x_1 y_{n+1} - y_n" /> の漸化式で計算できる（Proposition 9.3-1）。</li>
                    <li>平方数である三角数の決定のように、ペル方程式に帰着する問題がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
