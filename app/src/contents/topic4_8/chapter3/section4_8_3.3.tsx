import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_2 } from '../figures/Figures';

export default function StableManifoldTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">線形系では、安定部分空間は、時間とともに原点に収束する点の全体でした。非線形系の双曲型平衡点にも、同じ性質をもつ曲面があり、安定多様体とよばれます。本節では、安定集合と不安定集合を定義し、安定多様体定理を述べ、証明の骨格を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安定集合と不安定集合</h2>
            <p className="leading-relaxed">以下、<InlineMath math="\varphi^t" /> を <InlineMath math="C^1" /> 級のベクトル場 <InlineMath math="f" /> の流れとし、<InlineMath math="p" /> を平衡点とします。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (安定集合・不安定集合)">
                <p>平衡点 <InlineMath math="p" /> に対し、次の集合をそれぞれ <InlineMath math="p" /> の<b>安定集合（stable set）</b>、<b>不安定集合（unstable set）</b>という。</p>
                <BlockMath math="\begin{aligned} W^s(p) &= \{x : \varphi^t(x)\to p\ (t\to+\infty)\}, \\ W^u(p) &= \{x : \varphi^t(x)\to p\ (t\to-\infty)\} \end{aligned}" />
                <p><InlineMath math="p" /> の近傍 <InlineMath math="N" /> に対し、<InlineMath math="W^s_{N}(p) = \{x\in N : \varphi^t(x)\in N\ (t\ge0),\ \varphi^t(x)\to p\}" /> を<b>局所安定集合</b>という。局所不安定集合 <InlineMath math="W^u_N(p)" /> も、時間を逆にして同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (非線形の鞍点)">
                <p><InlineMath math="\dot x = -x,\ \dot y = y+x^2" /> を考える。原点での線形化は <InlineMath math="A = \mathrm{diag}(-1,1)" /> で、<InlineMath math="E^s" /> は <InlineMath math="x" /> 軸、<InlineMath math="E^u" /> は <InlineMath math="y" /> 軸である。解は次のとおりである。</p>
                <BlockMath math="x(t) = x_0e^{-t}, \qquad y(t) = \Bigl(y_0+\frac{x_0^2}{3}\Bigr)e^t - \frac{x_0^2}{3}e^{-2t}" />
                <p>これが <InlineMath math="t\to\infty" /> で <InlineMath math="0" /> に収束するのは <InlineMath math="y_0+x_0^2/3 = 0" /> のときに限るので、<InlineMath math="W^s(0) = \{y = -x^2/3\}" /> であり、これは <InlineMath math="E^s" /> に原点で接する放物線である。<InlineMath math="t\to-\infty" /> で <InlineMath math="0" /> に収束するのは <InlineMath math="x_0 = 0" /> のときで、<InlineMath math="W^u(0) = E^u" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安定多様体定理</h2>
            <p className="leading-relaxed">Example 3.3-1 のように、安定集合は、線形化の安定部分空間に接する曲面になります。この一般的な事実が、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (安定多様体定理)">
                <p><InlineMath math="p" /> を、<InlineMath math="C^k" /> 級（<InlineMath math="k\ge1" />）のベクトル場の双曲型平衡点とし、<InlineMath math="E^s,E^u" /> を <InlineMath math="Df(p)" /> の安定・不安定部分空間とする。このとき <InlineMath math="p" /> の近傍 <InlineMath math="N" /> があって、<InlineMath math="W^s_N(p)" /> と <InlineMath math="W^u_N(p)" /> は、次を満たす。</p>
                <p>(1) <InlineMath math="W^s_N(p)" /> は、<InlineMath math="p" /> で <InlineMath math="E^s" /> に接する <InlineMath math="C^k" /> 級の埋め込まれた円板で、<InlineMath math="\dim W^s_N(p) = \dim E^s" /> である。</p>
                <p>(2) <InlineMath math="W^u_N(p)" /> は、<InlineMath math="p" /> で <InlineMath math="E^u" /> に接する <InlineMath math="C^k" /> 級の埋め込まれた円板である。</p>
                <p>(3) <InlineMath math="W^s_N(p)" /> の点の解は、指数的に <InlineMath math="p" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>一般性を失わず <InlineMath math="p = 0" /> とし、座標を <InlineMath math="\mathbb{R}^n = E^s\oplus E^u" /> に選んで、<InlineMath math="f(x) = Ax+g(x)" />、<InlineMath math="A = \mathrm{diag}(A_s,A_u)" /> と書く。ここで <InlineMath math="g(0) = 0,\ Dg(0) = 0" /> である。<InlineMath math="g" /> を原点の近傍の外で打ち切り、<InlineMath math="g" /> のリプシッツ定数を小さな <InlineMath math="\varepsilon" /> にする。Proposition 3.1-1 の指数評価の定数 <InlineMath math="C,a" /> をとる。</p>
                <p>解 <InlineMath math="x(t) = (u(t),v(t))" /> が <InlineMath math="t\ge0" /> で有界であるための条件は、変数変化の公式により、次の積分方程式で与えられる（<InlineMath math="\xi\in E^s" />）。</p>
                <BlockMath math="\begin{aligned} u(t) &= e^{tA_s}\xi + \int_0^te^{(t-s)A_s}g_s(u,v)\,ds, \\ v(t) &= -\int_t^\infty e^{(t-s)A_u}g_u(u,v)\,ds \end{aligned}" />
                <p>重みつきノルム <InlineMath math="\displaystyle \sup_{t\ge0}e^{at/2}|x(t)|" /> をもつ空間で、この右辺の写像は、<InlineMath math="C\varepsilon/a" /> に比例する定数で縮小になる。したがって <InlineMath math="\varepsilon" /> が小さいとき縮小写像の原理（2-6 微分方程式I の Theorem 2.4-1）により、各 <InlineMath math="\xi" /> に対し有界な解 <InlineMath math="x(t;\xi)" /> がただ1つ決まる。<InlineMath math="h(\xi) = v(0;\xi)" /> とおくと、<InlineMath math="W^s_N(0)" /> はグラフ <InlineMath math="\{(\xi,h(\xi))\}" /> である。</p>
                <p>パラメータ <InlineMath math="\xi" /> に関する縮小写像の滑らかな依存性から <InlineMath math="h" /> は <InlineMath math="C^k" /> 級で、<InlineMath math="h(0) = 0" />、<InlineMath math="Dh(0) = 0" /> である（<InlineMath math="Dg(0) = 0" /> による）。重みつきノルムの評価から解は指数的に <InlineMath math="0" /> に収束する。不安定多様体は、時間を反転して <InlineMath math="E^s" /> と <InlineMath math="E^u" /> の役割を入れ替えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">減衰のない振り子で、安定・不安定多様体を具体的に求めます。</p>

            <ContentBox type="example" title="Example 3.3-2 (振り子の鞍点の安定・不安定多様体)">
                <p><InlineMath math="\dot x = y,\ \dot y = -\sin x" /> は、エネルギー <InlineMath math="H = y^2/2-\cos x" /> を保存する。鞍点 <InlineMath math="(\pi,0)" /> でのエネルギーは <InlineMath math="H = 1" /> で、この準位集合は <InlineMath math="y^2 = 2(1+\cos x) = 4\cos^2(x/2)" />、すなわち <InlineMath math="y = \pm2\cos(x/2)" /> である。<InlineMath math="Df(\pi,0) = \begin{pmatrix}0&1\\1&0\end{pmatrix}" /> の固有値 <InlineMath math="-1,\ 1" /> の固有ベクトルは <InlineMath math="(1,-1)" /> と <InlineMath math="(1,1)" /> で、<InlineMath math="y = 2\cos(x/2)" /> の <InlineMath math="x = \pi" /> での傾き <InlineMath math="-\sin(\pi/2) = -1" /> は <InlineMath math="E^s" /> の方向に一致する。実際、<InlineMath math="y = 2\cos(x/2)" /> の上では、<InlineMath math="x<\pi" /> で <InlineMath math="\dot x = y>0" />、<InlineMath math="x>\pi" /> で <InlineMath math="\dot x<0" /> となり、解は <InlineMath math="(\pi,0)" /> に近づく。よってこの曲線が <InlineMath math="W^s" /> で、同様に <InlineMath math="y = -2\cos(x/2)" /> が <InlineMath math="W^u" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>振り子の相図と鞍点の安定・不安定多様体。</>}>
                <Fig3_3_2 />
            </Figure>

            <p className="leading-relaxed">局所的な多様体を、流れで引き延ばして、大域的な安定集合を得ます。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (大域的な安定集合)">
                <p>Theorem 3.3-1 の記号で、<InlineMath math="\varphi^t" /> が <InlineMath math="t\in\mathbb{R}" /> で定義されるとき、次が成り立つ。</p>
                <BlockMath math="W^s(p) = \bigcup_{t\ge0}\varphi^{-t}\bigl(W^s_N(p)\bigr)" />
                <p>特に <InlineMath math="W^s(p)" /> は、<InlineMath math="\dim E^s" /> 次元の、単射的にはめ込まれた部分多様体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x\in W^s(p)" /> なら、<InlineMath math="\varphi^t(x)\to p" /> より、ある <InlineMath math="T" /> 以降 <InlineMath math="\varphi^t(x)\in N" /> となるので <InlineMath math="\varphi^T(x)\in W^s_N(p)" /> で、<InlineMath math="x\in\varphi^{-T}(W^s_N(p))" /> である。逆の包含は、<InlineMath math="y\in W^s_N(p)" /> なら <InlineMath math="\varphi^t(\varphi^{-T}(y))\to p" /> となることから従う。各 <InlineMath math="\varphi^{-t}" /> は微分同相写像なので、<InlineMath math="\varphi^{-t}(W^s_N(p))" /> は埋め込まれた円板で、これらは <InlineMath math="t" /> とともに増加する。この増加する円板の和が <InlineMath math="W^s(p)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散時間の安定多様体</h2>
            <p className="leading-relaxed">写像の場合にも、同じ定理が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (不動点の安定多様体定理)">
                <p><InlineMath math="F" /> を <InlineMath math="C^k" /> 級の微分同相写像とし、<InlineMath math="p" /> をその双曲型不動点とする。このとき、<InlineMath math="p" /> の近傍 <InlineMath math="N" /> で、<InlineMath math="W^s_N(p) = \{x\in N : F^n(x)\in N\ (n\ge0),\ F^n(x)\to p\}" /> が、<InlineMath math="p" /> で <InlineMath math="E^s" /> に接する <InlineMath math="C^k" /> 級の埋め込まれた円板となる。<InlineMath math="W^u_N(p)" /> も同様に <InlineMath math="E^u" /> に接する円板である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>Theorem 3.3-1 の証明の連続時間の積分を、離散時間の和に置き換える。<InlineMath math="DF(p) = \mathrm{diag}(L_s,L_u)" /> として、<InlineMath math="F = L+G" /> と書き、<InlineMath math="G" /> を打ち切って、リプシッツ定数を小さくする。有界な軌道 <InlineMath math="x_n = (u_n,v_n)" /> は、次の関係式を満たす。</p>
                <BlockMath math="\begin{aligned} u_n &= L_s^n\xi + \sum_{k=0}^{n-1}L_s^{n-1-k}G_s(x_k), \\ v_n &= -\sum_{k=n}^\infty L_u^{n-1-k}G_u(x_k) \end{aligned}" />
                <p>重みつきノルムで縮小写像の原理を適用すれば、<InlineMath math="v_0 = h(\xi)" /> のグラフとして局所安定多様体が得られる。滑らかさと接性は、連続時間の場合と同じ議論による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">写像の場合の例を見ます。</p>

            <ContentBox type="example" title="Example 3.3-3 (写像の安定多様体)">
                <p><InlineMath math="F(x,y) = (x/2,\ 2y+x^2)" /> を考える。<InlineMath math="DF(0) = \mathrm{diag}(1/2,2)" /> で、原点は双曲型不動点である。<InlineMath math="x_n = x_0/2^n" /> で、<InlineMath math="y_{n+1} = 2y_n+x_n^2" /> より <InlineMath math="\displaystyle y_n/2^n = y_0+\sum_{k=0}^{n-1}x_k^2/2^{k+1}" /> である。<InlineMath math="x_k^2/2^{k+1} = x_0^2\,8^{-k}/2" /> なので、和は <InlineMath math="n\to\infty" /> で <InlineMath math="(x_0^2/2)(8/7) = 4x_0^2/7" /> に収束する。<InlineMath math="y_n\to0" /> であるための条件は <InlineMath math="y_0 = -4x_0^2/7" /> で、<InlineMath math="W^s(0) = \{y = -4x^2/7\}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、安定多様体の意味を整理します。</p>

            <ContentBox type="remark" title="安定多様体が決める軌道の枠組み">
                <p>安定多様体と不安定多様体は、鞍点の近くの軌道を2つのグループに分ける境界の役割をもちます。鞍点の近傍に入った軌道は、安定多様体の近くでは鞍点に近づき、不安定多様体の近くで離れます。次の節で述べるハートマン＝グロブマンの定理は、この様子が、線形化と位相的に同じであることを保証します。また、安定多様体と不安定多様体が交わると、第6章で調べるホモクリニック点が生じ、カオスの源泉になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>安定集合・不安定集合は、平衡点に収束する点の集合である（Definition 3.3-1）。</li>
                    <li>双曲型平衡点の局所安定集合は、安定部分空間に接する滑らかな円板で、大域的な安定集合はそれを流れで引き延ばした部分多様体である（Theorem 3.3-1、Corollary 3.3-1）。</li>
                    <li>写像の双曲型不動点についても、同様の安定多様体定理が成り立つ（Theorem 3.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
