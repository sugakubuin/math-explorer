import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="10" number={1}>
                    <p>内積空間上の線形変換 <InlineMath math="T" /> の随伴作用素 <InlineMath math="T^*" /> の定義を述べよ。また、<InlineMath math="\mathbb{C}^2" /> の標準内積について、<InlineMath math="A = \begin{pmatrix} 1 & i \\ 2 & 3 - i \end{pmatrix}" /> の随伴 <InlineMath math="A^*" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="\boldsymbol{x}, \boldsymbol{y}" /> について <InlineMath math="\langle T\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, T^*\boldsymbol{y} \rangle" /> をみたす線形変換 <InlineMath math="T^*" /> を随伴作用素という（Definition 10.1-1）。有限次元では一意に存在する（Theorem 10.1-1）。</p>
                        <p className="mt-2">正規直交基底に関する表現行列では、随伴は共役転置 <InlineMath math="A^* = \overline{A}^T" /> で与えられる（Proposition 10.1-1）。</p>
                        <BlockMath math="A^* = \begin{pmatrix} 1 & 2 \\ -i & 3 + i \end{pmatrix}" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={2}>
                    <p>自己随伴作用素、歪自己随伴作用素、ユニタリ作用素の定義を述べよ。また、次の行列がそれぞれどれに当たるかを答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\begin{pmatrix} 2 & 1 - i \\ 1 + i & 3 \end{pmatrix}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}" /></p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^* = T" /> のとき自己随伴、<InlineMath math="T^* = -T" /> のとき歪自己随伴、<InlineMath math="T^*T = TT^* = I" /> のときユニタリという（Definition 10.2-1）。</p>
                        <p className="mt-4">(1) 共役転置は <InlineMath math="\begin{pmatrix} 2 & \overline{1 + i} \\ \overline{1 - i} & 3 \end{pmatrix} = \begin{pmatrix} 2 & 1 - i \\ 1 + i & 3 \end{pmatrix}" /> で元の行列に等しいので、自己随伴である。</p>
                        <p className="mt-4">(2) 実行列なので随伴は転置 <InlineMath math="\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> であり、元の行列の <InlineMath math="-1" /> 倍に等しいので歪自己随伴である。さらに <InlineMath math="\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = I" /> なのでユニタリでもある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={3}>
                    <p>正規作用素の定義を述べよ。また、<InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> が正規でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="TT^* = T^*T" /> が成り立つとき、<InlineMath math="T" /> を正規作用素という（Definition 10.3-1）。自己随伴、歪自己随伴、ユニタリ作用素はすべて正規である（Proposition 10.3-1）。</p>
                        <p className="mt-2"><InlineMath math="A" /> は実行列なので <InlineMath math="A^* = A^T" /> であり</p>
                        <BlockMath math="AA^T = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad A^TA = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}" />
                        <p className="mt-2">である。両者は異なるので、<InlineMath math="A" /> は正規でない（Example 10.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="10" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}" />、<InlineMath math="\boldsymbol{x} = (1, 1)^T" />、<InlineMath math="\boldsymbol{y} = (2, -1)^T" /> について、<InlineMath math="\mathbb{R}^2" /> の標準内積で <InlineMath math="\langle A\boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{x}, A^T\boldsymbol{y} \rangle" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A\boldsymbol{x} = (3, 3)^T" /> なので、<InlineMath math="\langle A\boldsymbol{x}, \boldsymbol{y} \rangle = 6 - 3 = 3" /> である。<InlineMath math="A^T = \begin{pmatrix} 1 & 0 \\ 2 & 3 \end{pmatrix}" /> より <InlineMath math="A^T\boldsymbol{y} = (2, 1)^T" /> であり、<InlineMath math="\langle \boldsymbol{x}, A^T\boldsymbol{y} \rangle = 2 + 1 = 3" /> である。両者は一致し、実行列の随伴が転置であること（Proposition 10.1-1、Example 10.1-1）と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={5}>
                    <p><InlineMath math="U = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & i \\ i & 1 \end{pmatrix}" /> がユニタリ行列であることを、<InlineMath math="U^*U = I" /> の計算と、列ベクトルの正規直交性の両方で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U^* = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & -i \\ -i & 1 \end{pmatrix}" /> なので</p>
                        <BlockMath math="U^*U = \frac{1}{2}\begin{pmatrix} 1 + (-i)(i) & i - i \\ -i + i & (-i)(i) + 1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = I" />
                        <p className="mt-2">である。正方行列なので <InlineMath math="UU^* = I" /> も成り立ち、<InlineMath math="U" /> はユニタリである（Definition 10.2-1）。</p>
                        <p className="mt-2">列ベクトル <InlineMath math="\boldsymbol{c}_1 = \frac{1}{\sqrt{2}}(1, i)^T" />、<InlineMath math="\boldsymbol{c}_2 = \frac{1}{\sqrt{2}}(i, 1)^T" /> について、標準内積 <InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \sum x_k\overline{y_k}" /> で計算すると</p>
                        <BlockMath math="\begin{aligned} \langle \boldsymbol{c}_1, \boldsymbol{c}_1 \rangle &= \frac{1}{2}(1 + i \cdot \overline{i}) = 1, \\ \langle \boldsymbol{c}_1, \boldsymbol{c}_2 \rangle &= \frac{1}{2}(1 \cdot \overline{i} + i \cdot 1) = 0 \end{aligned}" />
                        <p className="mt-2">であり、同様に <InlineMath math="\langle \boldsymbol{c}_2, \boldsymbol{c}_2 \rangle = 1" /> である。列が正規直交基底をなすので、Proposition 10.2-2 からもユニタリである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}" /> が正規行列であることを確かめよ。また、<InlineMath math="A" /> は対称でも直交行列でもないことを確かめ、<InlineMath math="\boldsymbol{x} = (1, 0)^T" /> について <InlineMath math="\|A\boldsymbol{x}\| = \|A^T\boldsymbol{x}\|" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A^TA = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}" />、<InlineMath math="AA^T = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}" /> なので、<InlineMath math="A" /> は正規である（Definition 10.3-1）。</p>
                        <p className="mt-2"><InlineMath math="A^T \neq A" /> なので対称でなく、<InlineMath math="A^TA = 2I \neq I" /> なので直交行列でもない（Example 10.3-1）。</p>
                        <p className="mt-2"><InlineMath math="A\boldsymbol{x} = (1, 1)^T" />、<InlineMath math="A^T\boldsymbol{x} = (1, -1)^T" /> で、ともにノルムは <InlineMath math="\sqrt{2}" /> である。これは Proposition 10.3-2 の特徴づけの具体例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={7}>
                    <p>エルミート行列 <InlineMath math="H = \begin{pmatrix} 2 & i \\ -i & 2 \end{pmatrix}" /> の固有値と固有ベクトルを求め、異なる固有値に属する固有ベクトルが直交することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H^* = H" /> であることは成分から確かめられる。<InlineMath math="\Phi_H(t) = (t - 2)^2 - i(-i) = (t - 2)^2 - 1 = (t - 1)(t - 3)" /> なので、固有値は <InlineMath math="1" /> と <InlineMath math="3" /> である。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 3" />：<InlineMath math="(H - 3I)\boldsymbol{x} = \boldsymbol{0}" /> の第 1 行は <InlineMath math="-x + iy = 0" /> なので、固有ベクトル <InlineMath math="(i, 1)^T" /> をとる。</p>
                        <p className="mt-2"><InlineMath math="\lambda = 1" />：<InlineMath math="(H - I)\boldsymbol{x} = \boldsymbol{0}" /> の第 1 行は <InlineMath math="x + iy = 0" /> なので、固有ベクトル <InlineMath math="(-i, 1)^T" /> をとる。</p>
                        <p className="mt-2">標準内積 <InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \sum x_k\overline{y_k}" /> で <InlineMath math="\langle (i, 1), (-i, 1) \rangle = i \cdot \overline{-i} + 1 \cdot 1 = i \cdot i + 1 = 0" /> なので、2 つの固有ベクトルは直交する（§10.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="10" number={8}>
                    <p><InlineMath math="T" /> を複素内積空間 <InlineMath math="V" /> 上の自己随伴作用素とする。<InlineMath math="T" /> の固有値はすべて実数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T\boldsymbol{x} = \lambda\boldsymbol{x}" />、<InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> とする。内積は第 1 引数について線形、第 2 引数について共役線形なので（§8.1 備考）</p>
                        <BlockMath math="\langle T\boldsymbol{x}, \boldsymbol{x} \rangle = \langle \lambda\boldsymbol{x}, \boldsymbol{x} \rangle = \lambda\langle \boldsymbol{x}, \boldsymbol{x} \rangle" />
                        <p className="mt-2">である。一方、<InlineMath math="T^* = T" />（Definition 10.2-1）と随伴の定義（Definition 10.1-1）より</p>
                        <BlockMath math="\langle T\boldsymbol{x}, \boldsymbol{x} \rangle = \langle \boldsymbol{x}, T\boldsymbol{x} \rangle = \langle \boldsymbol{x}, \lambda\boldsymbol{x} \rangle = \overline{\lambda}\langle \boldsymbol{x}, \boldsymbol{x} \rangle" />
                        <p className="mt-2">である。<InlineMath math="\langle \boldsymbol{x}, \boldsymbol{x} \rangle > 0" /> なので <InlineMath math="\lambda = \overline{\lambda}" /> であり、<InlineMath math="\lambda" /> は実数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={9}>
                    <p><InlineMath math="T" /> を有限次元の複素内積空間上のユニタリ作用素とする。<InlineMath math="T" /> の固有値 <InlineMath math="\lambda" /> はすべて <InlineMath math="|\lambda| = 1" /> をみたすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T\boldsymbol{x} = \lambda\boldsymbol{x}" />、<InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> とする。ユニタリ作用素は内積を保つので（Proposition 10.2-1）、<InlineMath math="\|T\boldsymbol{x}\|^2 = \langle T\boldsymbol{x}, T\boldsymbol{x} \rangle = \langle \boldsymbol{x}, \boldsymbol{x} \rangle = \|\boldsymbol{x}\|^2" /> である。一方</p>
                        <BlockMath math="\|T\boldsymbol{x}\|^2 = \langle \lambda\boldsymbol{x}, \lambda\boldsymbol{x} \rangle = \lambda\overline{\lambda}\|\boldsymbol{x}\|^2 = |\lambda|^2\|\boldsymbol{x}\|^2" />
                        <p className="mt-2">である。<InlineMath math="\|\boldsymbol{x}\| > 0" /> なので <InlineMath math="|\lambda|^2 = 1" />、すなわち <InlineMath math="|\lambda| = 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={10}>
                    <p><InlineMath math="T" /> を有限次元の複素内積空間上の正規作用素とし、<InlineMath math="T\boldsymbol{x} = \lambda\boldsymbol{x}" /> とする。このとき <InlineMath math="T^*\boldsymbol{x} = \overline{\lambda}\boldsymbol{x}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S = T - \lambda I" /> とおく。随伴の演算規則（Proposition 10.1-2）と <InlineMath math="I^* = I" /> より <InlineMath math="S^* = T^* - \overline{\lambda}I" /> である。<InlineMath math="TT^* = T^*T" /> なので</p>
                        <BlockMath math="\begin{aligned} SS^* &= TT^* - \overline{\lambda}T - \lambda T^* + |\lambda|^2I \\ &= T^*T - \lambda T^* - \overline{\lambda}T + |\lambda|^2I = S^*S \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="S" /> も正規である（Definition 10.3-1）。</p>
                        <p className="mt-2">正規作用素はすべての <InlineMath math="\boldsymbol{x}" /> で <InlineMath math="\|S\boldsymbol{x}\| = \|S^*\boldsymbol{x}\|" /> をみたす（Proposition 10.3-2）。<InlineMath math="S\boldsymbol{x} = \boldsymbol{0}" /> なので <InlineMath math="\|S^*\boldsymbol{x}\| = 0" /> であり、<InlineMath math="(T^* - \overline{\lambda}I)\boldsymbol{x} = \boldsymbol{0}" />、すなわち <InlineMath math="T^*\boldsymbol{x} = \overline{\lambda}\boldsymbol{x}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
