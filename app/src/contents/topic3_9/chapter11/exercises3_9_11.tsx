import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter11() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="11" number={1}>
                    <p><InlineMath math="\mathbb{Z}" /> 上の行列 <InlineMath math="A = \begin{pmatrix} 4 & 6 \\ 6 & 8 \end{pmatrix}" /> の行列式因子を求めてスミス標準形を決定し、<InlineMath math="A" /> を表示行列とするアーベル群 <InlineMath math="\mathbb{Z}^2/A\mathbb{Z}^2" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>成分 <InlineMath math="4, 6, 6, 8" /> の最大公約数は <InlineMath math="D_1 = 2" /> である。<InlineMath math="\det A = 32 - 36 = -4" /> なので <InlineMath math="D_2 = 4" /> である。Proposition 11.2-1 より単因子は <InlineMath math="d_1 = 2" />、<InlineMath math="d_2 = 4/2 = 2" /> で、スミス標準形は <InlineMath math="\mathrm{diag}(2, 2)" /> である。よって <InlineMath math="\mathbb{Z}^2/A\mathbb{Z}^2 \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={2}>
                    <p>位数 <InlineMath math="36" /> のアーベル群の同型類を、単因子による表示ですべて挙げよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="36 = 2^2 \cdot 3^2" /> で、<InlineMath math="2" /> の指数の分割 <InlineMath math="2,\ 1 + 1" /> と <InlineMath math="3" /> の指数の分割 <InlineMath math="2,\ 1 + 1" /> の組合せで <InlineMath math="4" /> 個ある（Theorem 11.4-1）。素因子から単因子に変換すると</p>
                        <BlockMath math="\begin{aligned} &\mathbb{Z}/36\mathbb{Z}, \quad \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/18\mathbb{Z}, \\ &\mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/12\mathbb{Z}, \quad \mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z} \end{aligned}" />
                        <p>である（素因子はそれぞれ <InlineMath math="\{4, 9\}" />、<InlineMath math="\{2, 2, 9\}" />、<InlineMath math="\{4, 3, 3\}" />、<InlineMath math="\{2, 2, 3, 3\}" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={3}>
                    <p><InlineMath math="A = \mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}/10\mathbb{Z} \oplus \mathbb{Z}/15\mathbb{Z}" /> の素因子と単因子を求めよ。</p>
                    <ExerciseSolution>
                        <p>中国剰余定理より <InlineMath math="\mathbb{Z}/6 \cong \mathbb{Z}/2 \oplus \mathbb{Z}/3" />、<InlineMath math="\mathbb{Z}/10 \cong \mathbb{Z}/2 \oplus \mathbb{Z}/5" />、<InlineMath math="\mathbb{Z}/15 \cong \mathbb{Z}/3 \oplus \mathbb{Z}/5" />（<InlineMath math="\mathbb{Z}/n" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の略記）なので、素因子は <InlineMath math="2, 2, 3, 3, 5, 5" /> である。各素数の最大の冪の積は <InlineMath math="2 \cdot 3 \cdot 5 = 30" />、残りの積も <InlineMath math="30" /> なので、単因子は <InlineMath math="30, 30" /> であり、<InlineMath math="A \cong \mathbb{Z}/30\mathbb{Z} \oplus \mathbb{Z}/30\mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="11" number={4}>
                    <p><InlineMath math="A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}" />（<InlineMath math="k = \mathbb{Q}" />）の不変因子、最小多項式、有理標準形、ジョルダン標準形を求めよ。</p>
                    <ExerciseSolution>
                        <p>次の行列の行列式因子を求める。</p>
                        <BlockMath math="xI - A = \begin{pmatrix} x - 1 & -1 & 0 \\ 0 & x - 1 & 0 \\ 0 & 0 & x - 1 \end{pmatrix}" />
                        <p>成分 <InlineMath math="-1" /> は単元なので <InlineMath math="D_1 = 1" /> である。2 次の小行列式は、第 1, 3 行と第 2, 3 列から <InlineMath math="-(x - 1)" />、第 2, 3 行と第 2, 3 列から <InlineMath math="(x - 1)^2" /> などで、すべて <InlineMath math="x - 1" /> で割り切れる（各 2 次小行列式は <InlineMath math="0" />、<InlineMath math="\pm(x - 1)" />、<InlineMath math="(x - 1)^2" /> のいずれか）。よって <InlineMath math="D_2 = x - 1" /> である。<InlineMath math="D_3 = \det(xI - A) = (x - 1)^3" /> である。</p>
                        <p className="mt-4">単因子は <InlineMath math="1,\ x - 1,\ (x - 1)^2" /> なので、不変因子は <InlineMath math="x - 1" /> と <InlineMath math="(x - 1)^2" />、最小多項式は <InlineMath math="(x - 1)^2" /> である（Corollary 11.5-1）。有理標準形とジョルダン標準形は</p>
                        <BlockMath math="(1) \oplus \begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix}, \qquad J(1, 1) \oplus J(1, 2)" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={5}>
                    <p>体 <InlineMath math="k" /> 上の任意の正方行列 <InlineMath math="A" /> は、その転置行列 <InlineMath math="A^{\mathsf{T}}" /> と相似であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="xI - A^{\mathsf{T}} = (xI - A)^{\mathsf{T}}" /> である。転置行列の <InlineMath math="k" /> 次小行列式は、元の行列の対応する小行列式の転置の行列式なので、元の小行列式と等しい。よって <InlineMath math="D_k(xI - A^{\mathsf{T}}) = D_k(xI - A)" /> がすべての <InlineMath math="k" /> で成り立ち、Proposition 11.2-1 よりスミス標準形、したがって不変因子が一致する。Theorem 11.5-1 より <InlineMath math="A" /> と <InlineMath math="A^{\mathsf{T}}" /> は相似である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={6}>
                    <p><InlineMath math="\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/12\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/24\mathbb{Z}" /> のうち、互いに同型なものを判定せよ。</p>
                    <ExerciseSolution>
                        <p>素因子を求めると、<InlineMath math="\mathbb{Z}/4 \oplus \mathbb{Z}/6" /> は <InlineMath math="4, 2, 3" />、<InlineMath math="\mathbb{Z}/2 \oplus \mathbb{Z}/12" /> は <InlineMath math="2, 4, 3" />、<InlineMath math="\mathbb{Z}/24" /> は <InlineMath math="8, 3" /> である。素因子の一意性（Theorem 11.4-1）より、前の 2 つは同型で、<InlineMath math="\mathbb{Z}/24\mathbb{Z}" /> はどちらとも同型でない。実際 <InlineMath math="\mathbb{Z}/24\mathbb{Z}" /> には位数 <InlineMath math="8" /> の元 <InlineMath math="\bar{3}" /> があるが、前の 2 つの群の元はすべて <InlineMath math="12" /> 倍で <InlineMath math="0" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={7}>
                    <p>有限アーベル群 <InlineMath math="A" /> と素数 <InlineMath math="p" /> について <InlineMath math="A[p] = \{a \in A \mid pa = 0\}" /> とおく。<InlineMath math="A" /> が巡回群であることと、すべての素数 <InlineMath math="p" /> について <InlineMath math="|A[p]| \leq p" /> であることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle A \cong \bigoplus_i \mathbb{Z}/p_i^{e_i}\mathbb{Z}" /> とすると、<InlineMath math="A[p]" /> は各成分の <InlineMath math="p" /> で消える元の直和である。<InlineMath math="p_i \neq p" /> なら <InlineMath math="p" /> は <InlineMath math="\mathbb{Z}/p_i^{e_i}\mathbb{Z}" /> 上で全単射なのでその部分は <InlineMath math="0" />、<InlineMath math="p_i = p" /> なら <InlineMath math="\{\overline{p^{e_i - 1} c}\}" /> で位数 <InlineMath math="p" /> である。よって <InlineMath math="|A[p]| = p^{s_p}" />（<InlineMath math="s_p" /> は <InlineMath math="p" /> の冪である素因子の個数）である。</p>
                        <p className="mt-4"><InlineMath math="A" /> が巡回群 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> なら、<InlineMath math="n" /> の素因数分解と中国剰余定理から素因子は各素数につき 1 個なので、一意性より <InlineMath math="s_p \leq 1" /> である。逆にすべての <InlineMath math="p" /> で <InlineMath math="s_p \leq 1" /> なら、素因子の素数は相異なり、中国剰余定理より <InlineMath math="\displaystyle A \cong \mathbb{Z}/(\prod_i p_i^{e_i})\mathbb{Z}" /> は巡回群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="11" number={8}>
                    <p><InlineMath math="R" /> を PID とする。<InlineMath math="R^n" /> の任意の部分加群 <InlineMath math="N" /> は、階数 <InlineMath math="n" /> 以下の自由加群であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>PID はネーター環なので、Theorem 10.4-1 より <InlineMath math="N" /> は有限生成である。<InlineMath math="R" /> は整域なので、<InlineMath math="r \neq 0" /> と <InlineMath math="v \in R^n" /> について <InlineMath math="rv = 0" /> なら <InlineMath math="v" /> の各成分が <InlineMath math="0" /> であり、<InlineMath math="R^n" /> はねじれがない。その部分加群 <InlineMath math="N" /> もねじれがないので、Corollary 11.3-1 より <InlineMath math="N \cong R^s" /> は自由である。</p>
                        <p className="mt-4"><InlineMath math="s \leq n" /> を示す。<InlineMath math="N" /> の基底 <InlineMath math="v_1, \ldots, v_s \in R^n" /> を、商体 <InlineMath math="K = \mathrm{Frac}(R)" /> 上の <InlineMath math="K^n" /> の元とみる。<InlineMath math="\displaystyle \sum_j c_j v_j = 0" />（<InlineMath math="c_j \in K" />）とし、<InlineMath math="c_j" /> の分母の積 <InlineMath math="b \neq 0" /> を掛けると <InlineMath math="\displaystyle \sum_j (bc_j) v_j = 0" /> で <InlineMath math="bc_j \in R" /> である。<InlineMath math="R" /> 上の一次独立性より <InlineMath math="bc_j = 0" />、よって <InlineMath math="c_j = 0" /> である。したがって <InlineMath math="v_1, \ldots, v_s" /> は <InlineMath math="K" /> 上一次独立で、<InlineMath math="s \leq \dim_K K^n = n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={9}>
                    <p><InlineMath math="k \subset L" /> を体の拡大とし、<InlineMath math="A, B" /> を <InlineMath math="k" /> の元を成分とする <InlineMath math="n" /> 次正方行列とする。<InlineMath math="A" /> と <InlineMath math="B" /> が <InlineMath math="L" /> 上で相似（<InlineMath math="L" /> の元を成分とする可逆行列で相似）ならば、<InlineMath math="k" /> 上でも相似であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="xI - A" /> の <InlineMath math="k[x]" /> 上のスミス標準形を <InlineMath math="P(xI - A)Q = \mathrm{diag}(d_1, \ldots, d_n)" />（<InlineMath math="d_i" /> はモニック、<InlineMath math="d_1 \mid \cdots \mid d_n" />）とする。<InlineMath math="P, Q" /> は <InlineMath math="k[x]" /> 上で可逆なので <InlineMath math="L[x]" /> 上でも可逆であり、<InlineMath math="k[x]" /> での整除関係は <InlineMath math="L[x]" /> でも成り立つ。よってこれは <InlineMath math="L[x]" /> 上のスミス標準形でもあり、スミス標準形の一意性（Proposition 11.2-1）から、<InlineMath math="A" /> の <InlineMath math="L" /> 上の不変因子は <InlineMath math="k" /> 上の不変因子と一致する。<InlineMath math="B" /> についても同様である。</p>
                        <p className="mt-4"><InlineMath math="A" /> と <InlineMath math="B" /> が <InlineMath math="L" /> 上で相似なら、Theorem 11.5-1 より <InlineMath math="L" /> 上の不変因子が一致するので、<InlineMath math="k" /> 上の不変因子も一致する。再び Theorem 11.5-1 より <InlineMath math="A" /> と <InlineMath math="B" /> は <InlineMath math="k" /> 上で相似である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="11" number={10}>
                    <p>体 <InlineMath math="k" /> 上の正方行列 <InlineMath math="A" /> が <InlineMath math="k" /> 上で対角化可能であることと、<InlineMath math="A" /> の最小多項式が <InlineMath math="k" /> 上の相異なる 1 次式の積に分解することは同値であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>最小多項式を <InlineMath math="m_A" /> とする（Corollary 11.5-1 より最後の不変因子 <InlineMath math="d_k" />）。</p>
                        <p className="mt-4"><InlineMath math="m_A = (x - \lambda_1) \cdots (x - \lambda_s)" />（<InlineMath math="\lambda_j" /> は相異なる）とする。<InlineMath math="V_A" /> の素因子 <InlineMath math="p^e" /> は、ある不変因子 <InlineMath math="d_i" /> の素元冪因子であり、<InlineMath math="d_i \mid d_k = m_A" /> なので <InlineMath math="p^e \mid m_A" /> である。<InlineMath math="m_A" /> は相異なる 1 次式の積なので、<InlineMath math="p = x - \lambda_j" />、<InlineMath math="e = 1" /> である。Theorem 11.3-2 より <InlineMath math="\displaystyle V_A \cong \bigoplus_i k[x]/(x - \mu_i)" /> であり、各成分は 1 次元で <InlineMath math="x" /> は <InlineMath math="\mu_i" /> 倍として作用する。この分解に沿った基底をとると <InlineMath math="A" /> は <InlineMath math="\mathrm{diag}(\mu_1, \ldots, \mu_n)" /> に相似である。</p>
                        <p className="mt-4">逆に <InlineMath math="A = PDP^{-1}" />（<InlineMath math="D" /> は対角行列）とし、<InlineMath math="D" /> の相異なる対角成分を <InlineMath math="\mu_1, \ldots, \mu_s" />、<InlineMath math="\displaystyle f = \prod_j (x - \mu_j)" /> とおく。<InlineMath math="f(D)" /> の各対角成分は <InlineMath math="f(\mu_i) = 0" /> なので <InlineMath math="f(A) = Pf(D)P^{-1} = 0" /> であり、<InlineMath math="m_A \mid f" /> である（Corollary 11.5-1 の証明）。<InlineMath math="k[x]" /> は UFD なので、<InlineMath math="m_A" /> は <InlineMath math="f" /> の既約因子 <InlineMath math="x - \mu_j" /> の一部の積であり、相異なる 1 次式の積である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
