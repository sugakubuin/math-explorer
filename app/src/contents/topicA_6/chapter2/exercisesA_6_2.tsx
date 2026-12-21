import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_6_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="\mathbb{F}_2" /> 上の生成行列 <InlineMath math="G = \begin{pmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 \end{pmatrix}" /> の符号 <InlineMath math="C" /> の符号語をすべて書き、最小距離を求めよ。</p>
                    <ExerciseSolution>
                        <p>情報 <InlineMath math="(a, b)" /> に対し、符号語は <InlineMath math="(a, b, a, a + b)" /> である。4 つの符号語は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} &0000, \quad 1011\ (a = 1, b = 0), \\ &0101\ (a = 0, b = 1), \quad 1110\ (a = b = 1) \end{aligned}" />
                        <p>0 でない符号語の重みは 3, 2, 3 で、線形符号の最小距離は最小重みに等しいので、<InlineMath math="d = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="\mathbb{F}_2" /> 上の組織的な生成行列 <InlineMath math="G = \begin{pmatrix} 1 & 0 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 1 \end{pmatrix}" /> の符号の検査行列 <InlineMath math="H" /> を求め、最小距離を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G = (I_3 \mid A)" />、<InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}" /> とすると、検査行列は <InlineMath math="H = (A^{\top} \mid I_2)" /> である。</p>
                        <BlockMath math="H = \begin{pmatrix} 1 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 0 & 1 \end{pmatrix}" />
                        <p><InlineMath math="H" /> の列は <InlineMath math="(1,1), (1,0), (0,1), (1,0), (0,1)" /> で、零列はなく、第 2 列と第 4 列が等しい。したがって、<InlineMath math="d = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>問題 2 の検査行列 <InlineMath math="H" /> で、受信語 <InlineMath math="y = (1, 1, 0, 1, 1)" /> のシンドロームを求め、誤りの位置を絞り込め。</p>
                    <ExerciseSolution>
                        <p>シンドロームは、<InlineMath math="H y^{\top} = (1 + 1 + 0 + 1 + 0,\ 1 + 0 + 0 + 0 + 1)^{\top} = (1, 0)^{\top}" /> である。</p>
                        <p>これは <InlineMath math="H" /> の第 2 列と第 4 列に一致する。誤りが 1 個なら、位置は 2 か 4 のどちらかで、<InlineMath math="d = 2" /> なので、1 つには絞れない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>検査行列の第 <InlineMath math="j" /> 列が、<InlineMath math="j" /> の 2 進表示（<InlineMath math="1 \le j \le 7" />）である <InlineMath math="[7, 4]" /> ハミング符号で、受信語 <InlineMath math="y = (0, 1, 1, 0, 0, 0, 1)" /> を復号せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y" /> の 1 の位置は 2, 3, 7 で、シンドロームは、それぞれの 2 進表示 <InlineMath math="010, 011, 111" /> の和である。</p>
                        <BlockMath math="010 + 011 + 111 = 110" />
                        <p>これは 6 の 2 進表示なので、誤りは位置 6 にある。位置 6 を反転して、<InlineMath math="(0, 1, 1, 0, 0, 1, 1)" /> と復号される。実際、1 の位置 2, 3, 6, 7 の和は <InlineMath math="010 + 011 + 110 + 111 = 000" /> で、符号語である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>長さ 3 の 2 元繰り返し符号 <InlineMath math="C = \{000, 111\}" /> の重み多項式 <InlineMath math="W_C(x, y) = x^3 + y^3" /> から、マクウィリアムズの恒等式を使って、双対符号の重み多項式を求めよ。</p>
                    <ExerciseSolution>
                        <p>マクウィリアムズの恒等式は、<InlineMath math="W_{C^{\perp}}(x, y) = \dfrac{1}{|C|} W_C(x + y, x - y)" /> である。<InlineMath math="|C| = 2" /> なので、次のようになる。</p>
                        <BlockMath math="W_{C^{\perp}}(x, y) = \tfrac{1}{2}\bigl( (x + y)^3 + (x - y)^3 \bigr) = x^3 + 3xy^2" />
                        <p>双対符号は、重み 0 が 1 個、重み 2 が 3 個の符号で、長さ 3 の偶数重み符号 <InlineMath math="[3, 2, 2]" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="[7, 4]" /> ハミング符号について、剰余類（コセット）の個数と、各コセットの大きさを求めよ。また、重み 1 以下の語の個数と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="[n, k]" /> 符号の剰余類は <InlineMath math="2^{n-k}" /> 個で、各剰余類は <InlineMath math="2^k" /> 個の語からなる。<InlineMath math="n = 7,\ k = 4" /> では、剰余類は <InlineMath math="2^3 = 8" /> 個で、各 16 語である（合計 <InlineMath math="8 \times 16 = 128 = 2^7" />）。</p>
                        <p>重み 1 以下の語は、<InlineMath math="1 + 7 = 8" /> 個で、剰余類の個数に等しい。つまり、各剰余類に、重み 1 以下の語がちょうど 1 つ含まれる（完全符号）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>検査行列 <InlineMath math="H = \begin{pmatrix} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 1 & 1 \end{pmatrix}" /> の <InlineMath math="\mathbb{F}_2" /> 上の符号の、次元と最小距離を求めよ。</p>
                    <ExerciseSolution>
                        <p>第 1, 2, 6 列が単位行列をなすので、<InlineMath math="H" /> の階数は 3 である。したがって、次元は <InlineMath math="6 - 3 = 3" /> である。</p>
                        <p><InlineMath math="H" /> の列は、<InlineMath math="(1,0,0), (0,1,0), (1,1,0), (1,0,1), (0,1,1), (0,0,1)" /> で、零列はなく、どの 2 列も異なるので、<InlineMath math="d \ge 3" /> である。一方、第 1, 2, 3 列の和は 0 なので、<InlineMath math="d \le 3" /> である。したがって、<InlineMath math="d = 3" /> で、<InlineMath math="[6, 3, 3]" /> 符号である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>線形符号 <InlineMath math="C" /> の最小距離は、0 でない符号語の最小重みに等しいことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>最小重みを <InlineMath math="w" />、最小距離を <InlineMath math="d" /> とする。異なる符号語 <InlineMath math="c, c'" /> について、<InlineMath math="c - c'" /> は 0 でない符号語（線形性）で、<InlineMath math="d(c, c') = \mathrm{wt}(c - c') \ge w" /> である。したがって、<InlineMath math="d \ge w" /> である。</p>
                        <p>逆に、重み <InlineMath math="w" /> の符号語 <InlineMath math="c_0" /> をとると、<InlineMath math="0 \in C" /> と <InlineMath math="c_0" /> の距離は <InlineMath math="\mathrm{wt}(c_0) = w" /> で、<InlineMath math="d \le w" /> である。よって <InlineMath math="d = w" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>検査行列 <InlineMath math="H" /> の線形符号 <InlineMath math="C = \{ c \mid H c^{\top} = 0 \}" /> について、最小距離 <InlineMath math="d" /> は、<InlineMath math="H" /> の 1 次従属な列の最小個数に等しいことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>1 次従属な列の最小個数を <InlineMath math="r" /> とする。</p>
                        <p>重み <InlineMath math="w" /> の符号語 <InlineMath math="c" /> をとり、その非零の座標を <InlineMath math="j_1, \ldots, j_w" /> とすると、<InlineMath math="\displaystyle H c^{\top} = \sum_i c_{j_i} h_{j_i} = 0" />（<InlineMath math="h_j" /> は <InlineMath math="H" /> の第 <InlineMath math="j" /> 列）である。係数 <InlineMath math="c_{j_i}" /> はすべて 0 でないので、これは <InlineMath math="w" /> 個の列の自明でない 1 次従属関係である。したがって、<InlineMath math="r \le w" /> で、特に最小重み <InlineMath math="d" /> について <InlineMath math="r \le d" /> である。</p>
                        <p>逆に、<InlineMath math="r" /> 個の列 <InlineMath math="h_{j_1}, \ldots, h_{j_r}" /> が 1 次従属であるとする。最小性から、これらの 1 次従属関係の係数 <InlineMath math="a_i" /> は、すべて 0 でない。座標 <InlineMath math="j_i" /> に <InlineMath math="a_i" /> を置き、他を 0 とした語 <InlineMath math="c" /> は、<InlineMath math="H c^{\top} = 0" /> を満たす 0 でない符号語で、重みは <InlineMath math="r" /> である。したがって、<InlineMath math="d \le r" /> である。以上から、<InlineMath math="d = r" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>2 元ハミング符号 <InlineMath math="\mathrm{Ham}(m)" />（長さ <InlineMath math="n = 2^m - 1" />、検査行列は 0 でない <InlineMath math="m" /> 次元ベクトルをすべて列に並べたもの）が完全符号であること、すなわち、半径 1 の球が <InlineMath math="\mathbb{F}_2^{\,n}" /> を互いに交わらずに覆うことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H" /> の列は、0 でなく互いに異なるので、最小距離は 3 以上である（問題 9）。したがって、半径 1 の球は互いに交わらない。</p>
                        <p>符号の次元は <InlineMath math="k = n - m" /> で、語数は <InlineMath math="2^{n-m}" /> である。各球は <InlineMath math="1 + n = 2^m" /> 個の語を含むので、球の合計は <InlineMath math="2^{n-m} \cdot 2^m = 2^n" /> 個で、<InlineMath math="\mathbb{F}_2^{\,n}" /> の語数に等しい。互いに交わらない球の合計が全体に等しいので、球は全体を覆う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
