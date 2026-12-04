import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_8_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>置換 <InlineMath math="\sigma = (1\,2)(1\,3\,4)" /> を互いに素な巡回置換の積で表し、<InlineMath math="\sigma" /> の位数と符号を求めよ。ただし積は右の因子を先に施す。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(1\,3\,4)" /> を先に施すと、<InlineMath math="1 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 4 \mapsto 4" />、<InlineMath math="4 \mapsto 1 \mapsto 2" />、<InlineMath math="2 \mapsto 2 \mapsto 1" /> なので</p>
                        <BlockMath math="\sigma = (1\,3\,4\,2)" />
                        <p className="mt-2">である（Theorem 7.1-1）。長さ <InlineMath math="4" /> の巡回置換なので、位数は <InlineMath math="4" />（Proposition 7.1-2）、符号は <InlineMath math="(-1)^{4-1} = -1" /> である（Corollary 7.1-1）。これは <InlineMath math="\mathrm{sgn}((1\,2))\,\mathrm{sgn}((1\,3\,4)) = (-1) \cdot 1" /> とも一致する（Theorem 7.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>交代群 <InlineMath math="A_n" /> の定義を述べよ。また、<InlineMath math="|A_5|" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geq 2" /> について、偶置換全体 <InlineMath math="A_n = \mathrm{Ker}\, \mathrm{sgn} = \{\sigma \in S_n \mid \mathrm{sgn}(\sigma) = 1\}" /> を <InlineMath math="n" /> 次の交代群という（Definition 7.2-1）。</p>
                        <p className="mt-2">Proposition 7.2-1 より <InlineMath math="|A_n| = n!/2" /> なので、<InlineMath math="|A_5| = 120/2 = 60" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>二面体群 <InlineMath math="D_n" /> の生成元 <InlineMath math="r" />、<InlineMath math="s" /> がみたす関係式を述べよ。また、<InlineMath math="D_5" /> において <InlineMath math="(r^2s)(rs)" /> を <InlineMath math="r^k" /> または <InlineMath math="r^ks" />（<InlineMath math="0 \leq k < 5" />）の形で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r^n = s^2 = e" />、<InlineMath math="srs^{-1} = r^{-1}" />、<InlineMath math="sr^k = r^{-k}s" /> が成り立つ（Proposition 7.3-1）。</p>
                        <p className="mt-2"><InlineMath math="sr = r^{-1}s" /> を使うと</p>
                        <BlockMath math="(r^2s)(rs) = r^2(sr)s = r^2r^{-1}s^2 = r" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="S_5" /> の共役類はいくつあるか。また、<InlineMath math="(1\,2\,3)(4\,5)" /> の共役類の元の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 7.1-3 より、<InlineMath math="S_5" /> の共役類は巡回型、すなわち <InlineMath math="5" /> を正の整数の和に分ける方法と 1 対 1 に対応する。分け方は</p>
                        <BlockMath math="\begin{aligned} &5, \quad 4 + 1, \quad 3 + 2, \quad 3 + 1 + 1, \\ &2 + 2 + 1, \quad 2 + 1 + 1 + 1, \\ &1 + 1 + 1 + 1 + 1 \end{aligned}" />
                        <p className="mt-2">の 7 通りなので、共役類は 7 個である。</p>
                        <p className="mt-2"><InlineMath math="(1\,2\,3)(4\,5)" /> の巡回型は <InlineMath math="(3, 2)" /> である。この型の置換は、3-巡回置換に使う 3 文字の選び方 <InlineMath math="\binom{5}{3} = 10" /> 通りと、その 3 文字の巡回の向き <InlineMath math="2" /> 通りで決まり、残り 2 文字は互換になる。よって共役類の元の個数は <InlineMath math="10 \cdot 2 = 20" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>二面体群 <InlineMath math="D_4" /> の共役類をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D_4 = \{e, r, r^2, r^3, s, rs, r^2s, r^3s\}" /> で、<InlineMath math="sr^k = r^{-k}s" /> が成り立つ（Proposition 7.3-1）。</p>
                        <p className="mt-4">(1) 回転の共役：<InlineMath math="r^j" /> による共役は <InlineMath math="r^k" /> を変えず、<InlineMath math="r^js" /> による共役は <InlineMath math="r^js\,r^k\,(r^js)^{-1} = r^j r^{-k} r^{-j} = r^{-k}" /> である。よって <InlineMath math="\{e\}" />、<InlineMath math="\{r^2\}" />、<InlineMath math="\{r, r^3\}" /> が共役類である。</p>
                        <p className="mt-4">(2) 鏡映の共役：<InlineMath math="r^j(r^ks)r^{-j} = r^{j+k}r^{j}s = r^{k+2j}s" /> であり、鏡映の位数は <InlineMath math="2" /> なので <InlineMath math="(r^js)(r^ks)(r^js)^{-1} = (r^js)(r^ks)(r^js) = r^{j-k} \cdot r^js = r^{2j-k}s" /> である。<InlineMath math="k" /> の偶奇は変わらず、<InlineMath math="r^ks" /> と <InlineMath math="r^{k+2}s" /> が共役になる。よって <InlineMath math="\{s, r^2s\}" />、<InlineMath math="\{rs, r^3s\}" /> が共役類である。</p>
                        <p className="mt-2">共役類は <InlineMath math="\{e\}" />、<InlineMath math="\{r^2\}" />、<InlineMath math="\{r, r^3\}" />、<InlineMath math="\{s, r^2s\}" />、<InlineMath math="\{rs, r^3s\}" /> の 5 個で、大きさの合計は <InlineMath math="1 + 1 + 2 + 2 + 2 = 8" /> である（Definition 7.1-4）。中心は大きさ <InlineMath math="1" /> の共役類の和 <InlineMath math="\{e, r^2\}" /> であり、Proposition 7.3-2 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="(\mathbb{Z}/15\mathbb{Z})^{\times}" /> の各元の位数を求めよ。さらに、この群が <InlineMath math="\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> と同型であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(\mathbb{Z}/15\mathbb{Z})^{\times} = \{\overline{1}, \overline{2}, \overline{4}, \overline{7}, \overline{8}, \overline{11}, \overline{13}, \overline{14}\}" /> は位数 <InlineMath math="\phi(15) = 8" /> のアーベル群である。<InlineMath math="15" /> を法として</p>
                        <BlockMath math="\begin{aligned} 2^2 &= 4, \ 2^4 = 16 \equiv 1, \quad 7^2 = 49 \equiv 4, \\ 8^2 &= 64 \equiv 4, \quad 13^2 = 169 \equiv 4 \end{aligned}" />
                        <BlockMath math="\begin{aligned} 4^2 &= 16 \equiv 1, \quad 11^2 = 121 \equiv 1, \\ 14^2 &= 196 \equiv 1 \end{aligned}" />
                        <p className="mt-2">なので、位数 <InlineMath math="4" /> の元は <InlineMath math="\overline{2}, \overline{7}, \overline{8}, \overline{13}" />、位数 <InlineMath math="2" /> の元は <InlineMath math="\overline{4}, \overline{11}, \overline{14}" />、位数 <InlineMath math="1" /> の元は <InlineMath math="\overline{1}" /> である。</p>
                        <p className="mt-2"><InlineMath math="\langle \overline{2} \rangle = \{\overline{1}, \overline{2}, \overline{4}, \overline{8}\}" /> は <InlineMath math="\overline{11}" /> を含まない。<InlineMath math="\varphi : \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z} \to (\mathbb{Z}/15\mathbb{Z})^{\times}" />、<InlineMath math="\varphi(a, b) = \overline{2}^a\,\overline{11}^b" /> と定める。<InlineMath math="\overline{2}^4 = \overline{11}^2 = \overline{1}" /> なので代表の選び方によらず定まり、群がアーベル群なので準同型である。<InlineMath math="\varphi(a, b) = \overline{1}" /> なら <InlineMath math="\overline{11}^b = \overline{2}^{-a} \in \langle \overline{2} \rangle" /> なので <InlineMath math="b = 0" />、すると <InlineMath math="\overline{2}^a = \overline{1}" /> より <InlineMath math="a = 0" /> である。よって <InlineMath math="\varphi" /> は単射で（Proposition 5.1-4）、両辺の位数がともに <InlineMath math="8" /> なので全単射であり、同型である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="2" /> 次の直交群において、<InlineMath math="S = \mathrm{diag}(1, -1)" />、<InlineMath math="R(\theta)" /> を回転行列とする。<InlineMath math="O_2(\mathbb{R})" /> の元のうち <InlineMath math="SO_2(\mathbb{R})" /> に属さないものはすべて位数 <InlineMath math="2" /> であることを示せ。また、<InlineMath math="(R(\alpha)S)(R(\beta)S) = R(\alpha - \beta)" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 7.5-3 より、<InlineMath math="O_2(\mathbb{R}) \setminus SO_2(\mathbb{R})" /> の元は <InlineMath math="R(\theta)S" /> の形である。証明中の計算 <InlineMath math="SR(\theta)S = R(-\theta)" /> と <InlineMath math="S^2 = I" /> から <InlineMath math="SR(\beta) = R(-\beta)S" /> なので</p>
                        <BlockMath math="\begin{aligned} (R(\alpha)S)(R(\beta)S) &= R(\alpha)\,(SR(\beta))\,S \\ &= R(\alpha)R(-\beta)S^2 = R(\alpha - \beta) \end{aligned}" />
                        <p className="mt-2">である（Example 7.5-2 (3)）。<InlineMath math="\alpha = \beta = \theta" /> とすると <InlineMath math="(R(\theta)S)^2 = R(0) = I" /> であり、<InlineMath math="R(\theta)S" /> は行列式が <InlineMath math="-1" /> なので <InlineMath math="I" /> でない。よって位数は <InlineMath math="2" /> である。幾何学的には、<InlineMath math="R(\theta)S" /> は原点を通る直線に関する鏡映である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="n \geq 3" /> のとき、<InlineMath math="Z(S_n) = \{e\}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma \in S_n" />、<InlineMath math="\sigma \neq e" /> とし、<InlineMath math="\sigma" /> が中心に属さないことを示す。<InlineMath math="\sigma(i) = j \neq i" /> となる文字 <InlineMath math="i" /> がある。<InlineMath math="n \geq 3" /> なので、<InlineMath math="i, j" /> と異なる文字 <InlineMath math="k" /> がある。<InlineMath math="\tau = (j\ k)" /> とおく。</p>
                        <p className="mt-2">Proposition 7.1-4 を使わずに直接計算する。<InlineMath math="\tau^{-1} = \tau" /> であり、<InlineMath math="i \notin \{j, k\}" /> なので <InlineMath math="\tau(i) = i" /> である。よって</p>
                        <BlockMath math="\tau\sigma\tau^{-1}(i) = \tau(\sigma(i)) = \tau(j) = k" />
                        <p className="mt-2">である。一方 <InlineMath math="\sigma(i) = j \neq k" /> なので、<InlineMath math="\tau\sigma\tau^{-1} \neq \sigma" />、すなわち <InlineMath math="\tau\sigma \neq \sigma\tau" /> である。よって <InlineMath math="\sigma \notin Z(S_n)" /> であり、<InlineMath math="Z(S_n) = \{e\}" /> である（Definition 2.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="n \geq 2" /> のとき、<InlineMath math="S_n" /> は互換 <InlineMath math="(1\,2)" /> と巡回置換 <InlineMath math="c = (1\,2\,\cdots\,n)" /> で生成されることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H = \langle (1\,2), c \rangle" /> とおく。<InlineMath math="n = 2" /> では <InlineMath math="S_2 = \{e, (1\,2)\} = H" /> である。<InlineMath math="n \geq 3" /> とする。</p>
                        <p className="mt-4">(1) 隣り合う互換：Proposition 7.1-4 より、<InlineMath math="1 \leq k \leq n - 2" /> について</p>
                        <BlockMath math="c^k(1\,2)c^{-k} = (c^k(1)\ c^k(2)) = (k{+}1\ \ k{+}2)" />
                        <p className="mt-2">であり、<InlineMath math="(1\,2)" /> と合わせて、隣り合う互換 <InlineMath math="(i\ i{+}1)" />（<InlineMath math="1 \leq i \leq n - 1" />）はすべて <InlineMath math="H" /> に属する。</p>
                        <p className="mt-4">(2) 一般の互換：<InlineMath math="a < b" /> について、<InlineMath math="b - a" /> についての帰納法で <InlineMath math="(a\ b) \in H" /> を示す。<InlineMath math="b - a = 1" /> は (1) である。<InlineMath math="b - a \geq 2" /> なら、帰納法の仮定より <InlineMath math="(a\ \ b{-}1) \in H" /> であり、Proposition 7.1-4 より</p>
                        <BlockMath math="(b{-}1\ \ b)\,(a\ \ b{-}1)\,(b{-}1\ \ b)^{-1} = (a\ b)" />
                        <p className="mt-2">である（<InlineMath math="a" /> は <InlineMath math="(b{-}1\ \ b)" /> で動かない）。よって <InlineMath math="(a\ b) \in H" /> である。</p>
                        <p className="mt-4">(3) Proposition 7.1-3 より、<InlineMath math="S_n" /> の任意の置換は互換の積なので <InlineMath math="H" /> に属する。よって <InlineMath math="H = S_n" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="n \geq 3" /> のとき、二面体群 <InlineMath math="D_n" /> の交換子群は <InlineMath math="[D_n, D_n] = \langle r^2 \rangle" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle r^2 \rangle \subset [D_n, D_n]" />：関係式 <InlineMath math="sr^{-1}s^{-1} = r" />（Proposition 7.3-1 で <InlineMath math="k = -1" /> とした <InlineMath math="sr^{-1} = rs" /> による）を使うと</p>
                        <BlockMath math="[r, s] = rsr^{-1}s^{-1} = r\,(sr^{-1}s^{-1}) = r \cdot r = r^2" />
                        <p className="mt-2">である。よって <InlineMath math="r^2 \in [D_n, D_n]" /> であり、<InlineMath math="\langle r^2 \rangle \subset [D_n, D_n]" /> である（Proposition 2.2-1）。</p>
                        <p className="mt-2"><InlineMath math="[D_n, D_n] \subset \langle r^2 \rangle" />：<InlineMath math="N = \langle r^2 \rangle" /> は <InlineMath math="\langle r \rangle" /> の部分群なので <InlineMath math="N \trianglelefteq D_n" /> である（Theorem 7.3-1 (1)）。<InlineMath math="D_n/N" /> がアーベル群であることを示す。<InlineMath math="D_n" /> の元は <InlineMath math="r^ks^{\varepsilon}" /> の形なので、<InlineMath math="D_n/N" /> は <InlineMath math="rN" /> と <InlineMath math="sN" /> で生成される。</p>
                        <BlockMath math="\begin{aligned} (rs)^{-1}(sr) &= s^{-1}r^{-1}sr \\ &= (sr^{-1}s^{-1})\,r = r \cdot r = r^2 \in N \end{aligned}" />
                        <p className="mt-2">なので <InlineMath math="rsN = srN" />、すなわち <InlineMath math="(rN)(sN) = (sN)(rN)" /> である。生成元どうしが可換なので、それらの積で表される <InlineMath math="D_n/N" /> の元どうしも可換であり、<InlineMath math="D_n/N" /> はアーベル群である。Proposition 4.4-2 より <InlineMath math="[D_n, D_n] \subset N" /> である。</p>
                        <p className="mt-2">以上より <InlineMath math="[D_n, D_n] = \langle r^2 \rangle" /> である。とくに <InlineMath math="n" /> が奇数なら <InlineMath math="\langle r^2 \rangle = \langle r \rangle" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
