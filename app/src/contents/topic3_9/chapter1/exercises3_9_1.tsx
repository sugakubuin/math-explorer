import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="\mathbb{Z}/10\mathbb{Z}" /> の単元、零因子、冪零元をすべて求めよ。また、各単元の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p>バーを省略する。<InlineMath math="\gcd(a, 10) = 1" /> となる <InlineMath math="1 \leq a \leq 9" /> は <InlineMath math="1, 3, 7, 9" /> なので、単元はこの 4 個である（Example 1.4-2）。<InlineMath math="3 \cdot 7 = 21 \equiv 1" />、<InlineMath math="9 \cdot 9 = 81 \equiv 1" /> より、逆元は <InlineMath math="1^{-1} = 1" />、<InlineMath math="3^{-1} = 7" />、<InlineMath math="7^{-1} = 3" />、<InlineMath math="9^{-1} = 9" /> である。</p>
                        <p className="mt-4">零因子は <InlineMath math="\gcd(a, 10) > 1" /> となる <InlineMath math="2, 4, 5, 6, 8" /> である（Proposition 1.3-1）。たとえば <InlineMath math="5 \cdot 2 = 10 \equiv 0" /> である。</p>
                        <p className="mt-4"><InlineMath math="a^k \equiv 0 \pmod{10}" /> なら <InlineMath math="2 \mid a^k" />、<InlineMath math="5 \mid a^k" /> なので、素数の性質から <InlineMath math="2 \mid a" />、<InlineMath math="5 \mid a" />、すなわち <InlineMath math="10 \mid a" /> である。よって冪零元は <InlineMath math="0" /> だけである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="\mathbb{Q}" /> の次の部分集合が部分環かどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = \{m/2^k \mid m \in \mathbb{Z},\ k \geq 0\}" /></p>
                    <p className="mt-2">(2) <InlineMath math="B = \{m/3 \mid m \in \mathbb{Z}\}" /></p>
                    <p className="mt-2">(3) <InlineMath math="C = \{a/b \mid a, b \in \mathbb{Z},\ b \text{ は奇数}\}" /></p>
                    <ExerciseSolution>
                        <p>(1) 部分環である。<InlineMath math="1 = 1/2^0 \in A" /> であり、</p>
                        <BlockMath math="\begin{aligned} \frac{m}{2^k} - \frac{n}{2^l} &= \frac{2^l m - 2^k n}{2^{k+l}} \\ \frac{m}{2^k} \cdot \frac{n}{2^l} &= \frac{mn}{2^{k+l}} \end{aligned}" />
                        <p>はともに <InlineMath math="A" /> に属する。</p>
                        <p className="mt-4">(2) 部分環でない。<InlineMath math="B" /> は加法部分群で <InlineMath math="1 = 3/3 \in B" /> だが、<InlineMath math="(1/3)(1/3) = 1/9" /> である。<InlineMath math="1/9 = m/3" /> とすると <InlineMath math="3m = 1" /> となり整数 <InlineMath math="m" /> は存在しないので、<InlineMath math="1/9 \notin B" /> であり、積で閉じない。</p>
                        <p className="mt-4">(3) 部分環である。<InlineMath math="1 = 1/1 \in C" /> であり、<InlineMath math="b, d" /> が奇数なら <InlineMath math="bd" /> も奇数なので、<InlineMath math="a/b - c/d = (ad - bc)/(bd)" /> と <InlineMath math="(a/b)(c/d) = ac/(bd)" /> は <InlineMath math="C" /> に属する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>(1) <InlineMath math="\mathbb{Z}[\sqrt{2}]" /> で <InlineMath math="1 + \sqrt{2}" /> と <InlineMath math="3 + 2\sqrt{2}" /> が単元であることを示し、それぞれの逆元を求めよ。</p>
                    <p className="mt-2">(2) 体 <InlineMath math="\mathbb{Z}/13\mathbb{Z}" /> で <InlineMath math="\bar{5}" /> の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(1 + \sqrt{2})(-1 + \sqrt{2}) = 2 - 1 = 1" /> なので、<InlineMath math="1 + \sqrt{2}" /> は単元で逆元は <InlineMath math="-1 + \sqrt{2}" /> である。また <InlineMath math="(3 + 2\sqrt{2})(3 - 2\sqrt{2}) = 9 - 8 = 1" /> なので、<InlineMath math="3 + 2\sqrt{2}" /> は単元で逆元は <InlineMath math="3 - 2\sqrt{2}" /> である。なお <InlineMath math="3 + 2\sqrt{2} = (1 + \sqrt{2})^2" /> であり、単元の積が単元であること（Proposition 1.4-1）とも整合する。</p>
                        <p className="mt-4">(2) <InlineMath math="5 \cdot 8 = 40 = 3 \cdot 13 + 1" /> なので <InlineMath math="\bar{5}^{-1} = \bar{8}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>可換環 <InlineMath math="R" /> の元 <InlineMath math="a" /> が冪零元ならば、<InlineMath math="1 + a" /> は単元であることを示せ。また <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> でこのことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a^n = 0" /> とし、<InlineMath math="b = 1 - a + a^2 - \cdots + (-1)^{n-1}a^{n-1}" /> とおく。展開すると隣り合う項が打ち消し合い、</p>
                        <BlockMath math="(1 + a)b = 1 + (-1)^{n-1}a^n = 1" />
                        <p>である。<InlineMath math="R" /> は可換なので <InlineMath math="b(1 + a) = 1" /> でもあり、<InlineMath math="1 + a" /> は単元である。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> の冪零元は <InlineMath math="0, 2, 4, 6" />（Example 1.3-3）であり、<InlineMath math="1 + a" /> は <InlineMath math="1, 3, 5, 7" /> となる。これらは 8 と互いに素なので確かに単元である。たとえば <InlineMath math="a = 2" /> では <InlineMath math="b = 1 - 2 + 4 = 3" /> で、<InlineMath math="3 \cdot 3 = 9 \equiv 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>環 <InlineMath math="R" /> のすべての元 <InlineMath math="a" /> が <InlineMath math="a^2 = a" /> を満たすとする（このような環をブール環という）。すべての <InlineMath math="a \in R" /> について <InlineMath math="a + a = 0" /> であり、<InlineMath math="R" /> は可換環であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a + a" /> に仮定を使うと</p>
                        <BlockMath math="a + a = (a + a)^2 = a^2 + a^2 + a^2 + a^2 = a + a + a + a" />
                        <p>であり、両辺から <InlineMath math="a + a" /> を引くと <InlineMath math="a + a = 0" /> を得る。すなわち <InlineMath math="-a = a" /> である。</p>
                        <p className="mt-4">次に <InlineMath math="a + b" /> に仮定を使うと</p>
                        <BlockMath math="a + b = (a + b)^2 = a + ab + ba + b" />
                        <p>なので <InlineMath math="ab + ba = 0" /> である。よって <InlineMath math="ab = -ba = ba" /> となり、<InlineMath math="R" /> は可換である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>直積環 <InlineMath math="\mathbb{Z} \times \mathbb{Z}" /> の単元と零因子をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>単元：<InlineMath math="(a, b)(c, d) = (ac, bd) = (1, 1)" /> となる <InlineMath math="(c, d)" /> が存在するのは <InlineMath math="a, b \in \mathbb{Z}^\times = \{\pm 1\}" /> のときに限る。よって単元は <InlineMath math="(\pm 1, \pm 1)" /> の 4 個である。</p>
                        <p className="mt-4">零因子：<InlineMath math="(a, b) \neq (0, 0)" /> とする。<InlineMath math="a = 0" /> なら <InlineMath math="b \neq 0" /> で、<InlineMath math="(0, b)(1, 0) = (0, 0)" /> なので零因子である。<InlineMath math="b = 0" /> の場合も同様である。<InlineMath math="a \neq 0" /> かつ <InlineMath math="b \neq 0" /> なら、<InlineMath math="(ac, bd) = (0, 0)" /> から <InlineMath math="\mathbb{Z}" /> が整域であることにより <InlineMath math="c = d = 0" /> なので、零因子でない。よって零因子は <InlineMath math="(a, 0)" />、<InlineMath math="(0, b)" />（<InlineMath math="a, b \neq 0" />）の形の元全体である。たとえば <InlineMath math="(2, 3)" /> は単元でも零因子でもない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="\alpha = a + b\sqrt{2} \in \mathbb{Z}[\sqrt{2}]" /> に対し <InlineMath math="N(\alpha) = a^2 - 2b^2" /> とおく。<InlineMath math="N(\alpha\beta) = N(\alpha)N(\beta)" /> を示し、<InlineMath math="\alpha" /> が単元であることと <InlineMath math="N(\alpha) = \pm 1" /> が同値であることを示せ。さらに <InlineMath math="\mathbb{Z}[\sqrt{2}]^\times" /> が無限群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\bar{\alpha} = a - b\sqrt{2}" /> とおくと <InlineMath math="N(\alpha) = \alpha\bar{\alpha}" /> である。<InlineMath math="\beta = c + d\sqrt{2}" /> とすると、Example 1.2-2 の積の公式で <InlineMath math="\sqrt{2}" /> の係数の符号を変えたものが <InlineMath math="\bar{\alpha}\bar{\beta}" /> なので <InlineMath math="\overline{\alpha\beta} = \bar{\alpha}\bar{\beta}" /> である。よって</p>
                        <BlockMath math="N(\alpha\beta) = \alpha\beta\bar{\alpha}\bar{\beta} = N(\alpha)N(\beta)" />
                        <p>である。</p>
                        <p className="mt-4"><InlineMath math="\alpha" /> が単元なら <InlineMath math="N(\alpha)N(\alpha^{-1}) = N(1) = 1" /> で、両者は整数なので <InlineMath math="N(\alpha) = \pm 1" /> である。逆に <InlineMath math="N(\alpha) = \pm 1" /> なら <InlineMath math="\alpha \cdot (\pm\bar{\alpha}) = 1" /> で、<InlineMath math="\pm\bar{\alpha} \in \mathbb{Z}[\sqrt{2}]" /> なので <InlineMath math="\alpha" /> は単元である。</p>
                        <p className="mt-4"><InlineMath math="\varepsilon = 1 + \sqrt{2}" /> は <InlineMath math="N(\varepsilon) = -1" /> より単元であり、<InlineMath math="\varepsilon^n" />（<InlineMath math="n \geq 1" />）も単元である。実数として <InlineMath math="\varepsilon > 1" /> なので <InlineMath math="\varepsilon < \varepsilon^2 < \varepsilon^3 < \cdots" /> はすべて異なる。よって <InlineMath math="\mathbb{Z}[\sqrt{2}]^\times" /> は無限群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>環 <InlineMath math="R" /> の元 <InlineMath math="a, b" /> について、<InlineMath math="1 - ab" /> が単元ならば <InlineMath math="1 - ba" /> も単元であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = (1 - ab)^{-1}" /> とし、<InlineMath math="v = 1 + bua" /> とおく。<InlineMath math="(1 - ab)u = 1" /> より <InlineMath math="u - abu = 1" /> なので</p>
                        <BlockMath math="\begin{aligned} (1 - ba)v &= 1 - ba + bua - babua \\ &= 1 - ba + b(u - abu)a \\ &= 1 - ba + ba = 1 \end{aligned}" />
                        <p>である。同様に <InlineMath math="u(1 - ab) = 1" /> より <InlineMath math="u - uab = 1" /> なので</p>
                        <BlockMath math="\begin{aligned} v(1 - ba) &= 1 - ba + bua - buaba \\ &= 1 - ba + b(u - uab)a \\ &= 1 - ba + ba = 1 \end{aligned}" />
                        <p>である。よって <InlineMath math="1 - ba" /> は単元で、その逆元は <InlineMath math="1 + b(1 - ab)^{-1}a" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>可換環 <InlineMath math="R" /> の冪零元全体の集合を <InlineMath math="N" /> とする。<InlineMath math="a, b \in N" />、<InlineMath math="r \in R" /> ならば <InlineMath math="a + b \in N" />、<InlineMath math="-a \in N" />、<InlineMath math="ra \in N" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a^m = 0" />、<InlineMath math="b^n = 0" /> とする。<InlineMath math="R" /> は可換なので二項定理が成り立ち、<InlineMath math="k = m + n - 1" /> とおくと</p>
                        <BlockMath math="(a + b)^k = \sum_{i=0}^{k} \binom{k}{i} a^i b^{k-i}" />
                        <p>である。各項で <InlineMath math="i \geq m" /> なら <InlineMath math="a^i = 0" />、<InlineMath math="i \leq m - 1" /> なら <InlineMath math="k - i \geq n" /> で <InlineMath math="b^{k-i} = 0" /> である。よってすべての項が <InlineMath math="0" /> になり、<InlineMath math="(a + b)^k = 0" />、すなわち <InlineMath math="a + b \in N" /> である。</p>
                        <p className="mt-4">また可換性より <InlineMath math="(ra)^m = r^m a^m = 0" /> なので <InlineMath math="ra \in N" /> であり、<InlineMath math="r = -1" /> として <InlineMath math="-a \in N" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="R" /> を零環でない有限環とし、<InlineMath math="R" /> の元 <InlineMath math="a, b" /> について <InlineMath math="ab = 0" /> ならば <InlineMath math="a = 0" /> または <InlineMath math="b = 0" /> であるとする（可換性は仮定しない）。<InlineMath math="R" /> は斜体であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R" /> は零環でないので、Proposition 1.1-2 より <InlineMath math="1 \neq 0" /> である。<InlineMath math="a \in R" />、<InlineMath math="a \neq 0" /> とし、写像 <InlineMath math="L_a : R \to R" />、<InlineMath math="x \mapsto ax" /> を考える。<InlineMath math="ax = ay" /> なら <InlineMath math="a(x - y) = 0" /> で <InlineMath math="a \neq 0" /> なので <InlineMath math="x = y" /> であり、<InlineMath math="L_a" /> は単射である。<InlineMath math="R" /> は有限集合なので <InlineMath math="L_a" /> は全射でもあり、<InlineMath math="ab = 1" /> となる <InlineMath math="b \in R" /> が存在する。</p>
                        <p className="mt-4">このとき</p>
                        <BlockMath math="a(ba - 1) = (ab)a - a = a - a = 0" />
                        <p>で <InlineMath math="a \neq 0" /> なので <InlineMath math="ba - 1 = 0" />、すなわち <InlineMath math="ba = 1" /> である。よって <InlineMath math="a" /> は単元である。<InlineMath math="0" /> でない元がすべて単元なので、<InlineMath math="R" /> は斜体である（Definition 1.4-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
