import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41816 } from '../figures/Figures';

export default function CramerTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">大数の法則によれば、標本平均 <InlineMath math="S_n / n" /> が期待値から一定の幅以上外れる確率は <InlineMath math="0" /> に近づきます。濃度不等式は、その確率が指数的に小さいことを示しました。では、指数の係数は正確にはいくつでしょうか。</p>

            <p className="leading-relaxed">クラメールの定理は、この問いに完全な答えを与えます。確率はおおよそ <InlineMath math="e^{-n I(x)}" /> の大きさで、<InlineMath math="I" /> はモーメント母関数の対数のルジャンドル変換です。上からの評価はチェルノフの方法そのもので、下からの評価では、まれな事象が普通に起こるように分布を取り替えるという重要な手法が現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レート関数</h2>

            <p className="leading-relaxed">この節では、<InlineMath math="X_1, X_2, \ldots" /> を独立同分布とし、すべての実数 <InlineMath math="\lambda" /> で <InlineMath math="E[e^{\lambda X_1}] < \infty" /> と仮定します。<InlineMath math="m = E X_1" />、<InlineMath math="\Lambda(\lambda) = \log E[e^{\lambda X_1}]" /> とします。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (クラメール変換)">
                <p>次の関数 <InlineMath math="I : \mathbb{R} \to [0, \infty]" /> を、<InlineMath math="X_1" /> の<b>レート関数</b>（rate function、クラメール変換）という。</p>
                <BlockMath math="I(x) = \sup_{\lambda \in \mathbb{R}} \big( \lambda x - \Lambda(\lambda) \big)" />
                <p className="mt-2">右辺の形の変換を<b>ルジャンドル変換</b>（Legendre transform、ルジャンドル＝フェンシェル変換）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (正規分布とベルヌーイ分布)">
                <p><InlineMath math="N(m, \sigma^2)" /> では <InlineMath math="\Lambda(\lambda) = m \lambda + \sigma^2 \lambda^2 / 2" /> で、<InlineMath math="I(x) = (x - m)^2 / (2 \sigma^2)" /> となる。成功確率 <InlineMath math="p" /> のベルヌーイ分布では、<InlineMath math="0 \leq x \leq 1" /> で</p>
                <BlockMath math="I(x) = x \log \frac{x}{p} + (1 - x) \log \frac{1 - x}{1 - p}" />
                <p className="mt-2">であり、それ以外では <InlineMath math="I(x) = \infty" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>成功確率が0.3のベルヌーイ分布のレート関数。期待値で0になる凸関数である。</>}>
                <Fig41816 />
            </Figure>

            <p className="leading-relaxed">グラフから読み取れる性質は、一般の分布でも成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (レート関数の基本性質)">
                <p><InlineMath math="I" /> は非負の下半連続な凸関数で、<InlineMath math="I(m) = 0" /> である。すべての <InlineMath math="a" /> で <InlineMath math="\{ I \leq a \}" /> はコンパクトである。また <InlineMath math="x \geq m" /> では <InlineMath math="\displaystyle I(x) = \sup_{\lambda \geq 0} (\lambda x - \Lambda(\lambda))" /> で、<InlineMath math="I" /> は <InlineMath math="[m, \infty)" /> 上で非減少である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda = 0" /> より <InlineMath math="I \geq 0" /> である。<InlineMath math="I" /> は1次関数の上限だから、凸で下半連続である。イェンセンの不等式より <InlineMath math="\Lambda(\lambda) \geq \lambda m" /> なので <InlineMath math="I(m) = 0" /> となる。<InlineMath math="x \geq m" /> で <InlineMath math="\lambda < 0" /> ならば <InlineMath math="\lambda x - \Lambda(\lambda) \leq \lambda (x - m) \leq 0" /> だから、<InlineMath math="\lambda \geq 0" /> だけを考えればよく、単調性もわかる。最後に <InlineMath math="I(x) \geq |x| - \max(\Lambda(1), \Lambda(-1))" /> より、<InlineMath math="\{ I \leq a \}" /> は有界な閉集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="x \leq m" /> の側でも、<InlineMath math="\lambda \leq 0" /> だけを考えればよく、<InlineMath math="I" /> は非増加です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クラメールの定理</h2>

            <p className="leading-relaxed">上からの評価は、閉集合について述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (クラメールの定理（上からの評価）)">
                <p>任意の閉集合 <InlineMath math="F \subset \mathbb{R}" /> について、次が成り立つ。</p>
                <BlockMath math="\limsup_{n \to \infty} \frac1n \log P\Big( \frac{S_n}{n} \in F \Big) \leq - \inf_{x \in F} I(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \geq m" /> ならば、チェルノフの上界と Proposition 5.1-1 より <InlineMath math="P(S_n/n \geq x) \leq e^{-n I(x)}" /> である。<InlineMath math="x \leq m" /> の側も同様である。<InlineMath math="m \in F" /> ならば右辺は <InlineMath math="0" /> で明らかである。そうでないとき、<InlineMath math="x_+" /> を <InlineMath math="F \cap (m, \infty)" /> の下限、<InlineMath math="x_-" /> を <InlineMath math="F \cap (-\infty, m)" /> の上限とする。<InlineMath math="F" /> は2つの半直線の和に含まれるので、確率は <InlineMath math="2 \exp(-n \min(I(x_-), I(x_+)))" /> 以下である。空な側は除いて考える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">続いて下からの評価を示します。まれな事象の確率を下から抑えるには、その事象がまれでなくなる分布を作る必要があります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (クラメールの定理（下からの評価）)">
                <p>任意の開集合 <InlineMath math="G \subset \mathbb{R}" /> について、次が成り立つ。</p>
                <BlockMath math="\liminf_{n \to \infty} \frac1n \log P\Big( \frac{S_n}{n} \in G \Big) \geq - \inf_{x \in G} I(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in G" />、<InlineMath math="\delta > 0" /> とし <InlineMath math="(x-\delta, x+\delta) \subset G" /> とする。まず <InlineMath math="P(X_1 > x) > 0" /> かつ <InlineMath math="P(X_1 < x) > 0" /> とする。このとき <InlineMath math="\lambda x - \Lambda(\lambda)" /> は <InlineMath math="\lambda \to \pm\infty" /> で <InlineMath math="-\infty" /> になるので、ある <InlineMath math="\lambda_0" /> で最大となり、<InlineMath math="\Lambda'(\lambda_0) = x" /> である。</p>
                <p className="mt-2">密度 <InlineMath math="e^{\lambda_0 X - \Lambda(\lambda_0)}" /> で重みを変えた確率を <InlineMath math="Q" /> とする。<InlineMath math="Q" /> のもとで <InlineMath math="X_i" /> は独立同分布で、平均は <InlineMath math="x" /> である。<InlineMath math="A = \{ |S_n/n - x| < \delta \}" /> について</p>
                <BlockMath math="\begin{aligned} P(A) &= E_Q\big[ e^{-\lambda_0 S_n + n \Lambda(\lambda_0)} 1_A \big] \\ &\geq e^{-n (I(x) + |\lambda_0| \delta)} Q(A) \end{aligned}" />
                <p className="mt-2">となる。大数の法則より <InlineMath math="Q(A) \to 1" /> だから、下極限は <InlineMath math="-I(x) - |\lambda_0| \delta" /> 以上である。<InlineMath math="\delta" /> は小さくしてよい。</p>
                <p className="mt-2">次に <InlineMath math="P(X_1 > x) = 0" /> とする。<InlineMath math="\lambda x - \Lambda(\lambda) = -\log E[e^{\lambda (X_1 - x)}]" /> は <InlineMath math="\lambda \to \infty" /> で <InlineMath math="-\log P(X_1 = x)" /> に増大するので、<InlineMath math="I(x) = -\log P(X_1 = x)" /> である。<InlineMath math="P(A) \geq P(X_1 = x)^n" /> より結論を得る。<InlineMath math="P(X_1 < x) = 0" /> の場合も同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの定理を合わせると、減衰の指数が正確に定まります。濃度不等式と比べてみます。</p>

            <ContentBox type="example" title="Example 5.1-2 (硬貨投げの偏り)">
                <p>公平な硬貨で表の割合が <InlineMath math="0.6" /> 以上になる確率は、指数 <InlineMath math="I(0.6) = 0.6 \log 1.2 + 0.4 \log 0.8 \approx 0.0201" /> で減衰する。ヘフディングの不等式の指数は <InlineMath math="2 \times 0.1^2 = 0.02" /> で、この場合はほぼ最良である。<InlineMath math="n = 1000" /> では <InlineMath math="e^{-20}" /> の程度になる。</p>
            </ContentBox>

            <p className="leading-relaxed">証明で使った方法の意味を補足します。</p>

            <ContentBox type="remark" title="取り替えた分布の意味">
                <p>下からの評価の証明は、平均が <InlineMath math="x" /> になるように分布を傾けました。これは指数型の測度変換（エッシャー変換）と呼ばれます。まれに平均が <InlineMath math="x" /> になるとき、個々の値はこの傾けた分布に従うかのように振る舞います。シミュレーションでまれな事象の確率を推定する重点サンプリングも、同じ考え方です。</p>
            </ContentBox>

            <p className="leading-relaxed">クラメールの定理は、濃度不等式の指数がどこまで改良できるかの限界を示しています。上界と下界の指数が一致するので、これより速い減衰を示す不等式は作れません。レート関数の2階微分は期待値の点で分散の逆数になり、中心極限定理の尺度ともつながります。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>レート関数は、モーメント母関数の対数のルジャンドル変換である。</li>
                    <li>上からの評価はチェルノフの方法で、下からの評価は測度の取り替えで示す。</li>
                    <li>標本平均が <InlineMath math="x" /> の近くに来る確率は、指数の尺度で <InlineMath math="e^{-nI(x)}" /> である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">クラメールの定理の2つの不等式の形は、他の多くの確率変数の列にも現れます。次の節では、これを一般的な定義にまとめます。</p>
        </section>
    );
}
