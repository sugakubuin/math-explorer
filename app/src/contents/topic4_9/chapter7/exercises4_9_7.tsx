import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_9_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="\mathbb{R}P^3" />、<InlineMath math="\mathbb{R}P^4" />、<InlineMath math="\mathbb{C}P^2" />、<InlineMath math="N_3" /> のうち、向き付け可能な閉多様体はどれか。</p>
                    <ExerciseSolution>
                        <p>Example 7.1-3 より、<InlineMath math="\mathbb{R}P^n" /> は <InlineMath math="n" /> が奇数のとき向き付け可能、偶数のとき向き付け不可能なので、<InlineMath math="\mathbb{R}P^3" /> は向き付け可能、<InlineMath math="\mathbb{R}P^4" /> は向き付け不可能である。<InlineMath math="\mathbb{C}P^2" /> は向き付け可能で、<InlineMath math="N_3" /> は向き付け不可能である。したがって、向き付け可能なものは <InlineMath math="\mathbb{R}P^3" /> と <InlineMath math="\mathbb{C}P^2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>向き付けられた連結な閉4次元多様体 <InlineMath math="M" /> で、ホモロジー群が有限生成のとき、<InlineMath math="b_1 = 3" /> ならば、<InlineMath math="b_3" /> はいくつか。</p>
                    <ExerciseSolution>
                        <p>Corollary 7.2-1 より、<InlineMath math="b_k = b_{4-k}" /> なので、<InlineMath math="b_3 = b_1 = 3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="\mathrm{Tor}(\mathbb{Z}/6, \mathbb{Z}/4)" /> と <InlineMath math="\mathrm{Ext}(\mathbb{Z}/6, \mathbb{Z})" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Proposition 7.3-1 (3) より、<InlineMath math="\mathrm{Tor}(\mathbb{Z}/m, \mathbb{Z}/n) \cong \mathbb{Z}/\gcd(m, n)" /> で、<InlineMath math="\mathrm{Tor}(\mathbb{Z}/6, \mathbb{Z}/4) \cong \mathbb{Z}/2" /> である。また、<InlineMath math="\mathrm{Ext}(\mathbb{Z}/6, \mathbb{Z}) \cong \mathbb{Z}/6" /> である（Example 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>実射影平面 <InlineMath math="\mathbb{R}P^2" /> の整係数コホモロジー群を、ユニバーサル係数定理から求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H_0 \cong \mathbb{Z}" />、<InlineMath math="H_1 \cong \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> である（Proposition 2.4-5）。Theorem 7.3-1 より、<InlineMath math="H^n \cong \mathrm{Hom}(H_n, \mathbb{Z}) \oplus \mathrm{Ext}(H_{n-1}, \mathbb{Z})" /> である。<InlineMath math="H^0 = \mathrm{Hom}(\mathbb{Z}, \mathbb{Z}) = \mathbb{Z}" />、<InlineMath math="H^1 = \mathrm{Hom}(\mathbb{Z}/2, \mathbb{Z}) \oplus \mathrm{Ext}(\mathbb{Z}, \mathbb{Z}) = 0" />、<InlineMath math="H^2 = \mathrm{Hom}(0, \mathbb{Z}) \oplus \mathrm{Ext}(\mathbb{Z}/2, \mathbb{Z}) \cong \mathbb{Z}/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>実射影平面 <InlineMath math="\mathbb{R}P^2" /> の <InlineMath math="\mathbb{Z}/2" /> 係数のホモロジー群 <InlineMath math="H_n(\mathbb{R}P^2; \mathbb{Z}/2)" /> を、すべての <InlineMath math="n" /> について求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 7.3-2 より、<InlineMath math="H_n(X; G) \cong (H_n \otimes G) \oplus \mathrm{Tor}(H_{n-1}, G)" /> である。<InlineMath math="G = \mathbb{Z}/2" /> として、<InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_1 = \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> を用いると、次を得る。</p>
                        <BlockMath math="\begin{aligned} H_0 &\cong \mathbb{Z} \otimes \mathbb{Z}/2 \cong \mathbb{Z}/2 \\ H_1 &\cong (\mathbb{Z}/2 \otimes \mathbb{Z}/2) \oplus \mathrm{Tor}(\mathbb{Z}, \mathbb{Z}/2) \\ &\cong \mathbb{Z}/2 \\ H_2 &\cong 0 \oplus \mathrm{Tor}(\mathbb{Z}/2, \mathbb{Z}/2) \\ &\cong \mathbb{Z}/2 \end{aligned}" />
                        <p>したがって、<InlineMath math="n = 0, 1, 2" /> で <InlineMath math="\mathbb{Z}/2" />、<InlineMath math="n \ge 3" /> で <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="H^*(\mathbb{C}P^3; \mathbb{Z}) = \mathbb{Z}[x] / (x^4)" />（<InlineMath math="x \in H^2" />）で、<InlineMath math="a = 3x" />、<InlineMath math="b = x^2" /> のとき、<InlineMath math="a \cup b" />、<InlineMath math="a \cup a" />、<InlineMath math="a \cup b \cup b" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 7.2-2 より、<InlineMath math="H^{2k}(\mathbb{C}P^3) = \mathbb{Z} x^k" />（<InlineMath math="0 \le k \le 3" />）で、<InlineMath math="x^4 = 0" /> である。したがって、<InlineMath math="a \cup b = 3x^3" />、<InlineMath math="a \cup a = 9x^2" />、<InlineMath math="a \cup b \cup b = 3x^5 = 0" /> である。<InlineMath math="3x^3" /> は <InlineMath math="H^6" /> の生成元 <InlineMath math="x^3" /> の3倍である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>積空間 <InlineMath math="\mathbb{R}P^2 \times S^1" /> のホモロジー群を、キュネットの公式から求め、オイラー標数を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H_*(S^1)" /> は自由なので、Theorem 7.4-3 の Tor の項は <InlineMath math="0" /> で、<InlineMath math="\displaystyle H_n(\mathbb{R}P^2 \times S^1) \cong \bigoplus_{i+j=n} H_i(\mathbb{R}P^2) \otimes H_j(S^1)" /> である。<InlineMath math="H_*(\mathbb{R}P^2) = (\mathbb{Z}, \mathbb{Z}/2, 0)" />、<InlineMath math="H_*(S^1) = (\mathbb{Z}, \mathbb{Z})" /> を用いて、次を得る。</p>
                        <BlockMath math="\begin{aligned} H_0 &\cong \mathbb{Z} \\ H_1 &\cong \mathbb{Z}/2 \oplus \mathbb{Z} \\ H_2 &\cong \mathbb{Z}/2 \otimes \mathbb{Z} \cong \mathbb{Z}/2 \\ H_3 &= 0 \end{aligned}" />
                        <p>ベッチ数は <InlineMath math="b_0 = b_1 = 1" />、<InlineMath math="b_2 = b_3 = 0" /> なので、<InlineMath math="\chi = 1 - 1 = 0" /> である。これは、<InlineMath math="\chi(\mathbb{R}P^2) \chi(S^1) = 1 \cdot 0" /> と一致する（Corollary 7.4-1）。<InlineMath math="H_3 = 0" /> は、この3次元閉多様体が向き付け不可能であることと整合する（Theorem 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p>向き付けられた連結な閉 <InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> で、ホモロジー群がすべて有限生成のとき、<InlineMath math="b_k = b_{n-k}" /> であることを証明し、<InlineMath math="n" /> が奇数のとき <InlineMath math="\chi(M) = 0" /> であることを導け。ただし、ポアンカレ双対性（Theorem 7.2-1）と、コホモロジーのユニバーサル係数定理（Theorem 7.3-1）は、既知としてよい。（Corollary 7.2-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 7.2-1 より、<InlineMath math="H^{n-k}(M; \mathbb{Z}) \cong H_k(M; \mathbb{Z})" /> である。Theorem 7.3-1 より、<InlineMath math="H^{m}(M; \mathbb{Z}) \cong \mathrm{Hom}(H_m, \mathbb{Z}) \oplus \mathrm{Ext}(H_{m-1}, \mathbb{Z})" /> で、<InlineMath math="H_m" /> は有限生成なので、Ext の項は有限群である（Proposition 7.3-1 (3)）。また、<InlineMath math="\mathrm{Hom}(H_m, \mathbb{Z})" /> の階数は <InlineMath math="b_m" /> である。したがって、<InlineMath math="H^m" /> の階数は <InlineMath math="b_m" /> で、<InlineMath math="m = n - k" /> として、次を得る。</p>
                        <BlockMath math="b_k = \mathrm{rank}\, H_k = \mathrm{rank}\, H^{n-k} = b_{n-k}" />
                        <p><InlineMath math="n" /> が奇数のとき、<InlineMath math="k" /> と <InlineMath math="n - k" /> の偶奇は異なるので、<InlineMath math="\displaystyle \chi(M) = \sum_{k=0}^n (-1)^k b_k" /> の項は、<InlineMath math="k" /> と <InlineMath math="n - k" /> で、大きさが等しく符号が反対のものが対になって打ち消し合う。したがって、<InlineMath math="\chi(M) = 0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>アーベル群 <InlineMath math="G" /> と正の整数 <InlineMath math="n" /> について、<InlineMath math="\mathbb{Z}/n" /> の自由分解 <InlineMath math="0 \to \mathbb{Z} \xrightarrow{n} \mathbb{Z} \to \mathbb{Z}/n \to 0" /> から、次を証明せよ。（Example 7.3-1）</p>
                    <BlockMath math="\begin{aligned} \mathrm{Tor}(\mathbb{Z}/n, G) &\cong \{g \in G : ng = 0\} \\ \mathrm{Ext}(\mathbb{Z}/n, G) &\cong G / nG \end{aligned}" />
                    <ExerciseSolution>
                        <p>Definition 7.3-1 より、<InlineMath math="\mathrm{Tor}(\mathbb{Z}/n, G)" /> は、<InlineMath math="n \otimes \mathrm{id}_G : \mathbb{Z} \otimes G \to \mathbb{Z} \otimes G" /> の核である。<InlineMath math="\mathbb{Z} \otimes G \cong G" /> の同一視で、これは <InlineMath math="g \mapsto ng" /> という写像なので、核は <InlineMath math="\{g \in G : ng = 0\}" /> である。</p>
                        <p>また、<InlineMath math="\mathrm{Ext}(\mathbb{Z}/n, G)" /> は、<InlineMath math="\mathrm{Hom}(n, G) : \mathrm{Hom}(\mathbb{Z}, G) \to \mathrm{Hom}(\mathbb{Z}, G)" /> の余核である。<InlineMath math="\mathrm{Hom}(\mathbb{Z}, G) \cong G" />（<InlineMath math="\varphi \mapsto \varphi(1)" />）の同一視で、これは <InlineMath math="g \mapsto ng" /> という写像なので、余核は <InlineMath math="G / nG" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>ホモロジー群が有限生成で、有限個を除いて <InlineMath math="0" /> である空間 <InlineMath math="X, Y" /> について、<InlineMath math="\displaystyle b_n(X \times Y) = \sum_{i+j=n} b_i(X) b_j(Y)" /> が成り立つことを証明し、<InlineMath math="\chi(X \times Y) = \chi(X) \chi(Y)" /> を導け。（Corollary 7.4-1）</p>
                    <ExerciseSolution>
                        <p>Theorem 7.4-3 より、次の短完全系列がある。</p>
                        <BlockMath math="\begin{aligned} 0 &\to \bigoplus_{i+j=n} H_i(X) \otimes H_j(Y) \to H_n(X \times Y) \\ &\to \bigoplus_{i+j=n-1} \mathrm{Tor}(H_i(X), H_j(Y)) \to 0 \end{aligned}" />
                        <p>有限生成アーベル群の Tor は有限群（Proposition 7.3-1 (3)）なので、右の項の階数は <InlineMath math="0" /> で、<InlineMath math="H_n(X \times Y)" /> の階数は、左の項の階数に等しい。有限生成アーベル群 <InlineMath math="A, B" /> について、<InlineMath math="\mathbb{Q}" /> とのテンソル積をとると、<InlineMath math="\mathrm{rank}(A \otimes B) = \dim_{\mathbb{Q}} (A \otimes \mathbb{Q}) \otimes_{\mathbb{Q}} (B \otimes \mathbb{Q}) = \mathrm{rank}\, A \cdot \mathrm{rank}\, B" /> となる。したがって、<InlineMath math="\displaystyle b_n(X \times Y) = \sum_{i+j=n} b_i(X) b_j(Y)" /> である。</p>
                        <p>これを用いて、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \chi(X \times Y) &= \sum_n (-1)^n \sum_{i+j=n} b_i(X) b_j(Y) \\ &= \Bigl( \sum_i (-1)^i b_i(X) \Bigr) \Bigl( \sum_j (-1)^j b_j(Y) \Bigr) \end{aligned}" />
                        <p>右辺は <InlineMath math="\chi(X) \chi(Y)" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
