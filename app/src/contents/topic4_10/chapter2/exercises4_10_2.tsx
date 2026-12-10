import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_10_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>弱ホイットニー埋め込み定理と、強ホイットニー埋め込み定理の主張を、それぞれ述べよ。（Theorem 2.1-1, Theorem 2.2-1）</p>
                    <ExerciseSolution>
                        <p>弱ホイットニー埋め込み定理：<InlineMath math="m" /> 次元の滑らかな多様体（コンパクトとは限らないが、第2可算）は、<InlineMath math="\mathbb{R}^{2m+1}" /> に埋め込める（Theorem 2.1-1）。</p>
                        <p>強ホイットニー埋め込み定理：<InlineMath math="m" /> 次元の滑らかな多様体は、<InlineMath math="\mathbb{R}^{2m}" /> に埋め込める（Theorem 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>部分多様体 <InlineMath math="X \subset \mathbb{R}^N" /> の法束と、管状近傍の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="x \in X" /> における法空間を、<InlineMath math="\nu_x = (T_xX)^\perp \subset \mathbb{R}^N" />（<InlineMath math="T_xX" /> の直交補空間）で定め、その非交和 <InlineMath math="\nu(X) = \{(x, v) \mid x \in X, v \in \nu_x\}" /> を、<InlineMath math="X" /> の法束という（Definition 2.3-1）。</p>
                        <p><InlineMath math="X" /> の<b>管状近傍</b>とは、<InlineMath math="X" /> を含む開集合 <InlineMath math="U \subset \mathbb{R}^N" /> で、<InlineMath math="\nu(X)" /> の適当な開近傍（零切断を含む）との間に、<InlineMath math="X" /> を固定する微分同相をもつものである（Definition 2.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>ホイットニー近似定理の主張を述べよ。（Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M, N" /> を滑らかな多様体とする。任意の連続写像 <InlineMath math="f : M \to N" /> は、滑らかな写像にホモトピックである。さらに、<InlineMath math="f" /> が、閉集合 <InlineMath math="A \subset M" /> の近傍で滑らかならば、ホモトピーを <InlineMath math="A" /> 上で止めることができる（Theorem 2.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> の法束は自明であることを示し、<InlineMath math="S^n" /> の管状近傍を1つ与えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in S^n" /> で、<InlineMath math="T_xS^n = x^\perp" /> なので、<InlineMath math="\nu_x = \mathbb{R}x" /> である。写像 <InlineMath math="S^n \times \mathbb{R} \to \nu(S^n)" />、<InlineMath math="(x, t) \mapsto (x, tx)" /> は、ファイバーごとに線型同型な、ベクトル束の同型を与える。したがって、法束は自明である（Definition 2.3-1）。</p>
                        <p>管状近傍としては、<InlineMath math="U = \{ z \in \mathbb{R}^{n+1} \mid 0 < |z| \}" /> がとれる。実際、次の写像は、<InlineMath math="S^n" /> を固定する微分同相である（Definition 2.3-2）。</p>
                        <BlockMath math="S^n \times (-1, \infty) \to U, \quad (x, t) \mapsto (1 + t)x" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>円周 <InlineMath math="S^1 \subset \mathbb{R}^2" /> に対し、<InlineMath math="U = \mathbb{R}^2 \setminus \{0\}" /> 上の写像 <InlineMath math="r(z) = z / |z|" /> が、滑らかなレトラクションであることを確かめよ。さらに、<InlineMath math="r" /> の逆像 <InlineMath math="r^{-1}(x)" /> を求めよ。（Corollary 2.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z \ne 0" /> で、<InlineMath math="|z|" /> は滑らかで正なので、<InlineMath math="r" /> は滑らかである。<InlineMath math="r(z) \in S^1" /> で、<InlineMath math="z \in S^1" /> ならば <InlineMath math="|z| = 1" /> より <InlineMath math="r(z) = z" /> となる。したがって、<InlineMath math="r|_{S^1} = \mathrm{id}" /> で、<InlineMath math="r" /> は滑らかなレトラクションである。</p>
                        <p><InlineMath math="x \in S^1" /> に対し、<InlineMath math="r^{-1}(x) = \{tx \mid t > 0\}" /> は、<InlineMath math="x" /> を通る法線方向の開半直線である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>任意の連続写像 <InlineMath math="f : S^1 \to S^2" /> は、定値写像にホモトピックであることを示せ。</p>
                    <ExerciseSolution>
                        <p>ホイットニー近似定理（Theorem 2.4-1）により、<InlineMath math="f" /> は、滑らかな写像 <InlineMath math="g : S^1 \to S^2" /> にホモトピックである。<InlineMath math="\dim S^1 = 1 < 2 = \dim S^2" /> なので、<InlineMath math="g" /> は全射でない（Corollary 1.2-2）。そこで、<InlineMath math="p \in S^2 \setminus g(S^1)" /> をとる。</p>
                        <p><InlineMath math="S^2 \setminus \{p\}" /> は <InlineMath math="\mathbb{R}^2" /> と同相（立体射影）で、可縮である。したがって、<InlineMath math="g" /> は定値写像にホモトピックで、<InlineMath math="f \simeq g" /> から、<InlineMath math="f" /> も定値写像にホモトピックである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="f : M \to \mathbb{R}^N" /> をはめ込みとする。<InlineMath math="g_x(u, v) = \langle df_x(u), df_x(v) \rangle" /> が、<InlineMath math="M" /> 上のリーマン計量を定めることを示せ。（Proposition 2.5-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g_x" /> は、<InlineMath math="T_xM" /> 上の対称な双線型形式である。<InlineMath math="u \ne 0" /> のとき、<InlineMath math="f" /> がはめ込みなので <InlineMath math="df_x(u) \ne 0" /> で、<InlineMath math="g_x(u, u) = |df_x(u)|^2 > 0" /> となる。したがって、正定値である。</p>
                        <p>滑らかさは、局所座標 <InlineMath math="(x_1, \dots, x_m)" /> で、成分が次のように滑らかであることから従う。</p>
                        <BlockMath math="g_{ij} = \sum_{a=1}^N \frac{\partial f_a}{\partial x_i} \frac{\partial f_a}{\partial x_j}" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="M" /> をコンパクトな <InlineMath math="m" /> 次元多様体とし、<InlineMath math="f : M \to \mathbb{R}^n" /> を単射なはめ込み（<InlineMath math="n > 2m + 1" />）とする。このとき、ある単位ベクトル <InlineMath math="v" /> が存在して、<InlineMath math="v" /> に直交する超平面への射影 <InlineMath math="\pi_v \circ f" /> が、埋め込みになることを証明せよ。（Theorem 2.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Delta" /> を対角集合として、割線写像 <InlineMath math="s : M \times M \setminus \Delta \to S^{n-1}" /> と、接線写像 <InlineMath math="t : TM_1 \to S^{n-1}" /> を、次で定める（Definition 2.1-1）。ここで、<InlineMath math="TM_1" /> は、<InlineMath math="TM" /> の長さ1の接ベクトル全体（適当な計量による）である。</p>
                        <BlockMath math="\begin{aligned} s(x, y) &= \frac{f(x) - f(y)}{|f(x) - f(y)|}, \\ t(x, u) &= \frac{df_x(u)}{|df_x(u)|} \end{aligned}" />
                        <p>両者は滑らかで、定義域の次元は、それぞれ <InlineMath math="2m" /> と <InlineMath math="2m - 1" /> で、いずれも <InlineMath math="n - 1" /> より小さい（<InlineMath math="n > 2m + 1" />）。したがって、サードの定理により、像は <InlineMath math="S^{n-1}" /> で測度ゼロである（Lemma 2.1-2）。</p>
                        <p>測度ゼロの集合の和集合は、測度ゼロなので、<InlineMath math="S^{n-1}" /> に、<InlineMath math="s, t" /> の像のどちらにも属さない点 <InlineMath math="v" /> が存在する。<InlineMath math="s(y, x) = -s(x, y)" />、<InlineMath math="t(x, -u) = -t(x, u)" /> なので、<InlineMath math="-v" /> もどちらの像にも属さない。</p>
                        <p><InlineMath math="\pi_v" /> は、<InlineMath math="v" /> 方向を潰す線型射影である。<InlineMath math="\pi_v f(x) = \pi_v f(y)" /> となるのは、<InlineMath math="f(x) - f(y) \in \mathbb{R}v" /> のときで、これは <InlineMath math="s(x, y) = \pm v" /> を意味するので、起こらない。同様に、<InlineMath math="d(\pi_v f)_x(u) = 0" /> は <InlineMath math="df_x(u) \in \mathbb{R}v" /> を意味し、<InlineMath math="t(x, u) = \pm v" /> となるので、起こらない。したがって、<InlineMath math="\pi_v \circ f" /> は単射なはめ込みである。</p>
                        <p><InlineMath math="M" /> はコンパクトで、像はハウスドルフなので、単射なはめ込みは、像の上への同相を与え、埋め込みである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="X \subset \mathbb{R}^N" /> をコンパクトな部分多様体とする。<InlineMath math="\varepsilon > 0" /> が存在して、<InlineMath math="B_\varepsilon(X)" />（<InlineMath math="X" /> の <InlineMath math="\varepsilon" />-近傍）と滑らかなレトラクション <InlineMath math="r : B_\varepsilon(X) \to X" /> がある。このとき、滑らかな写像 <InlineMath math="f_0, f_1 : Y \to X" /> が、すべての <InlineMath math="y" /> で <InlineMath math="|f_0(y) - f_1(y)| < \varepsilon" /> を満たすならば、<InlineMath math="f_0" /> と <InlineMath math="f_1" /> は滑らかにホモトピックであることを証明せよ。（Theorem 2.3-1, Corollary 2.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H : Y \times [0, 1] \to \mathbb{R}^N" /> を、<InlineMath math="H(y, s) = (1 - s) f_0(y) + s f_1(y)" /> と定める。</p>
                        <p>各 <InlineMath math="y" /> で、<InlineMath math="|H(y, s) - f_0(y)| = s|f_1(y) - f_0(y)| < \varepsilon" /> で、<InlineMath math="f_0(y) \in X" /> なので、<InlineMath math="H(y, s) \in B_\varepsilon(X)" /> である。</p>
                        <p>したがって、<InlineMath math="G = r \circ H : Y \times [0, 1] \to X" /> が定義され、滑らかである。<InlineMath math="s = 0" /> では、<InlineMath math="G(y, 0) = r(f_0(y)) = f_0(y)" />（<InlineMath math="r|_X = \mathrm{id}" />）で、<InlineMath math="s = 1" /> では <InlineMath math="G(y, 1) = f_1(y)" /> となる。よって、<InlineMath math="G" /> は、<InlineMath math="f_0" /> と <InlineMath math="f_1" /> を結ぶ、滑らかなホモトピーである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>滑らかな多様体 <InlineMath math="M, N" /> に対し、滑らかな写像のホモトピー類（滑らかなホモトピーによる）の集合から、連続写像のホモトピー類の集合への自然な写像は、全単射であることを証明せよ。（Corollary 2.4-1）</p>
                    <ExerciseSolution>
                        <p>写像 <InlineMath math="\Phi : [M, N]_{\mathrm{smooth}} \to [M, N]_{\mathrm{cont}}" /> を、滑らかな写像のクラスを、連続写像としてのクラスに送ることで定める。滑らかなホモトピーは連続なホモトピーなので、<InlineMath math="\Phi" /> は、代表元によらず定まる。</p>
                        <p>全射性：連続写像 <InlineMath math="f" /> は、ホイットニー近似定理（Theorem 2.4-1）により、滑らかな写像 <InlineMath math="g" /> にホモトピックである。したがって、<InlineMath math="[f] = \Phi([g])" /> である。</p>
                        <p>単射性：滑らかな写像 <InlineMath math="g_0, g_1" /> が、連続写像として、ホモトピックであるとする。Theorem 2.4-2 により、<InlineMath math="g_0" /> と <InlineMath math="g_1" /> は、滑らかにホモトピックである。したがって、<InlineMath math="[g_0] = [g_1]" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
