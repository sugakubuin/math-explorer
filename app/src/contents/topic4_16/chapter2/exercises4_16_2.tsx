import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_16_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>ルジャンドル記号 <InlineMath math="\displaystyle \left( \frac{30}{53} \right)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="53 \equiv 5 \pmod 8" /> より <InlineMath math="2" /> の記号は <InlineMath math="-1" /> である。相互法則より、<InlineMath math="3" /> の記号は <InlineMath math="\displaystyle \left( \frac{53}{3} \right) = -1" />、<InlineMath math="5" /> の記号は <InlineMath math="\displaystyle \left( \frac{53}{5} \right) = -1" /> である。積は <InlineMath math="-1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>ヤコビ記号 <InlineMath math="\displaystyle \left( \frac{1001}{9907} \right)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1001 \equiv 1 \pmod 4" /> より、相互法則で <InlineMath math="\displaystyle \left( \frac{9907}{1001} \right)" /> に等しい。<InlineMath math="9907 \equiv 898 = 2 \cdot 449" /> である。<InlineMath math="1001 \equiv 1 \pmod 8" /> より <InlineMath math="2" /> の記号は <InlineMath math="1" /> である。<InlineMath math="\displaystyle \left( \frac{449}{1001} \right) = \left( \frac{103}{449} \right)" /> で、順に反転すると <InlineMath math="\displaystyle \left( \frac{37}{103} \right) = \left( \frac{29}{37} \right) = \left( \frac{8}{29} \right) = -1" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\mathbb{Q}(\sqrt{-5})" /> で、素数 <InlineMath math="3" />、<InlineMath math="5" />、<InlineMath math="11" /> の分解の型を判定せよ。</p>
                    <ExerciseSolution>
                        <p>判別式は <InlineMath math="-20" /> である。<InlineMath math="5" /> は判別式を割るので分岐する。<InlineMath math="-5 \equiv 1 \pmod 3" /> は平方剰余だから、<InlineMath math="3" /> は分解する。<InlineMath math="-5 \equiv 6 \pmod{11}" /> は非平方剰余だから、<InlineMath math="11" /> は惰性である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="p \neq 2, 5" /> を素数とする。<InlineMath math="5" /> が法 <InlineMath math="p" /> の平方剰余になる <InlineMath math="p" /> を、法 <InlineMath math="5" /> の条件で述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="5 \equiv 1 \pmod 4" /> だから、相互法則より <InlineMath math="\displaystyle \left( \frac{5}{p} \right) = \left( \frac{p}{5} \right)" /> である。法 <InlineMath math="5" /> の平方剰余は <InlineMath math="1, 4" /> だから、条件は <InlineMath math="p \equiv \pm 1 \pmod 5" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="p > 3" /> を素数とする。<InlineMath math="-3" /> が法 <InlineMath math="p" /> の平方剰余であることと、<InlineMath math="p \equiv 1 \pmod 3" /> が同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="-1" /> の記号は <InlineMath math="(-1)^{(p-1)/2}" /> で、相互法則より <InlineMath math="3" /> の記号は <InlineMath math="\displaystyle (-1)^{(p-1)/2} \left( \frac{p}{3} \right)" /> である。積をとると</p>
                        <BlockMath math="\left( \frac{-3}{p} \right) = \left( \frac{p}{3} \right)" />
                        <p className="mt-2">となる。法 <InlineMath math="3" /> の平方剰余は <InlineMath math="1" /> だけだから、主張を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p>二次ガウス和 <InlineMath math="G(N)" /> の値を <InlineMath math="N = 6, 8, 9" /> について求めよ（Theorem 2.3-1）。</p>
                    <ExerciseSolution>
                        <p>公式 <InlineMath math="G(N) = (1+i)(1+i^{-N}) \sqrt{N}/2" /> を使う。<InlineMath math="N = 6" /> では <InlineMath math="i^{-6} = -1" /> で <InlineMath math="G = 0" /> である。<InlineMath math="N = 8" /> では <InlineMath math="i^{-8} = 1" /> で <InlineMath math="G = (1+i) 2 \sqrt{2}" /> である。<InlineMath math="N = 9" /> では <InlineMath math="i^{-9} = -i" /> で <InlineMath math="G = (1+i)(1-i) \cdot 3/2 = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\mathbb{Q}(\sqrt{-7})" /> の整数環を述べ、素数 <InlineMath math="2" /> の分解を具体的に書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="-7 \equiv 1 \pmod 4" /> だから、整数環は <InlineMath math="\mathbb{Z}[\omega]" />（<InlineMath math="\omega = (1 + \sqrt{-7})/2" />）である。<InlineMath math="\omega" /> の共役を <InlineMath math="\bar{\omega}" /> とすると <InlineMath math="\omega \bar{\omega} = 2" /> である。この環の単元は <InlineMath math="\pm 1" /> だけで <InlineMath math="\bar{\omega} = 1 - \omega" /> は <InlineMath math="\pm \omega" /> でないから、2つの因子は同伴でなく、<InlineMath math="2" /> は分解する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="p" /> を奇素数、<InlineMath math="p \nmid a" /> とする。次の等式を証明せよ。</p>
                    <BlockMath math="\sum_{x=0}^{p-1} \left( \frac{x^2 + a}{p} \right) = -1" />
                    <ExerciseSolution>
                        <p>合同式 <InlineMath math="y^2 - x^2 \equiv a \pmod p" /> の解の個数 <InlineMath math="N" /> を2通りに数える。<InlineMath math="u = y - x" />、<InlineMath math="v = y + x" /> は可逆な変数変換で、<InlineMath math="uv \equiv a" /> の解は <InlineMath math="u \neq 0" /> ごとに1つだから <InlineMath math="N = p - 1" /> である。一方、各 <InlineMath math="x" /> の <InlineMath math="y" /> の個数は <InlineMath math="1" /> に記号を加えた値だから</p>
                        <BlockMath math="N = p + \sum_{x=0}^{p-1} \left( \frac{x^2 + a}{p} \right)" />
                        <p className="mt-2">となる。比べて主張を得る。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="p \equiv 1 \pmod 3" /> を満たす素数が無限にあることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>そのような素数が有限個の <InlineMath math="p_1, \ldots, p_r" /> だけとし、<InlineMath math="m = p_1 \cdots p_r" />（ないときは <InlineMath math="m = 1" />）、<InlineMath math="N = 4 m^2 + 3" /> とおく。<InlineMath math="m \not\equiv 0 \pmod 3" /> だから <InlineMath math="N" /> は <InlineMath math="3" /> で割れず、奇数である。<InlineMath math="N" /> の素因数 <InlineMath math="q" /> は <InlineMath math="(2m)^2 \equiv -3 \pmod q" /> を満たすので、<InlineMath math="-3" /> は平方剰余で、<InlineMath math="-3" /> の条件から <InlineMath math="q \equiv 1 \pmod 3" /> である。<InlineMath math="q = p_i" /> なら <InlineMath math="q \mid 3" /> となり矛盾する。よって新しい素数がある。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p>素数 <InlineMath math="p \equiv 3 \pmod 4" /> は、ガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> でも素元であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}[i]" /> はユークリッド整域だから、既約元は素元である。<InlineMath math="p = \alpha \beta" /> で <InlineMath math="\alpha, \beta" /> がともに単元でないとする。ノルムをとると <InlineMath math="p^2 = N(\alpha) N(\beta)" /> で、両方とも <InlineMath math="1" /> より大きいから <InlineMath math="N(\alpha) = p" /> である。<InlineMath math="\alpha = a + bi" /> とすると <InlineMath math="a^2 + b^2 = p" /> となる。平方数は法 <InlineMath math="4" /> で <InlineMath math="0, 1" /> だから、和は <InlineMath math="3" /> にならず矛盾する。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
