import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuadricSurfacesAndRuledSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平面の二次曲線を空間に拡張したものが二次曲面です。球面、円柱、円錐のほか、冷却塔の形に見られる一葉双曲面、パラボラアンテナの形の放物面など、身の回りの曲面の多くが二次曲面です。この節では、§3.1 と同じ方法（対角化と平方完成）で二次曲面を標準形に分類します。後半では、曲面が直線で埋め尽くされる「線織面」という興味深い現象を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次曲面の標準形</h2>

            <p className="leading-relaxed">
                空間の座標 <InlineMath math="x = (x_1, x_2, x_3)^{\mathsf{T}}" /> について、2 次の部分は 2-1 線形代数学II の Definition 12.1-1 の二次形式です。1 次の項と定数項を合わせて 4 次の拡大行列で表します。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (二次曲面)">
                <p>零でない <InlineMath math="3 \times 3" /> 実対称行列 <InlineMath math="A" />、ベクトル <InlineMath math="b \in \mathbb{R}^3" />、実数 <InlineMath math="c" /> に対し、方程式</p>
                <BlockMath math="x^{\mathsf{T}}Ax + 2b^{\mathsf{T}}x + c = 0" />
                <p>の <InlineMath math="\mathbb{R}^3" /> における解集合を<b>二次曲面（quadric surface）</b>という。拡大行列を <InlineMath math="\tilde{A} = \begin{pmatrix} A & b \\ b^{\mathsf{T}} & c \end{pmatrix}" /> とし、<InlineMath math="\det\tilde{A} \neq 0" /> のとき<b>非退化</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (代表的な二次曲面)">
                <p>球面 <InlineMath math="x^2 + y^2 + z^2 = 1" />、円錐面 <InlineMath math="x^2 + y^2 = z^2" />、円柱面 <InlineMath math="x^2 + y^2 = 1" /> は、いずれも <InlineMath math="A" /> が対角行列である二次曲面である。球面の拡大行列は <InlineMath math="\mathrm{diag}(1, 1, 1, -1)" /> で非退化、円錐面は <InlineMath math="\mathrm{diag}(1, 1, -1, 0)" />、円柱面は <InlineMath math="\mathrm{diag}(1, 1, 0, -1)" /> で、行列式が <InlineMath math="0" /> のため退化している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                非退化な二次曲面は、合同変換で標準形に直すと 5 種類に分類されます。証明は Theorem 3.1-1 と同じ方法です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (二次曲面の標準形)">
                <p>非退化で空でない二次曲面は、適当な合同変換により、次のいずれかに移る（<InlineMath math="a, b, c > 0" />）。</p>
                <p>(1) 楕円面：<InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1" />。</p>
                <p>(2) 一葉双曲面：<InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1" />。</p>
                <p>(3) 二葉双曲面：<InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = -1" />。</p>
                <p>(4) 楕円放物面：<InlineMath math="z = \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2}" />。</p>
                <p>(5) 双曲放物面：<InlineMath math="z = \dfrac{x^2}{a^2} - \dfrac{y^2}{b^2}" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2-1 線形代数学II の Theorem 12.3-1 により、直交行列で <InlineMath math="A" /> を <InlineMath math="\mathrm{diag}(\lambda_1, \lambda_2, \lambda_3)" /> に対角化する。座標を回転して、方程式を <InlineMath math="\displaystyle \sum_i\lambda_ix_i^2 + 2\sum_ib_ix_i + c = 0" /> の形にする。</p>
                <p><b>(i) <InlineMath math="\lambda_1\lambda_2\lambda_3 \neq 0" /> のとき。</b>各変数について平方完成して平行移動すると <InlineMath math="\lambda_1X^2 + \lambda_2Y^2 + \lambda_3Z^2 = k" /> となる。拡大行列は <InlineMath math="\mathrm{diag}(\lambda_1, \lambda_2, \lambda_3, -k)" /> で、行列式 <InlineMath math="-\lambda_1\lambda_2\lambda_3k \neq 0" /> より <InlineMath math="k \neq 0" /> である。両辺に <InlineMath math="1/k" /> をかけて右辺を <InlineMath math="1" /> にする。係数が 3 つとも正なら楕円面、<InlineMath math="2" /> つ正で <InlineMath math="1" /> つ負なら（負の変数を <InlineMath math="z" /> とする）一葉双曲面、<InlineMath math="1" /> つ正で <InlineMath math="2" /> つ負なら右辺を <InlineMath math="-1" /> にして二葉双曲面、3 つとも負なら空集合である。</p>
                <p><b>(ii) 1 つだけ <InlineMath math="0" /> のとき。</b><InlineMath math="\lambda_3 = 0" /> とし、<InlineMath math="x_1, x_2" /> について平方完成すると <InlineMath math="\lambda_1X^2 + \lambda_2Y^2 + 2e'z + f' = 0" /> となる。拡大行列の行列式は <InlineMath math="-\lambda_1\lambda_2e'^2" /> であるから <InlineMath math="e' \neq 0" /> であり、<InlineMath math="z" /> 方向の平行移動で <InlineMath math="f'" /> を消せる。<InlineMath math="\lambda_1\lambda_2 > 0" /> なら（必要なら <InlineMath math="z" /> の向きを換えて）楕円放物面、<InlineMath math="\lambda_1\lambda_2 < 0" /> なら（<InlineMath math="X, Y" /> を入れ替えて）双曲放物面を得る。</p>
                <p><b>(iii) <InlineMath math="A" /> の階数が <InlineMath math="1" /> 以下のとき。</b><InlineMath math="\lambda_2 = \lambda_3 = 0" /> として対角化すると、拡大行列の第 2 行 <InlineMath math="(0, 0, 0, b_2)" /> と第 3 行 <InlineMath math="(0, 0, 0, b_3)" /> が比例するので、行列式は <InlineMath math="0" /> であり、非退化ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な方程式で、標準化の手順を確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (一葉双曲面)">
                <p><InlineMath math="2xy + z^2 = 1" /> の <InlineMath math="A = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}" /> の固有値は <InlineMath math="1, -1, 1" /> である。<InlineMath math="X = (x + y)/\sqrt{2}" />、<InlineMath math="Y = (x - y)/\sqrt{2}" /> とおくと <InlineMath math="2xy = X^2 - Y^2" /> であるから、方程式は <InlineMath math="X^2 - Y^2 + z^2 = 1" /> となり、一葉双曲面である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (双曲放物面)">
                <p><InlineMath math="z = xy" /> は、<InlineMath math="X, Y" /> を上と同じように定めると <InlineMath math="z = (X^2 - Y^2)/2" /> と書けるので、双曲放物面である（馬の鞍の形）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線織面</h2>

            <p className="leading-relaxed">
                円柱や円錐は直線の族で覆われます。曲面なのに直線を含むというのは当然のようにも見えますが、5 種類の非退化な二次曲面のうち 2 つ（一葉双曲面と双曲放物面）は、驚くことに、しかも 2 通りの仕方で直線の族をもちます。
            </p>

            <ContentBox type="definition" title="Definition 3.4-2 (線織面)">
                <p>曲面 <InlineMath math="S" /> の任意の点を通る直線で、<InlineMath math="S" /> に含まれるものが存在するとき、<InlineMath math="S" /> を<b>線織面（ruled surface）</b>という。各点を通る直線が、異なる 2 通りの仕方で存在するとき、<b>二重線織面（doubly ruled surface）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-4 (円柱面と円錐面)">
                <p>円柱面 <InlineMath math="x^2 + y^2 = 1" /> は、点 <InlineMath math="(\cos\theta, \sin\theta, t)" /> を通る <InlineMath math="z" /> 軸に平行な直線の族で覆われる。円錐面 <InlineMath math="x^2 + y^2 = z^2" /> は、原点と点 <InlineMath math="(\cos\theta, \sin\theta, 1)" /> を結ぶ直線の族で覆われる。どちらも線織面だが、各点を通る直線は 1 本だけである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一葉双曲面の線織性は、方程式を因数分解の形に書き直すと見えてきます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (一葉双曲面の線織性)">
                <p>一葉双曲面 <InlineMath math="\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1" /> は二重線織面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = x/a" />、<InlineMath math="v = y/b" />、<InlineMath math="w = z/c" /> とおくと、方程式は <InlineMath math="u^2 + v^2 - w^2 = 1" />、すなわち次のように因数分解される。</p>
                <BlockMath math="(u - w)(u + w) = (1 - v)(1 + v)" />
                <p>比 <InlineMath math="[\lambda : \mu] \in \mathbb{P}^1" />（<InlineMath math="(\lambda, \mu) \neq (0, 0)" />）に対し、</p>
                <BlockMath math="\mu(u - w) = \lambda(1 - v), \qquad \lambda(u + w) = \mu(1 + v)" />
                <p>で定まる集合 <InlineMath math="L_{[\lambda : \mu]}" /> を考える。2 つの式の法線ベクトルは <InlineMath math="(\mu, \lambda, -\mu)" /> と <InlineMath math="(\lambda, -\mu, \lambda)" /> で、外積は <InlineMath math="(\lambda^2 - \mu^2, -2\lambda\mu, -\lambda^2 - \mu^2)" /> となり、<InlineMath math="\lambda^2 + \mu^2 \neq 0" /> より零ではない。したがって <InlineMath math="L_{[\lambda : \mu]}" /> は直線である。この直線上の点は曲面上にある：<InlineMath math="\lambda\mu \neq 0" /> なら 2 式を辺ごとにかけて <InlineMath math="\lambda\mu(u - w)(u + w) = \lambda\mu(1 - v)(1 + v)" /> から従う。<InlineMath math="\lambda = 0" /> なら <InlineMath math="u = w" /> かつ <InlineMath math="v = -1" />、<InlineMath math="\mu = 0" /> なら <InlineMath math="v = 1" /> かつ <InlineMath math="u = -w" /> で、いずれも成り立つ。</p>
                <p>逆に、曲面上の任意の点 <InlineMath math="(u, v, w)" /> は、ある <InlineMath math="L_{[\lambda : \mu]}" /> に含まれる。<InlineMath math="(u - w, 1 - v) \neq (0, 0)" /> なら <InlineMath math="[\lambda : \mu] = [u - w : 1 - v]" /> とおく。第 1 式は自明に成り立ち、第 2 式は <InlineMath math="(u - w)(u + w) = (1 - v)(1 + v)" /> による。<InlineMath math="u = w" /> かつ <InlineMath math="v = 1" /> なら、<InlineMath math="[\lambda : \mu] = [1 + v : u + w] = [2 : 2u]" /> とおくと 2 式とも成り立つ。以上で、曲面は直線の族 <InlineMath math="\{L_{[\lambda : \mu]}\}" /> で覆われる。</p>
                <p>曲面は <InlineMath math="y \mapsto -y" />（すなわち <InlineMath math="v \mapsto -v" />）で不変であり、この変換で <InlineMath math="L_{[\lambda : \mu]}" /> を移した直線の族は、もう 1 つの直線の族をなす。曲面上の点 <InlineMath math="(u, v, w)" /> に対し、点 <InlineMath math="(u, -v, w)" /> を通る第 1 の族の直線を <InlineMath math="v \mapsto -v" /> で移すと、<InlineMath math="(u, v, w)" /> を通る第 2 の族の直線が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-5 (直線の具体例)">
                <p>一葉双曲面 <InlineMath math="x^2 + y^2 - z^2 = 1" /> の点 <InlineMath math="(1, 0, 0)" /> を通る直線として、<InlineMath math="(1, t, t)" /> と <InlineMath math="(1, t, -t)" /> が取れる。実際、<InlineMath math="1 + t^2 - t^2 = 1" /> がすべての <InlineMath math="t" /> で成り立つ。これは 2 つの族の直線がそれぞれ点 <InlineMath math="(1, 0, 0)" /> を通ることを示している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                もう 1 つの二重線織面は、双曲放物面です。こちらは因数分解を使わず、方程式から直接に直線が見つかります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (双曲放物面の線織性)">
                <p>双曲放物面 <InlineMath math="z = xy" /> は二重線織面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定数 <InlineMath math="x_0" /> に対し、直線 <InlineMath math="\{x = x_0, z = x_0y\}" /> は曲面に含まれ、定数 <InlineMath math="y_0" /> に対し、直線 <InlineMath math="\{y = y_0, z = y_0x\}" /> も曲面に含まれる。曲面上の点 <InlineMath math="(x_0, y_0, x_0y_0)" /> は、この 2 本の直線のそれぞれの上にある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                他の二次曲面との違いと、応用を補足します。
            </p>

            <ContentBox type="remark" title="直線を含まない二次曲面と応用">
                <p>楕円面は有界なので直線を含みません。二葉双曲面と楕円放物面も、直線上で方程式が成り立つとすると 2 次の係数がすべて <InlineMath math="0" /> になって、直線の方向ベクトルが <InlineMath math="0" /> になるため、直線を含みません。一葉双曲面の線織性は、直線の部材だけで曲面を組む建築に使われます（冷却塔、タワー）。双曲放物面の屋根も、直線の梁で組めます。§5.4 では、これらの二次曲面が射影幾何ではまとめて理解できることを見ます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非退化な二次曲面は、楕円面・一葉双曲面・二葉双曲面・楕円放物面・双曲放物面のいずれかである（Theorem 3.4-1）。</li>
                    <li>分類は、対称行列の対角化（2-1 線形代数学II の Theorem 12.3-1）と平方完成による。</li>
                    <li>一葉双曲面と双曲放物面は、二重線織面である（Theorem 3.4-2、Proposition 3.4-1）。</li>
                    <li>楕円面・二葉双曲面・楕円放物面は直線を含まない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
