import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigSpectralGap } from '../figures/Figures';

export default function ErgodicTheoryAndSpectralGap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、遷移確率の、全変動距離での収束を扱いました。この節では、同じ収束を、関数の側から見ます。マルコフ半群 <InlineMath math="P_t" /> を、不変測度 <InlineMath math="\mu" /> の <InlineMath math="L^2(\mu)" /> 上の作用素とみなすと、収束の速さは、<InlineMath math="P_t" /> のスペクトルギャップ（定数関数以外の部分での、最大の固有値）で決まります。</p>

            <p className="leading-relaxed">確率的量子化の方程式（Theorem 6.2-2）は、エルミート多項式が固有関数になる、明示的な構造をもちます。この構造から、スペクトルギャップが、<InlineMath math="L" /> の最小固有値に等しいことを、証明できます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトルギャップ</h2>

            <ContentBox type="definition" title="Definition 6.5-1 (スペクトルギャップ)">
                <p><InlineMath math="\mu" /> を <InlineMath math="P_t" /> の不変測度とする。<InlineMath math="P_t" /> は <InlineMath math="L^2(\mu)" /> 上の縮小半群になる。ある <InlineMath math="\lambda > 0" /> について、すべての <InlineMath math="\varphi \in L^2(\mu)" /> と <InlineMath math="t \ge 0" /> で、次が成り立つとき、<InlineMath math="P_t" /> は<b>スペクトルギャップ</b> <InlineMath math="\lambda" /> をもつという。</p>
                <BlockMath math="\begin{aligned} &\left\|P_t\varphi - \int\varphi\,d\mu\right\|_{L^2(\mu)} \\ &\le e^{-\lambda t}\left\|\varphi - \int\varphi\,d\mu\right\|_{L^2(\mu)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (スペクトルギャップの意味)">
                <p><InlineMath math="\varphi" /> が、<InlineMath math="\mu" /> について平均 <InlineMath math="0" /> のとき、<InlineMath math="\|P_t\varphi\| \le e^{-\lambda t}\|\varphi\|" /> である。<InlineMath math="\lambda = 1" /> のとき、<InlineMath math="t = 1,\ 2,\ 3" /> で、ノルムは、それぞれ <InlineMath math="e^{-1} \approx 0.368" />、<InlineMath math="e^{-2} \approx 0.135" />、<InlineMath math="e^{-3} \approx 0.050" /> 倍以下になる。分散（ノルムの 2 乗）では、<InlineMath math="e^{-2t}" /> 倍で、<InlineMath math="t = 1" /> のとき <InlineMath math="0.1353" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1 次元のメーラー公式</h2>

            <p className="leading-relaxed">最も簡単な場合で、固有関数と固有値を、具体的に求めます。</p>

            <p className="leading-relaxed">メーラー公式は、オルンシュタイン＝ウーレンベック過程の半群を、ガウス測度による積分の形で表します。エルミート多項式が半群の固有関数になり、固有値が <InlineMath math="e^{-n\lambda t}" /> の形になることが、この公式から従います。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (メーラー公式)">
                <p><InlineMath math="dx = -x\,dt + \sqrt{2}\,d\beta" /> の、不変測度は <InlineMath math="\mu = N(0, 1)" /> である。マルコフ半群は、次の形に書ける。</p>
                <BlockMath math="\begin{aligned} &P_t\varphi(x) = E\left[\varphi\left(e^{-t}x + \sqrt{1 - e^{-2t}}\,Z\right)\right], \\ &Z \sim N(0, 1) \end{aligned}" />
                <p>エルミート多項式 <InlineMath math="He_n" />（<InlineMath math="He_0 = 1" />、<InlineMath math="He_1(x) = x" />、<InlineMath math="He_2(x) = x^2 - 1" />、<InlineMath math="He_3(x) = x^3 - 3x" /> など）は、<InlineMath math="P_tHe_n = e^{-nt}He_n" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>解は <InlineMath math="\displaystyle x(t) = e^{-t}x + \sqrt{2}\displaystyle\int_0^te^{-(t-s)}\,d\beta(s)" /> で、第 2 項は、平均 <InlineMath math="0" />、分散 <InlineMath math="2\cdot\dfrac{1 - e^{-2t}}{2} = 1 - e^{-2t}" /> の正規分布に従う。これがメーラー公式である。エルミート多項式の母関数は <InlineMath math="\displaystyle e^{sx - s^2/2} = \displaystyle\sum_{n \ge 0}\frac{s^n}{n!}He_n(x)" /> である。この母関数に <InlineMath math="P_t" /> を作用させると、<InlineMath math="E\bigl[e^{s(e^{-t}x + \sqrt{1 - e^{-2t}}Z) - s^2/2}\bigr] = \exp\bigl(se^{-t}x + \tfrac{s^2(1 - e^{-2t})}{2} - \tfrac{s^2}{2}\bigr) = e^{(se^{-t})x - (se^{-t})^2/2}" /> となり、<InlineMath math="s" /> を <InlineMath math="se^{-t}" /> に置き換えたものである。<InlineMath math="s^n" /> の係数を比べると、<InlineMath math="P_tHe_n = e^{-nt}He_n" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 6.5-1 は一般的な主張なので、具体例で感触をつかみます。「エルミート多項式の減衰」を見ます。</p>

            <ContentBox type="example" title="Example 6.5-2 (エルミート多項式の減衰)">
                <p><InlineMath math="\varphi = He_1(x) = x" /> のとき、<InlineMath math="P_t\varphi = e^{-t}x" />、分散は <InlineMath math="e^{-2t}" /> で、<InlineMath math="t = 0.5,\ 1,\ 2" /> のとき、<InlineMath math="0.3679,\ 0.1353,\ 0.0183" /> である。<InlineMath math="\varphi = He_2(x) = x^2 - 1" />（分散 <InlineMath math="2" />）のとき、<InlineMath math="P_t\varphi = e^{-2t}(x^2 - 1)" />、分散は <InlineMath math="2e^{-4t}" /> で、<InlineMath math="t = 0.5,\ 1" /> のとき <InlineMath math="0.2707,\ 0.0366" /> である。次数が高いほど、減衰が速い。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限次元の場合</h2>

            <p className="leading-relaxed">確率的量子化の方程式は、各モードが独立な 1 次元の方程式になるので、メーラー公式を、積の形で使えます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (ガウス自由場のスペクトルギャップ)">
                <p><InlineMath math="L" /> を固有値 <InlineMath math="\lambda_1 \le \lambda_2 \le \cdots" />（<InlineMath math="\mathrm{Tr}\,L^{-1} < \infty" />）をもつ作用素とし、<InlineMath math="dX = -LX\,dt + \sqrt{2}\,dW" /> の不変測度 <InlineMath math="\mu = N(0, L^{-1})" /> を考える。このとき、<InlineMath math="P_t" /> のスペクトルギャップは <InlineMath math="\lambda_1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標 <InlineMath math="\xi_k = \sqrt{\lambda_k}\langle x, e_k\rangle" /> は、<InlineMath math="\mu" /> のもとで、独立な標準正規変数である。各モードの方程式 <InlineMath math="dx_k = -\lambda_kx_k\,dt + \sqrt{2}\,d\beta_k" /> は、<InlineMath math="\xi_k" /> について <InlineMath math="d\xi_k = -\lambda_k\xi_k\,dt + \sqrt{2\lambda_k}\,d\beta_k" /> で、Proposition 6.5-1 の方程式の、時間を <InlineMath math="\lambda_kt" /> にした形である。したがって、エルミート多項式の積 <InlineMath math="\displaystyle He_\alpha(\xi) = \displaystyle\prod_kHe_{\alpha_k}(\xi_k)" />（多重指数 <InlineMath math="\alpha" />）について、<InlineMath math="\displaystyle P_tHe_\alpha = e^{-t\sum_k\alpha_k\lambda_k}He_\alpha" /> である。</p>
                <p><InlineMath math="\{He_\alpha\}" /> は、<InlineMath math="L^2(\mu)" /> の直交基底（ウィーナー・カオス展開）である。<InlineMath math="\alpha \ne 0" /> のとき、<InlineMath math="\displaystyle\sum_k\alpha_k\lambda_k \ge \lambda_1" /> なので、平均 <InlineMath math="0" /> の <InlineMath math="\displaystyle \varphi = \displaystyle\sum_{\alpha \ne 0}c_\alpha He_\alpha" /> について、<InlineMath math="\displaystyle \|P_t\varphi\|^2 = \displaystyle\sum_{\alpha \ne 0}e^{-2t\sum\alpha_k\lambda_k}c_\alpha^2\alpha! \le e^{-2\lambda_1t}\|\varphi\|^2" /> である。<InlineMath math="\varphi = He_{e_1} = \xi_1" /> では等号が成り立つので、ギャップは、ちょうど <InlineMath math="\lambda_1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 6.5-1 の結論を確かめてみましょう。次の例（熱方程式の場合）です。</p>

            <ContentBox type="example" title="Example 6.5-3 (熱方程式の場合)">
                <p><InlineMath math="L = -\partial_x^2" />（<InlineMath math="(0, \pi)" />）では、<InlineMath math="\lambda_k = k^2" /> で、スペクトルギャップは <InlineMath math="\lambda_1 = 1" /> である。<InlineMath math="\varphi(x) = \xi_1 = \langle x, e_1\rangle" /> のとき、<InlineMath math="\|P_t\varphi\|^2 = e^{-2t}" /> で、<InlineMath math="t = 1,\ 2" /> で <InlineMath math="0.1353,\ 0.0183" /> である。<InlineMath math="\varphi = \xi_2 = 2\langle x, e_2\rangle" /> のとき、<InlineMath math="\|P_t\varphi\|^2 = e^{-8t}" /> で、<InlineMath math="t = 1" /> で <InlineMath math="3.35 \times 10^{-4}" /> である。高い周波数のモードの揺らぎが先に消え、最後に残るのが第 1 モードである。</p>
            </ContentBox>

            <Figure label="Figure 6.5-1" caption={<>Example 6.5-3 の、モードごとの分散の減衰 <InlineMath math="e^{-2\lambda_kt}" />（<InlineMath math="\lambda_k = k^2" />、<InlineMath math="k = 1, 2, 3" />）を <InlineMath math="t" /> の関数として描いた図（片対数）。最も遅く減衰する第 1 モード（傾き <InlineMath math="-2" />）が、スペクトルギャップを決める。</>}>
                <FigSpectralGap />
            </Figure>

            <p className="leading-relaxed">スペクトルギャップは、ポアンカレ不等式と同値です。</p>

            <p className="leading-relaxed">スペクトルギャップは、分散の減衰のほかに、ポアンカレ不等式としても現れます。ガウス測度に対するこの不等式は、関数の分散を、勾配の大きさで上から押さえます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (ポアンカレ不等式)">
                <p><InlineMath math="\mu = N(0, L^{-1})" /> について、<InlineMath math="D\varphi" /> を <InlineMath math="\varphi" /> の勾配（フレシェ微分）とすると、滑らかな <InlineMath math="\varphi \in L^2(\mu)" /> について、次が成り立つ。</p>
                <BlockMath math="\mathrm{Var}_\mu(\varphi) \le \frac{1}{\lambda_1}\int\|D\varphi\|_H^2\,d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \varphi = \displaystyle\sum_\alpha c_\alpha He_\alpha(\xi)" /> と展開する。<InlineMath math="\displaystyle \mathrm{Var}_\mu(\varphi) = \displaystyle\sum_{\alpha \ne 0}c_\alpha^2\alpha!" /> である。<InlineMath math="x_k" /> 方向の偏微分は <InlineMath math="\partial_{x_k} = \sqrt{\lambda_k}\,\partial_{\xi_k}" /> で、<InlineMath math="\partial_{\xi_k}He_{n}(\xi_k) = nHe_{n-1}(\xi_k)" /> から、<InlineMath math="\displaystyle\int(\partial_{\xi_k}\varphi)^2\,d\mu = \sum_\alpha\alpha_kc_\alpha^2\alpha!" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \int\|D\varphi\|^2\,d\mu &= \sum_k\lambda_k\sum_\alpha\alpha_kc_\alpha^2\alpha! \\ &\ge \lambda_1\sum_{\alpha \ne 0}\Bigl(\sum_k\alpha_k\Bigr)c_\alpha^2\alpha! \ge \lambda_1\sum_{\alpha \ne 0}c_\alpha^2\alpha! \\ &= \lambda_1\mathrm{Var}_\mu(\varphi) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.5-2 の主張が実際にどう働くかを、「ポアンカレ不等式の等号と余裕」で確かめます。</p>

            <ContentBox type="example" title="Example 6.5-4 (ポアンカレ不等式の等号と余裕)">
                <p><InlineMath math="\varphi = \xi_1" />（<InlineMath math="\lambda_1 = 1" />）のとき、<InlineMath math="\mathrm{Var} = 1" />、<InlineMath math="\displaystyle\int\|D\varphi\|^2\,d\mu = \lambda_1 = 1" /> で、<InlineMath math="1 \le 1/\lambda_1 \cdot 1" /> と、等号が成り立つ。<InlineMath math="\varphi = \xi_2" /> では、<InlineMath math="\mathrm{Var} = 1" />、<InlineMath math="\displaystyle\int\|D\varphi\|^2\,d\mu = \lambda_2 = 4" /> で、右辺は <InlineMath math="4" /> になり、不等式に余裕がある（<InlineMath math="1 \le 4" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた点について、「不変測度への収束と今後の課題」の観点から補足します。</p>

            <ContentBox type="remark" title="不変測度への収束と今後の課題">
                <p>この節で得た、スペクトルギャップによる収束は、<InlineMath math="L^2(\mu)" /> ノルムの意味で、前の節の全変動距離の収束とは別の形ですが、どちらも、指数的です。非線形な方程式（たとえば、<InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> 方程式）では、スペクトルギャップの存在は、ガウスの場合のように明示的には示せず、凸性やリャプノフ関数を使います。ガウス自由場での明示的な計算は、これらの一般的な議論の、出発点を与えます。</p>
                <p>以上で、方程式の種類ごとの理論と、長時間挙動の理論を学びました。最後の章では、確率的偏微分方程式が使われる応用分野を、展望します。</p>
            </ContentBox>

            <p className="leading-relaxed">「不変測度への収束と今後の課題」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スペクトルギャップ <InlineMath math="\lambda" />: <InlineMath math="\|P_t\varphi - \int\varphi\|_{L^2(\mu)} \le e^{-\lambda t}\|\varphi - \int\varphi\|" />。</li>
                    <li>メーラー公式: <InlineMath math="dx = -x\,dt + \sqrt{2}\,d\beta" /> で、<InlineMath math="P_tHe_n = e^{-nt}He_n" />。<InlineMath math="He_1" /> の分散は <InlineMath math="e^{-2t}" />（<InlineMath math="t = 1" /> で <InlineMath math="0.1353" />）、<InlineMath math="He_2" /> の分散は <InlineMath math="2e^{-4t}" />（<InlineMath math="t = 1" /> で <InlineMath math="0.0366" />）である。</li>
                    <li>ガウス自由場 <InlineMath math="N(0, L^{-1})" /> を不変測度とする確率的量子化の方程式のスペクトルギャップは <InlineMath math="\lambda_1" />。熱方程式では <InlineMath math="1" /> である。</li>
                    <li>ポアンカレ不等式: <InlineMath math="\mathrm{Var}_\mu(\varphi) \le \lambda_1^{-1}\int\|D\varphi\|^2\,d\mu" />。<InlineMath math="\varphi = \xi_1" /> で等号が成り立つ。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
