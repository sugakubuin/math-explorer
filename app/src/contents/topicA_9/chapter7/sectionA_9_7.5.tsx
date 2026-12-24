import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StochasticGradientDescent() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">機械学習などの問題では、目的関数が、多数のデータに対する損失の平均 <InlineMath math="\displaystyle f(x) = \frac{1}{N} \sum_{i=1}^{N} f_i(x)" /> の形をしています。<InlineMath math="N" /> が数百万のとき、勾配 <InlineMath math="\nabla f(x)" /> の計算に、<InlineMath math="N" /> 個の <InlineMath math="\nabla f_i(x)" /> が必要で、最急降下法の 1 回の反復が、非常に高くつきます。</p>

            <p className="leading-relaxed">確率的勾配降下法は、毎回ランダムに 1 つの <InlineMath math="i" /> を選び、<InlineMath math="\nabla f_i(x)" /> だけで進みます。1 回の反復の費用は、<InlineMath math="1/N" /> になります。この節では、この算法が、最小点の近くまで線形収束し、そこで、ステップ幅に比例する大きさの揺らぎが残ることを、証明します。</p>

            <p className="leading-relaxed">以下で、「期待値」とは、次の意味で使います。反復 <InlineMath math="k" /> 回分の、添字の列 <InlineMath math="(i_0, \ldots, i_{k-1})" /> は、<InlineMath math="N^k" /> 通りで、どれも同じ確率で選ばれるとします。確率変数 <InlineMath math="X" /> の期待値 <InlineMath math="\mathbb{E}[X]" /> は、この <InlineMath math="N^k" /> 通りでの、<InlineMath math="X" /> の値の平均です。1 回の抽出に限った期待値は、<InlineMath math="N" /> 個の添字についての平均なので、有限個の値の平均だけを使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率的勾配降下法の定義</h2>

            <p className="leading-relaxed">毎回選ぶ 1 つの勾配は、本当の勾配とは違いますが、平均をとると、本当の勾配に一致します。この性質が、算法が正しい方向に進む理由です。</p>

            <ContentBox type="definition" title="Definition 7.5-1 (確率的勾配降下法)">
                <p><InlineMath math="\displaystyle f = \frac{1}{N} \sum_{i=1}^{N} f_i" /> に対し、初期点 <InlineMath math="x_0" /> と、ステップ幅 <InlineMath math="\alpha_k > 0" /> で、次の反復を行う算法を、<b>確率的勾配降下法</b>（stochastic gradient descent、SGD）という。ここで、<InlineMath math="i_k" /> は、<InlineMath math="\{1, \ldots, N\}" /> から等確率で独立に選ぶ。</p>
                <BlockMath math="x_{k+1} = x_k - \alpha_k \nabla f_{i_k}(x_k)" />
                <p>点 <InlineMath math="x_k" /> を固定したとき、<InlineMath math="\nabla f_{i_k}(x_k)" /> の平均は、<InlineMath math="\displaystyle \frac{1}{N} \sum_i \nabla f_i(x_k) = \nabla f(x_k)" /> である（不偏性）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-1 (2 個の関数の平均)">
                <p><InlineMath math="N = 2" />、<InlineMath math="f_1(x) = x^2/2" />、<InlineMath math="f_2(x) = (x - 2)^2/2" /> とする。<InlineMath math="f = f_1/2 + f_2/2 = (x - 1)^2/2 + 1/2" /> で、最小点は <InlineMath math="x^{*} = 1" /> である。<InlineMath math="x_0 = 1" />、<InlineMath math="\alpha = 1/2" /> から始めると、<InlineMath math="i_0 = 1" /> なら <InlineMath math="x_1 = 1 - \tfrac{1}{2} \cdot 1 = 1/2" />、<InlineMath math="i_0 = 2" /> なら <InlineMath math="x_1 = 1 - \tfrac{1}{2} \cdot (-1) = 3/2" /> である。最小点から始めても、<InlineMath math="\nabla f_i(x^{*}) \ne 0" /> なので、1 回の反復で最小点から離れる。</p>
            </ContentBox>

            <p className="leading-relaxed">収束の解析には、勾配の大きさを、関数値の誤差で抑える、次の補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 7.5-1 (勾配の差の評価)">
                <p><InlineMath math="\varphi" /> が凸で <InlineMath math="L" />-滑らかならば、任意の <InlineMath math="x, y" /> について、次が成り立つ。</p>
                <BlockMath math="\|\nabla \varphi(y) - \nabla \varphi(x)\|^2 \le 2L \left( \varphi(y) - \varphi(x) - \nabla \varphi(x)^{\top} (y - x) \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\psi(z) = \varphi(z) - \nabla \varphi(x)^{\top} z" /> とおく。<InlineMath math="\psi" /> は凸で <InlineMath math="L" />-滑らかで、<InlineMath math="\nabla \psi(x) = 0" /> なので、Theorem 5.2-1 により、<InlineMath math="x" /> は <InlineMath math="\psi" /> の最小点である。Lemma 7.1-1 により、<InlineMath math="\psi(x) \le \psi(y - \nabla \psi(y)/L) \le \psi(y) - \tfrac{1}{2L} \|\nabla \psi(y)\|^2" /> である。<InlineMath math="\nabla \psi(y) = \nabla \varphi(y) - \nabla \varphi(x)" /> を代入して整理すると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束の解析</h2>

            <p className="leading-relaxed">最小点での個々の勾配の大きさの平均 <InlineMath math="\displaystyle \sigma^2 = \frac{1}{N} \sum_i \|\nabla f_i(x^{*})\|^2" /> が、揺らぎの大きさを決めます。<InlineMath math="\sigma^2 = 0" /> は、最小点で、すべての <InlineMath math="f_i" /> が、同時に最小になっている場合です。</p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (SGD の収束)">
                <p>各 <InlineMath math="f_i" /> は凸で <InlineMath math="L" />-滑らかで、<InlineMath math="f" /> は <InlineMath math="m" />-強凸であるとする。固定のステップ幅 <InlineMath math="\alpha \le 1/(2L)" /> の SGD の点列は、すべての <InlineMath math="k" /> で、次を満たす。</p>
                <BlockMath math="\mathbb{E} \|x_k - x^{*}\|^2 \le (1 - \alpha m)^k \|x_0 - x^{*}\|^2 + \frac{2 \alpha \sigma^2}{m}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_k" /> を固定し、<InlineMath math="g = \nabla f_{i_k}(x_k)" /> とする。<InlineMath math="\|x_{k+1} - x^{*}\|^2 = \|x_k - x^{*}\|^2 - 2 \alpha g^{\top} (x_k - x^{*}) + \alpha^2 \|g\|^2" /> の、<InlineMath math="i_k" /> についての平均をとる。不偏性により、<InlineMath math="g" /> の平均は <InlineMath math="\nabla f(x_k)" /> で、強凸性により、次が成り立つ。</p>
                <BlockMath math="\nabla f(x_k)^{\top} (x_k - x^{*}) \ge f(x_k) - f(x^{*}) + \frac{m}{2} \|x_k - x^{*}\|^2" />
                <p className="mt-2">次に、<InlineMath math="\|g\|^2 \le 2 \|\nabla f_{i_k}(x_k) - \nabla f_{i_k}(x^{*})\|^2 + 2 \|\nabla f_{i_k}(x^{*})\|^2" /> である。Lemma 7.5-1 を各 <InlineMath math="f_i" /> に使って平均をとり、<InlineMath math="\nabla f(x^{*}) = 0" /> を使うと、<InlineMath math="\|g\|^2" /> の平均は <InlineMath math="4L (f(x_k) - f(x^{*})) + 2 \sigma^2" /> 以下である。以上を合わせて、<InlineMath math="e_k = \mathbb{E} \|x_k - x^{*}\|^2" />、<InlineMath math="\delta_k = \mathbb{E} [f(x_k) - f(x^{*})]" /> とおくと、次を得る。</p>
                <BlockMath math="e_{k+1} \le (1 - \alpha m) e_k - 2 \alpha (1 - 2 \alpha L) \delta_k + 2 \alpha^2 \sigma^2" />
                <p className="mt-2"><InlineMath math="\alpha \le 1/(2L)" /> なので、<InlineMath math="1 - 2 \alpha L \ge 0" /> で、<InlineMath math="\delta_k \ge 0" /> から、第 2 項は 0 以下である。したがって、<InlineMath math="e_{k+1} \le (1 - \alpha m) e_k + 2 \alpha^2 \sigma^2" /> である。これを繰り返し使い、<InlineMath math="\displaystyle \sum_{j \ge 0} (1 - \alpha m)^j \le 1/(\alpha m)" /> で評価すると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の右辺の第 1 項は、指数関数的に小さくなりますが、第 2 項はステップ幅に比例して、残ります。目標の精度を決めると、必要な反復の回数が、次のように見積もれます。</p>

            <ContentBox type="corollary" title="Corollary 7.5-1 (必要な反復回数)">
                <p>Theorem 7.5-1 の仮定のもとで、<InlineMath math="\varepsilon > 0" /> について、ステップ幅を <InlineMath math="\alpha = \min \{ 1/(2L), \, \varepsilon m / (4 \sigma^2) \}" /> とすると、次を満たす <InlineMath math="k" /> で、<InlineMath math="\mathbb{E} \|x_k - x^{*}\|^2 \le \varepsilon" /> である。</p>
                <BlockMath math="k \ge \frac{1}{\alpha m} \ln \frac{2 \|x_0 - x^{*}\|^2}{\varepsilon}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="2 \alpha \sigma^2 / m \le \varepsilon/2" /> である。また、<InlineMath math="(1 - \alpha m)^k \le e^{-\alpha m k}" /> で、<InlineMath math="k" /> が条件を満たすとき、<InlineMath math="e^{-\alpha m k} \|x_0 - x^{*}\|^2 \le \varepsilon/2" /> である。Theorem 7.5-1 に代入すると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 7.5-1 の問題で、定理と系を、数値で確かめます。</p>

            <ContentBox type="example" title="Example 7.5-2 (揺らぎの大きさ)">
                <p>Example 7.5-1 では、<InlineMath math="L = 1" />、<InlineMath math="m = 1" />、<InlineMath math="\sigma^2 = (1^2 + 1^2)/2 = 1" /> である。<InlineMath math="x_{k+1} - 1 = (1 - \alpha)(x_k - 1) \pm \alpha" /> なので、<InlineMath math="e_{k+1} = (1 - \alpha)^2 e_k + \alpha^2" /> である。<InlineMath math="\alpha = 1/2" />、<InlineMath math="x_0 = 1" /> では、<InlineMath math="e_1 = 1/4" />、<InlineMath math="e_2 = 5/16" /> で、<InlineMath math="e_k" /> は <InlineMath math="\alpha / (2 - \alpha) = 1/3" /> に近づく。これは、定理の上界 <InlineMath math="2 \alpha \sigma^2 / m = 1" /> 以下である。また、<InlineMath math="\varepsilon = 0.01" />、<InlineMath math="x_0 = 3" /> のとき、系のステップ幅は <InlineMath math="\alpha = 0.0025" /> で、<InlineMath math="k \ge 400 \ln 800 \approx 2674" /> 回で足りる。</p>
            </ContentBox>

            <p className="leading-relaxed">SGD の実際の使い方と、拡張を、備考にまとめます。</p>

            <ContentBox type="remark" title="SGD の実際と拡張">
                <p>実際には、1 つでなく、数十個の添字を選んで平均する、ミニバッチが使われます。ミニバッチの大きさを増やすと、揺らぎ <InlineMath math="\sigma^2" /> が小さくなります。Theorem 7.5-1 のように、固定のステップ幅では、揺らぎが残るので、ステップ幅を、反復とともに <InlineMath math="1/k" /> の割合で減らす方法も使われます。この場合、<InlineMath math="\mathbb{E} \|x_k - x^{*}\|^2" /> は <InlineMath math="O(1/k)" /> で減ることが知られています。一方、SVRG や SAG などの分散低減法は、定期的に全体の勾配を計算して、揺らぎを取り除き、強凸な問題で、線形収束を回復します。また、深層学習で使われる Adam などは、勾配の履歴で、ステップ幅を座標ごとに調整する、SGD の変種です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、確率的勾配降下法を導入し、強凸な目的関数に対して、最小点の近くまで、線形収束することを示しました。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>SGD は、毎回ランダムに選んだ 1 つの <InlineMath math="\nabla f_i" /> で進む。1 回の費用は <InlineMath math="1/N" /> で、勾配の平均は本当の勾配に一致する。</li>
                    <li>強凸の場合、固定のステップ幅 <InlineMath math="\alpha \le 1/(2L)" /> で、<InlineMath math="\mathbb{E} \|x_k - x^{*}\|^2" /> は、線形収束して、<InlineMath math="2 \alpha \sigma^2 / m" /> 以下の揺らぎに落ち着く。</li>
                    <li>精度 <InlineMath math="\varepsilon" /> を得るには、ステップ幅を <InlineMath math="O(\varepsilon)" /> にする必要があり、反復回数は <InlineMath math="O(1/\varepsilon)" /> のオーダーである。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
