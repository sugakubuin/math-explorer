import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_4_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>選択公理を述べよ。また、集合族 <InlineMath math="\{\{1, 2\}, \{3, 4, 5\}, \{6\}\}" /> の選択関数を一つ与えよ。</p>
                    <ExerciseSolution>
                        <p>空でない集合からなる任意の族 <InlineMath math="\{A_\alpha\}_{\alpha \in \Lambda}" /> に対して、各 <InlineMath math="\alpha" /> について <InlineMath math="c(\alpha) \in A_\alpha" /> となる写像 <InlineMath math="c" />（選択関数）が存在する（Axiom 6.1-1）。</p>
                        <p className="mt-2">各集合から最小元を選べばよい。<InlineMath math="c(\{1, 2\}) = 1" />、<InlineMath math="c(\{3, 4, 5\}) = 3" />、<InlineMath math="c(\{6\}) = 6" /> である。有限個の集合族では、選択公理を用いずに選択関数を構成できる（Example 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>帰納的順序集合の定義と、ツォルンの補題を述べよ。</p>
                    <ExerciseSolution>
                        <p>半順序集合 <InlineMath math="(P, \leq)" /> の任意の全順序部分集合（鎖）が <InlineMath math="P" /> 内に上界をもつとき、<InlineMath math="P" /> を帰納的順序集合という（Definition 6.2-1）。</p>
                        <p className="mt-2">ツォルンの補題：空でない帰納的順序集合は、少なくとも一つの極大元をもつ（Theorem 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ツェルメロの整列定理を述べよ。また、選択公理、ツォルンの補題、整列定理の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の集合 <InlineMath math="A" /> に対して、<InlineMath math="A" /> を整列集合にする全順序が存在する（Theorem 6.3-1）。</p>
                        <p className="mt-2">ZF 公理系のもとで、選択公理、ツォルンの補題、整列定理は互いに同値である（Theorem 6.4-1）。たとえば <InlineMath math="\mathbb{Z}" /> は <InlineMath math="0, -1, 1, -2, 2, \ldots" /> の順に並べれば整列順序になるが、<InlineMath math="\mathbb{R}" /> の整列順序は具体的に書くことができない（Example 6.3-1、§6.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>次の集合族について、選択公理を用いずに選択関数を具体的に与えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathbb{N}" /> の空でない部分集合全体</p>
                    <p className="mt-2">(2) 有界な空でない開区間 <InlineMath math="(a, b)" />（<InlineMath math="a < b" />）全体</p>
                    <ExerciseSolution>
                        <p>(1) 各部分集合 <InlineMath math="S" /> に、その最小元 <InlineMath math="\min S" /> を対応させる。<InlineMath math="\mathbb{N}" /> は整列集合なので最小元が存在する（Definition 4.4-1）。</p>
                        <p className="mt-4">(2) 各開区間 <InlineMath math="(a, b)" /> に、その中点 <InlineMath math="\frac{a + b}{2}" /> を対応させる。<InlineMath math="a < \frac{a + b}{2} < b" /> である。</p>
                        <p className="mt-2">どちらも選び方の規則が明示できるので、選択公理は要らない。<InlineMath math="\mathbb{R}" /> の空でない部分集合全体のように規則が与えられない場合に、選択公理が必要になる（§6.1 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>次の半順序集合が帰納的順序集合かどうかを判定し、帰納的な場合は極大元を答えよ。</p>
                    <p className="mt-2">(1) 集合 <InlineMath math="X" /> のべき集合 <InlineMath math="\mathcal{P}(X)" /> と包含関係</p>
                    <p className="mt-2">(2) <InlineMath math="\mathbb{N}" /> と通常の大小関係</p>
                    <ExerciseSolution>
                        <p>(1) 帰納的である。任意の鎖 <InlineMath math="\mathcal{C}" /> について、和集合 <InlineMath math="\bigcup\mathcal{C}" /> は <InlineMath math="X" /> の部分集合で、<InlineMath math="\mathcal{C}" /> のすべての元を含むので上界である（Definition 6.2-1）。極大元は <InlineMath math="X" /> であり、これは最大元でもある。</p>
                        <p className="mt-4">(2) 帰納的でない。<InlineMath math="\mathbb{N}" /> 自身は鎖であるが、すべての自然数以上である自然数は存在しないので、上界をもたない。実際、極大元も存在しない（Example 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>集合族 <InlineMath math="A_1 = \{a, b\}" />、<InlineMath math="A_2 = \{1, 2, 3\}" />、<InlineMath math="A_3 = \{x, y, z, w\}" /> の直積 <InlineMath math="\displaystyle \prod_{i=1}^3 A_i" /> の元の個数を求めよ。また、<InlineMath math="A_2" /> を空集合に置き換えると直積はどうなるかを答えよ。</p>
                    <ExerciseSolution>
                        <p>直積の元は、各 <InlineMath math="i" /> について <InlineMath math="c(i) \in A_i" /> となる写像 <InlineMath math="c" />、すなわち選択関数である（Proposition 6.1-1）。各成分を独立に選ぶので、元の個数は <InlineMath math="2 \cdot 3 \cdot 4 = 24" /> である（Example 6.1-2）。</p>
                        <p className="mt-2"><InlineMath math="A_2 = \emptyset" /> ならば <InlineMath math="c(2) \in A_2" /> となる値がないので、直積は空集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="V" /> をベクトル空間とし、<InlineMath math="V" /> の 1 次独立な部分集合全体を包含関係で順序づける。この半順序集合の鎖 <InlineMath math="\mathcal{C}" /> について、和集合 <InlineMath math="\bigcup\mathcal{C}" /> が 1 次独立であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v_1, \ldots, v_k \in \bigcup\mathcal{C}" /> を相異なる元とし、<InlineMath math="c_1v_1 + \cdots + c_kv_k = 0" /> とする。各 <InlineMath math="v_i" /> はある <InlineMath math="S_i \in \mathcal{C}" /> に属する。<InlineMath math="\mathcal{C}" /> は鎖なので、<InlineMath math="S_1, \ldots, S_k" /> は包含関係で一列に並び、その最大のもの <InlineMath math="S" /> がすべての <InlineMath math="v_i" /> を含む。<InlineMath math="S" /> は 1 次独立なので <InlineMath math="c_1 = \cdots = c_k = 0" /> である。</p>
                        <p className="mt-2">よって <InlineMath math="\bigcup\mathcal{C}" /> は 1 次独立であり、鎖の上界になる。この半順序集合は帰納的なので、ツォルンの補題により極大な 1 次独立集合、すなわち基底が存在する（Proposition 6.2-1、Example 6.2-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>選択公理を用いて、全射 <InlineMath math="f: A \to B" /> に対して <InlineMath math="f \circ h = \mathrm{id}_B" /> をみたす写像 <InlineMath math="h: B \to A" /> が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は全射なので、各 <InlineMath math="b \in B" /> について <InlineMath math="f^{-1}(\{b\})" /> は空でない。集合族 <InlineMath math="\{f^{-1}(\{b\})\}_{b \in B}" /> に選択公理（Axiom 6.1-1）を適用して、選択関数 <InlineMath math="c" /> をとる。<InlineMath math="h(b) = c(b)" /> と定めると、<InlineMath math="h(b) \in f^{-1}(\{b\})" /> なので <InlineMath math="f(h(b)) = b" /> である。よって <InlineMath math="f \circ h = \mathrm{id}_B" /> である。</p>
                        <p className="mt-2"><InlineMath math="h" /> は単射である。<InlineMath math="h(b) = h(b')" /> ならば <InlineMath math="b = f(h(b)) = f(h(b')) = b'" /> だからである。したがって、全射 <InlineMath math="A \to B" /> が存在すれば <InlineMath math="|B| \leq |A|" /> である（Definition 5.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>集合 <InlineMath math="A" />、<InlineMath math="B" /> について、<InlineMath math="A" /> の部分集合 <InlineMath math="D" /> から <InlineMath math="B" /> への単射 <InlineMath math="g: D \to B" /> の組 <InlineMath math="(D, g)" /> 全体を <InlineMath math="\mathcal{F}" /> とする。<InlineMath math="(D, g) \preceq (D', g')" /> を「<InlineMath math="D \subset D'" /> かつ <InlineMath math="g'" /> の <InlineMath math="D" /> への制限が <InlineMath math="g" />」で定める。次を示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathcal{F}" /> は帰納的順序集合である。</p>
                    <p className="mt-2">(2) <InlineMath math="\mathcal{F}" /> の極大元 <InlineMath math="(D, g)" /> について、<InlineMath math="D = A" /> または <InlineMath math="g(D) = B" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) 定義域が空集合の写像 <InlineMath math="e" /> について <InlineMath math="(\emptyset, e)" /> が属するので <InlineMath math="\mathcal{F}" /> は空でない。<InlineMath math="\preceq" /> が半順序であることは定義から従う。鎖 <InlineMath math="\mathcal{C} = \{(D_\lambda, g_\lambda)\}" /> について、<InlineMath math="D^* = \bigcup D_\lambda" /> とし、<InlineMath math="x \in D_\lambda" /> のとき <InlineMath math="g^*(x) = g_\lambda(x)" /> とする。鎖なので 2 つの <InlineMath math="g_\lambda" /> は共通の定義域で一致し、<InlineMath math="g^*" /> は矛盾なく定まる。</p>
                        <p className="mt-2"><InlineMath math="g^*" /> は単射である。<InlineMath math="g^*(x) = g^*(y)" /> とすると、<InlineMath math="x, y" /> を含む <InlineMath math="D_\lambda" /> が鎖の中にとれ、<InlineMath math="g_\lambda" /> の単射性より <InlineMath math="x = y" /> である。よって <InlineMath math="(D^*, g^*) \in \mathcal{F}" /> は鎖の上界であり、<InlineMath math="\mathcal{F}" /> は帰納的である（Definition 6.2-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="D \neq A" /> かつ <InlineMath math="g(D) \neq B" /> と仮定する。<InlineMath math="a \in A \setminus D" />、<InlineMath math="b \in B \setminus g(D)" /> をとり、<InlineMath math="g" /> を <InlineMath math="g(a) = b" /> で <InlineMath math="D \cup \{a\}" /> に延長すると単射であり、<InlineMath math="(D, g)" /> より真に大きい。これは極大性に反する。</p>
                        <p className="mt-2">ツォルンの補題（Theorem 6.2-1）より極大元が存在するので、<InlineMath math="A" /> から <InlineMath math="B" /> への単射、または <InlineMath math="B" /> から <InlineMath math="A" /> への単射（<InlineMath math="g^{-1}" /> を延長したもの）が存在する。これは濃度の比較可能性を意味する（§5.5 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>選択公理を用いて、任意の無限集合 <InlineMath math="A" /> は可算無限部分集合をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p>選択公理（Axiom 6.1-1）より、<InlineMath math="A" /> の空でない部分集合全体の族に対する選択関数 <InlineMath math="c" /> がある。</p>
                        <p className="mt-2"><InlineMath math="a_0 = c(A)" /> とし、<InlineMath math="a_0, \ldots, a_{n-1}" /> が定まったとき <InlineMath math="a_n = c(A \setminus \{a_0, \ldots, a_{n-1}\})" /> と定める。<InlineMath math="A" /> は無限集合なので、<InlineMath math="A \setminus \{a_0, \ldots, a_{n-1}\}" /> は空でなく、<InlineMath math="a_n" /> は定まる。この定義は帰納的定義の原理（Theorem 4.5-1）により、有限列 <InlineMath math="(a_0, \ldots, a_{n-1})" /> を次の列に写す写像を用いて正当化される。</p>
                        <p className="mt-2"><InlineMath math="a_n \notin \{a_0, \ldots, a_{n-1}\}" /> なので、<InlineMath math="a_0, a_1, \ldots" /> は相異なる。よって <InlineMath math="n \mapsto a_n" /> は <InlineMath math="\mathbb{N}" /> から <InlineMath math="A" /> への単射であり、その像は可算無限部分集合である（Definition 5.2-1、Example 6.1-3）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
