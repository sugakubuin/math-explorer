import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p>彩色数の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>隣接する頂点が異なる色になる <InlineMath math="k" /> 彩色が存在する最小の <InlineMath math="k" /> である（Definition 7.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={2}>
                    <p>ヴィジングの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>単純グラフの辺彩色数は、最大次数 <InlineMath math="\Delta" /> か <InlineMath math="\Delta + 1" /> である（Theorem 7.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={3}>
                    <p>彩色多項式の削除と縮約の公式を述べよ。</p>
                    <ExerciseSolution>
                        <p>辺 <InlineMath math="e" /> について、次の式が成り立つ（Theorem 7.5-1）。</p>
                        <BlockMath math="P(G, k) = P(G - e, k) - P(G / e, k)" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p>ペテルセングラフの彩色数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="3" /> 正則で完全グラフでないので、ブルックスの定理より <InlineMath math="\chi \leq 3" /> である（Theorem 7.2-1）。長さ <InlineMath math="5" /> の閉路を含むので二部グラフでなく、<InlineMath math="\chi \geq 3" /> である。よって <InlineMath math="\chi = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="K_5" /> の辺彩色数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta = 4" /> である。頂点が <InlineMath math="5" /> 個なので、1色の辺は高々 <InlineMath math="2" /> 本で、<InlineMath math="4" /> 色では <InlineMath math="8" /> 本しか塗れない。辺は <InlineMath math="10" /> 本なので <InlineMath math="\chi' \geq 5" /> である。ヴィジングの定理より <InlineMath math="\chi' = 5" /> である（Theorem 7.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={6}>
                    <p>道 <InlineMath math="P_4" /> の彩色多項式を求め、<InlineMath math="2" /> 色での彩色の個数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_4" /> は4頂点の木なので <InlineMath math="P(P_4, k) = k (k-1)^3" /> である。<InlineMath math="k = 2" /> では <InlineMath math="2" /> 通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={7}>
                    <p>道 <InlineMath math="P_4" />（二部グラフ）で、貪欲彩色が <InlineMath math="3" /> 色を使う頂点の順番を示せ。</p>
                    <ExerciseSolution>
                        <p>道 <InlineMath math="a\,b\,c\,d" /> を、<InlineMath math="a, d, b, c" /> の順に塗る。<InlineMath math="a" /> と <InlineMath math="d" /> は色 <InlineMath math="1" />、<InlineMath math="b" /> は <InlineMath math="a" /> と隣接するので色 <InlineMath math="2" />、<InlineMath math="c" /> は色 <InlineMath math="2" /> の <InlineMath math="b" /> と色 <InlineMath math="1" /> の <InlineMath math="d" /> に隣接するので色 <InlineMath math="3" /> になる。二部グラフでも順番が悪いと <InlineMath math="3" /> 色を使う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="n" /> 頂点のグラフ <InlineMath math="G" /> と補グラフ <InlineMath math="\overline{G}" /> について <InlineMath math="\chi(G) \cdot \chi(\overline{G}) \geq n" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> を <InlineMath math="\chi(G)" /> 色、<InlineMath math="\overline{G}" /> を <InlineMath math="\chi(\overline{G})" /> 色で塗り、各頂点に色の組を対応させる。異なる頂点 <InlineMath math="u, v" /> は、<InlineMath math="G" /> か <InlineMath math="\overline{G}" /> のどちらかで隣接するので、組の少なくとも一方の成分が異なる。よって対応は単射で、組の総数 <InlineMath math="\chi(G) \chi(\overline{G})" /> は <InlineMath math="n" /> 以上である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="n" /> 頂点のグラフ <InlineMath math="G" /> について <InlineMath math="\chi(G) + \chi(\overline{G}) \leq n + 1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> の帰納法で示す。<InlineMath math="n = 1" /> は明らかである。頂点 <InlineMath math="v" /> を除いた <InlineMath math="G' = G - v" /> では <InlineMath math="\chi(G') + \chi(\overline{G'}) \leq n" /> である。<InlineMath math="v" /> を戻すと各彩色数は高々 <InlineMath math="1" /> 増える。両方が <InlineMath math="1" /> 増えなければ結論が従う。両方が増えるには、<InlineMath math="v" /> の次数が <InlineMath math="\chi(G')" /> 以上で、<InlineMath math="\overline{G}" /> での次数が <InlineMath math="\chi(\overline{G'})" /> 以上でなければならない。2つの次数の和は <InlineMath math="n - 1" /> なので <InlineMath math="\chi(G') + \chi(\overline{G'}) \leq n - 1" /> となり、戻した後の和は <InlineMath math="n + 1" /> 以下である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="n \geq 3" /> について、閉路の彩色多項式が次の式になることを示せ。</p>
                    <BlockMath math="P(C_n, k) = (k-1)^n + (-1)^n (k-1)" />
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> の帰納法で示す。<InlineMath math="n = 3" /> では右辺は <InlineMath math="(k-1)^3 - (k-1) = k(k-1)(k-2)" /> で、<InlineMath math="K_3" /> の値に一致する。<InlineMath math="n \geq 4" /> とし、<InlineMath math="C_n" /> の辺を除くと道 <InlineMath math="P_n" />、縮約すると <InlineMath math="C_{n-1}" /> になる（Theorem 7.5-1）。<InlineMath math="P(P_n, k) = k (k-1)^{n-1}" /> なので、帰納法の仮定より次を得る。</p>
                        <BlockMath math="\begin{aligned} P(C_n, k) &= k (k-1)^{n-1} - (k-1)^{n-1} \\ &\quad - (-1)^{n-1} (k-1) \\ &= (k-1)^n + (-1)^n (k-1) \end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
