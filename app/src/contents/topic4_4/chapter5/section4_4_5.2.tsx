import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_3 } from '../figures/Figures';

export default function BesselRecurrencesAndIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベッセル関数は、隣り合う次数どうしを結ぶ漸化式と、三角関数の積分による表示をもちます。次数が半整数のときは、初等関数で書けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">三角関数には、微分すると互いに移り合うという性質がありました。ベッセル関数では、次数を1つ上げたり下げたりする操作がこれにあたります。この関係があるので、少数の次数から他の次数の値が計算できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">漸化式</h2>

            <ContentBox type="theorem" title="Theorem 5.2-1 (微分の公式)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \bigl(z^\nu J_\nu\bigr)' &= z^\nu J_{\nu-1} \\ \bigl(z^{-\nu}J_\nu\bigr)' &= -z^{-\nu}J_{\nu+1} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>級数を項別に微分する。第1式では <InlineMath math="2m+2\nu = 2(m+\nu)" /> と <InlineMath math="\Gamma(m+\nu+1) = (m+\nu)\Gamma(m+\nu)" /> を使う。第2式では <InlineMath math="m = 0" /> の定数項が消え、<InlineMath math="m = k+1" /> と置き換える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの式を組み合わせると、微分を含まない関係式が得られます。</p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (漸化式)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} J_{\nu-1} + J_{\nu+1} &= \frac{2\nu}{z}\,J_\nu \\ J_{\nu-1} - J_{\nu+1} &= 2\,J_\nu' \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-1 の左辺を展開すると <InlineMath math="J_\nu' + (\nu/z)J_\nu = J_{\nu-1}" />、<InlineMath math="J_\nu' - (\nu/z)J_\nu = -J_{\nu+1}" /> である。差と和をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次数の低い場合を書き下します。</p>

            <ContentBox type="example" title="Example 5.2-1 (低い次数)">
                <p><InlineMath math="\nu = 0" /> の第2式から <InlineMath math="J_0' = -J_1" /> である。第1式から <InlineMath math="J_2 = (2/z)J_1 - J_0" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">漸化式は、数値計算にも使えます。ただし、次数を上げる方向に繰り返すと、誤差が大きく拡大することがあります。大きい次数から下げる方向に計算するのが安全です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">積分表示</h2>

            <ContentBox type="theorem" title="Theorem 5.2-2 (ベッセルの積分とポアソンの積分)">
                <p>(1) 整数 <InlineMath math="n" /> に対し、次が成り立つ。</p>
                <BlockMath math="J_n(z) = \frac1\pi\int_0^\pi\cos(n\theta - z\sin\theta)\,d\theta" />
                <p>(2) <InlineMath math="\mathrm{Re}\,\nu > -1/2" /> のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} J_\nu(z) &= \frac{(z/2)^\nu}{\sqrt{\pi}\,\Gamma(\nu+\frac12)} \\ &\quad\times\int_{-1}^1(1-t^2)^{\nu-1/2}\cos zt\,dt \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Corollary 5.1-1 のフーリエ係数をとると <InlineMath math="\displaystyle J_n = \frac{1}{2\pi}\int_{-\pi}^\pi e^{i(z\sin\theta - n\theta)}d\theta" /> である。指数の偶奇を考えると虚部の寄与は消える。(2) <InlineMath math="\cos zt" /> を展開して項別に積分する。各項はベータ関数で</p>
                <BlockMath math="\begin{aligned} &\int_{-1}^1t^{2m}(1-t^2)^{\nu-1/2}dt \\ &= \frac{\Gamma(m+\frac12)\,\Gamma(\nu+\frac12)}{\Gamma(m+\nu+1)} \end{aligned}" />
                <p>となる。<InlineMath math="\Gamma(m+\tfrac12) = (2m)!\sqrt{\pi}/(4^mm!)" /> を代入すると、<InlineMath math="J_\nu" /> の級数を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積分表示は、大きさの評価にも役立ちます。</p>

            <ContentBox type="example" title="Example 5.2-2 (有界性)">
                <p>(1) の被積分関数の絶対値は、実数 <InlineMath math="x" /> に対して <InlineMath math="1" /> 以下である。よって整数次の <InlineMath math="J_n" /> は実軸上で <InlineMath math="|J_n(x)| \le 1" /> を満たす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積分表示では、次数と変数が積分の中の三角関数に現れるだけです。そのため、大きさの評価や大きな変数での近似に適しています。停留位相法を適用すれば、振動しながら減衰する様子が導けます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">半整数次と球ベッセル関数</h2>

            <ContentBox type="proposition" title={<span>Proposition 5.2-1 (次数が <InlineMath math="\pm1/2" /> の場合)</span>}>
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} J_{1/2}(z) &= \sqrt{\frac{2}{\pi z}}\,\sin z \\ J_{-1/2}(z) &= \sqrt{\frac{2}{\pi z}}\,\cos z \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma(m+\tfrac32) = (2m+1)!\sqrt{\pi}/(2\cdot4^mm!)" /> を級数に代入すると、正弦のテイラー級数が現れる。<InlineMath math="J_{-1/2}" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">漸化式により、すべての半整数次は三角関数と有理式で書けます。球座標の問題では、次の形で使います。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (球ベッセル関数)">
                <p>非負整数 <InlineMath math="n" /> に対し、次の関数を<b>球ベッセル関数</b>という。</p>
                <BlockMath math="j_n(z) = \sqrt{\frac{\pi}{2z}}\,J_{n+1/2}(z)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (0次と1次)">
                <p>Proposition 5.2-1 と漸化式から、<InlineMath math="j_0(z) = \sin z/z" />、<InlineMath math="j_1(z) = \sin z/z^2 - \cos z/z" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>球ベッセル関数 <InlineMath math="j_0" />、<InlineMath math="j_1" />。</>}>
                <Fig5_2_3 />
            </Figure>
            <p className="leading-relaxed">球ベッセル関数には、微分だけで計算する公式があります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (レイリーの公式)">
                <p>球ベッセル関数は、次のように微分の繰り返しで表せる。</p>
                <BlockMath math="j_n(z) = (-z)^n \left(\frac1z\frac{d}{dz}\right)^n\frac{\sin z}{z}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-1 の第2式は <InlineMath math="(z^{-1}d/dz)(z^{-\nu}J_\nu) = -z^{-\nu-1}J_{\nu+1}" /> と書ける。<InlineMath math="\nu = 1/2" /> から始めて <InlineMath math="n" /> 回繰り返し、<InlineMath math="z^{-1/2}J_{1/2} = \sqrt{2/\pi}\,\sin z/z" /> を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加法定理</h2>

            <ContentBox type="proposition" title="Proposition 5.2-3 (加法定理)">
                <p>整数 <InlineMath math="n" /> に対し、次が成り立つ。</p>
                <BlockMath math="J_n(x+y) = \sum_{k=-\infty}^\infty J_k(x)\,J_{n-k}(y)" />
                <p>特に、実数 <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="J_0(x)^2 + 2\sum_{n=1}^\infty J_n(x)^2 = 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>母関数は <InlineMath math="z" /> について指数法則を満たすので、<InlineMath math="x" /> と <InlineMath math="y" /> の展開の積の <InlineMath math="t^n" /> の係数を比べればよい。後半は <InlineMath math="n = 0" />、<InlineMath math="y = -x" /> とする。<InlineMath math="J_{-k}(-x) = J_k(x)" /> と <InlineMath math="J_0(0) = 1" /> を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">加法定理は、和の変数での値を、それぞれの変数での値の積の和に分解します。級数は無限に続きますが、次数が大きい項は急速に小さくなるので、近似計算にも使えます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="回折格子と円形の開口">
                <p>円形の穴を通った光の回折模様は、中心の明るい円とそれを囲む暗い輪からなります。振幅は穴の上の指数関数の積分で、ポアソンの積分表示により <InlineMath math="J_1(x)/x" /> に比例します。最初の暗い輪の位置は <InlineMath math="J_1" /> の最初の零点で決まり、望遠鏡の分解能の限界を与えます。</p>
            </ContentBox>
            <p className="leading-relaxed">半整数次という特別な場合には、ベッセル関数は初等関数になりました。球対称な問題が比較的やさしく解けるのは、このためです。次節では、零点と直交性を調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分の公式から、隣り合う次数の漸化式が得られる（Theorem 5.2-1、Corollary 5.2-1）。</li>
                    <li>整数次はベッセルの積分、一般の次数はポアソンの積分で表せる（Theorem 5.2-2）。</li>
                    <li>半整数次は初等関数で、球ベッセル関数として使う（Proposition 5.2-1、Definition 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
