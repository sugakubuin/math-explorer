import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SdpInteriorPointAndRelaxation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第9章の内点法は、線形計画問題の対数障壁関数 <InlineMath math="\displaystyle -\sum_j \ln x_j" /> を使いました。半正定値計画問題でも、行列の行列式の対数 <InlineMath math="-\ln \det X" /> が、半正定値錐の障壁関数として働き、同じ構造の中心路と、同じ形の双対ギャップの評価が得られます。この節では、まず、この障壁関数の微分を計算し、中心路の方程式 <InlineMath math="X S = \mu I" /> と、ギャップ <InlineMath math="n \mu" /> を導きます。</p>

            <p className="leading-relaxed">次に、半正定値計画問題の、組合せ最適化への応用を調べます。整数の制約をもつ難しい問題を、半正定値計画問題に緩め、その最適値が、もとの問題の最適値の上界になることを示します。例として、グラフを 2 つの部分に分けて、切断される辺の重みの和を最大にする、最大カット問題を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対数行列式障壁と中心路</h2>

            <p className="leading-relaxed">正定値行列の集合 <InlineMath math="\mathbb{S}^n_{++}" /> の上で、対数障壁関数にあたる関数は、行列式の対数で与えられます。行列が半正定値錐の境界に近づくと、最小固有値が 0 に近づき、行列式が 0 に近づくので、この関数は、無限大になります。</p>

            <ContentBox type="definition" title="Definition 10.4-1 (対数行列式障壁)">
                <p>正定値行列の集合 <InlineMath math="\mathbb{S}^n_{++}" /> の上で、次の関数を<b>対数行列式障壁</b>という。</p>
                <BlockMath math="\varphi(X) = -\ln \det X" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-1 (対数行列式障壁の値)">
                <p><InlineMath math="X = \operatorname{diag}(a, b)" /> では、<InlineMath math="\varphi(X) = -\ln a - \ln b" /> で、線形計画問題の対数障壁関数と一致する。<InlineMath math="\varphi(I) = 0" />、<InlineMath math="\varphi(2 I_2) = -\ln 4" /> で、<InlineMath math="X = \operatorname{diag}(1, \varepsilon)" /> は、<InlineMath math="\varepsilon \to 0" /> で境界に近づき、<InlineMath math="\varphi(X) = -\ln \varepsilon \to \infty" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">この関数の勾配と 2 階微分を、求めます。結果は、ベクトルの場合の <InlineMath math="-1/x_j" /> と <InlineMath math="1/x_j^2" /> の、行列版になっています。</p>

            <ContentBox type="proposition" title="Proposition 10.4-1 (対数行列式障壁の微分)">
                <p><InlineMath math="\varphi" /> は、<InlineMath math="\mathbb{S}^n_{++}" /> で狭義凸関数で、勾配と 2 階微分は、次で与えられる。</p>
                <BlockMath math="\nabla \varphi(X) = -X^{-1}, \qquad \frac{d^2}{dt^2} \varphi(X + t \Delta) \Big|_{t=0} = \operatorname{tr} \left( X^{-1} \Delta X^{-1} \Delta \right)" />
                <p>後者は、<InlineMath math="\Delta \ne 0" /> のとき正である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X^{-1/2} \Delta X^{-1/2}" /> は、対称行列で、その固有値を <InlineMath math="\nu_1, \ldots, \nu_n" /> とする。<InlineMath math="\displaystyle \det (X + t \Delta) = \det X \cdot \det (I + t X^{-1/2} \Delta X^{-1/2}) = \det X \prod_i (1 + t \nu_i)" /> なので、次が成り立つ。</p>
                <BlockMath math="\varphi(X + t \Delta) = \varphi(X) - \sum_{i=1}^{n} \ln (1 + t \nu_i)" />
                <p className="mt-2"><InlineMath math="t" /> で微分すると、<InlineMath math="t = 0" /> での 1 階微分は <InlineMath math="\displaystyle -\sum_i \nu_i = -\operatorname{tr}(X^{-1} \Delta) = \langle -X^{-1}, \Delta \rangle" /> で、勾配の式を得る。2 階微分は <InlineMath math="\displaystyle \sum_i \nu_i^2 / (1 + t \nu_i)^2" /> で、<InlineMath math="t = 0" /> で <InlineMath math="\displaystyle \sum_i \nu_i^2 = \operatorname{tr}(X^{-1} \Delta X^{-1} \Delta)" /> である。<InlineMath math="\Delta \ne 0" /> ならば、<InlineMath math="X^{-1/2} \Delta X^{-1/2} \ne 0" /> で、これは正である。2 階微分は、定義域のすべての <InlineMath math="t" /> で正なので、各直線上で狭義凸である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">半正定値計画問題の目的関数に、障壁関数を <InlineMath math="\mu" /> 倍して加えると、第9章と同じ形の、バリア問題が得られます。</p>

            <ContentBox type="definition" title="Definition 10.4-2 (半正定値計画問題のバリア問題)">
                <p><InlineMath math="\mu > 0" /> に対し、次の問題を、(SDP) の<b>バリア問題</b>という。その最小点 <InlineMath math="X(\mu)" /> が、<InlineMath math="\mu" /> を動かしてつくる曲線を、<b>中心路</b>という。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & \langle C, X \rangle - \mu \ln \det X \\ \text{subject to} \quad & \langle A_i, X \rangle = b_i, \ X \succ 0 \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-2 (2 次の半正定値計画問題の中心路)">
                <p><InlineMath math="C = \operatorname{diag}(1, 3)" />、<InlineMath math="A_1 = I" />、<InlineMath math="b_1 = 1" /> の問題 <InlineMath math="\min \{ \langle C, X \rangle \mid \operatorname{tr} X = 1, \ X \succeq 0 \}" /> は、最小固有値 1 を求める問題で、最適値は 1 である。双対変数を <InlineMath math="y" /> とし、<InlineMath math="S = C - y I" /> とすると、中心路の方程式 <InlineMath math="X S = \mu I" /> から、<InlineMath math="X = \operatorname{diag}(\mu/(1 - y), \, \mu/(3 - y))" /> で、<InlineMath math="\operatorname{tr} X = 1" /> から <InlineMath math="y^2 - (4 - 2\mu) y + 3 - 4\mu = 0" /> を得る。<InlineMath math="\mu = 0.1" /> では、<InlineMath math="y \approx 0.8950" />、<InlineMath math="X \approx \operatorname{diag}(0.9525, 0.0475)" /> である。このとき、<InlineMath math="\langle C, X \rangle - y \approx 0.9525 + 0.1425 - 0.8950 = 0.2" /> で、<InlineMath math="n \mu = 2 \times 0.1" /> に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">中心路の方程式を満たす点が、バリア問題の最小点であること、そして、そのときのギャップが <InlineMath math="n \mu" /> であることを示します。第9章の Theorem 9.2-1 と Theorem 9.2-2 の、行列版です。</p>

            <ContentBox type="theorem" title="Theorem 10.4-1 (半正定値計画問題の中心路)">
                <p>正定値行列 <InlineMath math="X, S" /> と <InlineMath math="y" /> が、次を満たすとする。</p>
                <BlockMath math="\langle A_i, X \rangle = b_i, \quad S = C - \sum_i y_i A_i, \quad X S = \mu I" />
                <p>このとき、<InlineMath math="X" /> はバリア問題のただ 1 つの最小点で、次が成り立つ。</p>
                <BlockMath math="\langle C, X \rangle - b^{\top} y = \langle S, X \rangle = n \mu, \quad \langle C, X \rangle - p^{*} \le n \mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_\mu(X) = \langle C, X \rangle - \mu \ln \det X" /> は、Proposition 10.4-1 により、狭義凸で、勾配は <InlineMath math="C - \mu X^{-1}" /> である。<InlineMath math="X S = \mu I" /> から、<InlineMath math="S = \mu X^{-1}" /> で、勾配は <InlineMath math="\displaystyle C - S = \sum_i y_i A_i" /> である。実行可能な任意の <InlineMath math="X' \succ 0" /> について、凸性により、次が成り立つ。</p>
                <BlockMath math="f_\mu(X') \ge f_\mu(X) + \sum_i y_i \langle A_i, X' - X \rangle = f_\mu(X)" />
                <p className="mt-2">最後の等号は、<InlineMath math="\langle A_i, X' - X \rangle = b_i - b_i = 0" /> による。狭義凸なので、最小点は一意である。ギャップは、Theorem 10.3-1 の等式から <InlineMath math="\langle S, X \rangle = \operatorname{tr}(S X) = \operatorname{tr}(\mu I) = n \mu" /> で、弱双対性により <InlineMath math="b^{\top} y \le p^{*}" /> なので、最後の不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、第9章のパス追跡法が、行列の形で、そのまま使えることが分かります。内点法の計算量について、備考にまとめます。</p>

            <ContentBox type="remark" title="半正定値計画問題の内点法の計算量">
                <p>ニュートン法で、中心路の方程式 <InlineMath math="X S = \mu I" /> を線形化すると、<InlineMath math="\Delta X S + X \Delta S = \mu I - X S" /> となり、<InlineMath math="\Delta X" /> が、対称にならないことがあります。そのため、実際の算法は、方程式を対称な形に直す（ヘルムバーグ・ランボー・コジマ・モンテイロ方向、ネステロフ・トッド方向など）ことで、<InlineMath math="\Delta X" /> を対称にします。このような算法の反復回数は、線形計画問題と同じく、<InlineMath math="O(\sqrt{n} \ln (1/\varepsilon))" /> であることが知られています。ただし、各反復で、行列の積やコレスキー分解が必要で、1 反復の費用は、<InlineMath math="n" /> と <InlineMath math="m" /> について、線形計画問題より、はるかに大きくなります。数千次の行列まで、現実的に解けます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">組合せ最適化の緩和</h2>

            <p className="leading-relaxed">無向グラフ <InlineMath math="G = (V, E)" />（<InlineMath math="V = \{1, \ldots, n\}" />）の各辺 <InlineMath math="ij" /> に、非負の重み <InlineMath math="w_{ij}" /> が付いているとします。頂点を 2 つのグループに分けたとき、両端が異なるグループにある辺を、切断される辺といい、その重みの和を、切断の値といいます。頂点 <InlineMath math="i" /> のグループを、<InlineMath math="x_i \in \{+1, -1\}" /> で表すと、辺 <InlineMath math="ij" /> が切断されるのは、<InlineMath math="x_i x_j = -1" /> のときです。</p>

            <ContentBox type="definition" title="Definition 10.4-3 (最大カット問題)">
                <p>次の問題を、<b>最大カット問題</b>（max-cut problem）といい、その最適値を <InlineMath math="\mathrm{MC}" /> と書く。</p>
                <BlockMath math="\mathrm{MC} = \max_{x \in \{\pm 1\}^n} \sum_{ij \in E} \frac{w_{ij} (1 - x_i x_j)}{2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-3 (三角形の最大カット)">
                <p>3 頂点 1, 2, 3 の三角形で、3 辺の重みがすべて 1 の場合を考える。<InlineMath math="x = (1, 1, -1)" /> のとき、切断される辺は、<InlineMath math="13" /> と <InlineMath math="23" /> の 2 本で、値は 2 である。どの <InlineMath math="x" /> でも、3 つの頂点のうち、2 つは同じグループなので、辺 1 本は切断されず、<InlineMath math="\mathrm{MC} = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最大カット問題は、変数が <InlineMath math="\pm 1" /> の離散的な問題で、一般には難しい問題です。そこで、<InlineMath math="x_i x_j" /> を、行列 <InlineMath math="X = x x^{\top}" /> の成分とみなし、<InlineMath math="X" /> を、対角成分が 1 の半正定値行列に、緩めます。</p>

            <ContentBox type="definition" title="Definition 10.4-4 (半正定値計画による緩和)">
                <p>次の半正定値計画問題を、最大カット問題の<b>半正定値緩和</b>といい、その最適値を <InlineMath math="\mathrm{SDP}_{\mathrm{MC}}" /> と書く。</p>
                <BlockMath math="\begin{aligned} \text{maximize} \quad & \sum_{ij \in E} \frac{w_{ij} (1 - X_{ij})}{2} \\ \text{subject to} \quad & X_{ii} = 1 \ (i = 1, \ldots, n), \ X \succeq 0 \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.4-4 (三角形の緩和の実行可能解)">
                <p>三角形では、<InlineMath math="X = \begin{pmatrix} 1 & -1/2 & -1/2 \\ -1/2 & 1 & -1/2 \\ -1/2 & -1/2 & 1 \end{pmatrix}" /> が、実行可能解である。固有値は <InlineMath math="0, \, 3/2, \, 3/2" /> で半正定値で、対角成分は 1 である。目的関数の値は、<InlineMath math="3 \times \tfrac{1}{2} (1 + \tfrac{1}{2}) = 9/4 = 2.25" /> で、最大カットの値 2 より大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">緩和の最適値が、もとの問題の最適値の上界になることを、示します。</p>

            <ContentBox type="theorem" title="Theorem 10.4-2 (緩和による上界)">
                <p>任意のグラフで、<InlineMath math="\mathrm{MC} \le \mathrm{SDP}_{\mathrm{MC}}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in \{\pm 1\}^n" /> に対し、<InlineMath math="X = x x^{\top}" /> とおく。<InlineMath math="v^{\top} X v = (x^{\top} v)^2 \ge 0" /> なので、<InlineMath math="X \succeq 0" /> で、<InlineMath math="X_{ii} = x_i^2 = 1" /> である。したがって、<InlineMath math="X" /> は緩和問題の実行可能解で、<InlineMath math="X_{ij} = x_i x_j" /> なので、その目的関数の値は、<InlineMath math="x" /> の切断の値に等しい。すべての <InlineMath math="x" /> について、これが成り立つので、<InlineMath math="\mathrm{MC} \le \mathrm{SDP}_{\mathrm{MC}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">緩和の最適解が、階数 1 の行列であれば、そこから最大カットが得られ、緩和は厳密です。</p>

            <ContentBox type="proposition" title="Proposition 10.4-2 (階数 1 の最適解)">
                <p>緩和問題の最適解 <InlineMath math="X" /> の階数が 1 ならば、<InlineMath math="X = x x^{\top}" />（<InlineMath math="x \in \{\pm 1\}^n" />）と書け、<InlineMath math="x" /> は最大カットを与え、<InlineMath math="\mathrm{MC} = \mathrm{SDP}_{\mathrm{MC}}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>階数 1 の半正定値行列は、<InlineMath math="X = x x^{\top}" /> と書ける（スペクトル分解）。<InlineMath math="X_{ii} = x_i^2 = 1" /> なので、<InlineMath math="x_i = \pm 1" /> である。<InlineMath math="X" /> の目的関数の値は、<InlineMath math="x" /> の切断の値で、<InlineMath math="\mathrm{SDP}_{\mathrm{MC}}" /> に等しい。これは <InlineMath math="\mathrm{MC}" /> 以下なので、Theorem 10.4-2 と合わせて、<InlineMath math="\mathrm{MC} = \mathrm{SDP}_{\mathrm{MC}}" /> で、<InlineMath math="x" /> は最大カットである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">三角形では、最適解の階数が 1 でなく、緩和が厳密でないことを、確かめます。</p>

            <ContentBox type="example" title="Example 10.4-5 (三角形の緩和の最適値)">
                <p>三角形で、<InlineMath math="e = (1, 1, 1)" /> とすると、<InlineMath math="e^{\top} X e \ge 0" /> から、<InlineMath math="3 + 2 (X_{12} + X_{13} + X_{23}) \ge 0" /> で、<InlineMath math="X_{12} + X_{13} + X_{23} \ge -3/2" /> である。目的関数は <InlineMath math="\tfrac{1}{2} (3 - X_{12} - X_{13} - X_{23}) \le \tfrac{1}{2} (3 + \tfrac{3}{2}) = 9/4" /> で、Example 10.4-4 の <InlineMath math="X" /> で等号が成り立つ。したがって、<InlineMath math="\mathrm{SDP}_{\mathrm{MC}} = 9/4 > 2 = \mathrm{MC}" /> である。この最適解の階数は 2 である。</p>
            </ContentBox>

            <p className="leading-relaxed">この緩和の質について、備考にまとめます。</p>

            <ContentBox type="remark" title="ゴーマンス・ウィリアムソンの丸め">
                <p>緩和の最適解 <InlineMath math="X" /> は、半正定値なので、<InlineMath math="X = V^{\top} V" /> と分解でき、各頂点に、単位ベクトル <InlineMath math="v_i" /> が対応します。ランダムな超平面で、これらのベクトルを 2 つのグループに分けると、切断の期待値は、<InlineMath math="\mathrm{SDP}_{\mathrm{MC}}" /> の 0.878 倍以上になることが、ゴーマンスとウィリアムソンにより、1995 年に証明されました。したがって、<InlineMath math="0.878 \, \mathrm{SDP}_{\mathrm{MC}} \le \mathrm{MC} \le \mathrm{SDP}_{\mathrm{MC}}" /> で、緩和の最適値は、最大カットの値を、高い精度で見積もります。ここで使われる 0.878 という値と、確率的な議論の証明は、本書では扱いません。半正定値緩和は、この他にも、グラフの彩色数の見積り（ロヴァース・シータ関数）や、多項式最適化（平方和緩和）などで、広く使われています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、半正定値計画問題の内点法の基礎と、組合せ最適化への応用を示しました。</p>

            <ContentBox type="note" title="§10.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対数行列式障壁 <InlineMath math="-\ln \det X" /> は、勾配 <InlineMath math="-X^{-1}" /> をもつ狭義凸関数で、中心路は <InlineMath math="X S = \mu I" /> で定まり、双対ギャップは <InlineMath math="n \mu" /> である。</li>
                    <li>半正定値計画問題の内点法も、線形計画問題と同様に、中心路を追跡する。</li>
                    <li>最大カット問題の半正定値緩和は、最適値の上界を与え、最適解の階数が 1 なら厳密である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
