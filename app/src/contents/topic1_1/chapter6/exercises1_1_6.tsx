import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_1_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>正方行列 <InlineMath math="A" /> の固有値と固有ベクトルの定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}" /> について、<InlineMath math="\mathbf{x} = \begin{pmatrix} 3 \\ -1 \end{pmatrix}" /> が固有ベクトルであるかを判定し、そうであれば固有値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{0}" /> でないベクトル <InlineMath math="\mathbf{x}" /> とスカラー <InlineMath math="\lambda" /> が <InlineMath math="A\mathbf{x} = \lambda\mathbf{x}" /> をみたすとき、<InlineMath math="\lambda" /> を <InlineMath math="A" /> の固有値、<InlineMath math="\mathbf{x}" /> を <InlineMath math="\lambda" /> に対する固有ベクトルという（Definition 6.1-1）。</p>
                        <p className="mt-2">計算すると</p>
                        <BlockMath math="A\mathbf{x} = \begin{pmatrix} 6 - 3 \\ 3 - 4 \end{pmatrix} = \begin{pmatrix} 3 \\ -1 \end{pmatrix} = 1 \cdot \mathbf{x}" />
                        <p className="mt-2">であり、<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> なので、<InlineMath math="\mathbf{x}" /> は固有値 <InlineMath math="1" /> に対する固有ベクトルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>正方行列の特性方程式とトレースの定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 5 & -2 \\ 4 & 1 \end{pmatrix}" /> の二つの固有値 <InlineMath math="\lambda_1, \lambda_2" /> について、<InlineMath math="\lambda_1 + \lambda_2" /> と <InlineMath math="\lambda_1\lambda_2" /> を、固有値を求めずに答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\det(A - \lambda I) = 0" /> を <InlineMath math="A" /> の特性方程式という（Definition 6.2-1）。対角成分の和 <InlineMath math="\mathrm{tr}(A) = a_{11} + \cdots + a_{nn}" /> をトレースという（Definition 6.2-2）。</p>
                        <p className="mt-2">Theorem 6.2-1 より、固有値の和はトレース、積は行列式に等しいので</p>
                        <BlockMath math="\begin{aligned} \lambda_1 + \lambda_2 &= \mathrm{tr}(A) = 5 + 1 = 6, \\ \lambda_1\lambda_2 &= \det(A) = 5 + 8 = 13 \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>正方行列の対角化の定義を述べよ。また、2 次正方行列 <InlineMath math="A" /> が固有値 <InlineMath math="2, 3" /> をもち、それぞれに対する固有ベクトルが <InlineMath math="\mathbf{p}_1, \mathbf{p}_2" /> であるとき、<InlineMath math="P = [\mathbf{p}_1, \mathbf{p}_2]" /> について <InlineMath math="P^{-1}AP" /> がどのような行列になるかを答えよ。</p>
                    <ExerciseSolution>
                        <p>正則行列 <InlineMath math="P" /> を用いて <InlineMath math="P^{-1}AP" /> を対角行列 <InlineMath math="D" /> にすることを、<InlineMath math="A" /> の対角化という（Definition 6.4-1）。</p>
                        <p className="mt-2">Theorem 6.4-1 より、固有ベクトルを並べた <InlineMath math="P" /> について、<InlineMath math="P^{-1}AP" /> は対応する固有値を同じ順に対角に並べた行列</p>
                        <BlockMath math="P^{-1}AP = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}" />
                        <p className="mt-2">になる。<InlineMath math="AP = [A\mathbf{p}_1, A\mathbf{p}_2] = [2\mathbf{p}_1, 3\mathbf{p}_2] = PD" /> の両辺に左から <InlineMath math="P^{-1}" /> を掛けたものと考えればよい（ここでは <InlineMath math="P" /> が正則であることを前提とする）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}" /> の固有値と、それぞれの固有値に対する固有ベクトルを求めよ。</p>
                    <ExerciseSolution>
                        <p>特性方程式（Definition 6.2-1）は</p>
                        <BlockMath math="\begin{aligned} \det(A - \lambda I) &= (3 - \lambda)(4 - \lambda) - 2 \\ &= \lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5) = 0 \end{aligned}" />
                        <p className="mt-2">なので、固有値は <InlineMath math="\lambda = 2, 5" /> である。和 <InlineMath math="7 = \mathrm{tr}(A)" />、積 <InlineMath math="10 = \det(A)" /> は Theorem 6.2-1 と整合する。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 2" />：<InlineMath math="(A - 2I)\mathbf{x} = \mathbf{0}" /> は <InlineMath math="x + 2y = 0" /> となるので、固有ベクトルは <InlineMath math="c\begin{pmatrix} 2 \\ -1 \end{pmatrix}" />（<InlineMath math="c \neq 0" />）である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 5" />：<InlineMath math="(A - 5I)\mathbf{x} = \mathbf{0}" /> は <InlineMath math="-2x + 2y = 0" />、<InlineMath math="x - y = 0" /> となるので、固有ベクトルは <InlineMath math="c\begin{pmatrix} 1 \\ 1 \end{pmatrix}" />（<InlineMath math="c \neq 0" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="A = \begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}" /> を対角化し、正則行列 <InlineMath math="P" />、その逆行列 <InlineMath math="P^{-1}" />、対角行列 <InlineMath math="P^{-1}AP" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>問題 6.4 の固有ベクトルを並べて <InlineMath math="P = \begin{pmatrix} 2 & 1 \\ -1 & 1 \end{pmatrix}" /> とおく。<InlineMath math="\det(P) = 2 + 1 = 3 \neq 0" /> なので <InlineMath math="P" /> は正則であり、Proposition 5.2-1 より</p>
                        <BlockMath math="P^{-1} = \frac{1}{3}\begin{pmatrix} 1 & -1 \\ 1 & 2 \end{pmatrix}" />
                        <p className="mt-2">である。Theorem 6.4-1 より <InlineMath math="P^{-1}AP = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}" /> である。実際、</p>
                        <BlockMath math="AP = \begin{pmatrix} 4 & 5 \\ -2 & 5 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}" />
                        <p className="mt-2">であり、<InlineMath math="AP = PD" /> の両辺に左から <InlineMath math="P^{-1}" /> を掛ければよい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}" /> について、正の整数 <InlineMath math="n" /> に対する <InlineMath math="A^n" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>問題 6.5 より <InlineMath math="A = PDP^{-1}" />（<InlineMath math="D = \mathrm{diag}(2, 5)" />）なので、<InlineMath math="A^n = PDP^{-1}PDP^{-1}\cdots PDP^{-1} = PD^nP^{-1}" /> である（Example 6.4-2 と同じ方法）。<InlineMath math="D^n = \mathrm{diag}(2^n, 5^n)" /> なので</p>
                        <BlockMath math="A^n = \frac{1}{3}\begin{pmatrix} 2 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 2^n & 0 \\ 0 & 5^n \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & 2 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 2^{n+1} + 5^n & -2^{n+1} + 2 \cdot 5^n \\ -2^n + 5^n & 2^n + 2 \cdot 5^n \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="n = 1" /> とすると <InlineMath math="\frac{1}{3}\begin{pmatrix} 9 & 6 \\ 3 & 12 \end{pmatrix} = A" /> となり、検算できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>次の 3 次正方行列を対角化せよ。正則行列 <InlineMath math="P" /> と対角行列 <InlineMath math="P^{-1}AP" /> を答えよ。</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}" />
                    <ExerciseSolution>
                        <p><InlineMath math="A - \lambda I" /> は上三角行列なので、Theorem 4.5-3 より特性方程式は <InlineMath math="(1 - \lambda)(2 - \lambda)(3 - \lambda) = 0" /> であり、固有値は <InlineMath math="1, 2, 3" /> である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 1" />：<InlineMath math="(A - I)\mathbf{x} = \mathbf{0}" /> は <InlineMath math="y = 0" />、<InlineMath math="y = 0" />、<InlineMath math="2z = 0" /> なので、<InlineMath math="\mathbf{p}_1 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}" /> が固有ベクトルである。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 2" />：<InlineMath math="(A - 2I)\mathbf{x} = \mathbf{0}" /> は <InlineMath math="-x + y = 0" />、<InlineMath math="z = 0" /> なので、<InlineMath math="\mathbf{p}_2 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}" /> が固有ベクトルである。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 3" />：<InlineMath math="(A - 3I)\mathbf{x} = \mathbf{0}" /> は <InlineMath math="-2x + y = 0" />、<InlineMath math="-y = 0" /> なので <InlineMath math="x = y = 0" /> であり、<InlineMath math="\mathbf{p}_3 = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}" /> が固有ベクトルである。</p>
                        <p className="mt-2"><InlineMath math="P = [\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3] = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}" /> は <InlineMath math="\det(P) = 1 \neq 0" /> で正則であり、Theorem 6.4-1 より <InlineMath math="P^{-1}AP = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>正則行列 <InlineMath math="A" /> の固有値 <InlineMath math="\lambda" /> は <InlineMath math="0" /> でなく、<InlineMath math="1/\lambda" /> は <InlineMath math="A^{-1}" /> の固有値であることを証明せよ。さらに、<InlineMath math="\lambda" /> に対する <InlineMath math="A" /> の固有ベクトルは、<InlineMath math="1/\lambda" /> に対する <InlineMath math="A^{-1}" /> の固有ベクトルでもあることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbf{x}" /> を <InlineMath math="\lambda" /> に対する固有ベクトルとすると、<InlineMath math="\mathbf{x} \neq \mathbf{0}" />、<InlineMath math="A\mathbf{x} = \lambda\mathbf{x}" /> である（Definition 6.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\lambda \neq 0" /> であること：<InlineMath math="\lambda = 0" /> なら <InlineMath math="A\mathbf{x} = \mathbf{0}" /> であり、両辺に左から <InlineMath math="A^{-1}" /> を掛けて <InlineMath math="\mathbf{x} = \mathbf{0}" /> となり矛盾する。</p>
                        <p className="mt-2"><InlineMath math="A\mathbf{x} = \lambda\mathbf{x}" /> の両辺に左から <InlineMath math="A^{-1}" /> を掛けると <InlineMath math="\mathbf{x} = \lambda A^{-1}\mathbf{x}" /> であり、<InlineMath math="\lambda \neq 0" /> で割って</p>
                        <BlockMath math="A^{-1}\mathbf{x} = \frac{1}{\lambda}\mathbf{x}" />
                        <p className="mt-2">を得る。<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> なので、<InlineMath math="1/\lambda" /> は <InlineMath math="A^{-1}" /> の固有値であり、<InlineMath math="\mathbf{x}" /> はそれに対する固有ベクトルである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> は対角化できないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>特性方程式は <InlineMath math="(1 - \lambda)^2 = 0" /> なので、<InlineMath math="A" /> の固有値は <InlineMath math="1" /> だけである。</p>
                        <p className="mt-2"><InlineMath math="P^{-1}AP = D" />（<InlineMath math="D" /> は対角行列、<InlineMath math="P" /> は正則）となる <InlineMath math="P" /> があったと仮定する。<InlineMath math="AP = PD" /> の第 <InlineMath math="j" /> 列を比べると、<InlineMath math="P" /> の第 <InlineMath math="j" /> 列 <InlineMath math="\mathbf{p}_j" /> と <InlineMath math="D" /> の <InlineMath math="(j, j)" /> 成分 <InlineMath math="d_j" /> について <InlineMath math="A\mathbf{p}_j = d_j\mathbf{p}_j" /> である。<InlineMath math="P" /> は正則なので <InlineMath math="\mathbf{p}_j \neq \mathbf{0}" /> であり（零ベクトルの列があれば行列式は <InlineMath math="0" />）、<InlineMath math="d_j" /> は <InlineMath math="A" /> の固有値である。よって <InlineMath math="d_1 = d_2 = 1" />、すなわち <InlineMath math="D = I" /> であり、</p>
                        <BlockMath math="A = PDP^{-1} = PIP^{-1} = I" />
                        <p className="mt-2">となる。これは <InlineMath math="A \neq I" /> に矛盾する。よって <InlineMath math="A" /> は対角化できない。</p>
                        <p className="mt-2">別の見方として、固有値 <InlineMath math="1" /> の固有ベクトルは <InlineMath math="(A - I)\mathbf{x} = \mathbf{0}" />、すなわち <InlineMath math="y = 0" /> をみたす <InlineMath math="c\begin{pmatrix} 1 \\ 0 \end{pmatrix}" /> だけであり、一次独立な固有ベクトルを 2 本とれないので Theorem 6.4-1 の条件をみたさない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>正方行列 <InlineMath math="A" /> について、次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\lambda" /> が <InlineMath math="A" /> の固有値で <InlineMath math="\mathbf{x}" /> がそれに対する固有ベクトルなら、任意の正の整数 <InlineMath math="k" /> について <InlineMath math="A^k\mathbf{x} = \lambda^k\mathbf{x}" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="A^2 = A" /> ならば、<InlineMath math="A" /> の固有値は <InlineMath math="0" /> または <InlineMath math="1" /> である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k = 1" /> は固有ベクトルの定義（Definition 6.1-1）である。<InlineMath math="A^k\mathbf{x} = \lambda^k\mathbf{x}" /> と仮定すると、積の結合法則とスカラー倍の性質（Theorem 2.2-1）より</p>
                        <BlockMath math="A^{k+1}\mathbf{x} = A(A^k\mathbf{x}) = A(\lambda^k\mathbf{x}) = \lambda^kA\mathbf{x} = \lambda^{k+1}\mathbf{x}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) <InlineMath math="\lambda" /> を固有値、<InlineMath math="\mathbf{x}" /> を対応する固有ベクトルとする。(1) と <InlineMath math="A^2 = A" /> より</p>
                        <BlockMath math="\lambda^2\mathbf{x} = A^2\mathbf{x} = A\mathbf{x} = \lambda\mathbf{x}" />
                        <p className="mt-2">なので <InlineMath math="(\lambda^2 - \lambda)\mathbf{x} = \mathbf{0}" /> である。<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> なので <InlineMath math="\lambda^2 - \lambda = 0" />、すなわち <InlineMath math="\lambda = 0" /> または <InlineMath math="1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
