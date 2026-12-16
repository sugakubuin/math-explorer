import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_4 } from '../figures/Figures';

export default function VariationalCharacterization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ユークリッド空間では、2点を結ぶ最短の曲線が直線で、それは測地線でもあります。一般のリーマン多様体でも、最短の曲線は測地線になります。本節では、曲線を少しずつ変形したときの長さとエネルギーの変化を調べ、測地線が長さとエネルギーの「臨界点」であることを示します。この変分的な見方は、保存量の導出と、第5章の曲率と大域的性質の議論の基礎になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変分と第一変分公式</h2>
            <p className="leading-relaxed">曲線 <InlineMath math="\gamma" /> を、パラメータ <InlineMath math="s" /> で連続的に変形した曲線の族を、変分といいます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (変分)">
                <p>区分的に滑らかな曲線 <InlineMath math="\gamma : [a,b] \to M" /> の<b>変分（variation）</b>とは、連続写像 <InlineMath math="H : (-\varepsilon,\varepsilon)\times[a,b] \to M" /> で、<InlineMath math="H(0,t) = \gamma(t)" /> を満たし、<InlineMath math="[a,b]" /> の分割 <InlineMath math="a = t_0 < \cdots < t_k = b" /> があって、各 <InlineMath math="(-\varepsilon,\varepsilon)\times[t_{i-1},t_i]" /> 上で滑らかなものをいう。<InlineMath math="c_s = H(s,\cdot)" /> と書く。<InlineMath math="V(t) = \partial_sH(0,t)" /> を<b>変分ベクトル場（variation field）</b>という。すべての <InlineMath math="s" /> で <InlineMath math="c_s" /> の端点が <InlineMath math="\gamma" /> の端点と同じとき、<b>固定端点の変分</b>という。このとき <InlineMath math="V(a) = V(b) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (線分の変分)">
                <p><InlineMath math="\mathbb{R}^2" /> の線分 <InlineMath math="\gamma(t) = (t,0)" />（<InlineMath math="0 \le t \le 1" />）と、<InlineMath math="\varphi(0) = \varphi(1) = 0" /> を満たす滑らかな関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="H(s,t) = (t,s\varphi(t))" /> は固定端点の変分で、変分ベクトル場は <InlineMath math="V(t) = (0,\varphi(t))" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">曲線のエネルギーを、速さの2乗の積分として定義します。長さと違い、パラメータのとり方に依存する量ですが、微分が簡単です。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (エネルギー)">
                <p>区分的に滑らかな曲線 <InlineMath math="c : [a,b] \to M" /> の<b>エネルギー（energy）</b>を、次で定める。</p>
                <BlockMath math="E(c) = \frac12\int_a^b|c'(t)|^2\,dt" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (線分の変形のエネルギー)">
                <p>Example 3.2-1 の変分 <InlineMath math="c_s(t) = (t,s\varphi(t))" /> では、<InlineMath math="|c_s'|^2 = 1 + s^2\varphi'(t)^2" /> なので、次のとおりである。</p>
                <BlockMath math="E(c_s) = \frac12 + \frac{s^2}{2}\int_0^1\varphi'(t)^2\,dt" />
                <p><InlineMath math="s = 0" /> での微分は <InlineMath math="0" /> で、<InlineMath math="s = 0" /> は極小である。長さも <InlineMath math="\displaystyle L(c_s) = \int_0^1\sqrt{1+s^2\varphi'^2}\,dt \ge 1 = L(c_0)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">エネルギーの <InlineMath math="s" /> による微分を計算するには、<InlineMath math="s" /> 方向と <InlineMath math="t" /> 方向の共変微分を入れ替えられることが必要です。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (対称性補題)">
                <p>変分 <InlineMath math="H(s,t)" /> が滑らかな範囲で、<InlineMath math="D_s\,\partial_tH = D_t\,\partial_sH" /> が成り立つ。ここで <InlineMath math="D_s,D_t" /> は、それぞれ <InlineMath math="s,t" /> の曲線に沿う共変微分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所座標で、Definition 2.1-3 により次の式を得る。</p>
                <BlockMath math="\begin{aligned} (D_s\partial_tH)^k &= \partial_s\partial_tH^k + \sum\Gamma^k_{ij}\,\partial_sH^i\,\partial_tH^j, \\ (D_t\partial_sH)^k &= \partial_t\partial_sH^k + \sum\Gamma^k_{ij}\,\partial_tH^i\,\partial_sH^j \end{aligned}" />
                <p>偏微分は可換で、ねじれなし（<InlineMath math="\Gamma^k_{ij} = \Gamma^k_{ji}" />）なので、2つの式は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これを使って、エネルギーの第一変分を計算します。測地線に限らず、一般の区分的に滑らかな曲線に対する公式を与えます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (第一変分公式)">
                <p>区分的に滑らかな曲線 <InlineMath math="\gamma : [a,b] \to M" /> の分割を <InlineMath math="a = t_0 < \cdots < t_k = b" /> とし、<InlineMath math="V" /> を変分ベクトル場とする。エネルギーの変分について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \frac{d}{ds}\Big|_{s=0}E(c_s) &= -\int_a^bg\!\left(V,\frac{D\gamma'}{dt}\right)dt \\ &\quad - \sum_{i=1}^{k-1}g\bigl(V(t_i),\ \gamma'(t_i^+) - \gamma'(t_i^-)\bigr) \\ &\quad + g(V(b),\gamma'(b)) - g(V(a),\gamma'(a)) \end{aligned}" />
                <p>ここで <InlineMath math="\gamma'(t_i^\pm)" /> は、<InlineMath math="t_i" /> での右極限と左極限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各小区間では <InlineMath math="H" /> が滑らかなので、積分記号の下で微分できる。計量的の性質と Lemma 3.2-1 より</p>
                <BlockMath math="\begin{aligned} \frac{d}{ds}E(c_s) &= \int_a^bg\bigl(D_s\partial_tH,\partial_tH\bigr)dt \\ &= \int_a^bg\bigl(D_t\partial_sH,\partial_tH\bigr)dt \end{aligned}" />
                <p>である。<InlineMath math="s = 0" /> で、被積分関数は <InlineMath math="g(D_tV,\gamma') = \frac{d}{dt}g(V,\gamma') - g(V,D_t\gamma')" /> と書ける。各小区間 <InlineMath math="[t_{i-1},t_i]" /> で積分すると、<InlineMath math="g(V,\gamma')" /> の端点での値の差と <InlineMath math="-\int g(V,D_t\gamma')" /> が現れる。<InlineMath math="V" /> は連続なので、内部の分点 <InlineMath math="t_i" /> では、左の小区間から <InlineMath math="+g(V(t_i),\gamma'(t_i^-))" />、右の小区間から <InlineMath math="-g(V(t_i),\gamma'(t_i^+))" /> が出る。これらを足し合わせると、公式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">公式の右辺は、変分ベクトル場 <InlineMath math="V" /> にだけ依存し、変分の詳細にはよりません。この公式から、測地線がエネルギーの臨界点であることが、次のように導かれます。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (測地線は臨界点)">
                <p>区分的に滑らかな曲線 <InlineMath math="\gamma" /> が、固定端点のすべての変分に対し <InlineMath math="\frac{d}{ds}\big|_{s=0}E(c_s) = 0" /> を満たすことは、<InlineMath math="\gamma" /> が（滑らかな）測地線であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>測地線ならば、<InlineMath math="D_t\gamma' = 0" /> で、分点でも <InlineMath math="\gamma'" /> が連続で、固定端点より <InlineMath math="V(a) = V(b) = 0" /> なので、Theorem 3.2-1 の右辺は <InlineMath math="0" /> である。</p>
                <p>逆を示す。まず、<InlineMath math="\varphi" /> を各 <InlineMath math="[t_{i-1},t_i]" /> の内部で正、分点で <InlineMath math="0" /> となる滑らかな関数として、<InlineMath math="V = \varphi\,D_t\gamma'" /> を考える。<InlineMath math="V(t) \in T_{\gamma(t)}M" /> に対し、<InlineMath math="H(s,t) = \gamma_{V(t)}(s)" />（Theorem 3.1-1 の測地線）と定める。測地流の定義域は開集合で <InlineMath math="s = 0" /> の断面を含み、<InlineMath math="[a,b]" /> はコンパクトなので、小さな <InlineMath math="|s|" /> で定義される。<InlineMath math="V(t_i) = 0" /> より <InlineMath math="H(s,t_i) = \gamma(t_i)" /> で、<InlineMath math="H" /> は各小区間で滑らかで、<InlineMath math="\partial_sH(0,t) = V(t)" /> である。これは固定端点の変分で、Theorem 3.2-1 より</p>
                <BlockMath math="0 = -\int_a^b\varphi\,|D_t\gamma'|^2\,dt" />
                <p>となる。よって各小区間の内部で <InlineMath math="D_t\gamma' = 0" /> で、<InlineMath math="\gamma" /> は各小区間で測地線である。</p>
                <p>次に、分点 <InlineMath math="t_i" /> で <InlineMath math="\gamma'(t_i^+) = \gamma'(t_i^-)" /> を示す。<InlineMath math="V" /> を、<InlineMath math="V(t_i) = \gamma'(t_i^+) - \gamma'(t_i^-)" />、他の分点と端点で <InlineMath math="0" /> となる区分的に滑らかなベクトル場とする。上と同様の変分に対し、Theorem 3.2-1 より <InlineMath math="0 = -|\gamma'(t_i^+) - \gamma'(t_i^-)|^2" /> を得る。したがって <InlineMath math="\gamma'" /> は <InlineMath math="t_i" /> で連続で、測地線の一意性（Theorem 3.1-1）により、2つの測地線の断片は1つの滑らかな測地線をなす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、赤道の閉曲線としての変分を見ます。</p>

            <ContentBox type="example" title="Example 3.2-3 (赤道の閉曲線としての変分)">
                <p><InlineMath math="S^2" /> の閉曲線 <InlineMath math="c_s(t) = (\pi/2 - s,\ t)" />（<InlineMath math="0 \le t \le 2\pi" />）は、赤道 <InlineMath math="c_0" /> を緯線に変形する変分である。端点は閉じているので、Theorem 3.2-1 の境界項は消える。<InlineMath math="|c_s'| = \sin(\pi/2 - s) = \cos s" /> より</p>
                <BlockMath math="E(c_s) = \pi\cos^2s" />
                <p>で、<InlineMath math="s = 0" /> での微分は <InlineMath math="0" />（赤道は測地線なので臨界点）である。一方、<InlineMath math="s = 0" /> での2階微分は <InlineMath math="-2\pi < 0" /> で、赤道はこの変分では極大である。測地線は臨界点であるが、最小点とは限らない。</p>
            </ContentBox>
            <p className="leading-relaxed">エネルギーの臨界点が測地線であることを確認しました。長さと関係づけて、最短の曲線が測地線であることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">長さとエネルギー</h2>
            <p className="leading-relaxed">長さはパラメータによらず、エネルギーはパラメータに依存します。2つをつなぐ基本的な不等式は、コーシー＝シュワルツの不等式です。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (長さとエネルギーの不等式)">
                <p>区分的に滑らかな曲線 <InlineMath math="c : [a,b] \to M" /> に対し、次が成り立つ。等号は <InlineMath math="c" /> の速さが一定のときに限る。</p>
                <BlockMath math="L(c)^2 \le 2(b-a)\,E(c)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コーシー＝シュワルツの不等式より <InlineMath math="\displaystyle L(c)^2 = \left(\int_a^b1\cdot|c'|\,dt\right)^2 \le (b-a)\int_a^b|c'|^2\,dt" /> である。等号は <InlineMath math="|c'|" /> が定数のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、長さを最小にする曲線が測地線であることを示せます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (最短曲線は測地線)">
                <p>区分的に滑らかな曲線 <InlineMath math="c : [a,b] \to M" /> が一定の速さで、同じ端点をもつすべての区分的に滑らかな曲線の中で長さが最小ならば、<InlineMath math="c" /> は測地線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tilde c" /> を同じ端点をもつ任意の区分的に滑らかな曲線とする。Proposition 3.2-1 の等号（<InlineMath math="c" /> は定速度）と、<InlineMath math="c" /> の最小性より</p>
                <BlockMath math="2(b-a)E(c) = L(c)^2 \le L(\tilde c)^2 \le 2(b-a)E(\tilde c)" />
                <p>が成り立つ。よって <InlineMath math="c" /> はエネルギーも最小にする。特に、固定端点の変分に対して臨界点なので、Corollary 3.2-1 より測地線である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、最短でない測地線を見ます。</p>

            <ContentBox type="example" title="Example 3.2-4 (最短でない測地線)">
                <p><InlineMath math="S^2" /> の2点 <InlineMath math="p = (1,0,0)" />、<InlineMath math="q = (0,1,0)" /> を、赤道の2つの弧が結ぶ。短い弧の長さは <InlineMath math="\pi/2" />、長い弧の長さは <InlineMath math="3\pi/2" /> である。どちらも大円の弧なので、Example 3.1-5 より測地線であるが、長い弧は最短ではない。Theorem 3.2-2 の逆は成り立たない。測地線が最短であるのは局所的であることが、§3.3 の主題である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>赤道上の 2 点を結ぶ 2 つの測地線。</>}>
                <Fig3_2_4 />
            </Figure>
            <p className="leading-relaxed">次に、測地線方程式を、力学のオイラー＝ラグランジュ方程式として読み直します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー＝ラグランジュ方程式と保存量</h2>
            <p className="leading-relaxed">エネルギーは、運動エネルギー <InlineMath math="\tfrac12\sum g_{ij}\dot x^i\dot x^j" /> そのものです。力学の最小作用の原理によれば、自由粒子の運動はオイラー＝ラグランジュ方程式を満たします。これが測地線方程式と同じであることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (測地線方程式のオイラー＝ラグランジュ形式)">
                <p>ラグランジュ関数 <InlineMath math="\mathcal{L}(x,\dot x) = \frac12\sum g_{ij}(x)\dot x^i\dot x^j" /> に対するオイラー＝ラグランジュ方程式は、測地線方程式と同値である。</p>
                <BlockMath math="\frac{d}{dt}\frac{\partial\mathcal{L}}{\partial\dot x^k} - \frac{\partial\mathcal{L}}{\partial x^k} = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \partial\mathcal{L}/\partial\dot x^k = \sum_jg_{kj}\dot x^j" /> を <InlineMath math="t" /> で微分すると、<InlineMath math="\sum g_{kj}\ddot x^j + \sum\partial_ig_{kj}\,\dot x^i\dot x^j" /> である。<InlineMath math="\partial\mathcal{L}/\partial x^k = \tfrac12\sum\partial_kg_{ij}\,\dot x^i\dot x^j" /> を引くと、</p>
                <BlockMath math="\sum_jg_{kj}\ddot x^j + \sum_{i,j}\Bigl(\partial_ig_{kj} - \tfrac12\partial_kg_{ij}\Bigr)\dot x^i\dot x^j" />
                <p>である。<InlineMath math="\dot x^i\dot x^j" /> について対称化すると、第2項の係数は <InlineMath math="\tfrac12(\partial_ig_{kj} + \partial_jg_{ki} - \partial_kg_{ij})" /> で、Proposition 2.3-1 より <InlineMath math="\displaystyle \sum_lg_{kl}\Gamma^l_{ij}" /> に等しい。よって式は <InlineMath math="\displaystyle \sum_lg_{kl}(\ddot x^l + \sum\Gamma^l_{ij}\dot x^i\dot x^j) = 0" /> となり、測地線方程式と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">力学では、対称性があると保存量が現れます（ネーターの定理）。リーマン多様体では、キリング場がこの役割を果たします。そのために、キリング場の共変微分が反対称であることを示します。</p>

            <ContentBox type="lemma" title="Lemma 3.2-2 (キリング場の共変微分)">
                <p>ベクトル場 <InlineMath math="X" /> と、任意のベクトル場 <InlineMath math="Y,Z" /> に対し、次が成り立つ。</p>
                <BlockMath math="(\mathcal{L}_Xg)(Y,Z) = g(\nabla_YX,Z) + g(Y,\nabla_ZX)" />
                <p>特に <InlineMath math="X" /> がキリング場ならば、<InlineMath math="g(\nabla_YX,Y) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>4-6 多様体論 の Theorem 5.4-2 より <InlineMath math="(\mathcal{L}_Xg)(Y,Z) = X\,g(Y,Z) - g([X,Y],Z) - g(Y,[X,Z])" /> である。計量的の条件で <InlineMath math="X\,g(Y,Z) = g(\nabla_XY,Z) + g(Y,\nabla_XZ)" /> と書き、ねじれなしより <InlineMath math="[X,Y] = \nabla_XY - \nabla_YX" />、<InlineMath math="[X,Z] = \nabla_XZ - \nabla_ZX" /> を代入すると、<InlineMath math="g(\nabla_XY,Z)" /> と <InlineMath math="g(Y,\nabla_XZ)" /> が打ち消し合い、公式を得る。<InlineMath math="Z = Y" />、<InlineMath math="\mathcal{L}_Xg = 0" /> とすると後半を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、キリング場と保存量を述べます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-3 (キリング場と保存量)">
                <p><InlineMath math="X" /> をキリング場、<InlineMath math="\gamma" /> を測地線とする。このとき <InlineMath math="g(\gamma',X)" /> は <InlineMath math="\gamma" /> に沿って一定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.2-2 の証明で示した式と <InlineMath math="D_t\gamma' = 0" /> より</p>
                <BlockMath math="\frac{d}{dt}\,g(\gamma',X) = g\!\left(\frac{D\gamma'}{dt},X\right) + g\!\left(\gamma',\frac{DX}{dt}\right) = g(\gamma',\nabla_{\gamma'}X)" />
                <p>である。Lemma 3.2-2 より <InlineMath math="g(\nabla_{\gamma'}X,\gamma') = 0" /> なので、これは <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面の測地線を見ます。</p>

            <ContentBox type="example" title="Example 3.2-5 (球面の測地線)">
                <p><InlineMath math="S^2" /> で <InlineMath math="\partial_\phi" /> はキリング場である（Example 1.4-3）。測地線 <InlineMath math="(\theta(t),\phi(t))" /> は、単位速さとして <InlineMath math="\dot\theta^2 + \sin^2\theta\,\dot\phi^2 = 1" /> を満たし、Proposition 3.2-3 より <InlineMath math="g(\gamma',\partial_\phi) = \sin^2\theta\,\dot\phi = c" /> は一定である。この2式から</p>
                <BlockMath math="\dot\theta^2 = 1 - \frac{c^2}{\sin^2\theta}" />
                <p>を得る。測地線が極に最も近づく点では <InlineMath math="\dot\theta = 0" /> なので、そこで <InlineMath math="\sin\theta = |c|" /> である。これは、大円が、軸から測った傾きに応じて、極から決まった距離までしか近づかないことを表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-6 (上半平面の測地線は半円)">
                <p><InlineMath math="\mathbb{H}^2" /> で <InlineMath math="\partial_x" /> はキリング場なので（Example 1.4-4）、<InlineMath math="g(\gamma',\partial_x) = \dot x/y^2 = c" /> が一定である。単位速さ <InlineMath math="\dot x^2 + \dot y^2 = y^2" /> と合わせて <InlineMath math="\dot y^2 = y^2 - c^2y^4" /> を得る。<InlineMath math="c = 0" /> なら <InlineMath math="\dot x = 0" /> で鉛直線である。<InlineMath math="c \ne 0" /> のとき、<InlineMath math="dy/dx = \pm\sqrt{1 - c^2y^2}/(cy)" /> より</p>
                <BlockMath math="\frac{cy\,dy}{\sqrt{1-c^2y^2}} = \pm dx" />
                <p>で、積分すると <InlineMath math="-\sqrt{1-c^2y^2}/c = \pm(x-a)" />、すなわち <InlineMath math="(x-a)^2 + y^2 = 1/c^2" /> である。よって <InlineMath math="\mathbb{H}^2" /> の測地線は、鉛直線と、中心が実軸上にある半円である（Example 3.1-3）。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、変分原理と保存則の関係に触れておきます。</p>

            <ContentBox type="remark" title="ネーターの定理との関係">
                <p>Proposition 3.2-3 は、対称性から保存量が出る、ネーターの定理の幾何版です。空間の並進対称性は運動量の保存を、回転対称性は角運動量の保存を与えます。計量が時間と無関係に保たれる時空の測地線では、エネルギーが保存されます。リーマン多様体では、キリング場の個数が多いほど、測地線の方程式は多くの積分を持ち、解きやすくなります。球面や双曲平面の測地線が、座標を使わずに決まるのはそのためです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>エネルギーの第一変分は、測地線方程式の左辺と分点での速度の飛びで与えられる（Theorem 3.2-1）。</li>
                    <li>固定端点の変分に対するエネルギーの臨界点は測地線で、最短曲線は測地線である（Corollary 3.2-1、Theorem 3.2-2）。</li>
                    <li>測地線方程式は <InlineMath math="\tfrac12\sum g_{ij}\dot x^i\dot x^j" /> のオイラー＝ラグランジュ方程式である（Proposition 3.2-2）。</li>
                    <li>キリング場に対し、測地線に沿って <InlineMath math="g(\gamma',X)" /> が保存される（Proposition 3.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
