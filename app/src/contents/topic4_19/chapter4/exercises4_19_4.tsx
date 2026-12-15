import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_19_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>単純過程の伊藤積分の定義と、その等長性を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle H = \sum h_i 1_{(t_i, t_{i+1}]}" />（<InlineMath math="h_i" /> は有界で <InlineMath math="\mathcal{F}_{t_i}" /> 可測）に対して <InlineMath math="\displaystyle \int H \, dB = \sum h_i \Delta_i B" /> と定める。このとき次が成り立つ（Definition 4.1-1、Proposition 4.1-1）。</p>
                        <BlockMath math="E\Big[ \Big( \int_0^t H \, dB \Big)^2 \Big] = E\Big[ \int_0^t H_s^2 \, ds \Big]" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>伊藤過程 <InlineMath math="dX_t = a_t \, dt + H_t \, dB_t" /> と <InlineMath math="C^{1,2}" /> 級関数 <InlineMath math="f" /> に対する伊藤の公式を述べよ。</p>
                    <ExerciseSolution>
                        <p>次が成り立つ（Theorem 4.2-1）。</p>
                        <BlockMath math="\begin{aligned} df(t, X_t) &= \Big( \partial_t f + a \, \partial_x f + \frac{H^2}{2} \partial_{xx} f \Big) dt \\ &\quad + H \, \partial_x f \, dB_t \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>確率微分方程式の強解と弱解の違いを述べよ。</p>
                    <ExerciseSolution>
                        <p>強解は、与えられたブラウン運動と初期値の情報系に適合する解である。弱解は、確率空間とブラウン運動も解と一緒に選んでよい（Definition 4.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\displaystyle \int_0^1 s \, dB_s" /> の分布を求めよ。</p>
                    <ExerciseSolution>
                        <p>非確率的な被積分関数の積分は、正規分布に従う。平均は <InlineMath math="0" /> で、等長性より分散は <InlineMath math="\displaystyle \int_0^1 s^2 \, ds = 1/3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="\displaystyle \int_0^t B_s^2 \, dB_s" /> を、伊藤積分を含まない形と時間の積分で表せ。</p>
                    <ExerciseSolution>
                        <p>伊藤の公式より <InlineMath math="d(B^3) = 3 B^2 \, dB + 3 B \, dt" /> である。したがって</p>
                        <BlockMath math="\int_0^t B^2 \, dB = \frac{B_t^3}{3} - \int_0^t B_s \, ds" />
                        <p className="mt-2">となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="dX_t = -X_t \, dt + e^{-t} \, dB_t" />、<InlineMath math="X_0 = 0" /> を解き、<InlineMath math="X_t" /> の分散を求めよ。</p>
                    <ExerciseSolution>
                        <p>積の公式より <InlineMath math="d(e^t X_t) = dB_t" /> である。よって <InlineMath math="X_t = e^{-t} B_t" /> で、分散は <InlineMath math="t e^{-2t}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p>定数 <InlineMath math="\mu" /> について、<InlineMath math="E[B_T \exp(\mu B_T - \mu^2 T / 2)]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>指数の因子を密度とする測度 <InlineMath math="Q" /> のもとで、<InlineMath math="B_T - \mu T" /> は <InlineMath math="N(0, T)" /> に従う（Theorem 4.4-2）。したがって、求める値は <InlineMath math="E_Q[B_T] = \mu T" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="H" /> を有界な発展的可測過程とし、<InlineMath math="\displaystyle M_t = \int_0^t H \, dB" /> とする。<InlineMath math="\displaystyle M_t^2 - \int_0^t H_s^2 \, ds" /> がマルチンゲールであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>伊藤の公式より</p>
                        <BlockMath math="M_t^2 - \int_0^t H_s^2 \, ds = 2 \int_0^t M_s H_s \, dB_s" />
                        <p className="mt-2">である。<InlineMath math="|H| \leq c" /> とすると、等長性より <InlineMath math="E M_s^2 \leq c^2 s" /> だから</p>
                        <BlockMath math="E \int_0^T M_s^2 H_s^2 \, ds \leq c^4 T^2 / 2 < \infty" />
                        <p className="mt-2">となる。被積分過程は <InlineMath math="L_T^2" /> に属するので、右辺はマルチンゲールである（Theorem 4.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>伊藤の公式を使って、すべての自然数 <InlineMath math="k" /> で <InlineMath math="E[B_t^{2k}] = (2k-1)!! \, t^k" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m_k(t) = E[B_t^{2k}]" /> とする。伊藤の公式より</p>
                        <BlockMath math="d(B^{2k}) = 2k B^{2k-1} \, dB + k (2k-1) B^{2k-2} \, dt" />
                        <p className="mt-2">である。正規分布のモーメントはすべて有限で <InlineMath math="t" /> の多項式の程度だから、確率積分の被積分過程は <InlineMath math="L_T^2" /> に属し、平均は <InlineMath math="0" /> である。よって</p>
                        <BlockMath math="m_k(t) = k (2k-1) \int_0^t m_{k-1}(s) \, ds" />
                        <p className="mt-2">となる。<InlineMath math="m_0 = 1" /> から帰納法で示す。<InlineMath math="m_{k-1}(s) = (2k-3)!! \, s^{k-1}" /> ならば、右辺は <InlineMath math="(2k-1)!! \, t^k" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="dX_t = X_t \, dB_t" />、<InlineMath math="X_0 = 1" /> の解が <InlineMath math="\exp(B_t - t/2)" /> に限られることを、解の商に伊藤の公式を使って証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z_t = \exp(-B_t + t/2)" /> とすると、伊藤の公式より <InlineMath math="dZ = -Z \, dB + Z \, dt" /> である。<InlineMath math="X" /> を任意の解とする。積の公式より</p>
                        <BlockMath math="\begin{aligned} d(XZ) &= X \, dZ + Z \, dX - XZ \, dt \\ &= -XZ \, dB + XZ \, dt \\ &\quad + XZ \, dB - XZ \, dt \end{aligned}" />
                        <p className="mt-2">で、右辺は <InlineMath math="0" /> である。よって <InlineMath math="X_t Z_t = 1" /> となり、<InlineMath math="X_t = \exp(B_t - t/2)" /> である。これが実際に解であることは、伊藤の公式で確かめられる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
