import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_17_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>状態 <InlineMath math="0, 1, 2, 3" /> で、<InlineMath math="0" /> と <InlineMath math="3" /> は吸収状態とし、<InlineMath math="1" /> と <InlineMath math="2" /> からは左へ確率 <InlineMath math="1/3" />、右へ確率 <InlineMath math="2/3" /> で移る。状態 <InlineMath math="1, 2" /> から出発して <InlineMath math="3" /> に吸収される確率を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(1) = (2/3) h(2)" />、<InlineMath math="h(2) = h(1)/3 + 2/3" /> である（Theorem 4.1-1）。解くと <InlineMath math="h(1) = 4/7" />、<InlineMath math="h(2) = 6/7" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>公平な賭けを所持金 <InlineMath math="3" /> 円で始め、所持金が <InlineMath math="0" /> か <InlineMath math="10" /> になったら終了する。<InlineMath math="10" /> 円に達する確率と、終了までの平均回数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p = 1/2" /> の場合の公式より、<InlineMath math="10" /> 円に達する確率は <InlineMath math="3/10" /> である（Theorem 4.2-1）。平均回数は <InlineMath math="3 \cdot (10 - 3) = 21" /> である（Theorem 4.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>子の数が <InlineMath math="0, 1, 2" /> である確率がそれぞれ <InlineMath math="1/4, 1/4, 1/2" /> のガルトン＝ワトソン過程で、1人から始める。第3世代の人数の期待値と、絶滅確率を求めよ。</p>
                    <ExerciseSolution>
                        <p>子の数の平均は <InlineMath math="\mu = 1/4 + 1 = 5/4" /> だから、<InlineMath math="\mathbb{E}[Z_3] = (5/4)^3 = 125/64" /> である。絶滅確率は <InlineMath math="G(s) = 1/4 + s/4 + s^2/2 = s" /> の最小の非負解である。整理すると <InlineMath math="2s^2 - 3s + 1 = 0" /> で、解は <InlineMath math="1/2" /> と <InlineMath math="1" /> だから、絶滅確率は <InlineMath math="1/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>公平なコインを投げ続ける。表が2回続くまでの平均回数と、表の直後に裏が出る（表裏の順に並ぶ）までの平均回数を、それぞれ連立方程式で求めよ。</p>
                    <ExerciseSolution>
                        <p>表表の場合、直前までに続いている表の数 <InlineMath math="0, 1" /> を状態とし、平均の残り回数を <InlineMath math="k_0, k_1" /> とすると</p>
                        <BlockMath math="k_0 = 1 + \frac{k_0 + k_1}{2}, \quad k_1 = 1 + \frac{k_0}{2}" />
                        <p className="mt-2">である。解くと <InlineMath math="k_0 = 6" /> である。</p>
                        <p className="mt-2">表裏の場合、直前が表でない状態と表である状態をとると、<InlineMath math="k_0 = 1 + (k_0 + k_1)/2" />、<InlineMath math="k_1 = 1 + k_1/2" /> である。よって <InlineMath math="k_1 = 2" />、<InlineMath math="k_0 = 4" /> となる。同じ長さの並びでも、待ち時間は異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p>1回の勝率が <InlineMath math="p = 0.6" /> の賭けを所持金 <InlineMath math="2" /> 円で始め、<InlineMath math="0" /> 円か <InlineMath math="4" /> 円になったら終了する。勝つ確率と、終了までの平均回数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r = q/p = 2/3" /> だから、勝つ確率は</p>
                        <BlockMath math="h(2) = \frac{1 - r^2}{1 - r^4} = \frac{9}{13}" />
                        <p className="mt-2">である（Theorem 4.2-1）。平均回数は</p>
                        <BlockMath math="D(2) = \frac{2 - 4 h(2)}{q - p} = \frac{50}{13}" />
                        <p className="mt-2">である（Theorem 4.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="0 < i < N" /> とする。対称な歩み <InlineMath math="S_n" /> を <InlineMath math="S_0 = i" /> から出発させ、<InlineMath math="0" /> か <InlineMath math="N" /> に初めて着く時刻を <InlineMath math="T" /> とする。<InlineMath math="S_n^2 - n" /> がマルチンゲールであることを用いて、<InlineMath math="\mathbb{E}[T] = i(N-i)" /> を示せ。<InlineMath math="T < \infty" /> a.s. と <InlineMath math="\mathbb{P}(S_T = N) = i/N" /> は用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \wedge T" /> は有界な停止時刻だから、停止定理（Theorem 4.3-1）より</p>
                        <BlockMath math="\mathbb{E}[S_{n \wedge T}^2] - \mathbb{E}[n \wedge T] = i^2" />
                        <p className="mt-2">である。<InlineMath math="0 \leq S_{n \wedge T} \leq N" /> だから、<InlineMath math="n \to \infty" /> とすると、第1項には有界収束定理、第2項には単調収束定理が使える。よって <InlineMath math="\mathbb{E}[S_T^2] - \mathbb{E}[T] = i^2" /> である。<InlineMath math="\mathbb{E}[S_T^2] = N^2 \cdot i/N = Ni" /> だから、<InlineMath math="\mathbb{E}[T] = i(N-i)" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p>さいころを、<InlineMath math="5" /> か <InlineMath math="6" /> の目が出るまで振り続ける。出た目の合計（最後の目を含む）の期待値を求めよ。</p>
                    <ExerciseSolution>
                        <p>振る回数 <InlineMath math="T" /> は停止時刻で、各回で終了する確率が <InlineMath math="1/3" /> の幾何分布に従うので <InlineMath math="\mathbb{E}[T] = 3" /> である。1回の目の期待値は <InlineMath math="7/2" /> だから、ウォルドの等式（Theorem 4.3-2）より、合計の期待値は</p>
                        <BlockMath math="3 \cdot \frac72 = \frac{21}{2}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>有限状態の連鎖で、どの状態からも集合 <InlineMath math="A" /> に到達できるとする。定数 <InlineMath math="N" /> と <InlineMath math="0 < \varepsilon \leq 1" /> があって、すべての <InlineMath math="x" /> と <InlineMath math="k \geq 0" /> で <InlineMath math="\mathbb{P}_x(H_A > kN) \leq (1-\varepsilon)^k" /> となることを証明し、すべての <InlineMath math="m \geq 1" /> で <InlineMath math="\mathbb{E}_x[H_A^m] < \infty" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>状態は有限個で、どの状態からも <InlineMath math="A" /> に到達できるので、ある <InlineMath math="N" /> と <InlineMath math="\varepsilon > 0" /> があって、すべての <InlineMath math="x" /> で <InlineMath math="\mathbb{P}_x(H_A \leq N) \geq \varepsilon" /> となる。</p>
                        <p className="mt-2">不等式を <InlineMath math="k" /> の帰納法で示す。<InlineMath math="k = 0" /> は明らかである。事象 <InlineMath math="\lbrace H_A > kN \rbrace" /> は時刻 <InlineMath math="kN" /> までの情報で定まる。そのうえで <InlineMath math="X_{kN} = y" /> とすると、マルコフ性（Theorem 1.4-1）より、さらに <InlineMath math="N" /> 回 <InlineMath math="A" /> に入らない確率は <InlineMath math="\mathbb{P}_y(H_A > N) \leq 1 - \varepsilon" /> である。<InlineMath math="y" /> について和をとると</p>
                        <BlockMath math="\mathbb{P}_x(H_A > (k+1) N) \leq (1-\varepsilon) \, \mathbb{P}_x(H_A > kN)" />
                        <p className="mt-2">となり、帰納法が進む。</p>
                        <p className="mt-2"><InlineMath math="kN < H_A \leq (k+1)N" /> の上では <InlineMath math="H_A^m \leq (k+1)^m N^m" /> だから</p>
                        <BlockMath math="\mathbb{E}_x[H_A^m] \leq N^m \sum_{k=0}^{\infty} (k+1)^m (1-\varepsilon)^k" />
                        <p className="mt-2">である。右辺は比の判定法より収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>ガルトン＝ワトソン過程の子の数の母関数 <InlineMath math="G" /> が、<InlineMath math="G(q) = q" /> を満たす <InlineMath math="0 < q < 1" /> をもつとし、子の数が常に <InlineMath math="1" /> 人である場合は除く。<InlineMath math="q^{Z_n}" /> がマルチンゲールであることを示し、1人から始めた過程の絶滅確率が <InlineMath math="q" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z_n = k" /> のとき、<InlineMath math="Z_{n+1}" /> は独立な <InlineMath math="k" /> 個の子の数の和だから、独立性より</p>
                        <BlockMath math="\mathbb{E}[q^{Z_{n+1}} \mid \mathcal{F}_n] = G(q)^{Z_n} = q^{Z_n}" />
                        <p className="mt-2">である。よってマルチンゲールで、<InlineMath math="\mathbb{E}[q^{Z_n}] = q^{Z_0} = q" /> である。</p>
                        <p className="mt-2">仮定より、1人の子の数が <InlineMath math="1" /> である確率は <InlineMath math="1" /> でない。よって確率1で、<InlineMath math="Z_n" /> はある時刻以後 <InlineMath math="0" /> であるか、<InlineMath math="Z_n \to \infty" /> である（Proposition 4.4-2）。前者では <InlineMath math="q^{Z_n} \to 1" />、後者では <InlineMath math="q^{Z_n} \to 0" /> である。<InlineMath math="0 \leq q^{Z_n} \leq 1" /> だから有界収束定理が使えて、<InlineMath math="\displaystyle q = \lim \mathbb{E}[q^{Z_n}]" /> は絶滅する確率に等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="V" /> を <InlineMath math="S" /> 上の非負の関数とし、すべての <InlineMath math="x \notin A" /> で <InlineMath math="\displaystyle \sum_y p(x,y) V(y) \leq V(x) - 1" /> が成り立つとする。すべての <InlineMath math="x \notin A" /> で <InlineMath math="\mathbb{E}_x[H_A] \leq V(x)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="n \geq 1" /> と <InlineMath math="x \notin A" /> で、次を帰納法により示す。</p>
                        <BlockMath math="V(x) \geq \sum_{m=0}^{n-1} \mathbb{P}_x(H_A > m)" />
                        <p className="mt-2"><InlineMath math="n = 1" /> では、仮定と <InlineMath math="V \geq 0" /> より <InlineMath math="\displaystyle V(x) \geq 1 + \sum_y p(x,y) V(y) \geq 1" /> で、右辺は <InlineMath math="1" /> だから成り立つ。<InlineMath math="n" /> で成り立つとする。<InlineMath math="y \in A" /> の項を <InlineMath math="V(y) \geq 0" /> で捨て、<InlineMath math="y \notin A" /> に帰納法の仮定を使うと</p>
                        <BlockMath math="V(x) \geq 1 + \sum_{y \notin A} p(x,y) \sum_{m=0}^{n-1} \mathbb{P}_y(H_A > m)" />
                        <p className="mt-2">となる。<InlineMath math="x \notin A" /> だから、マルコフ性より <InlineMath math="\displaystyle \sum_{y \notin A} p(x,y) \mathbb{P}_y(H_A > m) = \mathbb{P}_x(H_A > m+1)" /> である。よって <InlineMath math="n+1" /> の場合が従う。<InlineMath math="n \to \infty" /> とすれば右辺は <InlineMath math="\mathbb{E}_x[H_A]" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
