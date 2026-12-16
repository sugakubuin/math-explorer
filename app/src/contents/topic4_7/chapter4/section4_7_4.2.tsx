import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionalCurvature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲率テンソルは4つの引数をもつため、そのままでは扱いにくいものです。接空間の2次元の部分空間（平面）を1つ選ぶと、その平面の方向の曲がり具合を表す1つの数が得られます。これが断面曲率です。本節では、断面曲率が曲率テンソルを完全に決定することを示し、断面曲率が一定な空間（定曲率空間）と、曲率が <InlineMath math="0" /> の空間（平坦な空間）を調べます。以下、<InlineMath math="n = \dim M \ge 2" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">断面曲率の定義</h2>
            <p className="leading-relaxed">平面 <InlineMath math="\sigma \subset T_pM" /> の基底 <InlineMath math="X,Y" /> をとり、曲率テンソルの値を、<InlineMath math="X,Y" /> が張る平行四辺形の面積の2乗で割ります。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (断面曲率)">
                <p><InlineMath math="T_pM" /> の2次元部分空間 <InlineMath math="\sigma" /> と、その基底 <InlineMath math="X,Y" /> に対し、次の値を <InlineMath math="\sigma" /> の<b>断面曲率（sectional curvature）</b>といい、<InlineMath math="K(\sigma)" /> と書く。</p>
                <BlockMath math="K(\sigma) = \frac{g\bigl(R(X,Y)Y,X\bigr)}{g(X,X)\,g(Y,Y) - g(X,Y)^2}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (ユークリッド空間と2次元球面)">
                <p><InlineMath math="\mathbb{R}^n" /> では <InlineMath math="R = 0" /> なので、すべての平面で <InlineMath math="K = 0" /> である。<InlineMath math="S^2" /> では、接空間自身が唯一の平面で、Example 4.1-2 より <InlineMath math="K = \sin^2\theta/\sin^2\theta = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義の値は、基底のとり方によりません。分子は、基底の取り替え <InlineMath math="(X,Y) \to (aX+bY,cX+dY)" /> で <InlineMath math="(ad-bc)^2" /> 倍になります（Proposition 4.1-2 (1)、(2)）。分母も同じ <InlineMath math="(ad-bc)^2" /> 倍になるためです。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (等長写像による不変性)">
                <p><InlineMath math="f : (M,g) \to (N,h)" /> が局所等長写像ならば、任意の平面 <InlineMath math="\sigma \subset T_pM" /> に対し、次が成り立つ。</p>
                <BlockMath math="K_N(df_p\sigma) = K_M(\sigma)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を、<InlineMath math="p" /> の近傍から開集合への微分同相として考える。<InlineMath math="f_*" /> でベクトル場を移すと、<InlineMath math="(X,Y) \mapsto f_*^{-1}\bigl(\nabla^N_{f_*X}f_*Y\bigr)" /> は、<InlineMath math="M" /> のねじれのない計量的な接続である。レビ＝チビタ接続の一意性（Theorem 2.2-1）より、これは <InlineMath math="\nabla^M" /> に等しく、<InlineMath math="f_*(\nabla^M_XY) = \nabla^N_{f_*X}f_*Y" /> が成り立つ。この式を、曲率の定義に適用すると <InlineMath math="f_*(R^M(X,Y)Z) = R^N(f_*X,f_*Y)f_*Z" /> を得る。<InlineMath math="f" /> が内積を保つことと合わせて、分子と分母が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">断面曲率と曲率テンソル</h2>
            <p className="leading-relaxed">断面曲率は、曲率テンソルのごく一部の情報のように見えますが、実際にはすべての情報を含んでいます。まず、対称性だけから決まる代数的な補題を示します。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (対称性をもつ4重線形形式の決定)">
                <p>実ベクトル空間 <InlineMath math="V" /> 上の4重線形形式 <InlineMath math="T" /> が、Proposition 4.1-2 の (1)〜(4) の対称性をもち、すべての <InlineMath math="X,Y \in V" /> で <InlineMath math="T(X,Y,Y,X) = 0" /> ならば、<InlineMath math="T = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T(X+Z,Y,Y,X+Z) = 0" /> を展開すると、<InlineMath math="T(X,Y,Y,Z) + T(Z,Y,Y,X) = 0" /> である。(4) と (1)、(2) より <InlineMath math="T(Z,Y,Y,X) = T(Y,X,Z,Y) = T(X,Y,Y,Z)" /> なので、<InlineMath math="T(X,Y,Y,Z) = 0" /> を得る。</p>
                <p>これに <InlineMath math="Y \to Y+W" /> を適用すると、<InlineMath math="T(X,Y,W,Z) + T(X,W,Y,Z) = 0" /> である。したがって <InlineMath math="T(X,Y,W,Z) = -T(X,W,Y,Z) = T(W,X,Y,Z)" /> で、同様に <InlineMath math="T(Y,W,X,Z) = T(X,Y,W,Z)" /> である。(3) に <InlineMath math="Z" /> を内積した式 <InlineMath math="T(X,Y,W,Z) + T(Y,W,X,Z) + T(W,X,Y,Z) = 0" /> に代入すると、<InlineMath math="3\,T(X,Y,W,Z) = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">補題を、断面曲率が一定の場合に応用します。このとき、曲率テンソルは計量だけで書けます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (一定の断面曲率をもつ点)">
                <p>点 <InlineMath math="p" /> で、すべての平面の断面曲率が <InlineMath math="\kappa" /> に等しいならば、<InlineMath math="p" /> で次が成り立つ。</p>
                <BlockMath math="R(X,Y)Z = \kappa\bigl(g(Y,Z)X - g(X,Z)Y\bigr)" />
                <p>逆に、この式が成り立つならば、すべての平面の断面曲率は <InlineMath math="\kappa" /> である。特に <InlineMath math="n = 2" /> では、各点で、この式が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R_\kappa(X,Y,Z,W) = \kappa\bigl(g(Y,Z)g(X,W) - g(X,Z)g(Y,W)\bigr)" /> とおく。定義から、Proposition 4.1-2 の (1)〜(4) が確かめられる。たとえば (3) は <InlineMath math="\mathfrak{S}\bigl(g(Y,Z)X - g(X,Z)Y\bigr) = 0" /> から従い、(4) は <InlineMath math="Z,W,X,Y" /> を代入しても同じ式になることから従う。また <InlineMath math="R_\kappa(X,Y,Y,X) = \kappa\bigl(|X|^2|Y|^2 - g(X,Y)^2\bigr)" /> である。</p>
                <p><InlineMath math="T = R - R_\kappa" /> は (1)〜(4) をみたす。仮定より <InlineMath math="T(X,Y,Y,X) = 0" /> なので、Lemma 4.2-1 より <InlineMath math="T = 0" /> である。逆は上の <InlineMath math="R_\kappa(X,Y,Y,X)" /> の式から従う。<InlineMath math="n = 2" /> では、平面が <InlineMath math="T_pM" /> 自身だけなので、<InlineMath math="\kappa = K(T_pM)" /> として前半を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果、<InlineMath math="2" /> 次元の曲率は、各点での1つの関数 <InlineMath math="K" /> で決まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定曲率空間と平坦性</h2>
            <p className="leading-relaxed">断面曲率がすべての点とすべての平面で等しい空間は、最も対称性の高い例を与えます。</p>

            <ContentBox type="definition" title="Definition 4.2-2 (定曲率空間)">
                <p>すべての点のすべての平面で断面曲率が同じ値 <InlineMath math="\kappa" /> である連結なリーマン多様体を、<b>定曲率空間（space of constant curvature）</b>といい、<InlineMath math="\kappa = 0" /> のとき<b>平坦（flat）</b>という。完備で単連結な定曲率空間を<b>空間形（space form）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (平坦な空間)">
                <p><InlineMath math="\mathbb{R}^n" /> は平坦である（Example 4.2-1）。円柱 <InlineMath math="S^1 \times \mathbb{R}" /> は、<InlineMath math="\mathbb{R}^2" /> の局所等長写像による商なので、Proposition 4.2-1 より平坦である。</p>
            </ContentBox>
            <p className="leading-relaxed">球面と双曲空間の曲率を求めます。まず、共形変換された平坦な計量について、微分が消える点での曲率を計算します。</p>

            <ContentBox type="proposition" title="Proposition 4.2-3 (共形平坦な計量の曲率)">
                <p><InlineMath math="\mathbb{R}^n" /> の開集合上の計量 <InlineMath math="g = e^{2u}\sum(dx^i)^2" /> に対し、<InlineMath math="du(p) = 0" /> である点 <InlineMath math="p" /> で、次が成り立つ。</p>
                <BlockMath math="R^l{}_{kij}(p) = u_{ik}\delta_{jl} - u_{il}\delta_{jk} - u_{jk}\delta_{il} + u_{jl}\delta_{ik}" />
                <p>ここで <InlineMath math="u_{ij} = \partial_i\partial_ju" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.3-1 より <InlineMath math="\Gamma^l_{jk} = u_j\delta_{kl} + u_k\delta_{jl} - u_l\delta_{jk}" /> である。<InlineMath math="p" /> で <InlineMath math="du = 0" /> なので <InlineMath math="\Gamma(p) = 0" /> で、Definition 4.1-2 の <InlineMath math="\Gamma\Gamma" /> の項は消える。<InlineMath math="\partial_i\Gamma^l_{jk} = u_{ij}\delta_{kl} + u_{ik}\delta_{jl} - u_{il}\delta_{jk}" /> を代入して、<InlineMath math="\partial_i\Gamma^l_{jk} - \partial_j\Gamma^l_{ik}" /> を作ると、<InlineMath math="u_{ij}\delta_{kl}" /> は打ち消し合い、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面の曲率を見ます。</p>

            <ContentBox type="example" title="Example 4.2-3 (球面の曲率)">
                <p>球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> の、ステレオ射影の逆写像 <InlineMath math="\sigma(x) = \bigl(2x,\ 1-|x|^2\bigr)/(1+|x|^2)" /> を座標とする。<InlineMath math="s = 1+|x|^2" /> とおくと、<InlineMath math="ds = 2x\cdot dx" /> で、<InlineMath math="|d\sigma|^2 = 4|dx|^2/s^2 - 4\,ds^2/s^3 + 4(|x|^2+1)\,ds^2/s^4 = 4|dx|^2/s^2" /> なので、計量は <InlineMath math="u = \log 2 - \log(1+|x|^2)" /> による <InlineMath math="e^{2u}\sum(dx^i)^2" /> である。<InlineMath math="u_i = -2x_i/(1+|x|^2)" /> は原点で <InlineMath math="0" /> で、<InlineMath math="u_{ij}(0) = -2\delta_{ij}" /> である。Proposition 4.2-3 より、原点で次を得る。</p>
                <BlockMath math="R^l{}_{kij} = -4\bigl(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}\bigr)" />
                <p>原点で <InlineMath math="g_{ij} = 4\delta_{ij}" /> なので、<InlineMath math="R(\partial_i,\partial_j)\partial_k = 4(\delta_{jk}\partial_i - \delta_{ik}\partial_j) = g(\partial_j,\partial_k)\partial_i - g(\partial_i,\partial_k)\partial_j" /> である。Proposition 4.2-2 より、原点で、すべての平面の断面曲率が <InlineMath math="1" /> である。<InlineMath math="O(n+1)" /> は <InlineMath math="S^n" /> に推移的に作用する等長変換群なので、Proposition 4.2-1 より、すべての点で <InlineMath math="K = 1" /> である。計量を定数倍 <InlineMath math="g \to r^2g" /> すると、<InlineMath math="\Gamma" /> も <InlineMath math="R(X,Y)Z" /> も変わらず、断面曲率の分子は <InlineMath math="r^2" /> 倍、分母は <InlineMath math="r^4" /> 倍になるので、半径 <InlineMath math="r" /> の球面の断面曲率は <InlineMath math="1/r^2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-4 (双曲空間の曲率)">
                <p>上半空間 <InlineMath math="\mathbb{H}^n = \{x_n > 0\}" />（計量 <InlineMath math="g = \sum(dx^i)^2/x_n^2" />）で、<InlineMath math="u = -\log x_n" />、<InlineMath math="a = u_n = -1/x_n" /> とおく。<InlineMath math="\Gamma^l_{jk} = a\,P^l_{jk}" />（<InlineMath math="P^l_{jk} = \delta_{jn}\delta_{kl} + \delta_{kn}\delta_{jl} - \delta_{ln}\delta_{jk}" />）で、<InlineMath math="\partial_ia = \delta_{in}a^2" /> である。Definition 4.1-2 の公式に代入して整理すると（<InlineMath math="n" /> を含む項は、すべて打ち消し合う）、次を得る。</p>
                <BlockMath math="R^l{}_{kij} = \frac{1}{x_n^2}\bigl(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}\bigr)" />
                <p>よって <InlineMath math="R(\partial_i,\partial_j)\partial_k = x_n^{-2}(\delta_{ik}\partial_j - \delta_{jk}\partial_i) = -\bigl(g(\partial_j,\partial_k)\partial_i - g(\partial_i,\partial_k)\partial_j\bigr)" /> で、Proposition 4.2-2 より <InlineMath math="K \equiv -1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、曲率が <InlineMath math="0" /> であることの意味を調べます。曲率が <InlineMath math="0" /> ならば局所的にユークリッド空間と等長であることを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (平坦性の特徴づけ)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> について、次は同値である。</p>
                <p>(a) <InlineMath math="R = 0" /> である。</p>
                <p>(b) 各点の近傍が、<InlineMath math="\mathbb{R}^n" /> の開集合と等長である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(b) \Rightarrow (a)" />：Proposition 4.2-1 と Example 4.2-1 による。</p>
                <p><InlineMath math="(a) \Rightarrow (b)" />：<InlineMath math="p" /> の座標近傍で、<InlineMath math="p" /> を原点とする座標 <InlineMath math="(x^1,\ldots,x^n)" /> による立方体 <InlineMath math="C" /> をとる。<InlineMath math="T_pM" /> の正規直交基底 <InlineMath math="e_1,\ldots,e_n" /> から、<InlineMath math="C" /> 上のベクトル場の組 <InlineMath math="E_1,\ldots,E_n" /> を、次のように作る。<InlineMath math="S_k = \{x^{k+1} = \cdots = x^n = 0\}" /> とおく。まず <InlineMath math="x^1" /> 軸 <InlineMath math="S_1" /> に沿って平行移動し、次に <InlineMath math="S_1" /> の各点から <InlineMath math="x^2" /> 軸方向の直線に沿って平行移動して <InlineMath math="S_2" /> に延ばし、これを <InlineMath math="C = S_n" /> まで続ける。平行移動は内積を保つので、<InlineMath math="E_i" /> は正規直交である。</p>
                <p><InlineMath math="S_k" /> 上で、<InlineMath math="j \le k" /> について <InlineMath math="\nabla_{\partial_j}E_i = 0" /> であることを、<InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 1" /> は作り方による。<InlineMath math="S_{k-1}" /> で成り立つとする。<InlineMath math="j < k" /> について、<InlineMath math="W = \nabla_{\partial_j}E_i" /> とおく。<InlineMath math="[\partial_k,\partial_j] = 0" />、<InlineMath math="R = 0" /> と、作り方から <InlineMath math="S_k" /> で <InlineMath math="\nabla_{\partial_k}E_i = 0" /> であることより</p>
                <BlockMath math="\nabla_{\partial_k}W = \nabla_{\partial_j}\nabla_{\partial_k}E_i + R(\partial_k,\partial_j)E_i = 0" />
                <p>である。<InlineMath math="W" /> は <InlineMath math="x^k" /> 軸方向に平行で、<InlineMath math="x^k = 0" />（<InlineMath math="S_{k-1}" />）で <InlineMath math="0" /> なので、<InlineMath math="S_k" /> で <InlineMath math="W = 0" /> である。</p>
                <p>したがって <InlineMath math="C" /> 上で <InlineMath math="\nabla E_i = 0" /> である。ねじれなしより <InlineMath math="[E_i,E_j] = \nabla_{E_i}E_j - \nabla_{E_j}E_i = 0" /> で、<InlineMath math="E_i" /> のフロー <InlineMath math="\theta^i" /> は互いに可換である（4-6 多様体論 の Theorem 4.4-2）。<InlineMath math="F(y) = \theta^1_{y^1}\circ\cdots\circ\theta^n_{y^n}(p)" /> は、<InlineMath math="dF(\partial_{y^i}) = E_i" /> を満たす局所微分同相である。<InlineMath math="E_i" /> は正規直交なので、<InlineMath math="F^*g = \sum(dy^i)^2" /> で、<InlineMath math="F" /> は局所等長写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、曲率の考え方について補足します。</p>

            <ContentBox type="remark" title="2次元の断面曲率とガウス曲率">
                <p>2次元では、断面曲率は各点での1つの関数で、微分幾何Iのガウス曲率と一致します（§6.2 のガウス方程式から従います）。ガウスの驚異の定理は、ガウス曲率が内的な量であることを述べますが、本節の定義は、はじめから計量だけで書かれているため、この性質がそのまま含まれます。高次元の曲率は、断面曲率という平面ごとの値の集まりで表され、曲率テンソルは、すべての断面曲率から再構成されます（Lemma 4.2-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>断面曲率は、平面ごとに <InlineMath math="g(R(X,Y)Y,X)" /> を面積の2乗で割った値で、等長写像で不変である（Definition 4.2-1、Proposition 4.2-1）。</li>
                    <li>断面曲率は、曲率テンソルを完全に決める（Lemma 4.2-1、Proposition 4.2-2）。</li>
                    <li>球面は <InlineMath math="K = 1" />、双曲空間は <InlineMath math="K = -1" />、ユークリッド空間は <InlineMath math="K = 0" /> である（Example 4.2-3、Example 4.2-4）。</li>
                    <li><InlineMath math="R = 0" /> は、局所的にユークリッド空間と等長であることと同値である（Theorem 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
