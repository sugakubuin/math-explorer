import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_9_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>CW複体の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>位相空間 <InlineMath math="X" /> と閉部分空間の増大列 <InlineMath math="X^0 \subset X^1 \subset X^2 \subset \cdots" /> で、(1) <InlineMath math="X^0" /> は離散空間、(2) <InlineMath math="X^n" /> は <InlineMath math="X^{n-1}" /> に、<InlineMath math="n" /> 次元胞体（円板 <InlineMath math="D^n_\alpha" />）を、接着写像 <InlineMath math="\varphi_\alpha : S^{n-1} \to X^{n-1}" /> で接着して得られる、(3) <InlineMath math="\displaystyle X = \bigcup_n X^n" /> で、<InlineMath math="A \subset X" /> が閉集合であることは、すべての <InlineMath math="n" /> で <InlineMath math="A \cap X^n" /> が閉集合であることと同値（弱位相）、を満たすもの（Definition 1.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>球面 <InlineMath math="S^n" /> の、各次元 <InlineMath math="0, 1, \ldots, n" /> に2個ずつ胞体をもつ胞体分割から、オイラー標数 <InlineMath math="\chi(S^n)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.2-1 より <InlineMath math="c_k = 2" />（<InlineMath math="0 \le k \le n" />）である。Definition 1.4-1 より、<InlineMath math="\displaystyle \chi(S^n) = 2 \sum_{k=0}^{n} (-1)^k" /> で、<InlineMath math="n" /> が偶数のとき <InlineMath math="2" />、奇数のとき <InlineMath math="0" /> である。すなわち <InlineMath math="\chi(S^n) = 1 + (-1)^n" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>複素射影空間 <InlineMath math="\mathbb{C}P^n" /> と、実射影空間 <InlineMath math="\mathbb{R}P^n" /> の胞体の個数を述べ、それぞれのオイラー標数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}P^n" /> は、次元 <InlineMath math="0, 2, 4, \ldots, 2n" /> に1個ずつの胞体をもつ（Proposition 1.2-3）ので、<InlineMath math="\chi(\mathbb{C}P^n) = n + 1" /> である。<InlineMath math="\mathbb{R}P^n" /> は、次元 <InlineMath math="0, 1, \ldots, n" /> に1個ずつの胞体をもつ（Proposition 1.2-2）ので、<InlineMath math="\displaystyle \chi(\mathbb{R}P^n) = \sum_{k=0}^n (-1)^k" /> で、<InlineMath math="n" /> が偶数のとき <InlineMath math="1" />、奇数のとき <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>種数2の向き付け可能な閉曲面 <InlineMath math="\Sigma_2" /> と、向き付け不可能な閉曲面 <InlineMath math="N_3" /> の、標準的な胞体分割の胞体の個数を求め、オイラー標数を計算せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.2-4 より、<InlineMath math="\Sigma_2" /> は、頂点1個、辺 <InlineMath math="2g = 4" /> 個、2次元胞体1個なので、<InlineMath math="\chi(\Sigma_2) = 1 - 4 + 1 = -2" /> である。<InlineMath math="N_3" /> は、頂点1個、辺3個、2次元胞体1個なので、<InlineMath math="\chi(N_3) = 1 - 3 + 1 = -1" /> である。これは、Proposition 1.4-3 の公式 <InlineMath math="2 - 2g" />、<InlineMath math="2 - k" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p>積空間 <InlineMath math="S^2 \times T^2" /> と <InlineMath math="\mathbb{C}P^2 \times \mathbb{R}P^2" /> のオイラー標数を求めよ。ここで <InlineMath math="T^2" /> はトーラスである。</p>
                    <ExerciseSolution>
                        <p>Proposition 1.4-1 より、<InlineMath math="\chi(X \times Y) = \chi(X) \chi(Y)" /> である。<InlineMath math="\chi(S^2) = 2" />、<InlineMath math="\chi(T^2) = 0" /> なので、<InlineMath math="\chi(S^2 \times T^2) = 0" /> である。<InlineMath math="\chi(\mathbb{C}P^2) = 3" />、<InlineMath math="\chi(\mathbb{R}P^2) = 1" /> なので、<InlineMath math="\chi(\mathbb{C}P^2 \times \mathbb{R}P^2) = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>楔和 <InlineMath math="S^1 \vee S^1 \vee S^2" /> の胞体分割を1つ与え、オイラー標数を求めよ。</p>
                    <ExerciseSolution>
                        <p>基点を0次元胞体とし、2つの円周に1次元胞体を1個ずつ、<InlineMath math="S^2" /> に2次元胞体を1個与える（<InlineMath math="S^1" />、<InlineMath math="S^2" /> は、頂点1個と、1次元・2次元胞体1個をもつ）。胞体の個数は、<InlineMath math="c_0 = 1" />、<InlineMath math="c_1 = 2" />、<InlineMath math="c_2 = 1" /> なので、<InlineMath math="\chi = 1 - 2 + 1 = 0" /> である。Proposition 1.4-2 (2) でも確かめられる：<InlineMath math="\chi(S^1 \vee S^1) = 0 + 0 - 1 = -1" />、<InlineMath math="\chi((S^1 \vee S^1) \vee S^2) = -1 + 2 - 1 = 0" />。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>閉曲面の連結和について、<InlineMath math="\chi(X \# Y) = \chi(X) + \chi(Y) - 2" /> が成り立つとして、<InlineMath math="\mathbb{R}P^2 \# \mathbb{R}P^2" /> と <InlineMath math="T^2 \# \mathbb{R}P^2" /> のオイラー標数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\chi(\mathbb{R}P^2) = 1" />、<InlineMath math="\chi(T^2) = 0" /> なので、<InlineMath math="\chi(\mathbb{R}P^2 \# \mathbb{R}P^2) = 1 + 1 - 2 = 0" /> で、これは、クラインの壺 <InlineMath math="N_2" /> の <InlineMath math="2 - 2 = 0" /> と一致する。<InlineMath math="\chi(T^2 \# \mathbb{R}P^2) = 0 + 1 - 2 = -1" /> で、<InlineMath math="N_3" /> の値 <InlineMath math="2 - 3 = -1" /> と一致する（Proposition 1.4-4、Proposition 1.4-3）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>有限 CW 複体はコンパクトであることを証明せよ。（Proposition 1.1-2）</p>
                    <ExerciseSolution>
                        <p>有限 CW 複体 <InlineMath math="X" /> の次元を <InlineMath math="N" /> とする。<InlineMath math="n" /> に関する帰納法で、<InlineMath math="X^n" /> がコンパクトであることを示す。<InlineMath math="X^0" /> は、有限個の点からなる離散空間なのでコンパクトである。<InlineMath math="X^{n-1}" /> がコンパクトとする。Definition 1.1-2 (2) より、<InlineMath math="X^n" /> は、直和 <InlineMath math="\displaystyle X^{n-1} \sqcup \bigsqcup_\alpha D^n_\alpha" /> の商空間である。胞体は有限個なので、この直和は、コンパクト空間の有限個の直和で、コンパクトである。コンパクト空間の連続写像（商写像）による像はコンパクトなので、<InlineMath math="X^n" /> はコンパクトである。<InlineMath math="X = X^N" /> なので、<InlineMath math="X" /> はコンパクトである。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p>有限 CW 複体 <InlineMath math="X, Y" /> について、<InlineMath math="\chi(X \times Y) = \chi(X) \chi(Y)" /> が成り立つことを証明せよ。（Proposition 1.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X, Y" /> の <InlineMath math="n" /> 次元胞体の個数を <InlineMath math="c_n, c'_n" /> とする。Proposition 1.3-3 より、<InlineMath math="X \times Y" /> は、積胞体 <InlineMath math="e^i_\alpha \times e^j_\beta" />（次元 <InlineMath math="i + j" />）を胞体とする CW 複体で、その <InlineMath math="n" /> 次元胞体の個数は、<InlineMath math="\displaystyle \sum_{i+j=n} c_i c'_j" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \chi(X \times Y) &= \sum_n (-1)^n \sum_{i+j=n} c_i c'_j \\ &= \Bigl(\sum_i (-1)^i c_i\Bigr) \Bigl(\sum_j (-1)^j c'_j\Bigr) \end{aligned}" />
                        <p>右辺は <InlineMath math="\chi(X) \chi(Y)" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="A \ne \emptyset" /> の有限 CW 対 <InlineMath math="(X, A)" /> について、<InlineMath math="\chi(X) = \chi(A) + \chi(X/A) - 1" /> が成り立つことを証明せよ。（Proposition 1.4-2 (1)）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X, A" /> の <InlineMath math="n" /> 次元胞体の個数を <InlineMath math="c_n(X), c_n(A)" /> とする。Proposition 1.3-2 より、商複体 <InlineMath math="X/A" /> の胞体は、1点 <InlineMath math="A/A" /> （0次元）と、<InlineMath math="X" /> の胞体のうち <InlineMath math="A" /> に属さないものである。よって、<InlineMath math="n \ge 1" /> で <InlineMath math="c_n(X/A) = c_n(X) - c_n(A)" />、<InlineMath math="c_0(X/A) = 1 + c_0(X) - c_0(A)" /> である。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} \chi(X/A) &= 1 + \sum_{n \ge 0} (-1)^n \bigl(c_n(X) - c_n(A)\bigr) \\ &= 1 + \chi(X) - \chi(A) \end{aligned}" />
                        <p>これを整理して、<InlineMath math="\chi(X) = \chi(A) + \chi(X/A) - 1" /> を得る。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
