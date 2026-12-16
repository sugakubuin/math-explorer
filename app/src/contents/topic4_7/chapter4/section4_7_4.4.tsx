import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_2 } from '../figures/Figures';

export default function CurvatureLocalGeometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面上では、同じ点から出る2本の直線は、時間とともに離れていきます。球面上では、北極から出る2本の経線は、南極でふたたび出会います。曲率は、近くを走る測地線どうしの間隔が、どのように変化するかを決めます。この間隔の変化を表すベクトル場がヤコビ場で、満たす方程式がヤコビ方程式です。本節では、ヤコビ場と共役点を導入し、最後にヤコビ場の方法を使って、キリング場の空間の次元の上限を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤコビ場</h2>
            <p className="leading-relaxed">測地線の族の導関数を調べるために、曲率の定義を、2変数の写像に沿って書き直します。<InlineMath math="H(s,t)" /> を、<InlineMath math="M" /> への滑らかな写像とし、<InlineMath math="D_s,D_t" /> を、<InlineMath math="H" /> に沿った共変微分とします。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (共変微分の交換関係)">
                <p><InlineMath math="H" /> に沿うベクトル場 <InlineMath math="V" /> に対し、次が成り立つ。</p>
                <BlockMath math="D_sD_tV - D_tD_sV = R(\partial_sH,\partial_tH)V" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所座標で <InlineMath math="\displaystyle V = \sum_kv^k\,\partial_k\circ H" /> と書く。<InlineMath math="v^k" /> の微分を含む項は、<InlineMath math="\partial_s\partial_tv^k = \partial_t\partial_sv^k" /> により、<InlineMath math="D_sD_t - D_tD_s" /> で打ち消し合う。残る項は <InlineMath math="v^k" /> 倍の <InlineMath math="(D_sD_t - D_tD_s)(\partial_k\circ H)" /> である。<InlineMath math="\displaystyle D_t(\partial_k\circ H) = \sum_j\partial_tH^j\,(\nabla_j\partial_k)\circ H" /> を、もう一度 <InlineMath math="s" /> で微分すると</p>
                <BlockMath math="\begin{aligned} D_sD_t(\partial_k\circ H) &= \sum_j\partial_s\partial_tH^j\,\nabla_j\partial_k \\ &\quad + \sum_{i,j}\partial_sH^i\,\partial_tH^j\,\nabla_i\nabla_j\partial_k \end{aligned}" />
                <p>である。<InlineMath math="s,t" /> を入れ替えて引くと、第1項は消え、<InlineMath math="[\partial_i,\partial_j] = 0" /> より <InlineMath math="\sum\partial_sH^i\,\partial_tH^j\,R(\partial_i,\partial_j)\partial_k = R(\partial_sH,\partial_tH)\partial_k" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">測地線の族の微分が満たす方程式を、この補題から導きます。まず、方程式の定義を与えます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (ヤコビ場)">
                <p>測地線 <InlineMath math="\gamma : I \to M" /> に沿うベクトル場 <InlineMath math="J" /> が、次の方程式を満たすとき、<InlineMath math="\gamma" /> に沿う<b>ヤコビ場（Jacobi field）</b>という。この方程式を<b>ヤコビ方程式（Jacobi equation）</b>という。</p>
                <BlockMath math="\frac{D^2J}{dt^2} + R(J,\gamma')\gamma' = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (定曲率空間のヤコビ場)">
                <p>断面曲率が <InlineMath math="\kappa" /> の空間で、単位速さの測地線 <InlineMath math="\gamma" /> と、<InlineMath math="\gamma'" /> に直交する平行なベクトル場 <InlineMath math="E" /> をとる。Proposition 4.2-2 より <InlineMath math="R(fE,\gamma')\gamma' = \kappa f\,E" /> なので、<InlineMath math="J = f(t)E" /> がヤコビ場であることは、次の方程式と同値である。</p>
                <BlockMath math="f'' + \kappa f = 0" />
                <p><InlineMath math="J(0) = 0" />、<InlineMath math="J'(0) = E(0)" /> の解は、<InlineMath math="\kappa = 0" /> で <InlineMath math="f = t" />、<InlineMath math="\kappa = 1" /> で <InlineMath math="f = \sin t" />、<InlineMath math="\kappa = -1" /> で <InlineMath math="f = \sinh t" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ヤコビ場は、測地線の族の速度場として得られます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (測地線の変分とヤコビ場)">
                <p><InlineMath math="H(s,t)" /> が、各 <InlineMath math="s" /> で <InlineMath math="t \mapsto H(s,t)" /> が測地線であるような滑らかな写像ならば、<InlineMath math="J(t) = \partial_sH(0,t)" /> は、測地線 <InlineMath math="\gamma(t) = H(0,t)" /> に沿うヤコビ場である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>測地線の方程式より <InlineMath math="D_t\partial_tH = 0" /> である。Lemma 3.2-1 より <InlineMath math="D_s\partial_tH = D_t\partial_sH" /> である。Lemma 4.4-1 を <InlineMath math="V = \partial_tH" /> に適用すると</p>
                <BlockMath math="\begin{aligned} 0 &= D_sD_t\partial_tH \\ &= D_tD_s\partial_tH + R(\partial_sH,\partial_tH)\partial_tH \\ &= D_t^2\partial_sH + R(\partial_sH,\partial_tH)\partial_tH \end{aligned}" />
                <p>である。<InlineMath math="s = 0" /> とおくと、ヤコビ方程式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ヤコビ方程式は、<InlineMath math="\gamma" /> に沿う平行な基底に関する成分で見ると、線形の2階常微分方程式です。したがって、解は初期値 <InlineMath math="J(0),J'(0)" /> で一意に定まり、<InlineMath math="\gamma" /> の定義域全体で存在します。特に、ヤコビ場全体は、<InlineMath math="2n" /> 次元のベクトル空間をなします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共役点と測地線の安定性</h2>
            <p className="leading-relaxed">1点から出る近くの測地線が、再び集まる点は、重要な意味をもちます。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (共役点)">
                <p>測地線 <InlineMath math="\gamma : [0,b] \to M" /> について、<InlineMath math="\gamma(t_0)" />（<InlineMath math="0 < t_0 \le b" />）が <InlineMath math="\gamma(0)" /> に<b>共役（conjugate）</b>であるとは、<InlineMath math="J(0) = 0" /> かつ <InlineMath math="J(t_0) = 0" /> を満たす、恒等的に <InlineMath math="0" /> でないヤコビ場 <InlineMath math="J" /> が存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (球面の共役点)">
                <p><InlineMath math="S^n" /> の単位速さの測地線 <InlineMath math="\gamma" /> に沿って、Example 4.4-1 の <InlineMath math="J = \sin t\,E" /> は、<InlineMath math="t = \pi" /> で <InlineMath math="0" /> になる。よって <InlineMath math="\gamma(\pi)" /> は <InlineMath math="\gamma(0)" /> の共役点で、実際に、出発点の対蹠点にあたる。一方、<InlineMath math="\mathbb{R}^n" /> では、<InlineMath math="J(0) = 0" /> のヤコビ場は <InlineMath math="tE" /> の形で、<InlineMath math="t > 0" /> でゼロにならないので、共役点はない。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>球面の共役点。</>}>
                <Fig4_4_2 />
            </Figure>
            <p className="leading-relaxed">共役点は、指数写像の特異点として特徴づけられます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (ヤコビ場と指数写像)">
                <p><InlineMath math="v,w \in T_pM" /> に対し、<InlineMath math="J(t) = d(\exp_p)_{tv}(tw)" /> は、測地線 <InlineMath math="\gamma_v" /> に沿う、<InlineMath math="J(0) = 0" />、<InlineMath math="J'(0) = w" /> のヤコビ場である。したがって、<InlineMath math="\gamma_v(t_0)" />（<InlineMath math="t_0 > 0" />）が <InlineMath math="p" /> の共役点であることは、<InlineMath math="d(\exp_p)_{t_0v}" /> が正則でないことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(s,t) = \exp_p(t(v+sw))" /> は測地線の族なので、Proposition 4.4-1 より <InlineMath math="J = \partial_sH(0,t) = d(\exp_p)_{tv}(tw)" /> はヤコビ場である。<InlineMath math="H(s,0) = p" /> より <InlineMath math="J(0) = 0" /> で、<InlineMath math="J'(0) = D_t\partial_sH(0,0) = D_s\partial_tH(0,0) = D_s(v+sw) = w" /> である。</p>
                <p>後半について、<InlineMath math="J(0) = 0" /> のヤコビ場は、初期値 <InlineMath math="J'(0) = w" /> で定まるので、すべて上の形である。<InlineMath math="J(t_0) = d(\exp_p)_{t_0v}(t_0w) = 0" /> となる <InlineMath math="w \ne 0" /> が存在することと、<InlineMath math="d(\exp_p)_{t_0v}" /> が正則でないことは同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ヤコビ方程式は、測地線方程式の線形化です。したがって、ヤコビ場が大きくなるかどうかは、近くの測地線が離れるかどうか、すなわち測地線が安定かどうかを表します。曲率が非正ならば、ヤコビ場は一度ゼロになった後は、再びゼロにならず、共役点はありません。</p>

            <ContentBox type="proposition" title="Proposition 4.4-3 (非正曲率では共役点がない)">
                <p>すべての断面曲率が <InlineMath math="0" /> 以下ならば、どの測地線にも、共役点は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J \not\equiv 0" /> を、<InlineMath math="J(0) = 0" /> のヤコビ場とし、<InlineMath math="f = g(J,J)" /> とおく。</p>
                <BlockMath math="\begin{aligned} f'' &= 2g(J',J') + 2g(J'',J) \\ &= 2|J'|^2 - 2g\bigl(R(J,\gamma')\gamma',J\bigr) \end{aligned}" />
                <p>である。<InlineMath math="g(R(J,\gamma')\gamma',J)" /> は、<InlineMath math="J,\gamma'" /> が1次独立なら断面曲率 <InlineMath math="K" /> と面積の2乗の積で <InlineMath math="0" /> 以下で、1次従属なら <InlineMath math="0" /> である。よって <InlineMath math="f'' \ge 0" /> で、<InlineMath math="f" /> は凸関数である。<InlineMath math="f(0) = 0" /> かつ <InlineMath math="f'(0) = 2g(J'(0),J(0)) = 0" /> なので、<InlineMath math="f \ge 0" /> と合わせて、<InlineMath math="f(t_0) = 0" /> となる <InlineMath math="t_0 > 0" /> があれば、凸性より <InlineMath math="[0,t_0]" /> で <InlineMath math="f \equiv 0" /> である。すると <InlineMath math="J \equiv 0" /> となり、線形方程式の一意性から全体で <InlineMath math="J \equiv 0" /> で、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、安定性の比較を見ます。</p>

            <ContentBox type="example" title="Example 4.4-3 (安定性の比較)">
                <p>Example 4.4-1 のヤコビ場 <InlineMath math="|J| = f(t)" /> は、<InlineMath math="\mathbb{R}^2" /> では <InlineMath math="t" /> で線形に、双曲平面では <InlineMath math="\sinh t" /> で指数的に大きくなる。つまり、近くから出る2本の測地線は、双曲平面では指数的に離れていく。球面では <InlineMath math="\sin t" /> で振動し、<InlineMath math="t = \pi" /> で再び出会う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">キリング場の空間の次元の上限</h2>
            <p className="leading-relaxed">ヤコビ場の理論の応用として、キリング場が、1点での値と微分で決まることを示します。キリング場のフロー <InlineMath math="\varphi_s" /> は、局所等長写像なので、測地線を測地線に写します（Proposition 3.1-3）。したがって、測地線 <InlineMath math="\gamma" /> に対し <InlineMath math="H(s,t) = \varphi_s(\gamma(t))" /> は測地線の族で、その速度場は、キリング場の <InlineMath math="\gamma" /> への制限です。よって、Proposition 4.4-1 から、次を得ます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-4 (キリング場はヤコビ場)">
                <p><InlineMath math="X" /> をキリング場、<InlineMath math="\gamma" /> を測地線とするとき、<InlineMath math="X\circ\gamma" /> は <InlineMath math="\gamma" /> に沿うヤコビ場である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>キリング場 <InlineMath math="X" /> の局所フロー <InlineMath math="\varphi_s" /> は、局所等長写像である。<InlineMath math="H(s,t) = \varphi_s(\gamma(t))" /> は、各 <InlineMath math="s" /> で測地線（Proposition 3.1-3）で、<InlineMath math="\partial_sH(0,t) = X(\gamma(t))" /> である。Proposition 4.4-1 より、ヤコビ場である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、キリング場の次元の上限を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (キリング場の次元の上限)">
                <p>連結な <InlineMath math="n" /> 次元リーマン多様体上のキリング場全体の空間の次元は、<InlineMath math="n(n+1)/2" /> 以下である。さらに、点 <InlineMath math="p" /> を固定するとき、キリング場 <InlineMath math="X" /> は、<InlineMath math="X(p)" /> と <InlineMath math="(\nabla X)_p" /> で決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X(p) = 0" /> かつ <InlineMath math="(\nabla X)_p = 0" /> ならば、<InlineMath math="X \equiv 0" /> であることを示す。<InlineMath math="B_\varepsilon(p)" /> を測地球とし、<InlineMath math="q = \exp_p(v) \in B_\varepsilon(p)" /> とする。<InlineMath math="J = X\circ\gamma_v" /> は、<InlineMath math="J(0) = X(p) = 0" /> かつ <InlineMath math="J'(0) = \nabla_vX = 0" /> を満たすヤコビ場なので、<InlineMath math="J \equiv 0" /> で、<InlineMath math="X(q) = J(1) = 0" /> である。したがって <InlineMath math="X = 0" /> が <InlineMath math="B_\varepsilon(p)" /> で成り立つ。</p>
                <p><InlineMath math="A = \{x \in M : X(x) = 0,\ (\nabla X)_x = 0\}" /> とおくと、<InlineMath math="A" /> は閉集合で、上の議論により開集合でもある（<InlineMath math="x \in A" /> ならば、<InlineMath math="B_\varepsilon(x)" /> で <InlineMath math="X \equiv 0" /> なので、そこで <InlineMath math="\nabla X = 0" /> も成り立つ）。<InlineMath math="p \in A" /> で <InlineMath math="M" /> は連結なので、<InlineMath math="A = M" /> である。</p>
                <p>したがって、写像 <InlineMath math="X \mapsto (X(p),(\nabla X)_p)" /> は単射である。Lemma 3.2-2 より <InlineMath math="g(\nabla_YX,Y) = 0" /> なので、<InlineMath math="(\nabla X)_p" /> は <InlineMath math="T_pM" /> の歪対称な線形写像で、その次元は <InlineMath math="n(n-1)/2" /> である。値域の次元は <InlineMath math="n + n(n-1)/2 = n(n+1)/2" /> 以下なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、上限が達成される例を見ます。</p>

            <ContentBox type="example" title="Example 4.4-4 (上限が達成される例)">
                <p><InlineMath math="\mathbb{R}^n" /> のキリング場は、平行移動 <InlineMath math="\partial_i" />（<InlineMath math="n" /> 個）と、回転 <InlineMath math="x_i\partial_j - x_j\partial_i" />（<InlineMath math="n(n-1)/2" /> 個）で張られ、次元は <InlineMath math="n(n+1)/2" /> である。<InlineMath math="S^n" /> のキリング場は、<InlineMath math="\mathbb{R}^{n+1}" /> の回転 <InlineMath math="x_i\partial_j - x_j\partial_i" />（<InlineMath math="n(n+1)/2" /> 個）の制限で、次元は上限に等しい。一方、平坦トーラス <InlineMath math="T^n" /> では、キリング場は平行移動の <InlineMath math="n" /> 次元だけで、上限より小さい。</p>
            </ContentBox>
            <p className="leading-relaxed">上限が達成されるのは、定曲率空間に限られます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (最大対称な空間)">
                <p>連結な <InlineMath math="n" /> 次元リーマン多様体 <InlineMath math="M" /> のキリング場全体の次元が <InlineMath math="n(n+1)/2" /> ならば、<InlineMath math="M" /> は定曲率空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各点 <InlineMath math="x" /> で、写像 <InlineMath math="X \mapsto (X(x),(\nabla X)_x)" /> は単射で（Theorem 4.4-1）、定義域と値域の次元が等しいので、全射である。よって、任意の <InlineMath math="v \in T_xM" /> と歪対称な <InlineMath math="A" /> に対し、<InlineMath math="X(x) = v" />、<InlineMath math="(\nabla X)_x = A" /> となるキリング場が存在する。</p>
                <p>まず、断面曲率が点ごとに一定であることを示す。<InlineMath math="X(x) = 0" />、<InlineMath math="(\nabla X)_x = A" /> とし、<InlineMath math="\varphi_s" /> を局所フローとすると、<InlineMath math="\varphi_s(x) = x" /> で、<InlineMath math="d(\varphi_s)_x = e^{sA}" /> である（<InlineMath math="d(\varphi_s)_x" /> は、<InlineMath math="s" /> について線形の方程式 <InlineMath math="\frac{d}{ds}d(\varphi_s)_x = A\circ d(\varphi_s)_x" /> と、<InlineMath math="d(\varphi_0)_x = \mathrm{id}" /> を満たす）。<InlineMath math="\varphi_s" /> は局所等長写像なので、Proposition 4.2-1 より <InlineMath math="K(e^{sA}\sigma) = K(\sigma)" /> である。<InlineMath math="e^{sA}" /> は、すべての <InlineMath math="SO(n)" /> を生成するので、<InlineMath math="SO(n)" /> が <InlineMath math="T_xM" /> の平面全体に推移的に作用することから、<InlineMath math="K(\sigma)" /> は <InlineMath math="x" /> で、平面によらない（値を <InlineMath math="\kappa(x)" /> とする）。</p>
                <p>次に <InlineMath math="\kappa" /> が定数であることを示す。<InlineMath math="X(x) = v" /> となるキリング場について、局所フローは <InlineMath math="\kappa" /> を保つので、<InlineMath math="v\,\kappa = 0" /> である。<InlineMath math="v" /> は任意なので、<InlineMath math="d\kappa = 0" /> で、<InlineMath math="M" /> は連結なので、<InlineMath math="\kappa" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理の逆についても、触れておきます。</p>

            <ContentBox type="remark" title="最大対称な空間と等長変換群">
                <p>実は、定曲率空間は、局所的に、<InlineMath math="n(n+1)/2" /> 次元のキリング場の空間をもちます（<InlineMath math="\mathbb{H}^n" /> でも同様です）。したがって、局所的に最大の対称性をもつ空間は、ちょうど定曲率空間です。また、キリング場は、等長変換群 <InlineMath math="\mathrm{Isom}(M)" /> のリー代数に対応し、Theorem 4.4-1 は、<InlineMath math="\dim\mathrm{Isom}(M) \le n(n+1)/2" /> を意味します（完備な場合）。等長変換群が、リー群であること自体（マイヤーズ＝スティーンロッドの定理）は、本書では証明しません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測地線の族の速度場は、ヤコビ方程式 <InlineMath math="J'' + R(J,\gamma')\gamma' = 0" /> を満たす（Definition 4.4-1、Proposition 4.4-1）。</li>
                    <li>共役点は、指数写像の特異点で、球面にはあり、非正曲率の空間にはない（Proposition 4.4-2、Proposition 4.4-3）。</li>
                    <li>キリング場は、ヤコビ場で、1点での値と微分で決まる（Proposition 4.4-4、Theorem 4.4-1）。</li>
                    <li>キリング場の次元の上限 <InlineMath math="n(n+1)/2" /> が達成されるのは、定曲率空間に限られる（Theorem 4.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
