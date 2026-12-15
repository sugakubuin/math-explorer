import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_21_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p><InlineMath math="A" /> 上の完全な <InlineMath math="n" /> 型の定義と、型空間の基本開集合の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 変数の式の集合で <InlineMath math="\mathrm{Th}(\mathcal{M}, A)" /> と無矛盾であり、どの式かその否定を含むものが完全な <InlineMath math="n" /> 型である。基本開集合は式 <InlineMath math="\varphi" /> を含む型の全体 <InlineMath math="[\varphi]" /> である（Definition 5.1-1、Definition 5.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p>型省略定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>可算な言語で、<InlineMath math="T" /> と無矛盾な式の集合 <InlineMath math="p" /> が孤立していないならば、<InlineMath math="p" /> を省略する可算モデルがある（Theorem 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>モーリーの圏性定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>可算な言語の完全な理論が、ある非可算基数で圏的ならば、すべての非可算基数で圏的である（Theorem 5.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>端点のない稠密な全順序の理論で、<InlineMath math="S_2(T)" /> の元をすべて挙げよ。</p>
                    <ExerciseSolution>
                        <p>量化子消去により、型は2つの変数の大小関係で決まる。<InlineMath math="x_1 \lt x_2" />、<InlineMath math="x_1 = x_2" />、<InlineMath math="x_2 \lt x_1" /> の3個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="\mathrm{ACF}_0" /> で、<InlineMath math="\mathbb{Q}" /> 上の超越的な元の型は孤立していないことを示せ。</p>
                    <ExerciseSolution>
                        <p>量化子消去により、<InlineMath math="\mathbb{Q}" /> 上の1変数の式は有限個の点かその補集合を定める。超越的な元が満たす式は無限集合を定めるので、補集合が有限である。そのような式は代数的な元も満たすので、超越的な型を孤立させない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p>無限集合の理論（等号だけの言語）が <InlineMath math="\omega" /> 安定であることを示し、<InlineMath math="x = x" /> のモーリー階数を求めよ。</p>
                    <ExerciseSolution>
                        <p>可算な <InlineMath math="A" /> 上の1型は、<InlineMath math="x = a" />（<InlineMath math="a \in A" />）の型と、どの <InlineMath math="a \in A" /> とも異なるという型の、可算個である。よって <InlineMath math="\omega" /> 安定である。<InlineMath math="x = x" /> は無限個の1点に分けられるので階数は <InlineMath math="1" /> 以上で、定義できる集合は有限か補有限なので、無限集合2つに分けられない。よって階数は <InlineMath math="1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p>端点のない稠密な全順序の理論が <InlineMath math="\aleph_0" /> 安定でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Q}" /> を可算な集合 <InlineMath math="A" /> とする。<InlineMath math="\mathbb{Q}" /> の切断は非可算個あり、異なる切断に対応する <InlineMath math="1" /> 型は異なる。よって <InlineMath math="|S_1(\mathbb{Q})|" /> は非可算で、<InlineMath math="\aleph_0" /> 安定でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="S_n(T)" /> が非可算ならば、<InlineMath math="T" /> は可算な飽和モデルをもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathcal{M}" /> を可算なモデルとする。<InlineMath math="\mathcal{M}" /> の <InlineMath math="n" /> 組は可算個なので、実現される <InlineMath math="n" /> 型は可算個である。<InlineMath math="S_n(T)" /> は非可算だから、<InlineMath math="\mathcal{M}" /> が実現しない型 <InlineMath math="p" /> がある。<InlineMath math="\mathcal{M}" /> が飽和なら、有限集合（ここでは空集合）上のすべての型を実現するので矛盾する。<InlineMath math="n \geq 2" /> の型は <InlineMath math="1" /> 元ずつ実現すればよい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="T" /> が可算な言語の完全な理論で <InlineMath math="\aleph_0" /> 圏的ならば、各 <InlineMath math="n" /> について、<InlineMath math="T" /> の上で互いに同値でない <InlineMath math="n" /> 変数の式は有限個であることを示せ。</p>
                    <ExerciseSolution>
                        <p>リル＝ナルゼウスキの定理（Theorem 5.2-2）により <InlineMath math="S_n(T)" /> は有限で、要素数を <InlineMath math="k" /> とする。2つの式 <InlineMath math="\varphi, \psi" /> について、<InlineMath math="T \models \varphi \leftrightarrow \psi" /> は <InlineMath math="[\varphi] = [\psi]" /> と同値である（型は式の真偽を定め、どの <InlineMath math="n" /> 組も型を実現するからである）。<InlineMath math="[\varphi]" /> は <InlineMath math="S_n(T)" /> の部分集合なので、高々 <InlineMath math="2^k" /> 通りである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="\omega" /> 安定な完全理論のどの式も順序性をもたないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> が <InlineMath math="\omega" /> 安定なら、系（Corollary 5.4-1）によりすべての無限基数で安定である。ある式が順序性をもてば、定理（Theorem 5.3-1）により <InlineMath math="T" /> はどの無限基数でも安定でなくなる。これは矛盾である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
