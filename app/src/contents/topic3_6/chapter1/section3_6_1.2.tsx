import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function AdmissibleFunctionsAndBoundaryConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                変分問題を正確に述べるには、どの関数の中から最小点を探すのかを決めなければなりません。関数の滑らかさや端点での値をどう指定するかによって、問題の答えが変わったり、答えが存在しなくなったりします。この節では、許容関数のクラスと固定端の境界条件を定め、関数を少しだけ動かす「変分」の考え方を準備します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">許容関数のクラス</h2>

            <p className="leading-relaxed">
                最短経路問題では、端点が決まっていることが本質でした。端点を自由にすれば、長さはいくらでも小さくできてしまいます。そこで、端点の値を指定した関数の集合を考えます。滑らかさとしては、後で 2 階導関数を使うので <InlineMath math="C^2" /> 級を要求します。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (許容関数と固定端条件)">
                <p>実数 <InlineMath math="\alpha, \beta" /> に対し、集合</p>
                <BlockMath math="\mathcal{A} = \{u \in C^2[a, b] : u(a) = \alpha,\ u(b) = \beta\}" />
                <p>の元を<b>許容関数（admissible function）</b>といい、<InlineMath math="\mathcal{A}" /> を<b>許容関数のクラス</b>という。端点の値を指定する条件 <InlineMath math="u(a) = \alpha" />、<InlineMath math="u(b) = \beta" /> を<b>固定端条件</b>という。また、関数の近さを測るために</p>
                <BlockMath math="\|u\|_{C^1} = \max_{[a, b]}|u| + \max_{[a, b]}|u'|" />
                <p>を <InlineMath math="C^1" /> <b>ノルム</b>と呼ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (許容関数かどうかの判定)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> とする。</p>
                <p>(1) <InlineMath math="x" />、<InlineMath math="x^2" />、<InlineMath math="\sin(\pi x/2)" /> は <InlineMath math="C^2" /> 級で、端点の値が 0 と 1 なので許容関数である。</p>
                <p>(2) <InlineMath math="1 - x" /> は <InlineMath math="u(0) = 1" /> なので許容関数でない。</p>
                <p>(3) <InlineMath math="|x - 1/2| + 1/2" /> は端点の値が 1 と 1 なので許容関数でない。さらに <InlineMath math="x = 1/2" /> で微分できないので、端点の値を別にしても <InlineMath math="C^2" /> 級でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (ワイエルシュトラスの例)">
                <p><InlineMath math="\displaystyle J[u] = \int_{-1}^1 x^2u'^2\,dx" /> を、<InlineMath math="u(-1) = -1" />、<InlineMath math="u(1) = 1" /> の <InlineMath math="C^1" /> 級関数の中で考える。<InlineMath math="J \ge 0" /> である。<InlineMath math="u_n = \arctan(nx)/\arctan n" /> は条件を満たし、<InlineMath math="t = nx" /> と置換すると</p>
                <BlockMath math="\begin{aligned} J[u_n] &= \frac{1}{\arctan^2 n}\int_{-1}^1\frac{n^2x^2}{(1 + n^2x^2)^2}\,dx \\ &= \frac{1}{n\arctan^2 n}\int_{-n}^n\frac{t^2}{(1 + t^2)^2}\,dt \\ &\le \frac{\pi}{2n\arctan^2 n} \to 0 \end{aligned}" />
                <p>である（<InlineMath math="\displaystyle \int_{-\infty}^\infty t^2/(1 + t^2)^2\,dt = \pi/2" />）。よって下限は 0 である。しかし <InlineMath math="J[u] = 0" /> なら連続関数 <InlineMath math="x^2u'^2" /> が恒等的に 0 なので、<InlineMath math="x \ne 0" /> で <InlineMath math="u' = 0" />、連続性から <InlineMath math="u'" /> は恒等的に 0 となり、<InlineMath math="u" /> は定数である。これは <InlineMath math="u(-1) \ne u(1)" /> に反する。下限を達成する関数は存在しない。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>ワイエルシュトラスの例。<InlineMath math="u_n=\arctan(nx)/\arctan n" />（<InlineMath math="n=1,5,20" />）は許容関数で、<InlineMath math="J[u_n]\to0" /> だが、極限（破線）は許容関数でない。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">
                ワイエルシュトラスの例の最小化列は、原点で急に立ち上がる階段関数に近づきます。階段関数は <InlineMath math="C^1" /> 級ではないので、最小点はクラスの外に逃げてしまいます。
            </p>

            <ContentBox type="remark" title="解の存在の問題">
                <p>19 世紀半ば、リーマンらは「エネルギーは負にならないから最小点がある」として、ディリクレ積分の最小点の存在を当然視しました（ディリクレ原理、§8.1）。ワイエルシュトラスは 1870 年に上のような例でこの論法を批判しました。下に有界でも最小点があるとは限りません。この問題は、ヒルベルトが 1900 年に、最小化列の収束を直接示す「直接法」で解決しました。現代では、許容関数のクラスを広げたソボレフ空間で最小点の存在を示し、その後で滑らかさを確かめます（§8.3）。本コースでは主に、最小点が存在すると仮定したときに満たすべき条件を調べます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変分方向</h2>

            <p className="leading-relaxed">
                最小点の条件を調べるには、候補 <InlineMath math="u" /> を少しだけ動かして <InlineMath math="J" /> の変化を見ます。動かした関数も許容関数でなければならないので、端点では動かせません。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (変分方向)">
                <p><InlineMath math="\eta \in C^2[a, b]" /> で <InlineMath math="\eta(a) = \eta(b) = 0" /> を満たすものを<b>変分方向（variation）</b>といい、その全体を <InlineMath math="C^2_0[a, b]" /> と書く。<InlineMath math="u \in \mathcal{A}" />、<InlineMath math="\varepsilon \in \mathbb{R}" /> に対して、<InlineMath math="u + \varepsilon\eta" /> を <InlineMath math="u" /> の<b>変分</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (変分の具体例)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="u = x^2" />、<InlineMath math="\eta = \sin(\pi x)" /> とする。<InlineMath math="\eta(0) = \eta(1) = 0" /> なので <InlineMath math="\eta \in C^2_0[0, 1]" /> である。<InlineMath math="\varepsilon = 0.1" /> の変分は</p>
                <BlockMath math="u + 0.1\eta = x^2 + 0.1\sin(\pi x)" />
                <p>で、<InlineMath math="x = 0" /> で 0、<InlineMath math="x = 1" /> で 1 をとり、<InlineMath math="u" /> と同じ固定端条件を満たす。<InlineMath math="x = 1/2" /> での値は <InlineMath math="0.25" /> から <InlineMath math="0.35" /> に変わる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                変分で許容関数のクラスから出ないことは、次のようにまとめられます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (許容関数のクラスの構造)">
                <p><InlineMath math="u_0 \in \mathcal{A}" /> を一つ固定すると</p>
                <BlockMath math="\mathcal{A} = \{u_0 + \eta : \eta \in C^2_0[a, b]\}" />
                <p>である。特に、<InlineMath math="u \in \mathcal{A}" />、<InlineMath math="\eta \in C^2_0[a, b]" /> ならすべての <InlineMath math="\varepsilon" /> で <InlineMath math="u + \varepsilon\eta \in \mathcal{A}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in \mathcal{A}" /> なら <InlineMath math="\eta = u - u_0" /> は <InlineMath math="C^2" /> 級で、<InlineMath math="\eta(a) = \alpha - \alpha = 0" />、<InlineMath math="\eta(b) = \beta - \beta = 0" /> なので <InlineMath math="\eta \in C^2_0" /> であり、<InlineMath math="u = u_0 + \eta" /> である。逆に <InlineMath math="\eta \in C^2_0" /> なら <InlineMath math="u_0 + \eta" /> は <InlineMath math="C^2" /> 級で、端点の値は <InlineMath math="\alpha + 0" />、<InlineMath math="\beta + 0" /> なので <InlineMath math="\mathcal{A}" /> に属する。後半は、<InlineMath math="\varepsilon\eta \in C^2_0" /> と <InlineMath math="u + \varepsilon\eta = u_0 + (u - u_0 + \varepsilon\eta)" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                基準の関数 <InlineMath math="u_0" /> としては、最も簡単なものを選べます。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (基準の関数)">
                <p>端点 <InlineMath math="(a, \alpha)" />、<InlineMath math="(b, \beta)" /> を結ぶ 1 次関数</p>
                <BlockMath math="u_0(x) = \alpha + \frac{(\beta - \alpha)(x - a)}{b - a}" />
                <p>は <InlineMath math="C^2" /> 級で <InlineMath math="u_0(a) = \alpha" />、<InlineMath math="u_0(b) = \beta" /> なので <InlineMath math="\mathcal{A}" /> に属する。たとえば <InlineMath math="[0, 1]" />、<InlineMath math="\alpha = 0" />、<InlineMath math="\beta = 1" /> では <InlineMath math="u_0 = x" /> で、<InlineMath math="x^2 = x + (x^2 - x)" /> の <InlineMath math="x^2 - x" /> は <InlineMath math="C^2_0[0, 1]" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 1.2-1 から、<InlineMath math="\varepsilon \mapsto J[u + \varepsilon\eta]" /> は 1 変数の実数値関数になり、微積分の方法が使えます。
            </p>

            <ContentBox type="remark" title="有限次元とのアナロジー">
                <p>多変数関数 <InlineMath math="f" /> の点 <InlineMath math="x" /> での振る舞いは、方向 <InlineMath math="d" /> に沿った展開</p>
                <BlockMath math="f(x + \varepsilon d) = f(x) + \varepsilon\nabla f(x) \cdot d + O(\varepsilon^2)" />
                <p>で調べました。変分法でも同じように、変分方向 <InlineMath math="\eta" /> に沿って <InlineMath math="J[u + \varepsilon\eta]" /> を <InlineMath math="\varepsilon" /> で展開します。<InlineMath math="\varepsilon" /> の 1 次の係数が第一変分（§1.3）、2 次の係数が第二変分（Chapter 4）です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「許容関数のクラスと境界条件」を学びました。大切な点を次に整理します。続く §1.3 では「変分と第一変分」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>許容関数のクラスは、固定端条件を満たす <InlineMath math="C^2" /> 級関数の集合である。</li>
                    <li>下に有界な汎関数でも、最小点がクラスの中に存在するとは限らない（ワイエルシュトラスの例）。</li>
                    <li>変分方向は両端で 0 となる <InlineMath math="C^2" /> 級関数であり、変分 <InlineMath math="u + \varepsilon\eta" /> は許容関数のクラスにとどまる。</li>
                    <li>許容関数のクラスは、一つの許容関数に変分方向を加えたもの全体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
