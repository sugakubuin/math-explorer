import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_6_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p><InlineMath math="\mathbb{F}_7" /> 上で、評価点 <InlineMath math="1, 3, 2, 6, 4, 5" />、<InlineMath math="k = 2" /> のリード＝ソロモン符号の、多項式 <InlineMath math="f(x) = 2 + 3x" /> に対応する符号語を求めよ。</p>
                    <ExerciseSolution>
                        <p>各評価点での値は、次のとおりである（<InlineMath math="\bmod 7" />）。</p>
                        <BlockMath math="\begin{aligned} f(1) = 5,\ f(3) = 11 = 4,\ f(2) = 8 = 1, \\ f(6) = 20 = 6,\ f(4) = 14 = 0,\ f(5) = 17 = 3 \end{aligned}" />
                        <p>したがって、符号語は <InlineMath math="(5, 4, 1, 6, 0, 3)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p><InlineMath math="\mathbb{F}_{11}" /> 上で、評価点が 10 個、<InlineMath math="k = 4" /> のリード＝ソロモン符号のパラメータ <InlineMath math="[n, k, d]_{11}" /> を求めよ。また、シングルトン限界に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>評価点は 10 個で、<InlineMath math="n = 10 \le 11" /> である。符号の最小距離は <InlineMath math="n - k + 1 = 7" /> で、パラメータは <InlineMath math="[10, 4, 7]_{11}" /> である。シングルトン限界は <InlineMath math="d \le n - k + 1 = 7" /> で、これに等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p><InlineMath math="[n, k, d]_q" /> の MDS 符号で、重み <InlineMath math="d" /> の符号語の個数は <InlineMath math="(q - 1)\binom{n}{d}" /> である。<InlineMath math="[6, 3, 4]_7" /> のリード＝ソロモン符号について、重み 4 の符号語の個数を求めよ。（Proposition 6.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="q = 7,\ n = 6,\ d = 4" /> なので、<InlineMath math="(7 - 1)\binom{6}{4} = 6 \cdot 15 = 90" /> 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>評価点 <InlineMath math="1, 2, 3, 4" /> の <InlineMath math="\mathbb{F}_5" /> 上の <InlineMath math="k = 2" /> のリード＝ソロモン符号で、受信語のうち座標 1 と座標 3 の値が、それぞれ <InlineMath math="3" /> と <InlineMath math="2" /> と分かっている（他は消失）。ラグランジュの補間で符号語を復元せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f(x) = b_0 + b_1 x" /> として、<InlineMath math="f(1) = 3" />、<InlineMath math="f(3) = 2" /> である。差をとると <InlineMath math="2 b_1 = 2 - 3 = -1 = 4" /> で、<InlineMath math="b_1 = 4 \cdot 2^{-1} = 4 \cdot 3 = 12 = 2" /> である。<InlineMath math="b_0 = 3 - 2 = 1" /> で、<InlineMath math="f = 1 + 2x" /> である。</p>
                        <p>符号語は <InlineMath math="(f(1), f(2), f(3), f(4)) = (3, 5, 7, 9) = (3, 0, 2, 4)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\mathbb{F}_{16}" /> 上の <InlineMath math="[15, 9, 7]_{16}" /> のリード＝ソロモン符号について、誤りが 1 個あるとき、同時に訂正できる消失の最大個数を求めよ。また、消失がないとき、訂正できる誤りの最大個数を求めよ。ただし、消失 <InlineMath math="s" /> 個と誤り <InlineMath math="e" /> 個が同時に訂正できる条件は <InlineMath math="s + 2e \le n - k" /> である。（Theorem 6.2-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n - k = 6" /> である。<InlineMath math="e = 1" /> のとき <InlineMath math="s \le 6 - 2 = 4" /> で、消失は最大 4 個である。<InlineMath math="s = 0" /> のとき <InlineMath math="2e \le 6" /> で、誤りは最大 3 個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="\mathbb{F}_5" /> の原始元 <InlineMath math="\alpha = 2" /> をとり、長さ 4、<InlineMath math="k = 2" /> のリード＝ソロモン符号を、生成多項式 <InlineMath math="g(x) = (x - \alpha)(x - \alpha^2)" /> の巡回符号として考える。<InlineMath math="g" /> を求め、<InlineMath math="g" /> 自身の重みが最小距離に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\alpha = 2,\ \alpha^2 = 4" /> で、<InlineMath math="g(x) = (x - 2)(x - 4) = x^2 - 6x + 8 = x^2 + 4x + 3" /> である。確認すると、<InlineMath math="g(2) = 4 + 8 + 3 = 15 = 0" />、<InlineMath math="g(4) = 16 + 16 + 3 = 35 = 0" /> である。</p>
                        <p>符号語としての <InlineMath math="g" /> は、係数の列 <InlineMath math="(3, 4, 1, 0)" /> で、重みは 3 である。この符号の最小距離は <InlineMath math="n - k + 1 = 3" /> なので、<InlineMath math="g" /> の重みは最小距離に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="\mathbb{F}_{16}" /> 上の <InlineMath math="[15, 9, 7]_{16}" /> のリード＝ソロモン符号の各記号を 4 ビットに展開して、2 元の <InlineMath math="[60, 36]" /> 線形符号を作る。この符号は、記号 3 個までの誤りを訂正できる。連続する 9 ビットのバーストが、必ず訂正できることを示せ。10 ビットのバーストでは、何個の記号にまたがる可能性があるか。</p>
                    <ExerciseSolution>
                        <p>長さ <InlineMath math="b" /> のバーストの始まりが、ある記号の最後のビットにあるとき、またがる記号の個数は最大になる。残りの <InlineMath math="b - 1" /> ビットは、次の記号以降にあり、<InlineMath math="\lceil (b - 1)/4 \rceil" /> 個の記号にまたがる。合計は <InlineMath math="1 + \lceil (b-1)/4 \rceil" /> 個である。</p>
                        <p><InlineMath math="b = 9" /> では <InlineMath math="1 + 2 = 3" /> 個で、訂正できる 3 個以下である。したがって、必ず訂正できる。<InlineMath math="b = 10" /> では <InlineMath math="1 + \lceil 9/4 \rceil = 4" /> 個にまたがる可能性があり、4 個の記号の誤りは、一般には訂正できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>体 <InlineMath math="\mathbb{F}_q" /> の相異なる元 <InlineMath math="a_1, \ldots, a_n" /> と、<InlineMath math="k \le n - 1" /> について、リード＝ソロモン符号 <InlineMath math="\mathrm{RS}_q(n, k)" /> のすべての符号語 <InlineMath math="(c_1, \ldots, c_n)" /> が、次を満たすことを証明せよ。</p>
                    <BlockMath math="\sum_{j=1}^{n} \frac{c_j}{\prod_{l \ne j} (a_j - a_l)} = 0" />
                    <ExerciseSolution>
                        <p>符号語は <InlineMath math="c_j = f(a_j)" />（<InlineMath math="\deg f \le k - 1 \le n - 2" />）と書ける。<InlineMath math="n" /> 点でのラグランジュの補間により、次の等式が成り立つ。</p>
                        <BlockMath math="f(x) = \sum_{j=1}^{n} f(a_j) \prod_{l \ne j} \frac{x - a_l}{a_j - a_l}" />
                        <p>両辺の <InlineMath math="x^{n-1}" /> の係数を比べる。左辺は、<InlineMath math="\deg f \le n - 2" /> なので 0 である。右辺の係数は、<InlineMath math="\displaystyle \sum_j f(a_j) / \prod_{l \ne j}(a_j - a_l)" /> である。したがって、この和は 0 である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="\mathrm{RS}_q(n, k)" /> の、任意の相異なる <InlineMath math="k" /> 個の座標 <InlineMath math="i_1, \ldots, i_k" /> と、任意の値 <InlineMath math="b_1, \ldots, b_k \in \mathbb{F}_q" /> に対し、<InlineMath math="c_{i_1} = b_1, \ldots, c_{i_k} = b_k" /> を満たす符号語が、ちょうど 1 つ存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>符号語は、次数 <InlineMath math="k" /> 未満の多項式 <InlineMath math="f" /> と 1 対 1 に対応する。条件は、<InlineMath math="f(a_{i_j}) = b_j" />（<InlineMath math="j = 1, \ldots, k" />）である。</p>
                        <p>存在は、<InlineMath math="k" /> 個の相異なる点に対するラグランジュの補間による。一意性は、2 つの解の差が、次数 <InlineMath math="k" /> 未満で <InlineMath math="k" /> 個の根をもち、0 になることによる。したがって、そのような <InlineMath math="f" /> は、ただ 1 つで、符号語もただ 1 つである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="[n, k, d]_{2^m}" /> の線形符号の各記号を、<InlineMath math="\mathbb{F}_{2^m}" /> の <InlineMath math="\mathbb{F}_2" /> 上の基底により <InlineMath math="m" /> ビットに展開して作る 2 元符号の最小距離は、<InlineMath math="d" /> 以上であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>展開は、<InlineMath math="\mathbb{F}_{2^m}" /> の元と <InlineMath math="\mathbb{F}_2^{\,m}" /> のベクトルの間の、全単射な線形写像である。特に、0 でない記号は、0 でないベクトルに展開され、そのビットの重みは 1 以上である。</p>
                        <p>展開後の 2 元符号の 0 でない符号語は、元の符号の 0 でない符号語 <InlineMath math="c" /> の展開である。<InlineMath math="c" /> の 0 でない記号は、少なくとも <InlineMath math="d" /> 個あり、それぞれが展開後に、重み 1 以上のブロックになる。したがって、展開後の重みは <InlineMath math="d" /> 以上で、2 元符号は線形なので、最小距離は <InlineMath math="d" /> 以上である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
