import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_16_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>連立合同式 <InlineMath math="x \equiv 2 \pmod 5" />、<InlineMath math="x \equiv 3 \pmod 7" /> を解け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = 2 + 5t" /> を2番目の式に代入すると <InlineMath math="5t \equiv 1 \pmod 7" /> である。<InlineMath math="5^{-1} \equiv 3" /> より <InlineMath math="t \equiv 3" /> となる。よって <InlineMath math="x \equiv 17 \pmod{35}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="\phi(40)" /> と、カーマイケル関数の値 <InlineMath math="\lambda(40)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="40 = 8 \cdot 5" /> より <InlineMath math="\phi(40) = 4 \cdot 4 = 16" /> である。<InlineMath math="\lambda(8) = 2" />、<InlineMath math="\lambda(5) = 4" /> だから、<InlineMath math="\lambda(40)" /> はこの2つの最小公倍数の <InlineMath math="4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>原始根 <InlineMath math="2" /> の指数を使って、合同式 <InlineMath math="x^3 \equiv 5 \pmod{11}" /> を解け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2^4 = 16 \equiv 5" /> より、<InlineMath math="5" /> の指数は <InlineMath math="4" /> である。<InlineMath math="x = 2^k" /> とおくと <InlineMath math="3k \equiv 4 \pmod{10}" /> で、<InlineMath math="k \equiv 8" /> である。よって <InlineMath math="x \equiv 2^8 \equiv 3 \pmod{11}" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>合同式 <InlineMath math="x^2 \equiv 1 \pmod{360}" /> の解の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="360 = 8 \cdot 9 \cdot 5" /> である。各素数冪を法とする解の個数は、法 <InlineMath math="8" /> で <InlineMath math="4" /> 個、法 <InlineMath math="9" /> で <InlineMath math="2" /> 個、法 <InlineMath math="5" /> で <InlineMath math="2" /> 個である。中国剰余定理より、解は組に対応するので <InlineMath math="16" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p>合同式 <InlineMath math="x^2 \equiv -1 \pmod{125}" /> を、法 <InlineMath math="5" /> の解から持ち上げて解け。</p>
                    <ExerciseSolution>
                        <p>法 <InlineMath math="5" /> の解は <InlineMath math="x \equiv \pm 2" /> である。<InlineMath math="x = 2 + 5t" /> を法 <InlineMath math="25" /> で解くと <InlineMath math="t \equiv 1" /> で <InlineMath math="x \equiv 7" /> となる。次に <InlineMath math="x = 7 + 25s" /> とおくと</p>
                        <BlockMath math="(7 + 25 s)^2 + 1 \equiv 50 + 350 s \pmod{125}" />
                        <p className="mt-2">で、<InlineMath math="2 + 14 s \equiv 0 \pmod 5" /> より <InlineMath math="s \equiv 2" /> である。よって解は <InlineMath math="x \equiv 57, \, 68 \pmod{125}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p>法 <InlineMath math="98" /> の原始根を1つ示し、原始根の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="3" /> は法 <InlineMath math="7" /> の原始根で、<InlineMath math="3^6 = 729 \equiv 43 \pmod{49}" /> は <InlineMath math="1" /> でないから、法 <InlineMath math="49" /> の原始根である。<InlineMath math="3" /> は奇数だから、法 <InlineMath math="98" /> の原始根でもある。原始根の個数は <InlineMath math="\phi(\phi(98)) = \phi(42) = 12" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p>ベビーステップ・ジャイアントステップ法で、<InlineMath math="3^x \equiv 12 \pmod{17}" /> を解け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="3" /> の位数は <InlineMath math="16" /> で、<InlineMath math="m = 4" /> とする。<InlineMath math="3^j" />（<InlineMath math="0 \leq j < 4" />）は <InlineMath math="1, 3, 9, 10" /> である。<InlineMath math="3^4 \equiv 13" /> の逆元は <InlineMath math="4" /> である。<InlineMath math="12" /> に <InlineMath math="4" /> を順に掛けると <InlineMath math="12, 14, 5, 3" /> となり、3回掛けた値が <InlineMath math="3 = 3^1" /> である。よって <InlineMath math="x = 3 \cdot 4 + 1 = 13" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p><InlineMath math="p" /> を奇素数、<InlineMath math="n \geq 1" />、<InlineMath math="p \nmid a" /> とする。<InlineMath math="x^2 \equiv a \pmod{p^n}" /> が解をもつのは <InlineMath math="a" /> が法 <InlineMath math="p" /> の平方剰余であるときに限り、そのとき解はちょうど2個であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>解があれば、法 <InlineMath math="p" /> に落として <InlineMath math="a" /> は平方剰余である。逆に平方剰余とする。<InlineMath math="g" /> を法 <InlineMath math="p^n" /> の原始根とし、<InlineMath math="a \equiv g^k" /> とおく。<InlineMath math="g" /> は法 <InlineMath math="p" /> の原始根でもあるから、<InlineMath math="a" /> が平方剰余であることより <InlineMath math="k" /> は偶数である。<InlineMath math="x = g^j" /> とおくと、条件は</p>
                        <BlockMath math="2 j \equiv k \pmod{\phi(p^n)}" />
                        <p className="mt-2">となる。<InlineMath math="\phi(p^n)" /> と <InlineMath math="k" /> は偶数だから、<InlineMath math="j" /> は法 <InlineMath math="\phi(p^n)/2" /> でただ1つ定まる。よって法 <InlineMath math="\phi(p^n)" /> で2個の解がある。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="n \geq 3" /> とする。法 <InlineMath math="n" /> の既約剰余類すべての積は、原始根があるとき <InlineMath math="-1" />、ないとき <InlineMath math="1" /> に合同であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>原始根 <InlineMath math="g" /> があるとする。<InlineMath math="N = \phi(n)" /> は偶数で、積は <InlineMath math="g^{N(N-1)/2}" /> である。<InlineMath math="g^{N/2}" /> は巡回群のただ1つの位数 <InlineMath math="2" /> の元だから <InlineMath math="-1" /> である。<InlineMath math="N - 1" /> は奇数なので、積は <InlineMath math="-1" /> である。</p>
                        <p className="mt-2">原始根がないとする。有限アーベル群では、逆元と異なる元は対にして消えるので、積は <InlineMath math="x^2 = 1" /> を満たす元の積に等しい。この部分群 <InlineMath math="H" /> の位数は <InlineMath math="2^r" /> である。非巡回の場合は、Theorem 1.3-1 の証明のように位数 <InlineMath math="2" /> の元が2個以上あるから <InlineMath math="r \geq 2" /> である。<InlineMath math="H" /> の基底で表すと、各基底は積の中に <InlineMath math="2^{r-1}" /> 回現れる。<InlineMath math="r \geq 2" /> より偶数回だから、積は <InlineMath math="1" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="p" /> 進整数環 <InlineMath math="\mathbb{Z}_p" /> は整域であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = (x_1, x_2, \ldots) \neq 0" /> とする。<InlineMath math="x_{a+1} \neq 0" /> となる最小の <InlineMath math="a \geq 0" /> がある。このとき <InlineMath math="x_a" /> までは <InlineMath math="0" /> だから、<InlineMath math="x_{n+a}" /> は <InlineMath math="p^a" /> で割れる。<InlineMath math="u_n = x_{n+a}/p^a \bmod p^n" /> は整合的な列 <InlineMath math="u" /> を定め、<InlineMath math="x = p^a u" />、<InlineMath math="u_1 \neq 0" /> である。同様に <InlineMath math="y = p^b v" />（<InlineMath math="v_1 \neq 0" />）と書く。すると <InlineMath math="xy = p^{a+b} uv" /> で、<InlineMath math="p" /> は素数だから <InlineMath math="(uv)_1 = u_1 v_1 \neq 0" /> である。よって <InlineMath math="xy" /> の第 <InlineMath math="a+b+1" /> 成分は <InlineMath math="0" /> でなく、<InlineMath math="xy \neq 0" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
