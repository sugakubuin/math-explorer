import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_10_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>1 の原始 <InlineMath math="n" /> 乗根の定義を述べよ。また <InlineMath math="\mathbb{C}" /> における 1 の原始 6 乗根をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta^n = 1" /> を満たす <InlineMath math="\zeta" /> のうち、乗法群の元としての位数がちょうど <InlineMath math="n" /> であるものを、1 の原始 <InlineMath math="n" /> 乗根という（Definition 6.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{C}" /> の 1 の 6 乗根は <InlineMath math="\zeta_6^k = e^{2\pi ik/6}" />（<InlineMath math="k = 0, \ldots, 5" />）であり、その位数は <InlineMath math="6/\gcd(k, 6)" /> である。位数が 6 になるのは <InlineMath math="k = 1, 5" /> のときなので、原始 6 乗根は</p>
                        <BlockMath math="e^{\pm \pi i/3} = \frac{1 \pm \sqrt{3}\,i}{2}" />
                        <p>の 2 つである（<InlineMath math="\varphi(6) = 2" /> 個）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>円分多項式 <InlineMath math="\Phi_n(x)" /> の定義を述べよ。また <InlineMath math="\Phi_6(x)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Phi_n(x) = \prod (x - \zeta_n^k)" />（<InlineMath math="1 \leq k \leq n" />、<InlineMath math="\gcd(k, n) = 1" /> にわたる積）であり、根は 1 の原始 <InlineMath math="n" /> 乗根全体である（Definition 6.1-2）。</p>
                        <p className="mt-4">問題 6.1 より、</p>
                        <BlockMath math="\begin{aligned} \Phi_6(x) &= \Bigl(x - \tfrac{1 + \sqrt{3}i}{2}\Bigr)\Bigl(x - \tfrac{1 - \sqrt{3}i}{2}\Bigr) \\ &= x^2 - x + 1 \end{aligned}" />
                        <p>である。<InlineMath math="x^6 - 1 = \Phi_1\Phi_2\Phi_3\Phi_6" />（Proposition 6.1-2 (1)）と <InlineMath math="\Phi_1\Phi_2\Phi_3 = (x^2 - 1)(x^2 + x + 1)" /> からも確かめられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>正 <InlineMath math="n" /> 角形が定規とコンパスで作図できるための、オイラー関数 <InlineMath math="\varphi" /> を用いた必要十分条件を述べよ。また、正 15 角形、正 17 角形、正 18 角形、正 20 角形のそれぞれが作図可能かどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geq 3" /> について、正 <InlineMath math="n" /> 角形が作図可能であることと、<InlineMath math="\varphi(n)" /> が 2 の冪であることは同値である（Theorem 6.3-2）。</p>
                        <BlockMath math="\begin{aligned} \varphi(15) &= 2 \cdot 4 = 8, \quad \varphi(17) = 16, \\ \varphi(18) &= 1 \cdot 6 = 6, \quad \varphi(20) = 4 \cdot 2 = 8 \end{aligned}" />
                        <p>より、正 15 角形、正 17 角形、正 20 角形は作図可能で、正 18 角形は作図可能でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p>関係式 <InlineMath math="\displaystyle x^n - 1 = \prod_{d \mid n}\Phi_d(x)" /> を用いて、<InlineMath math="\Phi_{12}(x)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="12" /> の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> で、そのうち <InlineMath math="6" /> の約数は <InlineMath math="1, 2, 3, 6" /> である。Proposition 6.1-2 (1) を <InlineMath math="n = 12" /> と <InlineMath math="n = 6" /> に適用すると</p>
                        <BlockMath math="\frac{x^{12} - 1}{x^6 - 1} = \Phi_4(x)\,\Phi_{12}(x)" />
                        <p>である。左辺は <InlineMath math="x^6 + 1" /> であり、<InlineMath math="\Phi_4(x) = x^2 + 1" />（根は <InlineMath math="\pm i" />）なので</p>
                        <BlockMath math="\Phi_{12}(x) = \frac{x^6 + 1}{x^2 + 1} = x^4 - x^2 + 1" />
                        <p>である。次数は <InlineMath math="\varphi(12) = 4" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\mathrm{Gal}(\mathbb{Q}(\zeta_{12})/\mathbb{Q})" /> の構造を求め、<InlineMath math="\mathbb{Q}(\zeta_{12})" /> の 2 次部分体をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 6.2-1 より <InlineMath math="G = \mathrm{Gal}(\mathbb{Q}(\zeta_{12})/\mathbb{Q}) \cong (\mathbb{Z}/12\mathbb{Z})^\times = \{1, 5, 7, 11\}" /> である。<InlineMath math="5^2 = 25" />、<InlineMath math="7^2 = 49" />、<InlineMath math="11^2 = 121" /> はいずれも <InlineMath math="12" /> で割って <InlineMath math="1" /> 余るので、単位元以外の元の位数はすべて 2 であり、<InlineMath math="G \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                        <p className="mt-4">位数 2 の部分群は 3 個なので、ガロアの基本定理（Theorem 5.3-1）より 2 次部分体はちょうど 3 個ある。<InlineMath math="\zeta_{12} = e^{\pi i/6} = (\sqrt{3} + i)/2" /> であり、<InlineMath math="\zeta_{12}^3 = i" />、<InlineMath math="\zeta_{12}^2 = (1 + \sqrt{3}i)/2" /> より <InlineMath math="i" />、<InlineMath math="\sqrt{-3} = \sqrt{3}i" />、<InlineMath math="\sqrt{3} = 2\zeta_{12} - i" /> はすべて <InlineMath math="\mathbb{Q}(\zeta_{12})" /> に属する。よって</p>
                        <BlockMath math="\mathbb{Q}(i), \quad \mathbb{Q}(\sqrt{3}), \quad \mathbb{Q}(\sqrt{-3})" />
                        <p>は 2 次部分体であり、互いに異なるので、これらがすべてである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\zeta = \zeta_5" /> とし、<InlineMath math="g = \zeta - \zeta^2 - \zeta^3 + \zeta^4" /> とおく。<InlineMath math="g^2 = 5" /> を直接計算で示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \zeta + \zeta^4" />、<InlineMath math="B = \zeta^2 + \zeta^3" /> とおくと <InlineMath math="g = A - B" /> である。<InlineMath math="1 + \zeta + \zeta^2 + \zeta^3 + \zeta^4 = 0" /> より <InlineMath math="A + B = -1" /> であり、<InlineMath math="\zeta^5 = 1" /> を使うと</p>
                        <BlockMath math="\begin{aligned} AB &= \zeta^3 + \zeta^4 + \zeta^6 + \zeta^7 \\ &= \zeta^3 + \zeta^4 + \zeta + \zeta^2 = -1 \end{aligned}" />
                        <p>である。よって</p>
                        <BlockMath math="g^2 = (A + B)^2 - 4AB = 1 + 4 = 5" />
                        <p>である。<InlineMath math="1, 4" /> は法 <InlineMath math="5" /> の平方剰余、<InlineMath math="2, 3" /> は非剰余なので、<InlineMath math="g" /> は <InlineMath math="p = 5" /> のガウス和であり、これは <InlineMath math="g^2 = p^* = 5" />（Proposition 6.2-1）の確認になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="c = 2\cos(2\pi/7)" /> について <InlineMath math="[\mathbb{Q}(c) : \mathbb{Q}] = 3" /> を示し、正 7 角形が作図可能でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta = \zeta_7" /> とすると <InlineMath math="c = \zeta + \zeta^{-1}" /> である。<InlineMath math="\zeta" /> は <InlineMath math="\mathbb{Q}(c)[x]" /> の多項式</p>
                        <BlockMath math="x^2 - cx + 1 = (x - \zeta)(x - \zeta^{-1})" />
                        <p>の根なので <InlineMath math="[\mathbb{Q}(\zeta) : \mathbb{Q}(c)] \leq 2" /> である。<InlineMath math="\mathbb{Q}(c) \subset \mathbb{R}" /> で <InlineMath math="\zeta \notin \mathbb{R}" /> なので、この次数は <InlineMath math="2" /> である。Theorem 6.2-1 より <InlineMath math="[\mathbb{Q}(\zeta) : \mathbb{Q}] = \varphi(7) = 6" /> なので、連鎖律より <InlineMath math="[\mathbb{Q}(c) : \mathbb{Q}] = 3" /> である。</p>
                        <p className="mt-4">正 7 角形が作図できれば、頂点 <InlineMath math="\zeta" /> が作図可能となり、作図可能数は体をなすので <InlineMath math="c = \zeta + \bar{\zeta}" /> も作図可能である（Proposition 1.4-1 (2)）。しかし <InlineMath math="[\mathbb{Q}(c) : \mathbb{Q}] = 3" /> は 2 の冪でないので、Theorem 1.4-1 に反する。よって正 7 角形は作図可能でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="n \geq 3" /> について、<InlineMath math="\mathbb{Q}(\zeta_n + \zeta_n^{-1}) = \mathbb{Q}(\cos(2\pi/n))" /> は <InlineMath math="\mathbb{Q}" /> 上の次数 <InlineMath math="\varphi(n)/2" /> のガロア拡大であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta = \zeta_n" />、<InlineMath math="c = \zeta + \zeta^{-1} = 2\cos(2\pi/n)" /> とする。<InlineMath math="\mathbb{Q}(c) = \mathbb{Q}(\cos(2\pi/n))" /> は明らかである。</p>
                        <p className="mt-4">次数：<InlineMath math="\zeta" /> は <InlineMath math="x^2 - cx + 1 \in \mathbb{Q}(c)[x]" /> の根なので <InlineMath math="[\mathbb{Q}(\zeta) : \mathbb{Q}(c)] \leq 2" /> である。<InlineMath math="n \geq 3" /> なので <InlineMath math="\zeta \notin \mathbb{R}" /> であり、<InlineMath math="\mathbb{Q}(c) \subset \mathbb{R}" /> より次数は <InlineMath math="2" /> である。Theorem 6.2-1 と連鎖律より</p>
                        <BlockMath math="[\mathbb{Q}(c) : \mathbb{Q}] = \frac{\varphi(n)}{2}" />
                        <p>である。</p>
                        <p className="mt-4">ガロア性：<InlineMath math="\mathbb{Q}(\zeta)/\mathbb{Q}" /> はガロア拡大で、そのガロア群は <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" /> と同型なのでアーベル群である（Theorem 6.2-1）。アーベル群の部分群はすべて正規部分群なので、<InlineMath math="H = \mathrm{Gal}(\mathbb{Q}(\zeta)/\mathbb{Q}(c))" /> は正規部分群である。Theorem 5.4-1 より <InlineMath math="\mathbb{Q}(c)/\mathbb{Q}" /> はガロア拡大である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="n \geq 3" /> を奇数とする。<InlineMath math="\Phi_{2n}(x) = \Phi_n(-x)" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\zeta" /> を 1 の原始 <InlineMath math="n" /> 乗根とし、<InlineMath math="-\zeta" /> の位数を <InlineMath math="m" /> とする。<InlineMath math="(-\zeta)^{2n} = 1" /> より <InlineMath math="m \mid 2n" /> である。<InlineMath math="n" /> は奇数なので <InlineMath math="(-\zeta)^n = -1 \neq 1" /> である。<InlineMath math="(-\zeta)^m = 1" /> より <InlineMath math="\zeta^{2m} = 1" />、よって <InlineMath math="n \mid 2m" /> であり、<InlineMath math="n" /> は奇数なので <InlineMath math="n \mid m" /> である。<InlineMath math="m \mid 2n" />、<InlineMath math="n \mid m" />、<InlineMath math="m \neq n" /> より <InlineMath math="m = 2n" /> である。すなわち <InlineMath math="-\zeta" /> は 1 の原始 <InlineMath math="2n" /> 乗根である。</p>
                        <p className="mt-4"><InlineMath math="\zeta \mapsto -\zeta" /> は単射であり、原始 <InlineMath math="n" /> 乗根と原始 <InlineMath math="2n" /> 乗根の個数はそれぞれ <InlineMath math="\varphi(n)" /> と <InlineMath math="\varphi(2n) = \varphi(2)\varphi(n) = \varphi(n)" /> で等しい。よってこの写像は原始 <InlineMath math="n" /> 乗根全体から原始 <InlineMath math="2n" /> 乗根全体への全単射であり、Definition 6.1-2 より</p>
                        <BlockMath math="\begin{aligned} \Phi_{2n}(x) &= \prod_{\zeta}(x + \zeta) \\ &= (-1)^{\varphi(n)}\prod_{\zeta}(-x - \zeta) = (-1)^{\varphi(n)}\Phi_n(-x) \end{aligned}" />
                        <p>である（積は原始 <InlineMath math="n" /> 乗根 <InlineMath math="\zeta" /> 全体にわたる）。</p>
                        <p className="mt-4">最後に <InlineMath math="\varphi(n)" /> が偶数であることを示す。<InlineMath math="n \geq 3" /> なら、<InlineMath math="k \mapsto n - k" /> は <InlineMath math="n" /> と互いに素な <InlineMath math="1 \leq k \leq n" /> の集合の置換で、<InlineMath math="k = n - k" /> となるのは <InlineMath math="n = 2k" /> のときだけだが、<InlineMath math="n" /> は奇数なので起こらない。よってこの集合は 2 元ずつ組になり、<InlineMath math="\varphi(n)" /> は偶数である。したがって <InlineMath math="\Phi_{2n}(x) = \Phi_n(-x)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="k \geq 1" /> について <InlineMath math="2^k + 1" /> が素数なら、<InlineMath math="k" /> は 2 の冪であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k = 2^j m" />（<InlineMath math="j \geq 0" />、<InlineMath math="m" /> は奇数）と書き、<InlineMath math="m \geq 3" /> と仮定して矛盾を導く。<InlineMath math="a = 2^{2^j}" /> とおくと <InlineMath math="2^k + 1 = a^m + 1" /> である。<InlineMath math="m" /> は奇数なので</p>
                        <BlockMath math="a^m + 1 = (a + 1)(a^{m-1} - a^{m-2} + \cdots + 1)" />
                        <p>と因数分解でき、<InlineMath math="a + 1" /> は <InlineMath math="2^k + 1" /> を割り切る。<InlineMath math="a \geq 2" /> と <InlineMath math="m \geq 3" /> より</p>
                        <BlockMath math="1 < a + 1 < a^m + 1 = 2^k + 1" />
                        <p>なので、<InlineMath math="2^k + 1" /> は素数でない。これは矛盾である。よって <InlineMath math="m = 1" />、すなわち <InlineMath math="k = 2^j" /> である。</p>
                        <p className="mt-4">したがって、<InlineMath math="2^k + 1" /> の形の素数はフェルマー素数 <InlineMath math="2^{2^j} + 1" /> に限られ、Theorem 6.3-2 (3) の条件はこの形の素数で述べれば十分である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
