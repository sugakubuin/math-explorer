import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_11_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p><InlineMath math="F = \mathbb{F}_2(t)" />、<InlineMath math="u^4 = t" /> とする。<InlineMath math="[F(u) : F]_s" /> と <InlineMath math="[F(u) : F]_i" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^4 - t = (x - u)^4" /> の根は <InlineMath math="u" /> だけなので <InlineMath math="[F(u) : F]_s = 1" /> である。<InlineMath math="x^4 - t" /> はアイゼンシュタインの判定法により既約なので <InlineMath math="[F(u) : F] = 4" /> で、<InlineMath math="[F(u) : F]_i = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="F = \mathbb{F}_5(t)" />、<InlineMath math="\alpha^{10} = t" /> とする。<InlineMath math="F(\alpha)/F" /> の分離次数と非分離次数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x^{10} - t" /> は既約で、<InlineMath math="g(y) = y^2 - t" /> により <InlineMath math="g(x^5)" /> と書ける。<InlineMath math="g" /> は分離的なので、分離次数は <InlineMath math="2" />、非分離次数は <InlineMath math="5" /> である（Lemma 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="F = \mathbb{F}_p(s, t)" />、<InlineMath math="K = F(s^{1/p})" /> とする。<InlineMath math="K" /> は完全体か。</p>
                    <ExerciseSolution>
                        <p>完全体でない。<InlineMath math="[F : F^p] = p^2" /> なので <InlineMath math="[K : K^p] = p^2 > 1" /> である（Theorem 2.1-1）。実際、<InlineMath math="t" /> は <InlineMath math="K" /> で <InlineMath math="p" /> 乗根をもたない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="F = \mathbb{F}_p(t)" />、<InlineMath math="f = x^p - x - t" /> とする。<InlineMath math="f" /> の根 <InlineMath math="\alpha" /> について、<InlineMath math="F(\alpha)/F" /> が分離拡大であることを示し、分離次数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f' = -1" /> なので <InlineMath math="f" /> は重根をもたない。<InlineMath math="t \neq \wp(b)" />（<InlineMath math="b \in F" />）なので <InlineMath math="f" /> は既約である。よって <InlineMath math="F(\alpha)/F" /> は <InlineMath math="p" /> 次の分離拡大で、分離次数は <InlineMath math="p" /> である（Theorem 2.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="F = \mathbb{F}_p(t)" /> の代数閉包で、<InlineMath math="\beta = t^{1/p} + t" /> が完全閉包 <InlineMath math="F^{p^{-\infty}}" /> に属することを示し、<InlineMath math="\beta" /> の <InlineMath math="F" /> 上の最小多項式を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\beta^p = t + t^p \in F" /> なので完全閉包に属する。<InlineMath math="\beta \notin F" /> なので、最小多項式は <InlineMath math="x^p - (t^p + t)" /> である（Proposition 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="p" /> を奇素数、<InlineMath math="F = \mathbb{F}_p(t)" />、<InlineMath math="\alpha" /> を <InlineMath math="f = x^{2p} + x^p + t" /> の根とする。<InlineMath math="F(\alpha)/F" /> の分離部分を求め、分離次数と非分離次数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> は <InlineMath math="t" /> の 1 次式なので <InlineMath math="F" /> 上既約である。<InlineMath math="\beta = \alpha^p" /> は <InlineMath math="y^2 + y + t = 0" /> を満たし、この多項式は分離的である。分離部分は <InlineMath math="F(\beta)" /> で、分離次数は <InlineMath math="2" />、非分離次数は <InlineMath math="p" /> である（Theorem 2.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={7}>
                    <p>標数 <InlineMath math="p" /> の体の <InlineMath math="p^n" /> 次の純非分離拡大 <InlineMath math="K/F" /> について、すべての <InlineMath math="\alpha \in K" /> が <InlineMath math="\alpha^{p^n} \in F" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha" /> の最小多項式は <InlineMath math="x^{p^k} - a" />（<InlineMath math="a \in F" />）の形である（Proposition 2.3-1）。<InlineMath math="p^k = [F(\alpha) : F]" /> は <InlineMath math="p^n" /> 以下なので <InlineMath math="k \leq n" /> で、<InlineMath math="\alpha^{p^n} = a^{p^{n-k}} \in F" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>標数 <InlineMath math="p > 0" /> の体 <InlineMath math="F" /> の有限次拡大 <InlineMath math="K" /> で、<InlineMath math="[K : F]" /> が <InlineMath math="p" /> と互いに素なものは分離拡大であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="[K : F]_i" /> は <InlineMath math="p" /> の冪である（Corollary 2.2-1）。また <InlineMath math="[K : F] = [K : F]_s [K : F]_i" /> なので、<InlineMath math="[K : F]_i" /> は <InlineMath math="[K : F]" /> を割る。仮定により <InlineMath math="[K : F]_i = 1" /> で、<InlineMath math="[K : F]_s = [K : F]" /> である。よって <InlineMath math="K/F" /> は分離的である（Theorem 2.2-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={9}>
                    <p>標数 <InlineMath math="p" /> の体 <InlineMath math="F" /> の拡大体の元 <InlineMath math="\alpha, \beta" /> について、<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上分離的、<InlineMath math="\beta" /> は純非分離的とする。<InlineMath math="F(\alpha, \beta) = F(\alpha + \beta)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma = \alpha + \beta" /> とし、<InlineMath math="\beta^{p^n} \in F" /> となる <InlineMath math="n" /> をとる。<InlineMath math="\gamma^{p^n} = \alpha^{p^n} + \beta^{p^n}" /> なので <InlineMath math="\alpha^{p^n} \in F(\gamma)" /> である。<InlineMath math="E = F(\alpha^{p^n})" /> とすると、<InlineMath math="\alpha" /> は <InlineMath math="E" /> 上分離的で、しかも <InlineMath math="\alpha^{p^n} \in E" /> より純非分離的である。最小多項式は重根をもたず根が 1 つなので 1 次式で、<InlineMath math="\alpha \in E \subset F(\gamma)" /> である。よって <InlineMath math="\beta = \gamma - \alpha \in F(\gamma)" /> で、<InlineMath math="F(\alpha, \beta) \subset F(\gamma)" /> である。逆の包含は明らかである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="2" number={10}>
                    <p>標数 <InlineMath math="p > 0" /> の体 <InlineMath math="F" /> について、<InlineMath math="F" /> が完全体であることと、<InlineMath math="F" /> のすべての有限次拡大が分離拡大であることが同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F" /> が完全体とし、<InlineMath math="\alpha" /> を代数的な元、<InlineMath math="f" /> をその最小多項式とする。<InlineMath math="f" /> が分離的でなければ <InlineMath math="f(x) = g(x^p)" /> と書ける。係数はすべて <InlineMath math="p" /> 乗なので <InlineMath math="f = h^p" />（<InlineMath math="h \in F[x]" />）となり、既約性に反する。</p>
                        <p className="mt-2">逆に <InlineMath math="F" /> が完全体でなければ、<InlineMath math="F" /> の <InlineMath math="p" /> 乗でない元 <InlineMath math="a" /> がある。<InlineMath math="b^p = a" /> とすると <InlineMath math="b \notin F" /> で、<InlineMath math="b" /> は純非分離的である。最小多項式は <InlineMath math="x^p - a" /> で重根をもつので、<InlineMath math="F(b)/F" /> は分離的でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
