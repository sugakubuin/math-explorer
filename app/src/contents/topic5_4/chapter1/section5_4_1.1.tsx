import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HodgeStarAndCodifferential() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この章では、リーマン多様体上の微分形式を、解析的な道具で調べます。微分幾何学（多様体論）では、外微分 <InlineMath math="d" /> を使って、閉形式と完全形式の差としてド・ラームコホモロジーを定義しました。しかし、<InlineMath math="d" /> だけでは、リーマン計量が見えません。計量を使うと、形式の「大きさ」を測り、<InlineMath math="d" /> の随伴作用素を考え、ラプラシアンを定義できます。これが、ホッジ理論の出発点です。</p>

            <p className="leading-relaxed">この節では、そのための道具を 2 つ用意します。1 つ目は、<InlineMath math="k" /> 形式と <InlineMath math="(n-k)" /> 形式を計量と向きで結びつける<b>ホッジのスター作用素</b>です。ベクトル解析で、ベクトル場と 2 形式を同一視した操作（回転 <InlineMath math="\mathrm{rot}" /> を作るときの同一視）の一般化になっています。2 つ目は、<InlineMath math="d" /> の随伴（ずいはん、adjoint）にあたる<b>余微分</b>（よびぶん）です。余微分は、ベクトル場の発散の符号を変えたものの一般化で、次節のホッジ＝ラプラシアンの材料になります。以下、<InlineMath math="(M, g)" /> は向きづけられた <InlineMath math="n" /> 次元リーマン多様体とし、特にことわらない限り、閉じている（コンパクトで境界がない）ものとします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">形式の内積とホッジのスター作用素</h2>

            <p className="leading-relaxed">形式の長さを測るために、まず接空間の内積を、<InlineMath math="k" /> 形式の空間に拡張します。計量 <InlineMath math="g" /> は、各点の余接空間 <InlineMath math="T_x^*M" /> にも内積を定めます（<InlineMath math="g" /> に関する双対内積）。これを外積べきに延ばします。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (形式の内積)">
                <p><InlineMath math="T_x^*M" /> の正規直交基底 <InlineMath math="e^1, \ldots, e^n" /> をとる。<InlineMath math="1 \le i_1 < \cdots < i_k \le n" /> に対する <InlineMath math="e^I = e^{i_1} \wedge \cdots \wedge e^{i_k}" /> の全体を、<InlineMath math="k" /> 次の外積べき <InlineMath math="\Lambda^kT_x^*M" /> の正規直交基底と定めて、内積 <InlineMath math="\langle\cdot, \cdot\rangle" /> を <InlineMath math="\Lambda^kT_x^*M" /> に与える。この内積は、正規直交基底の選び方によらず、点 <InlineMath math="x" /> について滑らかに変わる。</p>
                <p>長さを <InlineMath math="|\alpha| = \sqrt{\langle\alpha, \alpha\rangle}" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (平面と空間の 1 形式、2 形式)">
                <p><InlineMath math="\mathbb{R}^3" /> の標準計量で、<InlineMath math="dx, dy, dz" /> は正規直交基底なので、<InlineMath math="|dx + dy|^2 = 1 + 1 = 2" /> である。2 形式では、<InlineMath math="dx \wedge dy, dy \wedge dz, dz \wedge dx" /> が正規直交基底で、<InlineMath math="|3\,dx \wedge dy + 4\,dy \wedge dz|^2 = 9 + 16 = 25" /> である。</p>
                <p>一般の計量では、<InlineMath math="T_x^*M" /> の双対内積を使う。例えば、<InlineMath math="\mathbb{R}^2" /> 上の計量 <InlineMath math="g = dx^2 + 4\,dy^2" /> では、<InlineMath math="dx" /> の長さは <InlineMath math="1" />、<InlineMath math="dy" /> の長さは <InlineMath math="1/2" /> なので、<InlineMath math="|dx \wedge dy| = 1 \cdot \tfrac{1}{2} = \tfrac{1}{2}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、計量と向きを使って、<InlineMath math="k" /> 形式を <InlineMath math="(n-k)" /> 形式に対応させます。向きづけられた計量では、体積形式 <InlineMath math="\mathrm{vol}_g" /> が決まります（正規直交基底 <InlineMath math="e^1, \ldots, e^n" /> で、向きと整合するものについて、<InlineMath math="\mathrm{vol}_g = e^1 \wedge \cdots \wedge e^n" />）。この対応を、外積と内積の関係で定義するのが標準的です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (ホッジのスター作用素)">
                <p><InlineMath math="\beta \in \Lambda^kT_x^*M" /> に対し、すべての <InlineMath math="\alpha \in \Lambda^kT_x^*M" /> について、次を満たす <InlineMath math="\star\beta \in \Lambda^{n-k}T_x^*M" /> を、<b>ホッジのスター作用素（Hodge star operator）</b><InlineMath math="\star" /> による <InlineMath math="\beta" /> の像という。</p>
                <BlockMath math="\alpha \wedge \star\beta = \langle\alpha, \beta\rangle\,\mathrm{vol}_g" />
                <p><InlineMath math="\star" /> は、各点の <InlineMath math="\Lambda^kT_x^*M" /> から <InlineMath math="\Lambda^{n-k}T_x^*M" /> への線形写像で、形式の空間 <InlineMath math="\Omega^k(M)" /> から <InlineMath math="\Omega^{n-k}(M)" /> への写像を定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (平面と空間のスター作用素)">
                <p><InlineMath math="\mathbb{R}^2" /> では、<InlineMath math="\star 1 = dx \wedge dy" />、<InlineMath math="\star dx = dy" />、<InlineMath math="\star dy = -dx" />、<InlineMath math="\star(dx \wedge dy) = 1" /> である。1 形式への作用は、余ベクトルを <InlineMath math="90" /> 度回転することにあたる。例えば、<InlineMath math="\beta = dx" /> なら、<InlineMath math="\alpha = dx" /> に対して <InlineMath math="dx \wedge dy = \langle dx, dx\rangle\,\mathrm{vol}" /> で、<InlineMath math="\alpha = dy" /> に対して <InlineMath math="dy \wedge dy = 0 = \langle dy, dx\rangle\,\mathrm{vol}" /> である。</p>
                <p><InlineMath math="\mathbb{R}^3" /> では、<InlineMath math="\star dx = dy \wedge dz" />、<InlineMath math="\star dy = dz \wedge dx" />、<InlineMath math="\star dz = dx \wedge dy" /> で、逆に <InlineMath math="\star(dy \wedge dz) = dx" /> などである。ベクトル解析で、ベクトル <InlineMath math="(a, b, c)" /> を、1 形式 <InlineMath math="a\,dx + b\,dy + c\,dz" /> と 2 形式 <InlineMath math="a\,dy \wedge dz + b\,dz \wedge dx + c\,dx \wedge dy" /> の両方に対応させた操作が、<InlineMath math="\star" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (4 次元の自己双対 2 形式)">
                <p><InlineMath math="\mathbb{R}^4" /> では、<InlineMath math="\star(dx^1 \wedge dx^2) = dx^3 \wedge dx^4" /> で、<InlineMath math="\star(dx^3 \wedge dx^4) = dx^1 \wedge dx^2" /> である。したがって、<InlineMath math="\omega = dx^1 \wedge dx^2 + dx^3 \wedge dx^4" /> は <InlineMath math="\star\omega = \omega" /> を満たす（自己双対）。また、<InlineMath math="\eta = dx^1 \wedge dx^2 - dx^3 \wedge dx^4" /> は <InlineMath math="\star\eta = -\eta" /> を満たす（反自己双対）。</p>
            </ContentBox>

            <p className="leading-relaxed">定義はやや抽象的なので、正規直交基底での具体的な表示を確認し、基本性質を導きます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (スター作用素の基本性質)">
                <p>向きと整合する正規直交余基底 <InlineMath math="e^1, \ldots, e^n" /> をとり、<InlineMath math="I = (i_1 < \cdots < i_k)" /> の補集合を <InlineMath math="J = (j_1 < \cdots < j_{n-k})" /> とする。次が成り立つ。</p>
                <p>(1) <InlineMath math="\star" /> はただ 1 つ存在し、次で与えられる。ただし、<InlineMath math="\varepsilon(I, J)" /> は、<InlineMath math="(i_1, \ldots, i_k, j_1, \ldots, j_{n-k})" /> の置換としての符号である。</p>
                <BlockMath math="\star e^I = \varepsilon(I, J)\,e^J" />
                <p>(2) <InlineMath math="\star" /> は、各点で内積を保つ。つまり、<InlineMath math="\langle\star\alpha, \star\beta\rangle = \langle\alpha, \beta\rangle" /> である。また、<InlineMath math="\star 1 = \mathrm{vol}_g" />、<InlineMath math="\star\mathrm{vol}_g = 1" /> である。</p>
                <p>(3) <InlineMath math="\Lambda^k" /> 上で、次が成り立つ。</p>
                <BlockMath math="\star\star = (-1)^{k(n-k)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e^{I'}" /> と <InlineMath math="e^{I}" /> について、<InlineMath math="e^{I'} \wedge e^J" /> は、<InlineMath math="I' = I" /> のときだけ <InlineMath math="0" /> でなく、<InlineMath math="e^{I} \wedge e^J = \varepsilon(I, J)\,\mathrm{vol}_g" /> である。したがって、<InlineMath math="\star e^I = \varepsilon(I, J)e^J" /> とおくと、<InlineMath math="e^{I'} \wedge \star e^I = \varepsilon(I, J)\,e^{I'} \wedge e^J" /> は、<InlineMath math="I' = I" /> のとき <InlineMath math="\varepsilon(I, J)^2\,\mathrm{vol}_g = \mathrm{vol}_g = \langle e^{I'}, e^I\rangle\,\mathrm{vol}_g" /> で、<InlineMath math="I' \ne I" /> のとき <InlineMath math="0 = \langle e^{I'}, e^I\rangle\,\mathrm{vol}_g" /> である。線形性により、一般の <InlineMath math="\alpha, \beta" /> について定義の式が成り立つ。一意性は、ペアリング <InlineMath math="\Lambda^k \times \Lambda^{n-k} \to \Lambda^n" /> が非退化であること（<InlineMath math="e^I \wedge e^J \neq 0" /> と、<InlineMath math="I' \ne I" /> のとき <InlineMath math="e^I \wedge e^{J'} = 0" /> から従う）による。</p>
                <p>(2) <InlineMath math="\star" /> は、正規直交基底 <InlineMath math="\{e^I\}" /> を正規直交基底 <InlineMath math="\{\pm e^J\}" /> に写すので、内積を保つ。<InlineMath math="k = 0" /> では、<InlineMath math="\star 1 = e^1 \wedge \cdots \wedge e^n = \mathrm{vol}_g" /> で、<InlineMath math="k = n" /> では <InlineMath math="\star\mathrm{vol}_g = 1" /> である。</p>
                <p>(3) <InlineMath math="\star e^I = \varepsilon(I, J)e^J" /> に、もう一度 <InlineMath math="\star" /> を作用させると、<InlineMath math="\star e^J = \varepsilon(J, I)e^I" /> なので、<InlineMath math="\star\star e^I = \varepsilon(I, J)\varepsilon(J, I)e^I" /> である。<InlineMath math="(j_1, \ldots, j_{n-k}, i_1, \ldots, i_k)" /> は、<InlineMath math="(i_1, \ldots, i_k, j_1, \ldots, j_{n-k})" /> から、<InlineMath math="k" /> 個の元を <InlineMath math="(n-k)" /> 個の元の前へ移した置換で、その符号は <InlineMath math="(-1)^{k(n-k)}" /> である。よって <InlineMath math="\varepsilon(J, I) = (-1)^{k(n-k)}\varepsilon(I, J)" /> で、積は <InlineMath math="(-1)^{k(n-k)}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 1.1-1 の (3) から、<InlineMath math="n" /> が奇数なら <InlineMath math="\star\star = +1" />、<InlineMath math="n" /> が偶数で <InlineMath math="k" /> が奇数なら <InlineMath math="\star\star = -1" /> とわかります。例えば Example 1.1-2 では、<InlineMath math="\mathbb{R}^2" /> の 1 形式で <InlineMath math="\star\star dx = \star dy = -dx" /> となって、回転が <InlineMath math="180" /> 度でマイナスになります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^2" /> 内積と余微分</h2>

            <p className="leading-relaxed">スター作用素を使うと、閉多様体上の形式に、大域的な内積を定義できます。点ごとの内積 <InlineMath math="\langle\alpha, \beta\rangle" /> を、体積形式で積分します。</p>

            <ContentBox type="definition" title={<span>Definition 1.1-3 (<InlineMath math="L^2" /> 内積)</span>}>
                <p>閉じた向きづけられたリーマン多様体 <InlineMath math="M" /> 上の滑らかな <InlineMath math="k" /> 形式 <InlineMath math="\alpha, \beta" /> に対し、次を <InlineMath math="\alpha" /> と <InlineMath math="\beta" /> の <InlineMath math="L^2" /> 内積という。</p>
                <BlockMath math="(\alpha, \beta) = \int_M\langle\alpha, \beta\rangle\,\mathrm{vol}_g = \int_M\alpha \wedge \star\beta" />
                <p><InlineMath math="\|\alpha\| = \sqrt{(\alpha, \alpha)}" /> を <InlineMath math="L^2" /> ノルムという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (円周とトーラス)">
                <p>円周 <InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" />（標準計量）で、<InlineMath math="\displaystyle \|d\theta\|^2 = \displaystyle\int_0^{2\pi}1\,d\theta = 2\pi" /> である。また、<InlineMath math="f(\theta) = \sin\theta" /> に対し、<InlineMath math="\displaystyle \|f\|^2 = \displaystyle\int_0^{2\pi}\sin^2\theta\,d\theta = \pi" /> である。</p>
                <p>トーラス <InlineMath math="T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" />（平坦計量）で、<InlineMath math="\alpha = \cos x\,dx" />、<InlineMath math="\beta = \sin x\,dy" /> とおく。<InlineMath math="\langle\alpha, \beta\rangle = 0" /> なので、<InlineMath math="(\alpha, \beta) = 0" /> である。また、<InlineMath math="\displaystyle \|\alpha\|^2 = \displaystyle\int_0^{2\pi}\!\!\int_0^{2\pi}\cos^2x\,dx\,dy = 2\pi^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、<InlineMath math="d" /> の随伴を作ります。ベクトル解析では、<InlineMath math="\mathrm{grad}" /> の随伴が、<InlineMath math="-\mathrm{div}" /> になることを学びました（部分積分）。同じことを、一般の次数で行います。随伴作用素は、スター作用素の言葉で、次のように書けます。</p>

            <ContentBox type="definition" title="Definition 1.1-4 (余微分)">
                <p><InlineMath math="k" /> 形式に対し、次で定まる <InlineMath math="\Omega^k(M) \to \Omega^{k-1}(M)" /> の線形作用素を、<b>余微分（よびぶん、codifferential）</b><InlineMath math="\delta" /> という。<InlineMath math="d^*" /> とも書く。</p>
                <BlockMath math="\delta = (-1)^{n(k+1)+1}\star d\star" />
                <p><InlineMath math="k = 0" /> では <InlineMath math="\delta = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-5 (<InlineMath math="\mathbb{R}^n" /> の 1 形式)</span>}>
                <p><InlineMath math="\mathbb{R}^n" /> の 1 形式 <InlineMath math="\displaystyle \omega = \displaystyle\sum_{i=1}^nf_i\,dx^i" /> に対し、<InlineMath math="\displaystyle \star\omega = \displaystyle\sum_i(-1)^{i-1}f_i\,dx^1 \wedge \cdots \widehat{dx^i} \cdots \wedge dx^n" /> である（<InlineMath math="\widehat{dx^i}" /> は <InlineMath math="dx^i" /> を除くこと）。<InlineMath math="\displaystyle d\star\omega = \displaystyle\left(\sum_i\partial_if_i\right)dx^1 \wedge \cdots \wedge dx^n" /> なので、<InlineMath math="\displaystyle \delta\omega = (-1)^{2n+1}\star d\star\omega = -\displaystyle\sum_i\partial_if_i" /> である。<InlineMath math="\delta\omega = -\mathrm{div}(f_1, \ldots, f_n)" /> である。</p>
                <p>例えば <InlineMath math="\omega = x\,dx + y\,dy + z\,dz" />（<InlineMath math="\mathbb{R}^3" />）では、<InlineMath math="\delta\omega = -3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義が、確かに <InlineMath math="d" /> の随伴になっていることを確認します。証明の鍵は、ストークスの定理と、<InlineMath math="\star\star" /> の符号です。</p>

            <ContentBox type="theorem" title={<span>Theorem 1.1-1 (余微分は <InlineMath math="d" /> の形式的随伴)</span>}>
                <p>閉じた向きづけられたリーマン多様体上で、<InlineMath math="\alpha \in \Omega^{k-1}(M)" />、<InlineMath math="\beta \in \Omega^k(M)" /> に対し、次が成り立つ。</p>
                <BlockMath math="(d\alpha, \beta) = (\alpha, \delta\beta)" />
                <p>さらに、この式をすべての <InlineMath math="\alpha" /> について満たす <InlineMath math="\delta\beta \in \Omega^{k-1}(M)" /> は、ただ 1 つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d(\alpha \wedge \star\beta) = d\alpha \wedge \star\beta + (-1)^{k-1}\alpha \wedge d\star\beta" /> で、左辺の積分はストークスの定理（4-6 多様体論 §7.5）により <InlineMath math="0" /> である。したがって、次を得る。</p>
                <BlockMath math="(d\alpha, \beta) = \int_Md\alpha \wedge \star\beta = (-1)^k\int_M\alpha \wedge d\star\beta" />
                <p>一方、<InlineMath math="d\star\beta" /> は <InlineMath math="(n-k+1)" /> 形式で、Proposition 1.1-1 (3) により <InlineMath math="\star\star(d\star\beta) = (-1)^{(n-k+1)(k-1)}d\star\beta" /> である。よって、<InlineMath math="\delta\beta = (-1)^{n(k+1)+1}\star d\star\beta" /> を使うと、次が成り立つ。</p>
                <BlockMath math="\alpha \wedge \star\delta\beta = (-1)^{n(k+1)+1+(n-k+1)(k-1)}\,\alpha \wedge d\star\beta" />
                <p>指数は <InlineMath math="n(k+1) + 1 + (n-k+1)(k-1) = 2nk - k^2 + 2k" /> で、偶奇は <InlineMath math="k" /> の偶奇に等しいので、<InlineMath math="(-1)^{\cdots} = (-1)^k" /> である。これから <InlineMath math="\displaystyle (d\alpha, \beta) = (-1)^k\int_M\alpha \wedge d\star\beta = \int_M\alpha \wedge \star\delta\beta = (\alpha, \delta\beta)" /> となる。</p>
                <p>一意性: <InlineMath math="\gamma, \gamma'" /> がともにこの条件を満たすなら、すべての <InlineMath math="\alpha" /> で <InlineMath math="(\alpha, \gamma - \gamma') = 0" /> である。<InlineMath math="\alpha = \gamma - \gamma'" /> とおくと、<InlineMath math="\gamma = \gamma'" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の証明から、<InlineMath math="\star\delta" /> と <InlineMath math="d\star" /> の関係も得られます。次の公式は、次の節で <InlineMath math="\star\Delta_H = \Delta_H\star" /> を示すときに使います。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (余微分とスター作用素)">
                <p><InlineMath math="\Omega^k(M)" /> 上で、次が成り立つ。</p>
                <BlockMath math="\star\delta = (-1)^kd\star, \qquad \delta\star = (-1)^{k+1}\star d" />
                <p>また、<InlineMath math="\delta\delta = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義 <InlineMath math="\delta = (-1)^{n(k+1)+1}\star d\star" /> の両辺に <InlineMath math="\star" /> を作用させ、Theorem 1.1-1 の証明の指数の計算（<InlineMath math="(-1)^{n(k+1)+1+(n-k+1)(k-1)} = (-1)^k" />）を使うと、<InlineMath math="\star\delta = (-1)^kd\star" /> を得る。</p>
                <p><InlineMath math="\delta\star" /> については、<InlineMath math="\star\omega \in \Omega^{n-k}" /> なので、<InlineMath math="\delta\star\omega = (-1)^{n(n-k+1)+1}\star d\star\star\omega = (-1)^{n(n-k+1)+1+k(n-k)}\star d\omega" /> である。指数は <InlineMath math="n^2 + n + 1 - k^2" /> と偶奇が等しく、<InlineMath math="n^2 + n" /> が偶数、<InlineMath math="k^2 \equiv k" /> なので、<InlineMath math="(-1)^{k+1}" /> である。</p>
                <p><InlineMath math="\delta\delta" /> は、<InlineMath math="\star d\star\star d\star = \pm\star dd\star = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">スター作用素と余微分は、座標を使わずに書けましたが、計算には、共変微分による表示が便利です。次の公式は、この章の後半（ボホナーの技法）で本質的に使います。<InlineMath math="\iota_X" /> は、ベクトル <InlineMath math="X" /> との縮約（内部積）で、<InlineMath math="(\iota_X\alpha)(Y_1, \ldots) = \alpha(X, Y_1, \ldots)" /> です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共変微分による表示</h2>

            <ContentBox type="proposition" title={<span>Proposition 1.1-3 (<InlineMath math="d" /> と <InlineMath math="\delta" /> の共変微分による表示)</span>}>
                <p><InlineMath math="\nabla" /> をレビ＝チビタ接続、<InlineMath math="e_1, \ldots, e_n" /> を局所正規直交基底とし、<InlineMath math="e^i" /> をその双対基底とする。<InlineMath math="k" /> 形式 <InlineMath math="\alpha" /> について、次が成り立つ。</p>
                <BlockMath math="d\alpha = \sum_{i=1}^ne^i \wedge \nabla_{e_i}\alpha, \qquad \delta\alpha = -\sum_{i=1}^n\iota_{e_i}\nabla_{e_i}\alpha" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d" /> について。両辺は、基底によらない大域的な作用素である。点 <InlineMath math="p" /> のまわりの正規座標をとると、<InlineMath math="p" /> でクリストッフェル記号は <InlineMath math="0" /> で、<InlineMath math="\nabla_{\partial_i}dx^j = 0" /> となる（<InlineMath math="p" /> で）。<InlineMath math="\alpha = \sum f_I\,dx^I" /> なら、<InlineMath math="p" /> で <InlineMath math="\nabla_{\partial_i}\alpha = \sum\partial_if_I\,dx^I" /> なので、右辺は <InlineMath math="\displaystyle \sum_i dx^i \wedge \sum\partial_if_I\,dx^I = d\alpha" /> に一致する。</p>
                <p><InlineMath math="\delta" /> について。<InlineMath math="\displaystyle \delta' = -\sum_i\iota_{e_i}\nabla_{e_i}" /> とおき、これも基底によらない作用素であることに注意する。<InlineMath math="\alpha \in \Omega^{k-1}" />、<InlineMath math="\beta \in \Omega^k" /> に対し、<InlineMath math="d" /> の表示と、<InlineMath math="e^i\wedge" /> の随伴が <InlineMath math="\iota_{e_i}" /> であることから、次を得る。</p>
                <BlockMath math="(d\alpha, \beta) = \int_M\sum_i\langle\nabla_{e_i}\alpha, \iota_{e_i}\beta\rangle\,\mathrm{vol}_g" />
                <p>ベクトル場 <InlineMath math="V" /> を <InlineMath math="g(V, Y) = \langle\alpha, \iota_Y\beta\rangle" /> で定める。点 <InlineMath math="p" /> で <InlineMath math="\nabla e_i = 0" /> となる基底をとると、計量と接続の整合性から、<InlineMath math="p" /> で <InlineMath math="\displaystyle \mathrm{div}\,V = \sum_ie_i\langle\alpha, \iota_{e_i}\beta\rangle = \sum_i\langle\nabla_{e_i}\alpha, \iota_{e_i}\beta\rangle + \sum_i\langle\alpha, \iota_{e_i}\nabla_{e_i}\beta\rangle" /> である。したがって、<InlineMath math="\displaystyle (d\alpha, \beta) = \displaystyle\int_M\mathrm{div}\,V\,\mathrm{vol}_g + (\alpha, \delta'\beta)" /> で、発散定理（4-7 微分幾何II の Theorem 2.4-1）により、第 1 項は <InlineMath math="0" /> である。<InlineMath math="(d\alpha, \beta) = (\alpha, \delta'\beta)" /> が <InlineMath math="\alpha" /> によらず成り立つので、Theorem 1.1-1 の一意性より、<InlineMath math="\delta' = \delta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を、具体的な 2 形式で確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.1-6 (<InlineMath math="\mathbb{R}^3" /> の 2 形式の余微分)</span>}>
                <p><InlineMath math="F = f\,dx \wedge dy" /> とする。<InlineMath math="\displaystyle \delta F = -\sum_i\iota_{\partial_i}\partial_iF = -(\iota_{\partial_x}(f_x\,dx \wedge dy) + \iota_{\partial_y}(f_y\,dx \wedge dy)) = -(f_x\,dy - f_y\,dx) = f_y\,dx - f_x\,dy" /> である。</p>
                <p>定義との照合: <InlineMath math="n = 3" />、<InlineMath math="k = 2" /> で、<InlineMath math="(-1)^{n(k+1)+1} = (-1)^{10} = +1" /> なので、<InlineMath math="\delta F = \star d\star F" /> である。<InlineMath math="\star F = f\,dz" />、<InlineMath math="d\star F = f_x\,dx \wedge dz + f_y\,dy \wedge dz" />、<InlineMath math="\star(dx \wedge dz) = -dy" />、<InlineMath math="\star(dy \wedge dz) = dx" /> より、<InlineMath math="\delta F = -f_x\,dy + f_y\,dx" /> で一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、<InlineMath math="\star" />、<InlineMath math="L^2" /> 内積、<InlineMath math="\delta" /> が揃いました。符号の約束が文献ごとに違うので、次の注意を読んでください。</p>

            <ContentBox type="remark" title="スター作用素の符号と向きへの依存">
                <p>ホッジのスター作用素は、向きに依存します。向きを逆にすると、<InlineMath math="\mathrm{vol}_g" /> が <InlineMath math="-\mathrm{vol}_g" /> になるので、<InlineMath math="\star" /> の符号が変わります。ただし、<InlineMath math="\delta = \pm\star d\star" /> には <InlineMath math="\star" /> が 2 回現れるので、<InlineMath math="\delta" /> は向きによりません。そのため、向きづけられない多様体でも、<InlineMath math="\delta" /> とホッジ＝ラプラシアンは定義できます（向きの 2 重被覆に引き戻して考えます）。</p>
                <p>また、<InlineMath math="\delta" /> の符号の約束は、文献によって異なります。この章の <InlineMath math="\delta" /> は、<InlineMath math="d" /> の形式的随伴（<InlineMath math="\delta = d^*" />）で、4-7 微分幾何II の Definition 9.1-3 の <InlineMath math="d^*" /> と同じものです。「<InlineMath math="\star d\star" /> の前の符号」だけが違う文献もあるので、他の本を読むときは、<InlineMath math="(d\alpha, \beta) = (\alpha, \delta\beta)" /> が成り立つかどうかで確認してください。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で用意した <InlineMath math="\star" />、<InlineMath math="(\cdot, \cdot)" />、<InlineMath math="\delta" /> を使って、次の節では、ホッジ＝ラプラシアンと調和形式を定義します。そこでは、Proposition 1.1-2 の符号の関係が、<InlineMath math="\star" /> とラプラシアンの可換性の証明に使われます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ホッジのスター作用素 <InlineMath math="\star: \Lambda^k \to \Lambda^{n-k}" /> は、<InlineMath math="\alpha \wedge \star\beta = \langle\alpha, \beta\rangle\,\mathrm{vol}_g" /> で定まり、内積を保つ。<InlineMath math="\star\star = (-1)^{k(n-k)}" /> である。</li>
                    <li>閉多様体上の <InlineMath math="L^2" /> 内積は <InlineMath math="\displaystyle (\alpha, \beta) = \displaystyle\int_M\alpha \wedge \star\beta" /> である。</li>
                    <li>余微分 <InlineMath math="\delta = (-1)^{n(k+1)+1}\star d\star" /> は、<InlineMath math="d" /> の形式的随伴で、<InlineMath math="(d\alpha, \beta) = (\alpha, \delta\beta)" /> を満たす。</li>
                    <li><InlineMath math="\star\delta = (-1)^kd\star" />、<InlineMath math="\delta\star = (-1)^{k+1}\star d" />、<InlineMath math="\delta\delta = 0" /> が成り立つ。</li>
                    <li>共変微分では、<InlineMath math="d = \displaystyle\sum e^i \wedge \nabla_{e_i}" />、<InlineMath math="\delta = -\displaystyle\sum\iota_{e_i}\nabla_{e_i}" /> と書ける。1 形式では、<InlineMath math="\delta = -\mathrm{div}" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
