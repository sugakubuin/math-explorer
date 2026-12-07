import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_10_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>有限次拡大 <InlineMath math="K/F" /> がガロア拡大であることの定義を述べよ。また <InlineMath math="\mathbb{Q}(\sqrt[4]{2})/\mathbb{Q}" /> がガロア拡大でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\mathrm{Aut}(K/F)| = [K : F]" /> となるとき、<InlineMath math="K/F" /> をガロア拡大という（Definition 5.1-2）。</p>
                        <p className="mt-4"><InlineMath math="\theta = \sqrt[4]{2}" />（正の実数）とする。<InlineMath math="x^4 - 2" /> はアイゼンシュタインの判定法で既約なので <InlineMath math="[\mathbb{Q}(\theta) : \mathbb{Q}] = 4" /> である。<InlineMath math="\sigma \in \mathrm{Aut}(\mathbb{Q}(\theta)/\mathbb{Q})" /> について、<InlineMath math="\sigma(\theta)" /> は <InlineMath math="x^4 - 2" /> の根で（Proposition 5.1-1 (1)）、<InlineMath math="\mathbb{Q}(\theta) \subset \mathbb{R}" /> に属するので <InlineMath math="\pm\theta" /> のどちらかである。<InlineMath math="\sigma" /> は <InlineMath math="\sigma(\theta)" /> で決まる（Proposition 5.1-1 (2)）ので、<InlineMath math="|\mathrm{Aut}(\mathbb{Q}(\theta)/\mathbb{Q})| \leq 2 < 4" /> であり、ガロア拡大でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>体 <InlineMath math="K" /> の自己同型の集合 <InlineMath math="H" /> の固定体の定義を述べよ。また <InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> の自己同型 <InlineMath math="\sigma" />（<InlineMath math="\sqrt{2} \mapsto -\sqrt{2}" />、<InlineMath math="\sqrt{3} \mapsto \sqrt{3}" />）について、<InlineMath math="H = \{\mathrm{id}, \sigma\}" /> の固定体を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K^H = \{a \in K \mid \text{すべての } \sigma \in H \text{ で } \sigma(a) = a\}" /> を <InlineMath math="H" /> の固定体という（Definition 5.2-1）。</p>
                        <p className="mt-4"><InlineMath math="1, \sqrt{2}, \sqrt{3}, \sqrt{6}" /> は <InlineMath math="K" /> の <InlineMath math="\mathbb{Q}" /> 上の基底であり、<InlineMath math="\sigma" /> はそれぞれを <InlineMath math="1, -\sqrt{2}, \sqrt{3}, -\sqrt{6}" /> に移す。よって</p>
                        <BlockMath math="\sigma(a + b\sqrt{2} + c\sqrt{3} + d\sqrt{6}) = a - b\sqrt{2} + c\sqrt{3} - d\sqrt{6}" />
                        <p>であり、これが元の元に等しいのは <InlineMath math="b = d = 0" /> のときである。よって <InlineMath math="K^H = \mathbb{Q}(\sqrt{3})" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>ガロアの基本定理の主張（中間体と部分群の対応）を述べよ。また <InlineMath math="x^3 - 2" /> の <InlineMath math="\mathbb{Q}" /> 上の分解体 <InlineMath math="K" /> について、<InlineMath math="K/\mathbb{Q}" /> の中間体（<InlineMath math="\mathbb{Q}" /> と <InlineMath math="K" /> を含む）の個数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とする。<InlineMath math="H \mapsto K^H" /> と <InlineMath math="E \mapsto \mathrm{Gal}(K/E)" /> は、<InlineMath math="G" /> の部分群全体と中間体全体の間の互いに逆な全単射であり、包含関係を逆転させ、<InlineMath math="[K : E] = |H|" />、<InlineMath math="[E : F] = [G : H]" /> を満たす（Theorem 5.3-1）。</p>
                        <p className="mt-4"><InlineMath math="\mathrm{Gal}(K/\mathbb{Q}) \cong S_3" />（Example 5.1-4）であり、<InlineMath math="S_3" /> の部分群は、自明な群、位数 2 の部分群 3 個、<InlineMath math="A_3" />、<InlineMath math="S_3" /> の 6 個である。よって中間体は 6 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="K = \mathbb{Q}(\sqrt{2}, i)" /> とする。<InlineMath math="\mathrm{Gal}(K/\mathbb{Q})" /> を求め、<InlineMath math="K/\mathbb{Q}" /> の中間体をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K" /> は分離多項式 <InlineMath math="(x^2 - 2)(x^2 + 1)" /> の分解体なので、ガロア拡大である（Proposition 5.1-2）。<InlineMath math="\mathbb{Q}(\sqrt{2}) \subset \mathbb{R}" /> は <InlineMath math="i" /> を含まないので <InlineMath math="[K : \mathbb{Q}] = 4" /> である。各元 <InlineMath math="\sigma" /> は <InlineMath math="\sqrt{2} \mapsto \pm\sqrt{2}" />、<InlineMath math="i \mapsto \pm i" /> で決まり（Proposition 5.1-1）、候補は 4 通りで、<InlineMath math="|G| = 4" /> なのですべてが実現する。</p>
                        <p className="mt-4"><InlineMath math="\sigma" />（<InlineMath math="\sqrt{2} \mapsto -\sqrt{2}" />、<InlineMath math="i \mapsto i" />）と <InlineMath math="\tau" />（<InlineMath math="\sqrt{2} \mapsto \sqrt{2}" />、<InlineMath math="i \mapsto -i" />）とすると、<InlineMath math="G = \{\mathrm{id}, \sigma, \tau, \sigma\tau\}" /> で、どの元も 2 乗すると恒等写像になるので <InlineMath math="G \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                        <p className="mt-4">位数 2 の部分群は 3 個で、それぞれの固定体は次数 <InlineMath math="[G : H] = 2" /> の中間体である（Theorem 5.3-1 (3)）。<InlineMath math="\sigma" /> は <InlineMath math="i" /> を、<InlineMath math="\tau" /> は <InlineMath math="\sqrt{2}" /> を、<InlineMath math="\sigma\tau" /> は <InlineMath math="\sqrt{2}\,i" />（<InlineMath math="(-\sqrt{2})(-i) = \sqrt{2}\,i" />）を固定するので、</p>
                        <BlockMath math="\begin{aligned} K^{\langle\sigma\rangle} &= \mathbb{Q}(i), \\ K^{\langle\tau\rangle} &= \mathbb{Q}(\sqrt{2}), \\ K^{\langle\sigma\tau\rangle} &= \mathbb{Q}(\sqrt{-2}) \end{aligned}" />
                        <p>である（いずれも次数 2 の体を含み、次数が等しいので一致する）。これに <InlineMath math="\mathbb{Q}" /> と <InlineMath math="K" /> を加えた 5 個が中間体のすべてである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="f = x^4 - 4x^2 + 2" />、<InlineMath math="\alpha = \sqrt{2 + \sqrt{2}}" /> とする。<InlineMath math="\mathbb{Q}(\alpha)" /> は <InlineMath math="f" /> の <InlineMath math="\mathbb{Q}" /> 上の分解体であり、<InlineMath math="f" /> は既約であることを用いてよい。<InlineMath math="\mathrm{Gal}(\mathbb{Q}(\alpha)/\mathbb{Q})" /> が位数 4 の巡回群であることを示し、中間体をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K = \mathbb{Q}(\alpha)" />、<InlineMath math="\beta = \sqrt{2 - \sqrt{2}}" /> とする。<InlineMath math="\alpha\beta = \sqrt{2}" /> であり、<InlineMath math="f" /> の根は <InlineMath math="\pm\alpha, \pm\beta" /> である。<InlineMath math="f" /> は既約で重根をもたないので、<InlineMath math="K/\mathbb{Q}" /> はガロア拡大で <InlineMath math="|G| = 4" /> であり、<InlineMath math="G" /> は根に推移的に作用する（Proposition 5.5-1）。よって <InlineMath math="\sigma(\alpha) = \beta" /> となる <InlineMath math="\sigma \in G" /> がある。</p>
                        <p className="mt-4"><InlineMath math="\sqrt{2} = \alpha^2 - 2" /> なので <InlineMath math="\sigma(\sqrt{2}) = \beta^2 - 2 = -\sqrt{2}" /> である。<InlineMath math="\beta = \sqrt{2}/\alpha" /> より</p>
                        <BlockMath math="\sigma(\beta) = \frac{\sigma(\sqrt{2})}{\sigma(\alpha)} = \frac{-\sqrt{2}}{\beta} = -\alpha" />
                        <p>である。よって <InlineMath math="\sigma" /> は <InlineMath math="\alpha \mapsto \beta \mapsto -\alpha \mapsto -\beta \mapsto \alpha" /> と根を巡回させ、<InlineMath math="\sigma^2(\alpha) = -\alpha \neq \alpha" /> より <InlineMath math="\sigma" /> の位数は <InlineMath math="4" /> である。したがって <InlineMath math="G = \langle\sigma\rangle \cong \mathbb{Z}/4\mathbb{Z}" /> である。</p>
                        <p className="mt-4">巡回群 <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> の部分群は <InlineMath math="\{e\}" />、<InlineMath math="\langle\sigma^2\rangle" />、<InlineMath math="G" /> の 3 個である。<InlineMath math="\sigma^2(\alpha) = -\alpha" /> より <InlineMath math="\sigma^2" /> は <InlineMath math="\alpha^2" />、したがって <InlineMath math="\sqrt{2}" /> を固定する。<InlineMath math="[K^{\langle\sigma^2\rangle} : \mathbb{Q}] = 2" /> なので <InlineMath math="K^{\langle\sigma^2\rangle} = \mathbb{Q}(\sqrt{2})" /> である。よって中間体は <InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{Q}(\sqrt{2})" />、<InlineMath math="K" /> の 3 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\theta = \sqrt[3]{2}" />、<InlineMath math="K = \mathbb{Q}(\theta, \omega)" /> とし、<InlineMath math="\sigma, \tau \in \mathrm{Gal}(K/\mathbb{Q})" /> を <InlineMath math="\sigma(\theta) = \omega\theta" />、<InlineMath math="\sigma(\omega) = \omega" />、<InlineMath math="\tau" /> は複素共役の制限とする。<InlineMath math="\langle\tau\rangle" /> の固定体と <InlineMath math="\langle\sigma\tau\sigma^{-1}\rangle" /> の固定体を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\tau" /> は実数を固定するので <InlineMath math="\mathbb{Q}(\theta) \subset K^{\langle\tau\rangle}" /> である。Theorem 5.3-1 (3) より <InlineMath math="[K^{\langle\tau\rangle} : \mathbb{Q}] = [G : \langle\tau\rangle] = 6/2 = 3 = [\mathbb{Q}(\theta) : \mathbb{Q}]" /> なので、<InlineMath math="K^{\langle\tau\rangle} = \mathbb{Q}(\theta)" /> である。</p>
                        <p className="mt-4">Proposition 5.3-1 (3) より</p>
                        <BlockMath math="K^{\langle\sigma\tau\sigma^{-1}\rangle} = \sigma(K^{\langle\tau\rangle}) = \sigma(\mathbb{Q}(\theta)) = \mathbb{Q}(\omega\theta)" />
                        <p>である。検算すると、<InlineMath math="\sigma^{-1}(\omega\theta) = \theta" />、<InlineMath math="\tau(\theta) = \theta" />、<InlineMath math="\sigma(\theta) = \omega\theta" /> より、<InlineMath math="\sigma\tau\sigma^{-1}" /> は確かに <InlineMath math="\omega\theta" /> を固定する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="K = \mathbb{Q}(t)" /> を有理関数体とし、<InlineMath math="\rho" /> を <InlineMath math="\rho(f(t)) = f(-t)" /> で定まる <InlineMath math="K" /> の自己同型とする。<InlineMath math="H = \{\mathrm{id}, \rho\}" /> の固定体は <InlineMath math="\mathbb{Q}(t^2)" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\rho(t^2) = (-t)^2 = t^2" /> なので <InlineMath math="E = \mathbb{Q}(t^2) \subset K^H" /> である。<InlineMath math="t" /> は <InlineMath math="E[x]" /> の多項式 <InlineMath math="x^2 - t^2" /> の根で、<InlineMath math="K = E(t)" /> なので <InlineMath math="[K : E] \leq 2" /> である。一方、アルティンの定理（Theorem 5.2-1）より <InlineMath math="[K : K^H] = |H| = 2" /> である。</p>
                        <BlockMath math="2 = [K : K^H] \leq [K : E] \leq 2" />
                        <p>より <InlineMath math="[K^H : E] = 1" />（連鎖律）、すなわち <InlineMath math="K^H = \mathbb{Q}(t^2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={8}>
                    <p>拡大 <InlineMath math="\mathbb{Q}(i)/\mathbb{Q}" /> において、<InlineMath math="\alpha = a + bi" />（<InlineMath math="a, b \in \mathbb{Q}" />）の共役が正規基底となるための <InlineMath math="a, b" /> の条件を求めよ。</p>
                    <ExerciseSolution>
                        <p>共役は <InlineMath math="a + bi" /> と <InlineMath math="a - bi" /> である。基底 <InlineMath math="1, i" /> に関する座標を並べた行列式は次のようになる。</p>
                        <BlockMath math="\det \begin{pmatrix} a & a \\ b & -b \end{pmatrix} = -2ab" />
                        <p>2個の元が基底となる条件は行列式が <InlineMath math="0" /> でないことなので、<InlineMath math="a \neq 0" /> かつ <InlineMath math="b \neq 0" /> である（Definition 5.7-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="G = \mathrm{Gal}(K/F)" />、<InlineMath math="\alpha \in K" /> とする。次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle P(x) = \prod_{\sigma \in G}(x - \sigma(\alpha))" /> は <InlineMath math="F[x]" /> に属する。</p>
                    <p className="mt-2">(2) <InlineMath math="K = F(\alpha)" /> であるための必要十分条件は、<InlineMath math="\sigma(\alpha)" />（<InlineMath math="\sigma \in G" />）がすべて相異なることである。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\tau \in G" /> を <InlineMath math="P" /> の係数に施した多項式を <InlineMath math="\tau P" /> とすると、</p>
                        <BlockMath math="\tau P(x) = \prod_{\sigma \in G}(x - \tau\sigma(\alpha))" />
                        <p>である。<InlineMath math="\sigma \mapsto \tau\sigma" /> は <InlineMath math="G" /> の全単射なので <InlineMath math="\tau P = P" /> であり、<InlineMath math="P" /> の係数は <InlineMath math="G" /> のすべての元で固定される。Theorem 5.2-2 (2) より <InlineMath math="K^G = F" /> なので、<InlineMath math="P \in F[x]" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="H = \mathrm{Gal}(K/F(\alpha))" /> は <InlineMath math="\alpha" /> を固定する <InlineMath math="\sigma \in G" /> 全体である（<InlineMath math="F(\alpha)" /> の元は <InlineMath math="\alpha" /> の <InlineMath math="F" /> 係数の有理式）。ガロアの基本定理（Theorem 5.3-1）より、<InlineMath math="F(\alpha) = K" /> と <InlineMath math="H = \{\mathrm{id}\}" /> は同値である。</p>
                        <p className="mt-4"><InlineMath math="\sigma(\alpha)" /> がすべて相異なるとする。<InlineMath math="\sigma \in H" /> なら <InlineMath math="\sigma(\alpha) = \alpha = \mathrm{id}(\alpha)" /> なので <InlineMath math="\sigma = \mathrm{id}" /> であり、<InlineMath math="H = \{\mathrm{id}\}" />、よって <InlineMath math="K = F(\alpha)" /> である。</p>
                        <p className="mt-4">逆に <InlineMath math="K = F(\alpha)" /> とし、<InlineMath math="\sigma(\alpha) = \tau(\alpha)" /> とする。<InlineMath math="\tau^{-1}\sigma" /> は <InlineMath math="\alpha" /> を固定するので <InlineMath math="\tau^{-1}\sigma \in H = \{\mathrm{id}\}" />、すなわち <InlineMath math="\sigma = \tau" /> である。よって <InlineMath math="\sigma(\alpha)" /> は相異なる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="K/F" /> がガロア拡大で <InlineMath math="\mathrm{Gal}(K/F)" /> がアーベル群なら、すべての中間体 <InlineMath math="E" /> について <InlineMath math="E/F" /> はガロア拡大であり、<InlineMath math="\mathrm{Gal}(E/F)" /> もアーベル群である。</p>
                    <p className="mt-2">(2) <InlineMath math="x^3 - 2" /> の <InlineMath math="\mathbb{Q}" /> 上の分解体 <InlineMath math="K = \mathbb{Q}(\sqrt[3]{2}, \omega)" /> の中間体 <InlineMath math="E" /> のうち、<InlineMath math="E/\mathbb{Q}" /> がガロア拡大となるものは <InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{Q}(\omega)" />、<InlineMath math="K" /> の 3 つだけである。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="G = \mathrm{Gal}(K/F)" />、<InlineMath math="H = \mathrm{Gal}(K/E)" /> とする。<InlineMath math="G" /> はアーベル群なので、すべての <InlineMath math="\sigma \in G" /> について <InlineMath math="\sigma H\sigma^{-1} = H" /> であり、<InlineMath math="H" /> は正規部分群である。Theorem 5.4-1 より <InlineMath math="E/F" /> は正規拡大かつガロア拡大で、<InlineMath math="\mathrm{Gal}(E/F) \cong G/H" /> である。アーベル群の商群はアーベル群なので、<InlineMath math="\mathrm{Gal}(E/F)" /> はアーベル群である。</p>
                        <p className="mt-4">(2) <InlineMath math="G = \mathrm{Gal}(K/\mathbb{Q}) \cong S_3" /> である（Example 5.1-4）。Theorem 5.4-1 より、<InlineMath math="E/\mathbb{Q}" /> がガロア拡大であることと、<InlineMath math="\mathrm{Gal}(K/E)" /> が <InlineMath math="G" /> の正規部分群であることは同値である（ガロア拡大は正規拡大であり、逆も同定理の (2) による）。<InlineMath math="S_3" /> の正規部分群は <InlineMath math="\{e\}" />、<InlineMath math="A_3" />、<InlineMath math="S_3" /> であり、位数 2 の部分群 <InlineMath math="\{e, (1\,2)\}" /> などは <InlineMath math="(1\,3)(1\,2)(1\,3) = (2\,3)" /> により正規でない。</p>
                        <p className="mt-4"><InlineMath math="\{e\}" /> と <InlineMath math="G" /> にはそれぞれ <InlineMath math="K" /> と <InlineMath math="\mathbb{Q}" /> が対応する。<InlineMath math="A_3" /> は位数 3 の元 <InlineMath math="\sigma" />（<InlineMath math="\theta \mapsto \omega\theta" />、<InlineMath math="\omega \mapsto \omega" />）で生成され、<InlineMath math="\sigma" /> は <InlineMath math="\omega" /> を固定する。<InlineMath math="[K^{A_3} : \mathbb{Q}] = [G : A_3] = 2 = [\mathbb{Q}(\omega) : \mathbb{Q}]" /> より <InlineMath math="K^{A_3} = \mathbb{Q}(\omega)" /> である。よって主張が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={11}>
                    <p>体 <InlineMath math="M" /> の部分体 <InlineMath math="K_1, K_2" /> がともに <InlineMath math="F" /> を含み、<InlineMath math="K_1/F" />、<InlineMath math="K_2/F" /> がともにガロア拡大であるとする。次を証明せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="K_1K_2/F" /> はガロア拡大であり、<InlineMath math="\sigma \mapsto (\sigma|_{K_1}, \sigma|_{K_2})" /> は単射準同型 <InlineMath math="\mathrm{Gal}(K_1K_2/F) \to \mathrm{Gal}(K_1/F) \times \mathrm{Gal}(K_2/F)" /> である。</p>
                    <p className="mt-2">(2) <InlineMath math="K_1 \cap K_2 = F" /> なら、(1) の写像は同型である。</p>
                    <ExerciseSolution>
                        <p>(1) Theorem 5.2-2 (4) より、<InlineMath math="K_i" /> は分離多項式 <InlineMath math="f_i \in F[x]" /> の分解体である。<InlineMath math="f_1f_2" /> の相異なるモニック既約因子の積を <InlineMath math="g" /> とする。各既約因子は <InlineMath math="f_1" /> または <InlineMath math="f_2" /> の約数なので重根をもたず、相異なるモニック既約多項式は共通の根をもたない（Theorem 1.3-1 (3)）ので、<InlineMath math="g" /> は分離的である。<InlineMath math="g" /> の根全体は <InlineMath math="f_1f_2" /> の根全体と一致するので、<InlineMath math="K_1K_2" /> は <InlineMath math="g" /> の <InlineMath math="F" /> 上の分解体であり、Proposition 5.1-2 より <InlineMath math="K_1K_2/F" /> はガロア拡大である。</p>
                        <p className="mt-4"><InlineMath math="K_i" /> は <InlineMath math="K_1K_2/F" /> の中間体で、<InlineMath math="K_i/F" /> はガロア拡大なので正規拡大である（Theorem 5.2-2 (3)）。Theorem 5.4-1 より、制限 <InlineMath math="\sigma \mapsto \sigma|_{K_i}" /> は全射準同型 <InlineMath math="\mathrm{Gal}(K_1K_2/F) \to \mathrm{Gal}(K_i/F)" /> を与える。よって (1) の写像は準同型である。<InlineMath math="\sigma|_{K_1}" /> と <InlineMath math="\sigma|_{K_2}" /> がともに恒等写像なら、<InlineMath math="\sigma" /> は <InlineMath math="K_1 \cup K_2" /> を固定し、それが生成する <InlineMath math="K_1K_2" /> 全体を固定するので <InlineMath math="\sigma = \mathrm{id}" /> である。よって単射である。</p>
                        <p className="mt-4">(2) 推進定理（Theorem 5.4-2）を <InlineMath math="K = K_1" />、<InlineMath math="L = K_2" /> に適用すると <InlineMath math="[K_1K_2 : K_2] = [K_1 : K_1 \cap K_2] = [K_1 : F]" /> である。連鎖律より</p>
                        <BlockMath math="[K_1K_2 : F] = [K_1 : F]\,[K_2 : F]" />
                        <p>であり、両辺はそれぞれ (1) の写像の始域と終域の位数である。単射で位数が等しいので、同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={12}>
                    <p><InlineMath math="K" /> を標数 <InlineMath math="p > 0" /> の体、<InlineMath math="L/K" /> を <InlineMath math="p" /> 次巡回拡大とする。このとき <InlineMath math="L = K(\alpha)" />、<InlineMath math="\alpha^p - \alpha \in K" /> となる <InlineMath math="\alpha" /> が存在することを証明せよ。（アルティン＝シュライアーの定理）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma" /> を生成元とする。<InlineMath math="-1 \in K" /> のトレースは <InlineMath math="p \cdot (-1) = 0" /> である。Theorem 5.6-2 より <InlineMath math="-1 = \alpha - \sigma(\alpha)" />、すなわち <InlineMath math="\sigma(\alpha) = \alpha + 1" /> となる <InlineMath math="\alpha \in L" /> がある。</p>
                        <p><InlineMath math="\sigma(\alpha) \neq \alpha" /> なので <InlineMath math="\alpha \notin K" /> である。<InlineMath math="[L : K] = p" /> は素数なので、<InlineMath math="L = K(\alpha)" /> となる。また標数 <InlineMath math="p" /> では <InlineMath math="(\alpha + 1)^p = \alpha^p + 1" /> なので、次が成り立つ。</p>
                        <BlockMath math="\sigma(\alpha^p - \alpha) = \alpha^p + 1 - \alpha - 1 = \alpha^p - \alpha" />
                        <p>よって <InlineMath math="\alpha^p - \alpha" /> は <InlineMath math="\sigma" /> で固定され、<InlineMath math="K" /> に属する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
