import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function DistanceAndVolumeForm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">計量が与えられると、曲線の長さが測れます。そして、2点を結ぶ曲線の長さの下限として、2点間の距離が定まります。この距離が、もとの多様体の位相と矛盾しないことを確かめます。また、<InlineMath math="n" /> 次元の「体積」を測る微分形式も構成します。以後、特に断らない限り多様体は連結とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線の長さ</h2>
            <p className="leading-relaxed">ユークリッド空間では、曲線の長さは速さの積分でした。速さを計量で測り直せば、同じ式が一般の多様体で使えます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (曲線の長さ)">
                <p>連続な曲線 <InlineMath math="c : [a,b] \to M" /> に対し、区間の分割 <InlineMath math="a = t_0 < \cdots < t_k = b" /> があって、各 <InlineMath math="[t_{i-1},t_i]" /> 上で滑らかなとき、<InlineMath math="c" /> は<b>区分的に滑らか（piecewise smooth）</b>であるという。リーマン多様体 <InlineMath math="(M,g)" /> 上の区分的に滑らかな曲線 <InlineMath math="c" /> に対し、<InlineMath math="|c'(t)| = \sqrt{g(c'(t),c'(t))}" /> を<b>速さ</b>といい、次を <InlineMath math="c" /> の<b>長さ（length）</b>という。</p>
                <BlockMath math="L(c) = \int_a^b |c'(t)|\,dt" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (球面の緯線)">
                <p><InlineMath math="S^2" /> の緯線 <InlineMath math="c(t) = (\theta_0, t)" />（<InlineMath math="0 \le t \le 2\pi" />）を考える。<InlineMath math="g = d\theta^2 + \sin^2\theta\,d\phi^2" /> より <InlineMath math="c' = \partial_\phi" /> の速さは <InlineMath math="\sin\theta_0" /> なので、次のようになる。</p>
                <BlockMath math="L(c) = \int_0^{2\pi}\sin\theta_0\,dt = 2\pi\sin\theta_0" />
                <p>赤道（<InlineMath math="\theta_0 = \pi/2" />）では <InlineMath math="2\pi" />、極に近づくと <InlineMath math="0" /> に近づく。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>球面の緯線。<InlineMath math="theta_0=\pi/3" /> の場合を示した。</>}>
                <Fig1_2_1 />
            </Figure>
            <p className="leading-relaxed">長さは、曲線の見かけのパラメータによらない量です。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (再パラメータ化に対する不変性)">
                <p><InlineMath math="\tau : [\tilde a,\tilde b] \to [a,b]" /> が区分的に滑らかな全単射で <InlineMath math="\tau' \ne 0" /> のとき、<InlineMath math="L(c\circ\tau) = L(c)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律より <InlineMath math="(c\circ\tau)'(s) = \tau'(s)\,c'(\tau(s))" /> なので、速さは <InlineMath math="|\tau'(s)|\,|c'(\tau(s))|" /> である。置換積分により</p>
                <BlockMath math="\begin{aligned} L(c\circ\tau) &= \int_{\tilde a}^{\tilde b}|c'(\tau(s))|\,|\tau'(s)|\,ds \\ &= \int_a^b|c'(t)|\,dt \end{aligned}" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、曲線の長さが曲線の像と向きだけで決まることがわかりました。次に、長さの下限として距離を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン距離</h2>
            <p className="leading-relaxed">連結な多様体では、任意の2点を区分的に滑らかな曲線で結べます。結べる点の集合が、チャートの中の線分によって開かつ閉になるからです。そこで次の定義ができます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (リーマン距離)">
                <p>連結なリーマン多様体 <InlineMath math="(M,g)" /> の2点 <InlineMath math="p, q" /> に対し、次を<b>リーマン距離（Riemannian distance）</b>という。</p>
                <BlockMath math="d_g(p,q) = \inf\{L(c) : c \text{ は } p \text{ から } q \text{ への区分的に滑らかな曲線}\}" />
                <p>混乱のないときは <InlineMath math="d(p,q)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (ユークリッド空間)">
                <p><InlineMath math="\mathbb{R}^n" /> の標準計量で、<InlineMath math="p" /> から <InlineMath math="q" /> への任意の曲線 <InlineMath math="c" /> に対し</p>
                <BlockMath math="L(c) = \int_a^b|c'|\,dt \ge \left|\int_a^bc'\,dt\right| = |q-p|" />
                <p>である。線分の長さは <InlineMath math="|q-p|" /> なので、<InlineMath math="d(p,q) = |q-p|" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (上半平面の鉛直線)">
                <p><InlineMath math="\mathbb{H}^2" /> の2点 <InlineMath math="(0,1)" /> と <InlineMath math="(0,y_1)" />（<InlineMath math="y_1 > 1" />）を結ぶ曲線 <InlineMath math="c = (x(t),y(t))" /> の速さは <InlineMath math="\sqrt{x'^2+y'^2}/y \ge |y'|/y" /> なので</p>
                <BlockMath math="L(c) \ge \int_a^b\frac{|y'|}{y}\,dt \ge \left|\int_a^b\frac{y'}{y}\,dt\right| = \log y_1" />
                <p>である。鉛直線分 <InlineMath math="c(t) = (0,t)" />（<InlineMath math="1 \le t \le y_1" />）の長さは <InlineMath math="\displaystyle \int_1^{y_1}dt/t = \log y_1" /> なので、<InlineMath math="d((0,1),(0,y_1)) = \log y_1" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">距離の下限が実際に距離の公理を満たすこと、さらに距離が定める位相がもとの多様体の位相と一致することを示します。後者がなければ、多様体としての議論と距離空間としての議論が食い違ってしまいます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (リーマン距離は距離であり、位相を定める)">
                <p>連結なリーマン多様体 <InlineMath math="(M,g)" /> で、<InlineMath math="d_g" /> は <InlineMath math="M" /> 上の距離であり、<InlineMath math="d_g" /> が定める位相は <InlineMath math="M" /> の多様体としての位相と一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対称性は曲線を逆にたどればよく、三角不等式は2つの曲線をつなげればよい。<InlineMath math="d(p,p) = 0" /> も明らかである。残りは <InlineMath math="p \ne q" /> のとき <InlineMath math="d(p,q) > 0" /> であることと、位相の一致である。</p>
                <p>点 <InlineMath math="p" /> を中心とするチャート <InlineMath math="(U,\varphi)" />（<InlineMath math="\varphi(p) = 0" />）と、閉球 <InlineMath math="\bar B_r(0) \subset \varphi(U)" /> をとる。<InlineMath math="K' = \varphi^{-1}(B_r(0))" /> とおく。コンパクト集合 <InlineMath math="\bar B_r(0) \times S^{n-1}" /> 上で連続関数 <InlineMath math="(x,\xi) \mapsto \sum g_{ij}(x)\xi^i\xi^j" /> は正の最小値 <InlineMath math="a^2" /> と最大値 <InlineMath math="b^2" /> をもつ。よって <InlineMath math="\varphi^{-1}(\bar B_r(0))" /> の点で、座標成分が <InlineMath math="\xi" /> の接ベクトル <InlineMath math="v" /> は <InlineMath math="a|\xi| \le |v| \le b|\xi|" /> を満たす。</p>
                <p><InlineMath math="p" /> から出る区分的に滑らかな曲線 <InlineMath math="c" /> を考える。<InlineMath math="c" /> が <InlineMath math="K'" /> の中にとどまるなら、<InlineMath math="\varphi\circ c" /> のユークリッドの長さが <InlineMath math="|\varphi(c(1))|" /> 以上なので、<InlineMath math="L(c) \ge a|\varphi(c(1))|" /> である。<InlineMath math="c" /> が <InlineMath math="K'" /> を出るなら、<InlineMath math="|\varphi(c(t_1))| = r" /> となる最初の時刻 <InlineMath math="t_1" /> までの長さが <InlineMath math="ar" /> 以上で、これは終点が <InlineMath math="K'" /> にあるときも <InlineMath math="ar > a|\varphi(q)|" /> を与える。したがって次が成り立つ。</p>
                <BlockMath math="\begin{aligned} q \in K' &\Rightarrow d(p,q) \ge a|\varphi(q)|, \\ q \notin K' &\Rightarrow d(p,q) \ge ar \end{aligned}" />
                <p>また <InlineMath math="q \in K'" /> には、チャートの中の線分が結ぶので <InlineMath math="d(p,q) \le b|\varphi(q)|" /> である。</p>
                <p>これから <InlineMath math="d(p,q) > 0" />（<InlineMath math="p \ne q" />）が従う。位相の一致は次のとおり。開集合 <InlineMath math="W \ni p" /> に対し、<InlineMath math="r" /> を小さくとって <InlineMath math="K' \subset W" /> とすれば、上の2つ目の不等式より <InlineMath math="\{q : d(p,q) < ar\} \subset K' \subset W" /> となるので、<InlineMath math="W" /> は <InlineMath math="d" /> について開である。逆に <InlineMath math="d" /> について開な集合 <InlineMath math="O \ni p" /> は、ある球 <InlineMath math="\{d(p,\cdot) < \varepsilon\}" /> を含む。この球は、3つ目の不等式より <InlineMath math="\{q \in K' : b|\varphi(q)| < \varepsilon\}" />、すなわち <InlineMath math="p" /> の多様体としての近傍を含む。よって <InlineMath math="O" /> は多様体として開である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、「距離」「近傍」「収束」といった距離空間の言葉が、そのまま多様体の言葉として使えます。最後に、体積を測る形式を定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">体積形式</h2>
            <p className="leading-relaxed">座標の微小な直方体の体積は、座標ベクトルの張る平行体の体積です。それは、グラム行列式 <InlineMath math="\det g_{ij}" /> の平方根で与えられます。向きづけられた多様体では、これを <InlineMath math="n" /> 次の微分形式として座標によらずに定義できます。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (リーマン体積形式)">
                <p>向きづけられた <InlineMath math="n" /> 次元リーマン多様体 <InlineMath math="(M,g)" /> で、正の向きのチャート <InlineMath math="(x^1,\ldots,x^n)" /> に対し、次の <InlineMath math="n" /> 次形式を<b>リーマン体積形式（Riemannian volume form）</b>、または<b>体積要素（volume element）</b>といい、<InlineMath math="dV_g" />、<InlineMath math="dV" />、<InlineMath math="\mathrm{vol}_g" /> と書く。</p>
                <BlockMath math="dV = \sqrt{\det(g_{ij})}\;dx^1\wedge\cdots\wedge dx^n" />
                <p>コンパクトな <InlineMath math="M" /> に対し、<InlineMath math="\displaystyle \mathrm{Vol}(M) = \int_M dV" /> を<b>体積</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (ユークリッド空間と上半平面の体積形式)">
                <p><InlineMath math="\mathbb{R}^n" /> では <InlineMath math="g_{ij} = \delta_{ij}" /> なので、<InlineMath math="dV = dx^1\wedge\cdots\wedge dx^n" /> で、立方体 <InlineMath math="[0,1]^n" /> の体積は <InlineMath math="1" /> である。</p>
                <p>上半平面 <InlineMath math="H = \{y > 0\}" />、<InlineMath math="g = (dx^2 + dy^2)/y^2" /> では、<InlineMath math="\det(g_{ij}) = y^{-4}" /> なので、次を得る。</p>
                <BlockMath math="dV = \frac{dx\wedge dy}{y^2}" />
                <p>領域 <InlineMath math="\{0 < x < 1,\ y > 1\}" /> の体積は、<InlineMath math="\displaystyle \int_0^1dx\int_1^\infty\frac{dy}{y^2} = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、体積形式が、チャートの選び方によらないことを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (座標によらないこと)">
                <p>体積形式は、正の向きのチャートの選び方によらず、どこでも <InlineMath math="0" /> でない <InlineMath math="n" /> 次の滑らかな形式を定める。正の向きの正規直交基底 <InlineMath math="e_1,\ldots,e_n" /> に対して <InlineMath math="dV(e_1,\ldots,e_n) = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の向きの2つのチャート <InlineMath math="x" />、<InlineMath math="y" /> の座標変換のヤコビ行列を <InlineMath math="J = (\partial x^i/\partial y^a)" /> とする。<InlineMath math="\det J > 0" /> である。計量の成分は <InlineMath math="g^y_{ab} = \sum J^i_aJ^j_bg^x_{ij}" /> と変わるので、<InlineMath math="\det g^y = (\det J)^2\det g^x" /> となる。一方 <InlineMath math="dx^1\wedge\cdots\wedge dx^n = \det J\,dy^1\wedge\cdots\wedge dy^n" /> である。したがって</p>
                <BlockMath math="\sqrt{\det g^x}\,dx^1\wedge\cdots\wedge dx^n = \sqrt{\det g^y}\,dy^1\wedge\cdots\wedge dy^n" />
                <p>が成り立つ。滑らかで <InlineMath math="0" /> でないことは <InlineMath math="g_{ij}" /> が滑らかで正定値であることから従う。正の向きの正規直交基底を <InlineMath math="e_i = \sum A^j_i\partial_j" />（<InlineMath math="\det A > 0" />）と書くと、<InlineMath math="\delta_{ik} = g(e_i,e_k) = (A^{T}gA)_{ik}" /> より <InlineMath math="(\det A)^2\det g = 1" /> となり、<InlineMath math="dV(e_1,\ldots,e_n) = \sqrt{\det g}\det A = 1" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な空間で、体積形式を計算してみます。</p>

            <ContentBox type="example" title="Example 1.2-5 (球面の面積)">
                <p><InlineMath math="S^2" /> の座標 <InlineMath math="(\theta,\phi)" /> では <InlineMath math="\det g_{ij} = \sin^2\theta" /> なので、<InlineMath math="dV = \sin\theta\,d\theta\wedge d\phi" /> である。座標がカバーしない1本の子午線は面積 <InlineMath math="0" /> なので、全面積は次のとおりである。</p>
                <BlockMath math="\mathrm{Vol}(S^2) = \int_0^{2\pi}\!\!\int_0^\pi\sin\theta\,d\theta\,d\phi = 4\pi" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-6 (上半平面の面積要素)">
                <p><InlineMath math="\mathbb{H}^2" /> では <InlineMath math="\det g_{ij} = y^{-4}" /> なので、<InlineMath math="dV = y^{-2}dx\wedge dy" /> である。無限に広がる領域 <InlineMath math="\{|x| < 1,\ y > 1\}" /> の面積は、次のように有限になる。</p>
                <BlockMath math="\int_{-1}^1\!\!\int_1^\infty\frac{dy}{y^2}\,dx = 2" />
                <p>ユークリッド計量では、この領域の面積は無限大である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、向きづけられない場合の扱いに触れておきます。</p>

            <ContentBox type="remark" title="向きづけ不可能な多様体の体積">
                <p>メビウスの帯のように向きづけ不可能な多様体では、<InlineMath math="n" /> 次の形式としての体積形式は定義できません。しかし、各座標で <InlineMath math="\sqrt{\det g_{ij}}\,|dx^1\cdots dx^n|" /> とおいた「密度」はチャートによらずに定まり、体積は測れます。向きづけを仮定しないでも、体積や積分の概念は使えます。本コースでは、向きづけられた場合に絞って形式として扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲線の長さは速さの積分で、再パラメータ化によらない（Definition 1.2-1、Proposition 1.2-1）。</li>
                    <li>リーマン距離は距離を定め、その位相は多様体の位相と一致する（Theorem 1.2-1）。</li>
                    <li>体積形式は <InlineMath math="\sqrt{\det g_{ij}}\,dx^1\wedge\cdots\wedge dx^n" /> で、座標によらない（Proposition 1.2-2）。</li>
                    <li>球面の面積は <InlineMath math="4\pi" />、上半平面の領域は無限に広がっても面積が有限になりうる（Example 1.2-5、Example 1.2-6）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
