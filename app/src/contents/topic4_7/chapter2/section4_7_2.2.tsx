import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LeviCivitaConnection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1つの多様体に、アフィン接続は無数にあります。しかし、計量をもつ多様体には、計量と整合し、さらに「ねじれ」のない接続が、ただ1つ存在します。これがレビ＝チビタ接続で、リーマン幾何学のすべての出発点になります。本節では、この2つの条件を定式化し、基本定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ねじれテンソル</h2>
            <p className="leading-relaxed">ユークリッド空間の標準接続では、<InlineMath math="\nabla_XY - \nabla_YX = [X,Y]" /> が成り立ちます。この性質を失う度合いを、ねじれとして測ります。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (ねじれテンソル)">
                <p>アフィン接続 <InlineMath math="\nabla" /> に対し、次で定まる <InlineMath math="T" /> を<b>ねじれテンソル（torsion tensor）</b>という。</p>
                <BlockMath math="T(X,Y) = \nabla_XY - \nabla_YX - [X,Y]" />
                <p><InlineMath math="T = 0" /> のとき、<InlineMath math="\nabla" /> は<b>ねじれなし（torsion-free）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (極座標でのねじれ)">
                <p><InlineMath math="\mathbb{R}^2" /> の標準接続は、デカルト座標で <InlineMath math="\Gamma = 0" /> で、ねじれなしである。極座標では、<InlineMath math="\Gamma^r_{\theta\theta} = -r" />、<InlineMath math="\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r" />（他は <InlineMath math="0" />）で、下付き添字について対称なので、<InlineMath math="T = 0" /> である。ねじれはテンソルなので、座標によらず <InlineMath math="0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ねじれがテンソルであることと、座標でのねじれなしの条件を示します。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (ねじれの性質)">
                <p><InlineMath math="T" /> は <InlineMath math="(1,2)" /> テンソル場で、反対称である。<InlineMath math="\nabla" /> がねじれなしであることは、すべての座標でクリストッフェル記号が次を満たすことと同値である。</p>
                <BlockMath math="\Gamma^k_{ij} = \Gamma^k_{ji}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反対称性は定義から明らかである。<InlineMath math="T(fX,Y) = f\nabla_XY - (Yf)X - f\nabla_YX - f[X,Y] + (Yf)X = fT(X,Y)" /> となり、<InlineMath math="Y" /> についても同様なので、<InlineMath math="T" /> は関数係数で双線形である。テンソル判定定理（4-6 多様体論 の Theorem 5.3-1）により <InlineMath math="(1,2)" /> テンソル場である。</p>
                <p>座標ベクトル場では <InlineMath math="[\partial_i,\partial_j] = 0" /> なので、<InlineMath math="T(\partial_i,\partial_j) = \sum(\Gamma^k_{ij} - \Gamma^k_{ji})\partial_k" /> である。テンソルは座標ベクトル場での値で決まるので、<InlineMath math="T = 0" /> であることと <InlineMath math="\Gamma^k_{ij} = \Gamma^k_{ji}" /> は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ねじれのある接続を見ます。</p>

            <ContentBox type="example" title="Example 2.2-2 (ねじれのある接続)">
                <p>標準接続は <InlineMath math="\Gamma = 0" /> なのでねじれなしである。一方、<InlineMath math="\mathbb{R}^3" /> の直交座標で <InlineMath math="\Gamma^k_{ij} = \epsilon_{ijk}" />（<InlineMath math="\epsilon_{ijk}" /> は完全反対称記号）と定めた接続を <InlineMath math="\nabla'" /> とする。Proposition 2.1-2 (2) より、これはアフィン接続である（標準接続に、テンソル <InlineMath math="\epsilon_{ijk}" /> を加えたもの）。ねじれは <InlineMath math="T^k_{ij} = \epsilon_{ijk} - \epsilon_{jik} = 2\epsilon_{ijk}" /> で、<InlineMath math="0" /> ではない。たとえば <InlineMath math="T(\partial_1,\partial_2) = 2\partial_3" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ねじれは、座標のとり方によらず零かどうかが決まります。ねじれなしという条件で、接続の自由度が半分ほどに絞られます。残りの自由度は、計量との整合性で決まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計量と整合する接続</h2>
            <p className="leading-relaxed">長さや角度を測るために計量を使うので、ベクトルを平行に運ぶと長さや角度が変わっては困ります。内積が平行移動で保たれることを、微分の条件として書きます。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (計量的な接続)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> のアフィン接続 <InlineMath math="\nabla" /> が、任意のベクトル場 <InlineMath math="X,Y,Z" /> に対して次を満たすとき、<InlineMath math="g" /> と<b>整合する</b>、または<b>計量的（metric）</b>であるという。</p>
                <BlockMath math="X\,g(Y,Z) = g(\nabla_XY,Z) + g(Y,\nabla_XZ)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (計量的でない接続)">
                <p><InlineMath math="\mathbb{R}^2" />、<InlineMath math="g = \delta" /> で、<InlineMath math="\Gamma^1_{11} = 1" />（他は <InlineMath math="0" />）の接続は、ねじれなしだが、<InlineMath math="i = k = l = 1" /> で、次のとおり、計量的の条件が成り立たない。</p>
                <BlockMath math="0 = \frac{\partial g_{11}}{\partial x^1} \ne 2\Gamma^1_{11}g_{11} = 2" />
                <p>標準接続 <InlineMath math="\Gamma = 0" /> は、<InlineMath math="\displaystyle X\langle Y,Z\rangle = \sum_kX(Y^kZ^k)" /> から、計量的である。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、計量的であることを、平行移動の言葉で言い換えます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (平行移動と内積)">
                <p>アフィン接続 <InlineMath math="\nabla" /> が計量的であることと、任意の曲線に沿う平行移動が内積を保つことは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>計量的の条件の左辺から右辺を引いたものは、<InlineMath math="X,Y,Z" /> について関数係数で線形になる（積の法則で出る項が打ち消し合う）。したがって <InlineMath math="\nabla" /> が計量的であることは、座標ベクトル場 <InlineMath math="X = \partial_i" />、<InlineMath math="Y = \partial_k" />、<InlineMath math="Z = \partial_l" /> で成り立つことと同値で、次のように書ける。</p>
                <BlockMath math="\frac{\partial g_{kl}}{\partial x^i} = \sum_m\bigl(\Gamma^m_{ik}\,g_{ml} + \Gamma^m_{il}\,g_{km}\bigr) \qquad (\mathrm{C})" />
                <p>一方、曲線 <InlineMath math="c" /> に沿う任意のベクトル場 <InlineMath math="V,W" /> に対し、Definition 2.1-3 の式を使って <InlineMath math="\sum g_{kl}(c)V^kW^l" /> を微分し、共変微分の項と比べると、次を得る。</p>
                <BlockMath math="\begin{aligned} &\frac{d}{dt}\,g(V,W) - g\!\left(\frac{DV}{dt},W\right) \\ &\qquad - g\!\left(V,\frac{DW}{dt}\right) \\ &\quad = \sum_{i,k,l}\Bigl(\frac{\partial g_{kl}}{\partial x^i} \\ &\qquad\qquad - \sum_m(\Gamma^m_{ik}g_{ml} + \Gamma^m_{il}g_{km})\Bigr)\frac{dc^i}{dt}V^kW^l \end{aligned}" />
                <p>(C) が成り立つならば右辺は <InlineMath math="0" /> なので、<InlineMath math="V,W" /> が平行のとき <InlineMath math="DV/dt = DW/dt = 0" /> より <InlineMath math="g(V,W)" /> は一定である。逆に、平行移動が内積を保つとする。平行なベクトル場 <InlineMath math="V,W" /> の初期値 <InlineMath math="V(0),W(0)" /> は任意にとれ、<InlineMath math="c'(0)" /> も任意なので、上の式の右辺の係数がすべて <InlineMath math="0" /> になる。これは (C) である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、標準接続の計量性を見ます。</p>

            <ContentBox type="example" title="Example 2.2-4 (標準接続の計量性)">
                <p><InlineMath math="\mathbb{R}^n" /> の標準接続は、標準計量と整合する。<InlineMath math="\displaystyle X\langle Y,Z\rangle = \sum_kX(Y^kZ^k) = \sum_k(X(Y^k)Z^k + Y^kX(Z^k)) = \langle\nabla_XY,Z\rangle + \langle Y,\nabla_XZ\rangle" /> だからである。平行なベクトル場は定ベクトルで、確かに長さと角度を保つ。</p>
            </ContentBox>
            <p className="leading-relaxed">ねじれなしと計量的、この2つの条件を満たす接続がちょうど1つあることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン幾何学の基本定理</h2>
            <p className="leading-relaxed">計量的の条件を、<InlineMath math="X,Y,Z" /> を巡回的に入れ替えて3本並べると、ねじれなしの条件との組み合わせで接続が決定されます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (リーマン幾何学の基本定理)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> には、ねじれなしで計量的なアフィン接続が、ただ1つ存在する。これを<b>レビ＝チビタ接続（Levi-Civita connection）</b>という。レビ＝チビタ接続は、次の<b>コズルの公式（Koszul formula）</b>を満たす。</p>
                <BlockMath math="\begin{aligned} 2g(\nabla_XY,Z) &= X\,g(Y,Z) + Y\,g(X,Z) - Z\,g(X,Y) \\ &\quad + g([X,Y],Z) - g([X,Z],Y) - g([Y,Z],X) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(一意性とコズルの公式) <InlineMath math="\nabla" /> がねじれなしで計量的とする。計量的の条件を3通りに書く。</p>
                <BlockMath math="\begin{aligned} X\,g(Y,Z) &= g(\nabla_XY,Z) + g(Y,\nabla_XZ), \\ Y\,g(X,Z) &= g(\nabla_YX,Z) + g(X,\nabla_YZ), \\ Z\,g(X,Y) &= g(\nabla_ZX,Y) + g(X,\nabla_ZY) \end{aligned}" />
                <p>上の2式を足して3式目を引く。<InlineMath math="\nabla_XY - \nabla_YX = [X,Y]" />、<InlineMath math="\nabla_XZ - \nabla_ZX = [X,Z]" />、<InlineMath math="\nabla_YZ - \nabla_ZY = [Y,Z]" /> を使うと、</p>
                <BlockMath math="\begin{aligned} &X\,g(Y,Z) + Y\,g(X,Z) - Z\,g(X,Y) \\ &\quad = 2g(\nabla_XY,Z) - g([X,Y],Z) \\ &\qquad + g([X,Z],Y) + g([Y,Z],X) \end{aligned}" />
                <p>を得る。これを整理するとコズルの公式になる。<InlineMath math="g" /> は非退化なので、右辺は <InlineMath math="\nabla_XY" /> を決定する。よって、そのような接続は高々1つである。</p>
                <p>(存在) コズルの公式の右辺を <InlineMath math="F(X,Y,Z)" /> とおき、<InlineMath math="g(\nabla_XY,Z) = \tfrac12F(X,Y,Z)" /> となるベクトル場 <InlineMath math="\nabla_XY" /> を定める。<InlineMath math="F" /> は <InlineMath math="Z" /> について関数係数で線形である（<InlineMath math="Z" /> を <InlineMath math="fZ" /> にすると、<InlineMath math="X\,g(Y,fZ)" /> から出る <InlineMath math="(Xf)\,g(Y,Z)" /> が <InlineMath math="-g([X,fZ],Y)" /> の項と、<InlineMath math="Y\,g(X,fZ)" /> から出る <InlineMath math="(Yf)\,g(X,Z)" /> が <InlineMath math="-g([Y,fZ],X)" /> の項と、それぞれ打ち消し合う）。<InlineMath math="g" /> は非退化なので、このベクトル場 <InlineMath math="\nabla_XY" /> が存在し、滑らかである。接続の公理は <InlineMath math="F" /> から確かめられる。<InlineMath math="X" /> について関数係数で線形であること、<InlineMath math="Y" /> に <InlineMath math="fY" /> を代入すると <InlineMath math="F(X,fY,Z) = fF(X,Y,Z) + 2(Xf)\,g(Y,Z)" /> となり積の法則が成り立つことは、直接の計算である。<InlineMath math="F(X,Y,Z) - F(Y,X,Z) = 2g([X,Y],Z)" /> より <InlineMath math="\nabla_XY - \nabla_YX = [X,Y]" />（ねじれなし）、<InlineMath math="F(X,Y,Z) + F(X,Z,Y) = 2X\,g(Y,Z)" /> より計量的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一意性の応用として、局所等長写像がレビ＝チビタ接続を保つことがわかります。この事実は、第3章で等長写像が測地線を保つことの根拠になります。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (局所等長写像とレビ＝チビタ接続)">
                <p><InlineMath math="f : (M,g) \to (N,h)" /> が局所等長写像のとき、<InlineMath math="M" /> の任意の点の近傍で定義されたベクトル場 <InlineMath math="X,Y" /> に対し、次が成り立つ。ここで <InlineMath math="f_*X" /> は <InlineMath math="f" /> が局所微分同相として <InlineMath math="X" /> を送ったベクトル場である。</p>
                <BlockMath math="df(\nabla^g_XY) = \nabla^h_{f_*X}(f_*Y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は、小さな開集合 <InlineMath math="U" /> から像への等長写像である。<InlineMath math="\tilde\nabla_XY = (df)^{-1}\bigl(\nabla^h_{f_*X}f_*Y\bigr)" /> と定めると、<InlineMath math="\tilde\nabla" /> は <InlineMath math="U" /> のアフィン接続である。<InlineMath math="f" /> が括弧積と内積を保つことから、<InlineMath math="\tilde\nabla" /> もねじれなしで <InlineMath math="g" /> と整合する。Theorem 2.2-1 の一意性（<InlineMath math="U" /> に制限した計量に対して）より <InlineMath math="\tilde\nabla = \nabla^g" /> となり、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ユークリッド空間と平坦トーラスを見ます。</p>

            <ContentBox type="example" title="Example 2.2-5 (ユークリッド空間と平坦トーラス)">
                <p><InlineMath math="\mathbb{R}^n" /> の標準接続はねじれなしで計量的なので（Example 2.2-2、Example 2.2-4）、レビ＝チビタ接続である。平坦トーラス <InlineMath math="T^n = \mathbb{R}^n/\mathbb{Z}^n" /> への射影は局所等長写像なので、Corollary 2.2-1 より、<InlineMath math="T^n" /> のレビ＝チビタ接続は、局所的にはユークリッド空間のものと同じである。座標 <InlineMath math="\theta_i" /> に関するクリストッフェル記号はすべて <InlineMath math="0" /> になる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、「ねじれなし」という条件の意味を補足します。</p>

            <ContentBox type="remark" title="ねじれなしの意味">
                <p>ねじれなしは、座標ベクトル場の共変微分が <InlineMath math="\nabla_{\partial_i}\partial_j = \nabla_{\partial_j}\partial_i" /> と対称であることです。幾何学的には、小さな平行四辺形を、辺に沿う平行移動で作ると閉じる、ということを意味します。ねじれのある接続は、リーマン幾何学ではなく、ゲージ理論やアインシュタイン＝カルタン理論で現れます。計量とは独立な構造として、接続を扱うことが、第7章のファイバー束の話につながります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ねじれテンソルは <InlineMath math="T(X,Y) = \nabla_XY - \nabla_YX - [X,Y]" /> で、ねじれなしは <InlineMath math="\Gamma^k_{ij} = \Gamma^k_{ji}" /> と同値である（Definition 2.2-1、Proposition 2.2-1）。</li>
                    <li>計量的な接続は、平行移動が内積を保つ接続である（Definition 2.2-2、Proposition 2.2-2）。</li>
                    <li>ねじれなしで計量的な接続は、ただ1つ存在し、コズルの公式で与えられる（Theorem 2.2-1）。</li>
                    <li>局所等長写像はレビ＝チビタ接続を保つ（Corollary 2.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
