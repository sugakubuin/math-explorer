import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_14_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p><InlineMath math="\mathbb{R}^2" /> の標準の内積で、<InlineMath math="v = (1, 1)" /> に関する鏡映 <InlineMath math="r_v(x_1, x_2)" /> を求め、行列式を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B(x, v) = x_1 + x_2" />、<InlineMath math="q(v) = 2" /> なので</p>
                        <BlockMath math="r_v(x_1, x_2) = (x_1, x_2) - (x_1 + x_2)(1, 1) = (-x_2, -x_1)" />
                        <p className="mt-2">である。行列は成分が反対角に <InlineMath math="-1" /> をもつので、行列式は <InlineMath math="-1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\mathrm{Spin}(3)" /> の元 <InlineMath math="x = e_1 e_2" /> について、<InlineMath math="\rho_x" /> が <InlineMath math="e_1, e_2, e_3" /> をどこに移すかを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^{-1} = e_2 e_1" /> である。反可換性を使うと <InlineMath math="x e_1 x^{-1} = -e_1" />、<InlineMath math="x e_2 x^{-1} = -e_2" />、<InlineMath math="x e_3 x^{-1} = e_3" /> となる。よって <InlineMath math="\rho_x" /> は <InlineMath math="e_3" /> を軸とする角 <InlineMath math="\pi" /> の回転である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>複素スピノール空間の次元を、<InlineMath math="n = 7" /> と <InlineMath math="n = 10" /> について求めよ。<InlineMath math="n = 10" /> の半スピノールの次元はいくつか。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 2m" /> または <InlineMath math="2m+1" /> のとき <InlineMath math="\dim S = 2^m" /> である。<InlineMath math="n = 7" />（<InlineMath math="m = 3" />）では <InlineMath math="8" />、<InlineMath math="n = 10" />（<InlineMath math="m = 5" />）では <InlineMath math="32" /> である。<InlineMath math="n = 10" /> の半スピノール空間 <InlineMath math="S^{+}, S^{-}" /> の次元は、それぞれ <InlineMath math="16" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="e_1, e_2" /> 平面の角 <InlineMath math="\theta" /> の回転を、<InlineMath math="\mathrm{Spin}(n)" /> の元 <InlineMath math="x" /> を使って <InlineMath math="\rho_x" /> として表し、さらに2つの鏡映の積に分解せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x = \cos \dfrac{\theta}{2} - \sin \dfrac{\theta}{2} \, e_1 e_2" /> とすると、<InlineMath math="\rho_x" /> は角 <InlineMath math="\theta" /> の回転である。</p>
                        <BlockMath math="x = \Big( \cos \frac{\theta}{2} e_1 + \sin \frac{\theta}{2} e_2 \Big) e_1" />
                        <p className="mt-2">と書けるから、<InlineMath math="u = \cos (\theta/2) e_1 + \sin (\theta/2) e_2" /> とすると <InlineMath math="\rho_x = r_u \circ r_{e_1}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="\mathrm{Cl}_{3,0}" /> の中で <InlineMath math="y = (e_1 + e_2) e_3" /> のノルム <InlineMath math="N(y)" /> を求めよ。<InlineMath math="y" /> の定数倍で <InlineMath math="\mathrm{Spin}(3)" /> に属するものを求め、その <InlineMath math="\rho" /> を鏡映の積で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N(y) = q(e_1 + e_2) \, q(e_3) = 2" /> である。よって <InlineMath math="y / \sqrt{2}" /> はノルム <InlineMath math="1" /> の偶元で、<InlineMath math="\mathrm{Spin}(3)" /> に属する。</p>
                        <BlockMath math="\rho_{y/\sqrt{2}} = r_{e_1 + e_2} \circ r_{e_3}" />
                        <p className="mt-2">である。<InlineMath math="-y / \sqrt{2}" /> も同じ回転を与える。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>2次元のスピノール表現で、<InlineMath math="x = \cos t - \sin t \, e_1 e_2" /> の行列を <InlineMath math="c(e_1), c(e_2)" /> から計算し、<InlineMath math="t = \pi" /> のときの値を述べよ。</p>
                    <ExerciseSolution>
                        <BlockMath math="c(e_1) c(e_2) = \begin{pmatrix} -i & 0 \\ 0 & i \end{pmatrix}" />
                        <p>なので</p>
                        <BlockMath math="c(x) = \begin{pmatrix} e^{it} & 0 \\ 0 & e^{-it} \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="t = \pi" /> では <InlineMath math="-E" /> になる。これは <InlineMath math="x = -1" /> で、ベクトルには恒等変換として、スピノールには <InlineMath math="-1" /> 倍として作用する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>2次元のディラック作用素 <InlineMath math="D" /> と <InlineMath math="\psi = {}^t(f, 0)" />、<InlineMath math="f = x_1^2 + x_2^2" /> について、<InlineMath math="D \psi" /> と <InlineMath math="D^2 \psi" /> を計算し、<InlineMath math="D^2 = \Delta" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D \psi" /> は第1成分が <InlineMath math="0" />、第2成分が <InlineMath math="(\partial_1 - i \partial_2) f = 2 x_1 - 2 i x_2" /> である。もう一度適用すると、第1成分は</p>
                        <BlockMath math="(\partial_1 + i \partial_2)(2 x_1 - 2 i x_2) = 4" />
                        <p className="mt-2">で、第2成分は <InlineMath math="0" /> である。<InlineMath math="\Delta f = 4" /> なので一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="n \geq 3" /> とする。<InlineMath math="n" /> が奇数なら <InlineMath math="\mathrm{Spin}(n)" /> の中心は <InlineMath math="\{ \pm 1 \}" /> であり、<InlineMath math="n" /> が偶数なら <InlineMath math="\omega = e_1 e_2 \cdots e_n" /> を使って <InlineMath math="\{ \pm 1, \pm \omega \}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pm 1" /> は中心に入る。<InlineMath math="n" /> が偶数なら <InlineMath math="\omega" /> は偶数個の単位ベクトルの積で <InlineMath math="\mathrm{Spin}(n)" /> の元であり、すべての偶元と可換だから、<InlineMath math="\pm \omega" /> も中心に入る。</p>
                        <p className="mt-2">逆に <InlineMath math="\displaystyle x = \sum c_I e_I" />（<InlineMath math="|I|" /> は偶数）が中心に入るとする。<InlineMath math="e_i e_j \in \mathrm{Spin}(n)" /> で共役すると、<InlineMath math="e_I" /> には <InlineMath math="i, j" /> のうち <InlineMath math="I" /> に含まれる個数を <InlineMath math="m" /> として <InlineMath math="(-1)^m" /> が掛かる。よって <InlineMath math="c_I \neq 0" /> ならば、<InlineMath math="I" /> はすべての <InlineMath math="i, j" /> の組を「両方含むか両方含まない」。<InlineMath math="n \geq 3" /> なので <InlineMath math="I = \emptyset" /> か <InlineMath math="I = \{1, \ldots, n\}" /> である。後者は <InlineMath math="n" /> が偶数のときだけ偶元になる。</p>
                        <p className="mt-2"><InlineMath math="n" /> が奇数なら <InlineMath math="x \in \mathbb{R}" /> で、<InlineMath math="N(x) = x^2 = 1" /> より <InlineMath math="x = \pm 1" /> である。<InlineMath math="n" /> が偶数（<InlineMath math="n \geq 4" />）なら <InlineMath math="x = a + b \omega" /> と書ける。</p>
                        <p className="mt-2"><InlineMath math="x" /> は偶元の単位ベクトルの積なので <InlineMath math="N(x) = x^{t} x = 1" /> である。<InlineMath math="n" /> が <InlineMath math="4" /> の倍数のとき <InlineMath math="\omega^{t} = \omega" />、<InlineMath math="\omega^2 = 1" /> で</p>
                        <BlockMath math="N(x) = a^2 + b^2 + 2 a b \, \omega = 1" />
                        <p className="mt-2">だから <InlineMath math="ab = 0" /> である。</p>
                        <p className="mt-2">そうでないとき <InlineMath math="\omega^{t} = -\omega" />、<InlineMath math="\omega^2 = -1" /> で、<InlineMath math="x^{-1} = a - b \omega" /> である。<InlineMath math="e_1 \omega = -\omega e_1" /> より</p>
                        <BlockMath math="\begin{aligned} x e_1 x^{-1} &= e_1 (a - b \omega)^2 \\ &= (a^2 - b^2) e_1 - 2 a b \, e_1 \omega \end{aligned}" />
                        <p className="mt-2">となる。<InlineMath math="n \geq 4" /> では <InlineMath math="e_1 \omega" /> は次数 <InlineMath math="3" /> 以上の積で、ベクトルでない。<InlineMath math="\rho_x (e_1) \in V" /> だから <InlineMath math="ab = 0" /> である。</p>
                        <p className="mt-2">いずれの場合も <InlineMath math="ab = 0" /> と <InlineMath math="N(x) = 1" /> から、<InlineMath math="x" /> は <InlineMath math="\pm 1" /> か <InlineMath math="\pm \omega" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="\mathrm{Spin}(3)" /> の元を <InlineMath math="h = \cos \theta - \sin \theta \, \omega n" /> と書く。ここで <InlineMath math="\omega = e_1 e_2 e_3" />、<InlineMath math="n" /> は単位ベクトルである。<InlineMath math="\rho_h" /> は <InlineMath math="n" /> を軸とする角 <InlineMath math="2\theta" /> の回転であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega" /> は中心に入り、<InlineMath math="\omega^2 = -1" /> である。<InlineMath math="h" /> は <InlineMath math="n" /> と可換なので <InlineMath math="\rho_h(n) = n" /> である。</p>
                        <p className="mt-2"><InlineMath math="m, p" /> を、<InlineMath math="(m, p, n)" /> が向きの正しい正規直交基底となるようにとる。<InlineMath math="g \in SO(3)" /> で <InlineMath math="(e_1, e_2, e_3)" /> を <InlineMath math="(m, p, n)" /> に移すものの持ち上げ <InlineMath math="x" /> をとると、<InlineMath math="mpn = x \omega x^{-1} = \omega" /> である。</p>
                        <p className="mt-2"><InlineMath math="u = -\omega n" /> とおくと、<InlineMath math="u m = -mpn \, nm = -mpm = p" /> である。また <InlineMath math="u" /> と <InlineMath math="m" /> は反可換なので</p>
                        <BlockMath math="h m h^{-1} = h^2 m = \cos 2\theta \, m + \sin 2\theta \, p" />
                        <p className="mt-2">となる。<InlineMath math="p" /> についても同様に <InlineMath math="h p h^{-1} = -\sin 2\theta \, m + \cos 2\theta \, p" /> である。よって <InlineMath math="\rho_h" /> は <InlineMath math="n" /> を軸とする角 <InlineMath math="2\theta" /> の回転である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p>2次元のディラック作用素 <InlineMath math="D" /> について、各成分が <InlineMath math="k" /> 次斉次多項式で <InlineMath math="D \psi = 0" /> を満たすスピノール場の空間の次元が <InlineMath math="2" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z = x_1 + i x_2" />、<InlineMath math="\bar{z} = x_1 - i x_2" /> とおくと、<InlineMath math="\mathbb{C}[x_1, x_2] = \mathbb{C}[z, \bar{z}]" /> で、<InlineMath math="k" /> 次斉次式の空間は <InlineMath math="z^a \bar{z}^{b}" />（<InlineMath math="a + b = k" />）を基底にもつ。</p>
                        <p className="mt-2">直接計算すると <InlineMath math="(\partial_1 + i \partial_2) z = 0" />、<InlineMath math="(\partial_1 + i \partial_2) \bar{z} = 2" /> であり</p>
                        <BlockMath math="(\partial_1 + i \partial_2) z^a \bar{z}^{b} = 2 b \, z^a \bar{z}^{b-1}" />
                        <p className="mt-2">となる。右辺は <InlineMath math="b \geq 1" /> のものについて一次独立なので、この作用素の核は <InlineMath math="z^k" /> の定数倍である。同様に <InlineMath math="\partial_1 - i \partial_2" /> の核は <InlineMath math="\bar{z}^k" /> の定数倍である。</p>
                        <p className="mt-2"><InlineMath math="\psi = {}^t(f, g)" /> について <InlineMath math="D \psi = 0" /> は <InlineMath math="(\partial_1 + i \partial_2) g = 0" /> と <InlineMath math="(\partial_1 - i \partial_2) f = 0" /> と同値である。よって <InlineMath math="f = c \bar{z}^k" />、<InlineMath math="g = d z^k" /> となり、次元は <InlineMath math="2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
