import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CurvatureTensor() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面では、共変微分は偏微分と同じなので、2回微分する順序を入れ替えても結果は変わりません。一般のリーマン多様体では、共変微分の順序を入れ替えると差が生じます。この差が、多様体の曲がり具合を測る曲率テンソルです。本節では、曲率テンソルを定義し、その代数的な対称性と、微分についての恒等式（ビアンキの恒等式）を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共変微分の非可換性と曲率テンソル</h2>
            <p className="leading-relaxed">ベクトル場 <InlineMath math="Z" /> を2回共変微分し、順序を入れ替えた差をとります。ただし、<InlineMath math="X,Y" /> のリー括弧積による補正項が必要です。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (リーマン曲率テンソル)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> のレビ＝チビタ接続 <InlineMath math="\nabla" /> に対し、ベクトル場 <InlineMath math="X,Y,Z" /> から次のベクトル場を対応させる写像 <InlineMath math="R" /> を、<b>リーマン曲率テンソル（Riemann curvature tensor）</b>という。</p>
                <BlockMath math="R(X,Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X,Y]}Z" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (ユークリッド空間)">
                <p><InlineMath math="\mathbb{R}^n" /> の標準計量では、<InlineMath math="\nabla_XZ" /> は <InlineMath math="Z" /> の成分を <InlineMath math="X" /> 方向に微分したものである。よって <InlineMath math="\nabla_X\nabla_YZ - \nabla_Y\nabla_XZ = [X,Y]Z" />（成分ごとの微分）で、<InlineMath math="\nabla_{[X,Y]}Z" /> と一致する。したがって <InlineMath math="R = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義は微分を含みますが、結果は各点のベクトルだけで決まります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (曲率のテンソル性)">
                <p><InlineMath math="R(X,Y)Z" /> は <InlineMath math="X,Y,Z" /> について <InlineMath math="C^\infty(M)" /> 線形である。すなわち、関数 <InlineMath math="f" /> に対し、次が成り立つ。</p>
                <BlockMath math="R(fX,Y)Z = R(X,fY)Z = R(X,Y)(fZ) = f\,R(X,Y)Z" />
                <p>したがって、<InlineMath math="R" /> は <InlineMath math="(1,3)" /> 型のテンソル場で、<InlineMath math="R(X,Y)Z" /> の点 <InlineMath math="p" /> での値は、<InlineMath math="X_p,Y_p,Z_p" /> だけで決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[fX,Y] = f[X,Y] - (Yf)X" /> である。<InlineMath math="X" /> について</p>
                <BlockMath math="\begin{aligned} R(fX,Y)Z &= f\nabla_X\nabla_YZ - \bigl((Yf)\nabla_XZ + f\nabla_Y\nabla_XZ\bigr) \\ &\quad - f\nabla_{[X,Y]}Z + (Yf)\nabla_XZ = f\,R(X,Y)Z \end{aligned}" />
                <p>である。<InlineMath math="R(X,Y) = -R(Y,X)" /> なので、<InlineMath math="Y" /> についても同じである。<InlineMath math="Z" /> について、積の法則 <InlineMath math="\nabla_X(fZ) = (Xf)Z + f\nabla_XZ" /> を使うと</p>
                <BlockMath math="\begin{aligned} R(X,Y)(fZ) &= \bigl(X(Yf) - Y(Xf) - [X,Y]f\bigr)Z \\ &\quad + f\,R(X,Y)Z \end{aligned}" />
                <p>である（<InlineMath math="(Yf)\nabla_XZ" /> と <InlineMath math="(Xf)\nabla_YZ" /> は打ち消し合う）。<InlineMath math="[X,Y]f = X(Yf) - Y(Xf)" /> なので、第1項は <InlineMath math="0" /> である。<InlineMath math="C^\infty(M)" /> 線形な写像は、点ごとの写像を定めるので、後半を得る（4-6 多様体論 の Theorem 5.3-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">局所座標での表示を与えます。座標ベクトル場どうしのリー括弧積は <InlineMath math="0" /> なので、補正項がなくなります。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (曲率の成分)">
                <p>局所座標 <InlineMath math="(x^i)" /> で、次のように成分 <InlineMath math="R^l{}_{kij}" />（添字の位置は下の注意に従う）と共変成分 <InlineMath math="R_{ijkl}" /> を定める。</p>
                <BlockMath math="\begin{aligned} R(\partial_i,\partial_j)\partial_k &= \sum_lR^l{}_{kij}\,\partial_l, \\ R_{ijkl} &= g\bigl(R(\partial_i,\partial_j)\partial_k,\partial_l\bigr) \end{aligned}" />
                <p>このとき、クリストッフェル記号を使って次のように書ける。</p>
                <BlockMath math="\begin{aligned} R^l{}_{kij} &= \partial_i\Gamma^l_{jk} - \partial_j\Gamma^l_{ik} + \sum_m\Gamma^m_{jk}\Gamma^l_{im} \\ &\quad - \sum_m\Gamma^m_{ik}\Gamma^l_{jm} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (球面)">
                <p>単位球面 <InlineMath math="S^2" /> の球座標 <InlineMath math="(\theta,\phi)" /> では、<InlineMath math="\Gamma^\theta_{\phi\phi} = -\sin\theta\cos\theta" />、<InlineMath math="\Gamma^\phi_{\theta\phi} = \cot\theta" /> で、他は <InlineMath math="0" /> である。公式を <InlineMath math="(i,j,k) = (\theta,\phi,\phi)" /> に適用する。</p>
                <BlockMath math="\begin{aligned} R^\theta{}_{\phi\theta\phi} &= \partial_\theta\Gamma^\theta_{\phi\phi} - \partial_\phi\Gamma^\theta_{\theta\phi} - \Gamma^\phi_{\theta\phi}\Gamma^\theta_{\phi\phi} \\ &= (\sin^2\theta - \cos^2\theta) + \cos^2\theta = \sin^2\theta \end{aligned}" />
                <p>である（<InlineMath math="\Gamma^\theta_{\theta m} = 0" /> より第3項は消える）。<InlineMath math="R^\phi{}_{\phi\theta\phi} = 0" /> と合わせて、<InlineMath math="R(\partial_\theta,\partial_\phi)\partial_\phi = \sin^2\theta\,\partial_\theta" /> である。したがって <InlineMath math="g(R(\partial_\theta,\partial_\phi)\partial_\phi,\partial_\theta) = \sin^2\theta" /> は、<InlineMath math="g_{\theta\theta}g_{\phi\phi} - g_{\theta\phi}^2 = \sin^2\theta" /> と等しい。</p>
            </ContentBox>
            <p className="leading-relaxed">なお、成分の添字の記法は文献によって異なります。以下では、成分の記号 <InlineMath math="R_{ijkl}" /> を使うときは、常に Definition 4.1-2 の定義に従います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率テンソルの対称性</h2>
            <p className="leading-relaxed">曲率テンソルは、4つの引数をもちますが、独立な成分はそれより少なくなります。次の対称性が成り立ちます。ここで、<InlineMath math="R(X,Y,Z,W) = g(R(X,Y)Z,W)" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (曲率テンソルの対称性)">
                <p>(1) <InlineMath math="R(X,Y,Z,W) = -R(Y,X,Z,W)" /></p>
                <p>(2) <InlineMath math="R(X,Y,Z,W) = -R(X,Y,W,Z)" /></p>
                <p>(3) （第1ビアンキ恒等式）次が成り立つ。</p>
                <BlockMath math="R(X,Y)Z + R(Y,Z)X + R(Z,X)Y = 0" />
                <p>(4) <InlineMath math="R(X,Y,Z,W) = R(Z,W,X,Y)" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は定義から明らかである。</p>
                <p>(2) 計量的の条件を2回使うと</p>
                <BlockMath math="\begin{aligned} XY\,g(Z,W) &= g(\nabla_X\nabla_YZ,W) + g(\nabla_YZ,\nabla_XW) \\ &\quad + g(\nabla_XZ,\nabla_YW) + g(Z,\nabla_X\nabla_YW) \end{aligned}" />
                <p>である。<InlineMath math="X,Y" /> を入れ替えて引くと、中央の2項は打ち消し合う。また、<InlineMath math="[X,Y]g(Z,W) = g(\nabla_{[X,Y]}Z,W) + g(Z,\nabla_{[X,Y]}W)" /> である。<InlineMath math="XY - YX - [X,Y] = 0" /> なので、<InlineMath math="g(R(X,Y)Z,W) + g(Z,R(X,Y)W) = 0" /> を得る。</p>
                <p>(3) ねじれなしの条件 <InlineMath math="\nabla_YZ - \nabla_ZY = [Y,Z]" /> を使う。<InlineMath math="X,Y,Z" /> の巡回和を <InlineMath math="\mathfrak{S}" /> と書く。</p>
                <BlockMath math="\mathfrak{S}\bigl(\nabla_X\nabla_YZ - \nabla_Y\nabla_XZ\bigr) = \mathfrak{S}\,\nabla_X(\nabla_YZ - \nabla_ZY) = \mathfrak{S}\,\nabla_X[Y,Z]" />
                <p>である（<InlineMath math="\mathfrak{S}\nabla_Y\nabla_XZ = \mathfrak{S}\nabla_X\nabla_ZY" /> と巡回的に置き換えた）。また <InlineMath math="\mathfrak{S}\nabla_{[X,Y]}Z = \mathfrak{S}\nabla_{[Y,Z]}X" /> である。よって</p>
                <BlockMath math="\begin{aligned} \mathfrak{S}\,R(X,Y)Z &= \mathfrak{S}\bigl(\nabla_X[Y,Z] - \nabla_{[Y,Z]}X\bigr) \\ &= \mathfrak{S}\,[X,[Y,Z]] = 0 \end{aligned}" />
                <p>で、最後はヤコビ恒等式である。</p>
                <p>(4) <InlineMath math="(XYZW)" /> で <InlineMath math="R(X,Y,Z,W)" /> を表す。(3) に <InlineMath math="W" /> を内積した <InlineMath math="(XYZW) + (YZXW) + (ZXYW) = 0" /> の、文字を巡回的に <InlineMath math="(X,Y,Z,W)\to(Y,Z,W,X)\to(Z,W,X,Y)\to(W,X,Y,Z)" /> と置き換えた4つの式を足す。(1)、(2) を使うと、12個の項のうち8個は打ち消し合い、残るのは次の式である。</p>
                <BlockMath math="2(ZXYW) + 2(YWXZ) = 0" />
                <p>(2) より <InlineMath math="(YWXZ) = -(YWZX)" /> なので、<InlineMath math="(ZXYW) = (YWZX)" /> を得る。文字を置き換えると (4) になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、独立な成分の個数を見ます。</p>

            <ContentBox type="example" title="Example 4.1-3 (独立な成分の個数)">
                <p>次元 <InlineMath math="2" /> では、対称性 (1)、(2) より、<InlineMath math="R_{ijkl}" /> で <InlineMath math="i \ne j" /> かつ <InlineMath math="k \ne l" /> の成分だけが残り、それらは <InlineMath math="R_{1212}" /> の符号違いなので、独立な成分は <InlineMath math="R_{1212}" /> の1つだけである。球面では <InlineMath math="R_{\theta\phi\phi\theta} = \sin^2\theta" /> で、<InlineMath math="R_{\theta\phi\theta\phi} = -\sin^2\theta" /> である（Example 4.1-2 と (2)）。</p>
            </ContentBox>
            <p className="leading-relaxed">次元 <InlineMath math="n" /> では、独立な成分の個数は <InlineMath math="n^2(n^2-1)/12" /> です。これは、<InlineMath math="n = 2" /> で <InlineMath math="1" />、<InlineMath math="n = 3" /> で <InlineMath math="6" />、<InlineMath math="n = 4" /> で <InlineMath math="20" /> となります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第2ビアンキ恒等式</h2>
            <p className="leading-relaxed">曲率テンソルの共変微分についても、次の恒等式があります。証明では、クリストッフェル記号が1点で消える座標（Proposition 2.3-3）を使うと、計算が簡単になります。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (第2ビアンキ恒等式)">
                <p>曲率テンソル <InlineMath math="R" /> の共変微分について、次が成り立つ。</p>
                <BlockMath math="(\nabla_XR)(Y,Z)W + (\nabla_YR)(Z,X)W + (\nabla_ZR)(X,Y)W = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺はテンソルなので、点 <InlineMath math="p" /> で座標ベクトル場 <InlineMath math="\partial_i,\partial_j,\partial_k,\partial_m" /> について確かめれば十分である。<InlineMath math="p" /> で <InlineMath math="\Gamma^l_{ij}(p) = 0" /> となる座標をとる（Proposition 2.3-3）。<InlineMath math="p" /> で、共変微分の座標表示の <InlineMath math="\Gamma" /> を含む項はすべて消えるので <InlineMath math="(\nabla_aR)^l{}_{kij} = \partial_aR^l{}_{kij}" /> である。また Definition 4.1-2 の公式で、<InlineMath math="\Gamma\Gamma" /> の項の微分は、<InlineMath math="p" /> で <InlineMath math="\Gamma = 0" /> なので消え</p>
                <BlockMath math="\partial_aR^l{}_{kij} = \partial_a\partial_i\Gamma^l_{jk} - \partial_a\partial_j\Gamma^l_{ik}" />
                <p>となる。<InlineMath math="(a,i,j)" /> について巡回和をとると、6つの項が打ち消し合って <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面での確認を見ます。</p>

            <ContentBox type="example" title="Example 4.1-4 (球面での確認)">
                <p>球面 <InlineMath math="S^2" /> では、<InlineMath math="R" /> は計量 <InlineMath math="g" /> から作られる（§4.2 で示すように <InlineMath math="R(X,Y)Z = g(Y,Z)X - g(X,Z)Y" />）。<InlineMath math="\nabla g = 0" /> なので、<InlineMath math="\nabla R = 0" /> となり、第2ビアンキ恒等式は自明に成り立つ。</p>
            </ContentBox>
            <p className="leading-relaxed">曲率テンソルの意味と、記号について補足します。</p>

            <ContentBox type="remark" title="曲率が測るもの">
                <p>曲率は、平行移動の経路依存性を測ります。<InlineMath math="X,Y" /> で張られる小さい平行四辺形の周りに、ベクトル <InlineMath math="Z" /> を平行移動して一周させると、<InlineMath math="Z" /> は <InlineMath math="R(X,Y)Z" /> に比例する量だけずれます（§7.4 のホロノミー）。たとえば、球面上で緯線に沿って一周した平行移動のずれは、囲む領域の面積（<InlineMath math="K = 1" /> なので、面積と同じ値）の角度となります。また、曲率が <InlineMath math="0" /> であることは、局所的にユークリッド空間と等長であることと同値です（§4.2）。なお、曲率テンソルの符号や添字の並べ方は、文献により異なります。本書では、<InlineMath math="R(X,Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X,Y]}Z" /> に統一します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲率テンソルは <InlineMath math="R(X,Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X,Y]}Z" /> で、テンソル場である（Definition 4.1-1、Proposition 4.1-1）。</li>
                    <li>成分は、クリストッフェル記号の微分と積で書ける（Definition 4.1-2）。</li>
                    <li>反対称性、第1ビアンキ恒等式、対組の対称性が成り立つ（Proposition 4.1-2）。</li>
                    <li>第2ビアンキ恒等式が成り立つ（Theorem 4.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
