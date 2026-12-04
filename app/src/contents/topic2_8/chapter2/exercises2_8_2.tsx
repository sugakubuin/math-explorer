import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_8_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>群 <InlineMath math="G" /> の空でない部分集合 <InlineMath math="H" /> が部分群であるための、一つの条件で述べた判定法を述べよ。（Proposition 2.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> の空でない部分集合 <InlineMath math="H" /> が部分群であるための必要十分条件は、</p>
                        <BlockMath math="a, b \in H \implies ab^{-1} \in H" />
                        <p className="mt-2">が成り立つことである（Proposition 2.1-3）。積で閉じていることと逆元で閉じていることの二つの条件（Proposition 2.1-2）を、一つの条件にまとめたものである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>群の元の位数の定義を述べよ。また、加法群 <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> における <InlineMath math="\overline{8}" /> の位数を求めよ。</p>
                    <ExerciseSolution>
                        <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> について、<InlineMath math="a^n = e" /> となる最小の正の整数 <InlineMath math="n" /> を <InlineMath math="a" /> の位数といい、<InlineMath math="\mathrm{ord}(a)" /> と書く。そのような <InlineMath math="n" /> が存在しないときは位数は無限大とする（Definition 2.3-1）。</p>
                        <p className="mt-2">加法群では <InlineMath math="a^n" /> は <InlineMath math="na" /> である。<InlineMath math="k \cdot \overline{8} = \overline{8k}" /> が <InlineMath math="\overline{0}" /> になるのは <InlineMath math="12 \mid 8k" />、すなわち <InlineMath math="3 \mid 2k" />、すなわち <InlineMath math="3 \mid k" /> のときである。よって <InlineMath math="\mathrm{ord}(\overline{8}) = 3" /> である。Proposition 2.3-2 でも <InlineMath math="\mathrm{ord}(\overline{8}) = 12/\gcd(12, 8) = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の生成元をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{Z}/12\mathbb{Z} = \langle \overline{1} \rangle" /> は位数 <InlineMath math="12" /> の巡回群であり、<InlineMath math="\overline{k} = k \cdot \overline{1}" /> が生成元であることは <InlineMath math="\gcd(12, k) = 1" /> と同値である（Theorem 2.3-1）。<InlineMath math="0 \leq k < 12" /> で <InlineMath math="12" /> と互いに素なのは <InlineMath math="k = 1, 5, 7, 11" /> なので、生成元は</p>
                        <BlockMath math="\overline{1}, \quad \overline{5}, \quad \overline{7}, \quad \overline{11}" />
                        <p className="mt-2">の <InlineMath math="\phi(12) = 4" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>次の部分集合が部分群であるかどうかを判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\mathbb{R}^{\times}" /> の部分集合 <InlineMath math="\mathbb{R}_{>0}" />（正の実数全体）</p>
                    <p className="mt-2">(2) <InlineMath math="GL_2(\mathbb{R})" /> の部分集合 <InlineMath math="\{A \mid \det A = 2\}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分集合 <InlineMath math="\{\overline{0}, \overline{4}, \overline{8}\}" /></p>
                    <p className="mt-2">(4) <InlineMath math="S_3" /> の部分集合 <InlineMath math="\{e, (1\,2), (1\,3)\}" /></p>
                    <ExerciseSolution>
                        <p>(1) 部分群である。<InlineMath math="1 > 0" /> なので空でなく、<InlineMath math="a, b > 0" /> なら <InlineMath math="ab^{-1} = a/b > 0" /> である（Proposition 2.1-3）。</p>
                        <p className="mt-4">(2) 部分群でない。単位行列 <InlineMath math="I" /> は <InlineMath math="\det I = 1 \neq 2" /> なので含まれないが、部分群は <InlineMath math="G" /> の単位元を含む（Proposition 2.1-1）。</p>
                        <p className="mt-4">(3) 部分群である。有限集合で、<InlineMath math="\overline{4} + \overline{4} = \overline{8}" />、<InlineMath math="\overline{4} + \overline{8} = \overline{0}" />、<InlineMath math="\overline{8} + \overline{8} = \overline{4}" /> など和で閉じているので、Proposition 2.1-4 より部分群である。これは <InlineMath math="\langle \overline{4} \rangle" /> である。</p>
                        <p className="mt-4">(4) 部分群でない。<InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> はこの集合に属さず、積で閉じていない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="S_3" /> の中心 <InlineMath math="Z(S_3)" /> と、<InlineMath math="(1\,2)" /> の中心化群 <InlineMath math="C_{S_3}((1\,2))" /> を求めよ。ただし積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す置換とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(1\,2)" /> と他の元の積を両方の順序で計算する。</p>
                        <BlockMath math="(1\,2)(1\,3) = (1\,3\,2), \quad (1\,3)(1\,2) = (1\,2\,3)" />
                        <BlockMath math="(1\,2)(2\,3) = (1\,2\,3), \quad (2\,3)(1\,2) = (1\,3\,2)" />
                        <BlockMath math="(1\,2)(1\,2\,3) = (2\,3), \quad (1\,2\,3)(1\,2) = (1\,3)" />
                        <BlockMath math="(1\,2)(1\,3\,2) = (1\,3), \quad (1\,3\,2)(1\,2) = (2\,3)" />
                        <p className="mt-2">どれも順序によって結果が異なる。よって <InlineMath math="(1\,2)" /> と可換な元は <InlineMath math="e" /> と <InlineMath math="(1\,2)" /> だけであり、<InlineMath math="C_{S_3}((1\,2)) = \{e, (1\,2)\}" /> である（Definition 2.1-2）。</p>
                        <p className="mt-2">中心は、すべての元と可換な元全体なので <InlineMath math="Z(S_3) \subset C_{S_3}((1\,2)) = \{e, (1\,2)\}" /> であり、<InlineMath math="(1\,2)" /> は <InlineMath math="(1\,3)" /> と可換でないので <InlineMath math="Z(S_3) = \{e\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times}" /> において <InlineMath math="\overline{3}" /> と <InlineMath math="\overline{2}" /> の位数を求めよ。さらに、<InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times}" /> の位数 <InlineMath math="3" /> の部分群を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="7" /> を法として <InlineMath math="3" /> の累乗を計算すると</p>
                        <BlockMath math="\begin{aligned} 3^1 &= 3, \quad 3^2 \equiv 2, \quad 3^3 \equiv 6, \quad 3^4 \equiv 4, \\ 3^5 &\equiv 5, \quad 3^6 \equiv 1 \end{aligned}" />
                        <p className="mt-2">なので <InlineMath math="\mathrm{ord}(\overline{3}) = 6" /> であり、<InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times} = \langle \overline{3} \rangle" /> は位数 <InlineMath math="6" /> の巡回群である。</p>
                        <p className="mt-2"><InlineMath math="2^1 = 2" />、<InlineMath math="2^2 = 4" />、<InlineMath math="2^3 = 8 \equiv 1" /> なので <InlineMath math="\mathrm{ord}(\overline{2}) = 3" /> である。これは <InlineMath math="\overline{2} = \overline{3}^2" /> と Proposition 2.3-2 から得られる <InlineMath math="6/\gcd(6, 2) = 3" /> とも一致する。</p>
                        <p className="mt-2">Theorem 2.3-2 より、位数 <InlineMath math="6" /> の巡回群の位数 <InlineMath math="3" /> の部分群はただ一つで、<InlineMath math="\langle \overline{3}^{6/3} \rangle = \langle \overline{2} \rangle = \{\overline{1}, \overline{2}, \overline{4}\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群 <InlineMath math="H = \langle \overline{8} \rangle" />、<InlineMath math="K = \langle \overline{6} \rangle" /> について、<InlineMath math="H \cap K" />、<InlineMath math="\langle \overline{8}, \overline{6} \rangle" /> を求めよ。また、<InlineMath math="H \cup K" /> が部分群でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H = \{\overline{0}, \overline{8}, \overline{4}\}" />、<InlineMath math="K = \{\overline{0}, \overline{6}\}" /> である。</p>
                        <p className="mt-4">(1) 共通部分は <InlineMath math="H \cap K = \{\overline{0}\}" /> である（Proposition 2.4-1 より部分群）。</p>
                        <p className="mt-4">(2) <InlineMath math="L = \langle \overline{8}, \overline{6} \rangle" /> は <InlineMath math="\overline{8} - \overline{6} = \overline{2}" /> を含むので、<InlineMath math="\langle \overline{2} \rangle \subset L" /> である（Proposition 2.2-1）。逆に <InlineMath math="\overline{8}, \overline{6} \in \langle \overline{2} \rangle" /> なので、<InlineMath math="L \subset \langle \overline{2} \rangle" /> である（Definition 2.4-1）。よって</p>
                        <BlockMath math="\langle \overline{8}, \overline{6} \rangle = \langle \overline{2} \rangle = \{\overline{0}, \overline{2}, \overline{4}, \overline{6}, \overline{8}, \overline{10}\}" />
                        <p className="mt-2">である。</p>
                        <p className="mt-4">(3) <InlineMath math="H \cup K = \{\overline{0}, \overline{4}, \overline{6}, \overline{8}\}" /> は <InlineMath math="\overline{4} + \overline{6} = \overline{10}" /> を含まないので、部分群でない。これは <InlineMath math="H \not\subset K" /> かつ <InlineMath math="K \not\subset H" /> であることと整合する（Proposition 2.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>アーベル群 <InlineMath math="G" /> において、位数が有限の元全体 <InlineMath math="T = \{a \in G \mid \mathrm{ord}(a) < \infty\}" /> は部分群であることを示せ。さらに、<InlineMath math="GL_2(\mathbb{R})" /> の位数 <InlineMath math="2" /> の元</p>
                    <BlockMath math="A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad B = \begin{pmatrix} -1 & 1 \\ 0 & 1 \end{pmatrix}" />
                    <p className="mt-2">の積 <InlineMath math="AB" /> の位数が無限大であることを示し、非可換群では同じ主張が成り立たないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e \in T" /> なので <InlineMath math="T" /> は空でない。<InlineMath math="a, b \in T" /> とし、<InlineMath math="m = \mathrm{ord}(a)" />、<InlineMath math="n = \mathrm{ord}(b)" /> とする。<InlineMath math="G" /> はアーベル群なので Proposition 1.4-7 と Proposition 1.4-6 より</p>
                        <BlockMath math="(ab^{-1})^{mn} = a^{mn}\,(b^{-1})^{mn} = (a^m)^n\,(b^n)^{-m} = e" />
                        <p className="mt-2">であり、<InlineMath math="ab^{-1}" /> の位数は有限である。Proposition 2.1-3 より <InlineMath math="T \leq G" /> である。</p>
                        <p className="mt-2">次に、<InlineMath math="A^2 = I" /> である。<InlineMath math="B^2" /> は</p>
                        <BlockMath math="B^2 = \begin{pmatrix} (-1)(-1) + 1 \cdot 0 & (-1) \cdot 1 + 1 \cdot 1 \\ 0 & 1 \end{pmatrix} = I" />
                        <p className="mt-2">であり、<InlineMath math="A, B \neq I" /> なので <InlineMath math="A" />、<InlineMath math="B" /> の位数は <InlineMath math="2" /> である。一方</p>
                        <BlockMath math="AB = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix} = -\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}" />
                        <p className="mt-2">であり、<InlineMath math="\begin{pmatrix} 1 & s \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & s + t \\ 0 & 1 \end{pmatrix}" /> から帰納法により、正の整数 <InlineMath math="n" /> について</p>
                        <BlockMath math="(AB)^n = (-1)^n \begin{pmatrix} 1 & -n \\ 0 & 1 \end{pmatrix}" />
                        <p className="mt-2">である。<InlineMath math="(1, 2)" /> 成分は <InlineMath math="\pm n \neq 0" /> なので <InlineMath math="(AB)^n \neq I" /> であり、<InlineMath math="AB" /> の位数は無限大である。よって <InlineMath math="GL_2(\mathbb{R})" /> では位数有限の元全体は積で閉じておらず、部分群でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="G = \langle a \rangle" /> を位数 <InlineMath math="n" /> の巡回群とし、<InlineMath math="d" /> を <InlineMath math="n" /> の正の約数とする。方程式 <InlineMath math="x^d = e" /> の解 <InlineMath math="x \in G" /> はちょうど <InlineMath math="d" /> 個あることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> の元は <InlineMath math="x = a^k" />（<InlineMath math="0 \leq k < n" />）とただ一通りに書ける（Theorem 2.2-1）。<InlineMath math="\mathrm{ord}(a) = n" /> なので、Proposition 2.3-1 より</p>
                        <BlockMath math="x^d = a^{kd} = e \iff n \mid kd" />
                        <p className="mt-2">である。<InlineMath math="n = d \cdot (n/d)" /> と書くと、<InlineMath math="n \mid kd" /> は <InlineMath math="(n/d) \mid k" /> と同値である。実際、<InlineMath math="kd = n m" /> なら <InlineMath math="k = (n/d)m" /> であり、逆も成り立つ。</p>
                        <p className="mt-2"><InlineMath math="0 \leq k < n" /> の範囲で <InlineMath math="n/d" /> の倍数は <InlineMath math="k = 0, \ n/d, \ 2(n/d), \ \ldots, \ (d - 1)(n/d)" /> のちょうど <InlineMath math="d" /> 個である。よって解は <InlineMath math="d" /> 個であり、それらは部分群 <InlineMath math="\langle a^{n/d} \rangle" /> の元全体である（Theorem 2.3-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="H" /> を群 <InlineMath math="G" /> の部分群、<InlineMath math="g \in G" /> とする。<InlineMath math="gHg^{-1} = \{ghg^{-1} \mid h \in H\}" /> は <InlineMath math="G" /> の部分群であることを示せ。さらに、<InlineMath math="H" /> が有限群なら <InlineMath math="|gHg^{-1}| = |H|" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="e = geg^{-1} \in gHg^{-1}" /> なので空でない。<InlineMath math="gh_1g^{-1}, gh_2g^{-1} \in gHg^{-1}" />（<InlineMath math="h_1, h_2 \in H" />）について、Proposition 1.4-3 より <InlineMath math="(gh_2g^{-1})^{-1} = gh_2^{-1}g^{-1}" /> なので</p>
                        <BlockMath math="\begin{aligned} (gh_1g^{-1})(gh_2g^{-1})^{-1} &= gh_1g^{-1}gh_2^{-1}g^{-1} \\ &= g(h_1h_2^{-1})g^{-1} \end{aligned}" />
                        <p className="mt-2">であり、<InlineMath math="h_1h_2^{-1} \in H" /> よりこれは <InlineMath math="gHg^{-1}" /> に属する。Proposition 2.1-3 より <InlineMath math="gHg^{-1} \leq G" /> である。</p>
                        <p className="mt-2">写像 <InlineMath math="c : H \to gHg^{-1}" />、<InlineMath math="c(h) = ghg^{-1}" /> は定義から全射である。<InlineMath math="ghg^{-1} = gh'g^{-1}" /> なら、左から <InlineMath math="g^{-1}" />、右から <InlineMath math="g" /> を掛けて <InlineMath math="h = h'" /> となるので単射である（Proposition 1.4-4）。よって <InlineMath math="c" /> は全単射であり、<InlineMath math="H" /> が有限なら <InlineMath math="|gHg^{-1}| = |H|" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
