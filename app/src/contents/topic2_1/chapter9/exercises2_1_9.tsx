import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>正規直交系と正規直交基底の定義を述べよ。また、<InlineMath math="\boldsymbol{u}_1 = \frac{1}{\sqrt{2}}(1, 1)" />、<InlineMath math="\boldsymbol{u}_2 = \frac{1}{\sqrt{2}}(1, -1)" /> が <InlineMath math="\mathbb{R}^2" />（標準内積）の正規直交基底であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>各ベクトルのノルムが <InlineMath math="1" /> で、互いに直交するベクトルの組を正規直交系という。正規直交系であり、かつ基底であるものを正規直交基底という（Definition 9.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\|\boldsymbol{u}_1\|^2 = \frac{1}{2}(1 + 1) = 1" />、<InlineMath math="\|\boldsymbol{u}_2\|^2 = 1" />、<InlineMath math="\langle \boldsymbol{u}_1, \boldsymbol{u}_2 \rangle = \frac{1}{2}(1 - 1) = 0" /> なので正規直交系である。正規直交系は線形独立であり（Proposition 9.1-1）、<InlineMath math="\dim \mathbb{R}^2 = 2" /> なので基底でもある（Proposition 2.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>正規直交基底 <InlineMath math="\{\boldsymbol{u}_1, \ldots, \boldsymbol{u}_n\}" /> に関するフーリエ係数による座標表示とパーセヴァルの等式を述べよ。また、問題 9.1 の基底で <InlineMath math="\boldsymbol{v} = (3, 1)" /> について両方を確かめよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\boldsymbol{v}" /> は <InlineMath math="\displaystyle \boldsymbol{v} = \sum_{i=1}^n \langle \boldsymbol{v}, \boldsymbol{u}_i \rangle\boldsymbol{u}_i" /> と表され（Proposition 9.1-2）、<InlineMath math="\displaystyle \|\boldsymbol{v}\|^2 = \sum_{i=1}^n |\langle \boldsymbol{v}, \boldsymbol{u}_i \rangle|^2" /> が成り立つ（Proposition 9.1-3）。</p>
                        <p className="mt-2"><InlineMath math="\langle \boldsymbol{v}, \boldsymbol{u}_1 \rangle = \frac{4}{\sqrt{2}} = 2\sqrt{2}" />、<InlineMath math="\langle \boldsymbol{v}, \boldsymbol{u}_2 \rangle = \frac{2}{\sqrt{2}} = \sqrt{2}" /> である。<InlineMath math="2\sqrt{2}\boldsymbol{u}_1 + \sqrt{2}\boldsymbol{u}_2 = (2, 2) + (1, -1) = (3, 1)" /> であり、<InlineMath math="8 + 2 = 10 = \|\boldsymbol{v}\|^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>グラム＝シュミットの直交化の手順を、線形独立なベクトル <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \ldots" /> について式で述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{u}_1 = \frac{\boldsymbol{v}_1}{\|\boldsymbol{v}_1\|}" /> とし、<InlineMath math="k \geq 2" /> について順に</p>
                        <BlockMath math="\begin{aligned} \boldsymbol{w}_k &= \boldsymbol{v}_k - \sum_{i=1}^{k-1} \langle \boldsymbol{v}_k, \boldsymbol{u}_i \rangle\boldsymbol{u}_i, \\ \boldsymbol{u}_k &= \frac{\boldsymbol{w}_k}{\|\boldsymbol{w}_k\|} \end{aligned}" />
                        <p className="mt-2">とおく。<InlineMath math="\boldsymbol{w}_k" /> は、<InlineMath math="\boldsymbol{v}_k" /> からそれまでの <InlineMath math="\boldsymbol{u}_i" /> 方向の成分を引いたものである。得られる <InlineMath math="\boldsymbol{u}_1, \boldsymbol{u}_2, \ldots" /> は正規直交系で、各 <InlineMath math="k" /> について <InlineMath math="\boldsymbol{v}_1, \ldots, \boldsymbol{v}_k" /> と同じ部分空間を張る（Theorem 9.2-1、§9.2 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="\mathbb{R}^3" />（標準内積）の基底 <InlineMath math="\boldsymbol{v}_1 = (1, 1, 0)" />、<InlineMath math="\boldsymbol{v}_2 = (1, 0, 1)" />、<InlineMath math="\boldsymbol{v}_3 = (0, 1, 1)" /> をグラム＝シュミットの方法で正規直交化せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)" /> である。</p>
                        <p className="mt-2"><InlineMath math="\langle \boldsymbol{v}_2, \boldsymbol{u}_1 \rangle = \frac{1}{\sqrt{2}}" /> なので、<InlineMath math="\boldsymbol{w}_2 = (1, 0, 1) - \frac{1}{2}(1, 1, 0) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)" /> であり、<InlineMath math="\|\boldsymbol{w}_2\|^2 = \frac{3}{2}" /> より <InlineMath math="\boldsymbol{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)" /> である。</p>
                        <p className="mt-2"><InlineMath math="\langle \boldsymbol{v}_3, \boldsymbol{u}_1 \rangle = \frac{1}{\sqrt{2}}" />、<InlineMath math="\langle \boldsymbol{v}_3, \boldsymbol{u}_2 \rangle = \frac{1}{\sqrt{6}}" /> なので</p>
                        <BlockMath math="\begin{aligned} \boldsymbol{w}_3 &= (0, 1, 1) - \frac{1}{2}(1, 1, 0) - \frac{1}{6}(1, -1, 2) \\ &= \left(-\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\right) \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="\boldsymbol{u}_3 = \frac{1}{\sqrt{3}}(-1, 1, 1)" /> である（Theorem 9.2-1、Example 9.3-1）。<InlineMath math="\langle \boldsymbol{u}_3, \boldsymbol{u}_1 \rangle = 0" />、<InlineMath math="\langle \boldsymbol{u}_3, \boldsymbol{u}_2 \rangle = 0" /> も確かめられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="\mathbb{R}[x]_{\leq 2}" /> に内積 <InlineMath math="\displaystyle \langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx" /> を入れる。基底 <InlineMath math="1, x, x^2" /> にグラム＝シュミットの方法を適用し、直交基底（正規化はしない）を求めよ。</p>
                    <ExerciseSolution>
                        <p>正規化しない形で、<InlineMath math="\displaystyle p_k = v_k - \sum_{i<k} \frac{\langle v_k, p_i \rangle}{\langle p_i, p_i \rangle}p_i" /> と順に定める（Theorem 9.2-1）。</p>
                        <p className="mt-2"><InlineMath math="p_0 = 1" /> である。<InlineMath math="\langle x, 1 \rangle = 0" /> なので <InlineMath math="p_1 = x" /> である。<InlineMath math="\langle x^2, 1 \rangle = \frac{2}{3}" />、<InlineMath math="\langle 1, 1 \rangle = 2" />、<InlineMath math="\langle x^2, x \rangle = 0" /> なので</p>
                        <BlockMath math="p_2 = x^2 - \frac{2/3}{2} \cdot 1 = x^2 - \frac{1}{3}" />
                        <p className="mt-2">である（Example 9.3-2）。よって直交基底は <InlineMath math="\left\{1,\ x,\ x^2 - \frac{1}{3}\right\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}" /> の QR 分解 <InlineMath math="A = QR" /> を求めよ。ここで <InlineMath math="Q" /> は正規直交な列をもつ <InlineMath math="3 \times 2" /> 行列、<InlineMath math="R" /> は対角成分が正の上三角行列とする。</p>
                    <ExerciseSolution>
                        <p>列 <InlineMath math="\boldsymbol{a}_1 = (1, 1, 0)^T" />、<InlineMath math="\boldsymbol{a}_2 = (1, 0, 1)^T" /> をグラム＝シュミットで正規直交化する。問題 9.4 と同じ計算で <InlineMath math="\boldsymbol{q}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)^T" />、<InlineMath math="\boldsymbol{q}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)^T" /> である。</p>
                        <p className="mt-2"><InlineMath math="R" /> の成分は <InlineMath math="r_{11} = \|\boldsymbol{a}_1\| = \sqrt{2}" />、<InlineMath math="r_{12} = \langle \boldsymbol{a}_2, \boldsymbol{q}_1 \rangle = \frac{1}{\sqrt{2}}" />、<InlineMath math="r_{22} = \|\boldsymbol{w}_2\| = \sqrt{\frac{3}{2}}" /> である（Theorem 9.4-1、Example 9.4-1）。よって</p>
                        <BlockMath math="Q = \begin{pmatrix} 1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{2} & -1/\sqrt{6} \\ 0 & 2/\sqrt{6} \end{pmatrix}, \qquad R = \begin{pmatrix} \sqrt{2} & 1/\sqrt{2} \\ 0 & \sqrt{3/2} \end{pmatrix}" />
                        <p className="mt-2">である。第 2 列を確かめると、<InlineMath math="\frac{1}{\sqrt{2}}\boldsymbol{q}_1 + \sqrt{\frac{3}{2}}\boldsymbol{q}_2 = \left(\frac{1}{2}, \frac{1}{2}, 0\right)^T + \left(\frac{1}{2}, -\frac{1}{2}, 1\right)^T = \boldsymbol{a}_2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p>3 点 <InlineMath math="(0, 1)" />、<InlineMath math="(1, 2)" />、<InlineMath math="(2, 4)" /> に最小二乗法で直線 <InlineMath math="y = a + bx" /> を当てはめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}" />、<InlineMath math="\boldsymbol{b} = (1, 2, 4)^T" /> として、<InlineMath math="A\boldsymbol{x} \approx \boldsymbol{b}" /> の最小二乗解 <InlineMath math="\boldsymbol{x} = (a, b)^T" /> を求める。Proposition 9.4-2 の正規方程式 <InlineMath math="A^TA\boldsymbol{x} = A^T\boldsymbol{b}" /> は</p>
                        <BlockMath math="\begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} 7 \\ 10 \end{pmatrix}" />
                        <p className="mt-2">である。2 式の差から <InlineMath math="2b = 3" /> なので <InlineMath math="b = \frac{3}{2}" />、<InlineMath math="a = \frac{7}{3} - \frac{3}{2} = \frac{5}{6}" /> である。よって直線は <InlineMath math="y = \frac{5}{6} + \frac{3}{2}x" /> である（Example 9.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p>実内積空間 <InlineMath math="V" /> の正規直交系 <InlineMath math="\boldsymbol{u}_1, \ldots, \boldsymbol{u}_k" />（基底とは限らない）と任意の <InlineMath math="\boldsymbol{v} \in V" /> について、ベッセルの不等式</p>
                    <BlockMath math="\sum_{i=1}^k \langle \boldsymbol{v}, \boldsymbol{u}_i \rangle^2 \leq \|\boldsymbol{v}\|^2" />
                    <p className="mt-2">が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c_i = \langle \boldsymbol{v}, \boldsymbol{u}_i \rangle" />、<InlineMath math="\displaystyle \boldsymbol{p} = \sum_{i=1}^k c_i\boldsymbol{u}_i" />、<InlineMath math="\boldsymbol{w} = \boldsymbol{v} - \boldsymbol{p}" /> とおく。各 <InlineMath math="j" /> について、正規直交性（Definition 9.1-1）より</p>
                        <BlockMath math="\langle \boldsymbol{w}, \boldsymbol{u}_j \rangle = c_j - \sum_{i=1}^k c_i\langle \boldsymbol{u}_i, \boldsymbol{u}_j \rangle = c_j - c_j = 0" />
                        <p className="mt-2">なので、<InlineMath math="\boldsymbol{w}" /> は <InlineMath math="\boldsymbol{p}" /> と直交する。ピタゴラスの定理（Proposition 8.4-1）より</p>
                        <BlockMath math="\|\boldsymbol{v}\|^2 = \|\boldsymbol{p}\|^2 + \|\boldsymbol{w}\|^2 \geq \|\boldsymbol{p}\|^2" />
                        <p className="mt-2">である。<InlineMath math="\displaystyle \|\boldsymbol{p}\|^2 = \sum_{i,j} c_ic_j\langle \boldsymbol{u}_i, \boldsymbol{u}_j \rangle = \sum_{i=1}^k c_i^2" /> なので、主張を得る。<InlineMath math="k = \dim V" /> で基底になる場合が、パーセヴァルの等式（Proposition 9.1-3）である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p><InlineMath math="A" /> を正則な <InlineMath math="n" /> 次実正方行列とし、<InlineMath math="A = QR" /> をその QR 分解とする（<InlineMath math="Q^TQ = I" />、<InlineMath math="R" /> は対角成分 <InlineMath math="r_{11}, \ldots, r_{nn}" /> が正の上三角行列）。このとき <InlineMath math="|\det A| = r_{11}r_{22}\cdots r_{nn}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Q^TQ = I" /> の両辺の行列式をとると、<InlineMath math="\det(Q^T) = \det Q" /> より <InlineMath math="(\det Q)^2 = 1" /> であり、<InlineMath math="\det Q = \pm 1" /> である。</p>
                        <p className="mt-2">上三角行列の行列式は対角成分の積なので、<InlineMath math="\det R = r_{11}\cdots r_{nn} > 0" /> である。行列式の乗法性より</p>
                        <BlockMath math="|\det A| = |\det Q||\det R| = r_{11}r_{22}\cdots r_{nn}" />
                        <p className="mt-2">である（Theorem 9.4-1）。</p>
                        <p className="mt-2"><InlineMath math="r_{kk} = \|\boldsymbol{w}_k\|" /> は、<InlineMath math="k" /> 番目の列からそれまでの列の方向の成分を除いた長さなので、この等式は「平行体の体積は底面積と高さの積」という事実の <InlineMath math="n" /> 次元版になっている。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="\{\boldsymbol{u}_1, \ldots, \boldsymbol{u}_n\}" /> を実内積空間 <InlineMath math="V" /> の正規直交基底とし、線形変換 <InlineMath math="T: V \to V" /> のこの基底に関する表現行列を <InlineMath math="A = (a_{ij})" /> とする。このとき <InlineMath math="a_{ij} = \langle T\boldsymbol{u}_j, \boldsymbol{u}_i \rangle" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>表現行列の定義（Definition 3.4-1）より、<InlineMath math="\displaystyle T\boldsymbol{u}_j = \sum_{k=1}^n a_{kj}\boldsymbol{u}_k" /> である。一方、フーリエ係数による座標表示（Proposition 9.1-2）より</p>
                        <BlockMath math="T\boldsymbol{u}_j = \sum_{i=1}^n \langle T\boldsymbol{u}_j, \boldsymbol{u}_i \rangle\boldsymbol{u}_i" />
                        <p className="mt-2">である。基底による表示は一意なので（Proposition 2.3-1）、係数を比較して <InlineMath math="a_{ij} = \langle T\boldsymbol{u}_j, \boldsymbol{u}_i \rangle" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
