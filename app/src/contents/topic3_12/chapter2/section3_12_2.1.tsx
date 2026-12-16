import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function ClassificationOfPlaneIsometries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ユークリッド幾何で「2 つの図形が合同である」とは、一方を他方に重ねる運動が存在することでした。この節では、その運動である合同変換を、座標を用いて厳密に定義し、直交行列と平行移動で表されることを示します。線形代数学の直交行列（2-1 線形代数学II の Proposition 10.2-2）が、ここで幾何学的な役割を担います。続いて、平面の合同変換が平行移動・回転・鏡映・映進のいずれかに分類されることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合同変換と直交行列</h2>

            <p className="leading-relaxed">
                図形を動かしても形が変わらない、という条件は、任意の 2 点の距離が保たれることとして定式化されます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (合同変換)">
                <p><InlineMath math="\mathbb{R}^n" /> の写像 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}^n" /> が、任意の <InlineMath math="x, y \in \mathbb{R}^n" /> に対して</p>
                <BlockMath math="|f(x) - f(y)| = |x - y|" />
                <p>を満たすとき、<InlineMath math="f" /> を<b>合同変換（isometry）</b>、<b>等長変換</b>、<b>運動（rigid motion）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (平行移動・回転・鏡映)">
                <p>(1) ベクトル <InlineMath math="v" /> による平行移動 <InlineMath math="t_v(x) = x + v" />：<InlineMath math="t_v(x) - t_v(y) = x - y" /> であるから距離は保たれる。</p>
                <p>(2) 原点まわりの角 <InlineMath math="\theta" /> の回転 <InlineMath math="R_\theta" />：<InlineMath math="R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}" /> は直交行列で、<InlineMath math="|R_\theta(x - y)| = |x - y|" />。</p>
                <p>(3) 直線 <InlineMath math="y = x" /> に関する鏡映 <InlineMath math="(x, y) \mapsto (y, x)" />：<InlineMath math="(x, y)" /> と <InlineMath math="(x', y')" /> の像の距離の 2 乗は <InlineMath math="(y - y')^2 + (x - x')^2" /> で元と等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この 3 例はいずれも「直交行列を掛けてからベクトルを足す」という形をしています。次の定理は、合同変換がこの形に限られることを述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (合同変換の構造)">
                <p><InlineMath math="\mathbb{R}^n" /> の写像 <InlineMath math="f" /> が合同変換であることと、ある直交行列 <InlineMath math="A" /> とベクトル <InlineMath math="b" /> が存在して</p>
                <BlockMath math="f(x) = Ax + b" />
                <p>と書けることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Leftarrow" />) <InlineMath math="A" /> が直交行列ならば 2-1 線形代数学II の Proposition 10.2-2 より <InlineMath math="|Au| = |u|" /> であるから <InlineMath math="|f(x) - f(y)| = |A(x - y)| = |x - y|" />。</p>
                <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="g(x) = f(x) - f(0)" /> とおくと、<InlineMath math="g" /> も合同変換で <InlineMath math="g(0) = 0" /> である。このとき <InlineMath math="|g(x)| = |g(x) - g(0)| = |x|" /> であり、</p>
                <BlockMath math="|g(x) - g(y)|^2 = |x - y|^2" />
                <p>を展開して <InlineMath math="|g(x)|^2 = |x|^2" />、<InlineMath math="|g(y)|^2 = |y|^2" /> を代入すると、<InlineMath math="g(x) \cdot g(y) = x \cdot y" /> を得る。すなわち <InlineMath math="g" /> は内積を保つ。次に <InlineMath math="g" /> が線形であることを示す。<InlineMath math="w = g(x + y) - g(x) - g(y)" /> とおくと、内積の保存から</p>
                <BlockMath math="\begin{aligned} |w|^2 &= |g(x + y)|^2 + |g(x)|^2 + |g(y)|^2 \\ &\quad - 2g(x + y) \cdot g(x) - 2g(x + y) \cdot g(y) \\ &\quad + 2g(x) \cdot g(y) \\ &= |x + y|^2 + |x|^2 + |y|^2 \\ &\quad - 2(x + y) \cdot x - 2(x + y) \cdot y + 2x \cdot y \\ &= |x + y - x - y|^2 = 0 \end{aligned}" />
                <p>となる。同様に <InlineMath math="|g(\lambda x) - \lambda g(x)|^2 = |\lambda x - \lambda x|^2 = 0" /> であるから <InlineMath math="g" /> は線形写像である。この <InlineMath math="g" /> は <InlineMath math="g(x) = Ax" /> と表され、内積を保つので <InlineMath math="A^{\mathsf{T}}A = I" />、すなわち <InlineMath math="A" /> は直交行列である。したがって <InlineMath math="f(x) = Ax + b" />（<InlineMath math="b = f(0)" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な合同変換の例を 1 つ見ておきます。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (行列表示)">
                <p><InlineMath math="f(x, y) = \left(\dfrac{3x - 4y}{5} + 1, \dfrac{4x + 3y}{5} - 2\right)" /> は、</p>
                <BlockMath math="A = \frac{1}{5}\begin{pmatrix} 3 & -4 \\ 4 & 3 \end{pmatrix}, \qquad b = \begin{pmatrix} 1 \\ -2 \end{pmatrix}" />
                <p>により <InlineMath math="f(x) = Ax + b" /> と書ける。<InlineMath math="A^{\mathsf{T}}A = \frac{1}{25}\begin{pmatrix} 25 & 0 \\ 0 & 25 \end{pmatrix} = I" />、<InlineMath math="\det A = (9 + 16)/25 = 1" /> で、<InlineMath math="\cos\theta = 3/5" />、<InlineMath math="\sin\theta = 4/5" /> の回転と平行移動 <InlineMath math="(1, -2)" /> の合成である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平面の合同変換の分類</h2>

            <p className="leading-relaxed">
                Theorem 2.1-1 により、合同変換の線形部分 <InlineMath math="A" /> の行列式は <InlineMath math="\det A = \pm 1" /> です。符号によって合同変換を 2 つに分けます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (向きを保つ合同変換と 4 つの型)">
                <p>合同変換 <InlineMath math="f(x) = Ax + b" /> で <InlineMath math="\det A = 1" /> のものを<b>向きを保つ（orientation-preserving）</b>合同変換、<InlineMath math="\det A = -1" /> のものを向きを逆にする合同変換という。平面 <InlineMath math="\mathbb{R}^2" /> では次の 4 つの型を考える。</p>
                <p>(1) <b>平行移動（translation）</b>：<InlineMath math="f(x) = x + b" />。</p>
                <p>(2) <b>回転（rotation）</b>：1 点（中心）を固定する、向きを保つ合同変換で恒等変換でないもの。</p>
                <p>(3) <b>鏡映（reflection）</b>：直線（軸）上の各点を固定する、向きを逆にする合同変換。</p>
                <p>(4) <b>映進（glide reflection）</b>：鏡映と、その軸に平行な平行移動の合成で、固定点をもたないもの。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (映進)">
                <p><InlineMath math="f(x, y) = (x + 2, -y)" /> は、<InlineMath math="x" /> 軸に関する鏡映と平行移動 <InlineMath math="(2, 0)" /> の合成で、固定点をもたない（<InlineMath math="x = x + 2" /> が解をもたない）。<InlineMath math="f" /> を 2 回合成すると <InlineMath math="(x, y) \mapsto (x + 4, y)" /> となり、平行移動 <InlineMath math="(4, 0)" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>映進 <InlineMath math="f(x,y)=(x+2,-y)" /> による三角形の像。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">
                平面の合同変換はこの 4 つ（と恒等変換）でつきることを示します。証明の鍵は、直交行列 <InlineMath math="A" /> が <InlineMath math="\det A = 1" /> なら回転行列、<InlineMath math="\det A = -1" /> なら鏡映の行列になることです。
            </p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (平面の合同変換の分類)">
                <p>平面の合同変換は、恒等変換、平行移動、回転、鏡映、映進のいずれか 1 つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = Ax + b" /> とする。</p>
                <p><b>(i) <InlineMath math="\det A = 1" /> のとき。</b>2 次の直交行列で行列式が <InlineMath math="1" /> のものは、ある <InlineMath math="\theta" /> で <InlineMath math="A = R_\theta" /> と書ける。<InlineMath math="\theta \equiv 0" /> ならば <InlineMath math="f" /> は平行移動（<InlineMath math="b = 0" /> なら恒等変換）である。<InlineMath math="\theta \not\equiv 0" /> ならば <InlineMath math="I - A" /> は、固有値 <InlineMath math="1" /> をもたないので可逆であり、<InlineMath math="p = (I - A)^{-1}b" /> は <InlineMath math="p = Ap + b = f(p)" /> を満たす。このとき <InlineMath math="f(x) - p = A(x - p)" /> で、<InlineMath math="f" /> は <InlineMath math="p" /> を中心とする角 <InlineMath math="\theta" /> の回転である。</p>
                <p><b>(ii) <InlineMath math="\det A = -1" /> のとき。</b><InlineMath math="A" /> は固有値 <InlineMath math="1, -1" /> をもつ対称な直交行列で、互いに直交する単位固有ベクトル <InlineMath math="u, v" />（<InlineMath math="Au = u" />、<InlineMath math="Av = -v" />）がとれる。<InlineMath math="b = \alpha u + \beta v" /> と書き、<InlineMath math="c = \frac{\beta}{2}v" /> とおく。直線 <InlineMath math="L = c + \mathbb{R}u" /> に関する鏡映は <InlineMath math="r(x) = A(x - c) + c = Ax - Ac + c = Ax + \beta v" /> である。したがって</p>
                <BlockMath math="f(x) = Ax + \alpha u + \beta v = r(x) + \alpha u" />
                <p>で、<InlineMath math="f" /> は <InlineMath math="L" /> に関する鏡映と、<InlineMath math="L" /> に平行な平行移動 <InlineMath math="\alpha u" /> の合成である。<InlineMath math="\alpha = 0" /> なら鏡映、<InlineMath math="\alpha \neq 0" /> なら映進（固定点があれば <InlineMath math="r(x) + \alpha u = x" /> から <InlineMath math="u" /> 方向の成分で <InlineMath math="\alpha = 0" /> となるので固定点はない）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                定理の証明を、具体的な変換の分類で追ってみます。
            </p>

            <ContentBox type="example" title="Example 2.1-4 (回転の分類)">
                <p><InlineMath math="f(x, y) = (-y + 2, x)" /> は <InlineMath math="A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = R_{90°}" />、<InlineMath math="b = (2, 0)" /> で <InlineMath math="\det A = 1" />、<InlineMath math="\theta = 90° \neq 0" /> である。固定点は <InlineMath math="x = -y + 2" />、<InlineMath math="y = x" /> を解いて <InlineMath math="(1, 1)" />。よって <InlineMath math="f" /> は点 <InlineMath math="(1, 1)" /> を中心とする <InlineMath math="90°" /> の回転である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-5 (映進の分類)">
                <p><InlineMath math="f(x, y) = (y + 1, x + 3)" /> は <InlineMath math="A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" />、<InlineMath math="b = (1, 3)" /> で <InlineMath math="\det A = -1" />。固有ベクトルは <InlineMath math="u = (1, 1)/\sqrt{2}" />（固有値 <InlineMath math="1" />）と <InlineMath math="v = (1, -1)/\sqrt{2}" />（固有値 <InlineMath math="-1" />）で、<InlineMath math="b = 2(1, 1) - (1, -1)" /> と分解される。<InlineMath math="c = \frac{1}{2}\cdot(-(1, -1)) = (-1/2, 1/2)" /> を通り <InlineMath math="u" /> に平行な直線は <InlineMath math="y = x + 1" /> で、<InlineMath math="f" /> はこの直線に関する鏡映と平行移動 <InlineMath math="(2, 2)" /> の合成（映進）である。実際、<InlineMath math="(0, 1)" /> は軸上にあり <InlineMath math="f(0, 1) = (2, 3)" /> は軸上の点 <InlineMath math="(0, 1)" /> を <InlineMath math="(2, 2)" /> だけずらした点である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                3 次元以上の合同変換の分類と、次節以降の展開について補足します。
            </p>

            <ContentBox type="remark" title="3 次元の合同変換と鏡映の合成">
                <p>3 次元の合同変換は、回転、鏡映、ねじれ運動（回転軸方向の平行移動を伴う回転）、回映（鏡映と回転の合成）などに分類されます（シャスルの定理）。一般に、<InlineMath math="\mathbb{R}^n" /> の合同変換は高々 <InlineMath math="n + 1" /> 個の鏡映の合成で表されます。平面の場合、回転は 2 つの鏡映の合成、映進は 3 つの鏡映の合成です。次の §2.2 では、合同変換全体のなす群の構造を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>合同変換は、直交行列 <InlineMath math="A" /> とベクトル <InlineMath math="b" /> により <InlineMath math="f(x) = Ax + b" /> と書ける（Theorem 2.1-1）。</li>
                    <li><InlineMath math="\det A = 1" /> は向きを保ち、<InlineMath math="\det A = -1" /> は向きを逆にする。</li>
                    <li>平面の合同変換は、恒等変換、平行移動、回転、鏡映、映進のいずれかである（Theorem 2.1-2）。</li>
                    <li>回転の中心は <InlineMath math="(I - A)^{-1}b" />、映進の軸は固有ベクトルの分解から求まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
