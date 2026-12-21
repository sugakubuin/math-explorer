import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function ShannonEntropy() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">情報理論は、「ある出来事が起きたと知ったとき、どれだけの情報を得たか」を、数として測ることから始まります。公平なコインの表裏と、ほとんど必ず表が出るコインの結果を比べてみましょう。後者は、表が出たと知らされても、ほとんど驚きがありません。起こりにくい出来事ほど、起きたと知ったときの情報が多い、という直感を、確率の言葉で表したものがシャノンエントロピーです。</p>

            <p className="leading-relaxed">この節では、まず 1 つの確率変数のエントロピーを定め、その取りうる値の範囲を調べます。次に、2 つの確率変数のエントロピーを結ぶ連鎖律を示します。これらは、この章の残りと、データ圧縮、通信路符号化のすべての土台になります。確率変数、確率質量関数、条件付き確率は、確率論で学んだものをそのまま使います。以下、<InlineMath math="\log" /> は底が 2 の対数、<InlineMath math="\ln" /> は自然対数を表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己情報量とシャノンエントロピー</h2>

            <p className="leading-relaxed">確率 <InlineMath math="p" /> の出来事が起きたと知らされたときに得る情報の量を、<InlineMath math="-\log p" /> と定めます。確率が小さいほど大きく、確率 1 の出来事では 0 です。また、独立な 2 つの出来事が両方起きたとき、確率は積になりますが、対数をとれば情報の量は和になります。この加法性が、対数を使う理由です。情報の量の平均が、確率変数の不確かさを測るエントロピーです。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (自己情報量とシャノンエントロピー)">
                <p>有限集合 <InlineMath math="\mathcal{X}" /> に値をとる確率変数 <InlineMath math="X" /> の確率質量関数を <InlineMath math="p(x) = P(X = x)" /> とする。<InlineMath math="p(x) > 0" /> のとき、事象 <InlineMath math="\{X = x\}" /> の<b>自己情報量（self-information、surprisal）</b>を <InlineMath math="-\log p(x)" /> と定める。</p>
                <p>自己情報量の平均</p>
                <BlockMath math="H(X) = -\sum_{x \in \mathcal{X}} p(x) \log p(x)" />
                <p>を、<InlineMath math="X" /> の<b>シャノンエントロピー（Shannon entropy）</b>、または単に<b>エントロピー（entropy）</b>という。<InlineMath math="p(x) = 0" /> の項は <InlineMath math="0 \log 0 = 0" /> と約束する。分布 <InlineMath math="p" /> だけで決まるので、<InlineMath math="H(p)" /> とも書く。底が 2 のときの単位は<b>ビット（bit）</b>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (コインとさいころのエントロピー)">
                <p>(1) 公平なコイン（<InlineMath math="p = (1/2, 1/2)" />）のエントロピーは次のとおりである。</p>
                <BlockMath math="H = -2 \cdot \frac{1}{2} \log \frac{1}{2} = 1" />
                <p className="mt-2">(2) 確率 <InlineMath math="1/4" /> で表が出るコインのエントロピーは、次のとおりである。</p>
                <BlockMath math="\begin{aligned} H &= -\frac{1}{4} \log \frac{1}{4} - \frac{3}{4} \log \frac{3}{4} \\ &= 2 - \frac{3}{4} \log 3 \approx 0.811 \end{aligned}" />
                <p className="mt-2">(3) 公平なさいころ（6 値の一様分布）のエントロピーは <InlineMath math="\log 6 \approx 2.585" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 1.1-1 (1) と (2) の値を、表の確率 <InlineMath math="p" /> を横軸にしたグラフで見てみましょう。2 値の分布 <InlineMath math="(p, 1-p)" /> のエントロピーを <InlineMath math="h(p) = -p \log p - (1-p) \log (1-p)" /> と書き、<b>2 値エントロピー関数（binary entropy function）</b>とよびます。<InlineMath math="p = 1/2" /> で最大値 1 をとり、<InlineMath math="p" /> が 0 や 1 に近いほど小さくなります。</p>

            <Figure label="Figure 1.1-1" caption={<>2 値エントロピー関数 <InlineMath math="h(p)" />。<InlineMath math="p = 1/2" /> で 1 ビット、<InlineMath math="p = 1/4" /> で約 0.811 ビット（Example 1.1-1）。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">エントロピーの大きさの範囲を調べるために、対数についての基本的な不等式を用意します。この不等式は、この章のほとんどの不等式の証明で使います。</p>

            <ContentBox type="lemma" title="Lemma 1.1-1 (対数の基本不等式)">
                <p>任意の <InlineMath math="x > 0" /> に対して、次が成り立つ。等号は <InlineMath math="x = 1" /> のときに限る。</p>
                <BlockMath math="\ln x \le x - 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = x - 1 - \ln x" /> とおく。<InlineMath math="f'(x) = 1 - 1/x" /> は、<InlineMath math="0 < x < 1" /> で負、<InlineMath math="x > 1" /> で正である。したがって <InlineMath math="f" /> は <InlineMath math="(0, 1]" /> で狭義単調減少、<InlineMath math="[1, \infty)" /> で狭義単調増加であり、<InlineMath math="x = 1" /> で最小値 <InlineMath math="f(1) = 0" /> をとる。よって <InlineMath math="f(x) \ge 0" /> であり、等号は <InlineMath math="x = 1" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この不等式を使って、エントロピーが 0 以上であること、そして、<InlineMath math="|\mathcal{X}|" /> 個の値のうちのどれになるかが一番わからない一様分布のときに、最大になることを示します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (エントロピーの範囲)">
                <p>有限集合 <InlineMath math="\mathcal{X}" /> に値をとる確率変数 <InlineMath math="X" /> について、次が成り立つ。</p>
                <BlockMath math="0 \le H(X) \le \log |\mathcal{X}|" />
                <p>左の等号は、<InlineMath math="X" /> がある 1 点に確率 1 で値をとるときに限る。右の等号は、<InlineMath math="X" /> が一様分布に従うときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \le p(x) \le 1" /> のとき <InlineMath math="-p(x) \log p(x) \ge 0" /> であり、等号は <InlineMath math="p(x) \in \{0, 1\}" /> のときに限る。よって <InlineMath math="H(X) \ge 0" /> であり、すべての項が 0 になるのは、ある <InlineMath math="x" /> で <InlineMath math="p(x) = 1" /> のときに限る。</p>
                <p className="mt-2">上界を示す。<InlineMath math="S = \{x : p(x) > 0\}" /> とおくと、次のように変形できる。</p>
                <BlockMath math="\log |\mathcal{X}| - H(X) = -\sum_{x \in S} p(x) \log \frac{1}{|\mathcal{X}| p(x)}" />
                <p>Lemma 1.1-1 を <InlineMath math="\log y = \ln y / \ln 2 \le (y - 1)/\ln 2" /> の形で <InlineMath math="y = 1/(|\mathcal{X}| p(x))" /> に使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} \log |\mathcal{X}| - H(X) &\ge -\frac{1}{\ln 2} \sum_{x \in S} p(x) \left( \frac{1}{|\mathcal{X}| p(x)} - 1 \right) \\ &= \frac{1}{\ln 2} \left( 1 - \frac{|S|}{|\mathcal{X}|} \right) \ge 0 \end{aligned}" />
                <p>等号が成り立つのは、<InlineMath math="|S| = |\mathcal{X}|" /> で、かつ <InlineMath math="S" /> のすべての <InlineMath math="x" /> で <InlineMath math="y = 1" />、すなわち <InlineMath math="p(x) = 1/|\mathcal{X}|" /> のときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">エントロピーが最大になるのは、どの値になるかが最も予想しにくい一様分布のときです。逆に、1 つの値に確率が集中するほど、エントロピーは小さくなります。次の例で、確率が偏った分布のエントロピーを、一様分布と比べてみます。</p>

            <ContentBox type="example" title="Example 1.1-2 (確率が偏った 4 値の分布)">
                <p>4 つの値をとる確率変数で、確率が <InlineMath math="1/2,\, 1/4,\, 1/8,\, 1/8" /> のとき、エントロピーは次のとおりである。</p>
                <BlockMath math="\begin{aligned} H &= \frac{1}{2} \cdot 1 + \frac{1}{4} \cdot 2 + 2 \cdot \frac{1}{8} \cdot 3 \\ &= \frac{7}{4} \end{aligned}" />
                <p>一様分布のときの上界 <InlineMath math="\log 4 = 2" /> より小さい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">結合エントロピーと条件付きエントロピー</h2>

            <p className="leading-relaxed">通信では、送った記号と受け取った記号のように、2 つの確率変数を同時に扱います。2 つの確率変数をまとめて 1 つの確率変数とみなしたときのエントロピーが結合エントロピーです。また、一方がわかったあとに残る、もう一方の不確かさの平均が、条件付きエントロピーです。受け取った記号を見たあとに、送った記号についてどれだけ不確かさが残るかを測る量になります。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (結合エントロピーと条件付きエントロピー)">
                <p>有限集合に値をとる確率変数 <InlineMath math="X, Y" /> の同時確率質量関数を <InlineMath math="p(x, y)" />、周辺分布を <InlineMath math="p(x), p(y)" />、条件付き確率を <InlineMath math="p(y \mid x) = p(x, y)/p(x)" />（<InlineMath math="p(x) > 0" />）とする。</p>
                <p><InlineMath math="(X, Y)" /> の<b>結合エントロピー（joint entropy）</b>を、次で定める。</p>
                <BlockMath math="H(X, Y) = -\sum_{x, y} p(x, y) \log p(x, y)" />
                <p><InlineMath math="X = x" /> を与えたときの <InlineMath math="Y" /> のエントロピーを <InlineMath math="\displaystyle H(Y \mid X = x) = -\sum_y p(y \mid x) \log p(y \mid x)" /> とし、その <InlineMath math="X" /> についての平均を、<b>条件付きエントロピー（conditional entropy）</b>という。</p>
                <BlockMath math="\begin{aligned} H(Y \mid X) &= \sum_x p(x) H(Y \mid X = x) \\ &= -\sum_{x, y} p(x, y) \log p(y \mid x) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (2 つの 2 値変数)">
                <p><InlineMath math="X, Y \in \{0, 1\}" /> の同時分布が、次の表で与えられているとする。</p>
                <div className="overflow-x-auto my-2">
                    <table className="mx-auto border-collapse text-center">
                        <thead>
                            <tr>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="p(x, y)" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="y = 0" /></th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="y = 1" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="x = 0" /></th>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="1/2" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="1/4" /></td>
                            </tr>
                            <tr>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="x = 1" /></th>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="0" /></td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1"><InlineMath math="1/4" /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">周辺分布は <InlineMath math="p(x) = (3/4, 1/4)" />、<InlineMath math="p(y) = (1/2, 1/2)" /> である。したがって次を得る。</p>
                <BlockMath math="\begin{aligned} H(X) &= h(1/4) \approx 0.811, \\ H(Y) &= 1 \end{aligned}" />
                <p>結合エントロピーは、確率 <InlineMath math="1/2, 1/4, 1/4" /> の 3 値の分布のエントロピーなので、次のとおりである。</p>
                <BlockMath math="H(X, Y) = \frac{1}{2} \cdot 1 + 2 \cdot \frac{1}{4} \cdot 2 = \frac{3}{2}" />
                <p>条件付きエントロピーは、<InlineMath math="X = 0" /> のとき <InlineMath math="p(y \mid 0) = (2/3, 1/3)" />、<InlineMath math="X = 1" /> のとき <InlineMath math="Y = 1" /> が確実であることから、次のとおりである。</p>
                <BlockMath math="H(Y \mid X) = \frac{3}{4} h\left(\frac{1}{3}\right) + \frac{1}{4} \cdot 0 \approx 0.689" />
                <p><InlineMath math="Y = 0" /> のとき <InlineMath math="X = 0" /> が確実で、<InlineMath math="Y = 1" /> のとき <InlineMath math="p(x \mid 1) = (1/2, 1/2)" /> なので、<InlineMath math="H(X \mid Y) = \frac{1}{2} \cdot 0 + \frac{1}{2} \cdot 1 = 0.5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 1.1-3 では、<InlineMath math="H(X) + H(Y \mid X) = 0.811 + 0.689 = 1.5" /> が、結合エントロピー <InlineMath math="H(X, Y)" /> と一致しています。偶然ではありません。「まず <InlineMath math="X" /> を知り、次に <InlineMath math="X" /> を知ったうえで <InlineMath math="Y" /> を知る」と考えたときの、不確かさの足し算が、結合エントロピーになるのです。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (エントロピーの連鎖律)">
                <p>確率変数 <InlineMath math="X, Y" /> について、次が成り立つ。</p>
                <BlockMath math="H(X, Y) = H(X) + H(Y \mid X)" />
                <p>一般に、確率変数 <InlineMath math="X_1, \ldots, X_n" /> について、次が成り立つ。</p>
                <BlockMath math="H(X_1, \ldots, X_n) = \sum_{i=1}^n H(X_i \mid X_1, \ldots, X_{i-1})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p(x, y) > 0" /> のとき <InlineMath math="p(x, y) = p(x) p(y \mid x)" /> なので、<InlineMath math="\log p(x, y) = \log p(x) + \log p(y \mid x)" /> である。両辺に <InlineMath math="-p(x, y)" /> をかけて、<InlineMath math="p(x, y) > 0" /> であるすべての <InlineMath math="(x, y)" /> について和をとる。右辺の第 1 項は、<InlineMath math="\displaystyle \sum_y p(x, y) = p(x)" /> から、</p>
                <BlockMath math="-\sum_{x, y} p(x, y) \log p(x) = H(X)" />
                <p>となり、第 2 項は <InlineMath math="H(Y \mid X)" /> の定義そのものである。よって <InlineMath math="H(X, Y) = H(X) + H(Y \mid X)" /> を得る。</p>
                <p className="mt-2">一般の場合は、<InlineMath math="n" /> についての帰納法による。<InlineMath math="n = 1" /> は自明である。<InlineMath math="(X_1, \ldots, X_{n-1})" /> を 1 つの確率変数とみなして、前半を適用すると、<InlineMath math="H(X_1, \ldots, X_n) = H(X_1, \ldots, X_{n-1}) + H(X_n \mid X_1, \ldots, X_{n-1})" /> となる。右辺の第 1 項に帰納法の仮定を使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">連鎖律を、Example 1.1-3 の分布で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-4 (Example 1.1-3 での連鎖律の確認)">
                <p>Example 1.1-3 の値を使うと、次のように、2 通りの分け方がどちらも <InlineMath math="H(X, Y) = 1.5" /> に一致する。</p>
                <BlockMath math="\begin{aligned} H(X) + H(Y \mid X) &= 0.811 + 0.689 = 1.5, \\ H(Y) + H(X \mid Y) &= 1 + 0.5 = 1.5 \end{aligned}" />
                <p>一方、<InlineMath math="H(Y \mid X) \approx 0.689" /> と <InlineMath math="H(X \mid Y) = 0.5" /> は等しくない。条件付きエントロピーは、一般に対称ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">連鎖律の使い方の 1 つとして、確率変数に関数を施すと、エントロピーが増えないことを示します。情報を一部捨てると不確かさが減る、という当たり前の事実を、式で確かめるものです。この性質は、§1.3 のデータ処理不等式の、最も簡単な場合になっています。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (関数を施すとエントロピーは増えない)">
                <p>確率変数 <InlineMath math="X" /> と、写像 <InlineMath math="f" /> について、次が成り立つ。</p>
                <BlockMath math="H(f(X)) \le H(X)" />
                <p>等号は、<InlineMath math="f" /> が、<InlineMath math="X" /> の値が確率正でとる範囲で単射であるときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(X, f(X))" /> を、連鎖律で 2 通りに展開する。まず <InlineMath math="X" /> から始めると、<InlineMath math="X" /> を与えれば <InlineMath math="f(X)" /> は確定するので <InlineMath math="H(f(X) \mid X) = 0" /> であり、</p>
                <BlockMath math="H(X, f(X)) = H(X) + H(f(X) \mid X) = H(X)" />
                <p>となる。次に <InlineMath math="f(X)" /> から始めると、次を得る。</p>
                <BlockMath math="H(X, f(X)) = H(f(X)) + H(X \mid f(X)) \ge H(f(X))" />
                <p>最後の不等号は、条件付きエントロピーが、Proposition 1.1-1 により 0 以上の量の平均であることによる。等号が成り立つのは <InlineMath math="H(X \mid f(X)) = 0" />、すなわち <InlineMath math="f(X)" /> の値から <InlineMath math="X" /> の値が確定するときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">この性質を、偶奇をとる関数の例で見ます。</p>

            <ContentBox type="example" title="Example 1.1-5 (偶奇をとる)">
                <p>Example 1.1-2 の 4 値の分布（値 <InlineMath math="1, 2, 3, 4" /> が確率 <InlineMath math="1/2, 1/4, 1/8, 1/8" />）で、<InlineMath math="f" /> を偶奇への写像とする。奇数の確率は <InlineMath math="1/2 + 1/8 = 5/8" />、偶数の確率は <InlineMath math="3/8" /> なので、次のとおりである。</p>
                <BlockMath math="H(f(X)) = h\left(\frac{3}{8}\right) \approx 0.954 < \frac{7}{4} = H(X)" />
            </ContentBox>

            <p className="leading-relaxed">次の節では、この連鎖律と、Lemma 1.1-1 の対数の不等式を組み合わせて、2 つの分布の違いを測る KL ダイバージェンスと、2 つの確率変数の間の相互情報量を調べます。</p>

            <ContentBox type="remark" title="エントロピーの特徴づけと対数の底">
                <p>エントロピーの式は、天下り的に見えますが、「連続性」「一様分布での単調性」「値をまとめたときの加法性」のような自然な性質を要求すると、定数倍を除いてこの形に限ることが知られています（シャノンの特徴づけ）。また、対数の底を 2 から <InlineMath math="e" /> に変えると、単位はビットからナット（nat）に変わり、値は <InlineMath math="\ln 2 \approx 0.693" /> 倍されます。統計力学のボルツマンのエントロピーと、形が同じであることも、この量が自然である理由の 1 つです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、エントロピーが確率変数の不確かさの平均であること、その範囲が 0 から <InlineMath math="\log |\mathcal{X}|" /> であること、そして、結合エントロピーが条件付きエントロピーの和に分けられることを示しました。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自己情報量 <InlineMath math="-\log p(x)" /> の平均がシャノンエントロピー <InlineMath math="H(X)" /> である（Definition 1.1-1）。</li>
                    <li><InlineMath math="0 \le H(X) \le \log |\mathcal{X}|" /> で、上界は一様分布のときに達成される（Proposition 1.1-1）。この証明には Lemma 1.1-1 を使う。</li>
                    <li>結合エントロピーは条件付きエントロピーの和に分けられる（Theorem 1.1-1）。</li>
                    <li>関数を施すとエントロピーは増えない（Proposition 1.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
