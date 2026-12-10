import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HartmanGrobmanTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">双曲型の平衡点の近くでは、非線形系の軌道の様子は、線形化した系と位相的に同じです。これがハートマン＝グロブマンの定理で、線形化によって非線形系の局所的な相図が決まる、という経験的な事実の数学的な裏づけです。本節では、まず線形写像に小さな摂動を加えた写像を、線形写像に共役にする補題を示し、そこから流れの場合の定理を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形写像の摂動の共役</h2>
            <p className="leading-relaxed">以下、<InlineMath math="L" /> を可逆な双曲型行列とし、適切なノルムをとって、<InlineMath math="E^s" /> 上で <InlineMath math="|L|\le\lambda<1" />、<InlineMath math="E^u" /> 上で <InlineMath math="|L^{-1}|\le\lambda<1" /> となるようにします（Lemma 3.1-1 の適合ノルムによる）。次の補題は、有界でリプシッツ定数の小さい摂動のもとでの、大域的な共役を与えます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (摂動された双曲型線形写像の共役)">
                <p>十分小さな <InlineMath math="\delta>0" /> があって、有界でリプシッツ定数が <InlineMath math="\delta" /> 以下の連続写像 <InlineMath math="G : \mathbb{R}^n\to\mathbb{R}^n" /> に対し、<InlineMath math="F = L+G" /> とおくと、次が成り立つ。有界な連続写像 <InlineMath math="\eta" /> が一意に存在して、<InlineMath math="H = \mathrm{id}+\eta" /> は同相写像であり、次を満たす。</p>
                <BlockMath math="H\circ F = L\circ H" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="F" /> が同相写像であることを示す。<InlineMath math="F(x) = y" /> は <InlineMath math="x = L^{-1}(y-G(x))" /> と同値で、右辺は <InlineMath math="x" /> の関数として、リプシッツ定数 <InlineMath math="|L^{-1}|\delta<1" /> の縮小写像であるから（<InlineMath math="\delta" /> を十分小さくとる）、不動点がただ1つある。よって <InlineMath math="F" /> は全単射で、逆写像の連続性も同じ評価から従う。</p>
                <p>次に、<InlineMath math="\eta" /> に対する方程式 <InlineMath math="\eta(F(x))-L\eta(x) = -G(x)" /> を、<InlineMath math="E^s\oplus E^u" /> の成分に分けて書き直す。</p>
                <BlockMath math="\begin{aligned} \eta_u(x) &= L_u^{-1}\bigl(\eta_u(F(x))+G_u(x)\bigr), \\ \eta_s(x) &= L_s\,\eta_s(F^{-1}(x)) - G_s(F^{-1}(x)) \end{aligned}" />
                <p>右辺は、有界連続関数の空間で上限ノルムについて、定数 <InlineMath math="\lambda<1" /> の縮小写像である。縮小写像の原理（2-6 微分方程式I の Theorem 2.4-1）により、有界連続な解 <InlineMath math="\eta" /> がただ1つ存在し、<InlineMath math="H = \mathrm{id}+\eta" /> は連続で <InlineMath math="H\circ F = L\circ H" /> を満たす。</p>
                <p>同相写像であることを示す。同様の方程式 <InlineMath math="\kappa(Lx) = L\kappa(x)+G(x+\kappa(x))" /> を考えると、<InlineMath math="\delta" /> が小さければ、定数 <InlineMath math="\lambda+\delta<1" /> の縮小写像となり、有界連続な解 <InlineMath math="\kappa" /> が存在して、<InlineMath math="K = \mathrm{id}+\kappa" /> は <InlineMath math="K\circ L = F\circ K" /> を満たす。すると <InlineMath math="\Theta = H\circ K" /> は <InlineMath math="\Theta\circ L = L\circ\Theta" /> を満たし、<InlineMath math="\Theta = \mathrm{id}+\theta" />（<InlineMath math="\theta" /> は有界）である。このとき <InlineMath math="\theta(Lx) = L\theta(x)" /> で、<InlineMath math="E^s" /> 成分では <InlineMath math="\theta_s(x) = L_s^n\theta_s(L^{-n}x)\to0" />、<InlineMath math="E^u" /> 成分では <InlineMath math="\theta_u(x) = L_u^{-n}\theta_u(L^nx)\to0" /> となるので、<InlineMath math="\theta = 0" />、すなわち <InlineMath math="H\circ K = \mathrm{id}" /> である。<InlineMath math="K\circ H" /> は <InlineMath math="F" /> と可換で、恒等写像に有界な写像を加えた形であるが、可換性の方程式は、同じ縮小写像の議論により、解が <InlineMath math="\mathrm{id}" /> に限る。よって <InlineMath math="K\circ H = \mathrm{id}" /> でもあり、<InlineMath math="H" /> は同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハートマン＝グロブマンの定理</h2>
            <p className="leading-relaxed">補題を、流れの時間1写像に適用し、さらに時間について平均をとって、流れの共役を得ます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (ハートマン＝グロブマンの定理)">
                <p><InlineMath math="f" /> を <InlineMath math="C^1" /> 級のベクトル場とし、<InlineMath math="p" /> を双曲型平衡点とし、<InlineMath math="A = Df(p)" /> とおく。このとき <InlineMath math="p" /> の近傍 <InlineMath math="U" /> と、原点の近傍 <InlineMath math="V" />、および同相写像 <InlineMath math="h : U\to V" /> があって、<InlineMath math="h(p) = 0" /> で、解 <InlineMath math="\varphi^t(x)" /> が <InlineMath math="U" /> に含まれる時間の範囲で、次が成り立つ。</p>
                <BlockMath math="h(\varphi^t(x)) = e^{tA}h(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = 0" /> とし、<InlineMath math="f(x) = Ax+g(x)" /> と書く。原点の近傍で <InlineMath math="1" /> となる、台の小さい切り捨て関数 <InlineMath math="\chi" /> をとり、<InlineMath math="\tilde f(x) = Ax+\chi(x)g(x)" /> とおく。台を小さくすれば、<InlineMath math="\chi g" /> は有界でリプシッツ定数が小さいベクトル場になる（<InlineMath math="Dg(0) = 0" /> による）。グロンウォールの補題（2-6 微分方程式I の Lemma 2.3-2）より、<InlineMath math="\tilde f" /> の流れ <InlineMath math="\tilde\varphi^t" /> の時間1写像は、<InlineMath math="e^A+G" /> の形で、<InlineMath math="G" /> は有界でリプシッツ定数が小さい。<InlineMath math="e^A" /> は双曲型（Proposition 3.1-2）なので、Lemma 3.4-1 により、<InlineMath math="H\circ\tilde\varphi^1 = e^A\circ H" /> となる同相写像 <InlineMath math="H = \mathrm{id}+\eta" /> がある。</p>
                <p>次に、流れ全体の共役を得る。<InlineMath math="\displaystyle h(x) = \int_0^1e^{-sA}H(\tilde\varphi^s(x))\,ds" /> とおく。この積分変数を置換すれば、<InlineMath math="H\tilde\varphi^1 = e^AH" /> により、次を確かめられる。</p>
                <BlockMath math="h(\tilde\varphi^t(x)) = e^{tA}\int_t^{1+t}e^{-uA}H(\tilde\varphi^u(x))\,du = e^{tA}h(x)" />
                <p>ここで <InlineMath math="u\in[1,1+t]" /> の部分の積分が <InlineMath math="u-1" /> に置換すると <InlineMath math="[0,t]" /> の部分に一致することを使った。<InlineMath math="h" /> は恒等写像に有界な写像を加えた形であり、<InlineMath math="h\circ\tilde\varphi^1 = e^A\circ h" /> も満たすので、Lemma 3.4-1 の一意性により <InlineMath math="h = H" /> で、<InlineMath math="h" /> は同相写像である。<InlineMath math="\chi = 1" /> となる近傍で <InlineMath math="\tilde f = f" /> なので、<InlineMath math="h" /> を制限すれば定理の主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1次元と2次元の例で、同相写像 <InlineMath math="h" /> を具体的に求めます。</p>

            <ContentBox type="example" title="Example 3.4-1 (1次元の線形化)">
                <p><InlineMath math="\dot x = -x+x^2" /> は、原点で線形化 <InlineMath math="\dot y = -y" /> をもつ。<InlineMath math="h(x) = x/(1-x)" />（<InlineMath math="x<1" />）とおくと、<InlineMath math="h'(x) = 1/(1-x)^2" /> で、解に沿って次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}h(x) = \frac{-x+x^2}{(1-x)^2} = \frac{-x}{1-x} = -h(x)" />
                <p>したがって <InlineMath math="h" /> は共役を与える微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (2次元の線形化)">
                <p>Example 3.3-1 の系 <InlineMath math="\dot x = -x,\ \dot y = y+x^2" /> では、<InlineMath math="h(x,y) = (x,\ y+x^2/3)" /> が、全平面で定義された微分同相写像であり、線形系 <InlineMath math="\dot X = -X,\ \dot Y = Y" /> への共役を与える。実際 <InlineMath math="\dot Y = \dot y+2x\dot x/3 = y+x^2-2x^2/3 = Y" /> である。安定多様体 <InlineMath math="\{y = -x^2/3\}" /> は <InlineMath math="h" /> により <InlineMath math="\{Y = 0\} = E^s" /> に写る。</p>
            </ContentBox>
            <p className="leading-relaxed">定理から、平衡点の近傍の位相的な型が、不安定次元だけで決まることがわかります。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (双曲型平衡点の局所的な分類)">
                <p><InlineMath math="p,q" /> を、それぞれ <InlineMath math="C^1" /> 級のベクトル場 <InlineMath math="f,g" /> の、同じ次元の空間での双曲型平衡点とする。<InlineMath math="Df(p)" /> と <InlineMath math="Dg(q)" /> の安定部分空間の次元が等しければ、<InlineMath math="p" /> と <InlineMath math="q" /> の近傍の軌道は、時間の向きを保つ同相写像で写り合う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.4-1 により、<InlineMath math="f" /> の流れは <InlineMath math="\dot x = Df(p)x" /> の流れに、<InlineMath math="g" /> の流れは <InlineMath math="\dot x = Dg(q)x" /> の流れに、それぞれ局所的に共役である。Theorem 3.1-1 により、この2つの線形流れは共役である。3つの同相写像を合成すれば、<InlineMath math="p" /> の近傍から <InlineMath math="q" /> の近傍への同相写像で、軌道を軌道に、時間の向きを保って写すものが得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">双曲性の仮定を外すと、線形化は軌道の位相的な構造を決めません。</p>

            <ContentBox type="example" title="Example 3.4-3 (双曲型でない平衡点)">
                <p>実数 <InlineMath math="a" /> に対し、<InlineMath math="\dot x = -y+ax(x^2+y^2),\ \dot y = x+ay(x^2+y^2)" /> を考える。原点での線形化は、<InlineMath math="a" /> によらず回転 <InlineMath math="(\dot x,\dot y) = (-y,x)" /> で、固有値は <InlineMath math="\pm i" /> である。極座標では <InlineMath math="\dot r = ar^3,\ \dot\theta = 1" /> となり、<InlineMath math="a<0" /> で原点は沈点（渦状点）、<InlineMath math="a>0" /> で湧点、<InlineMath math="a = 0" /> では、軌道が円周になる中心である。この3つは、互いに位相的に異なる。</p>
            </ContentBox>
            <p className="leading-relaxed">滑らかさの仮定についても、触れておきます。</p>

            <ContentBox type="remark" title="共役の滑らかさと定理の限界">
                <p>定理の <InlineMath math="h" /> は、一般には同相写像にしかなりません。固有値の間に <InlineMath math="\lambda_i = \sum m_j\lambda_j" />（<InlineMath math="m_j\ge0" />、<InlineMath math="\sum m_j\ge2" />）という関係（共鳴）があると、滑らかな共役が存在しないことがあります。一方、共鳴がなければ、有限階の滑らかさの共役が存在します（スターンバーグの定理）。次の節では、この位相的な同値のもとで、系が小さな摂動に対してどれだけ安定かを調べます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双曲型線形写像に有界で小さなリプシッツ摂動を加えた写像は、線形写像に大域的に共役である（Lemma 3.4-1）。</li>
                    <li>双曲型平衡点の近傍で、非線形の流れは線形化の流れに位相共役である（Theorem 3.4-1）。</li>
                    <li>局所的な位相的型は、安定部分空間の次元だけで決まるが、双曲性がなければこれは成り立たない（Corollary 3.4-1、Example 3.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
