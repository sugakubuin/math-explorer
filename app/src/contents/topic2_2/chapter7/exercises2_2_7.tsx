import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_2_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>ラグランジュの未定乗数法（制約が 1 つの場合）の主張を、正則性の仮定とともに述べよ。また、ラグランジアン関数の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f, g" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="f" /> が制約集合 <InlineMath math="S = \{g = 0\}" /> 上で点 <InlineMath math="\boldsymbol{a}" /> において極値をとり、<InlineMath math="\nabla g(\boldsymbol{a}) \neq \boldsymbol{0}" />（正則性）であるとする。このとき、ある <InlineMath math="\lambda" /> が存在して <InlineMath math="\nabla f(\boldsymbol{a}) = \lambda\nabla g(\boldsymbol{a})" /> となる（Theorem 7.2-1）。</p>
                        <p className="mt-2">ラグランジアン関数は <InlineMath math="L(\boldsymbol{x}, \lambda) = f(\boldsymbol{x}) - \lambda g(\boldsymbol{x})" /> である（Definition 7.2-1）。<InlineMath math="L" /> のすべての変数についての偏導関数を <InlineMath math="0" /> とおいた式は、上の条件と制約 <InlineMath math="g = 0" /> をまとめたものになる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>等式制約付き最適化問題の定義を述べ、ラグランジュ条件 <InlineMath math="\nabla f = \lambda\nabla g" /> の幾何学的な意味を説明せよ。</p>
                    <ExerciseSolution>
                        <p>開集合 <InlineMath math="D" /> 上の関数 <InlineMath math="f, g" /> について、<InlineMath math="g(\boldsymbol{x}) = 0" /> をみたす <InlineMath math="\boldsymbol{x}" /> の中で <InlineMath math="f(\boldsymbol{x})" /> を最大または最小にする問題である（Definition 7.1-1）。</p>
                        <p className="mt-2">極値点では、<InlineMath math="f" /> の等高線と制約曲線 <InlineMath math="g = 0" /> が接する。接する点では 2 つの曲線の法線方向が一致し、法線方向はそれぞれ <InlineMath math="\nabla f" />、<InlineMath math="\nabla g" /> なので、<InlineMath math="\nabla f = \lambda\nabla g" /> となる（§7.1 備考、Example 7.1-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>制約が 2 つの場合のラグランジュ条件を、正則性の仮定とともに述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f, g_1, g_2" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="f" /> が <InlineMath math="\{g_1 = 0,\ g_2 = 0\}" /> 上で点 <InlineMath math="\boldsymbol{a}" /> において極値をとるとする。<InlineMath math="\nabla g_1(\boldsymbol{a})" />、<InlineMath math="\nabla g_2(\boldsymbol{a})" /> が線形独立（正則性）ならば、ある <InlineMath math="\lambda_1, \lambda_2" /> が存在して</p>
                        <BlockMath math="\nabla f(\boldsymbol{a}) = \lambda_1\nabla g_1(\boldsymbol{a}) + \lambda_2\nabla g_2(\boldsymbol{a})" />
                        <p className="mt-2">となる（Theorem 7.3-1）。勾配が線形従属になる点では、この条件が成り立たないことがある（§7.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>条件 <InlineMath math="x^2 + y^2 = 5" /> のもとで、<InlineMath math="f(x, y) = x + 2y" /> の最大値と最小値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g = x^2 + y^2 - 5" /> とすると <InlineMath math="\nabla g = (2x, 2y)" /> は制約上で <InlineMath math="\boldsymbol{0}" /> にならない。Theorem 7.2-1 より <InlineMath math="1 = 2\lambda x" />、<InlineMath math="2 = 2\lambda y" /> なので、<InlineMath math="\lambda \neq 0" /> で <InlineMath math="y = 2x" /> である。制約に代入すると <InlineMath math="5x^2 = 5" />、<InlineMath math="x = \pm 1" /> であり、候補は <InlineMath math="(1, 2)" />、<InlineMath math="(-1, -2)" /> で、<InlineMath math="f" /> の値は <InlineMath math="5" />、<InlineMath math="-5" /> である。</p>
                        <p className="mt-2">円は有界閉集合なので最大値と最小値は存在し、それらは候補の中にある（§7.5 備考）。よって最大値 <InlineMath math="5" />、最小値 <InlineMath math="-5" /> である（Example 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>原点から平面 <InlineMath math="2x - y + 2z = 6" /> までの最短距離を、ラグランジュの未定乗数法で求めよ。</p>
                    <ExerciseSolution>
                        <p>距離の 2 乗 <InlineMath math="f = x^2 + y^2 + z^2" /> を、<InlineMath math="g = 2x - y + 2z - 6 = 0" /> のもとで最小化する。<InlineMath math="\nabla g = (2, -1, 2) \neq \boldsymbol{0}" /> である。Theorem 7.2-1 より <InlineMath math="(2x, 2y, 2z) = \lambda(2, -1, 2)" />、すなわち <InlineMath math="(x, y, z) = \left(\lambda, -\frac{\lambda}{2}, \lambda\right)" /> である。制約に代入すると <InlineMath math="\frac{9}{2}\lambda = 6" />、<InlineMath math="\lambda = \frac{4}{3}" /> であり、候補は <InlineMath math="\left(\frac{4}{3}, -\frac{2}{3}, \frac{4}{3}\right)" /> である。</p>
                        <p className="mt-2">このとき <InlineMath math="f = \frac{16 + 4 + 16}{9} = 4" /> なので、最短距離は <InlineMath math="2" /> である（Example 7.5-1）。これは公式 <InlineMath math="\frac{|6|}{\sqrt{4 + 1 + 4}} = 2" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>条件 <InlineMath math="x^2 + xy + y^2 = 3" /> のもとで、<InlineMath math="f(x, y) = x^2 + y^2" /> の最大値と最小値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g = x^2 + xy + y^2 - 3" /> とすると <InlineMath math="\nabla g = (2x + y,\ x + 2y)" /> であり、これが <InlineMath math="\boldsymbol{0}" /> になるのは原点だけで、原点は制約上にない。Theorem 7.2-1 より</p>
                        <BlockMath math="2x = \lambda(2x + y), \qquad 2y = \lambda(x + 2y)" />
                        <p className="mt-2">である。第 1 式に <InlineMath math="y" />、第 2 式に <InlineMath math="x" /> を掛けて引くと <InlineMath math="\lambda(y^2 - x^2) = 0" /> である。<InlineMath math="\lambda = 0" /> なら <InlineMath math="x = y = 0" /> となり制約に反するので、<InlineMath math="y = \pm x" /> である。</p>
                        <p className="mt-2"><InlineMath math="y = x" /> のとき <InlineMath math="3x^2 = 3" /> で、<InlineMath math="f = 2" /> である。<InlineMath math="y = -x" /> のとき <InlineMath math="x^2 = 3" /> で、<InlineMath math="f = 6" /> である。制約の曲線（楕円）は有界閉集合なので、最大値は <InlineMath math="6" />、最小値は <InlineMath math="2" /> である（§7.5 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>円柱面 <InlineMath math="x^2 + y^2 = 1" /> と平面 <InlineMath math="x + y + z = 1" /> の交線上で、<InlineMath math="f(x, y, z) = z" /> の最大値と最小値を、制約が 2 つのラグランジュ条件を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_1 = x^2 + y^2 - 1" />、<InlineMath math="g_2 = x + y + z - 1" /> とする。<InlineMath math="\nabla g_1 = (2x, 2y, 0)" />、<InlineMath math="\nabla g_2 = (1, 1, 1)" /> は、第 3 成分と <InlineMath math="x^2 + y^2 = 1" /> から交線上で線形独立である。Theorem 7.3-1 より</p>
                        <BlockMath math="(0, 0, 1) = \lambda_1(2x, 2y, 0) + \lambda_2(1, 1, 1)" />
                        <p className="mt-2">である。第 3 成分から <InlineMath math="\lambda_2 = 1" />、第 1、2 成分から <InlineMath math="2\lambda_1x = 2\lambda_1y = -1" /> なので <InlineMath math="x = y" /> である。制約から <InlineMath math="x = y = \pm\frac{1}{\sqrt{2}}" />、<InlineMath math="z = 1 \mp \sqrt{2}" /> である。</p>
                        <p className="mt-2">交線は有界閉集合なので、最大値は <InlineMath math="1 + \sqrt{2}" />、最小値は <InlineMath math="1 - \sqrt{2}" /> である（Example 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={8}>
                    <p>制約 <InlineMath math="x^2 + y^2 = 1" /> のもとで <InlineMath math="f(x, y) = xy" /> を考える。点 <InlineMath math="(1/\sqrt{2}, 1/\sqrt{2})" /> が極大点か極小点かを、縁付きヘッセ行列で判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g = x^2 + y^2 - 1" /> とする。<InlineMath math="\nabla f = (y, x)" />、<InlineMath math="\nabla g = (2x, 2y)" /> なので、この点で <InlineMath math="\lambda = 1/2" /> である。<InlineMath math="L = f - \lambda g" /> のヘッセ行列は、対角成分が <InlineMath math="-1" />、非対角成分が <InlineMath math="1" /> である。<InlineMath math="\nabla g = (\sqrt{2}, \sqrt{2})" /> なので次を得る。</p>
                        <BlockMath math="\det \begin{pmatrix} 0 & \sqrt{2} & \sqrt{2} \\ \sqrt{2} & -1 & 1 \\ \sqrt{2} & 1 & -1 \end{pmatrix} = 8" />
                        <p>値が正なので、Theorem 7.4-2 より極大点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\boldsymbol{a} = (a_1, a_2, a_3) \neq \boldsymbol{0}" /> とする。単位球面 <InlineMath math="x_1^2 + x_2^2 + x_3^2 = 1" /> 上で <InlineMath math="f(\boldsymbol{x}) = \boldsymbol{a} \cdot \boldsymbol{x}" /> の最大値は <InlineMath math="|\boldsymbol{a}|" /> であることを示せ。ただし、有界閉集合上の連続関数が最大値をとることは用いてよい。</p>
                    <ExerciseSolution>
                        <p>単位球面は有界閉集合で <InlineMath math="f" /> は連続なので、最大値をとる点 <InlineMath math="\boldsymbol{p}" /> が存在する。<InlineMath math="g(\boldsymbol{x}) = |\boldsymbol{x}|^2 - 1" /> について <InlineMath math="\nabla g = 2\boldsymbol{x}" /> は球面上で <InlineMath math="\boldsymbol{0}" /> にならないので、Theorem 7.2-1 より <InlineMath math="\boldsymbol{a} = 2\lambda\boldsymbol{p}" /> となる <InlineMath math="\lambda" /> がある。</p>
                        <p className="mt-2"><InlineMath math="\boldsymbol{a} \neq \boldsymbol{0}" /> なので <InlineMath math="\lambda \neq 0" /> であり、<InlineMath math="\boldsymbol{p} = \frac{\boldsymbol{a}}{2\lambda}" /> である。<InlineMath math="|\boldsymbol{p}| = 1" /> より <InlineMath math="\boldsymbol{p} = \pm\frac{\boldsymbol{a}}{|\boldsymbol{a}|}" /> であり、<InlineMath math="f" /> の値はそれぞれ <InlineMath math="\pm|\boldsymbol{a}|" /> である。最大値をとる点はこのどちらかなので、最大値は <InlineMath math="|\boldsymbol{a}|" /> である。</p>
                        <p className="mt-2">この結果から、任意の <InlineMath math="\boldsymbol{x} \neq \boldsymbol{0}" /> について <InlineMath math="\boldsymbol{a} \cdot \frac{\boldsymbol{x}}{|\boldsymbol{x}|} \leq |\boldsymbol{a}|" />、すなわちコーシー＝シュワルツの不等式 <InlineMath math="\boldsymbol{a} \cdot \boldsymbol{x} \leq |\boldsymbol{a}||\boldsymbol{x}|" /> が得られる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="\boldsymbol{n} \in \mathbb{R}^3" />、<InlineMath math="\boldsymbol{n} \neq \boldsymbol{0}" />、<InlineMath math="d \in \mathbb{R}" /> とし、平面 <InlineMath math="\Pi = \{\boldsymbol{x} \mid \boldsymbol{n} \cdot \boldsymbol{x} = d\}" /> を考える。<InlineMath math="\Pi" /> 上で原点に最も近い点は <InlineMath math="\boldsymbol{p} = \frac{d}{|\boldsymbol{n}|^2}\boldsymbol{n}" /> であり、最短距離は <InlineMath math="\frac{|d|}{|\boldsymbol{n}|}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>候補の導出：<InlineMath math="f = |\boldsymbol{x}|^2" />、<InlineMath math="g = \boldsymbol{n} \cdot \boldsymbol{x} - d" /> とすると <InlineMath math="\nabla g = \boldsymbol{n} \neq \boldsymbol{0}" /> である。Theorem 7.2-1 より <InlineMath math="2\boldsymbol{x} = \lambda\boldsymbol{n}" /> であり、制約に代入すると <InlineMath math="\frac{\lambda}{2}|\boldsymbol{n}|^2 = d" /> なので、候補は <InlineMath math="\boldsymbol{p}" /> だけである。</p>
                        <p className="mt-2">最小であることの証明：<InlineMath math="\Pi" /> 上の任意の <InlineMath math="\boldsymbol{x}" /> について <InlineMath math="\boldsymbol{x} - \boldsymbol{p}" /> は <InlineMath math="\boldsymbol{n}" /> と直交する。実際 <InlineMath math="\boldsymbol{n} \cdot (\boldsymbol{x} - \boldsymbol{p}) = d - d = 0" /> である。<InlineMath math="\boldsymbol{p}" /> は <InlineMath math="\boldsymbol{n}" /> の定数倍なので <InlineMath math="\boldsymbol{p} \cdot (\boldsymbol{x} - \boldsymbol{p}) = 0" /> であり</p>
                        <BlockMath math="|\boldsymbol{x}|^2 = |\boldsymbol{p}|^2 + |\boldsymbol{x} - \boldsymbol{p}|^2 \geq |\boldsymbol{p}|^2" />
                        <p className="mt-2">である。等号は <InlineMath math="\boldsymbol{x} = \boldsymbol{p}" /> のときに限る。最短距離は <InlineMath math="|\boldsymbol{p}| = \frac{|d|}{|\boldsymbol{n}|}" /> である。</p>
                        <p className="mt-2">平面は有界でないので、ラグランジュ条件だけでは最小値の存在が保証されない。そのため最小性を直接示した（§7.5 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={11}>
                    <p><InlineMath math="x + y + z = 3" />、<InlineMath math="x, y, z \geq 0" /> のもとで、<InlineMath math="f = xyz" /> の最大値は <InlineMath math="1" /> であり、それをとる点は <InlineMath math="(1, 1, 1)" /> だけであることを示せ。ただし、有界閉集合上の連続関数が最大値をとることは用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T = \{x + y + z = 3,\ x, y, z \geq 0\}" /> は有界閉集合なので、<InlineMath math="f" /> は <InlineMath math="T" /> 上で最大値をとる。<InlineMath math="f(1, 1, 1) = 1 > 0" /> なので、最大値は正である。</p>
                        <p className="mt-2"><InlineMath math="x, y, z" /> のどれかが <InlineMath math="0" /> の点では <InlineMath math="f = 0" /> なので、最大値をとる点では <InlineMath math="x, y, z > 0" /> である。この点の近くでは <InlineMath math="T" /> は開集合 <InlineMath math="\{x, y, z > 0\}" /> と平面 <InlineMath math="g = x + y + z - 3 = 0" /> の共通部分であり、<InlineMath math="\nabla g = (1, 1, 1) \neq \boldsymbol{0}" /> である。Theorem 7.2-1 より</p>
                        <BlockMath math="yz = \lambda, \qquad xz = \lambda, \qquad xy = \lambda" />
                        <p className="mt-2">である。<InlineMath math="yz = xz" /> と <InlineMath math="z > 0" /> から <InlineMath math="x = y" />、同様に <InlineMath math="y = z" /> である。制約から <InlineMath math="x = y = z = 1" /> である。</p>
                        <p className="mt-2">よって最大値をとる点は <InlineMath math="(1, 1, 1)" /> だけで、最大値は <InlineMath math="1" /> である。これは 3 変数の相加・相乗平均の不等式の特別な場合である（Example 7.5-4）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="7" number={12}>
                    <p><InlineMath math="A" /> を <InlineMath math="n" /> 次実対称行列とする。単位球面 <InlineMath math="\|\mathbf{x}\| = 1" /> 上の2次形式 <InlineMath math="{}^t\mathbf{x} A \mathbf{x}" /> について、固有値 <InlineMath math="\mu" /> が <InlineMath math="A" /> の最小固有値より真に大きく、<InlineMath math="\mu" /> の単位固有ベクトル <InlineMath math="\mathbf{a}" /> をとると、<InlineMath math="\mathbf{a}" /> は極小点でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>最小固有値 <InlineMath math="\nu < \mu" /> の単位固有ベクトル <InlineMath math="\mathbf{u}" /> をとる。対称行列の異なる固有値の固有ベクトルは直交するので <InlineMath math="\mathbf{a} \cdot \mathbf{u} = 0" /> である。</p>
                        <p><InlineMath math="\mathbf{x}(t) = \mathbf{a} \cos t + \mathbf{u} \sin t" /> は単位球面上にあり、<InlineMath math="\mathbf{x}(0) = \mathbf{a}" /> である。直交性を使うと次を得る。</p>
                        <BlockMath math="{}^t\mathbf{x}(t) A \mathbf{x}(t) = \mu \cos^2 t + \nu \sin^2 t" />
                        <p>右辺は <InlineMath math="\mu - (\mu - \nu) \sin^2 t" /> に等しく、<InlineMath math="0 < |t| < \pi" /> で <InlineMath math="\mu" /> より小さい。よって <InlineMath math="\mathbf{a}" /> の任意の近くに値がより小さい点があり、<InlineMath math="\mathbf{a}" /> は極小点でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
