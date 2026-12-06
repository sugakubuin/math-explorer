import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_5_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="8" number={1}>
                    <p>位相空間 <InlineMath math="X" /> が連結であることの定義を述べ、開かつ閉な部分集合を用いた同値条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 8.1-1 より、<InlineMath math="X" /> が連結であるとは、<InlineMath math="X = U \cup V" />、<InlineMath math="U \cap V = \emptyset" />、<InlineMath math="U \neq \emptyset" />、<InlineMath math="V \neq \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> が存在しないことをいう。</p>
                        <p className="mt-2">Proposition 8.1-1 (2) より、これは <InlineMath math="X" /> の開かつ閉な部分集合が <InlineMath math="\emptyset" /> と <InlineMath math="X" /> のみであることと同値である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={2}>
                    <p>位相空間が弧状連結であることの定義を述べ、連結性との関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 8.3-1 より、<InlineMath math="X" /> が弧状連結であるとは、任意の2点 <InlineMath math="x, y \in X" /> に対して、連続写像 <InlineMath math="\gamma: [0, 1] \to X" /> で <InlineMath math="\gamma(0) = x" />、<InlineMath math="\gamma(1) = y" /> をみたすもの（道）が存在することをいう。</p>
                        <p className="mt-2">Theorem 8.3-1 より、弧状連結な空間は連結である。逆は一般には成り立たない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={3}>
                    <p>位相空間 <InlineMath math="X" /> の点 <InlineMath math="x" /> を含む連結成分の定義と、局所連結であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>Definition 8.4-1 より、<InlineMath math="x" /> を含む連結成分とは、<InlineMath math="x" /> を含むすべての連結部分集合の和集合である。</p>
                        <p className="mt-2">Definition 8.4-2 より、<InlineMath math="X" /> が点 <InlineMath math="x" /> で局所連結であるとは、<InlineMath math="x" /> の任意の近傍が、<InlineMath math="x" /> を含む連結な部分近傍をもつことをいう。すべての点で局所連結な空間を局所連結空間という。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="8" number={4}>
                    <p>次の空間が連結かどうかを判定せよ。</p>
                    <p>(1) 2点以上をもつ集合 <InlineMath math="X" /> に離散位相を入れた空間。</p>
                    <p>(2) 集合 <InlineMath math="X" /> に密着位相を入れた空間。</p>
                    <p>(3) 有理数全体 <InlineMath math="\mathbb{Q}" />（<InlineMath math="\mathbb{R}" /> の相対位相）。</p>
                    <ExerciseSolution>
                        <p>(1) 連結でない。<InlineMath math="x \in X" /> をとり、<InlineMath math="U = \{x\}" />、<InlineMath math="V = X \setminus \{x\}" /> とおくと、離散位相ではこれらは開集合であり、空でなく、互いに素で <InlineMath math="X = U \cup V" /> である。よって分割が存在する（Definition 8.1-1）。</p>
                        <p className="mt-4">(2) 連結である。開集合は <InlineMath math="\emptyset" /> と <InlineMath math="X" /> のみなので、空でない互いに素な2つの開集合は存在しない。</p>
                        <p className="mt-4">(3) 連結でない。<InlineMath math="U = \mathbb{Q} \cap (-\infty, \sqrt{2})" />、<InlineMath math="V = \mathbb{Q} \cap (\sqrt{2}, \infty)" /> とおくと、これらは <InlineMath math="\mathbb{Q}" /> の開集合であり、<InlineMath math="\sqrt{2} \notin \mathbb{Q}" /> より <InlineMath math="\mathbb{Q} = U \cup V" />、<InlineMath math="U \cap V = \emptyset" /> で、どちらも空でない。よって <InlineMath math="\mathbb{Q}" /> は連結でない（これは Theorem 8.1-1 の「連結集合は区間である」とも整合する）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={5}>
                    <p>連結空間から <InlineMath math="\mathbb{R}" /> への連続関数の像が区間になることを用いて、次を示せ。（Corollary 8.2-1）</p>
                    <p>(1) 方程式 <InlineMath math="x^3 + x - 1 = 0" /> は区間 <InlineMath math="(0, 1)" /> に解をもつ。</p>
                    <p>(2) 連続写像 <InlineMath math="f: [0, 1] \to [0, 1]" /> は不動点（<InlineMath math="f(x) = x" /> をみたす点）をもつ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="g(x) = x^3 + x - 1" /> は <InlineMath math="[0, 1]" /> 上の連続関数であり、<InlineMath math="[0, 1]" /> は連結である（Theorem 8.1-1）。<InlineMath math="g(0) = -1 < 0 < 1 = g(1)" /> であるから、Corollary 8.2-1 より <InlineMath math="g(x) = 0" /> となる <InlineMath math="x \in [0, 1]" /> が存在する。<InlineMath math="g(0) \neq 0" />、<InlineMath math="g(1) \neq 0" /> なので <InlineMath math="x \in (0, 1)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="g(x) = f(x) - x" /> とおくと、<InlineMath math="g" /> は <InlineMath math="[0, 1]" /> 上連続で、<InlineMath math="g(0) = f(0) \geq 0" />、<InlineMath math="g(1) = f(1) - 1 \leq 0" /> である。<InlineMath math="g(0) = 0" /> または <InlineMath math="g(1) = 0" /> ならばそれが不動点である。そうでなければ <InlineMath math="g(0) > 0 > g(1)" /> であり、Corollary 8.2-1 より <InlineMath math="g(x) = 0" /> となる <InlineMath math="x" /> が存在する。この <InlineMath math="x" /> が <InlineMath math="f(x) = x" /> をみたす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={6}>
                    <p>半開区間 <InlineMath math="[0, 1)" /> と実数直線 <InlineMath math="\mathbb{R}" /> は同相でないことを示せ。（Proposition 8.2-1）</p>
                    <ExerciseSolution>
                        <p>同相写像 <InlineMath math="h: [0, 1) \to \mathbb{R}" /> が存在したと仮定する。<InlineMath math="h" /> の <InlineMath math="[0, 1) \setminus \{0\} = (0, 1)" /> への制限は、<InlineMath math="(0, 1)" /> から <InlineMath math="\mathbb{R} \setminus \{h(0)\}" /> への同相写像を与える（全単射であり、制限とその逆写像の制限はともに連続である、Proposition 3.3-2）。</p>
                        <p className="mt-2">一方、<InlineMath math="(0, 1)" /> は区間であるから連結である（Theorem 8.1-1）。しかし <InlineMath math="\mathbb{R} \setminus \{h(0)\}" /> は区間でない（<InlineMath math="h(0) - 1" /> と <InlineMath math="h(0) + 1" /> を含むが、その間の <InlineMath math="h(0)" /> を含まない）ので連結でない（Theorem 8.1-1）。これは連結性が位相的不変量であること（Proposition 8.2-1）に反する。したがって <InlineMath math="[0, 1) \not\cong \mathbb{R}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={7}>
                    <p>次の空間の連結成分を求めよ。</p>
                    <p>(1) <InlineMath math="X = (-1, 0) \cup (0, 1] \cup [2, 3] \subset \mathbb{R}" /></p>
                    <p>(2) <InlineMath math="\mathbb{Q}" />（<InlineMath math="\mathbb{R}" /> の相対位相）</p>
                    <ExerciseSolution>
                        <p>(1) 区間は連結であり（Theorem 8.1-1）、<InlineMath math="(-1, 0)" />、<InlineMath math="(0, 1]" />、<InlineMath math="[2, 3]" /> は互いに離れている。これらのうち2つにまたがる集合は、2つの区間の間の点（<InlineMath math="0" /> や <InlineMath math="(1, 2)" /> の点）を含まないので区間でなく、連結でない。よって各区間は極大な連結集合であり、連結成分は <InlineMath math="(-1, 0)" />、<InlineMath math="(0, 1]" />、<InlineMath math="[2, 3]" /> の3つである（Definition 8.4-1）。</p>
                        <p className="mt-4">(2) <InlineMath math="A \subset \mathbb{Q}" /> が2点以上を含むとき、<InlineMath math="a < b" /> をとり、<InlineMath math="a < c < b" /> となる無理数 <InlineMath math="c" /> をとれば <InlineMath math="c \notin A" /> なので、<InlineMath math="A" /> は区間でなく連結でない（Theorem 8.1-1）。したがって連結集合は1点集合のみであり、各点の連結成分はその点自身 <InlineMath math="\{q\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={8}>
                    <p>次を示せ。</p>
                    <p>(1) 正方形 <InlineMath math="[0, 1] \times [0, 1]" />（<InlineMath math="\mathbb{R}^2" /> の部分空間）は連結である。</p>
                    <p>(2) <InlineMath math="[0, 1] \times \{0, 1\}" />（<InlineMath math="\mathbb{R}^2" /> の部分空間）は連結でない。</p>
                    <ExerciseSolution>
                        <p>(1) 閉区間 <InlineMath math="[0, 1]" /> は連結である（Theorem 8.1-1）。連結空間の積は連結であるから（Proposition 8.2-2）、<InlineMath math="[0, 1] \times [0, 1]" /> は連結である。ここで、<InlineMath math="\mathbb{R}^2" /> の部分空間としての位相と、<InlineMath math="[0, 1]" /> どうしの積位相は一致する（開長方形の和集合として表される集合が開集合である）。</p>
                        <p className="mt-4">(2) <InlineMath math="A = [0, 1] \times \{0, 1\}" /> とし、<InlineMath math="U = A \cap \{ (x, y) \mid y < 1/2 \}" />、<InlineMath math="V = A \cap \{ (x, y) \mid y > 1/2 \}" /> とおく。<InlineMath math="U = [0, 1] \times \{0\}" />、<InlineMath math="V = [0, 1] \times \{1\}" /> は <InlineMath math="A" /> の空でない開集合であり、交わらず、和集合は <InlineMath math="A" /> である。よって <InlineMath math="A" /> は連結でない（Definition 8.1-1）。2点からなる離散空間 <InlineMath math="\{0, 1\}" /> が連結でないため、積も連結でなくなる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="8" number={9}>
                    <p>位相空間 <InlineMath math="X" /> の連結部分集合の族 <InlineMath math="\{A_\lambda\}_{\lambda \in \Lambda}" /> が共通の点 <InlineMath math="p" /> を含むならば、和集合 <InlineMath math="\displaystyle A = \bigcup_\lambda A_\lambda" /> は連結であることを証明せよ。（Proposition 8.1-2 (1)）</p>
                    <ExerciseSolution>
                        <p>Proposition 8.1-1 (3) より、<InlineMath math="A" /> から2点離散空間 <InlineMath math="\{0, 1\}" /> への任意の連続写像 <InlineMath math="g" /> が定数写像であることを示せばよい。</p>
                        <p className="mt-2">各 <InlineMath math="\lambda" /> について、制限 <InlineMath math="g|_{A_\lambda}: A_\lambda \to \{0, 1\}" /> は連続である（Proposition 3.3-2）。<InlineMath math="A_\lambda" /> は連結なので、Proposition 8.1-1 (3) より <InlineMath math="g|_{A_\lambda}" /> は定数であり、<InlineMath math="p \in A_\lambda" /> より、その値は <InlineMath math="g(p)" /> である。したがって、任意の <InlineMath math="x \in A" /> について、<InlineMath math="x \in A_\lambda" /> となる <InlineMath math="\lambda" /> をとれば <InlineMath math="g(x) = g(p)" /> である。よって <InlineMath math="g" /> は定数写像であり、<InlineMath math="A" /> は連結である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={10}>
                    <p><InlineMath math="f: X \to Y" /> を連続写像とする。<InlineMath math="X" /> が連結ならば、像 <InlineMath math="f(X)" />（<InlineMath math="Y" /> の相対位相）も連結であることを証明せよ。（Theorem 8.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h: f(X) \to \{0, 1\}" /> を連続写像とする。Proposition 8.1-1 (3) より、<InlineMath math="h" /> が定数写像であることを示せばよい。</p>
                        <p className="mt-2">写像 <InlineMath math="\tilde{f}: X \to f(X)" />（<InlineMath math="\tilde{f}(x) = f(x)" />）は連続である（Proposition 5.1-4）。したがって <InlineMath math="h \circ \tilde{f}: X \to \{0, 1\}" /> は連続写像の合成として連続であり（Proposition 3.3-1）、<InlineMath math="X" /> が連結であるから、Proposition 8.1-1 (3) より定数写像である。<InlineMath math="\tilde{f}" /> は <InlineMath math="f(X)" /> への全射であるから、<InlineMath math="h" /> も定数写像である。</p>
                        <p className="mt-2">したがって、Proposition 8.1-1 (3) より <InlineMath math="f(X)" /> は連結である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="8" number={11}>
                    <p>弧状連結な位相空間は連結であることを証明せよ。（Theorem 8.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> を弧状連結とし、<InlineMath math="g: X \to \{0, 1\}" /> を連続写像とする。Proposition 8.1-1 (3) より、<InlineMath math="g" /> が定数であることを示せばよい。</p>
                        <p className="mt-2"><InlineMath math="x, y \in X" /> を任意にとる。<InlineMath math="X" /> は弧状連結なので、連続写像 <InlineMath math="\gamma: [0, 1] \to X" /> で <InlineMath math="\gamma(0) = x" />、<InlineMath math="\gamma(1) = y" /> をみたすものがある。合成 <InlineMath math="g \circ \gamma: [0, 1] \to \{0, 1\}" /> は連続である（Proposition 3.3-1）。閉区間 <InlineMath math="[0, 1]" /> は区間であるから連結であり（Theorem 8.1-1）、Proposition 8.1-1 (3) より <InlineMath math="g \circ \gamma" /> は定数写像である。したがって <InlineMath math="g(x) = g(\gamma(0)) = g(\gamma(1)) = g(y)" /> である。</p>
                        <p className="mt-2"><InlineMath math="x, y" /> は任意なので <InlineMath math="g" /> は定数写像であり、Proposition 8.1-1 (3) より <InlineMath math="X" /> は連結である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
