import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_12_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="8" number={1}>
                    <p><InlineMath math="\dim k[x, y]/(x y)" /> と <InlineMath math="\dim k[x, y, z]/(z)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k[x, y]/(x y)" /> の素イデアルは <InlineMath math="(x)" /> か <InlineMath math="(y)" /> を含み、剰余環はそれぞれ <InlineMath math="k[y]" />、<InlineMath math="k[x]" /> なので、次元は <InlineMath math="1" /> である。<InlineMath math="k[x, y, z]/(z) \cong k[x, y]" /> の次元は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={2}>
                    <p><InlineMath math="k[x, y, z]" /> の素イデアル <InlineMath math="(x, y)" /> の高さと余高さを求めよ。</p>
                    <ExerciseSolution>
                        <p>鎖 <InlineMath math="(0) \subset (x) \subset (x, y)" /> と高さ定理から <InlineMath math="\mathrm{ht} = 2" /> である。<InlineMath math="k[x, y, z]/(x, y) \cong k[z]" /> なので余高さは <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={3}>
                    <p><InlineMath math="S = k[x, y, z]/(f)" />（<InlineMath math="f" /> は <InlineMath math="2" /> 次の斉次式で <InlineMath math="0" /> でない）のヒルベルト関数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> を掛ける写像は単射なので、次が成り立つ。</p>
                        <BlockMath math="\ell (S_n) = \binom{n + 2}{2} - \binom{n}{2} = 2 n + 1" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="k[x, y]_{(x, y)}" /> を <InlineMath math="y - x^2" />、および <InlineMath math="x y" /> で割った局所環は正則かどうかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y - x^2 \notin \mathfrak{m}^2" /> なので、<InlineMath math="y - x^2" /> で割った環は <InlineMath math="1" /> 次元の正則局所環である。<InlineMath math="x y \in \mathfrak{m}^2" /> なので、<InlineMath math="x y" /> で割った環は <InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2 = 2" /> で次元が <InlineMath math="1" /> だから正則でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={5}>
                    <p>次元が <InlineMath math="2" /> 以上のネーター局所整域には、高さ <InlineMath math="1" /> の素イデアルが無限個あることを示せ。</p>
                    <ExerciseSolution>
                        <p>有限個 <InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_r" /> しかないとする。<InlineMath math="\mathfrak{m}" /> の高さは <InlineMath math="2" /> 以上なので <InlineMath math="\mathfrak{m} \neq \mathfrak{p}_i" /> で、素イデアル回避により <InlineMath math="x \in \mathfrak{m}" /> でどの <InlineMath math="\mathfrak{p}_i" /> にも入らないものがある。<InlineMath math="x \neq 0" /> を含む極小素イデアルは、単項イデアル定理により高さ <InlineMath math="1" /> である。これは <InlineMath math="x" /> を含むので、どの <InlineMath math="\mathfrak{p}_i" /> とも異なり矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={6}>
                    <p><InlineMath math="A = k[[x, y, z]]/(x y)" /> の深さを、正則列を与えて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z, x - y" /> は正則列である。<InlineMath math="z" /> は明らかに正則で、<InlineMath math="k[[x, y]]/(x y)" /> で <InlineMath math="f (x - y) = 0" /> なら、<InlineMath math="x = 0" />、<InlineMath math="y = 0" /> を代入して <InlineMath math="f" /> が <InlineMath math="x" />、<InlineMath math="y" /> で割れるので <InlineMath math="f = 0" /> である。剰余は <InlineMath math="k[[x]]/(x^2)" /> でアルティン環なので、深さは <InlineMath math="2" /> で、<InlineMath math="\dim A = 2" /> に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={7}>
                    <p><InlineMath math="A = (k[x, y]/(y^2 - x^3))_{(x, y)}" /> のヒルベルト＝サミュエル関数と重複度を求めよ。</p>
                    <ExerciseSolution>
                        <p>最低次の項は <InlineMath math="y^2" /> で <InlineMath math="e = 2" /> なので、<InlineMath math="n \geq 2" /> で次が成り立つ。</p>
                        <BlockMath math="\chi_{\mathfrak{m}}(n) = 2 n - 1" />
                        <p className="mt-2">次元は <InlineMath math="1" /> で、重複度は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="8" number={8}>
                    <p><InlineMath math="(A, \mathfrak{m})" /> を正則局所環、<InlineMath math="0 \neq x \in \mathfrak{m}" /> とする。<InlineMath math="A/(x)" /> が正則であることと <InlineMath math="x \notin \mathfrak{m}^2" /> は同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> は整域で <InlineMath math="x \neq 0" /> なので、<InlineMath math="\dim A/(x) = \dim A - 1" /> である（Corollary 8.2-2）。<InlineMath math="A/(x)" /> の極大イデアルの <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> は <InlineMath math="\mathfrak{m}/(\mathfrak{m}^2 + (x))" /> である。<InlineMath math="x \notin \mathfrak{m}^2" /> なら次元は <InlineMath math="\dim A - 1" /> で正則である。<InlineMath math="x \in \mathfrak{m}^2" /> なら次元は <InlineMath math="\dim A" /> のままで、<InlineMath math="\dim A/(x)" /> より大きいので正則でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={9}>
                    <p>ネーター局所環 <InlineMath math="A" /> の正則列 <InlineMath math="x_1, \ldots, x_r" /> について、次が成り立つことを示せ。</p>
                    <BlockMath math="\dim A/(x_1, \ldots, x_r) = \dim A - r" />
                    <ExerciseSolution>
                        <p><InlineMath math="r" /> の帰納法を使う。<InlineMath math="x_1" /> は零因子でないので、どの極小素イデアルにも入らない。極小素イデアルは <InlineMath math="\mathrm{Ass}(A)" /> に属し、<InlineMath math="\mathrm{Ass}(A)" /> の元は零因子だけからなるからである。よって <InlineMath math="\dim A/(x_1) = \dim A - 1" /> である（Corollary 8.2-2）。<InlineMath math="x_2, \ldots, x_r" /> は <InlineMath math="A/(x_1)" /> の正則列なので、帰納法の仮定を使えばよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="R = k[x, y, z]_{(x, y, z)}" />、<InlineMath math="I = (x) \cap (y, z)" /> とする。<InlineMath math="A = R/I" /> はコーエン＝マコーレー環でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(x)" /> と <InlineMath math="(y, z)" /> は互いに包含関係のない素イデアルなので、<InlineMath math="\mathrm{Ass}(A)" /> はこの 2 つの像である。<InlineMath math="\dim A/(x) = \dim R/(x) = 2" />、<InlineMath math="\dim A/(y, z) = 1" /> である。<InlineMath math="A" /> がコーエン＝マコーレー環なら、すべての随伴素イデアルで <InlineMath math="\dim A/\mathfrak{p} = \dim A" /> となるはずなので（Theorem 8.5-3 (1)）、矛盾する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
