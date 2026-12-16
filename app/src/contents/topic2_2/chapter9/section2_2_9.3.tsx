import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_9_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前章で学んだ「陰関数定理」と本章の「逆写像定理」は、証明のアプローチや結論の形が一見異なるように見えますが、実は数学的に全く同値な定理です。
                一方が証明できれば、もう一方を導くことができます。本節ではその関係性を明確にします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の同値性</h2>

            <p>
                定理が「同値である」とは、定理Aを仮定して定理Bが証明でき、逆に定理Bを仮定して定理Aが証明できることを意味します。
            </p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (逆写像定理と陰関数定理の同値性)">
                <p>
                    多変数関数の「逆写像定理（Theorem 9.2-2）」と「陰関数定理（Theorem 8.2-1）」は同値である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>逆写像定理から陰関数定理を導く。Theorem 8.2-1 の仮定のもとで、<InlineMath math="\boldsymbol{G}(\boldsymbol{x}, \boldsymbol{y}) = \big(\boldsymbol{x}, \boldsymbol{F}(\boldsymbol{x}, \boldsymbol{y})\big)" /> とおく。<InlineMath math="\boldsymbol{G}" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="(\boldsymbol{a}, \boldsymbol{b})" /> でのヤコビ行列は <InlineMath math="\begin{pmatrix} I_n & O \\ J_{\boldsymbol{x}}\boldsymbol{F} & J_{\boldsymbol{y}}\boldsymbol{F}\end{pmatrix}" /> であり、行列式は <InlineMath math="\det J_{\boldsymbol{y}}\boldsymbol{F}(\boldsymbol{a}, \boldsymbol{b}) \neq 0" /> である。逆写像定理より、<InlineMath math="(\boldsymbol{a}, \boldsymbol{b})" /> の近傍 <InlineMath math="W" /> から <InlineMath math="(\boldsymbol{a}, \boldsymbol{0})" /> の近傍 <InlineMath math="Z" /> への <InlineMath math="C^1" /> 級の微分同相写像 <InlineMath math="\boldsymbol{G}" /> が得られ、その逆写像は <InlineMath math="\boldsymbol{G}^{-1}(\boldsymbol{u}, \boldsymbol{v}) = (\boldsymbol{u}, \boldsymbol{h}(\boldsymbol{u}, \boldsymbol{v}))" /> の形をしている（<InlineMath math="\boldsymbol{G}" /> の第1成分が <InlineMath math="\boldsymbol{x}" /> そのものであるため）。<InlineMath math="W" /> 内で <InlineMath math="\boldsymbol{F}(\boldsymbol{x}, \boldsymbol{y}) = \boldsymbol{0}" /> であることは <InlineMath math="\boldsymbol{G}(\boldsymbol{x}, \boldsymbol{y}) = (\boldsymbol{x}, \boldsymbol{0})" /> と同値であるから、<InlineMath math="\boldsymbol{y} = \boldsymbol{h}(\boldsymbol{x}, \boldsymbol{0})" /> である。よって <InlineMath math="\boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{h}(\boldsymbol{x}, \boldsymbol{0})" /> が求める陰関数であり、<InlineMath math="C^1" /> 級である（詳細は Theorem 8.2-1 の Proof を参照）。</p>
                <p className="mt-2">陰関数定理から逆写像定理を導く。<InlineMath math="\boldsymbol{f}: D \to \mathbb{R}^n" /> が <InlineMath math="C^1" /> 級で <InlineMath math="\det J_{\boldsymbol{f}}(\boldsymbol{a}) \neq 0" /> とし、<InlineMath math="\boldsymbol{b} = \boldsymbol{f}(\boldsymbol{a})" /> とおく。独立変数を <InlineMath math="\boldsymbol{y}" />、解く変数を <InlineMath math="\boldsymbol{x}" /> とみて、<InlineMath math="\boldsymbol{F}(\boldsymbol{y}, \boldsymbol{x}) = \boldsymbol{f}(\boldsymbol{x}) - \boldsymbol{y}" /> とおく。<InlineMath math="\boldsymbol{F}(\boldsymbol{b}, \boldsymbol{a}) = \boldsymbol{0}" /> であり、<InlineMath math="\boldsymbol{x}" /> に関するヤコビ行列は <InlineMath math="J_{\boldsymbol{f}}(\boldsymbol{x})" /> で、<InlineMath math="(\boldsymbol{b}, \boldsymbol{a})" /> で正則である。陰関数定理より、<InlineMath math="\boldsymbol{b}" /> の近傍 <InlineMath math="V" /> と <InlineMath math="\boldsymbol{a}" /> の近傍 <InlineMath math="U'" />、および <InlineMath math="C^1" /> 級写像 <InlineMath math="\boldsymbol{g}: V \to U'" /> が存在して、<InlineMath math="V \times U'" /> の中で <InlineMath math="\boldsymbol{f}(\boldsymbol{x}) = \boldsymbol{y}" /> となる点 <InlineMath math="(\boldsymbol{y}, \boldsymbol{x})" /> は <InlineMath math="\boldsymbol{x} = \boldsymbol{g}(\boldsymbol{y})" /> に限られる。</p>
                <p className="mt-2"><InlineMath math="U = U' \cap \boldsymbol{f}^{-1}(V)" /> とおく（開集合で <InlineMath math="\boldsymbol{a}" /> を含む）。<InlineMath math="\boldsymbol{x} \in U" /> ならば <InlineMath math="\boldsymbol{y} = \boldsymbol{f}(\boldsymbol{x}) \in V" /> であるから、上の一意性より <InlineMath math="\boldsymbol{x} = \boldsymbol{g}(\boldsymbol{f}(\boldsymbol{x}))" /> となり、<InlineMath math="\boldsymbol{f}|_U" /> は単射である。また <InlineMath math="\boldsymbol{y} \in V" /> ならば <InlineMath math="\boldsymbol{g}(\boldsymbol{y}) \in U'" /> かつ <InlineMath math="\boldsymbol{f}(\boldsymbol{g}(\boldsymbol{y})) = \boldsymbol{y} \in V" /> なので <InlineMath math="\boldsymbol{g}(\boldsymbol{y}) \in U" /> であり、<InlineMath math="\boldsymbol{f}|_U" /> は <InlineMath math="V" /> への全射である。よって <InlineMath math="\boldsymbol{f}: U \to V" /> は全単射で、逆写像 <InlineMath math="\boldsymbol{g}" /> は <InlineMath math="C^1" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                このように、「新しい変数を導入して方程式の数を増やす（逆 <InlineMath math="\implies" /> 陰）」「方程式を移項して従属変数を独立変数とみなす（陰 <InlineMath math="\implies" /> 逆）」というトリックによって、両者は完全に翻訳可能です。
                解析学における強力な「存在定理」の2つの側面と言えるでしょう。
            </p>

            <p>
                2つの定理の対応を、具体的な例で見てみます。
            </p>

            <ContentBox type="example" title="Example 9.3-1 (1変数の逆関数)">
                <p><InlineMath math="f(x) = x^3 + x" /> の逆関数を、陰関数定理から得る。<InlineMath math="F(y, x) = x^3 + x - y" /> とおくと <InlineMath math="F_x = 3x^2 + 1 > 0" /> であるから、すべての点 <InlineMath math="(y_0, x_0)" />（<InlineMath math="y_0 = x_0^3 + x_0" />）で <InlineMath math="x" /> を <InlineMath math="y" /> の関数 <InlineMath math="x = g(y)" /> として局所的に解ける。導関数は <InlineMath math="g'(y) = -\dfrac{F_y}{F_x} = \dfrac{1}{3x^2 + 1}" /> であり、たとえば <InlineMath math="x = 1" />、<InlineMath math="y = 2" /> では <InlineMath math="g'(2) = \dfrac{1}{4}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-2 (逆写像定理から導かれる陰関数)">
                <p>円 <InlineMath math="x^2 + y^2 = 1" /> の点 <InlineMath math="(0, 1)" /> の近くで、<InlineMath math="G(x, y) = (x,\ x^2 + y^2 - 1)" /> を考える。ヤコビ行列式は <InlineMath math="\det\begin{pmatrix} 1 & 0 \\ 2x & 2y\end{pmatrix} = 2y" /> であり、<InlineMath math="(0,1)" /> で <InlineMath math="2 \neq 0" /> であるから、<InlineMath math="G(0,1) = (0,0)" /> の近くで逆写像が存在する。それは <InlineMath math="G^{-1}(u, v) = \left(u,\ \sqrt{1 - u^2 + v}\right)" /> であり、<InlineMath math="v = 0" /> として陰関数 <InlineMath math="y = \sqrt{1 - x^2}" /> を読み取れる。</p>
            </ContentBox>

            <p>
                最後に、この同値性の意味を述べておきます。
            </p>

            <ContentBox type="remark" title="2つの定理の関係">
                <p>逆写像定理と陰関数定理は、同じ内容を異なる形で述べた定理であり、どちらを出発点にしても他方が導かれます。本書では、逆写像定理を縮小写像の原理から証明し、そこから陰関数定理を導く順序で扱っています。この定理は、多様体論（微分幾何）において、部分多様体の局所的な表示（局所座標）を与える基礎になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「陰関数定理との関係」について見てきました。最後に、要点をまとめておきます。次の §9.4 では「座標変換への応用」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>逆写像定理から、<InlineMath math="G(x, y) = (x, F(x, y))" /> を用いて陰関数定理が導かれる。</li>
                    <li>陰関数定理から、<InlineMath math="F(y, x) = f(x) - y" /> を用いて逆写像定理が導かれる。</li>
                    <li>2つの定理は互いに導き合う同値な定理であり、局所的な座標を与える基礎になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
