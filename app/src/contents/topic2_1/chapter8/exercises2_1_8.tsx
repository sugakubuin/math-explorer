import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_1_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>実ベクトル空間上の内積の公理を述べよ。また、<InlineMath math="\mathbb{R}^2" /> で <InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = 2x_1y_1 + 3x_2y_2" /> が内積であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle \in \mathbb{R}" /> が次をみたすとき内積という（Definition 8.1-1）。</p>
                        <p className="mt-4">(1) 正値性：<InlineMath math="\langle \boldsymbol{x}, \boldsymbol{x} \rangle \geq 0" /> であり、等号は <InlineMath math="\boldsymbol{x} = \boldsymbol{0}" /> のときに限る。</p>
                        <p className="mt-4">(2) 対称性：<InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \langle \boldsymbol{y}, \boldsymbol{x} \rangle" /> である。</p>
                        <p className="mt-4">(3) 線形性：<InlineMath math="\langle a\boldsymbol{x} + b\boldsymbol{y}, \boldsymbol{z} \rangle = a\langle \boldsymbol{x}, \boldsymbol{z} \rangle + b\langle \boldsymbol{y}, \boldsymbol{z} \rangle" /> である。</p>
                        <p className="mt-2">与えられた式では <InlineMath math="\langle \boldsymbol{x}, \boldsymbol{x} \rangle = 2x_1^2 + 3x_2^2 \geq 0" /> で、<InlineMath math="0" /> となるのは <InlineMath math="x_1 = x_2 = 0" /> のときに限る。対称性は式の形から成り立ち、各項が <InlineMath math="x_1" />、<InlineMath math="x_2" /> について 1 次なので線形性も成り立つ（Example 8.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>コーシー＝シュワルツの不等式と三角不等式を述べよ。また、<InlineMath math="\boldsymbol{x} = (1, 2, 2)" />、<InlineMath math="\boldsymbol{y} = (2, 0, 1)" />（標準内積）について両方を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\langle \boldsymbol{x}, \boldsymbol{y} \rangle| \leq \|\boldsymbol{x}\|\|\boldsymbol{y}\|" />（Theorem 8.3-1）、<InlineMath math="\|\boldsymbol{x} + \boldsymbol{y}\| \leq \|\boldsymbol{x}\| + \|\boldsymbol{y}\|" />（Theorem 8.2-1）である。</p>
                        <p className="mt-2"><InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = 2 + 0 + 2 = 4" />、<InlineMath math="\|\boldsymbol{x}\| = 3" />、<InlineMath math="\|\boldsymbol{y}\| = \sqrt{5}" /> である。<InlineMath math="3\sqrt{5} = \sqrt{45} > \sqrt{16} = 4" /> なので、コーシー＝シュワルツの不等式が成り立つ。また <InlineMath math="\boldsymbol{x} + \boldsymbol{y} = (3, 2, 3)" /> で <InlineMath math="\|\boldsymbol{x} + \boldsymbol{y}\| = \sqrt{22}" /> であり、<InlineMath math="(3 + \sqrt{5})^2 = 14 + 6\sqrt{5} > 14 + 8 = 22" /> なので、三角不等式も成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>部分空間 <InlineMath math="W" /> の直交補空間 <InlineMath math="W^\perp" /> の定義を述べ、直交分解定理を述べよ。また、<InlineMath math="\mathbb{R}^3" />（標準内積）で <InlineMath math="W = \mathrm{Span}\{(1, 1, 1)\}" /> のとき <InlineMath math="W^\perp" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W^\perp = \{\boldsymbol{x} \in V \mid \text{for all } \boldsymbol{w} \in W,\ \langle \boldsymbol{x}, \boldsymbol{w} \rangle = 0\}" /> である（Definition 8.4-2）。<InlineMath math="V" /> が有限次元のとき、<InlineMath math="V = W \oplus W^\perp" /> が成り立つ（Theorem 8.4-1）。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{x} = (x, y, z)" /> が <InlineMath math="W" /> のすべての元と直交することは、生成元 <InlineMath math="(1, 1, 1)" /> と直交することと同値である。よって <InlineMath math="W^\perp = \{(x, y, z) \mid x + y + z = 0\}" /> であり、<InlineMath math="\dim W + \dim W^\perp = 1 + 2 = 3" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="\mathbb{R}^3" />（標準内積）で、<InlineMath math="\boldsymbol{x} = (1, 0, 1)" /> と <InlineMath math="\boldsymbol{y} = (0, 1, 1)" /> のなす角 <InlineMath math="\theta" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = 1" />、<InlineMath math="\|\boldsymbol{x}\| = \|\boldsymbol{y}\| = \sqrt{2}" /> なので（Definition 8.3-1）</p>
                        <BlockMath math="\cos\theta = \frac{\langle \boldsymbol{x}, \boldsymbol{y} \rangle}{\|\boldsymbol{x}\|\|\boldsymbol{y}\|} = \frac{1}{2}" />
                        <p className="mt-2">である。<InlineMath math="0 \leq \theta \leq \pi" /> より <InlineMath math="\theta = \frac{\pi}{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="C[-1, 1]" /> に内積 <InlineMath math="\displaystyle \langle f, g \rangle = \int_{-1}^1 f(x)g(x)\,dx" /> を入れる。次の問いに答えよ。</p>
                    <p className="mt-2">(1) <InlineMath math="1" /> と <InlineMath math="x" /> が直交することを確かめ、<InlineMath math="\|1\|" /> と <InlineMath math="\|x\|" /> を求めよ。</p>
                    <p className="mt-2">(2) <InlineMath math="x^2 + a" /> が <InlineMath math="1" /> と直交するように、定数 <InlineMath math="a" /> を定めよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\displaystyle \langle 1, x \rangle = \int_{-1}^1 x\,dx = 0" /> なので直交する（Definition 8.4-1）。<InlineMath math="\displaystyle \|1\|^2 = \int_{-1}^1 dx = 2" />、<InlineMath math="\displaystyle \|x\|^2 = \int_{-1}^1 x^2\,dx = \frac{2}{3}" /> なので、<InlineMath math="\|1\| = \sqrt{2}" />、<InlineMath math="\|x\| = \sqrt{2/3}" /> である（Definition 8.2-1、Example 8.1-3）。</p>
                        <p className="mt-4">(2) <InlineMath math="\displaystyle \langle x^2 + a, 1 \rangle = \int_{-1}^1 (x^2 + a)\,dx = \frac{2}{3} + 2a" /> なので、<InlineMath math="a = -\frac{1}{3}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="\mathbb{R}^2" />（標準内積）で、<InlineMath math="\boldsymbol{v} = (3, 1)" /> の <InlineMath math="W = \mathrm{Span}\{(1, 2)\}" /> への直交射影 <InlineMath math="P_W\boldsymbol{v}" /> を求めよ。また、<InlineMath math="\boldsymbol{v} - P_W\boldsymbol{v}" /> が <InlineMath math="W" /> と直交することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{a} = (1, 2)" /> とすると、直線への射影は（Example 8.5-1）</p>
                        <BlockMath math="P_W\boldsymbol{v} = \frac{\langle \boldsymbol{v}, \boldsymbol{a} \rangle}{\langle \boldsymbol{a}, \boldsymbol{a} \rangle}\boldsymbol{a} = \frac{3 + 2}{5}(1, 2) = (1, 2)" />
                        <p className="mt-2">である。<InlineMath math="\boldsymbol{v} - P_W\boldsymbol{v} = (2, -1)" /> であり、<InlineMath math="\langle (2, -1), (1, 2) \rangle = 0" /> なので <InlineMath math="W" /> と直交する。これは直交分解 <InlineMath math="\boldsymbol{v} = (1, 2) + (2, -1)" />（Theorem 8.4-1）を与えている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="\mathbb{R}^3" />（標準内積）で、<InlineMath math="W = \mathrm{Span}\{(1, 1, 0)\}" /> への直交射影の行列 <InlineMath math="P" /> を求め、<InlineMath math="P^2 = P" /> と <InlineMath math="P^T = P" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\boldsymbol{u} = \frac{1}{\sqrt{2}}(1, 1, 0)^T" /> は <InlineMath math="W" /> の正規直交基底である。Proposition 8.5-1 より <InlineMath math="P\boldsymbol{v} = \langle \boldsymbol{v}, \boldsymbol{u} \rangle\boldsymbol{u} = \boldsymbol{u}\boldsymbol{u}^T\boldsymbol{v}" /> なので</p>
                        <BlockMath math="P = \boldsymbol{u}\boldsymbol{u}^T = \frac{1}{2}\begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="P^T = P" /> は成分から分かる。また</p>
                        <BlockMath math="P^2 = \frac{1}{4}\begin{pmatrix} 2 & 2 & 0 \\ 2 & 2 & 0 \\ 0 & 0 & 0 \end{pmatrix} = P" />
                        <p className="mt-2">である。これは Theorem 8.5-1 の 2 条件に合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={8}>
                    <p>実内積空間 <InlineMath math="V" /> の任意の <InlineMath math="\boldsymbol{x}, \boldsymbol{y}" /> について、次の等式が成り立つことを示せ。</p>
                    <p className="mt-2">(1) <InlineMath math="\|\boldsymbol{x} + \boldsymbol{y}\|^2 + \|\boldsymbol{x} - \boldsymbol{y}\|^2 = 2\|\boldsymbol{x}\|^2 + 2\|\boldsymbol{y}\|^2" /></p>
                    <p className="mt-2">(2) <InlineMath math="\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \frac{1}{4}\left(\|\boldsymbol{x} + \boldsymbol{y}\|^2 - \|\boldsymbol{x} - \boldsymbol{y}\|^2\right)" /></p>
                    <ExerciseSolution>
                        <p>内積の線形性と対称性（Definition 8.1-1）、およびノルムの定義（Definition 8.2-1）より</p>
                        <BlockMath math="\begin{aligned} \|\boldsymbol{x} \pm \boldsymbol{y}\|^2 &= \langle \boldsymbol{x} \pm \boldsymbol{y}, \boldsymbol{x} \pm \boldsymbol{y} \rangle \\ &= \|\boldsymbol{x}\|^2 \pm 2\langle \boldsymbol{x}, \boldsymbol{y} \rangle + \|\boldsymbol{y}\|^2 \end{aligned}" />
                        <p className="mt-2">である（複号同順）。</p>
                        <p className="mt-4">(1) 2 式を足すと、<InlineMath math="\pm 2\langle \boldsymbol{x}, \boldsymbol{y} \rangle" /> が打ち消し合い、右辺を得る。</p>
                        <p className="mt-4">(2) 2 式を引くと <InlineMath math="\|\boldsymbol{x} + \boldsymbol{y}\|^2 - \|\boldsymbol{x} - \boldsymbol{y}\|^2 = 4\langle \boldsymbol{x}, \boldsymbol{y} \rangle" /> であり、両辺を <InlineMath math="4" /> で割ればよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={9}>
                    <p><InlineMath math="V" /> を有限次元の内積空間、<InlineMath math="W" /> をその部分空間とする。<InlineMath math="(W^\perp)^\perp = W" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W \subseteq (W^\perp)^\perp" />：<InlineMath math="\boldsymbol{w} \in W" /> とすると、任意の <InlineMath math="\boldsymbol{x} \in W^\perp" /> について <InlineMath math="\langle \boldsymbol{w}, \boldsymbol{x} \rangle = 0" /> なので、<InlineMath math="\boldsymbol{w}" /> は <InlineMath math="W^\perp" /> のすべての元と直交する。よって <InlineMath math="\boldsymbol{w} \in (W^\perp)^\perp" /> である（Definition 8.4-2）。</p>
                        <p className="mt-2">次元の比較：<InlineMath math="n = \dim V" /> とする。Theorem 8.4-1 より <InlineMath math="V = W \oplus W^\perp" /> であり、共通部分が <InlineMath math="\{\boldsymbol{0}\}" /> なので和空間の次元定理（Theorem 1.5-1）より <InlineMath math="\dim W^\perp = n - \dim W" /> である。<InlineMath math="W^\perp" /> も部分空間なので（Proposition 8.4-2）、同じ議論を <InlineMath math="W^\perp" /> に適用すると</p>
                        <BlockMath math="\dim (W^\perp)^\perp = n - \dim W^\perp = \dim W" />
                        <p className="mt-2">である。<InlineMath math="W" /> は同じ次元の <InlineMath math="(W^\perp)^\perp" /> に含まれるので、Proposition 2.4-1 より両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="V" /> を有限次元の内積空間、<InlineMath math="W" /> をその部分空間、<InlineMath math="P" /> を <InlineMath math="W" /> への直交射影とする。任意の <InlineMath math="\boldsymbol{v} \in V" /> と <InlineMath math="\boldsymbol{w} \in W" /> について</p>
                    <BlockMath math="\|\boldsymbol{v} - P\boldsymbol{v}\| \leq \|\boldsymbol{v} - \boldsymbol{w}\|" />
                    <p className="mt-2">が成り立ち、等号は <InlineMath math="\boldsymbol{w} = P\boldsymbol{v}" /> のときに限ることを示せ。</p>
                    <ExerciseSolution>
                        <p>次のように分ける。</p>
                        <BlockMath math="\boldsymbol{v} - \boldsymbol{w} = (\boldsymbol{v} - P\boldsymbol{v}) + (P\boldsymbol{v} - \boldsymbol{w})" />
                        <p className="mt-2">直交射影の定義（Definition 8.5-1）より <InlineMath math="\boldsymbol{v} - P\boldsymbol{v} \in W^\perp" /> であり、<InlineMath math="P\boldsymbol{v} - \boldsymbol{w} \in W" /> である。よって 2 項は直交し、ピタゴラスの定理（Proposition 8.4-1）より</p>
                        <BlockMath math="\|\boldsymbol{v} - \boldsymbol{w}\|^2 = \|\boldsymbol{v} - P\boldsymbol{v}\|^2 + \|P\boldsymbol{v} - \boldsymbol{w}\|^2 \geq \|\boldsymbol{v} - P\boldsymbol{v}\|^2" />
                        <p className="mt-2">である。等号は <InlineMath math="\|P\boldsymbol{v} - \boldsymbol{w}\| = 0" />、すなわち <InlineMath math="\boldsymbol{w} = P\boldsymbol{v}" /> のときに限る（Proposition 8.2-1）。</p>
                        <p className="mt-2">これは、<InlineMath math="P\boldsymbol{v}" /> が <InlineMath math="W" /> の中で <InlineMath math="\boldsymbol{v}" /> に最も近い点であることを意味する（§8.5 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
