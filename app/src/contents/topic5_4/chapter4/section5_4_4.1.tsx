import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EnergyHarmonicMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">実数値の調和関数は、ディリクレ積分 <InlineMath math="\frac12\int|\nabla u|^2" /> の臨界点として特徴づけられました。測地線は、曲線のエネルギー <InlineMath math="\frac12\int|\gamma'|^2" /> の臨界点です。極小曲面も、前の章で見たように、エネルギーの臨界点（共形的な場合）でした。これらはすべて、「リーマン多様体の間の写像のエネルギー」の臨界点という、1 つの枠組みに入ります。この臨界点が、調和写像です。</p>

            <p className="leading-relaxed">この節では、リーマン多様体 <InlineMath math="(M, g)" /> から <InlineMath math="(N, h)" /> への写像 <InlineMath math="f" /> に対し、微分 <InlineMath math="df" /> の大きさからエネルギーを定義し、その第一変分から、調和写像の方程式（テンション場が <InlineMath math="0" /> になること）を導きます。次に、調和関数、測地線、極小曲面、球面への調和写像が、すべて調和写像として捉えられることを確かめます。以下、<InlineMath math="M" /> は閉じた向きづけられた <InlineMath math="m" /> 次元リーマン多様体、<InlineMath math="(N, h)" /> は <InlineMath math="n" /> 次元リーマン多様体、<InlineMath math="f: M \to N" /> は滑らかな写像とし、<InlineMath math="\langle\cdot, \cdot\rangle" /> は <InlineMath math="h" /> による内積です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像のエネルギー</h2>

            <p className="leading-relaxed">写像 <InlineMath math="f" /> の微分 <InlineMath math="df" /> は、各点 <InlineMath math="x \in M" /> で、線形写像 <InlineMath math="df_x: T_xM \to T_{f(x)}N" /> です。その大きさを、<InlineMath math="M" /> の正規直交基底 <InlineMath math="\{e_a\}" /> を使って測ります。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (エネルギー密度とエネルギー)">
                <p><InlineMath math="f: (M, g) \to (N, h)" /> に対し、<InlineMath math="M" /> の正規直交基底 <InlineMath math="\{e_a\}" /> をとり、<b>エネルギー密度（energy density）</b>を、次で定める。</p>
                <BlockMath math="e(f) = \frac{1}{2}|df|^2 = \frac{1}{2}\sum_{a=1}^m\bigl\langle df(e_a), df(e_a)\bigr\rangle" />
                <p><b>エネルギー（energy）</b>を、<InlineMath math="\displaystyle E(f) = \displaystyle\int_Me(f)\,\mathrm{vol}_g" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (円周から円周への写像と恒等写像)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> から <InlineMath math="S^1" /> への写像 <InlineMath math="f_k(\theta) = k\theta" />（<InlineMath math="k" /> は整数）では、<InlineMath math="|df|^2 = k^2" /> で、<InlineMath math="E(f_k) = \dfrac{1}{2}\cdot k^2\cdot2\pi = \pi k^2" /> である。</p>
                <p>単位球面 <InlineMath math="S^2" /> の恒等写像 <InlineMath math="\mathrm{id}" /> では、<InlineMath math="|d\,\mathrm{id}|^2 = 1 + 1 = 2" /> で、<InlineMath math="E(\mathrm{id}) = \dfrac{1}{2}\cdot2\cdot4\pi = 4\pi" /> である。また、<InlineMath math="N = \mathbb{R}" /> のとき、<InlineMath math="E(f) = \dfrac{1}{2}\displaystyle\int|\nabla f|^2" /> で、ディリクレ積分である。</p>
            </ContentBox>

            <p className="leading-relaxed">エネルギーの第一変分を計算するには、<InlineMath math="df" /> を微分する必要があります。<InlineMath math="df(X)" /> は、<InlineMath math="f^*TN" /> の切断なので、<InlineMath math="N" /> のレビ＝チビタ接続から、<InlineMath math="f^*TN" /> 上の接続（引き戻し接続）を作ります。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (引き戻し接続・第二基本形式・テンション場)">
                <p><InlineMath math="f^*TN" />（4-7 微分幾何II の Definition 7.1-2）の切断 <InlineMath math="V" /> と、<InlineMath math="X \in T_xM" /> に対し、<b>引き戻し接続（pullback connection）</b> <InlineMath math="\nabla^f" /> を、次の性質で定める。<InlineMath math="N" /> のベクトル場 <InlineMath math="Z" /> に対し、切断 <InlineMath math="Z \circ f" /> では、次が成り立つ。</p>
                <BlockMath math="\nabla^f_X(Z \circ f) = \nabla^N_{df(X)}Z" />
                <p><InlineMath math="df" /> を、<InlineMath math="T^*M \otimes f^*TN" /> の切断とみなし、<InlineMath math="M" /> のレビ＝チビタ接続と <InlineMath math="\nabla^f" /> から、<InlineMath math="df" /> の共変微分を、次で定め、<InlineMath math="f" /> の<b>第二基本形式</b>という。</p>
                <BlockMath math="(\nabla df)(X, Y) = \nabla^f_X\bigl(df(Y)\bigr) - df\bigl(\nabla^M_XY\bigr)" />
                <p>そのトレース <InlineMath math="\displaystyle \tau(f) = \displaystyle\sum_a(\nabla df)(e_a, e_a)" /> を、<InlineMath math="f" /> の<b>テンション場（tension field）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (ユークリッド空間への写像と曲線)">
                <p><InlineMath math="N = \mathbb{R}^K" />（平坦）のとき、<InlineMath math="\nabla^f" /> は成分ごとの微分で、<InlineMath math="(\nabla df)(X, Y) = X(Yf) - (\nabla_XY)f" /> は、成分関数のヘッセ形式なので、<InlineMath math="\tau(f) = \Delta_Mf" />（各成分のラプラシアン）である。</p>
                <p><InlineMath math="M = [0, 1]" />（座標 <InlineMath math="t" />）のとき、<InlineMath math="\tau(\gamma) = \nabla^\gamma_{\partial_t}\gamma' = \dfrac{D\gamma'}{dt}" /> で、測地線方程式の左辺である。たとえば、<InlineMath math="N = S^2" /> の大円 <InlineMath math="\gamma(t) = (\cos t, \sin t, 0)" /> では、<InlineMath math="\gamma'' = -\gamma" /> は <InlineMath math="\gamma" /> に平行（法成分のみ）で、接成分 <InlineMath math="\tau = (\gamma'')^T = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">第二基本形式は、<InlineMath math="X" /> と <InlineMath math="Y" /> について対称です。これは、<InlineMath math="N" /> のレビ＝チビタ接続がねじれをもたないことによります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (第二基本形式の対称性)">
                <p><InlineMath math="(\nabla df)(X, Y) = (\nabla df)(Y, X)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(\nabla df)(X, Y) - (\nabla df)(Y, X) = \nabla^f_X(df(Y)) - \nabla^f_Y(df(X)) - df([X, Y])" /> である（<InlineMath math="M" /> のレビ＝チビタ接続はねじれがない）。局所座標で、<InlineMath math="X = \partial_i" />、<InlineMath math="Y = \partial_j" /> とすると、<InlineMath math="[X, Y] = 0" /> で、<InlineMath math="\nabla^f_{\partial_i}(df(\partial_j)) = \nabla^N_{\partial_i}\partial_jf" />（<InlineMath math="\partial_jf = df(\partial_j)" /> を <InlineMath math="N" /> の座標で書いたもの）である。<InlineMath math="N" /> の座標で、<InlineMath math="\nabla^f_{\partial_i}\partial_jf^\gamma = \partial_i\partial_jf^\gamma + \Gamma^\gamma_{\alpha\beta}\partial_if^\alpha\partial_jf^\beta" /> で、<InlineMath math="i" /> と <InlineMath math="j" /> について対称（<InlineMath math="\Gamma^\gamma_{\alpha\beta}" /> が下の添字で対称）なので、差は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第一変分公式を示します。変分 <InlineMath math="f_t" /> に対し、変分ベクトル場 <InlineMath math="V = \partial_tf_t|_{t=0}" /> は、<InlineMath math="f^*TN" /> の切断です。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (エネルギーの第一変分公式)">
                <p><InlineMath math="f_t: M \to N" /> を、<InlineMath math="f_0 = f" /> の滑らかな変分とし、<InlineMath math="V = \partial_tf_t|_{t=0}" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}\Big|_{t=0}E(f_t) = -\int_M\bigl\langle\tau(f), V\bigr\rangle\,\mathrm{vol}_g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \dfrac{d}{dt}\dfrac{1}{2}|df_t|^2 = \sum_a\bigl\langle\nabla^f_{\partial_t}\,df(e_a), df(e_a)\bigr\rangle" /> である。<InlineMath math="[\partial_t, e_a] = 0" /> で、第二基本形式の対称性（Proposition 4.1-1 を <InlineMath math="M \times (-\varepsilon, \varepsilon)" /> の写像 <InlineMath math="(x, t) \mapsto f_t(x)" /> に適用）から、<InlineMath math="\nabla^f_{\partial_t}df(e_a) = \nabla^f_{e_a}V" /> なので、これは <InlineMath math="\displaystyle \sum_a\langle\nabla^f_{e_a}V, df(e_a)\rangle" /> である。</p>
                <p><InlineMath math="M" /> の 1 次微分形式 <InlineMath math="\theta(X) = \langle V, df(X)\rangle" /> を考える。<InlineMath math="\theta" /> の発散（<InlineMath math="\theta" /> に双対なベクトル場の発散）は、<InlineMath math="e_a" /> を、点 <InlineMath math="x" /> で <InlineMath math="\nabla^Me_a = 0" /> となる正規直交フレームとすると、次のように計算できる。</p>
                <BlockMath math="\begin{aligned}\mathrm{div}\,\theta &= \sum_ae_a\langle V, df(e_a)\rangle \\ &= \sum_a\langle\nabla^f_{e_a}V, df(e_a)\rangle + \bigl\langle V, \tau(f)\bigr\rangle\end{aligned}" />
                <p>したがって、<InlineMath math="\displaystyle \sum_a\langle\nabla^f_{e_a}V, df(e_a)\rangle = \mathrm{div}\,\theta - \langle V, \tau(f)\rangle" /> である。<InlineMath math="M" /> は閉じているので、発散定理（4-7 微分幾何II の Theorem 2.4-1）により、<InlineMath math="\displaystyle\int\mathrm{div}\,\theta = 0" /> で、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第一変分公式から、エネルギーの臨界点は、テンション場が <InlineMath math="0" /> になる写像です。これを調和写像と定めます。</p>

            <ContentBox type="definition" title="Definition 4.1-3 (調和写像)">
                <p><InlineMath math="\tau(f) = 0" /> を満たす写像 <InlineMath math="f: (M, g) \to (N, h)" /> を、<b>調和写像（harmonic map）</b>という。この方程式を、調和写像方程式という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (調和写像の例)">
                <p>定数写像は、<InlineMath math="df = 0" /> で、<InlineMath math="\tau = 0" /> なので調和である。<InlineMath math="N = \mathbb{R}" /> なら、<InlineMath math="\tau(f) = \Delta f" /> なので、調和写像は調和関数である。<InlineMath math="M = S^1" /> なら、<InlineMath math="\tau(f) = \nabla^f_{\partial_t}f'" /> なので、調和写像は、定速の測地線（Example 4.1-2）である。</p>
                <p>等長写像 <InlineMath math="\phi: M \to N" /> は、<InlineMath math="\nabla df = 0" />（<InlineMath math="\phi^*h = g" /> で、<InlineMath math="\nabla^f = \nabla^M" /> に沿って <InlineMath math="df" /> が平行）なので、調和である。たとえば、<InlineMath math="S^2" /> の恒等写像（Example 4.1-1）は、<InlineMath math="E = 4\pi" /> の調和写像である。</p>
            </ContentBox>

            <p className="leading-relaxed">部分多様体の埋め込みと極小性、球面への調和写像を、方程式として書き下します。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (等長はめ込みと球面への写像)">
                <p>(1) <InlineMath math="\iota: M^m \to N" /> が、等長はめ込み（<InlineMath math="\iota^*h = g" />）のとき、<InlineMath math="\tau(\iota) = m\vec{H}" /> である。特に、<InlineMath math="\iota" /> が調和であることは、<InlineMath math="\iota(M)" /> が極小部分多様体であることと同値である。</p>
                <p>(2) <InlineMath math="N \subset \mathbb{R}^K" /> を、<InlineMath math="\mathbb{R}^K" /> の部分多様体（誘導計量）とするとき、<InlineMath math="f: M \to N" /> に対し、<InlineMath math="\tau(f) = (\Delta_Mf)^T" />（<InlineMath math="\Delta_Mf" /> の <InlineMath math="N" /> の接空間への射影）である。</p>
                <p>(3) <InlineMath math="N = S^n \subset \mathbb{R}^{n+1}" />（単位球面）のとき、調和写像方程式は、次と同値である。</p>
                <BlockMath math="\Delta_Mf + |df|^2f = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 等長はめ込みでは、<InlineMath math="df(Y) = Y" /> とみなせ、<InlineMath math="\nabla^f_X(df(Y)) = \nabla^N_XY" />（<InlineMath math="Y" /> を <InlineMath math="N" /> のベクトル場に延長）なので、<InlineMath math="(\nabla df)(X, Y) = \nabla^N_XY - \nabla^M_XY = \mathrm{II}(X, Y)" />（第二基本形式）で、トレースは <InlineMath math="m\vec{H}" /> である。</p>
                <p>(2) <InlineMath math="N \subset \mathbb{R}^K" /> の接続は、<InlineMath math="\nabla^N_XZ = (D_XZ)^T" />（<InlineMath math="D" /> は <InlineMath math="\mathbb{R}^K" /> の方向微分）で、<InlineMath math="\nabla^f_XV = (D_XV)^T" /> である。したがって、<InlineMath math="(\nabla df)(X, Y) = (D_X(df(Y)))^T - df(\nabla^M_XY)" /> で、<InlineMath math="df(\nabla^M_XY)" /> は <InlineMath math="N" /> に接するので、<InlineMath math="= (D_Xdf(Y) - df(\nabla^M_XY))^T" /> である。トレースをとると、<InlineMath math="(\Delta_Mf)^T" /> である。</p>
                <p>(3) <InlineMath math="S^n" /> の単位法ベクトルは <InlineMath math="f" /> 自身で、<InlineMath math="|f|^2 = 1" /> を <InlineMath math="M" /> で 2 回微分すると、<InlineMath math="\langle\Delta_Mf, f\rangle + |df|^2 = 0" /> なので、法成分は <InlineMath math="\langle\Delta_Mf, f\rangle f = -|df|^2f" /> である。したがって、<InlineMath math="\tau(f) = \Delta_Mf + |df|^2f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面への調和写像として、原点からの距離で割った写像を調べます。</p>

            <ContentBox type="example" title="Example 4.1-4 (単位球から球面への射影)">
                <p><InlineMath math="B^n \setminus \{0\} \subset \mathbb{R}^n" /> から <InlineMath math="S^{n-1}" /> への写像 <InlineMath math="f(x) = x/|x|" /> を考える。<InlineMath math="r = |x|" /> とすると、<InlineMath math="|df|^2 = (n-1)/r^2" /> で、<InlineMath math="\Delta f = -(n-1)\dfrac{x}{r^3}" /> である（<InlineMath math="f = x\,r^{-1}" />、<InlineMath math="\Delta(r^{-1}) = (-1)(n-3)r^{-3}" />、<InlineMath math="2\nabla x_i \cdot \nabla r^{-1} = -2x_i\,r^{-3}" /> から、<InlineMath math="\Delta f_i = x_i\Delta r^{-1} - 2x_ir^{-3} = -(n-3)x_ir^{-3} - 2x_ir^{-3} = -(n-1)x_ir^{-3}" />）。したがって、<InlineMath math="\Delta f + |df|^2f = -(n-1)\dfrac{x}{r^3} + \dfrac{n-1}{r^2}\cdot\dfrac{x}{r} = 0" /> で、調和写像方程式を満たす。</p>
                <p><InlineMath math="n = 3" /> のとき、<InlineMath math="|df|^2 = 2/r^2" /> で、<InlineMath math="\displaystyle E = \dfrac{1}{2}\displaystyle\int_{B^3}\dfrac{2}{r^2}\,dx = \int_0^1\dfrac{1}{r^2}\cdot4\pi r^2\,dr = 4\pi" />（有限）である。原点で連続でない（特異点がある）ので、<InlineMath math="B^3" /> 全体の滑らかな調和写像ではないが、エネルギーが有限な弱い意味の調和写像である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、調和写像が特異点をもつことがあり、これが後で見る存在・正則性の難しさにつながります。</p>

            <ContentBox type="remark" title="調和写像の歴史と関連する対象">
                <p>調和写像の理論は、イールズとサンプソン（1964）の存在定理（4.3 節）から始まり、サクス＝ウーレンベック（1981）の 2 次元の写像のバブリングの解析、シェーン＝ヤウ（1979）の安定な調和写像の研究へ発展しました。調和写像の方程式は、物理では、非線形シグマ模型の場の方程式としても現れます。</p>
                <p>調和写像の概念は、これまでに見た対象の多くを含みます。調和関数（<InlineMath math="N = \mathbb{R}" />）、測地線（<InlineMath math="M = S^1" />）、極小曲面（Proposition 4.1-2 (1)）などです。<InlineMath math="N" /> が球面のとき、調和写像方程式は、ラプラシアンの固有値問題 <InlineMath math="\Delta f = -\lambda f" /> の非線形版（<InlineMath math="|df|^2" /> が <InlineMath math="\lambda" /> にあたる）です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、写像のエネルギーを定義し、第一変分からテンション場を導きました。次の節では、調和写像のエネルギー密度が満たす方程式（ボホナーの公式）を導きます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>写像 <InlineMath math="f: M \to N" /> のエネルギーは <InlineMath math="E(f) = \frac12\int|df|^2" /> で、第一変分は <InlineMath math="-\int\langle\tau(f), V\rangle" /> である。テンション場 <InlineMath math="\tau(f)" /> は、第二基本形式 <InlineMath math="\nabla df" /> のトレースである。</li>
                    <li>調和写像は <InlineMath math="\tau(f) = 0" /> を満たす。調和関数、測地線、極小はめ込みが特別な場合である。</li>
                    <li><InlineMath math="N \subset \mathbb{R}^K" /> なら <InlineMath math="\tau(f) = (\Delta f)^T" /> で、<InlineMath math="N = S^n" /> では、<InlineMath math="\Delta f + |df|^2f = 0" /> となる。</li>
                    <li><InlineMath math="x/|x|: B^n \setminus \{0\} \to S^{n-1}" /> は、特異点をもつ調和写像の例である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
