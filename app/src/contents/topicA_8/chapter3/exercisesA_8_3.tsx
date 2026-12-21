import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_8_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>イデアル <InlineMath math="I \subset K[x_1, \ldots, x_n]" /> の第 <InlineMath math="l" /> 消去イデアル <InlineMath math="I_l" /> の定義を述べよ。また、<InlineMath math="G" /> を辞書式順序 <InlineMath math="x_1 > \cdots > x_n" /> に関する <InlineMath math="I" /> のグレブナー基底とするとき、<InlineMath math="I_l" /> のグレブナー基底がどのように得られるかを述べよ。（Definition 3.1-1、Theorem 3.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0 \le l < n" /> に対して、次のイデアルを <InlineMath math="I" /> の第 <InlineMath math="l" /> 消去イデアルという。</p>
                        <BlockMath math="I_l = I \cap K[x_{l+1}, \ldots, x_n]" />
                        <p>これは、変数 <InlineMath math="x_1, \ldots, x_l" /> を含まない <InlineMath math="I" /> の元の全体で、環 <InlineMath math="K[x_{l+1}, \ldots, x_n]" /> のイデアルである。</p>
                        <p>消去定理（Theorem 3.1-1）より、<InlineMath math="G_l = G \cap K[x_{l+1}, \ldots, x_n]" />、すなわち <InlineMath math="G" /> の元のうち <InlineMath math="x_1, \ldots, x_l" /> を含まないものの全体が、<InlineMath math="I_l" /> のグレブナー基底である（辞書式順序 <InlineMath math="x_{l+1} > \cdots > x_n" /> に関して）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="f = x^2 + 1" />、<InlineMath math="g = x - 2" /> の終結式 <InlineMath math="\mathrm{Res}(f, g)" /> を、シルベスター行列の行列式として求めよ。また、<InlineMath math="f, g" /> が正の次数の共通因子をもつかどうかを答えよ。（Definition 3.2-1、Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の次数は <InlineMath math="m = 2" />、<InlineMath math="g" /> の次数は <InlineMath math="k = 1" /> である。シルベスター行列は <InlineMath math="(m + k) \times (m + k) = 3 \times 3" /> で、<InlineMath math="f" /> の係数の行が <InlineMath math="k = 1" /> 行、<InlineMath math="g" /> の係数の行が <InlineMath math="m = 2" /> 行である。</p>
                        <BlockMath math="\mathrm{Res}(f, g) = \det \begin{pmatrix} 1 & 0 & 1 \\ 1 & -2 & 0 \\ 0 & 1 & -2 \end{pmatrix}" />
                        <p>第 1 行で展開すると、次を得る。</p>
                        <BlockMath math="\begin{aligned} \mathrm{Res}(f, g) &= 1 \cdot (4 - 0) + 1 \cdot (1 - 0) \\ &= 5 \end{aligned}" />
                        <p>終結式が 0 でないので、Theorem 3.2-1 より、<InlineMath math="f" /> と <InlineMath math="g" /> は正の次数の共通因子をもたない。実際、<InlineMath math="g" /> の根 <InlineMath math="2" /> は <InlineMath math="f(2) = 5 \ne 0" /> で、<InlineMath math="f" /> の根ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="\mathbb{Q}[x, y]" /> のイデアル <InlineMath math="I = \langle x - y^2,\; y^3 - 1 \rangle" /> について、辞書式順序 <InlineMath math="x > y" /> で <InlineMath math="\{x - y^2,\; y^3 - 1\}" /> は <InlineMath math="I" /> のグレブナー基底である。<InlineMath math="I" /> が零次元イデアルであることを示し、<InlineMath math="\mathbb{Q}[x, y]/I" /> の <InlineMath math="\mathbb{Q}" /> 上の基底と、複素数体 <InlineMath math="\mathbb{C}" /> 上での <InlineMath math="V(I)" /> の点を答えよ。（Definition 3.3-1）</p>
                    <ExerciseSolution>
                        <p>先頭単項式は <InlineMath math="x" /> と <InlineMath math="y^3" /> である。<InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle x, y^3 \rangle" /> で、このイデアルに属さない単項式は <InlineMath math="1, y, y^2" /> の 3 個だけである。したがって、<InlineMath math="\mathbb{Q}[x, y]/I" /> は <InlineMath math="1, y, y^2" /> の類を基底とする 3 次元のベクトル空間で、<InlineMath math="I" /> は零次元イデアルである。</p>
                        <p><InlineMath math="V(I)" /> を求める。<InlineMath math="y^3 = 1" /> より、<InlineMath math="\omega = e^{2\pi i/3}" /> とおいて、<InlineMath math="y = 1, \omega, \omega^2" /> である。<InlineMath math="x = y^2" /> なので、次の 3 点を得る。</p>
                        <BlockMath math="V(I) = \{(1, 1),\; (\omega^2, \omega),\; (\omega, \omega^2)\}" />
                        <p>ここで、<InlineMath math="\omega^4 = \omega" /> を使った。点の個数 3 は、基底の個数 3 以下である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="I = \langle x + y - z,\; xy - 1,\; yz - 2 \rangle \subset \mathbb{Q}[x, y, z]" /> について、辞書式順序 <InlineMath math="x > y > z" /> で、<InlineMath math="G = \{2x - z,\; 2y - z,\; z^2 - 4\}" /> は <InlineMath math="I" /> のグレブナー基底である。<InlineMath math="I_1" /> と <InlineMath math="I_2" /> を求め、<InlineMath math="V(I)" /> を求めよ。（Theorem 3.1-1、Corollary 3.3-1）</p>
                    <ExerciseSolution>
                        <p>消去定理（Theorem 3.1-1）より、<InlineMath math="G" /> の元のうち、<InlineMath math="x" /> を含まないものが <InlineMath math="I_1" /> のグレブナー基底で、<InlineMath math="x, y" /> を含まないものが <InlineMath math="I_2" /> のグレブナー基底である。</p>
                        <BlockMath math="I_1 = \langle 2y - z,\; z^2 - 4 \rangle, \qquad I_2 = \langle z^2 - 4 \rangle" />
                        <p><InlineMath math="V(I)" /> を、<InlineMath math="z" /> から順に求める。</p>
                        <p><InlineMath math="I_2" /> より、<InlineMath math="z^2 = 4" /> なので、<InlineMath math="z = \pm 2" /> である。<InlineMath math="I_1" /> の <InlineMath math="2y - z = 0" /> より、<InlineMath math="y = z/2 = \pm 1" /> である。<InlineMath math="I" /> の <InlineMath math="2x - z = 0" /> より、<InlineMath math="x = z/2 = \pm 1" /> である。</p>
                        <p>したがって、次を得る。</p>
                        <BlockMath math="V(I) = \{(1, 1, 2),\; (-1, -1, -2)\}" />
                        <p>元の方程式で確かめる。<InlineMath math="(1, 1, 2)" /> で、<InlineMath math="x + y - z = 0" />、<InlineMath math="xy = 1" />、<InlineMath math="yz = 2" /> が成り立つ。<InlineMath math="(-1, -1, -2)" /> でも同様である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>媒介変数表示 <InlineMath math="x = t^2 - 1" />、<InlineMath math="y = t^3 - t" /> が定める曲線の陰関数表示を求めよ。辞書式順序 <InlineMath math="t > x > y" /> で、イデアル <InlineMath math="\langle x - t^2 + 1,\; y - t^3 + t \rangle" /> のグレブナー基底は <InlineMath math="\{t^2 - x - 1,\; tx - y,\; ty - x^2 - x,\; x^3 + x^2 - y^2\}" /> であることを用いてよい。（Proposition 3.1-1）</p>
                    <ExerciseSolution>
                        <p>イデアル <InlineMath math="I = \langle x - (t^2 - 1),\; y - (t^3 - t) \rangle" /> を考える。Proposition 3.1-1 より、曲線の閉包を定義するイデアルは、第 1 消去イデアル <InlineMath math="I \cap \mathbb{Q}[x, y]" /> である。</p>
                        <p>消去定理（Theorem 3.1-1）より、グレブナー基底の元のうち <InlineMath math="t" /> を含まないものが生成元となる。それは <InlineMath math="x^3 + x^2 - y^2" /> だけである。したがって、次を得る。</p>
                        <BlockMath math="y^2 = x^2 (x + 1)" />
                        <p>直接確かめる。<InlineMath math="x + 1 = t^2" /> で、<InlineMath math="y = t(t^2 - 1) = t x" /> である。したがって、<InlineMath math="y^2 = t^2 x^2 = x^2(x + 1)" /> が成り立つ。</p>
                        <p>この曲線は原点で自己交差する（<InlineMath math="t = \pm 1" /> がともに <InlineMath math="(0, 0)" /> を与える）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>円 <InlineMath math="x^2 + y^2 = 5" /> と双曲線 <InlineMath math="xy = 2" /> の共通点を、<InlineMath math="y" /> に関する終結式を使って求めよ。（Proposition 3.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = y^2 + (x^2 - 5)" />、<InlineMath math="g = xy - 2" /> を、<InlineMath math="y" /> の多項式とみなす。次数は <InlineMath math="m = 2" />、<InlineMath math="k = 1" /> である。</p>
                        <BlockMath math="\mathrm{Res}_y(f, g) = \det \begin{pmatrix} 1 & 0 & x^2 - 5 \\ x & -2 & 0 \\ 0 & x & -2 \end{pmatrix}" />
                        <p>第 1 行で展開すると、次を得る。</p>
                        <BlockMath math="\begin{aligned} \mathrm{Res}_y(f, g) &= 1 \cdot 4 + (x^2 - 5) \cdot x^2 \\ &= x^4 - 5x^2 + 4 \\ &= (x^2 - 1)(x^2 - 4) \end{aligned}" />
                        <p>共通点の <InlineMath math="x" /> 座標は、これの根 <InlineMath math="x = \pm 1, \pm 2" /> に限られる（Proposition 3.2-2 (1)）。</p>
                        <p>逆に、各根 <InlineMath math="c" /> について、<InlineMath math="f" /> の <InlineMath math="y" /> の最高次の係数 <InlineMath math="1" /> は 0 でないので、<InlineMath math="g" /> の最高次の係数 <InlineMath math="x" /> が <InlineMath math="x = c \ne 0" /> で 0 でないことから、共通の <InlineMath math="y" /> が存在する（Proposition 3.2-2 (2)）。<InlineMath math="g = 0" /> より <InlineMath math="y = 2/x" /> である。</p>
                        <p>したがって、共通点は次の 4 点である。</p>
                        <BlockMath math="(1, 2),\quad (2, 1),\quad (-1, -2),\quad (-2, -1)" />
                        <p>円の式に代入して確かめる。<InlineMath math="1 + 4 = 5" />、<InlineMath math="4 + 1 = 5" /> で、他の 2 点も同様である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\mathbb{Q}[x]" /> で、<InlineMath math="f = (x - 1)^2 (x + 2)^3" /> について、<InlineMath math="f'" /> と <InlineMath math="\gcd(f, f')" /> を求め、<InlineMath math="\sqrt{\langle f \rangle}" /> の生成元を求めよ。（Theorem 3.4-1）</p>
                    <ExerciseSolution>
                        <p>積の微分法則より、次を得る。</p>
                        <BlockMath math="\begin{aligned} f' &= 2(x - 1)(x + 2)^3 + 3(x - 1)^2 (x + 2)^2 \\ &= (x - 1)(x + 2)^2 \bigl( 2(x + 2) + 3(x - 1) \bigr) \\ &= (x - 1)(x + 2)^2 (5x + 1) \end{aligned}" />
                        <p><InlineMath math="5x + 1" /> は <InlineMath math="x - 1" /> でも <InlineMath math="x + 2" /> でも割り切れないので、次のとおりである。</p>
                        <BlockMath math="\gcd(f, f') = (x - 1)(x + 2)^2" />
                        <p>Theorem 3.4-1 より、<InlineMath math="\sqrt{\langle f \rangle}" /> は、次の多項式で生成される。</p>
                        <BlockMath math="\frac{f}{\gcd(f, f')} = (x - 1)(x + 2) = x^2 + x - 2" />
                        <p>したがって、<InlineMath math="\sqrt{\langle f \rangle} = \langle x^2 + x - 2 \rangle" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I" /> に対して、<InlineMath math="\sqrt{I} = \{ f \in R : \text{ある } m \ge 1 \text{ で } f^m \in I \}" /> はイデアルであり、<InlineMath math="I \subset \sqrt{I}" /> かつ <InlineMath math="\sqrt{\sqrt{I}} = \sqrt{I}" /> であることを証明せよ。（Proposition 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I \subset \sqrt{I}" /> は、<InlineMath math="f \in I" /> に対して <InlineMath math="m = 1" /> をとればよい。特に、<InlineMath math="0 \in \sqrt{I}" /> である。</p>
                        <p><InlineMath math="f, g \in \sqrt{I}" /> とし、<InlineMath math="f^a \in I" />、<InlineMath math="g^b \in I" /> とする。二項定理より、次が成り立つ。</p>
                        <BlockMath math="(f + g)^{a + b - 1} = \sum_{i=0}^{a+b-1} \binom{a + b - 1}{i} f^i g^{a + b - 1 - i}" />
                        <p>各項で、<InlineMath math="i \ge a" /> ならば <InlineMath math="f^i \in I" /> である。<InlineMath math="i \le a - 1" /> ならば、<InlineMath math="a + b - 1 - i \ge b" /> なので <InlineMath math="g^{a + b - 1 - i} \in I" /> である。いずれの場合も項は <InlineMath math="I" /> に属する。したがって、<InlineMath math="f + g \in \sqrt{I}" /> である。</p>
                        <p><InlineMath math="r \in R" /> について、<InlineMath math="(rf)^a = r^a f^a \in I" /> なので、<InlineMath math="rf \in \sqrt{I}" /> である。したがって、<InlineMath math="\sqrt{I}" /> はイデアルである。</p>
                        <p>最後に、<InlineMath math="\sqrt{\sqrt{I}} \supset \sqrt{I}" /> は、一般に <InlineMath math="J \subset \sqrt{J}" /> による。逆に、<InlineMath math="f \in \sqrt{\sqrt{I}}" /> とすると、ある <InlineMath math="a" /> で <InlineMath math="f^a \in \sqrt{I}" /> で、さらにある <InlineMath math="b" /> で <InlineMath math="(f^a)^b = f^{ab} \in I" /> となる。したがって、<InlineMath math="f \in \sqrt{I}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="K" /> を体、<InlineMath math="f \in K[x]" /> を次数 <InlineMath math="m \ge 1" /> の monic な多項式とし、<InlineMath math="\overline{K}" /> での根（重複を数える）を <InlineMath math="\alpha_1, \ldots, \alpha_m" /> とする。正の次数の多項式 <InlineMath math="g" /> について、<InlineMath math="\displaystyle \mathrm{Res}(f, g) = \prod_{i=1}^{m} g(\alpha_i)" /> が成り立つ（Proposition 3.2-1）ことを用いて、正の次数の多項式 <InlineMath math="g, h" /> について、次を証明せよ。</p>
                    <BlockMath math="\mathrm{Res}(f, gh) = \mathrm{Res}(f, g)\, \mathrm{Res}(f, h)" />
                    <ExerciseSolution>
                        <p><InlineMath math="g, h" /> の次数が正なので、<InlineMath math="gh" /> の次数も正である。したがって、<InlineMath math="\mathrm{Res}(f, gh)" /> に Proposition 3.2-1 が使える。</p>
                        <BlockMath math="\begin{aligned} \mathrm{Res}(f, gh) &= \prod_{i=1}^{m} (gh)(\alpha_i) \\ &= \prod_{i=1}^{m} g(\alpha_i) \cdot \prod_{i=1}^{m} h(\alpha_i) \\ &= \mathrm{Res}(f, g)\, \mathrm{Res}(f, h) \end{aligned}" />
                        <p>2 つめの等号は、<InlineMath math="(gh)(\alpha_i) = g(\alpha_i) h(\alpha_i)" /> による。3 つめの等号は、<InlineMath math="g, h" /> に Proposition 3.2-1 をもう一度使った。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="K" /> を体、<InlineMath math="I \subset K[x_1, \ldots, x_n]" /> を、<InlineMath math="K[x_1, \ldots, x_n]/I" /> が <InlineMath math="K" /> 上の有限次元のベクトル空間であるようなイデアルとする。このとき、<InlineMath math="V(I) \subset K^n" /> の点の個数は <InlineMath math="\dim_K K[x_1, \ldots, x_n]/I" /> 以下であることを証明せよ。（Theorem 3.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V(I)" /> の相異なる点 <InlineMath math="p_1, \ldots, p_s" /> をとる。<InlineMath math="s \le \dim_K K[x_1, \ldots, x_n]/I" /> を示せばよい。</p>
                        <p>まず、<InlineMath math="f_i(p_j) = \delta_{ij}" /> を満たす多項式 <InlineMath math="f_1, \ldots, f_s" /> を作る。各 <InlineMath math="i \ne j" /> に対して、<InlineMath math="p_i \ne p_j" /> なので、座標が異なる添字 <InlineMath math="k = k(i, j)" /> がある。<InlineMath math="p_i" /> の第 <InlineMath math="k" /> 座標を <InlineMath math="p_{i,k}" /> と書き、次のようにおく。</p>
                        <BlockMath math="f_i = \prod_{j \ne i} \frac{x_{k(i,j)} - p_{j,k(i,j)}}{p_{i,k(i,j)} - p_{j,k(i,j)}}" />
                        <p><InlineMath math="f_i(p_i) = 1" /> である。<InlineMath math="j \ne i" /> のとき、<InlineMath math="f_i(p_j)" /> の積の因子のうち <InlineMath math="j" /> に対応するものは 0 になる。したがって、<InlineMath math="f_i(p_j) = 0" /> である。</p>
                        <p>次に、<InlineMath math="f_1, \ldots, f_s" /> の <InlineMath math="K[x_1, \ldots, x_n]/I" /> での類 <InlineMath math="\bar f_1, \ldots, \bar f_s" /> が <InlineMath math="K" /> 上一次独立であることを示す。<InlineMath math="\displaystyle \sum_i c_i \bar f_i = 0" /> とすると、<InlineMath math="\displaystyle \sum_i c_i f_i \in I" /> である。<InlineMath math="p_j \in V(I)" /> なので、<InlineMath math="I" /> の元は <InlineMath math="p_j" /> で 0 になる。したがって、次を得る。</p>
                        <BlockMath math="0 = \sum_i c_i f_i(p_j) = c_j" />
                        <p>すべての <InlineMath math="j" /> について <InlineMath math="c_j = 0" /> である。したがって、<InlineMath math="s" /> 個のベクトルが一次独立なので、<InlineMath math="s \le \dim_K K[x_1, \ldots, x_n]/I" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
