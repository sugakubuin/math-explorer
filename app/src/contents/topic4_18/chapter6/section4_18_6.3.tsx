import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41822 } from '../figures/Figures';

export default function DomainsOfAttractionForMaxima() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">極限の型が3つに限られることがわかりました。実際のデータ解析では、与えられた分布がどの型に対応するのかを知る必要があります。裾がべきで減衰するのか、指数的に減衰するのか、有限の上限があるのかによって、答えが分かれます。</p>

            <p className="leading-relaxed">この節では、それぞれの型の吸引域に対する必要十分条件を証明します。十分性は定義の計算で確かめられます。必要性を示すには、裾の確率の逆関数にあたる分位点の関数を調べます。以下では <InlineMath math="\bar{F}(x) = 1 - F(x)" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分位点の関数</h2>

            <p className="leading-relaxed"><InlineMath math="n (1 - F(u)) = 1" /> となる水準 <InlineMath math="u" /> は、<InlineMath math="n" /> 回の観測で平均1回超える高さです。これを <InlineMath math="U(n)" /> とします。</p>

            <BlockMath math="U(s) = \inf \{ x : \bar{F}(x) \leq 1/s \} \qquad (s > 1)" />

            <ContentBox type="lemma" title="Lemma 6.3-1 (分位点の収束)">
                <p><InlineMath math="F \in D(G)" /> で <InlineMath math="G" /> が3つの極値分布のいずれかであり、正規化定数が <InlineMath math="a_n" />、<InlineMath math="b_n" /> とする。<InlineMath math="Q(y)" /> を <InlineMath math="-\log G(x) = 1/y" /> の解とすると、<InlineMath math="y > 0" /> で次が成り立つ。<InlineMath math="[s]" /> は整数部分である。</p>
                <BlockMath math="\lim_{s \to \infty} \frac{U(sy) - b_{[s]}}{a_{[s]}} = Q(y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U(sy) \leq a_n x + b_n" /> は <InlineMath math="sy \, \bar{F}(a_n x + b_n) \leq 1" /> と同値である。<InlineMath math="n = [s]" /> で左辺は <InlineMath math="-y \log G(x)" /> に収束する。よって <InlineMath math="x > Q(y)" /> では大きい <InlineMath math="s" /> で成り立ち、<InlineMath math="x < Q(y)" /> では成り立たない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の内容を、3つの型のそれぞれについて書き下しておきます。</p>

            <ContentBox type="example" title="Example 6.3-1 (3つの場合の分位点)">
                <p>グンベル分布では <InlineMath math="Q(y) = \log y" />、フレシェ分布では <InlineMath math="Q(y) = y^{1/\alpha}" />、ワイブル分布では <InlineMath math="Q(y) = -y^{-1/\alpha}" /> である。指数分布では <InlineMath math="U(s) = \log s" /> で、<InlineMath math="U(sy) - \log [s]" /> は <InlineMath math="\log y" /> に収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フレシェ型とワイブル型</h2>

            <p className="leading-relaxed">べき型の裾はフレシェ型に、有限の右端点の近くでべきに近づく分布はワイブル型に対応します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (フレシェ型の吸引域)">
                <p><InlineMath math="F \in D(\Phi_{\alpha})" /> であるための必要十分条件は、<InlineMath math="x_F = \infty" /> で <InlineMath math="\bar{F}" /> が指数 <InlineMath math="-\alpha" /> の正則変動関数であることである。このとき <InlineMath math="a_n = U(n)" />、<InlineMath math="b_n = 0" /> にとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性を示す。正則変動より <InlineMath math="n \bar{F}(a_n) \to 1" /> となるので、<InlineMath math="x > 0" /> で <InlineMath math="n \bar{F}(a_n x) \to x^{-\alpha}" /> である。<InlineMath math="x \leq 0" /> では <InlineMath math="F(a_n x)^n \to 0" /> である。</p>
                <p className="mt-2">必要性を示す。<InlineMath math="\Delta(s) = U(2s) - U(s)" /> とし、<InlineMath math="\theta = 1/\alpha" /> とする。Lemma 6.3-1 より <InlineMath math="\Delta(s)/a_{[s]} \to 2^{\theta} - 1" />、<InlineMath math="\Delta(2s)/\Delta(s) \to 2^{\theta} > 1" /> である。<InlineMath math="U(s)" /> を、有界な値と <InlineMath math="\Delta(s 2^{-j})" />（<InlineMath math="j \geq 1" />）の和に分解すると、比が定まっているので</p>
                <BlockMath math="\frac{U(s)}{\Delta(s)} \to \sum_{j \geq 1} 2^{-j \theta} = \frac{1}{2^{\theta} - 1}" />
                <p className="mt-2">となる。よって <InlineMath math="U(s)/a_{[s]} \to 1" /> で、<InlineMath math="x_F = \infty" />、<InlineMath math="b_n / a_n \to 0" /> である。したがって <InlineMath math="a_n = U(n)" />、<InlineMath math="b_n = 0" /> にとれて、<InlineMath math="n \bar{F}(a_n x) \to x^{-\alpha}" /> となる。<InlineMath math="a_n" /> は非減少で <InlineMath math="a_{n+1}/a_n \to 1" /> である。<InlineMath math="a_n \leq y < a_{n+1}" /> となる <InlineMath math="n" /> をとれば、単調性より <InlineMath math="\bar{F}(yx)/\bar{F}(y) \to x^{-\alpha}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を代表的な分布に適用します。</p>

            <ContentBox type="example" title="Example 6.3-2 (パレート分布とコーシー分布)">
                <p><InlineMath math="\bar{F}(x) = x^{-\alpha}" />（<InlineMath math="x \geq 1" />）は正則変動するので <InlineMath math="\Phi_{\alpha}" /> の吸引域に属し、<InlineMath math="a_n = n^{1/\alpha}" /> である。コーシー分布は <InlineMath math="\alpha = 1" /> の場合である。指数分布の裾は正則変動しないので、フレシェ型ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、値に上限がある分布を扱います。右端点からの距離の逆数を変数にすると、前の定理と同じ形になります。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ワイブル型の吸引域)">
                <p><InlineMath math="F \in D(\Psi_{\alpha})" /> であるための必要十分条件は、<InlineMath math="x_F < \infty" /> で <InlineMath math="x \mapsto \bar{F}(x_F - 1/x)" /> が指数 <InlineMath math="-\alpha" /> の正則変動関数であることである。このとき <InlineMath math="a_n = x_F - U(n)" />、<InlineMath math="b_n = x_F" /> にとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は、<InlineMath math="T(s) = \bar{F}(x_F - 1/s)" /> とおくと、<InlineMath math="x < 0" /> で <InlineMath math="n \bar{F}(x_F + a_n x) = n T(1/(a_n |x|)) \to |x|^{\alpha}" /> となることから従う。</p>
                <p className="mt-2">必要性を示す。<InlineMath math="\theta = -1/\alpha" /> とする。Lemma 6.3-1 より <InlineMath math="\Delta(s)/a_{[s]} \to 1 - 2^{\theta}" />、<InlineMath math="\Delta(2s)/\Delta(s) \to 2^{\theta} < 1" /> である。<InlineMath math="\displaystyle \sum_{j \geq 0} \Delta(s 2^j)" /> は収束するので、<InlineMath math="x_F < \infty" /> であり、<InlineMath math="(x_F - U(s))/\Delta(s) \to 1/(1 - 2^{\theta})" /> となる。よって <InlineMath math="(x_F - U(n))/a_n \to 1" />、<InlineMath math="(b_n - x_F)/a_n \to 0" /> である。正則変動は、Theorem 6.3-1 と同じく単調性から得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右端点の近くの減り方が、指数を決めることを確かめます。</p>

            <ContentBox type="example" title="Example 6.3-3 (ベータ型の裾)">
                <p><InlineMath math="[0,1]" /> 上で <InlineMath math="\bar{F}(x) = (1-x)^2" /> とする。<InlineMath math="\bar{F}(1 - 1/x) = x^{-2}" /> だから <InlineMath math="\Psi_2" /> の吸引域に属する。<InlineMath math="a_n = n^{-1/2}" /> で、<InlineMath math="\sqrt{n} (M_n - 1)" /> の極限は <InlineMath math="\exp(-x^2)" />（<InlineMath math="x \leq 0" />）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グンベル型</h2>

            <p className="leading-relaxed">指数分布や正規分布のように、裾がべきより速く減衰する分布は、グンベル型に属することが多いです。条件には、裾の減衰の尺度を表す補助関数が現れます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (グンベル型の吸引域)">
                <p><InlineMath math="F \in D(\Lambda)" /> であるための必要十分条件は、正の関数 <InlineMath math="g" /> があって、<InlineMath math="u \uparrow x_F" /> のとき、すべての実数 <InlineMath math="x" /> で次が成り立つことである。</p>
                <BlockMath math="\frac{\bar{F}(u + x g(u))}{\bar{F}(u)} \to e^{-x}" />
                <p className="mt-2">このとき <InlineMath math="b_n = U(n)" />、<InlineMath math="a_n = g(b_n)" /> にとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性を示す。<InlineMath math="b_n = U(n)" /> では <InlineMath math="\bar{F}(b_n) \leq 1/n" /> である。<InlineMath math="\varepsilon > 0" /> について <InlineMath math="\bar{F}(b_n - \varepsilon a_n) > 1/n" /> だから、条件より <InlineMath math="n \bar{F}(b_n) \to 1" /> となる。よって <InlineMath math="n \bar{F}(b_n + a_n x) \to e^{-x}" /> である。</p>
                <p className="mt-2">必要性を示す。Lemma 6.3-1 より <InlineMath math="(U(sy) - b_{[s]})/a_{[s]} \to \log y" /> である。これより <InlineMath math="b_n = U(n)" /> にとり直せて、<InlineMath math="a_{n+1}/a_n \to 1" />、<InlineMath math="(b_{n+1} - b_n)/a_n \to 0" /> となる。<InlineMath math="b_n \leq u < b_{n+1}" /> となる <InlineMath math="n" /> をとり、<InlineMath math="g(u) = a_n" /> とする。<InlineMath math="(u - b_n)/a_n \to 0" /> だから、<InlineMath math="n \bar{F}(u + x a_n) \to e^{-x}" /> と <InlineMath math="n \bar{F}(u) \to 1" /> が成り立つ。比をとれば条件を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>裾の確率の対数。指数分布は直線、正規分布は下に曲がり、パレート分布は上に曲がる。</>}>
                <Fig41822 />
            </Figure>

            <ContentBox type="example" title="Example 6.3-4 (正規分布)">
                <p>標準正規分布では、ロピタルの定理より <InlineMath math="\bar{F}(u) \approx \phi(u)/u" /> である。<InlineMath math="g(u) = 1/u" /> とすると</p>
                <BlockMath math="\frac{\bar{F}(u + x/u)}{\bar{F}(u)} \approx e^{-(u + x/u)^2/2 + u^2/2} \to e^{-x}" />
                <p className="mt-2">となる。よってグンベル型で、<InlineMath math="a_n" /> は約 <InlineMath math="1/\sqrt{2 \log n}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">補助関数の意味を補足します。</p>

            <ContentBox type="remark" title="補助関数の選び方">
                <p>グンベル型の補助関数には、水準 <InlineMath math="u" /> を超えた分の平均 <InlineMath math="E[X - u \mid X > u]" /> を使えることが知られています。指数分布ではこれは一定で、正規分布では <InlineMath math="u" /> が大きいほど小さくなります。超えた分がどの程度の大きさになるかが、尺度を決めているのです。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの条件は、どれも裾の確率だけで述べられています。分布の中央部分をどう変えても、最大値の極限の型は変わりません。統計的な推定で裾のデータだけを使うことの根拠でもあります。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フレシェ型の条件は、裾の正則変動である。</li>
                    <li>ワイブル型の条件は、有限の右端点の近くの裾の正則変動である。</li>
                    <li>グンベル型の条件は、補助関数を尺度とする指数型の減衰である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">裾の条件がわかると、観測データから極端な事象の確率を推定できます。次の節で、その方法と応用を述べます。</p>
        </section>
    );
}
