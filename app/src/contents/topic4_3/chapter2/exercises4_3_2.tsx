import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_3_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>格子 <InlineMath math="\Lambda" /> に関する楕円関数の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}" /> 上の有理型関数で、すべての <InlineMath math="\omega \in \Lambda" /> に対して <InlineMath math="f(z + \omega) = f(z)" /> を満たすものである（Definition 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>楕円関数の位数が <InlineMath math="1" /> になることはあるか。理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p>ない。基本周期平行四辺形内の留数の和は <InlineMath math="0" /> だが、1位の極が1つだけならその留数は <InlineMath math="0" /> でないからである（Corollary 2.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\mathbb{C}/\Lambda_1" /> と <InlineMath math="\mathbb{C}/\Lambda_2" /> が双正則となる条件を、格子の言葉で述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Lambda_2 = \alpha\Lambda_1" /> となる <InlineMath math="\alpha \ne 0" /> が存在することである（Corollary 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>基底 <InlineMath math="(\omega_1, \omega_2) = (1, i)" /> と <InlineMath math="(\omega_1', \omega_2') = (2 + i, 1 + i)" /> は同じ格子を生成するか判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega_2' = 1\cdot i + 1 \cdot 1" />、<InlineMath math="\omega_1' = 1 \cdot i + 2 \cdot 1" /> なので、変換行列の行は <InlineMath math="(1, 1)" /> と <InlineMath math="(1, 2)" /> である。行列式は <InlineMath math="2 - 1 = 1" /> だから、同じ格子を生成する（Proposition 2.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>格子 <InlineMath math="\mathbb{Z} + i\mathbb{Z}" /> の自己同型 <InlineMath math="z \mapsto \alpha z" />（<InlineMath math="\alpha\Lambda = \Lambda" />）となる <InlineMath math="\alpha" /> をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha = \alpha \cdot 1 \in \Lambda" /> はガウス整数である。面積が保たれるので <InlineMath math="|\alpha| = 1" /> となる。よって <InlineMath math="\alpha = \pm1, \pm i" /> であり、いずれも <InlineMath math="\alpha\Lambda = \Lambda" /> を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>位数 <InlineMath math="3" /> の楕円関数が <InlineMath math="0" /> に3位の極をもち、2つの零点が <InlineMath math="a, b" /> である。残りの零点を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 2.4-4 より零点の和は極の和 <InlineMath math="0" /> と格子を法として等しい。よって残りの零点は <InlineMath math="-a - b \pmod{\Lambda}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>正則写像 <InlineMath math="\mathbb{C}/(\mathbb{Z} + i\mathbb{Z}) \to \mathbb{C}/(\mathbb{Z} + i\mathbb{Z})" /> で、<InlineMath math="z \mapsto (1 + i)z" /> が定める写像は何対 <InlineMath math="1" /> か求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(1+i)z \in \Lambda" /> となる <InlineMath math="z" /> を法 <InlineMath math="\Lambda" /> で数える。<InlineMath math="z = w/(1+i)" />（<InlineMath math="w = m + ni" />）と書くと <InlineMath math="z = ((m+n) + (n-m)i)/2" /> である。<InlineMath math="m + n" /> と <InlineMath math="n - m" /> の偶奇は一致するので、法 <InlineMath math="\Lambda" /> で <InlineMath math="z" /> は <InlineMath math="0" /> か <InlineMath math="(1+i)/2" /> の2つである。よって <InlineMath math="2" /> 対 <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>楕円関数 <InlineMath math="f" /> が奇関数で、<InlineMath math="\omega \in \Lambda" /> のとき <InlineMath math="\omega/2" /> で正則ならば、<InlineMath math="f(\omega/2) = 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>奇関数であることより <InlineMath math="f(-\omega/2) = -f(\omega/2)" /> である。一方、周期性より <InlineMath math="f(-\omega/2) = f(-\omega/2 + \omega) = f(\omega/2)" /> である。よって <InlineMath math="f(\omega/2) = -f(\omega/2)" /> となり、<InlineMath math="f(\omega/2) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>定数でない楕円関数 <InlineMath math="f" /> の位数を <InlineMath math="n" /> とする。<InlineMath math="f'(z) = 0" /> とならない値 <InlineMath math="c" /> について、<InlineMath math="f(z) = c" /> の解は相異なる <InlineMath math="n" /> 点であることを示し、分岐点の個数（重複度を込めた分岐指数引く <InlineMath math="1" /> の和）が <InlineMath math="2n" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(z_0) = c" />、<InlineMath math="f'(z_0) \ne 0" /> なら零点は1位である。Theorem 2.4-3 より重複度の和は <InlineMath math="n" /> なので、解は <InlineMath math="n" /> 点である。<InlineMath math="f" /> を <InlineMath math="\mathbb{C}/\Lambda \to \hat{\mathbb{C}}" /> の次数 <InlineMath math="n" /> の写像とみなすと、4-2 複素解析II の Theorem 3.5-3 より</p>
                        <BlockMath math="0 = n\cdot(-2) + \sum_p(e_p - 1)" />
                        <p>である。したがって <InlineMath math="\displaystyle \sum_p(e_p - 1) = 2n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="\mathbb{C}" /> 上の整関数 <InlineMath math="f" /> が、ある定数 <InlineMath math="c_1, c_2" /> に対して <InlineMath math="f(z + \omega_j) = f(z) + c_j" />（<InlineMath math="j = 1, 2" />）を満たすならば、<InlineMath math="f" /> は1次式であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>微分すると <InlineMath math="f'(z + \omega_j) = f'(z)" /> なので、<InlineMath math="f'" /> は極をもたない楕円関数である。Theorem 2.4-1 より <InlineMath math="f'" /> は定数 <InlineMath math="\alpha" /> となる。よって <InlineMath math="f(z) = \alpha z + \beta" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
