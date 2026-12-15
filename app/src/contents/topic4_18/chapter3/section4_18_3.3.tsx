import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41810 } from '../figures/Figures';

export default function StableDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">正規分布の独立な和は、幅を <InlineMath math="\sqrt{n}" /> 倍にすれば元の分布に戻ります。コーシー分布では、和の幅は <InlineMath math="n" /> 倍になります。このように、足し合わせても分布の形が変わらないものを安定分布と呼びます。</p>

            <p className="leading-relaxed">形が変わらないので、安定分布は独立同分布な和の極限として自然に現れます。どんな倍率が可能かを調べると、倍率は必ず <InlineMath math="n" /> のべきになり、そのべきには範囲の制限があることがわかります。この節では、この指数と分布の形を決定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と指数</h2>

            <p className="leading-relaxed">ここでは定数の分布を除きます。定数は、どんな倍率でも成り立ってしまうからです。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (安定分布)">
                <p>定数でない確率変数 <InlineMath math="X" /> の分布が<b>安定</b>（stable）であるとは、<InlineMath math="X" /> の独立な複製 <InlineMath math="X_1, \ldots, X_n" /> に対して、各 <InlineMath math="n" /> で定数 <InlineMath math="a_n > 0" />、<InlineMath math="b_n" /> があり次が成り立つことをいう。</p>
                <BlockMath math="X_1 + \cdots + X_n \overset{d}{=} a_n X + b_n" />
                <p className="mt-2"><InlineMath math="b_n = 0" /> にとれるとき、狭義安定という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (正規分布とコーシー分布)">
                <p><InlineMath math="N(0, 1)" /> では和は <InlineMath math="N(0, n)" /> に従うので、<InlineMath math="a_n = \sqrt{n}" /> である。標準コーシー分布では和の特性関数が <InlineMath math="e^{-n|t|}" /> だから、<InlineMath math="a_n = n" />、<InlineMath math="b_n = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">安定分布は、<InlineMath math="n" /> 個に分割できるので無限分解可能です。実際、<InlineMath math="(X - b_n/n)" /> を <InlineMath math="a_n" /> で割った変数の独立な <InlineMath math="n" /> 個の和が、<InlineMath math="X" /> と同じ分布をもちます。とくに特性関数は零点をもたないので、次の <InlineMath math="\eta" /> が定義できます。</p>

            <BlockMath math="\eta(t) = -\log |\varphi(t)|^2 \geq 0" />

            <ContentBox type="lemma" title="Lemma 3.3-1 (完全加法的な数列)">
                <p>実数列 <InlineMath math="f(n)" /> がすべての <InlineMath math="m" />、<InlineMath math="n" /> で <InlineMath math="f(mn) = f(m) + f(n)" /> を満たし、<InlineMath math="f(n+1) - f(n) \to 0" /> ならば、ある定数 <InlineMath math="\beta" /> で <InlineMath math="f(n) = \beta \log n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m \geq 2" /> を固定する。<InlineMath math="q \to \infty" /> のとき、<InlineMath math="0 \leq r < m" /> について <InlineMath math="f(mq + r) - f(mq) \to 0" /> である。<InlineMath math="n" /> を <InlineMath math="m" /> で割って商をとる操作を、商が <InlineMath math="m" /> 未満になるまで繰り返す。回数を <InlineMath math="K" /> とすると、<InlineMath math="K" /> は <InlineMath math="\log n / \log m" /> との差が有界で</p>
                <BlockMath math="f(n) = K f(m) + o(K) + O(1)" />
                <p className="mt-2">となる。<InlineMath math="n" /> を <InlineMath math="n^j" /> に置き換えると左辺は <InlineMath math="j f(n)" /> である。両辺を <InlineMath math="j" /> で割り <InlineMath math="j \to \infty" /> とすると <InlineMath math="f(n) = f(m) \log n / \log m" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">準備ができたので、倍率の形を決定します。証明では、乗法的な関係と、2次モーメントの有限性の2つが鍵になります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (安定指数)">
                <p>安定分布には <InlineMath math="\alpha \in (0, 2]" /> があって <InlineMath math="a_n = n^{1/\alpha}" /> となる。さらに、ある <InlineMath math="c > 0" /> で次が成り立つ。</p>
                <BlockMath math="|\varphi(t)|^2 = e^{-c|t|^{\alpha}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義より <InlineMath math="\eta(a_n t) = n \eta(t)" /> である。<InlineMath math="X" /> は定数でないので <InlineMath math="\eta" /> は恒等的に <InlineMath math="0" /> でない。ある <InlineMath math="r \neq 1" /> で <InlineMath math="\eta(rt) = \eta(t)" /> が常に成り立つと、<InlineMath math="\eta(t) = \eta(r^k t) \to 0" />（<InlineMath math="r < 1" /> とする）となり矛盾する。これより <InlineMath math="a_{mn} = a_m a_n" /> である。</p>
                <p className="mt-2"><InlineMath math="r_n = a_{n+1}/a_n" /> は <InlineMath math="\eta(r_n s) = (1 + 1/n) \eta(s)" /> を満たす。部分列の極限 <InlineMath math="r" /> が <InlineMath math="0 < r < \infty" /> ならば <InlineMath math="\eta(rs) = \eta(s)" /> より <InlineMath math="r = 1" /> である。<InlineMath math="r = 0" /> または <InlineMath math="\infty" /> も、同様に <InlineMath math="\eta = 0" /> を導くので起こらない。よって <InlineMath math="r_n \to 1" /> である。Lemma 3.3-1 より <InlineMath math="a_n = n^{\beta}" /> となる。</p>
                <p className="mt-2"><InlineMath math="a_n" /> の有界な部分列があると <InlineMath math="n \eta(t)" /> が有界になるので、<InlineMath math="\beta > 0" /> である。<InlineMath math="\alpha = 1/\beta" /> とおく。<InlineMath math="\eta(t_0) > 0" /> とし <InlineMath math="s_n = n^{-\beta} t_0" /> とすると <InlineMath math="\eta(s_n) = \eta(t_0)/n" /> である。<InlineMath math="\alpha > 2" /> ならば <InlineMath math="\eta(s_n)/s_n^2 \to 0" /> である。<InlineMath math="1 - |\varphi(s)|^2 \leq \eta(s)" /> とファトゥの補題より、独立な複製 <InlineMath math="X'" /> について <InlineMath math="E[(X - X')^2] = 0" /> となり、矛盾する。</p>
                <p className="mt-2">最後に、有理数 <InlineMath math="q > 0" /> で <InlineMath math="\eta(q^{\beta}) = q \eta(1)" /> が成り立つ。連続性より <InlineMath math="\eta(t) = \eta(1) |t|^{\alpha}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この <InlineMath math="\alpha" /> を<b>安定指数</b>（index of stability）といいます。分布が対称ならば <InlineMath math="\varphi" /> は実数値の正の関数なので、<InlineMath math="\varphi(t) = e^{-c|t|^{\alpha}/2}" /> です。</p>

            <ContentBox type="example" title="Example 3.3-2 (指数の値)">
                <p><InlineMath math="N(0, v)" /> では <InlineMath math="\eta(t) = v t^2" /> で <InlineMath math="\alpha = 2" /> である。標準コーシー分布では <InlineMath math="\eta(t) = 2|t|" /> で <InlineMath math="\alpha = 1" /> である。<InlineMath math="e^{-|t|^{3}}" /> は、定理より特性関数にならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レヴィ測度の形と裾の重さ</h2>

            <p className="leading-relaxed">非対称な場合まで含めた形は、レヴィ＝ヒンチンの公式の一意性から決まります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (安定分布のレヴィ測度)">
                <p>指数 <InlineMath math="\alpha" /> の安定分布の三つ組について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\alpha = 2" /> ならば <InlineMath math="\nu = 0" /> で、分布は正規分布である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha < 2" /> ならば <InlineMath math="\sigma^2 = 0" /> で、非負の定数 <InlineMath math="c_+" />、<InlineMath math="c_-" /> により <InlineMath math="\nu" /> の密度は <InlineMath math="x > 0" /> で <InlineMath math="c_+ x^{-1-\alpha}" />、<InlineMath math="x < 0" /> で <InlineMath math="c_- |x|^{-1-\alpha}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_n" /> の三つ組の後ろの2つは <InlineMath math="(n\sigma^2, n\nu)" /> であり、<InlineMath math="a_n X + b_n" /> では <InlineMath math="(a_n^2 \sigma^2, \nu(\cdot / a_n))" /> である。一意性より</p>
                <BlockMath math="n \sigma^2 = n^{2/\alpha} \sigma^2, \qquad n \nu(A) = \nu(n^{-1/\alpha} A)" />
                <p className="mt-2">となる。<InlineMath math="T(x) = \nu((x, \infty))" /> とおくと <InlineMath math="n T(x) = T(n^{-1/\alpha} x)" /> である。これより有理数 <InlineMath math="q > 0" /> で <InlineMath math="T(q^{-1/\alpha}) = q T(1)" /> となり、単調性より <InlineMath math="T(x) = T(1) x^{-\alpha}" /> である。負の側も同じである。</p>
                <p className="mt-2"><InlineMath math="\alpha < 2" /> ならば第1式より <InlineMath math="\sigma^2 = 0" /> である。<InlineMath math="\alpha = 2" /> では、<InlineMath math="\displaystyle \int_0^1 x^2 x^{-3} dx" /> が発散するので、<InlineMath math="\nu" /> がレヴィ測度であるためには <InlineMath math="T(1) = 0" /> でなければならない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆に、この形の三つ組はすべて安定分布を与えます。<InlineMath math="n" /> 倍した <InlineMath math="\nu" /> が、相似変換した <InlineMath math="\nu" /> に一致するからです。</p>

            <ContentBox type="example" title="Example 3.3-3 (片側の安定分布)">
                <p><InlineMath math="\alpha = 1/2" />、<InlineMath math="c_- = 0" /> とし、<InlineMath math="\displaystyle \psi(t) = \int_0^\infty (e^{itx} - 1) c_+ x^{-3/2} dx" /> とする。小さな跳びの和が収束するので補正は不要で、この分布は <InlineMath math="[0, \infty)" /> に乗る。<InlineMath math="n \psi(t) = \psi(n^2 t)" /> が置換で確かめられ、<InlineMath math="a_n = n^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">指数が <InlineMath math="2" /> 未満の安定分布は、裾が重く、分散が無限大です。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (裾の評価)">
                <p><InlineMath math="X" /> の特性関数が <InlineMath math="e^{-c|t|^{\alpha}}" />（<InlineMath math="0 < \alpha < 2" />）ならば、<InlineMath math="x > 0" /> で次が成り立つ。</p>
                <BlockMath math="P(|X| \geq x) \leq \frac{2^{\alpha+1} c}{\alpha + 1} x^{-\alpha}" />
                <p className="mt-2">とくに <InlineMath math="p < \alpha" /> で <InlineMath math="E|X|^p < \infty" /> であり、<InlineMath math="E[X^2] = \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>切断不等式で <InlineMath math="u = 2/x" /> とする。<InlineMath math="1 - e^{-c|t|^{\alpha}} \leq c |t|^{\alpha}" /> だから、右辺は <InlineMath math="2 c u^{\alpha} / (\alpha+1)" /> 以下である。モーメントは裾の公式から有限となる。<InlineMath math="E[X^2] < \infty" /> ならば <InlineMath math="(1 - \varphi(t))/t^2" /> は有界だが、ここでは <InlineMath math="c |t|^{\alpha - 2}" /> の大きさで発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>標準正規分布とコーシー分布の密度。コーシー分布は裾がずっと重い。</>}>
                <Fig41810 />
            </Figure>

            <ContentBox type="example" title="Example 3.3-4 (裾の比較)">
                <p>標準コーシー分布では <InlineMath math="P(|X| > 10) = 1 - (2/\pi) \arctan 10 \approx 0.063" /> である。標準正規分布では同じ確率は <InlineMath math="10^{-20}" /> より小さい。指数 <InlineMath math="1" /> の裾は、正規分布とはまったく異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">安定分布が使われる場面を紹介します。</p>

            <ContentBox type="remark" title="応用で現れる重い裾">
                <p>株価の急な変動や、乱れた媒質の中の粒子の移動距離には、正規分布では説明できない大きな値がときどき現れます。指数が <InlineMath math="2" /> より小さい安定分布は、そのようなデータのモデルとして使われてきました。ただし、密度が初等関数で書けるのは、正規分布、コーシー分布、指数 <InlineMath math="1/2" /> の片側分布などの少数の場合だけです。</p>
            </ContentBox>

            <p className="leading-relaxed">安定分布は、次の節で極限分布として再び現れます。指数が小さいほど裾が重く、和の大きさが速く増えることを押さえておいてください。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>安定分布の倍率は <InlineMath math="n^{1/\alpha}" /> で、<InlineMath math="0 < \alpha \leq 2" /> である。</li>
                    <li><InlineMath math="\alpha = 2" /> は正規分布で、<InlineMath math="\alpha < 2" /> はべき型のレヴィ測度をもつ。</li>
                    <li>指数が <InlineMath math="2" /> 未満では、裾は <InlineMath math="x^{-\alpha}" /> の程度で分散は無限大である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">安定分布は、相似性をもつ特別な分布です。次の節では、どのような分布の和が安定分布に近づくかを調べます。</p>
        </section>
    );
}
