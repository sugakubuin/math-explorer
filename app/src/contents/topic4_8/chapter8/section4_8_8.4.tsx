import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_3 } from '../figures/Figures';

export default function SymplecticDynamicsOutlook() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">力学の基本法則であるハミルトンの方程式は、リウヴィルの定理により、位相空間の体積を保存します。実は、体積よりも強い構造であるシンプレクティック構造が保存されます。本節では、ハミルトン系とシンプレクティック行列を導入して、その基本性質を調べ、保存系の力学系理論への展望を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミルトン系とシンプレクティック行列</h2>

            <p className="leading-relaxed">ハミルトン系は、位置 <InlineMath math="q" /> と運動量 <InlineMath math="p" /> の組を変数とし、エネルギーを表す関数 <InlineMath math="H" /> から運動方程式を作る系です。単振り子や調和振動子など、摩擦のない力学の系は、この形に書けます。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (ハミルトン系とシンプレクティック行列)">
                <p><InlineMath math="\mathbb{R}^{2n}" /> の座標を <InlineMath math="x = (q,p)" />（<InlineMath math="q,p\in\mathbb{R}^n" />）とし、<InlineMath math="n" /> 次の単位行列を <InlineMath math="I_n" /> として、次の行列 <InlineMath math="J" /> を定める。</p>
                <BlockMath math="J = \begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix}" />
                <p><InlineMath math="C^2" /> 級の関数 <InlineMath math="H:\mathbb{R}^{2n}\to\mathbb{R}" />（ハミルトン関数）に対し、次の微分方程式を<b>ハミルトン系（Hamiltonian system）</b>という。</p>
                <BlockMath math="\dot x = J\nabla H(x)" />
                <p>成分で書くと、<InlineMath math="\dot q = \partial H/\partial p,\ \dot p = -\partial H/\partial q" /> である。また、<InlineMath math="2n" /> 次の実行列 <InlineMath math="A" /> が、次を満たすとき、<b>シンプレクティック行列（symplectic matrix）</b>という。</p>
                <BlockMath math="A^TJA = J" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (調和振動子とシンプレクティック行列)">
                <p><InlineMath math="n = 1" /> では、<InlineMath math="A = \begin{pmatrix}a&b\\c&d\end{pmatrix}" /> に対し、直接計算で <InlineMath math="A^TJA = (ad-bc)J" /> となるので、シンプレクティック行列とは、<InlineMath math="\det A = 1" /> の行列である。調和振動子 <InlineMath math="H = (p^2+q^2)/2" /> では、<InlineMath math="\dot q = p,\ \dot p = -q" /> で、流れは回転 <InlineMath math="\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}" /> で、行列式は <InlineMath math="1" /> で、シンプレクティックである。</p>
            </ContentBox>
            <p className="leading-relaxed">ハミルトン系の流れは、エネルギーを保存し、シンプレクティック構造を保存します。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (ハミルトン系の流れの性質)">
                <p>ハミルトン系の流れ <InlineMath math="\varphi_t" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="H" /> は、解に沿って一定である。</p>
                <p>(2) 各 <InlineMath math="t" /> で、微分 <InlineMath math="D\varphi_t(x)" /> は、シンプレクティック行列である。</p>
                <p>(3) <InlineMath math="\varphi_t" /> は、ルベーグ測度を保存する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\dfrac{d}{dt}H(x(t)) = \nabla H\cdot J\nabla H = 0" /> である。<InlineMath math="J" /> が反対称（<InlineMath math="J^T = -J" />）なので、<InlineMath math="v\cdot Jv = 0" /> が成り立つ。</p>
                <p>(2) <InlineMath math="\Phi(t) = D\varphi_t(x)" /> は、線形化方程式 <InlineMath math="\dot\Phi = JS\,\Phi" />（<InlineMath math="S = D^2H(\varphi_t(x))" /> は対称行列）の解で、<InlineMath math="\Phi(0) = I" /> である。<InlineMath math="J^TJ = I" /> と <InlineMath math="J^2 = -I" /> を用いて、次を得る。</p>
                <BlockMath math="\frac{d}{dt}\bigl(\Phi^TJ\Phi\bigr) = \Phi^TSJ^TJ\Phi+\Phi^TJJS\Phi = \Phi^TS\Phi-\Phi^TS\Phi = 0" />
                <p>したがって、<InlineMath math="\Phi^TJ\Phi = J" /> がすべての <InlineMath math="t" /> で成り立つ。</p>
                <p>(3) <InlineMath math="\displaystyle \operatorname{div}(J\nabla H) = \sum_i(\partial_{q_i}\partial_{p_i}H-\partial_{p_i}\partial_{q_i}H) = 0" /> なので、Corollary 8.1-1 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平衡点のスペクトルと面積保存写像</h2>
            <p className="leading-relaxed">シンプレクティック構造は、線形化の固有値に、強い制約を与えます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-2 (固有値の対称性)">
                <p>(1) シンプレクティック行列 <InlineMath math="A" /> の固有値が <InlineMath math="\lambda" /> ならば、<InlineMath math="1/\lambda" /> も固有値である。</p>
                <p>(2) 対称行列 <InlineMath math="S" /> に対し、<InlineMath math="JS" /> の固有値が <InlineMath math="\lambda" /> ならば、<InlineMath math="-\lambda" /> も固有値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A^TJA = J" /> から、<InlineMath math="A^{-1} = J^{-1}A^TJ" /> となる。したがって、<InlineMath math="A^{-1}" /> は <InlineMath math="A^T" /> と相似で、<InlineMath math="A^T" /> は <InlineMath math="A" /> と同じ固有値をもつ。一方、<InlineMath math="A^{-1}" /> の固有値は <InlineMath math="1/\lambda" /> である（<InlineMath math="\det A\ne0" />）。よって、固有値の集合は <InlineMath math="\lambda\mapsto1/\lambda" /> で不変である。</p>
                <p>(2) <InlineMath math="(JS)^T = SJ^T = -SJ" /> で、<InlineMath math="SJ = J^{-1}(JS)J" /> は <InlineMath math="JS" /> と相似なので、<InlineMath math="-(JS)^T" /> は <InlineMath math="JS" /> と相似である。<InlineMath math="-(JS)^T" /> の固有値は、<InlineMath math="JS" /> の固有値の符号を変えたものなので、固有値の集合は <InlineMath math="\lambda\mapsto-\lambda" /> で不変である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対称性から、平衡点の安定性について、次が従います。</p>

            <ContentBox type="corollary" title="Corollary 8.4-1 (双曲型平衡点は鞍点型)">
                <p>ハミルトン系の双曲型平衡点 <InlineMath math="p" /> は、安定でない。特に、吸引点にも、反発点にもならない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> での線形化は <InlineMath math="JS" />（<InlineMath math="S = D^2H(p)" />）で、Proposition 8.4-2 (2) により、固有値は <InlineMath math="\pm" /> の対で現れる。双曲型なら実部が <InlineMath math="0" /> の固有値がなく、正の実部の固有値と、負の実部の固有値が、同数ずつ存在する。したがって、<InlineMath math="p" /> の不安定多様体は、正の次元をもち（Theorem 3.3-1）、<InlineMath math="p" /> は安定でない。安定多様体も正の次元をもつので、反発点でもない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単振り子で、鞍点の例を確かめます。</p>

            <ContentBox type="example" title="Example 8.4-2 (単振り子の鞍点)">
                <p>単振り子 <InlineMath math="H = p^2/2+1-\cos q" /> の平衡点 <InlineMath math="(\pi,0)" /> では、<InlineMath math="S = D^2H = \mathrm{diag}(\cos q,1)" /> が <InlineMath math="\mathrm{diag}(-1,1)" /> となる。<InlineMath math="JS = \begin{pmatrix}0&1\\1&0\end{pmatrix}" /> の固有値は <InlineMath math="\pm1" /> で、鞍点である。</p>
            </ContentBox>
            <p className="leading-relaxed">離散時間の系でも、面積保存の写像の例があります。</p>

            <ContentBox type="example" title="Example 8.4-3 (標準写像)">
                <p><InlineMath math="K" /> を定数として、次の写像を<b>標準写像（standard map）</b>という。</p>
                <BlockMath math="p' = p+K\sin q,\qquad q' = q+p'\pmod{2\pi}" />
                <p>ヤコビ行列は、<InlineMath math="\partial p'/\partial p = 1" />、<InlineMath math="\partial p'/\partial q = K\cos q" />、<InlineMath math="\partial q'/\partial p = 1" />、<InlineMath math="\partial q'/\partial q = 1+K\cos q" /> なので、行列式は <InlineMath math="(1+K\cos q)-K\cos q = 1" /> である。したがって、標準写像は面積保存で、シンプレクティックである（Example 8.4-1）。<InlineMath math="K = 0" /> では、各 <InlineMath math="p" /> で回転数が <InlineMath math="p/2\pi" /> の回転になる。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>標準写像の相図（<InlineMath math="K=0.5" /> の場合）。</>}>
                <Fig8_4_3 />
            </Figure>

            <p className="leading-relaxed">保存系の力学系の全体像について、展望を述べます。</p>

            <ContentBox type="remark" title="保存系の力学系への展望">
                <p>保存系では、体積が縮まないので、アトラクターは存在しません。系の位相空間には、規則的な運動をする領域と、カオス的な領域が、入り組んで混在します。可積分系（<InlineMath math="n" /> 個の独立な保存量をもつ系）では、運動はトーラス上の準周期運動で、そのような系を小さく摂動すると、KAM 定理（コルモゴロフ＝アーノルド＝モーザー）により、頻繁でない（ディオファントス的な）振動数のトーラスは、少し変形して残ります。共鳴するトーラスは壊れ、その近くに、ポアンカレ＝バーコフの定理による周期軌道と、横断的ホモクリニック点（Theorem 6.4-2）が生じ、カオスが現れます。この、秩序とカオスが入り混じる構造が、ハミルトン系の力学の特徴で、天体力学や、プラズマ物理、量子カオスなどに関連します。これらの詳しい扱いは、本書の範囲を超えます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハミルトン系 <InlineMath math="\dot x = J\nabla H" /> の流れは、<InlineMath math="H" /> を保存し、微分がシンプレクティック行列で、ルベーグ測度を保存する（Definition 8.4-1、Proposition 8.4-1）。</li>
                    <li>シンプレクティック行列の固有値は <InlineMath math="\lambda,1/\lambda" /> の対で、線形化の固有値は <InlineMath math="\pm\lambda" /> の対で現れるので、双曲型平衡点は鞍点型になる（Proposition 8.4-2、Corollary 8.4-1）。</li>
                    <li>標準写像のような面積保存写像は、保存系の離散版であり、秩序とカオスが混在する（Example 8.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
