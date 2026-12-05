import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_8_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="\mathbb{Z}/36\mathbb{Z}" /> と二面体群 <InlineMath math="D_4" /> の組成因子を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="36 = 2^2 \times 3^2" /> なので、Example 6.2-2 より <InlineMath math="\mathbb{Z}/36\mathbb{Z}" /> の組成因子は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> が 2 個と <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> が 2 個である。たとえば組成列 <InlineMath math="\langle 1 \rangle \supset \langle 2 \rangle \supset \langle 4 \rangle \supset \langle 12 \rangle \supset \{0\}" />（位数 36、18、9、3、1）がこれを与える。</p>
                        <p className="mt-4"><InlineMath math="D_4" /> では、<InlineMath math="\langle r \rangle" /> は指数 2 で正規、<InlineMath math="\langle r^2 \rangle" /> は巡回群 <InlineMath math="\langle r \rangle" /> の部分群で正規なので、<InlineMath math="D_4 \supset \langle r \rangle \supset \langle r^2 \rangle \supset \{e\}" /> は正規列で、因子の位数はすべて 2 である。よって組成因子は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> が 3 個である（Theorem 6.2-1 より組成列によらない）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="G = \mathbb{Z}/2\mathbb{Z} \times S_3" /> の上中心列を求め、<InlineMath math="G" /> が冪零でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>直積の中心は成分ごとの中心の直積なので、<InlineMath math="Z_1 = Z(G) = \mathbb{Z}/2\mathbb{Z} \times Z(S_3) = \mathbb{Z}/2\mathbb{Z} \times \{e\}" /> である。<InlineMath math="G/Z_1 \cong S_3" /> の中心は自明なので <InlineMath math="Z_2 = Z_1" /> であり、以後 <InlineMath math="Z_i = Z_1" /> のまま変わらない。<InlineMath math="Z_1 \neq G" /> なので、<InlineMath math="G" /> は冪零でない（Definition 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>位数 45 の群は冪零群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="45 = 3^2 \times 5" /> である。<InlineMath math="n_3" /> は 5 の約数で 3 を法として 1 なので <InlineMath math="n_3 = 1" />、<InlineMath math="n_5" /> は 9 の約数で 5 を法として 1 なので <InlineMath math="n_5 = 1" /> である（Theorem 3.3-3）。すべてのシロー部分群が正規なので、Theorem 6.5-1 より冪零群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="n \geq 3" /> とする。二面体群 <InlineMath math="D_n" /> が冪零群であるための必要十分条件は、<InlineMath math="n" /> が 2 の冪であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 2^k" /> なら <InlineMath math="|D_n| = 2^{k+1}" /> なので、<InlineMath math="D_n" /> は 2-群であり冪零である（Theorem 6.4-2）。</p>
                        <p className="mt-4"><InlineMath math="n" /> が奇素数 <InlineMath math="p" /> で割り切れるとし、<InlineMath math="x = r^{n/p}" /> とおく。<InlineMath math="x" /> の位数は <InlineMath math="p" />、<InlineMath math="s" /> の位数は 2 で互いに素である。<InlineMath math="D_n" /> が冪零なら Corollary 6.5-1 (1) より <InlineMath math="sx = xs" /> となる。しかし <InlineMath math="sxs^{-1} = x^{-1}" />（2-8 群論I の Proposition 7.3-1）であり、<InlineMath math="x" /> の位数 <InlineMath math="p" /> は 2 より大きいので <InlineMath math="x^{-1} \neq x" /> である。これは矛盾なので、<InlineMath math="D_n" /> は冪零でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="S_4" /> の上中心列と下中心列を求め、<InlineMath math="S_4" /> が冪零でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S_4" /> の共役類で 1 元からなるものは <InlineMath math="\{e\}" /> だけなので（共役類は巡回型ごとに定まり、<InlineMath math="e" /> 以外の巡回型の置換は複数ある）、<InlineMath math="Z(S_4) = \{e\}" /> である。よって上中心列は <InlineMath math="Z_i = \{e\}" /> のまま止まる。</p>
                        <p className="mt-4">下中心列は <InlineMath math="\gamma_2 = [S_4, S_4] = A_4" /> である（Example 6.3-1）。<InlineMath math="\gamma_3 = [A_4, S_4]" /> は <InlineMath math="[A_4, A_4] = V" /> を含み、さらに <InlineMath math="[(1\,2\,3), (1\,2)] = (1\,3\,2)" />（Example 6.4-2 (2) と同じ計算）を含む。<InlineMath math="V" /> と 3-巡回置換が生成する部分群は位数が 4 と 3 の倍数なので <InlineMath math="A_4" /> であり、<InlineMath math="\gamma_3 = A_4" /> である。以後 <InlineMath math="\gamma_i = A_4" /> のまま <InlineMath math="\{e\}" /> に達しない。どちらの列からも <InlineMath math="S_4" /> は冪零でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="p" /> を素数とする。位数 <InlineMath math="p^3" /> の非可換群の中心の位数は <InlineMath math="p" /> であり、冪零類は 2 であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|G| = p^3" /> で <InlineMath math="G" /> は非可換とする。Theorem 1.4-3 とラグランジュの定理より <InlineMath math="|Z(G)| \in \{p, p^2\}" /> である（<InlineMath math="p^3" /> なら可換）。<InlineMath math="|Z(G)| = p^2" /> なら <InlineMath math="G/Z(G)" /> は位数 <InlineMath math="p" /> で巡回群なので、<InlineMath math="G" /> はアーベル群になり矛盾する（Corollary 1.4-2 の証明と同じ議論）。よって <InlineMath math="|Z(G)| = p" /> である。</p>
                        <p className="mt-4">このとき <InlineMath math="G/Z_1" /> は位数 <InlineMath math="p^2" /> なのでアーベル群であり（Corollary 1.4-2）、その中心は全体である。よって <InlineMath math="Z_2 = G" /> である。<InlineMath math="Z_1 \neq G" /> なので冪零類は 2 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="S_3" /> の正規部分群 <InlineMath math="A_3" /> について、<InlineMath math="A_3" /> と <InlineMath math="S_3/A_3" /> はともに冪零群だが、<InlineMath math="S_3" /> は冪零群でないことを確かめよ。可解性について成り立つ Theorem 6.3-2 と比較せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A_3 \cong \mathbb{Z}/3\mathbb{Z}" /> と <InlineMath math="S_3/A_3 \cong \mathbb{Z}/2\mathbb{Z}" /> はアーベル群なので冪零群である（Example 6.4-1 (1)）。一方 <InlineMath math="Z(S_3) = \{e\}" /> なので <InlineMath math="S_3" /> は冪零でない（Example 6.4-1 (3)）。</p>
                        <p className="mt-4">可解性については、<InlineMath math="N" /> と <InlineMath math="G/N" /> が可解なら <InlineMath math="G" /> も可解である（Theorem 6.3-2）。冪零性ではこの主張は成り立たず、冪零群の拡大は冪零とは限らない。実際 <InlineMath math="S_3" /> は可解だが冪零でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>有限群 <InlineMath math="G" /> は、すべての可解な正規部分群を含む可解な正規部分群をただ 1 つもつことを示せ。</p>
                    <ExerciseSolution>
                        <p>まず、可解な正規部分群 <InlineMath math="N, M" /> について <InlineMath math="NM" /> が可解な正規部分群であることを示す。<InlineMath math="NM" /> は正規部分群の積なので正規部分群であり、<InlineMath math="N" /> は <InlineMath math="NM" /> の正規部分群である。第二同型定理（2-8 群論I の Theorem 6.2-1）より</p>
                        <BlockMath math="NM/N \cong M/(M \cap N)" />
                        <p>であり、右辺は可解群 <InlineMath math="M" /> の商群なので可解である（Theorem 6.3-2）。<InlineMath math="N" /> と <InlineMath math="NM/N" /> がともに可解なので、Theorem 6.3-2 より <InlineMath math="NM" /> は可解である。</p>
                        <p className="mt-4"><InlineMath math="G" /> は有限なので、可解な正規部分群は有限個 <InlineMath math="N_1, \ldots, N_t" /> である（<InlineMath math="\{e\}" /> があるので <InlineMath math="t \geq 1" />）。前段を繰り返し使うと、<InlineMath math="R = N_1N_2 \cdots N_t" /> は可解な正規部分群であり、すべての <InlineMath math="N_i" /> を含む。このような <InlineMath math="R'" /> がもう 1 つあれば、<InlineMath math="R' \subset R" /> かつ <InlineMath math="R \subset R'" /> なので <InlineMath math="R = R'" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>冪零群 <InlineMath math="G" /> の <InlineMath math="\{e\}" /> でない正規部分群 <InlineMath math="N" /> について、<InlineMath math="N \cap Z(G) \neq \{e\}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="Z_c = G" /> とする。<InlineMath math="N \cap Z_c = N \neq \{e\}" /> であり <InlineMath math="N \cap Z_0 = \{e\}" /> なので、<InlineMath math="N \cap Z_i \neq \{e\}" /> となる最小の <InlineMath math="i" /> がとれ、<InlineMath math="i \geq 1" /> である。<InlineMath math="x \in N \cap Z_i" />、<InlineMath math="x \neq e" /> をとる。</p>
                        <p className="mt-4"><InlineMath math="g \in G" /> について、<InlineMath math="[x, g] = x\,(gx^{-1}g^{-1})" /> は <InlineMath math="N" /> の正規性から <InlineMath math="N" /> に属する。また <InlineMath math="x \in Z_i" /> なので <InlineMath math="xZ_{i-1}" /> は <InlineMath math="G/Z_{i-1}" /> の中心に属し、<InlineMath math="[x, g] \in Z_{i-1}" /> である。よって <InlineMath math="[x, g] \in N \cap Z_{i-1} = \{e\}" />（<InlineMath math="i" /> の最小性）であり、<InlineMath math="xg = gx" /> である。<InlineMath math="g" /> は任意なので <InlineMath math="x \in Z(G)" /> であり、<InlineMath math="x \in N \cap Z(G)" />、<InlineMath math="x \neq e" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>有限群 <InlineMath math="G" /> について、<InlineMath math="G" /> が冪零群であることと、<InlineMath math="G" /> のすべての極大部分群（<InlineMath math="G" /> と異なる部分群で、それを真に含む部分群が <InlineMath math="G" /> 以外にないもの）が正規部分群であることは同値であることを示せ。必要なら問題 3.8 の結果（正規部分群 <InlineMath math="N" /> と <InlineMath math="N" /> のシロー部分群 <InlineMath math="P" /> について <InlineMath math="G = N_G(P)\,N" />）を用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> が冪零であるとし、<InlineMath math="M" /> を極大部分群とする。Proposition 6.4-2 より <InlineMath math="M \subsetneq N_G(M)" /> であり、<InlineMath math="M" /> の極大性から <InlineMath math="N_G(M) = G" /> である。よって <InlineMath math="M" /> は正規部分群である。</p>
                        <p className="mt-4">逆に、すべての極大部分群が正規であるとする。Theorem 6.5-1 より、すべてのシロー部分群が正規であることを示せばよい。シロー <InlineMath math="p" />-部分群 <InlineMath math="P" /> で正規でないものがあると仮定すると、<InlineMath math="N_G(P) \neq G" /> である。<InlineMath math="G" /> は有限なので、<InlineMath math="N_G(P)" /> を含む極大部分群 <InlineMath math="M" /> がとれ、仮定より <InlineMath math="M" /> は正規である。<InlineMath math="P \subset N_G(P) \subset M" /> なので、<InlineMath math="P" /> は <InlineMath math="M" /> のシロー <InlineMath math="p" />-部分群でもある。問題 3.8 の結果を正規部分群 <InlineMath math="M" /> に適用すると</p>
                        <BlockMath math="G = N_G(P)\,M = M" />
                        <p>となり（<InlineMath math="N_G(P) \subset M" /> より）、<InlineMath math="M \neq G" /> に矛盾する。よってすべてのシロー部分群は正規であり、<InlineMath math="G" /> は冪零である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
