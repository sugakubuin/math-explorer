import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_16_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathbf{Set}" /> が表現可能であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>ある対象 <InlineMath math="A" /> と自然同型 <InlineMath math="\mathrm{Hom}(A, -) \cong F" /> が存在することである（Definition 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>米田の補題の主張を述べ、全単射を与える写像を書け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> を <InlineMath math="\mathcal{C}" /> の対象、<InlineMath math="F \colon \mathcal{C} \to \mathbf{Set}" /> を関手とするとき、<InlineMath math="\theta \mapsto \theta_A(\mathrm{id}_A)" /> は全単射 <InlineMath math="\mathrm{Nat}(\mathrm{Hom}(A, -), F) \to F A" /> を与える（Theorem 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>アーベル群の圏の忘却関手 <InlineMath math="\mathbf{Ab} \to \mathbf{Set}" /> の表現対象と普遍元を答えよ。</p>
                    <ExerciseSolution>
                        <p>表現対象は <InlineMath math="\mathbb{Z}" />、普遍元は <InlineMath math="1 \in \mathbb{Z}" /> である。任意のアーベル群 <InlineMath math="M" /> と元 <InlineMath math="x" /> に対し、<InlineMath math="1" /> を <InlineMath math="x" /> に送る準同型 <InlineMath math="\mathbb{Z} \to M" /> がただ1つある（Definition 4.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathbf{Grp}" /> から <InlineMath math="\mathbf{Set}" /> への関手 <InlineMath math="F(G) = \{x \in G \mid x^2 = 1\}" /> が表現可能であることを示せ。射は準同型の制限で移す。</p>
                    <ExerciseSolution>
                        <p>準同型 <InlineMath math="\varphi" /> は <InlineMath math="x^2 = 1" /> を保つので、<InlineMath math="F" /> は関手である。準同型 <InlineMath math="f \colon \mathbb{Z}/2 \to G" /> は、生成元の像 <InlineMath math="x = f(1)" /> で決まり、<InlineMath math="x" /> は <InlineMath math="x^2 = 1" /> を満たす元なら任意にとれる。よって <InlineMath math="f \mapsto f(1)" /> は全単射 <InlineMath math="\mathrm{Hom}(\mathbb{Z}/2, G) \to F(G)" /> である。準同型 <InlineMath math="\varphi" /> について <InlineMath math="(\varphi f)(1) = \varphi(f(1))" /> なので自然である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>忘却関手 <InlineMath math="U \colon \mathbf{Ring} \to \mathbf{Set}" /> から自分自身への自然変換をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="U \cong \mathrm{Hom}(\mathbb{Z}[x], -)" /> である（Example 4.1-1）。米田の補題により、自然変換は <InlineMath math="U(\mathbb{Z}[x]) = \mathbb{Z}[x]" /> の元、すなわち整数係数多項式 <InlineMath math="p" /> と対応する。<InlineMath math="p" /> に対応する変換は、環 <InlineMath math="R" /> の元 <InlineMath math="a" /> を <InlineMath math="p(a)" /> に送る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="\mathbf{Set}" /> の関手 <InlineMath math="F(X) = X \times X" /> の表現対象を求め、対応する普遍元を書け。</p>
                    <ExerciseSolution>
                        <p>2点集合 <InlineMath math="2 = \{0, 1\}" /> が表現対象で、普遍元は <InlineMath math="(0, 1) \in 2 \times 2" /> である。任意の <InlineMath math="(x_0, x_1) \in X \times X" /> に対し、<InlineMath math="F f(0, 1) = (x_0, x_1)" /> となる写像は <InlineMath math="f(0) = x_0" />、<InlineMath math="f(1) = x_1" /> のただ1つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>群 <InlineMath math="G" /> を <InlineMath math="\mathbf{B}G" /> とみるとき、<InlineMath math="h_{\ast}" /> から <InlineMath math="h_{\ast}" /> への自然変換は何か。群の言葉で述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h_{\ast}" /> は右作用をもつ集合 <InlineMath math="G" /> であり、自然変換は右からの積と可換な写像 <InlineMath math="\theta \colon G \to G" />、すなわち <InlineMath math="\theta(x g) = \theta(x) g" /> を満たすものである。米田の補題により、<InlineMath math="\theta(x) = c x" />（<InlineMath math="c = \theta(1)" />）の形に限り、<InlineMath math="c \in G" /> は任意である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="F \colon \mathcal{C} \to \mathbf{Set}" /> が表現可能ならば、<InlineMath math="F" /> はモノ射を単射に送ることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F \cong h^A" /> とする。モノ射 <InlineMath math="m \colon X \to Y" /> について、<InlineMath math="h^A(m)" /> は <InlineMath math="f \mapsto m f" /> である。<InlineMath math="m f = m f'" /> ならば <InlineMath math="f = f'" /> なので、これは単射である。自然同型 <InlineMath math="\alpha \colon h^A \Rightarrow F" /> により <InlineMath math="F m = \alpha_Y\, h^A(m)\, \alpha_X^{-1}" /> となる。右辺は単射の合成なので、<InlineMath math="F m" /> は単射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>米田の補題を用いて、自然変換 <InlineMath math="\theta \colon h^A \Rightarrow h^B" /> に対応する射を <InlineMath math="g \colon B \to A" /> とするとき、<InlineMath math="\theta" /> が自然同型であることと <InlineMath math="g" /> が同型射であることは同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\theta" /> の成分は <InlineMath math="f \mapsto f g" /> である（Corollary 4.2-1）。<InlineMath math="g" /> が同型射ならば、<InlineMath math="e \mapsto e g^{-1}" /> が逆写像を与えるので、各成分は全単射である。</p>
                        <p>逆に <InlineMath math="\theta" /> が自然同型とする。成分 <InlineMath math="\theta_B" /> の全射性により、<InlineMath math="f g = \mathrm{id}_B" /> となる <InlineMath math="f \colon A \to B" /> がある。このとき <InlineMath math="\theta_A(g f) = g f g = g = \theta_A(\mathrm{id}_A)" /> である。<InlineMath math="\theta_A" /> は単射なので <InlineMath math="g f = \mathrm{id}_A" /> となる。よって <InlineMath math="g" /> は同型射である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>2つの関手 <InlineMath math="F, F' \colon \mathcal{C} \to \mathbf{Set}" /> がそれぞれ <InlineMath math="(A, u)" />、<InlineMath math="(A', u')" /> を普遍元にもつとする。自然変換 <InlineMath math="\tau \colon F \Rightarrow F'" /> に対し、<InlineMath math="(F' g)(u') = \tau_A(u)" /> を満たす射 <InlineMath math="g \colon A' \to A" /> がただ1つ存在し、<InlineMath math="\tau_X(F f(u)) = F'(f g)(u')" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(A', u')" /> の普遍性を、対象 <InlineMath math="A" /> と元 <InlineMath math="\tau_A(u) \in F' A" /> に適用すると、条件を満たす <InlineMath math="g" /> がただ1つある。次に <InlineMath math="f \colon A \to X" /> について、<InlineMath math="\tau" /> の自然性から次を得る。</p>
                        <BlockMath math="\begin{aligned} \tau_X(F f(u)) &= F' f(\tau_A(u)) \\ &= F' f(F' g(u')) \\ &= F'(f g)(u') \end{aligned}" />
                        <p><InlineMath math="F X" /> の任意の元は <InlineMath math="F f(u)" /> と書けるので、<InlineMath math="\tau" /> は <InlineMath math="g" /> で完全に定まる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
