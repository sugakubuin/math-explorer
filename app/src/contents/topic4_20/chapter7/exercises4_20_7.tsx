import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_20_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p><InlineMath math="n = 9" />、<InlineMath math="\bar{x} = 52" />、<InlineMath math="s = 3" /> のとき、<InlineMath math="H_0 : \mu = 50" /> を両側水準 <InlineMath math="0.05" /> で検定せよ。<InlineMath math="t_8" /> の上側2.5パーセント点は <InlineMath math="2.306" /> とする。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="t = 3 \cdot 2/3 = 2.0" /> である。<InlineMath math="2.0 < 2.306" /> なので棄却しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={2}>
                    <p>理論比が <InlineMath math="1 : 2 : 1" /> の3区分で、度数が <InlineMath math="30, 50, 20" /> であった。適合度のカイ二乗統計量を求め、上側5パーセント点 <InlineMath math="5.99" /> と比べよ。</p>
                    <ExerciseSolution>
                        <p>期待度数は <InlineMath math="25, 50, 25" /> で、<InlineMath math="X^2 = 25/25 + 0 + 25/25 = 2.0" /> である。<InlineMath math="5.99" /> より小さいので棄却しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={3}>
                    <p><InlineMath math="10" /> 個の観測のうち <InlineMath math="8" /> 個が正であった。中央値が <InlineMath math="0" /> という仮説の符号検定の両側 p 値を求めよ。</p>
                    <ExerciseSolution>
                        <p>正の個数は二項分布 <InlineMath math="(10, 1/2)" /> に従う。<InlineMath math="8" /> 以上の確率は <InlineMath math="(45 + 10 + 1)/1024" /> だから、両側 p 値は <InlineMath math="112/1024 \approx 0.109" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p>対応のある5組の差が <InlineMath math="2, 0, 3, 1, 4" /> であった。差の平均が <InlineMath math="0" /> という仮説を水準 <InlineMath math="0.05" /> で両側t検定せよ。<InlineMath math="t_4" /> の上側2.5パーセント点は <InlineMath math="2.776" /> とする。</p>
                    <ExerciseSolution>
                        <p>差の平均は <InlineMath math="2" />、不偏分散は <InlineMath math="2.5" /> で、<InlineMath math="t = \sqrt{5} \cdot 2/\sqrt{2.5} \approx 2.83" /> である。<InlineMath math="2.776" /> を超えるので棄却する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={5}>
                    <p><InlineMath math="2 \times 2" /> 分割表の度数を、第1行 <InlineMath math="a, b" />、第2行 <InlineMath math="c, d" /> とする。独立性のカイ二乗統計量が次で表されることを示し、<InlineMath math="a = 30" />、<InlineMath math="b = 20" />、<InlineMath math="c = 15" />、<InlineMath math="d = 35" /> の値を求めよ。</p>
                    <BlockMath math="X^2 = \frac{n (ad - bc)^2}{(a+b)(c+d)(a+c)(b+d)}" />
                    <ExerciseSolution>
                        <p>期待度数との差は、4つの区分すべてで絶対値が <InlineMath math="|ad - bc|/n" /> である。期待度数の逆数の和は、次のとおりである。</p>
                        <BlockMath math="\frac{n^3}{(a+b)(c+d)(a+c)(b+d)}" />
                        <p className="mt-2">2つの積が求める式になる。数値を代入すると、<InlineMath math="100 \cdot 750^2 / (50 \cdot 50 \cdot 45 \cdot 55)" /> で約 <InlineMath math="9.09" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={6}>
                    <p>2群の一元配置分散分析のF値が、分散を共通とする2標本t統計量の2乗に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>群の大きさを <InlineMath math="m, n" /> とする。全体の平均は <InlineMath math="(m \bar{Y}_1 + n \bar{Y}_2)/(m+n)" /> なので、群間平方和は <InlineMath math="mn (\bar{Y}_1 - \bar{Y}_2)^2/(m+n)" /> である。群内平方和を <InlineMath math="m+n-2" /> で割ったものは合併した分散 <InlineMath math="S_p^2" /> である。よって次が成り立つ。</p>
                        <BlockMath math="F = \frac{(\bar{Y}_1 - \bar{Y}_2)^2}{S_p^2 (1/m + 1/n)} = T^2" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={7}>
                    <p>大きさ <InlineMath math="5" /> の標本で観測値がすべて正であった。対称な分布の中心が <InlineMath math="0" /> という仮説に対する、符号付き順位検定の片側 p 値を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W^+" /> は最大値 <InlineMath math="15" /> をとる。これはすべての符号が正の場合だけなので、p 値は <InlineMath math="2^{-5} = 1/32" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="X_1, \dots, X_m" /> と <InlineMath math="Y_1, \dots, Y_n" /> が同じ連続分布に従う独立な観測とする。合わせた順位の中の <InlineMath math="X" /> の順位和を <InlineMath math="W" />、<InlineMath math="U" /> を <InlineMath math="Y_j < X_i" /> となる対の個数とする。<InlineMath math="U = W - m(m+1)/2" /> と <InlineMath math="E U = mn/2" /> を示せ。</p>
                    <ExerciseSolution>
                        <p>連続分布なので、確率 <InlineMath math="1" /> で同じ値はない。<InlineMath math="X_i" /> の合わせた順位は、<InlineMath math="X_i" /> 以下の <InlineMath math="X" /> の個数と、<InlineMath math="X_i" /> より小さい <InlineMath math="Y" /> の個数の和である。<InlineMath math="i" /> について和をとると、前者の和は <InlineMath math="1 + 2 + \dots + m = m(m+1)/2" />、後者の和は <InlineMath math="U" /> だから、<InlineMath math="W = m(m+1)/2 + U" /> である。</p>
                        <p className="mt-2">同じ連続分布の独立な2つの変数は、対称性より <InlineMath math="P(Y_j < X_i) = 1/2" /> を満たす。期待値の線形性より <InlineMath math="E U = mn/2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={9}>
                    <p>区分が2つの場合に、ピアソンのカイ二乗統計量が標準化した割合の2乗に等しいことを示し、<InlineMath math="\chi^2_1" /> に分布収束することを導け。</p>
                    <ExerciseSolution>
                        <p>区分1の度数を <InlineMath math="N" />、確率を <InlineMath math="p" /> とすると、区分2の差は <InlineMath math="-(N - np)" /> である。よって次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} X^2 &= (N - np)^2 \left( \frac{1}{np} + \frac{1}{n (1-p)} \right) \\ &= \frac{(N - np)^2}{n p (1-p)} \end{aligned}" />
                        <p className="mt-2"><InlineMath math="N" /> は独立なベルヌーイ変数の和だから、中心極限定理より <InlineMath math="(N - np)/\sqrt{np(1-p)}" /> は標準正規分布に分布収束する。連続写像定理より、2乗は <InlineMath math="\chi^2_1" /> に分布収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="7" number={10}>
                    <p>一元配置モデル（誤差は平均 <InlineMath math="0" />、分散 <InlineMath math="\sigma^2" /> で無相関）で、<InlineMath math="\displaystyle \bar{\mu} = \sum n_i \mu_i / N" /> とする。次を示せ。</p>
                    <BlockMath math="E S_W = (N-k) \sigma^2" />
                    <BlockMath math="E S_B = (k-1) \sigma^2 + \sum_i n_i (\mu_i - \bar{\mu})^2" />
                    <ExerciseSolution>
                        <p><InlineMath math="P_G, P_1" /> をそれぞれ群の指示ベクトルと定数ベクトルが張る空間への直交射影とする。<InlineMath math="S_W = |(I - P_G) Y|^2" />、<InlineMath math="S_B = |(P_G - P_1) Y|^2" /> である。平均 <InlineMath math="m" />、共分散 <InlineMath math="\sigma^2 I" /> のベクトルと射影 <InlineMath math="Q" /> について、<InlineMath math="E |QY|^2 = |Qm|^2 + \sigma^2 \mathrm{tr}(Q)" /> が成り立つ。</p>
                        <p className="mt-2"><InlineMath math="m" /> は群ごとに定数なので <InlineMath math="(I - P_G) m = 0" />、<InlineMath math="(P_G - P_1) m" /> の成分は <InlineMath math="\mu_i - \bar{\mu}" /> である。トレースは <InlineMath math="N - k" /> と <InlineMath math="k - 1" /> だから、主張を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
