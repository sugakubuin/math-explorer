import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_16_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="1105 = 5 \cdot 13 \cdot 17" /> がカーマイケル数であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>相異なる素数の積である。<InlineMath math="n - 1 = 1104" /> は <InlineMath math="4" />、<InlineMath math="12" />、<InlineMath math="16" /> のすべてで割れる。コルセルトの判定法より、<InlineMath math="1105" /> はカーマイケル数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="n = 221" /> に、底 <InlineMath math="137" /> でミラー・ラビンテストを行え。<InlineMath math="137^{55} \equiv 188 \pmod{221}" /> を使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n - 1 = 220 = 4 \cdot 55" /> である。<InlineMath math="a^{55} \equiv 188" /> は <InlineMath math="\pm 1" /> でない。2乗すると <InlineMath math="188^2 \equiv 205" /> で、<InlineMath math="-1" /> でない。よって <InlineMath math="221" /> は合成数と判定される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>フェルマーの方法で <InlineMath math="5959" /> を分解せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="78^2 - 5959 = 125" />、<InlineMath math="79^2 - 5959 = 282" /> は平方数でない。<InlineMath math="80^2 - 5959 = 441 = 21^2" /> である。よって <InlineMath math="5959 = (80 - 21)(80 + 21) = 59 \cdot 101" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>RSA の法 <InlineMath math="n = 2021" /> と <InlineMath math="\phi(n) = 1932" /> が知られたとする。<InlineMath math="n" /> を素因数分解せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = pq" /> とすると <InlineMath math="p + q = n - \phi(n) + 1 = 90" /> である。<InlineMath math="(p - q)^2 = 90^2 - 4 \cdot 2021 = 16" /> より <InlineMath math="p - q = 4" /> である。よって <InlineMath math="p = 47" />、<InlineMath math="q = 43" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="(X+1)^n \equiv X^n + 1 \pmod n" /> が、<InlineMath math="n = 5" /> で成り立ち、<InlineMath math="n = 4" /> で成り立たないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 5" /> の中間の係数は <InlineMath math="5, 10, 10, 5" /> で、すべて <InlineMath math="5" /> の倍数である。<InlineMath math="n = 4" /> では中間の係数が <InlineMath math="4, 6, 4" /> で、<InlineMath math="X^2" /> の係数 <InlineMath math="6 \equiv 2 \pmod 4" /> が残る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="x_0 = 2" />、<InlineMath math="f(x) = x^2 + 1" /> の rho 法で <InlineMath math="1387" /> の因数を求めよ。</p>
                    <ExerciseSolution>
                        <p>列は <InlineMath math="2, 5, 26, 677, 620, 202, 582" /> である。<InlineMath math="\gcd(x_{2i} - x_i, 1387)" /> は、<InlineMath math="i = 1" /> と <InlineMath math="2" /> では <InlineMath math="1" /> である。<InlineMath math="i = 3" /> では <InlineMath math="x_6 - x_3 = -95" /> で、最大公約数は <InlineMath math="19" /> である。よって <InlineMath math="1387 = 19 \cdot 73" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="10^6" /> 個の値から一様に <InlineMath math="k = 2000" /> 回選ぶとき、重複が起こる確率が <InlineMath math="0.86" /> 以上であることを示せ。<InlineMath math="e^{-1.999} < 0.14" /> を使ってよい。</p>
                    <ExerciseSolution>
                        <p>すべて異なる確率は、次の値以下である。</p>
                        <BlockMath math="\exp \left( - \frac{2000 \cdot 1999}{2 \cdot 10^6} \right) = e^{-1.999}" />
                        <p className="mt-2">これは <InlineMath math="0.14" /> より小さいので、重複が起こる確率は <InlineMath math="0.86" /> 以上である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="6k+1" />、<InlineMath math="12k+1" />、<InlineMath math="18k+1" /> がすべて素数ならば、その積はカーマイケル数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>3つの素数は相異なる。積を <InlineMath math="n" /> とすると、展開して</p>
                        <BlockMath math="n = 1296 k^3 + 396 k^2 + 36 k + 1" />
                        <p className="mt-2">である。<InlineMath math="n - 1 = 36 k (36 k^2 + 11 k + 1)" /> は <InlineMath math="36k" /> で割れるので、<InlineMath math="6k" />、<InlineMath math="12k" />、<InlineMath math="18k" /> のすべてで割れる。コルセルトの判定法より、<InlineMath math="n" /> はカーマイケル数である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="n" /> と互いに素なある <InlineMath math="b" /> が <InlineMath math="b^{n-1} \not\equiv 1 \pmod n" /> を満たすとする。<InlineMath math="n" /> と互いに素な剰余類のうち、少なくとも半分は、同じく <InlineMath math="a^{n-1} \not\equiv 1" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> を法 <InlineMath math="n" /> の既約剰余類の群とし、<InlineMath math="H = \{ a \in G \mid a^{n-1} = 1 \}" /> とする。<InlineMath math="H" /> は積と逆元で閉じるので部分群である。<InlineMath math="b" /> が <InlineMath math="H" /> に属さないから <InlineMath math="H \neq G" /> である。ラグランジュの定理より、<InlineMath math="H" /> の指数は <InlineMath math="2" /> 以上で、<InlineMath math="|H| \leq |G|/2" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p>RSA で、同じ法 <InlineMath math="n" /> と、互いに素な公開指数 <InlineMath math="e_1, e_2" /> により、同じ平文 <InlineMath math="m" />（<InlineMath math="\gcd(m,n) = 1" />）が暗号化された。2つの暗号文 <InlineMath math="c_1, c_2" /> と公開情報だけから <InlineMath math="m" /> が復元できることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>拡張ユークリッドの互除法で <InlineMath math="u e_1 + v e_2 = 1" /> となる整数 <InlineMath math="u, v" /> が計算できる。<InlineMath math="m" /> は <InlineMath math="n" /> と互いに素だから、<InlineMath math="c_1, c_2" /> も可逆である。よって負の指数も意味をもち</p>
                        <BlockMath math="c_1^{u} c_2^{v} \equiv m^{u e_1 + v e_2} \equiv m \pmod n" />
                        <p className="mt-2">となる。秘密鍵も素因数分解も使っていない。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
