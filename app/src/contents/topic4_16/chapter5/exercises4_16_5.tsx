import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_16_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="\mathbb{F}_5" /> 上の曲線 <InlineMath math="y^2 = x^3 + 2x + 1" /> が非特異であることを確かめ、点の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4 \cdot 2^3 + 27 \cdot 1^2 = 59 \equiv 4 \not\equiv 0 \pmod 5" /> だから非特異である。点は <InlineMath math="(0, \pm 1)" />、<InlineMath math="(1, \pm 2)" />、<InlineMath math="(3, \pm 2)" /> と <InlineMath math="O" /> で、<InlineMath math="7" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="\mathbb{Q}" /> 上の曲線 <InlineMath math="y^2 = x^3 + 17" /> の点 <InlineMath math="P = (-2, 3)" /> について、<InlineMath math="2P" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>接線の傾きは <InlineMath math="3 x^2/(2y) = 12/6 = 2" /> である。<InlineMath math="x_3 = 4 + 4 = 8" />、<InlineMath math="y_3 = 2 (-2 - 8) - 3 = -23" /> だから、<InlineMath math="2P = (8, -23)" /> である。実際 <InlineMath math="8^3 + 17 = 529 = 23^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="p = 101" /> の有限体上の楕円曲線の点の個数は、どの範囲にあるか。</p>
                    <ExerciseSolution>
                        <p>ハッセの定理より <InlineMath math="|\#E - 102| \leq 2 \sqrt{101} = 20.09\ldots" /> である。よって <InlineMath math="82 \leq \#E \leq 122" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{F}_5" /> 上の曲線 <InlineMath math="y^2 = x^3 + 2x + 1" /> で、点 <InlineMath math="P = (0, 1)" /> の位数を求めよ。</p>
                    <ExerciseSolution>
                        <p>点の個数は <InlineMath math="7" /> である。位数は <InlineMath math="7" /> の約数で、<InlineMath math="P \neq O" /> だから <InlineMath math="7" /> である。したがって <InlineMath math="P" /> は群全体を生成する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p>同じ曲線と <InlineMath math="P = (0,1)" /> で鍵共有を行う。秘密の値が <InlineMath math="2" /> と <InlineMath math="3" /> のとき、共有する鍵の点を求めよ。</p>
                    <ExerciseSolution>
                        <p>接線の公式より <InlineMath math="2P = (1, 3)" /> である。<InlineMath math="3P = 2P + P = (3, 3)" /> となる。共有する点は <InlineMath math="6P" /> で、<InlineMath math="7P = O" /> だから <InlineMath math="6P = -P = (0, 4)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p>楕円曲線の点 <InlineMath math="M" /> をエルガマル暗号で <InlineMath math="(C_1, C_2) = (kP, M + kQ)" /> と暗号化する。公開鍵が <InlineMath math="Q = sP" /> のとき、復号を確かめよ。</p>
                    <ExerciseSolution>
                        <p>受信者は <InlineMath math="s C_1 = s k P = k Q" /> を計算できる。よって</p>
                        <BlockMath math="C_2 - s C_1 = M + kQ - kQ = M" />
                        <p className="mt-2">となる。群の結合法則と交換法則を使っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="n" /> 個の点からなる群の生成元 <InlineMath math="P" /> と点 <InlineMath math="Q" /> について、<InlineMath math="Q = kP" /> となる <InlineMath math="k" /> を、約 <InlineMath math="2 \sqrt{n}" /> 回の加法で求める方法を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m = \lceil \sqrt{n} \, \rceil" /> とし、<InlineMath math="jP" />（<InlineMath math="0 \leq j < m" />）を表にする。次に <InlineMath math="Q - i (mP)" /> を <InlineMath math="i = 0, 1, \ldots" /> の順に計算し、表にある値 <InlineMath math="jP" /> と一致したら <InlineMath math="k = im + j" /> とする。<InlineMath math="k < n \leq m^2" /> だから、<InlineMath math="i < m" /> で必ず一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="p \equiv 2 \pmod 3" /> を素数、<InlineMath math="p \nmid b" />、<InlineMath math="p > 3" /> とする。曲線 <InlineMath math="y^2 = x^3 + b" /> の <InlineMath math="\mathbb{F}_p" /> の点の個数が <InlineMath math="p + 1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="3" /> は <InlineMath math="p - 1" /> と互いに素だから、写像 <InlineMath math="x \to x^3" /> は <InlineMath math="\mathbb{F}_p" /> の全単射である。よって <InlineMath math="t = x^3 + b" /> も <InlineMath math="\mathbb{F}_p" /> 全体を1回ずつ動く。各 <InlineMath math="t" /> に対する <InlineMath math="y" /> の個数は <InlineMath math="1" /> に記号を加えた値だから、点の個数は</p>
                        <BlockMath math="1 + p + \sum_{t=0}^{p-1} \left( \frac{t}{p} \right) = p + 1" />
                        <p className="mt-2">となる。平方剰余と非剰余は同数なので、和は <InlineMath math="0" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p>体 <InlineMath math="K" />（標数は <InlineMath math="2" />、<InlineMath math="3" /> でない）上の楕円曲線で、<InlineMath math="2P = O" /> となる点の全体は、位数が <InlineMath math="1" />、<InlineMath math="2" />、<InlineMath math="4" /> のいずれかの部分群であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2P = O" /> は <InlineMath math="P = -P" /> と同じである。<InlineMath math="P \neq O" /> では <InlineMath math="-P = (x, -y)" /> だから、条件は <InlineMath math="y = 0" /> である。このような点は、3次式 <InlineMath math="x^3 + ax + b" /> の <InlineMath math="K" /> の根に対応する。非特異だから根は重複せず、個数は <InlineMath math="0, 1, 3" /> である（2個なら残りの根も <InlineMath math="K" /> にある）。加法は可換群だから、<InlineMath math="2P = O" /> の点は部分群をなし、位数は <InlineMath math="O" /> を加えて <InlineMath math="1, 2, 4" /> である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p>実数上の楕円曲線の点 <InlineMath math="P = (x, y)" />（<InlineMath math="y \neq 0" />）について、<InlineMath math="3P = O" /> であることと、<InlineMath math="P" /> が変曲点（<InlineMath math="y'' = 0" />）であることは同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y \neq 0" /> だから <InlineMath math="2P \neq O" /> である。<InlineMath math="3P = O" /> は <InlineMath math="2P = -P" /> と同じである。<InlineMath math="2P = P" /> ではないので、これは <InlineMath math="2P" /> の <InlineMath math="x" /> 座標が <InlineMath math="x" /> に等しいことと同値である。接線の傾きを <InlineMath math="\lambda" /> とすると、条件は</p>
                        <BlockMath math="\lambda^2 - 2x = x" />
                        <p className="mt-2">となる。一方、<InlineMath math="y^2 = x^3 + ax + b" /> を2回微分すると <InlineMath math="2 (y')^2 + 2 y y'' = 6x" /> である。<InlineMath math="y' = \lambda" /> だから <InlineMath math="y'' = (3x - \lambda^2)/y" /> となる。よって2つの条件は一致する。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
