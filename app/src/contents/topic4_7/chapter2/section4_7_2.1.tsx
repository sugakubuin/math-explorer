import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AffineConnection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベクトル場を微分するには、近くの2点のベクトルを比べる必要があります。しかし、異なる点の接空間は別の空間なので、そのままでは差がとれません。接続は、近くの接空間どうしを結びつける規則で、これがあると、ベクトル場を方向微分できます。本節では、接続を公理で定義し、その成分であるクリストッフェル記号と、曲線に沿った平行移動を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン接続の公理</h2>
            <p className="leading-relaxed">ユークリッド空間では、ベクトル場 <InlineMath math="Y" /> の <InlineMath math="X" /> 方向の微分を、成分ごとの方向微分として定義できました。この微分が満たす基本性質を、そのまま公理にします。以下、<InlineMath math="\mathfrak{X}(M)" /> で <InlineMath math="M" /> 上の滑らかなベクトル場の全体を表します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (アフィン接続)">
                <p>対応 <InlineMath math="\nabla : \mathfrak{X}(M)\times\mathfrak{X}(M) \to \mathfrak{X}(M)" />、<InlineMath math="(X,Y) \mapsto \nabla_XY" /> が、次の3つの条件を満たすとき、<InlineMath math="\nabla" /> を <InlineMath math="M" /> 上の<b>アフィン接続（affine connection）</b>という。<InlineMath math="\nabla_XY" /> を <InlineMath math="Y" /> の <InlineMath math="X" /> 方向の<b>共変微分（covariant derivative）</b>という。</p>
                <p>(1) <InlineMath math="\nabla_{fX+hX'}Y = f\nabla_XY + h\nabla_{X'}Y" />（<InlineMath math="f,h \in C^\infty(M)" />）。</p>
                <p>(2) <InlineMath math="\nabla_X(aY+bY') = a\nabla_XY + b\nabla_XY'" />（<InlineMath math="a,b \in \mathbb{R}" />）。</p>
                <p>(3) <InlineMath math="\nabla_X(fY) = (Xf)\,Y + f\,\nabla_XY" />（積の法則）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (ユークリッド空間の標準接続)">
                <p><InlineMath math="\mathbb{R}^n" /> で <InlineMath math="\displaystyle \nabla_XY = \sum_kX(Y^k)\,\partial_k" /> と定める。(1) は <InlineMath math="X(Y^k) = \sum X^i\partial_iY^k" /> が <InlineMath math="X" /> について関数係数で線形であることから、(2) は微分の線形性から従う。(3) は <InlineMath math="X(fY^k) = (Xf)Y^k + fX(Y^k)" /> による。この接続を<b>標準接続（standard connection）</b>という。</p>
            </ContentBox>
            <p className="leading-relaxed">共変微分 <InlineMath math="(\nabla_XY)_p" /> は、点 <InlineMath math="p" /> でのベクトル場の値だけでなく、<InlineMath math="p" /> の近くでの <InlineMath math="Y" /> の変化にも依存します。依存の仕方を正確に述べます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (局所性)">
                <p><InlineMath math="(\nabla_XY)_p" /> は、<InlineMath math="X_p" /> と、<InlineMath math="p" /> の近傍での <InlineMath math="Y" /> の値だけで決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_p = 0" /> ならば <InlineMath math="(\nabla_XY)_p = 0" /> を示す。<InlineMath math="p" /> を含むチャート <InlineMath math="U" /> で <InlineMath math="X = \sum X^i\partial_i" /> と書き、<InlineMath math="p" /> の近くで <InlineMath math="1" />、<InlineMath math="U" /> の中に台をもつ隆起関数 <InlineMath math="\psi" /> をとる。<InlineMath math="\psi\partial_i" /> と <InlineMath math="\psi X^i" /> は <InlineMath math="M" /> 全体の滑らかな関数、ベクトル場に延びて、<InlineMath math="\psi^2X = \sum(\psi X^i)(\psi\partial_i)" /> である。(1) より</p>
                <BlockMath math="\psi^2\nabla_XY = \nabla_{\psi^2X}Y = \sum(\psi X^i)\nabla_{\psi\partial_i}Y" />
                <p>である。点 <InlineMath math="p" /> で <InlineMath math="\psi(p)X^i(p) = 0" /> なので右辺は <InlineMath math="0" /> で、<InlineMath math="\psi(p) = 1" /> より <InlineMath math="(\nabla_XY)_p = 0" /> を得る。線形性より、<InlineMath math="(\nabla_XY)_p" /> は <InlineMath math="X_p" /> だけで決まる。</p>
                <p><InlineMath math="Y" /> が <InlineMath math="p" /> の近傍で <InlineMath math="0" /> ならば、その近傍に台をもち <InlineMath math="\psi(p) = 1" /> となる隆起関数 <InlineMath math="\psi" /> をとると、<InlineMath math="\psi Y = 0" /> である。(3) より <InlineMath math="0 = \nabla_X(\psi Y) = (X\psi)Y + \psi\nabla_XY" /> となり、<InlineMath math="p" /> で <InlineMath math="Y(p) = 0" />、<InlineMath math="\psi(p) = 1" /> なので <InlineMath math="(\nabla_XY)_p = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、ベクトル場が局所的にしか定義されていなくても、共変微分を考えられます。座標近傍の中で成分を調べましょう。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クリストッフェル記号</h2>
            <p className="leading-relaxed">局所座標では、座標ベクトル場の共変微分を知れば、公理により任意のベクトル場の共変微分が決まります。座標ベクトル場の共変微分を展開したときの係数が、接続を決めるデータです。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (クリストッフェル記号)">
                <p>局所座標 <InlineMath math="(x^1,\ldots,x^n)" /> に対し、次で定まる関数 <InlineMath math="\Gamma^k_{ij}" /> を、この座標に関する<b>クリストッフェル記号（Christoffel symbols）</b>、または<b>接続係数（connection coefficients）</b>という。</p>
                <BlockMath math="\nabla_{\partial_i}\partial_j = \sum_k\Gamma^k_{ij}\,\partial_k" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (極座標)">
                <p><InlineMath math="\mathbb{R}^2\setminus\{0\}" /> の標準接続を、極座標 <InlineMath math="(r,\theta)" /> で書く。<InlineMath math="\partial_r = (\cos\theta,\sin\theta)" />、<InlineMath math="\partial_\theta = (-r\sin\theta,r\cos\theta)" /> を、成分ごとに微分する。</p>
                <BlockMath math="\begin{aligned} \nabla_{\partial_r}\partial_r &= 0, \\ \nabla_{\partial_r}\partial_\theta &= (-\sin\theta,\cos\theta) = \tfrac1r\partial_\theta, \\ \nabla_{\partial_\theta}\partial_r &= (-\sin\theta,\cos\theta) = \tfrac1r\partial_\theta, \\ \nabla_{\partial_\theta}\partial_\theta &= (-r\cos\theta,-r\sin\theta) = -r\,\partial_r \end{aligned}" />
                <p>よって、<InlineMath math="\Gamma^r_{\theta\theta} = -r" />、<InlineMath math="\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r" /> で、他は <InlineMath math="0" /> である。直交座標では <InlineMath math="\Gamma = 0" /> でも、座標を変えると記号が現れる。</p>
            </ContentBox>
            <p className="leading-relaxed">成分による共変微分の表示と、2つの接続の差の性質を示します。後者により、接続の全体は、1つの接続を基準にしたアフィン空間とみなせます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (成分表示と接続の差)">
                <p>(1) 局所座標で、共変微分の成分は次のように表される。</p>
                <BlockMath math="(\nabla_XY)^k = \sum_iX^i\frac{\partial Y^k}{\partial x^i} + \sum_{i,j}\Gamma^k_{ij}X^iY^j" />
                <p>(2) 2つのアフィン接続 <InlineMath math="\nabla,\nabla'" /> に対し、<InlineMath math="D(X,Y) = \nabla_XY - \nabla'_XY" /> は <InlineMath math="(1,2)" /> テンソル場である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="Y = \sum Y^j\partial_j" /> に公理 (1)、(2)、(3) を順に適用すると、<InlineMath math="\displaystyle \nabla_XY = \sum_jX(Y^j)\partial_j + \sum_jY^j\nabla_X\partial_j" /> である。さらに <InlineMath math="\displaystyle \nabla_X\partial_j = \sum_iX^i\Gamma^k_{ij}\partial_k" /> を代入する。局所性（Proposition 2.1-1）により、座標近傍の中で計算してよい。</p>
                <p>(2) 公理 (3) の項 <InlineMath math="(Xf)Y" /> が打ち消し合うので、<InlineMath math="D(X,fY) = fD(X,Y)" /> であり、<InlineMath math="X" /> についても関数係数で線形である。したがって <InlineMath math="D" /> は <InlineMath math="C^\infty(M)" /> 双線形で、テンソル判定定理（4-6 多様体論 の Theorem 5.3-1）によりテンソル場である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、曲線に沿ったベクトル場の微分を定義します。曲線の上でだけ定義されたベクトル場を微分できれば、「ベクトルを曲線に沿って動かす」ことが定式化できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線に沿う共変微分と平行移動</h2>
            <p className="leading-relaxed">滑らかな曲線 <InlineMath math="c : I \to M" /> に対し、各 <InlineMath math="t" /> で <InlineMath math="V(t) \in T_{c(t)}M" /> を与え、<InlineMath math="t" /> について滑らかなものを、<InlineMath math="c" /> に沿うベクトル場といいます。曲線の速度 <InlineMath math="c'(t)" /> はその例です。</p>

            <ContentBox type="definition" title="Definition 2.1-3 (曲線に沿う共変微分)">
                <p><InlineMath math="c" /> に沿うベクトル場 <InlineMath math="V(t) = \sum V^k(t)\partial_k|_{c(t)}" /> に対し、次で定まる <InlineMath math="c" /> に沿うベクトル場を <InlineMath math="V" /> の<b>共変微分（covariant derivative along the curve）</b>といい、<InlineMath math="\dfrac{DV}{dt}" /> または <InlineMath math="D_tV" /> と書く。</p>
                <BlockMath math="\frac{DV}{dt} = \sum_k\Bigl(\frac{dV^k}{dt} + \sum_{i,j}\Gamma^k_{ij}(c(t))\,\frac{dc^i}{dt}\,V^j\Bigr)\partial_k" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (極座標での共変微分)">
                <p><InlineMath math="\mathbb{R}^2\setminus\{0\}" />、<InlineMath math="g = dr^2 + r^2d\theta^2" /> では、<InlineMath math="\Gamma^r_{\theta\theta} = -r" />、<InlineMath math="\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r" /> である。単位円 <InlineMath math="c(t) = (r,\theta) = (1,t)" /> に沿う <InlineMath math="V = \partial_\theta" /> では、<InlineMath math="V^r = 0" />、<InlineMath math="V^\theta = 1" />、<InlineMath math="c' = \partial_\theta" /> なので、次を得る。</p>
                <BlockMath math="\frac{DV}{dt} = \Gamma^r_{\theta\theta}\,\partial_r = -\partial_r" />
                <p>これは、ユークリッド空間で、<InlineMath math="V(t) = (-\sin t,\cos t)" /> を微分した <InlineMath math="V' = (-\cos t,-\sin t) = -\partial_r" /> に一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">この定義が、座標のとり方によらないことを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (共変微分の特徴づけ)">
                <p><InlineMath math="D_t" /> は、次の3条件で一意に定まる。特に、座標によらない。</p>
                <p>(1) <InlineMath math="D_t(aV + bW) = aD_tV + bD_tW" />（<InlineMath math="a,b \in \mathbb{R}" />）。</p>
                <p>(2) <InlineMath math="D_t(fV) = f'V + fD_tV" />（<InlineMath math="f" /> は <InlineMath math="I" /> 上の滑らかな関数）。</p>
                <p>(3) <InlineMath math="V(t) = Y(c(t))" /> と、ベクトル場 <InlineMath math="Y" /> の <InlineMath math="c" /> への制限で書けるとき、<InlineMath math="D_tV = \nabla_{c'(t)}Y" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義の式が (1)、(2) を満たすことは明らかである。(3) は、<InlineMath math="V^k(t) = Y^k(c(t))" /> のとき <InlineMath math="dV^k/dt = \sum c'^i\partial_iY^k" /> なので、Proposition 2.1-2 (1) の式と一致する。逆に、(1)〜(3) を満たす <InlineMath math="D_t" /> があれば、<InlineMath math="V = \sum V^k(t)\,\partial_k|_{c(t)}" /> に対し (1)、(2) より <InlineMath math="D_tV = \sum (V^k)'\partial_k + \sum V^kD_t(\partial_k\circ c)" /> である。(3) より <InlineMath math="\displaystyle D_t(\partial_k\circ c) = \nabla_{c'}\partial_k = \sum_{i,l}c'^i\Gamma^l_{ik}\partial_l" /> なので、定義の式に一致する。3条件に座標は現れないので、座標によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">共変微分が <InlineMath math="0" /> になるベクトル場を、曲線に沿って「変化しない」ベクトル場と考えます。</p>

            <ContentBox type="definition" title="Definition 2.1-4 (平行なベクトル場)">
                <p><InlineMath math="c" /> に沿うベクトル場 <InlineMath math="V" /> が</p>
                <BlockMath math="\frac{DV}{dt} = 0" />
                <p>を満たすとき、<InlineMath math="V" /> は <InlineMath math="c" /> に沿って<b>平行（parallel）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (平行なベクトル場の例)">
                <p>ユークリッド空間では <InlineMath math="\Gamma = 0" /> なので、<InlineMath math="DV/dt = dV/dt" /> で、平行なベクトル場は、定数ベクトル場である。</p>
                <p>一方、極座標の単位円 <InlineMath math="c(t) = (1,t)" /> に沿う <InlineMath math="V = \partial_\theta" /> では、<InlineMath math="DV/dt = -\partial_r \ne 0" /> なので、平行でない。</p>
            </ContentBox>
            <p className="leading-relaxed">平行であるという条件は、成分に関する線形常微分方程式です。したがって、初期値を与えれば解が一意に定まります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (平行移動)">
                <p>滑らかな曲線 <InlineMath math="c : [a,b] \to M" /> と、<InlineMath math="v \in T_{c(a)}M" /> に対し、<InlineMath math="V(a) = v" /> を満たす <InlineMath math="c" /> に沿う平行なベクトル場 <InlineMath math="V" /> が、ただ1つ存在する。写像 <InlineMath math="P_c : T_{c(a)}M \to T_{c(b)}M" />、<InlineMath math="v \mapsto V(b)" /> は線形同型である。これを <InlineMath math="c" /> に沿う<b>平行移動（parallel transport）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c" /> が1つのチャートに入るとき、平行の条件は</p>
                <BlockMath math="\frac{dV^k}{dt} = -\sum_{i,j}\Gamma^k_{ij}(c(t))\,\frac{dc^i}{dt}\,V^j" />
                <p>である。係数は <InlineMath math="t" /> について滑らかなので、線形常微分方程式の理論により、初期値 <InlineMath math="V(a)" /> を与えると、区間全体で解がただ1つ存在し、解は初期値に線形に依存する。一般の <InlineMath math="c" /> は、<InlineMath math="[a,b]" /> のコンパクト性より有限個のチャートに入る小区間に分けられる。各小区間で解を順に延ばし、一意性でつなげばよい。</p>
                <p>線形性は上の依存性から従う。曲線 <InlineMath math="s \mapsto c(a+b-s)" /> に沿う平行移動が、<InlineMath math="P_c" /> の逆写像を与えるので、<InlineMath math="P_c" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、極座標での平行移動を見ます。</p>

            <ContentBox type="example" title="Example 2.1-5 (極座標での平行移動)">
                <p>標準接続で、単位円周 <InlineMath math="c(t) = (r,\theta) = (1,t)" /> に沿う平行なベクトル場 <InlineMath math="V = V^r\partial_r + V^\theta\partial_\theta" /> を調べる。Example 2.1-2 の記号を使うと、平行の条件は次のとおりである。</p>
                <BlockMath math="\begin{aligned} \frac{dV^r}{dt} - V^\theta &= 0, \\ \frac{dV^\theta}{dt} + V^r &= 0 \end{aligned}" />
                <p>初期値 <InlineMath math="V(0) = \partial_r" /> の解は <InlineMath math="V^r = \cos t" />、<InlineMath math="V^\theta = -\sin t" /> である。直交座標で書くと</p>
                <BlockMath math="V = \cos t\,(\cos t,\sin t) - \sin t\,(-\sin t,\cos t) = (1,0)" />
                <p>となり、定ベクトルである。標準接続での平行移動は、ベクトルをそのまま平行に動かすことに一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、平行移動が一般にはどのような性質をもつか、先取りして述べておきます。</p>

            <ContentBox type="remark" title="平行移動は経路に依存する">
                <p>ユークリッド空間では、ベクトルを運ぶ経路によらず、同じ点には同じベクトルが着きます。しかし、一般の接続では、2点を結ぶ経路が違うと、運ばれた先のベクトルが違うことがあります。たとえば球面上で、北極から赤道へ下り、赤道を進み、また北極へ戻ると、ベクトルは出発のときから回転しています。経路依存性は曲率を表す量で、§4.1 の曲率テンソルと、第7章のホロノミーで調べます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アフィン接続は、ベクトル場の方向微分の公理化である（Definition 2.1-1）。</li>
                    <li>接続は、座標ベクトル場の共変微分の係数 <InlineMath math="\Gamma^k_{ij}" /> で決まる。座標を変えると記号は変わる（Definition 2.1-2、Example 2.1-2）。</li>
                    <li>曲線に沿う共変微分が <InlineMath math="0" /> のベクトル場が平行で、初期値から一意に定まる（Definition 2.1-4、Theorem 2.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
