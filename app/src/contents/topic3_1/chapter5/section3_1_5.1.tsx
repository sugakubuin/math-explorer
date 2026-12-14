import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1, Fig5_1_2 } from '../figures/Figures';

export default function ParametricSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 3 では曲線に沿った積分を扱いました。本章では、それを曲面に沿った積分、すなわち面積分へと広げます。面積分は Chapter 6 のガウスの発散定理と Chapter 7 のストークスの定理の一方の辺に現れます。本節では、その準備として曲面のパラメータ表示と法線ベクトルを確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ曲面</h2>

            <p className="leading-relaxed">曲面の上の点は、2つの数を指定すれば定まります。地球の表面の地点を緯度と経度で表すのが身近な例です。平面の領域を、空間の中で曲げて置いたものが曲面だと考えてください。</p>

            <p>
                曲線を1つのパラメータで表したように、曲面を2つのパラメータで表します。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (パラメータ曲面)">
                <p><InlineMath math="D \subset \mathbb{R}^2" /> を有界閉領域（境界が有限個の区分的に滑らかな単純閉曲線からなる有界閉集合）とし、<InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" />、<InlineMath math="(u, v) \mapsto \mathbf{r}(u, v)" /> を、<InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級写像とする。<InlineMath math="\mathbf{r}" /> を<b>パラメータ曲面（parametrized surface）</b>といい、その像を <InlineMath math="S = \mathbf{r}(D)" /> と書く。偏導関数を <InlineMath math="\mathbf{r}_u = \partial\mathbf{r}/\partial u" />、<InlineMath math="\mathbf{r}_v = \partial\mathbf{r}/\partial v" /> と書く。<InlineMath math="\mathbf{r}" /> が <InlineMath math="D" /> の内部で単射であり、そこで</p>
                <BlockMath math="\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}" />
                <p className="mt-2">をみたすとき、<InlineMath math="\mathbf{r}" /> を<b>正則曲面（regular surface）</b>という。<InlineMath math="D" /> の境界上では、単射性や <InlineMath math="\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}" /> が成り立たなくてもよいとする。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (球面)">
                <p>半径 <InlineMath math="R" /> の球面を、球座標を用いて</p>
                <BlockMath math="\begin{aligned} \mathbf{r}(\phi, \theta) &= (R\sin\phi\cos\theta, R\sin\phi\sin\theta, R\cos\phi), \\ &(\phi, \theta) \in [0, \pi] \times [0, 2\pi] \end{aligned}" />
                <p className="mt-2">と表す。<InlineMath math="\mathbf{r}_\phi = R\hat{\mathbf{e}}_\phi" />、<InlineMath math="\mathbf{r}_\theta = R\sin\phi\,\hat{\mathbf{e}}_\theta" />（Proposition 2.3-1）なので、右手系の関係 <InlineMath math="\hat{\mathbf{e}}_\phi \times \hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_r" /> より</p>
                <BlockMath math="\begin{aligned} \mathbf{r}_\phi \times \mathbf{r}_\theta &= R^2\sin\phi\,\hat{\mathbf{e}}_r, \\ |\mathbf{r}_\phi \times \mathbf{r}_\theta| &= R^2\sin\phi \end{aligned}" />
                <p className="mt-2">である。これは <InlineMath math="0 < \phi < \pi" /> で <InlineMath math="0" /> にならない。<InlineMath math="\phi = 0, \pi" />（北極と南極）では <InlineMath math="0" /> になり、<InlineMath math="\theta = 0" /> と <InlineMath math="\theta = 2\pi" /> は同じ点を表すが、いずれも <InlineMath math="D" /> の境界上なので、<InlineMath math="\mathbf{r}" /> は正則曲面である。</p>

            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>球面のパラメータ表示。経線（<InlineMath math="\theta" /> 一定）と緯線（<InlineMath math="\phi" /> 一定）が座標曲線であり、<InlineMath math="\mathbf{r}_\phi" />、<InlineMath math="\mathbf{r}_\theta" /> と外向きの法線 <InlineMath math="\mathbf{N}" /> が得られる。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">一般のグラフや柱面、錐面も調べます。</p>

            <ContentBox type="example" title="Example 5.1-2 (グラフ・円柱面・円錐面)">
                <p>(1) <InlineMath math="C^1" /> 級関数 <InlineMath math="f" /> のグラフ <InlineMath math="\mathbf{r}(x, y) = (x, y, f(x, y))" /> では、<InlineMath math="\mathbf{r}_x = (1, 0, f_x)" />、<InlineMath math="\mathbf{r}_y = (0, 1, f_y)" /> なので</p>
                <BlockMath math="\mathbf{r}_x \times \mathbf{r}_y = (-f_x, -f_y, 1)" />
                <p className="mt-2">であり、第3成分が <InlineMath math="1" /> なので常に正則である。</p>
                <p className="mt-2">(2) 円柱面 <InlineMath math="\mathbf{r}(\theta, z) = (R\cos\theta, R\sin\theta, z)" /> では <InlineMath math="\mathbf{r}_\theta \times \mathbf{r}_z = (R\cos\theta, R\sin\theta, 0)" /> であり、大きさは <InlineMath math="R \neq 0" /> である。</p>
                <p className="mt-2">(3) 円錐面 <InlineMath math="\mathbf{r}(r, \theta) = (r\cos\theta, r\sin\theta, r)" />（<InlineMath math="0 \le r \le 1" />）では、<InlineMath math="\mathbf{r}_r = (\cos\theta, \sin\theta, 1)" />、<InlineMath math="\mathbf{r}_\theta = (-r\sin\theta, r\cos\theta, 0)" /> より <InlineMath math="\mathbf{r}_r \times \mathbf{r}_\theta = (-r\cos\theta, -r\sin\theta, r)" /> であり、大きさ <InlineMath math="\sqrt{2}\,r" /> は頂点 <InlineMath math="r = 0" /> だけで <InlineMath math="0" /> になる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">どの例でも、法線の向きは2つの接ベクトルの外積で計算します。外積が零ベクトルになる点では、接平面を定められません。球座標で表した球面の両極では、図形としては滑らかでも、表示の仕方のために外積が消えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">接平面と法線ベクトル</h2>

            <p>
                <InlineMath math="\mathbf{r}_u" /> と <InlineMath math="\mathbf{r}_v" /> は、それぞれ <InlineMath math="v" /> と <InlineMath math="u" /> を固定した曲線の接ベクトルです。この2つが曲面の接平面を張ります。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (接平面と法線ベクトル)">
                <p>正則曲面 <InlineMath math="\mathbf{r}" /> と <InlineMath math="D" /> の内部の点 <InlineMath math="(u_0, v_0)" /> について、<InlineMath math="\mathbf{r}_u" />、<InlineMath math="\mathbf{r}_v" /> を<b>接ベクトル（tangent vector）</b>という。</p>
                <BlockMath math="\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v" />
                <p className="mt-2">を<b>法線ベクトル（normal vector）</b>、<InlineMath math="\mathbf{n} = \mathbf{N}/|\mathbf{N}|" /> を<b>単位法線ベクトル（unit normal vector）</b>という。点 <InlineMath math="\mathbf{p} = \mathbf{r}(u_0, v_0)" /> を通り <InlineMath math="\mathbf{N}" /> に垂直な平面 <InlineMath math="\{\mathbf{x} \mid \mathbf{N} \cdot (\mathbf{x} - \mathbf{p}) = 0\}" /> を、<InlineMath math="\mathbf{p}" /> における<b>接平面（tangent plane）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (放物面の接平面)">
                <p>放物面 <InlineMath math="z = x^2 + y^2" /> をグラフとして表すと、Example 5.1-2 (1) より <InlineMath math="\mathbf{N} = (-2x, -2y, 1)" /> である。点 <InlineMath math="(1, 1, 2)" /> では <InlineMath math="\mathbf{N} = (-2, -2, 1)" /> であり、接平面は</p>
                <BlockMath math="-2(x - 1) - 2(y - 1) + (z - 2) = 0" />
                <p className="mt-2">であり、整理すると <InlineMath math="z = 2x + 2y - 2" /> である。</p>

            </ContentBox>

            <Figure label="Figure 5.1-2" caption={<>放物面 <InlineMath math="z=x^2+y^2" /> の点 <InlineMath math="(1,1,2)" /> での接平面 <InlineMath math="z=2x+2y-2" /> と、法線ベクトル <InlineMath math="(-2,-2,1)" />。</>}>
                <Fig5_1_2 />
            </Figure>

            <p>
                曲面が等値面の一部であるとき、法線ベクトルは勾配から求められます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (等値面の法線ベクトル)">
                <p><InlineMath math="g" /> を開集合上の <InlineMath math="C^1" /> 級関数、<InlineMath math="\mathbf{r}" /> を正則曲面とし、すべての <InlineMath math="(u, v) \in D" /> で <InlineMath math="g(\mathbf{r}(u, v)) = c" /> であるとする。<InlineMath math="D" /> の内部の点で <InlineMath math="\nabla g \neq \mathbf{0}" /> ならば、その点で <InlineMath math="\mathbf{N}" /> は <InlineMath math="\nabla g" /> に平行である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(\mathbf{r}(u, v)) = c" /> を <InlineMath math="u" />、<InlineMath math="v" /> で偏微分すると、連鎖律より</p>
                <BlockMath math="\nabla g \cdot \mathbf{r}_u = 0, \quad \nabla g \cdot \mathbf{r}_v = 0" />
                <p className="mt-2">である（Theorem 1.1-2 と同じ議論）。<InlineMath math="\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}" /> なので <InlineMath math="\mathbf{r}_u" />、<InlineMath math="\mathbf{r}_v" /> は1次独立であり、両方に直交するベクトル全体は <InlineMath math="\mathbf{N}" /> の張る1次元部分空間である。<InlineMath math="\nabla g" /> はこの部分空間に属するので、<InlineMath math="\mathbf{N}" /> に平行である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                球面で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-4 (球面の法線と勾配)">
                <p>球面は <InlineMath math="g(x, y, z) = x^2 + y^2 + z^2" /> の等値面 <InlineMath math="g = R^2" /> であり、<InlineMath math="\nabla g = 2\mathbf{r}" /> である。一方、Example 5.1-1 より <InlineMath math="\mathbf{N} = R^2\sin\phi\,\hat{\mathbf{e}}_r = R\sin\phi\,\mathbf{r}" /> である。どちらも位置ベクトル <InlineMath math="\mathbf{r}" /> の定数倍なので、互いに平行である。</p>

            </ContentBox>

            <p className="leading-relaxed">等値面として与えられた曲面では、パラメータ表示をしなくても法線の方向がわかります。接平面の方程式を求めるだけならば、勾配を使うほうが簡単なことが多いです。</p>

            <p>
                法線ベクトルの向きは、パラメータの順序に依存します。
            </p>

            <ContentBox type="remark" title="パラメータの順序と法線の向き">
                <p>外積は反交換的なので、<InlineMath math="\mathbf{r}_v \times \mathbf{r}_u = -\mathbf{r}_u \times \mathbf{r}_v" /> です。したがって、パラメータ <InlineMath math="(u, v)" /> の順序を入れ替えると法線ベクトルの向きが反転します。例えば球面を <InlineMath math="(\theta, \phi)" /> の順で表すと、法線は内向きになります。この向きの選択は §5.4 の流束の符号を決める重要な要素です。</p>

            </ContentBox>

            <p className="leading-relaxed">法線ベクトルの長さは、次節で曲面の面積を測るときに使います。向きは、§5.4 でベクトル場の面積分を定めるときに使います。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パラメータ曲面は有界閉領域 <InlineMath math="D" /> 上の <InlineMath math="C^1" /> 級写像 <InlineMath math="\mathbf{r}(u, v)" /> であり、<InlineMath math="D" /> の内部で単射かつ <InlineMath math="\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}" /> のとき正則である。</li>
                    <li>法線ベクトルは <InlineMath math="\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v" /> であり、グラフ <InlineMath math="z = f(x, y)" /> では <InlineMath math="(-f_x, -f_y, 1)" /> である。</li>
                    <li>等値面上の正則曲面の法線ベクトルは勾配に平行である。</li>
                    <li>パラメータの順序を入れ替えると法線の向きが反転する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
