import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_16_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>形式 <InlineMath math="(10, 14, 5)" /> の判別式を求め、簡約形式を求めよ。</p>
                    <ExerciseSolution>
                        <p>判別式は <InlineMath math="196 - 200 = -4" /> である。判別式 <InlineMath math="-4" /> の簡約形式は <InlineMath math="(1, 0, 1)" /> だけだから、この形式は <InlineMath math="x^2 + y^2" /> に同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>判別式 <InlineMath math="-23" /> の簡約形式をすべて求め、類数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a \leq \sqrt{23/3}" /> より <InlineMath math="a = 1, 2" /> である。<InlineMath math="b" /> は奇数である。条件を調べると <InlineMath math="(1, 1, 6)" />、<InlineMath math="(2, 1, 3)" />、<InlineMath math="(2, -1, 3)" /> が得られる。類数は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="1000" /> を2つの正の整数の平方の和として2通りに表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1000 = 10^2 + 30^2 = 18^2 + 26^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="45" />、<InlineMath math="99" />、<InlineMath math="490" /> のうち、2つの平方の和で表せるものを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="45 = 3^2 \cdot 5" /> は表せて <InlineMath math="6^2 + 3^2" /> である。<InlineMath math="99 = 3^2 \cdot 11" /> は <InlineMath math="11" /> が1回現れるので表せない。<InlineMath math="490 = 2 \cdot 5 \cdot 7^2" /> は表せて <InlineMath math="7^2 + 21^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="10 = 3^2 + 1^2" /> と <InlineMath math="31 = 5^2 + 2^2 + 1^2 + 1^2" /> から、恒等式を使って <InlineMath math="310" /> を4個の平方の和で表せ（Lemma 6.3-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = (3, 1, 0, 0)" />、<InlineMath math="b = (5, 2, 1, 1)" /> とする。<InlineMath math="z_1 = 17" />、<InlineMath math="z_2 = 1" />、<InlineMath math="z_3 = 2" />、<InlineMath math="z_4 = 4" /> となる。よって</p>
                        <BlockMath math="310 = 17^2 + 1^2 + 2^2 + 4^2" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="79" /> を4乗数の和で表すには、少なくとも <InlineMath math="19" /> 個が必要であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="79 < 81 = 3^4" /> だから、使えるのは <InlineMath math="1" /> と <InlineMath math="16" /> だけである。<InlineMath math="16" /> を <InlineMath math="j" /> 個使うと <InlineMath math="j \leq 4" /> で、個数は <InlineMath math="j + (79 - 16j) = 79 - 15 j" /> である。最小は <InlineMath math="j = 4" /> の <InlineMath math="19" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p>奇素数 <InlineMath math="p" /> が <InlineMath math="x^2 + 2 y^2" /> の形に表せる条件を求めよ。</p>
                    <ExerciseSolution>
                        <p>判別式 <InlineMath math="-8" /> の簡約形式は <InlineMath math="(1, 0, 2)" /> だけである。よって <InlineMath math="p" /> が表現される条件は、<InlineMath math="-8" /> が法 <InlineMath math="4p" /> の平方であることで、<InlineMath math="-2" /> が法 <InlineMath math="p" /> の平方剰余であることと同じである。第1・第2補充法則より、<InlineMath math="p \equiv 1, 3 \pmod 8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="4^k (8m + 7)" />（<InlineMath math="k, m \geq 0" />）の形の整数は、3個の平方の和で表せないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>平方数は法 <InlineMath math="8" /> で <InlineMath math="0, 1, 4" /> だから、3個の和は <InlineMath math="7" /> にならない。よって <InlineMath math="k = 0" /> は表せない。<InlineMath math="k \geq 1" /> で <InlineMath math="4^k (8m+7) = x^2 + y^2 + z^2" /> とする。左辺は <InlineMath math="4" /> で割れる。平方数は法 <InlineMath math="4" /> で <InlineMath math="0, 1" /> だから、<InlineMath math="x, y, z" /> はすべて偶数である。<InlineMath math="4" /> で割ると <InlineMath math="k" /> が1だけ小さい表示が得られる。<InlineMath math="k" /> に関する帰納法で矛盾する。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p>素数 <InlineMath math="p > 3" /> が <InlineMath math="x^2 + 3 y^2" /> の形に表せるのは、<InlineMath math="p \equiv 1 \pmod 3" /> のときに限ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>判別式 <InlineMath math="-12" /> の簡約形式は <InlineMath math="(1, 0, 3)" /> と <InlineMath math="(2, 2, 2)" /> である。後者は偶数しか表現しない。よって奇素数 <InlineMath math="p" /> が判別式 <InlineMath math="-12" /> の形式で表現されることと、<InlineMath math="x^2 + 3y^2" /> で表現されることは同値である。前者は <InlineMath math="-12 \equiv b^2 \pmod{4p}" /> が解をもつことと同じで、<InlineMath math="-3" /> が法 <InlineMath math="p" /> の平方剰余であることと同値である。相互法則より、これは <InlineMath math="p \equiv 1 \pmod 3" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p>素数 <InlineMath math="p" /> を2つの正の整数の平方の和に表す方法は、順序を除いてただ1通りであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p = 2" /> は明らかである。奇素数で <InlineMath math="p = a^2 + b^2 = c^2 + d^2" /> とする。<InlineMath math="a/b" /> と <InlineMath math="c/d" /> は法 <InlineMath math="p" /> で <InlineMath math="-1" /> の平方根だから、<InlineMath math="a/b \equiv \pm c/d" /> である。<InlineMath math="-c/d \equiv d/c" /> だから、必要なら <InlineMath math="c, d" /> を入れ替えて <InlineMath math="ad \equiv bc" /> とできる。このとき</p>
                        <BlockMath math="p^2 = (ac + bd)^2 + (ad - bc)^2" />
                        <p className="mt-2">で、<InlineMath math="p" /> は <InlineMath math="ad - bc" /> を割る。<InlineMath math="ac + bd > 0" /> より <InlineMath math="(ad - bc)^2 < p^2" /> だから <InlineMath math="ad = bc" /> である。<InlineMath math="a" /> と <InlineMath math="b" />、<InlineMath math="c" /> と <InlineMath math="d" /> は互いに素なので <InlineMath math="a = c" />、<InlineMath math="b = d" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
