import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig11_3_1 } from '../figures/Figures';

export default function Section2_2_11_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                曲線の自然な拡張として、空間内の「曲面」を考えます。
                面は2次元の広がりを持つため、それをパラメータ表示するには2つの独立な変数が必要となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ曲面と正則性</h2>

            <p>
                曲線の長さを積分で求めたように、空間内の曲面についても面積を測りたくなります。そのためにはまず、曲面を二つのパラメータで表し、どこで接平面がきちんと定まるかを押さえておく必要があります。そこで、パラメータ曲面とその正則性を次のように定めます。
            </p>

            <ContentBox type="definition" title="Definition 11.3-1 (パラメータ曲面)">
                <p>
                    <InlineMath math="D \subset \mathbb{R}^2" /> を領域とする。<InlineMath math="D" /> から空間 <InlineMath math="\mathbb{R}^3" /> への連続写像
                </p>
                <BlockMath math="\mathbf{r}: D \to \mathbb{R}^3, \quad (u, v) \mapsto \mathbf{r}(u, v) = \begin{pmatrix} x(u, v) \\ y(u, v) \\ z(u, v) \end{pmatrix}" />
                <p className="mt-2">
                    を<b>パラメータ曲面</b>（parametrized surface）、あるいは単に<b>曲面</b>と呼ぶ。
                    変数 <InlineMath math="u, v" /> を<b>パラメータ</b>と呼び、<InlineMath math="D" /> をパラメータ領域と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.3-1 (球面・円柱・グラフのパラメータ表示)">
                <p>半径 <InlineMath math="R" /> の球面は <InlineMath math="\boldsymbol{r}(\theta, \phi) = (R\sin\phi\cos\theta,\ R\sin\phi\sin\theta,\ R\cos\phi)" />（<InlineMath math="0 \le \theta \le 2\pi" />、<InlineMath math="0 \le \phi \le \pi" />）、単位円柱は <InlineMath math="\boldsymbol{r}(u, v) = (\cos u, \sin u, v)" /> と表せる。また、グラフ <InlineMath math="z = f(x,y)" /> は <InlineMath math="\boldsymbol{r}(x,y) = (x, y, f(x,y))" /> と表せる。</p>
            </ContentBox>

            <p>
                曲線と同様に、曲面にも「尖点」や「接平面が定義できない点」が存在し得ます。これを排除するために正則性の概念を導入します。
            </p>

            <ContentBox type="definition" title="Definition 11.3-2 (正則曲面)">
                <p>
                    パラメータ曲面 <InlineMath math="\mathbf{r}(u, v)" /> が <InlineMath math="C^1" /> 級（各成分が <InlineMath math="u, v" /> について連続的偏微分可能）であるとする。
                </p>
                <p className="mt-2">
                    写像 <InlineMath math="\mathbf{r}" /> の各パラメータ成分に対する偏導関数（接ベクトル）を考える：
                </p>
                <BlockMath math="\mathbf{r}_u(u, v) = \frac{\partial \mathbf{r}}{\partial u} = \begin{pmatrix} x_u \\ y_u \\ z_u \end{pmatrix}, \quad \mathbf{r}_v(u, v) = \frac{\partial \mathbf{r}}{\partial v} = \begin{pmatrix} x_v \\ y_v \\ z_v \end{pmatrix}" />
                <p className="mt-2">
                    領域 <InlineMath math="D" /> 上のすべての点 <InlineMath math="(u, v)" /> において、これら2つのベクトルが<b>一次独立</b>であるとき、曲面 <InlineMath math="\mathbf{r}" /> は<b>正則</b>（regular）であるという。
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    ※ 一次独立という条件は、空間ベクトルにおいては外積を用いて <InlineMath math="\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}" /> と同値である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.3-2 (球面の正則性)">
                <p>球面 <InlineMath math="\boldsymbol{r}(\theta, \phi) = (R\sin\phi\cos\theta,\ R\sin\phi\sin\theta,\ R\cos\phi)" /> について、<InlineMath math="\boldsymbol{r}_\phi = (R\cos\phi\cos\theta,\ R\cos\phi\sin\theta,\ -R\sin\phi)" />、<InlineMath math="\boldsymbol{r}_\theta = (-R\sin\phi\sin\theta,\ R\sin\phi\cos\theta,\ 0)" /> であり、外積を計算すると</p>
                <BlockMath math="\begin{aligned} \boldsymbol{r}_\phi \times \boldsymbol{r}_\theta &= R^2\sin\phi\,(\sin\phi\cos\theta,\ \sin\phi\sin\theta,\ \cos\phi) \\ &= R^2\sin\phi\,\hat{\boldsymbol{r}} \end{aligned}" />
                <p className="mt-2">である（<InlineMath math="\hat{\boldsymbol{r}} = \boldsymbol{r}/R" /> は単位法線）。<InlineMath math="0 < \phi < \pi" /> では <InlineMath math="\boldsymbol{r}_\phi \times \boldsymbol{r}_\theta \neq \boldsymbol{0}" /> であるが、極 <InlineMath math="\phi = 0, \pi" /> では <InlineMath math="\boldsymbol{0}" /> となり、このパラメータ表示は極では正則でない。</p>
            </ContentBox>

            <p>
                正則性の幾何学的な意味を整理しておきます。
            </p>

            <ContentBox type="remark" title="正則性の幾何学的意味（法線ベクトルと接平面）">
                <p>
                    <InlineMath math="u" />-曲線（<InlineMath math="v" /> を固定した線）の接ベクトル <InlineMath math="\mathbf{r}_u" /> と、<InlineMath math="v" />-曲線の接ベクトル <InlineMath math="\mathbf{r}_v" /> が一次独立であることは、<strong>その点において明確な2次元の「接平面」が張られること</strong>を意味します。
                </p>
                <p className="mt-2">
                    その接平面に対する垂直なベクトル、すなわち<strong>法線ベクトル</strong>（normal vector）<InlineMath math="\mathbf{n}" /> は、外積を用いて次のように構成できます：
                </p>
                <BlockMath math="\mathbf{n} = \frac{\mathbf{r}_u \times \mathbf{r}_v}{\|\mathbf{r}_u \times \mathbf{r}_v\|}" />
                <p className="mt-2">
                    分母が <InlineMath math="0" /> にならないことこそが、正則性の条件 <InlineMath math="\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}" /> なのです。
                </p>
            </ContentBox>

            <Figure label="Figure 11.3-1" caption={<>パラメータ曲面。座標格子の像が曲面上の曲線網になり、接ベクトル <InlineMath math="\mathbf{r}_u" />、<InlineMath math="\mathbf{r}_v" /> が接平面を張る。</>}>
                <Fig11_3_1 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲面の面積要素と曲面積</h2>

            <p>
                曲線の長さ（弧長）を積分の形で導出したように、曲面の面積も微小な面積片を集め上げることで定式化されます。
            </p>

            <p>
                曲面積を定義する前に、外積の大きさを内積で表す恒等式を用意します。これにより、面積要素が接ベクトルの内積（第一基本量）だけで書けることが分かります。
            </p>

            <ContentBox type="proposition" title="Proposition 11.3-1 (ラグランジュの恒等式)">
                <p><InlineMath math="\boldsymbol{a}, \boldsymbol{b} \in \mathbb{R}^3" /> に対して</p>
                <BlockMath math="\|\boldsymbol{a} \times \boldsymbol{b}\|^2 = \|\boldsymbol{a}\|^2\|\boldsymbol{b}\|^2 - (\boldsymbol{a} \cdot \boldsymbol{b})^2" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{a} = (a_1, a_2, a_3)" />、<InlineMath math="\boldsymbol{b} = (b_1, b_2, b_3)" /> とすると、<InlineMath math="\boldsymbol{a} \times \boldsymbol{b}" /> の成分は <InlineMath math="a_ib_j - a_jb_i" />（<InlineMath math="i < j" />、符号を除く）であるから</p>
                <BlockMath math="\|\boldsymbol{a} \times \boldsymbol{b}\|^2 = \sum_{i<j}(a_ib_j - a_jb_i)^2" />
                <p className="mt-2">である。一方、右辺は</p>
                <BlockMath math="\begin{aligned} &\sum_{i,j}a_i^2b_j^2 - \sum_{i,j}a_ib_ia_jb_j \\ &= \sum_{i \neq j}\big(a_i^2b_j^2 - a_ib_ia_jb_j\big) \\ &= \sum_{i<j}\big(a_i^2b_j^2 + a_j^2b_i^2 - 2a_ib_ia_jb_j\big) \end{aligned}" />
                <p className="mt-2">となる（<InlineMath math="i = j" /> の項は <InlineMath math="a_i^2b_i^2 - a_i^2b_i^2 = 0" /> で消える）。これは <InlineMath math="\displaystyle \sum_{i<j}(a_ib_j - a_jb_i)^2" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ラグランジュの恒等式を、グラフ曲面の場合に確かめます。
            </p>

            <ContentBox type="example" title="Example 11.3-3 (グラフの外積と第一基本量)">
                <p><InlineMath math="\boldsymbol{r}_x = (1, 0, f_x)" />、<InlineMath math="\boldsymbol{r}_y = (0, 1, f_y)" /> のとき、外積は <InlineMath math="\boldsymbol{r}_x \times \boldsymbol{r}_y = (-f_x, -f_y, 1)" /> であり、<InlineMath math="\|\boldsymbol{r}_x \times \boldsymbol{r}_y\| = \sqrt{1 + f_x^2 + f_y^2}" /> である。一方、<InlineMath math="E = \boldsymbol{r}_x \cdot \boldsymbol{r}_x = 1 + f_x^2" />、<InlineMath math="F = \boldsymbol{r}_x \cdot \boldsymbol{r}_y = f_xf_y" />、<InlineMath math="G = \boldsymbol{r}_y \cdot \boldsymbol{r}_y = 1 + f_y^2" /> より <InlineMath math="EG - F^2 = 1 + f_x^2 + f_y^2 + f_x^2f_y^2 - f_x^2f_y^2 = 1 + f_x^2 + f_y^2" /> であり、確かに一致する。</p>
            </ContentBox>

            <p>
                これを用いて、曲面積と面積要素を次のように定義します。微小な長方形 <InlineMath math="[u, u + \Delta u] \times [v, v + \Delta v]" /> の像が、接ベクトル <InlineMath math="\boldsymbol{r}_u\Delta u" /> と <InlineMath math="\boldsymbol{r}_v\Delta v" /> の張る平行四辺形で近似されることが、この定義の根拠です（詳しくはこの節末の Remark で述べます）。
            </p>

            <ContentBox type="definition" title="Definition 11.3-3 (曲面積と面積要素)">
                <p><InlineMath math="C^1" /> 級の正則曲面 <InlineMath math="\boldsymbol{r}: D \to \mathbb{R}^3" /> に対して、</p>
                <BlockMath math="dS = \|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv" />
                <p className="mt-2">を<b>面積要素</b>といい、その積分</p>
                <BlockMath math="S = \iint_D\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv" />
                <p className="mt-2">を曲面の<b>曲面積</b>（面積）という。Proposition 11.3-1 より、<InlineMath math="\|\boldsymbol{r}_u \times \boldsymbol{r}_v\| = \sqrt{EG - F^2}" />（<InlineMath math="E = \boldsymbol{r}_u \cdot \boldsymbol{r}_u" />、<InlineMath math="F = \boldsymbol{r}_u \cdot \boldsymbol{r}_v" />、<InlineMath math="G = \boldsymbol{r}_v \cdot \boldsymbol{r}_v" />）とも書ける。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.3-4 (球面の表面積)">
                <p>半径 <InlineMath math="R" /> の球面では、Example 11.3-2 より <InlineMath math="\|\boldsymbol{r}_\phi \times \boldsymbol{r}_\theta\| = R^2\sin\phi" /> であるから</p>
                <BlockMath math="\begin{aligned} S &= \int_0^{2\pi}\!\!\int_0^\pi R^2\sin\phi\,d\phi\,d\theta \\ &= 2\pi R^2\big[-\cos\phi\big]_0^\pi = 4\pi R^2 \end{aligned}" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.3-5 (円錐側面の面積)">
                <p>円錐 <InlineMath math="z = \sqrt{x^2 + y^2}" /> の <InlineMath math="x^2 + y^2 \le a^2" /> の部分の面積を求める。<InlineMath math="f(x,y) = \sqrt{x^2 + y^2}" /> は原点を除いて <InlineMath math="C^1" /> 級であり、<InlineMath math="f_x = \dfrac{x}{\sqrt{x^2 + y^2}}" />、<InlineMath math="f_y = \dfrac{y}{\sqrt{x^2 + y^2}}" /> より <InlineMath math="f_x^2 + f_y^2 = 1" /> である。よって <InlineMath math="\sqrt{1 + f_x^2 + f_y^2} = \sqrt{2}" /> であり、面積は <InlineMath math="\sqrt{2} \cdot \pi a^2 = \sqrt{2}\,\pi a^2" /> である（原点は1点なので面積に影響しない）。</p>
            </ContentBox>

            <p>
                面積要素の定義の根拠を、幾何学的に整理しておきます。
            </p>

            <ContentBox type="remark" title="面積要素の幾何学的な根拠">
                <p>パラメータ平面の微小な長方形 <InlineMath math="[u, u + \Delta u] \times [v, v + \Delta v]" /> は、<InlineMath math="\boldsymbol{r}" /> によって曲面上の微小な曲面片に写ります。十分小さければ、その曲面片は接ベクトル <InlineMath math="\boldsymbol{r}_u\Delta u" />、<InlineMath math="\boldsymbol{r}_v\Delta v" /> の張る平行四辺形で近似でき、その面積は <InlineMath math="\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,\Delta u\,\Delta v" /> です。これらを足し合わせた極限が曲面積の定義です。この量はパラメータの取り替えに依存しないことが、重積分の変数変換公式（Theorem 10.4-1）から従います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「パラメータ曲面と面積要素」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §11.4 では「曲線の曲率とフルネ＝セレ公式」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パラメータ曲面は、2次元の領域から空間への連続写像として定義される。</li>
                    <li>正則曲面とは、至る所で2つの接ベクトルが一次独立（<InlineMath math="\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}" />）となる滑らかな曲面である。</li>
                    <li>曲面の面積要素は <InlineMath math="dS = \|\mathbf{r}_u \times \mathbf{r}_v\| \, du \, dv" /> で与えられ、これを積分することで曲面の面積が求まる。</li>
                    <li>曲面積は <InlineMath math="\displaystyle \iint_D\|\boldsymbol{r}_u \times \boldsymbol{r}_v\|\,du\,dv" /> で定義され、ラグランジュの恒等式により第一基本量 <InlineMath math="\sqrt{EG - F^2}" /> で表せる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
