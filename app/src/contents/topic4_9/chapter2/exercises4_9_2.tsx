import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_9_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>境界作用素 <InlineMath math="\partial_2" /> について、<InlineMath math="\partial_2 [v_2, v_0, v_1]" /> を計算し、<InlineMath math="\partial_2 [v_0, v_1, v_2]" /> と比較せよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.2-3 より、次のようになる。</p>
                        <BlockMath math="\partial_2 [v_2, v_0, v_1] = [v_0, v_1] - [v_2, v_1] + [v_2, v_0]" />
                        <p>向き付き単体では <InlineMath math="[v_1, v_2] = -[v_2, v_1]" />、<InlineMath math="[v_0, v_2] = -[v_2, v_0]" /> なので、これは次に等しい。</p>
                        <BlockMath math="[v_1, v_2] - [v_0, v_2] + [v_0, v_1] = \partial_2 [v_0, v_1, v_2]" />
                        <p><InlineMath math="(v_2, v_0, v_1)" /> は <InlineMath math="(v_0, v_1, v_2)" /> の偶置換（巡回置換）なので、<InlineMath math="[v_2, v_0, v_1] = [v_0, v_1, v_2]" /> であり、結果は整合している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>三角形の周 <InlineMath math="K = \partial \Delta^2" />（頂点 <InlineMath math="v_0, v_1, v_2" />、辺 <InlineMath math="[v_0, v_1], [v_1, v_2], [v_0, v_2]" />）のホモロジー群 <InlineMath math="H_0(K)" />、<InlineMath math="H_1(K)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K" /> は連結なので、Proposition 2.3-2 より <InlineMath math="H_0(K) \cong \mathbb{Z}" /> である。Proposition 2.4-2（<InlineMath math="n = 1" />）より、<InlineMath math="H_1(K) \cong \mathbb{Z}" /> で、<InlineMath math="\partial [v_0, v_1, v_2] = [v_1, v_2] - [v_0, v_2] + [v_0, v_1]" /> のホモロジー類が生成元である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>単体的複体 <InlineMath math="K" /> について、<InlineMath math="H_1(K) \cong \mathbb{Z}^3 \oplus \mathbb{Z}/2 \oplus \mathbb{Z}/4" /> であるとき、<InlineMath math="b_1" /> と、捩れ部分群 <InlineMath math="T_1" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.3-4 より、自由部分の階数が <InlineMath math="b_1 = 3" />、捩れ部分群が <InlineMath math="T_1 = \mathbb{Z}/2 \oplus \mathbb{Z}/4" />（位数8）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>四面体 <InlineMath math="[v_0, v_1, v_2, v_3]" /> について、<InlineMath math="\partial_2 \partial_3 [v_0, v_1, v_2, v_3]" /> を実際に計算して、<InlineMath math="0" /> になることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>Definition 2.2-3 より、次のようになる。</p>
                        <BlockMath math="\begin{aligned} \partial_3 [v_0, v_1, v_2, v_3] &= [v_1, v_2, v_3] - [v_0, v_2, v_3] \\ &\quad + [v_0, v_1, v_3] - [v_0, v_1, v_2] \end{aligned}" />
                        <p>各項に <InlineMath math="\partial_2" /> を施すと、次を得る。</p>
                        <BlockMath math="\begin{aligned} \partial_2 [v_1, v_2, v_3] &= [v_2, v_3] - [v_1, v_3] + [v_1, v_2] \\ -\partial_2 [v_0, v_2, v_3] &= -[v_2, v_3] + [v_0, v_3] - [v_0, v_2] \\ \partial_2 [v_0, v_1, v_3] &= [v_1, v_3] - [v_0, v_3] + [v_0, v_1] \\ -\partial_2 [v_0, v_1, v_2] &= -[v_1, v_2] + [v_0, v_2] - [v_0, v_1] \end{aligned}" />
                        <p>右辺の和では、6本の辺 <InlineMath math="[v_2, v_3]" />、<InlineMath math="[v_1, v_3]" />、<InlineMath math="[v_1, v_2]" />、<InlineMath math="[v_0, v_3]" />、<InlineMath math="[v_0, v_2]" />、<InlineMath math="[v_0, v_1]" /> が、それぞれ <InlineMath math="+1" /> と <InlineMath math="-1" /> で現れて打ち消し合う。よって、<InlineMath math="\partial_2 \partial_3 [v_0, v_1, v_2, v_3] = 0" /> である（Theorem 2.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>4頂点すべてを辺で結んだ完全グラフ <InlineMath math="K_4" />（頂点4個、辺6個の1次元単体的複体）のホモロジー群をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K_4" /> は連結なので、Proposition 2.4-3 より、<InlineMath math="H_0 \cong \mathbb{Z}" /> である。<InlineMath math="H_1" /> は、階数 <InlineMath math="E - V + 1 = 6 - 4 + 1 = 3" /> の自由アーベル群で、<InlineMath math="H_1 \cong \mathbb{Z}^3" /> である。<InlineMath math="k \ge 2" /> では <InlineMath math="H_k = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>四面体の表面 <InlineMath math="K = \partial \Delta^3" />（頂点4個、辺6個、三角形4個）について、ベッチ数 <InlineMath math="b_0, b_1, b_2" /> を、公式 <InlineMath math="b_n = \mathrm{rank}\, C_n - r_n - r_{n+1}" />（<InlineMath math="r_n" /> は境界作用素 <InlineMath math="\partial_n" /> の像の階数。Proposition 2.3-3）を用いて計算せよ。ただし、<InlineMath math="K" /> は連結で、<InlineMath math="H_1(K) = 0" /> であるとしてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{rank}\, C_0 = 4" />、<InlineMath math="\mathrm{rank}\, C_1 = 6" />、<InlineMath math="\mathrm{rank}\, C_2 = 4" /> である。<InlineMath math="r_n = \mathrm{rank}\, B_{n-1}" /> とおく。<InlineMath math="r_0 = 0" />、<InlineMath math="r_3 = 0" /> である。<InlineMath math="b_0 = 1" /> と Proposition 2.3-3 より、<InlineMath math="1 = 4 - r_0 - r_1" /> なので <InlineMath math="r_1 = 3" /> である。<InlineMath math="b_1 = 0" /> より、<InlineMath math="0 = 6 - r_1 - r_2" /> なので <InlineMath math="r_2 = 3" /> である。したがって、<InlineMath math="b_2 = 4 - r_2 - r_3 = 1" /> である。</p>
                        <p>確認として、<InlineMath math="b_0 - b_1 + b_2 = 2" /> は <InlineMath math="4 - 6 + 4 = 2" /> と一致する。これは、Proposition 2.4-2 の結果 <InlineMath math="H_*(S^2)" /> とも整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>三角形の周 <InlineMath math="K" />（頂点 <InlineMath math="a, b, c" />）から、線分 <InlineMath math="L = [x, y]" /> への頂点の写像 <InlineMath math="f(a) = x" />、<InlineMath math="f(b) = f(c) = y" /> は、単体写像である。鎖写像 <InlineMath math="f_\#" /> による <InlineMath math="H_1(K)" /> の生成元のサイクル <InlineMath math="z = [a, b] + [b, c] - [a, c]" /> の像を求め、<InlineMath math="f_* : H_1(K) \to H_1(L)" /> を決定せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 2.2-3 より、<InlineMath math="f_\#[a, b] = [x, y]" />、<InlineMath math="f_\#[a, c] = [x, y]" /> で、<InlineMath math="f(b) = f(c)" /> より <InlineMath math="f_\#[b, c] = 0" /> である。したがって、<InlineMath math="f_\# z = [x, y] + 0 - [x, y] = 0" /> となる。<InlineMath math="H_1(K) \cong \mathbb{Z}" /> は <InlineMath math="[z]" /> で生成され（Proposition 2.4-2）、<InlineMath math="H_1(L) = 0" /> （Proposition 2.4-1）なので、<InlineMath math="f_* : H_1(K) \to H_1(L)" /> は零写像 <InlineMath math="\mathbb{Z} \to 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>向き付き単体 <InlineMath math="\sigma = [v_0, \ldots, v_n]" />（<InlineMath math="n \ge 2" />）について、<InlineMath math="\partial_{n-1} \partial_n \sigma = 0" /> を証明せよ。（Theorem 2.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="v_i, v_j" /> をともに除いた <InlineMath math="(n-2)" /> 次元の面を <InlineMath math="\sigma_{ij}" />（<InlineMath math="i \ne j" />）と書く。Definition 2.2-3 より、次が成り立つ。</p>
                        <BlockMath math="\partial_{n-1} \partial_n \sigma = \sum_{i=0}^n (-1)^i \partial_{n-1} [v_0, \ldots, \hat{v}_i, \ldots, v_n]" />
                        <p><InlineMath math="[v_0, \ldots, \hat{v}_i, \ldots, v_n]" /> から、さらに <InlineMath math="v_j" /> を除くとき、<InlineMath math="j < i" /> なら <InlineMath math="v_j" /> は位置 <InlineMath math="j" /> にあり、<InlineMath math="j > i" /> なら位置 <InlineMath math="j - 1" /> にある。したがって、次を得る。</p>
                        <BlockMath math="\partial_{n-1} \partial_n \sigma = \sum_{j < i} (-1)^{i+j} \sigma_{ij} + \sum_{j > i} (-1)^{i+j-1} \sigma_{ij}" />
                        <p>相異なる <InlineMath math="a < b" /> を固定すると、<InlineMath math="\sigma_{ab} = \sigma_{ba}" /> の係数は、第1の和の <InlineMath math="(i, j) = (b, a)" /> から <InlineMath math="(-1)^{a+b}" />、第2の和の <InlineMath math="(i, j) = (a, b)" /> から <InlineMath math="(-1)^{a+b-1}" /> で、合計は0になる。したがって、<InlineMath math="\partial_{n-1} \partial_n \sigma = 0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>単体的複体 <InlineMath math="K" /> の任意の2頂点が、辺の列で結べるとする。このとき、<InlineMath math="K" /> の任意の頂点 <InlineMath math="u, w" /> について、<InlineMath math="H_0(K)" /> において <InlineMath math="[u] = [w]" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>仮定より、頂点の列 <InlineMath math="u = u_0, u_1, \ldots, u_m = w" /> で、各 <InlineMath math="[u_{i-1}, u_i]" /> が <InlineMath math="K" /> の辺であるものがある。Definition 2.2-3 より、各 <InlineMath math="i" /> について、<InlineMath math="\partial_1 [u_{i-1}, u_i] = u_i - u_{i-1}" /> である。したがって、<InlineMath math="u_i - u_{i-1}" /> はバウンダリーで、次が成り立つ。</p>
                        <BlockMath math="w - u = \sum_{i=1}^m (u_i - u_{i-1}) = \partial_1 \sum_{i=1}^m [u_{i-1}, u_i]" />
                        <p>よって、<InlineMath math="w - u \in B_0(K)" /> で、<InlineMath math="H_0(K) = C_0(K) / B_0(K)" /> において <InlineMath math="[u] = [w]" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>チェイン群 <InlineMath math="C_n" /> が有限生成自由アーベル群のチェイン複体について、<InlineMath math="r_n = \mathrm{rank}\, B_{n-1}" /> とおくと、<InlineMath math="b_n = \mathrm{rank}\, C_n - r_n - r_{n+1}" /> が成り立つことを証明せよ。ただし、有限生成自由アーベル群の部分群は有限生成自由アーベル群であり、完全系列 <InlineMath math="0 \to A \to B \to C \to 0" /> の有限生成自由アーベル群について、<InlineMath math="\mathrm{rank}\, B = \mathrm{rank}\, A + \mathrm{rank}\, C" /> であることは、既知としてよい。（Proposition 2.3-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\partial_n : C_n \to C_{n-1}" /> について、完全系列 <InlineMath math="0 \to Z_n \to C_n \xrightarrow{\partial_n} B_{n-1} \to 0" /> が得られる。<InlineMath math="B_{n-1} \subset C_{n-1}" /> は自由アーベル群なので、ランクの加法性から、次が成り立つ。</p>
                        <BlockMath math="\mathrm{rank}\, Z_n = \mathrm{rank}\, C_n - r_n" />
                        <p>また、<InlineMath math="H_n = Z_n / B_n" /> の完全系列 <InlineMath math="0 \to B_n \to Z_n \to H_n \to 0" /> を、有理数体 <InlineMath math="\mathbb{Q}" /> とのテンソル積でとると（<InlineMath math="\mathbb{Q}" /> は平坦なので完全性が保たれる）、ベクトル空間の次元の加法性から、<InlineMath math="b_n = \dim_{\mathbb{Q}} (H_n \otimes \mathbb{Q}) = \mathrm{rank}\, Z_n - \mathrm{rank}\, B_n" /> となる。<InlineMath math="\mathrm{rank}\, B_n = r_{n+1}" /> なので、次を得る。</p>
                        <BlockMath math="b_n = \mathrm{rank}\, C_n - r_n - r_{n+1}" />
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
