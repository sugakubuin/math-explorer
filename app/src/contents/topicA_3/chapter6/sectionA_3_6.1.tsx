import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function SyntacticMonoid() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章で、正規言語を、機械、表現、同値類という複数の側から特徴づけました。この章では、さらに別の側、代数から眺めます。語のモノイド <InlineMath math="\Sigma^*" /> に、言語から決まる自然な合同関係を入れて、割った商のモノイドを調べるのです。この構造は、言語の性質を、有限の代数的な対象（有限モノイド）の性質に翻訳してくれます。第 6 章全体は、正規言語の理論の発展的な話題です。</p>

            <p className="leading-relaxed">この節では、言語から決まる統語的合同と、統語的モノイドを定義します。まず、語の前後にどんな文脈を付けても、言語への所属が変わらない 2 つの語を、同じものとみなします。次に、有限モノイドへの準同型で言語を認識することを定義し、言語が正規であることは、統語的モノイドが有限であることと同値であることを示します。さらに、統語的モノイドが、最小 DFA の遷移モノイドと一致することも確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">統語的合同と統語的モノイド</h2>

            <p className="leading-relaxed">ミヒル・ネローデ同値（Definition 2.3-2）は、語の「後ろ」に付ける文脈だけを見ていました。前後の両方の文脈を見ると、語のモノイドの演算（連接）と整合する、合同関係になります。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (統語的合同と統語的モノイド)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> に対し、<InlineMath math="\Sigma^*" /> 上の関係 <InlineMath math="\sim_L" /> を、次で定め、<b>統語的合同（syntactic congruence）</b>という。</p>
                <BlockMath math="u \sim_L v \iff \forall x, y \in \Sigma^*\ \ (xuy \in L \Leftrightarrow xvy \in L)" />
                <p>商 <InlineMath math="M(L) = \Sigma^*/{\sim_L}" /> は、<InlineMath math="[u][v] = [uv]" /> で定まる演算によりモノイドになる（Proposition 6.1-1）。これを <InlineMath math="L" /> の<b>統語的モノイド（syntactic monoid）</b>、自然な写像 <InlineMath math="\eta_L : \Sigma^* \to M(L)" />（<InlineMath math="u \mapsto [u]" />）を<b>統語的準同型</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (a の個数が偶数の言語)">
                <p><InlineMath math="\Sigma = \{a, b\}" />、<InlineMath math="L = \{w \mid |w|_a \text{ は偶数}\}" /> とする。<InlineMath math="xuy \in L" /> は、<InlineMath math="|x|_a + |u|_a + |y|_a" /> が偶数であることと同値なので、<InlineMath math="u \sim_L v" /> は、<InlineMath math="|u|_a" /> と <InlineMath math="|v|_a" /> の偶奇が等しいことと同値である。したがって <InlineMath math="M(L)" /> は、偶数を表す元 <InlineMath math="[\varepsilon]" /> と、奇数を表す元 <InlineMath math="[a]" /> からなる 2 元のモノイドで、<InlineMath math="[a][a] = [\varepsilon]" /> をみたす。<InlineMath math="b" /> の像は <InlineMath math="[b] = [\varepsilon]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">統語的合同は、確かに合同関係で、言語はその類の和集合になります。さらに、言語を和集合として保つ合同関係の中で、最も粗いものになっています。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (統語的合同の性質)">
                <p>言語 <InlineMath math="L" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\sim_L" /> は同値関係で、<InlineMath math="u \sim_L v" /> ならば、任意の <InlineMath math="s, t" /> に対して <InlineMath math="sut \sim_L svt" /> である（合同関係）。したがって <InlineMath math="M(L)" /> はモノイドで、<InlineMath math="\eta_L" /> は全射な準同型である。</p>
                <p>(2) <InlineMath math="L = \eta_L^{-1}(\eta_L(L))" /> である。</p>
                <p>(3) <InlineMath math="\approx" /> を <InlineMath math="\Sigma^*" /> 上の合同関係で、<InlineMath math="L" /> がその類の和集合であるものとすると、<InlineMath math="u \approx v" /> ならば <InlineMath math="u \sim_L v" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 同値関係であることは、定義から明らかである。<InlineMath math="u \sim_L v" /> とし、任意の <InlineMath math="x, y" /> を考える。<InlineMath math="x(sut)y = (xs)u(ty)" /> と <InlineMath math="x(svt)y = (xs)v(ty)" /> に、<InlineMath math="u \sim_L v" /> の定義を適用すると、<InlineMath math="sut \sim_L svt" /> を得る。したがって <InlineMath math="[u][v] = [uv]" /> は代表元によらず定まり、結合律と単位元 <InlineMath math="[\varepsilon]" /> は <InlineMath math="\Sigma^*" /> から引き継がれる。</p>
                <p className="mt-2">(2) <InlineMath math="\supseteq" /> を示す。<InlineMath math="\eta_L(w) \in \eta_L(L)" /> なら、ある <InlineMath math="u \in L" /> に対して <InlineMath math="w \sim_L u" /> であり、定義で <InlineMath math="x = y = \varepsilon" /> とすると <InlineMath math="w \in L" /> を得る。<InlineMath math="\subseteq" /> は明らかである。</p>
                <p className="mt-2">(3) <InlineMath math="u \approx v" /> とし、任意の <InlineMath math="x, y" /> を考える。<InlineMath math="\approx" /> が合同関係なので、<InlineMath math="xuy \approx xvy" /> であり、<InlineMath math="L" /> が <InlineMath math="\approx" /> の類の和集合なので、<InlineMath math="xuy \in L \Leftrightarrow xvy \in L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もう少し複雑な言語で、統語的モノイドを求めてみます。</p>

            <ContentBox type="example" title="Example 6.1-2 (ab を含む語の統語的モノイド)">
                <p><InlineMath math="\Sigma = \{a, b\}" />、<InlineMath math="L = \{w \mid w \text{ は } ab \text{ を含む}\}" /> とする。<InlineMath math="ab" /> を含まない語は、<InlineMath math="b^ia^j" /> の形で、前後の文脈が、<InlineMath math="i \ge 1" /> かどうか（直前に <InlineMath math="a" /> が来ると <InlineMath math="ab" /> ができる）と、<InlineMath math="j \ge 1" /> かどうか（直後に <InlineMath math="b" /> が来ると <InlineMath math="ab" /> ができる）だけに作用する。したがって、統語的モノイドは、次の 5 元からなる。</p>
                <BlockMath math="M(L) = \{1,\ a,\ b,\ ba,\ 0\}" />
                <p className="mt-2">ここで <InlineMath math="1 = [\varepsilon]" />、<InlineMath math="a = [a^j]" />（<InlineMath math="j \ge 1" />）、<InlineMath math="b = [b^i]" />（<InlineMath math="i \ge 1" />）、<InlineMath math="ba = [b^ia^j]" />（<InlineMath math="i, j \ge 1" />）、<InlineMath math="0 = [w]" />（<InlineMath math="w" /> は <InlineMath math="ab" /> を含む）である。積の表は、次のとおりである。</p>
                <BlockMath math="\begin{array}{c|ccccc} & 1 & a & b & ba & 0 \\ \hline 1 & 1 & a & b & ba & 0 \\ a & a & a & 0 & 0 & 0 \\ b & b & ba & b & ba & 0 \\ ba & ba & ba & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}" />
                <p className="mt-2">たとえば <InlineMath math="a \cdot b = [ab] = 0" /> であり、<InlineMath math="ba \cdot ba = [baba] = 0" /> である。言語は、<InlineMath math="\eta_L(L) = \{0\}" /> に対応する。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>Example 6.1-2 の言語の最小 DFA。状態 <InlineMath math="N_0, N_1, N_2" /> は、それぞれ「<InlineMath math="ab" /> を含まず <InlineMath math="a" /> で終わらない」「<InlineMath math="ab" /> を含まず <InlineMath math="a" /> で終わる」「<InlineMath math="ab" /> を含む」に対応する（Example 2.3-5）。</>}>
                <Fig6_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モノイドによる言語の認識</h2>

            <p className="leading-relaxed">DFA が言語を受理するかわりに、有限モノイドへの準同型が、言語を「認識する」と考えます。語を、モノイドの元に写して、その元が指定した部分集合に入るかどうかで、言語への所属を決めるのです。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (モノイドによる認識)">
                <p>モノイド準同型 <InlineMath math="\varphi : \Sigma^* \to M" /> と、<InlineMath math="P \subseteq M" /> に対し、<InlineMath math="L = \varphi^{-1}(P)" /> が成り立つとき、<InlineMath math="\varphi" /> が言語 <InlineMath math="L" /> を<b>認識する（recognize）</b>という。また、有限モノイド <InlineMath math="M" /> への準同型で認識される言語を、有限モノイドで認識されるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (長さが 3 の倍数の語)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、長さが 3 の倍数の語の言語 <InlineMath math="L" /> を考える。巡回群 <InlineMath math="\mathbb{Z}/3 = (\{0, 1, 2\}, +)" /> への準同型 <InlineMath math="\varphi(a) = \varphi(b) = 1" />（Proposition 1.1-2 により、文字の行き先で定まる）は、<InlineMath math="\varphi(w) = |w| \bmod 3" /> を与える。<InlineMath math="P = \{0\}" /> とすると、<InlineMath math="L = \varphi^{-1}(P)" /> となり、<InlineMath math="L" /> は、3 元のモノイドで認識される。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、第 2 章までの特徴づけに、代数的な特徴づけを加えます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (正規言語の代数的な特徴づけ)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> について、次の 3 つは同値である。</p>
                <p>(1) <InlineMath math="L" /> は正規言語である。</p>
                <p>(2) <InlineMath math="L" /> は、有限モノイドへの準同型で認識される。</p>
                <p>(3) 統語的モノイド <InlineMath math="M(L)" /> は有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2): <InlineMath math="L = L(A)" />、<InlineMath math="A = (Q, \Sigma, \delta, q_0, F)" /> とする。<InlineMath math="Q" /> から <InlineMath math="Q" /> への写像全体は、合成を演算として有限モノイドをなす。語 <InlineMath math="w" /> に、写像 <InlineMath math="\delta_w : q \mapsto \hat\delta(q, w)" /> を対応させると、Proposition 1.2-1 により <InlineMath math="\delta_{uv} = \delta_v \circ \delta_u" /> なので、これは（演算の順序を逆にした）有限モノイドへの準同型 <InlineMath math="\varphi" /> である。<InlineMath math="P = \{f \mid f(q_0) \in F\}" /> とすると、<InlineMath math="L = \varphi^{-1}(P)" /> である。</p>
                <p className="mt-2">(2) ⇒ (3): <InlineMath math="L = \varphi^{-1}(P)" /> とし、<InlineMath math="\varphi(u) = \varphi(v)" /> とする。任意の <InlineMath math="x, y" /> に対し、<InlineMath math="\varphi(xuy) = \varphi(x)\varphi(u)\varphi(y) = \varphi(xvy)" /> なので、<InlineMath math="xuy \in L \Leftrightarrow xvy \in L" /> である。すなわち <InlineMath math="u \sim_L v" /> である。したがって <InlineMath math="\sim_L" /> の類の個数は、<InlineMath math="\varphi" /> の像の元の個数以下で、有限である。</p>
                <p className="mt-2">(3) ⇒ (1): <InlineMath math="M(L)" /> が有限とし、状態を <InlineMath math="M(L)" /> の元、初期状態を <InlineMath math="1 = [\varepsilon]" />、遷移を <InlineMath math="\delta(m, a) = m \cdot [a]" />、受理状態の集合を <InlineMath math="\eta_L(L)" /> とする DFA を作る。<InlineMath math="\hat\delta(1, w) = [w]" /> であり、Proposition 6.1-1 (2) により、<InlineMath math="[w] \in \eta_L(L)" /> は <InlineMath math="w \in L" /> と同値である。よって <InlineMath math="L" /> は正規である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">遷移モノイドとの関係</h2>

            <p className="leading-relaxed">Theorem 6.1-1 の証明 (1) ⇒ (2) で使った、DFA の各語の働き <InlineMath math="\delta_w" /> の全体は、それ自身が、重要なモノイドです。</p>

            <ContentBox type="definition" title="Definition 6.1-3 (遷移モノイド)">
                <p>DFA <InlineMath math="A = (Q, \Sigma, \delta, q_0, F)" /> と語 <InlineMath math="w" /> に対し、写像 <InlineMath math="\delta_w : Q \to Q" /> を <InlineMath math="\delta_w(q) = \hat\delta(q, w)" /> で定める。集合 <InlineMath math="T(A) = \{\delta_w \mid w \in \Sigma^*\}" /> は、積を <InlineMath math="\delta_u \cdot \delta_v = \delta_v \circ \delta_u" />（<InlineMath math="u" /> を先に読む）、単位元を <InlineMath math="\delta_\varepsilon = \mathrm{id}" /> としてモノイドになる。これを <InlineMath math="A" /> の<b>遷移モノイド（transition monoid）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-4 (最小 DFA の遷移モノイド)">
                <p>Figure 6.1-1 の DFA で、写像 <InlineMath math="\delta_w" /> を、<InlineMath math="(N_0, N_1, N_2)" /> の行き先の組で表す。<InlineMath math="\delta_\varepsilon = (0, 1, 2)" />、<InlineMath math="\delta_a = (1, 1, 2)" />、<InlineMath math="\delta_b = (0, 2, 2)" /> である（添字だけで状態を表す）。<InlineMath math="a" /> の次に <InlineMath math="b" /> を読む <InlineMath math="\delta_{ab} = (2, 2, 2)" />、<InlineMath math="b" /> の次に <InlineMath math="a" /> を読む <InlineMath math="\delta_{ba} = (1, 2, 2)" /> であり、<InlineMath math="\delta_{aa} = \delta_a" />、<InlineMath math="\delta_{bb} = \delta_b" /> となる。ほかの語もこの 5 つのどれかに一致し、<InlineMath math="T(A)" /> は 5 元で、Example 6.1-2 の <InlineMath math="1, a, b, ba, 0" /> に、順に対応している。</p>
            </ContentBox>

            <p className="leading-relaxed">この対応は偶然ではありません。最小 DFA について、遷移モノイドと統語的モノイドは、一致します。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (統語的モノイドと遷移モノイド)">
                <p><InlineMath math="L" /> を正規言語とし、<InlineMath math="A" /> を <InlineMath math="L" /> の最小 DFA（Theorem 2.3-2）とする。このとき、<InlineMath math="[w] \mapsto \delta_w" /> は、<InlineMath math="M(L)" /> から <InlineMath math="T(A)" /> へのモノイドとしての同型写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="\delta_u = \delta_v" /> と <InlineMath math="u \sim_L v" /> が同値であることを示す。(<InlineMath math="\Rightarrow" />) <InlineMath math="\delta_u = \delta_v" /> なら、任意の <InlineMath math="x, y" /> に対して <InlineMath math="\hat\delta(q_0, xuy) = \delta_y(\delta_u(\delta_x(q_0))) = \delta_y(\delta_v(\delta_x(q_0))) = \hat\delta(q_0, xvy)" /> なので、<InlineMath math="xuy \in L \Leftrightarrow xvy \in L" /> である。</p>
                <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="u \sim_L v" /> とし、任意の状態 <InlineMath math="q" /> をとる。最小 DFA ではすべての状態が到達可能なので、<InlineMath math="q = \hat\delta(q_0, x)" /> となる <InlineMath math="x" /> がある。任意の <InlineMath math="z" /> について、<InlineMath math="\hat\delta(\delta_u(q), z) \in F" /> は <InlineMath math="xuz \in L" /> と同値で、<InlineMath math="u \sim_L v" /> により <InlineMath math="xvz \in L" /> と同値であり、これは <InlineMath math="\hat\delta(\delta_v(q), z) \in F" /> と同値である。したがって、2 つの状態 <InlineMath math="\delta_u(q)" /> と <InlineMath math="\delta_v(q)" /> は区別できない。最小 DFA では、区別できない状態は等しいので（Proposition 2.3-1 と Theorem 2.3-2）、<InlineMath math="\delta_u(q) = \delta_v(q)" /> であり、<InlineMath math="\delta_u = \delta_v" /> である。</p>
                <p className="mt-2">これにより、<InlineMath math="[w] \mapsto \delta_w" /> は、代表元によらず定まり、単射である。全射であること、積と単位元を保つことは、定義と <InlineMath math="\delta_{uv} = \delta_v \circ \delta_u" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、最初の例の言語で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-5 (偶数個の a の遷移モノイド)">
                <p>Example 6.1-1 の言語の最小 DFA は、状態 <InlineMath math="e, o" /> をもち、<InlineMath math="a" /> を読むと状態が入れかわり、<InlineMath math="b" /> を読むと変わらない。<InlineMath math="\delta_\varepsilon = \delta_b = \mathrm{id}" />、<InlineMath math="\delta_a" /> は <InlineMath math="e" /> と <InlineMath math="o" /> を入れかえる写像であり、<InlineMath math="T(A)" /> は 2 元である。Theorem 6.1-2 により、<InlineMath math="M(L) \cong T(A)" /> であり、Example 6.1-1 で求めた 2 元のモノイド（<InlineMath math="\mathbb{Z}/2" />）と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">代数的に見ることの意味について、補足します。</p>

            <ContentBox type="remark" title="代数的な見方の利点">
                <p>正規言語の性質を、統語的モノイドの性質として読むと、機械の見た目に左右されずに、言語そのものの性質が見えます。たとえば、同じ言語を受理する DFA が何種類あっても、統語的モノイドは 1 つです。次の §6.2 では、統語的モノイドが群をもつか（周期的な振る舞いをもつか）という代数的な条件を、言語の記述の仕方（星なし正規表現）と結びつけます。</p>
            </ContentBox>

            <p className="leading-relaxed">この結びつきは、シュッツェンベルジェの定理として、次の節で証明します。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>統語的合同 <InlineMath math="\sim_L" /> は、語の前後の文脈で言語への所属が変わらない語を同一視する合同関係で、商が統語的モノイド <InlineMath math="M(L)" /> である。</li>
                    <li>言語が正規であることは、有限モノイドへの準同型で認識されること、統語的モノイドが有限であることと同値である（Theorem 6.1-1）。</li>
                    <li>統語的モノイドは、最小 DFA の遷移モノイドと同型である（Theorem 6.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
