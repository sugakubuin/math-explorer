import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContinuityAndDifferentiability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">凸性は、定義に連続性を含みません。ところが凸関数は、定義域の内部では自動的に連続で、ほとんどすべての点で微分できます。1本の不等式が、これほどの正則性を生みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">凸関数のグラフは、弦より下にあります。この制約があるため、値が急に跳んだり、激しく振動したりすることができません。定義の不等式から、傾きの大きさを周りの値で抑えられるのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">連続性</h2>

            <ContentBox type="theorem" title="Theorem 3.5-1 (内点での局所リプシッツ性)">
                <p>真凸関数 <InlineMath math="f" /> は、<InlineMath math="\mathrm{int}(\mathrm{dom}\,f)" /> の各点の近傍でリプシッツ連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0" /> を内点とする。<InlineMath math="x_0" /> を内部に含み、頂点が <InlineMath math="\mathrm{dom}\,f" /> にある立方体がとれる。Proposition 3.1-1 より、<InlineMath math="f" /> は立方体上で頂点の値の最大値以下である。よって、ある <InlineMath math="r > 0" /> で閉球 <InlineMath math="B(x_0, 2r)" /> 上 <InlineMath math="f \le M" /> となる。さらに <InlineMath math="f(x_0) \le (f(x) + f(2x_0 - x))/2" /> より <InlineMath math="f(x) \ge 2f(x_0) - M" /> なので、<InlineMath math="|f| \le K" /> となる <InlineMath math="K" /> がある。</p>
                <p><InlineMath math="x, y \in B(x_0, r)" />（<InlineMath math="x \ne y" />）に対し、<InlineMath math="z = y + r(y - x)/\|y - x\|" /> は <InlineMath math="B(x_0, 2r)" /> に属し、<InlineMath math="y = (1-t)x + tz" />、<InlineMath math="t = \|y-x\|/(\|y-x\| + r)" /> である。凸性より</p>
                <BlockMath math="\begin{aligned} f(y) - f(x) &\le t\,(f(z) - f(x)) \\ &\le \frac{2K}{r}\|y - x\| \end{aligned}" />
                <p>となる。<InlineMath math="x" /> と <InlineMath math="y" /> を入れ替えても同じなので、リプシッツ性を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">アフィン包の中で考えれば、<InlineMath math="f" /> は <InlineMath math="\mathrm{ri}(\mathrm{dom}\,f)" /> 上で連続です。とくに、<InlineMath math="\mathbb{R}^n" /> 全体で有限な凸関数は連続です。境界では不連続になりえます（Example 3.3-2）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">仮定の内部という条件は重要です。定義域の端では、凸関数でも値が跳ぶことがあります。連続性が保証されるのは、すべての方向に少し動ける点の近くです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">方向微分</h2>
            <p className="leading-relaxed">微分できない点でも、各方向への片側の変化率は定まります。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (方向微分)">
                <p><InlineMath math="f(x)" /> が有限のとき、極限</p>
                <BlockMath math="f'(x; d) = \lim_{t \downarrow 0}\frac{f(x + td) - f(x)}{t}" />
                <p>（<InlineMath math="\pm\infty" /> も許す）を、<InlineMath math="x" /> における方向 <InlineMath math="d" /> の<b>方向微分（directional derivative）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (絶対値)">
                <p><InlineMath math="f(x) = |x|" /> では <InlineMath math="f'(0; d) = |d|" /> である。<InlineMath math="d" /> について1次ではないので、原点で微分できない。<InlineMath math="x > 0" /> では <InlineMath math="f'(x; d) = d" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">凸関数では、差分商が単調になるため、この極限が必ず存在します。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (方向微分の性質)">
                <p><InlineMath math="f" /> を真凸関数、<InlineMath math="x \in \mathrm{dom}\,f" /> とする。</p>
                <p>(1) <InlineMath math="(f(x + td) - f(x))/t" /> は <InlineMath math="t > 0" /> について単調非減少で、<InlineMath math="f'(x; d)" /> は存在して下限に等しい。</p>
                <p>(2) <InlineMath math="x \in \mathrm{int}(\mathrm{dom}\,f)" /> ならば、<InlineMath math="d \mapsto f'(x; d)" /> は有限な劣線形関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="0 < s < t" /> のとき、<InlineMath math="x + sd = (1 - s/t)x + (s/t)(x + td)" /> に凸性を使うと、差分商の大小が得られる。単調なので極限は下限である。</p>
                <p>(2) Theorem 3.5-1 より差分商は有界なので有限である。正斉次性は定義から従う。劣加法性は、<InlineMath math="x + t(d + e)" /> を <InlineMath math="x + 2td" /> と <InlineMath math="x + 2te" /> の中点とみて凸性を使い、<InlineMath math="t \downarrow 0" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">凸関数では、偏微分の存在だけで全微分可能になります。一般の関数では成り立たない性質です。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (偏微分と全微分)">
                <p><InlineMath math="f" /> を真凸関数、<InlineMath math="x \in \mathrm{int}(\mathrm{dom}\,f)" /> とする。<InlineMath math="x" /> ですべての偏微分係数が存在すれば、<InlineMath math="f" /> は <InlineMath math="x" /> で微分可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> を偏微分係数のベクトルとし、<InlineMath math="\varphi(h) = f(x + h) - f(x) - \langle g, h\rangle" /> とする。<InlineMath math="\varphi" /> は凸で、<InlineMath math="\varphi(0) = 0" />、<InlineMath math="\varphi(se_i)/s \to 0" />（<InlineMath math="s \to 0" />）である。<InlineMath math="\displaystyle h = \sum h_i e_i" /> をイェンセンの不等式で</p>
                <BlockMath math="\varphi(h) \le \frac1n\sum_{i=1}^n\varphi(n h_i e_i)" />
                <p>と評価すると、右辺は <InlineMath math="o(\|h\|)" /> である。凸性より <InlineMath math="\varphi(h) \ge -\varphi(-h)" /> なので、下からも <InlineMath math="o(\|h\|)" /> でおさえられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">方向微分は、方向の関数として見ると凸で正の斉次性をもちます。それが線形になるときが、微分可能な点です。尖った点では、線形でない劣線形の関数になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ほとんど至るところの微分可能性</h2>
            <p className="leading-relaxed">凸関数は局所リプシッツなので、次の一般的な定理が使えます。証明のために、測度論の補題を1つ準備します。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (テスト関数による判定)">
                <p><InlineMath math="g" /> を <InlineMath math="\mathbb{R}^n" /> の有界なボレル関数とする。台がコンパクトなすべての <InlineMath math="C^1" /> 級関数 <InlineMath math="\varphi" /> で <InlineMath math="\int g\varphi\,dx = 0" /> ならば、ほとんど至るところ <InlineMath math="g = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直方体の指示関数は、一様有界でコンパクトな台をもつ <InlineMath math="C^1" /> 級関数の各点極限である（1変数の関数の積で作れる）。優収束定理より、すべての直方体 <InlineMath math="R" /> で <InlineMath math="\displaystyle \int_R g = 0" /> となる。大きな直方体 <InlineMath math="Q" /> を固定すると、<InlineMath math="\displaystyle \int_E g = 0" /> となるボレル集合 <InlineMath math="E \subset Q" /> の全体は、<InlineMath math="\lambda" /> 系で直方体を含む。<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理（3-3 測度論 の Theorem 1.1-1）より、すべてのボレル集合を含む。<InlineMath math="E = Q \cap \{g > 0\}" /> などをとれば <InlineMath math="g = 0" />（a.e.）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を使って、主定理を証明します。</p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (ラデマッハーの定理)">
                <p>開集合 <InlineMath math="U \subset \mathbb{R}^n" /> 上の局所リプシッツ関数 <InlineMath math="f" /> は、ほとんどすべての点で微分可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> は、<InlineMath math="f" /> がリプシッツ連続な球の可算個で覆える。球上の <InlineMath math="f" /> は、<InlineMath math="\displaystyle \inf_y (f(y) + L\|x - y\|)" /> により <InlineMath math="\mathbb{R}^n" /> 上の <InlineMath math="L" /> リプシッツ関数に拡張できる。そこで <InlineMath math="f" /> は <InlineMath math="\mathbb{R}^n" /> で <InlineMath math="L" /> リプシッツとする。</p>
                <p>第1に、単位ベクトル <InlineMath math="v" /> を固定する。<InlineMath math="\displaystyle D_vf(x) = \lim_{t\to0}(f(x + tv) - f(x))/t" /> が存在しない点の集合はボレル集合である。<InlineMath math="v" /> 方向の各直線上で <InlineMath math="f" /> は絶対連続なので、1次元の零集合を除いて微分できる（3-3 測度論 の Corollary 6.3-2）。直交変換は体積を変えないので（3-3 測度論 の Theorem 5.5-1）、フビニの定理より、この集合は零集合である。</p>
                <p>第2に、コンパクトな台をもつ <InlineMath math="C^1" /> 級の <InlineMath math="\varphi" /> に対し、差分商を平行移動して優収束定理を使うと</p>
                <BlockMath math="\int (D_vf)\,\varphi\,dx = -\int f\,\langle\nabla\varphi, v\rangle\,dx" />
                <p>となる。右辺は <InlineMath math="v" /> について1次なので、偏導関数のベクトルを <InlineMath math="\nabla f" /> とすると、<InlineMath math="\int(D_vf - \langle\nabla f, v\rangle)\varphi = 0" /> である。Lemma 3.5-1 より <InlineMath math="D_vf = \langle\nabla f, v\rangle" />（a.e.）となる。</p>
                <p>第3に、単位球面の稠密な可算集合 <InlineMath math="\{v_k\}" /> をとる。ほとんどすべての <InlineMath math="x" /> で、<InlineMath math="\nabla f(x)" /> が存在し、すべての <InlineMath math="k" /> で上の等式が成り立つ。そのような <InlineMath math="x" /> で</p>
                <BlockMath math="q_t(v) = \frac{f(x + tv) - f(x)}{t} - \langle\nabla f(x), v\rangle" />
                <p>は、<InlineMath math="v" /> について <InlineMath math="t" /> によらない定数でリプシッツ連続で、<InlineMath math="q_t(v_k) \to 0" /> である。球面はコンパクトなので <InlineMath math="q_t \to 0" /> は一様であり、<InlineMath math="f" /> は <InlineMath math="x" /> で微分可能である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">凸関数に適用すると、次の結論が得られます。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (凸関数の概微分可能性)">
                <p>真凸関数は、<InlineMath math="\mathrm{int}(\mathrm{dom}\,f)" /> のほとんどすべての点で微分可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.5-1 より局所リプシッツ連続なので、Theorem 3.5-3 を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="アレクサンドロフの定理">
                <p>凸関数はさらに、ほとんどすべての点で2次のテイラー展開をもちます。これをアレクサンドロフの定理といいます。非線形偏微分方程式の粘性解の理論や、最適輸送の理論で重要な役割を果たします。</p>
            </ContentBox>
            <p className="leading-relaxed">尖った点は存在しても、測度の意味ではごく少数です。それでも最小点がちょうど尖った点になることは多いため、次章では、尖った点でも使える微分の概念を用意します。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸関数は有効定義域の内部で局所リプシッツ連続である（Theorem 3.5-1）。</li>
                    <li>方向微分はつねに存在し、内点では劣線形である（Proposition 3.5-1）。</li>
                    <li>凸関数では、偏微分の存在から全微分可能性が従う（Theorem 3.5-2）。</li>
                    <li>局所リプシッツ関数はほとんど至るところ微分可能である（Theorem 3.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
