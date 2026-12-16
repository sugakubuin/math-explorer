import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InitialFinalTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                位相空間を新しく作る際、「特定の写像を連続にしたい」という動機から位相を定めることがよくあります。
                必要最低限の開集合だけを入れる「始位相」と、許される限りの開集合を入れる「終位相」は、現代数学における空間構成の双対的な核となる概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">始位相</h2>

            <p>
                写像を「連続にするために最小限必要な位相」を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (始位相)">
                <p>集合 <InlineMath math="X" /> と、位相空間 <InlineMath math="(Y_\alpha, \mathcal{O}_\alpha)" /> への写像の族 <InlineMath math="\{f_\alpha: X \to Y_\alpha\}_{\alpha \in \Lambda}" /> が与えられたとする。<InlineMath math="X" /> 上の位相のうち、すべての <InlineMath math="f_\alpha" /> を連続にするものの中で最も粗い（最小の）ものを、この写像族による <b>始位相（initial topology）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (包含写像による始位相)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> と、包含写像 <InlineMath math="i: A \hookrightarrow X" /> を考える。<InlineMath math="A" /> 上の位相が <InlineMath math="i" /> を連続にするためには、任意の <InlineMath math="X" /> の開集合 <InlineMath math="U" /> について <InlineMath math="i^{-1}(U) = U \cap A" /> が開集合でなければならない。逆に、<InlineMath math="\{ U \cap A \mid U \in \mathcal{O}_X \}" /> は <InlineMath math="A" /> 上の位相であり（<InlineMath math="\emptyset = \emptyset \cap A" />、<InlineMath math="A = X \cap A" /> を含み、和集合と有限個の共通部分で閉じる）、<InlineMath math="i" /> を連続にする。したがって、<InlineMath math="i" /> による始位相は相対位相 <InlineMath math="\{ U \cap A \mid U \in \mathcal{O}_X \}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (射影による始位相)">
                <p>位相空間 <InlineMath math="X, Y" /> の直積集合 <InlineMath math="X \times Y" /> と射影 <InlineMath math="p_1: X \times Y \to X" />、<InlineMath math="p_2: X \times Y \to Y" /> を考える。開集合 <InlineMath math="U \subset X" />、<InlineMath math="V \subset Y" /> について <InlineMath math="p_1^{-1}(U) = U \times Y" />、<InlineMath math="p_2^{-1}(V) = X \times V" /> である。有限個の共通部分をとると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} (U \times Y) \cap (X \times V) &= U \times V, \\ (U \times Y) \cap (U' \times Y) &= (U \cap U') \times Y \end{aligned}" />
                <p className="mt-2">よって、準開基 <InlineMath math="\{ U \times Y, X \times V \}" /> の有限交叉は <InlineMath math="\{ U \times V \}" /> の形の集合（とそれらの有限交叉）であり、始位相は積位相（開基 <InlineMath math="\{ U \times V \}" /> から生成される位相）である。</p>
            </ContentBox>

            <p>
                始位相が存在し、準開基によって具体的に書けることを確認しておきましょう。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (始位相の存在)">
                <p>Definition 3.4-1 の設定で、<InlineMath math="\mathcal{S} = \{ f_\alpha^{-1}(U) \mid \alpha \in \Lambda,\ U \in \mathcal{O}_\alpha \}" /> とおく。<InlineMath math="\mathcal{S}" /> を準開基とする位相 <InlineMath math="\mathcal{O}_\mathcal{S}" />（<InlineMath math="\mathcal{S}" /> を含む最小の位相）は、<InlineMath math="\{f_\alpha\}" /> による始位相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="f_\alpha" /> と <InlineMath math="U \in \mathcal{O}_\alpha" /> について <InlineMath math="f_\alpha^{-1}(U) \in \mathcal{S} \subset \mathcal{O}_\mathcal{S}" /> であるから、<InlineMath math="\mathcal{O}_\mathcal{S}" /> はすべての <InlineMath math="f_\alpha" /> を連続にする。逆に、<InlineMath math="X" /> 上の位相 <InlineMath math="\mathcal{O}'" /> がすべての <InlineMath math="f_\alpha" /> を連続にするならば、<InlineMath math="\mathcal{S} \subset \mathcal{O}'" /> である。<InlineMath math="\mathcal{O}_\mathcal{S}" /> は <InlineMath math="\mathcal{S}" /> を含む最小の位相である（Theorem 1.4-1）から、<InlineMath math="\mathcal{O}_\mathcal{S} \subset \mathcal{O}'" /> である。したがって <InlineMath math="\mathcal{O}_\mathcal{S}" /> は、すべての <InlineMath math="f_\alpha" /> を連続にする最も粗い位相、すなわち始位相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">終位相</h2>

            <p>
                始位相とは逆に、「写像が連続性を壊さない範囲で最大限に大きな位相」を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.4-2 (終位相)">
                <p>位相空間 <InlineMath math="(X_\alpha, \mathcal{O}_\alpha)" /> からの写像の族 <InlineMath math="\{f_\alpha: X_\alpha \to Y\}_{\alpha \in \Lambda}" /> と集合 <InlineMath math="Y" /> が与えられたとする。<InlineMath math="Y" /> 上の位相のうち、すべての <InlineMath math="f_\alpha" /> を連続にするものの中で最も細かい（最大の）ものを、この写像族による <b>終位相（final topology）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (商位相)">
                <p>閉区間 <InlineMath math="X = [0, 1]" /> の両端点 <InlineMath math="0" /> と <InlineMath math="1" /> を同一視した同値類の集合を <InlineMath math="X/\!\sim" /> とし、商写像 <InlineMath math="p: X \to X/\!\sim" /> を考える。終位相では、<InlineMath math="V \subset X/\!\sim" /> が開集合であることと、<InlineMath math="p^{-1}(V)" /> が <InlineMath math="[0, 1]" /> の開集合であることが同値である。</p>
                <p className="mt-2"><InlineMath math="V = p([0, 1/3) \cup (2/3, 1])" /> とすると、<InlineMath math="p^{-1}(V) = [0, 1/3) \cup (2/3, 1]" /> であり、これは <InlineMath math="[0, 1]" /> の開集合であるから <InlineMath math="V" /> は開集合である。一方 <InlineMath math="W = p([0, 1/3))" /> とすると、<InlineMath math="1 \sim 0" /> であるから <InlineMath math="p^{-1}(W) = [0, 1/3) \cup \{1\}" /> であり、これは <InlineMath math="[0, 1]" /> で開集合でない（<InlineMath math="1" /> を含む開集合 <InlineMath math="(1 - \varepsilon, 1]" /> が含まれない）から、<InlineMath math="W" /> は開集合でない。</p>
            </ContentBox>

            <p>
                終位相についても、始位相と同様に、位相として well-defined であること、すなわち開集合の族が位相の公理を満たすことを確認します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (終位相の存在)">
                <p>Definition 3.4-2 の設定で、次の集合族 <InlineMath math="\mathcal{O}_Y" /> は <InlineMath math="Y" /> 上の位相であり、<InlineMath math="\{f_\alpha\}" /> による終位相である。</p>
                <BlockMath math="\begin{aligned} \mathcal{O}_Y = \{ V \subset Y \mid {}&\text{すべての } \alpha \in \Lambda \text{ について } \\ &f_\alpha^{-1}(V) \in \mathcal{O}_\alpha \} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位相の公理を確かめる。<InlineMath math="f_\alpha^{-1}(\emptyset) = \emptyset" />、<InlineMath math="f_\alpha^{-1}(Y) = X_\alpha" /> はいずれも開集合であるから <InlineMath math="\emptyset, Y \in \mathcal{O}_Y" /> である。<InlineMath math="V_\lambda \in \mathcal{O}_Y" /> <InlineMath math="(\lambda \in M)" /> ならば、<InlineMath math="\displaystyle f_\alpha^{-1}(\bigcup_\lambda V_\lambda) = \bigcup_\lambda f_\alpha^{-1}(V_\lambda)" /> は開集合の和集合であるから開集合であり、<InlineMath math="\displaystyle \bigcup_\lambda V_\lambda \in \mathcal{O}_Y" /> である。<InlineMath math="V_1, V_2 \in \mathcal{O}_Y" /> ならば、<InlineMath math="f_\alpha^{-1}(V_1 \cap V_2) = f_\alpha^{-1}(V_1) \cap f_\alpha^{-1}(V_2)" /> は開集合であるから <InlineMath math="V_1 \cap V_2 \in \mathcal{O}_Y" /> である。以上より <InlineMath math="\mathcal{O}_Y" /> は位相である。</p>
                <p className="mt-2">定義より <InlineMath math="\mathcal{O}_Y" /> のもとですべての <InlineMath math="f_\alpha" /> は連続である。逆に、<InlineMath math="Y" /> 上の位相 <InlineMath math="\mathcal{O}'" /> がすべての <InlineMath math="f_\alpha" /> を連続にするならば、任意の <InlineMath math="V \in \mathcal{O}'" /> について <InlineMath math="f_\alpha^{-1}(V)" /> はすべての <InlineMath math="\alpha" /> で開集合であるから <InlineMath math="V \in \mathcal{O}_Y" /> であり、<InlineMath math="\mathcal{O}' \subset \mathcal{O}_Y" /> である。したがって <InlineMath math="\mathcal{O}_Y" /> は最も細かい位相、すなわち終位相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍性</h2>

            <p>
                始位相・終位相の真の価値は、他の写像の連続性を判定する際の「基準」となることにあります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (始位相の普遍性)">
                <p><InlineMath math="X" /> に写像族 <InlineMath math="\{f_\alpha: X \to Y_\alpha\}_{\alpha \in \Lambda}" /> による始位相が入っているとする。位相空間 <InlineMath math="Z" /> からの写像 <InlineMath math="g: Z \to X" /> が連続であることは、すべての <InlineMath math="\alpha \in \Lambda" /> について合成写像 <InlineMath math="f_\alpha \circ g: Z \to Y_\alpha" /> が連続であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Longrightarrow" />) 各 <InlineMath math="f_\alpha" /> は始位相に関して連続であるから、連続写像の合成として <InlineMath math="f_\alpha \circ g" /> は連続である（Proposition 3.3-1）。</p>
                <p className="mt-2">(<InlineMath math="\Longleftarrow" />) 準開基 <InlineMath math="\mathcal{S} = \{ f_\alpha^{-1}(U) \mid \alpha \in \Lambda,\ U \in \mathcal{O}_\alpha \}" /> の任意の元 <InlineMath math="f_\alpha^{-1}(U)" /> について、<InlineMath math="g^{-1}(f_\alpha^{-1}(U)) = (f_\alpha \circ g)^{-1}(U)" /> は仮定より <InlineMath math="Z" /> の開集合である。したがって Proposition 3.1-1 (2) より、<InlineMath math="g" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                始位相の普遍性を、円周への写像で実際に使ってみます。
            </p>
            <ContentBox type="example" title="Example 3.4-4 (円周への写像の連続性)">
                <p><InlineMath math="S^1 = \{ (x, y) \mid x^2 + y^2 = 1 \}" /> には <InlineMath math="\mathbb{R}^2" /> の相対位相が入っており、これは包含写像 <InlineMath math="i: S^1 \hookrightarrow \mathbb{R}^2" /> による始位相である（Example 3.4-1）。また <InlineMath math="\mathbb{R}^2" /> の位相は射影 <InlineMath math="p_1, p_2" /> による始位相（積位相）である（Example 3.4-2）。写像 <InlineMath math="g: \mathbb{R} \to S^1" />、<InlineMath math="g(t) = (\cos t, \sin t)" /> について、<InlineMath math="p_1 \circ i \circ g = \cos" />、<InlineMath math="p_2 \circ i \circ g = \sin" /> は連続な実関数であるから、Theorem 3.4-1 を2回用いて <InlineMath math="g" /> は連続であることがわかる。</p>
            </ContentBox>

            <p>
                終位相についても、同様の普遍性が成り立ちます。向きが逆になり、写像を「出す」側の連続性を調べることになります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (終位相の普遍性)">
                <p><InlineMath math="Y" /> に写像族 <InlineMath math="\{f_\alpha: X_\alpha \to Y\}_{\alpha \in \Lambda}" /> による終位相が入っているとする。位相空間 <InlineMath math="Z" /> への写像 <InlineMath math="h: Y \to Z" /> が連続であることは、すべての <InlineMath math="\alpha \in \Lambda" /> について合成写像 <InlineMath math="h \circ f_\alpha: X_\alpha \to Z" /> が連続であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Longrightarrow" />) 各 <InlineMath math="f_\alpha" /> は終位相に関して連続であるから、連続写像の合成として <InlineMath math="h \circ f_\alpha" /> は連続である（Proposition 3.3-1）。</p>
                <p className="mt-2">(<InlineMath math="\Longleftarrow" />) <InlineMath math="W" /> を <InlineMath math="Z" /> の開集合とする。各 <InlineMath math="\alpha" /> について <InlineMath math="f_\alpha^{-1}(h^{-1}(W)) = (h \circ f_\alpha)^{-1}(W)" /> は仮定より <InlineMath math="X_\alpha" /> の開集合である。したがって、終位相の定義（Proposition 3.4-2）より <InlineMath math="h^{-1}(W)" /> は <InlineMath math="Y" /> の開集合であり、<InlineMath math="h" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                同様に、商空間からの写像の連続性も、普遍性から判定できます。
            </p>
            <ContentBox type="example" title="Example 3.4-5 (商空間からの写像の連続性)">
                <p>Example 3.4-3 の商空間 <InlineMath math="[0, 1]/\!\sim" /> から <InlineMath math="\mathbb{R}^2" /> への写像 <InlineMath math="h([t]) = (\cos 2\pi t, \sin 2\pi t)" /> を考える。<InlineMath math="t = 0" /> と <InlineMath math="t = 1" /> で値が一致するので、<InlineMath math="h" /> は同値類のとり方によらず定まる。合成 <InlineMath math="h \circ p(t) = (\cos 2\pi t, \sin 2\pi t)" /> は連続であるから、Theorem 3.4-2 より <InlineMath math="h" /> は連続である。</p>
            </ContentBox>



            <p>
                始位相と終位相は、定義や普遍性が互いに対応しています。この対応を整理します。
            </p>
            <ContentBox type="remark" title="始位相と終位相の双対性">
                <p>始位相と終位相は、同じ「写像族を連続にする位相」でありながら、対照的な性質をもっています。始位相は写像の行き先の位相から定まり、最も粗い（開集合が最小の）位相であるのに対し、終位相は写像の出発点の位相から定まり、最も細かい（開集合が最大の）位相です。始位相の典型例は相対位相と積位相、終位相の典型例は商位相です。普遍性により、始位相をもつ空間への写像は「成分ごと」に、終位相をもつ空間からの写像は「各部分ごと」に連続性を判定できます。第5章では、この枠組みを用いて部分空間・積空間・商空間を統一的に扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「始位相・終位相」を学びました。大切な点を次に整理します。次の第4章では「同相写像と位相的不変量」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>始位相</strong>は、与えられた写像族を連続にする「最も経済的な（開集合の少ない）」位相である。</li>
                    <li><strong>終位相</strong>は、与えられた写像族が連続であり続けられる「最も豊かな（開集合の多い）」位相である。</li>
                    <li>相対位相や積位相は始位相、商位相は終位相の重要な具体例である。</li>
                    <li>これらは普遍性を通じて、複雑な空間上の写像の連続性を簡潔に判定する手段を提供する。</li>
                    <li>始位相の普遍性により、<InlineMath math="X" /> への写像 <InlineMath math="g" /> の連続性は、合成 <InlineMath math="f_\alpha \circ g" /> の連続性に帰着される。</li>
                    <li>終位相の普遍性により、<InlineMath math="Y" /> からの写像 <InlineMath math="h" /> の連続性は、合成 <InlineMath math="h \circ f_\alpha" /> の連続性に帰着される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
