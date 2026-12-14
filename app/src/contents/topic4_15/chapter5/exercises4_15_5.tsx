import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_15_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>位数3の巡回群の3つの既約指標について、フロベニウス＝シューア指数を計算せよ。</p>
                    <ExerciseSolution>
                        <p>自明指標の指数は <InlineMath math="1" /> である。<InlineMath math="\chi(r) = \omega" /> の指標では、<InlineMath math="g^2" /> の値を順に足すと <InlineMath math="1 + \omega^2 + \omega = 0" /> だから指数は <InlineMath math="0" /> である。もう1つも同様に <InlineMath math="0" /> である。これらは複素型である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="A = \mathbb{Z}/4\mathbb{Z}" /> 上の関数 <InlineMath math="f" /> を <InlineMath math="f(0) = 1" />、<InlineMath math="f(2) = -1" />、他で <InlineMath math="0" /> と定める。フーリエ変換を求め、プランシュレルの公式を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\hat{f}(\chi_j) = 1 - (-1)^j" /> だから、<InlineMath math="j = 0,1,2,3" /> の順に <InlineMath math="0, 2, 0, 2" /> である。左辺は <InlineMath math="1 + 1 = 2" />、右辺は <InlineMath math="(4 + 4)/4 = 2" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>4次対称群の、標数2と標数3における単純加群の個数を求めよ。（Theorem 5.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2" /> 正則な共役類は、単位元と3次巡回置換の2つだから、標数2では2個である。<InlineMath math="3" /> 正則な共役類は、単位元、互換、<InlineMath math="(1\,2)(3\,4)" /> の型、4次巡回置換の4つだから、標数3では4個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="\mathbb{F}_7" /> 上の変換 <InlineMath math="t \mapsto at + b" />（<InlineMath math="a \in \{1,2,4\}" />）の群が、<InlineMath math="0" /> の固定部分群 <InlineMath math="H" /> を補群とするフロベニウス群であることを示し、核を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x \notin H" /> とすると <InlineMath math="b = x(0) \neq 0" /> で、<InlineMath math="x H x^{-1}" /> は <InlineMath math="b" /> の固定部分群である。<InlineMath math="0" /> と <InlineMath math="b" /> の両方を固定する <InlineMath math="t \mapsto at" /> は <InlineMath math="ab = b" /> より <InlineMath math="a = 1" /> で、恒等変換である。よってフロベニウス群であり、核は平行移動の群（位数7）である。<InlineMath math="[G:H] = 7" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p>位数 <InlineMath math="72" /> の群、位数 <InlineMath math="200" /> の群、位数 <InlineMath math="60" /> の群について、バーンサイドの定理から可解性が分かるかを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="72 = 2^3 \cdot 3^2" /> と <InlineMath math="200 = 2^3 \cdot 5^2" /> は素因数が2種類だから、定理により可解である。<InlineMath math="60 = 2^2 \cdot 3 \cdot 5" /> は3種類なので定理は適用できず、実際 <InlineMath math="A_5" /> は可解でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> 上で <InlineMath math="P(1) = P(2) = 1/2" /> のランダムウォークを考える。<InlineMath math="k" /> 回後の分布と一様分布の全変動距離を求め、上界の補題と比べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\hat{P}(\chi_1) = \hat{P}(\chi_2) = -1/2" /> である。反転公式により</p>
                        <BlockMath math="P^{*k}(0) = \frac{1}{3} + \frac{2}{3} \left( -\frac{1}{2} \right)^{k}" />
                        <p className="mt-2">であり、他の2点の値は等しい。全変動距離は <InlineMath math="\frac{2}{3} \cdot 2^{-k}" /> である。上界の補題は距離の2乗が <InlineMath math="\frac{1}{2} \cdot 4^{-k}" /> 以下だと述べ、実際 <InlineMath math="\frac{4}{9} \cdot 4^{-k}" /> はそれより小さい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="k[S_3]" /> の組成因子を、標数3と標数2の場合にそれぞれブラウアー指標で求めよ。</p>
                    <ExerciseSolution>
                        <p>正則加群のブラウアー指標は、単位元で <InlineMath math="6" />、他の正則類で <InlineMath math="0" /> である。標数3では自明 <InlineMath math="(1,1)" /> と符号 <InlineMath math="(1,-1)" /> の結合で <InlineMath math="(6,0) = 3(1,1) + 3(1,-1)" /> だから、各3個である。標数2では自明 <InlineMath math="(1,1)" /> と2次 <InlineMath math="(2,-1)" /> の結合で <InlineMath math="(6,0) = 2(1,1) + 2(2,-1)" /> だから、各2個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>フロベニウス群 <InlineMath math="G" /> の補群を <InlineMath math="H" />、核を <InlineMath math="N" /> とする。<InlineMath math="|H|" /> は <InlineMath math="|N| - 1" /> を割り切ることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N" /> は正規だから（Theorem 5.2-1）、<InlineMath math="H" /> は <InlineMath math="N \setminus \{e\}" /> に共役で作用する。<InlineMath math="h \in H" /> が <InlineMath math="n \in N \setminus \{e\}" /> を固定するとする。このとき <InlineMath math="h n h^{-1} = n" /> より <InlineMath math="n h n^{-1} = h" /> だから、<InlineMath math="h \in H \cap n H n^{-1}" /> である。<InlineMath math="N \cap H = \{e\}" /> より <InlineMath math="n \notin H" /> なので、<InlineMath math="h = e" /> である。よって作用は自由で、すべての軌道の元の個数は <InlineMath math="|H|" /> である。したがって <InlineMath math="|H|" /> は <InlineMath math="|N| - 1" /> を割り切る。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="G" /> の位数が奇数ならば、実数値をとる既約指標は自明指標だけであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>位数が奇数だから、<InlineMath math="g" /> に <InlineMath math="g^2" /> を対応させる写像は全単射である。よって</p>
                        <BlockMath math="\nu(\chi) = \frac{1}{|G|} \sum_{g \in G} \chi(g) = \langle \chi, 1 \rangle" />
                        <p className="mt-2">である。非自明な既約指標では <InlineMath math="\nu(\chi) = 0" /> となる。一方、指標が実数値ならば <InlineMath math="\nu(\chi) = \pm 1" /> である（Theorem 5.3-2）。よって非自明な既約指標は実数値でない。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="p" /> を素数、<InlineMath math="G" /> を <InlineMath math="p" /> 群、<InlineMath math="k" /> を <InlineMath math="\mathbb{F}_p" /> の代数閉包とする。<InlineMath math="\displaystyle \sum_g c_g g" /> のうち <InlineMath math="\displaystyle \sum_g c_g = 0" /> となるものの全体 <InlineMath math="I" /> は、冪零なイデアルであることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>写像 <InlineMath math="\varepsilon : k[G] \to k" />、<InlineMath math="\displaystyle \sum c_g g \mapsto \sum c_g" /> は環準同型で、<InlineMath math="I" /> はその核だからイデアルである。<InlineMath math="k[G]" /> の単純加群は自明な加群だけで（Proposition 5.5-2）、その上で元 <InlineMath math="a" /> は <InlineMath math="\varepsilon(a)" /> 倍として作用する。よって全単純加群を <InlineMath math="0" /> にする元の全体 <InlineMath math="J" /> は <InlineMath math="I" /> に等しい。<InlineMath math="J" /> は冪零だから（Lemma 5.5-1）、<InlineMath math="I" /> は冪零である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
