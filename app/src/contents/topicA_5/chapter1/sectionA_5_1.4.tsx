import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function DifferentialEntropy() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでは、有限個の値をとる確率変数を扱ってきました。しかし、電圧や温度のように、連続な値をとる量を送る場合もあります。連続な値は、無限に細かく指定できるので、その値を正確に知るには、無限のビット数が必要です。したがって、離散のエントロピーの式をそのまま連続に拡張しても、「何ビットで表せるか」という意味は、そのままでは保たれません。それでも、確率密度関数 <InlineMath math="f" /> について、和を積分に置き換えた量は、情報の量を比べるために役に立ちます。</p>

            <p className="leading-relaxed">この節では、その量を微分エントロピーとして定め、離散のエントロピーとの関係と、基本的な性質を調べます。最後に、分散を固定したとき、微分エントロピーが最大になるのは正規分布であることを示します。この事実は、§3.4 のガウス通信路の容量と、§4.3 のガウス情報源の率・歪関数を求めるときの鍵になります。連続な確率変数の確率密度関数、期待値、正規分布は、確率論で学んだものを使います。この節からは、対数を自然対数にとり、単位をナット（nat）とします。ビットに直すには、<InlineMath math="\ln 2" /> で割ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分エントロピー</h2>

            <p className="leading-relaxed">確率密度関数 <InlineMath math="f" /> をもつ確率変数 <InlineMath math="X" /> について、離散の式 <InlineMath math="-\sum p \log p" /> の和を積分に、確率質量関数を密度に置き換えます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (微分エントロピー)">
                <p>確率密度関数 <InlineMath math="f" /> をもつ確率変数 <InlineMath math="X" /> について、<InlineMath math="f \ln f" /> が可積分であるとき、</p>
                <BlockMath math="h(X) = -\int_{-\infty}^{\infty} f(x) \ln f(x)\, dx" />
                <p>を <InlineMath math="X" /> の<b>微分エントロピー（differential entropy）</b>という。<InlineMath math="f(x) = 0" /> の点では <InlineMath math="0 \ln 0 = 0" /> とする。密度だけで決まるので、<InlineMath math="h(f)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (一様分布、指数分布、正規分布)">
                <p>(1) 区間 <InlineMath math="[0, a]" /> 上の一様分布（<InlineMath math="f = 1/a" />）では、次のとおりである。</p>
                <BlockMath math="h(X) = -\int_0^a \frac{1}{a} \ln \frac{1}{a}\, dx = \ln a" />
                <p><InlineMath math="a < 1" /> のときは負である。たとえば <InlineMath math="a = 1/2" /> で <InlineMath math="h = -\ln 2 \approx -0.693" /> となる。</p>
                <p className="mt-2">(2) 指数分布（<InlineMath math="f(x) = \lambda e^{-\lambda x}" />、<InlineMath math="x \ge 0" />）では、<InlineMath math="-\ln f(x) = -\ln \lambda + \lambda x" /> と <InlineMath math="E[X] = 1/\lambda" /> から、<InlineMath math="h(X) = 1 - \ln \lambda" /> である。</p>
                <p className="mt-2">(3) 正規分布 <InlineMath math="N(\mu, \sigma^2)" /> では、<InlineMath math="-\ln f(x) = \frac{1}{2} \ln (2\pi\sigma^2) + \frac{(x - \mu)^2}{2\sigma^2}" /> と <InlineMath math="E[(X - \mu)^2] = \sigma^2" /> から、次のとおりである。</p>
                <BlockMath math="h(X) = \frac{1}{2} \ln (2 \pi e \sigma^2)" />
            </ContentBox>

            <p className="leading-relaxed">離散のエントロピーと違って、微分エントロピーは負になりえます。また、確率変数を定数倍すると、値が変わります。これは、連続な量では、単位（メートルかセンチメートルか）を変えると、同じ量の「細かさ」が変わるためです。次の命題は、この変化を正確に述べます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (平行移動と拡大)">
                <p>微分エントロピー <InlineMath math="h(X)" /> が定まる確率変数 <InlineMath math="X" /> と、実数 <InlineMath math="c" />、<InlineMath math="a \ne 0" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} h(X + c) &= h(X), \\ h(aX) &= h(X) + \ln |a| \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> の密度を <InlineMath math="f" /> とすると、変数変換の公式（3-7 確率論I の Proposition 2.4-2）より、<InlineMath math="aX" /> の密度は <InlineMath math="f_a(y) = \frac{1}{|a|} f(y/a)" /> である。<InlineMath math="y = ax" /> と置換すると、<InlineMath math="dy = |a|\, dx" /> より、次を得る。</p>
                <BlockMath math="\begin{aligned} h(aX) &= -\int f_a(y) \ln f_a(y)\, dy \\ &= -\int f(x) \left( \ln f(x) - \ln |a| \right) dx \\ &= h(X) + \ln |a| \end{aligned}" />
                <p><InlineMath math="X + c" /> の密度は <InlineMath math="f(x - c)" /> で、<InlineMath math="x - c" /> を新しい変数に置き換えれば、積分の値は変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">この性質を、標準正規分布の拡大の例で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-2 (標準正規分布の拡大)">
                <p>標準正規分布 <InlineMath math="N(0, 1)" /> では、Example 1.4-1 (3) より <InlineMath math="h = \frac{1}{2} \ln (2 \pi e) \approx 1.419" /> である。これを 3 倍すると、<InlineMath math="N(0, 9)" /> に従い、Proposition 1.4-1 より、次のとおりである。</p>
                <BlockMath math="h(3X) = 1.419 + \ln 3 \approx 2.518" />
                <p>これは、<InlineMath math="\frac{1}{2} \ln (2 \pi e \cdot 9)" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">では、微分エントロピーの値は、何を表すのでしょうか。連続な値を、幅 <InlineMath math="\Delta" /> の区間に区切って、どの区間に入るかだけを記録すると、離散の確率変数 <InlineMath math="X^\Delta" /> が得られます。<InlineMath math="\Delta" /> を小さくすると、<InlineMath math="H(X^\Delta)" /> は限りなく大きくなりますが、その増え方は <InlineMath math="-\log \Delta" /> で、残りの部分が微分エントロピーに収束します。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (量子化とエントロピー)">
                <p>密度 <InlineMath math="f" /> が閉区間 <InlineMath math="[a, b]" /> 上で連続で、その外側で 0 であるとする。<InlineMath math="[a, b]" /> を幅 <InlineMath math="\Delta" /> の区間に等分し、<InlineMath math="X" /> が属する区間の番号を <InlineMath math="X^\Delta" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="H(X^\Delta) + \log \Delta \to -\int f(x) \log f(x)\, dx \quad (\Delta \to 0)" />
                <p>右辺は、底を 2 にとった微分エントロピー、すなわち <InlineMath math="h(X)/\ln 2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="i" /> 番目の区間を <InlineMath math="I_i" /> とすると、積分の平均値の定理より、<InlineMath math="I_i" /> の中の点 <InlineMath math="x_i" /> で、<InlineMath math="\displaystyle P(X^\Delta = i) = \int_{I_i} f = f(x_i) \Delta" /> となるものがある。よって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} H(X^\Delta) &= -\sum_i f(x_i) \Delta \log \left( f(x_i) \Delta \right) \\ &= -\sum_i f(x_i) \log f(x_i)\, \Delta - \log \Delta \end{aligned}" />
                <p>ここで、<InlineMath math="\displaystyle \sum_i f(x_i) \Delta = \sum_i P(X^\Delta = i) = 1" /> を使った。<InlineMath math="f \log f" /> は <InlineMath math="[a, b]" /> 上で連続なので、右辺の和は、<InlineMath math="\Delta \to 0" /> のとき、リーマン和として <InlineMath math="-\int f \log f" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">量子化とエントロピーの関係を、一様分布の例で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-3 ([0, 1] 上の一様分布の量子化)">
                <p><InlineMath math="[0, 1]" /> 上の一様分布は、<InlineMath math="h = \ln 1 = 0" /> である。幅 <InlineMath math="\Delta = 1/8" /> で 8 個の区間に分けると、各区間の確率は <InlineMath math="1/8" /> なので、<InlineMath math="H(X^\Delta) = 3" /> ビットである。確かに、<InlineMath math="H(X^\Delta) + \log \Delta = 3 - 3 = 0" /> となり、微分エントロピーに一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続分布のKLダイバージェンスと正規分布の最大エントロピー性</h2>

            <p className="leading-relaxed">微分エントロピー自体は、座標の取り方で値が変わりますが、2 つの量の間の違いを測る量は、座標の取り方によりません。KLダイバージェンスと相互情報量を、密度で定め直します。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (連続分布のKLダイバージェンスと相互情報量)">
                <p>確率密度関数 <InlineMath math="f, g" /> について、</p>
                <BlockMath math="D(f \,\|\, g) = \int_{f(x) > 0} f(x) \ln \frac{f(x)}{g(x)}\, dx" />
                <p>を<b>KLダイバージェンス</b>という。<InlineMath math="f > 0" /> となる点の集合で <InlineMath math="g = 0" /> となる部分が正の長さをもつときは <InlineMath math="D(f \,\|\, g) = \infty" /> とする。同時密度 <InlineMath math="f(x, y)" /> をもつ確率変数 <InlineMath math="X, Y" /> に対して、</p>
                <BlockMath math="I(X; Y) = D\bigl( f(x, y) \,\|\, f(x) f(y) \bigr)" />
                <p>を<b>相互情報量</b>、<InlineMath math="h(X \mid Y) = -\iint f(x, y) \ln f(x \mid y)\, dx\, dy" /> を<b>条件付き微分エントロピー</b>という。ここで、<InlineMath math="f(x \mid y) = f(x, y)/f(y)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (2 つの正規分布の KL ダイバージェンス)">
                <p><InlineMath math="f = N(\mu_1, \sigma_1^2)" />、<InlineMath math="g = N(\mu_2, \sigma_2^2)" /> とする。<InlineMath math="D(f \,\|\, g) = -h(f) - \int f \ln g" /> に、Example 1.4-1 (3) の <InlineMath math="h(f)" /> と、<InlineMath math="-\ln g(x) = \frac{1}{2} \ln (2\pi\sigma_2^2) + \frac{(x - \mu_2)^2}{2\sigma_2^2}" /> を代入し、<InlineMath math="E_f[(X - \mu_2)^2] = \sigma_1^2 + (\mu_1 - \mu_2)^2" /> を使うと、次を得る。</p>
                <BlockMath math="D(f \,\|\, g) = \ln \frac{\sigma_2}{\sigma_1} + \frac{\sigma_1^2 + (\mu_1 - \mu_2)^2}{2 \sigma_2^2} - \frac{1}{2}" />
                <p><InlineMath math="N(0, 1)" /> と <InlineMath math="N(1, 4)" /> では、<InlineMath math="D(N(0,1) \,\|\, N(1,4)) = \ln 2 + \frac{2}{8} - \frac{1}{2} \approx 0.443" /> であり、逆向きは <InlineMath math="D(N(1,4) \,\|\, N(0,1)) = -\ln 2 + \frac{5}{2} - \frac{1}{2} \approx 1.307" /> である。向きによって値が異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">連続の場合にも、Theorem 1.2-1 と同じ形の不等式が成り立ちます。証明は、和を積分に置き換えるだけで、Lemma 1.1-1 を使う点も同じです。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (連続版のギブスの不等式)">
                <p>確率密度関数 <InlineMath math="f, g" /> について、次が成り立つ。等号は <InlineMath math="f = g" />（ほとんど至る所）のときに限る。</p>
                <BlockMath math="D(f \,\|\, g) \ge 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D(f \,\|\, g) = \infty" /> のときは明らかなので、<InlineMath math="f > 0" /> の点でほとんど至る所 <InlineMath math="g > 0" /> であるとする。Lemma 1.1-1 を <InlineMath math="y = g(x)/f(x)" /> に使うと、<InlineMath math="f > 0" /> の点で <InlineMath math="f \ln (g/f) \le g - f" /> であり、次を得る。</p>
                <BlockMath math="\begin{aligned} -D(f \,\|\, g) &= \int_{f > 0} f \ln \frac{g}{f}\, dx \\ &\le \int_{f > 0} g\, dx - 1 \le 0 \end{aligned}" />
                <p>等号が成り立つのは、<InlineMath math="f > 0" /> の点でほとんど至る所 <InlineMath math="g = f" /> で、かつ <InlineMath math="\displaystyle \int_{f > 0} g = 1" /> のとき、すなわち <InlineMath math="f = g" /> のときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">離散のときと同様に、相互情報量が 0 以上であることから、連続変数でも、条件付けで微分エントロピーは増えない、という性質が従います。第 3 章と第 4 章で、条件付き微分エントロピーを使った計算をするときに、この式を使います。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (連続変数の相互情報量)">
                <p>同時密度をもつ確率変数 <InlineMath math="X, Y" /> について、次が成り立つ。</p>
                <BlockMath math="I(X; Y) = h(X) - h(X \mid Y) \ge 0" />
                <p>特に <InlineMath math="h(X \mid Y) \le h(X)" /> であり、等号は <InlineMath math="X" /> と <InlineMath math="Y" /> が独立のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x, y)/(f(x) f(y)) = f(x \mid y)/f(x)" /> なので、Proposition 1.2-2 の証明と同じ式変形により、<InlineMath math="I(X; Y) = h(X) - h(X \mid Y)" /> を得る。非負性と等号条件は、Theorem 1.4-1 を <InlineMath math="f(x, y)" /> と <InlineMath math="f(x) f(y)" /> に使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、この節の主定理です。離散では、値の範囲が決まれば、一様分布がエントロピー最大でした。連続では、範囲が実数全体のときは、一様分布が使えません。かわりに、分散（ばらつきの大きさ）を固定すると、エントロピーが最大になるのが、正規分布です。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (正規分布の最大エントロピー性)">
                <p>平均が <InlineMath math="\mu" />、分散が <InlineMath math="\sigma^2" /> である確率密度関数 <InlineMath math="f" /> について、<InlineMath math="h(f)" /> が定まるとき、次が成り立つ。等号は <InlineMath math="f" /> が <InlineMath math="N(\mu, \sigma^2)" /> の密度のときに限る。</p>
                <BlockMath math="h(f) \le \frac{1}{2} \ln (2 \pi e \sigma^2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi" /> を <InlineMath math="N(\mu, \sigma^2)" /> の密度とする。<InlineMath math="-\ln \varphi(x) = \frac{1}{2} \ln (2\pi\sigma^2) + \frac{(x - \mu)^2}{2\sigma^2}" /> であり、<InlineMath math="f" /> の分散が <InlineMath math="\sigma^2" /> なので、<InlineMath math="-\int f \ln \varphi = \frac{1}{2} \ln (2\pi\sigma^2) + \frac{1}{2}" /> である。したがって、Theorem 1.4-1 より、次を得る。</p>
                <BlockMath math="\begin{aligned} 0 \le D(f \,\|\, \varphi) &= -h(f) - \int f \ln \varphi \\ &= -h(f) + \frac{1}{2} \ln (2 \pi e \sigma^2) \end{aligned}" />
                <p>等号は <InlineMath math="f = \varphi" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明のポイントは、<InlineMath math="\ln \varphi" /> が 2 次式なので、<InlineMath math="\int f \ln \varphi" /> が、<InlineMath math="f" /> の分散だけで決まることです。そのため、どんな <InlineMath math="f" /> でも、同じ式で評価できます。分散を揃えた 3 つの分布で、実際に値を比べてみましょう。</p>

            <ContentBox type="example" title="Example 1.4-5 (分散 1 の 3 つの分布)">
                <p>平均 0、分散 1 の 3 つの密度を比べる。</p>
                <p>(1) 正規分布 <InlineMath math="N(0, 1)" />: <InlineMath math="h = \frac{1}{2} \ln (2\pi e) \approx 1.419" />。</p>
                <p>(2) 区間 <InlineMath math="[-\sqrt{3}, \sqrt{3}]" /> 上の一様分布（分散は <InlineMath math="(2\sqrt{3})^2/12 = 1" />）: <InlineMath math="h = \ln (2\sqrt{3}) \approx 1.242" />。</p>
                <p>(3) ラプラス分布 <InlineMath math="f(x) = \frac{1}{2b} e^{-|x|/b}" />、<InlineMath math="b = 1/\sqrt{2}" />（分散は <InlineMath math="2b^2 = 1" />）: <InlineMath math="E|X| = b" /> より <InlineMath math="h = \ln (2b) + 1 \approx 1.347" />。</p>
                <p className="mt-2">3 つとも、Theorem 1.4-2 の上界 <InlineMath math="1.419" /> 以下であり、等号は正規分布だけで成り立つ。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>平均 0、分散 1 の 3 つの密度（Example 1.4-5）。正規分布（<InlineMath math="h \approx 1.419" />）、ラプラス分布（<InlineMath math="h \approx 1.347" />）、一様分布（<InlineMath math="h \approx 1.242" />）。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">Figure 1.4-1 のように、同じ分散でも、裾が広がり、中央がなだらかな分布ほど、不確かさが大きくなります。一様分布は、範囲の外側が完全に確定しているので、微分エントロピーが小さくなります。</p>

            <ContentBox type="remark" title="離散の場合との対応と、微分エントロピーの意味">
                <p>Proposition 1.1-1 では、値が有限個のとき、一様分布がエントロピー最大でした。Theorem 1.4-2 は、その連続版で、「分散が与えられたとき、最もばらけた分布が正規分布である」と言えます。中心極限定理で、多くの独立な量の和が正規分布に近づくことも、エントロピーが増える方向への変化として、理解できることが知られています。微分エントロピーの値そのものは、座標の取り方で変わりますが、相互情報量や KL ダイバージェンスは、座標を可逆に変えても変わりません。通信路の容量のように、2 つの量の関係を測る量だけが、実際の意味をもつのは、このためです。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、エントロピー、KL ダイバージェンス、相互情報量を定義し、その基本的な不等式を、離散と連続の両方で示しました。次の章では、これらの量を使って、データ圧縮の限界を調べます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分エントロピー <InlineMath math="h(X) = -\int f \ln f" /> は負になりえて、平行移動で不変、<InlineMath math="a" /> 倍で <InlineMath math="\ln |a|" /> だけ増える（Definition 1.4-1、Proposition 1.4-1）。</li>
                    <li>幅 <InlineMath math="\Delta" /> で量子化した離散変数のエントロピーは、<InlineMath math="h(X) - \log \Delta" /> に近づく（Proposition 1.4-2）。</li>
                    <li>連続版のギブスの不等式から、<InlineMath math="I(X; Y) \ge 0" /> と <InlineMath math="h(X \mid Y) \le h(X)" /> が従う（Theorem 1.4-1、Corollary 1.4-1）。</li>
                    <li>分散 <InlineMath math="\sigma^2" /> の密度の中で、微分エントロピーが最大なのは正規分布で、<InlineMath math="\frac{1}{2} \ln (2 \pi e \sigma^2)" /> である（Theorem 1.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
