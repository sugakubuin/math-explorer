import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_8_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>部分群の指数の定義を述べよ。また、<InlineMath math="[\mathbb{Z} : 5\mathbb{Z}]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H \leq G" /> について、<InlineMath math="G" /> における <InlineMath math="H" /> の左剰余類の個数を <InlineMath math="H" /> の <InlineMath math="G" /> における指数といい、<InlineMath math="[G : H]" /> と書く（Definition 3.2-1）。左剰余類と右剰余類の個数は等しいので（Proposition 3.1-3）、右剰余類で数えても同じである。</p>
                        <p className="mt-2"><InlineMath math="5\mathbb{Z}" /> の剰余類は、<InlineMath math="5" /> で割った余りで分類した <InlineMath math="0 + 5\mathbb{Z}, 1 + 5\mathbb{Z}, \ldots, 4 + 5\mathbb{Z}" /> の 5 個である。よって <InlineMath math="[\mathbb{Z} : 5\mathbb{Z}] = 5" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>ラグランジュの定理を述べよ。（Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> を有限群、<InlineMath math="H" /> をその部分群とすると</p>
                        <BlockMath math="|G| = [G : H]\,|H|" />
                        <p className="mt-2">が成り立つ。とくに部分群の位数 <InlineMath math="|H|" /> は群の位数 <InlineMath math="|G|" /> を割り切る（Theorem 3.2-1）。証明は、左剰余類が <InlineMath math="G" /> を分割し（Corollary 3.1-1）、各剰余類の元の個数がどれも <InlineMath math="|H|" /> であること（Proposition 3.1-2）による。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="S_3" /> の部分群 <InlineMath math="H = \langle (1\,2) \rangle" /> の左剰余類をすべて求めよ。ただし積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す置換とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H = \{e, (1\,2)\}" /> である。左剰余類 <InlineMath math="gH = \{g, g(1\,2)\}" /> を計算する（Definition 3.1-1）。<InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" />、<InlineMath math="(2\,3)(1\,2) = (1\,3\,2)" /> なので</p>
                        <BlockMath math="\begin{aligned} H &= \{e, (1\,2)\}, \\ (1\,3)H &= \{(1\,3), (1\,2\,3)\}, \\ (2\,3)H &= \{(2\,3), (1\,3\,2)\} \end{aligned}" />
                        <p className="mt-2">である。この 3 個で <InlineMath math="S_3" /> の 6 個の元がちょうど一度ずつ現れるので、これらがすべての左剰余類である（Corollary 3.1-1）。<InlineMath math="[S_3 : H] = 3" /> であり、<InlineMath math="6 = 3 \cdot 2" /> はラグランジュの定理と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>位数 <InlineMath math="15" /> の群 <InlineMath math="G" /> について、元の位数として可能な値をすべて挙げよ。また、<InlineMath math="G" /> の部分群で <InlineMath math="\{e\}" /> とも <InlineMath math="G" /> とも異なるものは、すべて巡回群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Corollary 3.2-1 より、元の位数は <InlineMath math="15" /> の約数なので、可能な値は <InlineMath math="1, 3, 5, 15" /> である。</p>
                        <p className="mt-2"><InlineMath math="H" /> を <InlineMath math="\{e\}" />、<InlineMath math="G" /> と異なる部分群とする。ラグランジュの定理（Theorem 3.2-1）より <InlineMath math="|H|" /> は <InlineMath math="15" /> の約数で、<InlineMath math="1" /> でも <InlineMath math="15" /> でもないので <InlineMath math="|H| = 3" /> または <InlineMath math="5" /> である。どちらも素数なので、Theorem 3.3-1 より <InlineMath math="H" /> は巡回群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>次の値を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="3^{100}" /> を <InlineMath math="7" /> で割った余り</p>
                    <p className="mt-2">(2) <InlineMath math="7^{222}" /> を <InlineMath math="10" /> で割った余り</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="7 \nmid 3" /> なので、フェルマーの小定理（Corollary 3.3-2）より <InlineMath math="3^6 \equiv 1 \pmod{7}" /> である。<InlineMath math="100 = 6 \cdot 16 + 4" /> なので</p>
                        <BlockMath math="3^{100} = (3^6)^{16} \cdot 3^4 \equiv 3^4 = 81 \equiv 4 \pmod{7}" />
                        <p className="mt-2">であり、余りは <InlineMath math="4" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="\gcd(7, 10) = 1" />、<InlineMath math="\phi(10) = 4" /> なので、オイラーの定理（Theorem 3.3-2）より <InlineMath math="7^4 \equiv 1 \pmod{10}" /> である。<InlineMath math="222 = 4 \cdot 55 + 2" /> なので</p>
                        <BlockMath math="7^{222} = (7^4)^{55} \cdot 7^2 \equiv 49 \equiv 9 \pmod{10}" />
                        <p className="mt-2">であり、余りは <InlineMath math="9" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>加法群 <InlineMath math="\mathbb{Z}" /> の部分群 <InlineMath math="H = 4\mathbb{Z}" />、<InlineMath math="K = 6\mathbb{Z}" /> について、次を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="[\mathbb{Z} : H \cap K]" /> を求め、<InlineMath math="[\mathbb{Z} : H][\mathbb{Z} : K]" /> と比べよ。</p>
                    <p className="mt-2">(2) <InlineMath math="\mathbb{Z} \supset 2\mathbb{Z} \supset 4\mathbb{Z}" /> について、指数の乗法性を確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="H \cap K" /> は <InlineMath math="4" /> と <InlineMath math="6" /> の公倍数全体なので <InlineMath math="12\mathbb{Z}" /> であり、<InlineMath math="[\mathbb{Z} : 12\mathbb{Z}] = 12" /> である。一方 <InlineMath math="[\mathbb{Z} : H][\mathbb{Z} : K] = 4 \cdot 6 = 24" /> であり、<InlineMath math="12 \leq 24" /> は Proposition 3.4-3 の不等式と整合する。等号は成り立たない。</p>
                        <p className="mt-4">(2) <InlineMath math="[\mathbb{Z} : 2\mathbb{Z}] = 2" /> である。<InlineMath math="2\mathbb{Z}" /> の中で <InlineMath math="4\mathbb{Z}" /> の剰余類は <InlineMath math="4\mathbb{Z}" /> と <InlineMath math="2 + 4\mathbb{Z}" /> の 2 個なので、<InlineMath math="[2\mathbb{Z} : 4\mathbb{Z}] = 2" /> である。よって</p>
                        <BlockMath math="[\mathbb{Z} : 4\mathbb{Z}] = 4 = 2 \cdot 2 = [\mathbb{Z} : 2\mathbb{Z}]\,[2\mathbb{Z} : 4\mathbb{Z}]" />
                        <p className="mt-2">であり、Proposition 3.4-1 が確かめられた。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="S_3" /> の部分群 <InlineMath math="H = \langle (1\,2) \rangle" />、<InlineMath math="K = \langle (1\,2\,3) \rangle" />、<InlineMath math="L = \langle (1\,3) \rangle" /> について、<InlineMath math="|HK|" /> と <InlineMath math="|HL|" /> を求めよ。また、<InlineMath math="HK" /> と <InlineMath math="HL" /> が部分群であるかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 3.2-1 を使う。</p>
                        <p className="mt-4">(1) <InlineMath math="|H| = 2" />、<InlineMath math="|K| = 3" /> で、<InlineMath math="H \cap K" /> の位数は <InlineMath math="2" /> と <InlineMath math="3" /> の公約数なので <InlineMath math="1" /> である（Theorem 3.2-1）。よって <InlineMath math="|HK| = 2 \cdot 3/1 = 6" /> であり、<InlineMath math="HK = S_3" /> は部分群である。</p>
                        <p className="mt-4">(2) <InlineMath math="H \cap L = \{e\}" /> なので <InlineMath math="|HL| = 2 \cdot 2/1 = 4" /> である。<InlineMath math="4" /> は <InlineMath math="6" /> を割り切らないので、ラグランジュの定理より <InlineMath math="HL" /> は部分群でない。実際 <InlineMath math="HL = \{e, (1\,3), (1\,2), (1\,2)(1\,3)\} = \{e, (1\,2), (1\,3), (1\,3\,2)\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="G" /> を有限群、<InlineMath math="H, K" /> をその部分群とし、<InlineMath math="\gcd(|H|, |K|) = 1" /> とする。このとき <InlineMath math="H \cap K = \{e\}" /> であり、<InlineMath math="|HK| = |H||K|" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 2.4-1 より <InlineMath math="H \cap K" /> は部分群であり、<InlineMath math="H" /> と <InlineMath math="K" /> の部分群でもある。ラグランジュの定理（Theorem 3.2-1）より、<InlineMath math="|H \cap K|" /> は <InlineMath math="|H|" /> と <InlineMath math="|K|" /> をともに割り切る。<InlineMath math="\gcd(|H|, |K|) = 1" /> なので <InlineMath math="|H \cap K| = 1" />、すなわち <InlineMath math="H \cap K = \{e\}" /> である。</p>
                        <p className="mt-2">Proposition 3.2-1 より</p>
                        <BlockMath math="|HK| = \frac{|H||K|}{|H \cap K|} = |H||K|" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="H" /> を群 <InlineMath math="G" /> の部分群で <InlineMath math="[G : H] = 2" /> とする。すべての <InlineMath math="g \in G" /> について <InlineMath math="g^2 \in H" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g \in H" /> なら <InlineMath math="g^2 \in H" /> である。<InlineMath math="g \notin H" /> とする。指数が <InlineMath math="2" /> なので、左剰余類は <InlineMath math="H" /> と <InlineMath math="gH" /> の二つだけであり、<InlineMath math="gH = G \setminus H" /> である（Proposition 3.4-2）。</p>
                        <p className="mt-2"><InlineMath math="g^2 \notin H" /> と仮定すると、<InlineMath math="g^2 \in G \setminus H = gH" /> なので <InlineMath math="g^2 = gh" /> となる <InlineMath math="h \in H" /> がある。左から <InlineMath math="g^{-1}" /> を掛けると <InlineMath math="g = h \in H" /> となり、<InlineMath math="g \notin H" /> に矛盾する（Proposition 1.4-4）。よって <InlineMath math="g^2 \in H" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>単位元だけからなる群でない有限群 <InlineMath math="G" /> の部分群が <InlineMath math="\{e\}" /> と <InlineMath math="G" /> だけならば、<InlineMath math="|G|" /> は素数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G \neq \{e\}" /> なので、<InlineMath math="a \neq e" /> となる <InlineMath math="a \in G" /> がある。<InlineMath math="\langle a \rangle" /> は <InlineMath math="\{e\}" /> でない部分群なので（Proposition 2.2-1）、仮定より <InlineMath math="\langle a \rangle = G" /> であり、<InlineMath math="G" /> は位数 <InlineMath math="n = |G| \geq 2" /> の巡回群である。</p>
                        <p className="mt-2"><InlineMath math="n" /> が素数でないと仮定し、<InlineMath math="n = de" />（<InlineMath math="1 < d < n" />）と書く。<InlineMath math="a^d" /> の位数は Proposition 2.3-2 より <InlineMath math="n/\gcd(n, d) = n/d = e" /> であり、<InlineMath math="1 < e < n" /> である。よって <InlineMath math="\langle a^d \rangle" /> は位数 <InlineMath math="e" /> の部分群で（Proposition 2.3-1）、<InlineMath math="\{e\}" /> とも <InlineMath math="G" /> とも異なる。これは仮定に矛盾する。したがって <InlineMath math="|G|" /> は素数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
