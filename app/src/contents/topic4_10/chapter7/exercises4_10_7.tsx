import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_10_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>閉曲面の分類定理の主張を述べよ。（Theorem 7.1-1）</p>
                    <ExerciseSolution>
                        <p>連結な閉曲面は、次のいずれかと微分同相である（Theorem 7.1-1）。</p>
                        <p>(1) 球面 <InlineMath math="S^2" />、または、種数 <InlineMath math="g \ge 1" /> のトーラス（<InlineMath math="g" /> 個のトーラスの連結和）。これらは向き付け可能である。</p>
                        <p>(2) <InlineMath math="k \ge 1" /> 個の実射影平面の連結和 <InlineMath math="\#_k \mathbb{R}P^2" />。これらは向き付け不可能である。</p>
                        <p>これらは、相異なる微分同相類を与える。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>3次元閉多様体のヘーガード分解の定義を述べよ。（Definition 7.2-1）</p>
                    <ExerciseSolution>
                        <p>種数 <InlineMath math="g" /> のハンドル体 <InlineMath math="H_g" /> とは、<InlineMath math="g" /> 個の1-ハンドルをもつ3次元の体で、境界が種数 <InlineMath math="g" /> の閉曲面になるものである。</p>
                        <p>閉3次元多様体 <InlineMath math="M" /> が、<InlineMath math="M = H_g \cup_h H_g'" />（2つの種数 <InlineMath math="g" /> のハンドル体を、境界の微分同相 <InlineMath math="h : \partial H_g \to \partial H_g'" /> で貼り合わせたもの）と書けるとき、これを、<InlineMath math="M" /> の種数 <InlineMath math="g" /> の<b>ヘーガード分解</b>という（Definition 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>向き付けられた閉4次元多様体の、符号数の定義と、オイラー標数との関係を述べよ。（Definition 7.3-1, Proposition 7.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H_2(M)" /> の自由部分上の交差形式の、正の固有値の個数を <InlineMath math="b_2^+" />、負の固有値の個数を <InlineMath math="b_2^-" /> として、<InlineMath math="\sigma(M) = b_2^+ - b_2^-" /> を符号数という（Definition 7.3-1）。</p>
                        <p>オイラー標数との関係は、次のとおりである（Proposition 7.3-1）。</p>
                        <BlockMath math="\chi(M) \equiv \sigma(M) \pmod 2" />
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>種数 <InlineMath math="g" /> の向き付けられた閉曲面 <InlineMath math="\Sigma_g" /> と、<InlineMath math="k" /> 個の実射影平面の連結和 <InlineMath math="N_k" /> の、オイラー標数を求めよ。ただし、連結和 <InlineMath math="M \# N" /> のオイラー標数は <InlineMath math="\chi(M) + \chi(N) - 2" /> で与えられるものとする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\chi(S^2) = 2" />、<InlineMath math="\chi(T^2) = 0" /> である。<InlineMath math="\Sigma_g" /> は、<InlineMath math="g" /> 個のトーラスの連結和なので、次のようになる。</p>
                        <BlockMath math="\chi(\Sigma_g) = 0 \cdot g - 2(g - 1) = 2 - 2g" />
                        <p><InlineMath math="\chi(\mathbb{R}P^2) = 1" /> なので、<InlineMath math="N_k" /> では、次のようになる。</p>
                        <BlockMath math="\chi(N_k) = k - 2(k - 1) = 2 - k" />
                        <p>特に、クラインの壺 <InlineMath math="N_2" /> は、<InlineMath math="\chi = 0" /> で、トーラスと同じだが、向き付け可能性が異なり、同相でない（Theorem 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>正方形の辺を、語 <InlineMath math="a b a^{-1} b^{-1}" /> と、語 <InlineMath math="a a b b" /> に従って貼り合わせて得られる、閉曲面を、それぞれ求めよ。（Proposition 7.1-1）</p>
                    <ExerciseSolution>
                        <p>語 <InlineMath math="a b a^{-1} b^{-1}" /> では、各文字が、逆向きの対で現れるので、向き付け可能である。頂点は1個、辺は2本、面は1枚で、<InlineMath math="\chi = 1 - 2 + 1 = 0" /> である。したがって、これはトーラスである（Theorem 7.1-1）。</p>
                        <p>語 <InlineMath math="a a b b" /> では、各文字が、同じ向きで2回現れるので、向き付け不可能である。<InlineMath math="a" /> の両端が同一視され、<InlineMath math="b" /> でも同様なので、頂点は1個で、<InlineMath math="\chi = 1 - 2 + 1 = 0" /> である。したがって、<InlineMath math="N_2" />（クラインの壺）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>2つのソリッドトーラス <InlineMath math="V_1, V_2" /> を、境界のトーラスの微分同相 <InlineMath math="h" /> で貼り合わせて得られる3次元多様体 <InlineMath math="M" /> を考える。<InlineMath math="V_1" /> の経線（円板の境界）を <InlineMath math="\mu_1" />、緯線を <InlineMath math="\lambda_1" /> とし、<InlineMath math="V_2" /> の経線 <InlineMath math="\mu_2" /> が、<InlineMath math="\partial V_1" /> で <InlineMath math="a\lambda_1 + b\mu_1" /> と書かれるとする。このとき <InlineMath math="H_1(M) \cong \mathbb{Z}/|a|" /> であることを示せ。（Definition 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V_2" /> は、<InlineMath math="\partial V_2" /> に、経線を境界とする円板 <InlineMath math="D^2 \times \{pt\}" /> と、その外側の <InlineMath math="D^2 \times S^1" /> を貼ることに対応する。<InlineMath math="V_2" /> を貼ることは、<InlineMath math="V_1" /> に、<InlineMath math="\mu_2" /> に沿って2-ハンドルを貼り、その後に3-ハンドルを貼ることと同じである。</p>
                        <p><InlineMath math="H_1(V_1) = \mathbb{Z}" />（<InlineMath math="\lambda_1" /> が生成し、<InlineMath math="\mu_1" /> は <InlineMath math="V_1" /> で円板を張るので <InlineMath math="0" />）である。2-ハンドルは、<InlineMath math="\mu_2 = a\lambda_1 + b\mu_1 \mapsto a\lambda_1" /> の関係式を加える。3-ハンドルは <InlineMath math="H_1" /> を変えない。</p>
                        <p>したがって、<InlineMath math="H_1(M) = \langle \lambda_1 \mid a\lambda_1 \rangle \cong \mathbb{Z}/|a|" /> である。<InlineMath math="a = 0" /> のときは <InlineMath math="\mathbb{Z}" />、<InlineMath math="|a| = 1" /> のときは <InlineMath math="0" />（<InlineMath math="S^3" /> など）である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p><InlineMath math="\mathbb{C}P^2 \# \mathbb{C}P^2" /> と <InlineMath math="\mathbb{C}P^2 \# \overline{\mathbb{C}P^2}" /> の、交差形式（<InlineMath math="H_2" /> の基底での行列）、符号数、オイラー標数を求め、<InlineMath math="\chi \equiv \sigma \pmod 2" /> を確かめよ。ただし、<InlineMath math="H_2" /> は直和で、形式も直和になるものとし、連結和の4次元でのオイラー標数は <InlineMath math="\chi(M) + \chi(N) - 2" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{C}P^2" /> の形式は <InlineMath math="(1)" />、<InlineMath math="\overline{\mathbb{C}P^2}" /> の形式は <InlineMath math="(-1)" /> である（Example 7.3-1）。</p>
                        <p><InlineMath math="\mathbb{C}P^2 \# \mathbb{C}P^2" /> では、形式は <InlineMath math="\mathrm{diag}(1, 1)" /> で、<InlineMath math="\sigma = 2" />、<InlineMath math="\chi = 3 + 3 - 2 = 4" /> である。</p>
                        <p><InlineMath math="\mathbb{C}P^2 \# \overline{\mathbb{C}P^2}" /> では、形式は <InlineMath math="\mathrm{diag}(1, -1)" /> で、<InlineMath math="\sigma = 0" />、<InlineMath math="\chi = 4" /> である。</p>
                        <p>どちらの場合も、<InlineMath math="\chi = 4" /> と <InlineMath math="\sigma \in \{2, 0\}" /> は偶数で、<InlineMath math="\chi \equiv \sigma \pmod 2" /> が成り立つ（Proposition 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="M, N" /> を、閉じた <InlineMath math="n" /> 次元多様体（<InlineMath math="n" /> は偶数）とするとき、<InlineMath math="\chi(M \# N) = \chi(M) + \chi(N) - 2" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="M_0 = M \setminus \mathrm{int}\,D^n" />、<InlineMath math="N_0 = N \setminus \mathrm{int}\,D^n" /> とおく。<InlineMath math="M" /> は、<InlineMath math="M_0" /> と <InlineMath math="D^n" /> を、<InlineMath math="S^{n-1}" /> に沿って貼ったものなので、マイヤー・ビートリス完全系列により、次を得る。</p>
                        <BlockMath math="\chi(M) = \chi(M_0) + \chi(D^n) - \chi(S^{n-1})" />
                        <p><InlineMath math="n" /> が偶数なので、<InlineMath math="n - 1" /> は奇数で、<InlineMath math="\chi(S^{n-1}) = 0" />、<InlineMath math="\chi(D^n) = 1" /> である。したがって、<InlineMath math="\chi(M_0) = \chi(M) - 1" /> で、同様に <InlineMath math="\chi(N_0) = \chi(N) - 1" /> である。</p>
                        <p><InlineMath math="M \# N = M_0 \cup_{S^{n-1}} N_0" /> なので、次のようになる。</p>
                        <BlockMath math="\begin{aligned} \chi(M \# N) &= \chi(M_0) + \chi(N_0) - \chi(S^{n-1}) \\ &= \chi(M) + \chi(N) - 2 \end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p><InlineMath math="\mathbb{R}^4" /> の2次微分形式の空間 <InlineMath math="\Lambda^2 \mathbb{R}^4" /> で、<InlineMath math="\alpha \in \Lambda^+" />、<InlineMath math="\gamma \in \Lambda^-" /> ならば、<InlineMath math="\langle \alpha, \gamma \rangle = 0" /> かつ <InlineMath math="\alpha \wedge \gamma = 0" /> であることを証明せよ。（Proposition 7.4-1）</p>
                    <ExerciseSolution>
                        <p>ホッジ star 作用素 <InlineMath math="\star" /> は、<InlineMath math="\alpha \wedge \star\beta = \langle \alpha, \beta \rangle \mathrm{vol}" /> を満たし、<InlineMath math="\star^2 = \mathrm{id}" />（Proposition 7.4-1）である。</p>
                        <p>まず、<InlineMath math="\langle \gamma, \star\alpha \rangle \mathrm{vol} = \gamma \wedge \star\star\alpha = \gamma \wedge \alpha" /> である。2次微分形式は可換なので、<InlineMath math="\gamma \wedge \alpha = \alpha \wedge \gamma = \alpha \wedge \star\star\gamma = \langle \alpha, \star\gamma \rangle \mathrm{vol}" /> である。したがって、<InlineMath math="\langle \gamma, \star\alpha \rangle = \langle \alpha, \star\gamma \rangle" /> である。</p>
                        <p><InlineMath math="\star\alpha = \alpha" />、<InlineMath math="\star\gamma = -\gamma" /> を代入すると、<InlineMath math="\langle \gamma, \alpha \rangle = -\langle \alpha, \gamma \rangle" /> を得る。内積は対称なので、<InlineMath math="\langle \alpha, \gamma \rangle = 0" /> である。</p>
                        <p>さらに、<InlineMath math="\alpha \wedge \gamma = \langle \alpha, \star\gamma \rangle \mathrm{vol} = -\langle \alpha, \gamma \rangle \mathrm{vol} = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="M, N" /> を、向き付けられた連結な閉4次元多様体とし、<InlineMath math="M \# N" /> の <InlineMath math="H_2" /> が <InlineMath math="H_2(M) \oplus H_2(N)" /> で、交差形式がその直和であることを認める。このとき、<InlineMath math="\sigma(M \# N) = \sigma(M) + \sigma(N)" /> であることを証明し、<InlineMath math="\sigma(\#_k \mathbb{C}P^2) = k" /> を導け。（Proposition 7.3-2）</p>
                    <ExerciseSolution>
                        <p>直和 <InlineMath math="Q_M \oplus Q_N" /> の、固有値は、<InlineMath math="Q_M" /> の固有値と <InlineMath math="Q_N" /> の固有値を、あわせたものである。したがって、正の固有値の個数、負の固有値の個数が、それぞれ加法的で、次が成り立つ（Definition 7.3-1）。</p>
                        <BlockMath math="\begin{aligned} \sigma(M \# N) &= (b_2^+(M) + b_2^+(N)) \\ &\quad - (b_2^-(M) + b_2^-(N)) \\ &= \sigma(M) + \sigma(N) \end{aligned}" />
                        <p><InlineMath math="\sigma(\mathbb{C}P^2) = 1" /> なので、帰納法により、<InlineMath math="\sigma(\#_k \mathbb{C}P^2) = k" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
