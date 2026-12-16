import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function SeparationOfVariablesProcedures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                線形 PDE を有界な領域で解く最も基本的な方法が分離変数法です。解を各変数の関数の積の形で探すと、PDE は複数の ODE に分かれます。そのうち空間変数の ODE は境界条件とともに固有値問題になり、その固有関数を重ね合わせて初期条件を満たします。この節では、その手順を熱方程式とラプラス方程式で確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解を <InlineMath math="x" /> の関数と <InlineMath math="t" /> の関数の積と仮定するのは、大胆な制限に見えます。実際、ほとんどの解はこの形をしていません。それでも、この形の特別な解を数多く集めて足し合わせると、一般の解が表せるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分離変数法の基本手順</h2>

            <p className="leading-relaxed">
                まず方法そのものを定義し、熱方程式に適用します。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (分離変数法)">
                <p>線形斉次の PDE と線形斉次の境界条件に対して、解を <InlineMath math="u(x, t) = X(x)T(t)" /> の積の形に仮定し、方程式を「<InlineMath math="x" /> だけの式 = <InlineMath math="t" /> だけの式」の形に変形して、両辺が共通の定数（<b>分離定数</b>）に等しいとおく方法を<b>分離変数法</b>という。これにより、<InlineMath math="X" /> と <InlineMath math="T" /> についての ODE が得られる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (熱方程式の分離)">
                <p><InlineMath math="u_t = \kappa u_{xx}" />（<InlineMath math="0 < x < L" />）、<InlineMath math="u(0, t) = u(L, t) = 0" /> に <InlineMath math="u = X(x)T(t)" /> を代入すると <InlineMath math="XT' = \kappa X''T" /> なので</p>
                <BlockMath math="\frac{T'}{\kappa T} = \frac{X''}{X} = -\lambda" />
                <p>である。左辺は <InlineMath math="t" /> だけ、中央は <InlineMath math="x" /> だけの関数なので、両者は定数である。境界条件から <InlineMath math="X(0) = X(L) = 0" /> となり、Proposition 5.1-1 から <InlineMath math="\lambda = (n\pi/L)^2" />、<InlineMath math="X_n = \sin(n\pi x/L)" /> である。<InlineMath math="T' = -\kappa\lambda T" /> から <InlineMath math="T_n = e^{-\kappa(n\pi/L)^2t}" /> を得て、解</p>
                <BlockMath math="u_n(x, t) = e^{-\kappa(n\pi/L)^2t}\sin\frac{n\pi x}{L}" />
                <p>が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                手順の中心は、空間変数についての固有値問題です。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (ディリクレ条件の固有値問題)">
                <p>境界値問題 <InlineMath math="X'' + \lambda X = 0" />、<InlineMath math="X(0) = X(L) = 0" /> が <InlineMath math="X \not\equiv 0" /> の解を持つのは、<InlineMath math="\lambda = (n\pi/L)^2" />（<InlineMath math="n = 1, 2, \ldots" />）のときに限る。そのとき解は <InlineMath math="X = C\sin(n\pi x/L)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda = -\kappa^2 < 0" /> のとき、一般解は <InlineMath math="X = A\cosh\kappa x + B\sinh\kappa x" /> である。<InlineMath math="X(0) = 0" /> から <InlineMath math="A = 0" />、<InlineMath math="X(L) = B\sinh\kappa L = 0" /> と <InlineMath math="\sinh\kappa L \neq 0" /> から <InlineMath math="B = 0" /> となる。</p>
                <p><InlineMath math="\lambda = 0" /> のとき <InlineMath math="X = A + Bx" /> で、境界条件から <InlineMath math="A = B = 0" /> である。</p>
                <p><InlineMath math="\lambda = \mu^2 > 0" /> のとき <InlineMath math="X = A\cos\mu x + B\sin\mu x" /> で、<InlineMath math="X(0) = 0" /> から <InlineMath math="A = 0" /> である。<InlineMath math="B \neq 0" /> となるのは <InlineMath math="\sin\mu L = 0" />、すなわち <InlineMath math="\mu = n\pi/L" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、固有関数を求める手順がはっきりしました。</p>

            <p className="leading-relaxed">
                分離変数法がいつでも使えるわけではありません。
            </p>

            <ContentBox type="remark" title="分離変数法の適用条件">
                <p>分離変数法が使えるのは、方程式と境界条件が線形斉次で、領域が座標の直積（区間、長方形、円板を極座標で見たもの、球など）になっている場合です。境界条件が非斉次なら、まず境界条件を満たす簡単な関数を引いて斉次に直します（§7.4）。方程式が非斉次なら、固有関数で展開して各係数の ODE を解きます（§5.4）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">空間の固有値問題を解くと、許される分離定数はとびとびの値になり、それぞれに1つずつ積の解が対応しました。残る課題は、与えられた初期状態をこれらで表すことです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">初期条件の処理とフーリエ係数</h2>

            <p className="leading-relaxed">
                個々の積の解は特別な初期値しか満たしません。一般の初期値 <InlineMath math="f" /> には、重ね合わせ <InlineMath math="u = \sum b_nu_n" /> で対応し、<InlineMath math="b_n" /> を <InlineMath math="f" /> の正弦展開の係数に選びます。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (放物線の初期温度)">
                <p><InlineMath math="L = \pi" />、<InlineMath math="\kappa = 1" />、<InlineMath math="u(x, 0) = f(x) = x(\pi - x)" /> とする。部分積分を 2 回行うと</p>
                <BlockMath math="b_n = \frac{2}{\pi}\int_0^\pi x(\pi - x)\sin nx\,dx = \frac{4(1 - (-1)^n)}{\pi n^3}" />
                <p>なので、<InlineMath math="n" /> が奇数のとき <InlineMath math="b_n = 8/(\pi n^3)" />、偶数のとき 0 である。よって</p>
                <BlockMath math="\begin{aligned} &u(x, t) \\ &= \frac{8}{\pi}\sum_{k=0}^{\infty}\frac{e^{-(2k+1)^2t}\sin(2k+1)x}{(2k+1)^3} \end{aligned}" />
                <p>である。係数は <InlineMath math="n^{-3}" /> で減るので級数は一様収束し、<InlineMath math="t = 0" /> で <InlineMath math="f" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (長方形でのラプラス方程式)">
                <p>長方形 <InlineMath math="(0, \pi) \times (0, 1)" /> で <InlineMath math="u_{xx} + u_{yy} = 0" />、<InlineMath math="u(0, y) = u(\pi, y) = u(x, 0) = 0" />、<InlineMath math="u(x, 1) = \sin x" /> を考える。<InlineMath math="u = X(x)Y(y)" /> とおくと <InlineMath math="X''/X = -Y''/Y = -\lambda" /> である。<InlineMath math="X(0) = X(\pi) = 0" /> から <InlineMath math="X = \sin nx" />、<InlineMath math="\lambda = n^2" /> で、<InlineMath math="Y'' = n^2Y" />、<InlineMath math="Y(0) = 0" /> から <InlineMath math="Y = \sinh ny" /> である。<InlineMath math="y = 1" /> での条件を満たすには <InlineMath math="n = 1" /> だけを使えばよく</p>
                <BlockMath math="u(x, y) = \frac{\sin x\,\sinh y}{\sinh 1}" />
                <p>を得る。<InlineMath math="u_{xx} = -u" />、<InlineMath math="u_{yy} = u" /> なので調和であり、4 辺の条件も満たす。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>長方形での調和関数。<InlineMath math="u=\sin x\sinh y/\sinh 1" /> の等高線（<InlineMath math="u=0.2,0.4,0.6,0.8" />）。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">2つの例に共通するのは、斉次の条件を使って固有関数を決め、残った非斉次の条件を級数の係数で満たすという順序です。この順序を守ることが、分離変数法を正しく使うこつです。</p>

            <p className="leading-relaxed">
                係数の計算と級数の収束は、すでに学んだフーリエ級数の理論そのものです。
            </p>

            <ContentBox type="remark" title="フーリエ解析との接続">
                <p>区間 <InlineMath math="(0, L)" /> の正弦展開は、<InlineMath math="f" /> を奇関数として周期 <InlineMath math="2L" /> に延長したもののフーリエ級数です。フーリエ解析でよく知られているように、<InlineMath math="f" /> が連続で区分的に <InlineMath math="C^1" /> 級で <InlineMath math="f(0) = f(L) = 0" /> なら係数は絶対総和可能で、級数解は厳密な解を与えます。分離変数法で現れる固有関数が三角関数以外になる場合の一般論が、次節以降のシュトゥルム＝リウヴィル理論です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「分離変数法の手順と適用条件」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「シュトゥルム＝リウヴィル問題の設定」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分離変数法では解を積の形に仮定し、分離定数を介して PDE を ODE に分ける。</li>
                    <li>空間変数の ODE は境界条件とともに固有値問題になり、ディリクレ条件では固有値 <InlineMath math="(n\pi/L)^2" />、固有関数 <InlineMath math="\sin(n\pi x/L)" /> である。</li>
                    <li>一般の初期値は、固有関数展開の係数で積の解を重ね合わせて満たす。</li>
                    <li>方程式と境界条件が線形斉次で、領域が座標の直積であることが適用の条件である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
