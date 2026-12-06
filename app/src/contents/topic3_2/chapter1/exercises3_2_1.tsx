import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p><InlineMath math="z = \frac{2 + 3i}{1 - 2i}" /> の実部、虚部、共役複素数、絶対値を求めよ。（Proposition 1.1-1）</p>
                    <ExerciseSolution>
                        <p>分母の共役複素数 <InlineMath math="1 + 2i" /> を分子と分母に掛けると、<InlineMath math="(1 - 2i)(1 + 2i) = 1 + 4 = 5" /> であり</p>
                        <BlockMath math="(2 + 3i)(1 + 2i) = 2 + 4i + 3i + 6i^2 = -4 + 7i" />
                        <p className="mt-2">なので、<InlineMath math="z = (-4 + 7i)/5" /> である。よって <InlineMath math="\mathrm{Re}\, z = -4/5" />、<InlineMath math="\mathrm{Im}\, z = 7/5" />、<InlineMath math="\overline{z} = (-4 - 7i)/5" /> である（Definition 1.1-1、Definition 1.1-2）。</p>
                        <p className="mt-2">絶対値は <InlineMath math="|z| = \sqrt{16 + 49}/5 = \sqrt{65}/5" /> である。Proposition 1.2-1 (2) を用いると <InlineMath math="|z| = |2 + 3i|/|1 - 2i| = \sqrt{13}/\sqrt{5}" /> となり、<InlineMath math="\sqrt{13}/\sqrt{5} = \sqrt{65}/5" /> なので両者は一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="z = -1 + \sqrt{3}\,i" /> の絶対値と偏角の主値を求め、極形式で表せ。さらに <InlineMath math="z^6" /> と <InlineMath math="z^{-3}" /> を求めよ。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z| = \sqrt{1 + 3} = 2" /> であり、<InlineMath math="z/2 = -1/2 + (\sqrt{3}/2)i = \cos(2\pi/3) + i\sin(2\pi/3)" /> である。<InlineMath math="2\pi/3 \in (-\pi, \pi]" /> なので <InlineMath math="\mathrm{Arg}\, z = 2\pi/3" /> であり（Definition 1.2-2）、極形式は</p>
                        <BlockMath math="z = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right)" />
                        <p className="mt-2">である。ド・モアブルの定理（Theorem 1.3-1）より</p>
                        <BlockMath math="\begin{aligned} z^6 &= 2^6(\cos 4\pi + i\sin 4\pi) = 64, \\ z^{-3} &= 2^{-3}(\cos(-2\pi) + i\sin(-2\pi)) = \frac{1}{8} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>開集合と領域の定義を述べよ。また、次の集合が領域であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="A = D(0, 1) \cup D(3, 1)" /></p>
                    <p className="mt-2">(2) <InlineMath math="B = \{z \mid 0 < |z| < 1\}" /></p>
                    <ExerciseSolution>
                        <p>集合 <InlineMath math="U" /> が開集合であるとは、各点 <InlineMath math="a \in U" /> に対してある <InlineMath math="\varepsilon > 0" /> が存在して <InlineMath math="D(a, \varepsilon) \subset U" /> となることをいう（Definition 1.4-1）。空でない開集合 <InlineMath math="U" /> の任意の2点が <InlineMath math="U" /> に含まれる折れ線で結べるとき、<InlineMath math="U" /> を領域という（Definition 1.4-3）。</p>
                        <p className="mt-4">(1) <InlineMath math="A" /> は開集合である。実際 <InlineMath math="a \in D(0, 1)" /> なら <InlineMath math="\varepsilon = 1 - |a|" /> として、三角不等式より <InlineMath math="D(a, \varepsilon) \subset D(0, 1) \subset A" /> であり、<InlineMath math="D(3, 1)" /> の点についても同様である。しかし <InlineMath math="A" /> は領域でない。<InlineMath math="0" /> と <InlineMath math="3" /> を結ぶ折れ線は連続な曲線なので、中間値の定理より、その上の点の実部は <InlineMath math="0" /> と <InlineMath math="3" /> の間のすべての値をとり、実部が <InlineMath math="3/2" /> の点を通る。一方 <InlineMath math="A" /> の点の実部は <InlineMath math="(-1, 1) \cup (2, 4)" /> に属するので、そのような折れ線は <InlineMath math="A" /> に含まれない。</p>
                        <p className="mt-4">(2) <InlineMath math="B" /> は領域である。<InlineMath math="a \in B" /> なら <InlineMath math="\varepsilon = \min(|a|, 1 - |a|) > 0" /> として <InlineMath math="D(a, \varepsilon) \subset B" /> なので、<InlineMath math="B" /> は開集合である。<InlineMath math="z, w \in B" /> とする。線分 <InlineMath math="[z, w]" /> は <InlineMath math="D(0, 1)" /> に含まれるので、<InlineMath math="0 \notin [z, w]" /> ならこの線分で結べる。<InlineMath math="0 \in [z, w]" /> なら、ある <InlineMath math="t > 0" /> で <InlineMath math="w = -tz" /> となる。<InlineMath math="iz \in B" /> をとると、<InlineMath math="z" /> と <InlineMath math="iz" />、<InlineMath math="iz" /> と <InlineMath math="-tz" /> はいずれも互いに逆向きではないので、線分 <InlineMath math="[z, iz]" /> と <InlineMath math="[iz, w]" /> は <InlineMath math="0" /> を通らず、折れ線 <InlineMath math="z \to iz \to w" /> が <InlineMath math="B" /> 内で <InlineMath math="z" /> と <InlineMath math="w" /> を結ぶ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>方程式 <InlineMath math="w^3 = -8i" /> の解をすべて求め、<InlineMath math="a + bi" /> の形で表せ。（Theorem 1.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="-8i = 8\left(\cos(-\pi/2) + i\sin(-\pi/2)\right)" /> である。Theorem 1.3-2 より、解は</p>
                        <BlockMath math="\begin{aligned} w_k &= 2\left(\cos\frac{-\pi/2 + 2k\pi}{3} + i\sin\frac{-\pi/2 + 2k\pi}{3}\right) \\ &\qquad (k = 0, 1, 2) \end{aligned}" />
                        <p className="mt-2">の3個である。偏角はそれぞれ <InlineMath math="-\pi/6" />、<InlineMath math="\pi/2" />、<InlineMath math="7\pi/6" /> なので</p>
                        <BlockMath math="w_0 = \sqrt{3} - i, \qquad w_1 = 2i, \qquad w_2 = -\sqrt{3} - i" />
                        <p className="mt-2">である。たとえば <InlineMath math="(2i)^3 = 8i^3 = -8i" /> であり、確かに解になっている。3つの解は円周 <InlineMath math="|w| = 2" /> 上の正三角形の頂点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>(1) 任意の <InlineMath math="z, w \in \mathbb{C}" /> に対して <InlineMath math="|z + w|^2 + |z - w|^2 = 2(|z|^2 + |w|^2)" /> が成り立つことを示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="|z - 1| = 2|z + 1|" /> を満たす点 <InlineMath math="z" /> 全体は円であることを示し、その中心と半径を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) Proposition 1.2-1 (1) と Proposition 1.1-2 (1) より</p>
                        <BlockMath math="|z \pm w|^2 = (z \pm w)(\overline{z} \pm \overline{w}) = |z|^2 \pm (z\overline{w} + \overline{z}w) + |w|^2" />
                        <p className="mt-2">である。複号の2式を加えると、中央の項が打ち消し合い、<InlineMath math="2(|z|^2 + |w|^2)" /> となる。</p>
                        <p className="mt-4">(2) <InlineMath math="z = x + iy" /> とする。両辺は <InlineMath math="0" /> 以上なので、条件は <InlineMath math="|z - 1|^2 = 4|z + 1|^2" /> と同値であり</p>
                        <BlockMath math="(x - 1)^2 + y^2 = 4\bigl((x + 1)^2 + y^2\bigr)" />
                        <p className="mt-2">となる。展開して整理すると <InlineMath math="3x^2 + 3y^2 + 10x + 3 = 0" />、すなわち</p>
                        <BlockMath math="\left(x + \frac{5}{3}\right)^2 + y^2 = \frac{25}{9} - 1 = \frac{16}{9}" />
                        <p className="mt-2">である。よって求める集合は、中心 <InlineMath math="-5/3" />、半径 <InlineMath math="4/3" /> の円である。たとえば円上の点 <InlineMath math="-1/3" /> では <InlineMath math="|-1/3 - 1| = 4/3" />、<InlineMath math="2|-1/3 + 1| = 4/3" /> となり、条件を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>ド・モアブルの定理を用いて、<InlineMath math="\cos 4\theta" /> と <InlineMath math="\sin 4\theta" /> を <InlineMath math="\cos\theta" /> と <InlineMath math="\sin\theta" /> で表せ。さらに <InlineMath math="\cos 4\theta" /> を <InlineMath math="\cos\theta" /> だけの式で表せ。（Theorem 1.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c = \cos\theta" />、<InlineMath math="s = \sin\theta" /> とおく。Theorem 1.3-1 より <InlineMath math="\cos 4\theta + i\sin 4\theta = (c + is)^4" /> である。二項定理と <InlineMath math="i^2 = -1" />、<InlineMath math="i^3 = -i" />、<InlineMath math="i^4 = 1" /> より</p>
                        <BlockMath math="(c + is)^4 = c^4 + 4ic^3 s - 6c^2 s^2 - 4ics^3 + s^4" />
                        <p className="mt-2">である。実部と虚部を比べると</p>
                        <BlockMath math="\begin{aligned} \cos 4\theta &= c^4 - 6c^2 s^2 + s^4, \\ \sin 4\theta &= 4c^3 s - 4cs^3 \end{aligned}" />
                        <p className="mt-2">を得る。<InlineMath math="s^2 = 1 - c^2" /> を代入すると</p>
                        <BlockMath math="\cos 4\theta = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2 = 8c^4 - 8c^2 + 1" />
                        <p className="mt-2">である。<InlineMath math="\theta = 0" /> とすると両辺は <InlineMath math="1" /> であり、<InlineMath math="\theta = \pi/4" /> とすると左辺は <InlineMath math="\cos\pi = -1" />、右辺は <InlineMath math="8 \cdot 1/4 - 8 \cdot 1/2 + 1 = -1" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="n \ge 2" /> とし、<InlineMath math="\omega = \cos(2\pi/n) + i\sin(2\pi/n)" /> とする。</p>
                    <p className="mt-2">(1) <InlineMath math="z^n - 1 = (z - 1)(z - \omega)\cdots(z - \omega^{n-1})" /> を示し、これを用いて <InlineMath math="(1 - \omega)(1 - \omega^2)\cdots(1 - \omega^{n-1}) = n" /> を示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \prod_{k=1}^{n-1} 2\sin\frac{k\pi}{n} = n" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>(1) Definition 1.3-1 より <InlineMath math="1, \omega, \ldots, \omega^{n-1}" /> は <InlineMath math="z^n - 1" /> の相異なる <InlineMath math="n" /> 個の根である。因数定理により、<InlineMath math="z^n - 1" /> は <InlineMath math="(z - 1)(z - \omega)\cdots(z - \omega^{n-1})" /> で割り切れる。両者はともに最高次の係数が <InlineMath math="1" /> の <InlineMath math="n" /> 次多項式なので、商は <InlineMath math="1" /> であり、等式が成り立つ。両辺を <InlineMath math="z - 1" /> で割ると、<InlineMath math="z \neq 1" /> で</p>
                        <BlockMath math="1 + z + \cdots + z^{n-1} = (z - \omega)(z - \omega^2)\cdots(z - \omega^{n-1})" />
                        <p className="mt-2">となる。両辺は多項式なので、<InlineMath math="z \neq 1" /> で一致すれば係数も一致し、<InlineMath math="z = 1" /> でも等しい。<InlineMath math="z = 1" /> を代入すると、左辺は <InlineMath math="n" /> であり、主張を得る。</p>
                        <p className="mt-4">(2) <InlineMath math="\omega^k = \cos(2k\pi/n) + i\sin(2k\pi/n)" /> なので、半角の公式より</p>
                        <BlockMath math="\begin{aligned} |1 - \omega^k|^2 &= (1 - \cos(2k\pi/n))^2 + \sin^2(2k\pi/n) \\ &= 2 - 2\cos(2k\pi/n) = 4\sin^2(k\pi/n) \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="1 \le k \le n - 1" /> なら <InlineMath math="0 < k\pi/n < \pi" /> なので <InlineMath math="\sin(k\pi/n) > 0" /> であり、<InlineMath math="|1 - \omega^k| = 2\sin(k\pi/n)" /> である。(1) の両辺の絶対値をとり、Proposition 1.2-1 (2) を用いると主張を得る。たとえば <InlineMath math="n = 3" /> なら <InlineMath math="2\sin(\pi/3) \cdot 2\sin(2\pi/3) = \sqrt{3} \cdot \sqrt{3} = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>単位円周上の3点 <InlineMath math="z_1, z_2, z_3" /> が <InlineMath math="z_1 + z_2 + z_3 = 0" /> を満たすならば、<InlineMath math="z_1, z_2, z_3" /> は正三角形の頂点であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z_1| = |z_2| = |z_3| = 1" /> である。<InlineMath math="z_1 + z_2 = -z_3" /> なので <InlineMath math="|z_1 + z_2| = 1" /> である。Proposition 1.2-1 (1) と Proposition 1.1-2 (3) より</p>
                        <BlockMath math="\begin{aligned} |z_1 + z_2|^2 &= |z_1|^2 + |z_2|^2 + z_1\overline{z_2} + \overline{z_1}z_2 \\ &= 2 + 2\,\mathrm{Re}(z_1\overline{z_2}) \end{aligned}" />
                        <p className="mt-2">なので、<InlineMath math="2 + 2\,\mathrm{Re}(z_1\overline{z_2}) = 1" />、すなわち <InlineMath math="\mathrm{Re}(z_1\overline{z_2}) = -1/2" /> である。同様に</p>
                        <BlockMath math="|z_1 - z_2|^2 = 2 - 2\,\mathrm{Re}(z_1\overline{z_2}) = 3" />
                        <p className="mt-2">であり、<InlineMath math="|z_1 - z_2| = \sqrt{3}" /> である。条件は <InlineMath math="z_1, z_2, z_3" /> について対称なので、同じ議論で <InlineMath math="|z_2 - z_3| = |z_3 - z_1| = \sqrt{3}" /> も成り立つ。3辺の長さが等しいので、3点は正三角形の頂点である（とくに相異なる）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="S \subset \mathbb{C}" /> とし、<InlineMath math="\overline{S} = S \cup \partial S" /> をその閉包とする。</p>
                    <p className="mt-2">(1) 点 <InlineMath math="a" /> が <InlineMath math="\overline{S}" /> に属するための必要十分条件は、<InlineMath math="S" /> の点からなる点列で <InlineMath math="a" /> に収束するものが存在することであることを示せ。</p>
                    <p className="mt-2">(2) <InlineMath math="\overline{S}" /> は閉集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="a \in \overline{S}" /> とする。<InlineMath math="a \in S" /> なら定数列 <InlineMath math="z_n = a" /> をとればよい。<InlineMath math="a \in \partial S" /> なら、Definition 1.4-2 より各 <InlineMath math="n" /> について <InlineMath math="D(a, 1/n)" /> は <InlineMath math="S" /> の点 <InlineMath math="z_n" /> を含み、<InlineMath math="|z_n - a| < 1/n" /> なので <InlineMath math="z_n \to a" /> である。</p>
                        <p className="mt-2">逆に、<InlineMath math="z_n \in S" />、<InlineMath math="z_n \to a" /> とする。<InlineMath math="a \in S" /> なら <InlineMath math="a \in \overline{S}" /> である。<InlineMath math="a \notin S" /> とする。任意の <InlineMath math="\varepsilon > 0" /> に対し、十分大きな <InlineMath math="n" /> で <InlineMath math="z_n \in D(a, \varepsilon)" /> なので、<InlineMath math="D(a, \varepsilon)" /> は <InlineMath math="S" /> の点を含み、また <InlineMath math="S" /> に属さない点 <InlineMath math="a" /> 自身も含む。よって <InlineMath math="a \in \partial S \subset \overline{S}" /> である。</p>
                        <p className="mt-4">(2) 補集合 <InlineMath math="\mathbb{C} \setminus \overline{S}" /> が開集合であることを示す（Definition 1.4-1）。<InlineMath math="a \notin \overline{S}" /> とすると、<InlineMath math="a \notin S" /> かつ <InlineMath math="a \notin \partial S" /> である。<InlineMath math="a" /> は境界点でないので、ある <InlineMath math="\varepsilon > 0" /> について <InlineMath math="D(a, \varepsilon)" /> は「<InlineMath math="S" /> の点」と「<InlineMath math="S" /> に属さない点」の一方しか含まない。<InlineMath math="a" /> 自身は <InlineMath math="S" /> に属さない点なので、<InlineMath math="D(a, \varepsilon) \cap S = \emptyset" /> である。</p>
                        <p className="mt-2"><InlineMath math="b \in D(a, \varepsilon)" /> を任意にとり、<InlineMath math="\delta = \varepsilon - |b - a| > 0" /> とおくと、三角不等式より <InlineMath math="D(b, \delta) \subset D(a, \varepsilon)" /> なので、<InlineMath math="D(b, \delta)" /> は <InlineMath math="S" /> の点を含まない。よって <InlineMath math="b \notin S" /> かつ <InlineMath math="b \notin \partial S" />、すなわち <InlineMath math="b \notin \overline{S}" /> である。したがって <InlineMath math="D(a, \varepsilon) \subset \mathbb{C} \setminus \overline{S}" /> であり、<InlineMath math="\mathbb{C} \setminus \overline{S}" /> は開集合である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>集合 <InlineMath math="K \subset \mathbb{C}" /> がコンパクト（有界な閉集合）であるための必要十分条件は、<InlineMath math="K" /> の任意の点列が <InlineMath math="K" /> の点に収束する部分列をもつことであることを示せ。（Theorem 1.4-1）</p>
                    <ExerciseSolution>
                        <p>必要性は Theorem 1.4-1 (2) である。十分性を示すため、<InlineMath math="K" /> の任意の点列が <InlineMath math="K" /> の点に収束する部分列をもつと仮定する。</p>
                        <p className="mt-2"><InlineMath math="K" /> が有界でないとすると、各 <InlineMath math="n" /> について <InlineMath math="|z_n| > n" /> となる <InlineMath math="z_n \in K" /> がとれる。この点列の任意の部分列 <InlineMath math="z_{n_k}" /> は <InlineMath math="|z_{n_k}| > n_k \ge k" /> を満たし有界でないので、収束しない（収束列は有界である）。これは仮定に反するので、<InlineMath math="K" /> は有界である。</p>
                        <p className="mt-2"><InlineMath math="K" /> が閉集合であることを、Proposition 1.4-1 を用いて示す。<InlineMath math="z_n \in K" />、<InlineMath math="z_n \to a" /> とする。仮定より部分列 <InlineMath math="z_{n_k}" /> がある <InlineMath math="b \in K" /> に収束する。一方、収束列の部分列は同じ極限に収束するので <InlineMath math="z_{n_k} \to a" /> であり、極限の一意性より <InlineMath math="a = b \in K" /> である。よって <InlineMath math="K" /> は閉集合であり、<InlineMath math="K" /> はコンパクトである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
