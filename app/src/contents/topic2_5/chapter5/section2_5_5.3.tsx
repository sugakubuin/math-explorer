import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuotientTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「空間の一部を糊付けしてくっつける」という直感的な操作を、位相空間の枠組みで厳密に定式化したものが<strong>商空間</strong>です。
                線分の両端をくっつけて円にしたり、正方形の向かい合う辺を貼り合わせてトーラス（ドーナツの表面）を作ったりする操作は、すべてこの理論で説明されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商位相の定義</h2>

            <p>
                同値関係による「同一視」から自然に誘導される位相です。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (商位相と商空間)">
                <p>位相空間 <InlineMath math="X" /> とその上の同値関係 <InlineMath math="\sim" /> について、商集合 <InlineMath math="X/\sim" /> と自然な射影 <InlineMath math="\pi: X \to X/\sim" />（<InlineMath math="\pi(x) = [x]" />）を考える。<InlineMath math="\pi" /> による終位相（Definition 3.4-2）、すなわち <InlineMath math="\pi" /> を連続にする <InlineMath math="X/\sim" /> 上の最も細かい位相を <b>商位相（quotient topology）</b> という。その開集合は次で与えられる。</p>
                <BlockMath math="\mathcal{O}_{X/\sim} = \{ V \subset X/\sim \mid \pi^{-1}(V) \in \mathcal{O}_X \}" />
                <p className="mt-2">組 <InlineMath math="(X/\sim, \mathcal{O}_{X/\sim})" /> を <b>商空間（quotient space）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (最もシンプルな商空間)">
                <p>
                    離散空間 <InlineMath math="X = \{a, b\}" /> において、<InlineMath math="a \sim b" /> という同値関係を入れる。
                    このとき商集合は1点集合 <InlineMath math="X/\sim = \{ [a] \}" /> となる。
                    商位相の定義より、<InlineMath math="\{[a]\}" /> が開集合であるためには、その逆像 <InlineMath math="\pi^{-1}(\{[a]\}) = \{a, b\} = X" /> が <InlineMath math="X" /> の開集合である必要がある。
                    これは常に成り立つため、商空間は（当然ながら）1点集合の唯一の位相を持つ。
                </p>
            </ContentBox>


            <p>
                商写像を考えるとき、逆像が持つ意味を整理します。
            </p>
            <ContentBox type="remark" title="逆像による「安全性」の判定">
                <p>
                    商空間で集合 <InlineMath math="V" /> が「開いている」とみなすための条件は、
                    「糊付けされる前の世界（<InlineMath math="X" />）」に戻したときにも開集合であること、という極めてシンプルなものです。
                    これにより、<InlineMath math="X" /> における連続的なつながりを保ったまま「貼り合わせ」が可能になります。
                </p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">商写像</h2>

            <p>
                同値関係から作られる射影に限らず、「終位相をもつ全射」を一般に商写像と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 5.3-2 (商写像)">
                <p>位相空間の間の全射 <InlineMath math="p: X \to Y" /> が <b>商写像（quotient map）</b> であるとは、<InlineMath math="V \subset Y" /> が開集合であることと、<InlineMath math="p^{-1}(V)" /> が <InlineMath math="X" /> の開集合であることが同値であることをいう。すなわち、<InlineMath math="Y" /> の位相が <InlineMath math="p" /> による終位相であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (商写像の例と反例)">
                <p>自然な射影 <InlineMath math="\pi: X \to X/\sim" /> は、定義により商写像である。一方、連続な全射が商写像であるとは限らない。恒等写像 <InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}_d) \to (\mathbb{R}, \mathcal{O})" />（離散位相から通常の位相へ）は連続な全射であるが、<InlineMath math="V = \{0\}" /> について <InlineMath math="\mathrm{id}^{-1}(V) = \{0\}" /> は離散位相で開集合であるのに <InlineMath math="V" /> は通常の位相で開集合でないから、商写像でない。</p>
            </ContentBox>

            <p>
                連続な全射が商写像になるための、実用上便利な十分条件を示します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (開写像・閉写像となる連続全射は商写像)">
                <p>位相空間の間の連続な全射 <InlineMath math="p: X \to Y" /> が開写像または閉写像であるならば、<InlineMath math="p" /> は商写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V \subset Y" /> について、<InlineMath math="V" /> が開集合ならば <InlineMath math="p^{-1}(V)" /> は <InlineMath math="p" /> の連続性より開集合である。逆に <InlineMath math="p^{-1}(V)" /> が開集合であるとする。<InlineMath math="p" /> が開写像ならば、<InlineMath math="p" /> は全射であるから <InlineMath math="V = p(p^{-1}(V))" /> は開集合である。<InlineMath math="p" /> が閉写像ならば、<InlineMath math="p^{-1}(Y \setminus V) = X \setminus p^{-1}(V)" /> は閉集合であり、<InlineMath math="p" /> は全射であるから <InlineMath math="Y \setminus V = p(p^{-1}(Y \setminus V))" /> は閉集合である。よって <InlineMath math="V" /> は開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                射影が商写像になる例を、具体的に見てみましょう。
            </p>
            <ContentBox type="example" title="Example 5.3-3 (射影による商写像)">
                <p><InlineMath math="p_X: \mathbb{R}^2 \to \mathbb{R}" /> は連続な全射であり、開写像である（Proposition 5.2-2）。したがって Proposition 5.3-1 より、<InlineMath math="p_X" /> は商写像である。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商写像の普遍性</h2>

            <p>
                商空間からの写像が連続であるかどうかは、糊付け前の空間からの写像を見るだけで決定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (商写像の普遍性)">
                <p>
                    <InlineMath math="p: X \to Y" /> を商写像とする。
                    写像 <InlineMath math="f: Y \to Z" /> が連続であるための必要十分条件は、
                    合成写像 <InlineMath math="f \circ p: X \to Z" /> が連続であることである。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    (<InlineMath math="\Longrightarrow" />) 連続写像の合成は連続であるため、明らかである。
                </p>
                <p className="mt-2">
                    (<InlineMath math="\Longleftarrow" />) <InlineMath math="f \circ p" /> が連続であるとする。
                    <InlineMath math="Z" /> の任意の開集合 <InlineMath math="W" /> に対し、
                    <InlineMath math="(f \circ p)^{-1}(W) = p^{-1}(f^{-1}(W))" /> は <InlineMath math="X" /> の開集合である。
                    商位相の定義より、これは <InlineMath math="f^{-1}(W)" /> が <InlineMath math="Y" /> の開集合であることを意味する。
                    したがって <InlineMath math="f" /> は連続である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                商空間上の関数の連続性は、もとの空間上での連続性に帰着できます。
            </p>
            <ContentBox type="example" title="Example 5.3-4 (商空間上の関数の連続性)">
                <p><InlineMath math="X = [0, 1]" /> の両端点 <InlineMath math="0 \sim 1" /> を同一視した商空間 <InlineMath math="[0, 1]/\sim" /> 上の関数 <InlineMath math="h([t]) = \cos 2\pi t" /> を考える。<InlineMath math="\cos 0 = \cos 2\pi" /> であるから、<InlineMath math="h" /> は代表元のとり方によらず定まる。合成 <InlineMath math="h \circ \pi(t) = \cos 2\pi t" /> は連続であるから、Theorem 5.3-1 より <InlineMath math="h" /> は連続である。</p>
            </ContentBox>

            <p>
                商写像は、同値関係による貼り合わせの記述と、一般の全射の言葉を結びつけます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (商写像による同定)">
                <p><InlineMath math="p: X \to Y" /> を商写像とし、<InlineMath math="X" /> 上の同値関係 <InlineMath math="\sim" /> を「<InlineMath math="x \sim x'" /> <InlineMath math="\iff" /> <InlineMath math="p(x) = p(x')" />」で定める。このとき、<InlineMath math="[x] \mapsto p(x)" /> は商空間 <InlineMath math="X/\sim" /> から <InlineMath math="Y" /> への同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\bar{p}: X/\sim \to Y" />、<InlineMath math="\bar{p}([x]) = p(x)" /> とおく。<InlineMath math="\bar{p}" /> は代表元のとり方によらず定まり、<InlineMath math="p" /> が全射で <InlineMath math="\sim" /> の定義から単射であるから、全単射であり、<InlineMath math="\bar{p} \circ \pi = p" /> をみたす。<InlineMath math="\bar{p} \circ \pi = p" /> は連続であるから、Theorem 5.3-1 より <InlineMath math="\bar{p}" /> は連続である。</p>
                <p className="mt-2"><InlineMath math="\bar{p}" /> が開写像であることを示す。<InlineMath math="V" /> を <InlineMath math="X/\sim" /> の開集合とすると、<InlineMath math="\pi^{-1}(V)" /> は <InlineMath math="X" /> の開集合であり、<InlineMath math="p^{-1}(\bar{p}(V)) = \pi^{-1}(V)" /> が成り立つ。<InlineMath math="p" /> は商写像であるから <InlineMath math="\bar{p}(V)" /> は <InlineMath math="Y" /> の開集合である。よって <InlineMath math="\bar{p}" /> は連続な全単射かつ開写像であり、Proposition 4.1-2 より同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                同値関係で一部を一点に潰した空間を、具体的に調べます。
            </p>
            <ContentBox type="example" title="Example 5.3-5 (垂直線を潰した空間)">
                <p><InlineMath math="p_X: \mathbb{R}^2 \to \mathbb{R}" /> について、<InlineMath math="(x, y) \sim (x', y')" /> <InlineMath math="\iff" /> <InlineMath math="x = x'" /> である。<InlineMath math="p_X" /> は商写像であるから（Example 5.3-3）、Proposition 5.3-2 より、各垂直線を1点に潰した商空間 <InlineMath math="\mathbb{R}^2/\sim" /> は <InlineMath math="\mathbb{R}" /> と同相である。</p>
            </ContentBox>



            <p>
                商空間を調べるときに、どのような点に気をつけるべきかを整理します。
            </p>
            <ContentBox type="remark" title="商空間を調べるときの考え方">
                <p>商空間の開集合は、「貼り合わせる前の空間 <InlineMath math="X" /> に戻したときに開集合であるもの」として定まります。この判定法のおかげで、貼り合わせた空間の上の議論を、元の空間の上の議論に引き戻して扱えます（Theorem 5.3-1）。また、具体的な空間が商空間と同相であることを示すには、連続な全射が閉写像または開写像であることを確かめれば十分です（Proposition 5.3-1、Proposition 5.3-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「商位相と商空間」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「商空間の例」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>商位相</strong>は、同値類を一つの点とみなしたときに、射影が連続になる最も強い位相である。</li>
                    <li>糊付けされた空間の上での議論を、元の空間の上での議論に引き戻して考えることができる（普遍性）。</li>
                    <li>幾何学的な「貼り合わせ」を代数学的に記述する強力な道具である。</li>
                    <li>商写像とは終位相をもつ全射であり、連続な開写像・閉写像の全射は商写像である。</li>
                    <li>商写像 <InlineMath math="p: X \to Y" /> に対し、<InlineMath math="X/\sim" /> と <InlineMath math="Y" /> は同相である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
