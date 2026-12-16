import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TopologyExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                位相の公理（Definition 1.1-1）は非常に抽象的ですが、それゆえに多様な「開集合のルール」を許容します。
                このセクションでは、数学の各分野で登場する代表的な位相の例を見ていき、位相という構造が持つ柔軟性を実感しましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代表的な位相の例</h2>

            <p>
                最も極端な 2 つの位相から始めます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (離散位相)">
                <p>集合 <InlineMath math="X" /> のすべての部分集合を開集合とする位相、すなわち <InlineMath math="\mathcal{P}(X)" /> を <b>離散位相（discrete topology）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (離散位相の確認)">
                <p><InlineMath math="X = \{1, 2, 3\}" /> とする。<InlineMath math="\mathcal{P}(X)" /> は、任意の部分集合の和集合・共通部分がふたたび <InlineMath math="X" /> の部分集合であるから、位相の公理を満たす。すべての1点集合 <InlineMath math="\{x\}" /> が開集合であり、各点が互いに孤立している。</p>
                <p className="mt-2">たとえば <InlineMath math="\{1, 3\}" /> は開集合であり、同時に閉集合でもある（補集合 <InlineMath math="\{2\}" /> が開集合であるため）。離散位相では、すべての部分集合が開かつ閉である。</p>
            </ContentBox>


            <p>
                次に、離散位相とは正反対に、開集合をできるだけ少なくした位相を定義します。
            </p>
            <ContentBox type="definition" title="Definition 1.2-2 (密着位相)">
                <p><InlineMath math="\emptyset" /> と <InlineMath math="X" /> のみを開集合とする位相 <InlineMath math="\{\emptyset, X\}" /> を <b>密着位相（indiscrete topology、自明な位相・trivial topology）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (密着位相の確認)">
                <p><InlineMath math="X = \{a, b\}" /> 上で <InlineMath math="\{\emptyset, X\}" /> が位相の公理を満たすことは、<InlineMath math="\emptyset \cap X = \emptyset" />、<InlineMath math="\emptyset \cup X = X" /> などの計算から確かめられる。</p>
                <p className="mt-2">この位相では <InlineMath math="\{a\}" /> は開集合でないので、2点 <InlineMath math="a, b" /> を開集合で区別することができない。実数 <InlineMath math="\mathbb{R}" /> に密着位相を入れると、どの点列もどの点にも収束してしまう（各点の近傍は <InlineMath math="\mathbb{R}" /> だけであるため）。</p>
            </ContentBox>

            <p className="mt-6">
                次に、私たちが微積分などで暗黙のうちに扱っている最も重要な位相です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-3 (通常の位相)">
                <p>実数直線 <InlineMath math="\mathbb{R}" /> の部分集合 <InlineMath math="U" /> が開集合であるとは、<InlineMath math="U" /> が開区間 <InlineMath math="(a, b)" /> の（任意個の）和集合として表せることをいう。この開集合全体を <b>通常の位相（usual topology、ユークリッド位相・Euclidean topology、標準位相）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (通常の位相での開集合の判定)">
                <p><InlineMath math="(0, 1) \cup (2, 3)" /> は開区間の和集合であるから開集合である。</p>
                <p className="mt-2"><InlineMath math="[0, 1)" /> は開集合でない。<InlineMath math="0 \in [0, 1)" /> であるが、<InlineMath math="0" /> を含み <InlineMath math="[0, 1)" /> に含まれる開区間は存在しないので、<InlineMath math="[0, 1)" /> は開区間の和集合として表せない。同様に、<InlineMath math="\mathbb{Q}" /> も開集合でない。有理数 <InlineMath math="q" /> を含む開区間は必ず無理数を含むからである。</p>
            </ContentBox>


            <p>
                ユークリッド空間の距離から、通常の位相を定めます。この集合族が実際に位相になることは、次の命題で確かめます。
            </p>
            <ContentBox type="proposition" title="Proposition 1.2-1 (通常の位相は位相である)">
                <p><InlineMath math="\mathbb{R}" /> の開区間の和集合全体の族は、位相の公理を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>空集合は空個の開区間の和集合、<InlineMath math="\mathbb{R}" /> は <InlineMath math="\displaystyle \bigcup_{n \in \mathbb{N}} (-n, n)" /> であるから、ともに開集合である。任意個の開集合の和集合は、開区間の和集合の和集合であるから、ふたたび開区間の和集合である。</p>
                <p className="mt-2">有限交叉については、2つの開集合 <InlineMath math="\displaystyle U = \bigcup_i I_i" />、<InlineMath math="\displaystyle V = \bigcup_j J_j" /> に対し、次が成り立つ。</p>
                <BlockMath math="U \cap V = \bigcup_{i, j} (I_i \cap J_j)" />
                <p className="mt-2">開区間 <InlineMath math="I_i, J_j" /> の共通部分は、空集合または開区間であるから、<InlineMath math="U \cap V" /> は開区間の和集合である。帰納法により、有限個の開集合の共通部分も開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>



            <p className="mt-6">
                最後に、代数幾何学などで重要な役割を果たす少し特殊な位相を紹介します。
            </p>


            <p>
                位相は、集合の「小ささ」を使っても作れます。補集合が小さい集合を開集合とする位相を考えます。
            </p>
            <ContentBox type="definition" title="Definition 1.2-4 (有限補位相・可算補位相)">
                <p>集合 <InlineMath math="X" /> に対し、補集合が有限集合であるような部分集合と空集合を開集合とする族を <b>有限補位相（cofinite topology、余有限位相）</b> という。補集合が可算集合であるような部分集合と空集合を開集合とする族を <b>可算補位相（cocountable topology）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (有限補位相での開集合と閉集合)">
                <p><InlineMath math="X = \mathbb{N}" /> に有限補位相を入れる。<InlineMath math="\{n \in \mathbb{N} \mid n \geq 5\}" /> は補集合 <InlineMath math="\{0, 1, 2, 3, 4\}" /> が有限であるから開集合である。偶数全体は補集合（奇数全体）が無限であるから開集合でない。</p>
                <p className="mt-2">閉集合は、<InlineMath math="X" /> 自身と有限部分集合である。したがって、有限集合 <InlineMath math="\{0, 1\}" /> は閉集合、偶数全体は閉集合でない。また、<InlineMath math="X" /> が有限集合ならば、すべての部分集合の補集合が有限であるから、有限補位相は離散位相に一致する。</p>
            </ContentBox>


            <p>
                この集合族が位相の公理をみたすかどうかは、有限集合と可算集合の性質から確かめられます。
            </p>
            <ContentBox type="proposition" title="Proposition 1.2-2 (有限補位相は位相である)">
                <p>任意の集合 <InlineMath math="X" /> に対し、有限補位相は <InlineMath math="X" /> 上の位相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\emptyset" /> は定義により開集合であり、<InlineMath math="X" /> の補集合は空集合で有限であるから、<InlineMath math="X" /> も開集合である。</p>
                <p className="mt-2"><InlineMath math="U_1, \dots, U_n" /> を空でない開集合とすると、ド・モルガンの法則（2-4 素朴集合論 §1.2）により、次が成り立つ。</p>
                <BlockMath math="X \setminus \bigcap_{i=1}^n U_i = \bigcup_{i=1}^n (X \setminus U_i)" />
                <p className="mt-2">右辺は有限集合の有限個の和集合であるから有限である。<InlineMath math="U_i" /> の中に空集合が含まれる場合、共通部分は空集合で開集合である。</p>
                <p className="mt-2">空でない開集合の族 <InlineMath math="\{U_\alpha\}" /> について、次が成り立つ。</p>
                <BlockMath math="X \setminus \bigcup_\alpha U_\alpha = \bigcap_\alpha (X \setminus U_\alpha)" />
                <p className="mt-2">右辺は有限集合 <InlineMath math="X \setminus U_{\alpha_0}" /> の部分集合であるから有限であり、<InlineMath math="\bigcup U_\alpha" /> は開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>



            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相の比較</h2>

            <p>
                離散位相と密着位相は、あらゆる位相と比較可能な極端なケースです。
            </p>

            <ContentBox type="remark" title="最強の位相と最弱の位相">
                <p>
                    集合 <InlineMath math="X" /> 上の任意の位相 <InlineMath math="\mathcal{O}" /> に対して、常に次の関係が成り立ちます。
                </p>
                <BlockMath math="\mathcal{O}_{indiscrete} \subset \mathcal{O} \subset \mathcal{O}_{discrete}" />
                <p className="mt-4">
                    つまり、<strong>密着位相は最も粗い（弱い）位相</strong>であり、<strong>離散位相は最も細かい（強い）位相</strong>です。
                    数学の多くの問題は、この極端な 2 つの間のどこかに「適切な」位相を設定することで記述されます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「位相の具体例」を学びました。大切な点を次に整理します。続く §1.3 では「開基の定義と開基の条件」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>離散位相</strong>：すべての部分集合が開集合（最も強い）。</li>
                    <li><strong>密着位相</strong>：<InlineMath math="\emptyset" /> と <InlineMath math="X" /> のみが開集合（最も弱い）。</li>
                    <li><strong>通常の位相</strong>：開区間（開球）の和集合として定義される。</li>
                    <li><strong>有限補位相</strong>：補集合が有限な集合を開集合とする。</li>
                    <li>任意の位相は、密着位相より強く、離散位相より弱い。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
