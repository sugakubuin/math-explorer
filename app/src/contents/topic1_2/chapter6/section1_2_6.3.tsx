import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function VariableTransformation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                1変数の定積分における「置換積分」は、複雑な積分を極めて容易にする強力なツールでした。
                重積分においても変数を全く別の座標系（変数）に置き換えることができますが、変数が複数あるため、変換によって<strong>「面積（や体積）の変化率」</strong>が異なることを考慮しなければなりません。
                この変化率を表すのが<strong>ヤコビアン (Jacobian)</strong> です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 変数変換とヤコビアン
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">変数変換とヤコビ行列式（ヤコビアン）</h2>

            <p>
                平面上の変数 <InlineMath math="(x,y)" /> を新しい変数 <InlineMath math="(u,v)" /> で表す（<InlineMath math="x = x(u,v), y = y(u,v)" />）とき、微小な面積要素 <InlineMath math="dx dy" /> に対して、それが新しい世界でどのような面積になるのかを調整する係数が必要です。
            </p>

            <p className="leading-relaxed">1変数の置換積分では、<InlineMath math="dx" /> が <InlineMath math="g'(t) \, dt" /> に置き換わりました。<InlineMath math="g'(t)" /> は、変数の変換によって長さが何倍になるかを表します。2変数では、小さな長方形が、変換によって小さな平行四辺形に近い図形に移ります。その面積の倍率が、次の行列式で表されます。</p>

            <ContentBox type="definition" title="Definition 6.3-1 （ヤコビアン / Jacobian）">
                <p>
                    2変数関数 <InlineMath math="x(u,v), y(u,v)" /> に対して、偏導関数を成分とする次の行列式（ヤコビ行列式）のことを、<InlineMath math="u,v" /> に関する <InlineMath math="x,y" /> の<strong>ヤコビアン</strong>といい、<InlineMath math="J" /> または <InlineMath math="\displaystyle \frac{\partial(x,y)}{\partial(u,v)}" /> と表す。
                </p>
                <BlockMath math="\begin{aligned} J = \frac{\partial(x,y)}{\partial(u,v)} &= \det \begin{pmatrix} x_u & x_v \\ y_u & y_v \end{pmatrix} \\ &= x_u y_v - x_v y_u \end{aligned}" />
                <p>
                    ここで <InlineMath math="x_u = \partial x/\partial u" /> などである。行列式は §5.5 で述べた2行2列の行列式である。<InlineMath math="J" /> を縦線ではさんで <InlineMath math="\left| \begin{matrix} x_u & x_v \\ y_u & y_v \end{matrix} \right|" /> と書くこともある。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 （1次式による変換のヤコビアン）">
                <p>
                    <InlineMath math="x = 2u + v" />、<InlineMath math="y = u - v" /> とすると、<InlineMath math="x_u = 2" />、<InlineMath math="x_v = 1" />、<InlineMath math="y_u = 1" />、<InlineMath math="y_v = -1" /> なので
                </p>
                <BlockMath math="J = 2 \cdot (-1) - 1 \cdot 1 = -3" />
                <p>
                    である。この変換で、<InlineMath math="uv" /> 平面の単位正方形 <InlineMath math="[0, 1]^2" /> は、ベクトル <InlineMath math="(2, 1)" /> と <InlineMath math="(1, -1)" /> が張る平行四辺形に写り、その面積は <InlineMath math="|J| = 3" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">1変数の置換積分では、<InlineMath math="dx" /> が <InlineMath math="g'(t)\,dt" /> に置き換わりました。ヤコビアンは、この <InlineMath math="g'(t)" /> を2変数に広げたものです。例のように、ベクトル <InlineMath math="(p, r)" /> と <InlineMath math="(q, s)" /> が張る平行四辺形の面積は <InlineMath math="|ps - qr|" /> です（高校数学の三角形の面積の公式 <InlineMath math="\frac{1}{2}|ps - qr|" /> の2倍）。滑らかな変換は、狭い範囲では全微分による1次式で近似できるので、各点でこの倍率を使います。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 （二重積分の変数変換公式）">
                <p>
                    <InlineMath math="C^1" /> 級の変換 <InlineMath math="x = x(u,v), y=y(u,v)" /> が、<InlineMath math="uv" /> 平面上の領域 <InlineMath math="E" /> を <InlineMath math="xy" /> 平面上の領域 <InlineMath math="D" /> に写し、<InlineMath math="E" /> の内部で、この変換が1対1で <InlineMath math="J \neq 0" /> であるとする。さらに、<InlineMath math="E" /> の境界の面積は <InlineMath math="0" /> であるとする。<InlineMath math="f" /> が <InlineMath math="D" /> 上で連続ならば、次が成り立つ。
                </p>
                <BlockMath math="\begin{aligned} \iint_D f(x, y) \, dx dy &= \iint_E f(x(u,v), y(u,v)) \\ &\qquad \cdot | J | \, du dv \end{aligned}" />
                <p className="mt-2">
                    面積の倍率なので、掛けるのはヤコビアンの絶対値 <InlineMath math="|J|" /> である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    <InlineMath math="E" /> を小さな長方形 <InlineMath math="[u, u + \Delta u] \times [v, v + \Delta v]" /> に分割する。全微分（Proposition 5.3-2）により、この長方形は、点 <InlineMath math="(x(u,v), y(u,v))" /> から2つのベクトル <InlineMath math="(x_u, y_u)\Delta u" />、<InlineMath math="(x_v, y_v)\Delta v" /> が張る平行四辺形でよく近似される。その面積は <InlineMath math="|x_u y_v - x_v y_u| \Delta u \Delta v = |J| \Delta u \Delta v" /> である。
                </p>
                <p>
                    よって、写った小領域を使った <InlineMath math="D" /> 上のリーマン和 <InlineMath math="\sum f(x, y) \Delta A" /> は、<InlineMath math="E" /> 上のリーマン和 <InlineMath math="\sum f(x(u,v), y(u,v)) |J| \Delta u \Delta v" /> に近く、分割を細かくすると両辺の積分が一致する。近似の誤差が全体として <InlineMath math="0" /> に近づくことの厳密な証明は、微分積分学II で扱う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3変数の場合も同じ形の公式が成り立ちます。そのために、3行3列の行列式を次のように定めます。</p>

            <BlockMath math="\begin{aligned} \det \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix} &= a(ei - fh) - b(di - fg) \\ &\quad + c(dh - eg) \end{aligned}" />

            <p className="leading-relaxed">3つの列ベクトルが張る平行六面体の体積は、この行列式の絶対値になります。行列式の一般的な性質は、線形代数学で学びます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 （三重積分の変数変換公式）">
                <p>
                    三重積分においても全く同様に、3変数の変換 <InlineMath math="x(u,v,w), y(u,v,w), z(u,v,w)" /> に対する3次のヤコビ行列式 <InlineMath math="J" /> を用いて変数変換ができる。
                </p>
                <BlockMath math="J = \frac{\partial(x,y,z)}{\partial(u,v,w)} = \det \begin{pmatrix} x_u & x_v & x_w \\ y_u & y_v & y_w \\ z_u & z_v & z_w \end{pmatrix}" />
                <BlockMath math="\iiint_V f(x,y,z) \, dx dy dz = \iiint_W f(x,y,z) \, |J| \, du dv dw" />
                <p>ここで、変換は <InlineMath math="uvw" /> 空間の領域 <InlineMath math="W" /> を <InlineMath math="V" /> に写す <InlineMath math="C^1" /> 級の変換で、<InlineMath math="W" /> の内部で1対1かつ <InlineMath math="J \neq 0" /> であり、<InlineMath math="W" /> の境界の体積は <InlineMath math="0" /> であるとする。また、<InlineMath math="f" /> は <InlineMath math="V" /> 上で連続とし、右辺の <InlineMath math="f" /> には <InlineMath math="x(u,v,w)" /> などを代入する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    Theorem 6.3-1 と同様に、小さな直方体が、3つのベクトル <InlineMath math="(x_u, y_u, z_u)\Delta u" />、<InlineMath math="(x_v, y_v, z_v)\Delta v" />、<InlineMath math="(x_w, y_w, z_w)\Delta w" /> が張る平行六面体で近似され、その体積が <InlineMath math="|J|\Delta u \Delta v \Delta w" /> であることから従う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">変換を選ぶ基準は2つあります。領域が簡単な形になること、そして被積分関数が簡単になることです。次の例の領域は、直交座標のままでは場合分けが必要ですが、境界の直線の式を新しい変数に選ぶと、長方形になります。</p>

            <ContentBox type="example" title="Example 6.3-2 （平行四辺形領域での変数変換）">
                <p>
                    <InlineMath math="D" /> を4直線 <InlineMath math="x+2y = 0, x+2y = 2, 2x-y = 0, 2x-y = 3" /> で囲まれた平行四辺形の領域とするとき、二重積分 <InlineMath math="\displaystyle \iint_D (x+2y) \, dx dy" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    境界を与える関数の形に合わせて、<InlineMath math="u = x+2y, \,\,\, v = 2x-y" /> とおく。<br />
                    このとき新しい変数 <InlineMath math="u, v" /> が動く領域 <InlineMath math="E" /> は <InlineMath math="0 \le u \le 2, \,\,\, 0 \le v \le 3" /> となり、長方形になる。
                </p>
                <p>
                    ヤコビアン <InlineMath math="J = \frac{\partial(x,y)}{\partial(u,v)}" /> を求めるために、<InlineMath math="x, y" /> を <InlineMath math="u, v" /> について解く：
                </p>
                <BlockMath math="\begin{cases} u = x+2y \\ v = 2x-y \end{cases} \implies \begin{cases} x = \frac{u+2v}{5} \\ y = \frac{2u-v}{5} \end{cases}" />
                <p>偏微分してヤコビアンを計算する：</p>
                <BlockMath math="\begin{aligned} J &= \left| \begin{matrix} x_u & x_v \\ y_u & y_v \end{matrix} \right| = \left| \begin{matrix} \frac{1}{5} & \frac{2}{5} \\ \frac{2}{5} & -\frac{1}{5} \end{matrix} \right| \\ &= \left(\frac{1}{5}\right)\left(-\frac{1}{5}\right) - \left(\frac{2}{5}\right)\left(\frac{2}{5}\right) \\ &= -\frac{1}{25} - \frac{4}{25} = -\frac{1}{5} \end{aligned}" />
                <p>
                    定理の公式にあてはめる（ヤコビアンは<strong>絶対値</strong> <InlineMath math="|J| = \frac{1}{5}" /> を使うことに注意）。
                </p>
                <BlockMath math="\begin{aligned} \iint_D (x+2y) \, dx dy &= \iint_E u \, |J| \, du dv \\ &= \int_0^3 \left( \int_0^2 u \cdot \frac{1}{5} \, du \right) dv \\ &= \frac{1}{5} \cdot 3 \cdot \left[ \frac{u^2}{2} \right]_0^2 \\ &= \frac{1}{5} \cdot 3 \cdot 2 = \frac{6}{5} \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>変数変換 <InlineMath math="u = x + 2y,\ v = 2x - y" /> による対応。<InlineMath math="uv" /> 平面の長方形が、<InlineMath math="xy" /> 平面の平行四辺形 <InlineMath math="D" /> に写り、面積は <InlineMath math="\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|" /> 倍になる。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">変換のヤコビアンは、多くの場合、<InlineMath math="x, y" /> を <InlineMath math="u, v" /> で解いてから計算します。向きを取り違えると、倍率が逆数になるので注意してください。また、公式に入るのは行列式の絶対値です。</p>

            <ContentBox type="remark" title="逆向きの変換のヤコビアン">
                <p>
                    Example 6.3-2 で、<InlineMath math="u = x + 2y" />、<InlineMath math="v = 2x - y" /> を直接偏微分すると
                </p>
                <BlockMath math="\frac{\partial(u,v)}{\partial(x,y)} = 1 \cdot (-1) - 2 \cdot 2 = -5" />
                <p>
                    となり、<InlineMath math="\dfrac{\partial(x,y)}{\partial(u,v)} = -\dfrac{1}{5}" /> の逆数になっています。一般に、互いに逆の変換のヤコビアンは逆数の関係にあります（微分積分学II で扱います）。<InlineMath math="x, y" /> を <InlineMath math="u, v" /> について解くのが面倒なときは、逆向きのヤコビアンを計算して逆数をとることもできます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>重積分の置換積分（変数変換）を行うときは、微小面積や微小体積の変化率を補正する係数が必要となる。このための行列式を<strong>ヤコビアン</strong>と呼ぶ（Definition 6.3-1）。</li>
                    <li>ヤコビアンは、各変数の偏導関数を並べた行列の行列式の値である。</li>
                    <li>積分を変換する際は、必ずヤコビアンの<strong>絶対値</strong> <InlineMath math="|J|" /> を掛ける（Theorem 6.3-1, Theorem 6.3-2）。</li>
                    <li>境界が複雑な領域でも、適切な変数変換で「長方形領域（定数範囲）」に直せば、計算が劇的に楽になる（Example 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
