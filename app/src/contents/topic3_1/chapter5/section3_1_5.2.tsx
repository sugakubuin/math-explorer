import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SurfaceAreaElement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.1 では曲面の法線ベクトルを定義しました。本節では、その大きさが曲面の微小部分の面積を与えることを使って、曲面積を定義し計算します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">面積要素と曲面積</h2>

            <p className="leading-relaxed">曲線の長さは、短い弧を線分で近似して足し合わせたものでした。曲面の面積でも、小さな部分を平らな図形で近似して足し合わせます。このとき使うのは、接平面の上の平行四辺形です。</p>

            <p>
                パラメータ領域の微小な長方形 <InlineMath math="[u, u + du] \times [v, v + dv]" /> は、曲面上ではほぼ <InlineMath math="\mathbf{r}_u\,du" /> と <InlineMath math="\mathbf{r}_v\,dv" /> が張る平行四辺形に写ります。その面積は <InlineMath math="|\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv" /> です。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (面積要素と曲面積)">
                <p>正則曲面 <InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" /> に対して</p>
                <BlockMath math="dS = |\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv" />
                <p className="mt-2">を<b>面積要素（面積素、surface element）</b>といい、</p>
                <BlockMath math="A(S) = \iint_D |\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv" />
                <p className="mt-2">を曲面 <InlineMath math="S" /> の<b>曲面積（surface area）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (球面の面積)">
                <p>半径 <InlineMath math="R" /> の球面では、Example 5.1-1 より <InlineMath math="dS = R^2\sin\phi\,d\phi\,d\theta" /> なので</p>
                <BlockMath math="A = \int_0^{2\pi}\int_0^\pi R^2\sin\phi\,d\phi\,d\theta = R^2 \cdot 2 \cdot 2\pi = 4\pi R^2" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p className="leading-relaxed">面積要素を一度求めれば、あとは二重積分の計算だけです。球面の面積要素に現れる <InlineMath math="\sin\phi" /> は、極に近いほど緯線の円が小さくなることを表しています。</p>

            <p>
                曲面積は、パラメータの取り方によらないことが示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (曲面積のパラメータ不変性)">
                <p><InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" /> を正則曲面、<InlineMath math="\Phi : D' \to D" />、<InlineMath math="(s, t) \mapsto (u, v)" /> を <InlineMath math="C^1" /> 級の全単射で、<InlineMath math="D'" /> の内部でヤコビ行列式 <InlineMath math="\det J = \partial(u, v)/\partial(s, t)" /> が <InlineMath math="0" /> にならないものとする。<InlineMath math="\tilde{\mathbf{r}} = \mathbf{r} \circ \Phi" /> とすると</p>
                <BlockMath math="\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t = (\det J)\,(\mathbf{r}_u \times \mathbf{r}_v)" />
                <p className="mt-2">であり、<InlineMath math="\tilde{\mathbf{r}}" /> と <InlineMath math="\mathbf{r}" /> から定めた曲面積は等しい。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律より <InlineMath math="\tilde{\mathbf{r}}_s = u_s\mathbf{r}_u + v_s\mathbf{r}_v" />、<InlineMath math="\tilde{\mathbf{r}}_t = u_t\mathbf{r}_u + v_t\mathbf{r}_v" /> である。外積の双線形性と <InlineMath math="\mathbf{r}_u \times \mathbf{r}_u = \mathbf{r}_v \times \mathbf{r}_v = \mathbf{0}" />、<InlineMath math="\mathbf{r}_v \times \mathbf{r}_u = -\mathbf{r}_u \times \mathbf{r}_v" /> より</p>
                <BlockMath math="\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t = (u_s v_t - v_s u_t)\,\mathbf{r}_u \times \mathbf{r}_v = (\det J)\,\mathbf{r}_u \times \mathbf{r}_v" />
                <p className="mt-2">である。よって <InlineMath math="|\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t| = |\det J|\,|\mathbf{r}_u \times \mathbf{r}_v| \circ \Phi" /> であり、重積分の変数変換公式（微分積分学）より</p>
                <BlockMath math="\begin{aligned} &\iint_{D'} |\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t|\,ds\,dt \\ &\quad = \iint_{D'} |\mathbf{r}_u \times \mathbf{r}_v|(\Phi(s, t))\,|\det J|\,ds\,dt \\ &\quad = \iint_D |\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実際に2通りのパラメータ表示で計算して確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (上半球面の面積)">
                <p>半径 <InlineMath math="R" /> の上半球面 <InlineMath math="z = \sqrt{R^2 - x^2 - y^2}" /> の面積を2通りに求める。</p>
                <p className="mt-2">(1) グラフとして表すと、Example 5.1-2 (1) より <InlineMath math="|\mathbf{N}|^2 = 1 + f_x^2 + f_y^2 = 1 + (x^2 + y^2)/(R^2 - x^2 - y^2) = R^2/(R^2 - x^2 - y^2)" /> である。<InlineMath math="f" /> は円板の縁で微分可能でないので、半径 <InlineMath math="R - \varepsilon" /> の円板上で積分して <InlineMath math="\varepsilon \to 0" /> とする。極座標で</p>
                <BlockMath math="\begin{aligned} &\int_0^{2\pi}\int_0^{R - \varepsilon} \frac{R}{\sqrt{R^2 - \rho^2}}\,\rho\,d\rho\,d\theta \\ &\quad = 2\pi R\left(R - \sqrt{R^2 - (R - \varepsilon)^2}\right) \to 2\pi R^2 \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) 球座標で表すと、<InlineMath math="\displaystyle \int_0^{2\pi}\int_0^{\pi/2} R^2\sin\phi\,d\phi\,d\theta = 2\pi R^2" /> である。</p>
                <p className="mt-2">両者は一致する。</p>

            </ContentBox>

            <p>
                面積要素は、接ベクトルの内積だけで書き直すこともできます。
            </p>

            <ContentBox type="remark" title="第1基本量による表示">
                <p>ラグランジュの恒等式 <InlineMath math="|\mathbf{a} \times \mathbf{b}|^2 = |\mathbf{a}|^2|\mathbf{b}|^2 - (\mathbf{a} \cdot \mathbf{b})^2" />（微分積分学）より、<InlineMath math="E = \mathbf{r}_u \cdot \mathbf{r}_u" />、<InlineMath math="F = \mathbf{r}_u \cdot \mathbf{r}_v" />、<InlineMath math="G = \mathbf{r}_v \cdot \mathbf{r}_v" /> とおくと <InlineMath math="dS = \sqrt{EG - F^2}\,du\,dv" /> と書けます。<InlineMath math="E, F, G" /> は曲面の第1基本量と呼ばれ、曲面上の長さや面積を決める量です。この見方は §2.1 の計量テンソルの曲面版であり、微分幾何の出発点になります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">曲面積は、接ベクトルが張る平行四辺形の面積を積分したものです。2つの接ベクトルが直交する表示では、長さの積がそのまま面積要素の係数になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフ型曲面と回転面</h2>

            <p>
                よく現れる2種類の曲面について、面積要素の公式をまとめます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (グラフの面積要素)">
                <p><InlineMath math="C^1" /> 級関数 <InlineMath math="f" /> のグラフ <InlineMath math="z = f(x, y)" />（<InlineMath math="(x, y) \in D" />）の面積要素は</p>
                <BlockMath math="dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 5.1-2 (1) より <InlineMath math="\mathbf{r}_x \times \mathbf{r}_y = (-f_x, -f_y, 1)" /> であり、その大きさは <InlineMath math="\sqrt{f_x^2 + f_y^2 + 1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                放物面に適用します。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (放物面の面積)">
                <p>放物面 <InlineMath math="z = x^2 + y^2" />（<InlineMath math="x^2 + y^2 \le 1" />）では <InlineMath math="f_x = 2x" />、<InlineMath math="f_y = 2y" /> なので <InlineMath math="dS = \sqrt{1 + 4(x^2 + y^2)}\,dx\,dy" /> である。極座標で</p>
                <BlockMath math="\begin{aligned} A &= \int_0^{2\pi}\int_0^1 \sqrt{1 + 4\rho^2}\,\rho\,d\rho\,d\theta \\ &= 2\pi\left[\frac{(1 + 4\rho^2)^{3/2}}{12}\right]_0^1 \\ &= \frac{\pi(5\sqrt{5} - 1)}{6} \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                次に、曲線を軸のまわりに回転してできる曲面を考えます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-3 (回転面の面積)">
                <p><InlineMath math="g, k" /> を <InlineMath math="[a, b]" /> 上の <InlineMath math="C^1" /> 級関数で、<InlineMath math="g > 0" /> かつ <InlineMath math="(g', k') \neq (0, 0)" /> とする。<InlineMath math="xz" /> 平面の曲線 <InlineMath math="(g(t), 0, k(t))" /> を <InlineMath math="z" /> 軸のまわりに1回転してできる曲面</p>
                <BlockMath math="\begin{aligned} \mathbf{r}(t, \theta) &= (g(t)\cos\theta, g(t)\sin\theta, k(t)), \\ &(t, \theta) \in [a, b] \times [0, 2\pi] \end{aligned}" />
                <p className="mt-2">の面積は</p>
                <BlockMath math="A = 2\pi\int_a^b g(t)\sqrt{g'(t)^2 + k'(t)^2}\,dt" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{r}_t = (g'\cos\theta, g'\sin\theta, k')" />、<InlineMath math="\mathbf{r}_\theta = (-g\sin\theta, g\cos\theta, 0)" /> なので</p>
                <BlockMath math="\begin{aligned} \mathbf{r}_t \times \mathbf{r}_\theta &= (-gk'\cos\theta,\ -gk'\sin\theta,\ gg'\cos^2\theta + gg'\sin^2\theta) \\ &= (-gk'\cos\theta, -gk'\sin\theta, gg') \end{aligned}" />
                <p className="mt-2">である。その大きさは <InlineMath math="\sqrt{g^2 k'^2 + g^2 g'^2} = g\sqrt{g'^2 + k'^2}" /> であり、<InlineMath math="\theta" /> によらないので、<InlineMath math="\theta" /> について積分すると <InlineMath math="2\pi" /> 倍になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\sqrt{g'^2 + k'^2}\,dt" /> は元の曲線の弧長要素であり、<InlineMath math="g" /> は回転軸からの距離なので、この公式は「面積 = 回転の円周 <InlineMath math="2\pi g" /> × 曲線の長さ」を積分した形です。これはパップス＝ギュルダンの定理の一つの形です。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (トーラスの面積)">
                <p><InlineMath math="0 < a < R" /> とし、<InlineMath math="xz" /> 平面の円 <InlineMath math="(R + a\cos t, 0, a\sin t)" />（<InlineMath math="0 \le t \le 2\pi" />）を <InlineMath math="z" /> 軸のまわりに回転させたトーラスを考える。<InlineMath math="g = R + a\cos t > 0" />、<InlineMath math="\sqrt{g'^2 + k'^2} = \sqrt{a^2\sin^2 t + a^2\cos^2 t} = a" /> なので</p>
                <BlockMath math="A = 2\pi\int_0^{2\pi} (R + a\cos t)\,a\,dt = 2\pi \cdot 2\pi Ra = 4\pi^2 Ra" />
                <p className="mt-2">である。これは、長さ <InlineMath math="2\pi a" /> の円がその中心の描く長さ <InlineMath math="2\pi R" /> の円周に沿って動いた面積に等しい。</p>

            </ContentBox>

            <p className="leading-relaxed">面積要素を求めておけば、次節の面積分でもそのまま使えます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>面積要素は <InlineMath math="dS = |\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv = \sqrt{EG - F^2}\,du\,dv" /> であり、曲面積はパラメータの取り方によらない。</li>
                    <li>グラフ <InlineMath math="z = f(x, y)" /> の面積要素は <InlineMath math="\sqrt{1 + f_x^2 + f_y^2}\,dx\,dy" /> である。</li>
                    <li>曲線 <InlineMath math="(g, 0, k)" /> を <InlineMath math="z" /> 軸のまわりに回転した曲面の面積は <InlineMath math="2\pi\int g\sqrt{g'^2 + k'^2}\,dt" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
