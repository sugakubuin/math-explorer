import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>オイラー関数 <InlineMath math="\phi(n)" /> の定義を述べよ。また、定義に従って <InlineMath math="\phi(1)" /> と <InlineMath math="\phi(12)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>正の整数 <InlineMath math="n" /> に対し、<InlineMath math="1 \leq k \leq n" /> かつ <InlineMath math="\gcd(k, n) = 1" /> をみたす整数 <InlineMath math="k" /> の個数を <InlineMath math="\phi(n)" /> と書く（Definition 6.1-1）。</p>
                        <p className="mt-2"><InlineMath math="n = 1" /> では <InlineMath math="k = 1" /> が <InlineMath math="\gcd(1, 1) = 1" /> をみたすので <InlineMath math="\phi(1) = 1" /> である。<InlineMath math="n = 12" /> では、<InlineMath math="1 \leq k \leq 12" /> のうち <InlineMath math="12" /> と互いに素なのは <InlineMath math="1, 5, 7, 11" /> なので <InlineMath math="\phi(12) = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>乗法的関数と完全乗法的関数の定義を述べよ。また、<InlineMath math="\phi" /> が完全乗法的でないことを例で示せ。</p>
                    <ExerciseSolution>
                        <p>正の整数を変数とする関数 <InlineMath math="f" /> が <InlineMath math="f(1) = 1" /> をみたし、<InlineMath math="\gcd(m, n) = 1" /> である任意の正の整数 <InlineMath math="m, n" /> について <InlineMath math="f(mn) = f(m)f(n)" /> をみたすとき、<InlineMath math="f" /> を乗法的関数という。互いに素という条件なしにすべての <InlineMath math="m, n" /> でこの等式が成り立つとき、完全乗法的という（Definition 6.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\phi" /> は乗法的である（Theorem 6.2-1）が、完全乗法的ではない。実際、<InlineMath math="\phi(2) = 1" /> であり、<InlineMath math="\phi(4) = 2" />（<InlineMath math="1 \leq k \leq 4" /> で <InlineMath math="4" /> と互いに素なのは <InlineMath math="1, 3" />）なので</p>
                        <BlockMath math="\phi(2 \times 2) = 2 \neq 1 = \phi(2)\phi(2)" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>オイラーの定理の主張を述べよ。また、<InlineMath math="m = 10" />、<InlineMath math="a = 3" /> の場合に成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m" /> を正の整数とし、<InlineMath math="\gcd(a, m) = 1" /> とする。このとき <InlineMath math="a^{\phi(m)} \equiv 1 \pmod m" /> が成り立つ（Theorem 6.3-1）。</p>
                        <p className="mt-2"><InlineMath math="\phi(10) = 4" />（<InlineMath math="10" /> と互いに素なのは <InlineMath math="1, 3, 7, 9" />）であり、<InlineMath math="\gcd(3, 10) = 1" /> である。<InlineMath math="3^4 = 81 = 8 \times 10 + 1" /> なので <InlineMath math="3^4 \equiv 1 \pmod{10}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\phi(360)" /> と <InlineMath math="\phi(1001)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="360 = 2^3 \times 3^2 \times 5" /> なので、Corollary 6.2-1 より</p>
                        <BlockMath math="\begin{aligned} \phi(360) &= 360 \left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{3}\right)\left(1 - \frac{1}{5}\right) \\ &= 360 \cdot \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{4}{5} = 96 \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="1001 = 7 \times 11 \times 13" /> なので、<InlineMath math="\phi" /> の乗法性（Theorem 6.2-1）と <InlineMath math="\phi(p) = p - 1" />（Theorem 6.1-1）より</p>
                        <BlockMath math="\phi(1001) = \phi(7)\phi(11)\phi(13) = 6 \times 10 \times 12 = 720" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="7^{2026}" /> の下2桁を求めよ。</p>
                    <ExerciseSolution>
                        <p>下2桁は <InlineMath math="7^{2026} \bmod 100" /> である。<InlineMath math="\gcd(7, 100) = 1" />、<InlineMath math="\phi(100) = 100 \cdot \frac{1}{2} \cdot \frac{4}{5} = 40" /> なので、オイラーの定理（Theorem 6.3-1）より <InlineMath math="7^{40} \equiv 1 \pmod{100}" /> である。<InlineMath math="2026 = 40 \times 50 + 26" /> より</p>
                        <BlockMath math="7^{2026} \equiv 7^{26} \pmod{100}" />
                        <p className="mt-2">である。さらに <InlineMath math="7^2 = 49" />、<InlineMath math="7^4 = 49^2 = 2401 \equiv 1 \pmod{100}" /> なので、<InlineMath math="7^{26} = (7^4)^6 \cdot 7^2 \equiv 49 \pmod{100}" /> である。よって下2桁は <InlineMath math="49" /> である。</p>
                        <p className="mt-2">この例のように、<InlineMath math="a^e \equiv 1" /> となる最小の <InlineMath math="e" /> は <InlineMath math="\phi(m)" /> より小さいこともある（ここでは <InlineMath math="e = 4" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="n = 12" /> について、ガウスの公式 <InlineMath math="\displaystyle \sum_{d \mid n} \phi(d) = n" /> が成り立つことを確かめよ。さらに、<InlineMath math="1 \leq k \leq 12" /> の整数を <InlineMath math="\gcd(k, 12)" /> の値で分類し、各組の個数と <InlineMath math="\phi" /> の値との対応を説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="12" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> であり</p>
                        <BlockMath math="\begin{aligned} &\phi(1) + \phi(2) + \phi(3) + \phi(4) + \phi(6) + \phi(12) \\ &\quad = 1 + 1 + 2 + 2 + 2 + 4 \\ &\quad = 12 \end{aligned}" />
                        <p className="mt-2">なので、ガウスの公式（Theorem 6.4-1）が成り立つ。</p>
                        <p className="mt-2"><InlineMath math="1 \leq k \leq 12" /> を <InlineMath math="g = \gcd(k, 12)" /> で分類すると次のようになる。</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li><InlineMath math="g = 1" />：<InlineMath math="1, 5, 7, 11" />（4個）</li>
                            <li><InlineMath math="g = 2" />：<InlineMath math="2, 10" />（2個）</li>
                            <li><InlineMath math="g = 3" />：<InlineMath math="3, 9" />（2個）</li>
                            <li><InlineMath math="g = 4" />：<InlineMath math="4, 8" />（2個）</li>
                            <li><InlineMath math="g = 6" />：<InlineMath math="6" />（1個）</li>
                            <li><InlineMath math="g = 12" />：<InlineMath math="12" />（1個）</li>
                        </ul>
                        <p className="mt-2"><InlineMath math="\gcd(k, 12) = g" /> となる <InlineMath math="k" /> は、<InlineMath math="k = gj" /> で <InlineMath math="\gcd(j, 12/g) = 1" />、<InlineMath math="1 \leq j \leq 12/g" /> をみたすものなので、その個数は <InlineMath math="\phi(12/g)" /> である。例えば <InlineMath math="g = 2" /> の個数は <InlineMath math="\phi(6) = 2" />、<InlineMath math="g = 1" /> の個数は <InlineMath math="\phi(12) = 4" /> である。各組の個数を足すと <InlineMath math="12" /> になることが、ガウスの公式の意味である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>メビウス関数 <InlineMath math="\mu(n)" /> の値を <InlineMath math="n = 1, 2, \ldots, 12" /> について求めよ。また、<InlineMath math="\displaystyle \sum_{d \mid 12} \mu(d) = 0" /> を確かめ、<InlineMath math="\displaystyle \phi(12) = \sum_{d \mid 12} \mu(d) \cdot \frac{12}{d}" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p>Definition 6.4-1 より、<InlineMath math="\mu(1) = 1" />、相異なる <InlineMath math="k" /> 個の素数の積なら <InlineMath math="(-1)^k" />、ある素数の2乗で割り切れれば <InlineMath math="0" /> である。よって</p>
                        <BlockMath math="\begin{array}{c|cccccccccccc} n & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 & 11 & 12 \\ \hline \mu(n) & 1 & -1 & -1 & 0 & -1 & 1 & -1 & 0 & 0 & 1 & -1 & 0 \end{array}" />
                        <p className="mt-2">である。<InlineMath math="12" /> の約数 <InlineMath math="1, 2, 3, 4, 6, 12" /> について</p>
                        <BlockMath math="\sum_{d \mid 12} \mu(d) = 1 - 1 - 1 + 0 + 1 + 0 = 0" />
                        <p className="mt-2">であり、Lemma 6.4-1 のとおりである。Corollary 6.4-1 の式で計算すると</p>
                        <BlockMath math="\begin{aligned} \phi(12) &= 1 \cdot 12 + (-1) \cdot 6 + (-1) \cdot 4 + 0 \cdot 3 \\ &\quad + 1 \cdot 2 + 0 \cdot 1 \\ &= 12 - 6 - 4 + 2 = 4 \end{aligned}" />
                        <p className="mt-2">であり、問題 6.1 の値と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="200" /> の正の約数の個数と和を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="200 = 2^3 \cdot 5^2" /> である。Theorem 6.5-1 より <InlineMath math="d(200) = 4 \cdot 3 = 12" /> である。</p>
                        <BlockMath math="\sigma(200) = \frac{2^4 - 1}{1} \cdot \frac{5^3 - 1}{4} = 15 \cdot 31 = 465" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="n \geq 3" /> ならば <InlineMath math="\phi(n)" /> は偶数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S = \{k \mid 1 \leq k \leq n, \ \gcd(k, n) = 1\}" /> とおくと、<InlineMath math="\phi(n)" /> は <InlineMath math="S" /> の元の個数である（Definition 6.1-1）。<InlineMath math="n \geq 2" /> では <InlineMath math="n \notin S" /> なので、<InlineMath math="S \subset \{1, \ldots, n - 1\}" /> である。</p>
                        <p className="mt-2"><InlineMath math="k \in S" /> ならば <InlineMath math="n - k \in S" /> である。実際、<InlineMath math="1 \leq n - k \leq n - 1" /> であり、Lemma 1.3-1（<InlineMath math="n = (n - k) \times 1 + k" />）より <InlineMath math="\gcd(n - k, n) = \gcd(n, k) = 1" /> である。そこで <InlineMath math="S" /> の元を <InlineMath math="\{k, n - k\}" /> の組に分ける。</p>
                        <p className="mt-2"><InlineMath math="k = n - k" /> となるのは <InlineMath math="n = 2k" /> のときであり、このとき <InlineMath math="\gcd(k, n) = \gcd(k, 2k) = k" /> なので、<InlineMath math="k \in S" /> なら <InlineMath math="k = 1" />、<InlineMath math="n = 2" /> である。<InlineMath math="n \geq 3" /> ではこれは起こらないので、各組はちょうど2個の元からなる。したがって <InlineMath math="\phi(n)" /> は偶数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>正の整数 <InlineMath math="m, n" /> について、<InlineMath math="d = \gcd(m, n)" /> とすると</p>
                    <BlockMath math="\phi(mn) = \phi(m)\phi(n) \cdot \frac{d}{\phi(d)}" />
                    <p className="mt-2">が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Corollary 6.2-1 より、正の整数 <InlineMath math="k" /> について</p>
                        <BlockMath math="\frac{\phi(k)}{k} = \prod_{p \mid k} \left(1 - \frac{1}{p}\right)" />
                        <p className="mt-2">である。ここで積は <InlineMath math="k" /> を割り切る相異なる素数 <InlineMath math="p" /> 全体にわたり、<InlineMath math="k = 1" /> のときは空積 <InlineMath math="1" /> とする（<InlineMath math="\phi(1) = 1" /> と整合する）。</p>
                        <p className="mt-2">素数 <InlineMath math="p" /> について、<InlineMath math="p \mid mn" /> であることは <InlineMath math="p \mid m" /> または <InlineMath math="p \mid n" /> であることと同値であり（Theorem 3.1-1）、<InlineMath math="p \mid d" /> であることは <InlineMath math="p \mid m" /> かつ <InlineMath math="p \mid n" /> であることと同値である（Corollary 2.1-1 と、<InlineMath math="d" /> の約数は <InlineMath math="m" /> と <InlineMath math="n" /> を割り切ること）。<InlineMath math="m" /> を割り切る素数の積と <InlineMath math="n" /> を割り切る素数の積を掛けると、両方を割り切る素数の因数が2回現れるので</p>
                        <BlockMath math="\begin{aligned} &\prod_{p \mid m}\left(1 - \frac{1}{p}\right) \prod_{p \mid n}\left(1 - \frac{1}{p}\right) \\ &\quad = \prod_{p \mid mn}\left(1 - \frac{1}{p}\right) \prod_{p \mid d}\left(1 - \frac{1}{p}\right) \end{aligned}" />
                        <p className="mt-2">である。これを上の式で書き直すと</p>
                        <BlockMath math="\frac{\phi(m)}{m} \cdot \frac{\phi(n)}{n} = \frac{\phi(mn)}{mn} \cdot \frac{\phi(d)}{d}" />
                        <p className="mt-2">であり、両辺に <InlineMath math="mn \cdot d / \phi(d)" /> を掛けて主張を得る。特に <InlineMath math="d = 1" /> なら <InlineMath math="\phi(mn) = \phi(m)\phi(n)" /> となり、Theorem 6.2-1 を含む。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={11}>
                    <p>メビウス関数 <InlineMath math="\mu" /> は乗法的関数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>Definition 6.4-1 より <InlineMath math="\mu(1) = 1" /> である。<InlineMath math="m, n" /> を互いに素な正の整数とし、<InlineMath math="\mu(mn) = \mu(m)\mu(n)" /> を示す。<InlineMath math="m = 1" /> または <InlineMath math="n = 1" /> ならば <InlineMath math="\mu(1) = 1" /> より両辺は等しいので、<InlineMath math="m, n \geq 2" /> とする。</p>
                        <p className="mt-2">平方因子をもつ場合。<InlineMath math="m" /> または <InlineMath math="n" /> がある素数の2乗 <InlineMath math="p^2" /> で割り切れるなら、<InlineMath math="p^2 \mid mn" /> なので <InlineMath math="\mu(mn) = 0 = \mu(m)\mu(n)" /> である。逆に <InlineMath math="p^2 \mid mn" /> とする。<InlineMath math="p \mid m" /> と <InlineMath math="p \mid n" /> が同時に成り立つと <InlineMath math="p \mid \gcd(m, n) = 1" /> となるので、どちらか一方、例えば <InlineMath math="p \nmid n" /> である。このとき <InlineMath math="\gcd(p^2, n) = 1" />（<InlineMath math="p^2" /> の正の約数は <InlineMath math="1, p, p^2" />）なので、ユークリッドの補題（Proposition 2.4-1）より <InlineMath math="p^2 \mid m" /> である。したがって、<InlineMath math="mn" /> が平方因子をもつことと、<InlineMath math="m" /> または <InlineMath math="n" /> が平方因子をもつことは同値であり、この場合は両辺とも <InlineMath math="0" /> である。</p>
                        <p className="mt-2">平方因子をもたない場合。<InlineMath math="m = p_1 \cdots p_k" />、<InlineMath math="n = q_1 \cdots q_l" />（それぞれ相異なる素数の積）とする。<InlineMath math="\gcd(m, n) = 1" /> より <InlineMath math="p_i \neq q_j" /> なので、<InlineMath math="mn = p_1 \cdots p_k q_1 \cdots q_l" /> は相異なる <InlineMath math="k + l" /> 個の素数の積である（素因数分解の一意性、Theorem 3.2-2）。よって</p>
                        <BlockMath math="\mu(mn) = (-1)^{k+l} = (-1)^k (-1)^l = \mu(m)\mu(n)" />
                        <p className="mt-2">である。以上より <InlineMath math="\mu" /> は乗法的関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="6" number={12}>
                    <p>正の整数 <InlineMath math="n" /> について、<InlineMath math="d(n)" /> が奇数であるための必要十分条件は、<InlineMath math="n" /> が平方数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = p_1^{e_1} \cdots p_r^{e_r}" /> とする。Theorem 6.5-1 より <InlineMath math="\displaystyle d(n) = \prod (e_i + 1)" /> である。積が奇数であることは、すべての因子 <InlineMath math="e_i + 1" /> が奇数、すなわちすべての <InlineMath math="e_i" /> が偶数であることと同値である。</p>
                        <p>すべての指数が偶数ならば <InlineMath math="n = (p_1^{e_1/2} \cdots p_r^{e_r/2})^2" /> は平方数である。逆に <InlineMath math="n = m^2" /> ならば、素因数分解の一意性より各指数は <InlineMath math="m" /> の指数の2倍で偶数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
