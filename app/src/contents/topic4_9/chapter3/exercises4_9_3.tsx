import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_9_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>空間 <InlineMath math="X = [0, 1] \cup [2, 3] \subset \mathbb{R}" /> の特異ホモロジー群 <InlineMath math="H_n(X)" /> をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の弧状連結成分は、<InlineMath math="[0, 1]" /> と <InlineMath math="[2, 3]" /> の2個で、どちらも可縮である。Proposition 3.1-3 と Proposition 3.2-2 より、<InlineMath math="H_0(X) \cong \mathbb{Z} \oplus \mathbb{Z} = \mathbb{Z}^2" />、<InlineMath math="H_n(X) = 0" />（<InlineMath math="n \ge 1" />）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>球面 <InlineMath math="S^3" /> の特異ホモロジー群 <InlineMath math="H_k(S^3)" /> と、被約ホモロジー群 <InlineMath math="\tilde{H}_k(S^3)" /> を、すべての <InlineMath math="k" /> について求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.5-3 より、<InlineMath math="\tilde{H}_3(S^3) \cong \mathbb{Z}" /> で、<InlineMath math="k \ne 3" /> では <InlineMath math="\tilde{H}_k(S^3) = 0" /> である。<InlineMath math="S^3" /> は弧状連結なので <InlineMath math="H_0(S^3) \cong \mathbb{Z}" /> で、したがって、<InlineMath math="H_k(S^3) \cong \mathbb{Z}" />（<InlineMath math="k = 0, 3" />）、それ以外は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="\mathbb{R}^n" /> と閉円板 <InlineMath math="D^n" /> の被約ホモロジー群を求めよ。</p>
                    <ExerciseSolution>
                        <p>どちらも可縮なので、Proposition 3.2-2 より、すべての <InlineMath math="k" /> について <InlineMath math="\tilde{H}_k(\mathbb{R}^n) = \tilde{H}_k(D^n) = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>円環 <InlineMath math="A = \{z \in \mathbb{C} : 1 \le |z| \le 2\}" /> と、<InlineMath math="\mathbb{R}^3 \setminus \{0\}" /> のホモロジー群を求めよ。ただし、<InlineMath math="A" /> が <InlineMath math="S^1" /> に、<InlineMath math="\mathbb{R}^3 \setminus \{0\}" /> が <InlineMath math="S^2" /> に、それぞれホモトピー同値であることは、既知としてよい。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.2-2 より、ホモトピー同値な空間は同型なホモロジー群をもつ。Theorem 3.5-3 より、<InlineMath math="H_k(A) \cong H_k(S^1)" /> は <InlineMath math="k = 0, 1" /> で <InlineMath math="\mathbb{Z}" />、それ以外で <InlineMath math="0" /> である。同様に、<InlineMath math="H_k(\mathbb{R}^3 \setminus \{0\}) \cong H_k(S^2)" /> は <InlineMath math="k = 0, 2" /> で <InlineMath math="\mathbb{Z}" />、それ以外で <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>対 <InlineMath math="(D^n, S^{n-1})" />（<InlineMath math="n \ge 2" />）の相対ホモロジー群 <InlineMath math="H_k(D^n, S^{n-1})" /> を、対の長完全系列を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.4-1 の被約版の長完全系列</p>
                        <BlockMath math="\tilde{H}_k(D^n) \to H_k(D^n, S^{n-1}) \xrightarrow{\ \partial\ } \tilde{H}_{k-1}(S^{n-1}) \to \tilde{H}_{k-1}(D^n)" />
                        <p>において、<InlineMath math="D^n" /> は可縮なので、両端は <InlineMath math="0" /> である（Proposition 3.2-2）。よって、<InlineMath math="\partial" /> は同型で、<InlineMath math="H_k(D^n, S^{n-1}) \cong \tilde{H}_{k-1}(S^{n-1})" /> である。Theorem 3.5-3 より、これは <InlineMath math="k = n" /> のとき <InlineMath math="\mathbb{Z}" />、それ以外では <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathbb{R}^k" /> と、その原点を除いた空間の対について、相対ホモロジー群 <InlineMath math="H_n(\mathbb{R}^k, \mathbb{R}^k \setminus \{0\})" />（<InlineMath math="k \ge 2" />）を求めよ。ただし、<InlineMath math="\mathbb{R}^k \setminus \{0\}" /> が <InlineMath math="S^{k-1}" /> にホモトピー同値であることは、既知としてよい。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.4-1 の被約版の長完全系列で、<InlineMath math="\mathbb{R}^k" /> が可縮であること（Proposition 3.2-2）から、<InlineMath math="H_n(\mathbb{R}^k, \mathbb{R}^k \setminus \{0\}) \cong \tilde{H}_{n-1}(\mathbb{R}^k \setminus \{0\})" /> を得る。Theorem 3.2-2 と Theorem 3.5-3 より、<InlineMath math="\tilde{H}_{n-1}(\mathbb{R}^k \setminus \{0\}) \cong \tilde{H}_{n-1}(S^{k-1})" /> で、これは <InlineMath math="n = k" /> のとき <InlineMath math="\mathbb{Z}" />、それ以外では <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>連続写像 <InlineMath math="f : S^1 \to S^1" /> が、定数写像とホモトピックならば、<InlineMath math="f_* : H_1(S^1) \to H_1(S^1)" /> は零写像であることを示せ。また、<InlineMath math="f(z) = z" /> のとき、<InlineMath math="f_*" /> は零写像でないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f" /> が定数写像 <InlineMath math="c" /> とホモトピックならば、Theorem 3.2-1 より <InlineMath math="f_* = c_*" /> である。<InlineMath math="c" /> は1点 <InlineMath math="\{p\}" /> を経由し、<InlineMath math="H_1(\{p\}) = 0" /> （Example 3.1-3）なので、<InlineMath math="c_* : H_1(S^1) \to H_1(\{p\}) \to H_1(S^1)" /> は零写像である。よって <InlineMath math="f_* = 0" /> である。</p>
                        <p><InlineMath math="f = \mathrm{id}" /> のとき、<InlineMath math="f_* = \mathrm{id}" /> は <InlineMath math="H_1(S^1) \cong \mathbb{Z} \ne 0" /> 上の恒等写像で、零写像でない。したがって、恒等写像は、定数写像とホモトピックではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="A" /> が <InlineMath math="X" /> のレトラクトで、<InlineMath math="i : A \to X" /> が包含写像のとき、<InlineMath math="i_* : H_n(A) \to H_n(X)" /> は単射であることを証明せよ。さらに、これを用いて、<InlineMath math="S^1" /> は <InlineMath math="D^2" /> のレトラクトでないことを証明せよ。（Proposition 3.2-3）</p>
                    <ExerciseSolution>
                        <p>レトラクション <InlineMath math="r : X \to A" /> は、<InlineMath math="r \circ i = \mathrm{id}_A" /> を満たす。関手性（Proposition 3.1-2）より、<InlineMath math="r_* \circ i_* = (r \circ i)_* = \mathrm{id}" /> である。したがって、<InlineMath math="i_*" /> は左逆写像をもち、単射である。</p>
                        <p><InlineMath math="S^1" /> が <InlineMath math="D^2" /> のレトラクトであると仮定する。すると、<InlineMath math="i_* : H_1(S^1) \to H_1(D^2)" /> が単射になる。しかし、<InlineMath math="H_1(S^1) \cong \mathbb{Z}" /> （Theorem 3.5-3）で、<InlineMath math="D^2" /> が可縮なので <InlineMath math="H_1(D^2) = 0" /> （Proposition 3.2-2）であり、<InlineMath math="\mathbb{Z} \to 0" /> は単射でない。これは矛盾である。よって、<InlineMath math="S^1" /> は <InlineMath math="D^2" /> のレトラクトではない。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>チェイン複体の短完全系列 <InlineMath math="0 \to A_* \xrightarrow{i} B_* \xrightarrow{p} C_* \to 0" /> で、すべての <InlineMath math="n" /> について <InlineMath math="H_n(C_*) = 0" /> ならば、<InlineMath math="i_* : H_n(A_*) \to H_n(B_*)" /> がすべての <InlineMath math="n" /> で同型であることを証明せよ。（Theorem 3.3-2）</p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-2 より、次の完全系列がある。</p>
                        <BlockMath math="H_{n+1}(C) \xrightarrow{\ \partial\ } H_n(A) \xrightarrow{i_*} H_n(B) \xrightarrow{p_*} H_n(C)" />
                        <p>仮定より、両端の <InlineMath math="H_{n+1}(C)" /> と <InlineMath math="H_n(C)" /> は <InlineMath math="0" /> である。完全性より、<InlineMath math="\ker i_* = \mathrm{im}\, \partial = 0" /> なので、<InlineMath math="i_*" /> は単射である。また、<InlineMath math="\mathrm{im}\, i_* = \ker p_* = H_n(B)" /> なので、<InlineMath math="i_*" /> は全射である。よって、<InlineMath math="i_*" /> は同型である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>空でない位相空間の対 <InlineMath math="(X, A)" /> と <InlineMath math="(Y, B)" /> と、対の写像 <InlineMath math="f : (X, A) \to (Y, B)" /> について、<InlineMath math="f_* : H_n(X) \to H_n(Y)" /> と <InlineMath math="(f|_A)_* : H_n(A) \to H_n(B)" /> がすべての <InlineMath math="n" /> で同型ならば、<InlineMath math="f_* : H_n(X, A) \to H_n(Y, B)" /> もすべての <InlineMath math="n" /> で同型であることを証明せよ。（Proposition 3.3-2、Proposition 3.4-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 3.4-1 より、<InlineMath math="f" /> は、対の長完全系列の間の可換な図式を与える。<InlineMath math="n" /> を固定し、次の行を考える。</p>
                        <BlockMath math="\begin{array}{ccccccccc} H_n(A) & \to & H_n(X) & \to & H_n(X, A) & \to & H_{n-1}(A) & \to & H_{n-1}(X) \\ \downarrow & & \downarrow & & \downarrow & & \downarrow & & \downarrow \\ H_n(B) & \to & H_n(Y) & \to & H_n(Y, B) & \to & H_{n-1}(B) & \to & H_{n-1}(Y) \end{array}" />
                        <p>両行は完全で（Theorem 3.4-1）、左の2つと右の2つの縦写像は、仮定よりすべて同型である。したがって、五項補題（Proposition 3.3-2）より、中央の縦写像 <InlineMath math="H_n(X, A) \to H_n(Y, B)" /> も同型である。<InlineMath math="n" /> は任意なので、結論を得る。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
