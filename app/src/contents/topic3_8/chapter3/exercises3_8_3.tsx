import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_8_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>シローの第三定理を述べよ。また、位数 200 の群はシロー 5-部分群をただ 1 つもち、単純群でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|G| = p^km" />（<InlineMath math="p \nmid m" />）とし、シロー <InlineMath math="p" />-部分群の個数を <InlineMath math="n_p" /> とすると、<InlineMath math="n_p" /> は <InlineMath math="m" /> の約数であり、<InlineMath math="n_p \equiv 1 \pmod p" /> である（Theorem 3.3-3）。</p>
                        <p className="mt-4"><InlineMath math="200 = 5^2 \times 8" /> なので、<InlineMath math="n_5" /> は 8 の約数 <InlineMath math="1, 2, 4, 8" /> のいずれかである。このうち 5 を法として 1 と合同なのは 1 だけなので <InlineMath math="n_5 = 1" /> である。Corollary 3.3-1 より、位数 25 のシロー 5-部分群は正規部分群であり、<InlineMath math="\{e\}" /> でも全体でもないので、<InlineMath math="G" /> は単純群でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>交代群 <InlineMath math="A_5" />（位数 60）は単純群である。このことを用いて、<InlineMath math="A_5" /> のシロー 5-部分群の個数 <InlineMath math="n_5" /> とシロー 3-部分群の個数 <InlineMath math="n_3" /> を求め、位数 5 の元と位数 3 の元の個数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="60 = 5 \times 12" /> なので <InlineMath math="n_5" /> は 12 の約数で 5 を法として 1、よって <InlineMath math="n_5 \in \{1, 6\}" /> である。<InlineMath math="n_5 = 1" /> ならシロー 5-部分群が正規になり単純性に反するので、<InlineMath math="n_5 = 6" /> である。</p>
                        <p className="mt-4">同様に <InlineMath math="60 = 3 \times 20" /> なので <InlineMath math="n_3" /> は 20 の約数で 3 を法として 1、よって <InlineMath math="n_3 \in \{1, 4, 10\}" /> である。<InlineMath math="n_3 = 1" /> は単純性に反する。<InlineMath math="n_3 = [A_5 : N_{A_5}(P)]" /> が 4 なら、<InlineMath math="A_5" /> は左剰余類 4 個の集合に作用し、核が正規部分群になる。単純性より核は自明（全体なら <InlineMath math="N_{A_5}(P) = A_5" /> となり矛盾）なので <InlineMath math="A_5" /> は <InlineMath math="S_4" /> に埋め込まれるが、<InlineMath math="60 > 24" /> で矛盾する。よって <InlineMath math="n_3 = 10" /> である。</p>
                        <p className="mt-4">素数位数の部分群どうしの共通部分は自明なので、位数 5 の元は <InlineMath math="6 \times 4 = 24" /> 個、位数 3 の元は <InlineMath math="10 \times 2 = 20" /> 個である。実際、5-巡回置換は 24 個、3-巡回置換は 20 個ある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>位数 35 の群と位数 33 の群は巡回群であることを確かめよ。また、位数 21 の群について同じ議論が使えない理由を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p < q" /> を素数とし <InlineMath math="p \nmid q - 1" /> なら、位数 <InlineMath math="pq" /> の群は巡回群である（Theorem 3.4-1）。<InlineMath math="35 = 5 \times 7" /> では <InlineMath math="5 \nmid 6" />、<InlineMath math="33 = 3 \times 11" /> では <InlineMath math="3 \nmid 10" /> なので、どちらも巡回群しかない。</p>
                        <p className="mt-4"><InlineMath math="21 = 3 \times 7" /> では <InlineMath math="3 \mid 6" /> なので <InlineMath math="n_3 \in \{1, 7\}" /> となり、<InlineMath math="n_3 = 7" /> の可能性を排除できない。実際、位数 21 の非可換群が存在する（Example 3.4-4）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p>位数 99 の群はアーベル群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="99 = 3^2 \times 11" /> である。<InlineMath math="n_{11}" /> は 9 の約数で 11 を法として 1 なので <InlineMath math="n_{11} = 1" /> である。<InlineMath math="n_3" /> は 11 の約数で 3 を法として 1 であり、<InlineMath math="11 \equiv 2 \pmod 3" /> なので <InlineMath math="n_3 = 1" /> である。よってシロー 3-部分群 <InlineMath math="P" />（位数 9）とシロー 11-部分群 <InlineMath math="Q" />（位数 11）はどちらも正規部分群である（Corollary 3.3-1）。</p>
                        <p className="mt-4">位数が互いに素なので <InlineMath math="P \cap Q = \{e\}" /> である。<InlineMath math="a \in P" />、<InlineMath math="b \in Q" /> について、交換子 <InlineMath math="aba^{-1}b^{-1}" /> は <InlineMath math="Q" /> の正規性から <InlineMath math="Q" /> に、<InlineMath math="P" /> の正規性から <InlineMath math="P" /> に属するので <InlineMath math="e" /> であり、<InlineMath math="ab = ba" /> である（Theorem 3.4-1 の証明と同じ議論）。</p>
                        <p className="mt-4"><InlineMath math="PQ = \{ab \mid a \in P, b \in Q\}" /> は、<InlineMath math="ab = a'b'" /> なら <InlineMath math="a'^{-1}a = b'b^{-1} \in P \cap Q = \{e\}" /> となることから <InlineMath math="9 \times 11 = 99" /> 個の元をもち、<InlineMath math="G = PQ" /> である。<InlineMath math="P" /> は位数 <InlineMath math="3^2" /> なのでアーベル群（Corollary 1.4-2）、<InlineMath math="Q" /> は素数位数なので巡回群である。よって</p>
                        <BlockMath math="\begin{aligned} (ab)(a'b') &= (aa')(bb') \\ &= (a'a)(b'b) = (a'b')(ab) \end{aligned}" />
                        <p>となり、<InlineMath math="G" /> はアーベル群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>位数 56 の群は単純群でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="56 = 2^3 \times 7" /> である。<InlineMath math="n_7" /> は 8 の約数で 7 を法として 1 なので <InlineMath math="n_7 \in \{1, 8\}" /> である。<InlineMath math="n_7 = 1" /> ならシロー 7-部分群が正規部分群なので単純群でない。</p>
                        <p className="mt-4"><InlineMath math="n_7 = 8" /> とする。位数 7 の部分群 8 個は互いに自明な共通部分をもち、それぞれ位数 7 の元を 6 個含むので、位数 7 の元は <InlineMath math="8 \times 6 = 48" /> 個ある。残りの元は <InlineMath math="56 - 48 = 8" /> 個である。シロー 2-部分群は位数 8 で位数 7 の元を含まないので、この 8 個の元の集合に一致する。よってシロー 2-部分群はただ 1 つであり、<InlineMath math="n_2 = 1" /> で正規部分群になる。いずれの場合も単純群でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="p" /> を素数とする。対称群 <InlineMath math="S_p" /> のシロー <InlineMath math="p" />-部分群の個数が <InlineMath math="(p - 2)!" /> であることを示し、シローの第三定理からウィルソンの定理 <InlineMath math="(p - 1)! \equiv -1 \pmod p" /> を導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p! = p \times (p - 1)!" /> で <InlineMath math="p \nmid (p - 1)!" /> なので、シロー <InlineMath math="p" />-部分群の位数は <InlineMath math="p" /> である。<InlineMath math="S_p" /> で位数 <InlineMath math="p" /> の元は <InlineMath math="p" />-巡回置換であり（2-8 群論I の Proposition 7.1-2）、その個数は <InlineMath math="p!/p = (p - 1)!" /> である。</p>
                        <p className="mt-4">位数 <InlineMath math="p" /> の部分群はそれぞれ位数 <InlineMath math="p" /> の元を <InlineMath math="p - 1" /> 個含み、異なる 2 つの共通部分は自明である。よって</p>
                        <BlockMath math="n_p = \frac{(p - 1)!}{p - 1} = (p - 2)!" />
                        <p>である。Theorem 3.3-3 より <InlineMath math="(p - 2)! \equiv 1 \pmod p" /> なので、両辺に <InlineMath math="p - 1" /> をかけて <InlineMath math="(p - 1)! \equiv p - 1 \equiv -1 \pmod p" /> を得る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>位数 105 の群は単純群でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="105 = 3 \times 5 \times 7" /> である。<InlineMath math="n_7" /> は 15 の約数 <InlineMath math="1, 3, 5, 15" /> のうち 7 を法として 1 のものなので <InlineMath math="n_7 \in \{1, 15\}" /> である。<InlineMath math="n_5" /> は 21 の約数 <InlineMath math="1, 3, 7, 21" /> のうち 5 を法として 1 のものなので <InlineMath math="n_5 \in \{1, 21\}" /> である。</p>
                        <p className="mt-4"><InlineMath math="n_7 = 15" /> かつ <InlineMath math="n_5 = 21" /> とすると、位数 7 の元が <InlineMath math="15 \times 6 = 90" /> 個、位数 5 の元が <InlineMath math="21 \times 4 = 84" /> 個あり、合計 174 個が 105 を超えて矛盾する。よって <InlineMath math="n_7 = 1" /> または <InlineMath math="n_5 = 1" /> であり、対応するシロー部分群が自明でない真の正規部分群になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="G = S_3" />、<InlineMath math="H = \{ e, (1\,2) \}" /> とし、<InlineMath math="\varphi \colon H \to \{ \pm 1 \}" /> を符号とする。<InlineMath math="g = (1\,2\,3)" /> の移送 <InlineMath math="V(g)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="[G : H] = 3" /> である。<InlineMath math="\langle g \rangle" /> は位数 <InlineMath math="3" /> で <InlineMath math="H" /> の元を単位元しか含まないので、<InlineMath math="G/H" /> に可移に作用し、軌道は1つで長さ <InlineMath math="3" /> である。</p>
                        <p>Lemma 3.5-1 より <InlineMath math="V(g) = \varphi(g^3) = \varphi(e) = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p>有限群 <InlineMath math="G" /> の正規部分群 <InlineMath math="N" /> と、<InlineMath math="N" /> のシロー <InlineMath math="p" />-部分群 <InlineMath math="P" /> について、<InlineMath math="G = N_G(P)\,N" /> であることを示せ（フラッティーニの論法）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g \in G" /> とする。<InlineMath math="N" /> は正規なので <InlineMath math="gPg^{-1} \subset gNg^{-1} = N" /> であり、<InlineMath math="gPg^{-1}" /> は <InlineMath math="P" /> と同じ位数をもつので <InlineMath math="N" /> のシロー <InlineMath math="p" />-部分群である。シローの第二定理（Theorem 3.3-2）を <InlineMath math="N" /> に適用すると、<InlineMath math="gPg^{-1} = nPn^{-1}" /> となる <InlineMath math="n \in N" /> が存在する。</p>
                        <p className="mt-4">このとき <InlineMath math="(n^{-1}g)P(n^{-1}g)^{-1} = P" /> なので <InlineMath math="n^{-1}g \in N_G(P)" /> であり、</p>
                        <BlockMath math="g = n\,(n^{-1}g) \in N\,N_G(P)" />
                        <p>である。<InlineMath math="N" /> は正規なので <InlineMath math="N\,N_G(P) = N_G(P)\,N" /> であり（<InlineMath math="nh = h(h^{-1}nh)" />）、<InlineMath math="G \subset N_G(P)\,N" /> を得る。逆の包含は明らかである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>有限群 <InlineMath math="G" /> のシロー <InlineMath math="p" />-部分群 <InlineMath math="P" /> と、<InlineMath math="N_G(P) \subset H" /> を満たす部分群 <InlineMath math="H" /> について、<InlineMath math="N_G(H) = H" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H \subset N_G(H)" /> は明らかなので、逆を示す。<InlineMath math="g \in N_G(H)" /> とする。<InlineMath math="P \subset N_G(P) \subset H" /> なので <InlineMath math="P" /> は <InlineMath math="H" /> に含まれ、<InlineMath math="|P|" /> は <InlineMath math="|G|" /> を割り切る <InlineMath math="p" /> の最大冪なので、<InlineMath math="H" /> のシロー <InlineMath math="p" />-部分群でもある。また <InlineMath math="gPg^{-1} \subset gHg^{-1} = H" /> なので、<InlineMath math="gPg^{-1}" /> も <InlineMath math="H" /> のシロー <InlineMath math="p" />-部分群である。</p>
                        <p className="mt-4">シローの第二定理（Theorem 3.3-2）を <InlineMath math="H" /> に適用すると、<InlineMath math="gPg^{-1} = hPh^{-1}" /> となる <InlineMath math="h \in H" /> が存在する。すると <InlineMath math="h^{-1}g \in N_G(P) \subset H" /> なので、<InlineMath math="g = h\,(h^{-1}g) \in H" /> である。よって <InlineMath math="N_G(H) \subset H" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p>有限群 <InlineMath math="G" /> のシロー <InlineMath math="p" />-部分群を <InlineMath math="P" /> とする。</p>
                    <p>(1) <InlineMath math="N_G(P)" /> に含まれる <InlineMath math="p" />-部分群 <InlineMath math="H" /> は、<InlineMath math="H \subset P" /> を満たすことを示せ。</p>
                    <p>(2) <InlineMath math="P" /> は <InlineMath math="N_G(P)" /> のただ 1 つのシロー <InlineMath math="p" />-部分群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="P" /> は <InlineMath math="N_G(P)" /> の正規部分群であり、<InlineMath math="H \subset N_G(P)" /> なので、<InlineMath math="PH" /> は <InlineMath math="N_G(P)" /> の部分群である（2-8 群論I の Theorem 6.2-1）。その位数は</p>
                        <BlockMath math="|PH| = \frac{|P|\,|H|}{|P \cap H|}" />
                        <p>であり、<InlineMath math="|P|" />、<InlineMath math="|H|" />、<InlineMath math="|P \cap H|" /> はすべて <InlineMath math="p" /> の冪なので、<InlineMath math="|PH|" /> も <InlineMath math="p" /> の冪である。<InlineMath math="PH" /> は <InlineMath math="G" /> の <InlineMath math="p" />-部分群で <InlineMath math="P" /> を含み、<InlineMath math="|P|" /> は <InlineMath math="|G|" /> を割り切る <InlineMath math="p" /> の最大冪なので、ラグランジュの定理より <InlineMath math="|PH| \leq |P|" /> である。よって <InlineMath math="PH = P" />、すなわち <InlineMath math="H \subset P" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="P" /> は <InlineMath math="N_G(P)" /> に含まれ、<InlineMath math="|N_G(P)|" /> は <InlineMath math="|G|" /> の約数なので、<InlineMath math="P" /> は <InlineMath math="N_G(P)" /> のシロー <InlineMath math="p" />-部分群である。<InlineMath math="Q" /> を <InlineMath math="N_G(P)" /> の任意のシロー <InlineMath math="p" />-部分群とすると、(1) より <InlineMath math="Q \subset P" /> であり、位数が等しいので <InlineMath math="Q = P" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p>位数が <InlineMath math="2m" />（<InlineMath math="m" /> は奇数）の有限群は、指数 <InlineMath math="2" /> の正規部分群をもつことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>シロー <InlineMath math="2" /> 部分群 <InlineMath math="P" /> は位数 <InlineMath math="2" /> なので巡回群である。<InlineMath math="2" /> は <InlineMath math="|G| = 2m" /> の最小の素因子である。</p>
                        <p>Corollary 3.5-1 より、<InlineMath math="G" /> は正規 <InlineMath math="2" /> 補群 <InlineMath math="K" /> をもつ。<InlineMath math="K" /> は位数が <InlineMath math="m" /> の正規部分群なので、指数は <InlineMath math="2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
