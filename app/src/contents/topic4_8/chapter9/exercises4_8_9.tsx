import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="9" number={1}>
                    <p>有理写像 <InlineMath math="R" /> のファトゥ集合とジュリア集合の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="z" /> の近傍で、反復の族 <InlineMath math="\{R^n\}" /> が正規（任意の列が、球面距離に関して広義一様収束する部分列をもつ）となる点の集合が、ファトゥ集合 <InlineMath math="F(R)" /> である。その補集合がジュリア集合 <InlineMath math="J(R)" /> である（Definition 9.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={2}>
                    <p>周期点の乗数による分類を述べ、不動点が吸引的な場合と反発的な場合に、それぞれファトゥ集合とジュリア集合のどちらに属するかを述べよ。</p>
                    <ExerciseSolution>
                        <p>乗数 <InlineMath math="\lambda" /> が、<InlineMath math="\lambda = 0" /> なら超吸引的、<InlineMath math="0<|\lambda|<1" /> なら吸引的、<InlineMath math="|\lambda|>1" /> なら反発的、<InlineMath math="|\lambda| = 1" /> なら中立的である（Definition 9.1-2）。吸引的な不動点はファトゥ集合に、反発的な不動点はジュリア集合に属する（Proposition 9.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={3}>
                    <p>マンデルブロ集合の定義と、ジュリア集合 <InlineMath math="J(z^2+c)" /> の連結性との関係を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle M = \{c : \sup_n|P_c^n(0)|<\infty\}" /> である（Definition 9.4-1）。<InlineMath math="c\in M" /> ならば <InlineMath math="J(P_c)" /> は連結で、<InlineMath math="c\notin M" /> ならば <InlineMath math="J(P_c)" /> はカントール集合である（Theorem 9.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="9" number={4}>
                    <p><InlineMath math="P(z) = z^2-1" /> の不動点と、周期2のサイクル <InlineMath math="\{0,-1\}" /> の乗数を求め、それぞれの種類（吸引的か反発的か）を答えよ。</p>
                    <ExerciseSolution>
                        <p>不動点は <InlineMath math="z^2-z-1 = 0" /> の根 <InlineMath math="z = (1\pm\sqrt5)/2" /> で、乗数は <InlineMath math="P'(z) = 2z = 1\pm\sqrt5" /> である。<InlineMath math="|1+\sqrt5|>1" />、<InlineMath math="|1-\sqrt5| = \sqrt5-1\approx1.236>1" /> なので、どちらも反発的である。周期2のサイクルは <InlineMath math="0\to-1\to0" /> で、乗数は <InlineMath math="P'(0)P'(-1) = 0\cdot(-2) = 0" /> なので、超吸引的である（Proposition 9.4-3 (2) で <InlineMath math="c = -1" />）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={5}>
                    <p><InlineMath math="R(z) = z^3" /> のジュリア集合が単位円周であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|z|<1" /> では <InlineMath math="R^n(z) = z^{3^n}\to0" />、<InlineMath math="|z|>1" /> では <InlineMath math="R^n(z)\to\infty" /> が、それぞれ広義一様に成り立つので、2つの領域はファトゥ集合に含まれる。単位円周上の点の近傍 <InlineMath math="N" /> で、部分列 <InlineMath math="R^{n_k}\to g" /> が広義一様に収束したとすると、<InlineMath math="g" /> は <InlineMath math="N\cap\{|z|<1\}" /> 上で <InlineMath math="0" />、<InlineMath math="N\cap\{|z|>1\}" /> 上で <InlineMath math="\infty" /> となり、連続性に反する。よって <InlineMath math="J(R)" /> は単位円周である（Example 9.2-2 と同様）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={6}>
                    <p>(1) <InlineMath math="P_c" /> が、乗数 <InlineMath math="1/2" /> の不動点をもつような <InlineMath math="c" /> を求めよ。(2) <InlineMath math="c = -1.1" /> で、<InlineMath math="P_c" /> が吸引的な周期2のサイクルをもつことを示し、その乗数を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) Proposition 9.4-3 (1) により、<InlineMath math="c = \lambda/2-\lambda^2/4" /> で <InlineMath math="\lambda = 1/2" /> とおいて、<InlineMath math="c = 1/4-1/16 = 3/16" /> である。</p>
                        <p>(2) <InlineMath math="|c+1| = 0.1<1/4" /> なので、Proposition 9.4-3 (2) により、吸引的な周期2のサイクルをもつ。乗数は <InlineMath math="4(c+1) = 0.4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={7}>
                    <p><InlineMath math="R(z) = z/2+z^2" /> に Theorem 9.1-1 を適用して、線形化 <InlineMath math="\varphi(z) = z+az^2+O(z^3)" /> の係数 <InlineMath math="a" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda = 1/2" /> である。<InlineMath math="\varphi(R(z)) = R(z)+aR(z)^2+O(z^3)" /> で、<InlineMath math="R(z)^2 = z^2/4+O(z^3)" /> なので、次を得る。</p>
                        <BlockMath math="\varphi(R(z)) = \frac z2+\Bigl(1+\frac a4\Bigr)z^2+O(z^3)" />
                        <p>一方、<InlineMath math="\lambda\varphi(z) = z/2+(a/2)z^2+O(z^3)" /> である。<InlineMath math="z^2" /> の係数を比べて、<InlineMath math="1+a/4 = a/2" />、すなわち <InlineMath math="a = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="9" number={8}>
                    <p>有理写像 <InlineMath math="R" /> と、リーマン球面のメビウス変換 <InlineMath math="M" /> に対し、<InlineMath math="S = M\circ R\circ M^{-1}" /> とおく。このとき、<InlineMath math="F(S) = M(F(R))" /> で、<InlineMath math="J(S) = M(J(R))" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^n = M\circ R^n\circ M^{-1}" /> である。<InlineMath math="z\in F(R)" /> とし、<InlineMath math="z" /> の近傍 <InlineMath math="U" /> 上で <InlineMath math="\{R^n\}" /> が正規とする。<InlineMath math="M(U)" /> 上の列 <InlineMath math="S^{n_k}" /> について、<InlineMath math="U" /> 上で <InlineMath math="R^{n_k}" /> の収束部分列（極限 <InlineMath math="g" />）をとる。<InlineMath math="M" /> は、球面上で一様連続（コンパクトな距離空間上の連続写像）で、<InlineMath math="M^{-1}" /> は同相写像なので、<InlineMath math="S^{n_k} = M\circ R^{n_k}\circ M^{-1}" /> は、<InlineMath math="M(U)" /> 上で、<InlineMath math="M\circ g\circ M^{-1}" /> に広義一様収束する。よって <InlineMath math="M(z)\in F(S)" /> で、<InlineMath math="M(F(R))\subset F(S)" /> である。</p>
                        <p>同じ議論を <InlineMath math="R = M^{-1}\circ S\circ M" /> に適用して、<InlineMath math="M^{-1}(F(S))\subset F(R)" /> を得る。したがって <InlineMath math="F(S) = M(F(R))" /> で、補集合をとって、<InlineMath math="J(S) = M(J(R))" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={9}>
                    <p><InlineMath math="c>1/4" /> のとき、<InlineMath math="P_c(z) = z^2+c" /> の2つの不動点が、ともに反発的で、ジュリア集合 <InlineMath math="J(P_c)" /> に属することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>不動点は <InlineMath math="z^2-z+c = 0" /> の根で、<InlineMath math="s = \sqrt{c-1/4}>0" /> として、<InlineMath math="z_\pm = 1/2\pm is" /> である。乗数は <InlineMath math="P_c'(z_\pm) = 2z_\pm = 1\pm2is" /> で、次が成り立つ。</p>
                        <BlockMath math="|2z_\pm|^2 = 1+4s^2 = 4c>1" />
                        <p>したがって、両方とも反発的である。Proposition 9.2-2 (2) により、<InlineMath math="z_\pm\in J(P_c)" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="P_c(z) = z^2+c" /> のジュリア集合は、<InlineMath math="z\mapsto-z" /> に関して対称であること、すなわち <InlineMath math="z\in J(P_c)" /> ならば <InlineMath math="-z\in J(P_c)" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_c(-z) = P_c(z)" /> なので、<InlineMath math="n\ge1" /> について、<InlineMath math="P_c^n(-z) = P_c^{n-1}(P_c(-z)) = P_c^{n-1}(P_c(z)) = P_c^n(z)" /> である。<InlineMath math="z\in F(P_c)" /> とし、<InlineMath math="z" /> の近傍 <InlineMath math="U" /> 上で <InlineMath math="\{P_c^n\}" /> が正規とする。<InlineMath math="-U" /> 上の列 <InlineMath math="P_c^{n_k}" /> について、<InlineMath math="P_c^{n_k}(w) = P_c^{n_k}(-w)" />（<InlineMath math="w\in-U" />、<InlineMath math="-w\in U" />）なので、<InlineMath math="U" /> 上の収束部分列の極限 <InlineMath math="g" /> を用いて、<InlineMath math="-U" /> 上で <InlineMath math="g(-w)" /> に広義一様収束する。よって <InlineMath math="-z\in F(P_c)" /> である。逆も同様で、<InlineMath math="F(P_c)" /> が <InlineMath math="z\mapsto-z" /> で不変となり、補集合 <InlineMath math="J(P_c)" /> も不変である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
