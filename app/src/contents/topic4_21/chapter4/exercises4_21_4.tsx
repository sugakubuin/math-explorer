import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_21_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>タルスキ＝ヴォートの判定法を述べよ。</p>
                    <ExerciseSolution>
                        <p>部分構造 <InlineMath math="\mathcal{M} \subseteq \mathcal{N}" /> が初等部分構造であるための必要十分条件は、<InlineMath math="\bar{a} \in M^n" /> について <InlineMath math="\mathcal{N} \models \exists x \, \varphi(x, \bar{a})" /> ならば、<InlineMath math="M" /> の中に証人があることである（Theorem 4.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p>ウォシュの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>超積で <InlineMath math="\varphi([\bar{f}])" /> が真であることは、<InlineMath math="\mathcal{M}_i \models \varphi(\bar{f}(i))" /> となる添字の集合が超フィルターに属することと同値である（Theorem 4.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>理論 <InlineMath math="T" /> が量化子消去をもつことの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の論理式 <InlineMath math="\varphi(\bar{x})" /> に対して、量化記号のない式 <InlineMath math="\psi(\bar{x})" /> があって <InlineMath math="T \models \varphi \leftrightarrow \psi" /> となることである（Definition 4.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>端点のない稠密な全順序の理論で、<InlineMath math="\exists y \, (x \lt y \land y \lt z \land y \neq w)" /> と同値な量化記号のない式を求めよ。</p>
                    <ExerciseSolution>
                        <p>求める式は <InlineMath math="x \lt z" /> である。<InlineMath math="x \lt z" /> なら稠密性により <InlineMath math="x" /> と <InlineMath math="z" /> の間に無限に多くの元があるので、<InlineMath math="w" /> と異なるものがとれる。逆に <InlineMath math="y" /> があれば推移性により <InlineMath math="x \lt z" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p>代数的閉体の理論で、<InlineMath math="\exists y \, (x y = 1)" /> と <InlineMath math="\exists y \, (y^2 = x)" /> と同値な量化記号のない式をそれぞれ求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x y = 1" /> の解があるのは <InlineMath math="x \neq 0" /> のときなので、第1の式は <InlineMath math="x \neq 0" /> と同値である。代数閉体では2次方程式は必ず解をもつので、第2の式は常に真で <InlineMath math="\top" /> と同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p>グラフが連結であるという性質は、一階の理論では公理化できないことを示せ。</p>
                    <ExerciseSolution>
                        <p>そのような理論 <InlineMath math="T" /> があるとする。定数 <InlineMath math="a, b" /> と、「<InlineMath math="a" /> と <InlineMath math="b" /> を結ぶ長さ <InlineMath math="n" /> 以下の道はない」という文 <InlineMath math="\sigma_n" /> をすべて加えた理論を考える。有限部分には十分長い道を含む連結なグラフがモデルになる。コンパクト性定理により全体のモデルがあり、<InlineMath math="a" /> と <InlineMath math="b" /> を結ぶ有限の道がないので連結でないが、<InlineMath math="T" /> のモデルである。矛盾である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p>単項でない超フィルター <InlineMath math="\mathcal{U}" /> について、大きさが <InlineMath math="i" /> の有限集合 <InlineMath math="M_i" />（<InlineMath math="i \in \mathbb{N}" />）の超積は無限集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p>「元が少なくとも <InlineMath math="n" /> 個ある」という文 <InlineMath math="\sigma_n" /> は、<InlineMath math="i \geq n" /> の <InlineMath math="M_i" /> で真である。その添字の集合は補集合が有限で、単項でない超フィルターに属する。ウォシュの定理により超積は <InlineMath math="\sigma_n" /> を満たす。すべての <InlineMath math="n" /> で満たすので、超積は無限である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>理論 <InlineMath math="T" /> がモデル完全で、どの <InlineMath math="T" /> のモデルにも埋め込めるモデル <InlineMath math="\mathcal{M}_0" /> があるならば、<InlineMath math="T" /> は完全であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{N}" /> を <InlineMath math="T" /> のモデルとする。埋め込みで <InlineMath math="\mathcal{M}_0" /> を <InlineMath math="\mathcal{N}" /> の部分モデルとみなす。モデル完全性により <InlineMath math="\mathcal{M}_0 \preceq \mathcal{N}" /> なので、<InlineMath math="\mathcal{M}_0 \equiv \mathcal{N}" /> である。よってすべてのモデルは <InlineMath math="\mathcal{M}_0" /> と同じ文を満たし、任意の文は <InlineMath math="T" /> の帰結か、その否定が帰結である。完全性定理により <InlineMath math="T" /> は完全である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>単射な多項式写像 <InlineMath math="f : \mathbb{C}^n \to \mathbb{C}^n" /> は全射であることを、有限体の代数閉包を使って示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> の各成分の次数が <InlineMath math="d" /> 以下とする。「次数 <InlineMath math="d" /> 以下の多項式写像が単射ならば全射である」は、係数の全称量化を含む一階の文 <InlineMath math="\sigma_d" /> で表せる。標数 <InlineMath math="p" /> の素体の代数閉包 <InlineMath math="F" /> では、係数を含む有限部分体 <InlineMath math="E" /> について <InlineMath math="f(E^n) \subseteq E^n" /> が単射なので全射であり、<InlineMath math="F" /> は有限部分体の合併なので <InlineMath math="F" /> でも全射である。<InlineMath math="\mathrm{ACF}_p" /> は完全なので <InlineMath math="\mathrm{ACF}_p \models \sigma_d" /> である。<InlineMath math="\sigma_d" /> が <InlineMath math="\mathbb{C}" /> で偽なら、<InlineMath math="\mathrm{ACF}_0" /> の完全性により <InlineMath math="\mathrm{ACF}_0 \models \neg \sigma_d" /> で、コンパクト性により有限個の公理から従う。すると十分大きい <InlineMath math="p" /> で <InlineMath math="\mathrm{ACF}_p \models \neg \sigma_d" /> となり矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p>等号だけの言語における無限集合の理論（「元が <InlineMath math="n" /> 個以上ある」をすべての <InlineMath math="n" /> で公理とする）が量化子消去をもつことを示せ。</p>
                    <ExerciseSolution>
                        <p>量化子消去の判定法（Theorem 4.5-1）を使う。モデル <InlineMath math="\mathcal{M}, \mathcal{N}" /> の共通の部分集合を <InlineMath math="A" />、<InlineMath math="\bar{a} \in A^k" /> とし、<InlineMath math="b \in M" /> が量化記号のない式 <InlineMath math="\theta(\bar{a}, b)" /> をみたすとする。<InlineMath math="b" /> が <InlineMath math="\bar{a}" /> のある成分に等しければ、同じ元を <InlineMath math="b'" /> とする。どれとも異なれば、<InlineMath math="\mathcal{N}" /> は無限なので、<InlineMath math="\bar{a}" /> のどの成分とも異なる <InlineMath math="b' \in N" /> がとれる。どちらでも <InlineMath math="\bar{a}, b" /> と <InlineMath math="\bar{a}, b'" /> の間の等号の関係は同じなので、<InlineMath math="\mathcal{N} \models \theta(\bar{a}, b')" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
