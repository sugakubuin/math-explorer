import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function ConvergenceConcepts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                測度論では、関数列の収束にいくつかの種類があります。零集合を無視する「概収束」と、ずれの大きい点の集合の測度が小さくなる「測度収束」です。この節では2つの収束を定義し、その関係を調べます。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とし、<InlineMath math="f_n, f" /> は実数値可測関数とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">概収束</h2>

            <p className="leading-relaxed">
                積分は零集合上の値に影響されないので、収束も零集合を除いて考えれば十分です。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (概収束)">
                <p>零集合 <InlineMath math="N" /> があって、すべての <InlineMath math="x \notin N" /> について <InlineMath math="f_n(x) \to f(x)" /> となるとき、<InlineMath math="f_n" /> は <InlineMath math="f" /> に<b>概収束（ほとんど至るところ収束、a.e. 収束、almost everywhere convergence）</b>するといい、<InlineMath math="f_n \to f" /> a.e. と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (べき関数の概収束)">
                <p><InlineMath math="([0, 1], \mathcal{L}, \lambda)" /> 上で <InlineMath math="f_n(x) = x^n" /> とする。<InlineMath math="0 \le x < 1" /> では <InlineMath math="x^n \to 0" /> であり、収束先が <InlineMath math="0" /> でない点は <InlineMath math="x = 1" /> だけである。<InlineMath math="N = \{1\}" /> は <InlineMath math="\lambda(N) = 0" /> を満たすので、<InlineMath math="f_n \to 0" /> a.e. である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                概収束の極限は、零集合上の値を除いてしか決まりません。逆に言えば、その違いを除けば一意に決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (概収束の極限の一意性)">
                <p><InlineMath math="f_n \to f" /> a.e. かつ <InlineMath math="f_n \to g" /> a.e. ならば、<InlineMath math="f = g" /> a.e. である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零集合 <InlineMath math="N_1, N_2" /> で、<InlineMath math="x \notin N_1" /> ならば <InlineMath math="f_n(x) \to f(x)" />、<InlineMath math="x \notin N_2" /> ならば <InlineMath math="f_n(x) \to g(x)" /> となるものをとる。<InlineMath math="x \notin N_1 \cup N_2" /> ならば、数列の極限の一意性より <InlineMath math="f(x) = g(x)" /> である。<InlineMath math="\mu(N_1 \cup N_2) \le \mu(N_1) + \mu(N_2) = 0" /> なので、<InlineMath math="f = g" /> a.e. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.4-1 の極限を、別の関数として見ることもできます。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (極限の取り替え)">
                <p>Example 2.4-1 の <InlineMath math="f_n(x) = x^n" /> は、すべての点で <InlineMath math="\mathbf{1}_{\{1\}}" /> に収束するので、<InlineMath math="f_n \to \mathbf{1}_{\{1\}}" /> a.e. でもある。Proposition 2.4-1 のとおり、2つの極限 <InlineMath math="0" /> と <InlineMath math="\mathbf{1}_{\{1\}}" /> は <InlineMath math="\{1\}" /> の外で一致し、a.e. で等しい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測度収束</h2>

            <p className="leading-relaxed">
                各点での収束を問わず、「<InlineMath math="f_n" /> と <InlineMath math="f" /> が大きく離れる点の集合が小さくなる」ことだけを要求する収束もあります。
            </p>

            <ContentBox type="definition" title="Definition 2.4-2 (測度収束)">
                <p>任意の <InlineMath math="\varepsilon > 0" /> について</p>
                <BlockMath math="\lim_{n \to \infty} \mu(\{|f_n - f| \ge \varepsilon\}) = 0" />
                <p>となるとき、<InlineMath math="f_n" /> は <InlineMath math="f" /> に<b>測度収束（convergence in measure）</b>するという。確率空間では<b>確率収束（convergence in probability）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (測度収束の計算)">
                <p><InlineMath math="([0, 1], \mathcal{L}, \lambda)" /> 上で <InlineMath math="f_n = n \mathbf{1}_{[0, 1/n]}" /> とする。<InlineMath math="\varepsilon > 0" /> を固定すると、<InlineMath math="n \ge \varepsilon" /> のとき <InlineMath math="\{|f_n| \ge \varepsilon\} = [0, 1/n]" /> なので</p>
                <BlockMath math="\lambda(\{|f_n - 0| \ge \varepsilon\}) = \frac{1}{n} \to 0" />
                <p>である。よって <InlineMath math="f_n" /> は <InlineMath math="0" /> に測度収束する。<InlineMath math="f_n" /> の最大値 <InlineMath math="n" /> は発散するが、大きな値をとる集合が小さくなるので、測度収束の意味では <InlineMath math="0" /> に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有限測度空間では、概収束から測度収束が従います。証明には測度の連続性を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (有限測度空間での関係)">
                <p><InlineMath math="\mu(X) < \infty" /> とする。<InlineMath math="f_n \to f" /> a.e. ならば、<InlineMath math="f_n" /> は <InlineMath math="f" /> に測度収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零集合 <InlineMath math="N" /> で、<InlineMath math="x \notin N" /> ならば <InlineMath math="f_n(x) \to f(x)" /> となるものをとる。<InlineMath math="\varepsilon > 0" /> を固定し、</p>
                <BlockMath math="E_n = \bigcup_{k \ge n} \{|f_k - f| \ge \varepsilon\}" />
                <p>とおく。<InlineMath math="E_n" /> は可測で、<InlineMath math="E_1 \supset E_2 \supset \cdots" /> である。<InlineMath math="\displaystyle x \in \bigcap_n E_n" /> ならば、無限個の <InlineMath math="k" /> について <InlineMath math="|f_k(x) - f(x)| \ge \varepsilon" /> なので、<InlineMath math="f_k(x) \to f(x)" /> とならず、<InlineMath math="x \in N" /> である。<InlineMath math="\mu(E_1) \le \mu(X) < \infty" /> なので、測度の上からの連続性（Theorem 1.2-1 (2)）より</p>
                <BlockMath math="\lim_{n \to \infty} \mu(E_n) = \mu\Bigl(\bigcap_n E_n\Bigr) \le \mu(N) = 0" />
                <p>である。<InlineMath math="\{|f_n - f| \ge \varepsilon\} \subset E_n" /> なので、<InlineMath math="\mu(\{|f_n - f| \ge \varepsilon\}) \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                有限測度の仮定は外せません。関数の「山」が無限遠へ逃げていく例があります。
            </p>

            <ContentBox type="example" title="Example 2.4-4 (有限性が必要な例)">
                <p><InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> 上で <InlineMath math="f_n = \mathbf{1}_{[n, n + 1]}" /> とする。各 <InlineMath math="x" /> について、<InlineMath math="n > x" /> ならば <InlineMath math="f_n(x) = 0" /> なので、<InlineMath math="f_n \to 0" /> は各点で成り立つ。しかし</p>
                <BlockMath math="\lambda(\{|f_n| \ge 1/2\}) = \lambda([n, n + 1]) = 1" />
                <p>はすべての <InlineMath math="n" /> で <InlineMath math="1" /> なので、<InlineMath math="f_n" /> は <InlineMath math="0" /> に測度収束しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リース＝ワイルの定理</h2>

            <p className="leading-relaxed">
                逆に、測度収束から概収束は従いません（Example 2.4-5）。しかし、部分列をとれば概収束します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (リース＝ワイルの定理)">
                <p><InlineMath math="f_n" /> が <InlineMath math="f" /> に測度収束するならば、部分列 <InlineMath math="f_{n_k}" /> で <InlineMath math="f_{n_k} \to f" /> a.e. となるものが存在する。この定理は<b>リースの定理</b>とも呼ばれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>測度収束の定義を <InlineMath math="\varepsilon = 2^{-k}" /> に適用すると、各 <InlineMath math="k" /> について <InlineMath math="\mu(\{|f_n - f| \ge 2^{-k}\}) < 2^{-k}" /> が十分大きい <InlineMath math="n" /> で成り立つ。そこで <InlineMath math="n_1 < n_2 < \cdots" /> を、</p>
                <BlockMath math="A_k = \{|f_{n_k} - f| \ge 2^{-k}\}, \qquad \mu(A_k) < 2^{-k}" />
                <p>となるように選ぶ。<InlineMath math="\displaystyle B_m = \bigcup_{k \ge m} A_k" />、<InlineMath math="\displaystyle N = \bigcap_m B_m" /> とおくと、劣加法性より</p>
                <BlockMath math="\mu(N) \le \mu(B_m) \le \sum_{k \ge m} 2^{-k} = 2^{-m + 1}" />
                <p>がすべての <InlineMath math="m" /> で成り立つので、<InlineMath math="\mu(N) = 0" /> である。</p>
                <p><InlineMath math="x \notin N" /> ならば、ある <InlineMath math="m" /> で <InlineMath math="x \notin B_m" />、すなわち <InlineMath math="k \ge m" /> のすべてで <InlineMath math="x \notin A_k" /> である。よって <InlineMath math="k \ge m" /> ならば <InlineMath math="|f_{n_k}(x) - f(x)| < 2^{-k}" /> であり、<InlineMath math="f_{n_k}(x) \to f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                部分列が必要になる典型例が、区間を往復しながら細くなっていく「移動する突起」です。
            </p>

            <ContentBox type="example" title="Example 2.4-5 (移動する突起（タイプライター列）)">
                <p><InlineMath math="([0, 1], \mathcal{L}, \lambda)" /> 上で、<InlineMath math="m = 0, 1, 2, \dots" /> と <InlineMath math="j = 0, 1, \dots, 2^m - 1" /> について</p>
                <BlockMath math="g_{m,j} = \mathbf{1}_{[j 2^{-m},\ (j + 1)2^{-m}]}" />
                <p>とおき、<InlineMath math="f_{2^m + j} = g_{m,j}" /> と順に並べる（<InlineMath math="f_1 = \mathbf{1}_{[0, 1]}" />、<InlineMath math="f_2 = \mathbf{1}_{[0, 1/2]}" />、<InlineMath math="f_3 = \mathbf{1}_{[1/2, 1]}" />、<InlineMath math="f_4 = \mathbf{1}_{[0, 1/4]}, \dots" />）。</p>
                <p>(1) <InlineMath math="n = 2^m + j" /> のとき、<InlineMath math="0 < \varepsilon \le 1" /> について <InlineMath math="\lambda(\{|f_n| \ge \varepsilon\}) = 2^{-m}" /> であり、<InlineMath math="n \to \infty" /> で <InlineMath math="m \to \infty" /> なので、<InlineMath math="f_n" /> は <InlineMath math="0" /> に測度収束する。</p>
                <p>(2) 各 <InlineMath math="x \in [0, 1]" /> と各 <InlineMath math="m" /> について、<InlineMath math="x" /> を含む区間 <InlineMath math="[j2^{-m}, (j + 1)2^{-m}]" /> があるので、<InlineMath math="f_n(x) = 1" /> となる <InlineMath math="n" /> は無限個ある。また <InlineMath math="m \ge 2" /> では <InlineMath math="x" /> を含まない区間もあるので、<InlineMath math="f_n(x) = 0" /> となる <InlineMath math="n" /> も無限個ある。よって <InlineMath math="f_n(x)" /> はどの点でも収束しない。</p>
                <p>(3) 部分列 <InlineMath math="f_{2^m} = \mathbf{1}_{[0, 2^{-m}]}" /> は、<InlineMath math="x > 0" /> ならば <InlineMath math="2^{-m} < x" /> となる <InlineMath math="m" /> 以降で <InlineMath math="0" /> なので、<InlineMath math="x \neq 0" /> で <InlineMath math="0" /> に収束する。<InlineMath math="\lambda(\{0\}) = 0" /> なので、この部分列は <InlineMath math="0" /> に概収束する。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>タイプライター列。突起の幅が縮みながら、区間 <InlineMath math="[0,1]" /> を何度も走査する。</>}>
                <Fig2_4_1 />
            </Figure>

            <p className="leading-relaxed">
                ここまでの結果を整理すると、収束概念どうしの関係が見えてきます。
            </p>

            <ContentBox type="remark" title="収束概念の相互関係">
                <p>一様収束は各点収束を、各点収束は概収束を導きます。有限測度空間では、概収束は測度収束を導きます（Theorem 2.4-1）。測度収束からは、部分列の概収束が従います（Theorem 2.4-2）。第4章で導入する <InlineMath math="L^p" /> 収束は、チェビシェフの不等式により測度収束を導きます。逆向きの矢印は一般には成り立たず、Example 2.4-4（有限性の欠如）や Example 2.4-5（測度収束だが概収束しない）がその反例です。さらに §2.5 のエゴロフの定理は、有限測度空間で概収束を「ほとんど一様収束」に格上げします。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「概収束と測度収束」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §2.5 では「エゴロフの定理」を扱います。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>零集合を除いて各点収束することを概収束という。極限は a.e. の意味で一意に決まる。</li>
                    <li>任意の <InlineMath math="\varepsilon > 0" /> で <InlineMath math="\mu(\{|f_n - f| \ge \varepsilon\}) \to 0" /> となることを測度収束という。</li>
                    <li>有限測度空間では、概収束は測度収束を導く。無限測度では成り立たない。</li>
                    <li>測度収束する列は、概収束する部分列をもつ（リース＝ワイルの定理）。列全体は概収束するとは限らない（タイプライター列）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
