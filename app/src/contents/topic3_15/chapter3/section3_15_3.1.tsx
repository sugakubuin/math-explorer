import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function StructuresForFirstOrderLogic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">Chapter 2 で定義した記号列には、まだ意味がありません。本章では、記号に意味を与える「構造」を定め、論理式の真偽を定義します。本節では構造と、その中での項の値を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構造の定義</h2>
            <p className="leading-relaxed">記号を解釈するには、まず変数が動く範囲を決め、次に各記号が何を表すかを指定します。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (構造)">
                <p>言語 <InlineMath math="\mathcal{L}" /> の<b>構造（structure、<InlineMath math="\mathcal{L}" />-構造、モデル model）</b> <InlineMath math="\mathcal{M}" /> とは、空でない集合 <InlineMath math="M" /> と、次の解釈の指定の組である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>各定数記号 <InlineMath math="c" /> に対する元 <InlineMath math="c^{\mathcal{M}} \in M" /></li>
                    <li>各 <InlineMath math="n" /> 項関数記号 <InlineMath math="f" /> に対する写像 <InlineMath math="f^{\mathcal{M}} \colon M^n \to M" /></li>
                    <li>各 <InlineMath math="n" /> 項述語記号 <InlineMath math="R" /> に対する関係 <InlineMath math="R^{\mathcal{M}} \subseteq M^n" /></li>
                </ul>
                <p><InlineMath math="M" /> を <InlineMath math="\mathcal{M}" /> の<b>対象領域（domain、universe、台集合）</b>という。<InlineMath math="M" /> の濃度を <InlineMath math="\mathcal{M}" /> の濃度という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (順序の言語の構造)">
                <p>言語 <InlineMath math="\{<\}" /> の構造は、空でない集合とその上の2項関係の組である。<InlineMath math="(\mathbb{N}, <)" />、<InlineMath math="(\mathbb{Q}, <)" /> は通常の大小関係を解釈とする構造である。一方、<InlineMath math="M = \{a, b\}" /> で <InlineMath math="<^{\mathcal{M}} = \{(a, a)\}" /> とするものも構造である。構造であるためには、<InlineMath math="<" /> が順序の性質をもつ必要はない。</p>
            </ContentBox>
            <p className="leading-relaxed">同じ言語に対して、まったく異なる構造がいくつも考えられます。理論の公理を満たすかどうかは、構造ごとに調べることになります。</p>

            <ContentBox type="example" title="Example 3.1-2 (群の言語の構造)">
                <p><InlineMath math="(\mathbb{Z}, 0, +, -)" /> は、<InlineMath math="e" /> を <InlineMath math="0" />、<InlineMath math="\cdot" /> を加法、<InlineMath math="{}^{-1}" /> を符号の反転と解釈する構造である。また、<InlineMath math="(\mathbb{R} \setminus \{0\}, 1, \times, x \mapsto 1/x)" /> も同じ言語の構造である。記号 <InlineMath math="\cdot" /> が何を表すかは、構造が決める。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">項の値</h2>
            <p className="leading-relaxed">論理式には変数が現れるので、変数が指す対象も指定する必要があります。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (割り当てと項の値)">
                <p>写像 <InlineMath math="s \colon \{v_0, v_1, \dots\} \to M" /> を<b>変数への割り当て（variable assignment）</b>という。項 <InlineMath math="t" /> の<b>値</b> <InlineMath math="t^{\mathcal{M}}[s] \in M" /> を、次の再帰で定める。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>変数 <InlineMath math="x" /> に対し、<InlineMath math="x^{\mathcal{M}}[s] = s(x)" /></li>
                    <li>定数記号 <InlineMath math="c" /> に対し、<InlineMath math="c^{\mathcal{M}}[s] = c^{\mathcal{M}}" /></li>
                    <li><InlineMath math="f(t_1, \dots, t_n)" /> に対し、次の式で定める。</li>
                </ul>
                <BlockMath math="\begin{aligned} &f(t_1, \dots, t_n)^{\mathcal{M}}[s] \\ &\quad = f^{\mathcal{M}}(t_1^{\mathcal{M}}[s], \dots, t_n^{\mathcal{M}}[s]) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (項の値の計算)">
                <p><InlineMath math="\mathcal{M} = (\mathbb{N}, 0, S, +, \times)" />、<InlineMath math="s(x) = 3" />、<InlineMath math="s(y) = 2" /> とする。項 <InlineMath math="S(x) \cdot (y + S(0))" /> の値は <InlineMath math="4 \times (2 + 1) = 12" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">Proposition 2.1-1 の一意可読性により、この再帰的定義は矛盾なく定まります。項の値は、その項に現れる変数への割り当てだけで決まります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (項の値の一致)">
                <p>割り当て <InlineMath math="s, s'" /> が項 <InlineMath math="t" /> のすべての変数で一致するならば、次が成り立つ。</p>
                <BlockMath math="t^{\mathcal{M}}[s] = t^{\mathcal{M}}[s']" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>項の帰納法による。<InlineMath math="t" /> が変数の場合は仮定そのもの、定数記号の場合は値が割り当てによらない。<InlineMath math="t = f(t_1, \dots, t_n)" /> の場合、各 <InlineMath math="t_i" /> の変数は <InlineMath math="t" /> の変数なので、帰納法の仮定から <InlineMath math="t_i" /> の値が一致する。したがって <InlineMath math="t" /> の値も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">閉項には変数がないので、値は割り当てによらず定まります。これを単に <InlineMath math="t^{\mathcal{M}}" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構造の同型</h2>
            <p className="leading-relaxed">元の名前が違うだけで、同じ形をした構造は同一視したいところです。</p>

            <ContentBox type="definition" title="Definition 3.1-3 (同型)">
                <p><InlineMath math="\mathcal{L}" />-構造 <InlineMath math="\mathcal{M}, \mathcal{N}" /> の間の全単射 <InlineMath math="h \colon M \to N" /> が、次の条件を満たすとき<b>同型写像（isomorphism）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="h(c^{\mathcal{M}}) = c^{\mathcal{N}}" /></li>
                    <li><InlineMath math="h(f^{\mathcal{M}}(a_1, \dots, a_n)) = f^{\mathcal{N}}(h(a_1), \dots, h(a_n))" /></li>
                    <li><InlineMath math="(a_1, \dots, a_n) \in R^{\mathcal{M}}" /> と <InlineMath math="(h(a_1), \dots, h(a_n)) \in R^{\mathcal{N}}" /> が同値</li>
                </ul>
                <p>同型写像が存在するとき、<InlineMath math="\mathcal{M}" /> と <InlineMath math="\mathcal{N}" /> は<b>同型（isomorphic）</b>であるといい、<InlineMath math="\mathcal{M} \cong \mathcal{N}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-4 (指数関数による同型)">
                <p>指数関数 <InlineMath math="h(x) = e^x" /> は、<InlineMath math="(\mathbb{R}, 0, +)" /> から <InlineMath math="(\mathbb{R}_{>0}, 1, \times)" /> への同型写像である。<InlineMath math="h(0) = 1" /> と <InlineMath math="h(a + b) = h(a) h(b)" /> が成り立つからである。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<><InlineMath math="h(x)=e^x" /> のグラフ。<InlineMath math="h(1+1)=h(1)h(1)" /> の場合を示した。</>}>
                <Fig3_1_1 />
            </Figure>
            <p className="leading-relaxed">同型写像は、項の値を保ちます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (同型と項の値)">
                <p><InlineMath math="h \colon \mathcal{M} \to \mathcal{N}" /> が同型写像ならば、任意の項 <InlineMath math="t" /> と割り当て <InlineMath math="s" /> に対して次が成り立つ。</p>
                <BlockMath math="h(t^{\mathcal{M}}[s]) = t^{\mathcal{N}}[h \circ s]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>項の帰納法による。変数の場合、両辺は <InlineMath math="h(s(x))" /> である。定数記号の場合、<InlineMath math="h(c^{\mathcal{M}}) = c^{\mathcal{N}}" /> である。<InlineMath math="t = f(t_1, \dots, t_n)" /> の場合、同型写像が <InlineMath math="f" /> の解釈を保つことと、各 <InlineMath math="t_i" /> に対する帰納法の仮定を順に使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">論理式の真偽も同型で保たれることは、次節で真偽を定義してから示します。</p>

            <ContentBox type="remark" title="対象領域が空でないことの理由">
                <p>構造の対象領域は空でないと約束します。空の領域を許すと、<InlineMath math="\forall x\, \varphi" /> から <InlineMath math="\exists x\, \varphi" /> を導くという普通の推論が成り立たなくなるからです。数学では、群のように単位元の存在を要求する構造は自動的に空でありません。空の領域を認める論理は、自由論理と呼ばれる別の体系で扱われます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>構造は、対象領域と、各記号の解釈の指定からなる。</li>
                    <li>変数への割り当てを定めると、項の値が再帰的に定まる。</li>
                    <li>項の値は、現れる変数への割り当てだけで決まる。</li>
                    <li>同型写像は、記号の解釈と項の値を保つ全単射である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
