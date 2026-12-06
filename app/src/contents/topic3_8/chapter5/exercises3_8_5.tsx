import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_8_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>自由群 <InlineMath math="F_2 = F(\{a, b\})" /> において、次を簡約語で表せ。</p>
                    <p>(1) 語 <InlineMath math="ab^{-1}ba^{-1}b" /> の簡約</p>
                    <p>(2) 積 <InlineMath math="(ab^{-1}) \cdot (ba^2)" /></p>
                    <p>(3) <InlineMath math="ab^{-1}a" /> の逆元</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="b^{-1}b" /> を消すと <InlineMath math="aa^{-1}b" />、さらに <InlineMath math="aa^{-1}" /> を消して <InlineMath math="b" /> である。</p>
                        <p>(2) つなぐと <InlineMath math="ab^{-1}ba^2" /> で、<InlineMath math="b^{-1}b" /> を消して <InlineMath math="a^3" /> である。</p>
                        <p>(3) 文字を逆順にして各文字を逆にすると <InlineMath math="a^{-1}ba^{-1}" /> であり（Proposition 5.1-1）、これは簡約語である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="F_2 = F(\{a, b\})" /> から <InlineMath math="S_3" /> への準同型の個数を求めよ。また、そのうち全射であるものの個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>自由群の普遍性（Theorem 5.1-1）より、準同型は <InlineMath math="(a, b)" /> の行き先の組 <InlineMath math="(x, y) \in S_3 \times S_3" /> と一対一に対応するので、<InlineMath math="6^2 = 36" /> 個である。</p>
                        <p className="mt-4">全射であることは、<InlineMath math="x, y" /> が <InlineMath math="S_3" /> を生成することと同値である。<InlineMath math="x" /> が互換（3 通り）なら、<InlineMath math="y \notin \{e, x\}" />（4 通り）のとき生成する（位数 2 の元と別の元が生成する部分群は位数 2 を超え、6 の約数で、互換と 3-巡回置換または 2 つの互換を含むので <InlineMath math="S_3" />）。<InlineMath math="x" /> が 3-巡回置換（2 通り）なら、<InlineMath math="y" /> が互換（3 通り）のときに限り生成する。<InlineMath math="x = e" /> なら生成しない。よって全射は <InlineMath math="3 \times 4 + 2 \times 3 = 18" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p><InlineMath math="G = \langle a, b \mid a^3, b^2, (ab)^2 \rangle" /> から <InlineMath math="S_3" /> への、<InlineMath math="a \mapsto (1\,2\,3)" />、<InlineMath math="b \mapsto (1\,2)" /> で定まる全射準同型が存在することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>フォン・ディックの定理（Theorem 5.2-1）より、像が関係式を満たし <InlineMath math="S_3" /> を生成することを確かめればよい。<InlineMath math="(1\,2\,3)^3 = e" />、<InlineMath math="(1\,2)^2 = e" /> である。<InlineMath math="(1\,2\,3)(1\,2)" /> を右の置換から施すと <InlineMath math="1 \mapsto 3" />、<InlineMath math="2 \mapsto 2" />、<InlineMath math="3 \mapsto 1" /> なので <InlineMath math="(1\,3)" /> であり、その 2 乗は <InlineMath math="e" /> である。<InlineMath math="(1\,2\,3)" /> と <InlineMath math="(1\,2)" /> は <InlineMath math="S_3" /> を生成するので、全射準同型が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="G = \langle a, b \mid a^2, b^2 \rangle" /> は無限群であることを、各 <InlineMath math="n \geq 3" /> について二面体群 <InlineMath math="D_n" /> への全射を作ることで示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D_n" /> の回転を <InlineMath math="r" />、鏡映を <InlineMath math="s" /> とする。<InlineMath math="s" /> と <InlineMath math="sr" /> はどちらも鏡映で、<InlineMath math="s^2 = e" />、<InlineMath math="(sr)^2 = e" />（Proposition 5.2-1）を満たす。よってフォン・ディックの定理（Theorem 5.2-1）より、<InlineMath math="a \mapsto s" />、<InlineMath math="b \mapsto sr" /> で準同型 <InlineMath math="G \to D_n" /> が定まる。<InlineMath math="s \cdot sr = r" /> なので像は <InlineMath math="r" /> と <InlineMath math="s" /> を含み、<InlineMath math="D_n" /> 全体である。</p>
                        <p className="mt-4">したがって、すべての <InlineMath math="n \geq 3" /> について <InlineMath math="|G| \geq |D_n| = 2n" /> であり、<InlineMath math="G" /> は無限群である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>正の整数 <InlineMath math="m, n" /> について、<InlineMath math="\langle a, b \mid a^m, b^n, aba^{-1}b^{-1} \rangle \cong \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>左辺を <InlineMath math="G" /> とする。<InlineMath math="\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}" /> の元 <InlineMath math="(1, 0)" />、<InlineMath math="(0, 1)" /> は、位数がそれぞれ <InlineMath math="m" />、<InlineMath math="n" /> で互いに可換なので関係式を満たし、群全体を生成する。フォン・ディックの定理（Theorem 5.2-1）より全射 <InlineMath math="G \to \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}" /> があり、<InlineMath math="|G| \geq mn" /> である。</p>
                        <p className="mt-4"><InlineMath math="G" /> では <InlineMath math="ab = ba" /> なので、任意の元は <InlineMath math="a^ib^j" /> と書け、<InlineMath math="a^m = b^n = e" /> より <InlineMath math="0 \leq i < m" />、<InlineMath math="0 \leq j < n" /> としてよい。よって <InlineMath math="|G| \leq mn" /> であり、全射は同型である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="G = \langle a, b \mid a^2, b^2, (ab)^3 \rangle" />、<InlineMath math="H = \langle a \rangle" /> について、トッド＝コクセター法で剰余類表を完成させ、<InlineMath math="[G : H]" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>行 1 を <InlineMath math="H" /> とする。<InlineMath math="a \in H" /> より <InlineMath math="1 \cdot a = 1" /> である。行 2 を <InlineMath math="Hb" /> として <InlineMath math="1 \cdot b = 2" /> とし、<InlineMath math="b^2" /> より <InlineMath math="2 \cdot b = 1" /> である。行 3 を <InlineMath math="Hba" /> として <InlineMath math="2 \cdot a = 3" /> とし、<InlineMath math="a^2" /> より <InlineMath math="3 \cdot a = 2" /> である。</p>
                        <p className="mt-4">関係子 <InlineMath math="(ab)^3" /> を行 1 からたどると <InlineMath math="1 \xrightarrow{a} 1 \xrightarrow{b} 2 \xrightarrow{a} 3 \xrightarrow{b} X \xrightarrow{a} Y \xrightarrow{b} 1" /> である。<InlineMath math="b" /> で行 1 に移るのは行 2 だけなので <InlineMath math="Y = 2" />、<InlineMath math="a" /> で行 2 に移るのは行 3 だけなので <InlineMath math="X = 3" />、すなわち <InlineMath math="3 \cdot b = 3" /> である。表は次のとおりである。</p>
                        <table>
                            <thead>
                                <tr><th>行</th><th>代表元</th><th><InlineMath math="a" /></th><th><InlineMath math="b" /></th></tr>
                            </thead>
                            <tbody>
                                <tr><td>1</td><td><InlineMath math="H" /></td><td>1</td><td>2</td></tr>
                                <tr><td>2</td><td><InlineMath math="Hb" /></td><td>3</td><td>1</td></tr>
                                <tr><td>3</td><td><InlineMath math="Hba" /></td><td>2</td><td>3</td></tr>
                            </tbody>
                        </table>
                        <p><InlineMath math="(ab)^3" /> を行 2 からたどると <InlineMath math="2 \to 3 \to 3 \to 2 \to 1 \to 1 \to 2" />、行 3 からは <InlineMath math="3 \to 2 \to 1 \to 1 \to 2 \to 3 \to 3" /> で元に戻り、<InlineMath math="a^2" />、<InlineMath math="b^2" /> も各行で恒等的に働く。<InlineMath math="a" /> は行 1 を固定する。Theorem 5.3-1 より <InlineMath math="[G : H] = 3" /> である（実際 <InlineMath math="G \cong S_3" />、<InlineMath math="|H| = 2" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>準同型 <InlineMath math="\varphi : F_2 = F(\{a, b\}) \to \mathbb{Z}/3\mathbb{Z}" /> を <InlineMath math="a \mapsto 1" />、<InlineMath math="b \mapsto 0" /> で定め、<InlineMath math="H = \ker \varphi" /> とする。代表元 <InlineMath math="1, a, a^2" /> を用いてシュライヤー生成元を求め、<InlineMath math="H" /> の階数がシュライヤーの指数公式と一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\varphi" /> は全射なので <InlineMath math="[F_2 : H] = 3" /> で、右剰余類は <InlineMath math="H, Ha, Ha^2" /> である。<InlineMath math="Hb = H" /> に注意して <InlineMath math="t\,s\,(\overline{ts})^{-1}" /> を計算すると、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} t = 1 &: \ a\,a^{-1} = 1, \quad b, \\ t = a &: \ a^2\,a^{-2} = 1, \quad aba^{-1}, \\ t = a^2 &: \ a^3, \quad a^2ba^{-2} \end{aligned}" />
                        <p>（各行の左が <InlineMath math="s = a" />、右が <InlineMath math="s = b" />）。空語を除くと、シュライヤー生成元は <InlineMath math="b" />、<InlineMath math="aba^{-1}" />、<InlineMath math="a^2ba^{-2}" />、<InlineMath math="a^3" /> の 4 つである。Theorem 5.4-2 の階数は <InlineMath math="1 + 3(2 - 1) = 4" /> で一致し、<InlineMath math="H \cong F_4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>自由群 <InlineMath math="F(S)" /> の単位元でない元は、すべて無限位数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w \neq 1" /> を簡約語とする。<InlineMath math="w" /> の先頭の文字が末尾の文字の逆である限り両端の文字を取り除くことを繰り返すと、簡約語 <InlineMath math="u, v" /> で</p>
                        <BlockMath math="w = u\,v\,u^{-1}" />
                        <p>（文字列としての連結）となり、<InlineMath math="v" /> は空語でなく、<InlineMath math="v" /> の先頭の文字は末尾の文字の逆でないものが得られる。ここで <InlineMath math="v" /> が空語になることはない：両端を取り除いて空語になるなら、<InlineMath math="w" /> の中央に <InlineMath math="xx^{-1}" /> の形の 2 文字が現れ、<InlineMath math="w" /> が簡約語であることに反する。</p>
                        <p className="mt-4"><InlineMath math="n \geq 1" /> について、<InlineMath math="v" /> を <InlineMath math="n" /> 個連結した語 <InlineMath math="v^n" /> は、つなぎ目で <InlineMath math="v" /> の末尾の文字と先頭の文字が並ぶが、これらは互いに逆でないので簡約語である。さらに <InlineMath math="uv^nu^{-1}" /> のつなぎ目は、<InlineMath math="w = uvu^{-1}" /> が簡約語であることから簡約できない。よって <InlineMath math="w^n = uv^nu^{-1}" /> は長さ <InlineMath math="2|u| + n|v| > 0" /> の簡約語であり、空語でない。したがって <InlineMath math="w^n \neq 1" /> がすべての <InlineMath math="n \geq 1" /> について成り立ち、<InlineMath math="w" /> は無限位数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>有限集合 <InlineMath math="S, R" /> について <InlineMath math="|R| < |S|" /> なら、<InlineMath math="\langle S \mid R \rangle" /> は無限群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>語 <InlineMath math="w" /> と <InlineMath math="s \in S" /> について、<InlineMath math="w" /> に現れる <InlineMath math="s" /> の個数から <InlineMath math="s^{-1}" /> の個数を引いたものを <InlineMath math="e_s(w)" /> とする。整数 <InlineMath math="c_s" />（<InlineMath math="s \in S" />）を与えると、Theorem 5.1-1 より <InlineMath math="s \mapsto c_s" /> で準同型 <InlineMath math="f : F(S) \to \mathbb{Z}" /> が定まり、</p>
                        <BlockMath math="f(w) = \sum_{s \in S} c_s\,e_s(w)" />
                        <p>である。</p>
                        <p className="mt-4">未知数 <InlineMath math="c_s" /> についての連立一次方程式 <InlineMath math="\displaystyle \sum_s e_s(r)\,c_s = 0" />（<InlineMath math="r \in R" />）は、方程式の個数 <InlineMath math="|R|" /> が未知数の個数 <InlineMath math="|S|" /> より少ない有理数係数の斉次方程式なので、零でない有理数解をもつ。分母を払って、零でない整数解 <InlineMath math="(c_s)" /> がとれる。</p>
                        <p className="mt-4">このとき <InlineMath math="f" /> は <InlineMath math="R" /> のすべての元を 0 に送るので、フォン・ディックの定理（Theorem 5.2-1）より準同型 <InlineMath math="\bar{f} : \langle S \mid R \rangle \to \mathbb{Z}" /> を引き起こす。像は <InlineMath math="c_s \neq 0" /> となる <InlineMath math="s" /> の像 <InlineMath math="c_s" /> を含むので、<InlineMath math="\mathbb{Z}" /> の零でない部分群であり、無限集合である。よって <InlineMath math="\langle S \mid R \rangle" /> は無限群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>群 <InlineMath math="G = \langle a, b \mid aba^{-1}b^{-2},\ bab^{-1}a^{-2} \rangle" />（関係式 <InlineMath math="aba^{-1} = b^2" />、<InlineMath math="bab^{-1} = a^2" />）は自明な群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> で計算する。関係式から <InlineMath math="ab = b^2a" /> と <InlineMath math="ba = a^2b" /> を得る。よって</p>
                        <BlockMath math="ab = b^2a = b(ba) = b\,a^2b" />
                        <p>であり、右から <InlineMath math="b^{-1}" /> をかけて <InlineMath math="a = ba^2" />、さらに右から <InlineMath math="a^{-2}" /> をかけて <InlineMath math="a^{-1} = b" /> を得る。</p>
                        <p className="mt-4">これを最初の関係式に代入すると <InlineMath math="aba^{-1} = a\,a^{-1}a^{-1} = a^{-1} = b" /> なので、<InlineMath math="b = b^2" />、すなわち <InlineMath math="b = e" /> である。すると <InlineMath math="a = b^{-1} = e" /> である。<InlineMath math="G" /> は <InlineMath math="a, b" /> で生成されるので、<InlineMath math="G = \{e\}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
