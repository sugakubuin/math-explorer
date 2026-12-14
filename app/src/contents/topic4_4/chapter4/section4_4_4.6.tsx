import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SphericalHarmonics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">球面上の関数を展開するときの基本となるのが、球面調和関数です。円周上のフーリエ級数にあたるものを、球面で作ります。緯度の方向には、ルジャンドル多項式を微分して得られる関数が現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">球面上の点は2つの角で指定されます。変数分離を行うと、経度の方向は三角関数になり、緯度の方向の方程式が、ルジャンドルの方程式を一般化した形になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">陪ルジャンドル関数</h2>

            <ContentBox type="definition" title="Definition 4.6-1 (陪ルジャンドル関数)">
                <p><InlineMath math="0 \le m \le n" /> に対し、次の関数を<b>陪ルジャンドル関数</b>（ルジャンドル陪関数）という。文献によっては符号 <InlineMath math="(-1)^m" /> を付けて定義する。</p>
                <BlockMath math="P_n^m(x) = (1-x^2)^{m/2}\,\frac{d^m}{dx^m}P_n(x)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (低い次数)">
                <p><InlineMath math="P_n^0 = P_n" /> であり、<InlineMath math="P_1^1 = \sqrt{1-x^2}" />、<InlineMath math="P_2^1 = 3x\sqrt{1-x^2}" />、<InlineMath math="P_2^2 = 3(1-x^2)" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">陪ルジャンドル関数も、微分方程式と直交関係を満たします。</p>

            <ContentBox type="proposition" title="Proposition 4.6-1 (方程式と直交性)">
                <p><InlineMath math="y = P_n^m" /> は次の<b>陪ルジャンドル方程式</b>を満たす。</p>
                <BlockMath math="\begin{aligned} &\bigl((1-x^2)y'\bigr)' \\ &+ \left(n(n+1) - \frac{m^2}{1-x^2}\right)y = 0 \end{aligned}" />
                <p>また同じ <InlineMath math="m" /> について、次の直交関係が成り立つ。</p>
                <BlockMath math="\int_{-1}^1P_n^mP_k^m\,dx = \frac{2}{2n+1}\,\frac{(n+m)!}{(n-m)!}\,\delta_{nk}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ルジャンドルの方程式を <InlineMath math="m" /> 回微分すると、<InlineMath math="u = P_n^{(m)}" /> は</p>
                <BlockMath math="\begin{aligned} &(1-x^2)u'' - 2(m+1)x\,u' \\ &+ (n-m)(n+m+1)\,u = 0 \end{aligned}" />
                <p>を満たす。<InlineMath math="y = (1-x^2)^{m/2}u" /> を代入すれば陪方程式を得る。この <InlineMath math="u" /> の方程式は重み <InlineMath math="(1-x^2)^m" /> の固有値問題なので、<InlineMath math="n \ne k" /> なら直交する。ノルム <InlineMath math="I_m = \int(1-x^2)^m(P_n^{(m)})^2dx" /> については、<InlineMath math="(m-1)" /> 回微分した方程式から</p>
                <BlockMath math="\begin{aligned} &\bigl((1-x^2)^mP_n^{(m)}\bigr)' \\ &= -(n-m+1)(n+m)\,(1-x^2)^{m-1}P_n^{(m-1)} \end{aligned}" />
                <p>が従う。部分積分により <InlineMath math="I_m = (n-m+1)(n+m)\,I_{m-1}" /> となり、<InlineMath math="I_0 = 2/(2n+1)" /> から結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指数 <InlineMath math="m" /> は、経度の方向にどれだけ振動するかを表します。次数 <InlineMath math="n" /> に対して <InlineMath math="m" /> の絶対値は <InlineMath math="n" /> を超えられません。次数を固定すると、独立な関数は有限個だけです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">球面調和関数</h2>
            <p className="leading-relaxed">球面の点を極座標 <InlineMath math="(\theta, \varphi)" /> で表し、経度方向の <InlineMath math="e^{im\varphi}" /> と組み合わせます。</p>

            <ContentBox type="definition" title="Definition 4.6-2 (球面調和関数)">
                <p><InlineMath math="-n \le m \le n" /> に対し、次の関数を <InlineMath math="n" /> 次の<b>球面調和関数</b>という。</p>
                <BlockMath math="Y_n^m(\theta,\varphi) = N_{nm}\,P_n^{|m|}(\cos\theta)\,e^{im\varphi}" />
                <p>定数は次のようにとる。</p>
                <BlockMath math="N_{nm} = \sqrt{\frac{(2n+1)\,(n-|m|)!}{4\pi\,(n+|m|)!}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-2 (0次と1次)">
                <p><InlineMath math="Y_0^0 = 1/\sqrt{4\pi}" />、<InlineMath math="Y_1^0 = \sqrt{3/(4\pi)}\cos\theta" />、<InlineMath math="Y_1^{\pm1} = \sqrt{3/(8\pi)}\sin\theta\,e^{\pm i\varphi}" /> である。単位ベクトルの座標 <InlineMath math="x, y, z" /> の一次式になっている。</p>
            </ContentBox>
            <p className="leading-relaxed">この定数により、球面上のノルムが 1 にそろいます。</p>
            <p className="leading-relaxed">固有関数としての性質を調べるために、3次元のラプラシアンを球座標で表します。また、球面上の積分を次で定め、2乗可積分な関数の空間を <InlineMath math="L^2(S^2)" /> と書きます。</p>
            <BlockMath math="\int_{S^2}f\,d\sigma = \int_0^{2\pi}\!\!\int_0^\pi f\,\sin\theta\,d\theta\,d\varphi" />
            <p className="leading-relaxed">球座標の変数変換により、この値は単位球上の <InlineMath math="f(x/|x|)" /> の積分の3倍なので、回転で変わりません。</p>

            <ContentBox type="lemma" title="Lemma 4.6-1 (球座標のラプラシアン)">
                <p>球座標 <InlineMath math="(r,\theta,\varphi)" /> で、次が成り立つ。<InlineMath math="\Delta_S" /> を<b>球面ラプラシアン</b>という。</p>
                <BlockMath math="\Delta = \partial_r^2 + \frac2r\,\partial_r + \frac{1}{r^2}\,\Delta_S" />
                <BlockMath math="\Delta_S = \frac{1}{\sin\theta}\,\partial_\theta(\sin\theta\,\partial_\theta) + \frac{1}{\sin^2\theta}\,\partial_\varphi^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>平面の極座標のラプラシアン（微分積分学）を2回使う。まず <InlineMath math="x = \rho\cos\varphi" />、<InlineMath math="y = \rho\sin\varphi" /> とおくと</p>
                <BlockMath math="\Delta = \partial_z^2 + \partial_\rho^2 + \frac1\rho\,\partial_\rho + \frac{1}{\rho^2}\,\partial_\varphi^2" />
                <p>である。次に <InlineMath math="z = r\cos\theta" />、<InlineMath math="\rho = r\sin\theta" /> とおくと、<InlineMath math="\partial_z^2 + \partial_\rho^2 = \partial_r^2 + r^{-1}\partial_r + r^{-2}\partial_\theta^2" /> となる。また <InlineMath math="\partial_\rho = \sin\theta\,\partial_r + (\cos\theta/r)\,\partial_\theta" /> である。これらを代入して整理すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この表示を使って、球面調和関数の性質を調べます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 (直交性と固有関数性)">
                <p><InlineMath math="\{Y_n^m\}" /> は <InlineMath math="L^2(S^2)" /> の正規直交系である。球面ラプラシアン <InlineMath math="\Delta_S" /> について <InlineMath math="\Delta_SY_n^m = -n(n+1)Y_n^m" /> が成り立ち、<InlineMath math="r^nY_n^m" /> は <InlineMath math="n" /> 次の斉次調和多項式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>経度の積分は <InlineMath math="2\pi\delta_{mm'}" /> で、残りは <InlineMath math="x = \cos\theta" /> とおくと Proposition 4.6-1 に帰着する。固有値の式は、Lemma 4.6-1 の <InlineMath math="\Delta_S" /> で見れば陪ルジャンドル方程式そのものである。このとき <InlineMath math="\Delta(r^nY) = r^{n-2}(n(n+1)+\Delta_S)Y = 0" /> となる。また <InlineMath math="r^nY_n^m" /> は、<InlineMath math="(x\pm iy)^{|m|}" /> と、<InlineMath math="z" /> と <InlineMath math="r^2" /> の多項式との積の定数倍である。<InlineMath math="P_n^{(|m|)}" /> の偶奇が <InlineMath math="n-|m|" /> に一致するからである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、これらの関数で球面上のすべての関数を表せることを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.6-2 (完全性)">
                <p><InlineMath math="n" /> 次の斉次調和多項式を球面に制限した空間 <InlineMath math="\mathcal{H}_n" /> の次元は <InlineMath math="2n+1" /> で、<InlineMath math="\{Y_n^m\}_{|m|\le n}" /> はその基底である。さらに全体 <InlineMath math="\{Y_n^m\}" /> は <InlineMath math="L^2(S^2)" /> の完全正規直交系である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3変数の <InlineMath math="n" /> 次斉次多項式の空間 <InlineMath math="\mathcal{P}_n" /> に、<InlineMath math="\langle p, q\rangle = p(\partial)\bar q" /> で内積を入れる。<InlineMath math="r^2" /> を掛ける写像の随伴はラプラシアンなので、<InlineMath math="\mathcal{P}_n" /> は調和なものと <InlineMath math="r^2\mathcal{P}_{n-2}" /> の直交直和になる（フィッシャー分解）。よって調和なものの次元は <InlineMath math="\dim\mathcal{P}_n - \dim\mathcal{P}_{n-2} = 2n+1" /> である。<InlineMath math="2n+1" /> 個の直交する <InlineMath math="Y_n^m" /> は基底になる。完全性を示す。<InlineMath math="m" /> を固定して <InlineMath math="k = |m|" /> とする。<InlineMath math="P_n^{(k)}" />（<InlineMath math="n \ge k" />）は重み <InlineMath math="(1-x^2)^k" /> の直交多項式系なので完全である（Theorem 4.5-1）。<InlineMath math="g \in L^2(-1,1)" /> に対し、<InlineMath math="g\,(1-x^2)^{-k/2}" /> はこの重みの <InlineMath math="L^2" /> 空間に属するから、<InlineMath math="\{P_n^k\}_{n\ge k}" /> は <InlineMath math="L^2(-1,1)" /> で完全である。<InlineMath math="f \in L^2(S^2)" /> がすべての <InlineMath math="Y_n^m" /> と直交するとする。経度についてのフーリエ係数 <InlineMath math="\displaystyle \int_0^{2\pi}f\,e^{-im\varphi}d\varphi" /> は、<InlineMath math="x = \cos\theta" /> の関数として <InlineMath math="L^2(-1,1)" /> に属し、すべての <InlineMath math="P_n^k" /> と直交するので <InlineMath math="0" /> である。フーリエ級数の完全性より <InlineMath math="f = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">完全性により、球面上の2乗可積分な関数は、次数ごとの成分に分解できます。各成分は回転しても同じ次数の中にとどまるので、回転対称な問題を次数ごとに解くことができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">加法定理</h2>

            <ContentBox type="theorem" title="Theorem 4.6-3 (加法定理)">
                <p>単位ベクトル <InlineMath math="\xi" />、<InlineMath math="\eta" /> に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &P_n(\xi\cdot\eta) \\ &= \frac{4\pi}{2n+1}\sum_{m=-n}^n Y_n^m(\xi)\,\overline{Y_n^m(\eta)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和の部分を <InlineMath math="K(\xi,\eta)" /> とする。<InlineMath math="K" /> は、任意の <InlineMath math="f \in \mathcal{H}_n" /> に対して <InlineMath math="\displaystyle f(\xi) = \int_{S^2}K(\xi,\eta)f(\eta)\,d\sigma(\eta)" /> を満たす（このような核を<b>再生核</b>という）。この性質をもつ <InlineMath math="\mathcal{H}_n" /> の核はただ1つなので、<InlineMath math="K" /> は正規直交基底の取り方によらない。回転 <InlineMath math="R" /> は <InlineMath math="\mathcal{H}_n" /> を保ち、内積も保つので、<InlineMath math="K(R\xi, R\eta) = K(\xi,\eta)" /> である。よって <InlineMath math="K" /> は <InlineMath math="\xi\cdot\eta" /> だけの関数である。<InlineMath math="\eta" /> を北極にとると、<InlineMath math="m \ne 0" /> の項は消えるので、<InlineMath math="K = (2n+1)P_n(\cos\theta)/(4\pi)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1次の場合は、球面上の2点の中心角の公式になります。</p>

            <ContentBox type="example" title="Example 4.6-3 (球面三角法の余弦定理)">
                <p><InlineMath math="n = 1" /> では、2点の球面座標を <InlineMath math="(\theta,\varphi)" />、<InlineMath math="(\theta',\varphi')" />、中心角を <InlineMath math="\gamma" /> とすると、次の式になる。</p>
                <BlockMath math="\begin{aligned} \cos\gamma &= \cos\theta\cos\theta' \\ &\quad + \sin\theta\sin\theta'\cos(\varphi-\varphi') \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="多重極展開">
                <p>母関数と加法定理を組み合わせると、点電荷のポテンシャル <InlineMath math="1/|x-y|" /> を、観測点の座標と電荷の座標に分離した級数で表せます。分布した電荷のポテンシャルは、全電荷、双極子、四重極と順に並ぶ項の和になります。地球の重力場や宇宙背景放射の解析でも、球面調和関数の展開が使われています。</p>
            </ContentBox>
            <p className="leading-relaxed">加法定理は、2点の間の角度だけで決まる量を、各点の関数の積に分解します。この分解は、ポテンシャルの計算などで欠かせない道具です。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>陪ルジャンドル関数は、ルジャンドル多項式の導関数から作られる（Definition 4.6-1、Proposition 4.6-1）。</li>
                    <li>球面調和関数は、球面ラプラシアンの固有関数からなる完全正規直交系である（Theorem 4.6-1、Theorem 4.6-2）。</li>
                    <li>加法定理は、2点の内積の関数を座標ごとに分離する（Theorem 4.6-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
