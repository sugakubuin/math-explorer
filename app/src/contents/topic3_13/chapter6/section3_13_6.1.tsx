import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function SectionDefinitionOfCoveringMap() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                円周の基本群を求めるとき、直線 <InlineMath math="\mathbb{R}" /> を円周 <InlineMath math="S^1" /> に巻き付ける指数写像 <InlineMath math="t \mapsto e^{2\pi i t}" /> が決定的な役割を果たしました（Lemma 3.1-1）。この巻き付ける写像の性質を、一般の空間に対して抽出したものが、被覆写像です。この節では、被覆写像を定義し、局所同相であること、ファイバーの濃度が一定であることを示します。第 6 章と第 7 章で、被覆空間と基本群の関係を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆写像の定義と例</h2>

            <p className="leading-relaxed">
                局所的に見ると、底空間の小さな開集合の上に、同じ形のコピーがいくつか離れて重なっているように見える写像を、被覆写像といいます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (被覆写像)">
                <p>位相空間 <InlineMath math="E, X" /> と、全射な連続写像 <InlineMath math="p : E \to X" /> について、<InlineMath math="X" /> の各点 <InlineMath math="x" /> が、次の条件を満たす開近傍 <InlineMath math="U" /> をもつとき、<InlineMath math="p" /> を<b>被覆写像（covering map）</b>という。</p>
                <BlockMath math="p^{-1}(U) = \bigsqcup_{\alpha \in A} V_\alpha, \qquad p|_{V_\alpha} : V_\alpha \to U \ \text{は同相写像}" />
                <p>ここで <InlineMath math="V_\alpha" /> は互いに素な <InlineMath math="E" /> の開集合である。このような <InlineMath math="U" /> を<b>均等に被覆される開集合</b>、各 <InlineMath math="V_\alpha" /> を <InlineMath math="U" /> 上の<b>葉（sheet）</b>という。<InlineMath math="E" /> を<b>被覆空間（covering space）</b>、<InlineMath math="X" /> を<b>底空間（base space）</b>、<InlineMath math="p^{-1}(x)" /> を <InlineMath math="x" /> 上の<b>ファイバー（fiber）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-1 (<InlineMath math="p : \mathbb{R} \to S^1" /> は被覆写像)</span>}>
                <p><InlineMath math="p(t) = e^{2\pi i t}" /> は全射連続である。<InlineMath math="w = e^{2\pi i \theta} \in S^1" /> に対し、<InlineMath math="U = S^1 \setminus \{-w\}" /> は開近傍で、</p>
                <BlockMath math="p^{-1}(U) = \bigsqcup_{n \in \mathbb{Z}} \Bigl( \theta + n - \frac{1}{2},\ \theta + n + \frac{1}{2} \Bigr)" />
                <p>である。各開区間 <InlineMath math="V_n" /> への制限 <InlineMath math="p|_{V_n} : V_n \to U" /> は、連続な全単射で、逆写像は <InlineMath math="z \mapsto \theta + n + \dfrac{1}{2\pi}\operatorname{Arg}(z/w)" />（<InlineMath math="\operatorname{Arg}" /> は <InlineMath math="(-\pi, \pi)" /> に値をとる偏角の主値）で連続である。したがって、<InlineMath math="p" /> は被覆写像で、各ファイバーは <InlineMath math="\mathbb{Z}" /> と同じ濃度をもつ。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-2 (<InlineMath math="n" /> 重被覆と自明な被覆)</span>}>
                <p><InlineMath math="n \geqq 1" /> に対し、<InlineMath math="p_n : S^1 \to S^1" />、<InlineMath math="p_n(z) = z^n" /> は被覆写像である。<InlineMath math="w \in S^1" /> に対し、<InlineMath math="U = S^1 \setminus \{-w\}" /> とすると、<InlineMath math="p_n^{-1}(U)" /> は、<InlineMath math="z^n = w" /> の <InlineMath math="n" /> 個の解を中心とする <InlineMath math="n" /> 個の開弧の非交和で、各開弧が <InlineMath math="U" /> に同相に写される。各ファイバーはちょうど <InlineMath math="n" /> 点からなる。また、位相空間 <InlineMath math="X" /> と離散空間 <InlineMath math="D" /> に対し、射影 <InlineMath math="X \times D \to X" /> は被覆写像（<b>自明な被覆</b>）で、<InlineMath math="p_1 = \mathrm{id}_{S^1}" /> はその特別な場合である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆写像の基本的な性質</h2>

            <p className="leading-relaxed">
                被覆写像は、局所的には同相写像です。さらに、開写像でもあります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (被覆写像は局所同相)">
                <p>被覆写像 <InlineMath math="p : E \to X" /> について、<InlineMath math="E" /> の各点 <InlineMath math="e" /> は、<InlineMath math="p|_V : V \to p(V)" /> が同相写像となる開近傍 <InlineMath math="V" /> をもち、<InlineMath math="p(V)" /> は <InlineMath math="X" /> の開集合である。特に、<InlineMath math="p" /> は開写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e \in E" /> とし、<InlineMath math="p(e)" /> の均等に被覆される開近傍を <InlineMath math="U" /> とする。<InlineMath math="e \in p^{-1}(U)" /> であるから、<InlineMath math="e" /> を含む葉 <InlineMath math="V" /> がある。<InlineMath math="V" /> は開集合で、<InlineMath math="p|_V : V \to U" /> は同相写像であるから、局所同相である。</p>
                <p className="mt-4"><InlineMath math="W \subset E" /> を開集合とし、<InlineMath math="e \in W" /> とする。上の <InlineMath math="V" /> について、<InlineMath math="W \cap V" /> は <InlineMath math="V" /> の開集合であるから、<InlineMath math="p(W \cap V)" /> は <InlineMath math="U" /> の開集合で、したがって <InlineMath math="X" /> の開集合である。<InlineMath math="p(e) \in p(W \cap V) \subset p(W)" /> であるから、<InlineMath math="p(W)" /> は <InlineMath math="p(e)" /> の近傍を含む。<InlineMath math="e" /> は <InlineMath math="W" /> の任意の点であるから、<InlineMath math="p(W)" /> は開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (局所同相だが被覆でない写像)">
                <p><InlineMath math="p : (0, 2) \to S^1" />、<InlineMath math="p(t) = e^{2\pi i t}" /> は、局所同相で、全射連続な写像である。しかし、<InlineMath math="1 \in S^1" /> のファイバーは 1 点 <InlineMath math="\{1\}" /> で、他の点のファイバーは 2 点である。次の Proposition 6.1-2 により、<InlineMath math="p" /> は被覆写像でない。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<><InlineMath math="p:(0,2)\to S^1" /> のファイバー。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">
                被覆写像のファイバーの濃度は、底空間が連結ならば一定です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (ファイバーの濃度)">
                <p><InlineMath math="p : E \to X" /> を被覆写像とすると、<InlineMath math="x \mapsto |p^{-1}(x)|" /> は、<InlineMath math="X" /> 上で局所定数である。特に <InlineMath math="X" /> が連結ならば、すべてのファイバーは同じ濃度をもつ。この濃度を、被覆の<b>葉の数</b>（<InlineMath math="n" /> 重被覆のときは <InlineMath math="n" />）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> を均等に被覆される開集合とし、<InlineMath math="\displaystyle p^{-1}(U) = \bigsqcup_{\alpha \in A} V_\alpha" /> とする。各 <InlineMath math="x \in U" /> について、<InlineMath math="p|_{V_\alpha}" /> が全単射であるから、<InlineMath math="V_\alpha" /> は <InlineMath math="p^{-1}(x)" /> にちょうど 1 点を含み、<InlineMath math="p^{-1}(x)" /> は <InlineMath math="A" /> と同じ濃度をもつ。したがって、濃度は <InlineMath math="U" /> 上で定数である。</p>
                <p className="mt-4"><InlineMath math="X" /> が連結で、濃度 <InlineMath math="\kappa" /> をもつ点の集合 <InlineMath math="X_\kappa = \{x : |p^{-1}(x)| = \kappa\}" /> を考えると、上の議論により、各 <InlineMath math="X_\kappa" /> は開集合で、互いに素で、<InlineMath math="X" /> を覆う。連結性により、空でない <InlineMath math="X_\kappa" /> はただ 1 つで、<InlineMath math="X = X_\kappa" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-4 (<InlineMath math="S^n \to \mathbb{R}P^n" /> は 2 重被覆)</span>}>
                <p>商写像 <InlineMath math="p : S^n \to \mathbb{R}P^n" /> は、全射連続である。<InlineMath math="W \subset S^n" /> が開集合のとき、<InlineMath math="p^{-1}(p(W)) = W \cup (-W)" /> も開集合であるから、<InlineMath math="p(W)" /> は開集合で、<InlineMath math="p" /> は開写像である。<InlineMath math="1 \leqq i \leqq n + 1" /> に対し、<InlineMath math="U_i = p(\{x_i \ne 0\})" /> は開集合で、</p>
                <BlockMath math="p^{-1}(U_i) = \{x_i > 0\} \sqcup \{x_i < 0\}" />
                <p>である。各 <InlineMath math="\{x_i > 0\}" /> への制限は、連続な開写像で、<InlineMath math="x \sim -x" /> の同一視で、<InlineMath math="U_i" /> への全単射を与えるから、同相写像である（<InlineMath math="\{x_i < 0\}" /> も同様）。<InlineMath math="U_1, \ldots, U_{n+1}" /> は <InlineMath math="\mathbb{R}P^n" /> を覆うから、<InlineMath math="p" /> は被覆写像で、各ファイバーは 2 点からなる（2 重被覆）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="被覆写像と位相不変量">
                <p>被覆写像は、局所的には同相ですが、大域的には同相でありません。例えば、<InlineMath math="\mathbb{R}" /> と <InlineMath math="S^1" /> はコンパクト性が異なります。この差を測るのが基本群です。次の節では、道とホモトピーが被覆空間へ一意的に持ち上がることを示し、<InlineMath math="p" /> が基本群の単射準同型を導くことを証明します。被覆空間がもつ構造を基本群に翻訳すると、被覆空間の分類が、基本群の部分群の分類に置き換わります（§7.3）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「被覆写像の定義」を学びました。大切な点を次に整理します。続く §6.2 では「持ち上げ性質」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>被覆写像は、均等に被覆される開集合をもつ全射連続写像である（Definition 6.1-1）。<InlineMath math="\mathbb{R} \to S^1" />、<InlineMath math="z \mapsto z^n" />、<InlineMath math="S^n \to \mathbb{R}P^n" /> は被覆写像である。</li>
                    <li>被覆写像は局所同相で、開写像である（Proposition 6.1-1）。</li>
                    <li>底空間が連結ならば、ファイバーの濃度（葉の数）は一定である（Proposition 6.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
