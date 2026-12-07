import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises1_2_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>原始関数と不定積分の定義を述べよ。また、<InlineMath math="\int 4x^3\,dx" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>区間上の関数 <InlineMath math="f" /> について、<InlineMath math="F'(x) = f(x)" /> をみたす <InlineMath math="F" /> を <InlineMath math="f" /> の原始関数という（Definition 3.1-1）。原始関数全体を不定積分といい、一つの原始関数 <InlineMath math="F" /> を用いて <InlineMath math="\int f(x)\,dx = F(x) + C" />（<InlineMath math="C" /> は積分定数）と書く（Definition 3.1-2）。</p>
                        <p className="mt-2"><InlineMath math="(x^4)' = 4x^3" /> なので</p>
                        <BlockMath math="\int 4x^3\,dx = x^4 + C" />
                        <p className="mt-2">である（Theorem 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>微積分の第 1 基本定理を述べよ。また、<InlineMath math="\displaystyle S(x) = \int_1^x \sin(t^2)\,dt" /> の導関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続であるとき、<InlineMath math="\displaystyle S(x) = \int_a^x f(t)\,dt" /> は <InlineMath math="(a, b)" /> で微分可能であり、<InlineMath math="S'(x) = f(x)" /> である（Theorem 3.3-1）。</p>
                        <p className="mt-2"><InlineMath math="\sin(t^2)" /> は連続なので、<InlineMath math="S'(x) = \sin(x^2)" /> である。<InlineMath math="\sin(t^2)" /> の原始関数は初等関数で表せないが、それでも導関数はこのように求まる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>微積分の第 2 基本定理を述べよ。また、<InlineMath math="\displaystyle \int_0^2 (3x^2 - 2x + 1)\,dx" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>連続関数 <InlineMath math="f" /> の任意の原始関数 <InlineMath math="F" /> について</p>
                        <BlockMath math="\int_a^b f(x)\,dx = F(b) - F(a)" />
                        <p className="mt-2">が成り立つ（Theorem 3.3-2）。</p>
                        <p className="mt-2"><InlineMath math="F(x) = x^3 - x^2 + x" /> は <InlineMath math="3x^2 - 2x + 1" /> の原始関数なので</p>
                        <BlockMath math="\begin{aligned} \int_0^2 (3x^2 - 2x + 1)\,dx &= \Bigl[x^3 - x^2 + x\Bigr]_0^2 \\ &= 8 - 4 + 2 = 6 \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>置換積分を用いて、次の積分を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\int xe^{x^2}\,dx" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \int_0^1 (2x + 1)^3\,dx" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="t = x^2" /> とおくと <InlineMath math="dt = 2x\,dx" /> なので（Theorem 3.4-1）</p>
                        <BlockMath math="\int xe^{x^2}\,dx = \frac{1}{2}\int e^t\,dt = \frac{1}{2}e^{x^2} + C" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) <InlineMath math="t = 2x + 1" /> とおくと <InlineMath math="dt = 2\,dx" /> であり、<InlineMath math="x = 0, 1" /> に <InlineMath math="t = 1, 3" /> が対応する。Proposition 3.4-1 より</p>
                        <BlockMath math="\begin{aligned} \int_0^1 (2x + 1)^3\,dx &= \frac{1}{2}\int_1^3 t^3\,dt \\ &= \frac{1}{2}\Bigl[\frac{t^4}{4}\Bigr]_1^3 = \frac{81 - 1}{8} = 10 \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>部分積分を用いて、次の積分を求めよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\int x\cos x\,dx" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \int_1^e x\log x\,dx" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f'(x) = \cos x" />、<InlineMath math="g(x) = x" /> とすると <InlineMath math="f(x) = \sin x" /> であり、Theorem 3.5-1 より</p>
                        <BlockMath math="\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x + \cos x + C" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) <InlineMath math="f'(x) = x" />、<InlineMath math="g(x) = \log x" /> とすると <InlineMath math="f(x) = x^2/2" /> であり、Proposition 3.5-1 より</p>
                        <BlockMath math="\begin{aligned} \int_1^e x\log x\,dx &= \Bigl[\frac{x^2}{2}\log x\Bigr]_1^e - \int_1^e \frac{x}{2}\,dx \\ &= \frac{e^2}{2} - \frac{e^2 - 1}{4} = \frac{e^2 + 1}{4} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>放物線 <InlineMath math="y = x^2" /> と直線 <InlineMath math="y = x + 2" /> で囲まれた図形の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p>交点の <InlineMath math="x" /> 座標は <InlineMath math="x^2 = x + 2" />、すなわち <InlineMath math="(x - 2)(x + 1) = 0" /> より <InlineMath math="x = -1, 2" /> である。<InlineMath math="-1 \leq x \leq 2" /> では <InlineMath math="x + 2 \geq x^2" /> なので、Proposition 3.6-1 より</p>
                        <BlockMath math="\begin{aligned} S &= \int_{-1}^2 (x + 2 - x^2)\,dx \\ &= \Bigl[\frac{x^2}{2} + 2x - \frac{x^3}{3}\Bigr]_{-1}^2 \\ &= \frac{10}{3} - \left(-\frac{7}{6}\right) = \frac{9}{2} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>次の問いに答えよ。</p>
                    <p className="mt-2">(1) 曲線 <InlineMath math="y = \sqrt{x}" />（<InlineMath math="0 \leq x \leq 4" />）と <InlineMath math="x" /> 軸、直線 <InlineMath math="x = 4" /> で囲まれた図形を、<InlineMath math="x" /> 軸の周りに 1 回転させてできる立体の体積を求めよ。</p>
                    <p className="mt-2">(2) 曲線 <InlineMath math="y = \frac{2}{3}x^{3/2}" />（<InlineMath math="0 \leq x \leq 3" />）の長さを求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) 円板法（Proposition 3.6-2）より</p>
                        <BlockMath math="V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\Bigl[\frac{x^2}{2}\Bigr]_0^4 = 8\pi" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(2) <InlineMath math="y' = x^{1/2}" /> なので <InlineMath math="1 + (y')^2 = 1 + x" /> である。Theorem 3.6-1 より</p>
                        <BlockMath math="\begin{aligned} L &= \int_0^3 \sqrt{1 + x}\,dx = \Bigl[\frac{2}{3}(1 + x)^{3/2}\Bigr]_0^3 \\ &= \frac{2}{3}(8 - 1) = \frac{14}{3} \end{aligned}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p>曲線 <InlineMath math="y = \cosh x" />（<InlineMath math="0 \leq x \leq 1" />）を <InlineMath math="x" /> 軸の周りに回転してできる曲面の面積を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{1 + \sinh^2 x} = \cosh x" /> なので、Definition 3.7-1 より次を得る。</p>
                        <BlockMath math="\begin{aligned} S &= 2\pi \int_0^1 \cosh^2 x\, dx \\ &= \pi \int_0^1 (\cosh 2x + 1)\, dx \\ &= \pi \left( \frac{\sinh 2}{2} + 1 \right) \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p>部分積分を 2 回用いて、次の等式を示せ。</p>
                    <BlockMath math="\int e^x\cos x\,dx = \frac{e^x(\sin x + \cos x)}{2} + C" />
                    <ExerciseSolution>
                        <p><InlineMath math="I = \int e^x\cos x\,dx" /> とおく。<InlineMath math="f'(x) = e^x" />、<InlineMath math="g(x) = \cos x" /> として部分積分（Theorem 3.5-1）を行うと</p>
                        <BlockMath math="I = e^x\cos x + \int e^x\sin x\,dx" />
                        <p className="mt-2">である。右辺の積分に、<InlineMath math="f'(x) = e^x" />、<InlineMath math="g(x) = \sin x" /> としてもう一度部分積分を行うと</p>
                        <BlockMath math="\int e^x\sin x\,dx = e^x\sin x - \int e^x\cos x\,dx = e^x\sin x - I" />
                        <p className="mt-2">である。よって <InlineMath math="I = e^x\cos x + e^x\sin x - I" /> であり、<InlineMath math="2I = e^x(\sin x + \cos x)" /> である。不定積分は積分定数の分だけ任意性があるので、積分定数 <InlineMath math="C" /> を加えて主張の等式を得る（§3.5 備考）。実際、右辺を微分すると <InlineMath math="\frac{1}{2}e^x(\sin x + \cos x) + \frac{1}{2}e^x(\cos x - \sin x) = e^x\cos x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="0" /> 以上の整数 <InlineMath math="n" /> について <InlineMath math="\displaystyle I_n = \\int_0^{\pi/2} \sin^n x\,dx" /> とおく。<InlineMath math="n \geq 2" /> のとき</p>
                    <BlockMath math="I_n = \frac{n - 1}{n}I_{n-2}" />
                    <p className="mt-2">が成り立つことを示せ。さらに、これを用いて <InlineMath math="I_4" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geq 2" /> とする。<InlineMath math="\sin^n x = \sin^{n-1}x \cdot \sin x" /> と見て、<InlineMath math="f'(x) = \sin x" />、<InlineMath math="g(x) = \sin^{n-1}x" /> として部分積分（Proposition 3.5-1）を行う。<InlineMath math="f(x) = -\cos x" />、<InlineMath math="g'(x) = (n - 1)\sin^{n-2}x\cos x" /> なので</p>
                        <BlockMath math="I_n = \Bigl[-\cos x\sin^{n-1}x\Bigr]_0^{\pi/2} + (n - 1)\int_0^{\pi/2} \sin^{n-2}x\cos^2 x\,dx" />
                        <p className="mt-2">である。境界項は、<InlineMath math="x = \pi/2" /> で <InlineMath math="\cos x = 0" />、<InlineMath math="x = 0" /> で <InlineMath math="\sin^{n-1}x = 0" />（<InlineMath math="n \geq 2" />）なので <InlineMath math="0" /> である。<InlineMath math="\cos^2 x = 1 - \sin^2 x" /> と定積分の線形性（Proposition 3.2-1）より</p>
                        <BlockMath math="I_n = (n - 1)(I_{n-2} - I_n)" />
                        <p className="mt-2">であり、<InlineMath math="nI_n = (n - 1)I_{n-2}" /> を得る。</p>
                        <p className="mt-2"><InlineMath math="\displaystyle I_0 = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2}" /> なので</p>
                        <BlockMath math="I_4 = \frac{3}{4}I_2 = \frac{3}{4} \cdot \frac{1}{2}I_0 = \frac{3\pi}{16}" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p><InlineMath math="\displaystyle F(x) = \\int_x^{2x} e^{-t^2}\,dt" /> について、<InlineMath math="F'(x) = 2e^{-4x^2} - e^{-x^2}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle G(x) = \int_0^x e^{-t^2}\,dt" /> とおく。<InlineMath math="e^{-t^2}" /> は連続なので、第 1 基本定理（Theorem 3.3-1）より <InlineMath math="G'(x) = e^{-x^2}" /> である。</p>
                        <p className="mt-2">積分の加法性と向きの規約（Proposition 3.2-3、§3.2 備考）より</p>
                        <BlockMath math="F(x) = \int_x^0 e^{-t^2}\,dt + \int_0^{2x} e^{-t^2}\,dt = G(2x) - G(x)" />
                        <p className="mt-2">である。連鎖律（Theorem 2.3-1）より <InlineMath math="\{G(2x)\}' = G'(2x) \cdot 2 = 2e^{-4x^2}" /> なので</p>
                        <BlockMath math="F'(x) = 2e^{-4x^2} - e^{-x^2}" />
                        <p className="mt-2">である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p>直角をはさむ2辺の長さが <InlineMath math="p, q" /> の直角三角形を、長さ <InlineMath math="p" /> の辺を軸として回転すると円錐ができる。三角形の重心が軸から <InlineMath math="q/3" /> の距離にあることを、回転体の体積を用いて示せ。</p>
                    <ExerciseSolution>
                        <p>軸を <InlineMath math="x" /> 軸にとる。回転体は底面の半径 <InlineMath math="q" />、高さ <InlineMath math="p" /> の円錐なので、体積は <InlineMath math="V = \pi q^2 p / 3" /> である。三角形の面積は <InlineMath math="A = pq/2" /> である。</p>
                        <p>Theorem 3.7-1 (1) より <InlineMath math="V = A \cdot 2\pi \bar{y}" /> が成り立つ。よって次を得る。</p>
                        <BlockMath math="\bar{y} = \frac{V}{2\pi A} = \frac{\pi q^2 p / 3}{\pi p q} = \frac{q}{3}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
