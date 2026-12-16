import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_2 } from '../figures/Figures';

export default function KillingFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">等長変換群の元は、回転や平行移動のように連続的に動かせることがあります。その無限小の変化を表すベクトル場がキリング場です。本節では、キリング場を計量のリー微分で定義し、座標で書いた方程式を導きます。また、キリング場の全体がリー代数をなすことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キリング場の定義</h2>
            <p className="leading-relaxed">多様体論で、テンソル場のリー微分を、フローで引き戻したテンソル場の時間微分として定義しました。計量のリー微分が <InlineMath math="0" /> であるとは、フローが計量を変えないことのはずです。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (キリング場)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> のベクトル場 <InlineMath math="X" /> が次を満たすとき、<b>キリング場（Killing field）</b>、または<b>キリングベクトル場（Killing vector field）</b>という。</p>
                <BlockMath math="\mathcal{L}_Xg = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (ユークリッド平面のキリング場)">
                <p><InlineMath math="\mathbb{R}^2" />、<InlineMath math="g = dx\otimes dx + dy\otimes dy" /> で、平行移動の場 <InlineMath math="\partial_x" /> では、<InlineMath math="\mathcal{L}_{\partial_x}dx = d(1) = 0" /> などにより、<InlineMath math="\mathcal{L}_{\partial_x}g = 0" /> である。</p>
                <p>回転の場 <InlineMath math="X = -y\partial_x + x\partial_y" /> では、<InlineMath math="\mathcal{L}_Xdx = d(Xx) = -dy" />、<InlineMath math="\mathcal{L}_Xdy = d(Xy) = dx" /> なので、次を得る。</p>
                <BlockMath math="\mathcal{L}_Xg = -dy\otimes dx - dx\otimes dy + dx\otimes dy + dy\otimes dx = 0" />
                <p>一方、拡大の場 <InlineMath math="Z = x\partial_x + y\partial_y" /> では、<InlineMath math="\mathcal{L}_Zdx = dx" />、<InlineMath math="\mathcal{L}_Zdy = dy" /> で、<InlineMath math="\mathcal{L}_Zg = 2g \ne 0" /> なので、キリング場でない。</p>
            </ContentBox>
            <p className="leading-relaxed">この定義が、フローの言葉で言い換えられることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (キリング場とフロー)">
                <p><InlineMath math="X" /> のフローを <InlineMath math="\theta_t" /> とする。<InlineMath math="X" /> がキリング場であることと、すべての <InlineMath math="\theta_t" /> が（定義されている範囲で）局所等長写像であること、すなわち <InlineMath math="\theta_t^*g = g" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta_{t+s} = \theta_s\circ\theta_t" /> より <InlineMath math="\theta_{t+s}^*g = \theta_t^*(\theta_s^*g)" /> である。<InlineMath math="s" /> で微分して <InlineMath math="s = 0" /> とおくと、次を得る。</p>
                <BlockMath math="\frac{d}{dt}\,\theta_t^*g = \theta_t^*(\mathcal{L}_Xg)" />
                <p><InlineMath math="\mathcal{L}_Xg = 0" /> ならば右辺は <InlineMath math="0" /> なので、<InlineMath math="\theta_t^*g" /> は <InlineMath math="t" /> によらず、<InlineMath math="t = 0" /> での値 <InlineMath math="g" /> に等しい。逆に <InlineMath math="\theta_t^*g = g" /> ならば、左辺が <InlineMath math="0" /> なので <InlineMath math="t = 0" /> で <InlineMath math="\mathcal{L}_Xg = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、平行移動と回転を見ます。</p>

            <ContentBox type="example" title="Example 1.4-2 (平行移動と回転)">
                <p><InlineMath math="\mathbb{R}^n" /> で <InlineMath math="\partial_i" /> のフローは平行移動 <InlineMath math="x \mapsto x + te_i" /> で、これは Example 1.3-4 の等長変換である。また <InlineMath math="X = x^i\partial_j - x^j\partial_i" /> のフローは、<InlineMath math="(x^i,x^j)" /> 平面での角度 <InlineMath math="t" /> の回転で、直交行列による変換なので等長変換である。Proposition 1.4-1 より、これらはキリング場である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>平行移動と回転のキリング場。</>}>
                <Fig1_4_2 />
            </Figure>
            <p className="leading-relaxed">実際に条件を調べるには、フローを求めるより、座標での方程式を使うほうが簡単です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キリング方程式</h2>
            <p className="leading-relaxed">4-6 多様体論 の Theorem 5.4-2 は、共変テンソルのリー微分を、ベクトル場の括弧積で書いた公式でした。これを計量に適用します。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (キリング方程式)">
                <p>局所座標で <InlineMath math="X = X^k\partial_k" /> とする。<InlineMath math="\mathcal{L}_Xg" /> の成分は次で与えられる。</p>
                <BlockMath math="(\mathcal{L}_Xg)_{ij} = X^k\frac{\partial g_{ij}}{\partial x^k} + g_{kj}\frac{\partial X^k}{\partial x^i} + g_{ik}\frac{\partial X^k}{\partial x^j}" />
                <p>したがって <InlineMath math="X" /> がキリング場であることは、すべての <InlineMath math="i,j" /> でこの式が <InlineMath math="0" /> になることと同値である。これを<b>キリング方程式（Killing equation）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>4-6 多様体論 の Theorem 5.4-2 より、<InlineMath math="(\mathcal{L}_Xg)(Y,Z) = X(g(Y,Z)) - g([X,Y],Z) - g(Y,[X,Z])" /> である。<InlineMath math="Y = \partial_i" />、<InlineMath math="Z = \partial_j" /> を代入する。<InlineMath math="[X,\partial_i]f = X(\partial_if) - \partial_i(Xf) = -(\partial_iX^k)\partial_kf" /> なので <InlineMath math="[X,\partial_i] = -(\partial_iX^k)\partial_k" /> である。よって</p>
                <BlockMath math="(\mathcal{L}_Xg)_{ij} = X^k\partial_kg_{ij} + (\partial_iX^k)g_{kj} + (\partial_jX^k)g_{ik}" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">球面と上半平面で、キリング方程式を調べます。</p>

            <ContentBox type="example" title="Example 1.4-3 (球面上の判定)">
                <p><InlineMath math="S^2" /> で <InlineMath math="g = d\theta^2 + \sin^2\theta\,d\phi^2" /> とする。<InlineMath math="X = \partial_\phi" /> では <InlineMath math="X^k" /> が定数で、<InlineMath math="g_{ij}" /> が <InlineMath math="\phi" /> によらないので、すべての成分が <InlineMath math="0" /> である。よって <InlineMath math="\partial_\phi" /> はキリング場である（軸のまわりの回転）。一方 <InlineMath math="X = \partial_\theta" /> では</p>
                <BlockMath math="(\mathcal{L}_Xg)_{\phi\phi} = \partial_\theta(\sin^2\theta) = 2\sin\theta\cos\theta" />
                <p>は <InlineMath math="\theta \ne \pi/2" /> で <InlineMath math="0" /> でない。よって <InlineMath math="\partial_\theta" /> はキリング場でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (上半平面のキリング場)">
                <p><InlineMath math="\mathbb{H}^2" /> で <InlineMath math="g_{ij} = y^{-2}\delta_{ij}" /> とする。次の3つはキリング場である。</p>
                <p>(1) <InlineMath math="\partial_x" />：<InlineMath math="g_{ij}" /> が <InlineMath math="x" /> によらないので成立する。</p>
                <p>(2) <InlineMath math="x\partial_x + y\partial_y" />：<InlineMath math="X^k\partial_k(y^{-2}) = y\cdot(-2y^{-3}) = -2y^{-2}" /> で、<InlineMath math="\partial_iX^k = \delta_i^k" /> より残りの項の和は <InlineMath math="2y^{-2}\delta_{ij}" /> である。合計は <InlineMath math="0" /> になる。</p>
                <p>(3) <InlineMath math="X = (x^2-y^2)\partial_x + 2xy\,\partial_y" />：<InlineMath math="X^k\partial_k(y^{-2}) = -4xy^{-2}" /> である。<InlineMath math="\partial_xX^x = \partial_yX^y = 2x" />、<InlineMath math="\partial_xX^y = 2y" />、<InlineMath math="\partial_yX^x = -2y" /> より、<InlineMath math="(x,x)" /> 成分と <InlineMath math="(y,y)" /> 成分は <InlineMath math="-4xy^{-2} + 2y^{-2}\cdot 2x = 0" />、<InlineMath math="(x,y)" /> 成分は <InlineMath math="y^{-2}(2y-2y) = 0" /> となる。</p>
                <p>これらのフローは、順に平行移動、拡大、そして Proposition 1.3-3 の等長変換の1パラメータ族にあたる。</p>
            </ContentBox>
            <p className="leading-relaxed">キリング場の定義は線形条件なので、キリング場の全体は線形空間をなします。次に、括弧積で閉じていることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キリング場のリー代数</h2>
            <p className="leading-relaxed">リー括弧積は、2つのフローの非可換性を測りました。等長変換のフローを2つ合成して得られる動きも、等長変換の動きであるはずです。</p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (括弧積で閉じること)">
                <p><InlineMath math="X,Y" /> がキリング場ならば、<InlineMath math="[X,Y]" /> もキリング場である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>4-6 多様体論 の Theorem 5.4-2 より、<InlineMath math="X" /> がキリング場であることは、任意のベクトル場 <InlineMath math="A,B" /> に対して次が成り立つことと同値である。</p>
                <BlockMath math="X\,g(A,B) = g([X,A],B) + g(A,[X,B])" />
                <p><InlineMath math="Z = [X,Y]" /> とおく。<InlineMath math="Z\,g(A,B) = X(Y\,g(A,B)) - Y(X\,g(A,B))" /> に、<InlineMath math="X" /> と <InlineMath math="Y" /> の条件を2回ずつ使って展開する。</p>
                <BlockMath math="\begin{aligned} X(Y\,g(A,B)) &= g([X,[Y,A]],B) \\ &\quad + g([Y,A],[X,B]) \\ &\quad + g([X,A],[Y,B]) \\ &\quad + g(A,[X,[Y,B]]) \end{aligned}" />
                <p><InlineMath math="Y(X\,g(A,B))" /> は <InlineMath math="X" /> と <InlineMath math="Y" /> を入れ替えた式である。引くと、<InlineMath math="g([Y,A],[X,B])" /> と <InlineMath math="g([X,A],[Y,B])" /> の項は打ち消し合う。残りにヤコビ恒等式 <InlineMath math="[X,[Y,A]] - [Y,[X,A]] = [[X,Y],A]" /> を使うと</p>
                <BlockMath math="Z\,g(A,B) = g([Z,A],B) + g(A,[Z,B])" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果により、キリング場の全体はリー代数として扱えます。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (キリング場のリー代数)">
                <p><InlineMath math="(M,g)" /> のキリング場全体の集合を、リー括弧積とともに考えたものを、<b>キリング場のリー代数（Lie algebra of Killing fields）</b>といい、<InlineMath math="\mathfrak{kill}(M,g)" /> と書く。これは実線形空間で、括弧積は双線形、反対称で、ヤコビ恒等式（4-6 多様体論 の Proposition 4.4-2）を満たす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-5 (平面のキリング場)">
                <p><InlineMath math="\mathbb{R}^2" /> のキリング場 <InlineMath math="P = \partial_x" />、<InlineMath math="Q = \partial_y" />、<InlineMath math="R = x\partial_y - y\partial_x" /> の括弧積は次のとおりである。</p>
                <BlockMath math="\begin{aligned} [P,Q] &= 0, \\ [P,R] &= \partial_y = Q, \\ [Q,R] &= -\partial_x = -P \end{aligned}" />
                <p>よって <InlineMath math="\mathrm{span}\{P,Q,R\}" /> は括弧積で閉じた3次元のリー代数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-6 (球面のキリング場)">
                <p><InlineMath math="A" /> を <InlineMath math="(n+1)" /> 次の歪対称（わいたいしょう）行列とし、<InlineMath math="\mathbb{R}^{n+1}" /> 上のベクトル場 <InlineMath math="X_A(x) = Ax" /> を考える。<InlineMath math="\langle Ax,x\rangle = 0" /> なので、<InlineMath math="X_A" /> は <InlineMath math="S^n" /> に接する。フローは <InlineMath math="x \mapsto e^{tA}x" /> で、<InlineMath math="e^{tA} \in O(n+1)" /> である。Example 1.3-5 と Proposition 1.4-1 より、<InlineMath math="X_A|_{S^n}" /> は <InlineMath math="S^n" /> のキリング場である。</p>
                <p>成分で書くと <InlineMath math="X_A = \sum A_{ij}x^j\partial_i" /> で、<InlineMath math="x^i\partial_j - x^j\partial_i" /> が基底になる。直接計算すると <InlineMath math="[X_A,X_B] = X_{BA-AB}" /> となり、これらは <InlineMath math="n(n+1)/2" /> 次元のリー代数をなす。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、キリング場と保存量の関係に触れておきます。</p>

            <ContentBox type="remark" title="対称性と保存量">
                <p>ユークリッド空間のキリング場は、平行移動と回転です。物理では、平行移動対称性から運動量が、回転対称性から角運動量が保存されます。一般のリーマン多様体でも、キリング場 <InlineMath math="X" /> があると、測地線に沿って <InlineMath math="g(c',X)" /> が一定になります。これは §3.2 で示します。また、キリング場の空間の次元は <InlineMath math="n(n+1)/2" /> 以下で、<InlineMath math="\mathbb{R}^2" /> と <InlineMath math="S^n" /> の例は、この上限に達しています。この上限は §4.4 で示します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>キリング場は <InlineMath math="\mathcal{L}_Xg = 0" /> を満たすベクトル場で、フローが局所等長写像であることと同値である（Definition 1.4-1、Proposition 1.4-1）。</li>
                    <li>キリング方程式は <InlineMath math="X^k\partial_kg_{ij} + g_{kj}\partial_iX^k + g_{ik}\partial_jX^k = 0" /> である（Proposition 1.4-2）。</li>
                    <li>キリング場は括弧積で閉じ、リー代数 <InlineMath math="\mathfrak{kill}(M,g)" /> をなす（Proposition 1.4-3、Definition 1.4-2）。</li>
                    <li><InlineMath math="\mathbb{R}^2" /> では3次元、<InlineMath math="S^n" /> では <InlineMath math="n(n+1)/2" /> 次元のキリング場がある（Example 1.4-5、Example 1.4-6）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
