import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4185 } from '../figures/Figures';

export default function BerryEsseenProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">中心極限定理を実際に使うときには、有限の <InlineMath math="n" /> で正規分布による近似がどれくらい正確かを知りたくなります。ベリー＝エセーンの定理は、3次の絶対モーメントがあれば、分布関数の誤差が <InlineMath math="1/\sqrt{n}" /> の定数倍以下であると答えます（3-7 確率論I の Theorem 9.4-1）。</p>

            <p className="leading-relaxed">この節では、この定理を証明します。証明の中心は、特性関数が近ければ分布関数も近いことを、量として表す不等式です。特性関数は大きな <InlineMath math="t" /> では扱いにくいので、有限の範囲の情報だけで評価する工夫が必要になります。そのために、分布をわずかにぼかして考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平滑化の不等式</h2>

            <p className="leading-relaxed">分布関数の差に、なめらかな分布を畳み込みます。ぼかすための分布として、特性関数が有限の範囲の外で <InlineMath math="0" /> になるものを使います。<InlineMath math="T > 0" /> に対して、次の密度をもつ確率変数を <InlineMath math="V_T" /> とします。</p>

            <BlockMath math="v_T(x) = \frac{1 - \cos Tx}{\pi T x^2}" />

            <p className="leading-relaxed"><InlineMath math="V_T" /> の特性関数は <InlineMath math="\max(0, 1 - |t|/T)" /> です。実際、この三角形の形の関数は <InlineMath math="[-T, T]" /> の外で <InlineMath math="0" /> で、フーリエ変換すると <InlineMath math="v_T" /> の定数倍になるので、反転公式から従います。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (平滑化しても差が残ること)">
                <p><InlineMath math="F" /> を分布関数、<InlineMath math="G" /> を <InlineMath math="G(-\infty) = 0" />、<InlineMath math="G(\infty) = 1" /> で導関数が <InlineMath math="|G'| \leq m" /> を満たす関数とする。<InlineMath math="\Delta = F - G" />、<InlineMath math="\eta = \sup |\Delta|" />、<InlineMath math="\Delta_T(x) = E[\Delta(x - V_T)]" /> とすると、次が成り立つ。</p>
                <BlockMath math="\sup_x |\Delta_T(x)| \geq \frac{\eta}{2} - \frac{12 m}{\pi T}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta" /> の右極限または左極限が <InlineMath math="\pm \eta" /> になる点がある。<InlineMath math="\Delta(x_0 + 0) = \eta" /> の場合を示す。他の場合も同様である。<InlineMath math="F" /> は非減少で <InlineMath math="G' \leq m" /> だから、<InlineMath math="s > 0" /> で <InlineMath math="\Delta(x_0 + s) \geq \eta - m s" /> である。<InlineMath math="h = \eta / (2m)" />、<InlineMath math="z = x_0 + h" /> とおくと、<InlineMath math="|x| < h" /> で</p>
                <BlockMath math="\Delta(z - x) \geq \frac{\eta}{2} + m x" />
                <p className="mt-2">となる。<InlineMath math="v_T" /> は偶関数なので、<InlineMath math="mx" /> の項の積分は <InlineMath math="0" /> である。また <InlineMath math="v_T(x) \leq 2/(\pi T x^2)" /> より <InlineMath math="P(|V_T| \geq h) \leq 4/(\pi T h)" /> である。よって</p>
                <BlockMath math="\begin{aligned} \Delta_T(z) &\geq \frac{\eta}{2} P(|V_T| < h) - \eta P(|V_T| \geq h) \\ &\geq \frac{\eta}{2} - \frac{3\eta}{2} P(|V_T| \geq h) \end{aligned}" />
                <p className="mt-2">であり、右辺は <InlineMath math="\eta/2 - 12 m / (\pi T)" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の打ち切りの項がどの程度の大きさかを、数値で見ておきます。</p>

            <ContentBox type="example" title="Example 2.2-1 (ぼかしの幅)">
                <p><InlineMath math="G" /> が標準正規分布の分布関数ならば <InlineMath math="m = 1/\sqrt{2\pi} \approx 0.399" /> である。<InlineMath math="T = 100" /> とすると、<InlineMath math="12 m / (\pi T) \approx 0.0152" /> である。<InlineMath math="T" /> を大きくすると、ぼかしの幅が狭くなり、失われる量は <InlineMath math="1/T" /> の速さで小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">ぼかした差は、特性関数の差の有限の範囲の積分で表せます。2つを合わせると、求める不等式になります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (エセーンの平滑化不等式)">
                <p>Lemma 2.2-1 の仮定に加え、<InlineMath math="G'" /> は可積分とする。<InlineMath math="\varphi" /> を <InlineMath math="F" /> の特性関数、<InlineMath math="\displaystyle \psi(t) = \int e^{itx} G'(x) \, dx" /> とすると、次が成り立つ。</p>
                <BlockMath math="\eta \leq \frac1\pi \int_{-T}^{T} \left| \frac{\varphi(t) - \psi(t)}{t} \right| dt + \frac{24 m}{\pi T}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の積分が有限の場合を示せばよい。<InlineMath math="\Delta_T" /> は <InlineMath math="F" /> と <InlineMath math="G" /> をそれぞれ <InlineMath math="V_T" /> でぼかした関数の差で、導関数をもつ。その導関数のフーリエ変換は <InlineMath math="(\varphi(t) - \psi(t)) \max(0, 1 - |t|/T)" /> である。この関数は可積分なので、反転公式を使える。積分し、<InlineMath math="x \to -\infty" /> で <InlineMath math="\Delta_T \to 0" /> であることとリーマン＝ルベーグの補題を使うと、次を得る。</p>
                <BlockMath math="\Delta_T(x) = \frac{1}{2\pi} \int_{-T}^{T} e^{-itx} \frac{\varphi(t) - \psi(t)}{-it} \Big( 1 - \frac{|t|}{T} \Big) dt" />
                <p className="mt-2">よって <InlineMath math="\sup |\Delta_T|" /> は、積分の絶対値の <InlineMath math="1/(2\pi)" /> 倍以下である。Lemma 2.2-1 と組み合わせると結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベリー＝エセーンの定理</h2>

            <p className="leading-relaxed">不等式を標準化した和に適用します。必要なのは、和の特性関数と <InlineMath math="e^{-t^2/2}" /> の差を、<InlineMath math="|t|" /> が <InlineMath math="\sqrt{n}" /> の程度の範囲まで評価することです。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (ベリー＝エセーンの定理)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を独立同分布で、<InlineMath math="E[X_1] = 0" />、<InlineMath math="E[X_1^2] = 1" />、<InlineMath math="\rho = E|X_1|^3 < \infty" /> とする。<InlineMath math="F_n" /> を <InlineMath math="(X_1 + \cdots + X_n)/\sqrt{n}" /> の分布関数、<InlineMath math="\Phi" /> を標準正規分布の分布関数とすると、次が成り立つ。</p>
                <BlockMath math="\sup_x |F_n(x) - \Phi(x)| \leq \frac{4.5 \, \rho}{\sqrt{n}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ヘルダーの不等式より <InlineMath math="\rho \geq 1" /> だから、<InlineMath math="n = 1" /> では右辺が <InlineMath math="1" /> を超えて成り立つ。<InlineMath math="n \geq 2" /> とし、<InlineMath math="T = \sqrt{n}/\rho" /> とする。<InlineMath math="|t| \leq T" /> と <InlineMath math="s = t/\sqrt{n}" /> について <InlineMath math="|s| \leq 1/\rho \leq 1" /> である。<InlineMath math="\varphi" /> を <InlineMath math="X_1" /> の特性関数とすると</p>
                <BlockMath math="\Big| \varphi(s) - 1 + \frac{s^2}{2} \Big| \leq \frac{\rho |s|^3}{6}" />
                <p className="mt-2">だから、<InlineMath math="|\varphi(s)| \leq 1 - s^2/2 + \rho |s|^3 / 6 \leq 1 - s^2/3 \leq e^{-s^2/3}" /> となる。また <InlineMath math="|e^{-s^2/2} - 1 + s^2/2| \leq s^4/8" /> なので</p>
                <BlockMath math="|\varphi(s) - e^{-s^2/2}| \leq \frac{7 \rho |s|^3}{24}" />
                <p className="mt-2">である。<InlineMath math="|a^n - b^n| \leq n |a - b| c^{n-1}" />（<InlineMath math="|a|, |b| \leq c" />）を <InlineMath math="c = e^{-s^2/3}" /> で使う。<InlineMath math="(n-1)/n \geq 1/2" /> より</p>
                <BlockMath math="|\varphi(s)^n - e^{-t^2/2}| \leq \frac{7 \rho |t|^3}{24 \sqrt{n}} e^{-t^2/6}" />
                <p className="mt-2">となる。<InlineMath math="\displaystyle \int t^2 e^{-t^2/6} dt = 3 \sqrt{6\pi} < 13.1" /> だから、Theorem 2.2-1 の積分の項は <InlineMath math="1.22 \rho / \sqrt{n}" /> 以下である。第2項は <InlineMath math="m = 1/\sqrt{2\pi}" /> を代入して <InlineMath math="3.05 \rho / \sqrt{n}" /> 以下である。合計は <InlineMath math="4.5 \rho / \sqrt{n}" /> 以下になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>二項分布を標準化した分布関数と正規分布の分布関数。跳びの大きさが誤差の下限を決める。</>}>
                <Fig4185 />
            </Figure>

            <ContentBox type="example" title="Example 2.2-2 (公平な硬貨)">
                <p><InlineMath math="X_k" /> が <InlineMath math="\pm 1" /> を確率 <InlineMath math="1/2" /> ずつでとるとき <InlineMath math="\rho = 1" /> である。<InlineMath math="n = 10000" /> では、誤差は <InlineMath math="4.5 / 100 = 0.045" /> 以下である。分布関数の跳びは <InlineMath math="x = 0" /> の近くで約 <InlineMath math="0.008" /> だから、実際の誤差は <InlineMath math="0.004" /> 以上ある。上界は大きめだが、<InlineMath math="n^{-1/2}" /> の速さは正しい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定数について</h2>

            <p className="leading-relaxed">証明で得た定数 <InlineMath math="4.5" /> は、最良のものではありません。より精密な評価を積み重ねることで、定数は <InlineMath math="0.4748" /> まで改良されています（3-7 確率論I の Theorem 9.4-1）。一方、定数は <InlineMath math="0.4" /> より小さくできないことも知られた限界です。硬貨投げの場合を調べると、下からの限界の一部が確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (跳びによる下界)">
                <p>分布関数 <InlineMath math="F" /> が点 <InlineMath math="x" /> で大きさ <InlineMath math="p" /> の跳びをもち、<InlineMath math="G" /> が連続ならば、次が成り立つ。</p>
                <BlockMath math="\sup |F - G| \geq \frac{p}{2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(x) - F(x - 0) = p" /> で <InlineMath math="G(x) = G(x - 0)" /> だから</p>
                <BlockMath math="p = (F - G)(x) - (F - G)(x - 0)" />
                <p className="mt-2">である。右辺の2項のどちらかは、絶対値が <InlineMath math="p/2" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">硬貨投げの場合には、この下界が具体的な数値になります。</p>

            <ContentBox type="example" title="Example 2.2-3 (硬貨投げの下界)">
                <p><InlineMath math="n = 2m" /> 回の硬貨投げでは、和が <InlineMath math="0" /> となる確率は約 <InlineMath math="\sqrt{2/(\pi n)}" /> である。Proposition 2.2-1 より、誤差は <InlineMath math="1/\sqrt{2 \pi n} \approx 0.399 / \sqrt{n}" /> 程度以上になる。<InlineMath math="\rho = 1" /> なので、普遍定数は <InlineMath math="0.39" /> より小さくできない。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方法の特徴をまとめておきます。</p>

            <ContentBox type="remark" title="平滑化という方法">
                <p>エセーンの不等式の利点は、特性関数を区間 <InlineMath math="[-T, T]" /> だけで比べればよいことです。大きな <InlineMath math="t" /> では、格子分布の特性関数は <InlineMath math="1" /> に戻ってしまい、正規分布の特性関数には近づきません。打ち切りの項 <InlineMath math="24m/(\pi T)" /> が、その部分の無知の代価になっています。次の節以降でも、この不等式と同じ考え方を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">ベリー＝エセーンの定理の価値は、定数まで具体的に書けることにあります。必要な標本の大きさを、分布の3次モーメントから保証つきで見積もれます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特性関数の有限の範囲の差から、分布関数の差を評価できる。</li>
                    <li>3次モーメントがあれば、正規近似の誤差は <InlineMath math="\rho/\sqrt{n}" /> の定数倍以下である。</li>
                    <li>格子分布では跳びがあるので、<InlineMath math="n^{-1/2}" /> の速さは改善できない。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">分布関数の誤差がわかりました。次の節では、分布関数ではなく、1点の確率や密度そのものが正規分布の密度に近づくかを調べます。</p>
        </section>
    );
}
