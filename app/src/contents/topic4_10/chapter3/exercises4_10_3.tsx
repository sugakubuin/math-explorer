import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_10_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>滑らかな関数 <InlineMath math="f : M \to \mathbb{R}" /> の、臨界点が非退化であることと、モース指数の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>臨界点 <InlineMath math="p" /> で、局所座標に関する2階偏微分の行列（ヘッセ行列）<InlineMath math="H_p f = \bigl( \partial^2 f / \partial x_i \partial x_j (p) \bigr)" /> が正則であるとき、<InlineMath math="p" /> は<b>非退化</b>であるという。この性質は、座標のとり方によらない（Lemma 3.1-1）。</p>
                        <p><InlineMath math="H_p f" /> の負の固有値の個数（2次形式としての負の指数）を、<InlineMath math="p" /> の<b>モース指数</b>という（Definition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>モースの補題の主張を述べよ。（Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> を、<InlineMath math="f : M \to \mathbb{R}" /> の、モース指数 <InlineMath math="\lambda" /> の非退化臨界点とする。<InlineMath math="p" /> のまわりの局所座標 <InlineMath math="(y_1, \dots, y_n)" /> で、<InlineMath math="p" /> が原点に対応し、次が成り立つものが存在する（Theorem 3.2-1）。</p>
                        <BlockMath math="f = f(p) - y_1^2 - \cdots - y_\lambda^2 + y_{\lambda+1}^2 + \cdots + y_n^2" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>コンパクトな多様体 <InlineMath math="M" /> 上のモース関数で、指数 <InlineMath math="k" /> の臨界点の個数が <InlineMath math="c_k" /> のとき、モース不等式（弱モース不等式）とオイラー標数の公式を述べよ。ただし、<InlineMath math="b_k" /> は、体係数のベッチ数とする。（Corollary 3.4-1）</p>
                    <ExerciseSolution>
                        <p>弱モース不等式は、すべての <InlineMath math="k" /> について <InlineMath math="c_k \ge b_k" /> であり、オイラー標数については、次が成り立つ（Corollary 3.4-1）。</p>
                        <BlockMath math="\chi(M) = \sum_{k=0}^n (-1)^k c_k = \sum_{k=0}^n (-1)^k b_k" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}" /> を <InlineMath math="f(x, y) = x^3 - 3x + y^2" /> で定める。<InlineMath math="f" /> の臨界点がすべて非退化であることを確かめ、それぞれのモース指数を求めよ。</p>
                    <ExerciseSolution>
                        <p>臨界点は、<InlineMath math="(1, 0)" /> と <InlineMath math="(-1, 0)" /> である。ヘッセ行列は、次のとおりである。</p>
                        <BlockMath math="H = \begin{pmatrix} 6x & 0 \\ 0 & 2 \end{pmatrix}" />
                        <p><InlineMath math="(1, 0)" /> では <InlineMath math="\mathrm{diag}(6, 2)" /> で、正則かつ正定値なので、モース指数は <InlineMath math="0" /> である。<InlineMath math="(-1, 0)" /> では <InlineMath math="\mathrm{diag}(-6, 2)" /> で、正則で負の固有値が1個なので、モース指数は <InlineMath math="1" /> である（Definition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> 上の関数 <InlineMath math="h(x) = x_{n+1}" />（高さ関数）が、モース関数であることを示し、臨界点とそのモース指数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="h" /> の <InlineMath math="S^n" /> 上での微分は、<InlineMath math="e_{n+1}" /> を、接空間 <InlineMath math="T_xS^n = x^\perp" /> に射影したものに対応し、これが0になるのは、<InlineMath math="e_{n+1} \parallel x" />、すなわち <InlineMath math="x = \pm e_{n+1}" /> のときである。</p>
                        <p>北極 <InlineMath math="N = e_{n+1}" /> のまわりで、<InlineMath math="(x_1, \dots, x_n)" /> を座標とすると、<InlineMath math="h = \sqrt{1 - \sum x_i^2} = 1 - \tfrac{1}{2}\sum x_i^2 + \cdots" /> で、ヘッセ行列は <InlineMath math="-I_n" /> である。したがって、非退化で、モース指数は <InlineMath math="n" /> である。</p>
                        <p>南極 <InlineMath math="-e_{n+1}" /> のまわりでは、<InlineMath math="h = -\sqrt{1 - \sum x_i^2} = -1 + \tfrac{1}{2}\sum x_i^2 + \cdots" /> で、ヘッセ行列は <InlineMath math="I_n" /> であり、モース指数は <InlineMath math="0" /> である。</p>
                        <p>以上より、<InlineMath math="h" /> はモース関数で、<InlineMath math="c_0 = c_n = 1" /> である。<InlineMath math="S^n" /> のベッチ数は、<InlineMath math="b_0 = b_n = 1" /> なので、等号が成り立ち、完全なモース関数である（Corollary 3.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="R > r > 0" /> とし、トーラス <InlineMath math="T^2" /> を、次の写像の像として表す。</p>
                    <BlockMath math="(\theta, \varphi) \mapsto \bigl( (R + r\cos\varphi)\cos\theta,\ (R + r\cos\varphi)\sin\theta,\ r\sin\varphi \bigr)" />
                    <p>関数 <InlineMath math="f = x" />（第1座標）の臨界点とモース指数をすべて求め、モース不等式を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(\theta, \varphi) = (R + r\cos\varphi)\cos\theta" /> である。偏微分は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} f_\theta &= -(R + r\cos\varphi)\sin\theta, \\ f_\varphi &= -r\sin\varphi\cos\theta \end{aligned}" />
                        <p><InlineMath math="R + r\cos\varphi > 0" /> なので、<InlineMath math="f_\theta = 0" /> から <InlineMath math="\sin\theta = 0" />、すなわち <InlineMath math="\cos\theta = \pm 1" /> である。このとき、<InlineMath math="f_\varphi = 0" /> から <InlineMath math="\sin\varphi = 0" /> を得る。したがって、臨界点は、<InlineMath math="(\theta, \varphi) \in \{0, \pi\}^2" /> の4個である。</p>
                        <p>2階微分は、<InlineMath math="f_{\theta\theta} = -(R + r\cos\varphi)\cos\theta" />、<InlineMath math="f_{\varphi\varphi} = -r\cos\varphi\cos\theta" />、<InlineMath math="f_{\theta\varphi} = r\sin\varphi\sin\theta = 0" /> である。</p>
                        <BlockMath math="\begin{aligned} (0, 0) &: \mathrm{diag}(-(R+r), -r), \quad \lambda = 2 \\ (0, \pi) &: \mathrm{diag}(-(R-r), r), \quad \lambda = 1 \\ (\pi, 0) &: \mathrm{diag}(R+r, r), \quad \lambda = 0 \\ (\pi, \pi) &: \mathrm{diag}(R-r, -r), \quad \lambda = 1 \end{aligned}" />
                        <p>ここで、<InlineMath math="\lambda" /> はモース指数である。</p>
                        <p>すべて非退化なので、モース関数である。<InlineMath math="c_0 = 1" />、<InlineMath math="c_1 = 2" />、<InlineMath math="c_2 = 1" /> で、<InlineMath math="T^2" /> のベッチ数 <InlineMath math="b_0 = 1" />、<InlineMath math="b_1 = 2" />、<InlineMath math="b_2 = 1" /> に一致する。<InlineMath math="\chi = 1 - 2 + 1 = 0" /> も確かめられる（Corollary 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>実射影平面 <InlineMath math="\mathbb{R}P^2" /> 上の関数 <InlineMath math="g([x]) = (x_1^2 + 2x_2^2 + 3x_3^2) / |x|^2" /> について、臨界点がすべて非退化で、そのモース指数が <InlineMath math="0, 1, 2" /> であることを示し、<InlineMath math="\chi(\mathbb{R}P^2)" /> を求めよ。（Proposition 3.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_i \ne 0" /> の座標近傍で、<InlineMath math="u_j = x_j / x_i" />（<InlineMath math="j \ne i" />）を座標とすると、次のようになる。</p>
                        <BlockMath math="\begin{aligned} g &= \frac{i + \sum_{j \ne i} j u_j^2}{1 + \sum_{j \ne i} u_j^2} \\ &= i + \sum_{j \ne i} (j - i) u_j^2 + O(|u|^4) \end{aligned}" />
                        <p>したがって、<InlineMath math="[e_i]" /> は臨界点で、ヘッセ行列は <InlineMath math="\mathrm{diag}\,(2(j - i))_{j \ne i}" /> となり、非退化である。モース指数は、<InlineMath math="j < i" /> となる <InlineMath math="j" /> の個数 <InlineMath math="i - 1" /> で、<InlineMath math="i = 1, 2, 3" /> に対し <InlineMath math="0, 1, 2" /> を得る。</p>
                        <p>他に臨界点はない（<InlineMath math="g" /> は <InlineMath math="\mathbb{R}^3 \setminus 0" /> 上のレイリー商で、その臨界点は固有ベクトルである）。したがって、<InlineMath math="\chi(\mathbb{R}P^2) = 1 - 1 + 1 = 1" /> である（Corollary 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>滑らかな関数 <InlineMath math="f : U \to \mathbb{R}" />（<InlineMath math="U \subset \mathbb{R}^n" /> は開集合）の、非退化臨界点 <InlineMath math="p" /> は、孤立した臨界点であることを証明せよ。（Proposition 3.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F = \nabla f : U \to \mathbb{R}^n" /> とおく。<InlineMath math="p" /> が臨界点であることは、<InlineMath math="F(p) = 0" /> を意味する。<InlineMath math="F" /> のヤコビ行列は、<InlineMath math="f" /> のヘッセ行列で、<InlineMath math="p" /> で正則である。</p>
                        <p>逆関数定理により、<InlineMath math="p" /> の近傍 <InlineMath math="V" /> 上で、<InlineMath math="F" /> は単射である。したがって、<InlineMath math="V" /> 内で <InlineMath math="F(x) = 0 = F(p)" /> となるのは、<InlineMath math="x = p" /> のみで、<InlineMath math="V" /> に他の臨界点はない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="M" /> を、連結な閉 <InlineMath math="n" /> 次元多様体（<InlineMath math="n \ge 1" />）とし、<InlineMath math="f" /> を <InlineMath math="M" /> 上のモース関数とする。<InlineMath math="f" /> は、モース指数 <InlineMath math="0" /> の臨界点と、モース指数 <InlineMath math="n" /> の臨界点を、それぞれ少なくとも1個もち、特に臨界点は少なくとも2個あることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M" /> はコンパクトなので、<InlineMath math="f" /> は最小値をとる点 <InlineMath math="p" /> と、最大値をとる点 <InlineMath math="q" /> をもつ。どちらも臨界点である。</p>
                        <p><InlineMath math="p" /> では、ヘッセ行列は半正定値で、非退化であるから、正定値である。したがって、モース指数は <InlineMath math="0" /> である（Corollary 3.2-1）。同様に、<InlineMath math="q" /> では、ヘッセ行列は負定値で、モース指数は <InlineMath math="n" /> である。</p>
                        <p><InlineMath math="n \ge 1" /> なので、指数 <InlineMath math="0" /> と <InlineMath math="n" /> は異なり、<InlineMath math="p \ne q" /> である。したがって、臨界点は少なくとも2個ある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>種数 <InlineMath math="g" /> の向き付けられた閉曲面 <InlineMath math="\Sigma_g" /> 上の、任意のモース関数は、少なくとも <InlineMath math="2g + 2" /> 個の臨界点をもつことを証明せよ。また、<InlineMath math="g = 1" /> の場合に、等号が成り立つ例を挙げよ。（Corollary 3.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\Sigma_g" /> の、体係数ベッチ数は、<InlineMath math="b_0 = 1" />、<InlineMath math="b_1 = 2g" />、<InlineMath math="b_2 = 1" /> である。弱モース不等式（Corollary 3.4-1）により、<InlineMath math="c_k \ge b_k" /> が成り立つので、臨界点の総数は、次のとおりである。</p>
                        <BlockMath math="c_0 + c_1 + c_2 \ge 1 + 2g + 1 = 2g + 2" />
                        <p><InlineMath math="g = 1" /> の場合は、<InlineMath math="2g + 2 = 4" /> で、問題 3.6 のトーラスの関数 <InlineMath math="f = x" /> が、ちょうど4個の臨界点をもち、等号が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
