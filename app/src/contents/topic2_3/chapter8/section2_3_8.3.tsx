import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PowerSeriesIntegrationDifferentiation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                べき級数がただの無限和と一線を画す最大の理由は、「収束区間の内部であれば、<strong>項別に微分・積分しても収束半径が変わらず、しかも一様収束が保証されるため、極限と微積分の順序を自由に入れ替えてよい</strong>」という驚異的な性質を持つことです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束区間の内部での一様収束性</h2>

            <p>
                Theorem 8.2-1 では、各点 <InlineMath math="x" /> において絶対収束することを見ましたが、「一様収束性」については言及していませんでした。実は、収束区間の<strong>端点を含まない任意の閉区間</strong>をとれば、そこでは常に一様収束することが M判定法によって直ちにわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (べき級数の一様収束)">
                <p>
                    べき級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty a_n x^n" /> の収束半径を <InlineMath math="R > 0" /> とする。<br />
                    任意の <InlineMath math="0 < r < R" /> を選ぶとき、閉区間 <InlineMath math="[-r, r]" /> 上において、このべき級数は<strong>一様収束</strong>する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    区間 <InlineMath math="I = [-r, r]" /> 上で考える。<InlineMath math="r < R" /> であるから、収束半径の定義（Theorem 8.2-1）より、点 <InlineMath math="x = r" /> においてべき級数は絶対収束する。すなわち、実数級数
                </p>
                <BlockMath math="\sum_{n=0}^\infty |a_n r^n|" />
                <p>
                    は収束する。
                </p>
                <p className="mt-4">
                    一方、区間 <InlineMath math="I" /> 上の任意の点 <InlineMath math="x" /> について、<InlineMath math="|x| \leq r" /> であるから、べき級数の一般項 <InlineMath math="u_n(x) = a_n x^n" /> に対して
                </p>
                <BlockMath math="|u_n(x)| = |a_n x^n| = |a_n| |x|^n \leq |a_n| r^n" />
                <p>
                    という不等式が成り立つ。
                </p>
                <p className="mt-4">
                    ここで、定数項の優級数として <InlineMath math="M_n = |a_n| r^n" /> を選ぶと、上で示した通り <InlineMath math="\sum M_n" /> は収束する。したがって、ワイエルシュトラスのM判定法（Theorem 8.1-1）の条件がすべて満たされるため、元のべき級数は区間 <InlineMath math="I = [-r, r]" /> 上で一様収束することが示された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 8.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.3-1 (一様収束の範囲の確認)">
                <p><InlineMath math="\sum x^n" /> の収束半径は <InlineMath math="1" /> であり、<InlineMath math="0 < r < 1" /> のとき <InlineMath math="[-r, r]" /> 上で一様収束する。しかし、<InlineMath math="(-1, 1)" /> 全体では一様収束しない（Example 8.1-1）。このように、一様収束は収束区間の内部の閉区間で保証され、収束区間全体では一般に成り立たない。</p>
            </ContentBox>

            <p>
                「境界 <InlineMath math="(-R, R)" /> 全体で一様収束する」とは言えませんが、内側の任意の閉区間へ一歩でも退避すれば一様収束が発動します（広義一様収束と呼ばれます）。これにより、Chapter 7 で学んだ「極限関数への連続性の遺伝」などが、収束区間の内部のどこでも自由に適用できるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">項別微積分</h2>

            <p>
                最も強力な帰結は、「微分・積分を足し算の中に入れて（項別に）計算してもよい」という性質です。多項式なら当たり前のことですが、これが無限和になっても崩れないのは、べき級数の微分係数が絶妙に構成されているからです。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (項別微分・項別積分の正当性)">
                <p>
                    べき級数 <InlineMath math="\displaystyle f(x) = \sum_{n=0}^\infty a_n x^n" /> の収束半径を <InlineMath math="R > 0" /> とする。<br />
                    このとき、収束区間の内部 <InlineMath math="(-R, R)" /> 上で関数 <InlineMath math="f(x)" /> は微分ならびに積分可能であり、項別に微分・積分を行った次のべき級数も<strong>等しい収束半径 <InlineMath math="R" /></strong> を持ち、その和はそれぞれ <InlineMath math="f'(x)" /> および広義積分 <InlineMath math="\int f(x) dx" /> に等しい。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                    <li>
                        <strong>項別微分：</strong>
                        <BlockMath math="\begin{aligned} f'(x) &= \sum_{n=1}^\infty n a_n x^{n-1} \\ &= a_1 + 2a_2 x + 3a_3 x^2 + \cdots \end{aligned}" />
                    </li>
                    <li>
                        <strong>項別積分：</strong>
                        <BlockMath math="\begin{aligned} \int_0^x f(t) dt &= \sum_{n=0}^\infty \frac{a_n}{n+1} x^{n+1} \\ &= a_0 x + \frac{a_1}{2} x^2 + \frac{a_2}{3} x^3 + \cdots \end{aligned}" />
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、項別微分した級数 <InlineMath math="\sum n a_nx^{n-1}" /> と、項別積分した級数 <InlineMath math="\sum \dfrac{a_n}{n + 1}x^{n+1}" /> の収束半径が、元の級数と同じ <InlineMath math="R" /> であることを示す。<InlineMath math="n^{1/n} \to 1" />、<InlineMath math="(1/(n + 1))^{1/n} \to 1" /> であるから、<InlineMath math="\limsup\sqrt[n]{n|a_n|} = \limsup\sqrt[n]{|a_n|}" /> であり、</p>
                <BlockMath math="\limsup\sqrt[n]{|a_n|/(n + 1)} = \limsup\sqrt[n]{|a_n|}" />
                <p className="mt-2">である。コーシー＝アダマールの公式（Theorem 8.2-2）により、3つの級数の収束半径は等しい。</p>
                <p className="mt-2">次に、<InlineMath math="(-R, R)" /> 内の任意の点 <InlineMath math="x" /> に対して <InlineMath math="|x| < r < R" /> となる <InlineMath math="r" /> をとる。Theorem 8.3-1 により、<InlineMath math="[-r, r]" /> 上で元の級数、項別微分した級数、項別積分した級数はいずれも一様収束する。したがって Proposition 8.1-1 (3) により、<InlineMath math="[-r, r]" /> 上で <InlineMath math="f" /> は微分可能で <InlineMath math="\displaystyle f'(x) = \sum_{n=1}^{\infty}na_nx^{n-1}" /> となる。また (2) により、</p>
                <BlockMath math="\int_0^xf(t)\,dt = \sum_{n=0}^{\infty}\frac{a_n}{n + 1}x^{n+1}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 8.3-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 8.3-2 (項別積分による級数)">
                <p><InlineMath math="|x| < 1" /> のとき</p>
                <BlockMath math="\dfrac{1}{1 + x^2} = \sum_{n=0}^{\infty}(-1)^nx^{2n}" />
                <p className="mt-2">である。収束半径は <InlineMath math="1" /> であるから、項別積分により</p>
                <BlockMath math="\arctan x = \int_0^x\frac{dt}{1 + t^2} = \sum_{n=0}^{\infty}\frac{(-1)^n}{2n + 1}x^{2n+1}" />
                <p className="mt-2">(<InlineMath math="|x| < 1" />) を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「べき級数は無限回微分可能」についての系を述べます。
            </p>

            <ContentBox type="corollary" title="Corollary 8.3-1 (べき級数は無限回微分可能)">
                <p>
                    べき級数 <InlineMath math="f(x) = \sum a_n x^n" /> は、その収束区間の内部 <InlineMath math="(-R, R)" /> において<strong>無限回微分可能</strong>（<InlineMath math="C^\infty" />級）である。<br />
                    そして、その <InlineMath math="k" /> 階の導関数は、元の級数を <InlineMath math="k" /> 回項別微分したもので与えられ、特に中心点 <InlineMath math="x=0" /> において
                </p>
                <BlockMath math="f^{(k)}(0) = k! a_k \implies a_k = \frac{f^{(k)}(0)}{k!}" />
                <p>
                    が成り立つ。<br />
                    すなわち、<strong>収束半径が正であるべき級数は、必ずそれ自身のマクローリン展開（テイラー展開）に一致する。</strong>
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.3-2 を繰り返し適用すると、<InlineMath math="|x| < R" /> で</p>
                <BlockMath math="f^{(k)}(x) = \sum_{n=k}^{\infty}n(n - 1)\cdots(n - k + 1)a_nx^{n-k}" />
                <p className="mt-2"><InlineMath math="x = 0" /> を代入すると、<InlineMath math="n = k" /> の項のみが残り、<InlineMath math="f^{(k)}(0) = k!\,a_k" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 8.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.3-3 (指数関数の特徴づけ)">
                <BlockMath math="f(x) = \sum_{n=0}^{\infty}\frac{x^n}{n!}" />
                <p>は <InlineMath math="R = \infty" /> であり、項別微分により</p>
                <BlockMath math="f'(x) = \sum_{n=1}^{\infty}\frac{x^{n-1}}{(n - 1)!} = f(x)" />
                <p className="mt-2"><InlineMath math="f(0) = 1" /> をみたす。さらに <InlineMath math="f(x + y) = f(x)f(y)" /> が成り立つ。実際、<InlineMath math="y" /> を固定して <InlineMath math="h(x) = f(x + y)f(-x)" /> とおくと、<InlineMath math="h'(x) = f(x + y)f(-x) - f(x + y)f(-x) = 0" /> であるから <InlineMath math="h" /> は定数（Corollary 6.2-1）であり、<InlineMath math="h(0) = f(y)" /> である。<InlineMath math="y = 0" /> とすると <InlineMath math="f(x)f(-x) = 1" /> であり、<InlineMath math="f(x + y)f(-x) = f(y)" /> の両辺に <InlineMath math="f(x)" /> をかけると <InlineMath math="f(x + y) = f(x)f(y)" /> を得る。</p>
            </ContentBox>

            <p>
                項別に微分しても収束半径 <InlineMath math="R" /> が変わらないため、この操作は2回、3回…と文字通り「無限に」続けることができます。これにより、解析学における「関数」を取り扱うための最も強力な基盤——複雑な関数を無限の多項式として計算機のように扱い、しかも微分積分が自由自在——が完成しました。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">実解析的関数</h2>

            <p>
                べき級数で表される関数は無限回微分可能であり、各点のまわりでべき級数に展開できます。この性質をもつ関数を、次のように特別に名づけます。
            </p>

            <ContentBox type="definition" title="Definition 8.3-1 (実解析的関数（Real analytic function）)">
                <p>開区間 <InlineMath math="I" /> 上の関数 <InlineMath math="f" /> が<b>実解析的</b>であるとは、各点 <InlineMath math="a \in I" /> に対して <InlineMath math="r > 0" /> と数列 <InlineMath math="\{c_n\}" /> が存在して、<InlineMath math="|x - a| < r" /> で <InlineMath math="\displaystyle f(x) = \sum_{n=0}^{\infty}c_n(x - a)^n" /> が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-4 (解析的な関数と解析的でない関数)">
                <p>多項式は実解析的である。<InlineMath math="e^x" /> は</p>
                <BlockMath math="e^x = e^a\sum_{n=0}^{\infty}\frac{(x - a)^n}{n!}" />
                <p className="mt-2">（Example 8.3-3）により各点 <InlineMath math="a" /> のまわりで展開でき、実解析的である。<InlineMath math="\dfrac{1}{1 - x}" /> は、<InlineMath math="a \neq 1" /> のとき</p>
                <BlockMath math="\dfrac{1}{1 - x} = \dfrac{1}{(1 - a) - (x - a)} = \dfrac{1}{1 - a}\sum_{n=0}^{\infty}\left(\frac{x - a}{1 - a}\right)^n" />
                <p className="mt-2">（<InlineMath math="|x - a| < |1 - a|" />）と展開でき、<InlineMath math="(-\infty, 1)" /> 上で実解析的である。一方、<InlineMath math="f(x) = e^{-1/x^2}" /> (<InlineMath math="x \neq 0" />)、<InlineMath math="f(0) = 0" /> は <InlineMath math="C^{\infty}" /> であるが（Example 6.3-6）、<InlineMath math="0" /> で実解析的でない。実際、<InlineMath math="0" /> のまわりでべき級数に展開できるとすると、Corollary 8.3-1 により係数は <InlineMath math="f^{(n)}(0)/n! = 0" /> となり、<InlineMath math="0" /> の近くで <InlineMath math="f \equiv 0" /> となるが、<InlineMath math="x \neq 0" /> で <InlineMath math="f(x) > 0" /> であるから矛盾する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「べき級数の一致」についての命題を述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (べき級数の一致)">
                <p>べき級数 <InlineMath math="\sum a_nx^n" /> と <InlineMath math="\sum b_nx^n" /> が、<InlineMath math="0" /> の近傍 <InlineMath math="(-\rho, \rho)" /> で同じ関数を表すならば、すべての <InlineMath math="n" /> について <InlineMath math="a_n = b_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(x) = \sum(a_n - b_n)x^n" /> は <InlineMath math="(-\rho, \rho)" /> で恒等的に <InlineMath math="0" /> である。Corollary 8.3-1 により <InlineMath math="a_n - b_n = g^{(n)}(0)/n! = 0" /> であるから、<InlineMath math="a_n = b_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 8.3-1 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 8.3-5 (係数比較)">
                <BlockMath math="\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \cdots" />
                <BlockMath math="\cos x = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} - \cdots" />
                <p>はともに <InlineMath math="R = \infty" /> であり、絶対収束するべき級数の積はコーシー積で計算できる。<InlineMath math="2\sin x\cos x" /> を <InlineMath math="x^5" /> まで展開すると、<InlineMath math="x" /> の係数は <InlineMath math="2" />、<InlineMath math="x^3" /> の係数は</p>
                <BlockMath math="2\left(-\dfrac{1}{2} - \dfrac{1}{6}\right) = -\dfrac{4}{3}" />
                <p className="mt-2"><InlineMath math="x^5" /> の係数は</p>
                <BlockMath math="2\left(\dfrac{1}{24} + \dfrac{1}{12} + \dfrac{1}{120}\right) = \dfrac{4}{15}" />
                <p className="mt-2">である。これは</p>
                <BlockMath math="\sin 2x = 2x - \dfrac{(2x)^3}{6} + \dfrac{(2x)^5}{120} - \cdots" />
                <p className="mt-2">の係数 <InlineMath math="2,\ -\dfrac{4}{3},\ \dfrac{4}{15}" /> と一致する。Proposition 8.3-1 により、すべての次数で係数が一致し、<InlineMath math="\sin 2x = 2\sin x\cos x" /> が確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「収束区間の端点での挙動」について補足しておきます。
            </p>

            <ContentBox type="remark" title="収束区間の端点での挙動">
                <p>項別微分・項別積分は収束区間の内部で成り立ちますが、境界点 <InlineMath math="x = \pm R" /> での収束・発散は一般には変わりうることに注意が必要です。たとえば <InlineMath math="\sum x^n" /> と、その項別積分 <InlineMath math="\sum x^{n+1}/(n + 1)" /> では、<InlineMath math="x = -1" /> での振る舞いが異なります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「べき級数の一様収束と項別微積分」を学びました。大切な点を次に整理します。続く §8.4 では「ワイエルシュトラスの近似定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>べき級数は、収束区間の端点の少しでも内側に取った任意の閉区間上で一様収束する（M判定法より）。</li>
                    <li>導関数列の級数も同じ収束半径で一様収束するため、微積分の交換定理により「項別微積分」が正当化される。</li>
                    <li>べき級数は収束区間の内部で無限回微分可能であり、その係数 <InlineMath math="a_n" /> は自ずとテイラー係数 <InlineMath math="f^{(n)}(0)/n!" /> と一致する。</li>
                    <li>べき級数は収束区間の内部で項別に微分・積分でき、無限回微分可能であり、実解析的関数の係数は一意に定まる (Theorem 8.3-2、Corollary 8.3-1、Proposition 8.3-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
