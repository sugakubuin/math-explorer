import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_9_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>0次元胞体1個と2次元胞体1個からなる <InlineMath math="S^2" /> の CW 構造から、胞体チェイン複体を書き、ホモロジー群を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.1-1 より、<InlineMath math="C_0^{CW} \cong \mathbb{Z}" />、<InlineMath math="C_2^{CW} \cong \mathbb{Z}" /> で、ほかは <InlineMath math="0" /> である。<InlineMath math="d_2 : C_2^{CW} \to C_1^{CW} = 0" />、<InlineMath math="d_1 = 0" /> なので、境界写像はすべて <InlineMath math="0" /> で、Theorem 5.3-1 より、<InlineMath math="H_0 \cong \mathbb{Z}" />、<InlineMath math="H_2 \cong \mathbb{Z}" />、<InlineMath math="H_1 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>複素射影平面 <InlineMath math="\mathbb{C}P^2" />（次元 <InlineMath math="0, 2, 4" /> に1個ずつの胞体をもつ）のホモロジー群を求めよ。</p>
                    <ExerciseSolution>
                        <p>偶数次元の胞体だけからなるので、Proposition 5.4-1 より、<InlineMath math="H_k(\mathbb{C}P^2) \cong C_k^{CW}" /> である。すなわち、<InlineMath math="H_0 \cong H_2 \cong H_4 \cong \mathbb{Z}" /> で、<InlineMath math="H_1 = H_3 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>種数2の向き付け可能な閉曲面 <InlineMath math="\Sigma_2" /> と、向き付け不可能な閉曲面 <InlineMath math="N_3" /> のホモロジー群を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 5.4-2 より、<InlineMath math="H_*(\Sigma_2)" /> は、<InlineMath math="H_0 \cong \mathbb{Z}" />、<InlineMath math="H_1 \cong \mathbb{Z}^4" />、<InlineMath math="H_2 \cong \mathbb{Z}" /> である。<InlineMath math="H_*(N_3)" /> は、<InlineMath math="H_0 \cong \mathbb{Z}" />、<InlineMath math="H_1 \cong \mathbb{Z}^2 \oplus \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>実射影空間 <InlineMath math="\mathbb{R}P^3" /> は、各次元 <InlineMath math="0, 1, 2, 3" /> に1個ずつの胞体をもち、胞体境界写像は <InlineMath math="d_k = 1 + (-1)^k" /> 倍であるとして（Theorem 5.4-1 の証明）、そのホモロジー群を計算せよ。</p>
                    <ExerciseSolution>
                        <p>胞体チェイン複体は、<InlineMath math="\mathbb{Z} \xrightarrow{d_3 = 0} \mathbb{Z} \xrightarrow{d_2 = 2} \mathbb{Z} \xrightarrow{d_1 = 0} \mathbb{Z}" /> である。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} H_0 &= \mathbb{Z}, \\ H_1 &= \ker d_1 / \mathrm{im}\, d_2 = \mathbb{Z} / 2\mathbb{Z}, \\ H_2 &= \ker d_2 / \mathrm{im}\, d_3 = 0, \\ H_3 &= \ker d_3 = \mathbb{Z} \end{aligned}" />
                        <p>これは Theorem 5.4-1 の結果と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>円周 <InlineMath math="S^1" /> に、2次元胞体を、次数 <InlineMath math="3" /> の写像 <InlineMath math="z \mapsto z^3" /> で接着して得られる CW 複体 <InlineMath math="X" /> のホモロジー群を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="X" /> の胞体は、0次元1個、1次元1個、2次元1個である。付着次数は <InlineMath math="3" /> なので、Theorem 5.2-1 より <InlineMath math="d_2 = 3" /> で、<InlineMath math="d_1 = 0" /> である。したがって、<InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_1 = \mathbb{Z}/3" />、<InlineMath math="H_2 = \ker d_2 = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>頂点1個と辺 <InlineMath math="a, b" /> からなる円周の楔和に、2次元胞体を、語 <InlineMath math="a a b^{-1} b^{-1}" /> に沿って接着して得られる複体 <InlineMath math="X" /> のホモロジー群を求めよ。</p>
                    <ExerciseSolution>
                        <p>語 <InlineMath math="a a b^{-1} b^{-1}" /> での <InlineMath math="a" /> の指数和は <InlineMath math="2" />、<InlineMath math="b" /> の指数和は <InlineMath math="-2" /> である。Proposition 5.2-1 と Theorem 5.2-1 より、<InlineMath math="d_2 e = 2a - 2b" /> である。<InlineMath math="d_1 = 0" /> なので、<InlineMath math="H_1 = \mathbb{Z}^2 / \langle (2, -2) \rangle" /> で、基底 <InlineMath math="u = a - b, \; b" /> をとると、<InlineMath math="\mathbb{Z}^2 / \langle 2u \rangle \cong \mathbb{Z}/2 \oplus \mathbb{Z}" /> である。<InlineMath math="d_2" /> は単射なので <InlineMath math="H_2 = 0" /> で、<InlineMath math="H_0 = \mathbb{Z}" /> である。これは、<InlineMath math="N_2" />（クラインの壺）のホモロジー群である（Proposition 5.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>弧状連結な空間 <InlineMath math="X" /> の基本群が <InlineMath math="\pi_1(X) \cong \langle a, b \mid a^2 b^{-3} \rangle" /> であるとき、<InlineMath math="H_1(X)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 5.5-1 より、<InlineMath math="H_1(X) \cong \pi_1(X)^{ab}" /> である。アーベル化は <InlineMath math="\mathbb{Z}^2 / \langle (2, -3) \rangle" /> である。<InlineMath math="(2, -3)" /> は、<InlineMath math="\gcd(2, 3) = 1" /> より、<InlineMath math="\mathbb{Z}^2" /> の基底の一部にとれる（例えば、<InlineMath math="(2, -3)" /> と <InlineMath math="(1, -1)" /> は基底で、行列式は <InlineMath math="-2 + 3 = 1" /> である）。したがって、<InlineMath math="H_1(X) \cong \mathbb{Z}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>有限 CW 複体 <InlineMath math="X" /> の <InlineMath math="n" /> 次元胞体の個数を <InlineMath math="c_n" /> とするとき、次を証明せよ。ただし、有限生成自由アーベル群からなる有限なチェイン複体について、階数の交代和がホモロジー群のベッチ数の交代和に等しいこと（Lemma 4.5-1）は、既知としてよい。（Corollary 5.3-1）</p>
                    <BlockMath math="\sum_n (-1)^n c_n = \sum_n (-1)^n b_n(X)" />
                    <ExerciseSolution>
                        <p>Proposition 5.1-1 より、胞体チェイン群 <InlineMath math="C_n^{CW}" /> は、階数 <InlineMath math="c_n" /> の自由アーベル群で、胞体チェイン複体は有限である（Proposition 5.1-2）。Lemma 4.5-1 を適用すると、次が成り立つ。</p>
                        <BlockMath math="\sum_n (-1)^n c_n = \sum_n (-1)^n \mathrm{rank}\, H_n(C_*^{CW})" />
                        <p>Theorem 5.3-1 より、<InlineMath math="H_n(C_*^{CW}) \cong H_n(X)" /> なので、右辺は <InlineMath math="\displaystyle \sum_n (-1)^n b_n(X)" /> に等しい。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>有限 CW 複体 <InlineMath math="X" /> が、偶数次元の胞体だけからなるとき、すべての <InlineMath math="n" /> で <InlineMath math="H_n(X) \cong C_n^{CW}" /> であり、特に <InlineMath math="n" /> が奇数のとき <InlineMath math="H_n(X) = 0" /> であることを証明せよ。（Proposition 5.4-1）</p>
                    <ExerciseSolution>
                        <p>Proposition 5.1-1 より、<InlineMath math="n" /> が奇数のとき <InlineMath math="C_n^{CW} = 0" /> である。境界写像 <InlineMath math="d_n : C_n^{CW} \to C_{n-1}^{CW}" /> の定義域と値域のうち、どちらかの添え字は奇数なので、どちらかは <InlineMath math="0" /> である。したがって、すべての <InlineMath math="n" /> で <InlineMath math="d_n = 0" /> で、<InlineMath math="H_n(C_*^{CW}) = C_n^{CW}" /> となる。Theorem 5.3-1 より <InlineMath math="H_n(X) \cong C_n^{CW}" /> で、<InlineMath math="n" /> が奇数のときは <InlineMath math="0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>実射影平面 <InlineMath math="\mathbb{R}P^2" /> の任意の連続な自己写像 <InlineMath math="f" /> は、不動点をもつことを証明せよ。ただし、<InlineMath math="\mathbb{R}P^2" /> は、有限な単体的複体の多面体としてよい（Definition 2.4-3）。（Theorem 5.6-2）</p>
                    <ExerciseSolution>
                        <p>Theorem 5.4-1 より、<InlineMath math="H_0 \cong \mathbb{Z}" />、<InlineMath math="H_1 \cong \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> である。Definition 5.6-1 では、自由部分 <InlineMath math="H_n / \mathrm{Tor}" /> 上のトレースをとる。<InlineMath math="H_1" /> は有限群なので自由部分は <InlineMath math="0" />、<InlineMath math="H_2 = 0" /> である。<InlineMath math="H_0 \cong \mathbb{Z}" /> は、<InlineMath math="\mathbb{R}P^2" /> が弧状連結なので、<InlineMath math="f_*" /> は恒等写像で、トレースは <InlineMath math="1" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="L(f) = 1 - 0 + 0 = 1 \ne 0" />
                        <p>Theorem 5.6-2 より、<InlineMath math="f" /> は不動点をもつ。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
