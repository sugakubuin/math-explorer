import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_8_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="\mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/6\mathbb{Z}" /> のそれぞれについて、巡回群であるかどうかを、元の位数を調べて判定せよ。</p>
                    <ExerciseSolution>
                        <p>直積の元 <InlineMath math="(a, b)" /> の位数は、<InlineMath math="a" /> と <InlineMath math="b" /> の位数の最小公倍数である（Proposition 4.1-1）。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}" /> では、<InlineMath math="(1, 1)" /> の位数は <InlineMath math="\mathrm{lcm}(3, 4) = 12" /> で群の位数に等しいので、巡回群である。</p>
                        <p className="mt-4"><InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/6\mathbb{Z}" /> では、成分の位数はそれぞれ 2 と 6 の約数なので、元の位数は <InlineMath math="\mathrm{lcm}" /> をとっても 6 の約数であり、12 にならない。よって巡回群でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="2^4 \equiv 1 \pmod 5" /> より、<InlineMath math="\varphi_c(x) = 2^c x" /> は準同型 <InlineMath math="\varphi : \mathbb{Z}/4\mathbb{Z} \to \mathrm{Aut}(\mathbb{Z}/5\mathbb{Z})" /> を定める。半直積 <InlineMath math="G = \mathbb{Z}/5\mathbb{Z} \rtimes_\varphi \mathbb{Z}/4\mathbb{Z}" /> において、<InlineMath math="(1, 1)(2, 3)" /> を計算し、<InlineMath math="(1, 1)" /> の逆元を求めよ。また、<InlineMath math="G" /> が非可換であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>積の定義（Definition 4.2-1）より</p>
                        <BlockMath math="(1, 1)(2, 3) = (1 + 2 \cdot 2,\ 1 + 3) = (5, 4) = (0, 0)" />
                        <p>である。単位元は <InlineMath math="(0, 0)" /> なので、<InlineMath math="(1, 1)" /> の逆元は <InlineMath math="(2, 3)" /> である。公式 <InlineMath math="(\varphi_{-1}(-1), -1) = (2^3 \cdot 4, 3) = (2, 3)" />（<InlineMath math="32 \equiv 2" />）とも一致する。</p>
                        <p className="mt-4"><InlineMath math="(1, 0)(0, 1) = (1, 1)" />、<InlineMath math="(0, 1)(1, 0) = (2, 1)" /> なので、<InlineMath math="G" /> は非可換である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>次の短完全列が分裂するかどうかを判定せよ。ただし <InlineMath math="\iota" /> は <InlineMath math="\iota(x) = 2x" />、<InlineMath math="\pi" /> は 2 を法とする還元とする。</p>
                    <p>(1) <InlineMath math="1 \to \mathbb{Z}/3\mathbb{Z} \xrightarrow{\iota} \mathbb{Z}/6\mathbb{Z} \xrightarrow{\pi} \mathbb{Z}/2\mathbb{Z} \to 1" /></p>
                    <p>(2) <InlineMath math="1 \to \mathbb{Z}/2\mathbb{Z} \xrightarrow{\iota} \mathbb{Z}/4\mathbb{Z} \xrightarrow{\pi} \mathbb{Z}/2\mathbb{Z} \to 1" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\iota" /> の像は <InlineMath math="\{0, 2, 4\}" /> で、<InlineMath math="\pi" /> の核に等しい。<InlineMath math="s(0) = 0" />、<InlineMath math="s(1) = 3" /> とすると、<InlineMath math="3 + 3 = 6 = 0" /> より <InlineMath math="s" /> は準同型であり、<InlineMath math="\pi(3) = 1" /> なので切断である。よって分裂する（Definition 4.4-2）。実際 <InlineMath math="\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="1" /> に写る元は 1 と 3 で、どちらも位数 4 なので、<InlineMath math="2s(1) = 0" /> を満たす切断は存在しない。よって分裂しない（Example 4.4-3 (2)）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\mathrm{Aut}(\mathbb{Z}/8\mathbb{Z})" /> はクラインの四元群と同型であり、<InlineMath math="\mathrm{Aut}(\mathbb{Z}/9\mathbb{Z})" /> は位数 6 の巡回群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>Lemma 4.3-1 より <InlineMath math="\mathrm{Aut}(\mathbb{Z}/n\mathbb{Z}) \cong (\mathbb{Z}/n\mathbb{Z})^\times" /> である。</p>
                        <p className="mt-4"><InlineMath math="(\mathbb{Z}/8\mathbb{Z})^\times = \{1, 3, 5, 7\}" /> であり、<InlineMath math="3^2 = 9 \equiv 1" />、<InlineMath math="5^2 = 25 \equiv 1" />、<InlineMath math="7^2 = 49 \equiv 1" /> なので、単位元以外の元の位数はすべて 2 である。位数 4 のアーベル群で位数 4 の元をもたないので、巡回群でなく、<InlineMath math="\langle 3 \rangle" /> と <InlineMath math="\langle 5 \rangle" /> の内部直積として <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> と同型である（Theorem 4.1-1）。</p>
                        <p className="mt-4"><InlineMath math="(\mathbb{Z}/9\mathbb{Z})^\times = \{1, 2, 4, 5, 7, 8\}" /> は位数 6 である。2 の冪を 9 を法として計算すると <InlineMath math="2, 4, 8, 7, 5, 1" /> となり、すべての元が現れるので、2 が生成する位数 6 の巡回群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>位数 55 の群を同型を除いてすべて求めよ。非可換なものについては、半直積としての具体的な作用を 1 つ与えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="55 = 5 \times 11" /> で、<InlineMath math="5 \mid 11 - 1 = 10" /> である。Theorem 4.3-1 (2) より、位数 55 の群は <InlineMath math="\mathbb{Z}/55\mathbb{Z}" /> と非可換な半直積 <InlineMath math="\mathbb{Z}/11\mathbb{Z} \rtimes_\varphi \mathbb{Z}/5\mathbb{Z}" /> の 2 種類である。</p>
                        <p className="mt-4">作用には、<InlineMath math="(\mathbb{Z}/11\mathbb{Z})^\times" /> の位数 5 の元が必要である。<InlineMath math="3^2 = 9" />、<InlineMath math="3^3 = 27 \equiv 5" />、<InlineMath math="3^4 \equiv 15 \equiv 4" />、<InlineMath math="3^5 \equiv 12 \equiv 1" /> なので、3 の位数は 5 である。よって <InlineMath math="\varphi_c(x) = 3^c x" /> は自明でない準同型 <InlineMath math="\mathbb{Z}/5\mathbb{Z} \to \mathrm{Aut}(\mathbb{Z}/11\mathbb{Z})" /> を定める。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="S_4" /> の部分群 <InlineMath math="V = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}" /> と、4 を固定する置換全体 <InlineMath math="H \cong S_3" /> について、<InlineMath math="S_4" /> は <InlineMath math="V" /> と <InlineMath math="H" /> の内部半直積であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> は単位元と型 <InlineMath math="(2, 2)" /> の置換全体からなる。共役は巡回型を保つので（2-8 群論I の Theorem 7.1-3）、<InlineMath math="\sigma V \sigma^{-1} = V" /> であり、<InlineMath math="V" /> は正規部分群である。<InlineMath math="V" /> の単位元以外の元はどれも 4 を動かすので、<InlineMath math="V \cap H = \{e\}" /> である。</p>
                        <p className="mt-4">よって <InlineMath math="vh = v'h'" /> なら <InlineMath math="v'^{-1}v = h'h^{-1} \in V \cap H = \{e\}" /> となり、<InlineMath math="VH" /> の元は <InlineMath math="4 \times 6 = 24" /> 個で、<InlineMath math="VH = S_4" /> である。以上より <InlineMath math="S_4" /> は <InlineMath math="V" /> と <InlineMath math="H" /> の内部半直積であり、Theorem 4.2-1 より <InlineMath math="S_4 \cong V_4 \rtimes S_3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\varphi_0 = \mathrm{id}" />、<InlineMath math="\varphi_1(x) = -x" /> から定まる準同型 <InlineMath math="\varphi : \mathbb{Z}/4\mathbb{Z} \to \mathrm{Aut}(\mathbb{Z}/3\mathbb{Z})" />（<InlineMath math="\varphi_c(x) = (-1)^c x" />）による半直積 <InlineMath math="G = \mathbb{Z}/3\mathbb{Z} \rtimes_\varphi \mathbb{Z}/4\mathbb{Z}" /> は、位数 12 の非可換群であり、<InlineMath math="A_4" /> とも <InlineMath math="D_6" /> とも同型でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(-1)^4 = 1" /> なので <InlineMath math="\varphi" /> は矛盾なく定まる準同型であり、<InlineMath math="|G| = 3 \times 4 = 12" /> である。<InlineMath math="(1, 0)(0, 1) = (1, 1)" />、<InlineMath math="(0, 1)(1, 0) = (-1, 1) = (2, 1)" /> なので非可換である。</p>
                        <p className="mt-4"><InlineMath math="(0, 1)^k = (0, k)" /> なので、<InlineMath math="(0, 1)" /> の位数は 4 である。<InlineMath math="A_4" /> の元の位数は 1、2、3 のいずれかである（巡回型は <InlineMath math="(1,1,1,1)" />、<InlineMath math="(2, 2)" />、<InlineMath math="(3, 1)" />）。<InlineMath math="D_6" /> の元は回転（位数は 6 の約数）と鏡映（位数 2）であり、位数 4 の元はない。同型写像は元の位数を保つので、<InlineMath math="G" /> は <InlineMath math="A_4" /> とも <InlineMath math="D_6" /> とも同型でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p><InlineMath math="p" /> を素数とする。位数 <InlineMath math="p^2" /> の群は、<InlineMath math="\mathbb{Z}/p^2\mathbb{Z}" /> または <InlineMath math="\mathbb{Z}/p\mathbb{Z} \times \mathbb{Z}/p\mathbb{Z}" /> と同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|G| = p^2" /> とする。<InlineMath math="G" /> はアーベル群である（Corollary 1.4-2）。<InlineMath math="G" /> が位数 <InlineMath math="p^2" /> の元をもてば、<InlineMath math="G" /> は巡回群で <InlineMath math="\mathbb{Z}/p^2\mathbb{Z}" /> と同型である。</p>
                        <p className="mt-4">そうでないとき、ラグランジュの定理より単位元以外の元の位数はすべて <InlineMath math="p" /> である。<InlineMath math="a \neq e" /> をとり、<InlineMath math="b \notin \langle a \rangle" /> をとる（<InlineMath math="|\langle a \rangle| = p < p^2" /> なので可能）。<InlineMath math="H = \langle a \rangle" />、<InlineMath math="K = \langle b \rangle" /> はともに位数 <InlineMath math="p" /> で、アーベル群の部分群なので正規である。<InlineMath math="H \cap K" /> は <InlineMath math="K" /> の部分群で <InlineMath math="b" /> を含まないので <InlineMath math="K" /> と異なり、位数は <InlineMath math="p" /> の約数で <InlineMath math="p" /> でないので 1 である。</p>
                        <p className="mt-4">このとき <InlineMath math="hk = h'k'" /> なら <InlineMath math="h'^{-1}h = k'k^{-1} \in H \cap K = \{e\}" /> なので、<InlineMath math="HK" /> の元は <InlineMath math="p^2" /> 個あり、<InlineMath math="HK = G" /> である。よって <InlineMath math="G" /> は <InlineMath math="H" /> と <InlineMath math="K" /> の内部直積であり、Theorem 4.1-1 より</p>
                        <BlockMath math="G \cong H \times K \cong \mathbb{Z}/p\mathbb{Z} \times \mathbb{Z}/p\mathbb{Z}" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>有限群 <InlineMath math="H, K" /> の位数 <InlineMath math="m = |H|" />、<InlineMath math="n = |K|" /> が互いに素であるとする。<InlineMath math="H \times K" /> の任意の部分群 <InlineMath math="L" /> は、<InlineMath math="H" /> の部分群 <InlineMath math="A" /> と <InlineMath math="K" /> の部分群 <InlineMath math="B" /> によって <InlineMath math="L = A \times B" /> と書けることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A = \{h \in H \mid (h, e) \in L\}" />、<InlineMath math="B = \{k \in K \mid (e, k) \in L\}" /> とおく。<InlineMath math="L" /> が部分群なので、<InlineMath math="A" />、<InlineMath math="B" /> はそれぞれ <InlineMath math="H" />、<InlineMath math="K" /> の部分群である。<InlineMath math="(a, e), (e, b) \in L" /> なら <InlineMath math="(a, b) = (a, e)(e, b) \in L" /> なので、<InlineMath math="A \times B \subset L" /> である。</p>
                        <p className="mt-4">逆の包含を示す。<InlineMath math="\gcd(m, n) = 1" /> より <InlineMath math="um + vn = 1" /> となる整数 <InlineMath math="u, v" /> がある。<InlineMath math="(h, k) \in L" /> とすると、ラグランジュの定理より <InlineMath math="h^m = e" />、<InlineMath math="k^n = e" /> なので</p>
                        <BlockMath math="\begin{aligned} (h, k)^{vn} &= (h^{vn},\ k^{vn}) \\ &= (h^{1 - um},\ e) = (h, e) \end{aligned}" />
                        <p>であり、これは <InlineMath math="L" /> に属する。よって <InlineMath math="h \in A" /> である。同様に <InlineMath math="(h, k)^{um} = (e, k) \in L" /> より <InlineMath math="k \in B" /> である。したがって <InlineMath math="(h, k) \in A \times B" /> であり、<InlineMath math="L = A \times B" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>クラインの四元群 <InlineMath math="V_4 = \{0, a, b, c\}" />（加法で書き、<InlineMath math="a + b = c" />、<InlineMath math="x + x = 0" />）について、<InlineMath math="\mathrm{Aut}(V_4) \cong S_3" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V_4" /> はアーベル群で、<InlineMath math="a + b = c" />、<InlineMath math="b + c = a" />、<InlineMath math="a + c = b" /> を満たす。すなわち、相異なる 2 つの非零元の和は残りの非零元である。<InlineMath math="X = \{a, b, c\}" /> とおく。</p>
                        <p className="mt-4">自己同型 <InlineMath math="f" /> は単位元 0 を 0 に送る全単射なので、<InlineMath math="X" /> の置換を引き起こす。これにより準同型 <InlineMath math="\Theta : \mathrm{Aut}(V_4) \to \mathrm{Sym}(X) \cong S_3" /> が得られ、<InlineMath math="f" /> は <InlineMath math="X" /> 上の値と <InlineMath math="f(0) = 0" /> で決まるので、<InlineMath math="\Theta" /> は単射である。</p>
                        <p className="mt-4">全射であることを示す。<InlineMath math="X" /> の任意の置換 <InlineMath math="\sigma" /> を、<InlineMath math="\sigma(0) = 0" /> として <InlineMath math="V_4" /> の全単射に拡張する。<InlineMath math="\sigma(x + y) = \sigma(x) + \sigma(y)" /> をすべての <InlineMath math="x, y" /> について確かめる。</p>
                        <p>(i) <InlineMath math="x" /> か <InlineMath math="y" /> が 0 のときは明らかである。</p>
                        <p>(ii) <InlineMath math="x = y \neq 0" /> のとき、左辺は <InlineMath math="\sigma(0) = 0" />、右辺は <InlineMath math="\sigma(x) + \sigma(x) = 0" /> である。</p>
                        <p>(iii) <InlineMath math="x, y" /> が相異なる非零元のとき、<InlineMath math="x + y = z" /> は <InlineMath math="X" /> の残りの元である。<InlineMath math="\sigma" /> は <InlineMath math="X" /> の全単射なので <InlineMath math="\sigma(x), \sigma(y), \sigma(z)" /> は相異なり、<InlineMath math="\sigma(x) + \sigma(y)" /> は残りの元 <InlineMath math="\sigma(z)" /> に等しい。</p>
                        <p className="mt-4">よって <InlineMath math="\sigma" /> は自己同型であり、<InlineMath math="\Theta" /> は全射である。以上より <InlineMath math="\mathrm{Aut}(V_4) \cong S_3" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
