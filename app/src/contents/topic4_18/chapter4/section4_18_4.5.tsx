import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41815 } from '../figures/Figures';

export default function GaussianConcentration() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="n" /> 次元の標準正規ベクトルの長さは、およそ <InlineMath math="\sqrt{n}" /> です。そして驚くことに、その揺らぎは <InlineMath math="n" /> がどんなに大きくても <InlineMath math="1" /> の程度にとどまります。多くの独立な座標がある高次元では、ゆるやかに変化する関数は、ほとんど定数のように振る舞います。</p>

            <p className="leading-relaxed">この現象を濃度現象（concentration of measure）と呼びます。この節では、リプシッツ関数についての次元によらない不等式を、正規分布の部分積分を使って証明します。最後に、その背後にある幾何学的な主張であるガウスの等周不等式を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共分散の表示</h2>

            <p className="leading-relaxed">以下では <InlineMath math="X" />、<InlineMath math="Y" /> を <InlineMath math="\mathbb{R}^n" /> の独立な標準正規ベクトルとします。<InlineMath math="X_{\theta} = \theta X + \sqrt{1 - \theta^2} \, Y" /> は、<InlineMath math="X" /> との相関が <InlineMath math="\theta" /> の標準正規ベクトルです。相関を <InlineMath math="0" /> から <InlineMath math="1" /> まで動かすことで、共分散を勾配で表します。</p>

            <ContentBox type="lemma" title="Lemma 4.5-1 (正規分布の共分散公式)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> は連続微分可能で、値と勾配が <InlineMath math="C e^{C|x|}" /> の形で抑えられるとする。このとき次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\mathrm{Cov}(f(X), g(X)) \\ &\quad = \int_0^1 E \langle \nabla f(X), \nabla g(X_{\theta}) \rangle \, d\theta \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h(\theta) = E[f(X) g(X_{\theta})]" /> とすると、<InlineMath math="h(1) - h(0)" /> が左辺である。<InlineMath math="0 < \theta < 1" /> で、<InlineMath math="U = X_{\theta}" />、<InlineMath math="V = \sqrt{1-\theta^2} X - \theta Y" /> は独立な標準正規ベクトルで、<InlineMath math="X = \theta U + \sqrt{1-\theta^2} V" /> である。<InlineMath math="X_{\theta}" /> の <InlineMath math="\theta" /> による微分は <InlineMath math="V / \sqrt{1-\theta^2}" /> だから</p>
                <BlockMath math="h'(\theta) = \frac{E[f(X) \langle \nabla g(U), V \rangle]}{\sqrt{1 - \theta^2}}" />
                <p className="mt-2">となる。正規分布の部分積分 <InlineMath math="E[V_i F(V)] = E[\partial_i F(V)]" /> を使うと、右辺は <InlineMath math="E \langle \nabla f(X), \nabla g(U) \rangle" /> である。これを積分する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式の正しさを、計算できる場合で確かめておきます。</p>

            <ContentBox type="example" title="Example 4.5-1 (1次関数の場合)">
                <p><InlineMath math="f(x) = \langle a, x \rangle" />、<InlineMath math="g(x) = \langle b, x \rangle" /> とする。勾配は <InlineMath math="a" />、<InlineMath math="b" /> だから右辺は <InlineMath math="\langle a, b \rangle" /> である。左辺も <InlineMath math="E[\langle a, X \rangle \langle b, X \rangle] = \langle a, b \rangle" /> となり、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この公式で <InlineMath math="g = f" /> とすると、分散は勾配の大きさの2乗の期待値で抑えられることがわかります。<InlineMath math="g = e^{\lambda f}" /> とすると、指数型の評価が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リプシッツ関数の集中</h2>

            <p className="leading-relaxed">関数 <InlineMath math="f" /> が <InlineMath math="L" />-リプシッツであるとは、<InlineMath math="|f(x) - f(y)| \leq L |x - y|" /> が成り立つことです。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (ガウス測度の濃度不等式)">
                <p><InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> が <InlineMath math="L" />-リプシッツならば、<InlineMath math="t > 0" /> で次が成り立つ。</p>
                <BlockMath math="P(f(X) - E f(X) \geq t) \leq e^{-t^2 / (2 L^2)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="f" /> が連続微分可能で <InlineMath math="Ef(X) = 0" /> とする。<InlineMath math="M(\lambda) = E[e^{\lambda f(X)}]" /> とすると <InlineMath math="M'(\lambda) = \mathrm{Cov}(f(X), e^{\lambda f(X)})" /> である。<InlineMath math="|\nabla f| \leq L" /> と Lemma 4.5-1 より、<InlineMath math="\lambda \geq 0" /> で</p>
                <BlockMath math="\begin{aligned} M'(\lambda) &\leq \lambda L^2 \int_0^1 E[e^{\lambda f(X_{\theta})}] \, d\theta \\ &= \lambda L^2 M(\lambda) \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="M(0) = 1" /> より <InlineMath math="M(\lambda) \leq e^{\lambda^2 L^2 / 2}" /> である。チェルノフの上界で <InlineMath math="\lambda = t/L^2" /> とする。</p>
                <p className="mt-2">一般の <InlineMath math="f" /> には <InlineMath math="f_{\varepsilon}(x) = E f(x + \varepsilon Y)" /> を考える。これは連続微分可能で <InlineMath math="L" />-リプシッツで、<InlineMath math="|f_{\varepsilon} - f| \leq \varepsilon L \sqrt{n}" /> である。<InlineMath math="f_{\varepsilon}" /> の評価で <InlineMath math="\varepsilon \to 0" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理がどれほど強いかは、具体的な関数に使うとよくわかります。</p>

            <ContentBox type="example" title="Example 4.5-2 (正規ベクトルの長さ)">
                <p><InlineMath math="f(x) = |x|" /> は <InlineMath math="1" />-リプシッツである。よって <InlineMath math="|X|" /> とその期待値の差が <InlineMath math="t" /> 以上になる確率は <InlineMath math="2 e^{-t^2/2}" /> 以下である。<InlineMath math="E|X|" /> は <InlineMath math="\sqrt{n}" /> に近いので、<InlineMath math="n = 10000" /> でも、<InlineMath math="|X|" /> はほぼ確実に <InlineMath math="100" /> の前後数単位に収まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-3 (正規変数の最大値)">
                <p><InlineMath math="\displaystyle f(x) = \max_i x_i" /> は <InlineMath math="1" />-リプシッツである。よって <InlineMath math="\displaystyle \max_i X_i" /> は期待値のまわりに集中し、その幅は <InlineMath math="n" /> によらない。期待値自身は <InlineMath math="E e^{\lambda \max X_i} \leq n e^{\lambda^2/2}" /> とイェンセンの不等式より <InlineMath math="\sqrt{2 \log n}" /> 以下である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの等周不等式</h2>

            <p className="leading-relaxed">濃度不等式の背後には、集合の形についての主張があります。同じ測度をもつ集合の中で、少し太らせた後の測度が最も小さいのは、半空間であるというものです。<InlineMath math="A_r = \{ x : d(x, A) \leq r \}" /> とし、<InlineMath math="\gamma_n" /> を <InlineMath math="\mathbb{R}^n" /> の標準正規分布とします。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (ガウスの等周不等式)">
                <p>ボレル集合 <InlineMath math="A \subset \mathbb{R}^n" /> と <InlineMath math="r > 0" /> について、次が成り立つ。</p>
                <BlockMath math="\gamma_n(A_r) \geq \Phi\big( \Phi^{-1}(\gamma_n(A)) + r \big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ここでは概略を述べる。半径 <InlineMath math="\sqrt{N}" /> の球面上の一様分布を、最初の <InlineMath math="n" /> 個の座標に射影すると、<InlineMath math="N \to \infty" /> で <InlineMath math="\gamma_n" /> に収束する（ポアンカレの観察）。球面上では、同じ面積の集合の中で球冠を太らせた面積が最小になる（レヴィの等周不等式）。<InlineMath math="A" /> の逆像にこの不等式を適用し、<InlineMath math="N \to \infty" /> とすると、球冠の射影は半空間に近づくので、結論が得られる。完全な証明には球面上の対称化の理論が必要である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>測度が同じ半平面と円板を同じ幅だけ太らせる。半平面のほうが増え方が小さい。</>}>
                <Fig41815 />
            </Figure>

            <ContentBox type="example" title="Example 4.5-4 (半空間の場合)">
                <p><InlineMath math="A = \{ x : x_1 \leq a \}" /> とすると <InlineMath math="\gamma_n(A) = \Phi(a)" /> で、<InlineMath math="A_r = \{ x_1 \leq a + r \}" /> だから <InlineMath math="\gamma_n(A_r) = \Phi(a + r)" /> である。定理の不等式は等号になる。</p>
            </ContentBox>

            <p className="leading-relaxed">等周不等式を認めると、中央値についての最も鋭い評価が得られます。</p>

            <ContentBox type="corollary" title="Corollary 4.5-1 (中央値のまわりの集中)">
                <p><InlineMath math="f" /> が <InlineMath math="L" />-リプシッツで、<InlineMath math="m" /> が <InlineMath math="f(X)" /> の中央値ならば、<InlineMath math="t > 0" /> で次が成り立つ。</p>
                <BlockMath math="P(f(X) > m + t) \leq 1 - \Phi(t / L)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = \{ f \leq m \}" /> は <InlineMath math="\gamma_n(A) \geq 1/2" /> を満たす。<InlineMath math="x \in A_{t/L}" /> ならばリプシッツ性より <InlineMath math="f(x) \leq m + t" /> である。Theorem 4.5-2 より <InlineMath math="\gamma_n(f \leq m + t) \geq \Phi(t/L)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価が改良できないことは、座標の関数で確かめられます。</p>

            <ContentBox type="example" title="Example 4.5-5 (1次関数では等号)">
                <p><InlineMath math="f(x) = x_1" /> では <InlineMath math="L = 1" />、<InlineMath math="m = 0" /> で、<InlineMath math="P(X_1 > t) = 1 - \Phi(t)" /> である。系の不等式は等号になり、これ以上は改良できない。</p>
            </ContentBox>

            <p className="leading-relaxed">高次元の現象について補足します。</p>

            <ContentBox type="remark" title="次元の呪いと祝福">
                <p>高次元では、体積の直感が低次元と大きく異なります。正規分布の質量は原点の近くではなく、半径 <InlineMath math="\sqrt{n}" /> の薄い球殻にあります。一見扱いにくい高次元の現象が、濃度現象によって予測しやすくなることがあります。次元削減のためのランダム射影の理論は、この考え方の代表的な応用です。</p>
            </ContentBox>

            <p className="leading-relaxed">有界差分の不等式と比べると、正規分布の不等式では、座標ごとの変化ではなく勾配の長さが効きます。このため、次元に依存しない評価になります。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規分布の共分散は、勾配の内積の積分で表される。</li>
                    <li>リプシッツ関数は、次元によらない幅で期待値のまわりに集中する。</li>
                    <li>ガウスの等周不等式は、半空間が最も太りにくいことを述べる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">この章では、ずれの確率を上から抑えました。次の章では、この確率が指数的に減衰する速さを正確に求めます。</p>
        </section>
    );
}
