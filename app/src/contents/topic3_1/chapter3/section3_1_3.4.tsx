import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConservativeFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.3 では、線積分が一般には経路に依存することを見ました。本節では、経路によらない場、すなわち保存場を調べます。保存場はポテンシャルの勾配として特徴づけられ、その判定には回転と、場が定義された領域の形が関わります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">経路独立性とポテンシャル</h2>

            <p>
                まず用語を定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (保存場とポテンシャル)">
                <p>開集合 <InlineMath math="U \subset \mathbb{R}^n" /> の任意の2点が <InlineMath math="U" /> 内の区分的に滑らかな曲線で結べるとき、<InlineMath math="U" /> を<b>領域（domain）</b>という。<InlineMath math="U" /> 上の連続なベクトル場 <InlineMath math="\mathbf{F}" /> に対して</p>
                <p className="mt-2">(1) <InlineMath math="C^1" /> 級関数 <InlineMath math="\phi : U \to \mathbb{R}" /> で <InlineMath math="\nabla\phi = \mathbf{F}" /> をみたすものを <InlineMath math="\mathbf{F}" /> の<b>ポテンシャル（スカラーポテンシャル、potential）</b>という。ポテンシャルをもつベクトル場を<b>保存場（保存力場、conservative field）</b>という。</p>
                <p className="mt-2">(2) <InlineMath math="U" /> 内の曲線に沿った線積分 <InlineMath math="\displaystyle \int_C \mathbf{F} \cdot d\mathbf{r}" /> が、<InlineMath math="C" /> の始点と終点だけで決まるとき、<InlineMath math="\mathbf{F}" /> の線積分は<b>経路独立（path independent）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (ポテンシャルの求め方)">
                <p><InlineMath math="\mathbf{F} = (2xy + z^2, x^2, 2xz)" /> のポテンシャルを求める。<InlineMath math="\partial\phi/\partial x = 2xy + z^2" /> を <InlineMath math="x" /> で積分すると、<InlineMath math="\phi = x^2 y + xz^2 + g(y, z)" /> の形である。<InlineMath math="\partial\phi/\partial y = x^2 + \partial g/\partial y" /> が <InlineMath math="x^2" /> に等しいので <InlineMath math="\partial g/\partial y = 0" /> であり、<InlineMath math="\partial\phi/\partial z = 2xz + \partial g/\partial z" /> が <InlineMath math="2xz" /> に等しいので <InlineMath math="\partial g/\partial z = 0" /> である。よって <InlineMath math="g" /> は定数で、<InlineMath math="\phi = x^2 y + xz^2" /> がポテンシャルである。</p>

            </ContentBox>

            <p>
                ポテンシャルがあれば、線積分は端点での値の差になります。1変数の微分積分学の基本定理の多変数版です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (線積分の基本定理)">
                <p><InlineMath math="\phi" /> を開集合 <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級関数、<InlineMath math="C" /> を <InlineMath math="U" /> 内の区分的に滑らかな曲線で、始点を <InlineMath math="\mathbf{a}" />、終点を <InlineMath math="\mathbf{b}" /> とする。このとき</p>
                <BlockMath math="\int_C \nabla\phi \cdot d\mathbf{r} = \phi(\mathbf{b}) - \phi(\mathbf{a})" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\mathbf{r} : [a, b] \to U" /> が <InlineMath math="C^1" /> 級の場合を考える。連鎖律より <InlineMath math="(d/dt)\,\phi(\mathbf{r}(t)) = \nabla\phi(\mathbf{r}(t)) \cdot \mathbf{r}'(t)" /> であり、これは連続なので、微分積分学の基本定理より</p>
                <BlockMath math="\int_a^b \nabla\phi(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\,dt = \phi(\mathbf{r}(b)) - \phi(\mathbf{r}(a))" />
                <p className="mt-2">である。区分的に滑らかな場合は、各区間 <InlineMath math="[t_{k-1}, t_k]" /> でこれを適用して加えると、途中の値 <InlineMath math="\phi(\mathbf{r}(t_k))" /> が打ち消し合い、<InlineMath math="\phi(\mathbf{r}(b)) - \phi(\mathbf{r}(a))" /> が残る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ポテンシャルが求まっていれば、曲線をパラメータ表示する必要がありません。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (基本定理による計算)">
                <p>Example 3.4-1 の場 <InlineMath math="\mathbf{F} = \nabla(x^2 y + xz^2)" /> を、<InlineMath math="(0, 0, 0)" /> から <InlineMath math="(1, 2, 3)" /> まで任意の曲線に沿って積分すると</p>
                <BlockMath math="\phi(1, 2, 3) - \phi(0, 0, 0) = 1 \cdot 2 + 1 \cdot 9 - 0 = 11" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                保存場の線積分は経路独立です。逆に、経路独立な場は保存場であることが示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (経路独立性の同値条件)">
                <p><InlineMath math="U" /> を領域、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の連続なベクトル場とする。次の3条件は同値である。</p>
                <p className="mt-2">(a) <InlineMath math="\mathbf{F}" /> の線積分は経路独立である。</p>
                <p className="mt-2">(b) <InlineMath math="U" /> 内の任意の区分的に滑らかな閉曲線 <InlineMath math="C" /> について <InlineMath math="\displaystyle \oint_C \mathbf{F} \cdot d\mathbf{r} = 0" /> である。</p>
                <p className="mt-2">(c) <InlineMath math="\mathbf{F}" /> は保存場である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(c) ならば (a)：Theorem 3.4-1 より従う。</p>
                <p className="mt-2">(a) ならば (b)：閉曲線 <InlineMath math="\mathbf{r} : [a, b] \to U" /> を中点 <InlineMath math="m" /> で分け、<InlineMath math="[a, m]" /> の部分を <InlineMath math="C_1" />、<InlineMath math="[m, b]" /> の部分を <InlineMath math="C_2" /> とする。<InlineMath math="C_1" /> と <InlineMath math="-C_2" /> はどちらも <InlineMath math="\mathbf{r}(a)" /> から <InlineMath math="\mathbf{r}(m)" /> への曲線なので、(a) より線積分が等しい。よって <InlineMath math="\displaystyle \oint_C = \int_{C_1} + \int_{C_2} = \int_{C_1} - \int_{-C_2} = 0" /> である。</p>
                <p className="mt-2">(b) ならば (a)：<InlineMath math="C_1" />、<InlineMath math="C_2" /> を同じ始点と終点をもつ曲線とする。<InlineMath math="C_1" /> に続けて <InlineMath math="-C_2" /> をたどる閉曲線に (b) を適用すると、<InlineMath math="\displaystyle \int_{C_1} - \int_{C_2} = 0" /> である。</p>
                <p className="mt-2">(a) ならば (c)：点 <InlineMath math="\mathbf{x}_0 \in U" /> を固定する。<InlineMath math="\mathbf{x} \in U" /> に対して、<InlineMath math="\mathbf{x}_0" /> から <InlineMath math="\mathbf{x}" /> への <InlineMath math="U" /> 内の曲線 <InlineMath math="C_{\mathbf{x}}" /> をとり、<InlineMath math="\displaystyle \phi(\mathbf{x}) = \int_{C_{\mathbf{x}}} \mathbf{F} \cdot d\mathbf{r}" /> と定める。<InlineMath math="U" /> は領域なので <InlineMath math="C_{\mathbf{x}}" /> は存在し、(a) より <InlineMath math="\phi(\mathbf{x})" /> は <InlineMath math="C_{\mathbf{x}}" /> の選び方によらない。<InlineMath math="U" /> は開集合なので、ある <InlineMath math="\delta > 0" /> について <InlineMath math="\mathbf{x}" /> の <InlineMath math="\delta" /> 近傍は <InlineMath math="U" /> に含まれる。<InlineMath math="0 < |h| < \delta" /> のとき、<InlineMath math="C_{\mathbf{x}}" /> に線分 <InlineMath math="\tau \mapsto \mathbf{x} + \tau h\mathbf{e}_1" />（<InlineMath math="0 \le \tau \le 1" />）をつないだ曲線を使うと</p>
                <BlockMath math="\begin{aligned} \phi(\mathbf{x} + h\mathbf{e}_1) - \phi(\mathbf{x}) &= \int_0^1 F_1(\mathbf{x} + \tau h\mathbf{e}_1)\,h\,d\tau \\ &= \int_0^h F_1(\mathbf{x} + \sigma\mathbf{e}_1)\,d\sigma \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="F_1" /> は連続なので、<InlineMath math="h" /> で割って <InlineMath math="h \to 0" /> とすると <InlineMath math="\partial\phi/\partial x_1(\mathbf{x}) = F_1(\mathbf{x})" /> を得る。他の成分も同様であり、偏導関数 <InlineMath math="F_i" /> は連続なので <InlineMath math="\phi" /> は <InlineMath math="C^1" /> 級で <InlineMath math="\nabla\phi = \mathbf{F}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                物理で最も重要な保存場の例を挙げます。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (万有引力のポテンシャル)">
                <p>万有引力 <InlineMath math="\mathbf{F} = -GMm\,\mathbf{r}/r^3" /> は <InlineMath math="\mathbb{R}^3 \setminus \{\mathbf{0}\}" /> 上の場である。Example 2.3-3 より <InlineMath math="\nabla(1/r) = -\mathbf{r}/r^3" /> なので、<InlineMath math="\mathbf{F} = \nabla(GMm/r)" /> であり、保存場である。物理の約束 <InlineMath math="\mathbf{F} = -\nabla U" /> に合わせると、位置エネルギーは <InlineMath math="U = -GMm/r" /> である。Theorem 3.4-1 より、距離 <InlineMath math="r_1" /> の点から距離 <InlineMath math="r_2" /> の点へ動くときに万有引力がする仕事は、経路によらず <InlineMath math="GMm(1/r_2 - 1/r_1)" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転による判定と領域の形</h2>

            <p>
                Theorem 3.4-2 の条件は、すべての曲線を調べる必要があるので確かめにくいものです。そこで、微分で判定できる条件を考えます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (保存場の必要条件)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合とし、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級の保存場とする。このとき <InlineMath math="U" /> 上で <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ポテンシャル <InlineMath math="\phi" /> について <InlineMath math="\nabla\phi = \mathbf{F}" /> であり、<InlineMath math="\mathbf{F}" /> は <InlineMath math="C^1" /> 級なので <InlineMath math="\phi" /> の偏導関数は <InlineMath math="C^1" /> 級、すなわち <InlineMath math="\phi" /> は <InlineMath math="C^2" /> 級である。Theorem 1.4-1 (1) より <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathrm{rot}(\nabla\phi) = \mathbf{0}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                対偶をとると、回転が <InlineMath math="\mathbf{0}" /> でない場は保存場ではありません。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (保存場でない場の判定)">
                <p><InlineMath math="\mathbf{F} = (y, -x, 0)" /> の回転は</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = (0 - 0,\ 0 - 0,\ -1 - 1) = (0, 0, -2) \neq \mathbf{0}" />
                <p className="mt-2">なので、<InlineMath math="\mathbf{F}" /> は保存場ではない。実際、単位円を反時計回りに一周する循環は、Example 3.3-1 の計算を一周分行って <InlineMath math="-2\pi \neq 0" /> である。</p>

            </ContentBox>

            <p>
                逆に、回転が <InlineMath math="\mathbf{0}" /> なら保存場かという問題は、領域の形に依存します。まず、領域が「星形」である場合には肯定的に答えられます。開集合 <InlineMath math="U \subset \mathbb{R}^3" /> が、すべての <InlineMath math="\mathbf{x} \in U" /> と <InlineMath math="0 \le t \le 1" /> について <InlineMath math="t\mathbf{x} \in U" /> をみたすとき、<InlineMath math="U" /> は原点に関して<b>星形（star-shaped）</b>であるといいます。凸集合や <InlineMath math="\mathbb{R}^3" /> 全体は、その中の点を原点に選べば星形です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-3 (ポアンカレの補題（星形領域の場合）)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を原点に関して星形な開集合とし、<InlineMath math="\mathbf{F}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場で <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> をみたすものとする。このとき</p>
                <BlockMath math="\phi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x}) \cdot \mathbf{x}\,dt" />
                <p className="mt-2">は <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級関数で、<InlineMath math="\nabla\phi = \mathbf{F}" /> をみたす。したがって <InlineMath math="\mathbf{F}" /> は保存場である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>被積分関数 <InlineMath math="\displaystyle g(t, \mathbf{x}) = \sum_j F_j(t\mathbf{x})\,x_j" /> と、その <InlineMath math="x_i" /> による偏導関数は <InlineMath math="[0, 1] \times U" /> 上で連続である。よって積分記号下の微分（実解析）ができ、連鎖律より</p>
                <BlockMath math="\frac{\partial\phi}{\partial x_i} = \int_0^1 \left(F_i(t\mathbf{x}) + \sum_{j=1}^3 t\,\frac{\partial F_j}{\partial x_i}(t\mathbf{x})\,x_j\right)dt" />
                <p className="mt-2">である。<InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> は、すべての <InlineMath math="i, j" /> について <InlineMath math="\partial F_j/\partial x_i = \partial F_i/\partial x_j" /> であることと同値である。これを代入すると、被積分関数は</p>
                <BlockMath math="F_i(t\mathbf{x}) + t\sum_{j=1}^3 x_j\,\frac{\partial F_i}{\partial x_j}(t\mathbf{x}) = \frac{d}{dt}\Big(t\,F_i(t\mathbf{x})\Big)" />
                <p className="mt-2">となる。右辺の等号は積の微分と連鎖律による。したがって <InlineMath math="\partial\phi/\partial x_i = [t\,F_i(t\mathbf{x})]_{t=0}^{t=1} = F_i(\mathbf{x})" /> である。<InlineMath math="F_i" /> は連続なので <InlineMath math="\phi" /> は <InlineMath math="C^1" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                点 <InlineMath math="\mathbf{p}" /> に関して星形な領域では、<InlineMath math="\mathbf{x}" /> を <InlineMath math="\mathbf{x} - \mathbf{p}" /> に置き換えた <InlineMath math="\displaystyle \phi(\mathbf{x}) = \int_0^1 \mathbf{F}(\mathbf{p} + t(\mathbf{x} - \mathbf{p})) \cdot (\mathbf{x} - \mathbf{p})\,dt" /> が同じ役割を果たします。この公式は、原点から <InlineMath math="\mathbf{x}" /> への線分に沿った線積分そのものです。
            </p>

            <ContentBox type="example" title="Example 3.4-5 (公式によるポテンシャルの計算)">
                <p><InlineMath math="\mathbf{F} = (yz, xz, xy)" /> は <InlineMath math="\mathbb{R}^3" /> 上で <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> をみたす（Example 1.3-1）。<InlineMath math="\mathbf{F}(t\mathbf{x}) = t^2(yz, xz, xy)" /> なので <InlineMath math="\mathbf{F}(t\mathbf{x}) \cdot \mathbf{x} = 3t^2 xyz" /> であり</p>
                <BlockMath math="\phi(\mathbf{x}) = \int_0^1 3t^2 xyz\,dt = xyz" />
                <p className="mt-2">である。実際 <InlineMath math="\nabla(xyz) = (yz, xz, xy)" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.4-6 (回転が <InlineMath math="\mathbf{0}" /> でも保存場でない場)</span>}>
                <p><InlineMath math="z" /> 軸を除いた領域 <InlineMath math="U = \{(x, y, z) \mid (x, y) \neq (0, 0)\}" /> 上で</p>
                <BlockMath math="\mathbf{F} = \left(\frac{-y}{x^2 + y^2}, \frac{x}{x^2 + y^2}, 0\right)" />
                <p className="mt-2">を考える。成分は <InlineMath math="z" /> によらず <InlineMath math="F_3 = 0" /> なので、回転の第1・第2成分は <InlineMath math="0" /> である。第3成分は</p>
                <BlockMath math="\begin{aligned} &\frac{\partial}{\partial x}\left(\frac{x}{x^2 + y^2}\right) - \frac{\partial}{\partial y}\left(\frac{-y}{x^2 + y^2}\right) \\ &\quad = \frac{y^2 - x^2}{(x^2 + y^2)^2} + \frac{x^2 - y^2}{(x^2 + y^2)^2} \quad = 0 \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> である。一方、単位円 <InlineMath math="(\cos t, \sin t, 0)" /> に沿った循環は、<InlineMath math="\mathbf{F} \cdot \mathbf{r}' = \sin^2 t + \cos^2 t = 1" /> より <InlineMath math="2\pi \neq 0" /> である。Theorem 3.4-2 より <InlineMath math="\mathbf{F}" /> は <InlineMath math="U" /> 上の保存場ではない。<InlineMath math="U" /> は星形でないので、Theorem 3.4-3 とは矛盾しない。</p>

            </ContentBox>

            <p>
                この例は、回転と保存性の関係が領域の形と結びついていることを示しています。
            </p>

            <ContentBox type="remark" title="領域の穴と位相">
                <p>Example 3.4-6 の場は、<InlineMath math="z" /> 軸を除いた領域に「穴」があるために保存場になりません。実際、<InlineMath math="z" /> 軸と交わらない半空間 <InlineMath math="x > 0" /> に制限すると星形になり、ポテンシャル <InlineMath math="\arctan(y/x)" /> が存在します。一般に、領域内のどの閉曲線も領域内で1点に連続的に縮められる（単連結である）ならば、回転が <InlineMath math="\mathbf{0}" /> の <InlineMath math="C^1" /> 級ベクトル場は保存場になります。この一般化と、穴の個数を数える理論（ド・ラームコホモロジー）は、位相幾何学や多様体論で扱います。</p>

            </ContentBox>

            <p className="leading-relaxed">保存場かどうかを調べるときは、まず回転を計算し、次に定義域の形を確認してください。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>保存場とはポテンシャル <InlineMath math="\phi" /> によって <InlineMath math="\mathbf{F} = \nabla\phi" /> と書ける場であり、その線積分は <InlineMath math="\phi(\mathbf{b}) - \phi(\mathbf{a})" /> に等しい。</li>
                    <li>領域上の連続なベクトル場について、経路独立性、閉曲線上の積分が <InlineMath math="0" /> であること、保存場であることは同値である。</li>
                    <li><InlineMath math="C^1" /> 級の保存場は <InlineMath math="\mathrm{rot}\,\mathbf{F} = \mathbf{0}" /> をみたし、星形領域では逆も成り立つ（ポアンカレの補題）。</li>
                    <li>穴のある領域では、回転が <InlineMath math="\mathbf{0}" /> でも保存場とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
