import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>モジュラー群の標準的な基本領域 <InlineMath math="\mathcal{F}" /> を式で書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{F} = \{\tau \in \mathbb{H} : |\mathrm{Re}\,\tau| \le 1/2,\ |\tau| \ge 1\}" /> である（Definition 8.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p><InlineMath math="j(\tau)" /> の <InlineMath math="Q = e^{2\pi i\tau}" /> による展開の最初の2項を答えよ。</p>
                    <ExerciseSolution>
                        <p>最初の2項は <InlineMath math="Q^{-1}" /> と <InlineMath math="744" />、すなわち <InlineMath math="j = Q^{-1} + 744 + O(Q)" /> である（Corollary 8.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>楕円曲線が虚数乗法をもつことの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{End}(\Lambda) = \{\alpha : \alpha\Lambda \subset \Lambda\}" /> が <InlineMath math="\mathbb{Z}" /> より大きいことである（Definition 8.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="\tau = 2 + i/2" /> を、<InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> の変換で基本領域に移せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^{-2}" /> で <InlineMath math="i/2" /> に移る。<InlineMath math="|i/2| < 1" /> なので <InlineMath math="S" /> を施すと <InlineMath math="-1/(i/2) = 2i" /> となる。<InlineMath math="2i" /> は <InlineMath math="\mathcal{F}" /> に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="y^2 = x^3 + 1" /> の点 <InlineMath math="(2, 3)" /> の位数が有限かどうかを、ナゲル＝ルッツの定理の必要条件と点の倍数で調べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4a^3 + 27b^2 = 27" /> で、<InlineMath math="y^2 = 9" /> は <InlineMath math="27" /> を割り切るので、必要条件は満たされる。接線の傾きは <InlineMath math="3x^2/(2y) = 2" /> で、<InlineMath math="2P" /> の <InlineMath math="x" /> 座標は <InlineMath math="4 - 4 = 0" />、<InlineMath math="y" /> 座標は <InlineMath math="1" /> である。<InlineMath math="2P = (0, 1)" /> は変曲点なので <InlineMath math="3(2P) = O" /> である。したがって <InlineMath math="6P = O" /> である。<InlineMath math="2P \ne O" /> で、<InlineMath math="3P = P + 2P = (-1, 0) \ne O" /> だから、<InlineMath math="P" /> の位数は有限で <InlineMath math="6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="y^2 = x^3 + x" /> の <InlineMath math="\mathbb{F}_3" /> 上の点の個数を数え、<InlineMath math="a_3" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = 0, 1, 2" /> で右辺は <InlineMath math="0, 2, 1" />（法 <InlineMath math="3" />）となる。平方数は <InlineMath math="0, 1" /> なので、<InlineMath math="x = 0" /> は1点、<InlineMath math="x = 1" /> は点なし、<InlineMath math="x = 2" /> は2点である。<InlineMath math="O" /> を加えて <InlineMath math="N_3 = 4" />、<InlineMath math="a_3 = 3 + 1 - 4 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="\tau = \sqrt{-3}" /> に対し、<InlineMath math="\mathrm{End}(\mathbb{Z} + \tau\mathbb{Z})" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha = \alpha\cdot1" /> は <InlineMath math="\Lambda = \mathbb{Z}[\sqrt{-3}]" /> に属する。<InlineMath math="\Lambda" /> は環なので、<InlineMath math="\Lambda" /> の元はすべて条件を満たす。よって <InlineMath math="\mathrm{End} = \mathbb{Z}[\sqrt{-3}]" /> である。これは整数環より小さい整環である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="j'(\tau)" /> は <InlineMath math="\tau = i" /> で <InlineMath math="0" /> になることを、<InlineMath math="j(S\tau) = j(\tau)" /> を使って証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="j(-1/\tau) = j(\tau)" /> を微分すると</p>
                        <BlockMath math="j'(-1/\tau)\,\tau^{-2} = j'(\tau)" />
                        <p>である。<InlineMath math="\tau = i" /> では <InlineMath math="-1/\tau = i" />、<InlineMath math="\tau^{-2} = -1" /> なので <InlineMath math="-j'(i) = j'(i)" /> となる。よって <InlineMath math="j'(i) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="\mathrm{PSL}_2(\mathbb{Z})" /> の有限位数の元（恒等変換以外）の位数は <InlineMath math="2" /> または <InlineMath math="3" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>有限位数の元を表す行列を <InlineMath math="\gamma \ne \pm I" /> とし、<InlineMath math="t" /> をそのトレースとする。ある <InlineMath math="m" /> で <InlineMath math="\gamma^m = I" /> だから、固有値は1の累乗根で <InlineMath math="\gamma" /> は対角化できる。固有値が実数なら <InlineMath math="\pm1" /> の重根となり <InlineMath math="\gamma = \pm I" /> となるので、固有値は互いに共役な虚数である。よって <InlineMath math="|t| < 2" /> で、整数 <InlineMath math="t" /> は <InlineMath math="-1, 0, 1" /> のいずれかである。ケーリー＝ハミルトンの定理（2次行列では直接計算で確かめられる）より <InlineMath math="\gamma^2 - t\gamma + I = 0" /> である。<InlineMath math="t = 0" /> なら <InlineMath math="\gamma^2 = -I" /> で、位数は <InlineMath math="2" /> である。<InlineMath math="t = \pm1" /> なら <InlineMath math="\gamma^3 = \mp I" /> で、位数は <InlineMath math="3" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p>虚2次の無理数 <InlineMath math="\tau" /> と <InlineMath math="\gamma \in \mathrm{SL}_2(\mathbb{Z})" /> に対し、<InlineMath math="\mathrm{End}(\mathbb{Z} + \gamma\tau\mathbb{Z}) = \mathrm{End}(\mathbb{Z} + \tau\mathbb{Z})" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Lambda = \mathbb{Z} + \tau\mathbb{Z}" />、<InlineMath math="\Lambda' = \mathbb{Z} + \gamma\tau\mathbb{Z}" /> とする。Proposition 5.4-1 の証明より、<InlineMath math="\Lambda' = \beta\Lambda" /> となる <InlineMath math="\beta \ne 0" /> がある。<InlineMath math="\alpha\Lambda \subset \Lambda" /> なら <InlineMath math="\alpha\Lambda' = \beta\alpha\Lambda \subset \beta\Lambda = \Lambda'" /> である。逆向きの包含も <InlineMath math="\Lambda = \beta^{-1}\Lambda'" /> から同様に従う。よって2つの環は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
