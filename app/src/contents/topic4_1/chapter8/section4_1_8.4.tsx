import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function OrthogonalProjectionOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">閉部分空間への直交射影は、スペクトル理論で作用素を分解する部品になります。本節では直交射影を代数的な条件で特徴づけ、射影どうしの和・積・順序が部分空間の言葉でどう表されるかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的な特徴づけ</h2>
            <p className="leading-relaxed">7.2 節では部分空間から射影を作りました。逆に、作用素の等式だけで射影を認識できます。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (べき等作用素と射影作用素)">
                <p><InlineMath math="P \in B(H)" /> が</p>
                <BlockMath math="P^2 = P" />
                <p>を満たすとき<b>べき等（idempotent）</b>であるという。さらに</p>
                <BlockMath math="P^\ast = P" />
                <p>を満たすとき<b>直交射影作用素（orthogonal projection）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (斜めの射影と直交射影)">
                <p><InlineMath math="\mathbb{R}^2" /> で <InlineMath math="P(x,y) = (x + y, 0)" /> はべき等だが対称でなく、<InlineMath math="\|P\| = \sqrt{2}" /> である。<InlineMath math="Q(x,y) = (x,0)" /> は直交射影で <InlineMath math="\|Q\| = 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>斜めの射影 <InlineMath math="P" /> と直交射影 <InlineMath math="Q" />。</>}>
                <Fig8_4_1 />
            </Figure>
            <p className="leading-relaxed">直交射影作用素は、閉部分空間への直交射影にほかなりません。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (直交射影の特徴づけ)">
                <p><InlineMath math="P \ne 0" /> をべき等な有界作用素とする。次は同値である。</p>
                <p>(1) <InlineMath math="P" /> は閉部分空間への直交射影である。</p>
                <p>(2)</p>
                <BlockMath math="P^\ast = P" />
                <p>である。</p>
                <p>(3)</p>
                <BlockMath math="\|P\| = 1" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)(3) は Theorem 7.2-2 である。(2) ならば <InlineMath math="M = \mathrm{Ran}\,P = \mathrm{Ker}(I-P)" /> は閉で、<InlineMath math="\mathrm{Ker}\,P = (\mathrm{Ran}\,P)^\perp" />（Theorem 8.1-3）である。<InlineMath math="x = Px + (x - Px)" /> は <InlineMath math="M \oplus M^\perp" /> の分解なので <InlineMath math="P = P_M" /> である。</p>
                <p>(3) ならば (1) を示す。<InlineMath math="x \in (\mathrm{Ker}\,P)^\perp" /> に対し、<InlineMath math="y = Px - x" /> は <InlineMath math="\mathrm{Ker}\,P" /> に属し <InlineMath math="x" /> と直交する。よって</p>
                <BlockMath math="\|x\|^2 + \|y\|^2 = \|Px\|^2 \le \|x\|^2" />
                <p>となり <InlineMath math="y = 0" />、すなわち <InlineMath math="Px = x" /> である。したがって <InlineMath math="(\mathrm{Ker}\,P)^\perp \subset \mathrm{Ran}\,P" /> である。逆に <InlineMath math="z \in \mathrm{Ran}\,P" /> を <InlineMath math="z = k + x" />（<InlineMath math="k \in \mathrm{Ker}\,P" />、<InlineMath math="x \in (\mathrm{Ker}\,P)^\perp" />）と分けると <InlineMath math="z = Pz = Px = x" /> となる。ゆえに <InlineMath math="P" /> は直交射影である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">直交射影の2次形式は <InlineMath math="\langle Px,x\rangle = \|Px\|^2" /> です。とくに <InlineMath math="0 \le P \le I" /> が成り立ちます。</p>

            <ContentBox type="example" title="Example 8.4-2 (1次元射影)">
                <p>単位ベクトル <InlineMath math="u" /> に対し <InlineMath math="Px = \langle x,u\rangle u" /> は <InlineMath math="u" /> の張る直線への直交射影である。ディラックの記法では <InlineMath math="|u\rangle\langle u|" /> と書く。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影の演算と順序</h2>
            <p className="leading-relaxed">2つの射影 <InlineMath math="P, Q" /> の値域を <InlineMath math="M, N" /> とします。積や和が再び射影になる条件を調べます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (積と和)">
                <p><InlineMath math="P = P_M" />、<InlineMath math="Q = P_N" /> とする。</p>
                <p>(1) <InlineMath math="PQ" /> が直交射影であることは <InlineMath math="PQ = QP" /> と同値で、このとき</p>
                <BlockMath math="PQ = P_{M\cap N}" />
                <p>である。</p>
                <p>(2) <InlineMath math="P + Q" /> が直交射影であることは <InlineMath math="PQ = 0" />、すなわち <InlineMath math="M \perp N" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="PQ" /> が自己共役ならば <InlineMath math="PQ = (PQ)^\ast = QP" /> である。逆に可換ならば <InlineMath math="PQ" /> は自己共役で <InlineMath math="(PQ)^2 = P^2Q^2 = PQ" /> である。値域は <InlineMath math="M" /> と <InlineMath math="N" /> の両方に含まれ、<InlineMath math="x \in M \cap N" /> は <InlineMath math="PQx = x" /> を満たす。</p>
                <p>(2) <InlineMath math="PQ = 0" /> ならば随伴をとって <InlineMath math="QP = 0" /> となり、<InlineMath math="(P+Q)^2 = P+Q" /> である。逆に <InlineMath math="P+Q" /> が射影ならば、<InlineMath math="x \in M" /> に対し</p>
                <BlockMath math="\|x\|^2 \ge \langle (P+Q)x, x\rangle = \|x\|^2 + \|Qx\|^2" />
                <p>なので <InlineMath math="Qx = 0" /> である。よって <InlineMath math="QP = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、順序の関係を部分空間の包含で言い換えます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-3 (射影の順序)">
                <p><InlineMath math="P = P_M" />、<InlineMath math="Q = P_N" /> に対し、次は同値である。</p>
                <p>(1) <InlineMath math="M \subset N" /></p>
                <p>(2) <InlineMath math="QP = P" /></p>
                <p>(3) <InlineMath math="P \le Q" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (2) の同値は定義による。(2) ならば随伴をとって <InlineMath math="PQ = P" /> なので、<InlineMath math="\|Px\| = \|PQx\| \le \|Qx\|" /> となり、<InlineMath math="\langle Px,x\rangle \le \langle Qx,x\rangle" /> を得る。(3) ならば <InlineMath math="x \in M" /> に対し <InlineMath math="\|x\|^2 = \|Px\|^2 \le \|Qx\|^2" /> なので、<InlineMath math="\|x - Qx\|^2 = \|x\|^2 - \|Qx\|^2 = 0" /> となり <InlineMath math="x \in N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="M \subset N" /> のとき、<InlineMath math="Q - P" /> は <InlineMath math="N" /> の中での <InlineMath math="M" /> の直交補空間への射影になります。</p>

            <ContentBox type="example" title="Example 8.4-3 (座標の打ち切り)">
                <p><InlineMath math="\ell^2" /> で最初の <InlineMath math="n" /> 成分を残す射影 <InlineMath math="P_n" /> は、<InlineMath math="n < m" /> で <InlineMath math="P_n \le P_m" /> を満たし、<InlineMath math="P_m - P_n" /> は第 <InlineMath math="n+1" /> から第 <InlineMath math="m" /> 成分を残す射影である。</p>
            </ContentBox>
            <p className="leading-relaxed">単調な射影の列は強収束します。次の定理は、スペクトル測度の可算加法性を理解する基礎になります。</p>

            <ContentBox type="theorem" title="Theorem 8.4-4 (単調な射影列の強収束)">
                <p>閉部分空間の増加列 <InlineMath math="M_1 \subset M_2 \subset \cdots" /> に対し、合併の閉包を <InlineMath math="M" /> とする。すべての <InlineMath math="x" /> で</p>
                <BlockMath math="P_{M_n}x \to P_M x" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in M_N" /> ならば <InlineMath math="n \ge N" /> で <InlineMath math="P_{M_n}x = x" /> である。<InlineMath math="x \in M^\perp" /> ならば <InlineMath math="P_{M_n}x = 0" /> である。よって <InlineMath math="\displaystyle \bigcup M_n" /> と <InlineMath math="M^\perp" /> の和は <InlineMath math="H" /> で稠密な部分空間で、その上で <InlineMath math="P_{M_n}x \to P_Mx" /> となる。<InlineMath math="\|P_{M_n}\| \le 1" /> なので、Theorem 3.4-1 より全体で強収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここでの収束は強収束であり、ノルム収束までは主張できません。</p>

            <ContentBox type="example" title="Example 8.4-4 (ノルム収束はしない)">
                <p><InlineMath math="P_n" /> を Example 8.4-3 の打ち切り射影とすると <InlineMath math="P_n \to I" /> は強収束だが、<InlineMath math="\|I - P_n\| = 1" /> なのでノルム収束しない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="射影と命題の論理">
                <p>量子力学では、「物理量の値がある範囲にある」という命題が直交射影で表されます。可換な射影では、積が「かつ」、<InlineMath math="P + Q - PQ" /> が「または」にあたります。交換しない射影の存在は、古典的な論理がそのまま通用しないことを反映しており、量子論理の研究の出発点になりました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>べき等な <InlineMath math="P" /> が直交射影であることは、<InlineMath math="P^\ast = P" /> とも <InlineMath math="\|P\| = 1" />（<InlineMath math="P \ne 0" />）とも同値である（Theorem 8.4-1）。</li>
                    <li>積と和が射影になる条件は、可換性と直交性である（Theorem 8.4-2）。</li>
                    <li>順序 <InlineMath math="P \le Q" /> は値域の包含と同じで、単調列は強収束する（Theorem 8.4-3、Theorem 8.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
