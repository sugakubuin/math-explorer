import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompactnessTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">完全性定理の最も重要な帰結は、証明の概念を含まない純粋に意味論的な定理、コンパクト性定理です。本節ではこれを証明し、一階述語論理の表現力の限界を示す応用を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト性定理</h2>
            <p className="leading-relaxed">形式的証明は有限の長さしかありません。この事実が、モデルの存在についての強い結論を生みます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (コンパクト性定理)">
                <p>理論 <InlineMath math="T" /> の任意の有限部分集合がモデルをもつならば、<InlineMath math="T" /> はモデルをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> の有限部分集合はモデルをもつので、無矛盾である（Proposition 4.3-1）。Proposition 4.3-2 (2) により <InlineMath math="T" /> は無矛盾である。モデル存在定理（Theorem 5.2-2）により、<InlineMath math="T" /> はモデルをもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-1 (無限個の元をもつ群)">
                <p><InlineMath math="T = T_{\mathrm{grp}} \cup \{\lambda_n \mid n \geq 2\}" /> を考える。有限部分集合は有限個の <InlineMath math="\lambda_n" /> しか含まないので、位数の大きい巡回群がモデルになる。コンパクト性定理により <InlineMath math="T" /> はモデル、すなわち無限群をもつ。この例では <InlineMath math="\mathbb{Z}" /> が直接の例だが、同じ論法は例を思いつけない場合にも使える。</p>
            </ContentBox>
            <p className="leading-relaxed">同じことは、帰結の側からも述べられます。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (帰結の有限性)">
                <p><InlineMath math="T \models \sigma" /> ならば、ある有限部分集合 <InlineMath math="T_0 \subseteq T" /> について <InlineMath math="T_0 \models \sigma" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T \models \sigma" /> ならば、<InlineMath math="T \cup \{\neg\sigma\}" /> はモデルをもたない（Proposition 3.3-1）。コンパクト性定理の対偶により、ある有限部分集合がモデルをもたない。それは <InlineMath math="T_0 \cup \{\neg\sigma\}" />（<InlineMath math="T_0" /> は <InlineMath math="T" /> の有限部分集合）に含まれるので、<InlineMath math="T_0 \models \sigma" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現力の限界</h2>
            <p className="leading-relaxed">コンパクト性定理は、「どんな文の集合でも書けない性質」があることを示す道具になります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (任意に大きい有限モデル)">
                <p>理論 <InlineMath math="T" /> に、いくらでも大きい有限モデルがあるならば、<InlineMath math="T" /> は無限モデルをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T' = T \cup \{\lambda_n \mid n \geq 2\}" /> とする。<InlineMath math="T'" /> の有限部分集合は、ある <InlineMath math="N" /> について <InlineMath math="T \cup \{\lambda_2, \dots, \lambda_N\}" /> に含まれる。元が <InlineMath math="N" /> 個以上ある <InlineMath math="T" /> の有限モデルがこれを満たす。コンパクト性定理により <InlineMath math="T'" /> はモデルをもち、それは <InlineMath math="T" /> の無限モデルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 5.3-2 (「有限群」は公理化できない)">
                <p>有限群の全体を、モデルの全体とする理論は存在しない。そのような理論には、いくらでも大きい有限モデルがあるので、Theorem 5.3-2 により無限モデル、すなわち無限群もモデルになってしまう。</p>
            </ContentBox>
            <p className="leading-relaxed">同様の論法で、算術の公理系の意図しないモデルが作れます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (算術の超準モデル)">
                <p><InlineMath math="\mathrm{Th}(\mathbb{N})" /> を、構造 <InlineMath math="(\mathbb{N}, 0, S, +, \cdot)" /> で真になる文の全体とする。<InlineMath math="\mathrm{Th}(\mathbb{N})" /> には、<InlineMath math="(\mathbb{N}, 0, S, +, \cdot)" /> と同型でない可算モデルがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>新しい定数 <InlineMath math="c" /> を加え、<InlineMath math="T = \mathrm{Th}(\mathbb{N}) \cup \{c \neq \overline{n} \mid n \in \mathbb{N}\}" /> とする。有限部分集合に現れる <InlineMath math="\overline{n}" /> は有限個なので、<InlineMath math="c" /> をそれらより大きい自然数と解釈すれば、<InlineMath math="\mathbb{N}" /> がモデルになる。コンパクト性定理により <InlineMath math="T" /> はモデルをもち、モデル存在定理（Theorem 5.2-2）を <InlineMath math="T" /> に適用すれば可算モデル <InlineMath math="\mathcal{M}" /> がとれる。</p>
                <p><InlineMath math="h \colon \mathbb{N} \to M" /> が同型写像ならば、<InlineMath math="h(n) = \overline{n}^{\mathcal{M}}" /> である。しかし <InlineMath math="c^{\mathcal{M}}" /> はどの <InlineMath math="\overline{n}^{\mathcal{M}}" /> とも異なるので、<InlineMath math="h" /> は全射でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">このようなモデルを<b>超準モデル（nonstandard model、非標準モデル）</b>と呼びます。超準モデルは、自然数で真な文をすべて満たしながら、「無限に大きい数」を含みます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-4 (グラフの彩色)">
                <p>グラフ <InlineMath math="G" />（頂点は任意個）のすべての有限部分グラフが <InlineMath math="k" /> 色で彩色できるならば、<InlineMath math="G" /> も <InlineMath math="k" /> 色で彩色できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各頂点 <InlineMath math="v" /> に定数 <InlineMath math="c_v" />、各色に1項述語 <InlineMath math="P_1, \dots, P_k" />、辺の関係に2項述語 <InlineMath math="E" /> を用意する。理論 <InlineMath math="T" /> を次の文の全体とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>どの元も、<InlineMath math="P_1, \dots, P_k" /> のちょうど一つを満たす。</li>
                    <li><InlineMath math="E(x, y)" /> ならば、<InlineMath math="x" /> と <InlineMath math="y" /> は同じ色をもたない（各色 <InlineMath math="i" /> について <InlineMath math="\neg(P_i(x) \land P_i(y))" /> の全称閉包）。</li>
                    <li><InlineMath math="G" /> の辺 <InlineMath math="\{u, v\}" /> ごとに <InlineMath math="E(c_u, c_v)" /></li>
                </ul>
                <p>有限部分集合に現れる頂点は有限個なので、その有限部分グラフの彩色がモデルを与える。コンパクト性定理により <InlineMath math="T" /> のモデル <InlineMath math="\mathcal{M}" /> がある。頂点 <InlineMath math="v" /> を、<InlineMath math="P_i(c_v)" /> が真となる色 <InlineMath math="i" /> で塗れば、<InlineMath math="G" /> の彩色になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">例を通して、内容を確認しましょう。</p>

            <ContentBox type="example" title="Example 5.3-3 (平面グラフ)">
                <p>四色定理は有限の平面グラフについて証明された。すべての有限部分グラフが平面的な無限グラフは、Theorem 5.3-4 により4色で彩色できる。</p>
            </ContentBox>
            <p className="leading-relaxed">コンパクト性は、有限の場合の結果を無限の場合へ移す、強力な原理です。</p>

            <ContentBox type="remark" title="名前の由来は位相空間のコンパクト性">
                <p>「有限部分がすべて条件を満たせば全体も満たせる」という形は、位相空間の有限交叉性による特徴づけと同じです。実際、命題論理のコンパクト性は、付値の空間 <InlineMath math="\{\mathrm{T}, \mathrm{F}\}^{\mathbb{N}}" /> がチコノフの定理によりコンパクトであること（3-13 位相幾何学の前提となる一般位相の内容）から直接従います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限部分がすべてモデルをもてば、理論全体がモデルをもつ。</li>
                    <li>論理的帰結は、有限個の仮定から従う。</li>
                    <li>いくらでも大きい有限モデルをもつ理論は、無限モデルをもつ。</li>
                    <li>自然数と同じ文を満たすが同型でない超準モデルが存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
