import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4176 } from '../figures/Figures';

export default function RandomWalkRecurrence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">数直線、平面、空間の格子の上を、でたらめに歩き続けます。出発点にいつか戻ってこられるでしょうか。直感では、時間は無限にあるのだから、いつかは戻りそうに思えます。ところが、ポリヤは1921年に、次元が3以上になると戻れない可能性が正の確率で残ることを示しました。</p>

            <p className="leading-relaxed">前の節の判定法により、問題は、戻る確率の和が発散するかどうかに帰着します。この節では、まず1次元を二項係数の評価で調べ、次にフーリエ解析の考えで、すべての次元をまとめて扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1次元と2次元</h2>

            <p className="leading-relaxed">中央の二項係数を <InlineMath math="u_n = \displaystyle \binom{2n}{n} 4^{-n}" /> と書きます。大きさを初等的に評価できます。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (中央二項係数の評価)">
                <p><InlineMath math="n \geq 1" /> に対して次が成り立つ。</p>
                <BlockMath math="\frac{1}{4n} \leq u_n^2 \leq \frac{1}{2n+1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u_{n+1} = u_n \, (2n+1)/(2n+2)" /> である。<InlineMath math="n = 1" /> では <InlineMath math="u_1^2 = 1/4" /> で成り立つ。上からの評価は <InlineMath math="(2n+1)(2n+3) \leq (2n+2)^2" /> から、下からの評価は <InlineMath math="(2n+1)^2 \geq 4n(n+1)" /> から、帰納的に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価から、1次元の対称な歩みは再帰的だと分かります。偏りがあると事情が変わります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (1次元の歩み)">
                <p>整数上で右へ確率 <InlineMath math="p" />、左へ <InlineMath math="1 - p" /> で動く歩みは、<InlineMath math="p = 1/2" /> なら再帰的で、<InlineMath math="p \neq 1/2" /> なら一時的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p^{(2n)}(0,0) = u_n \, (4p(1-p))^n" /> で、奇数回後は <InlineMath math="0" /> である。<InlineMath math="p = 1/2" /> では <InlineMath math="u_n \geq 1/(2 \sqrt{n})" /> だから和は発散する。<InlineMath math="p \neq 1/2" /> では <InlineMath math="4p(1-p) < 1" /> で、<InlineMath math="u_n \leq 1" /> より等比級数で抑えられる。Theorem 2.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2次元の対称な歩みについても、同じ評価が使えます。</p>

            <ContentBox type="example" title="Example 2.3-1 (2次元の歩み)">
                <p>2次元の歩みの位置を <InlineMath math="(a, b)" /> とすると、<InlineMath math="a + b" /> と <InlineMath math="a - b" /> は、1回ごとに独立に <InlineMath math="\pm 1" /> 動く。よって <InlineMath math="p^{(2n)}(0,0) = u_n^2 \geq 1/(4n)" /> で、和は発散する。2次元の歩みは再帰的である。</p>
            </ContentBox>

            <p className="leading-relaxed">3次元では、座標の回転のような工夫ができません。次の小項目では、別の表示を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポリヤの定理</h2>

            <p className="leading-relaxed">歩みの増分の特性関数を使うと、戻る確率が積分で書けます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (戻る確率の積分表示)">
                <p><InlineMath math="\displaystyle \varphi(\theta) = \frac{1}{d} \sum_{i=1}^{d} \cos \theta_i" />、<InlineMath math="Q = [-\pi, \pi]^d" /> とする。<InlineMath math="d" /> 次元の単純ランダムウォークについて、次が成り立つ。</p>
                <BlockMath math="\sum_{n=0}^{\infty} p^{(2n)}(0,0) = \frac{1}{(2\pi)^d} \int_Q \frac{d\theta}{1 - \varphi(\theta)^2}" />
                <p className="mt-2">両辺は <InlineMath math="\infty" /> となる場合も含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1回の増分の特性関数は <InlineMath math="\varphi(\theta)" /> だから、独立性より <InlineMath math="\mathbb{E}_0[e^{i \theta \cdot X_m}] = \varphi(\theta)^m" /> である。格子点 <InlineMath math="z" /> に対する <InlineMath math="e^{i \theta \cdot z}" /> の <InlineMath math="Q" /> 上の積分は、<InlineMath math="z = 0" /> のとき <InlineMath math="(2\pi)^d" />、それ以外で <InlineMath math="0" /> だから</p>
                <BlockMath math="p^{(2n)}(0,0) = \frac{1}{(2\pi)^d} \int_Q \varphi(\theta)^{2n} \, d\theta" />
                <p className="mt-2">である。被積分関数は非負なので、単調収束定理により和と積分を交換でき、等比級数の和をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右辺の積分が発散するかどうかは、分母が <InlineMath math="0" /> に近づく点の様子で決まります。原点の近くでは、分母は <InlineMath math="|\theta|^2" /> の程度です。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (ポリヤの定理)">
                <p><InlineMath math="d" /> 次元の単純ランダムウォークは、<InlineMath math="d = 1, 2" /> では再帰的で、<InlineMath math="d \geq 3" /> では一時的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|t| \leq \pi" /> で <InlineMath math="2t^2/\pi^2 \leq 1 - \cos t \leq t^2/2" /> である。</p>
                <p className="mt-2"><InlineMath math="d \leq 2" /> のとき、<InlineMath math="1 - \varphi^2 \leq 2(1 - \varphi) \leq |\theta|^2/d" /> である。<InlineMath math="1/|\theta|^2" /> の原点の近くの積分は、<InlineMath math="d = 1" /> では発散する。<InlineMath math="d = 2" /> では、<InlineMath math="\max |\theta_i|" /> が <InlineMath math="2^{-k-1}" /> と <InlineMath math="2^{-k}" /> の間の領域ごとの積分が <InlineMath math="3/2" /> 以上なので発散する。</p>
                <p className="mt-2"><InlineMath math="d \geq 3" /> のとき、<InlineMath math="\theta" /> の全座標に <InlineMath math="\pi" /> を足すと <InlineMath math="\varphi" /> の符号が変わるので、積分は <InlineMath math="\varphi \geq 0" /> の部分の2倍である。そこでは</p>
                <BlockMath math="1 - \varphi^2 \geq 1 - \varphi \geq \frac{2 |\theta|^2}{\pi^2 d}" />
                <p className="mt-2">となる。相加平均と相乗平均の不等式から <InlineMath math="|\theta|^2 \geq 3 |\theta_1 \theta_2 \theta_3|^{2/3}" /> で、<InlineMath math="|t|^{-2/3}" /> は可積分だから、積分は有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の意味を、数値で確かめてみます。</p>

            <ContentBox type="example" title="Example 2.3-2 (次元ごとの和)">
                <p><InlineMath math="1 \leq n \leq 100" /> の <InlineMath math="p^{(2n)}(0,0)" /> の和は、<InlineMath math="d = 1" /> では約 <InlineMath math="10.3" />、<InlineMath math="d = 2" /> では約 <InlineMath math="1.5" /> で、ともに増え続ける。<InlineMath math="d = 3" /> では <InlineMath math="n \geq 1" /> の全部の和が約 <InlineMath math="0.52" /> にとどまる。3次元で原点に戻る確率は約 <InlineMath math="0.34" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>戻る確率の部分和。1次元と2次元では増え続け、3次元では有限の値に近づく。</>}>
                <Fig4176 />
            </Figure>

            <p className="leading-relaxed">3次元で原点に戻る確率が約 <InlineMath math="0.34" /> であることは、<InlineMath math="\rho/(1-\rho) \approx 0.52" /> から分かります。高い次元には、逃げていく方向がたくさんあるのです。</p>

            <ContentBox type="remark" title="角谷の言葉">
                <p>数学者の角谷静夫は、この定理を「酔った人はいつか家に帰れるが、酔った鳥は永遠に迷うかもしれない」と表現したと伝えられています。再帰性は、ブラウン運動やポテンシャル論でも、次元2が境目になります。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで使った方法は、歩幅の分布が一般の場合にも通用します。特性関数の原点の近くの振る舞いが分かれば、再帰性が判定できるのです。平均が0で分散が有限なら、1次元と2次元では再帰的になることが、同じ考えで示されます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単純ランダムウォークは、1次元と2次元で再帰的、3次元以上で一時的である。</li>
                    <li>戻る確率の和は、<InlineMath math="1/(1-\varphi^2)" /> の積分で表される（Theorem 2.3-1）。</li>
                    <li>1次元の偏った歩みは一時的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
