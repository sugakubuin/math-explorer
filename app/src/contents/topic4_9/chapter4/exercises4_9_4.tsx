import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_9_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="4" number={1}>
                    <p>懸垂 <InlineMath math="\Sigma S^2" /> の被約ホモロジー群 <InlineMath math="\tilde{H}_k(\Sigma S^2)" /> を、すべての <InlineMath math="k" /> について求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.1-2 より、<InlineMath math="\tilde{H}_k(\Sigma S^2) \cong \tilde{H}_{k-1}(S^2)" /> である。Theorem 3.5-3 より、これは <InlineMath math="k = 3" /> のとき <InlineMath math="\mathbb{Z}" />、それ以外では <InlineMath math="0" /> である（<InlineMath math="\Sigma S^2 \cong S^3" /> と整合する）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>球面 <InlineMath math="S^4" />、トーラス <InlineMath math="T^2" />、実射影平面 <InlineMath math="\mathbb{R}P^2" /> の、ホモロジーによるオイラー標数を求めよ。ただし、ホモロジー群は次を用いてよい（Theorem 3.5-3、Proposition 2.4-4、Proposition 2.4-5）。<InlineMath math="H_0(S^4) \cong H_4(S^4) \cong \mathbb{Z}" /> で、その他の <InlineMath math="H_k(S^4)" /> は <InlineMath math="0" />。<InlineMath math="H_0(T^2) \cong \mathbb{Z}" />、<InlineMath math="H_1(T^2) \cong \mathbb{Z}^2" />、<InlineMath math="H_2(T^2) \cong \mathbb{Z}" /> で、それ以外の <InlineMath math="H_k(T^2)" /> は <InlineMath math="0" />。<InlineMath math="H_0(\mathbb{R}P^2) \cong \mathbb{Z}" />、<InlineMath math="H_1(\mathbb{R}P^2) \cong \mathbb{Z}/2" /> で、それ以外の <InlineMath math="H_k(\mathbb{R}P^2)" /> は <InlineMath math="0" />。</p>
                    <ExerciseSolution>
                        <p>Definition 4.5-1 より、<InlineMath math="\displaystyle \chi_H = \sum_k (-1)^k b_k" /> である。<InlineMath math="S^4" /> は <InlineMath math="b_0 = b_4 = 1" /> なので、<InlineMath math="\chi_H(S^4) = 2" /> である。<InlineMath math="T^2" /> は <InlineMath math="b_0 = 1, b_1 = 2, b_2 = 1" /> なので、<InlineMath math="\chi_H(T^2) = 1 - 2 + 1 = 0" /> である。<InlineMath math="\mathbb{R}P^2" /> は <InlineMath math="H_1 \cong \mathbb{Z}/2" /> で、<InlineMath math="b_1 = 0" />（捩れはベッチ数に寄与しない）なので、<InlineMath math="\chi_H(\mathbb{R}P^2) = 1 - 0 + 0 = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>球面 <InlineMath math="S^2" /> の、恒等写像、1つの座標についての鏡映、対蹠写像の写像度を、それぞれ求めよ。</p>
                    <ExerciseSolution>
                        <p>恒等写像の写像度は <InlineMath math="1" /> である（Proposition 4.3-1）。鏡映の写像度は <InlineMath math="-1" /> である（Proposition 4.3-3）。対蹠写像 <InlineMath math="x \mapsto -x" /> の写像度は、Proposition 4.3-4 より <InlineMath math="(-1)^{n+1}" /> で、<InlineMath math="n = 2" /> なので <InlineMath math="-1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="4" number={4}>
                    <p>楔和 <InlineMath math="X = S^1 \vee S^2" /> の被約ホモロジー群を求め、ホモロジーによるオイラー標数を計算せよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.1-3 より、<InlineMath math="\tilde{H}_k(X) \cong \tilde{H}_k(S^1) \oplus \tilde{H}_k(S^2)" /> である。Theorem 3.5-3 より、<InlineMath math="\tilde{H}_1(X) \cong \mathbb{Z}" />、<InlineMath math="\tilde{H}_2(X) \cong \mathbb{Z}" /> で、ほかは <InlineMath math="0" /> である。<InlineMath math="X" /> は連結なので <InlineMath math="H_0 \cong \mathbb{Z}" /> で、<InlineMath math="\chi_H(X) = 1 - 1 + 1 = 1" /> である。これは、Proposition 1.4-2 (2) の値 <InlineMath math="0 + 2 - 1 = 1" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="f, g : S^1 \to S^1" /> を、<InlineMath math="f(z) = z^3" />、<InlineMath math="g(z) = \bar{z}^2" /> とする。<InlineMath math="f, g, g \circ f" /> の写像度を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 4.3-3 (2) より、<InlineMath math="\deg f = 3" /> である。<InlineMath math="g" /> は、複素共役 <InlineMath math="z \mapsto \bar{z}" />（鏡映で写像度 <InlineMath math="-1" />）と <InlineMath math="z \mapsto z^2" />（写像度 <InlineMath math="2" />）の合成なので、Proposition 4.3-1 より <InlineMath math="\deg g = -2" /> である。<InlineMath math="g \circ f (z) = \bar{z}^6" /> で、同じく <InlineMath math="\deg (g \circ f) = -6 = (-2) \cdot 3" /> となり、<InlineMath math="\deg(g \circ f) = \deg g \cdot \deg f" /> と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>連続写像 <InlineMath math="f : S^2 \to S^2" /> の写像度が <InlineMath math="2" /> ならば、<InlineMath math="f(x) = x" /> となる点 <InlineMath math="x" /> と、<InlineMath math="f(y) = -y" /> となる点 <InlineMath math="y" /> がともに存在することを示せ。（Proposition 4.3-5）</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="x" /> で <InlineMath math="f(x) \ne x" /> ならば、Proposition 4.3-5 (1) より <InlineMath math="\deg f = (-1)^{3} = -1" /> となり、<InlineMath math="\deg f = 2" /> に反する。よって、不動点 <InlineMath math="x" /> が存在する。また、すべての <InlineMath math="y" /> で <InlineMath math="f(y) \ne -y" /> ならば、Proposition 4.3-5 (2) より <InlineMath math="\deg f = 1" /> となり、これも <InlineMath math="\deg f = 2" /> に反する。よって、<InlineMath math="f(y) = -y" /> となる点 <InlineMath math="y" /> が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>ホモロジー群が有限生成で、有限個を除いて0である空間について、オイラー標数は次の加法性をもつ。<InlineMath math="X = \mathrm{int}\, A \cup \mathrm{int}\, B" /> ならば <InlineMath math="\chi_H(X) = \chi_H(A) + \chi_H(B) - \chi_H(A \cap B)" /> であり、<InlineMath math="A \subset X" /> ならば <InlineMath math="\chi_H(X) = \chi_H(A) + \chi_H(X, A)" /> である（Proposition 4.5-2）。</p>
                    <p>(1) 球面 <InlineMath math="S^2" /> を、2つの閉半球 <InlineMath math="D_+, D_-" /> の和とみて、前者の式からオイラー標数 <InlineMath math="\chi_H(S^2)" /> を求めよ（開近傍は、それぞれ閉半球に変形レトラクトするものをとる）。</p>
                    <p>(2) 後者の式を対 <InlineMath math="(D^n, S^{n-1})" /> に用いて、<InlineMath math="\chi_H(D^n, S^{n-1})" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) 開近傍 <InlineMath math="A, B" /> を、<InlineMath math="D_+, D_-" /> に変形レトラクトするものとし、<InlineMath math="A \cap B" /> は赤道 <InlineMath math="S^1" /> に変形レトラクトするものとする。<InlineMath math="D_\pm" /> は可縮なので <InlineMath math="\chi_H(A) = \chi_H(B) = 1" /> で、<InlineMath math="\chi_H(S^1) = 1 - 1 = 0" /> である（Proposition 4.5-1）。Proposition 4.5-2 (2) より、次を得る。</p>
                        <BlockMath math="\chi_H(S^2) = 1 + 1 - 0 = 2" />
                        <p>(2) Proposition 4.5-2 (1) を <InlineMath math="(D^n, S^{n-1})" /> に用いると、<InlineMath math="\chi_H(D^n) = \chi_H(S^{n-1}) + \chi_H(D^n, S^{n-1})" /> である。<InlineMath math="\chi_H(D^n) = 1" />、<InlineMath math="\chi_H(S^{n-1}) = 1 + (-1)^{n-1}" /> なので、<InlineMath math="\chi_H(D^n, S^{n-1}) = -(-1)^{n-1} = (-1)^n" /> である。これは、<InlineMath math="H_n(D^n, S^{n-1}) \cong \mathbb{Z}" /> のみが0でないこと（問題 3.5）と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="4" number={8}>
                    <p>空でない位相空間 <InlineMath math="X" /> の懸垂 <InlineMath math="\Sigma X" /> について、すべての <InlineMath math="n" /> で <InlineMath math="\tilde{H}_n(\Sigma X) \cong \tilde{H}_{n-1}(X)" /> が成り立つことを証明せよ。ただし、<InlineMath math="\Sigma X" /> の2つの頂点の、適当な開近傍 <InlineMath math="A, B" /> で、それぞれが頂点に変形レトラクトし、<InlineMath math="A \cap B" /> が <InlineMath math="X" /> にホモトピー同値であるものがとれることは、既知としてよい。（Proposition 4.1-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A \cap B \simeq X \ne \emptyset" /> で、<InlineMath math="A \cup B = \Sigma X" /> である。Theorem 4.1-1 の被約版より、次の完全系列がある。</p>
                        <BlockMath math="\begin{aligned} &\tilde{H}_n(A) \oplus \tilde{H}_n(B) \to \tilde{H}_n(\Sigma X) \\ &\xrightarrow{\ \partial\ } \tilde{H}_{n-1}(A \cap B) \\ &\to \tilde{H}_{n-1}(A) \oplus \tilde{H}_{n-1}(B) \end{aligned}" />
                        <p><InlineMath math="A, B" /> は1点に変形レトラクトするので可縮で、Proposition 3.2-2 より、両端は <InlineMath math="0" /> である。したがって、<InlineMath math="\partial" /> は同型で、<InlineMath math="\tilde{H}_n(\Sigma X) \cong \tilde{H}_{n-1}(A \cap B)" /> である。Theorem 3.2-2 より <InlineMath math="\tilde{H}_{n-1}(A \cap B) \cong \tilde{H}_{n-1}(X)" /> なので、結論を得る。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>連続写像 <InlineMath math="f, g : S^n \to S^n" /> について、<InlineMath math="\deg (g \circ f) = \deg g \cdot \deg f" /> であること、および、<InlineMath math="f" /> と <InlineMath math="g" /> がホモトピックならば <InlineMath math="\deg f = \deg g" /> であることを証明せよ。さらに、<InlineMath math="f" /> がホモトピー同値ならば、<InlineMath math="\deg f = \pm 1" /> であることを示せ。（Proposition 4.3-1）</p>
                    <ExerciseSolution>
                        <p>Definition 4.3-1 より、<InlineMath math="f_* : H_n(S^n) \to H_n(S^n)" /> は、<InlineMath math="H_n(S^n) \cong \mathbb{Z}" /> 上の <InlineMath math="\deg f" /> 倍写像である。関手性（Proposition 3.1-2）より、<InlineMath math="(g \circ f)_* = g_* \circ f_*" /> で、これは <InlineMath math="\deg g \cdot \deg f" /> 倍写像である。したがって、<InlineMath math="\deg (g \circ f) = \deg g \cdot \deg f" /> である。</p>
                        <p><InlineMath math="f \simeq g" /> ならば、Theorem 3.2-1 より <InlineMath math="f_* = g_*" /> で、<InlineMath math="\deg f = \deg g" /> である。</p>
                        <p><InlineMath math="f" /> がホモトピー同値で、<InlineMath math="h" /> がホモトピー逆写像ならば、<InlineMath math="h \circ f \simeq \mathrm{id}" /> なので、上の2つより <InlineMath math="\deg h \cdot \deg f = \deg \mathrm{id} = 1" /> である。<InlineMath math="\deg h, \deg f" /> は整数なので、<InlineMath math="\deg f = \pm 1" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>連続写像 <InlineMath math="f : S^n \to S^n" /> が、すべての <InlineMath math="x \in S^n" /> で <InlineMath math="f(x) \ne -x" /> を満たすならば、<InlineMath math="f" /> は恒等写像にホモトピックで、<InlineMath math="\deg f = 1" /> であることを証明せよ。（Proposition 4.3-5 (2)）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> とみて、<InlineMath math="(x, t) \in S^n \times [0, 1]" /> について、次のようにおく。</p>
                        <BlockMath math="v(x, t) = (1 - t) f(x) + t x" />
                        <p><InlineMath math="v(x, t) = 0" /> と仮定すると、<InlineMath math="(1 - t) f(x) = -t x" /> で、両辺のノルムをとって <InlineMath math="1 - t = t" />、すなわち <InlineMath math="t = 1/2" /> となり、<InlineMath math="f(x) = -x" /> を得る。これは仮定に反する。したがって、<InlineMath math="v(x, t) \ne 0" /> で、次の写像は連続である。</p>
                        <BlockMath math="H(x, t) = \frac{v(x, t)}{|v(x, t)|}" />
                        <p><InlineMath math="H(x, 0) = f(x)" />、<InlineMath math="H(x, 1) = x" /> なので、<InlineMath math="H" /> は <InlineMath math="f" /> から <InlineMath math="\mathrm{id}" /> へのホモトピーである。Theorem 3.2-1 より <InlineMath math="f_* = \mathrm{id}_*" /> で、<InlineMath math="\deg f = 1" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
