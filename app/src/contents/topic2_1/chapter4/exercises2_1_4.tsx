import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>ベクトル空間 <InlineMath math="V" /> 上の線形汎関数と双対空間 <InlineMath math="V^*" /> の定義を述べよ。また、<InlineMath math="\mathbb{R}[x]_{\leq 2}" /> 上の次の写像が線形汎関数であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\varphi(p) = p(2)" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \psi(p) = \int_0^1 p(x)\,dx" /></p>
                    <p className="mt-2">(3) <InlineMath math="\chi(p) = p(0)^2" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> からスカラー体への線形写像を線形汎関数といい（Definition 4.1-1）、<InlineMath math="V" /> 上の線形汎関数全体を双対空間 <InlineMath math="V^*" /> という（Definition 4.1-2）。</p>
                        <p className="mt-4">(1) <InlineMath math="(p + q)(2) = p(2) + q(2)" />、<InlineMath math="(cp)(2) = cp(2)" /> なので線形汎関数である（Example 4.1-2）。</p>
                        <p className="mt-4">(2) 積分の線形性より線形汎関数である（Example 4.1-3）。</p>
                        <p className="mt-4">(3) <InlineMath math="\chi(2 \cdot 1) = 4" />、<InlineMath math="2\chi(1) = 2" /> で一致しないので、線形汎関数ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="n" /> 次元ベクトル空間 <InlineMath math="V" /> の基底 <InlineMath math="\{\boldsymbol{e}_1, \ldots, \boldsymbol{e}_n\}" /> に対する双対基底の定義を述べよ。また、<InlineMath math="\mathbb{R}^3" /> の標準基底の双対基底 <InlineMath math="\boldsymbol{e}_i^*" /> が <InlineMath math="(x_1, x_2, x_3)" /> に何を対応させるかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{e}_i^*(\boldsymbol{e}_j) = \delta_{ij}" /> で定まる線形汎関数 <InlineMath math="\boldsymbol{e}_1^*, \ldots, \boldsymbol{e}_n^*" /> を双対基底という（Definition 4.2-1）。これは <InlineMath math="V^*" /> の基底であり、<InlineMath math="\dim V^* = n" /> である（Theorem 4.2-1）。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{e}_i^*(x_1\boldsymbol{e}_1 + x_2\boldsymbol{e}_2 + x_3\boldsymbol{e}_3) = x_i" /> なので、<InlineMath math="\boldsymbol{e}_i^*" /> は第 <InlineMath math="i" /> 成分を取り出す汎関数である（Example 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>線形写像 <InlineMath math="f: V \to W" /> の双対写像 <InlineMath math="f^*: W^* \to V^*" /> の定義を述べよ。また、<InlineMath math="f(x, y) = (x + y, y)" />、<InlineMath math="g(u, v) = 2u - v" /> のとき、<InlineMath math="f^*(g)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g \in W^*" /> に対し、<InlineMath math="f^*(g) = g \circ f" />、すなわち <InlineMath math="(f^*(g))(\boldsymbol{x}) = g(f(\boldsymbol{x}))" /> で定まる写像 <InlineMath math="f^*" /> を双対写像という（Definition 4.3-1）。</p>
                        <p className="mt-2"><InlineMath math="(f^*(g))(x, y) = g(x + y, y) = 2(x + y) - y = 2x + y" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="\boldsymbol{v}_1 = (1, 1)" />、<InlineMath math="\boldsymbol{v}_2 = (1, 2)" /> に対する双対基底 <InlineMath math="\boldsymbol{v}_1^*" />、<InlineMath math="\boldsymbol{v}_2^*" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{v}_1^*(x, y) = ax + by" /> とおく。条件 <InlineMath math="\boldsymbol{v}_1^*(\boldsymbol{v}_1) = 1" />、<InlineMath math="\boldsymbol{v}_1^*(\boldsymbol{v}_2) = 0" /> より <InlineMath math="a + b = 1" />、<InlineMath math="a + 2b = 0" /> なので、<InlineMath math="b = -1" />、<InlineMath math="a = 2" /> である。同様に <InlineMath math="\boldsymbol{v}_2^*(x, y) = cx + dy" /> について <InlineMath math="c + d = 0" />、<InlineMath math="c + 2d = 1" /> なので、<InlineMath math="d = 1" />、<InlineMath math="c = -1" /> である。よって</p>
                        <BlockMath math="\boldsymbol{v}_1^*(x, y) = 2x - y, \qquad \boldsymbol{v}_2^*(x, y) = -x + y" />
                        <p className="mt-2">である（Definition 4.2-1、Example 4.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="V = \mathbb{R}[x]_{\leq 1}" /> 上の線形汎関数 <InlineMath math="\varphi_0(p) = p(0)" />、<InlineMath math="\varphi_1(p) = p(1)" /> を考える。<InlineMath math="\{\varphi_0, \varphi_1\}" /> がちょうど双対基底となるような <InlineMath math="V" /> の基底 <InlineMath math="\{p_0, p_1\}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>求める条件は <InlineMath math="\varphi_i(p_j) = \delta_{ij}" />、すなわち</p>
                        <BlockMath math="\begin{aligned} p_0(0) &= 1, \quad p_0(1) = 0, \quad p_1(0) = 0, \\ p_1(1) &= 1 \end{aligned}" />
                        <p className="mt-2">である（Definition 4.2-1）。1 次以下の多項式でこれをみたすのは <InlineMath math="p_0(x) = 1 - x" />、<InlineMath math="p_1(x) = x" /> である。これらは比例しないので線形独立であり、<InlineMath math="\dim V = 2" /> なので基底である。Theorem 4.2-1 より、その双対基底は <InlineMath math="\{\varphi_0, \varphi_1\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="f(\boldsymbol{x}) = A\boldsymbol{x}" />、<InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \\ 1 & 0 \end{pmatrix}" /> で定まる <InlineMath math="f: \mathbb{R}^2 \to \mathbb{R}^3" /> について、<InlineMath math="\mathbb{R}^3" /> と <InlineMath math="\mathbb{R}^2" /> の標準基底の双対基底に関する <InlineMath math="f^*" /> の表現行列を求め、それが <InlineMath math="A^T" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}^3" /> の双対基底を <InlineMath math="\boldsymbol{e}_1^*, \boldsymbol{e}_2^*, \boldsymbol{e}_3^*" />、<InlineMath math="\mathbb{R}^2" /> の双対基底を <InlineMath math="\boldsymbol{\varepsilon}_1^*, \boldsymbol{\varepsilon}_2^*" /> とする。<InlineMath math="f(x, y) = (x + 2y,\ y,\ x)" /> なので（Definition 4.3-1）</p>
                        <BlockMath math="\begin{aligned} f^*(\boldsymbol{e}_1^*) &= \boldsymbol{\varepsilon}_1^* + 2\boldsymbol{\varepsilon}_2^*, \quad f^*(\boldsymbol{e}_2^*) = \boldsymbol{\varepsilon}_2^*, \\ f^*(\boldsymbol{e}_3^*) &= \boldsymbol{\varepsilon}_1^* \end{aligned}" />
                        <p className="mt-2">である。係数を列に並べると</p>
                        <BlockMath math="\begin{pmatrix} 1 & 0 & 1 \\ 2 & 1 & 0 \end{pmatrix} = A^T" />
                        <p className="mt-2">であり、Proposition 4.3-2 と一致する（§4.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="V = \mathbb{R}^2" /> とし、<InlineMath math="\boldsymbol{x} = (1, 2)" /> に対応する <InlineMath math="V^{**}" /> の元を <InlineMath math="\Phi_{\boldsymbol{x}}" /> とする。<InlineMath math="\boldsymbol{e}_1^*" />、<InlineMath math="\boldsymbol{e}_2^*" /> を標準基底の双対基底とするとき、<InlineMath math="\Phi_{\boldsymbol{x}}(3\boldsymbol{e}_1^* - \boldsymbol{e}_2^*)" /> を求めよ。また、<InlineMath math="\Phi_{\boldsymbol{x}} = \Phi_{\boldsymbol{e}_1} + 2\Phi_{\boldsymbol{e}_2}" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>自然な埋め込みは <InlineMath math="\Phi_{\boldsymbol{x}}(f) = f(\boldsymbol{x})" /> で定まる（Definition 4.4-2）。よって</p>
                        <BlockMath math="\Phi_{\boldsymbol{x}}(3\boldsymbol{e}_1^* - \boldsymbol{e}_2^*) = 3 \cdot 1 - 2 = 1" />
                        <p className="mt-2">である。</p>
                        <p className="mt-2">任意の <InlineMath math="f \in V^*" /> について <InlineMath math="f(\boldsymbol{x}) = f(\boldsymbol{e}_1) + 2f(\boldsymbol{e}_2)" /> なので、<InlineMath math="\Phi_{\boldsymbol{x}}(f) = \Phi_{\boldsymbol{e}_1}(f) + 2\Phi_{\boldsymbol{e}_2}(f)" /> である。これは <InlineMath math="\boldsymbol{x} \mapsto \Phi_{\boldsymbol{x}}" /> の線形性（Proposition 4.4-1）の具体例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="V" /> を有限次元ベクトル空間とし、<InlineMath math="\boldsymbol{x} \in V" />、<InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> とする。<InlineMath math="\varphi(\boldsymbol{x}) \neq 0" /> をみたす <InlineMath math="\varphi \in V^*" /> が存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> なので、<InlineMath math="\{\boldsymbol{x}\}" /> は線形独立である。Theorem 2.4-1 より、これを拡張して <InlineMath math="V" /> の基底 <InlineMath math="\{\boldsymbol{e}_1 = \boldsymbol{x}, \boldsymbol{e}_2, \ldots, \boldsymbol{e}_n\}" /> がとれる。その双対基底の <InlineMath math="\boldsymbol{e}_1^*" /> をとると（Definition 4.2-1）</p>
                        <BlockMath math="\boldsymbol{e}_1^*(\boldsymbol{x}) = \boldsymbol{e}_1^*(\boldsymbol{e}_1) = 1 \neq 0" />
                        <p className="mt-2">である。よって <InlineMath math="\varphi = \boldsymbol{e}_1^*" /> とすればよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p><InlineMath math="V" /> を <InlineMath math="n" /> 次元ベクトル空間、<InlineMath math="W" /> を <InlineMath math="k" /> 次元の部分空間とする。<InlineMath math="W^0 = \{\varphi \in V^* \mid \text{for all } \boldsymbol{w} \in W,\ \varphi(\boldsymbol{w}) = 0\}" /> とおくと、<InlineMath math="W^0" /> は <InlineMath math="V^*" /> の部分空間であり、<InlineMath math="\dim W^0 = n - k" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>部分空間であること：零汎関数は <InlineMath math="W^0" /> に属する。<InlineMath math="\varphi, \psi \in W^0" /> ならば、<InlineMath math="\boldsymbol{w} \in W" /> について <InlineMath math="(\varphi + \psi)(\boldsymbol{w}) = 0" />、<InlineMath math="(c\varphi)(\boldsymbol{w}) = 0" /> である（Theorem 1.3-1）。</p>
                        <p className="mt-2">次元：<InlineMath math="W" /> の基底 <InlineMath math="\boldsymbol{e}_1, \ldots, \boldsymbol{e}_k" /> を <InlineMath math="V" /> の基底 <InlineMath math="\boldsymbol{e}_1, \ldots, \boldsymbol{e}_n" /> に拡張し（Theorem 2.4-1）、双対基底を <InlineMath math="\boldsymbol{e}_1^*, \ldots, \boldsymbol{e}_n^*" /> とする（Theorem 4.2-1）。<InlineMath math="W^0 = \mathrm{Span}\{\boldsymbol{e}_{k+1}^*, \ldots, \boldsymbol{e}_n^*\}" /> を示す。</p>
                        <p className="mt-2"><InlineMath math="j > k" /> のとき、<InlineMath math="\boldsymbol{e}_j^*" /> は <InlineMath math="\boldsymbol{e}_1, \ldots, \boldsymbol{e}_k" /> で <InlineMath math="0" /> なので、その線形結合である <InlineMath math="W" /> の元でも <InlineMath math="0" /> である。よって <InlineMath math="\boldsymbol{e}_j^* \in W^0" /> である。</p>
                        <p className="mt-2">逆に <InlineMath math="\varphi \in W^0" /> とする。<InlineMath math="\displaystyle \psi = \sum_{i=1}^n \varphi(\boldsymbol{e}_i)\boldsymbol{e}_i^*" /> は各 <InlineMath math="\boldsymbol{e}_j" /> で <InlineMath math="\varphi(\boldsymbol{e}_j)" /> をとるので、線形写像は基底での値で決まることから <InlineMath math="\varphi = \psi" /> である（Example 3.1-6）。<InlineMath math="i \leq k" /> では <InlineMath math="\varphi(\boldsymbol{e}_i) = 0" /> なので、<InlineMath math="\displaystyle \varphi = \sum_{i=k+1}^n \varphi(\boldsymbol{e}_i)\boldsymbol{e}_i^*" /> である。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{e}_{k+1}^*, \ldots, \boldsymbol{e}_n^*" /> は基底の一部なので線形独立である。よって <InlineMath math="\dim W^0 = n - k" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="f: V \to W" /> を線形写像とする。<InlineMath math="f" /> が全射ならば、双対写像 <InlineMath math="f^*: W^* \to V^*" /> は単射であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f^*" /> は線形写像なので（Proposition 4.3-1）、<InlineMath math="\mathrm{Ker}\,f^* = \{0\}" /> を示せばよい（Proposition 3.2-4）。</p>
                        <p className="mt-2"><InlineMath math="g \in W^*" /> が <InlineMath math="f^*(g) = 0" /> をみたすとする。Definition 4.3-1 より、すべての <InlineMath math="\boldsymbol{x} \in V" /> について <InlineMath math="g(f(\boldsymbol{x})) = 0" /> である。<InlineMath math="f" /> は全射なので、任意の <InlineMath math="\boldsymbol{w} \in W" /> は <InlineMath math="\boldsymbol{w} = f(\boldsymbol{x})" /> と書ける。よって <InlineMath math="g(\boldsymbol{w}) = 0" /> であり、<InlineMath math="g" /> は零汎関数である。したがって <InlineMath math="f^*" /> は単射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
