import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_11_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\mathbb{F}_2" /> 上の 5 次のモニック既約多項式の個数と、<InlineMath math="\mathbb{F}_3" /> 上の 2 次のモニック既約多項式の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>公式により <InlineMath math="(2^5 - 2)/5 = 6" /> 個と <InlineMath math="(3^2 - 3)/2 = 3" /> 個である（Theorem 5.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="\mathbb{F}_3" /> 上の多項式 <InlineMath math="x^2 + x + 2" /> の位数を求め、原始多項式かどうかを答えよ。</p>
                    <ExerciseSolution>
                        <p>根を <InlineMath math="\alpha" /> とすると <InlineMath math="\alpha^2 = 2 \alpha + 1" />、<InlineMath math="\alpha^4 = 2" /> である。<InlineMath math="2 = -1" /> なので <InlineMath math="\alpha" /> の位数は <InlineMath math="8 = 3^2 - 1" /> で、原始多項式である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="\mathbb{F}_7" /> 上の長さ <InlineMath math="6" />、次元 <InlineMath math="3" /> のリード・ソロモン符号の最小距離と、訂正できる誤りの個数を答えよ。</p>
                    <ExerciseSolution>
                        <p>最小距離は <InlineMath math="n - k + 1 = 4" /> である。<InlineMath math="2 t < 4" /> より、訂正できる誤りは <InlineMath math="1" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{F}_q" /> 上の連立方程式 <InlineMath math="x_1 + x_2 + x_3 + x_4 = 0" />、<InlineMath math="x_1^2 + x_2^2 + x_3^2 + x_4^2 = 0" /> が非自明な解をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p>次数の和は <InlineMath math="1 + 2 = 3 < 4" /> なので、解の個数は標数 <InlineMath math="p" /> の倍数である（Theorem 5.3-1）。<InlineMath math="0" /> が解なので解は <InlineMath math="p \geq 2" /> 個以上あり、非自明な解がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="p" /> を奇素数とする。<InlineMath math="x^2 + y^2 = 1" /> の <InlineMath math="\mathbb{F}_p" /> における解の個数が <InlineMath math="p - \eta(-1)" />（<InlineMath math="\eta" /> はルジャンドル記号）であることを示し、<InlineMath math="p = 7" /> の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>個数は <InlineMath math="\displaystyle \sum_{a + b = 1} (1 + \eta(a))(1 + \eta(b))" /> である。<InlineMath math="\displaystyle \sum_a \eta(a) = 0" /> なので <InlineMath math="\displaystyle p + \sum_a \eta(a (1 - a))" /> となる。<InlineMath math="a \neq 0" /> で <InlineMath math="\eta(a - a^2) = \eta(a^{-1} - 1)" /> であり、<InlineMath math="a^{-1} - 1" /> は <InlineMath math="-1" /> 以外の値を 1 回ずつとる。よって和は <InlineMath math="-\eta(-1)" /> である。<InlineMath math="p = 7" /> では <InlineMath math="\eta(-1) = -1" /> なので <InlineMath math="8" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="p = 11" />、<InlineMath math="g = 2" /> のディフィー・ヘルマン鍵共有で、秘密の値を <InlineMath math="a = 4" />、<InlineMath math="b = 7" /> とする。送る値と共有鍵を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g^a = 2^4 \equiv 5" />、<InlineMath math="g^b = 2^7 \equiv 7 \pmod{11}" /> を送る。共有鍵は <InlineMath math="7^4 \equiv 3" />、同じく <InlineMath math="5^7 \equiv 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\displaystyle E = \bigcup_n \mathbb{F}_{p^{2^n}}" /> の任意の元 <InlineMath math="a" /> が、<InlineMath math="E" /> で平方根をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a \in \mathbb{F}_{p^{2^n}}" /> とする。<InlineMath math="x^2 - a" /> の根は <InlineMath math="\mathbb{F}_{p^{2^n}}" /> の高々 2 次の拡大に入る。2 次拡大は <InlineMath math="\mathbb{F}_{p^{2^{n+1}}}" /> なので、根は <InlineMath math="E" /> に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>整数 <InlineMath math="k \geq 1" /> に対して、<InlineMath math="\mathbb{F}_q" /> の元の <InlineMath math="k" /> 乗和 <InlineMath math="\displaystyle \sum_{x} x^k" /> は、<InlineMath math="q - 1" /> が <InlineMath math="k" /> を割れば <InlineMath math="-1" />、割らなければ <InlineMath math="0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k \geq 1" /> なので <InlineMath math="0^k = 0" /> である。<InlineMath math="q - 1 \mid k" /> なら、<InlineMath math="x \neq 0" /> で <InlineMath math="x^k = 1" /> なので、和は <InlineMath math="(q - 1) \cdot 1 = -1" /> である。そうでなければ、乗法群の生成元 <InlineMath math="g" /> について <InlineMath math="g^k \neq 1" /> である。和を <InlineMath math="S" /> とすると、<InlineMath math="x" /> を <InlineMath math="g x" /> に置き換えて <InlineMath math="S = g^k S" /> なので <InlineMath math="S = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p>任意の素数冪 <InlineMath math="q" /> と <InlineMath math="n \geq 1" /> に対して、<InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="n" /> 次モニック既約多項式が存在することを、個数の公式を評価して示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 1" /> は明らかなので <InlineMath math="n \geq 2" /> とし、<InlineMath math="m = \lfloor n/2 \rfloor" /> とする。公式の <InlineMath math="d = n" /> 以外の項は <InlineMath math="d \leq m" /> なので</p>
                        <BlockMath math="n N_n \geq q^n - \sum_{d=1}^{m} q^d" />
                        <p className="mt-2">である（Theorem 5.1-2）。右辺の和は <InlineMath math="q (q^m - 1)/(q - 1) \leq 2 (q^m - 1)" /> である。一方 <InlineMath math="q^n \geq q^{2 m} \geq 2 q^m" /> なので、<InlineMath math="n N_n > 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="\mathbb{F}_q" /> 上の線形符号 <InlineMath math="C = \lbrace c \in \mathbb{F}_q^n \mid H c^{T} = 0 \rbrace" /> の最小距離は、<InlineMath math="H" /> の列のうち一次従属な組の最小の本数に等しいことを示せ。ここで <InlineMath math="C \neq 0" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H" /> の列を <InlineMath math="h_1, \ldots, h_n" /> とする。<InlineMath math="c \in C" /> は <InlineMath math="\displaystyle \sum c_i h_i = 0" /> と同値である。<InlineMath math="0" /> でない <InlineMath math="c" /> の非零成分が <InlineMath math="w" /> 個なら、対応する <InlineMath math="w" /> 本の列は一次従属である。逆に <InlineMath math="w" /> 本の列が一次従属なら、非零成分が <InlineMath math="w" /> 個以下の <InlineMath math="0" /> でない <InlineMath math="c \in C" /> がある。よって非零成分の個数の最小値は、従属な列の最小本数に等しい。線形符号では、最小距離は <InlineMath math="0" /> でない符号語の非零成分の個数の最小値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
