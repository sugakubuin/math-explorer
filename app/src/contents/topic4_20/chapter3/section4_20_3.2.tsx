import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420l } from '../figures/Figures';

export default function MLEAsymptotics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最尤推定量の式が簡単に解けないモデルは多く、有限の標本での分布を書き下せることは稀です。それでも、標本が大きいときのふるまいは、非常に一般的に分かります。推定値は真の値に近づき、誤差は正規分布に従い、その分散はフィッシャー情報量の逆数になります。</p>

            <p className="leading-relaxed">この事実が、最尤法が標準的な方法である理由です。この節では、証明を3段階に分けます。期待値の意味で真の値が最大点であること、標本の平均が期待値に一様に近いこと、最後にテイラーの定理で誤差を表すことです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">期待対数尤度の最大点</h2>

            <p className="leading-relaxed">真のパラメータを <InlineMath math="\theta_0" /> とし、<InlineMath math="E" /> はこの分布に関する期待値とします。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (カルバック・ライブラーの不等式)">
                <p><InlineMath math="\log p_\theta(X)" /> と <InlineMath math="\log p_{\theta_0}(X)" /> の期待値が有限ならば、次が成り立つ。</p>
                <BlockMath math="E \log p_\theta(X) \leq E \log p_{\theta_0}(X)" />
                <p className="mt-2">等号は <InlineMath math="P_\theta = P_{\theta_0}" /> のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u > 0" /> で <InlineMath math="\log u \leq u - 1" /> が成り立ち、等号は <InlineMath math="u = 1" /> に限る。<InlineMath math="u = p_\theta(X)/p_{\theta_0}(X)" /> に使って期待値をとると、右辺の期待値は <InlineMath math="p_{\theta_0} > 0" /> の上の <InlineMath math="p_\theta" /> の積分から <InlineMath math="1" /> を引いた値で、<InlineMath math="0" /> 以下である。等号ならば、その集合の上で <InlineMath math="p_\theta = p_{\theta_0}" /> で、そこで全確率 <InlineMath math="1" /> をもつので、分布は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">識別可能なモデルでは、期待対数尤度の最大点は真の値だけです。最尤推定は、この関数を標本の平均で置きかえて最大化していることになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一様大数の法則と一致性</h2>

            <p className="leading-relaxed">点ごとの大数の法則だけでは、最大点の収束は言えません。パラメータについて一様な収束が必要です。</p>

            <ContentBox type="lemma" title="Lemma 3.2-2 (一様大数の法則)">
                <p><InlineMath math="K" /> をコンパクトな距離空間、<InlineMath math="m(x, \theta)" /> を <InlineMath math="\theta" /> について連続な関数とし、<InlineMath math="\displaystyle E \sup_{\theta \in K} |m(X, \theta)| < \infty" /> とする。<InlineMath math="M(\theta) = E \, m(X, \theta)" />、<InlineMath math="M_n" /> を標本平均とすると、確率 <InlineMath math="1" /> で次が成り立つ。</p>
                <BlockMath math="\sup_{\theta \in K} |M_n(\theta) - M(\theta)| \to 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。各点 <InlineMath math="\theta" /> の小さい近傍 <InlineMath math="U" /> で、<InlineMath math="\displaystyle w_U(x) = \sup_{\theta' \in U} |m(x, \theta') - m(x, \theta)|" /> の期待値は、ルベーグの収束定理より <InlineMath math="\varepsilon" /> 未満にできる。有限個の近傍 <InlineMath math="U_j" />（中心 <InlineMath math="\theta_j" />）で <InlineMath math="K" /> を覆う。<InlineMath math="U_j" /> の上では、差 <InlineMath math="|M_n(\theta') - M(\theta')|" /> は次の3つの和以下である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="w_{U_j}" /> の標本平均</li>
                    <li><InlineMath math="|M_n(\theta_j) - M(\theta_j)|" /></li>
                    <li><InlineMath math="E w_{U_j}" /></li>
                </ul>
                <p className="mt-2">強大数の法則より、大きい <InlineMath math="n" /> でこの和はどの <InlineMath math="j" /> でも <InlineMath math="3 \varepsilon" /> 未満になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一様な収束が得られたので、標本の平均の最大点が期待値の最大点に近づくことを示せます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (最尤推定量の一致性)">
                <p><InlineMath math="\Theta" /> はコンパクトで、モデルは識別可能とする。<InlineMath math="\log p_\theta(x)" /> は <InlineMath math="\theta" /> について連続で、<InlineMath math="\displaystyle E \sup_\theta |\log p_\theta(X)| < \infty" /> とする。このとき最尤推定量 <InlineMath math="\hat{\theta}_n" /> は確率 <InlineMath math="1" /> で <InlineMath math="\theta_0" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M(\theta) = E \log p_\theta(X)" /> は連続で、前の不等式より <InlineMath math="\theta_0" /> だけで最大になる。<InlineMath math="\delta > 0" /> に対し、<InlineMath math="|\theta - \theta_0| \geq \delta" /> の上の <InlineMath math="M" /> の最大値は <InlineMath math="M(\theta_0) - 3\varepsilon" /> より小さいとできる。一様収束より、大きい <InlineMath math="n" /> では標本平均 <InlineMath math="M_n" /> の誤差は <InlineMath math="\varepsilon" /> 未満である。このとき <InlineMath math="|\theta - \theta_0| \geq \delta" /> の点の <InlineMath math="M_n" /> の値は <InlineMath math="M_n(\theta_0)" /> より小さいので、最大点はその中にない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近正規性</h2>

            <ContentBox type="theorem" title="Theorem 3.2-2 (最尤推定量の漸近正規性)">
                <p><InlineMath math="\theta_0" /> は <InlineMath math="\Theta" /> の内点、<InlineMath math="\hat{\theta}_n" /> は一致推定量で尤度方程式の解とする。正則なモデルで、<InlineMath math="\theta_0" /> の近くの <InlineMath math="\theta" /> について <InlineMath math="\nabla^2 \log p_\theta(x)" /> は連続で、可積分な関数でおさえられ、<InlineMath math="I(\theta_0)" /> は可逆とする。このとき次が成り立つ。</p>
                <BlockMath math="\sqrt{n} \, (\hat{\theta}_n - \theta_0) \to N(0, I(\theta_0)^{-1})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle S_n(\theta) = \sum s_\theta(X_i)" /> とし、<InlineMath math="H_n" /> をその微分とする。確率が <InlineMath math="1" /> に近づく事象の上で <InlineMath math="\hat{\theta}_n" /> は小さい球に入り、次が成り立つ。</p>
                <BlockMath math="0 = S_n(\theta_0) + \bar{H}_n \, (\hat{\theta}_n - \theta_0)" />
                <p className="mt-2">ここで <InlineMath math="\bar{H}_n" /> は線分 <InlineMath math="\theta_0 + u (\hat{\theta}_n - \theta_0)" /> の上の <InlineMath math="H_n" /> を <InlineMath math="u" /> について積分した行列である。一様大数の法則と一致性より、<InlineMath math="-\bar{H}_n / n" /> は <InlineMath math="I(\theta_0)" /> に確率収束する。よって次を得る。</p>
                <BlockMath math="\sqrt{n} (\hat{\theta}_n - \theta_0) = (-\bar{H}_n/n)^{-1} \frac{S_n(\theta_0)}{\sqrt{n}}" />
                <p className="mt-2">多次元の中心極限定理より <InlineMath math="S_n(\theta_0)/\sqrt{n}" /> は <InlineMath math="N(0, I)" /> に分布収束する。多次元のスルツキーの定理より、極限は <InlineMath math="I^{-1}" /> を掛けた分布で、共分散は <InlineMath math="I^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">極限の分散は、クラメール＝ラオの下界と同じ形です。この意味で、最尤推定量は大標本で有効です。</p>

            <ContentBox type="example" title="Example 3.2-1 (コーシー分布の位置)">
                <p>密度 <InlineMath math="1/(\pi (1 + (x - \theta)^2))" /> の位置の族では、情報量は <InlineMath math="1/2" /> である。最尤推定量の漸近分散は <InlineMath math="2" /> で、標本中央値の漸近分散 <InlineMath math="\pi^2 / 4" />（約 <InlineMath math="2.47" />）より小さい。この分布では標本平均は一致性をもたない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、正規分布の平均の場合に、標本の平均対数尤度が期待値に近づく様子です。</p>

            <Figure label="Figure 3.2-1" caption={<>期待対数尤度（太線）と、大きさ 5 と 50 の標本の平均対数尤度</>}>
                <Fig420l />
            </Figure>

            <ContentBox type="remark" title="正則条件が必要な理由">
                <p>一様分布の端点の最尤推定量は、誤差が <InlineMath math="1/n" /> の大きさで、極限は指数分布です。台がパラメータに依存すると、上の定理は使えません。また、特定の点だけで下界より小さい漸近分散をもつ推定量（超有効推定量）も作れますが、その点の近くでは性能が悪くなります。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで使った3つの段階は、最尤法に限らず使える型です。最大化で定める推定量では、目的関数の期待値の最大点を調べ、一様な収束で一致性を示し、テイラー展開で誤差を表します。分位点回帰や、外れ値の影響を受けにくい推定量も、同じ筋道で解析されます。</p>

            <p className="leading-relaxed">次の節では、推定量を関数で変換したときの誤差の分布を求めます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>期待対数尤度は真のパラメータで最大になり、識別可能ならばそれが唯一の最大点である。</li>
                    <li>一様大数の法則から、最尤推定量の一致性が従う。</li>
                    <li>正則なモデルでは、最尤推定量の誤差は分散が情報量の逆行列の正規分布に近づく。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
