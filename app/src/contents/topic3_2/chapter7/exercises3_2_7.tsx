import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>次の留数を求めよ。（Proposition 7.1-1、Proposition 7.1-2）</p>
                    <p className="mt-2">(1) <InlineMath math="\mathrm{Res}\left(\frac{e^z}{z^2 + 1}; i\right)" /></p>
                    <p className="mt-2">(2) <InlineMath math="\mathrm{Res}\left(\frac{1}{z(z - 2)^2}; 2\right)" /></p>
                    <p className="mt-2">(3) <InlineMath math="\mathrm{Res}(e^{1/z}; 0)" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="g(z) = e^z" />、<InlineMath math="h(z) = z^2 + 1" /> とすると、<InlineMath math="g(i) = e^i \neq 0" />、<InlineMath math="h(i) = 0" />、<InlineMath math="h'(i) = 2i \neq 0" /> なので、Proposition 7.1-1 (2) より留数は <InlineMath math="e^i/(2i)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="2" /> は2位の極なので、Proposition 7.1-2 で <InlineMath math="m = 2" /> とすると</p>
                        <BlockMath math="\begin{aligned} \mathrm{Res} &= \lim_{z \to 2}\frac{d}{dz}\left((z - 2)^2 \cdot \frac{1}{z(z - 2)^2}\right) \\ &= \lim_{z \to 2}\left(-\frac{1}{z^2}\right) = -\frac{1}{4} \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(3) <InlineMath math="\displaystyle e^{1/z} = \sum_{n=0}^{\infty} \frac{1}{n!\,z^n}" /> は <InlineMath math="z \neq 0" /> で成り立つローラン展開であり、<InlineMath math="z^{-1}" /> の係数は <InlineMath math="1/1! = 1" /> である。Definition 7.1-1 より留数は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p><InlineMath math="C" /> を正の向きの円周 <InlineMath math="|z| = 3" /> とするとき、<InlineMath math="\displaystyle \oint_C \frac{z}{(z - 1)(z - 2)}\,dz" /> を留数定理を用いて求めよ。（Corollary 7.2-1）</p>
                    <ExerciseSolution>
                        <p>被積分関数は <InlineMath math="z = 1" />、<InlineMath math="2" /> に単純極をもち、ともに <InlineMath math="|z| < 3" /> にある。Proposition 7.1-1 (1) より</p>
                        <BlockMath math="\begin{aligned} \mathrm{Res}(f; 1) &= \lim_{z \to 1}\frac{z}{z - 2} = -1, \\ \mathrm{Res}(f; 2) &= \lim_{z \to 2}\frac{z}{z - 1} = 2 \end{aligned}" />
                        <p className="mt-2">である。Corollary 7.2-1 より、積分は <InlineMath math="2\pi i(-1 + 2) = 2\pi i" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="C" /> を正の向きの単位円周とするとき、<InlineMath math="\displaystyle \oint_C \cot z\,dz" /> を求めよ。ここで <InlineMath math="\cot z = \cos z/\sin z" /> である。（Theorem 7.2-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 3.2-1 (5) より <InlineMath math="\sin z" /> の零点は <InlineMath math="k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）であり、そのうち <InlineMath math="\overline{D}(0, 1)" /> に属するのは <InlineMath math="0" /> だけである。よって <InlineMath math="\cot z" /> は <InlineMath math="\overline{D}(0, 1)" /> を含む開集合 <InlineMath math="D(0, 3)" /> 上で、<InlineMath math="0" /> を除いて正則である。<InlineMath math="g = \cos z" />、<InlineMath math="h = \sin z" /> とすると <InlineMath math="g(0) = 1 \neq 0" />、<InlineMath math="h(0) = 0" />、<InlineMath math="h'(0) = \cos 0 = 1 \neq 0" /> なので、Proposition 7.1-1 (2) より <InlineMath math="\mathrm{Res}(\cot z; 0) = 1/1 = 1" /> である。Corollary 7.2-1 より、積分は <InlineMath math="2\pi i" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="\displaystyle \int_0^{2\pi} \frac{d\theta}{5 + 4\cos\theta}" /> を求めよ。（Proposition 7.3-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 7.3-1 を用いる。<InlineMath math="\cos\theta = (z + z^{-1})/2" /> とすると <InlineMath math="5 + 4\cos\theta = 5 + 2(z + z^{-1}) = (2z^2 + 5z + 2)/z" /> なので</p>
                        <BlockMath math="F(z) = \frac{1}{iz} \cdot \frac{z}{2z^2 + 5z + 2} = \frac{1}{i(2z + 1)(z + 2)}" />
                        <p className="mt-2">である。分母 <InlineMath math="5 + 4\cos\theta \ge 1" /> は <InlineMath math="0" /> にならない。<InlineMath math="F" /> の極は <InlineMath math="-1/2" /> と <InlineMath math="-2" /> であり、単位円板の内部にあるのは <InlineMath math="-1/2" /> だけである。Proposition 7.1-1 (1) より</p>
                        <BlockMath math="\begin{aligned} \mathrm{Res}(F; -1/2) &= \lim_{z \to -1/2}\frac{z + 1/2}{i(2z + 1)(z + 2)} \\ &= \frac{1}{2i(3/2)} = \frac{1}{3i} \end{aligned}" />
                        <p className="mt-2">である。よって積分は <InlineMath math="2\pi i \cdot \frac{1}{3i} = \frac{2\pi}{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\displaystyle \int_{-\infty}^{\infty} \frac{dx}{(x^2 + 1)^2}" /> を求めよ。（Theorem 7.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P = 1" />、<InlineMath math="Q = (x^2 + 1)^2" /> は <InlineMath math="\deg Q = 4 \ge \deg P + 2" /> を満たし、<InlineMath math="Q" /> は実数の根をもたないので、Theorem 7.3-1 が適用できる。上半平面にある <InlineMath math="Q" /> の根は <InlineMath math="i" /> だけであり、<InlineMath math="\frac{1}{(z^2 + 1)^2} = \frac{1}{(z - i)^2(z + i)^2}" /> より <InlineMath math="i" /> は2位の極である。Proposition 7.1-2 で <InlineMath math="m = 2" /> とすると</p>
                        <BlockMath math="\begin{aligned} \mathrm{Res}(f; i) &= \lim_{z \to i}\frac{d}{dz}(z + i)^{-2} \\ &= \lim_{z \to i}\left(-2(z + i)^{-3}\right) = \frac{-2}{(2i)^3} \\ &= \frac{-2}{-8i} = \frac{1}{4i} \end{aligned}" />
                        <p className="mt-2">である。よって積分は <InlineMath math="2\pi i \cdot \frac{1}{4i} = \frac{\pi}{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="\displaystyle \int_{-\infty}^{\infty} \frac{\cos x}{x^2 + 4}\,dx" /> を求めよ。（Theorem 7.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\cos x/(x^2 + 4)| \le 1/(x^2 + 4)" /> であり、右辺は広義積分可能なので、左辺の広義積分は絶対収束し、<InlineMath math="\displaystyle \lim_{R \to \infty}\int_{-R}^{R}" /> に等しい。</p>
                        <p className="mt-2">Theorem 7.3-2 を <InlineMath math="P = 1" />、<InlineMath math="Q = z^2 + 4" />、<InlineMath math="a = 1" /> に適用する（<InlineMath math="\deg Q \ge \deg P + 1" /> で、<InlineMath math="Q" /> は実数の根をもたない）。上半平面の根は <InlineMath math="2i" /> であり、Proposition 7.1-1 (2) より</p>
                        <BlockMath math="\mathrm{Res}\left(\frac{e^{iz}}{z^2 + 4}; 2i\right) = \frac{e^{i \cdot 2i}}{2 \cdot 2i} = \frac{e^{-2}}{4i}" />
                        <p className="mt-2">なので</p>
                        <BlockMath math="\lim_{R \to \infty}\int_{-R}^{R}\frac{e^{ix}}{x^2 + 4}\,dx = 2\pi i \cdot \frac{e^{-2}}{4i} = \frac{\pi}{2e^2}" />
                        <p className="mt-2">である。<InlineMath math="e^{ix} = \cos x + i\sin x" /> であり、<InlineMath math="\sin x/(x^2 + 4)" /> は奇関数なので <InlineMath math="\displaystyle \int_{-R}^{R}" /> は <InlineMath math="0" /> である。よって実部をとって、求める積分は <InlineMath math="\pi/(2e^2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>多項式 <InlineMath math="p(z) = z^4 - 5z + 1" /> の零点のうち、<InlineMath math="|z| < 1" /> にあるもの、および <InlineMath math="1 < |z| < 2" /> にあるものの個数を、重複を込めて求めよ。（Theorem 7.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z| = 1" /> 上では <InlineMath math="|-5z| = 5" />、<InlineMath math="|z^4 + 1| \le 2" /> なので、<InlineMath math="f = -5z" />、<InlineMath math="g = z^4 + 1" /> にルーシェの定理（Theorem 7.4-2）を適用すると、<InlineMath math="p = f + g" /> の <InlineMath math="|z| < 1" /> の零点の個数は、<InlineMath math="-5z" /> の零点の個数 <InlineMath math="1" /> に等しい。</p>
                        <p className="mt-2"><InlineMath math="|z| = 2" /> 上では <InlineMath math="|z^4| = 16" />、<InlineMath math="|-5z + 1| \le 11" /> なので、<InlineMath math="f = z^4" />、<InlineMath math="g = -5z + 1" /> に適用すると、<InlineMath math="p" /> の <InlineMath math="|z| < 2" /> の零点の個数は <InlineMath math="4" /> である。</p>
                        <p className="mt-2"><InlineMath math="|z| = 1" /> 上では <InlineMath math="|p(z)| \ge |5z| - |z^4 + 1| \ge 5 - 2 = 3 > 0" /> なので、円周 <InlineMath math="|z| = 1" /> 上に零点はない。よって <InlineMath math="1 < |z| < 2" /> にある零点は <InlineMath math="4 - 1 = 3" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="f(z) = z^3 + 2" /> の <InlineMath math="z = 0" /> の近くで、<InlineMath math="2" /> に十分近い <InlineMath math="w \neq 2" /> に対する方程式 <InlineMath math="f(z) = w" /> の <InlineMath math="0" /> に近い解は何個あるか。理由とともに答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(0) = 2" /> であり、<InlineMath math="f(z) - 2 = z^3" /> の <InlineMath math="0" /> における零点の位数は <InlineMath math="3" /> である。Theorem 7.5-1 より、解は相異なる <InlineMath math="3" /> 個である。実際、<InlineMath math="z^3 = w - 2" /> の3つの3乗根がそれである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="f" /> を閉円板 <InlineMath math="\overline{D}(a, r)" /> を含む開集合上の正則関数とし、円周 <InlineMath math="C" />：<InlineMath math="|z - a| = r" /> 上に零点をもたないとする。<InlineMath math="D(a, r)" /> 内の <InlineMath math="f" /> の零点を、重複を込めて <InlineMath math="\alpha_1, \ldots, \alpha_N" /> とすると</p>
                    <BlockMath math="\frac{1}{2\pi i}\oint_C \frac{zf'(z)}{f(z)}\,dz = \alpha_1 + \cdots + \alpha_N" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>偏角の原理（Theorem 7.4-1）より、<InlineMath math="D(a, r)" /> 内の零点は有限個である。相異なる零点を <InlineMath math="c_1, \ldots, c_k" />、その位数を <InlineMath math="m_1, \ldots, m_k" /> とすると、<InlineMath math="\displaystyle \alpha_1 + \cdots + \alpha_N = \sum_j m_j c_j" /> である。</p>
                        <p className="mt-2"><InlineMath math="f" /> が定義された開集合を <InlineMath math="W" /> とし、<InlineMath math="W" /> における <InlineMath math="f" /> の零点の集合を <InlineMath math="Z" /> とする。<InlineMath math="f" /> は連続なので、<InlineMath math="Z" /> と <InlineMath math="Z \setminus D(a, r) = Z \cap (W \setminus D(a, r))" /> は <InlineMath math="W" /> の中で閉じている。よって <InlineMath math="V = W \setminus (Z \setminus D(a, r))" /> は開集合であり、<InlineMath math="C" /> 上に零点がないので <InlineMath math="\overline{D}(a, r) \subset V" /> である。<InlineMath math="V" /> における <InlineMath math="f" /> の零点は <InlineMath math="c_1, \ldots, c_k" /> だけなので、<InlineMath math="zf'(z)/f(z)" /> は <InlineMath math="V" /> 上で <InlineMath math="c_1, \ldots, c_k" /> を除いて正則である。</p>
                        <p className="mt-2"><InlineMath math="c = c_j" />、<InlineMath math="m = m_j" /> とする。Proposition 5.4-1 (1) より <InlineMath math="f(z) = (z - c)^m g(z)" />、<InlineMath math="g" /> は <InlineMath math="c" /> の近傍で正則で <InlineMath math="g(c) \neq 0" /> と書ける。<InlineMath math="c" /> の近くで</p>
                        <BlockMath math="\begin{aligned} \frac{f'(z)}{f(z)} &= \frac{m}{z - c} + \frac{g'(z)}{g(z)}, \\ \frac{zf'(z)}{f(z)} &= \frac{mc}{z - c} + m + \frac{zg'(z)}{g(z)} \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="m + zg'(z)/g(z)" /> は <InlineMath math="c" /> の近傍で正則である。よって <InlineMath math="c" /> は <InlineMath math="zf'/f" /> の単純極（または <InlineMath math="c = 0" /> のとき除去可能特異点）で、留数は <InlineMath math="mc" /> である。Corollary 7.2-1 より</p>
                        <BlockMath math="\frac{1}{2\pi i}\oint_C \frac{zf'(z)}{f(z)}\,dz = \sum_{j=1}^{k} m_j c_j = \alpha_1 + \cdots + \alpha_N" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="p(z) = z^n + a_{n-1}z^{n-1} + \cdots + a_1 z + a_0" />（<InlineMath math="n \ge 1" />）とし、<InlineMath math="\displaystyle M = \max_k |a_k|" /> とする。<InlineMath math="p" /> のすべての根は <InlineMath math="|z| < 1 + M" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M = 0" /> なら <InlineMath math="p(z) = z^n" /> であり、根は <InlineMath math="0" /> だけなので成り立つ。<InlineMath math="M > 0" /> とし、<InlineMath math="R = 1 + M > 1" /> とおく。<InlineMath math="g(z) = a_{n-1}z^{n-1} + \cdots + a_0" /> とすると、<InlineMath math="|z| = R" /> 上で</p>
                        <BlockMath math="\begin{aligned} |g(z)| &\le M(R^{n-1} + \cdots + R + 1) \\ &= M\frac{R^n - 1}{R - 1} < \frac{MR^n}{R - 1} = R^n = |z^n| \end{aligned}" />
                        <p className="mt-2">である（<InlineMath math="R - 1 = M" /> を用いた）。ルーシェの定理（Theorem 7.4-2）を <InlineMath math="f = z^n" /> と <InlineMath math="g" /> に適用すると、<InlineMath math="p = f + g" /> の <InlineMath math="D(0, R)" /> 内の零点の個数は、重複を込めて <InlineMath math="z^n" /> の零点の個数 <InlineMath math="n" /> に等しい。</p>
                        <p className="mt-2">一方、代数学の基本定理（Theorem 5.2-3）より <InlineMath math="p" /> の根は重複を込めてちょうど <InlineMath math="n" /> 個である。したがって <InlineMath math="p" /> のすべての根は <InlineMath math="D(0, R)" />、すなわち <InlineMath math="|z| < 1 + M" /> に含まれる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={11}>
                    <p><InlineMath math="P" />、<InlineMath math="Q" /> を多項式とし、<InlineMath math="Q \neq 0" />、<InlineMath math="\deg Q \ge \deg P + 2" /> とする。有理関数 <InlineMath math="f = P/Q" /> の、<InlineMath math="\mathbb{C}" /> 内のすべての極における留数の和は <InlineMath math="0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の極は <InlineMath math="Q" /> の根の一部であり、有限個 <InlineMath math="c_1, \ldots, c_k" /> である。<InlineMath math="Q(z) = bz^q + \cdots" />（<InlineMath math="b \neq 0" />、<InlineMath math="q = \deg Q" />）、<InlineMath math="p = \deg P \le q - 2" /> とする。<InlineMath math="|z| \to \infty" /> のとき <InlineMath math="|z^q/Q(z)| \to 1/|b|" />、<InlineMath math="|P(z)/z^p|" /> は有界なので、ある <InlineMath math="K > 0" /> と <InlineMath math="\displaystyle R_0 > \max_j |c_j|" /> があって、<InlineMath math="|z| \ge R_0" /> で</p>
                        <BlockMath math="|f(z)| \le \frac{K}{|z|^{q-p}} \le \frac{K}{|z|^2}" />
                        <p className="mt-2">が成り立つ（<InlineMath math="|z| \ge R_0 \ge 1" /> とする）。</p>
                        <p className="mt-2"><InlineMath math="R \ge R_0" /> に対し、Corollary 7.2-1 より</p>
                        <BlockMath math="\oint_{|z| = R} f(z)\,dz = 2\pi i\sum_{j=1}^{k}\mathrm{Res}(f; c_j)" />
                        <p className="mt-2">であり、右辺は <InlineMath math="R" /> によらない。一方 ML 不等式（Proposition 4.1-2）より、左辺の絶対値は <InlineMath math="2\pi R \cdot K/R^2 = 2\pi K/R" /> 以下であり、<InlineMath math="R \to \infty" /> で <InlineMath math="0" /> に近づく。よって <InlineMath math="\displaystyle \sum_j \mathrm{Res}(f; c_j) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={12}>
                    <p>領域 <InlineMath math="U" /> 上の正則関数 <InlineMath math="f" /> について、<InlineMath math="\mathrm{Im}\, f = (\mathrm{Re}\, f)^2" /> が <InlineMath math="U" /> 全体で成り立つならば、<InlineMath math="f" /> は定数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>仮定より、像 <InlineMath math="f(U)" /> は放物線 <InlineMath math="v = u^2" /> の上の点の集合に含まれる。この放物線はどの円板も含まない。実際、点 <InlineMath math="(u, u^2)" /> を中心とする任意の円板は、放物線上にない点 <InlineMath math="(u, u^2 + \varepsilon)" /> を含む。</p>
                        <p><InlineMath math="f" /> が定数でないとすると、開写像定理（Theorem 7.5-2）より <InlineMath math="f(U)" /> は空でない開集合となり、矛盾する。よって <InlineMath math="f" /> は定数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
