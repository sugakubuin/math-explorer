import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_4_1 } from '../figures/Figures';

export default function ApplicationsOfJacobiFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円関数は、非線形の運動方程式の厳密な解を与えます。本節では、大きく振れる振り子、非線形の復元力をもつ振動子、浅い水の波という3つの例を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これらの方程式に共通するのは、1回積分すると、速度の2乗が変数の多項式の形になることです。多項式の次数が3次か4次のとき、解は楕円関数で書けます。小さい振れだけを考える線形近似との違いにも注目してください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">振り子</h2>
            <p className="leading-relaxed">運動方程式の解を1つ見つけたとき、それが求める解だと言うには、解の一意性が必要です。</p>

            <ContentBox type="lemma" title="Lemma 7.4-1 (解の一意性)">
                <p><InlineMath math="f" /> を実数全体で <InlineMath math="C^1" /> 級の関数とする。<InlineMath math="y'' = f(y)" /> の2つの解が <InlineMath math="t = 0" /> で同じ値と同じ微分係数をもてば、定義されている区間全体で一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2つの解を <InlineMath math="y_1, y_2" /> とし、<InlineMath math="w = y_1 - y_2" /> とする。区間 <InlineMath math="[0, T]" /> では解の値は有界なので、平均値の定理より <InlineMath math="|f(y_1) - f(y_2)| \le L|w|" /> となる定数 <InlineMath math="L" /> がある。<InlineMath math="w(0) = w'(0) = 0" /> より次が成り立つ。</p>
                <BlockMath math="w(t) = \int_0^t(t - s)\bigl(f(y_1) - f(y_2)\bigr)ds" />
                <p><InlineMath math="M" /> を <InlineMath math="[0, T]" /> での <InlineMath math="|w|" /> の最大値とする。この式の評価をくり返し代入すると、すべての <InlineMath math="n" /> で</p>
                <BlockMath math="|w(t)| \le M\,\frac{(LTt)^n}{n!}" />
                <p>となる。<InlineMath math="n \to \infty" /> として <InlineMath math="w = 0" /> を得る。<InlineMath math="t < 0" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第1章で周期を求めた振り子の運動そのものを、<InlineMath math="\mathrm{sn}" /> で表せます。<InlineMath math="\kappa = \sqrt{g/l}" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (振り子の厳密解)">
                <p><InlineMath math="\theta'' + \kappa^2\sin\theta = 0" /> の解で、<InlineMath math="\theta(0) = 0" />、最大の振れ角が <InlineMath math="\alpha \in (0, \pi)" /> のものは、<InlineMath math="k = \sin(\alpha/2)" /> として次で与えられる（初速度は正）。</p>
                <BlockMath math="\theta(t) = 2\arcsin\bigl(k\,\mathrm{sn}(\kappa t, k)\bigr)" />
                <p>周期は <InlineMath math="4K(k)/\kappa" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sin(\theta/2) = k\,\mathrm{sn}" /> とすると <InlineMath math="\cos(\theta/2) = \mathrm{dn}" /> である。微分すると <InlineMath math="(\theta'/2)\,\mathrm{dn} = k\kappa\,\mathrm{cn}\,\mathrm{dn}" />、よって <InlineMath math="\theta' = 2k\kappa\,\mathrm{cn}" /> である。もう一度微分すると</p>
                <BlockMath math="\theta'' = -2k\kappa^2\,\mathrm{sn}\,\mathrm{dn} = -\kappa^2\sin\theta" />
                <p>となる。<InlineMath math="\theta(0) = 0" />、<InlineMath math="\theta'(0) = 2k\kappa > 0" /> で、振れの最大は <InlineMath math="2\arcsin k = \alpha" /> である。Lemma 7.4-1 より解はこれに限る。周期は <InlineMath math="\mathrm{sn}" /> の周期 <InlineMath math="4K" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">振幅を大きくしたときの周期の伸びを、数値で見てみます。</p>

            <ContentBox type="example" title="Example 7.4-1 (振幅と周期)">
                <p><InlineMath math="\alpha = 90^\circ" /> では周期は小振幅の約 <InlineMath math="1.180" /> 倍、<InlineMath math="\alpha = 179^\circ" /> では約 <InlineMath math="3.9" /> 倍になる。<InlineMath math="\alpha \to 180^\circ" /> では <InlineMath math="k \to 1" /> で周期は無限大に発散し、解は <InlineMath math="\theta = 2\arcsin(\tanh\kappa t)" /> に近づく。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>最大の振れ角と周期の関係。</>}>
                <Fig7_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">小さい振幅では周期は振幅によらないとみなせますが、大きく振ると周期は明らかに長くなります。厳密解は、この違いを第一種完全楕円積分の値として正確に与えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ダフィング振動子</h2>
            <p className="leading-relaxed">復元力に3次の項を加えた振動子も、<InlineMath math="\mathrm{cn}" /> で解けます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (ダフィング方程式の解)">
                <p><InlineMath math="a, b > 0" /> とする。<InlineMath math="x'' + ax + bx^3 = 0" />、<InlineMath math="x(0) = A > 0" />、<InlineMath math="x'(0) = 0" /> の解は次で与えられる。</p>
                <BlockMath math="x(t) = A\,\mathrm{cn}(\Omega t, k)" />
                <p>ここで定数は次で与えられる。</p>
                <BlockMath math="\Omega^2 = a + bA^2, \quad k^2 = \frac{bA^2}{2\Omega^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = \mathrm{cn}(u, k)" /> は、微分公式と関係式から次を満たす。</p>
                <BlockMath math="\frac{d^2w}{du^2} = (2k^2 - 1)w - 2k^2w^3" />
                <p><InlineMath math="x = Aw(\Omega t)" /> を方程式に代入し、<InlineMath math="w" /> と <InlineMath math="w^3" /> の係数を比べると、上の <InlineMath math="\Omega^2" /> と <InlineMath math="k^2" /> が得られる。初期条件は <InlineMath math="\mathrm{cn}\,0 = 1" />、<InlineMath math="\mathrm{cn}'0 = 0" /> から従う。解がこれに限ることは Lemma 7.4-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">周期は <InlineMath math="4K(k)/\Omega" /> で、振幅が大きいほど短くなります。</p>

            <ContentBox type="example" title="Example 7.4-2 (線形の極限)">
                <p><InlineMath math="b \to 0" /> では <InlineMath math="\Omega \to \sqrt{a}" />、<InlineMath math="k \to 0" /> となり、<InlineMath math="x = A\cos\sqrt{a}\,t" /> に戻る。<InlineMath math="a = 1" />、<InlineMath math="b = 1" />、<InlineMath math="A = 1" /> では <InlineMath math="\Omega = \sqrt2" />、<InlineMath math="k^2 = 1/4" /> で、周期は <InlineMath math="4K(1/2)/\sqrt2 \approx 4.768" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">振り子では振幅が大きいほど周期が長くなり、この振動子では短くなります。復元力が線形の場合より弱いか強いかで、傾向が逆になるのです。解の形を知ると、このような定性的な違いも読み取れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">浅水波</h2>
            <p className="leading-relaxed">浅い水の波を記述する KdV 方程式は <InlineMath math="f_t + 6ff_x + f_{xxx} = 0" /> です。一定の速さ <InlineMath math="c" /> で進む波 <InlineMath math="f(x - ct)" /> を探します。</p>

            <ContentBox type="theorem" title="Theorem 7.4-3 (クノイダル波)">
                <p>定数 <InlineMath math="b > 0" />、<InlineMath math="d" />、<InlineMath math="k \in (0, 1)" /> に対し、次の関数は速さ <InlineMath math="c = 6d + 4b^2(2k^2 - 1)" /> の進行波解である。</p>
                <BlockMath math="f(\xi) = d + 2b^2k^2\,\mathrm{cn}^2(b\xi, k) \quad (\xi = x - ct)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>進行波では方程式は <InlineMath math="-cf' + 6ff' + f''' = 0" /> で、1回積分すると <InlineMath math="f'' + 3f^2 - cf" /> が定数となる。<InlineMath math="w = \mathrm{cn}^2(s, k)" /> は</p>
                <BlockMath math="\frac{d^2w}{ds^2} = 2k'^2 + (8k^2 - 4)w - 6k^2w^2" />
                <p>を満たす。<InlineMath math="f = d + aw(b\xi)" /> を代入すると、<InlineMath math="w^2" /> の係数が消える条件は <InlineMath math="a = 2b^2k^2" />、<InlineMath math="w" /> の係数が消える条件は <InlineMath math="c" /> の式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">「cn」にちなんでクノイダル波と呼ばれます。波の山は鋭く、谷は平らになります。</p>

            <ContentBox type="example" title="Example 7.4-3 (孤立波)">
                <p><InlineMath math="d = 0" /> で <InlineMath math="k \to 1" /> とすると、Proposition 7.2-1 より</p>
                <BlockMath math="f(\xi) = \frac{2b^2}{\cosh^2b\xi}, \quad c = 4b^2" />
                <p>となる。これは1つの山だけが形を保って進む孤立波（ソリトン）である。高い波ほど速く進む。</p>
            </ContentBox>
            <p className="leading-relaxed">波の例では、母数 <InlineMath math="k" /> が波の形を連続的に変えます。小さい <InlineMath math="k" /> では正弦波に近く、<InlineMath math="1" /> に近づくと孤立した山が並ぶ形になります。1つの公式が、線形の波と孤立波の両方を含んでいるのです。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="解ける理由">
                <p>3つの例はどれも、エネルギーの式が <InlineMath math="(y')^2 = " /> （3次または4次の多項式）の形になります。第1章で見たように、この方程式の解は楕円積分の逆関数です。保存量を1つもつ1自由度の系で、ポテンシャルが4次以下の多項式なら、解は楕円関数で書けます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>振り子の解は <InlineMath math="\mathrm{sn}" /> で表され、周期は <InlineMath math="4K/\kappa" /> である（Theorem 7.4-1）。</li>
                    <li>ダフィング方程式の解は <InlineMath math="\mathrm{cn}" /> で表される（Theorem 7.4-2）。</li>
                    <li>KdV 方程式にはクノイダル波の解があり、極限で孤立波になる（Theorem 7.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
