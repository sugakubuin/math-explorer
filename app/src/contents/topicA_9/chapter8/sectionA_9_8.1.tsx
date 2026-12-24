import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NewtonMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第7章の一階法は、勾配だけを使い、関数の曲がり方（曲率）を考えませんでした。そのため、条件数が大きい問題で、収束が遅くなりました。この章では、ヘッセ行列、すなわち二階微分も使う、二階法を調べます。その代表が、ニュートン法です。</p>

            <p className="leading-relaxed">ニュートン法は、現在の点で、目的関数を 2 次関数で近似し、その最小点に、一気に移ります。この節では、この考え方から算法を導入し、2 次関数では 1 回で最小点に着くこと、座標の取り方によらないこと（アフィン不変性）を示します。局所的な収束の速さは次の節で、大域的な収束の工夫は、その次の節で調べます。以下では、ヘッセ行列 <InlineMath math="\nabla^2 f(x)" /> を <InlineMath math="H(x)" /> と、勾配 <InlineMath math="\nabla f(x)" /> を <InlineMath math="g(x)" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ニュートン法の定義</h2>

            <p className="leading-relaxed">点 <InlineMath math="x" /> の近くで、<InlineMath math="f" /> を 2 次のテイラー展開で近似します。</p>

            <BlockMath math="f(x + d) \approx q(d) = f(x) + g(x)^{\top} d + \tfrac{1}{2} d^{\top} H(x) d" />

            <p className="leading-relaxed">ヘッセ行列が正定値ならば、この 2 次関数 <InlineMath math="q" /> は、ただ 1 つの最小点をもちます。その最小点だけ進む方法が、ニュートン法です。同じ式は、方程式 <InlineMath math="\nabla f(x) = 0" /> を解く、ニュートン法（接線の零点で更新する方法）でもあります。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (ニュートン法)">
                <p>2 回連続微分可能な <InlineMath math="f" /> と、初期点 <InlineMath math="x_0" /> に対し、ヘッセ行列が可逆である間、次の反復で点列を定める算法を、<b>ニュートン法</b>（Newton's method）という。</p>
                <BlockMath math="x_{k+1} = x_k + d_k, \qquad d_k = -H(x_k)^{-1} g(x_k)" />
                <p><InlineMath math="d_k" /> を、<b>ニュートン方向</b>（ニュートンステップ）という。実際には、逆行列を作らずに、連立 1 次方程式 <InlineMath math="H(x_k) d_k = -g(x_k)" /> を解いて求める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (1 変数のニュートン法)">
                <p><InlineMath math="f(x) = e^x - 2x" /> は、<InlineMath math="f'(x) = e^x - 2" />、<InlineMath math="f''(x) = e^x" /> で、最小点は <InlineMath math="x^{*} = \ln 2 \approx 0.693147" /> である。更新は、<InlineMath math="x_{k+1} = x_k - 1 + 2 e^{-x_k}" /> で、<InlineMath math="x_0 = 1" /> から、次のようになる。</p>
                <BlockMath math="\begin{aligned} x_1 &\approx 0.735759, & |x_1 - x^{*}| &\approx 4.3 \times 10^{-2} \\ x_2 &\approx 0.694042, & |x_2 - x^{*}| &\approx 9.0 \times 10^{-4} \\ x_3 &\approx 0.693148, & |x_3 - x^{*}| &\approx 4.0 \times 10^{-7} \end{aligned}" />
                <p>誤差の桁数が、反復ごとに、ほぼ 2 倍に増えている。</p>
            </ContentBox>

            <p className="leading-relaxed">ニュートン方向が、2 次近似の最小点であることを、確かめます。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (2 次近似の最小化)">
                <p><InlineMath math="H(x)" /> が正定値ならば、2 次近似 <InlineMath math="q(d)" /> は、ニュートン方向 <InlineMath math="d = -H(x)^{-1} g(x)" /> で、最小値 <InlineMath math="f(x) - \tfrac{1}{2} g(x)^{\top} H(x)^{-1} g(x)" /> をとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q" /> は、ヘッセ行列 <InlineMath math="H(x)" /> が正定値なので、強凸な 2 次関数で、Theorem 5.2-1 により、勾配 <InlineMath math="g(x) + H(x) d = 0" /> の点が最小点である。これは <InlineMath math="d = -H(x)^{-1} g(x)" /> で、代入すると、<InlineMath math="q(d) = f(x) - g^{\top} H^{-1} g + \tfrac{1}{2} g^{\top} H^{-1} g = f(x) - \tfrac{1}{2} g^{\top} H^{-1} g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">目的関数が 2 次関数ならば、2 次近似が、もとの関数に一致します。そのため、ニュートン法は、1 回で最小点に着きます。</p>

            <ContentBox type="proposition" title="Proposition 8.1-2 (2 次関数でのニュートン法)">
                <p><InlineMath math="f(x) = \tfrac{1}{2} x^{\top} Q x - b^{\top} x" />（<InlineMath math="Q" /> は対称な正定値行列）に、ニュートン法を適用すると、任意の <InlineMath math="x_0" /> から、<InlineMath math="x_1 = Q^{-1} b = x^{*}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x_0) = Q x_0 - b" />、<InlineMath math="H = Q" /> なので、<InlineMath math="x_1 = x_0 - Q^{-1} (Q x_0 - b) = Q^{-1} b" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第7章で調べた最急降下法と比べてみます。</p>

            <ContentBox type="example" title="Example 8.1-2 (最急降下法との比較)">
                <p>Example 7.1-1 の <InlineMath math="f(x) = \tfrac{1}{2} (x_1^2 + 4 x_2^2)" />、<InlineMath math="x_0 = (4, 1)" /> では、<InlineMath math="g = (4, 4)" />、<InlineMath math="H^{-1} = \operatorname{diag}(1, 1/4)" /> で、<InlineMath math="x_1 = (4, 1) - (4, 1) = (0, 0)" /> となり、1 回で最小点に着く。最急降下法は、無限回の反復でも、第 1 成分が 0 になりきらない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ニュートン減少量とアフィン不変性</h2>

            <p className="leading-relaxed">ニュートン方向への進みやすさを測る量として、2 次近似が予測する関数値の減少量を使います。これは、算法を止める基準としても、また、次の節の収束解析でも、使われます。</p>

            <ContentBox type="definition" title="Definition 8.1-2 (ニュートン減少量)">
                <p>ヘッセ行列が正定値であるとき、次の量を、点 <InlineMath math="x" /> での<b>ニュートン減少量</b>（Newton decrement）という。</p>
                <BlockMath math="\lambda(x) = \sqrt{g(x)^{\top} H(x)^{-1} g(x)}" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-3 (ニュートン減少量の計算)">
                <p>Example 8.1-1 の関数の <InlineMath math="x = 1" /> では、<InlineMath math="g = e - 2" />、<InlineMath math="H = e" /> で、<InlineMath math="\lambda(1)^2 = (e - 2)^2 / e \approx 0.1898" /> である。2 次近似が予測する減少量は <InlineMath math="\lambda^2 / 2 \approx 0.0949" /> で、実際の減少量は <InlineMath math="f(1) - f(x_1) \approx 0.7183 - 0.6155 = 0.1027" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ニュートン方向は、勾配と鈍角をなします。したがって、小さく進めば、関数の値が必ず減ります。</p>

            <ContentBox type="proposition" title="Proposition 8.1-3 (ニュートン方向の性質)">
                <p><InlineMath math="H(x)" /> が正定値で、<InlineMath math="g(x) \ne 0" /> ならば、ニュートン方向 <InlineMath math="d" /> は、次を満たす。</p>
                <BlockMath math="g(x)^{\top} d = -\lambda(x)^2 < 0, \qquad d^{\top} H(x) d = \lambda(x)^2" />
                <p>特に、<InlineMath math="d" /> は降下方向である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = -H^{-1} g" /> から、<InlineMath math="g^{\top} d = -g^{\top} H^{-1} g = -\lambda^2" /> である。また、<InlineMath math="H d = -g" /> なので、<InlineMath math="d^{\top} H d = -d^{\top} g = \lambda^2" /> である。<InlineMath math="H^{-1}" /> は正定値で、<InlineMath math="g \ne 0" /> なので、<InlineMath math="\lambda^2 > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最急降下法は、座標軸のとり方（変数のスケーリング）に、大きく影響されます。ニュートン法は、そうではありません。変数を、可逆な 1 次変換で置き換えても、ニュートン法の点列は、同じ変換で対応します。</p>

            <ContentBox type="proposition" title="Proposition 8.1-4 (アフィン不変性)">
                <p><InlineMath math="A" /> を可逆な行列とし、<InlineMath math="\tilde{f}(y) = f(A y)" /> とする。<InlineMath math="f" /> のニュートン法の点列 <InlineMath math="x_k" /> と、<InlineMath math="\tilde{f}" /> の、初期点 <InlineMath math="y_0 = A^{-1} x_0" /> からのニュートン法の点列 <InlineMath math="y_k" /> について、すべての <InlineMath math="k" /> で、<InlineMath math="x_k = A y_k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = A y" /> とする。合成関数の微分により、<InlineMath math="\nabla \tilde{f}(y) = A^{\top} g(x)" />、<InlineMath math="\nabla^2 \tilde{f}(y) = A^{\top} H(x) A" /> である。<InlineMath math="\tilde{f}" /> のニュートン方向は、<InlineMath math="\tilde{d} = -(A^{\top} H A)^{-1} A^{\top} g = -A^{-1} H^{-1} g" /> で、<InlineMath math="A \tilde{d} = -H^{-1} g = d" /> である。よって、<InlineMath math="A (y + \tilde{d}) = x + d" /> で、帰納法により主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 8.1-2 の問題で、座標の取り方を変えても、結果が変わらないことを確かめます。</p>

            <ContentBox type="example" title="Example 8.1-4 (変数のスケーリング)">
                <p><InlineMath math="A = \operatorname{diag}(1, 1/2)" /> とすると、<InlineMath math="\tilde{f}(y) = f(y_1, y_2/2) = \tfrac{1}{2} (y_1^2 + y_2^2)" /> で、条件数が 1 の問題になる。初期点は <InlineMath math="y_0 = (4, 2)" /> で、<InlineMath math="\tilde{f}" /> のニュートン法は、1 回で <InlineMath math="y_1 = 0" /> に着く。これは、<InlineMath math="x_1 = A y_1 = 0" /> に対応する。一方、最急降下法は、<InlineMath math="f" /> と <InlineMath math="\tilde{f}" /> で、まったく違う点列を作り、<InlineMath math="\tilde{f}" /> では、ステップ幅 1 で 1 回で着く。</p>
            </ContentBox>

            <p className="leading-relaxed">ニュートン法の長所と短所を、備考にまとめます。</p>

            <ContentBox type="remark" title="ニュートン法の長所と短所">
                <p>ニュートン法は、アフィン不変なので、条件数の影響を受けず、最小点の近くでは、非常に速く収束します（次の節）。一方、各反復で、<InlineMath math="n \times n" /> の連立 1 次方程式を解く必要があり、費用は <InlineMath math="O(n^3)" /> です。ヘッセ行列が正定値でない点では、ニュートン方向が降下方向でなくなることがあり、極大点や鞍点にも収束します。たとえば <InlineMath math="f(x) = -x^2" /> では、ニュートン法は、1 回で、極大点 <InlineMath math="x = 0" /> に着きます。また、初期点が最小点から遠いと、発散することもあります。これらの短所を直す方法は、§8.3 と §8.4 で調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ニュートン法を、2 次近似の最小点に進む算法として導入しました。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ニュートン法は、<InlineMath math="x_{k+1} = x_k - H(x_k)^{-1} g(x_k)" /> で、2 次近似の最小点に進む。2 次関数では 1 回で最小点に着く。</li>
                    <li>ニュートン減少量 <InlineMath math="\lambda(x)^2 = g^{\top} H^{-1} g" /> は、2 次近似の予測する減少量の 2 倍で、ニュートン方向は、<InlineMath math="g^{\top} d = -\lambda^2" /> を満たす降下方向である。</li>
                    <li>ニュートン法は、変数の可逆な 1 次変換に対して不変である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
