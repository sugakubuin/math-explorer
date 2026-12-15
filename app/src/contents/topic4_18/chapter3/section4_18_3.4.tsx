import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41811 } from '../figures/Figures';

export default function DomainsOfAttraction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">分散が有限な分布の和は、正しく中心化して <InlineMath math="\sqrt{n}" /> で割れば正規分布に近づきます。分散が無限大の場合はどうなるでしょうか。和の大きさは少数の特に大きな項に支配され、<InlineMath math="\sqrt{n}" /> より速く増大します。</p>

            <p className="leading-relaxed">このとき極限に現れるのが安定分布です。ある安定分布に収束する分布の集まりを、その安定分布の吸引域と呼びます。吸引域を決めるのは、分布の裾がどのように減衰するかです。べきに、ゆっくり変化する因子を掛けた形を扱うために、正則変動関数を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則変動関数</h2>

            <p className="leading-relaxed"><InlineMath math="x^{-\alpha} \log x" /> のような裾も、尺度を変えたときの比はべき関数と同じ極限をもちます。この性質だけを取り出します。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (吸引域と正則変動関数)">
                <p>正の関数 <InlineMath math="T" /> が、すべての <InlineMath math="\lambda > 0" /> で次を満たすとき、指数 <InlineMath math="\rho" /> の<b>正則変動関数</b>（regularly varying function）という。</p>
                <BlockMath math="\lim_{x \to \infty} \frac{T(\lambda x)}{T(x)} = \lambda^{\rho}" />
                <p className="mt-2"><InlineMath math="\rho = 0" /> のとき<b>緩変動関数</b>（slowly varying function）という。また <InlineMath math="X" /> の独立な複製の和 <InlineMath math="S_n" /> と定数 <InlineMath math="a_n > 0" />、<InlineMath math="b_n" /> で <InlineMath math="(S_n - b_n)/a_n \xrightarrow{d} Y" /> となるとき、<InlineMath math="X" /> は <InlineMath math="Y" /> の分布の<b>吸引域</b>（domain of attraction）に属するという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (対数を含む裾)">
                <p><InlineMath math="\log(\lambda x) / \log x \to 1" /> だから、<InlineMath math="\log x" /> は緩変動関数である。よって <InlineMath math="x^{-\alpha} \log x" /> は指数 <InlineMath math="-\alpha" /> の正則変動関数である。一方 <InlineMath math="2 + \sin x" /> は緩変動でない。比が極限をもたないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">有限な分散をもつ定数でない分布は、中心極限定理より正規分布の吸引域に属します。ここでは、指数が <InlineMath math="2" /> より小さい場合を扱います。正則変動する裾は、純粋なべきに近い評価をもちます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (正則変動関数の上下の評価)">
                <p><InlineMath math="T" /> を非増加で指数 <InlineMath math="-\alpha < 0" /> の正則変動関数とし、<InlineMath math="\alpha' > \alpha" /> とする。ある <InlineMath math="x_0" /> と <InlineMath math="C" /> があって、<InlineMath math="x_0 \leq y \leq x" /> で次が成り立つ。</p>
                <BlockMath math="T(y) \leq C \Big( \frac{x}{y} \Big)^{\alpha'} T(x)" />
                <p className="mt-2">とくに、ある <InlineMath math="c > 0" /> で <InlineMath math="T(x) \geq c x^{-\alpha'}" /> である。また <InlineMath math="\alpha'' < \alpha" /> に対して、ある <InlineMath math="C'" /> で <InlineMath math="T(x) \leq C' x^{-\alpha''}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0" /> を大きくとると、<InlineMath math="y \geq x_0" /> で <InlineMath math="T(y) \leq 2^{\alpha'} T(2y)" /> である。<InlineMath math="2^{k-1} y \leq x < 2^k y" /> となる <InlineMath math="k" /> をとって繰り返し使うと</p>
                <BlockMath math="T(y) \leq 2^{\alpha' k} T(2^k y) \leq 2^{\alpha'} \Big( \frac{x}{y} \Big)^{\alpha'} T(x)" />
                <p className="mt-2">となる。<InlineMath math="y = x_0" /> とすれば下からの評価を得る。上からの評価は、<InlineMath math="T(2y) \leq 2^{-\alpha''} T(y)" /> を繰り返して同様に得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題は、打ち切ったモーメントの大きさを裾で評価するために使います。純粋なべきの場合には、直接計算できます。</p>

            <ContentBox type="example" title="Example 3.4-2 (打ち切った2次モーメント)">
                <p><InlineMath math="P(|X| > x) = x^{-\alpha}" />（<InlineMath math="x \geq 1" />、<InlineMath math="0 < \alpha < 2" />）とする。<InlineMath math="E[X^2 ; |X| \leq x]" /> は <InlineMath math="\alpha (x^{2-\alpha} - 1)/(2 - \alpha)" /> で、<InlineMath math="x^2 P(|X| > x)" /> の定数倍の大きさである。分散が無限大になる速さは、裾で決まる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般化中心極限定理</h2>

            <p className="leading-relaxed">裾の正則変動に加えて、右と左の裾の割合が定まることを仮定します。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (一般化中心極限定理)">
                <p><InlineMath math="0 < \alpha < 2" /> とし、<InlineMath math="T(x) = P(|X| > x)" /> は指数 <InlineMath math="-\alpha" /> の正則変動関数、<InlineMath math="P(X > x)/T(x) \to p" /> とする。<InlineMath math="a_n = \inf\{ x : T(x) \leq 1/n \}" />、<InlineMath math="b_n = E[X/a_n ; |X| \leq a_n]" /> とおくと、独立な複製の和 <InlineMath math="S_n" /> について <InlineMath math="S_n/a_n - n b_n" /> は、三つ組 <InlineMath math="(0, 0, \nu)" /> の安定分布に分布収束する。ここで <InlineMath math="\nu" /> の密度は、<InlineMath math="x>0" /> で <InlineMath math="p \alpha x^{-1-\alpha}" />、<InlineMath math="x<0" /> で <InlineMath math="(1-p) \alpha |x|^{-1-\alpha}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_n \to \infty" /> で、正則変動より <InlineMath math="n T(a_n) \to 1" /> である。<InlineMath math="W = X/a_n" /> とおく。<InlineMath math="x > 0" /> で <InlineMath math="n P(W > x) \to p x^{-\alpha}" />、<InlineMath math="n P(W < -x) \to (1-p) x^{-\alpha}" /> である。</p>
                <p className="mt-2"><InlineMath math="\psi_n(t) = n E[e^{itW} - 1 - itW 1_{\{|W| \leq 1\}}]" /> を考える。<InlineMath math="|W| > \varepsilon" /> の部分は、分布関数の収束から <InlineMath math="\nu" /> についての積分に収束する。<InlineMath math="|W| \leq \varepsilon" /> の部分は <InlineMath math="t^2 n E[W^2 ; |W| \leq \varepsilon]/2" /> 以下である。このうち <InlineMath math="|X| \leq x_0" /> の寄与は <InlineMath math="n x_0^2 / a_n^2" /> 以下で <InlineMath math="0" /> に収束する。残りに Lemma 3.4-1 を <InlineMath math="\alpha' < 2" /> で使うと、上極限は <InlineMath math="\varepsilon^{2-\alpha}" /> の定数倍以下である。<InlineMath math="\nu" /> の側も同じだから、<InlineMath math="\psi_n(t) \to \psi(t)" /> である。</p>
                <p className="mt-2"><InlineMath math="\varphi_n" /> を <InlineMath math="W" /> の特性関数とする。<InlineMath math="\varphi_n - 1 = \psi_n/n + it b_n" /> である。<InlineMath math="r \in (\alpha/2, \min(\alpha, 1))" /> と <InlineMath math="\alpha' \in (\alpha, 2r)" /> をとると</p>
                <BlockMath math="|b_n| \leq \frac{E|X|^r}{a_n^r} \leq C n^{-r/\alpha'}" />
                <p className="mt-2">となるので、<InlineMath math="n b_n^2 \to 0" /> である。よって <InlineMath math="n \log \varphi_n(t) - itnb_n = \psi_n(t) + O(n |\varphi_n - 1|^2)" /> は <InlineMath math="\psi(t)" /> に収束する。レヴィの連続性定理より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">裾に緩変動する因子がある場合には、正規化定数の形が変わります。</p>

            <ContentBox type="example" title="Example 3.4-3 (対称なパレート分布)">
                <p><InlineMath math="P(|X| > x) = 1/x" />（<InlineMath math="x \geq 1" />）で対称とする。<InlineMath math="a_n = n" />、<InlineMath math="b_n = 0" /> である。<InlineMath math="p = 1/2" /> より</p>
                <BlockMath math="\psi(t) = \int_0^\infty \frac{\cos tx - 1}{x^2} \, dx = -\frac{\pi |t|}{2}" />
                <p className="mt-2">となる。よって <InlineMath math="S_n / n" /> は、尺度 <InlineMath math="\pi/2" /> のコーシー分布に収束する。大数の法則のように定数には近づかない。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>指数1の対称パレート分布の部分和と、比較のための正規分布の部分和。指数1では大きな跳びが目立つ。</>}>
                <Fig41811 />
            </Figure>

            <ContentBox type="example" title="Example 3.4-4 (対数の因子をもつ裾)">
                <p><InlineMath math="\alpha = 1.5" /> で <InlineMath math="T(x)" /> が <InlineMath math="x^{-1.5} \log x" /> の大きさのとき、<InlineMath math="n T(a_n) \to 1" /> より <InlineMath math="a_n" /> は <InlineMath math="(n \log n)^{2/3}" /> の定数倍になる。倍率は純粋なべき <InlineMath math="n^{1/\alpha}" /> からわずかにずれる。緩変動する因子は、正規化定数にだけ影響し、極限の分布は変えない。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の逆についても述べておきます。</p>

            <ContentBox type="remark" title="逆の定理">
                <p>実は、定理の裾の条件は必要条件でもあります。指数 <InlineMath math="\alpha < 2" /> の安定分布の吸引域に属するためには、裾が正則変動し、左右の割合が定まらなければなりません。正規分布の吸引域は、打ち切った2次モーメントが緩変動することで特徴づけられます。これはグネジェンコとコルモゴロフらの結果で、ここでは十分性だけを証明しました。</p>
            </ContentBox>

            <p className="leading-relaxed">分散が無限大の分布では、標本平均による推定が正規分布の理論どおりには働きません。裾の指数を調べることは、どの極限定理を使うべきかを判断する第一歩です。指数が1より小さい場合には、標本平均そのものが収束しないことに注意が必要です。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則変動関数は、尺度の比がべきに近づく関数である。</li>
                    <li>裾が指数 <InlineMath math="-\alpha" /> で正則変動すれば、和は指数 <InlineMath math="\alpha" /> の安定分布に収束する。</li>
                    <li>正規化定数は <InlineMath math="n P(|X| > a_n) \to 1" /> で定まる。</li>
                    <li>緩変動する因子は、正規化定数にだけ影響する。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">この章では、和の極限となる分布を調べました。次の章では視点を変えて、有限の <InlineMath math="n" /> で和が平均から大きく外れる確率を、指数型の不等式で抑えます。</p>
        </section>
    );
}
