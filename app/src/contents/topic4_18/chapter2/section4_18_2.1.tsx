import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LindebergFellerTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">中心極限定理は、独立な多数の小さな寄与の和が、正規分布に近づくことを述べます。同じ分布に従う確率変数の和だけでなく、分布がそれぞれ違っていてもかまいません。では、どこまで違っていてよいのでしょうか。</p>

            <p className="leading-relaxed">直感的には、どの1つの項も全体に比べて小さければよいはずです。リンデベルグ条件は、この直感を正確に述べたものです。この節では、和の項の分布が <InlineMath math="n" /> とともに変わってよい三角配列という形で定理を述べ、さらに、各項が小さいという前提のもとでは、リンデベルグ条件が避けられないことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角配列とリンデベルグ条件</h2>

            <p className="leading-relaxed">二項分布のポアソン近似のように、項数を増やすと同時に各項の分布も変える場面がよくあります。このような状況を扱うために、行ごとに別の確率変数の組を考えます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (三角配列とリンデベルグ条件)">
                <p>各 <InlineMath math="n" /> に対して独立な確率変数 <InlineMath math="X_{n1}, \ldots, X_{n k_n}" /> があるとき、これを<b>三角配列</b>（triangular array）という。<InlineMath math="E[X_{nk}] = 0" />、<InlineMath math="\sigma_{nk}^2 = E[X_{nk}^2]" />、<InlineMath math="\displaystyle s_n^2 = \sum_k \sigma_{nk}^2 > 0" /> とする。すべての <InlineMath math="\varepsilon > 0" /> で</p>
                <BlockMath math="L_n(\varepsilon) = \frac{1}{s_n^2} \sum_{k} E\big[ X_{nk}^2 ; |X_{nk}| > \varepsilon s_n \big]" />
                <p className="mt-2">が <InlineMath math="0" /> に収束するとき、<b>リンデベルグ条件</b>（Lindeberg condition）を満たすという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (同じ分布の場合)">
                <p><InlineMath math="X_1, X_2, \ldots" /> が独立同分布で平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2 > 0" /> とし、<InlineMath math="X_{nk} = X_k" />（<InlineMath math="k \leq n" />）とする。<InlineMath math="s_n^2 = n \sigma^2" /> だから</p>
                <BlockMath math="L_n(\varepsilon) = \frac{1}{\sigma^2} E\big[ X_1^2 ; |X_1| > \varepsilon \sigma \sqrt{n} \big]" />
                <p className="mt-2">となる。<InlineMath math="E[X_1^2] < \infty" /> なので、優収束定理より <InlineMath math="L_n(\varepsilon) \to 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">条件の意味は、標準偏差の <InlineMath math="\varepsilon" /> 倍を超える大きな値が、分散の合計にほとんど寄与しないということです。この条件のもとで、中心極限定理が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (リンデベルグの定理（三角配列）)">
                <p>三角配列がリンデベルグ条件を満たすならば、<InlineMath math="\displaystyle S_n = \sum_k X_{nk}" /> について次が成り立つ。</p>
                <BlockMath math="\frac{S_n}{s_n} \xrightarrow{d} N(0, 1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_{nk} / s_n" /> を改めて <InlineMath math="X_{nk}" /> とし、<InlineMath math="s_n = 1" /> とする。<InlineMath math="\displaystyle \max_k \sigma_{nk}^2 \leq \varepsilon^2 + L_n(\varepsilon)" /> だから、<InlineMath math="\displaystyle \max_k \sigma_{nk}^2 \to 0" /> である。</p>
                <p className="mt-2">特性関数のテイラー展開の剰余は <InlineMath math="|e^{ix} - 1 - ix + x^2/2| \leq \min(|x|^3 / 6, x^2)" /> を満たす。<InlineMath math="|X_{nk}| \leq \varepsilon" /> と <InlineMath math="|X_{nk}| > \varepsilon" /> に分けると</p>
                <BlockMath math="\begin{aligned} &\sum_k \Big| \varphi_{nk}(t) - 1 + \frac{t^2 \sigma_{nk}^2}{2} \Big| \\ &\quad \leq \frac{\varepsilon |t|^3}{6} + t^2 L_n(\varepsilon) \end{aligned}" />
                <p className="mt-2">となる。また <InlineMath math="\displaystyle \sum_k |e^{-t^2 \sigma_{nk}^2 / 2} - 1 + t^2 \sigma_{nk}^2 / 2| \leq t^4 \max_k \sigma_{nk}^2 / 8" /> である。</p>
                <p className="mt-2">大きい <InlineMath math="n" /> では <InlineMath math="1 - t^2 \sigma_{nk}^2 / 2" /> の絶対値は <InlineMath math="1" /> 以下である。絶対値が <InlineMath math="1" /> 以下の数の積の差は、差の和で抑えられる（3-7 確率論I の Lemma 9.2-1）。したがって <InlineMath math="\displaystyle \prod_k \varphi_{nk}(t)" /> と <InlineMath math="\displaystyle \prod_k e^{-t^2 \sigma_{nk}^2 / 2} = e^{-t^2/2}" /> の差は、上の評価の和以下になる。<InlineMath math="n \to \infty" />、次に <InlineMath math="\varepsilon \to 0" /> とすれば差は <InlineMath math="0" /> に収束する。レヴィの連続性定理より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、各項の大きさが異なる和に適用してみます。</p>

            <ContentBox type="example" title="Example 2.1-2 (重みつきの符号の和)">
                <p><InlineMath math="\eta_k" /> を独立で <InlineMath math="\pm 1" /> を確率 <InlineMath math="1/2" /> ずつでとる変数とし、<InlineMath math="X_{nk} = k \eta_k" />（<InlineMath math="k \leq n" />）とする。<InlineMath math="\displaystyle s_n^2 = \sum k^2 \approx n^3 / 3" /> だから、<InlineMath math="s_n" /> は <InlineMath math="n^{3/2}" /> の大きさである。<InlineMath math="|X_{nk}| \leq n" /> なので、大きい <InlineMath math="n" /> では <InlineMath math="|X_{nk}| > \varepsilon s_n" /> となる項はなく、<InlineMath math="L_n(\varepsilon) = 0" /> である。よって <InlineMath math="S_n / s_n" /> は標準正規分布に収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">条件の必要性</h2>

            <p className="leading-relaxed">次に逆向きを考えます。1つの項が分散の大部分を占める場合には、その項が正規分布であれば、リンデベルグ条件が破れていても中心極限定理が成り立ちます。そのような場合を除くために、各項が一様に小さいという条件を置きます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (フェラーの定理)">
                <p>三角配列が <InlineMath math="\displaystyle \max_k \sigma_{nk}^2 / s_n^2 \to 0" /> を満たし、<InlineMath math="S_n / s_n \xrightarrow{d} N(0,1)" /> ならば、リンデベルグ条件が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s_n = 1" /> としてよい。<InlineMath math="|\varphi_{nk}(t) - 1| \leq t^2 \sigma_{nk}^2 / 2" /> だから、<InlineMath math="z_{nk} = \varphi_{nk}(t) - 1" /> は <InlineMath math="k" /> について一様に <InlineMath math="0" /> に収束し、<InlineMath math="\displaystyle \sum_k |z_{nk}| \leq t^2 / 2" /> である。<InlineMath math="|z| \leq 1/2" /> では <InlineMath math="|\log(1+z) - z| \leq |z|^2" /> だから</p>
                <BlockMath math="\Big| \sum_k \log \varphi_{nk}(t) - \sum_k z_{nk} \Big| \leq \max_k |z_{nk}| \sum_k |z_{nk}| \to 0" />
                <p className="mt-2">となる。仮定より <InlineMath math="\displaystyle \prod_k \varphi_{nk}(t) \to e^{-t^2/2}" /> なので、絶対値の対数をとると <InlineMath math="\displaystyle \sum_k \mathrm{Re}\, z_{nk} \to -t^2/2" /> を得る。<InlineMath math="\displaystyle \sum_k \sigma_{nk}^2 = 1" /> より</p>
                <BlockMath math="\sum_k E\Big[ \cos(t X_{nk}) - 1 + \frac{t^2 X_{nk}^2}{2} \Big] \to 0" />
                <p className="mt-2">である。期待値の中は常に <InlineMath math="0" /> 以上で、<InlineMath math="|X_{nk}| > \varepsilon" /> のときは <InlineMath math="(t^2/2 - 2/\varepsilon^2) X_{nk}^2" /> 以上である。<InlineMath math="t^2 > 4 / \varepsilon^2" /> となる <InlineMath math="t" /> をとると、<InlineMath math="L_n(\varepsilon)" /> の正の定数倍が <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">各項が小さいという仮定を落とすと何が起こるかを、極端な例で確かめます。</p>

            <ContentBox type="example" title="Example 2.1-3 (1つの項が支配する場合)">
                <p><InlineMath math="X_{n1}" /> を標準正規分布、<InlineMath math="k \geq 2" /> の <InlineMath math="X_{nk}" /> を <InlineMath math="0" /> とする。<InlineMath math="S_n / s_n = X_{n1}" /> は常に標準正規分布に従う。しかし <InlineMath math="L_n(\varepsilon) = E[X_{n1}^2 ; |X_{n1}| > \varepsilon]" /> は <InlineMath math="0" /> に収束しない。<InlineMath math="\displaystyle \max_k \sigma_{nk}^2 / s_n^2 = 1" /> なので、Theorem 2.1-2 の仮定は満たされていない。</p>
            </ContentBox>

            <p className="leading-relaxed">実際の問題では、リンデベルグ条件を直接調べるより、高い次数のモーメントを使うほうが簡単なことが多いです。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (リアプノフの条件)">
                <p>ある <InlineMath math="\delta > 0" /> で次が <InlineMath math="0" /> に収束するならば、リンデベルグ条件が成り立つ。</p>
                <BlockMath math="\frac{1}{s_n^{2+\delta}} \sum_k E|X_{nk}|^{2+\delta}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|x| > \varepsilon s_n" /> では <InlineMath math="x^2 \leq |x|^{2+\delta} / (\varepsilon s_n)^{\delta}" /> である。よって <InlineMath math="L_n(\varepsilon)" /> は上の量の <InlineMath math="\varepsilon^{-\delta}" /> 倍以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系は、分散が項ごとに異なる試行の列で威力を発揮します。</p>

            <ContentBox type="example" title="Example 2.1-4 (成功確率が変わる試行)">
                <p><InlineMath math="Y_k" /> が独立で確率 <InlineMath math="p_k" /> で <InlineMath math="1" />、それ以外で <InlineMath math="0" /> とし、<InlineMath math="\displaystyle s_n^2 = \sum p_k (1 - p_k) \to \infty" /> とする。<InlineMath math="X_{nk} = Y_k - p_k" /> は <InlineMath math="|X_{nk}| \leq 1" /> だから <InlineMath math="E|X_{nk}|^3 \leq \sigma_{nk}^2" /> である。よって <InlineMath math="\displaystyle \sum E|X_{nk}|^3 / s_n^3 \leq 1 / s_n \to 0" /> となり、<InlineMath math="\displaystyle \sum (Y_k - p_k) / s_n" /> は標準正規分布に収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの定理が合わせて何を意味するかを述べます。</p>

            <ContentBox type="remark" title="正規分布が現れる理由">
                <p>定理と逆定理を合わせると、各項が小さい三角配列の和が正規分布に近づくのは、どの項も大きな値をとる影響が無視できるとき、かつそのときに限ります。大きな値がまれに起こる寄与が残ると、極限はポアソン分布や、さらに一般の無限分解可能分布になります。この一般の極限は次の章で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">三角配列の定理は、回帰分析の誤差のように重みが標本の大きさとともに変わる和にも、そのまま使えます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>三角配列では、行ごとに分布を変えてよい。</li>
                    <li>リンデベルグ条件のもとで、標準化した和は標準正規分布に収束する。</li>
                    <li>各項が一様に小さければ、リンデベルグ条件は必要でもある。</li>
                    <li>高次モーメントによるリアプノフの条件は、確かめやすい十分条件である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">定理は収束を保証しますが、近似の誤差の大きさは教えてくれません。次の節では、誤差の評価を特性関数から導きます。</p>
        </section>
    );
}
