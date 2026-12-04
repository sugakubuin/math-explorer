import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_4_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>半順序と全順序の定義を述べよ。また、正の整数全体の集合上の整除関係（<InlineMath math="a \mid b" />：<InlineMath math="a" /> が <InlineMath math="b" /> を割り切る）が半順序であるが全順序でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>反射律、反対称律（<InlineMath math="a \leq b" /> かつ <InlineMath math="b \leq a" /> ならば <InlineMath math="a = b" />）、推移律をみたす関係を半順序という（Definition 4.1-1）。さらに任意の 2 元が比較可能なとき全順序という（Definition 4.1-2）。</p>
                        <p className="mt-2"><InlineMath math="a \mid a" /> である。<InlineMath math="a \mid b" /> かつ <InlineMath math="b \mid a" /> ならば、正の整数なので <InlineMath math="a = b" /> である。<InlineMath math="a \mid b" />、<InlineMath math="b \mid c" /> ならば <InlineMath math="a \mid c" /> である。よって半順序である。<InlineMath math="2 \nmid 3" /> かつ <InlineMath math="3 \nmid 2" /> なので、全順序でない（Example 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>正の整数の整除関係による半順序集合で、部分集合 <InlineMath math="A = \{2, 3, 4, 6\}" /> の極大元、極小元、最大元、最小元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> 内の整除関係は <InlineMath math="2 \mid 4" />、<InlineMath math="2 \mid 6" />、<InlineMath math="3 \mid 6" /> である（Definition 4.2-1）。</p>
                        <p className="mt-2">極大元は、<InlineMath math="A" /> 内にそれより真に大きい元がない <InlineMath math="4" /> と <InlineMath math="6" /> である。極小元は <InlineMath math="2" /> と <InlineMath math="3" /> である。</p>
                        <p className="mt-2">最大元はすべての元で割り切れる元であるが、<InlineMath math="4" /> は <InlineMath math="3" /> で割り切れず、<InlineMath math="6" /> は <InlineMath math="4" /> で割り切れないので存在しない。同様に最小元も存在しない。極大元が複数あるので最大元が存在しないことは、Proposition 4.2-1 とも合っている（§4.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>整列集合の定義を述べよ。また、通常の大小関係について、<InlineMath math="\mathbb{N}" />、<InlineMath math="\mathbb{Z}" />、<InlineMath math="[0, 1]" /> が整列集合であるかどうかを答えよ。</p>
                    <ExerciseSolution>
                        <p>全順序集合で、任意の空でない部分集合が最小元をもつものを整列集合という（Definition 4.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{N}" /> は整列集合である。<InlineMath math="\mathbb{Z}" /> は <InlineMath math="\mathbb{Z}" /> 自身が最小元をもたないので整列集合でない。<InlineMath math="[0, 1]" /> は部分集合 <InlineMath math="(0, 1]" /> が最小元をもたないので整列集合でない（Example 4.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="X = \{1, 2, 3\}" /> のべき集合 <InlineMath math="\mathcal{P}(X)" /> を包含関係で順序づける。部分集合 <InlineMath math="A = \{\{1\}, \{2\}\}" /> の上界全体と下界全体を求め、上限と下限を答えよ。</p>
                    <ExerciseSolution>
                        <p>上界は <InlineMath math="\{1\}" /> と <InlineMath math="\{2\}" /> をともに含む <InlineMath math="X" /> の部分集合で、<InlineMath math="\{1, 2\}" /> と <InlineMath math="\{1, 2, 3\}" /> である。その最小元 <InlineMath math="\{1, 2\}" /> が上限である（Definition 4.2-2）。</p>
                        <p className="mt-2">下界は <InlineMath math="\{1\}" /> と <InlineMath math="\{2\}" /> にともに含まれる部分集合で、<InlineMath math="\emptyset" /> だけである。よって下限は <InlineMath math="\emptyset" /> である。一般に包含関係では上限は和集合、下限は共通部分になる（Example 4.2-3）。上限 <InlineMath math="\{1, 2\}" /> は <InlineMath math="A" /> に属さないので、<InlineMath math="A" /> の最大元ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="12" /> の正の約数全体 <InlineMath math="D_{12} = \{1, 2, 3, 4, 6, 12\}" /> を整除関係で順序づけると束になる。</p>
                    <p className="mt-2">(1) <InlineMath math="4 \vee 6" /> と <InlineMath math="4 \wedge 6" /> を求めよ。</p>
                    <p className="mt-2">(2) <InlineMath math="a = 2" />、<InlineMath math="b = 3" />、<InlineMath math="c = 4" /> について、分配律 <InlineMath math="a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)" /> が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>整除関係では、結び <InlineMath math="\vee" /> は最小公倍数、交わり <InlineMath math="\wedge" /> は最大公約数である（Definition 4.3-1、Example 4.3-3）。</p>
                        <p className="mt-4">(1) <InlineMath math="4 \vee 6 = 12" />、<InlineMath math="4 \wedge 6 = 2" /> である。</p>
                        <p className="mt-4">(2) 左辺は <InlineMath math="\gcd(2, \mathrm{lcm}(3, 4)) = \gcd(2, 12) = 2" /> である。右辺は <InlineMath math="\mathrm{lcm}(\gcd(2, 3), \gcd(2, 4)) = \mathrm{lcm}(1, 2) = 2" /> である。両辺は一致する（Definition 4.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>問題 4.5 の束 <InlineMath math="D_{12}" /> について、最小元と最大元を答えよ。また、<InlineMath math="4" /> の補元を求め、<InlineMath math="2" /> には補元が存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>最小元は <InlineMath math="1" />、最大元は <InlineMath math="12" /> である（Definition 4.3-3）。</p>
                        <p className="mt-2"><InlineMath math="4" /> の補元 <InlineMath math="x" /> は <InlineMath math="\mathrm{lcm}(4, x) = 12" /> かつ <InlineMath math="\gcd(4, x) = 1" /> をみたす。<InlineMath math="x = 3" /> がこれをみたす。<InlineMath math="D_{12}" /> は分配束なので、補元はこれだけである（Proposition 4.3-4）。</p>
                        <p className="mt-2"><InlineMath math="2" /> の補元 <InlineMath math="x" /> があるとすると、<InlineMath math="\mathrm{lcm}(2, x) = 12" /> より <InlineMath math="x" /> は <InlineMath math="4" /> と <InlineMath math="3" /> で割り切れるので <InlineMath math="x = 12" /> である。しかし <InlineMath math="\gcd(2, 12) = 2 \neq 1" /> なので矛盾する。よって <InlineMath math="D_{12}" /> はブール代数でない（Example 4.3-9）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbb{N} \times \mathbb{N}" /> 上の辞書式順序を、<InlineMath math="(a, b) < (c, d) \iff a < c" />、または <InlineMath math="a = c" /> かつ <InlineMath math="b < d" /> で定める。これは全順序であることを確かめ、<InlineMath math="(1, 0)" /> より小さい元が無限個あることを示せ。</p>
                    <ExerciseSolution>
                        <p>異なる 2 元 <InlineMath math="(a, b)" />、<InlineMath math="(c, d)" /> について、<InlineMath math="a \neq c" /> ならば第 1 成分で、<InlineMath math="a = c" /> ならば <InlineMath math="b \neq d" /> なので第 2 成分で比較できる。反射律、反対称律、推移律も成分ごとの大小関係から従うので、全順序である（Definition 4.1-2、Example 4.1-3）。</p>
                        <p className="mt-2">すべての <InlineMath math="n \in \mathbb{N}" /> について、第 1 成分が <InlineMath math="0 < 1" /> なので <InlineMath math="(0, n) < (1, 0)" /> である。よって <InlineMath math="(1, 0)" /> より小さい元は無限個ある。この順序は整列順序でもあるが、<InlineMath math="\mathbb{N}" /> と順序同型ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>整列性（<InlineMath math="\mathbb{N}" /> の空でない部分集合は最小元をもつ）を用いて、次の累積帰納法を示せ。自然数に関する命題 <InlineMath math="P(n)" /> について、各 <InlineMath math="n" /> で「すべての <InlineMath math="k < n" /> について <InlineMath math="P(k)" /> が真ならば <InlineMath math="P(n)" /> は真」が成り立つならば、すべての <InlineMath math="n" /> で <InlineMath math="P(n)" /> は真である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P(n)" /> が偽となる <InlineMath math="n" /> 全体を <InlineMath math="S" /> とし、<InlineMath math="S \neq \emptyset" /> と仮定する。<InlineMath math="\mathbb{N}" /> は整列集合なので、<InlineMath math="S" /> は最小元 <InlineMath math="m" /> をもつ（Definition 4.4-1）。</p>
                        <p className="mt-2"><InlineMath math="k < m" /> ならば <InlineMath math="k \notin S" /> なので <InlineMath math="P(k)" /> は真である。仮定より <InlineMath math="P(m)" /> も真となり、<InlineMath math="m \in S" /> に反する。よって <InlineMath math="S = \emptyset" /> であり、すべての <InlineMath math="n" /> で <InlineMath math="P(n)" /> は真である。</p>
                        <p className="mt-2"><InlineMath math="m = 0" /> の場合も、「<InlineMath math="k < 0" /> となる <InlineMath math="k" /> についての条件」は空虚に成り立つので、同じ議論が使える（Theorem 4.4-1、Theorem 4.6-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>空でない有限半順序集合 <InlineMath math="(P, \leq)" /> は、極大元をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P" /> の元の個数を <InlineMath math="n" /> とする。<InlineMath math="a_1 \in P" /> を任意にとる。<InlineMath math="a_1" /> が極大元でなければ、<InlineMath math="a_1 < a_2" /> となる <InlineMath math="a_2 \in P" /> がある。<InlineMath math="a_2" /> が極大元でなければ、<InlineMath math="a_2 < a_3" /> となる <InlineMath math="a_3" /> がある。これを繰り返す。</p>
                        <p className="mt-2">この操作で得られる <InlineMath math="a_1 < a_2 < \cdots < a_k" /> はすべて異なる。実際 <InlineMath math="i < j" /> で <InlineMath math="a_i = a_j" /> ならば、推移律より <InlineMath math="a_i < a_{i+1} \leq a_j = a_i" /> となり、反対称律より <InlineMath math="a_i = a_{i+1}" /> となって <InlineMath math="a_i < a_{i+1}" /> に反する。</p>
                        <p className="mt-2"><InlineMath math="P" /> は <InlineMath math="n" /> 個の元しかもたないので、操作は高々 <InlineMath math="n" /> 回で止まる。止まったときの <InlineMath math="a_k" /> は、それより真に大きい元をもたないので極大元である（Definition 4.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>整列集合 <InlineMath math="(W, \leq)" /> には、狭義単調減少な無限列 <InlineMath math="a_1 > a_2 > a_3 > \cdots" /> が存在しないことを示せ。また、<InlineMath math="\mathbb{Z}" /> にはそのような列があることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a_1 > a_2 > \cdots" /> が <InlineMath math="W" /> の狭義単調減少列であると仮定する。集合 <InlineMath math="S = \{a_n \mid n \geq 1\}" /> は空でないので、整列性より最小元 <InlineMath math="a_k" /> をもつ（Definition 4.4-1）。しかし <InlineMath math="a_{k+1} \in S" /> かつ <InlineMath math="a_{k+1} < a_k" /> であり、<InlineMath math="a_k" /> が最小元であることに反する。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{Z}" /> では <InlineMath math="a_n = -n" /> が狭義単調減少列であり、<InlineMath math="\mathbb{Z}" /> が整列集合でないことと合っている（Example 4.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
