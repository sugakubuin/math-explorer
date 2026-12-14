import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1, Fig2_1_2 } from '../figures/Figures';

export default function CurvilinearCoordinates() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 1 では勾配・発散・回転を直交座標 <InlineMath math="(x, y, z)" /> で定義しました。しかし円柱や球のような対称性をもつ問題では、直交座標よりも円柱座標や球座標のほうがはるかに扱いやすくなります。本章では、一般の座標系でこれらの演算子がどう表されるかを調べます。本節ではその準備として、曲線座標系と、各点での基底ベクトル・ラメ係数を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線座標系の定義</h2>

            <p>
                曲線座標系とは、3つの数 <InlineMath math="(u_1, u_2, u_3)" /> で空間の点を表す方法のうち、なめらかで局所的に逆が取れるものです。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (曲線座標系)">
                <p><InlineMath math="D \subset \mathbb{R}^3" /> を開集合とする。<InlineMath math="C^1" /> 級写像 <InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" />、<InlineMath math="(u_1, u_2, u_3) \mapsto \mathbf{r}(u_1, u_2, u_3)" /> が単射であり、<InlineMath math="D" /> の各点でヤコビ行列式</p>
                <BlockMath math="\frac{\partial(x, y, z)}{\partial(u_1, u_2, u_3)} = \det\left(\frac{\partial\mathbf{r}}{\partial u_1}, \frac{\partial\mathbf{r}}{\partial u_2}, \frac{\partial\mathbf{r}}{\partial u_3}\right)" />
                <p className="mt-2">が <InlineMath math="0" /> にならないとき、<InlineMath math="(u_1, u_2, u_3)" /> を像 <InlineMath math="U = \mathbf{r}(D)" /> 上の<b>曲線座標系（curvilinear coordinates）</b>という。<InlineMath math="u_1" /> だけを動かし他を固定して得られる曲線を<b>座標曲線（coordinate curve）</b>、<InlineMath math="u_1" /> を固定して得られる曲面 <InlineMath math="u_1 = " /> 一定を<b>座標曲面（coordinate surface）</b>という（<InlineMath math="u_2, u_3" /> についても同様）。平面の場合も2変数で同様に定める。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (平面極座標)">
                <p><InlineMath math="D = \{(r, \theta) \mid r > 0,\ 0 < \theta < 2\pi\}" /> 上で <InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> とする。ヤコビ行列式は</p>
                <BlockMath math="\frac{\partial(x, y)}{\partial(r, \theta)} = \det\begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix} = r\cos^2\theta + r\sin^2\theta = r > 0" />
                <p className="mt-2">である。<InlineMath math="r" /> を動かす座標曲線は原点から出る半直線、<InlineMath math="\theta" /> を動かす座標曲線は原点中心の同心円である。</p>

            </ContentBox>

            <p>
                ヤコビ行列式の条件は、座標系がどこでも使えるわけではないことを示しています。
            </p>

            <ContentBox type="remark" title="座標系の特異点">
                <p>平面極座標のヤコビ行列式 <InlineMath math="r" /> は原点で <InlineMath math="0" /> になります。原点では <InlineMath math="\theta" /> が定まらず、座標系が破綻しています。このような点を座標系の特異点といいます。本章で導く公式は、ラメ係数で割る形をしているため、特異点では使えません。球座標では <InlineMath math="z" /> 軸全体が特異点になります。特異点の上での値が必要なときは、直交座標に戻して計算するか、極限をとって調べます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">3つの座標のうち2つを固定して、残りの1つを動かすと、座標曲線が得られます。直交座標の座標曲線は座標軸に平行な直線ですが、一般の座標系では曲がった線になります。そのため、基準となる方向は点ごとに変わります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">自然基底・ラメ係数・直交曲線座標系</h2>

            <p>
                座標曲線の接ベクトルが、その点での座標系の「軸の向き」を与えます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-2 (自然基底とラメ係数)">
                <p>曲線座標系 <InlineMath math="\mathbf{r}(u_1, u_2, u_3)" /> に対して、ベクトル <InlineMath math="\partial\mathbf{r}/\partial u_i" />（<InlineMath math="i = 1, 2, 3" />）を<b>自然基底（natural basis）</b>という。その大きさ</p>
                <BlockMath math="h_i = \left|\frac{\partial\mathbf{r}}{\partial u_i}\right|" />
                <p className="mt-2">を<b>ラメ係数（スケール因子、計量係数、Lamé coefficient）</b>といい、<InlineMath math="\hat{\mathbf{e}}_i = (1/h_i)\,\partial\mathbf{r}/\partial u_i" /> を<b>単位基底ベクトル（unit basis vector）</b>という。ヤコビ行列式が <InlineMath math="0" /> でないので自然基底は1次独立であり、特に <InlineMath math="h_i > 0" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (平面極座標の自然基底)">
                <p>Example 2.1-1 の平面極座標では</p>
                <BlockMath math="\frac{\partial\mathbf{r}}{\partial r} = (\cos\theta, \sin\theta), \quad \frac{\partial\mathbf{r}}{\partial\theta} = (-r\sin\theta, r\cos\theta)" />
                <p className="mt-2">であり、ラメ係数は <InlineMath math="h_r = 1" />、<InlineMath math="h_\theta = r" /> である。単位基底ベクトルは <InlineMath math="\hat{\mathbf{e}}_r = (\cos\theta, \sin\theta)" />、<InlineMath math="\hat{\mathbf{e}}_\theta = (-\sin\theta, \cos\theta)" /> で、どちらも点の位置によって向きが変わる。</p>

            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>平面極座標。座標曲線は円と半直線であり、基底ベクトル <InlineMath math="\hat{\mathbf{e}}_r=(\cos\theta,\sin\theta)" />、<InlineMath math="\hat{\mathbf{e}}_\theta=(-\sin\theta,\cos\theta)" /> の向きは点によって変わる。</>}>
                <Fig2_1_1 />
            </Figure>

            <p>
                自然基底どうしが直交する座標系では、公式が特に簡単になります。
            </p>

            <ContentBox type="definition" title="Definition 2.1-3 (直交曲線座標系)">
                <p>曲線座標系の自然基底が <InlineMath math="D" /> の各点で互いに直交するとき、すなわち <InlineMath math="i \neq j" /> に対して <InlineMath math="(\partial\mathbf{r}/\partial u_i) \cdot (\partial\mathbf{r}/\partial u_j) = 0" /> であるとき、これを<b>直交曲線座標系（orthogonal curvilinear coordinates）</b>という。このとき <InlineMath math="(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3)" /> は各点で正規直交基底になる。本トピックでは、さらに <InlineMath math="\hat{\mathbf{e}}_1 \times \hat{\mathbf{e}}_2 = \hat{\mathbf{e}}_3" /> が成り立つ（右手系である）ように座標の順序を選ぶ。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (直交系と非直交系)">
                <p>平面極座標では <InlineMath math="(\cos\theta, \sin\theta) \cdot (-r\sin\theta, r\cos\theta) = -r\sin\theta\cos\theta + r\sin\theta\cos\theta = 0" /> なので直交系である。一方、斜交座標 <InlineMath math="x = u + v" />、<InlineMath math="y = v" /> では <InlineMath math="\partial\mathbf{r}/\partial u = (1, 0)" />、<InlineMath math="\partial\mathbf{r}/\partial v = (1, 1)" /> であり、ヤコビ行列式は <InlineMath math="1 \neq 0" /> なので曲線座標系ではあるが、内積は <InlineMath math="1 \neq 0" /> なので直交系ではない。</p>

            </ContentBox>

            <Figure label="Figure 2.1-2" caption={<>直交系と非直交系。平面極座標では <InlineMath math="\partial\mathbf{r}/\partial r" /> と <InlineMath math="\partial\mathbf{r}/\partial \theta" /> が直交し、斜交座標 <InlineMath math="x=u+v,\ y=v" /> では <InlineMath math="(1,0)" /> と <InlineMath math="(1,1)" /> が直交しない。</>}>
                <Fig2_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">自然基底の長さは、一般には <InlineMath math="1" /> ではありません。ラメ係数は、座標の値を少し変えたときに点が実際にどれだけ動くかを表す換算率です。平面極座標の角度では、原点から遠いほどこの換算率が大きくなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">線素と体積要素</h2>

            <p>
                直交曲線座標系では、微小な変位の長さと微小な体積が、ラメ係数だけで表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (線素と体積要素)">
                <p><InlineMath math="(u_1, u_2, u_3)" /> を右手系の直交曲線座標系とする。</p>
                <p className="mt-2">(1) 曲線 <InlineMath math="t \mapsto \mathbf{r}(u_1(t), u_2(t), u_3(t))" />（各 <InlineMath math="u_i(t)" /> は <InlineMath math="C^1" /> 級）の速度の大きさは</p>
                <BlockMath math="\left|\frac{d\mathbf{r}}{dt}\right|^2 = h_1^2\left(\frac{du_1}{dt}\right)^2 + h_2^2\left(\frac{du_2}{dt}\right)^2 + h_3^2\left(\frac{du_3}{dt}\right)^2" />
                <p className="mt-2">をみたす。これを<b>線素（line element）</b>の公式 <InlineMath math="ds^2 = h_1^2\,du_1^2 + h_2^2\,du_2^2 + h_3^2\,du_3^2" /> と書く。</p>
                <p className="mt-2">(2) ヤコビ行列式は <InlineMath math="h_1 h_2 h_3" /> に等しい。したがって <InlineMath math="U" /> 上の積分は、体積要素 <InlineMath math="dV = h_1 h_2 h_3\,du_1\,du_2\,du_3" /> を用いて座標 <InlineMath math="(u_1, u_2, u_3)" /> で計算できる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 連鎖律より</p>
                <BlockMath math="\frac{d\mathbf{r}}{dt} = \sum_{i=1}^3 \frac{\partial\mathbf{r}}{\partial u_i}\frac{du_i}{dt} = \sum_{i=1}^3 h_i\frac{du_i}{dt}\,\hat{\mathbf{e}}_i" />
                <p className="mt-2">である。<InlineMath math="\hat{\mathbf{e}}_i" /> は正規直交なので、大きさの2乗は各成分の2乗の和 <InlineMath math="\displaystyle \sum_i h_i^2 (du_i/dt)^2" /> になる。</p>
                <p className="mt-2">(2) 行列式は各列について線形なので</p>
                <BlockMath math="\det\left(\frac{\partial\mathbf{r}}{\partial u_1}, \frac{\partial\mathbf{r}}{\partial u_2}, \frac{\partial\mathbf{r}}{\partial u_3}\right) = h_1 h_2 h_3 \det(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3)" />
                <p className="mt-2">である。Proposition 1.4-1 より <InlineMath math="\det(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3) = \hat{\mathbf{e}}_1 \cdot (\hat{\mathbf{e}}_2 \times \hat{\mathbf{e}}_3)" /> であり、右手系の正規直交基底では <InlineMath math="\hat{\mathbf{e}}_2 \times \hat{\mathbf{e}}_3 = \hat{\mathbf{e}}_1" /> なのでこれは <InlineMath math="1" /> である。後半は、重積分の変数変換公式（微分積分学）にこのヤコビ行列式を代入したものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                幾何学的には、体積要素は3辺が <InlineMath math="h_1\,du_1" />、<InlineMath math="h_2\,du_2" />、<InlineMath math="h_3\,du_3" /> の微小な直方体の体積です。平面極座標で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.1-4 (平面極座標の線素)">
                <p>平面極座標では <InlineMath math="h_r = 1" />、<InlineMath math="h_\theta = r" /> なので <InlineMath math="ds^2 = dr^2 + r^2\,d\theta^2" /> である。半径 <InlineMath math="R" /> の円周 <InlineMath math="r = R" />、<InlineMath math="\theta = t" />（<InlineMath math="0 \le t \le 2\pi" />）では <InlineMath math="dr/dt = 0" />、<InlineMath math="d\theta/dt = 1" /> なので速さは <InlineMath math="R" /> であり、長さは <InlineMath math="\displaystyle \int_0^{2\pi} R\,dt = 2\pi R" /> となる。また面積要素は <InlineMath math="h_r h_\theta\,dr\,d\theta = r\,dr\,d\theta" /> であり、半径 <InlineMath math="R" /> の円板の面積は <InlineMath math="\displaystyle \int_0^{2\pi}\int_0^R r\,dr\,d\theta = \pi R^2" /> である。</p>

            </ContentBox>

            <p>
                本トピックでは直交曲線座標系だけを扱いますが、一般の座標系への道筋を述べておきます。
            </p>

            <ContentBox type="remark" title="非直交座標と計量テンソル">
                <p>自然基底が直交しない座標系では、線素は <InlineMath math="\displaystyle ds^2 = \sum_{i,j} g_{ij}\,du_i\,du_j" />（<InlineMath math="g_{ij} = (\partial\mathbf{r}/\partial u_i) \cdot (\partial\mathbf{r}/\partial u_j)" />）となり、交差項 <InlineMath math="du_i\,du_j" /> が現れます。この <InlineMath math="g_{ij}" /> を計量テンソルといいます。直交系は <InlineMath math="g_{ij}" /> が対角行列 <InlineMath math="\mathrm{diag}(h_1^2, h_2^2, h_3^2)" /> になる特別な場合です。曲面上の幾何では一般に直交座標がとれないため、計量テンソルを使った理論が必要になります。これは微分幾何で扱います。</p>

            </ContentBox>

            <p className="leading-relaxed">ラメ係数がわかれば、長さと体積はすぐに計算できます。残る課題は、勾配・発散・回転を曲線座標で表すことです。次節からは、円柱座標と球座標で具体的に求めます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲線座標系は、ヤコビ行列式が <InlineMath math="0" /> にならない <InlineMath math="C^1" /> 級の単射 <InlineMath math="\mathbf{r}(u_1, u_2, u_3)" /> で与えられ、ヤコビ行列式が <InlineMath math="0" /> になる点は特異点である。</li>
                    <li>自然基底 <InlineMath math="\partial\mathbf{r}/\partial u_i" /> の大きさがラメ係数 <InlineMath math="h_i" /> であり、自然基底が直交する座標系が直交曲線座標系である。</li>
                    <li>直交曲線座標系では <InlineMath math="\displaystyle ds^2 = \sum_i h_i^2\,du_i^2" />、<InlineMath math="dV = h_1 h_2 h_3\,du_1\,du_2\,du_3" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
