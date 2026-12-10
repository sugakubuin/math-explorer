import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_6_1 } from '../figures/Figures';

export default function GershgorinTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">固有値を正確に求めるには固有方程式を解く必要がありますが、次数が高いと困難です。本節では、行列の成分を見るだけで、固有値が存在する範囲を絞り込む定理を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゲルシュゴリンの円板定理</h2>
            <p className="leading-relaxed">対角行列の固有値は対角成分そのものです。非対角成分が小さければ、固有値は対角成分の近くにあると期待できます。この期待を正確にします。</p>

            <ContentBox type="definition" title="Definition 5.6-1 (ゲルシュゴリン円板)">
                <p><InlineMath math="n" /> 次複素行列 <InlineMath math="A = (a_{ij})" /> に対し、<InlineMath math="\displaystyle R_i = \sum_{j \neq i} |a_{ij}|" /> とおく。複素平面の次の閉円板を、第 <InlineMath math="i" /> 行の<b>ゲルシュゴリン円板（Gershgorin disc）</b>という。</p>
                <BlockMath math="D_i = \{ z \in \mathbb{C} \mid |z - a_{ii}| \leq R_i \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-1 (円板の作図)">
                <p>次の行列を考える。</p>
                <BlockMath math="A = \begin{pmatrix} 5 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & -4 \end{pmatrix}" />
                <p><InlineMath math="D_1" /> は中心 <InlineMath math="5" /> 半径 <InlineMath math="1" />、<InlineMath math="D_2" /> は中心 <InlineMath math="0" /> 半径 <InlineMath math="2" />、<InlineMath math="D_3" /> は中心 <InlineMath math="-4" /> 半径 <InlineMath math="1" /> の円板である。</p>
            </ContentBox>
            <p className="leading-relaxed">固有ベクトルの絶対値最大の成分に注目するのが、次の定理の鍵です。</p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (ゲルシュゴリンの定理)">
                <p><InlineMath math="A" /> のすべての固有値は、和集合 <InlineMath math="D_1 \cup \cdots \cup D_n" /> に含まれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \mathbf{x} = \lambda \mathbf{x}" />、<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> とし、<InlineMath math="|x_i|" /> が最大となる番号 <InlineMath math="i" /> をとる。<InlineMath math="|x_i| > 0" /> である。第 <InlineMath math="i" /> 成分の式を変形する。</p>
                <BlockMath math="(\lambda - a_{ii}) x_i = \sum_{j \neq i} a_{ij} x_j" />
                <p>右辺の絶対値は <InlineMath math="R_i |x_i|" /> 以下である。<InlineMath math="|x_i|" /> で割ると <InlineMath math="|\lambda - a_{ii}| \leq R_i" />、すなわち <InlineMath math="\lambda \in D_i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.6-1" caption={<>ゲルシュゴリンの円板。対角成分を中心とし、その行の非対角成分の絶対値の和を半径とする円板の和集合に、固有値は入る。</>}>
                <Fig5_6_1 />
            </Figure>
            <p className="leading-relaxed"><InlineMath math="A" /> とその転置は固有値が同じなので、列の和を使った円板でも同じ主張が成り立ちます。</p>

            <ContentBox type="example" title="Example 5.6-2 (固有値の範囲)">
                <p>Example 5.6-1 の行列は実対称なので固有値は実数である。定理により、固有値は区間 <InlineMath math="[-5, -3]" />、<InlineMath math="[-2, 2]" />、<InlineMath math="[4, 6]" /> の和集合にある。固有方程式を解かなくても、<InlineMath math="0" /> に最も近い固有値の絶対値が <InlineMath math="2" /> 以下であることがわかる。</p>
            </ContentBox>
            <p className="leading-relaxed">3つの円板が互いに交わらないとき、実は各円板に固有値がちょうど1個ずつあります。固有値が係数に連続に依存することを使うと証明できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角優位行列の正則性</h2>
            <p className="leading-relaxed">定理の対偶から、正則性の便利な判定法が得られます。</p>

            <ContentBox type="definition" title="Definition 5.6-2 (狭義対角優位)">
                <p>すべての <InlineMath math="i" /> で <InlineMath math="|a_{ii}| > R_i" /> が成り立つとき、<InlineMath math="A" /> は<b>狭義対角優位（strictly diagonally dominant）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-3 (対角優位な行列)">
                <p>対角成分が <InlineMath math="4" />、その隣の成分が <InlineMath math="-1" />、他が <InlineMath math="0" /> の三重対角行列は、<InlineMath math="R_i \leq 2 < 4" /> なので狭義対角優位である。微分方程式を差分で近似すると、このような行列が現れる。</p>
            </ContentBox>
            <p className="leading-relaxed">このような行列については、固有値を調べるまでもなく正則性がわかります。</p>

            <ContentBox type="corollary" title="Corollary 5.6-1 (狭義対角優位行列の正則性)">
                <p>狭義対角優位な行列は正則である。さらに、対角成分がすべて正の実対称行列が狭義対角優位ならば、正定値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \in D_i" /> は <InlineMath math="|a_{ii}| \leq R_i" /> を意味するので、仮定のもとで <InlineMath math="0" /> はどの円板にも入らない。Theorem 5.6-1 より <InlineMath math="0" /> は固有値でなく、<InlineMath math="A" /> は正則である。</p>
                <p>後半では固有値 <InlineMath math="\lambda" /> は実数で、ある <InlineMath math="i" /> について <InlineMath math="\lambda \geq a_{ii} - R_i > 0" /> を満たす。固有値がすべて正なので正定値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系は、数値計算でも重要な役割を果たします。</p>

            <ContentBox type="remark" title="反復法の収束">
                <p>連立1次方程式を反復計算で解くヤコビ法やガウス・ザイデル法は、係数行列が狭義対角優位ならば必ず収束します。大規模な計算では、固有値の位置の粗い評価がこのように直接役立ちます。数値計算の詳しい理論は数値解析で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>固有値は、ゲルシュゴリン円板の和集合に含まれる。</li>
                    <li>円板の中心は対角成分、半径は同じ行の非対角成分の絶対値の和である。</li>
                    <li>狭義対角優位な行列は正則である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
