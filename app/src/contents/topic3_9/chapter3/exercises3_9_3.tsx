import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p><InlineMath math="\mathbb{Z}[x]" /> の次のイデアルが素イデアルか、極大イデアルかを判定せよ。ただし、<InlineMath math="f \mapsto f(1)" />、<InlineMath math="f \mapsto f(0)" /> による同型 <InlineMath math="\mathbb{Z}[x]/(x - 1) \cong \mathbb{Z}" />、<InlineMath math="\mathbb{Z}[x]/(n, x) \cong \mathbb{Z}/n\mathbb{Z}" /> と、<InlineMath math="\mathbb{Z}[x]/(3) \cong (\mathbb{Z}/3\mathbb{Z})[x]" />（係数を法 3 で還元する）は使ってよい。</p>
                    <p className="mt-2">(1) <InlineMath math="(x - 1)" />　(2) <InlineMath math="(3)" />　(3) <InlineMath math="(3, x)" />　(4) <InlineMath math="(4, x)" /></p>
                    <ExerciseSolution>
                        <p>Theorem 3.1-1 と Theorem 3.2-1 を使う。</p>
                        <p className="mt-4">(1) 剰余環 <InlineMath math="\mathbb{Z}" /> は整域だが体でないので、素イデアルだが極大でない。</p>
                        <p className="mt-4">(2) 剰余環 <InlineMath math="(\mathbb{Z}/3\mathbb{Z})[x]" /> は体 <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> 上の多項式環なので整域である（最高次係数の積が <InlineMath math="0" /> でない）。しかし <InlineMath math="x" /> は単元でない（<InlineMath math="xg" /> の次数は 1 以上）ので体でない。よって素イデアルだが極大でない。</p>
                        <p className="mt-4">(3) 剰余環 <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> は体なので極大イデアル（したがって素イデアル）である。</p>
                        <p className="mt-4">(4) 剰余環 <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は <InlineMath math="\bar{2}^2 = \bar{0}" /> より整域でないので、素イデアルでも極大イデアルでもない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\mathbb{Z}/30\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/36\mathbb{Z}" /> の素イデアルと極大イデアルをすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 3.1-2 より、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の素イデアルは <InlineMath math="n\mathbb{Z}" /> を含む <InlineMath math="\mathbb{Z}" /> の素イデアル、すなわち <InlineMath math="n" /> の素因数 <InlineMath math="p" /> についての <InlineMath math="p\mathbb{Z}" /> に対応する（<InlineMath math="(0)" /> は <InlineMath math="n\mathbb{Z}" /> を含まない）。また有限環なので素イデアルと極大イデアルは一致する（Proposition 3.2-1）。</p>
                        <p className="mt-4"><InlineMath math="30 = 2 \cdot 3 \cdot 5" /> より、<InlineMath math="\mathbb{Z}/30\mathbb{Z}" /> の素イデアル（＝極大イデアル）は <InlineMath math="(\bar{2})" />、<InlineMath math="(\bar{3})" />、<InlineMath math="(\bar{5})" /> の 3 個である。<InlineMath math="36 = 2^2 \cdot 3^2" /> より、<InlineMath math="\mathbb{Z}/36\mathbb{Z}" /> の素イデアル（＝極大イデアル）は <InlineMath math="(\bar{2})" />、<InlineMath math="(\bar{3})" /> の 2 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="\mathbb{Z}/9\mathbb{Z}" /> が局所環であることを、単元でない元全体がイデアルであることを確かめて示せ。また、その剰余体を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\mathbb{Z}/9\mathbb{Z})^\times" /> は <InlineMath math="9" /> と互いに素な剰余類 <InlineMath math="\bar{1}, \bar{2}, \bar{4}, \bar{5}, \bar{7}, \bar{8}" /> なので、単元でない元は <InlineMath math="\bar{0}, \bar{3}, \bar{6}" /> である。これは主イデアル <InlineMath math="(\bar{3})" /> に等しい。Proposition 3.3-1 より <InlineMath math="\mathbb{Z}/9\mathbb{Z}" /> は局所環で、極大イデアルは <InlineMath math="(\bar{3})" /> である。剰余体は第三同型定理より <InlineMath math="(\mathbb{Z}/9\mathbb{Z})/(\bar{3}) \cong \mathbb{Z}/3\mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>体 <InlineMath math="\mathbb{F}_2 = \mathbb{Z}/2\mathbb{Z}" /> 上の多項式環で、<InlineMath math="(x^2 + x + 1)" /> は極大イデアルであることを、剰余環 <InlineMath math="K = \mathbb{F}_2[x]/(x^2 + x + 1)" /> が体であることを確かめて示せ。ただし、<InlineMath math="K" /> の元が <InlineMath math="\bar{0}, \bar{1}, \bar{x}, \overline{x + 1}" /> の 4 個であることは使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K" /> では <InlineMath math="\bar{x}^2 = \overline{-x - 1} = \overline{x + 1}" /> である（係数は法 2）。よって</p>
                        <BlockMath math="\bar{x} \cdot \overline{x + 1} = \bar{x}^2 + \bar{x} = \overline{2x + 1} = \bar{1}" />
                        <p>であり、<InlineMath math="\bar{x}" /> と <InlineMath math="\overline{x + 1}" /> は互いに逆元である。<InlineMath math="\bar{1}" /> も単元なので、<InlineMath math="0" /> でない 3 個の元はすべて単元であり、<InlineMath math="\bar{1} \neq \bar{0}" /> である。よって <InlineMath math="K" /> は 4 個の元からなる体であり、Theorem 3.2-1 より <InlineMath math="(x^2 + x + 1)" /> は極大イデアルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>可換環 <InlineMath math="R" /> の各元 <InlineMath math="a" /> について、<InlineMath math="a^n = a" /> となる整数 <InlineMath math="n \geq 2" />（<InlineMath math="a" /> に依存してよい）が存在するとする。<InlineMath math="R" /> の素イデアルはすべて極大イデアルであることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P" /> を素イデアルとすると、<InlineMath math="D = R/P" /> は整域である（Theorem 3.1-1）。<InlineMath math="\bar{a} \in D" />、<InlineMath math="\bar{a} \neq \bar{0}" /> とし、<InlineMath math="a^n = a" /> とすると</p>
                        <BlockMath math="\bar{a}(\bar{a}^{n-1} - \bar{1}) = \bar{0}" />
                        <p>である。<InlineMath math="D" /> は整域で <InlineMath math="\bar{a} \neq \bar{0}" /> なので <InlineMath math="\bar{a}^{n-1} = \bar{1}" />、すなわち <InlineMath math="\bar{a} \cdot \bar{a}^{n-2} = \bar{1}" /> となり、<InlineMath math="\bar{a}" /> は単元である。よって <InlineMath math="D" /> は体であり、Theorem 3.2-1 より <InlineMath math="P" /> は極大イデアルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>(1) 可換環の全射準同型 <InlineMath math="f : R \to S" /> と <InlineMath math="S" /> の極大イデアル <InlineMath math="M" /> について、<InlineMath math="f^{-1}(M)" /> は <InlineMath math="R" /> の極大イデアルであることを示せ。</p>
                    <p className="mt-2">(2) 全射でない準同型では (1) が成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>(1) 合成 <InlineMath math="R \xrightarrow{f} S \to S/M" /> は全射準同型で、その核は <InlineMath math="f^{-1}(M)" /> である。第一同型定理より <InlineMath math="R/f^{-1}(M) \cong S/M" /> であり、右辺は体である（Theorem 3.2-1）。よって <InlineMath math="f^{-1}(M)" /> は極大イデアルである。</p>
                        <p className="mt-4">(2) 包含 <InlineMath math="\iota : \mathbb{Z} \to \mathbb{Q}" /> と <InlineMath math="\mathbb{Q}" /> の極大イデアル <InlineMath math="(0)" /> を考えると、<InlineMath math="\iota^{-1}((0)) = (0)" /> は <InlineMath math="\mathbb{Z}" /> の極大イデアルでない（素イデアルではある。Proposition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>可換環 <InlineMath math="R, S" /> について、直積環 <InlineMath math="R \times S" /> のイデアルはすべて <InlineMath math="I \times J" />（<InlineMath math="I" /> は <InlineMath math="R" /> の、<InlineMath math="J" /> は <InlineMath math="S" /> のイデアル）の形であることを示せ。さらに <InlineMath math="R \times S" /> の極大イデアルは <InlineMath math="M \times S" />（<InlineMath math="M" /> は <InlineMath math="R" /> の極大イデアル）または <InlineMath math="R \times N" />（<InlineMath math="N" /> は <InlineMath math="S" /> の極大イデアル）の形であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K" /> を <InlineMath math="R \times S" /> のイデアルとし、<InlineMath math="I = \{a \mid (a, 0) \in K\}" />、<InlineMath math="J = \{b \mid (0, b) \in K\}" /> とおく。これらはイデアルである。<InlineMath math="(a, b) \in K" /> なら <InlineMath math="(a, 0) = (a, b)(1, 0) \in K" />、<InlineMath math="(0, b) = (a, b)(0, 1) \in K" /> なので <InlineMath math="a \in I" />、<InlineMath math="b \in J" /> である。逆に <InlineMath math="a \in I" />、<InlineMath math="b \in J" /> なら <InlineMath math="(a, b) = (a, 0) + (0, b) \in K" /> である。よって <InlineMath math="K = I \times J" /> である。</p>
                        <p className="mt-4">成分ごとの射影を考えると、<InlineMath math="(R \times S)/(I \times J) \cong R/I \times S/J" /> である（第一同型定理）。2 つの零環でない環の直積は <InlineMath math="(1, 0)(0, 1) = (0, 0)" /> より整域でないので、これが体となるのは一方の成分が零環で他方が体のとき、すなわち <InlineMath math="I = R" /> かつ <InlineMath math="J" /> が極大、または <InlineMath math="J = S" /> かつ <InlineMath math="I" /> が極大のときに限る（Theorem 3.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>可換環 <InlineMath math="R" /> の冪零元全体の集合は、<InlineMath math="R" /> のすべての素イデアルの共通部分に等しいことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>冪零元全体を <InlineMath math="N" /> とする。<InlineMath math="f^n = 0" /> なら、任意の素イデアル <InlineMath math="P" /> について <InlineMath math="f^n = 0 \in P" /> であり、素イデアルの定義を繰り返し使うと <InlineMath math="f \in P" /> である。よって <InlineMath math="N" /> はすべての素イデアルに含まれる。</p>
                        <p className="mt-4">逆に <InlineMath math="f" /> が冪零でないとし、<InlineMath math="f" /> を含まない素イデアルを構成する。<InlineMath math="S = \{1, f, f^2, \ldots\}" /> は <InlineMath math="0" /> を含まない。<InlineMath math="S" /> と交わらないイデアル全体を <InlineMath math="\Sigma" /> とし、包含で順序づける。<InlineMath math="(0) \in \Sigma" /> であり、鎖の和集合はイデアルで <InlineMath math="S" /> と交わらないので（Theorem 3.3-2 の証明と同様）、<InlineMath math="\Sigma" /> は帰納的である。ツォルンの補題より極大元 <InlineMath math="P" /> がある。<InlineMath math="1 \in S" /> なので <InlineMath math="P \neq R" /> である。</p>
                        <p className="mt-4"><InlineMath math="P" /> が素イデアルであることを示す。<InlineMath math="a, b \notin P" /> とする。<InlineMath math="P + (a)" />、<InlineMath math="P + (b)" /> は <InlineMath math="P" /> を真に含むので、極大性より <InlineMath math="S" /> と交わる。すなわち <InlineMath math="f^m = p_1 + ra" />、<InlineMath math="f^n = p_2 + sb" />（<InlineMath math="p_1, p_2 \in P" />）と書ける。</p>
                        <BlockMath math="f^{m+n} = p_1 p_2 + p_1 sb + p_2 ra + rs\,ab" />
                        <p>であり、<InlineMath math="ab \in P" /> なら右辺は <InlineMath math="P" /> に属して <InlineMath math="P \cap S \neq \emptyset" /> となり矛盾する。よって <InlineMath math="ab \notin P" /> であり、<InlineMath math="P" /> は <InlineMath math="f" /> を含まない素イデアルである。以上より、<InlineMath math="N" /> はすべての素イデアルの共通部分に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>零環でない可換環 <InlineMath math="R" /> が局所環であるための必要十分条件は、任意の <InlineMath math="a \in R" /> について <InlineMath math="a" /> と <InlineMath math="1 - a" /> の少なくとも一方が単元であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R" /> が局所環で極大イデアルを <InlineMath math="\mathfrak{m}" /> とする。<InlineMath math="a" /> と <InlineMath math="1 - a" /> がともに単元でなければ、Proposition 3.3-1 よりともに <InlineMath math="\mathfrak{m}" /> に属し、<InlineMath math="1 = a + (1 - a) \in \mathfrak{m}" /> となって矛盾する。</p>
                        <p className="mt-4">逆を示す。<InlineMath math="N = R \setminus R^\times" /> がイデアルであることを示せば、Proposition 3.3-1 より <InlineMath math="R" /> は局所環である。<InlineMath math="0 \in N" /> である。<InlineMath math="a \in N" />、<InlineMath math="r \in R" /> とする。<InlineMath math="ra" /> が単元なら <InlineMath math="a \cdot r(ra)^{-1} = 1" /> となり <InlineMath math="a" /> が単元になるので、<InlineMath math="ra \in N" /> である。特に <InlineMath math="-a \in N" /> である。</p>
                        <p className="mt-4"><InlineMath math="a, b \in N" /> とし、<InlineMath math="a + b = u" /> が単元であると仮定する。<InlineMath math="au^{-1} + bu^{-1} = 1" /> であり、上で示したことから <InlineMath math="au^{-1} \in N" /> なので、仮定より <InlineMath math="1 - au^{-1} = bu^{-1}" /> は単元である。すると <InlineMath math="b = (bu^{-1})u" /> は単元となり矛盾する。よって <InlineMath math="a + b \in N" /> であり、<InlineMath math="N" /> はイデアルである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>零環でない可換環 <InlineMath math="R" /> の真のイデアルがすべて素イデアルであるとする。<InlineMath math="R" /> は体であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(0)" /> は真のイデアルなので素イデアルであり、<InlineMath math="R" /> は整域である（Theorem 3.1-1）。</p>
                        <p className="mt-4"><InlineMath math="a \neq 0" /> が単元でないと仮定する。<InlineMath math="a^2" /> も単元でない（<InlineMath math="a^2 b = 1" /> なら <InlineMath math="a(ab) = 1" />）ので、<InlineMath math="(a^2)" /> は真のイデアルであり、仮定より素イデアルである。<InlineMath math="a \cdot a \in (a^2)" /> なので <InlineMath math="a \in (a^2)" />、すなわち <InlineMath math="a = a^2 b" /> となる <InlineMath math="b" /> がある。<InlineMath math="a(1 - ab) = 0" /> で <InlineMath math="R" /> は整域、<InlineMath math="a \neq 0" /> なので <InlineMath math="ab = 1" /> となり、<InlineMath math="a" /> が単元であることに矛盾する。よって <InlineMath math="0" /> でない元はすべて単元であり、<InlineMath math="R" /> は体である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
