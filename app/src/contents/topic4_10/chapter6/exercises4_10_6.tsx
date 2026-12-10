import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_10_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>閉多様体 <InlineMath math="M_0, M_1" /> が同境であることの定義と、零同境であることの定義を述べよ。（Definition 6.1-1）</p>
                    <ExerciseSolution>
                        <p>閉じた <InlineMath math="n" /> 次元多様体 <InlineMath math="M_0, M_1" /> が<b>同境</b>であるとは、コンパクトな <InlineMath math="(n+1)" /> 次元多様体 <InlineMath math="W" /> で、<InlineMath math="\partial W = M_0 \sqcup M_1" /> となるものが存在することである（Definition 6.1-1）。</p>
                        <p><InlineMath math="M" /> が<b>零同境</b>であるとは、<InlineMath math="M" /> が空集合と同境であること、すなわち、<InlineMath math="M = \partial W" /> となるコンパクトな <InlineMath math="W" /> が存在することである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>ポントリャーギン＝サームの定理の主張を述べよ。（Theorem 6.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k" /> が十分大きいとき、<InlineMath math="\mathbb{R}^{n+k}" /> の中の、枠つき <InlineMath math="n" /> 次元部分多様体の、枠つき同境類の集合は、ホモトピー群 <InlineMath math="\pi_{n+k}(S^k)" /> と、全単射に対応する。対応は、崩壊写像 <InlineMath math="S^{n+k} \to S^k" /> で与えられ、逆は、正則値の逆像に、引き戻された枠を与えることで与えられる（Theorem 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>h同境の定義と、スメールのh同境定理の主張を述べよ。（Definition 6.5-1, Theorem 6.5-1）</p>
                    <ExerciseSolution>
                        <p>コンパクトな多様体 <InlineMath math="W" /> が、<InlineMath math="\partial W = M_0 \sqcup M_1" /> を満たし、2つの包含写像 <InlineMath math="M_i \hookrightarrow W" /> が、どちらもホモトピー同値であるとき、<InlineMath math="W" /> を、<InlineMath math="M_0" /> と <InlineMath math="M_1" /> の間の<b>h同境</b>という（Definition 6.5-1）。</p>
                        <p>h同境定理：<InlineMath math="W" /> が単連結で、<InlineMath math="M_0, M_1" /> も単連結であり、<InlineMath math="\dim W \ge 6" /> ならば、<InlineMath math="W" /> は <InlineMath math="M_0 \times [0, 1]" /> に微分同相である（Theorem 6.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="S^2" /> の、2つの互いに交わらない閉円板を取り除き、残った曲面の2つの境界円周に、円筒 <InlineMath math="S^1 \times [0, 1]" /> を貼り合わせる手術を考える。得られる曲面を求め、オイラー標数の変化を確かめよ。（Definition 6.1-2）</p>
                    <ExerciseSolution>
                        <p>これは、<InlineMath math="p = 0" />、<InlineMath math="q = 1" /> の手術（<InlineMath math="S^0 \times D^2" /> を取り除き、<InlineMath math="D^1 \times S^1" /> を貼る）である。<InlineMath math="S^2" /> から2つの円板を取り除くと、円筒 <InlineMath math="S^1 \times [0, 1]" /> と同相な曲面になり、これに円筒を、両端で貼り合わせると、トーラス <InlineMath math="T^2" /> を得る。</p>
                        <p>オイラー標数は、<InlineMath math="\chi(S^2) = 2" /> から、<InlineMath math="\chi(T^2) = 0" /> に変わる。取り除いた円板2個で、<InlineMath math="2 - 2 = 0" /> となり、貼った円筒の標数は <InlineMath math="0" /> なので、合う。手術の跡 <InlineMath math="W" />（<InlineMath math="S^2 \times [0, 1]" /> に1-ハンドルを付けたもの）が、<InlineMath math="S^2" /> と <InlineMath math="T^2" /> の同境を与える（Proposition 6.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>実射影平面 <InlineMath math="\mathbb{R}P^2" /> は、零同境でないこと（境界としてコンパクトな3次元多様体で張れないこと）を示せ。（Proposition 6.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathbb{R}P^2" /> が、コンパクトな3次元多様体 <InlineMath math="W" /> の境界であれば、<InlineMath math="\chi(\mathbb{R}P^2)" /> は偶数でなければならない（Proposition 6.1-3）。</p>
                        <p>一方、<InlineMath math="\chi(\mathbb{R}P^2) = 1" /> は奇数である。したがって、<InlineMath math="\mathbb{R}P^2" /> は零同境でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\mathbb{R}^k" /> の中の、枠つきの <InlineMath math="0" /> 次元部分多様体 <InlineMath math="P" /> が、<InlineMath math="m" /> 個の点からなり、各点の枠は、<InlineMath math="\mathbb{R}^k" /> の標準的な向きと一致する、とする。<InlineMath math="P" /> の崩壊写像 <InlineMath math="S^k \to S^k" /> の写像度を求めよ。（Definition 6.3-3）</p>
                    <ExerciseSolution>
                        <p>崩壊写像は、<InlineMath math="P" /> の各点 <InlineMath math="p_j" /> の管状近傍 <InlineMath math="U_j" /> を、枠によって <InlineMath math="\mathbb{R}^k" /> と同一視して <InlineMath math="S^k" /> に写し、近傍の外を、無限遠点に写す写像である（Definition 6.3-3）。</p>
                        <p>点 <InlineMath math="y" /> を、<InlineMath math="U_j" /> の像の、内部の点にとると、<InlineMath math="y" /> は正則値で、逆像は、各 <InlineMath math="U_j" /> に1点ずつの <InlineMath math="m" /> 点である。各点で、崩壊写像は、枠が向きを保つので、符号は <InlineMath math="+1" /> である。したがって、写像度は <InlineMath math="m" /> である（Definition 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>0次元のコボルディズム群 <InlineMath math="\mathfrak{N}_0" /> は <InlineMath math="\mathbb{Z}/2" /> であることを示せ。（Proposition 6.2-1）</p>
                    <ExerciseSolution>
                        <p>閉じた0次元多様体は、有限個の点である。点の個数の偶奇を対応させる写像 <InlineMath math="\mathfrak{N}_0 \to \mathbb{Z}/2" /> を考える。</p>
                        <p>同境 <InlineMath math="W" /> は、コンパクトな1次元多様体で、有限個の円周と閉区間の非交和である（Theorem 4.1-1）。境界は、各区間の2端点なので、<InlineMath math="\partial W" /> の点の個数は偶数である。したがって、同境な0次元多様体の点の個数の偶奇は等しく、写像は、well-definedである。</p>
                        <p>全射性は、1点が <InlineMath math="1 \in \mathbb{Z}/2" /> に写ることから、単射性は、同じ偶奇の2つの点集合が、点の対を線分で結んで、同境になることから従う。したがって、<InlineMath math="\mathfrak{N}_0 \cong \mathbb{Z}/2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p>コボルディズム群 <InlineMath math="\mathfrak{N}_n" /> において、すべての元 <InlineMath math="[M]" /> は、<InlineMath math="2[M] = 0" /> を満たすことを証明せよ。（Theorem 6.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathfrak{N}_n" /> の和は、非交和で定まる（Definition 6.2-1）。<InlineMath math="2[M] = [M \sqcup M]" /> である。</p>
                        <p><InlineMath math="W = M \times [0, 1]" /> は、コンパクトな <InlineMath math="(n+1)" /> 次元多様体で、<InlineMath math="\partial W = M \times \{0\} \sqcup M \times \{1\} \cong M \sqcup M" /> である。したがって、<InlineMath math="M \sqcup M" /> は零同境で、<InlineMath math="[M \sqcup M] = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>閉多様体 <InlineMath math="M" /> が、コンパクト多様体 <InlineMath math="W" /> の境界ならば、<InlineMath math="\chi(M)" /> は偶数であることを証明せよ。（Proposition 6.1-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\dim W = n + 1" /> とする。<InlineMath math="n" /> が奇数ならば、閉じた奇数次元多様体 <InlineMath math="M" /> に対し <InlineMath math="\chi(M) = 0" /> なので、成り立つ（ポアンカレ双対性により、ベッチ数が <InlineMath math="b_k = b_{n-k}" /> を満たし、交代和が打ち消し合う）。</p>
                        <p><InlineMath math="n" /> が偶数のとき、<InlineMath math="n + 1" /> は奇数である。<InlineMath math="W" /> の2つのコピーを、境界 <InlineMath math="M" /> に沿って貼り合わせた、倍 <InlineMath math="DW = W \cup_M W" /> は、閉じた <InlineMath math="(n+1)" /> 次元多様体である。マイヤー・ビートリス完全系列から、オイラー標数は、次を満たす。</p>
                        <BlockMath math="\chi(DW) = 2\chi(W) - \chi(M)" />
                        <p><InlineMath math="\dim DW = n + 1" /> は奇数なので、<InlineMath math="\chi(DW) = 0" /> である。したがって、<InlineMath math="\chi(M) = 2\chi(W)" /> で、偶数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="W" /> を、<InlineMath math="M_0" /> と <InlineMath math="M_1" /> の間のh同境とするとき、すべての <InlineMath math="k" /> で、相対ホモロジー <InlineMath math="H_k(W, M_0) = 0" /> であることを証明せよ。（Proposition 6.5-1）</p>
                    <ExerciseSolution>
                        <p>対 <InlineMath math="(W, M_0)" /> のホモロジー完全系列は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} H_k(M_0) &\xrightarrow{i_*} H_k(W) \to H_k(W, M_0) \\ &\to H_{k-1}(M_0) \xrightarrow{i_*} H_{k-1}(W) \end{aligned}" />
                        <p>h同境の定義（Definition 6.5-1）により、包含写像 <InlineMath math="i : M_0 \hookrightarrow W" /> は、ホモトピー同値なので、すべての <InlineMath math="k" /> で、<InlineMath math="i_*" /> は同型である。</p>
                        <p><InlineMath math="H_k(W)" /> での完全性から、<InlineMath math="H_k(W) \to H_k(W, M_0)" /> の核は、<InlineMath math="i_*" /> の像で、これは <InlineMath math="i_*" /> の全射性から、<InlineMath math="H_k(W)" /> 全体である。したがって、この写像は零写像で、像は <InlineMath math="0" /> である。</p>
                        <p>一方、<InlineMath math="H_{k-1}(M_0)" /> での完全性から、<InlineMath math="H_k(W, M_0) \to H_{k-1}(M_0)" /> の像は、<InlineMath math="\ker i_*" /> で、これは <InlineMath math="i_*" /> の単射性から、<InlineMath math="0" /> である。したがって、この写像も零写像で、核は <InlineMath math="H_k(W, M_0)" /> 全体である。</p>
                        <p><InlineMath math="H_k(W, M_0)" /> での完全性から、核（全体）は像（<InlineMath math="0" />）に等しいので、<InlineMath math="H_k(W, M_0) = 0" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
