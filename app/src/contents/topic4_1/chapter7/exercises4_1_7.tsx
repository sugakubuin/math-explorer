import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_1_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>ヒルベルト空間の閉凸集合に関する射影定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>空でない閉凸集合 <InlineMath math="C" /> と任意の点 <InlineMath math="x" /> に対し、<InlineMath math="\|x - y_0\| = d(x,C)" /> を満たす <InlineMath math="y_0 \in C" /> がただ1つ存在する（Theorem 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>ベッセルの不等式とパーセバルの等式を述べ、両者の違いを説明せよ。</p>
                    <ExerciseSolution>
                        <p>正規直交系 <InlineMath math="(e_k)" /> に対し <InlineMath math="\displaystyle \sum|\langle x,e_k\rangle|^2 \le \|x\|^2" /> が常に成り立つ（ベッセル）。系が完全であるときに限り、すべての <InlineMath math="x" /> で等号 <InlineMath math="\displaystyle \sum|\langle x,e_k\rangle|^2 = \|x\|^2" /> が成り立つ（パーセバル）（Theorem 7.3-1、Theorem 7.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>リースの表現定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>ヒルベルト空間の任意の有界線形汎関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="\varphi(x) = \langle x,y\rangle" /> となる <InlineMath math="y" /> がただ1つ存在し、<InlineMath math="\|\varphi\| = \|y\|" /> である（Theorem 7.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="L^2(0,1)" /> で、<InlineMath math="f(t) = t^2" /> の定数関数の空間への射影と、<InlineMath math="f" /> からその空間までの距離を求めよ。</p>
                    <ExerciseSolution>
                        <p>射影は平均値 <InlineMath math="\displaystyle \int_0^1 t^2 = 1/3" /> である。距離の2乗は <InlineMath math="\displaystyle \int_0^1 (t^2 - 1/3)^2 = 1/5 - 2/9 + 1/9 = 4/45" /> なので、距離は <InlineMath math="2/(3\sqrt{5})" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="\ell^2" /> の閉部分空間 <InlineMath math="M = \{x \mid x_1 + x_2 = 0\}" /> への射影を、<InlineMath math="x = (x_1, x_2, \ldots)" /> に対して求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M^\perp" /> は単位ベクトル <InlineMath math="u = (e_1 + e_2)/\sqrt{2}" /> の張る直線である。<InlineMath math="P_M x = x - \langle x,u\rangle u" /> より、第1成分は <InlineMath math="(x_1 - x_2)/2" />、第2成分は <InlineMath math="(x_2 - x_1)/2" />、第3成分以降は <InlineMath math="x_k" /> のままである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="\ell^2" /> 上の汎関数 <InlineMath math="\displaystyle \varphi(x) = \sum_{n=1}^\infty x_n / 2^n" /> を表すベクトルと <InlineMath math="\|\varphi\|" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y = (2^{-n})_n \in \ell^2" /> が表すベクトルである。<InlineMath math="\displaystyle \|y\|^2 = \sum 4^{-n} = 1/3" /> より <InlineMath math="\|\varphi\| = 1/\sqrt{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="f(t) = 1_{(0,\pi)}(t) - 1_{(\pi,2\pi)}(t)" /> のフーリエ係数を使い、<InlineMath math="\displaystyle \sum_{m=0}^\infty 1/(2m+1)^2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \ne 0" /> に対し <InlineMath math="\displaystyle \int_0^{2\pi} f e^{-int} = 2(1 - (-1)^n)/(in)" /> なので、<InlineMath math="n" /> が奇数のとき絶対値は <InlineMath math="4/|n|" />、偶数のとき <InlineMath math="0" /> である。<InlineMath math="n=0" /> は <InlineMath math="0" />。パーセバルの等式は <InlineMath math="\displaystyle 2\pi = \sum_{n \,\text{odd}} 16/(2\pi n^2) = (16/\pi)\sum_{m\ge0}1/(2m+1)^2" /> となる。よって和は <InlineMath math="\pi^2/8" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="M, N" /> をヒルベルト空間の直交する閉部分空間（<InlineMath math="M \perp N" />）とする。<InlineMath math="M + N" /> は閉部分空間であり、<InlineMath math="P_{M+N} = P_M + P_N" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z_k = m_k + n_k \to z" />（<InlineMath math="m_k \in M" />、<InlineMath math="n_k \in N" />）とする。直交性より <InlineMath math="\|z_k - z_l\|^2 = \|m_k - m_l\|^2 + \|n_k - n_l\|^2" /> なので、<InlineMath math="(m_k)" /> と <InlineMath math="(n_k)" /> はともにコーシー列である。極限は <InlineMath math="m \in M" />、<InlineMath math="n \in N" /> であり、<InlineMath math="z = m + n \in M + N" /> となる。次に、任意の <InlineMath math="x" /> に対し <InlineMath math="y = P_M x + P_N x \in M+N" /> とする。<InlineMath math="m \in M" /> に対し <InlineMath math="\langle x - y, m\rangle = \langle x - P_M x, m\rangle - \langle P_N x, m\rangle = 0" /> である。<InlineMath math="N" /> についても同様なので <InlineMath math="x - y \in (M+N)^\perp" /> であり、分解の一意性から <InlineMath math="y = P_{M+N}x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="(e_k)" /> をヒルベルト空間 <InlineMath math="H" /> の完全正規直交系、<InlineMath math="(f_k)" /> を正規直交系とし、<InlineMath math="\displaystyle \sum_k \|e_k - f_k\|^2 < 1" /> とする。<InlineMath math="(f_k)" /> も完全であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x" /> がすべての <InlineMath math="f_k" /> に直交し、<InlineMath math="x \ne 0" /> とする。パーセバルの等式より</p>
                        <BlockMath math="\begin{aligned} \|x\|^2 &= \sum_k |\langle x, e_k\rangle|^2 \\ &= \sum_k |\langle x, e_k - f_k\rangle|^2 \\ &\le \|x\|^2\sum_k \|e_k - f_k\|^2 \end{aligned}" />
                        <p>である。右辺は仮定より <InlineMath math="\|x\|^2" /> より真に小さく、矛盾する。よって <InlineMath math="x = 0" /> であり、<InlineMath math="(f_k)" /> は完全である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>ヒルベルト空間 <InlineMath math="H" /> の閉部分空間の減少列 <InlineMath math="M_1 \supset M_2 \supset \cdots" /> の共通部分を <InlineMath math="M" /> とする。すべての <InlineMath math="x" /> で <InlineMath math="P_{M_n}x \to P_M x" /> となることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_n = P_{M_n}x" /> とする。<InlineMath math="n < m" /> で <InlineMath math="M_m \subset M_n" /> なので <InlineMath math="x_m = P_{M_m}x_n" /> であり、<InlineMath math="x_n - x_m \perp x_m" /> から <InlineMath math="\|x_n - x_m\|^2 = \|x_n\|^2 - \|x_m\|^2" /> となる。<InlineMath math="\|x_n\|^2" /> は単調減少で下に有界なので収束し、<InlineMath math="(x_n)" /> はコーシー列である。極限 <InlineMath math="y" /> は各閉部分空間 <InlineMath math="M_n" /> に属するので <InlineMath math="y \in M" /> である。また <InlineMath math="z \in M \subset M_n" /> に対し <InlineMath math="\langle x - x_n, z\rangle = 0" /> なので、極限で <InlineMath math="\langle x - y, z\rangle = 0" /> となる。よって <InlineMath math="y = P_M x" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
