import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter10() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="10" number={1}>
                    <p><InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> から <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> への <InlineMath math="\mathbb{Z}" />-加群の準同型をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>準同型 <InlineMath math="f" /> は <InlineMath math="a = f(\bar{1})" /> で <InlineMath math="f(\bar{n}) = na" /> と決まり、<InlineMath math="4a = f(\bar{4}) = 0" /> が必要である。<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> で <InlineMath math="4a = 0" /> となるのは <InlineMath math="6 \mid 4a" />、すなわち <InlineMath math="3 \mid a" /> のときで、<InlineMath math="a \in \{\bar{0}, \bar{3}\}" /> である。逆に <InlineMath math="4a = 0" /> なら <InlineMath math="f(\bar{n}) = na" /> は well-defined な準同型である（Example 10.2-2 と同じ議論）。よって準同型は零写像と <InlineMath math="\bar{n} \mapsto \overline{3n}" /> の 2 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={2}>
                    <p><InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の元 <InlineMath math="\bar{8}" /> について、零化イデアル <InlineMath math="\mathrm{Ann}(\bar{8})" /> を求め、巡回部分加群 <InlineMath math="\mathbb{Z}\bar{8}" /> がどの <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> と同型か答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \cdot \bar{8} = \bar{0}" /> は <InlineMath math="12 \mid 8n" />、すなわち <InlineMath math="3 \mid 2n" />、すなわち <InlineMath math="3 \mid n" /> と同値なので、<InlineMath math="\mathrm{Ann}(\bar{8}) = 3\mathbb{Z}" /> である。Proposition 10.2-3 より <InlineMath math="\mathbb{Z}\bar{8} \cong \mathbb{Z}/3\mathbb{Z}" /> であり、実際 <InlineMath math="\mathbb{Z}\bar{8} = \{\bar{0}, \bar{8}, \bar{4}\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={3}>
                    <p><InlineMath math="T : \mathbb{R}^2 \to \mathbb{R}^2" /> を行列 <InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> の定める線形変換とする。<InlineMath math="\mathbb{R}[x]" />-加群 <InlineMath math="V_T" />（<InlineMath math="x \cdot v = Av" />）の部分加群をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>部分加群は <InlineMath math="T" />-不変部分空間である（Example 10.2-1）。<InlineMath math="0" /> と <InlineMath math="\mathbb{R}^2" /> は部分加群である。1 次元の <InlineMath math="T" />-不変部分空間 <InlineMath math="\mathbb{R}v" /> は固有ベクトル <InlineMath math="v" /> で張られる。固有多項式は <InlineMath math="(t - 1)^2" /> で、<InlineMath math="(A - E)v = 0" /> は <InlineMath math="v_2 = 0" /> と同値なので、固有ベクトルは <InlineMath math="e_1" /> の <InlineMath math="0" /> でない倍だけである。よって部分加群は <InlineMath math="0" />、<InlineMath math="\mathbb{R}e_1" />、<InlineMath math="\mathbb{R}^2" /> の 3 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="10" number={4}>
                    <p><InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Q}/\mathbb{Z}" /> について、すべての元 <InlineMath math="m" /> がある <InlineMath math="n \geq 1" /> で <InlineMath math="nm = 0" /> を満たすこと、および <InlineMath math="\mathbb{Q}/\mathbb{Z}" /> が有限生成でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="m = \overline{a/b}" />（<InlineMath math="b \geq 1" />）なら <InlineMath math="bm = \bar{a} = \bar{0}" /> である。有限個の元 <InlineMath math="\overline{a_i/b_i}" />（<InlineMath math="1 \leq i \leq k" />）で生成されるとし、<InlineMath math="b = b_1 \cdots b_k" /> とおく。生成される元は <InlineMath math="\overline{c/b}" />（<InlineMath math="c \in \mathbb{Z}" />）の形である。<InlineMath math="\overline{1/(2b)}" /> がこの形なら <InlineMath math="1/(2b) - c/b = (1 - 2c)/(2b) \in \mathbb{Z}" /> となるが、分子 <InlineMath math="1 - 2c" /> は奇数で分母 <InlineMath math="2b" /> は偶数なので整数にならない。よって有限生成でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={5}>
                    <p><InlineMath math="R" /> を可換環、<InlineMath math="M" /> を <InlineMath math="R" />-加群とする。写像 <InlineMath math="\Phi : \mathrm{Hom}_R(R, M) \to M" />、<InlineMath math="f \mapsto f(1)" /> は加法群の同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi(f + g) = f(1) + g(1)" /> なので準同型である。<InlineMath math="f(1) = 0" /> なら <InlineMath math="f(r) = f(r \cdot 1) = rf(1) = 0" /> なので単射である。<InlineMath math="m \in M" /> に対し <InlineMath math="f_m(r) = rm" /> は <InlineMath math="f_m(r + s) = rm + sm" />、<InlineMath math="f_m(sr) = s(rm)" /> を満たす準同型で、<InlineMath math="f_m(1) = m" /> なので全射である。これは <InlineMath math="R" /> が基底 <InlineMath math="\{1\}" /> の自由加群であることから、Proposition 10.3-2 によっても分かる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={6}>
                    <p>有限アーベル群の短完全系列 <InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" /> について <InlineMath math="|B| = |A| \cdot |C|" /> を示せ。また、位数 4 のアーベル群 <InlineMath math="B" /> で、<InlineMath math="A = C = \mathbb{Z}/2\mathbb{Z}" /> とする短完全系列をもつものをすべて挙げよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 10.5-1 より <InlineMath math="f(A) \cong A" />、<InlineMath math="C \cong B/f(A)" /> なので、ラグランジュの定理より <InlineMath math="|B| = |f(A)| \cdot |B/f(A)| = |A| \cdot |C|" /> である。</p>
                        <p className="mt-4">位数 4 のアーベル群は <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}" /> である。前者は Example 10.5-2 の系列をもつ。後者は包含 <InlineMath math="a \mapsto (a, 0)" /> と射影 <InlineMath math="(a, b) \mapsto b" /> による分裂する系列をもつ。よって両方である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={7}>
                    <p><InlineMath math="N = \mathbb{Z}(2, 4) \subset \mathbb{Z}^2" /> とする。<InlineMath math="\mathbb{Z}^2/N \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi : \mathbb{Z}^2 \to \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}" /> を <InlineMath math="\varphi(a, b) = (\bar{a}, b - 2a)" /> で定めると準同型である。<InlineMath math="(\bar{c}, d)" /> に対し <InlineMath math="\varphi(c, d + 2c) = (\bar{c}, d)" /> なので全射である。<InlineMath math="\varphi(a, b) = 0" /> は <InlineMath math="a = 2t" />、<InlineMath math="b = 2a = 4t" />（<InlineMath math="t \in \mathbb{Z}" />）と同値で、<InlineMath math="(a, b) = t(2, 4)" /> なので <InlineMath math="\ker\varphi = N" /> である。準同型定理（Theorem 10.2-1）より主張を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="10" number={8}>
                    <p><InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" /> を <InlineMath math="R" />-加群の短完全系列とする。次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="B" /> が有限生成ならば <InlineMath math="C" /> は有限生成である。</p>
                    <p className="mt-2">(2) <InlineMath math="A" /> と <InlineMath math="C" /> が有限生成ならば <InlineMath math="B" /> は有限生成である。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="B = Rb_1 + \cdots + Rb_n" /> とする。<InlineMath math="g" /> は全射なので、<InlineMath math="c \in C" /> は <InlineMath math="\displaystyle c = g(\sum_i r_i b_i) = \sum_i r_i g(b_i)" /> と書ける。よって <InlineMath math="C = Rg(b_1) + \cdots + Rg(b_n)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="A = Ra_1 + \cdots + Ra_k" />、<InlineMath math="C = Rc_1 + \cdots + Rc_l" /> とし、<InlineMath math="g(b_j) = c_j" /> となる <InlineMath math="b_j \in B" /> を選ぶ。<InlineMath math="b \in B" /> について <InlineMath math="\displaystyle g(b) = \sum_j s_j c_j" /> と書くと、<InlineMath math="\displaystyle g(b - \sum_j s_j b_j) = 0" /> なので、完全性より <InlineMath math="\displaystyle b - \sum_j s_j b_j = f(a)" /> となる <InlineMath math="\displaystyle a = \sum_i r_i a_i" /> がある。よって</p>
                        <BlockMath math="b = \sum_{i} r_i f(a_i) + \sum_{j} s_j b_j" />
                        <p>であり、<InlineMath math="B" /> は <InlineMath math="f(a_1), \ldots, f(a_k), b_1, \ldots, b_l" /> で生成される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={9}>
                    <p><InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Q}" /> の有限生成な部分加群は、すべて巡回加群であり、<InlineMath math="0" /> でなければ <InlineMath math="\mathbb{Z}" /> と同型であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N = \mathbb{Z}(a_1/b_1) + \cdots + \mathbb{Z}(a_k/b_k)" />（<InlineMath math="b_i \geq 1" />）とし、<InlineMath math="b = b_1 \cdots b_k" /> とおく。各生成元は <InlineMath math="a_i/b_i = (a_i b/b_i) \cdot (1/b)" /> で <InlineMath math="a_i b/b_i \in \mathbb{Z}" /> なので、<InlineMath math="N \subset \frac{1}{b}\mathbb{Z}" /> である。<InlineMath math="\psi : \frac{1}{b}\mathbb{Z} \to \mathbb{Z}" />、<InlineMath math="q \mapsto bq" /> は <InlineMath math="\mathbb{Z}" />-加群の同型である。<InlineMath math="\psi(N)" /> は <InlineMath math="\mathbb{Z}" /> の部分加群、すなわちイデアルなので、<InlineMath math="\mathbb{Z}" /> が PID であることから <InlineMath math="\psi(N) = d\mathbb{Z}" />（<InlineMath math="d \geq 0" />）と書ける。よって <InlineMath math="N = \mathbb{Z}(d/b)" /> は巡回加群である。<InlineMath math="N \neq 0" /> なら <InlineMath math="d \geq 1" /> で、<InlineMath math="n \mapsto n(d/b)" /> は <InlineMath math="\mathbb{Q}" /> が整域であることから単射なので、<InlineMath math="N \cong \mathbb{Z}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="10" number={10}>
                    <p><InlineMath math="R" />-加群の短完全系列 <InlineMath math="0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0" /> と <InlineMath math="0 \to A' \xrightarrow{f'} B' \xrightarrow{g'} C' \to 0" />、および準同型 <InlineMath math="\alpha : A \to A'" />、<InlineMath math="\beta : B \to B'" />、<InlineMath math="\gamma : C \to C'" /> が <InlineMath math="\beta \circ f = f' \circ \alpha" />、<InlineMath math="\gamma \circ g = g' \circ \beta" /> を満たすとする。<InlineMath math="\alpha" /> と <InlineMath math="\gamma" /> が同型ならば、<InlineMath math="\beta" /> も同型であることを証明せよ（短い五項補題）。</p>
                    <ExerciseSolution>
                        <p>単射性：<InlineMath math="\beta(b) = 0" /> とする。<InlineMath math="\gamma(g(b)) = g'(\beta(b)) = 0" /> で <InlineMath math="\gamma" /> は単射なので <InlineMath math="g(b) = 0" />、完全性より <InlineMath math="b = f(a)" /> と書ける。<InlineMath math="f'(\alpha(a)) = \beta(f(a)) = 0" /> で <InlineMath math="f'" /> は単射なので <InlineMath math="\alpha(a) = 0" />、<InlineMath math="\alpha" /> は単射なので <InlineMath math="a = 0" /> である。よって <InlineMath math="b = 0" /> である。</p>
                        <p className="mt-4">全射性：<InlineMath math="b' \in B'" /> をとる。<InlineMath math="\gamma" /> と <InlineMath math="g" /> は全射なので、<InlineMath math="g'(b') = \gamma(g(b))" /> となる <InlineMath math="b \in B" /> がある。<InlineMath math="g'(b' - \beta(b)) = g'(b') - \gamma(g(b)) = 0" /> なので、完全性より <InlineMath math="b' - \beta(b) = f'(a')" /> となる <InlineMath math="a' \in A'" /> がある。<InlineMath math="\alpha" /> は全射なので <InlineMath math="a' = \alpha(a)" /> と書け、</p>
                        <BlockMath math="b' = \beta(b) + f'(\alpha(a)) = \beta(b + f(a))" />
                        <p>である。よって <InlineMath math="\beta" /> は全射であり、同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
