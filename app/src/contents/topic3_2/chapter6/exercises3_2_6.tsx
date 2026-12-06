import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_2_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="f(z) = \frac{1}{z(z - 1)}" /> の <InlineMath math="0" /> を中心とするローラン展開を、次の各円環で求めよ。（Theorem 6.1-1）</p>
                    <p className="mt-2">(1) <InlineMath math="0 < |z| < 1" /></p>
                    <p className="mt-2">(2) <InlineMath math="|z| > 1" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="|z| < 1" /> では等比級数 <InlineMath math="\displaystyle 1/(1 - z) = \sum_{n=0}^{\infty} z^n" /> が収束するので</p>
                        <BlockMath math="\begin{aligned} f(z) &= -\frac{1}{z} \cdot \frac{1}{1 - z} = -\sum_{n=0}^{\infty} z^{n-1} \\ &= -\frac{1}{z} - 1 - z - z^2 - \cdots \end{aligned}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) <InlineMath math="|z| > 1" /> では <InlineMath math="|1/z| < 1" /> なので</p>
                        <BlockMath math="f(z) = \frac{1}{z^2} \cdot \frac{1}{1 - 1/z} = \sum_{n=0}^{\infty} \frac{1}{z^{n+2}} = \frac{1}{z^2} + \frac{1}{z^3} + \cdots" />
                        <p className="mt-2">である。いずれも各円環で収束する両側級数なので、Theorem 6.1-1 の一意性より、これらがローラン展開である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>次の関数について、<InlineMath math="z = 0" /> が除去可能特異点、極（位数も答えよ）、真性特異点のいずれであるかを判定せよ。（Definition 6.2-2）</p>
                    <p className="mt-2">(1) <InlineMath math="\frac{\sin z}{z}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\frac{\cos z - 1}{z^4}" /></p>
                    <p className="mt-2">(3) <InlineMath math="z e^{1/z}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sin z" />、<InlineMath math="\cos z" />、<InlineMath math="e^w" /> のテイラー展開（Theorem 5.4-1）を用いる。</p>
                        <p className="mt-4">(1) <InlineMath math="\frac{\sin z}{z} = 1 - \frac{z^2}{3!} + \frac{z^4}{5!} - \cdots" /> であり、主要部は <InlineMath math="0" /> なので、除去可能特異点である。</p>
                        <p className="mt-4">(2) <InlineMath math="\cos z - 1 = -\frac{z^2}{2!} + \frac{z^4}{4!} - \cdots" /> なので</p>
                        <BlockMath math="\frac{\cos z - 1}{z^4} = -\frac{1}{2z^2} + \frac{1}{24} - \cdots" />
                        <p className="mt-2">である。<InlineMath math="c_{-2} = -1/2 \neq 0" /> で、<InlineMath math="n > 2" /> で <InlineMath math="c_{-n} = 0" /> なので、2位の極である。</p>
                        <p className="mt-4">(3) <InlineMath math="\displaystyle e^{1/z} = \sum_{n=0}^{\infty} \frac{1}{n!\,z^n}" />（<InlineMath math="z \neq 0" />）なので</p>
                        <BlockMath math="z e^{1/z} = z + 1 + \sum_{n=1}^{\infty} \frac{1}{(n + 1)!\,z^n}" />
                        <p className="mt-2">である。負の冪の係数はすべて <InlineMath math="0" /> でないので、真性特異点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>次の整関数または有理関数について、<InlineMath math="\infty" /> が除去可能特異点、極（位数も答えよ）、真性特異点のいずれであるかを判定せよ。（Definition 6.3-2、Theorem 6.3-1）</p>
                    <p className="mt-2">(1) <InlineMath math="z^3 + z" /></p>
                    <p className="mt-2">(2) <InlineMath math="\frac{2z^2 + 1}{z^2 - 1}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\sin z" /></p>
                    <ExerciseSolution>
                        <p>(1) 3次多項式なので、Theorem 6.3-1 (2) より <InlineMath math="\infty" /> は3位の極である。実際 <InlineMath math="f(1/w) = (1 + w^2)/w^3" /> であり、<InlineMath math="w = 0" /> は3位の極である。</p>
                        <p className="mt-4">(2) <InlineMath math="g(w) = f(1/w) = \frac{2/w^2 + 1}{1/w^2 - 1} = \frac{2 + w^2}{1 - w^2}" /> は <InlineMath math="w = 0" /> の近傍で正則であり、<InlineMath math="g(0) = 2" /> である。よって <InlineMath math="\infty" /> は除去可能特異点で、<InlineMath math="f(\infty) = 2" /> である。</p>
                        <p className="mt-4">(3) <InlineMath math="\sin z" /> は整関数である。Proposition 3.2-1 (5) より零点 <InlineMath math="k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）を無限個もつので、定数でも多項式でもない（<InlineMath math="0" /> でない多項式の根は有限個）。Theorem 6.3-1 (3) より <InlineMath math="\infty" /> は真性特異点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="f(z) = \frac{1}{(z - 1)(z - 2)}" /> の、円環 <InlineMath math="1 < |z| < 2" /> におけるローラン展開を求め、主要部を答えよ。（Theorem 6.1-1、Definition 6.1-2）</p>
                    <ExerciseSolution>
                        <p>部分分数分解すると <InlineMath math="f(z) = \frac{1}{z - 2} - \frac{1}{z - 1}" /> である。<InlineMath math="|z| < 2" /> なので</p>
                        <BlockMath math="\frac{1}{z - 2} = -\frac{1}{2} \cdot \frac{1}{1 - z/2} = -\sum_{n=0}^{\infty} \frac{z^n}{2^{n+1}}" />
                        <p className="mt-2">であり、<InlineMath math="|z| > 1" /> なので</p>
                        <BlockMath math="-\frac{1}{z - 1} = -\frac{1}{z} \cdot \frac{1}{1 - 1/z} = -\sum_{n=1}^{\infty} \frac{1}{z^n}" />
                        <p className="mt-2">である。よって</p>
                        <BlockMath math="f(z) = -\sum_{n=1}^{\infty} \frac{1}{z^n} - \sum_{n=0}^{\infty} \frac{z^n}{2^{n+1}}" />
                        <p className="mt-2">であり、両方の級数は円環で収束するので、Theorem 6.1-1 の一意性よりこれがローラン展開である。主要部は <InlineMath math="\displaystyle -\sum_{n=1}^{\infty} z^{-n} = -1/(z - 1)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="f(z) = \frac{z}{1 - \cos z}" /> の極をすべて求め、それぞれの位数を答えよ。（Theorem 6.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h(z) = 1 - \cos z" /> とする。Definition 3.2-1 より、<InlineMath math="\cos z = 1" /> は <InlineMath math="e^{iz} + e^{-iz} = 2" />、すなわち <InlineMath math="e^{2iz} - 2e^{iz} + 1 = (e^{iz} - 1)^2 = 0" /> と同値であり、Theorem 3.1-2 より <InlineMath math="e^{iz} = 1" /> は <InlineMath math="z = 2k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）と同値である。よって <InlineMath math="h" /> の零点は <InlineMath math="2k\pi" /> である。<InlineMath math="h'(z) = \sin z" />、<InlineMath math="h''(z) = \cos z" /> なので、<InlineMath math="h'(2k\pi) = 0" />、<InlineMath math="h''(2k\pi) = 1 \neq 0" /> であり、<InlineMath math="2k\pi" /> は <InlineMath math="h" /> の2位の零点である。Proposition 5.4-1 (1) より <InlineMath math="h(z) = (z - 2k\pi)^2 h_k(z)" />、<InlineMath math="h_k(2k\pi) \neq 0" /> と書ける。</p>
                        <p className="mt-2"><InlineMath math="k \neq 0" /> のとき、<InlineMath math="z/h_k(z)" /> は <InlineMath math="2k\pi" /> の近傍で正則で <InlineMath math="0" /> でないので、<InlineMath math="f(z) = \frac{z/h_k(z)}{(z - 2k\pi)^2}" /> と Theorem 6.2-2 (2) より、<InlineMath math="2k\pi" /> は2位の極である。</p>
                        <p className="mt-2"><InlineMath math="k = 0" /> のとき、<InlineMath math="f(z) = \frac{z}{z^2 h_0(z)} = \frac{1/h_0(z)}{z}" /> であり、<InlineMath math="1/h_0" /> は <InlineMath math="0" /> の近傍で正則で <InlineMath math="1/h_0(0) = 2 \neq 0" /> なので、<InlineMath math="0" /> は単純極である。<InlineMath math="f" /> は他の点で正則なので、極はこれらに限る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>(1) <InlineMath math="\sin(1/z)" /> の零点をすべて求めよ。また <InlineMath math="z = 0" /> は <InlineMath math="\sin(1/z)" /> の孤立特異点であることを示し、その種類を判定せよ。</p>
                    <p className="mt-2">(2) <InlineMath math="z = 0" /> は <InlineMath math="1/\sin(1/z)" /> の孤立特異点でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) Proposition 3.2-1 (5) より、<InlineMath math="\sin(1/z) = 0" /> は <InlineMath math="1/z = k\pi" />（<InlineMath math="k \in \mathbb{Z}" />、<InlineMath math="k \neq 0" />）と同値なので、零点は <InlineMath math="z = 1/(k\pi)" />（<InlineMath math="k \neq 0" />）である。<InlineMath math="\sin(1/z)" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で正則なので、<InlineMath math="0" /> は孤立特異点である（Definition 6.2-1）。<InlineMath math="\displaystyle \sin w = \sum_{n=0}^{\infty} (-1)^n w^{2n+1}/(2n + 1)!" /> より</p>
                        <BlockMath math="\sin\frac{1}{z} = \sum_{n=0}^{\infty} \frac{(-1)^n}{(2n + 1)!\,z^{2n+1}}" />
                        <p className="mt-2">であり、これは <InlineMath math="0 < |z| < \infty" /> で収束する両側級数なのでローラン展開である。負の冪の係数が無限個 <InlineMath math="0" /> でないので、<InlineMath math="0" /> は真性特異点である。</p>
                        <p className="mt-4">(2) <InlineMath math="1/\sin(1/z)" /> は点 <InlineMath math="1/(k\pi)" /> で定義されない。任意の <InlineMath math="r > 0" /> に対し、<InlineMath math="|k|" /> を十分大きくとれば <InlineMath math="0 < 1/(|k|\pi) < r" /> となるので、穴あき円板 <InlineMath math="0 < |z| < r" /> はこれらの点を含み、<InlineMath math="1/\sin(1/z)" /> はその上で正則でない。よって <InlineMath math="0" /> は孤立特異点でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>立体射影（Definition 6.3-1）により <InlineMath math="z \in \mathbb{C}" /> に対応する球面上の点を <InlineMath math="P = (x_1, x_2, x_3)" /> とする。</p>
                    <BlockMath math="x_1 + ix_2 = \frac{2z}{|z|^2 + 1}, \qquad x_3 = \frac{|z|^2 - 1}{|z|^2 + 1}" />
                    <p className="mt-2">を示し、<InlineMath math="z = 1 + i" /> に対応する点を求めよ。また、単位円周 <InlineMath math="|z| = 1" /> と原点に対応する球面上の集合を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z = (x_1 + ix_2)/(1 - x_3)" /> と <InlineMath math="x_1^2 + x_2^2 = 1 - x_3^2" /> より</p>
                        <BlockMath math="|z|^2 = \frac{1 - x_3^2}{(1 - x_3)^2} = \frac{1 + x_3}{1 - x_3}" />
                        <p className="mt-2">である（<InlineMath math="x_3 \neq 1" />）。これを <InlineMath math="x_3" /> について解くと <InlineMath math="x_3 = (|z|^2 - 1)/(|z|^2 + 1)" /> であり、<InlineMath math="1 - x_3 = 2/(|z|^2 + 1)" /> なので、<InlineMath math="x_1 + ix_2 = z(1 - x_3) = 2z/(|z|^2 + 1)" /> である。</p>
                        <p className="mt-2"><InlineMath math="z = 1 + i" /> では <InlineMath math="|z|^2 = 2" /> なので、<InlineMath math="x_1 + ix_2 = (2 + 2i)/3" />、<InlineMath math="x_3 = 1/3" /> であり、<InlineMath math="P = (2/3, 2/3, 1/3)" /> である。<InlineMath math="(2/3)^2 + (2/3)^2 + (1/3)^2 = 1" /> であり、確かに球面上にある。</p>
                        <p className="mt-2"><InlineMath math="|z| = 1" /> なら <InlineMath math="x_3 = 0" /> なので、単位円周は赤道 <InlineMath math="\{x_3 = 0\}" /> に対応する。<InlineMath math="z = 0" /> なら <InlineMath math="x_1 + ix_2 = 0" />、<InlineMath math="x_3 = -1" /> なので、原点は南極 <InlineMath math="(0, 0, -1)" /> に対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="c" /> を <InlineMath math="f" /> の孤立特異点とし、ある <InlineMath math="M > 0" />、<InlineMath math="r > 0" /> について <InlineMath math="0 < |z - c| < r" /> で <InlineMath math="|f(z)| \le M|z - c|^{-1/2}" /> が成り立つとする。このとき <InlineMath math="c" /> は <InlineMath math="f" /> の除去可能特異点であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(z) = (z - c)f(z)" /> とおくと、<InlineMath math="g" /> は <InlineMath math="0 < |z - c| < r" /> で正則で、<InlineMath math="|g(z)| \le M|z - c|^{1/2} \le Mr^{1/2}" /> を満たす。リーマンの除去可能特異点定理（Theorem 6.2-1）より、<InlineMath math="c" /> は <InlineMath math="g" /> の除去可能特異点であり、<InlineMath math="\displaystyle g(c) = \lim_{z \to c} g(z)" /> と定めれば <InlineMath math="g" /> は <InlineMath math="D(c, r)" /> 上で正則である。<InlineMath math="|g(z)| \le M|z - c|^{1/2} \to 0" /> なので <InlineMath math="g(c) = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="g" /> が <InlineMath math="D(c, r)" /> 上で恒等的に <InlineMath math="0" /> なら、<InlineMath math="f" /> は穴あき円板上で <InlineMath math="0" /> であり、<InlineMath math="c" /> は除去可能特異点である。そうでなければ、一致の定理（Theorem 5.4-2）より <InlineMath math="g" /> は <InlineMath math="c" /> のどんな近傍でも恒等的に <InlineMath math="0" /> ではなく、Proposition 5.4-1 より <InlineMath math="g(z) = (z - c)^m h(z)" />（<InlineMath math="m \ge 1" />、<InlineMath math="h" /> は <InlineMath math="D(c, r)" /> 上で正則）と書ける。このとき <InlineMath math="0 < |z - c| < r" /> で <InlineMath math="f(z) = (z - c)^{m-1}h(z)" /> であり、右辺は <InlineMath math="D(c, r)" /> 上で正則なので、<InlineMath math="f" /> は <InlineMath math="c" /> の穴あき円板の上で有界である（たとえば <InlineMath math="\overline{D}(c, r/2)" /> 上で連続な関数の最大値で抑えられる）。Theorem 6.2-1 より <InlineMath math="c" /> は <InlineMath math="f" /> の除去可能特異点である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>整関数 <InlineMath math="f" /> が <InlineMath math="\displaystyle \lim_{z \to \infty}|f(z)| = \infty" /> を満たす（すなわち、任意の <InlineMath math="K > 0" /> に対しある <InlineMath math="R > 0" /> があって <InlineMath math="|z| > R" /> なら <InlineMath math="|f(z)| > K" /> となる）ならば、<InlineMath math="f" /> は多項式であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g(w) = f(1/w)" /> は <InlineMath math="0 < |w| < \infty" /> で正則であり、<InlineMath math="0" /> は <InlineMath math="g" /> の孤立特異点である（Definition 6.3-2）。仮定より、<InlineMath math="w \to 0" /> のとき <InlineMath math="|1/w| \to \infty" /> なので <InlineMath math="|g(w)| \to \infty" /> である。Theorem 6.2-2 の後半より、<InlineMath math="0" /> は <InlineMath math="g" /> のある位数 <InlineMath math="m" /> の極である。よって Definition 6.3-2 より <InlineMath math="\infty" /> は <InlineMath math="f" /> の <InlineMath math="m" /> 位の極であり、Theorem 6.3-1 (2) より <InlineMath math="f" /> は <InlineMath math="m" /> 次多項式である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="f" /> を円環 <InlineMath math="A = A(0; r, R)" /> 上の正則関数とし、すべての <InlineMath math="z \in A" /> について <InlineMath math="f(-z) = f(z)" /> が成り立つとする。<InlineMath math="f" /> の <InlineMath math="0" /> を中心とするローラン展開 <InlineMath math="\displaystyle f(z) = \sum_{n=-\infty}^{\infty} c_n z^n" /> において、奇数 <InlineMath math="n" /> に対する係数 <InlineMath math="c_n" /> はすべて <InlineMath math="0" /> であることを示せ。とくに、<InlineMath math="r = 0" /> のとき <InlineMath math="\mathrm{Res}(f; 0) = 0" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z \in A" /> なら <InlineMath math="|-z| = |z|" /> なので <InlineMath math="-z \in A" /> であり、ローラン展開より</p>
                        <BlockMath math="f(-z) = \sum_{n=-\infty}^{\infty} c_n(-z)^n = \sum_{n=-\infty}^{\infty} (-1)^n c_n z^n" />
                        <p className="mt-2">が成り立つ。右辺の2つの部分級数は、<InlineMath math="\sum c_n w^n" /> の部分級数に <InlineMath math="w = -z \in A" /> を代入したものなので、<InlineMath math="A" /> の各点で収束する。よって <InlineMath math="f(z) = f(-z)" /> は、<InlineMath math="A" /> 上で係数 <InlineMath math="(-1)^n c_n" /> の両側級数で表される。Theorem 6.1-1 の一意性より、すべての <InlineMath math="n" /> で <InlineMath math="(-1)^n c_n = c_n" /> である。<InlineMath math="n" /> が奇数なら <InlineMath math="-c_n = c_n" />、すなわち <InlineMath math="c_n = 0" /> である。</p>
                        <p className="mt-2"><InlineMath math="r = 0" /> のとき、<InlineMath math="0" /> は <InlineMath math="f" /> の孤立特異点であり、Definition 7.1-1 より <InlineMath math="\mathrm{Res}(f; 0) = c_{-1}" /> である。<InlineMath math="-1" /> は奇数なので、<InlineMath math="\mathrm{Res}(f; 0) = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
