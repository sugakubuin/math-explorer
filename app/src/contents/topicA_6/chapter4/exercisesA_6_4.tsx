import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_6_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="\mathbb{F}_2" /> 上で、<InlineMath math="g = x^3 + x + 1" /> が <InlineMath math="x^7 + 1" /> を割り切ることを確かめ、<InlineMath math="g" /> を生成多項式とする長さ 7 の巡回符号の次元を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^7 + 1" /> を <InlineMath math="g" /> で割ると、次のように割り切れる。</p>
                        <BlockMath math="x^7 + 1 = (x^3 + x + 1)(x^4 + x^2 + x + 1)" />
                        <p>右辺を展開すると、<InlineMath math="x^7 + x^5 + x^4 + x^3 + x^5 + x^3 + x^2 + x + x^4 + x^2 + x + 1 = x^7 + 1" /> である。次元は <InlineMath math="7 - \deg g = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>問題 1 の符号で、情報 <InlineMath math="1100" />（<InlineMath math="m(x) = 1 + x" />）を系統的に符号化せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^3 m(x) = x^3 + x^4" /> を <InlineMath math="g" /> で割る。<InlineMath math="x^3 \equiv x + 1" />、<InlineMath math="x^4 \equiv x^2 + x \pmod g" /> なので、<InlineMath math="x^3 + x^4 \equiv (x + 1) + (x^2 + x) = x^2 + 1" /> である。</p>
                        <p>符号語は <InlineMath math="c = x^3 m + (x^2 + 1) = 1 + x^2 + x^3 + x^4" />、すなわち <InlineMath math="1011100" /> である。実際、<InlineMath math="(x + 1) g = x^4 + x^3 + x^2 + 1" /> で、<InlineMath math="g" /> の倍数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>問題 1 の符号の検査多項式 <InlineMath math="h = (x^7 + 1)/g" /> を求め、<InlineMath math="h" /> が <InlineMath math="x^7 + 1" /> の因数であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>問題 1 の分解から、<InlineMath math="h = x^4 + x^2 + x + 1" /> である。<InlineMath math="g h = x^7 + 1" /> なので、<InlineMath math="h" /> は <InlineMath math="x^7 + 1" /> の因数である。また、<InlineMath math="h = (x + 1)(x^3 + x^2 + 1)" /> と因数分解できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>問題 1 の符号の符号語 <InlineMath math="1011100" /> の位置 5 に誤りが入り、<InlineMath math="y = 1011110" /> が受信された。シンドローム <InlineMath math="y(x) \bmod g(x)" /> を求め、誤りの位置を見つけよ。</p>
                    <ExerciseSolution>
                        <p>位置 <InlineMath math="i" /> の単項式 <InlineMath math="x^i" /> のシンドロームを、<InlineMath math="x^3 \equiv x + 1" /> を使って求める。<InlineMath math="x^4 \equiv x^2 + x" />、<InlineMath math="x^5 \equiv x^3 + x^2 \equiv x^2 + x + 1" /> である。</p>
                        <p><InlineMath math="y = c + x^5" /> で、符号語 <InlineMath math="c" /> は <InlineMath math="g" /> で割り切れる。したがって、シンドロームは <InlineMath math="x^5 \bmod g = x^2 + x + 1" /> である。位置 <InlineMath math="0, \ldots, 6" /> の単項式のシンドロームは、<InlineMath math="1,\ x,\ x^2,\ x + 1,\ x^2 + x,\ x^2 + x + 1,\ x^2 + 1" /> と、すべて異なるので、<InlineMath math="x^2 + x + 1" /> に対応する位置 5 に誤りがある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="q = 2" />、<InlineMath math="n = 15" /> で、円分類 <InlineMath math="C_s = \{ s \cdot 2^j \bmod 15 \}" /> を、<InlineMath math="s = 0, 1, 3, 5, 7" /> について求めよ。また、長さ 15 の 2 元巡回符号の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>それぞれ、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} C_0 &= \{0\}, & C_1 &= \{1, 2, 4, 8\}, & C_3 &= \{3, 6, 12, 9\}, \\ C_5 &= \{5, 10\}, & C_7 &= \{7, 14, 13, 11\} & & \end{aligned}" />
                        <p>これらは、<InlineMath math="\mathbb{Z}/15" /> を 5 個に分割する。巡回符号は、円分類の和集合（空集合も含む）で決まるので、<InlineMath math="2^5 = 32" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="n = 7" />、<InlineMath math="q = 2" /> で、原始 7 乗根 <InlineMath math="\alpha" /> をとる。根の集合が <InlineMath math="Z = \{0, 1, 2, 4\}" /> の巡回符号と、<InlineMath math="Z = \{3, 5, 6\}" /> の巡回符号の次元を求めよ。</p>
                    <ExerciseSolution>
                        <p>巡回符号の次元は <InlineMath math="n - |Z|" /> である。<InlineMath math="Z = \{0, 1, 2, 4\}" /> では <InlineMath math="7 - 4 = 3" />、<InlineMath math="Z = \{3, 5, 6\}" /> では <InlineMath math="7 - 3 = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="x^9 + 1" /> を <InlineMath math="\mathbb{F}_2" /> 上で既約因数に分解し、長さ 9 の 2 元巡回符号の個数を求めよ。ただし、<InlineMath math="x^9 + 1 = (x^3 + 1)(x^6 + x^3 + 1)" /> と、<InlineMath math="x^6 + x^3 + 1" /> が <InlineMath math="\mathbb{F}_2" /> 上で既約であることを使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^3 + 1 = (x + 1)(x^2 + x + 1)" /> なので、<InlineMath math="x^9 + 1 = (x + 1)(x^2 + x + 1)(x^6 + x^3 + 1)" /> で、既約因数は 3 個である。</p>
                        <p>生成多項式は、モニックな因数の積（1 を含む）なので、<InlineMath math="2^3 = 8" /> 通りで、長さ 9 の 2 元巡回符号は 8 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="\mathbb{F}_q^{\,n}" /> の線形部分空間 <InlineMath math="C" /> が巡回符号（巡回シフトで閉じている）であることは、<InlineMath math="C" /> に対応する多項式の集合が、環 <InlineMath math="\mathbb{F}_q[x]/(x^n - 1)" /> のイデアルであることと同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>符号語 <InlineMath math="c = (c_0, \ldots, c_{n-1})" /> を <InlineMath math="c(x) = \sum c_i x^i" /> と同一視する。<InlineMath math="x^n = 1" /> の環で、<InlineMath math="x\,c(x) = \sum c_i x^{i+1} = c_{n-1} + c_0 x + \cdots + c_{n-2} x^{n-1}" /> は、<InlineMath math="c" /> を右に 1 つ巡回シフトした語に対応する。</p>
                        <p>(⇒) <InlineMath math="C" /> が巡回シフトで閉じていれば、<InlineMath math="x\,c(x) \in C" /> で、くり返して、<InlineMath math="x^j c(x) \in C" /> である。線形性から、任意の多項式 <InlineMath math="f(x) = \sum f_j x^j" /> について、<InlineMath math="f(x) c(x) = \sum f_j x^j c(x) \in C" /> で、<InlineMath math="C" /> はイデアルである。</p>
                        <p>(⇐) <InlineMath math="C" /> がイデアルなら、<InlineMath math="x\,c(x) \in C" /> で、<InlineMath math="C" /> は巡回シフトで閉じる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>巡回符号 <InlineMath math="C \ne 0" /> の、次数が最小の 0 でないモニック多項式を <InlineMath math="g" /> とする。<InlineMath math="g \mid x^n - 1" /> であることを証明せよ。ここで、<InlineMath math="C" /> は、環 <InlineMath math="\mathbb{F}_q[x]/(x^n - 1)" /> のイデアルとみなす。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^n - 1" /> を <InlineMath math="g" /> で割り、<InlineMath math="x^n - 1 = u g + r" />（<InlineMath math="\deg r < \deg g" />）とする。環 <InlineMath math="\mathbb{F}_q[x]/(x^n - 1)" /> では <InlineMath math="x^n - 1 = 0" /> なので、<InlineMath math="r = -u g" /> である。<InlineMath math="C" /> はイデアルなので、<InlineMath math="u g \in C" /> で、<InlineMath math="r = -ug \in C" /> である。</p>
                        <p><InlineMath math="r" /> は <InlineMath math="C" /> の元で、次数が <InlineMath math="\deg g" /> より小さい。<InlineMath math="g" /> の次数の最小性から、<InlineMath math="r = 0" /> である。したがって、<InlineMath math="g \mid x^n - 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>長さ <InlineMath math="n" />（奇数）の 2 元巡回符号 <InlineMath math="C = (g)" /> について、<InlineMath math="(x + 1) \mid g" /> であることは、<InlineMath math="C" /> のすべての符号語の重みが偶数であることと同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>符号語 <InlineMath math="c(x) = \sum c_i x^i" /> について、<InlineMath math="c(1) = \sum c_i" /> は、<InlineMath math="\mathbb{F}_2" /> の元として、重みの偶奇に等しい。したがって、重みが偶数であることは、<InlineMath math="c(1) = 0" /> と同値である。</p>
                        <p>(⇒) <InlineMath math="(x + 1) \mid g" /> なら、<InlineMath math="g(1) = 0" /> で、符号語 <InlineMath math="c = u g" /> について <InlineMath math="c(1) = u(1) g(1) = 0" /> である。したがって、すべての重みは偶数である。</p>
                        <p>(⇐) すべての符号語の重みが偶数なら、符号語 <InlineMath math="g" /> について <InlineMath math="g(1) = 0" /> で、<InlineMath math="x + 1" /> は <InlineMath math="g" /> を割り切る（因数定理）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
