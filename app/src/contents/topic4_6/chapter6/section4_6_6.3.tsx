import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExteriorDerivative() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関数の微分 <InlineMath math="df" /> は1次形式でした。同じように、<InlineMath math="k" />-形式を微分して <InlineMath math="(k+1)" />-形式を作れます。勾配・回転・発散は、すべてこの1つの操作の現れです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトル解析には、勾配、回転、発散という3種類の微分がありました。それぞれ別の式で定義されますが、背後には共通の構造があります。</p>
            <p className="leading-relaxed">微分形式を使うと、それが1つになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">外微分の特徴づけ</h2>

            <ContentBox type="theorem" title="Theorem 6.3-1 (外微分の存在と一意性)">
                <p>次を満たす <InlineMath math="\mathbb{R}" /> 線形写像 <InlineMath math="d : \Omega^k(M) \to \Omega^{k+1}(M)" />（<InlineMath math="k \ge 0" />）がただ1組存在する。</p>
                <p>(1) 関数 <InlineMath math="f" /> に対し、<InlineMath math="df" /> は関数の微分である。</p>
                <p>(2) <InlineMath math="\omega \in \Omega^k(M)" /> に対して次が成り立つ。</p>
                <BlockMath math="d(\omega \wedge \eta) = d\omega \wedge \eta + (-1)^k\omega \wedge d\eta" />
                <p>(3) <InlineMath math="d \circ d = 0" /> が成り立つ。</p>
                <p>これを<b>外微分（exterior derivative）</b>という。局所座標では次の式になる。</p>
                <BlockMath math="d\Bigl(\sum_I\omega_I\,dx^I\Bigr) = \sum_Id\omega_I \wedge dx^I" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず座標近傍で、上の式を定義として性質を確かめる。(1) は明らかである。(2) は <InlineMath math="\omega = f\,dx^I" />、<InlineMath math="\eta = g\,dx^J" /> について、<InlineMath math="d(fg) = g\,df + f\,dg" /> と、<InlineMath math="dg" /> を <InlineMath math="dx^I" /> の前に移す符号 <InlineMath math="(-1)^k" /> から従う。(3) は</p>
                <BlockMath math="d(df) = \sum_{i,j}\partial_j\partial_if\, dx^j \wedge dx^i = 0" />
                <p>（偏微分の順序交換と反対称性）と (2) による。次に一意性を示す。性質を満たす <InlineMath math="d" /> は局所的である。実際、<InlineMath math="p" /> の近くで <InlineMath math="\omega = 0" /> なら、<InlineMath math="p" /> で <InlineMath math="1" /> の切断関数 <InlineMath math="\rho" /> で <InlineMath math="\rho\omega = 0" /> となり、(2) より <InlineMath math="(d\omega)_p = 0" /> である。よって座標関数を全体に広げて (1)(2)(3) を使うと、<InlineMath math="d(dx^I) = 0" /> から座標の式が従う。したがって座標の式はチャートによらず、全体の <InlineMath math="d" /> が定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3次元で、外微分がどんな演算になるかを計算します。</p>

            <ContentBox type="example" title="Example 6.3-1 (ベクトル解析の演算)">
                <p><InlineMath math="\mathbb{R}^3" /> で <InlineMath math="\omega = P\,dx + Q\,dy + R\,dz" /> とすると</p>
                <BlockMath math="\begin{aligned} d\omega &= (R_y - Q_z)\,dy \wedge dz \\ &\quad + (P_z - R_x)\,dz \wedge dx \\ &\quad + (Q_x - P_y)\,dx \wedge dy \end{aligned}" />
                <p>で、係数は回転の成分である。2-形式の <InlineMath math="d" /> は発散を、関数の <InlineMath math="d" /> は勾配を与える。<InlineMath math="d \circ d = 0" /> は、勾配の回転と回転の発散が <InlineMath math="0" /> という公式である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed"><InlineMath math="d" /> を2回続けると <InlineMath math="0" /> になるという性質は、偏微分の順序交換から来ています。3次元では、勾配の回転が <InlineMath math="0" />、回転の発散が <InlineMath math="0" /> という2つの公式にあたります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">座標によらない公式</h2>
            <p className="leading-relaxed">低い次数では、ベクトル場を使った式が便利です。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (1次形式の外微分)">
                <p><InlineMath math="\omega \in \Omega^1(M)" /> とベクトル場 <InlineMath math="X, Y" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} d\omega(X,Y) &= X(\omega(Y)) - Y(\omega(X)) \\ &\quad - \omega([X,Y]) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所的に <InlineMath math="\omega = f\,dg" /> の形の和なので、この形で示せばよい。左辺は <InlineMath math="(df \wedge dg)(X,Y) = (Xf)(Yg) - (Yf)(Xg)" /> である。右辺は <InlineMath math="X(f\,Yg) - Y(f\,Xg) - f\,[X,Y]g" /> で、展開すると同じ式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">座標を使わない公式は、外微分が座標の選び方によらないことを直接示します。括弧積の項は、ベクトル場自体が場所によって変わる効果を打ち消しています。</p>
            <p className="leading-relaxed">実際の計算では、係数の関数を微分して、対応する <InlineMath math="dx^i" /> を左から掛けます。交代性によって多くの項が消え、残る項が結果になります。順序と符号に注意してください。</p>

            <p className="leading-relaxed">角の形式の外微分を計算します。</p>

            <ContentBox type="example" title="Example 6.3-2 (角の形式は閉)">
                <p><InlineMath math="\omega_\theta = (x\,dy - y\,dx)/(x^2+y^2)" /> の係数を <InlineMath math="P = -y/r^2" />、<InlineMath math="Q = x/r^2" /> とすると</p>
                <BlockMath math="Q_x = P_y = \frac{y^2 - x^2}{(x^2+y^2)^2}" />
                <p>なので <InlineMath math="d\omega_\theta = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="d\omega = 0" /> の形式を<b>閉形式（closed form）</b>、<InlineMath math="\omega = d\eta" /> と書ける形式を<b>完全形式（exact form）</b>といいます。<InlineMath math="d \circ d = 0" /> より、完全形式は閉形式です。逆が成り立たないことは、Example 5.2-3 と Example 6.3-2 の <InlineMath math="\omega_\theta" /> が示しています。</p>

            <ContentBox type="remark" title="マクスウェル方程式">
                <p>時空の上の電磁場は2-形式 <InlineMath math="F" /> で表され、マクスウェル方程式の半分は <InlineMath math="dF = 0" /> という1つの式になります。局所的に <InlineMath math="F = dA" /> と書ける <InlineMath math="A" /> が電磁ポテンシャルです。<InlineMath math="A" /> に <InlineMath math="df" /> を加えても <InlineMath math="F" /> が変わらないことが、ゲージ自由度です。</p>
            </ContentBox>
            <p className="leading-relaxed">閉形式と完全形式の違いは、空間の形を調べる手がかりになります。次節では、外微分が写像による引き戻しと両立することを確かめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>外微分は、積の法則と <InlineMath math="d \circ d = 0" /> で一意に定まる（Theorem 6.3-1）。</li>
                    <li>勾配・回転・発散は外微分の座標表示である（Example 6.3-1）。</li>
                    <li>1次形式の外微分は、括弧積を使って表せる（Proposition 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
