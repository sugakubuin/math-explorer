import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4183 } from '../figures/Figures';

export default function MetricsOnProbabilityMeasures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">弱収束は、関数の積分という無数の条件で定められています。もし確率測度どうしの距離があって、距離が <InlineMath math="0" /> に近づくことと弱収束が一致するならば、距離空間の一般論がそのまま使えます。誤差の大きさを1つの数で表せることにもなります。</p>

            <p className="leading-relaxed">この節では2つの距離を扱います。1つめのプロホロフ距離は、集合を少し太らせることを許して測度を比べます。2つめのワッサーシュタイン距離は、一方の分布の質量を運んで他方にするときの、移動距離の平均で比べます。最適輸送の問題として、統計学や機械学習でも広く使われています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プロホロフ距離</h2>

            <p className="leading-relaxed">2つの分布がわずかに位置のずれた点に乗っているとき、同じ集合の測度を比べると大きく異なってしまいます。そこで、比べる相手の集合を少し広げます。<InlineMath math="A^{\varepsilon} = \{ x : d(x, A) < \varepsilon \}" /> とします。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (プロホロフ距離)">
                <p><InlineMath math="S" /> 上の確率測度 <InlineMath math="\mu" />、<InlineMath math="\nu" /> の<b>プロホロフ距離</b>（Prokhorov metric、レヴィ＝プロホロフ距離）<InlineMath math="\pi(\mu, \nu)" /> を、すべてのボレル集合 <InlineMath math="A" /> で次の2つが成り立つような <InlineMath math="\varepsilon > 0" /> の下限と定める。</p>
                <BlockMath math="\begin{aligned} \mu(A) &\leq \nu(A^{\varepsilon}) + \varepsilon, \\ \nu(A) &\leq \mu(A^{\varepsilon}) + \varepsilon \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (2つのディラック測度)">
                <p><InlineMath math="x \neq y" /> とし、<InlineMath math="r = d(x, y)" /> とする。<InlineMath math="A = \{ x \}" /> について <InlineMath math="\delta_x(A) = 1" /> である。<InlineMath math="\varepsilon \leq r" /> かつ <InlineMath math="\varepsilon < 1" /> ならば <InlineMath math="\delta_y(A^{\varepsilon}) + \varepsilon = \varepsilon < 1" /> となり、条件が破れる。<InlineMath math="\varepsilon > \min(r, 1)" /> では条件が成り立つ。よって <InlineMath math="\pi(\delta_x, \delta_y) = \min(r, 1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義には2つの不等式がありますが、確率測度どうしでは片方を確かめれば足ります。これは後の証明を半分にしてくれます。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (片側の条件)">
                <p>すべてのボレル集合 <InlineMath math="A" /> で <InlineMath math="\mu(A) \leq \nu(A^{\varepsilon}) + \varepsilon" /> が成り立つならば、すべてのボレル集合 <InlineMath math="A" /> で <InlineMath math="\nu(A) \leq \mu(A^{\varepsilon}) + \varepsilon" /> も成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = S \setminus A^{\varepsilon}" /> とおく。<InlineMath math="B" /> の点は <InlineMath math="A" /> から <InlineMath math="\varepsilon" /> 以上離れているので、<InlineMath math="B^{\varepsilon} \subset S \setminus A" /> である。仮定より <InlineMath math="\mu(B) \leq \nu(B^{\varepsilon}) + \varepsilon" /> だから</p>
                <BlockMath math="1 - \mu(A^{\varepsilon}) \leq 1 - \nu(A) + \varepsilon" />
                <p className="mt-2">となり、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、この距離が弱収束を正しく表すことを示します。下からの評価には空間の可分性が必要です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (弱収束の距離づけ)">
                <p><InlineMath math="\pi" /> は <InlineMath math="S" /> 上の確率測度の全体の距離である。<InlineMath math="\pi(\mu_n, \mu) \to 0" /> ならば <InlineMath math="\mu_n \Rightarrow \mu" /> である。<InlineMath math="S" /> が可分ならば、逆も成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対称性は定義から従う。<InlineMath math="\pi(\mu, \nu) = 0" /> ならば、閉集合 <InlineMath math="F" /> で <InlineMath math="\mu(F) \leq \nu(F^{\varepsilon}) + \varepsilon" /> となり、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\mu(F) \leq \nu(F)" /> を得る。逆向きも同様で、正則性より <InlineMath math="\mu = \nu" /> である。三角不等式は <InlineMath math="(A^{a})^{b} \subset A^{a+b}" /> から従う。</p>
                <p className="mt-2"><InlineMath math="\pi(\mu_n, \mu) \to 0" /> ならば、閉集合 <InlineMath math="F" /> と <InlineMath math="\varepsilon > 0" /> について <InlineMath math="\displaystyle \limsup_n \mu_n(F) \leq \mu(F^{\varepsilon}) + \varepsilon" /> である。<InlineMath math="\varepsilon \to 0" /> とすれば Theorem 1.1-1 の (3) を得る。</p>
                <p className="mt-2">逆に <InlineMath math="S" /> が可分で <InlineMath math="\mu_n \Rightarrow \mu" /> とする。<InlineMath math="S" /> を直径が <InlineMath math="\varepsilon" /> 未満のボレル集合 <InlineMath math="B_1, B_2, \ldots" /> に分割し、<InlineMath math="\displaystyle \mu(\bigcup_{i \leq N} B_i) > 1 - \varepsilon" /> となる <InlineMath math="N" /> をとる。番号の集合 <InlineMath math="I \subset \{ 1, \ldots, N \}" /> ごとに <InlineMath math="\displaystyle G_I = (\bigcup_{i \in I} B_i)^{\varepsilon}" /> とおく。これは有限個の開集合だから、大きい <InlineMath math="n" /> ですべての <InlineMath math="I" /> について <InlineMath math="\mu_n(G_I) \geq \mu(G_I) - \varepsilon" /> となる。</p>
                <p className="mt-2"><InlineMath math="A" /> と交わる <InlineMath math="B_i" /> の番号を <InlineMath math="I" /> とすると、<InlineMath math="G_I \subset A^{2\varepsilon}" /> であり</p>
                <BlockMath math="\begin{aligned} \mu(A) &\leq \mu(G_I) + \varepsilon \\ &\leq \mu_n(G_I) + 2\varepsilon \leq \mu_n(A^{2\varepsilon}) + 2\varepsilon \end{aligned}" />
                <p className="mt-2">となる。Lemma 1.3-1 より <InlineMath math="\pi(\mu_n, \mu) \leq 2\varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の証明で使った小さい分割の考え方は、具体的な距離の評価にも使えます。</p>

            <ContentBox type="example" title="Example 1.3-2 (離散一様分布との距離)">
                <p><InlineMath math="\mu_n" /> を <InlineMath math="\{ k/n : 1 \leq k \leq n \}" /> 上の一様分布、<InlineMath math="\lambda" /> を <InlineMath math="[0,1]" /> の一様分布とする。区間 <InlineMath math="((k-1)/n, k/n]" /> の点を右端 <InlineMath math="k/n" /> に移すと、<InlineMath math="\lambda" /> は <InlineMath math="\mu_n" /> になり、移動距離は <InlineMath math="1/n" /> 未満である。よって <InlineMath math="\lambda(A) \leq \mu_n(A^{1/n})" /> となり、<InlineMath math="\pi(\mu_n, \lambda) \leq 1/n" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワッサーシュタイン距離</h2>

            <p className="leading-relaxed">上の例では、点を少し動かすことで一方の分布を他方に変えました。この考えを一般化すると、2つの分布を周辺分布にもつ結合分布を考えることになります。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (カップリングとワッサーシュタイン距離)">
                <p><InlineMath math="S" /> を可分とする。<InlineMath math="S \times S" /> 上の確率測度 <InlineMath math="\gamma" /> で、第1、第2の周辺分布がそれぞれ <InlineMath math="\mu" />、<InlineMath math="\nu" /> であるものを、<InlineMath math="\mu" /> と <InlineMath math="\nu" /> の<b>カップリング</b>（coupling）という。<InlineMath math="p \geq 1" /> に対して</p>
                <BlockMath math="W_p(\mu, \nu) = \inf_{\gamma} \left( \int d(x, y)^p \, \gamma(dx \, dy) \right)^{1/p}" />
                <p className="mt-2">を <InlineMath math="p" /> 次の<b>ワッサーシュタイン距離</b>（Wasserstein distance、カントロヴィチ距離）という。下限はすべてのカップリングについてとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (2点分布の輸送)">
                <p><InlineMath math="\{ 0, 1 \}" /> 上で <InlineMath math="\mu(1) = 0.3" />、<InlineMath math="\nu(1) = 0.8" /> とする。カップリング <InlineMath math="(X, Y)" /> では <InlineMath math="P(X \neq Y) \geq P(Y = 1) - P(X = 1) = 0.5" /> である。<InlineMath math="X \leq Y" /> となるように同じ一様乱数から作ると、等号が成り立つ。<InlineMath math="d(0,1) = 1" /> だから <InlineMath math="W_1(\mu, \nu) = 0.5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ワッサーシュタイン距離は、距離の離れ方を数値に反映します。プロホロフ距離との間には、次の不等式があります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (2つの距離の比較)">
                <p>次の不等式が成り立つ。</p>
                <BlockMath math="\pi(\mu, \nu)^{p+1} \leq W_p(\mu, \nu)^p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(X, Y)" /> をカップリングとし、<InlineMath math="c = E[d(X, Y)^p]" /> とする。<InlineMath math="\varepsilon^{p+1} > c" /> ならば、マルコフの不等式より <InlineMath math="P(d(X,Y) \geq \varepsilon) \leq c / \varepsilon^p < \varepsilon" /> である。<InlineMath math="X \in A" /> かつ <InlineMath math="d(X, Y) < \varepsilon" /> ならば <InlineMath math="Y \in A^{\varepsilon}" /> だから</p>
                <BlockMath math="\mu(A) \leq \nu(A^{\varepsilon}) + \varepsilon" />
                <p className="mt-2">となる。Lemma 1.3-1 より <InlineMath math="\pi(\mu, \nu) \leq \varepsilon" /> である。カップリングについて下限をとれば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">とくに <InlineMath math="W_p(\mu_n, \mu) \to 0" /> ならば <InlineMath math="\mu_n \Rightarrow \mu" /> です。実数直線上では、<InlineMath math="W_1" /> は分布関数の間の面積になります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (実数直線上の距離の公式)">
                <p><InlineMath math="\mathbb{R}" /> 上の確率測度 <InlineMath math="\mu" />、<InlineMath math="\nu" /> が有限な平均をもち、分布関数が <InlineMath math="F" />、<InlineMath math="G" /> ならば、次が成り立つ。</p>
                <BlockMath math="W_1(\mu, \nu) = \int_{-\infty}^{\infty} |F(x) - G(x)| \, dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>カップリング <InlineMath math="(X, Y)" /> について、<InlineMath math="|X - Y|" /> は <InlineMath math="X" /> と <InlineMath math="Y" /> の間にある <InlineMath math="x" /> の全体の長さである。期待値をとると</p>
                <BlockMath math="\begin{aligned} E|X - Y| = \int \big( &P(X \leq x < Y) \\ &+ P(Y \leq x < X) \big) \, dx \end{aligned}" />
                <p className="mt-2">となる。被積分関数は <InlineMath math="|P(X \leq x) - P(Y \leq x)|" /> 以上だから、下からの評価を得る。分位点関数を使って <InlineMath math="X = F^{-1}(U)" />、<InlineMath math="Y = G^{-1}(U)" />（<InlineMath math="U" /> は一様分布）とすると、2つの事象 <InlineMath math="\{ X \leq x \} = \{ U \leq F(x) \}" /> と <InlineMath math="\{ Y \leq x \} = \{ U \leq G(x) \}" /> は包含関係にあるので、等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>2つの分布関数にはさまれた部分の面積が、1次のワッサーシュタイン距離である。</>}>
                <Fig4183 />
            </Figure>

            <ContentBox type="example" title="Example 1.3-4 (平行移動した分布)">
                <p><InlineMath math="\nu" /> が <InlineMath math="\mu" /> を <InlineMath math="a > 0" /> だけずらした分布ならば、<InlineMath math="G(x) = F(x - a) \leq F(x)" /> である。<InlineMath math="\displaystyle \int (F(x) - F(x-a)) \, dx = a" /> だから <InlineMath math="W_1(\mu, \nu) = a" /> となる。一方 <InlineMath math="\pi(\mu, \nu)" /> は <InlineMath math="1" /> を超えないので、大きな平行移動の違いはプロホロフ距離には現れにくい。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの距離の性質の違いを、例で比べておきます。</p>

            <ContentBox type="remark" title="2つの距離の使い分け">
                <p>プロホロフ距離は、どんな可分距離空間でも弱収束を表します。ワッサーシュタイン距離は、移動距離の大きさに敏感です。たとえば、確率 <InlineMath math="1/n" /> で点 <InlineMath math="n" />、残りの確率で点 <InlineMath math="0" /> をとる分布は <InlineMath math="\delta_0" /> に弱収束しますが、<InlineMath math="W_1" /> は常に <InlineMath math="1" /> です。モーメントの収束まで要求したいときには、ワッサーシュタイン距離が適しています。</p>
            </ContentBox>

            <p className="leading-relaxed">弱収束が距離で表せると、部分列の議論や一様な誤差の議論を距離空間の言葉で書けます。目的に応じて、2つの距離を使い分けます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>プロホロフ距離は、可分な空間の弱収束を距離づける。</li>
                    <li>ワッサーシュタイン距離は、カップリングの移動費用の下限である。</li>
                    <li><InlineMath math="W_p" /> が <InlineMath math="0" /> に収束すれば弱収束する。</li>
                    <li>実数直線では、<InlineMath math="W_1" /> は分布関数の差の積分に等しい。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">距離の上からの評価にはカップリングが役立ちました。次の節では、弱収束する分布が、同じ確率空間の上の概収束するカップリングをもつことを示します。</p>
        </section>
    );
}
