import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_6_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>2 元で長さ 15、最小距離 5 の符号の語数 <InlineMath math="M" /> について、ハミング限界から得られる上界を求めよ。また、線形符号の場合の、次元 <InlineMath math="k" /> の上界を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = \lfloor (5 - 1)/2 \rfloor = 2" /> で、球の大きさは <InlineMath math="V_2(15, 2) = 1 + 15 + 105 = 121" /> である。ハミング限界 <InlineMath math="M \cdot 121 \le 2^{15} = 32768" /> から、<InlineMath math="M \le 32768/121 \approx 270.8" /> で、<InlineMath math="M \le 270" /> である。</p>
                        <p>線形符号では <InlineMath math="M = 2^k" /> で、<InlineMath math="2^8 = 256 \le 270 < 512 = 2^9" /> より、<InlineMath math="k \le 8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>パラメータ <InlineMath math="[10, 5, 7]_q" /> の線形符号は、<InlineMath math="q" /> によらず存在しないことを、シングルトン限界を使って示せ。（Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p>シングルトン限界は、<InlineMath math="d \le n - k + 1" /> である。<InlineMath math="n = 10,\ k = 5" /> では、<InlineMath math="d \le 6" /> で、<InlineMath math="d = 7" /> は不可能である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>ギルバート＝ヴァルシャモフ限界により、2 元で長さ 10、最小距離 3 の符号で、語数が少なくとも <InlineMath math="2^{10}/V_2(10, 2)" /> であるものが存在する。この下界の値と、それを満たす整数の語数の最小値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V_2(10, 2) = 1 + 10 + 45 = 56" /> で、<InlineMath math="2^{10}/56 = 1024/56 \approx 18.29" /> である。語数は整数なので、少なくとも 19 語の符号が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>2 元符号で、長さ <InlineMath math="n" />、偶数の最小距離 <InlineMath math="d" /> が <InlineMath math="2d > n" /> を満たすとき、語数 <InlineMath math="M" /> は <InlineMath math="M \le 2\lfloor d/(2d - n) \rfloor" /> を満たす。<InlineMath math="n = 10,\ d = 6" /> のときの上界を求めよ。（Theorem 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2d - n = 12 - 10 = 2" /> で、<InlineMath math="d/(2d - n) = 6/2 = 3" /> である。したがって、<InlineMath math="M \le 2 \cdot 3 = 6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\mathbb{F}_3" /> 上の生成行列 <InlineMath math="G = \begin{pmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 2 \end{pmatrix}" /> の符号（テトラ符号）の最小距離が 3 であることを示し、MDS 符号であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>情報 <InlineMath math="(a, b)" /> の符号語は、<InlineMath math="(a, b, a + b, a + 2b)" /> である。<InlineMath math="(a, b) \ne (0, 0)" /> の 8 通りの符号語を書くと、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} &(1,0): 1011, \quad (2,0): 2022, \\ &(0,1): 0112, \quad (0,2): 0221, \\ &(1,1): 1120, \quad (2,2): 2210, \\ &(1,2): 1202, \quad (2,1): 2101 \end{aligned}" />
                        <p>すべて重みが 3 なので、最小距離は 3 である。シングルトン限界 <InlineMath math="n - k + 1 = 4 - 2 + 1 = 3" /> に等しいので、MDS 符号である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>相対最小距離 <InlineMath math="\delta = 0.2" /> の 2 元符号の符号化率 <InlineMath math="R" /> について、ギルバート＝ヴァルシャモフ限界の下界 <InlineMath math="1 - h_2(\delta)" />、ハミング限界の上界 <InlineMath math="1 - h_2(\delta/2)" />、プロットキン限界の上界 <InlineMath math="1 - 2\delta" /> を計算し、比べよ。ただし、<InlineMath math="h_2(0.2) \approx 0.7219" />、<InlineMath math="h_2(0.1) \approx 0.4690" /> とする。</p>
                    <ExerciseSolution>
                        <p>GV 限界の下界は <InlineMath math="1 - 0.7219 = 0.278" />、ハミング限界の上界は <InlineMath math="1 - 0.4690 = 0.531" />、プロットキン限界の上界は <InlineMath math="1 - 0.4 = 0.6" /> である。</p>
                        <p>この <InlineMath math="\delta" /> では、プロットキン限界の上界 0.6 は、ハミング限界の上界 0.531 より弱い。最良の符号化率は、0.278 から 0.531 の間にある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>MDS 符号 <InlineMath math="[n, k, n - k + 1]_q" /> の双対符号も MDS 符号で、そのパラメータは <InlineMath math="[n, n - k, k + 1]_q" /> である。この事実を使って、<InlineMath math="[6, 3, 4]_7" /> と <InlineMath math="[10, 4, 7]_q" /> の MDS 符号の双対符号のパラメータを求めよ。（Proposition 3.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="[6, 3, 4]_7" /> の双対は、<InlineMath math="[6, 3, 3 + 1]_7 = [6, 3, 4]_7" /> である。</p>
                        <p><InlineMath math="[10, 4, 7]_q" /> の双対は、<InlineMath math="[10, 6, 4 + 1]_q = [10, 6, 5]_q" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="q" /> 元の <InlineMath math="(n, M, d)" /> 符号について、シングルトン限界 <InlineMath math="M \le q^{\,n-d+1}" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>符号 <InlineMath math="C" /> の各符号語から、最初の <InlineMath math="d - 1" /> 個の座標を取り除いた、長さ <InlineMath math="n - d + 1" /> の語を考える。この写像は <InlineMath math="C" /> 上で単射である。なぜなら、2 つの異なる符号語が、取り除いた後でも一致すれば、それらは最初の <InlineMath math="d - 1" /> 個の座標でしか異ならず、距離が <InlineMath math="d - 1" /> 以下となって、最小距離 <InlineMath math="d" /> に反するからである。</p>
                        <p>したがって、<InlineMath math="M" /> は、長さ <InlineMath math="n - d + 1" /> の語の総数 <InlineMath math="q^{\,n-d+1}" /> 以下である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>任意の正の整数 <InlineMath math="n, d" /> と素数冪 <InlineMath math="q" /> に対し、<InlineMath math="M \ge q^n / V_q(n, d - 1)" /> を満たす、最小距離 <InlineMath math="d" /> 以上の <InlineMath math="q" /> 元の長さ <InlineMath math="n" /> の符号が存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>符号語を、次のように 1 つずつ加えていく（貪欲法）。いまの符号 <InlineMath math="C" /> に対し、すべての符号語から距離 <InlineMath math="d" /> 以上離れた語があれば、それを <InlineMath math="C" /> に加える。このような語がなくなったとき、手続きは終わる。</p>
                        <p>終了時の符号 <InlineMath math="C" /> を考える。作り方から、<InlineMath math="C" /> の異なる 2 語の距離は <InlineMath math="d" /> 以上である。また、<InlineMath math="\mathbb{F}_q^{\,n}" /> のすべての語 <InlineMath math="x" /> は、ある符号語から距離 <InlineMath math="d - 1" /> 以下にある（そうでなければ <InlineMath math="x" /> を加えられる）。つまり、半径 <InlineMath math="d - 1" /> の球 <InlineMath math="B(c, d - 1)" />（<InlineMath math="c \in C" />）が、全体を覆う。</p>
                        <p>したがって、<InlineMath math="|C|\, V_q(n, d - 1) \ge q^n" /> で、<InlineMath math="|C| \ge q^n / V_q(n, d - 1)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="[n, k, d]_q" /> 線形符号 <InlineMath math="C" /> で <InlineMath math="d \ge 2" /> とする。各符号語の最後の座標を取り除いて得られる符号 <InlineMath math="C'" /> は、<InlineMath math="[n - 1, k, d']_q" /> 線形符号で、<InlineMath math="d' \ge d - 1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>最後の座標を取り除く写像 <InlineMath math="\phi : C \to \mathbb{F}_q^{\,n-1}" /> は線形である。<InlineMath math="\phi(c) = 0" /> なら、<InlineMath math="c" /> の重みは 1 以下で、<InlineMath math="d \ge 2" /> なので <InlineMath math="c = 0" /> である。したがって、<InlineMath math="\phi" /> は単射で、<InlineMath math="C' = \phi(C)" /> は次元 <InlineMath math="k" /> の線形符号で、長さは <InlineMath math="n - 1" /> である。</p>
                        <p><InlineMath math="C'" /> の 0 でない符号語 <InlineMath math="\phi(c)" />（<InlineMath math="c \ne 0" />）の重みは、<InlineMath math="\mathrm{wt}(c)" /> から高々 1 減るだけなので、<InlineMath math="\mathrm{wt}(\phi(c)) \ge \mathrm{wt}(c) - 1 \ge d - 1" /> である。したがって、<InlineMath math="d' \ge d - 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
