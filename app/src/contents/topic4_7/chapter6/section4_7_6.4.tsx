import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function SymmetricSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ユークリッド空間も、球面も、双曲空間も、どの点から見ても同じに見えるだけでなく、各点のまわりで「点対称」な図形になっています。このように、各点で、その点を中心に反転する等長変換をもつ空間が、対称空間です。対称空間は、曲率テンソルが平行（<InlineMath math="\nabla R = 0" />）であることで特徴づけられ、リー群の理論と結びついて、完全に分類されています。本節では、その入門として、定義と基本的な性質、および例を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地的対称と対称空間</h2>
            <p className="leading-relaxed">点 <InlineMath math="p" /> のまわりで、すべての測地線を逆向きにたどる写像を考えます。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (測地的対称)">
                <p>リーマン多様体 <InlineMath math="M" /> の点 <InlineMath math="p" /> と、<InlineMath math="\exp_p" /> が <InlineMath math="B_\varepsilon(0)" /> で微分同相となる <InlineMath math="\varepsilon" /> に対し、測地球 <InlineMath math="B_\varepsilon(p)" /> から自身への写像 <InlineMath math="s_p" /> を、次で定め、<InlineMath math="p" /> での<b>測地的対称（geodesic symmetry）</b>という。</p>
                <BlockMath math="s_p\bigl(\exp_p(v)\bigr) = \exp_p(-v)" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (測地的対称の例)">
                <p><InlineMath math="\mathbb{R}^n" /> では <InlineMath math="\exp_p(v) = p+v" /> なので、<InlineMath math="s_p(x) = 2p - x" /> である。<InlineMath math="S^n" /> では、Example 3.3-2 の式から、<InlineMath math="s_p(x) = -x + 2\langle x,p\rangle p" />（<InlineMath math="p" /> を通る軸のまわりの <InlineMath math="\pi" /> 回転）で、<InlineMath math="O(n+1)" /> の元である。上半平面 <InlineMath math="\mathbb{H}^2" /> の点 <InlineMath math="i" /> では、<InlineMath math="s_i(z) = -1/z" /> である（<InlineMath math="f'(i) = -1" /> で、Example 1.3-6 の等長変換）。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>測地的対称。</>}>
                <Fig6_4_1 />
            </Figure>
            <p className="leading-relaxed">測地的対称が、等長写像であるような空間を扱います。</p>

            <ContentBox type="definition" title="Definition 6.4-2 (局所対称空間と対称空間)">
                <p>各点 <InlineMath math="p" /> で、測地的対称 <InlineMath math="s_p" /> が、<InlineMath math="p" /> の近傍で等長写像であるリーマン多様体を、<b>局所対称空間（locally symmetric space）</b>という。連結なリーマン多様体で、各点 <InlineMath math="p" /> に対し、<InlineMath math="M" /> 全体の等長変換 <InlineMath math="s_p" /> で、<InlineMath math="s_p(p) = p" />、<InlineMath math="d(s_p)_p = -\mathrm{id}" /> となるものがあるとき、<b>（大域）対称空間（symmetric space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (対称空間の例)">
                <p>Example 6.4-1 の <InlineMath math="s_p" /> は、<InlineMath math="\mathbb{R}^n" />、<InlineMath math="S^n" />、<InlineMath math="\mathbb{H}^2" /> の全体の等長変換で、<InlineMath math="d(s_p)_p = -\mathrm{id}" /> である。よって、これらは対称空間である。対称空間の積も、各因子の対称を同時に使って、対称空間である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率テンソルの平行性</h2>
            <p className="leading-relaxed">局所対称空間は、曲率テンソルが平行であることで特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (局所対称空間の特徴づけ)">
                <p>リーマン多様体 <InlineMath math="M" /> について、次は同値である。</p>
                <p>(a) <InlineMath math="M" /> は局所対称空間である。</p>
                <p>(b) <InlineMath math="\nabla R = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(a) \Rightarrow (b)" />：<InlineMath math="s_p" /> は <InlineMath math="p" /> の近傍で等長写像で、<InlineMath math="d(s_p)_p = -\mathrm{id}" /> である。等長写像は <InlineMath math="\nabla R" /> を保つ（Proposition 4.2-1 の証明と同様）ので、<InlineMath math="(\nabla R)_p" /> は <InlineMath math="d(s_p)_p = -\mathrm{id}" /> で不変である。<InlineMath math="\nabla R" /> は <InlineMath math="(1,4)" /> 型で、ベクトル値の関数が、5つのベクトルについて線形なので、<InlineMath math="-\mathrm{id}" /> の作用による符号は、値に <InlineMath math="-1" />、4つの引数に <InlineMath math="(-1)^4" /> で、不変性は <InlineMath math="(\nabla R)_p = -(\nabla R)_p" /> を意味する。よって <InlineMath math="(\nabla R)_p = 0" /> で、<InlineMath math="p" /> は任意である。</p>
                <p><InlineMath math="(b) \Rightarrow (a)" />：<InlineMath math="v \in T_pM" /> と、測地線 <InlineMath math="\gamma = \gamma_v" /> をとる。<InlineMath math="\nabla R = 0" /> と、<InlineMath math="\gamma'" /> が平行なことから、自己準同型 <InlineMath math="R_\gamma(t) = R(\cdot,\gamma'(t))\gamma'(t)" /> は平行で、<InlineMath math="\gamma" /> に沿う平行な基底での行列は、定数 <InlineMath math="R_v = R(\cdot,v)v" /> と同じである。したがって、ヤコビ方程式 <InlineMath math="J'' = -R_\gamma J" /> は、定数係数の線形方程式で、<InlineMath math="J(0) = 0" />、<InlineMath math="J'(0) = w" /> の解は、平行移動 <InlineMath math="P_t" /> を使って <InlineMath math="J(t) = P_t\bigl(S_{tv}\,tw\bigr)" /> と書ける。ここで、次のとおりである。</p>
                <BlockMath math="S_v = \sum_{m=0}^\infty\frac{(-1)^m}{(2m+1)!}\,R_v^m" />
                <p>Proposition 4.4-2 より <InlineMath math="d(\exp_p)_v(w) = J(1) = P_1(S_vw)" /> である。<InlineMath math="R_{-v} = R_v" /> なので <InlineMath math="S_{-v} = S_v" /> である。<InlineMath math="s = \exp_p\circ(-\mathrm{id})\circ\exp_p^{-1}" /> は、<InlineMath math="d(\exp_p)_v(w)" /> を <InlineMath math="d(\exp_p)_{-v}(-w) = -P'_1(S_vw)" /> に写す（<InlineMath math="P'" /> は <InlineMath math="\gamma_{-v}" /> に沿う平行移動）。平行移動は内積を保つので、<InlineMath math="s" /> は、ベクトルの長さを保つ。よって <InlineMath math="s" /> は等長写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、定曲率空間を見ます。</p>

            <ContentBox type="example" title="Example 6.4-3 (定曲率空間)">
                <p>定曲率空間では <InlineMath math="R(X,Y)Z = \kappa(g(Y,Z)X - g(X,Z)Y)" /> で、<InlineMath math="\nabla g = 0" /> より <InlineMath math="\nabla R = 0" /> である。よって、Theorem 6.4-1 より局所対称空間である。一方、<InlineMath math="\nabla R \ne 0" /> の例として、回転放物面がある（頂点以外の点で、ガウス曲率が変化し、<InlineMath math="\nabla R \ne 0" />）。</p>
            </ContentBox>
            <p className="leading-relaxed">大域的な対称空間は、完備で、すべての点が同等です。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (対称空間の完備性と等質性)">
                <p>対称空間 <InlineMath math="M" /> は完備で、等長変換群は <InlineMath math="M" /> に推移的に作用する。また <InlineMath math="\nabla R = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完備性：測地線 <InlineMath math="\gamma : (a,b) \to M" /> が、<InlineMath math="b < \infty" /> で延長できないとする。<InlineMath math="t_0 \in ((a+b)/2,b)" /> をとり、<InlineMath math="c(t) = s_{\gamma(t_0)}\bigl(\gamma(2t_0 - t)\bigr)" /> とおく。<InlineMath math="s_{\gamma(t_0)}" /> は等長写像なので、<InlineMath math="c" /> は、<InlineMath math="t \in (2t_0 - b,2t_0 - a)" /> で定義された測地線である。<InlineMath math="c(t_0) = s_{\gamma(t_0)}(\gamma(t_0)) = \gamma(t_0)" /> で、<InlineMath math="c'(t_0) = d s(-\gamma'(t_0)) = \gamma'(t_0)" /> である。測地線の一意性（Theorem 3.1-1）から <InlineMath math="c = \gamma" /> が共通の区間で成り立つ。<InlineMath math="2t_0 - a > b" /> なので、<InlineMath math="\gamma" /> は <InlineMath math="b" /> を越えて延長され、矛盾する。よって、測地的完備である。</p>
                <p>推移性：<InlineMath math="p,q \in M" /> を、最短測地線 <InlineMath math="\gamma : [0,1] \to M" /> で結ぶ（Theorem 3.4-1）。<InlineMath math="m = \gamma(1/2)" /> とすると、<InlineMath math="s_m(\gamma(t))" /> は、<InlineMath math="m" /> で速度 <InlineMath math="-\gamma'(1/2)" /> の測地線なので、<InlineMath math="s_m(\gamma(t)) = \gamma(1-t)" /> である。したがって <InlineMath math="s_m(p) = q" /> である。最後の主張は、Theorem 6.4-1 の <InlineMath math="(a) \Rightarrow (b)" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラスマン多様体</h2>
            <p className="leading-relaxed">球面と双曲空間の他に、グラスマン多様体が、重要な例です。<InlineMath math="\mathbb{R}^n" /> の <InlineMath math="k" /> 次元部分空間全体を、それへの直交射影行列と同一視して、実対称行列の空間 <InlineMath math="\mathrm{Sym}_n" />（内積 <InlineMath math="\langle X,Y\rangle = \mathrm{tr}(XY)" />）の部分集合として扱います。ここでの <InlineMath math="\mathrm{Sym}_n" /> は <InlineMath math="n" /> 次の実対称行列全体のなすベクトル空間で、位相幾何学などで使う対称群 <InlineMath math="\mathrm{Sym}(W)" /> とは別のものです。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (グラスマン多様体は対称空間)">
                <p><InlineMath math="\mathrm{Gr}_k(\mathbb{R}^n) = \{P \in \mathrm{Sym}_n : P^2 = P,\ \mathrm{tr}\,P = k\}" /> は、<InlineMath math="O(n)" /> の共役 <InlineMath math="P \mapsto APA^{-1}" /> による軌道で、<InlineMath math="\mathrm{Sym}_n" /> のコンパクトな部分多様体である。誘導計量について、<InlineMath math="\mathrm{Gr}_k(\mathbb{R}^n)" /> は対称空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="O(n)" /> は推移的に作用する（任意の <InlineMath math="k" /> 次元部分空間は、直交変換で移り合う）ので、<InlineMath math="\mathrm{Gr}_k" /> はコンパクトな軌道で、等質空間として、滑らかな部分多様体であり、連結である（<InlineMath math="SO(n)" /> が推移的に作用する）。<InlineMath math="P" /> での接空間は、<InlineMath math="P^2 = P" /> の微分 <InlineMath math="XP + PX = X" /> より、<InlineMath math="X = PX(I-P) + (I-P)XP" /> を満たす対称行列 <InlineMath math="X" /> である。</p>
                <p><InlineMath math="\rho = 2P - I" />（<InlineMath math="P" /> の像に平行な部分では <InlineMath math="+1" />、直交補空間では <InlineMath math="-1" /> の対称な直交行列）とし、<InlineMath math="s_P(Q) = \rho Q\rho" /> とおく。これは、<InlineMath math="\mathrm{Sym}_n" /> の線形等長写像の制限なので、等長変換で、<InlineMath math="s_P(P) = P" /> である。<InlineMath math="\rho P = P" />、<InlineMath math="\rho(I-P) = -(I-P)" /> より、<InlineMath math="X = PX(I-P) + (I-P)XP" /> に対し、<InlineMath math="\rho X\rho = -X" /> で、<InlineMath math="d(s_P)_P = -\mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、射影空間を見ます。</p>

            <ContentBox type="example" title="Example 6.4-4 (射影空間)">
                <p><InlineMath math="k = 1" /> では、<InlineMath math="P = xx^T" />（<InlineMath math="x \in S^{n-1}" />）で、<InlineMath math="\mathrm{Gr}_1(\mathbb{R}^n) = \mathbb{R}P^{n-1}" /> である。<InlineMath math="dP = dx\,x^T + x\,dx^T" /> の長さは <InlineMath math="\mathrm{tr}(dP^2) = 2|dx|^2" /> なので、誘導計量は、<InlineMath math="S^{n-1}/\{\pm1\}" /> の標準計量の <InlineMath math="2" /> 倍で、断面曲率は <InlineMath math="1/2" /> である（Example 4.2-3 の、定数倍の計量での曲率の変化による）。次元 <InlineMath math="k(n-k) = n-1" /> も一致する。一般の <InlineMath math="k" /> では、断面曲率は一定ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">対称空間の理論の広がりについて、補足します。</p>

            <ContentBox type="remark" title="対称空間とリー群">
                <p>コンパクトなリー群 <InlineMath math="G" /> に、両側不変な計量を入れると、<InlineMath math="s_e(g) = g^{-1}" /> が測地的対称になり、<InlineMath math="G" /> は対称空間です。また、グラスマン多様体は、<InlineMath math="O(n)/(O(k)\times O(n-k))" /> という、リー群の等質空間です。エリ・カルタンは、対称空間を、リー群 <InlineMath math="G" /> とその部分群 <InlineMath math="K" /> の組 <InlineMath math="G/K" /> として完全に分類しました。曲率テンソルが平行であることから、断面曲率は、リー代数の言葉で計算でき、球面と双曲空間は、符号が逆の「双対」な関係にあります。この理論は、本書の範囲を超えます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測地的対称は <InlineMath math="s_p(\exp_pv) = \exp_p(-v)" /> で、等長であるものが局所対称空間である（Definition 6.4-1、Definition 6.4-2）。</li>
                    <li>局所対称空間は、<InlineMath math="\nabla R = 0" /> と同値である（Theorem 6.4-1）。</li>
                    <li>対称空間は完備で、等長変換群が推移的に作用する（Theorem 6.4-2）。</li>
                    <li>球面、双曲空間、グラスマン多様体は対称空間である（Example 6.4-2、Proposition 6.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
