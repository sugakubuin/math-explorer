import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_17_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>状態 <InlineMath math="1, 2, 3, 4" /> の連鎖で、<InlineMath math="p(1,1) = p(1,2) = 1/2" />、<InlineMath math="p(2,1) = 1" />、<InlineMath math="p(3,2) = 1/3" />、<InlineMath math="p(3,4) = 2/3" />、<InlineMath math="p(4,4) = 1" /> とする。通信類を求め、各状態が再帰的か一時的かを答えよ。</p>
                    <ExerciseSolution>
                        <p>通信類は <InlineMath math="\lbrace 1,2 \rbrace" />、<InlineMath math="\lbrace 3 \rbrace" />、<InlineMath math="\lbrace 4 \rbrace" /> である。<InlineMath math="\lbrace 1,2 \rbrace" /> と <InlineMath math="\lbrace 4 \rbrace" /> は閉じた有限の類だから再帰的で、<InlineMath math="\lbrace 3 \rbrace" /> は閉じていないので一時的である（Proposition 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p>次の2つの連鎖の周期を求めよ。いずれも状態は <InlineMath math="0, 1, 2, 3" /> で、示した移動だけが正の確率をもつ。</p>
                    <p className="mt-2">(1) <InlineMath math="0 \to 1 \to 2 \to 3 \to 0" /> と <InlineMath math="2 \to 0" />。</p>
                    <p className="mt-2">(2) <InlineMath math="0 \to 1 \to 2 \to 3 \to 0" /> と <InlineMath math="2 \to 1" />。</p>
                    <ExerciseSolution>
                        <p>どちらも既約だから、状態 <InlineMath math="1" /> または <InlineMath math="0" /> の周期を調べればよい（Theorem 2.4-2）。</p>
                        <p className="mt-2">(1) 状態 <InlineMath math="0" /> に戻る道として、長さ <InlineMath math="4" /> の道と長さ <InlineMath math="3" /> の道 <InlineMath math="0 \to 1 \to 2 \to 0" /> がある。最大公約数は <InlineMath math="1" /> で、周期は <InlineMath math="1" /> である。</p>
                        <p className="mt-2">(2) 状態 <InlineMath math="1" /> に戻る道は、長さ <InlineMath math="2" /> の道 <InlineMath math="1 \to 2 \to 1" /> と長さ <InlineMath math="4" /> の道を組み合わせたものである。長さはすべて偶数で <InlineMath math="2" /> を含むので、周期は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="p(0,0) = p(0,1) = 0.5" />、<InlineMath math="p(1,0) = 0.2" />、<InlineMath math="p(1,1) = 0.8" /> の2状態の連鎖で、状態 <InlineMath math="0" /> の平均再帰時間 <InlineMath math="m_0" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>状態 <InlineMath math="0" /> から確率 <InlineMath math="0.5" /> で1回で戻る。確率 <InlineMath math="0.5" /> で状態 <InlineMath math="1" /> に移り、そこから <InlineMath math="0" /> に戻るまでの回数の平均は <InlineMath math="1/0.2 = 5" /> である。よって</p>
                        <BlockMath math="m_0 = 1 + 0.5 \cdot 5 = 3.5" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>状態 <InlineMath math="0, 1, 2" /> の連鎖で、<InlineMath math="0" /> からは <InlineMath math="0, 1, 2" /> へ確率 <InlineMath math="1/3" /> ずつ移り、<InlineMath math="1" /> と <InlineMath math="2" /> は吸収状態とする。<InlineMath math="0" /> から出発するとき、<InlineMath math="0" /> を時刻 <InlineMath math="1" /> 以降に <InlineMath math="k" /> 回以上訪れる確率と、訪問回数の期待値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> に戻るには、毎回 <InlineMath math="0" /> に留まるしかないので、<InlineMath math="\rho_{00} = 1/3" /> である。訪問回数の公式（Theorem 2.2-1）より、<InlineMath math="k" /> 回以上訪れる確率は <InlineMath math="(1/3)^k" /> である。期待値は</p>
                        <BlockMath math="\sum_{k=1}^{\infty} \frac{1}{3^k} = \frac12" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p>整数上で右へ確率 <InlineMath math="p" />、左へ確率 <InlineMath math="q = 1 - p" /> で動く歩み（<InlineMath math="p \neq 1/2" />）について、原点に戻る確率が <InlineMath math="2 \min(p,q)" /> であることを示せ。次の恒等式（<InlineMath math="|x| < 1/4" />）は用いてよい。</p>
                    <BlockMath math="\sum_{n=0}^{\infty} \binom{2n}{n} x^n = \frac{1}{\sqrt{1 - 4x}}" />
                    <ExerciseSolution>
                        <p><InlineMath math="p^{(2n)}(0,0)" /> は <InlineMath math="(pq)^n" /> に中央の二項係数を掛けたもので、奇数回後は <InlineMath math="0" /> である。<InlineMath math="p \neq 1/2" /> では <InlineMath math="pq < 1/4" /> で、<InlineMath math="1 - 4pq = (p-q)^2" /> だから、<InlineMath math="n = 0" /> の項を除いて</p>
                        <BlockMath math="\sum_{n=1}^{\infty} p^{(n)}(0,0) = \frac{1}{|p-q|} - 1" />
                        <p className="mt-2">となる。原点に戻る確率を <InlineMath math="\rho" /> とすると、訪問回数の期待値は <InlineMath math="\rho/(1-\rho)" /> である（Theorem 2.2-1）。これを上の値と等置して <InlineMath math="\rho = 1 - |p - q|" /> を得る。<InlineMath math="p + q = 1" /> だから、右辺は <InlineMath math="2 \min(p,q)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="\mathbb{Z}^d" /> 上で、<InlineMath math="d" /> 個の座標がそれぞれ独立に確率 <InlineMath math="1/2" /> ずつで <InlineMath math="\pm 1" /> 動く歩みを考える。原点が再帰的となる <InlineMath math="d" /> をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2n" /> 回後に原点にいる確率は、各座標の確率の積で <InlineMath math="u_n^d" /> である。ここで <InlineMath math="u_n" /> は1次元の歩みが <InlineMath math="2n" /> 回後に原点にいる確率である。中央二項係数の評価（Lemma 2.3-1）より</p>
                        <BlockMath math="\Bigl( \frac{1}{4n} \Bigr)^{d/2} \leq u_n^d \leq \Bigl( \frac{1}{2n+1} \Bigr)^{d/2}" />
                        <p className="mt-2">である。和は <InlineMath math="d \leq 2" /> で発散し、<InlineMath math="d \geq 3" /> で収束する。よって再帰的なのは <InlineMath math="d = 1, 2" /> である（Theorem 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>ある状態 <InlineMath math="x" /> に戻る道として、長さ <InlineMath math="4" /> のものと長さ <InlineMath math="7" /> のものがあるとする。これらを何回か繰り返してつなぐことで作れる長さを考える。<InlineMath math="N" /> 以上の整数がすべて作れるような最小の <InlineMath math="N" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>作れる長さは <InlineMath math="4a + 7b" />（<InlineMath math="a, b \geq 0" />）である。<InlineMath math="18 = 4 + 14" />、<InlineMath math="19 = 12 + 7" />、<InlineMath math="20 = 4 \cdot 5" />、<InlineMath math="21 = 7 \cdot 3" /> が作れるので、これらに <InlineMath math="4" /> を足していけば <InlineMath math="18" /> 以上はすべて作れる。一方、<InlineMath math="17" />、<InlineMath math="10" />、<InlineMath math="3" /> はいずれも <InlineMath math="4" /> の倍数でないので、<InlineMath math="17" /> は作れない。よって <InlineMath math="N = 18" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>状態 <InlineMath math="y" /> が一時的ならば、すべての状態 <InlineMath math="x" /> に対して <InlineMath math="\displaystyle \sum_{n=1}^{\infty} p^{(n)}(x,y) < \infty" /> であり、特に <InlineMath math="p^{(n)}(x,y) \to 0" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x" /> から出発して時刻 <InlineMath math="1" /> 以降に <InlineMath math="y" /> を訪れる回数を <InlineMath math="N_y" /> とする。<InlineMath math="N_y" /> は指示関数の和だから、単調収束定理より</p>
                        <BlockMath math="\mathbb{E}_x[N_y] = \sum_{n=1}^{\infty} p^{(n)}(x,y)" />
                        <p className="mt-2">である。一方、非負整数値の確率変数の期待値は <InlineMath math="\displaystyle \mathbb{E}_x[N_y] = \sum_{k \geq 1} \mathbb{P}_x(N_y \geq k)" /> と書ける。<InlineMath math="\mathbb{P}_x(N_y \geq k) = \rho_{xy} \, \rho_{yy}^{k-1}" /> であり（Theorem 2.2-1）、一時的だから <InlineMath math="\rho_{yy} < 1" /> である。よって</p>
                        <BlockMath math="\sum_{n=1}^{\infty} p^{(n)}(x,y) = \frac{\rho_{xy}}{1 - \rho_{yy}} < \infty" />
                        <p className="mt-2">となる。収束する級数の項は <InlineMath math="0" /> に収束するので、<InlineMath math="p^{(n)}(x,y) \to 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p>周期 <InlineMath math="d" /> の既約な連鎖の状態空間は、空でない互いに交わらない集合 <InlineMath math="S_0, \ldots, S_{d-1}" /> に分割でき、<InlineMath math="x \in S_r" /> かつ <InlineMath math="p(x,y) > 0" /> ならば <InlineMath math="y \in S_{r+1}" /> となることを証明せよ。添字は <InlineMath math="d" /> を法として考える。</p>
                    <ExerciseSolution>
                        <p>状態 <InlineMath math="o" /> を固定する。既約性より、各 <InlineMath math="x" /> に対して <InlineMath math="p^{(n)}(o,x) > 0" /> となる <InlineMath math="n" /> がある。このような2つの <InlineMath math="n, n'" /> と、<InlineMath math="p^{(m)}(x,o) > 0" /> となる <InlineMath math="m" /> をとると、<InlineMath math="n+m" /> と <InlineMath math="n'+m" /> はともに <InlineMath math="o" /> に戻れる回数である。<InlineMath math="o" /> の周期は <InlineMath math="d" /> だから、どちらも <InlineMath math="d" /> の倍数で、<InlineMath math="n \equiv n' \pmod d" /> となる。</p>
                        <p className="mt-2">そこで、この共通の剰余が <InlineMath math="r" /> である <InlineMath math="x" /> の全体を <InlineMath math="S_r" /> とすれば、<InlineMath math="S" /> の分割が得られる。<InlineMath math="x \in S_r" />、<InlineMath math="p(x,y) > 0" /> ならば、<InlineMath math="p^{(n+1)}(o,y) \geq p^{(n)}(o,x) p(x,y) > 0" /> だから <InlineMath math="y \in S_{r+1}" /> である。</p>
                        <p className="mt-2"><InlineMath math="o \in S_0" /> であり、既約性より各状態から正の確率で移れる状態があるので、<InlineMath math="o" /> から1歩ずつ進めば <InlineMath math="S_1, \ldots, S_{d-1}" /> も空でないことが分かる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p>既約で非周期的な連鎖 <InlineMath math="(X_n)" /> と、同じ遷移確率をもつ独立な連鎖 <InlineMath math="(Y_n)" /> をとる。組 <InlineMath math="(X_n, Y_n)" /> の連鎖は既約であることを証明せよ。また、非周期性の仮定を外すと結論が成り立たない例を挙げよ。</p>
                    <ExerciseSolution>
                        <p>独立性より、組の連鎖の <InlineMath math="n" /> 段の遷移確率は、<InlineMath math="(x,y)" /> から <InlineMath math="(z,w)" /> へ <InlineMath math="p^{(n)}(x,z) \, p^{(n)}(y,w)" /> である。既約で非周期的だから、十分大きいすべての <InlineMath math="n" /> で <InlineMath math="p^{(n)}(x,z) > 0" /> であり、同じく <InlineMath math="p^{(n)}(y,w) > 0" /> である（Lemma 2.4-2）。両方が成り立つ <InlineMath math="n" /> をとれば積は正である。よって組の連鎖は既約である。</p>
                        <p className="mt-2">非周期性を外した例として、2つの状態を確率 <InlineMath math="1" /> で交互に移る連鎖をとる。これは既約で周期 <InlineMath math="2" /> である。組の連鎖では、<InlineMath math="(0,0)" /> から移れるのは <InlineMath math="(1,1)" /> と <InlineMath math="(0,0)" /> だけで、<InlineMath math="(0,1)" /> には到達できない。よって既約でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
