import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function AsymptoticEquipartitionAndTypicalSequences() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この章では、確率的に記号を出力する「情報源」を、何ビットで表せるかを調べます。同じ情報源から記号を何度も取り出して、長い系列を作ると、驚くべきことが起こります。確率が小さな系列は、まず現れません。現れる系列は、どれもほぼ同じ確率をもち、その個数は、全体の系列の数に比べて、指数的に少ないのです。この性質を、<b>漸近等分割性（asymptotic equipartition property、AEP）</b>といい、データ圧縮の理論の出発点になります。</p>

            <p className="leading-relaxed">コインを何回も投げると、表が出る割合は確率に近づきます。大数の法則です。この節の主張は、その言い換えです。「ほとんどの系列では、表と裏の割合が確率に近い」という事実を、「ほとんどの系列では、系列の確率が <InlineMath math="2^{-nH}" /> に近い」という形で述べます。ここで <InlineMath math="H" /> はエントロピーです。確率変数の独立性と期待値、大数の法則は、確率論で学んだものを使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近等分割性</h2>

            <p className="leading-relaxed">有限集合 <InlineMath math="\mathcal{X}" /> に値をとる、独立同分布（i.i.d.）の確率変数 <InlineMath math="X_1, X_2, \ldots" /> を考え、共通の確率質量関数を <InlineMath math="p(x)" /> とします。長さ <InlineMath math="n" /> の系列を <InlineMath math="x^n = (x_1, \ldots, x_n)" /> と書き、その確率を、独立性から <InlineMath math="\displaystyle p(x^n) = \prod_{i=1}^n p(x_i)" /> とします。また、<InlineMath math="X^n = (X_1, \ldots, X_n)" /> と書きます。系列の確率の対数は、各記号の自己情報量の和ですから、その平均が、1 記号あたりのエントロピーに収束するはずです。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (漸近等分割性)">
                <p><InlineMath math="X_1, X_2, \ldots" /> が、確率質量関数 <InlineMath math="p" /> をもつ独立同分布の確率変数で、<InlineMath math="H(X)" /> がエントロピーであるとき、任意の <InlineMath math="\varepsilon > 0" /> に対して、次が成り立つ。</p>
                <BlockMath math="P\left( \left| -\frac{1}{n} \log p(X^n) - H(X) \right| \ge \varepsilon \right) \to 0 \quad (n \to \infty)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_i = -\log p(X_i)" /> とおく。<InlineMath math="Y_1, Y_2, \ldots" /> は独立同分布で、<InlineMath math="\mathcal{X}" /> が有限集合なので有界であり、<InlineMath math="E[Y_i] = H(X)" /> かつ <InlineMath math="\mathrm{Var}(Y_i) \le C" /> となる定数 <InlineMath math="C" /> がある。<InlineMath math="p(X^n) = \prod p(X_i)" /> より、</p>
                <BlockMath math="-\frac{1}{n} \log p(X^n) = \frac{1}{n} \sum_{i=1}^n Y_i" />
                <p>である。独立な確率変数は対ごとに無相関なので、<InlineMath math="L^2" /> 弱大数の法則（3-7 確率論I の Theorem 8.2-1）より、次が成り立つ。</p>
                <BlockMath math="P\left( \left| \frac{1}{n} \sum_{i=1}^n Y_i - H(X) \right| \ge \varepsilon \right) \le \frac{C}{n \varepsilon^2} \to 0" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">漸近等分割性を、具体的な情報源の例で見ます。</p>

            <ContentBox type="example" title="Example 2.1-1 (確率 1/4 で 1 が出る系列)">
                <p><InlineMath math="\mathcal{X} = \{0, 1\}" />、<InlineMath math="P(X = 1) = 1/4" /> とする。系列 <InlineMath math="x^n" /> に 1 が <InlineMath math="k" /> 個あるとき、<InlineMath math="p(x^n) = (1/4)^k (3/4)^{n-k}" /> なので、次のとおりである。</p>
                <BlockMath math="\begin{aligned} -\frac{1}{n} \log p(x^n) &= \frac{k}{n} \cdot 2 + \left( 1 - \frac{k}{n} \right) (2 - \log 3) \\ &\approx 0.415 + 1.585 \cdot \frac{k}{n} \end{aligned}" />
                <p>1 の割合 <InlineMath math="k/n" /> が <InlineMath math="1/4" /> のとき、この値は <InlineMath math="H(X) = h(1/4) \approx 0.811" /> に等しい。Theorem 2.1-1 は、大数の法則から、<InlineMath math="k/n" /> が <InlineMath math="1/4" /> に近い系列が、ほとんどであることに対応している。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">典型集合</h2>

            <p className="leading-relaxed">Theorem 2.1-1 が保証する「ほとんどの系列」を集めた集合を、典型集合とよびます。長さ <InlineMath math="n" /> の系列を、すべての <InlineMath math="|\mathcal{X}|^n" /> 通りで扱う代わりに、この集合だけを扱えば、ほぼ十分になります。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (典型集合)">
                <p><InlineMath math="\varepsilon > 0" /> に対して、次を満たす系列 <InlineMath math="x^n \in \mathcal{X}^n" /> の全体を<b>典型集合（typical set）</b>といい、<InlineMath math="A_\varepsilon^{(n)}" /> と書く。</p>
                <BlockMath math="\left| -\frac{1}{n} \log p(x^n) - H(X) \right| \le \varepsilon" />
                <p>ここで <InlineMath math="\displaystyle p(x^n) = \prod_i p(x_i)" /> である。<InlineMath math="A_\varepsilon^{(n)}" /> の要素を、<b>典型系列</b>とよぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (n = 4 の典型集合)">
                <p>Example 2.1-1 の情報源で、<InlineMath math="n = 4" />、<InlineMath math="\varepsilon = 0.1" /> とする。1 の個数 <InlineMath math="k = 0, 1, 2, 3, 4" /> に対する <InlineMath math="-\frac{1}{4} \log p(x^4)" /> は、順に <InlineMath math="0.415,\, 0.811,\, 1.208,\, 1.604,\, 2" /> である。<InlineMath math="H(X) \approx 0.811" /> から <InlineMath math="0.1" /> 以内にあるのは <InlineMath math="k = 1" /> だけなので、<InlineMath math="A_{0.1}^{(4)}" /> は、1 がちょうど 1 個の 4 系列である。その確率の和は、次のとおりである。</p>
                <BlockMath math="4 \cdot \frac{1}{4} \left( \frac{3}{4} \right)^3 = \frac{27}{64} \approx 0.42" />
                <p>この場合は <InlineMath math="n" /> が小さいため、典型集合の確率は 1 にまだ遠い。<InlineMath math="n" /> を大きくすると、次の定理のように 1 に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">典型集合には、情報理論の証明のほとんどに使われる 4 つの性質があります。系列の確率がほぼそろっていること、全体の確率がほぼ 1 であること、そして個数が <InlineMath math="2^{nH}" /> の程度であることです。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (典型集合の性質)">
                <p>任意の <InlineMath math="\varepsilon > 0" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="x^n \in A_\varepsilon^{(n)}" /> ならば、次が成り立つ。</p>
                <BlockMath math="2^{-n(H(X) + \varepsilon)} \le p(x^n) \le 2^{-n(H(X) - \varepsilon)}" />
                <p>(2) <InlineMath math="n \to \infty" /> のとき、<InlineMath math="P(X^n \in A_\varepsilon^{(n)}) \to 1" /> である。</p>
                <p>(3) すべての <InlineMath math="n" /> について、次が成り立つ。</p>
                <BlockMath math="|A_\varepsilon^{(n)}| \le 2^{n(H(X) + \varepsilon)}" />
                <p>(4) <InlineMath math="n" /> が十分大きいとき、次が成り立つ。</p>
                <BlockMath math="|A_\varepsilon^{(n)}| \ge (1 - \varepsilon)\, 2^{n(H(X) - \varepsilon)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 定義の不等式を、<InlineMath math="p(x^n)" /> について解いたものである。</p>
                <p className="mt-2">(2) Theorem 2.1-1 より、<InlineMath math="P(X^n \notin A_\varepsilon^{(n)}) \to 0" /> である。</p>
                <p className="mt-2">(3) 確率の和が 1 以下であることと、(1) の下の不等式から、次を得る。</p>
                <BlockMath math="1 \ge \sum_{x^n \in A_\varepsilon^{(n)}} p(x^n) \ge |A_\varepsilon^{(n)}|\, 2^{-n(H(X) + \varepsilon)}" />
                <p>(4) (2) より、<InlineMath math="n" /> が十分大きいとき <InlineMath math="P(X^n \in A_\varepsilon^{(n)}) > 1 - \varepsilon" /> である。(1) の上の不等式から、次を得る。</p>
                <BlockMath math="1 - \varepsilon < \sum_{x^n \in A_\varepsilon^{(n)}} p(x^n) \le |A_\varepsilon^{(n)}|\, 2^{-n(H(X) - \varepsilon)}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(3) と (4) を合わせると、典型集合の個数は、<InlineMath math="2^{nH(X)}" /> のオーダー、つまり指数部分が <InlineMath math="nH(X)" /> と同じです。Example 2.1-1 の情報源で、<InlineMath math="n" /> が大きい場合を調べてみましょう。</p>

            <ContentBox type="example" title="Example 2.1-3 (n = 1000 の典型集合)">
                <p>Example 2.1-1 の情報源で、<InlineMath math="n = 1000" />、<InlineMath math="\varepsilon = 0.1" /> とする。Example 2.1-1 の式から、<InlineMath math="x^n" /> が典型であることは、<InlineMath math="0.711 \le 0.415 + 1.585\, k/n \le 0.911" /> と同値であり、これは <InlineMath math="187 \le k \le 313" /> である。</p>
                <p className="mt-2">1 の個数 <InlineMath math="K" /> は、平均 <InlineMath math="250" />、分散 <InlineMath math="1000 \cdot \frac{1}{4} \cdot \frac{3}{4} = 187.5" /> をもつ。<InlineMath math="K" /> が整数なので、典型でないことは <InlineMath math="|K - 250| \ge 64" /> と同値であり、チェビシェフの不等式（3-7 確率論I の Theorem 3.2-4）より、次のとおりである。</p>
                <BlockMath math="P(|K - 250| \ge 64) \le \frac{187.5}{64^2} \approx 0.046" />
                <p>よって、典型集合の確率は 0.95 以上である。一方、Theorem 2.1-2 (3) より、<InlineMath math="|A_{0.1}^{(1000)}| \le 2^{1000 \cdot 0.911} = 2^{911}" /> であり、全部で <InlineMath math="2^{1000}" /> 通りの系列の、高々 <InlineMath math="2^{-89}" /> 倍の個数しかない。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>全系列の集合と典型集合の概念図。数値は Example 2.1-3（<InlineMath math="n = 1000" />、<InlineMath math="\varepsilon = 0.1" />）のもの。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">典型集合が、全体の指数的に小さな部分でありながら、確率のほとんどを占めることは、圧縮のしくみそのものです。次の命題は、これを「確率が <InlineMath math="1 - \delta" /> 以上の集合の最小の大きさ」という形で述べ、典型集合が、実際に最小に近いことを示します。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (高確率集合の最小サイズ)">
                <p><InlineMath math="0 < \delta < 1" /> に対して、<InlineMath math="P(X^n \in B) \ge 1 - \delta" /> を満たす <InlineMath math="B \subseteq \mathcal{X}^n" /> のうち、要素の個数が最小のものを <InlineMath math="B_\delta^{(n)}" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\lim_{n \to \infty} \frac{1}{n} \log |B_\delta^{(n)}| = H(X)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="\varepsilon > 0" /> をとる。Theorem 2.1-2 (2) より、<InlineMath math="n" /> が大きいとき <InlineMath math="P(X^n \in A_\varepsilon^{(n)}) \ge 1 - \delta" /> なので、<InlineMath math="A_\varepsilon^{(n)}" /> は条件を満たす集合である。したがって、(3) より <InlineMath math="|B_\delta^{(n)}| \le |A_\varepsilon^{(n)}| \le 2^{n(H(X) + \varepsilon)}" /> を得る。</p>
                <p className="mt-2">逆向きを示す。<InlineMath math="\eta = (1 - \delta)/2 > 0" /> とおく。<InlineMath math="n" /> が大きいとき <InlineMath math="P(X^n \notin A_\varepsilon^{(n)}) \le \eta" /> なので、<InlineMath math="P(X^n \in B_\delta^{(n)} \cap A_\varepsilon^{(n)}) \ge 1 - \delta - \eta = \eta" /> である。一方、(1) の上の不等式から、<InlineMath math="P(X^n \in B_\delta^{(n)} \cap A_\varepsilon^{(n)}) \le |B_\delta^{(n)}|\, 2^{-n(H(X) - \varepsilon)}" /> であり、</p>
                <BlockMath math="|B_\delta^{(n)}| \ge \eta\, 2^{n(H(X) - \varepsilon)}" />
                <p>を得る。以上より、<InlineMath math="H(X) - \varepsilon + \frac{1}{n} \log \eta \le \frac{1}{n} \log |B_\delta^{(n)}| \le H(X) + \varepsilon" /> であり、<InlineMath math="n \to \infty" /> の後で <InlineMath math="\varepsilon \to 0" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 2.1-1 は、誤り確率 <InlineMath math="\delta" /> をどれだけ大きく許しても、必要な系列の個数の指数が変わらないことを述べています。たとえば <InlineMath math="\delta = 0.01" /> でも <InlineMath math="\delta = 0.99" /> でも、<InlineMath math="n \to \infty" /> では、同じ <InlineMath math="H(X)" /> に行きます。次の節では、これを使って、符号化定理を示します。</p>

            <ContentBox type="remark" title="典型性の別の定義と、典型集合が小さい理由">
                <p>この節の典型集合は、系列の確率の対数で定めた「弱い」典型性です。これに対して、各記号の出現割合が、確率に近い系列を集める「強い」典型性もあります。弱い典型性は、エントロピーの計算にそのまま使えるので、この教材の証明には十分ですが、より精密な議論（誤り確率の指数的な減少の速さなど）では、記号の割合まで管理できる強い典型性が使われます。典型集合が全体の指数的に小さな部分であるのは、エントロピーが <InlineMath math="\log |\mathcal{X}|" /> より小さいことの帰結です。確率がかたよっている情報源ほど、圧縮の余地は大きくなります。一様分布の情報源は <InlineMath math="H(X) = \log |\mathcal{X}|" /> なので、ほとんどすべての系列が典型で、圧縮できません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、長い系列が、ほぼ同じ確率をもつ典型系列に集中することを示しました。次の節では、典型集合の個数がエントロピーで決まることから、データ圧縮の限界を導きます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>漸近等分割性：<InlineMath math="-\frac{1}{n} \log p(X^n)" /> は <InlineMath math="H(X)" /> に確率収束する（Theorem 2.1-1）。</li>
                    <li>典型集合 <InlineMath math="A_\varepsilon^{(n)}" /> は、確率がほぼ 1 で、個数が <InlineMath math="2^{n(H(X) \pm \varepsilon)}" /> 程度、各系列の確率が <InlineMath math="2^{-nH(X)}" /> 程度である（Theorem 2.1-2）。</li>
                    <li>確率が <InlineMath math="1 - \delta" /> 以上の最小の集合の大きさは、指数が <InlineMath math="nH(X)" /> である（Proposition 2.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
