import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_4_2 } from '../figures/Figures';

export default function ManifoldsWithBoundary() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">閉区間や円板のように、端をもつ図形を扱うには、モデルを半空間に広げます。端の部分が境界で、そこには内側の向きから定まる自然な向きがあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">微積分の基本定理では、区間の端の値が現れました。高次元でも同じような定理を述べるには、図形の端にあたる部分を、正確に定義する必要があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">上半空間をモデルにする</h2>
            <p className="leading-relaxed"><InlineMath math="\mathbb{H}^n = \{x \in \mathbb{R}^n \mid x^n \ge 0\}" /> を上半空間といいます。<InlineMath math="\mathbb{H}^n" /> の開集合上の関数が滑らかとは、各点の近くで <InlineMath math="\mathbb{R}^n" /> の開集合上の滑らかな関数に拡張できることをいいます。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (境界付き多様体)">
                <p>Definition 1.1-1 の局所ユークリッド性を「<InlineMath math="\mathbb{H}^n" /> の開集合と同相な近傍をもつ」に置き換え、座標変換が滑らかなアトラスを与えたものを<b>境界付き多様体（manifold with boundary）</b>という。チャートで <InlineMath math="x^n = 0" /> に対応する点を<b>境界点</b>といい、その全体を <InlineMath math="\partial M" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (閉区間と閉円板)">
                <p>閉区間 <InlineMath math="[a,b]" /> は1次元の境界付き多様体で、<InlineMath math="\partial M = \{a,b\}" /> である。閉円板 <InlineMath math="\{x^2+y^2 \le 1\}" /> は2次元で、境界は単位円周である。</p>
            </ContentBox>
            <p className="leading-relaxed">境界点という概念が、チャートによらないことを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (境界の不変性)">
                <p><InlineMath math="\mathbb{H}^n" /> の開集合の間の微分同相写像は、<InlineMath math="x^n = 0" /> の点を <InlineMath math="x^n = 0" /> の点に移す。したがって <InlineMath math="\partial M" /> はチャートによらず定まり、境界をもたない <InlineMath math="n-1" /> 次元多様体になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> が境界点 <InlineMath math="p" /> を内部の点 <InlineMath math="q" /> に移すとする。<InlineMath math="q" /> の近くで <InlineMath math="F^{-1}" /> は <InlineMath math="\mathbb{R}^n" /> の開集合で定義され、<InlineMath math="dF^{-1}_q" /> は <InlineMath math="dF_p" />（<InlineMath math="F" /> の拡張の微分）の逆なので同型である。Theorem 3.1-1 より <InlineMath math="F^{-1}" /> は <InlineMath math="q" /> の近傍を <InlineMath math="p" /> の開近傍に移す。これは <InlineMath math="x^n < 0" /> の点を含み、<InlineMath math="\mathbb{H}^n" /> への写像であることに反する。後半は、チャートを <InlineMath math="x^n = 0" /> に制限したものがアトラスになることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">接空間、微分形式、外微分、向き付けは、境界付き多様体でも同じように定義します。境界点でも接空間は <InlineMath math="n" /> 次元です。1の分割も、Lemma 1.5-3 の座標球に半球を加えれば同じ証明で存在します。なお <InlineMath math="n = 1" /> では、向きをそろえるために、モデルとして <InlineMath math="(-\infty, 0]" /> も使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">境界はそれ自身が1次元低い多様体で、端をもちません。球体の境界が球面になるのが典型例です。内部の点と境界点は、どのチャートで見ても区別が変わりません。</p>
            <p className="leading-relaxed">具体例で符号を確かめると、約束の意味がよくわかります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">境界の向き</h2>
            <p className="leading-relaxed">境界点 <InlineMath math="p" /> の接ベクトルのうち、座標で <InlineMath math="v^n < 0" /> のものを<b>外向き</b>といいます。この性質はチャートによりません。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (誘導される向き)">
                <p>向き付けられた <InlineMath math="M" /> の境界点で、<InlineMath math="N" /> を外向きの接ベクトルとする。<InlineMath math="T_p(\partial M)" /> の基底 <InlineMath math="(v_1, \ldots, v_{n-1})" /> は、<InlineMath math="(N, v_1, \ldots, v_{n-1})" /> が <InlineMath math="T_pM" /> の正の向きのとき正と定める。これを <InlineMath math="\partial M" /> に<b>誘導される向き</b>という。<InlineMath math="n = 1" /> では、各境界点に符号を与え、外向きの <InlineMath math="N" /> が正のとき <InlineMath math="+1" />、負のとき <InlineMath math="-1" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (区間と上半空間)">
                <p><InlineMath math="[a,b]" /> では、<InlineMath math="b" /> の外向きは正の方向なので符号は <InlineMath math="+1" />、<InlineMath math="a" /> の符号は <InlineMath math="-1" /> である。<InlineMath math="\mathbb{H}^n" /> では <InlineMath math="N = -\partial_n" /> である。<InlineMath math="(-\partial_n, \partial_1, \ldots, \partial_{n-1})" /> の向きの符号は <InlineMath math="(-1)^n" /> なので、<InlineMath math="\partial\mathbb{H}^n" /> の向きは <InlineMath math="\mathbb{R}^{n-1}" /> の標準の向きの <InlineMath math="(-1)^n" /> 倍である。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>区間と上半空間の境界の向き。</>}>
                <Fig7_4_2 />
            </Figure>
            <p className="leading-relaxed">境界付き多様体は、不等式で切り取ることで多く得られます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (不等式で定まる領域)">
                <p><InlineMath math="c" /> が滑らかな <InlineMath math="f : M \to \mathbb{R}" /> の正則値ならば、<InlineMath math="\{f \le c\}" /> は境界付き多様体で、境界は <InlineMath math="f^{-1}(c)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f < c" /> の点は <InlineMath math="M" /> の開集合の点である。<InlineMath math="f = c" /> の点では <InlineMath math="df \ne 0" /> なので、Corollary 3.2-1 (2) より <InlineMath math="c - f" /> を最後の座標にもつ局所座標がとれる。そこで <InlineMath math="\{f \le c\}" /> は <InlineMath math="x^n \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="境界の境界">
                <p>境界 <InlineMath math="\partial M" /> はそれ自身は境界をもちません。「境界の境界は空」という幾何の事実は、外微分の <InlineMath math="d \circ d = 0" /> と対応しています。立方体のように角をもつ図形は、境界付き多様体の枠には入りませんが、ストークスの定理は同様に成り立ちます。</p>
            </ContentBox>
            <p className="leading-relaxed">外向きを基準にする向きの約束は、ストークスの定理に余分な符号が現れないように選ばれています。次節では、その定理を証明します。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>境界付き多様体は、上半空間をモデルとする（Definition 7.4-1）。</li>
                    <li>境界は、次元が1つ低い境界のない多様体である（Proposition 7.4-1）。</li>
                    <li>境界には、外向きベクトルを先頭に置く規則で向きが入る（Definition 7.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
