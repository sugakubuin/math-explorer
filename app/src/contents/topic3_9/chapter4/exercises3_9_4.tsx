import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_9_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="f = x^4 + 3x^2 + x - 1" /> を <InlineMath math="g = x^2 - x + 2" /> で割った商と余りを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g" /> はモニックなので、<InlineMath math="\mathbb{Z}[x]" /> の中で割り算ができる（Theorem 4.1-2）。最高次の項を順に消していくと</p>
                        <BlockMath math="\begin{aligned} f - x^2 g &= x^3 + x^2 + x - 1 \\ (x^3 + x^2 + x - 1) - x g &= 2x^2 - x - 1 \\ (2x^2 - x - 1) - 2g &= x - 5 \end{aligned}" />
                        <p>となる。よって商は <InlineMath math="q = x^2 + x + 2" />、余りは <InlineMath math="r = x - 5" /> である。検算すると <InlineMath math="qg = x^4 + 3x^2 + 4" /> で、<InlineMath math="qg + r = f" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> における <InlineMath math="x^2 + x" /> の根をすべて求めよ。根の個数が次数を超えることは、どの定理と矛盾しないか説明せよ。</p>
                    <ExerciseSolution>
                        <p>バーを省略して <InlineMath math="a = 0, \ldots, 5" /> に代入すると、<InlineMath math="a^2 + a = a(a + 1)" /> の値は順に <InlineMath math="0, 2, 6, 12, 20, 30" />、法 6 で <InlineMath math="0, 2, 0, 0, 2, 0" /> である。よって根は <InlineMath math="0, 2, 3, 5" /> の 4 個である。</p>
                        <p className="mt-4">Corollary 4.2-1 は係数環が整域であることを仮定している。<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> は零因子 <InlineMath math="2, 3" /> をもち整域でないので、矛盾しない。実際 <InlineMath math="a = 2" /> では <InlineMath math="a(a + 1) = 2 \cdot 3 = 0" /> と、零因子どうしの積で <InlineMath math="0" /> になっている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>素イデアル <InlineMath math="(3)" /> での局所化 <InlineMath math="\mathbb{Z}_{(3)} = \{a/b \in \mathbb{Q} \mid 3 \nmid b\}" /> で、<InlineMath math="2/5" />、<InlineMath math="6/7" />、<InlineMath math="9/4" /> のうち単元であるものを答えよ。また <InlineMath math="1/3 \notin \mathbb{Z}_{(3)}" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.4-3 より、既約分数 <InlineMath math="a/b" /> が単元であるのは分子 <InlineMath math="a" /> が <InlineMath math="3" /> で割れないときである。よって <InlineMath math="2/5" /> は単元（逆元 <InlineMath math="5/2" />）、<InlineMath math="6/7" /> と <InlineMath math="9/4" /> は単元でない。</p>
                        <p className="mt-4"><InlineMath math="1/3 = a/b" />（<InlineMath math="3 \nmid b" />）とすると <InlineMath math="b = 3a" /> となり、<InlineMath math="3 \mid b" /> に反する。よって <InlineMath math="1/3 \notin \mathbb{Z}_{(3)}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>代入準同型 <InlineMath math="\varphi : \mathbb{Q}[x] \to \mathbb{R}" />、<InlineMath math="f \mapsto f(\sqrt{2})" /> の核が <InlineMath math="(x^2 - 2)" /> であることを示し、<InlineMath math="\mathbb{Q}[x]/(x^2 - 2) \cong \{p + q\sqrt{2} \mid p, q \in \mathbb{Q}\}" /> を導け。<InlineMath math="\sqrt{2}" /> が無理数であることは使ってよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\sqrt{2})^2 - 2 = 0" /> なので <InlineMath math="(x^2 - 2) \subset \ker\varphi" /> である。逆に <InlineMath math="f \in \ker\varphi" /> を <InlineMath math="f = q(x^2 - 2) + a + bx" />（<InlineMath math="a, b \in \mathbb{Q}" />）と割ると、<InlineMath math="0 = f(\sqrt{2}) = a + b\sqrt{2}" /> である。<InlineMath math="b \neq 0" /> なら <InlineMath math="\sqrt{2} = -a/b \in \mathbb{Q}" /> となり矛盾するので <InlineMath math="b = 0" />、したがって <InlineMath math="a = 0" /> である。よって <InlineMath math="f \in (x^2 - 2)" /> で、<InlineMath math="\ker\varphi = (x^2 - 2)" /> である。</p>
                        <p className="mt-4">像は <InlineMath math="\varphi(a + bx) = a + b\sqrt{2}" /> の全体であり（任意の <InlineMath math="f" /> の値は余りの値に等しい）、第一同型定理より主張の同型を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>素数 <InlineMath math="p" /> について、<InlineMath math="f \in \mathbb{F}_p[x]" /> がすべての <InlineMath math="a \in \mathbb{F}_p" /> で <InlineMath math="f(a) = 0" /> を満たすならば、<InlineMath math="f" /> は <InlineMath math="x^p - x" /> で割り切れることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{F}_p = \{a_1, \ldots, a_p\}" /> とし、<InlineMath math="k" /> についての帰納法で <InlineMath math="f = (x - a_1) \cdots (x - a_k) g_k" /> と書けることを示す。<InlineMath math="k = 1" /> は因数定理（Theorem 4.2-2）である。<InlineMath math="k" /> で成り立つとし、<InlineMath math="x = a_{k+1}" /> を代入すると</p>
                        <BlockMath math="0 = (a_{k+1} - a_1) \cdots (a_{k+1} - a_k)\, g_k(a_{k+1})" />
                        <p>である。<InlineMath math="a_{k+1} - a_i \neq 0" /> で <InlineMath math="\mathbb{F}_p" /> は整域なので <InlineMath math="g_k(a_{k+1}) = 0" /> であり、因数定理より <InlineMath math="g_k = (x - a_{k+1})g_{k+1}" /> と書ける。<InlineMath math="k = p" /> とし、Example 4.2-4 の <InlineMath math="\displaystyle \prod_a (x - a) = x^p - x" /> を使えば <InlineMath math="f = (x^p - x)g_p" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>可換環 <InlineMath math="R" /> の積閉集合 <InlineMath math="S" /> について、<InlineMath math="S^{-1}R" /> が零環であることと <InlineMath math="0 \in S" /> は同値であることを示せ。また、冪零元 <InlineMath math="f" /> について <InlineMath math="R_f" /> は零環であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^{-1}R" /> が零環であることは <InlineMath math="1/1 = 0/1" /> と同値であり（Proposition 1.1-2）、定義よりこれは「ある <InlineMath math="u \in S" /> について <InlineMath math="u(1 \cdot 1 - 0 \cdot 1) = u = 0" />」、すなわち <InlineMath math="0 \in S" /> と同値である。</p>
                        <p className="mt-4"><InlineMath math="f^n = 0" /> なら <InlineMath math="0 = f^n \in \{1, f, f^2, \ldots\}" /> なので、<InlineMath math="R_f" /> は零環である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{Z}_{(p)} = \{a/b \in \mathbb{Q} \mid p \nmid b\}" /> の <InlineMath math="(0)" /> でないイデアルは、ある <InlineMath math="k \geq 0" /> について <InlineMath math="p^k \mathbb{Z}_{(p)}" /> の形であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0" /> でない <InlineMath math="x \in \mathbb{Z}_{(p)}" /> を既約分数 <InlineMath math="a/b" /> と書き、<InlineMath math="a = p^k a'" />（<InlineMath math="p \nmid a'" />）とする。<InlineMath math="v(x) = k" /> とおくと、<InlineMath math="x = p^k \cdot (a'/b)" /> で <InlineMath math="a'/b" /> は単元である（Proposition 4.4-3）。</p>
                        <p className="mt-4"><InlineMath math="I \neq (0)" /> をイデアルとし、<InlineMath math="I" /> の <InlineMath math="0" /> でない元の <InlineMath math="v" /> の最小値を <InlineMath math="k" />、それを与える元を <InlineMath math="x_0 = p^k u_0" />（<InlineMath math="u_0" /> は単元）とする。<InlineMath math="p^k = x_0 u_0^{-1} \in I" /> なので <InlineMath math="p^k\mathbb{Z}_{(p)} \subset I" /> である。逆に <InlineMath math="x = p^l u \in I" />（<InlineMath math="l \geq k" />）なら <InlineMath math="x = p^k \cdot p^{l-k}u \in p^k\mathbb{Z}_{(p)}" /> である。よって <InlineMath math="I = p^k\mathbb{Z}_{(p)}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>可換環 <InlineMath math="R" /> 上の多項式 <InlineMath math="f = a_0 + a_1 x + \cdots + a_n x^n" /> が <InlineMath math="R[x]" /> の単元であるための必要十分条件は、<InlineMath math="a_0" /> が <InlineMath math="R" /> の単元で <InlineMath math="a_1, \ldots, a_n" /> が冪零元であることを証明せよ。ただし、次の 2 つは使ってよい：冪零元の和は冪零であり、<InlineMath math="a" /> が冪零なら <InlineMath math="1 + a" /> は単元である（問題 1.4、問題 1.9）。冪零元全体はすべての素イデアルの共通部分である（問題 3.8）。</p>
                    <ExerciseSolution>
                        <p><b>十分性。</b><InlineMath math="a_1 x, \ldots, a_n x^n" /> は <InlineMath math="R[x]" /> の冪零元なので、その和 <InlineMath math="g = a_1 x + \cdots + a_n x^n" /> も冪零である。<InlineMath math="a_0^{-1}g" /> も冪零なので <InlineMath math="1 + a_0^{-1}g" /> は単元であり、<InlineMath math="f = a_0(1 + a_0^{-1}g)" /> は単元の積として単元である。</p>
                        <p className="mt-4"><b>必要性。</b><InlineMath math="fg = 1" /> とする。<InlineMath math="x = 0" /> を代入すると <InlineMath math="a_0 g(0) = 1" /> なので <InlineMath math="a_0" /> は単元である。<InlineMath math="P" /> を <InlineMath math="R" /> の任意の素イデアルとし、係数を <InlineMath math="R/P" /> に還元する準同型 <InlineMath math="R[x] \to (R/P)[x]" />（普遍性 Theorem 4.2-1 による）を考えると、<InlineMath math="\bar{f}\bar{g} = 1" /> である。<InlineMath math="R/P" /> は整域なので、Theorem 4.1-1 より <InlineMath math="\bar{f}" /> は定数であり、<InlineMath math="\bar{a}_i = 0" />、すなわち <InlineMath math="a_i \in P" />（<InlineMath math="i \geq 1" />）である。これがすべての素イデアル <InlineMath math="P" /> について成り立つので、問題 3.8 より <InlineMath math="a_i" /> は冪零である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>整域 <InlineMath math="D" /> の商体を <InlineMath math="K" /> とする。<InlineMath math="D[x]" /> の商体は <InlineMath math="K[x]" /> の商体 <InlineMath math="K(x)" /> と同型であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D \subset K" /> より <InlineMath math="D[x] \subset K[x] \subset K(x)" /> であり、<InlineMath math="D[x]" /> は整域である（Theorem 4.1-1）。包含 <InlineMath math="D[x] \to K(x)" /> は体への単射準同型なので、Theorem 4.3-2 より単射準同型</p>
                        <BlockMath math="\Phi : \mathrm{Frac}(D[x]) \to K(x), \quad f/g \mapsto f g^{-1}" />
                        <p>が得られる。全射性を示す。<InlineMath math="K(x)" /> の元は <InlineMath math="F/G" />（<InlineMath math="F, G \in K[x]" />、<InlineMath math="G \neq 0" />）と書ける。<InlineMath math="F, G" /> の係数は有限個の分数なので、それらの分母の積 <InlineMath math="d \in D \setminus \{0\}" /> をとると <InlineMath math="dF, dG \in D[x]" /> である。<InlineMath math="F/G = (dF)/(dG) = \Phi((dF)/(dG))" /> なので <InlineMath math="\Phi" /> は全射である。よって <InlineMath math="\mathrm{Frac}(D[x]) \cong K(x)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>整域 <InlineMath math="D" /> とその商体 <InlineMath math="K" /> について、各極大イデアル <InlineMath math="M" /> での局所化 <InlineMath math="D_M" /> を <InlineMath math="K" /> の部分環とみなす。</p>
                    <BlockMath math="D = \bigcap_{M} D_M" />
                    <p>（<InlineMath math="M" /> は <InlineMath math="D" /> の極大イデアル全体を動く）を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D \subset D_M" /> は各 <InlineMath math="M" /> について明らかである。逆に <InlineMath math="x \in K" /> がすべての <InlineMath math="D_M" /> に属するとし、</p>
                        <BlockMath math="J = \{r \in D \mid rx \in D\}" />
                        <p>とおく。<InlineMath math="J" /> は <InlineMath math="D" /> のイデアルである（<InlineMath math="rx, sx \in D" /> なら <InlineMath math="(r - s)x \in D" />、<InlineMath math="(tr)x = t(rx) \in D" />）。</p>
                        <p className="mt-4"><InlineMath math="J \neq D" /> と仮定すると、クルルの定理（Theorem 3.3-2）より <InlineMath math="J \subset M" /> となる極大イデアル <InlineMath math="M" /> がある。<InlineMath math="x \in D_M" /> なので <InlineMath math="x = a/s" />（<InlineMath math="a \in D" />、<InlineMath math="s \notin M" />）と書け、<InlineMath math="sx = a \in D" /> より <InlineMath math="s \in J \subset M" /> となって矛盾する。よって <InlineMath math="J = D" />、特に <InlineMath math="1 \in J" /> なので <InlineMath math="x \in D" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
