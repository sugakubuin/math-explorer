import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4187 } from '../figures/Figures';

export default function EdgeworthExpansion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ベリー＝エセーンの定理は、誤差が <InlineMath math="n^{-1/2}" /> の程度であることを教えました。実は、この誤差には規則的な形があります。分布が左右非対称であれば、その歪みが正規分布からのずれとして最初に現れるのです。</p>

            <p className="leading-relaxed">このずれを式で書けば、正規近似を1段階改良できます。これがエッジワース展開です。統計学では、信頼区間や検定の精度を高めるために使われます。この節では、3次モーメントが有限で分布が非格子である場合に、第1の補正項が正しいことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">補正項の形</h2>

            <p className="leading-relaxed">補正の形は、特性関数の展開から予想できます。標準化した和の特性関数の対数は、<InlineMath math="n^{-1/2}" /> の項として3次モーメントを含みます。指数関数を展開すると、<InlineMath math="e^{-t^2/2}" /> に <InlineMath math="(it)^3" /> を掛けた項が現れます。この項に対応する分布側の関数を求めます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (エッジワース近似)">
                <p><InlineMath math="E[X] = 0" />、<InlineMath math="E[X^2] = 1" />、<InlineMath math="\mu_3 = E[X^3]" /> とする。<InlineMath math="\Phi" /> と <InlineMath math="\phi" /> を標準正規分布の分布関数と密度として、次の関数を<b>第1次エッジワース近似</b>（first order Edgeworth approximation）という。</p>
                <BlockMath math="G_n(x) = \Phi(x) - \frac{\mu_3}{6 \sqrt{n}} (x^2 - 1) \phi(x)" />
                <p className="mt-2"><InlineMath math="\mu_3" /> を<b>歪度</b>（わいど、skewness）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (指数分布の補正)">
                <p><InlineMath math="X + 1" /> が平均 <InlineMath math="1" /> の指数分布に従うとき、<InlineMath math="\mu_3 = 2" /> である。よって</p>
                <BlockMath math="G_n(x) = \Phi(x) - \frac{(x^2 - 1) \phi(x)}{3 \sqrt{n}}" />
                <p className="mt-2">となる。<InlineMath math="n = 9" />、<InlineMath math="x = 0" /> では <InlineMath math="G_n(0) = 0.5 + 0.399/9 \approx 0.544" /> である。中央値が平均より小さいことを反映して、<InlineMath math="0.5" /> より大きくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">関数 <InlineMath math="G_n" /> は非減少とは限らないので、分布関数ではありません。それでも、平滑化の不等式は適用できるように述べておきました。まず、対応するフーリエ変換を確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (補正項の変換)">
                <p>次が成り立つ。</p>
                <BlockMath math="\int e^{itx} G_n'(x) \, dx = e^{-t^2/2} \Big( 1 + \frac{\mu_3 (it)^3}{6 \sqrt{n}} \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x^2 - 1) \phi(x) = \phi''(x)" /> である。よって <InlineMath math="G_n' = \phi - \mu_3 \phi''' / (6\sqrt{n})" /> となる。部分積分を3回行うと</p>
                <BlockMath math="\int e^{itx} \phi'''(x) \, dx = -(it)^3 e^{-t^2/2}" />
                <p className="mt-2">となるので、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">歪度が消える場合には、補正の形がどう変わるかを見ておきます。</p>

            <ContentBox type="example" title="Example 2.4-2 (対称な分布)">
                <p><InlineMath math="X" /> の分布が原点について対称ならば <InlineMath math="\mu_3 = 0" /> で、<InlineMath math="G_n = \Phi" /> である。このとき非格子で3次モーメントが有限ならば、次の定理より、正規近似の誤差は <InlineMath math="n^{-1/2}" /> より速く小さくなる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">展開の有効性</h2>

            <p className="leading-relaxed">格子分布では、分布関数に大きさ <InlineMath math="n^{-1/2}" /> の跳びがあるので、なめらかな関数による補正では誤差を <InlineMath math="o(n^{-1/2})" /> にできません。非格子という仮定は、この障害を除くためのものです。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (エッジワース展開)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を独立同分布で、平均 <InlineMath math="0" />、分散 <InlineMath math="1" />、<InlineMath math="E|X_1|^3 < \infty" /> の非格子分布とする。<InlineMath math="F_n" /> を <InlineMath math="S_n/\sqrt{n}" /> の分布関数とすると、次が成り立つ。</p>
                <BlockMath math="\sup_x |F_n(x) - G_n(x)| = o(n^{-1/2})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a > 0" /> を大きく固定し、Theorem 2.2-1 を <InlineMath math="G = G_n" />、<InlineMath math="T = a\sqrt{n}" /> で使う。<InlineMath math="m" /> は <InlineMath math="n" /> によらずにとれるので、第2項は <InlineMath math="C/(a\sqrt{n})" /> 以下である。</p>
                <p className="mt-2"><InlineMath math="\psi_n" /> を Proposition 2.4-1 の右辺とし、<InlineMath math="s = t/\sqrt{n}" /> とする。テイラー展開より <InlineMath math="\varphi(s) = 1 - s^2/2 + \mu_3 (is)^3/6 + o(s^3)" /> だから</p>
                <BlockMath math="\log \varphi(s) = -\frac{s^2}{2} + \frac{\mu_3 (is)^3}{6} + r(s)" />
                <p className="mt-2">で <InlineMath math="r(s) = o(|s|^3)" /> である。<InlineMath math="\alpha = n \log\varphi(s) + t^2/2" />、<InlineMath math="\beta = \mu_3 (it)^3 / (6\sqrt{n})" /> とおく。任意の <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\delta" /> を小さくすると、<InlineMath math="|t| \leq \delta\sqrt{n}" /> で</p>
                <BlockMath math="|\alpha - \beta| \leq \frac{\varepsilon |t|^3}{\sqrt{n}}" />
                <p className="mt-2">となり、<InlineMath math="|\alpha|, |\beta| \leq t^2/4" /> である。<InlineMath math="|e^{\alpha} - 1 - \beta| \leq (|\alpha - \beta| + |\beta|^2/2) e^{\max(|\alpha|, |\beta|)}" /> より</p>
                <BlockMath math="\begin{aligned} |\varphi(s)^n - \psi_n(t)| \leq e^{-t^2/4} \\ \times \Big( \frac{\varepsilon |t|^3}{\sqrt{n}} + \frac{\mu_3^2 t^6}{72 n} \Big) \end{aligned}" />
                <p className="mt-2">となる。これを <InlineMath math="|t|" /> で割って積分すると、<InlineMath math="\sqrt{n}" /> 倍の上極限は <InlineMath math="\varepsilon" /> の定数倍以下である。</p>
                <p className="mt-2"><InlineMath math="\delta\sqrt{n} \leq |t| \leq a\sqrt{n}" /> では、非格子性より <InlineMath math="\delta \leq |s| \leq a" /> で <InlineMath math="|\varphi(s)| \leq q < 1" /> である。よって <InlineMath math="\varphi(s)^n" /> の寄与は指数的に小さく、<InlineMath math="\psi_n" /> の寄与も同じである。以上より</p>
                <BlockMath math="\limsup_n \sqrt{n} \sup_x |F_n - G_n| \leq \frac{C}{a}" />
                <p className="mt-2">となる。<InlineMath math="a" /> は任意なので、左辺は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>指数分布の和を標準化した分布と正規分布の差。第1次の補正項が差の大部分を説明する。</>}>
                <Fig4187 />
            </Figure>

            <ContentBox type="example" title="Example 2.4-3 (補正の効果)">
                <p>指数分布の場合で <InlineMath math="n = 9" />、<InlineMath math="x = 0" /> とする。正確な値 <InlineMath math="F_9(0)" /> はガンマ分布の確率 <InlineMath math="P(\Gamma_9 \leq 9) \approx 0.544" /> である。正規近似は <InlineMath math="0.5" /> で誤差は約 <InlineMath math="0.044" /> だが、Example 2.4-1 の近似 <InlineMath math="0.544" /> はほとんど一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">正規分布の分位点を使う統計の手法も、この展開で補正できます。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (分位点の補正)">
                <p>定理の仮定のもとで、<InlineMath math="z" /> を固定し <InlineMath math="x_n = z + \mu_3 (z^2 - 1)/(6\sqrt{n})" /> とおくと、次が成り立つ。</p>
                <BlockMath math="F_n(x_n) = \Phi(z) + o(n^{-1/2})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.4-1 より <InlineMath math="F_n(x_n) = G_n(x_n) + o(n^{-1/2})" /> である。<InlineMath math="\Phi(x_n) = \Phi(z) + \phi(z)(x_n - z) + O(1/n)" /> で、補正項は <InlineMath math="-\mu_3 (z^2 - 1) \phi(z) / (6\sqrt{n}) + O(1/n)" /> である。2つの <InlineMath math="n^{-1/2}" /> の項は打ち消し合う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分位点の補正がどの程度の大きさかを、数値で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-4 (上側の分位点)">
                <p><InlineMath math="\mu_3 = 2" />、<InlineMath math="n = 25" />、<InlineMath math="z = 1.645" /> とする。<InlineMath math="z^2 - 1 \approx 1.706" /> だから、<InlineMath math="x_n \approx 1.645 + 2 \times 1.706 / 30 \approx 1.759" /> となる。右に裾の長い分布では、上側の限界を正規分布より大きくとる必要がある。</p>
            </ContentBox>

            <p className="leading-relaxed">より高い次数の展開についても触れておきます。</p>

            <ContentBox type="remark" title="さらに高次の展開">
                <p>より高いモーメントがあれば、<InlineMath math="n^{-1}" />、<InlineMath math="n^{-3/2}" /> の項も同じ方法で求められます。ただし高次の展開では、非格子性より強い、<InlineMath math="\displaystyle \limsup_{|t| \to \infty} |\varphi(t)| < 1" /> という条件が必要になります。これをクラメール条件と呼びます。展開は一般に収束する級数ではなく、項を固定して <InlineMath math="n" /> を大きくするときの漸近展開です。</p>
            </ContentBox>

            <p className="leading-relaxed">エッジワース展開は、標本が中程度の大きさのときの近似を改良する道具です。補正項の大きさを見れば、正規近似をそのまま使ってよいかの目安にもなります。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規近似の第1の補正項は、歪度と <InlineMath math="(x^2 - 1)\phi(x)" /> の積で表される。</li>
                    <li>非格子で3次モーメントが有限ならば、補正後の誤差は <InlineMath math="o(n^{-1/2})" /> である。</li>
                    <li>対称な分布では第1の補正が消える。</li>
                    <li>分位点も同じ補正項で改良できる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">ここまでは正規分布が極限となる場合を詳しく調べました。次の章では、独立な和の極限として現れるすべての分布を分類します。</p>
        </section>
    );
}
