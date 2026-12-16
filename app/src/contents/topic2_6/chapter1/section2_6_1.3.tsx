import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function ExactEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.1、§1.2 では方程式を <InlineMath math="y' = (\text{式})" /> の形で扱いました。本節では、方程式を <InlineMath math="M(x, y)\,dx + N(x, y)\,dy = 0" /> という対称な形に書き、左辺がある関数の全微分になっている場合を調べます。このとき解曲線はその関数の等高線として求まります。多変数の微分（2-2 微分積分学II 第4章〜第6章）が主な道具になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全微分方程式の定義</h2>

            <p>
                方程式 <InlineMath math="y' = -M/N" /> は <InlineMath math="M\,dx + N\,dy = 0" /> と書けます。2変数関数 <InlineMath math="F" /> の全微分は <InlineMath math="dF = F_x\,dx + F_y\,dy" /> ですから、左辺がちょうど <InlineMath math="dF" /> に一致すれば、方程式は「<InlineMath math="F" /> が変化しない」ことを表していると考えられます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (完全微分方程式)">
                <p><InlineMath math="D" /> を平面の開集合とし、<InlineMath math="M(x, y)" />、<InlineMath math="N(x, y)" /> を <InlineMath math="D" /> 上の連続関数とする。<InlineMath math="D" /> 上の <InlineMath math="C^1" /> 級関数 <InlineMath math="F" /> で</p>
                <BlockMath math="\frac{\partial F}{\partial x} = M, \quad \frac{\partial F}{\partial y} = N" />
                <p className="mt-2">をみたすものが存在するとき、方程式 <InlineMath math="M\,dx + N\,dy = 0" /> を <InlineMath math="D" /> 上の<b>完全微分方程式（exact equation）</b>といい、<InlineMath math="F" /> をその<b>ポテンシャル関数（potential function）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (完全微分方程式の例)">
                <p><InlineMath math="2xy\,dx + x^2\,dy = 0" /> を考える。<InlineMath math="F(x, y) = x^2 y" /> とすると <InlineMath math="F_x = 2xy" />、<InlineMath math="F_y = x^2" /> であるから、平面全体で完全微分方程式である。</p>
                <p className="mt-2">実際、<InlineMath math="x^2 y = C" /> から <InlineMath math="y = C/x^2" />（<InlineMath math="x \neq 0" />）とすると <InlineMath math="y' = -2C/x^3" /> であり</p>
                <BlockMath math="2xy + x^2 y' = \frac{2C}{x} - \frac{2C}{x} = 0" />
                <p className="mt-2">となるので、等高線 <InlineMath math="x^2 y = C" /> が解曲線を与えている。</p>

            </ContentBox>

            <p>
                Example 1.3-1 で見たことは、一般に成り立ちます。方程式を <InlineMath math="y" /> が <InlineMath math="x" /> の関数である形で読むと、次のようになります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (完全微分方程式の解)">
                <p><InlineMath math="M\,dx + N\,dy = 0" /> を <InlineMath math="D" /> 上の完全微分方程式、<InlineMath math="F" /> をそのポテンシャル関数とする。区間 <InlineMath math="I" /> 上の微分可能な関数 <InlineMath math="y(x)" />（グラフは <InlineMath math="D" /> に含まれる）について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="M(x, y(x)) + N(x, y(x))\,y'(x) = 0" /> が <InlineMath math="I" /> 上で成り立つ。</p>
                <p className="mt-2">(2) <InlineMath math="F(x, y(x))" /> は <InlineMath math="I" /> 上で定数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> は <InlineMath math="C^1" /> 級なので全微分可能であり、連鎖律（2-2 微分積分学II 第5章）より</p>
                <BlockMath math="\begin{aligned} \frac{d}{dx}F(x, y(x)) &= F_x(x, y(x)) + F_y(x, y(x))\,y'(x) \\ &= M(x, y(x)) + N(x, y(x))\,y'(x) \end{aligned}" />
                <p className="mt-2">が成り立つ。(1) は右辺が恒等的に 0 であることを意味し、それは平均値の定理により <InlineMath math="F(x, y(x))" /> が定数であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                したがって、完全微分方程式の一般解は <InlineMath math="F(x, y) = C" /> という陰関数の形で与えられます。<InlineMath math="F_y = N \neq 0" /> となる点の近くでは、陰関数定理（2-2 微分積分学II 第8章）によりこの式を <InlineMath math="y" /> について解くことができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全性の判定条件</h2>

            <p>
                与えられた <InlineMath math="M" />、<InlineMath math="N" /> に対し、ポテンシャル関数を探す前に、そもそも存在するかどうかを判定する方法があれば便利です。2階偏導関数の対称性から、簡単な必要条件が得られます。領域が長方形であれば、それは十分条件にもなります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (完全性の判定条件)">
                <p><InlineMath math="D = (a_1, a_2) \times (b_1, b_2)" /> を開長方形とし、<InlineMath math="M" />、<InlineMath math="N" /> を <InlineMath math="D" /> 上の <InlineMath math="C^1" /> 級関数とする。このとき、<InlineMath math="M\,dx + N\,dy = 0" /> が <InlineMath math="D" /> 上で完全であるための必要十分条件は、<InlineMath math="D" /> 上で</p>
                <BlockMath math="\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}" />
                <p className="mt-2">が成り立つことである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（必要性）ポテンシャル関数 <InlineMath math="F" /> が存在すると、<InlineMath math="F_x = M" />、<InlineMath math="F_y = N" /> はともに <InlineMath math="C^1" /> 級なので <InlineMath math="F" /> は <InlineMath math="C^2" /> 級である。2階偏導関数の順序交換の定理（2-2 微分積分学II 第6章）により <InlineMath math="F_{xy} = F_{yx}" /> であるから</p>
                <BlockMath math="\frac{\partial M}{\partial y} = F_{xy} = F_{yx} = \frac{\partial N}{\partial x}" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">（十分性）点 <InlineMath math="(x_0, y_0) \in D" /> を一つ固定し、</p>
                <BlockMath math="F(x, y) = \int_{x_0}^{x} M(s, y_0)\,ds + \int_{y_0}^{y} N(x, t)\,dt" />
                <p className="mt-2">と定める。<InlineMath math="D" /> は長方形なので、積分路の線分はすべて <InlineMath math="D" /> に含まれる。第1項は <InlineMath math="y" /> によらず、第2項は微分積分学の基本定理により <InlineMath math="y" /> で偏微分すると <InlineMath math="N(x, y)" /> になるので、<InlineMath math="F_y = N" /> である。</p>
                <p className="mt-2">次に <InlineMath math="x" /> で偏微分する。第1項の偏導関数は <InlineMath math="M(x, y_0)" /> である。第2項を <InlineMath math="\displaystyle \Phi(x) = \int_{y_0}^{y} N(x, t)\,dt" />（<InlineMath math="y" /> は固定）とおく。<InlineMath math="N_x" /> は連続なので、長方形上の重積分の累次積分の順序を交換でき（2-2 微分積分学II 第10章）、</p>
                <BlockMath math="\begin{aligned} &\int_{x_0}^{x}\left(\int_{y_0}^{y} N_x(s, t)\,dt\right)ds \\ &\quad = \int_{y_0}^{y}\bigl(N(x, t) - N(x_0, t)\bigr)\,dt \\ &\quad = \Phi(x) - \Phi(x_0) \end{aligned}" />
                <p className="mt-2">が成り立つ。左辺の内側の積分は <InlineMath math="s" /> の連続関数なので、微分積分学の基本定理により <InlineMath math="\displaystyle \Phi'(x) = \int_{y_0}^{y} N_x(x, t)\,dt" /> である。仮定 <InlineMath math="N_x = M_y" /> を使うと</p>
                <BlockMath math="\Phi'(x) = \int_{y_0}^{y} M_y(x, t)\,dt = M(x, y) - M(x, y_0)" />
                <p className="mt-2">となる。したがって <InlineMath math="F_x = M(x, y_0) + M(x, y) - M(x, y_0) = M(x, y)" /> である。<InlineMath math="F_x = M" />、<InlineMath math="F_y = N" /> は連続なので <InlineMath math="F" /> は <InlineMath math="C^1" /> 級であり、<InlineMath math="F" /> はポテンシャル関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                十分性の証明は、ポテンシャル関数を実際に計算する手順にもなっています。実際の計算では、<InlineMath math="F_x = M" /> を <InlineMath math="x" /> で積分してから <InlineMath math="F_y = N" /> で積分定数（<InlineMath math="y" /> の関数）を決める方法が便利です。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (判定とポテンシャル関数の計算)">
                <p><InlineMath math="(2xy + 3)\,dx + (x^2 - 4y)\,dy = 0" /> を考える。<InlineMath math="M = 2xy + 3" />、<InlineMath math="N = x^2 - 4y" /> であり</p>
                <BlockMath math="\frac{\partial M}{\partial y} = 2x = \frac{\partial N}{\partial x}" />
                <p className="mt-2">であるから、Theorem 1.3-1 より平面全体で完全である。<InlineMath math="F_x = 2xy + 3" /> を <InlineMath math="x" /> で積分すると <InlineMath math="F = x^2 y + 3x + h(y)" /> となる。これを <InlineMath math="y" /> で偏微分して <InlineMath math="F_y = x^2 + h'(y) = x^2 - 4y" /> とおくと <InlineMath math="h'(y) = -4y" /> より <InlineMath math="h(y) = -2y^2" /> である。よって一般解は</p>
                <BlockMath math="x^2 y + 3x - 2y^2 = C" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>完全微分方程式 <InlineMath math="(2xy+3)dx+(x^2-4y)dy=0" /> の解曲線。ポテンシャル <InlineMath math="F=x^2y+3x-2y^2" /> の等高線が、解曲線である。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">完全でない例も調べます。</p>

            <ContentBox type="example" title="Example 1.3-3 (完全でない例)">
                <p><InlineMath math="y\,dx - x\,dy = 0" /> では <InlineMath math="M = y" />、<InlineMath math="N = -x" /> であり、<InlineMath math="M_y = 1" />、<InlineMath math="N_x = -1" /> である。両者は一致しないので、Theorem 1.3-1 の必要性よりどの開長方形上でも完全ではない。この方程式は <InlineMath math="y' = y/x" /> と同値で、解は <InlineMath math="y = Cx" /> であるが、そのことは次の項で積分因子を使って導く。</p>

            </ContentBox>

            <p>
                Theorem 1.3-1 の仮定で、領域を長方形にしたことには意味があります。
            </p>

            <ContentBox type="remark" title="領域の形と完全性">
                <p>原点を除いた平面上で <InlineMath math="M = -y/(x^2 + y^2)" />、<InlineMath math="N = x/(x^2 + y^2)" /> とすると、計算により <InlineMath math="M_y = N_x" /> が成り立ちます。しかしこの方程式は、原点を除いた平面全体では完全ではありません。<InlineMath math="F" /> があれば、単位円を1周する線積分は <InlineMath math="F" /> の始点と終点の値の差、つまり 0 になるはずですが、実際に計算すると <InlineMath math="2\pi" /> になるからです。局所的には偏角 <InlineMath math="\theta = \arctan(y/x)" /> がポテンシャル関数になりますが、偏角は1周すると <InlineMath math="2\pi" /> だけずれてしまいます。Theorem 1.3-1 は長方形に限らず、穴のない領域（単連結領域）で成り立つことが知られており、この現象はベクトル解析で詳しく扱います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分因子による完全化</h2>

            <p>
                Example 1.3-3 のように完全でない方程式でも、適当な関数を掛けると完全になることがあります。これは §1.2 で 1階線形方程式に <InlineMath math="e^{\int P\,dx}" /> を掛けたのと同じ発想です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (積分因子)">
                <p><InlineMath math="D" /> 上の <InlineMath math="C^1" /> 級関数 <InlineMath math="\mu(x, y)" /> で、<InlineMath math="D" /> 上で 0 にならず、<InlineMath math="\mu M\,dx + \mu N\,dy = 0" /> が <InlineMath math="D" /> 上の完全微分方程式になるものを、方程式 <InlineMath math="M\,dx + N\,dy = 0" /> の<b>積分因子（integrating factor）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (積分因子による完全化)">
                <p><InlineMath math="y\,dx - x\,dy = 0" /> を <InlineMath math="y > 0" /> の領域で考え、<InlineMath math="\mu = 1/y^2" /> を掛けると</p>
                <BlockMath math="\frac{1}{y}\,dx - \frac{x}{y^2}\,dy = 0" />
                <p className="mt-2">となる。<InlineMath math="F(x, y) = x/y" /> とすると <InlineMath math="F_x = 1/y" />、<InlineMath math="F_y = -x/y^2" /> であるから、これは完全である。よって解曲線は <InlineMath math="x/y = C" />、すなわち <InlineMath math="x = Cy" /> である。<InlineMath math="\mu" /> は 0 にならないので、もとの方程式と解曲線は同じである。</p>

            </ContentBox>

            <p>
                積分因子を見つける一般的な方法はありませんが、<InlineMath math="\mu" /> が <InlineMath math="x" /> だけの関数でよい場合には、判定と計算が簡単にできます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (積分因子の求め方)">
                <p><InlineMath math="M" />、<InlineMath math="N" /> を開長方形 <InlineMath math="D" /> 上の <InlineMath math="C^1" /> 級関数とし、<InlineMath math="D" /> 上で <InlineMath math="N \neq 0" /> とする。</p>
                <BlockMath math="\frac{1}{N}\left(\frac{\partial M}{\partial y} - \frac{\partial N}{\partial x}\right) = h(x)" />
                <p className="mt-2">が <InlineMath math="x" /> だけの連続関数であるならば、<InlineMath math="\mu(x) = e^{\int h\,dx}" /> は積分因子である。</p>
                <p className="mt-2">同様に、<InlineMath math="M \neq 0" /> で <InlineMath math="\dfrac{1}{M}\left(\dfrac{\partial N}{\partial x} - \dfrac{\partial M}{\partial y}\right) = k(y)" /> が <InlineMath math="y" /> だけの関数ならば、<InlineMath math="\mu(y) = e^{\int k\,dy}" /> は積分因子である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu = \mu(x)" /> は正で <InlineMath math="C^1" /> 級である。Theorem 1.3-1 より、<InlineMath math="\mu M\,dx + \mu N\,dy = 0" /> が完全であるためには <InlineMath math="(\mu M)_y = (\mu N)_x" /> であればよい。<InlineMath math="\mu" /> は <InlineMath math="y" /> によらないので</p>
                <BlockMath math="\begin{aligned} (\mu M)_y - (\mu N)_x &= \mu M_y - \mu' N - \mu N_x \\ &= \mu(M_y - N_x) - \mu' N \end{aligned}" />
                <p className="mt-2">である。仮定より <InlineMath math="M_y - N_x = hN" /> であり、<InlineMath math="\mu' = h\mu" /> であるから、右辺は <InlineMath math="\mu hN - h\mu N = 0" /> となる。よって完全である。<InlineMath math="\mu(y)" /> の場合も、<InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替えて同様に示せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Example 1.3-4 では積分因子を天下り的に与えましたが、次の例では Proposition 1.3-2 によって積分因子を計算で見つけます。
            </p>

            <ContentBox type="example" title="Example 1.3-5 (積分因子の計算)">
                <p><InlineMath math="(x^2 + y^2 + x)\,dx + xy\,dy = 0" /> を <InlineMath math="x > 0" /> で考える。<InlineMath math="M_y = 2y" />、<InlineMath math="N_x = y" /> より</p>
                <BlockMath math="\frac{1}{N}(M_y - N_x) = \frac{2y - y}{xy} = \frac{1}{x}" />
                <p className="mt-2">は <InlineMath math="x" /> だけの関数なので、Proposition 1.3-2 より <InlineMath math="\mu = e^{\ln x} = x" /> が積分因子である（<InlineMath math="y = 0" /> の点では <InlineMath math="N = 0" /> となるが、得られた <InlineMath math="\mu" /> で完全になることは直接確かめられる）。掛けると</p>
                <BlockMath math="(x^3 + xy^2 + x^2)\,dx + x^2 y\,dy = 0" />
                <p className="mt-2">となり、<InlineMath math="F_x = x^3 + xy^2 + x^2" /> を積分して <InlineMath math="F = \frac{x^4}{4} + \frac{x^2y^2}{2} + \frac{x^3}{3} + h(y)" />、<InlineMath math="F_y = x^2 y + h'(y) = x^2 y" /> より <InlineMath math="h" /> は定数である。一般解は</p>
                <BlockMath math="\frac{x^4}{4} + \frac{x^2 y^2}{2} + \frac{x^3}{3} = C" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                最後に、ここで学んだ積分因子と §1.2 の積分因子の関係を確認しておきます。
            </p>

            <ContentBox type="remark" title="線形方程式の積分因子との関係">
                <p>1階線形方程式 <InlineMath math="y' + P(x)y = Q(x)" /> は <InlineMath math="(P(x)y - Q(x))\,dx + dy = 0" /> と書けます。<InlineMath math="M = Py - Q" />、<InlineMath math="N = 1" /> とすると</p>
                <BlockMath math="\frac{1}{N}(M_y - N_x) = P(x)" />
                <p className="mt-2">は <InlineMath math="x" /> だけの関数なので、Proposition 1.3-2 の積分因子は <InlineMath math="e^{\int P\,dx}" /> となり、Theorem 1.2-1 の積分因子と一致します。線形方程式の解法は、完全微分方程式の理論の特別な場合として理解できます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「完全微分方程式」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「ベルヌーイ型とリッカティ型」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="M\,dx + N\,dy = 0" /> は、<InlineMath math="F_x = M" />、<InlineMath math="F_y = N" /> となるポテンシャル関数 <InlineMath math="F" /> があるとき完全であり、解曲線は <InlineMath math="F(x, y) = C" /> で与えられる（Proposition 1.3-1）。</li>
                    <li>開長方形上の <InlineMath math="C^1" /> 級の <InlineMath math="M" />、<InlineMath math="N" /> について、完全であることは <InlineMath math="M_y = N_x" /> と同値である（Theorem 1.3-1）。</li>
                    <li>領域に穴があると、<InlineMath math="M_y = N_x" /> でも完全とは限らない。</li>
                    <li><InlineMath math="(M_y - N_x)/N" /> が <InlineMath math="x" /> だけの関数ならば、積分因子 <InlineMath math="e^{\int h\,dx}" /> で完全化できる（Proposition 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
