import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_2_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>リーマン面の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>連結なハウスドルフ空間で、座標変換がすべて正則であるようなチャートの族（複素アトラス）を備え、その定める複素構造をもつものである（Definition 3.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>リーマン球面の2つのチャートと、その座標変換を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}" /> 上の <InlineMath math="z" /> と、<InlineMath math="\hat{\mathbb{C}} \setminus \{0\}" /> 上の <InlineMath math="1/z" />（<InlineMath math="\infty" /> は <InlineMath math="0" /> に写す）である。重なりでの座標変換は <InlineMath math="z \mapsto 1/z" /> である（Definition 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>次数 <InlineMath math="n" /> の正則写像 <InlineMath math="f : X \to Y" /> に対するリーマン＝フルヴィッツの公式を述べよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="2g_X - 2 = n(2g_Y - 2) + \sum_{p \in X}(e_p - 1)" />
                        <p>ここで <InlineMath math="g_X, g_Y" /> は種数、<InlineMath math="e_p" /> は分岐指数である（Theorem 3.5-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="f(z) = z^3 - 3z" /> を <InlineMath math="\hat{\mathbb{C}}" /> から自身への写像とする。分岐点と分岐指数をすべて求め、リーマン＝フルヴィッツの公式を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f'(z) = 3(z^2 - 1)" /> より、有限の分岐点は <InlineMath math="z = \pm 1" /> で <InlineMath math="f''(\pm1) \ne 0" /> だから <InlineMath math="e = 2" /> である。<InlineMath math="\infty" /> は3位の極なので <InlineMath math="e_\infty = 3" /> である。総分岐数は <InlineMath math="1 + 1 + 2 = 4" /> で、右辺は <InlineMath math="3 \cdot (-2) + 4 = -2" /> となり、<InlineMath math="g_X = 0" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="w^2 = (z^2-1)(z^2-4)(z^2-9)" /> のコンパクト化の種数を求めよ。</p>
                    <ExerciseSolution>
                        <p>右辺は相異なる根をもつ6次式である。射影 <InlineMath math="z" /> は次数 <InlineMath math="2" /> で、分岐点は <InlineMath math="w = 0" /> の6点、無限遠の2点は分岐しない。</p>
                        <BlockMath math="2g - 2 = 2 \cdot (-2) + 6 = 2" />
                        <p>より <InlineMath math="g = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="P(z,w) = z^2 + w^2 - 1" /> の零点集合がリーマン面であることを確かめ、<InlineMath math="(1, 0)" /> の近くで使える局所座標を述べよ。</p>
                    <ExerciseSolution>
                        <p>偏微分は <InlineMath math="(2z, 2w)" /> で、零点集合上では同時に <InlineMath math="0" /> にならない。連結性は <InlineMath math="z + iw = t" />、<InlineMath math="t \ne 0" /> というパラメータ表示（<InlineMath math="z - iw = 1/t" />）からわかる。よって Theorem 3.2-1 よりリーマン面である。<InlineMath math="(1,0)" /> では <InlineMath math="\partial_w P = 0" />、<InlineMath math="\partial_z P \ne 0" /> なので、<InlineMath math="w" /> が局所座標である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\mathbb{C}/\Lambda" /> 上の正則関数が定数に限ることを、2重周期関数の言葉で述べ直し、リウヴィルの定理から確かめよ。</p>
                    <ExerciseSolution>
                        <p>主張は「<InlineMath math="\Lambda" /> を周期にもつ整関数は定数」である。整関数 <InlineMath math="F" /> が2重周期なら、値は基本平行四辺形での値に尽き、そこはコンパクトなので有界である。リウヴィルの定理より定数である。これは Theorem 3.3-1 の特別な場合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>コンパクトリーマン面 <InlineMath math="X" /> 上に、ただ1つの極をもち、その位数が <InlineMath math="1" /> である有理型関数 <InlineMath math="f" /> があれば、<InlineMath math="X" /> は <InlineMath math="\hat{\mathbb{C}}" /> と双正則であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f : X \to \hat{\mathbb{C}}" /> は定数でない正則写像で、<InlineMath math="\infty" /> の逆像は分岐指数 <InlineMath math="1" /> の1点だから、Theorem 3.5-2 より <InlineMath math="\deg f = 1" /> である。したがって各 <InlineMath math="q" /> の逆像はちょうど1点で、その分岐指数は <InlineMath math="1" /> である。<InlineMath math="f" /> は全単射で、Theorem 3.5-1 より各点の近くで <InlineMath math="w = z" /> と表されるので、逆写像も正則である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>種数 <InlineMath math="g \ge 2" /> のコンパクトリーマン面の間の定数でない正則写像 <InlineMath math="f : X \to X" /> は双正則であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = \deg f" /> とする。Theorem 3.5-3 より</p>
                        <BlockMath math="(2g - 2)(1 - n) = R_f \ge 0" />
                        <p>である。<InlineMath math="2g - 2 > 0" /> なので <InlineMath math="1 - n \ge 0" />、すなわち <InlineMath math="n = 1" /> である。このとき <InlineMath math="R_f = 0" /> で、<InlineMath math="f" /> は分岐のない次数 <InlineMath math="1" /> の写像、つまり全単射で局所双正則である。よって双正則である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="f : \mathbb{C}/\Lambda \to \mathbb{C}/\Lambda'" /> を正則写像とする。ある定数 <InlineMath math="\alpha, \beta" /> があって <InlineMath math="f" /> が <InlineMath math="z \mapsto \alpha z + \beta" /> で表され、<InlineMath math="\alpha\Lambda \subset \Lambda'" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}" /> は単連結で、商写像は被覆だから、<InlineMath math="f \circ \pi" /> は連続写像 <InlineMath math="F : \mathbb{C} \to \mathbb{C}" /> に持ち上がり、局所的に <InlineMath math="\pi'" /> の逆と合成されるので正則である。<InlineMath math="\omega \in \Lambda" /> に対し <InlineMath math="F(z+\omega) - F(z)" /> は <InlineMath math="\Lambda'" /> に値をとる連続関数で定数である。微分すると <InlineMath math="F'(z+\omega) = F'(z)" /> となり、<InlineMath math="F'" /> は2重周期の整関数である。リウヴィルの定理より <InlineMath math="F' = \alpha" /> は定数で、<InlineMath math="F(z) = \alpha z + \beta" /> となる。<InlineMath math="F(z + \omega) - F(z) = \alpha\omega \in \Lambda'" /> より <InlineMath math="\alpha\Lambda \subset \Lambda'" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
