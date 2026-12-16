import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ScalarSurfaceIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.2 で面積要素 <InlineMath math="dS" /> が定まりました。本節では、§3.2 のスカラー場の線積分と同様に、曲面上に分布した量を面積要素で重みづけして積分します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と基本性質</h2>

            <p className="leading-relaxed">密度が場所によって異なる薄い膜の質量を考えます。膜を小さな部分に分け、各部分の密度に面積を掛けて足し合わせれば、全体の質量の近似になります。分割を細かくした極限が面積分です。線積分で弧の長さを使ったところで、面積を使うわけです。</p>

            <p>
                曲面積の定義の被積分関数に、スカラー場の値を掛けます。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (スカラー場の面積分)">
                <p><InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" /> を正則曲面、<InlineMath math="S = \mathbf{r}(D)" />、<InlineMath math="f" /> を <InlineMath math="S" /> を含む集合上の連続なスカラー場とする。</p>
                <BlockMath math="\iint_S f\,dS = \iint_D f(\mathbf{r}(u, v))\,|\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv" />
                <p className="mt-2">を <InlineMath math="f" /> の <InlineMath math="S" /> 上の<b>スカラー場の面積分（surface integral of a scalar field）</b>という。<InlineMath math="f = 1" /> のとき、これは曲面積 <InlineMath math="A(S)" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.3-1 (球面上の <InlineMath math="z^2" /> の面積分)</span>}>
                <p>半径 <InlineMath math="R" /> の球面上で <InlineMath math="f = z^2" /> を積分する。<InlineMath math="z = R\cos\phi" />、<InlineMath math="dS = R^2\sin\phi\,d\phi\,d\theta" /> より</p>
                <BlockMath math="\begin{aligned} \iint_S z^2\,dS &= \int_0^{2\pi}\int_0^\pi R^4\cos^2\phi\sin\phi\,d\phi\,d\theta \\ &= R^4 \cdot \frac{2}{3} \cdot 2\pi = \frac{4\pi R^4}{3} \end{aligned}" />
                <p className="mt-2">である。対称性からも確かめられる。球面は <InlineMath math="x, y, z" /> の入れ替えで変わらないので <InlineMath math="\displaystyle \iint_S x^2\,dS = \iint_S y^2\,dS = \iint_S z^2\,dS" /> であり、3つの和は <InlineMath math="\displaystyle \iint_S R^2\,dS = 4\pi R^4" /> なので、それぞれ <InlineMath math="4\pi R^4/3" /> である。</p>

            </ContentBox>

            <p className="leading-relaxed">定数 <InlineMath math="1" /> を積分すると曲面積になります。また、対称性があると計算が簡単になることがあります。原点中心の球面の上では <InlineMath math="x^2, y^2, z^2" /> の面積分は互いに等しく、その和は定数 <InlineMath math="R^2" /> の面積分なので、パラメータ表示を使わずに値を求めることもできます。</p>

            <p>
                面積分も、パラメータの取り方によらず、大きさを評価できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (面積分の基本性質)">
                <p>(1) Proposition 5.2-1 と同じ仮定のもとで、<InlineMath math="\tilde{\mathbf{r}}" /> と <InlineMath math="\mathbf{r}" /> から定めた <InlineMath math="\displaystyle \iint_S f\,dS" /> は等しい。</p>
                <p className="mt-2">(2) <InlineMath math="|f|" /> の <InlineMath math="S" /> 上の最大値を <InlineMath math="M" /> とすると、</p>
                <BlockMath math="\left|\iint_S f\,dS\right| \le M \cdot A(S)" />
                <p>が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 5.2-1 の証明より <InlineMath math="|\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t| = |\det J|\,|\mathbf{r}_u \times \mathbf{r}_v| \circ \Phi" /> であり、<InlineMath math="f(\tilde{\mathbf{r}}(s, t)) = f(\mathbf{r}(\Phi(s, t)))" /> である。変数変換公式を <InlineMath math="f(\mathbf{r}(u, v))|\mathbf{r}_u \times \mathbf{r}_v|" /> に適用すればよい。</p>
                <p className="mt-2">(2) <InlineMath math="S" /> はコンパクト集合 <InlineMath math="D" /> の連続像なのでコンパクトであり、<InlineMath math="|f|" /> は最大値 <InlineMath math="M" /> をとる。積分の単調性より</p>
                <BlockMath math="\begin{aligned} &\left|\iint_D f(\mathbf{r})\,|\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv\right| \\ &\quad \le \iint_D |f(\mathbf{r})|\,|\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv \\ &\quad \le M\iint_D |\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv = M \cdot A(S) \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                パラメータ不変性を、2通りの計算で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 5.3-2 (上半球面上の <InlineMath math="z" /> の面積分)</span>}>
                <p>半径 <InlineMath math="R" /> の上半球面上で <InlineMath math="f = z" /> を積分する。</p>
                <p className="mt-2">(1) グラフとして表すと、Example 5.2-2 より <InlineMath math="dS = (R/z)\,dx\,dy" /> なので、<InlineMath math="z\,dS = R\,dx\,dy" /> となり、<InlineMath math="\displaystyle \iint_S z\,dS = R \cdot \pi R^2 = \pi R^3" /> である（被積分関数は円板の縁まで有界で連続なので、Example 5.2-2 と同じ極限操作で値が得られる）。</p>
                <p className="mt-2">(2) 球座標では <InlineMath math="\displaystyle \int_0^{2\pi}\int_0^{\pi/2} R\cos\phi \cdot R^2\sin\phi\,d\phi\,d\theta = R^3 \cdot \frac{1}{2} \cdot 2\pi = \pi R^3" /> である。</p>
                <p className="mt-2">両者は一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">面積分の計算は、曲面をパラメータで表し、面積要素を求め、被積分関数に代入して二重積分を実行する、という順に進めます。どの表示を選んでも値は同じなので、計算しやすい表示を選んでください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">質量・重心・慣性モーメント</h2>

            <p>
                §3.2 の針金と同様に、薄い殻の質量や重心を面積分で表します。
            </p>

            <ContentBox type="definition" title="Definition 5.3-2 (曲面の質量と重心)">
                <p>曲面 <InlineMath math="S" /> に沿った薄い殻が、連続な面密度（単位面積あたりの質量）<InlineMath math="\sigma > 0" /> をもつとする。その<b>質量</b>と<b>重心</b>を</p>
                <BlockMath math="M = \iint_S \sigma\,dS, \quad \bar{\mathbf{r}} = \frac{1}{M}\iint_S \sigma\,\mathbf{r}\,dS" />
                <p className="mt-2">と定める。また、軸からの距離を <InlineMath math="d(\mathbf{r})" /> とするとき、<InlineMath math="\displaystyle I = \iint_S \sigma\,d(\mathbf{r})^2\,dS" /> をその軸のまわりの<b>慣性モーメント（moment of inertia）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (半球殻の重心)">
                <p>面密度 <InlineMath math="\sigma" /> が一様な半径 <InlineMath math="R" /> の上半球殻では、<InlineMath math="M = 2\pi R^2\sigma" /> である。対称性から重心の <InlineMath math="x, y" /> 座標は <InlineMath math="0" /> であり、<InlineMath math="z" /> 座標は Example 5.3-2 より</p>
                <BlockMath math="\bar{z} = \frac{\sigma\pi R^3}{2\pi R^2\sigma} = \frac{R}{2}" />
                <p className="mt-2">である。中身の詰まった半球の重心の高さ <InlineMath math="3R/8" /> よりも高い位置にある。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (球殻の慣性モーメント)">
                <p>質量 <InlineMath math="M" />、半径 <InlineMath math="R" /> の一様な球殻の <InlineMath math="z" /> 軸まわりの慣性モーメントを求める。<InlineMath math="\sigma = M/(4\pi R^2)" /> であり、<InlineMath math="d(\mathbf{r})^2 = x^2 + y^2" /> である。Example 5.3-1 より <InlineMath math="\displaystyle \iint_S x^2\,dS = \iint_S y^2\,dS = 4\pi R^4/3" /> なので</p>
                <BlockMath math="I = \sigma \cdot \frac{8\pi R^4}{3} = \frac{M}{4\pi R^2} \cdot \frac{8\pi R^4}{3} = \frac{2}{3}MR^2" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                いくつかの面を組み合わせた曲面についても補足します。
            </p>

            <ContentBox type="remark" title="区分的に滑らかな曲面">
                <p>立方体の表面や円柱の表面（側面と上下の円板）のように、有限個の正則曲面を辺でつないだ曲面を区分的に滑らかな曲面といいます。その上の面積分は、各面の面積分の和として定めます。面どうしの共有部分は曲線であり面積 <InlineMath math="0" /> なので、和をとっても重複は問題になりません。Chapter 6 の閉曲面は、主にこの形のものを扱います。</p>

            </ContentBox>

            <p className="leading-relaxed">次節では、ベクトル場の面積分を扱います。そこでは、曲面の表と裏の区別が値の符号に影響します。</p>
            <p className="leading-relaxed">角のある曲面では、面ごとに積分して足し合わせます。面をどのパラメータで表すかは、面ごとに変えてかまいません。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スカラー場の面積分は <InlineMath math="\displaystyle \iint_S f\,dS = \iint_D f(\mathbf{r})|\mathbf{r}_u \times \mathbf{r}_v|\,du\,dv" /> であり、パラメータの取り方によらない。</li>
                    <li><InlineMath math="\displaystyle |\iint_S f\,dS| \le (\max_S |f|) \cdot A(S)" /> が成り立つ。</li>
                    <li>薄い殻の質量・重心・慣性モーメントは面積分で計算される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
