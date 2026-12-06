import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter12() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="12" number={1}>
                    <p><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/30\mathbb{Z}" /> は、それぞれ半単純 <InlineMath math="\mathbb{Z}" />-加群か判定せよ。</p>
                    <ExerciseSolution>
                        <p>中国剰余定理より <InlineMath math="\mathbb{Z}/30\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/5\mathbb{Z}" /> で、各成分は素数位数なので単純である（Example 12.1-1）。よって半単純である。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{Z}/12\mathbb{Z} \cong \mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z}" /> は部分加群 <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> をもつ。<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は半単純でない（Example 12.1-3）ので、Corollary 12.1-1 より <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> は半単純でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={2}>
                    <p>四元数体 <InlineMath math="\mathbb{H} = (-1, -1)_{\mathbb{R}}" /> で、積 <InlineMath math="(1 + i)(1 + j)" /> と、<InlineMath math="q = 1 + i + j + ij" /> の逆元を求めよ。</p>
                    <ExerciseSolution>
                        <p>分配法則より <InlineMath math="(1 + i)(1 + j) = 1 + j + i + ij" /> である。<InlineMath math="q" /> の共役は <InlineMath math="\bar{q} = 1 - i - j - ij" /> で、<InlineMath math="q\bar{q} = 1^2 + 1^2 + 1^2 + 1^2 = 4" /> なので（Example 12.3-2）</p>
                        <BlockMath math="q^{-1} = \frac{\bar{q}}{4} = \frac{1 - i - j - ij}{4}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={3}>
                    <p>群環 <InlineMath math="\mathbb{C}[\mathbb{Z}/3\mathbb{Z}]" /> が <InlineMath math="\mathbb{C} \times \mathbb{C} \times \mathbb{C}" /> と同型であることを示し、<InlineMath math="\sum n_l^2 = |G|" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}/3\mathbb{Z} = \{1, g, g^2\}" /> について、<InlineMath math="x \mapsto g" /> は同型 <InlineMath math="\mathbb{C}[x]/(x^3 - 1) \cong \mathbb{C}[\mathbb{Z}/3\mathbb{Z}]" /> を与える（両辺とも基底 <InlineMath math="1, x, x^2" /> と <InlineMath math="1, g, g^2" /> をもち、積の規則が一致する）。<InlineMath math="\omega = e^{2\pi i/3}" /> とすると <InlineMath math="x^3 - 1 = (x - 1)(x - \omega)(x - \omega^2)" /> で、3 つの因子は互いに素なので、中国剰余定理より</p>
                        <BlockMath math="\mathbb{C}[x]/(x^3 - 1) \cong \mathbb{C} \times \mathbb{C} \times \mathbb{C}" />
                        <p>である。<InlineMath math="n_1 = n_2 = n_3 = 1" /> で、<InlineMath math="1 + 1 + 1 = 3 = |G|" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="12" number={4}>
                    <p>標数が <InlineMath math="2" /> でない体 <InlineMath math="k" /> と <InlineMath math="a, b, c \in k^\times" /> について、四元数環の同型 <InlineMath math="(a, b)_k \cong (a, bc^2)_k" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(a, b)_k" /> の基底を <InlineMath math="1, i, j, ij" /> とし、<InlineMath math="j' = cj" /> とおく。<InlineMath math="j'^2 = c^2 j^2 = bc^2" />、<InlineMath math="ij' = c\,ij = -c\,ji = -j'i" />、<InlineMath math="i^2 = a" /> である。<InlineMath math="c \neq 0" /> なので <InlineMath math="1, i, j', ij' = c\,ij" /> も基底である。よって基底 <InlineMath math="1, i, j, ij" /> をもつ <InlineMath math="(a, bc^2)_k" /> から、<InlineMath math="i \mapsto i" />、<InlineMath math="j \mapsto j'" /> で定まる線形写像は、定義の関係式を保つので積を保ち、基底を基底に写す同型である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={5}>
                    <p>可換な半単純環は、有限個の体の直積と同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p>アルティン＝ウェダーバーンの定理（Theorem 12.2-1）より <InlineMath math="\displaystyle R \cong \prod_l M_{n_l}(D_l)" /> である。<InlineMath math="R" /> が可換なら各因子も可換である。<InlineMath math="n_l \geq 2" /> なら <InlineMath math="E_{12}E_{21} = E_{11} \neq E_{22} = E_{21}E_{12}" /> となり可換でないので、<InlineMath math="n_l = 1" /> である。すると因子 <InlineMath math="D_l" /> は可換な斜体、すなわち体である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={6}>
                    <p>素数 <InlineMath math="p" /> について、<InlineMath math="\mathrm{End}_{\mathbb{Z}}(\mathbb{Z}/p\mathbb{Z} \oplus \mathbb{Z}/p\mathbb{Z}) \cong M_2(\mathbb{F}_p)" /> を示せ。また、これが斜体でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L = \mathbb{Z}/p\mathbb{Z}" /> の自己準同型は <InlineMath math="\bar{1}" /> の行き先 <InlineMath math="\bar{c}" /> で決まり <InlineMath math="\bar{n} \mapsto \overline{cn}" /> の形なので、<InlineMath math="\mathrm{End}_{\mathbb{Z}}(L) \cong \mathbb{F}_p" /> である。Lemma 12.2-1 (2) より <InlineMath math="\mathrm{End}_{\mathbb{Z}}(L^2) \cong M_2(\mathbb{F}_p)" /> である。<InlineMath math="M_2(\mathbb{F}_p)" /> では <InlineMath math="E_{11}E_{22} = 0" /> で <InlineMath math="E_{11} \neq 0" /> は可逆でないので、斜体でない。<InlineMath math="L^2" /> は単純でないので、シューアの補題には反しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={7}>
                    <p><InlineMath math="S_3" /> が座標の置換で <InlineMath math="\mathbb{C}^3" /> に作用するとき、<InlineMath math="W = \{x \in \mathbb{C}^3 \mid x_1 + x_2 + x_3 = 0\}" /> は既約であること、すなわち <InlineMath math="0" /> と <InlineMath math="W" /> 以外に <InlineMath math="S_3" />-不変部分空間をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dim W = 2" /> なので、1 次元の不変部分空間 <InlineMath math="\mathbb{C}v" />（<InlineMath math="0 \neq v \in W" />）がないことを示せばよい。互換 <InlineMath math="(1\,2)" /> は <InlineMath math="(1\,2)^2 = 1" /> なので <InlineMath math="(1\,2)v = \lambda v" />、<InlineMath math="\lambda = \pm 1" /> であり、同様に <InlineMath math="(2\,3)v = \mu v" />、<InlineMath math="\mu = \pm 1" /> である。</p>
                        <p className="mt-4"><InlineMath math="\lambda = 1" /> なら <InlineMath math="x_1 = x_2" /> である。<InlineMath math="\mu = 1" /> なら <InlineMath math="x_2 = x_3" /> で、3 成分が等しく和が <InlineMath math="0" /> なので <InlineMath math="v = 0" /> となる。<InlineMath math="\mu = -1" /> なら <InlineMath math="(x_1, x_3, x_2) = -(x_1, x_2, x_3)" /> より <InlineMath math="x_1 = 0" />、よって <InlineMath math="x_2 = 0" />、<InlineMath math="x_3 = -x_1 - x_2 = 0" /> となる。<InlineMath math="\lambda = -1" /> なら <InlineMath math="(x_2, x_1, x_3) = -(x_1, x_2, x_3)" /> より <InlineMath math="x_3 = 0" />、<InlineMath math="x_2 = -x_1" /> で、<InlineMath math="(2\,3)v = (x_1, 0, x_2) = \mu(x_1, x_2, 0)" /> の第 2 成分から <InlineMath math="\mu x_2 = 0" />、すなわち <InlineMath math="x_2 = 0" />、<InlineMath math="x_1 = 0" /> となる。いずれも <InlineMath math="v \neq 0" /> に反するので、<InlineMath math="W" /> は既約である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="12" number={8}>
                    <p><InlineMath math="R" /> を半単純環とする。<InlineMath math="R" /> の任意の左イデアル <InlineMath math="I" /> は、ある冪等元 <InlineMath math="e" />（<InlineMath math="e^2 = e" />）によって <InlineMath math="I = Re" /> と書けることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>左正則加群 <InlineMath math="R" /> は半単純なので、Theorem 12.1-1 より左イデアル <InlineMath math="J" /> で <InlineMath math="R = I \oplus J" /> となるものがある。<InlineMath math="1 = e + f" />（<InlineMath math="e \in I" />、<InlineMath math="f \in J" />）と書く。</p>
                        <p className="mt-4"><InlineMath math="x \in I" /> とすると <InlineMath math="x = x \cdot 1 = xe + xf" /> で、<InlineMath math="I, J" /> は左イデアルなので <InlineMath math="xe \in I" />、<InlineMath math="xf \in J" /> である。一方 <InlineMath math="x = x + 0" /> も <InlineMath math="I \oplus J" /> での表示なので、表示の一意性より <InlineMath math="xe = x" />、<InlineMath math="xf = 0" /> である。<InlineMath math="x = e" /> とすると <InlineMath math="e^2 = e" /> を得る。また <InlineMath math="x = xe \in Re" /> より <InlineMath math="I \subset Re" /> であり、<InlineMath math="e \in I" /> と <InlineMath math="I" /> が左イデアルであることから <InlineMath math="Re \subset I" /> である。よって <InlineMath math="I = Re" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={9}>
                    <p><InlineMath math="D" /> を斜体とする。行列環 <InlineMath math="M_n(D)" /> の中心は、<InlineMath math="D" /> の中心 <InlineMath math="Z(D)" /> の元 <InlineMath math="c" /> によるスカラー行列 <InlineMath math="cI" /> 全体であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c \in Z(D)" /> なら、任意の <InlineMath math="X" /> について <InlineMath math="(cI)X" /> と <InlineMath math="X(cI)" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="cx_{ij} = x_{ij}c" /> で等しいので、<InlineMath math="cI" /> は中心に属する。</p>
                        <p className="mt-4">逆に <InlineMath math="B = (b_{ij})" /> が中心に属するとする。行列単位 <InlineMath math="E_{ij}" /> について、<InlineMath math="BE_{ij}" /> の <InlineMath math="(l, j)" /> 成分は <InlineMath math="b_{li}" />、<InlineMath math="E_{ij}B" /> の <InlineMath math="(l, j)" /> 成分は <InlineMath math="\delta_{li} b_{jj}" /> である。<InlineMath math="BE_{ij} = E_{ij}B" /> より <InlineMath math="b_{li} = \delta_{li} b_{jj}" /> がすべての <InlineMath math="i, j, l" /> で成り立つので、<InlineMath math="l \neq i" /> なら <InlineMath math="b_{li} = 0" />、また <InlineMath math="b_{ii} = b_{jj}" /> である。よって <InlineMath math="B = cI" />（<InlineMath math="c = b_{11}" />）である。さらに <InlineMath math="d \in D" /> についてスカラー行列 <InlineMath math="dI" /> との可換性から <InlineMath math="cd = dc" /> なので、<InlineMath math="c \in Z(D)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="12" number={10}>
                    <p>有限群 <InlineMath math="G" /> と体 <InlineMath math="k" /> について、<InlineMath math="k" /> の標数が <InlineMath math="|G|" /> を割るならば、<InlineMath math="k[G]" /> は半単純環でないことを証明せよ（マシュケの定理の逆）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle N = \sum_{g \in G} g \in k[G]" /> とおく。<InlineMath math="h \in G" /> について <InlineMath math="\displaystyle hN = \sum_g hg = N" /> である。写像 <InlineMath math="\varepsilon : k[G] \to k" />、<InlineMath math="\displaystyle \sum_g a_g g \mapsto \sum_g a_g" /> を考えると、<InlineMath math="xN = \varepsilon(x)N" /> がすべての <InlineMath math="x \in k[G]" /> で成り立つ。よって <InlineMath math="k[G]N = kN" /> は 1 次元の部分加群（左イデアル）であり、<InlineMath math="N \neq 0" /> である。</p>
                        <p className="mt-4"><InlineMath math="k[G]" /> が半単純環だとすると、Theorem 12.1-1 より <InlineMath math="k[G] = kN \oplus L" /> となる部分加群 <InlineMath math="L" /> がある。この分解に沿った射影 <InlineMath math="\pi : k[G] \to kN" /> は <InlineMath math="k[G]" />-加群の準同型で、<InlineMath math="\pi(1) = cN" />（<InlineMath math="c \in k" />）とおくと</p>
                        <BlockMath math="\pi(x) = \pi(x \cdot 1) = x\pi(1) = c\,\varepsilon(x) N" />
                        <p>である。<InlineMath math="\varepsilon(N) = |G|" /> は仮定より <InlineMath math="k" /> で <InlineMath math="0" /> なので <InlineMath math="\pi(N) = 0" /> だが、<InlineMath math="N \in kN" /> なので <InlineMath math="\pi(N) = N \neq 0" /> であり、矛盾する。よって <InlineMath math="k[G]" /> は半単純環でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
