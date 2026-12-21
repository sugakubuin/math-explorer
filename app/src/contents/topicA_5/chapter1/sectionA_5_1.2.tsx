import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function MutualInformationAndKLDivergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">2 つの確率変数 <InlineMath math="X" /> と <InlineMath math="Y" /> の間に、どれだけの関係があるかを測りたいとします。<InlineMath math="Y" /> を知ったことで、<InlineMath math="X" /> についての不確かさがどれだけ減ったかを数えるのが、自然な測り方です。これが相互情報量です。通信であれば、受け取った記号 <InlineMath math="Y" /> から、送った記号 <InlineMath math="X" /> について、平均でどれだけの情報が得られるかを表します。</p>

            <p className="leading-relaxed">この量は、実は「2 つの確率分布がどれだけ違うか」を測る KL ダイバージェンスの特別な場合として書けます。この節では、まず KL ダイバージェンスを定めて、それが 0 以上であることを示します。この不等式から、相互情報量が 0 以上であることと、「条件を付けるとエントロピーは増えない」という重要な性質が導かれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">KLダイバージェンス</h2>

            <p className="leading-relaxed">同じ有限集合上の 2 つの確率分布 <InlineMath math="p" /> と <InlineMath math="q" /> があるとします。本当の分布は <InlineMath math="p" /> なのに、<InlineMath math="q" /> だと思って符号を作ると、どれだけ無駄が出るでしょうか。この無駄の平均の大きさが、次の量です。§2.2 で、この解釈を具体的に確かめます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (KLダイバージェンス)">
                <p>有限集合 <InlineMath math="\mathcal{X}" /> 上の確率分布 <InlineMath math="p, q" /> に対して、</p>
                <BlockMath math="D(p \,\|\, q) = \sum_{x:\, p(x) > 0} p(x) \log \frac{p(x)}{q(x)}" />
                <p>を、<InlineMath math="p" /> の <InlineMath math="q" /> に対する<b>KLダイバージェンス（Kullback–Leibler divergence）</b>、<b>相対エントロピー（relative entropy）</b>、<b>カルバック＝ライブラー情報量</b>という。<InlineMath math="\mathrm{KL}(p \,\|\, q)" /> とも書く。<InlineMath math="p(x) > 0" /> かつ <InlineMath math="q(x) = 0" /> となる <InlineMath math="x" /> があるときは、<InlineMath math="D(p \,\|\, q) = \infty" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (2 値の分布の KL ダイバージェンス)">
                <p><InlineMath math="p = (1/2, 1/2)" />、<InlineMath math="q = (1/4, 3/4)" /> のとき、次のとおりである。</p>
                <BlockMath math="\begin{aligned} D(p \,\|\, q) &= \frac{1}{2} \log 2 + \frac{1}{2} \log \frac{2}{3} \\ &= 1 - \frac{1}{2} \log 3 \approx 0.208 \end{aligned}" />
                <p>順序を入れ替えると、次のとおりであり、値が異なる。</p>
                <BlockMath math="\begin{aligned} D(q \,\|\, p) &= \frac{1}{4} \log \frac{1}{2} + \frac{3}{4} \log \frac{3}{2} \\ &= \frac{3}{4} \log 3 - 1 \approx 0.189 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">KLダイバージェンスは、2 つの分布の「違い」を測りますが、Example 1.2-1 のように <InlineMath math="p" /> と <InlineMath math="q" /> について対称ではありません。それでも、0 以上であり、等号は 2 つの分布が一致するときに限る、という、距離に似た性質をもちます。これを示すのに、Lemma 1.1-1 を使います。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (ギブスの不等式)">
                <p>有限集合上の確率分布 <InlineMath math="p, q" /> について、次が成り立つ。等号は <InlineMath math="p = q" /> のときに限る。</p>
                <BlockMath math="D(p \,\|\, q) \ge 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D(p \,\|\, q) = \infty" /> のときは明らかなので、<InlineMath math="S = \{x : p(x) > 0\}" /> の各点で <InlineMath math="q(x) > 0" /> と仮定する。Lemma 1.1-1 を <InlineMath math="\log y \le (y - 1)/\ln 2" /> の形で <InlineMath math="y = q(x)/p(x)" /> に使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} -D(p \,\|\, q) &= \sum_{x \in S} p(x) \log \frac{q(x)}{p(x)} \\ &\le \frac{1}{\ln 2} \sum_{x \in S} \left( q(x) - p(x) \right) \\ &= \frac{1}{\ln 2} \left( \sum_{x \in S} q(x) - 1 \right) \le 0 \end{aligned}" />
                <p>よって <InlineMath math="D(p \,\|\, q) \ge 0" /> である。等号が成り立つとき、各 <InlineMath math="x \in S" /> で <InlineMath math="q(x)/p(x) = 1" /> であり、かつ <InlineMath math="\displaystyle \sum_{x \in S} q(x) = 1" /> なので、<InlineMath math="S" /> の外で <InlineMath math="q = 0" /> となる。したがって <InlineMath math="p = q" /> である。逆に <InlineMath math="p = q" /> なら <InlineMath math="D = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">次に、KL ダイバージェンスが 0 や無限大になる場合を、例で見ます。</p>

            <ContentBox type="example" title="Example 1.2-2 (値が 0 になる場合と無限大になる場合)">
                <p>(1) <InlineMath math="p = q" /> のとき、すべての項で <InlineMath math="\log (p/q) = 0" /> なので、<InlineMath math="D(p \,\|\, q) = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="p = (1/2, 1/2)" />、<InlineMath math="q = (1, 0)" /> のとき、<InlineMath math="p(2) > 0" /> かつ <InlineMath math="q(2) = 0" /> なので <InlineMath math="D(p \,\|\, q) = \infty" /> である。一方、<InlineMath math="D(q \,\|\, p) = 1 \cdot \log (1 / (1/2)) = 1" /> は有限である。</p>
            </ContentBox>

            <p className="leading-relaxed">KLダイバージェンスの性質として、もう 1 つ必要になるのが凸性です。§3.2 で通信路容量の計算、§4.1 で率・歪関数を扱うときに、最大値や最小値の存在を保証するために使います。まず、その準備として、和の形の不等式を示します。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (対数和不等式)">
                <p>非負の実数 <InlineMath math="a_1, \ldots, a_m" /> と <InlineMath math="b_1, \ldots, b_m" /> について、<InlineMath math="a = \sum a_i" />、<InlineMath math="b = \sum b_i" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\sum_{i=1}^m a_i \log \frac{a_i}{b_i} \ge a \log \frac{a}{b}" />
                <p>ただし、<InlineMath math="0 \log (0/c) = 0" />、<InlineMath math="c > 0" /> かつ <InlineMath math="d = 0" /> のとき <InlineMath math="c \log (c/d) = \infty" /> と約束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = 0" /> のときは両辺が 0 である。<InlineMath math="a > 0" /> で、ある <InlineMath math="i" /> について <InlineMath math="a_i > 0" /> かつ <InlineMath math="b_i = 0" /> のときは、左辺が <InlineMath math="\infty" /> であり、不等式は成り立つ。そうでないとき、<InlineMath math="b > 0" /> であり、<InlineMath math="p_i = a_i/a" />、<InlineMath math="q_i = b_i/b" /> は確率分布になる。</p>
                <BlockMath math="\begin{aligned} \sum_i a_i \log \frac{a_i}{b_i} &= a \sum_i p_i \left( \log \frac{p_i}{q_i} + \log \frac{a}{b} \right) \\ &= a D(p \,\|\, q) + a \log \frac{a}{b} \end{aligned}" />
                <p>Theorem 1.2-1 より <InlineMath math="D(p \,\|\, q) \ge 0" /> なので、求める不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対数和不等式は、2 つの分布の「混ぜ合わせ」についての凸性を与えます。分布の組 <InlineMath math="(p, q)" /> を、2 つの組の凸結合で動かしたとき、KLダイバージェンスは、両端の値の凸結合以下になります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (KLダイバージェンスの凸性)">
                <p>確率分布の組 <InlineMath math="(p_1, q_1)" />、<InlineMath math="(p_2, q_2)" /> と <InlineMath math="0 \le \lambda \le 1" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &D(\lambda p_1 + (1 - \lambda) p_2 \,\|\, \lambda q_1 + (1 - \lambda) q_2) \\ &\quad \le \lambda D(p_1 \,\|\, q_1) + (1 - \lambda) D(p_2 \,\|\, q_2) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="x" /> について、Lemma 1.2-1 を <InlineMath math="a_1 = \lambda p_1(x)" />、<InlineMath math="a_2 = (1 - \lambda) p_2(x)" />、<InlineMath math="b_1 = \lambda q_1(x)" />、<InlineMath math="b_2 = (1 - \lambda) q_2(x)" /> に使う。<InlineMath math="\lambda" /> は対数の中で約分されるので、次を得る。</p>
                <BlockMath math="\begin{aligned} &(a_1 + a_2) \log \frac{a_1 + a_2}{b_1 + b_2} \\ &\quad \le \lambda p_1(x) \log \frac{p_1(x)}{q_1(x)} + (1 - \lambda) p_2(x) \log \frac{p_2(x)}{q_2(x)} \end{aligned}" />
                <p>これを <InlineMath math="x" /> について足し合わせると、左辺の和は、混合した分布の KL ダイバージェンスになり、求める不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互情報量</h2>

            <p className="leading-relaxed"><InlineMath math="X" /> と <InlineMath math="Y" /> が独立なら、同時分布は周辺分布の積 <InlineMath math="p(x) p(y)" /> に一致します。独立から離れているほど、同時分布と積の分布は、違うはずです。この違いを KL ダイバージェンスで測ったものが、相互情報量です。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (相互情報量)">
                <p>有限集合に値をとる確率変数 <InlineMath math="X, Y" /> に対して、同時分布 <InlineMath math="p(x, y)" /> と、周辺分布の積 <InlineMath math="p(x) p(y)" /> との KL ダイバージェンス</p>
                <BlockMath math="I(X; Y) = \sum_{x, y} p(x, y) \log \frac{p(x, y)}{p(x) p(y)}" />
                <p>を、<InlineMath math="X" /> と <InlineMath math="Y" /> の<b>相互情報量（mutual information）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (Example 1.1-3 の相互情報量)">
                <p>Example 1.1-3 の同時分布では、<InlineMath math="p(x) p(y)" /> の値は <InlineMath math="(0,0) \mapsto 3/8" />、<InlineMath math="(0,1) \mapsto 3/8" />、<InlineMath math="(1,0) \mapsto 1/8" />、<InlineMath math="(1,1) \mapsto 1/8" /> である。確率正の 3 つの項を足すと、次のとおりである。</p>
                <BlockMath math="\begin{aligned} I(X; Y) &= \frac{1}{2} \log \frac{4}{3} + \frac{1}{4} \log \frac{2}{3} + \frac{1}{4} \log 2 \\ &\approx 0.208 - 0.146 + 0.25 \\ &= 0.311 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">相互情報量は、エントロピーを使って、いくつもの形に書き直せます。特に、「<InlineMath math="Y" /> を知ったことによる <InlineMath math="X" /> の不確かさの減少量」という解釈が、通信路の理論の出発点になります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (相互情報量とエントロピー)">
                <p>確率変数 <InlineMath math="X, Y" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} I(X; Y) &= H(X) - H(X \mid Y) \\ &= H(Y) - H(Y \mid X) \\ &= H(X) + H(Y) - H(X, Y) \end{aligned}" />
                <p>また <InlineMath math="I(X; Y) \ge 0" /> であり、等号は <InlineMath math="X" /> と <InlineMath math="Y" /> が独立のときに限る。さらに <InlineMath math="I(X; X) = H(X)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p(x, y) > 0" /> のとき <InlineMath math="p(x, y)/(p(x) p(y)) = p(x \mid y)/p(x)" /> なので、定義の式は次のように変形できる。</p>
                <BlockMath math="\begin{aligned} I(X; Y) &= \sum_{x, y} p(x, y) \log p(x \mid y) \\ &\quad - \sum_{x, y} p(x, y) \log p(x) \\ &= -H(X \mid Y) + H(X) \end{aligned}" />
                <p><InlineMath math="X" /> と <InlineMath math="Y" /> の役割を入れ替えると、2 番目の等号を得る。Theorem 1.1-1 の <InlineMath math="H(X \mid Y) = H(X, Y) - H(Y)" /> を 1 番目の式に代入すると、3 番目の等号を得る。</p>
                <p className="mt-2">定義より <InlineMath math="I(X; Y)" /> は同時分布と積の分布の KL ダイバージェンスなので、Theorem 1.2-1 から 0 以上であり、等号は <InlineMath math="p(x, y) = p(x) p(y)" /> がすべての <InlineMath math="(x, y)" /> で成り立つとき、すなわち独立のときに限る。最後に、<InlineMath math="H(X \mid X) = 0" /> から <InlineMath math="I(X; X) = H(X)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">相互情報量の 3 通りの式が一致することを、例で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-4 (3 通りの式の確認)">
                <p>Example 1.1-3 の値を使うと、3 通りの式は、どれも Example 1.2-3 の値 <InlineMath math="0.311" /> を与える。</p>
                <BlockMath math="\begin{aligned} H(X) - H(X \mid Y) &= 0.811 - 0.5 = 0.311, \\ H(Y) - H(Y \mid X) &= 1 - 0.689 = 0.311, \\ H(X) + H(Y) - H(X, Y) &= 1.811 - 1.5 = 0.311 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">Proposition 1.2-2 の内容は、2 つの円を重ねた図で、見やすく表せます。円の面積がそれぞれ <InlineMath math="H(X)" /> と <InlineMath math="H(Y)" /> にあたり、重なった部分が相互情報量、重ならない部分が条件付きエントロピーです。この図は、後の章で、エントロピーの等式を思い出すときの助けになります。</p>

            <Figure label="Figure 1.2-1" caption={<>エントロピーと相互情報量の関係。数値は Example 1.1-3 の分布のもの（<InlineMath math="H(X) = 0.811" />、<InlineMath math="H(Y) = 1" />、<InlineMath math="I(X; Y) = 0.311" />、<InlineMath math="H(X \mid Y) = 0.5" />、<InlineMath math="H(Y \mid X) = 0.689" />）。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">相互情報量が 0 以上であることから、「条件を付けると、不確かさは平均として増えない」という、直感に合う性質が従います。これを使うと、複数の確率変数の結合エントロピーが、個別のエントロピーの和以下であることもわかります。</p>

            <ContentBox type="corollary" title="Corollary 1.2-1 (条件付けによるエントロピーの減少)">
                <p>確率変数 <InlineMath math="X" /> と <InlineMath math="Y" />（複数の確率変数の組でもよい）について、次が成り立つ。</p>
                <BlockMath math="H(X \mid Y) \le H(X)" />
                <p>また、確率変数 <InlineMath math="X_1, \ldots, X_n" /> について、次が成り立つ。等号は <InlineMath math="X_1, \ldots, X_n" /> が互いに独立であるときに限る。</p>
                <BlockMath math="H(X_1, \ldots, X_n) \le \sum_{i=1}^n H(X_i)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は、Proposition 1.2-2 の <InlineMath math="H(X) - H(X \mid Y) = I(X; Y) \ge 0" /> そのものである。後半は、Theorem 1.1-1 より <InlineMath math="\displaystyle H(X_1, \ldots, X_n) = \sum_i H(X_i \mid X_1, \ldots, X_{i-1})" /> であり、前半を各項に使うと、<InlineMath math="H(X_i \mid X_1, \ldots, X_{i-1}) \le H(X_i)" /> を得る。等号が成り立つのは、各 <InlineMath math="i" /> で <InlineMath math="I(X_i; (X_1, \ldots, X_{i-1})) = 0" />、すなわち <InlineMath math="X_i" /> が、それ以前の変数の組と独立であるとき、つまり全体が互いに独立のときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 1.2-1 の前半は、あくまで平均についての主張です。Example 1.1-3 で <InlineMath math="Y = 1" /> と知ったとき、残る不確かさは <InlineMath math="H(X \mid Y = 1) = 1" /> ビットで、<InlineMath math="H(X) \approx 0.811" /> より増えています。それでも、<InlineMath math="Y = 0" /> のときに <InlineMath math="X" /> が確定する（0 ビット）ことと平均すると、<InlineMath math="H(X \mid Y) = 0.5" /> に減ります。</p>

            <ContentBox type="remark" title="KLダイバージェンスは距離ではない">
                <p>KLダイバージェンスは、0 以上で、等号が一致のときに限るという点で、距離に似ていますが、距離の公理を満たしません。Example 1.2-1 のように対称性が成り立たず、三角不等式も成り立ちません。それでも、2 つの分布の「識別のしやすさ」を、確率の積の比という自然な形で測るので、仮説検定や機械学習、統計力学などで広く使われます。§6.2 では、KLダイバージェンスの 2 次近似が、フィッシャー情報量による距離を与えることを見ます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で示した相互情報量の非負性は、次の節の、データ処理不等式とファノの不等式の証明に、くり返し使われます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>KLダイバージェンス <InlineMath math="D(p \,\|\, q)" /> は 0 以上で、等号は <InlineMath math="p = q" /> に限る（Theorem 1.2-1）。対称ではない。</li>
                    <li>対数和不等式（Lemma 1.2-1）から、KLダイバージェンスの凸性が従う（Proposition 1.2-1）。</li>
                    <li>相互情報量は、同時分布と積の分布の KL ダイバージェンスで、エントロピーを使った 3 通りの式で書ける。0 以上で、独立のときに限り 0 である（Proposition 1.2-2）。</li>
                    <li>条件付けによって、エントロピーは平均として増えない（Corollary 1.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
