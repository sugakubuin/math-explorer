import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_1_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>乗法群 <InlineMath math="\mathbb{R}_{>0}" /> 上の測度 <InlineMath math="\displaystyle \mu(E) = \displaystyle \int_E\frac{dx}{x}" /> が、左ハール測度であることを示せ。また、<InlineMath math="\mu([1, e])" /> と <InlineMath math="\mu([2, 6])" /> を求めよ。（Definition 2.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a \in \mathbb{R}_{>0}" /> に対し、<InlineMath math="aE = \{ax : x \in E\}" /> とする。<InlineMath math="y = ax" /> の置換で、<InlineMath math="\dfrac{dy}{y} = \dfrac{dx}{x}" /> なので、<InlineMath math="\displaystyle \mu(aE) = \displaystyle \int_{aE}\frac{dy}{y} = \int_E\frac{dx}{x} = \mu(E)" /> である。<InlineMath math="\mu" /> は、コンパクト集合上で有限で、零でない。よって、左ハール測度である（群は可換なので右ハール測度でもある）。</p>
                        <p><InlineMath math="\displaystyle \mu([1, e]) = \displaystyle \int_1^e\frac{dx}{x} = 1" />、<InlineMath math="\mu([2, 6]) = \ln6 - \ln2 = \ln3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>巡回群 <InlineMath math="\mathbb{Z}_4" /> の指標を <InlineMath math="\chi_k(x) = i^{kx}" />（<InlineMath math="k = 0, 1, 2, 3" />）とし、<InlineMath math="f = \delta_0 + \delta_1" /> のフーリエ変換 <InlineMath math="\displaystyle \hat{f}(k) = \displaystyle \sum_xf(x)\overline{\chi_k(x)}" /> を求めよ。プランシュレルの等式 <InlineMath math="\displaystyle \sum_k|\hat{f}(k)|^2 = 4\sum_x|f(x)|^2" /> を確かめ、反転公式で <InlineMath math="f(0)" /> を復元せよ。（Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\hat{f}(k) = 1 + i^{-k}" /> なので、<InlineMath math="\hat{f}(0) = 2" />、<InlineMath math="\hat{f}(1) = 1 - i" />、<InlineMath math="\hat{f}(2) = 0" />、<InlineMath math="\hat{f}(3) = 1 + i" /> である。</p>
                        <p><InlineMath math="\displaystyle \sum_k|\hat{f}(k)|^2 = 4 + 2 + 0 + 2 = 8" /> で、<InlineMath math="\displaystyle 4\displaystyle \sum_x|f(x)|^2 = 4\cdot2 = 8" /> と一致する。</p>
                        <p>反転公式 <InlineMath math="\displaystyle f(x) = \dfrac{1}{4}\displaystyle \sum_k\hat{f}(k)\chi_k(x)" /> に <InlineMath math="x = 0" /> を代入すると、<InlineMath math="f(0) = \dfrac{1}{4}(2 + (1 - i) + 0 + (1 + i)) = 1" /> となり、<InlineMath math="f(0) = 1" /> が復元される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\mathbb{Z}_3" /> 上の関数 <InlineMath math="f = (1, 1, 0)" />、<InlineMath math="g = (0, 1, 1)" />（値を <InlineMath math="x = 0, 1, 2" /> の順に並べたもの）のたたみ込み <InlineMath math="\displaystyle f * g(x) = \displaystyle \sum_yf(y)g(x - y)" /> を求め、<InlineMath math="\omega = e^{2\pi i/3}" />、<InlineMath math="\chi_1(x) = \omega^x" /> に対して、<InlineMath math="\widehat{f * g}(\chi_1) = \hat{f}(\chi_1)\hat{g}(\chi_1)" /> を確かめよ。（Proposition 2.3-2）</p>
                    <ExerciseSolution>
                        <p>定義から、<InlineMath math="f * g(0) = f(0)g(0) + f(1)g(2) + f(2)g(1) = 1" />、<InlineMath math="f * g(1) = f(0)g(1) + f(1)g(0) + f(2)g(2) = 1" />、<InlineMath math="f * g(2) = f(0)g(2) + f(1)g(1) + f(2)g(0) = 2" /> で、<InlineMath math="f * g = (1, 1, 2)" /> である。</p>
                        <p><InlineMath math="\bar{\omega} = \omega^2" /> なので、<InlineMath math="1 + \bar{\omega} + \bar{\omega}^2 = 0" /> である。<InlineMath math="\hat{f}(\chi_1) = 1 + \bar{\omega} = -\bar{\omega}^2" />、<InlineMath math="\hat{g}(\chi_1) = \bar{\omega} + \bar{\omega}^2 = -1" /> なので、積は <InlineMath math="\bar{\omega}^2" /> である。一方、<InlineMath math="\widehat{f * g}(\chi_1) = 1 + \bar{\omega} + 2\bar{\omega}^2 = (1 + \bar{\omega} + \bar{\omega}^2) + \bar{\omega}^2 = \bar{\omega}^2" /> で、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>集合 <InlineMath math="G = \{(a, b) : a > 0, b \in \mathbb{R}\}" /> に、積 <InlineMath math="(a, b)(a', b') = (aa', b + ab')" /> を入れた群を考える。測度 <InlineMath math="d\mu = \dfrac{da\,db}{a^2}" /> が左ハール測度であることを示し、右からの平行移動 <InlineMath math="(a, b) \mapsto (a, b)(c, d)" /> で <InlineMath math="\mu" /> がどう変わるかを調べて、モジュラー関数 <InlineMath math="\Delta(c, d)" /> を求めよ。（Proposition 2.1-1）</p>
                    <ExerciseSolution>
                        <p>左からの移動 <InlineMath math="L_{(c, d)} : (a, b) \mapsto (ca, d + cb)" /> のヤコビ行列は <InlineMath math="\begin{pmatrix}c & 0 \\ 0 & c\end{pmatrix}" /> で、ヤコビアンは <InlineMath math="c^2" /> である。したがって、<InlineMath math="a' = ca" /> に対し、<InlineMath math="\dfrac{da'\,db'}{a'^2} = \dfrac{c^2\,da\,db}{c^2a^2} = \dfrac{da\,db}{a^2}" /> で、<InlineMath math="\mu" /> は左不変である。</p>
                        <p>右からの移動 <InlineMath math="R_{(c, d)} : (a, b) \mapsto (ac, b + ad)" /> のヤコビ行列は <InlineMath math="\begin{pmatrix}c & 0 \\ d & 1\end{pmatrix}" /> で、ヤコビアンは <InlineMath math="c" /> である。したがって、<InlineMath math="\dfrac{da'\,db'}{a'^2} = \dfrac{c\,da\,db}{c^2a^2} = \dfrac{1}{c}\cdot\dfrac{da\,db}{a^2}" /> で、<InlineMath math="\mu(ER_{(c, d)}) = \dfrac{1}{c}\mu(E)" /> である。よって、<InlineMath math="\Delta(c, d) = \dfrac{1}{c}" /> で、<InlineMath math="\Delta \not\equiv 1" /> なので、この群は非ユニモジュラーである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="L^1(\mathbb{R})" /> には、たたみ込みに関する単位元が存在しないことを、リーマン＝ルベーグの補題を使って示せ。（Theorem 2.2-3、Proposition 2.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e \in L^1(\mathbb{R})" /> が、すべての <InlineMath math="f \in L^1" /> に対し <InlineMath math="e * f = f" /> を満たすとする。フーリエ変換をとると、Proposition 2.3-2 により、<InlineMath math="\hat{e}(\xi)\hat{f}(\xi) = \hat{f}(\xi)" /> である。<InlineMath math="f(x) = e^{-x^2}" /> をとると、<InlineMath math="\hat{f}" /> はどこでも <InlineMath math="0" /> でないので、すべての <InlineMath math="\xi" /> で <InlineMath math="\hat{e}(\xi) = 1" /> である。しかし、リーマン＝ルベーグの補題により、<InlineMath math="|\xi| \to \infty" /> で <InlineMath math="\hat{e}(\xi) \to 0" /> なので、矛盾する。よって、単位元は存在しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>ポアソンの和公式を、ガウス関数 <InlineMath math="f(x) = e^{-x^2}" />（<InlineMath math="n = 1" />）に適用した式 <InlineMath math="\displaystyle \sum_{m \in \mathbb{Z}}e^{-m^2} = \sqrt{\pi}\sum_{k \in \mathbb{Z}}e^{-\pi^2k^2}" /> について、両辺を小数第 5 位まで計算し、等号が成り立つことを確かめよ。（Theorem 2.4-4、Corollary 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = e^{-x^2}" /> のフーリエ変換は <InlineMath math="\hat{f}(\xi) = \sqrt{\pi}\,e^{-\xi^2/4}" /> なので、<InlineMath math="\hat{f}(2\pi k) = \sqrt{\pi}\,e^{-\pi^2k^2}" /> である。</p>
                        <p>左辺は、<InlineMath math="1 + 2(e^{-1} + e^{-4} + e^{-9} + \cdots) = 1 + 2(0.367879 + 0.018316 + 0.000123 + 0.000000) \approx 1.77264" /> である。右辺は、<InlineMath math="e^{-\pi^2} \approx 5.1723\times10^{-5}" /> なので、<InlineMath math="\sqrt{\pi}\,(1 + 2e^{-\pi^2} + \cdots) \approx 1.772454\times1.000103 \approx 1.77264" /> である。両辺は、小数第 5 位まで一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>位数 <InlineMath math="6" /> の非可換な有限群 <InlineMath math="G" /> について、既約ユニタリ表現の次元の組を決定せよ。ただし、<InlineMath math="G" /> が非可換であれば、次元が <InlineMath math="2" /> 以上の既約表現が存在することを使ってよい。（Corollary 2.5-1）</p>
                    <ExerciseSolution>
                        <p>既約表現の次元 <InlineMath math="d_\pi" /> は、自明表現の <InlineMath math="d = 1" /> を含み、<InlineMath math="\displaystyle \sum_\pi d_\pi^2 = |G| = 6" /> を満たす（Corollary 2.5-1）。非可換なので、次元が <InlineMath math="2" /> 以上の既約表現が存在する。<InlineMath math="d \ge 3" /> とすると <InlineMath math="d^2 \ge 9 > 6" /> なので、<InlineMath math="d = 2" /> で、<InlineMath math="2^2 = 4" /> である。残りの和は <InlineMath math="6 - 4 = 2" /> で、これは <InlineMath math="1^2 + 1^2" /> と書ける（自明表現を含む）。よって、次元の組は <InlineMath math="(1, 1, 2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>有限アーベル群 <InlineMath math="G" /> の指標全体を <InlineMath math="\hat{G}" /> とする。<InlineMath math="x \in G" /> に対し、次が成り立つことを証明せよ。ただし、<InlineMath math="\displaystyle \hat{f}(\chi) = \displaystyle \sum_xf(x)\overline{\chi(x)}" /> に対する反転公式 <InlineMath math="\displaystyle f(x) = \dfrac{1}{|G|}\displaystyle \sum_{\chi \in \hat{G}}\hat{f}(\chi)\chi(x)" /> を使ってよい。</p>
                    <BlockMath math="\sum_{\chi \in \hat{G}}\chi(x) = |G|\,\delta_{x, e}" />
                    <p>（Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = \delta_e" />（単位元 <InlineMath math="e" /> で <InlineMath math="1" />、他で <InlineMath math="0" />）とおく。<InlineMath math="\hat{f}(\chi) = \overline{\chi(e)} = 1" /> である。反転公式により、次を得る。</p>
                        <BlockMath math="\delta_{x, e} = f(x) = \frac{1}{|G|}\sum_{\chi \in \hat{G}}\chi(x)" />
                        <p>両辺に <InlineMath math="|G|" /> を掛けると、主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>有限アーベル群 <InlineMath math="G" /> について、等式 <InlineMath math="\displaystyle \sum_{\chi \in \hat{G}}\chi(x) = |G|\,\delta_{x, e}" />（<InlineMath math="x \in G" />）を使って、任意の関数 <InlineMath math="f" /> に対するプランシュレルの等式 <InlineMath math="\displaystyle \sum_{\chi \in \hat{G}}|\hat{f}(\chi)|^2 = |G|\sum_{x \in G}|f(x)|^2" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>定義を展開すると、次を得る。</p>
                        <BlockMath math="\sum_\chi|\hat{f}(\chi)|^2 = \sum_{x, y}f(x)\overline{f(y)}\sum_\chi\overline{\chi(x)}\chi(y)" />
                        <p><InlineMath math="\overline{\chi(x)}\chi(y) = \chi(yx^{-1})" /> なので、上の等式により、<InlineMath math="\displaystyle \sum_\chi\chi(yx^{-1}) = |G|\delta_{y, x}" /> である。したがって、右辺は <InlineMath math="\displaystyle |G|\displaystyle \sum_x|f(x)|^2" /> となる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>可換群 <InlineMath math="G" /> の有限次元の既約ユニタリ表現 <InlineMath math="(\pi, V)" /> は、1 次元であることを証明せよ。（Lemma 2.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h \in G" /> を固定する。<InlineMath math="G" /> は可換なので、すべての <InlineMath math="g \in G" /> に対し、<InlineMath math="\pi(h)\pi(g) = \pi(hg) = \pi(gh) = \pi(g)\pi(h)" /> である。つまり、<InlineMath math="A = \pi(h)" /> は、<InlineMath math="A\pi(g) = \pi(g)A" /> を満たす。Lemma 2.5-1 により、<InlineMath math="\pi(h) = c_hI" />（<InlineMath math="c_h \in \mathbb{C}" />）である。</p>
                        <p>よって、すべての <InlineMath math="\pi(h)" /> がスカラー行列なので、<InlineMath math="V" /> の任意の 1 次元部分空間は、<InlineMath math="\pi(G)" /> で不変である。<InlineMath math="\pi" /> は既約なので、<InlineMath math="V" /> は、その 1 次元部分空間と一致する。すなわち、<InlineMath math="\dim V = 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
