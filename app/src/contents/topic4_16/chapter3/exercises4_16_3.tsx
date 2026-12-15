import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_16_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p><InlineMath math="\theta(20)" /> と <InlineMath math="\psi(20)" /> を、対数の形で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="20" /> 以下の素数は <InlineMath math="2, 3, 5, 7, 11, 13, 17, 19" /> で、<InlineMath math="\theta(20) = \log 9699690" /> である。<InlineMath math="\psi(20)" /> は <InlineMath math="20" /> 以下の整数の最小公倍数の対数で、<InlineMath math="\psi(20) = \log 232792560" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>法 <InlineMath math="5" /> のディリクレ指標で、<InlineMath math="\chi(2) = i" /> を満たすものの値の表を作り、和が <InlineMath math="0" /> になることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2" /> は法 <InlineMath math="5" /> の原始根で、<InlineMath math="2^1, 2^2, 2^3 \equiv 2, 4, 3" /> である。よって <InlineMath math="\chi(1) = 1" />、<InlineMath math="\chi(2) = i" />、<InlineMath math="\chi(4) = -1" />、<InlineMath math="\chi(3) = -i" />、<InlineMath math="\chi(5) = 0" /> である。和は <InlineMath math="1 + i - 1 - i = 0" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>素因数が <InlineMath math="2" /> と <InlineMath math="3" /> だけの正の整数（<InlineMath math="1" /> を含む）の逆数の和を求めよ。</p>
                    <ExerciseSolution>
                        <p>素因数分解の一意性より、和は2つの等比級数の積である。</p>
                        <BlockMath math="\sum_{a \geq 0} 2^{-a} \sum_{b \geq 0} 3^{-b} = 2 \cdot \frac{3}{2} = 3" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>素数定理を使って、区間 <InlineMath math="(x, 2x]" /> の素数の個数が <InlineMath math="x/\log x" /> に漸近することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi(2x) \sim 2x/\log(2x)" /> で、<InlineMath math="\log(2x) \sim \log x" /> だから <InlineMath math="\pi(2x) \sim 2x/\log x" /> である。<InlineMath math="\pi(x) \sim x/\log x" /> を引くと、差を <InlineMath math="x/\log x" /> で割った値は <InlineMath math="2 - 1 = 1" /> に収束する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p>法 <InlineMath math="3" /> の自明でない指標 <InlineMath math="\chi" /> に対して、<InlineMath math="L(1, \chi) > 0" /> を直接示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\chi(1) = 1" />、<InlineMath math="\chi(2) = -1" />、<InlineMath math="\chi(3) = 0" /> である。級数は収束するので、項を3つずつまとめられて</p>
                        <BlockMath math="L(1,\chi) = \sum_{k=0}^{\infty} \left( \frac{1}{3k+1} - \frac{1}{3k+2} \right)" />
                        <p className="mt-2">となる。各項は正だから <InlineMath math="L(1,\chi) > 0" /> で、最初の項より <InlineMath math="L(1,\chi) \geq 1/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>下3桁が <InlineMath math="999" /> である素数は無限にあることを示せ。</p>
                    <ExerciseSolution>
                        <p>条件は <InlineMath math="p \equiv 999 \pmod{1000}" /> である。<InlineMath math="999 = 27 \cdot 37" /> は <InlineMath math="1000" /> と互いに素だから、ディリクレの算術級数定理より、このような素数は無限にある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="s > 1" /> とする。<InlineMath math="\displaystyle \sum_p p^{-s}" /> と <InlineMath math="\log \zeta(s)" /> の差が、<InlineMath math="s" /> によらない定数で抑えられることを示せ。</p>
                    <ExerciseSolution>
                        <p>オイラー積の対数をとると</p>
                        <BlockMath math="\log \zeta(s) = \sum_p \sum_{k=1}^{\infty} \frac{1}{k p^{ks}}" />
                        <p className="mt-2">である。<InlineMath math="k = 1" /> の部分が <InlineMath math="\displaystyle \sum p^{-s}" /> である。残りは非負で、<InlineMath math="\displaystyle \sum_p \sum_{k \geq 2} p^{-k} = \sum_p \frac{1}{p(p-1)} \leq 1" /> 以下である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>素数定理を使って、<InlineMath math="n" /> 番目の素数 <InlineMath math="p_n" /> が <InlineMath math="p_n \sim n \log n" /> を満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = \pi(p_n)" /> で、<InlineMath math="p_n \to \infty" /> だから、素数定理より</p>
                        <BlockMath math="n \sim \frac{p_n}{\log p_n}" />
                        <p className="mt-2">である。両辺の対数をとると <InlineMath math="\log n = \log p_n - \log \log p_n + o(1)" /> となる。<InlineMath math="\log p_n" /> で割ると <InlineMath math="\log n / \log p_n \to 1" /> である。よって</p>
                        <BlockMath math="p_n \sim n \log p_n \sim n \log n" />
                        <p className="mt-2">を得る。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p>素数の比 <InlineMath math="p/q" /> の全体は、正の実数の中で稠密であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 < a < b" /> とする。素数定理より、<InlineMath math="q \to \infty" /> で</p>
                        <BlockMath math="\pi(bq) - \pi(aq) \sim \frac{(b - a) q}{\log q}" />
                        <p className="mt-2">となり、右辺は無限大に発散する。よって大きな素数 <InlineMath math="q" /> に対して、区間 <InlineMath math="(aq, bq]" /> に素数 <InlineMath math="p" /> がある。区間を少し縮めて考えれば <InlineMath math="a < p/q < b" /> にできる。任意の開区間に素数の比があるので、稠密である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p>次の評価を証明せよ。</p>
                    <BlockMath math="\sum_{p \leq n} \frac{\log p}{p} = \log n + O(1)" />
                    <ExerciseSolution>
                        <p><InlineMath math="\log n!" /> を素因数分解で表すと、<InlineMath math="\displaystyle \log n! = \sum_{p \leq n} \sum_{k \geq 1} \lfloor n/p^k \rfloor \log p" /> である。<InlineMath math="k \geq 2" /> の部分は <InlineMath math="\displaystyle n \sum_p \frac{\log p}{p(p-1)}" /> 以下で <InlineMath math="O(n)" /> である。<InlineMath math="k = 1" /> の部分で切り捨てを外した誤差は <InlineMath math="\theta(n)" /> 以下で、チェビシェフの定理より <InlineMath math="O(n)" /> である。よって</p>
                        <BlockMath math="\log n! = n \sum_{p \leq n} \frac{\log p}{p} + O(n)" />
                        <p className="mt-2">となる。一方 <InlineMath math="n \log n - n \leq \log n! \leq n \log n" /> だから、比べて <InlineMath math="n" /> で割れば主張を得る。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
