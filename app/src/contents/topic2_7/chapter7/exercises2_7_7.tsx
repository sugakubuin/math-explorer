import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="\gcd(a, n) = 1" /> のとき、<InlineMath math="n" /> を法とする <InlineMath math="a" /> の位数の定義と、原始根の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>位数は、<InlineMath math="a^k \equiv 1 \pmod n" /> を満たす最小の正の整数 <InlineMath math="k" /> である（Definition 7.1-1）。位数が <InlineMath math="\phi(n)" /> に等しい整数を、<InlineMath math="n" /> を法とする原始根という（Definition 7.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>奇素数 <InlineMath math="p" /> に対するルジャンドル記号の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> で割れない <InlineMath math="a" /> について、<InlineMath math="x^2 \equiv a \pmod p" /> が解をもてば <InlineMath math="1" />、もたなければ <InlineMath math="-1" /> とし、<InlineMath math="p \mid a" /> ならば <InlineMath math="0" /> とする（Definition 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>相異なる奇素数 <InlineMath math="p, q" /> に対する平方剰余の相互法則を述べよ。</p>
                    <ExerciseSolution>
                        <p>次の等式が成り立つ（Theorem 7.3-1）。</p>
                        <BlockMath math="\left( \frac{p}{q} \right) \left( \frac{q}{p} \right) = (-1)^{\frac{p-1}{2} \cdot \frac{q-1}{2}}" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="13" /> を法とする <InlineMath math="2" /> の位数を求め、<InlineMath math="13" /> の原始根の個数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2" /> の位数は <InlineMath math="\phi(13) = 12" /> の約数である。<InlineMath math="2^4 \equiv 3" />、<InlineMath math="2^6 \equiv 12" /> で、どちらも <InlineMath math="1" /> でないので、位数は <InlineMath math="12" /> の真の約数ではない。よって位数は <InlineMath math="12" /> で、<InlineMath math="2" /> は原始根である。</p>
                        <p>Theorem 7.1-1 より、原始根の個数は <InlineMath math="\phi(12) = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>ルジャンドル記号 <InlineMath math="\left( \dfrac{-1}{43} \right)" />、<InlineMath math="\left( \dfrac{2}{43} \right)" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="43 \equiv 3 \pmod 4" /> なので、Corollary 7.2-1 より <InlineMath math="-1" /> の記号は <InlineMath math="-1" /> である。</p>
                        <p><InlineMath math="43 \equiv 3 \pmod 8" /> なので、Theorem 7.2-2 より <InlineMath math="2" /> の記号は <InlineMath math="-1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>合同方程式 <InlineMath math="x^2 \equiv 21 \pmod{101}" /> が解をもつかどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 7.2-1 より <InlineMath math="\left( \dfrac{21}{101} \right) = \left( \dfrac{3}{101} \right) \left( \dfrac{7}{101} \right)" /> である。<InlineMath math="101 \equiv 1 \pmod 4" /> なので、相互法則により上下を入れ替えられる。</p>
                        <p><InlineMath math="101 \equiv 2 \pmod 3" /> より第1因子は <InlineMath math="\left( \dfrac{2}{3} \right) = -1" /> である。<InlineMath math="101 \equiv 3 \pmod 7" /> より第2因子は <InlineMath math="\left( \dfrac{3}{7} \right) = -1" /> である。</p>
                        <p>積は <InlineMath math="1" /> なので、解をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>原始根を利用して、<InlineMath math="x^3 \equiv 1 \pmod{19}" /> の解の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>原始根 <InlineMath math="g" /> をとり <InlineMath math="x \equiv g^j" />（<InlineMath math="0 \leq j < 18" />）とおく。<InlineMath math="x^3 \equiv 1" /> は <InlineMath math="3j \equiv 0 \pmod{18}" />、すなわち <InlineMath math="j \equiv 0 \pmod 6" /> と同値である。<InlineMath math="j = 0, 6, 12" /> なので、解は3個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="p" /> を素数とする。原始根を用いて、次を証明せよ。正の整数 <InlineMath math="k" /> が <InlineMath math="p - 1" /> で割り切れないならば、<InlineMath math="p" /> は和 <InlineMath math="1^k + 2^k + \cdots + (p-1)^k" /> を割り切る。</p>
                    <ExerciseSolution>
                        <p>原始根 <InlineMath math="g" /> をとると、<InlineMath math="1, g, \ldots, g^{p-2}" /> は <InlineMath math="0" /> 以外の剰余類を1回ずつ与える。和を <InlineMath math="S" /> とすると、<InlineMath math="\displaystyle S \equiv \sum_{j=0}^{p-2} g^{jk}" /> である。</p>
                        <p><InlineMath math="g^k" /> を掛けると、<InlineMath math="\{ 1, \ldots, p-1 \}" /> に <InlineMath math="g" /> を掛けても全体は変わらないので、<InlineMath math="g^k S \equiv S" /> となる。よって <InlineMath math="(g^k - 1) S \equiv 0 \pmod p" /> である。<InlineMath math="p - 1" /> は <InlineMath math="k" /> を割り切らないので、Proposition 7.1-1 (1) より <InlineMath math="g^k \not\equiv 1" /> である。したがって <InlineMath math="S \equiv 0" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="p \equiv 1 \pmod 4" /> となる素数は無限に存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>そのような素数が <InlineMath math="p_1, \ldots, p_r" /> だけであるとし、<InlineMath math="N = (2 p_1 \cdots p_r)^2 + 1" /> とおく。<InlineMath math="N" /> は <InlineMath math="1" /> より大きい奇数なので、奇素数の約数 <InlineMath math="q" /> をもつ。</p>
                        <p><InlineMath math="(2 p_1 \cdots p_r)^2 \equiv -1 \pmod q" /> なので、<InlineMath math="-1" /> は <InlineMath math="q" /> の平方剰余である。Corollary 7.2-1 より <InlineMath math="q \equiv 1 \pmod 4" /> となる。しかし <InlineMath math="q" /> は <InlineMath math="N" /> を割り、<InlineMath math="p_i" /> で <InlineMath math="N" /> を割ると <InlineMath math="1" /> 余るので、<InlineMath math="q" /> はどの <InlineMath math="p_i" /> とも異なる。これは仮定に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="p" /> を <InlineMath math="p \equiv 3 \pmod 4" /> となる素数とし、<InlineMath math="a" /> を <InlineMath math="p" /> の平方剰余とする。<InlineMath math="x = a^{(p+1)/4}" /> が <InlineMath math="x^2 \equiv a \pmod p" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p \equiv 3 \pmod 4" /> なので <InlineMath math="(p+1)/4" /> は整数である。次が成り立つ。</p>
                        <BlockMath math="x^2 \equiv a^{(p+1)/2} = a \cdot a^{(p-1)/2} \pmod p" />
                        <p><InlineMath math="a" /> は平方剰余なので、オイラーの規準（Theorem 7.2-1）より <InlineMath math="a^{(p-1)/2} \equiv 1" /> である。よって <InlineMath math="x^2 \equiv a" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
