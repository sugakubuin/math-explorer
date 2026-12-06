import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>位相空間 <InlineMath math="(X, \mathcal{O})" /> の閉集合の定義を述べ、閉集合全体のなす族が満たす3つの性質を述べよ。</p>
                    <ExerciseSolution>
                        <p>部分集合 <InlineMath math="F \subset X" /> が閉集合であるとは、補集合 <InlineMath math="X \setminus F" /> が開集合であることをいう。</p>
                        <p className="mt-2">Proposition 2.1-1 より、閉集合全体の族 <InlineMath math="\mathcal{F}" /> について次が成り立つ。</p>
                        <p className="mt-2">(1) <InlineMath math="\emptyset, X \in \mathcal{F}" />。</p>
                        <p className="mt-2">(2) 有限個の閉集合の和集合は閉集合である。</p>
                        <p className="mt-2">(3) 任意個の閉集合の共通部分は閉集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> の内部 <InlineMath math="\mathrm{Int}(A)" />、閉包 <InlineMath math="\overline{A}" />、境界 <InlineMath math="\partial A" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.2-1 と Definition 2.2-2 より、次のとおりである。</p>
                        <p className="mt-2">内部：<InlineMath math="A" /> に含まれるすべての開集合の和集合 <InlineMath math="\mathrm{Int}(A) = \bigcup \{ U \in \mathcal{O} \mid U \subset A \}" />。</p>
                        <p className="mt-2">閉包：<InlineMath math="A" /> を含むすべての閉集合の共通部分 <InlineMath math="\overline{A} = \bigcap \{ F \mid A \subset F,\ X \setminus F \in \mathcal{O} \}" />。</p>
                        <p className="mt-2">境界：<InlineMath math="\partial A = \overline{A} \setminus \mathrm{Int}(A)" />。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> が稠密であることの定義と、可分空間の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.3-1 より、<InlineMath math="A" /> が <InlineMath math="X" /> で稠密であるとは <InlineMath math="\overline{A} = X" /> が成り立つことをいう。</p>
                        <p className="mt-2">Definition 2.3-2 より、<InlineMath math="X" /> が可分であるとは、<InlineMath math="X" /> の可算な稠密部分集合が存在することをいう。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\mathbb{R}" /> の通常の位相で、<InlineMath math="A = (0, 1] \cup \{2\}" /> とする。<InlineMath math="\mathrm{Int}(A)" />、<InlineMath math="\overline{A}" />、<InlineMath math="\partial A" />、および導集合 <InlineMath math="A'" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>内部：<InlineMath math="x \in (0, 1)" /> は開区間 <InlineMath math="(0, 1) \subset A" /> に含まれるので内点である。<InlineMath math="x = 1" /> を含む開区間は <InlineMath math="1" /> より大きい点を含み <InlineMath math="A" /> に含まれない。<InlineMath math="x = 2" /> を含む開区間も <InlineMath math="2" /> 以外の点を含み <InlineMath math="A" /> に含まれない。よって Proposition 2.2-2 (2) より、<InlineMath math="\mathrm{Int}(A) = (0, 1)" /> である。</p>
                        <p className="mt-2">閉包：<InlineMath math="F = [0, 1] \cup \{2\}" /> の補集合 <InlineMath math="(-\infty, 0) \cup (1, 2) \cup (2, \infty)" /> は開集合であるから <InlineMath math="F" /> は閉集合で、<InlineMath math="A \subset F" /> である。よって <InlineMath math="\overline{A} \subset F" /> である。一方、<InlineMath math="0" /> を含む任意の開区間は <InlineMath math="(0, 1]" /> と交わるので、Proposition 2.2-2 (1) より <InlineMath math="0 \in \overline{A}" /> である。<InlineMath math="A \subset \overline{A}" /> と合わせて <InlineMath math="\overline{A} = [0, 1] \cup \{2\}" /> である。</p>
                        <p className="mt-2">境界：<InlineMath math="\partial A = \overline{A} \setminus \mathrm{Int}(A) = \{0, 1, 2\}" /> である。</p>
                        <p className="mt-2">導集合：<InlineMath math="x \in [0, 1]" /> を含む任意の開区間は、<InlineMath math="x" /> 以外の <InlineMath math="(0, 1]" /> の点を含むので <InlineMath math="x \in A'" /> である。<InlineMath math="x = 2" /> については、開区間 <InlineMath math="(3/2, 5/2)" /> は <InlineMath math="A \setminus \{2\} = (0, 1]" /> と交わらないので <InlineMath math="2 \notin A'" /> である。他の点も同様に <InlineMath math="A'" /> に属さない。よって <InlineMath math="A' = [0, 1]" /> である（Proposition 2.2-3 の <InlineMath math="\overline{A} = A \cup A'" /> とも整合する）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="X = \{a, b, c\}" /> に位相 <InlineMath math="\mathcal{O} = \{\emptyset, \{a\}, \{a, b\}, X\}" /> を入れる。<InlineMath math="A = \{b\}" /> について、<InlineMath math="\mathrm{Int}(A)" />、<InlineMath math="\overline{A}" />、<InlineMath math="\partial A" />、<InlineMath math="A'" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>閉集合は開集合の補集合であるから、閉集合全体は <InlineMath math="X, \{b, c\}, \{c\}, \emptyset" /> である（Definition 1.1-2）。</p>
                        <p className="mt-2">内部：<InlineMath math="\{b\}" /> に含まれる開集合は <InlineMath math="\emptyset" /> のみなので、<InlineMath math="\mathrm{Int}(A) = \emptyset" /> である。</p>
                        <p className="mt-2">閉包：<InlineMath math="b" /> を含む閉集合は <InlineMath math="X" /> と <InlineMath math="\{b, c\}" /> であり、その共通部分は <InlineMath math="\{b, c\}" /> である。よって <InlineMath math="\overline{A} = \{b, c\}" /> である。</p>
                        <p className="mt-2">境界：<InlineMath math="\partial A = \overline{A} \setminus \mathrm{Int}(A) = \{b, c\}" /> である。</p>
                        <p className="mt-2">導集合：<InlineMath math="a" /> は開集合 <InlineMath math="\{a\}" /> を含むが <InlineMath math="\{a\} \cap (A \setminus \{a\}) = \emptyset" /> なので <InlineMath math="a \notin A'" />。<InlineMath math="b" /> について、<InlineMath math="A \setminus \{b\} = \emptyset" /> なので <InlineMath math="b \notin A'" />。<InlineMath math="c" /> を含む開集合は <InlineMath math="X" /> のみで、<InlineMath math="X \cap (A \setminus \{c\}) = \{b\} \neq \emptyset" /> なので <InlineMath math="c \in A'" /> である。よって <InlineMath math="A' = \{c\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="\mathbb{R}" /> の通常の位相について、<InlineMath math="\mathbb{Q}" /> は稠密であり、<InlineMath math="\mathbb{Z}" /> は疎集合であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Q}" /> は稠密：<InlineMath math="\mathbb{R}" /> の空でない開集合は開区間を含み、開区間は有理数を含む（有理数の稠密性）。よって Proposition 2.3-1 より、<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{R}" /> で稠密である。</p>
                        <p className="mt-2"><InlineMath math="\mathbb{Z}" /> は疎集合：<InlineMath math="\displaystyle \mathbb{R} \setminus \mathbb{Z} = \bigcup_{n \in \mathbb{Z}} (n, n + 1)" /> は開集合なので、<InlineMath math="\mathbb{Z}" /> は閉集合であり <InlineMath math="\overline{\mathbb{Z}} = \mathbb{Z}" /> である（Proposition 2.2-1）。<InlineMath math="\mathbb{Z}" /> は空でない開区間を含まないので、<InlineMath math="\mathrm{Int}(\overline{\mathbb{Z}}) = \mathrm{Int}(\mathbb{Z}) = \emptyset" /> である。よって Definition 2.3-1 より <InlineMath math="\mathbb{Z}" /> は疎集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="U" /> について、<InlineMath math="U" /> が開集合であることと、<InlineMath math="U" /> が <InlineMath math="U" /> の各点の近傍であることが同値であることを示せ。（Proposition 2.4-1）</p>
                    <ExerciseSolution>
                        <p>Definition 2.4-1 より、<InlineMath math="V" /> が <InlineMath math="x" /> の近傍であるとは、<InlineMath math="x \in W \subset V" /> をみたす開集合 <InlineMath math="W" /> が存在することである。</p>
                        <p className="mt-2">(<InlineMath math="\Rightarrow" />) <InlineMath math="U" /> が開集合ならば、各 <InlineMath math="x \in U" /> について <InlineMath math="W = U" /> とすれば <InlineMath math="x \in W \subset U" /> であるから、<InlineMath math="U" /> は <InlineMath math="x" /> の近傍である。</p>
                        <p className="mt-2">(<InlineMath math="\Leftarrow" />) 各 <InlineMath math="x \in U" /> について <InlineMath math="U" /> が <InlineMath math="x" /> の近傍であるとする。すると、<InlineMath math="x \in W_x \subset U" /> をみたす開集合 <InlineMath math="W_x" /> がある。このとき <InlineMath math="\displaystyle U = \bigcup_{x \in U} W_x" /> であり、開集合の和集合は開集合であるから、<InlineMath math="U" /> は開集合である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A, B" /> について、<InlineMath math="\overline{A \cup B} = \overline{A} \cup \overline{B}" /> を証明せよ。また、<InlineMath math="\overline{A \cap B} \subset \overline{A} \cap \overline{B}" /> は成り立つが、等号は一般には成り立たないことを、<InlineMath math="\mathbb{R}" /> の例で示せ。（Proposition 2.2-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 2.2-1 より、閉包 <InlineMath math="\overline{A}" /> は <InlineMath math="A" /> を含む最小の閉集合である。特に、<InlineMath math="A \subset B" /> ならば <InlineMath math="\overline{A} \subset \overline{B}" /> である（<InlineMath math="\overline{B}" /> は <InlineMath math="A" /> を含む閉集合だから）。</p>
                        <p className="mt-2">(<InlineMath math="\supset" />) <InlineMath math="A \subset A \cup B" /> より <InlineMath math="\overline{A} \subset \overline{A \cup B}" /> であり、同様に <InlineMath math="\overline{B} \subset \overline{A \cup B}" /> である。よって <InlineMath math="\overline{A} \cup \overline{B} \subset \overline{A \cup B}" /> である。</p>
                        <p className="mt-2">(<InlineMath math="\subset" />) <InlineMath math="\overline{A} \cup \overline{B}" /> は2つの閉集合の和集合なので閉集合であり（Proposition 2.1-1）、<InlineMath math="A \cup B" /> を含む。<InlineMath math="\overline{A \cup B}" /> は <InlineMath math="A \cup B" /> を含む最小の閉集合であるから、<InlineMath math="\overline{A \cup B} \subset \overline{A} \cup \overline{B}" /> である。</p>
                        <p className="mt-2">共通部分：<InlineMath math="A \cap B \subset A" /> より <InlineMath math="\overline{A \cap B} \subset \overline{A}" />、同様に <InlineMath math="\overline{A \cap B} \subset \overline{B}" /> であるから、<InlineMath math="\overline{A \cap B} \subset \overline{A} \cap \overline{B}" /> である。等号が成り立たない例として、<InlineMath math="A = (0, 1)" />、<InlineMath math="B = (1, 2)" /> をとる。<InlineMath math="A \cap B = \emptyset" /> なので <InlineMath math="\overline{A \cap B} = \emptyset" /> であるが、<InlineMath math="\overline{A} \cap \overline{B} = [0, 1] \cap [1, 2] = \{1\}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="D" /> を位相空間 <InlineMath math="X" /> の稠密な部分集合、<InlineMath math="U" /> を <InlineMath math="X" /> の開集合とする。このとき <InlineMath math="U \subset \overline{U \cap D}" /> が成り立つことを証明せよ。（Proposition 2.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \in U" /> を任意にとる。Proposition 2.2-2 (1) より、<InlineMath math="x \in \overline{U \cap D}" /> を示すには、<InlineMath math="x" /> を含む任意の開集合 <InlineMath math="V" /> について <InlineMath math="V \cap (U \cap D) \neq \emptyset" /> を示せばよい。</p>
                        <p className="mt-2"><InlineMath math="V \cap U" /> は開集合であり、<InlineMath math="x" /> を含むので空でない。<InlineMath math="D" /> は稠密なので、Proposition 2.3-1 より、空でない開集合 <InlineMath math="V \cap U" /> は <InlineMath math="D" /> と交わる。すなわち <InlineMath math="(V \cap U) \cap D \neq \emptyset" /> であり、これは <InlineMath math="V \cap (U \cap D) \neq \emptyset" /> を意味する。したがって <InlineMath math="x \in \overline{U \cap D}" /> であり、<InlineMath math="U \subset \overline{U \cap D}" /> が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>非可算集合 <InlineMath math="X" /> に離散位相を入れた空間は、第一可算公理を満たすが、可分ではなく、第二可算公理も満たさないことを証明せよ。（Definition 2.5-2、Definition 2.6-1）</p>
                    <ExerciseSolution>
                        <p>第一可算：各点 <InlineMath math="x \in X" /> について、<InlineMath math="\{\{x\}\}" /> は <InlineMath math="x" /> の近傍基である。実際、<InlineMath math="\{x\}" /> は開集合であり、<InlineMath math="x" /> の任意の近傍 <InlineMath math="V" /> は <InlineMath math="x \in \{x\} \subset V" /> をみたす（Definition 2.5-1）。これは1元からなる可算近傍基である。</p>
                        <p className="mt-2">可分でない：離散位相ではすべての部分集合が閉集合なので、任意の <InlineMath math="D \subset X" /> について <InlineMath math="\overline{D} = D" /> である。したがって稠密な部分集合は <InlineMath math="X" /> 自身のみであるが、<InlineMath math="X" /> は非可算なので、可算な稠密部分集合は存在しない（Definition 2.3-2）。</p>
                        <p className="mt-2">第二可算でない：<InlineMath math="\mathcal{B}" /> を開基とする。各 <InlineMath math="x \in X" /> について、開集合 <InlineMath math="\{x\}" /> は <InlineMath math="\mathcal{B}" /> の元の和集合であり、空でないので、ある <InlineMath math="B_x \in \mathcal{B}" /> が <InlineMath math="B_x \subset \{x\}" /> かつ <InlineMath math="x \in B_x" /> をみたす。すなわち <InlineMath math="B_x = \{x\}" /> である。よって <InlineMath math="x \mapsto B_x" /> は <InlineMath math="X" /> から <InlineMath math="\mathcal{B}" /> への単射であり、<InlineMath math="\mathcal{B}" /> は非可算である。したがって、可算な開基は存在しない（Definition 2.6-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
