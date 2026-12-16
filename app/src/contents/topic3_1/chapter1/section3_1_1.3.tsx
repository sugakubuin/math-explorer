import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function RotationAndCurl() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.2 の発散は流れの「湧き出し」を測りました。本節では、流れの「渦」を測る回転を導入します。回転は Chapter 7 のストークスの定理の主役であり、§3.4 では保存場の判定にも使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転の定義</h2>

            <p>
                回転は、ナブラとベクトル場の形式的な外積として定義されます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (回転)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{F} = (F_1, F_2, F_3)" /> に対して、ベクトル場</p>
                <BlockMath math="\nabla \times \mathbf{F} = \left(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\ \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\ \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right)" />
                <p className="mt-2">を <InlineMath math="\mathbf{F}" /> の<b>回転（rotation、curl）</b>といい、<InlineMath math="\mathrm{rot}\,\mathbf{F}" />、<InlineMath math="\mathrm{curl}\,\mathbf{F}" /> とも書く。形式的には</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = \begin{vmatrix} \mathbf{e}_1 & \mathbf{e}_2 & \mathbf{e}_3 \\ \partial/\partial x & \partial/\partial y & \partial/\partial z \\ F_1 & F_2 & F_3 \end{vmatrix}" />
                <p className="mt-2">を第1行で展開したものである。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (回転の計算)">
                <p>(1) <InlineMath math="\mathbf{F} = (yz, xz, xy)" /> のとき</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = (x - x,\ y - y,\ z - z) = \mathbf{0}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbf{G} = (-y, x, 0)" /> のとき</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{G} = (0 - 0,\ 0 - 0,\ 1 - (-1)) = (0, 0, 2)" />
                <p className="mt-2">である。<InlineMath math="z" /> 軸のまわりを回る流れの回転は、<InlineMath math="z" /> 軸方向を向く。</p>

            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>回転する流れ <InlineMath math="\mathbf{G}=(-y,x,0)" /> の回転 <InlineMath math="\mathrm{rot}\,G=(0,0,2)" /> は、<InlineMath math="z" /> 軸の正の向きを向く。</>}>
                <Fig1_3_1 />
            </Figure>

            <p>
                平面上の流れでは、回転は1つの成分だけで表されます。
            </p>

            <ContentBox type="remark" title="平面のベクトル場の回転">
                <p><InlineMath math="xy" /> 平面の流れ <InlineMath math="\mathbf{F} = (P(x, y), Q(x, y), 0)" /> では、<InlineMath math="P, Q" /> が <InlineMath math="z" /> によらないので、回転は</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = \left(0, 0, \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)" />
                <p className="mt-2">となります。この <InlineMath math="z" /> 成分 <InlineMath math="\partial Q/\partial x - \partial P/\partial y" /> が、Chapter 4 のグリーンの定理の被積分関数です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">回転は、ベクトル場から別のベクトル場を作る操作です。値の向きは渦の軸の向きを、大きさは渦の強さを表すと読みます。軸のどちら側を向くかは、右ねじの約束に従います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">剛体回転と線形なベクトル場</h2>

            <p>
                回転という名前の由来は、剛体の回転運動にあります。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (剛体回転の速度場)">
                <p>角速度ベクトル <InlineMath math="\boldsymbol{\omega} = (\omega_1, \omega_2, \omega_3)" /> で原点を通る軸のまわりに回る剛体の、点 <InlineMath math="\mathbf{r}" /> での速度は <InlineMath math="\mathbf{v} = \boldsymbol{\omega} \times \mathbf{r}" /> である。成分で書くと</p>
                <BlockMath math="\mathbf{v} = (\omega_2 z - \omega_3 y,\ \omega_3 x - \omega_1 z,\ \omega_1 y - \omega_2 x)" />
                <p className="mt-2">である。回転の第1成分は</p>
                <BlockMath math="\frac{\partial v_3}{\partial y} - \frac{\partial v_2}{\partial z} = \omega_1 - (-\omega_1) = 2\omega_1" />
                <p className="mt-2">であり、他の成分も同様に計算して <InlineMath math="\mathrm{rot}\,\mathbf{v} = 2\boldsymbol{\omega}" /> を得る。速度場の回転は、角速度の2倍である。</p>

            </ContentBox>

            <p>
                剛体回転の速度場は、座標について線形なベクトル場の一例です。線形なベクトル場の回転は、係数行列から読み取れます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (線形なベクトル場の回転)">
                <p><InlineMath math="A = (a_{ij})" /> を <InlineMath math="3 \times 3" /> 実行列とし、<InlineMath math="\mathbf{F}(\mathbf{x}) = A\mathbf{x}" /> とする。このとき</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = (a_{32} - a_{23},\ a_{13} - a_{31},\ a_{21} - a_{12})" />
                <p className="mt-2">であり、特に <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> であることと <InlineMath math="A" /> が対称行列であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{x} = (x_1, x_2, x_3)" /> とすると <InlineMath math="\displaystyle F_i = \sum_j a_{ij} x_j" /> なので、<InlineMath math="\partial F_i/\partial x_j = a_{ij}" /> である。回転の定義より第1成分は <InlineMath math="\partial F_3/\partial x_2 - \partial F_2/\partial x_3 = a_{32} - a_{23}" />、第2成分は <InlineMath math="\partial F_1/\partial x_3 - \partial F_3/\partial x_1 = a_{13} - a_{31}" />、第3成分は <InlineMath math="\partial F_2/\partial x_1 - \partial F_1/\partial x_2 = a_{21} - a_{12}" /> である。</p>
                <p className="mt-2">これらがすべて <InlineMath math="0" /> であることは <InlineMath math="a_{23} = a_{32}" />、<InlineMath math="a_{13} = a_{31}" />、<InlineMath math="a_{12} = a_{21}" /> と同値であり、これは <InlineMath math="A" /> が対称であることにほかならない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                対称な部分は渦を生まず、反対称な部分だけが回転に寄与するということです。
            </p>

            <ContentBox type="example" title="Example 1.3-3 (渦のない線形な場)">
                <p><InlineMath math="\mathbf{F} = (2x + y,\ x + 3z,\ 3y)" /> の係数行列は</p>
                <BlockMath math="A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 0 & 3 \\ 0 & 3 & 0 \end{pmatrix}" />
                <p className="mt-2">であり、対称なので Proposition 1.3-1 より <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> である。実際、<InlineMath math="\phi = x^2 + xy + 3yz" /> とおくと <InlineMath math="\nabla\phi = (2x + y, x + 3z, 3y) = \mathbf{F}" /> となる。回転が <InlineMath math="\mathbf{0}" /> の場が勾配として書けるかどうかは §3.4 の主題である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">係数行列が対称ならば、回転は零ベクトルになります。このとき場は、ある2次式の勾配として表せます。勾配の回転が消えるという次節の Theorem 1.4-1 の内容とも合っています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">循環密度としての回転</h2>

            <p>
                発散が小立方体からの流出量の密度だったように、回転は小さな正方形のまわりの循環の密度です。<InlineMath math="\mathbf{e}_3" /> に垂直な正方形の周を反時計回りに一周するとき、各辺で接線方向の成分を積分して足し合わせたものを循環と呼びます（線積分としての正確な定義は §3.3 で行います）。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (小正方形のまわりの循環)">
                <p><InlineMath math="\mathbf{F} = (F_1, F_2, F_3)" /> を開集合 <InlineMath math="U \subset \mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級ベクトル場、<InlineMath math="\mathbf{p} = (p_1, p_2, p_3) \in U" /> とする。<InlineMath math="h > 0" /> に対して、平面 <InlineMath math="z = p_3" /> 上の正方形 <InlineMath math="S_h = [p_1 - h/2, p_1 + h/2] \times [p_2 - h/2, p_2 + h/2]" /> が <InlineMath math="U" /> に含まれるとし、その周を反時計回りに回る循環を</p>
                <BlockMath math="\begin{aligned} \Gamma(h) &= \int_{p_1 - h/2}^{p_1 + h/2} \left[F_1\left(x, p_2 - \frac{h}{2}, p_3\right) - F_1\left(x, p_2 + \frac{h}{2}, p_3\right)\right] dx \\ &\quad + \int_{p_2 - h/2}^{p_2 + h/2} \left[F_2\left(p_1 + \frac{h}{2}, y, p_3\right) - F_2\left(p_1 - \frac{h}{2}, y, p_3\right)\right] dy \end{aligned}" />
                <p className="mt-2">とする。このとき</p>
                <BlockMath math="\lim_{h \to 0} \frac{\Gamma(h)}{h^2} = (\mathrm{rot}\,\mathbf{F})_3(\mathbf{p}) = \frac{\partial F_2}{\partial x}(\mathbf{p}) - \frac{\partial F_1}{\partial y}(\mathbf{p})" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1の積分の被積分関数は、微分積分学の基本定理より</p>
                <BlockMath math="\begin{aligned} &F_1\left(x, p_2 - \frac{h}{2}, p_3\right) - F_1\left(x, p_2 + \frac{h}{2}, p_3\right) \\ &\quad = -\int_{p_2 - h/2}^{p_2 + h/2} \frac{\partial F_1}{\partial y}(x, y, p_3)\,dy \end{aligned}" />
                <p className="mt-2">である。同様に第2の積分の被積分関数は <InlineMath math="\int \partial F_2/\partial x\,dx" /> に等しい。フビニの定理より</p>
                <BlockMath math="\Gamma(h) = \iint_{S_h} \left(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right)(x, y, p_3)\,dx\,dy" />
                <p className="mt-2">である。被積分関数は連続なので、Proposition 1.2-1 の証明と同じく、<InlineMath math="h \to 0" /> のとき面積 <InlineMath math="h^2" /> で割った値は <InlineMath math="\mathbf{p}" /> での値に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                他の成分についても、<InlineMath math="\mathbf{e}_1" /> や <InlineMath math="\mathbf{e}_2" /> に垂直な正方形を考えれば同じ結果が得られます。つまり回転の各成分は、その方向に垂直な小さな面の上での単位面積あたりの循環です。
            </p>

            <ContentBox type="example" title="Example 1.3-4 (正方形のまわりの循環の計算)">
                <p><InlineMath math="\mathbf{F} = (-y, x, 0)" />、<InlineMath math="\mathbf{p} = \mathbf{0}" /> とする。下の辺 <InlineMath math="y = -h/2" /> では <InlineMath math="F_1 = h/2" />、上の辺 <InlineMath math="y = h/2" /> では <InlineMath math="F_1 = -h/2" /> なので、第1の積分は <InlineMath math="\int (h/2 + h/2)\,dx = h^2" /> である。右の辺 <InlineMath math="x = h/2" /> では <InlineMath math="F_2 = h/2" />、左の辺 <InlineMath math="x = -h/2" /> では <InlineMath math="F_2 = -h/2" /> なので、第2の積分も <InlineMath math="h^2" /> である。よって <InlineMath math="\Gamma(h) = 2h^2" /> であり、<InlineMath math="\Gamma(h)/h^2 = 2" /> は Example 1.3-1 の <InlineMath math="(\mathrm{rot}\,\mathbf{G})_3 = 2" /> と一致する。</p>

            </ContentBox>

            <p>
                回転は「流れが渦を巻いて見えるか」とは別の量であることに注意が必要です。
            </p>

            <ContentBox type="remark" title="回転と流線の形">
                <p>ずり流れ <InlineMath math="\mathbf{F} = (y, 0, 0)" /> の流線は <InlineMath math="x" /> 軸に平行な直線ですが、<InlineMath math="\mathrm{rot}\,\mathbf{F} = (0, 0, -1)" /> です。流れに置いた小さな水車は、上下で流速が違うために回ります。逆に、原点以外で定義された <InlineMath math="\mathbf{G} = (-y, x, 0)/(x^2 + y^2)" /> の流線は円ですが、計算すると <InlineMath math="\mathrm{rot}\,\mathbf{G} = \mathbf{0}" /> です。回転は小さな水車を回そうとする局所的な作用を測る量であり、流線の大域的な形とは区別して考えます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「回転（rot/curl）」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「ベクトル演算の公式」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>回転は <InlineMath math="\mathrm{rot}\,\mathbf{F} = \nabla \times \mathbf{F}" /> で定義されるベクトル場であり、平面の流れでは <InlineMath math="z" /> 成分 <InlineMath math="\partial Q/\partial x - \partial P/\partial y" /> だけをもつ。</li>
                    <li>剛体回転の速度場 <InlineMath math="\boldsymbol{\omega} \times \mathbf{r}" /> の回転は <InlineMath math="2\boldsymbol{\omega}" /> である。</li>
                    <li>線形な場 <InlineMath math="A\mathbf{x}" /> の回転は <InlineMath math="A" /> の反対称部分で決まり、<InlineMath math="A" /> が対称なら回転は <InlineMath math="\mathbf{0}" /> である。</li>
                    <li>回転の各成分は、それに垂直な小正方形のまわりの単位面積あたりの循環の極限である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
