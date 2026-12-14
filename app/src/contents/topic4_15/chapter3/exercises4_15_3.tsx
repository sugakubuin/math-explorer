import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_15_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>3次対称群の部分群 <InlineMath math="C_3 = \langle r \rangle" /> の指標 <InlineMath math="\psi(r) = \omega" />（<InlineMath math="\omega" /> は1の原始3乗根）の誘導指標を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="C_3" /> は正規部分群で、<InlineMath math="x" /> が互換なら <InlineMath math="x^{-1} r x = r^2" /> である。誘導指標の値は、単位元で <InlineMath math="2" />、互換で <InlineMath math="0" />、3次巡回置換で <InlineMath math="\omega + \omega^2 = -1" /> である。これは2次の既約指標である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="H = \langle (1\,2) \rangle" /> の自明指標を3次対称群に誘導し、既約分解せよ。</p>
                    <ExerciseSolution>
                        <p>誘導指標は <InlineMath math="G/H" /> への置換表現の指標で、単位元、互換、3次巡回置換の順に <InlineMath math="(3, 1, 0)" /> である。これは自明指標 <InlineMath math="(1,1,1)" /> と2次の指標 <InlineMath math="(2,0,-1)" /> の和である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>3次対称群で <InlineMath math="H = \langle (1\,2) \rangle" />、<InlineMath math="K = A_3" /> のとき、二重剰余類 <InlineMath math="K \backslash G / H" /> の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>単位元を含む二重剰余類の元の個数は</p>
                        <BlockMath math="\frac{|K| \, |H|}{|K \cap H|} = \frac{3 \cdot 2}{1} = 6" />
                        <p className="mt-2">であり、群全体である。よって1個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="S_3" /> の符号指標を <InlineMath math="S_4" /> に誘導した指標を、相互律を使って <InlineMath math="S_4" /> の既約指標に分解せよ。（Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S_4" /> の各既約指標を <InlineMath math="S_3" /> に制限して、符号指標との内積をとる。内積が <InlineMath math="1" /> になるのは、<InlineMath math="S_4" /> の符号指標と、置換表現から得られる3次の指標と符号の積の2つで、他は <InlineMath math="0" /> である。よって誘導指標はこの2つの和で、次数は <InlineMath math="1 + 3 = 4" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="S_3" /> で <InlineMath math="A_3" /> の1次の指標 <InlineMath math="\psi" /> を誘導した表現が既約となる条件を、共役な指標を使って調べよ。</p>
                    <ExerciseSolution>
                        <p>指数2の正規部分群なので、誘導が既約であることは、互換による共役 <InlineMath math="\psi^{x}(r) = \psi(r^2)" /> が <InlineMath math="\psi" /> と異なることと同値である（Corollary 3.4-1）。非自明な <InlineMath math="\psi" /> では <InlineMath math="\psi(r^2) \neq \psi(r)" /> だから既約である。自明な <InlineMath math="\psi" /> では既約でなく、自明指標と符号指標の和になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>位数 <InlineMath math="2n" /> の二面体群で、回転 <InlineMath math="r" /> の部分群の指標 <InlineMath math="\chi_j(r) = \zeta^j" />（<InlineMath math="\zeta = e^{2\pi i / n}" />）の誘導指標を求め、既約となる <InlineMath math="j" /> を述べよ。</p>
                    <ExerciseSolution>
                        <p>回転では</p>
                        <BlockMath math="(\mathrm{Ind}\, \chi_j)(r^k) = 2 \cos \frac{2\pi jk}{n}" />
                        <p className="mt-2">であり、鏡映では <InlineMath math="0" /> である。鏡映による共役は <InlineMath math="\chi_j" /> を <InlineMath math="\chi_{-j}" /> に移すので、既約となるのは <InlineMath math="\chi_j \neq \chi_{-j}" />、すなわち <InlineMath math="2j" /> が <InlineMath math="n" /> の倍数でないときである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>3次対称群の自明指標を、巡回部分群の自明指標の誘導指標の有理数係数の一次結合で表せ。</p>
                    <ExerciseSolution>
                        <p>単位元、互換、3次巡回置換の順に、位数1、2、3の巡回部分群からの誘導指標は <InlineMath math="(6,0,0)" />、<InlineMath math="(3,1,0)" />、<InlineMath math="(2,0,2)" /> である。これらを <InlineMath math="I_1, I_2, I_3" /> とすると</p>
                        <BlockMath math="1_G = I_2 + \frac{1}{2} I_3 - \frac{1}{2} I_1" />
                        <p className="mt-2">である。実際、値を代入すると <InlineMath math="(1,1,1)" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="H" /> を有限群 <InlineMath math="G" /> の部分群、<InlineMath math="V" /> を <InlineMath math="G" /> の既約表現とする。<InlineMath math="H" /> のある既約表現 <InlineMath math="W" /> について、<InlineMath math="V" /> が <InlineMath math="\mathrm{Ind}\, W" /> に含まれることを証明し、<InlineMath math="\dim V \leq [G:H] \dim W" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="V" /> の <InlineMath math="H" /> への制限は <InlineMath math="0" /> でないので、ある既約表現 <InlineMath math="W" /> を含み、<InlineMath math="\mathrm{Hom}_H(W, \mathrm{Res}\, V) \neq 0" /> である。相互律により <InlineMath math="\mathrm{Hom}_G(\mathrm{Ind}\, W, V) \neq 0" /> である（Theorem 3.2-1）。<InlineMath math="V" /> は既約だから、<InlineMath math="0" /> でない準同型は全射で、完全可約性により <InlineMath math="V" /> は <InlineMath math="\mathrm{Ind}\, W" /> の直和因子となる。次元を比べて <InlineMath math="\dim V \leq [G:H] \dim W" /> を得る。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" />（2元以上）に2重可移に作用するとする。置換表現の指標 <InlineMath math="\pi" /> は、自明指標と1つの既約指標の和であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\pi(g)" /> は不動点の個数で実数である。<InlineMath math="X \times X" /> の置換指標は <InlineMath math="\pi^2" /> であり、不変元の次元は軌道の個数だから（Lemma 2.2-1）</p>
                        <BlockMath math="\langle \pi, \pi \rangle = \frac{1}{|G|} \sum_{g \in G} \pi(g)^2 = 2" />
                        <p className="mt-2">である。2重可移性から、軌道は対角線とその補集合の2つである。また <InlineMath math="X" /> は1つの軌道だから <InlineMath math="\langle \pi, 1 \rangle = 1" /> である。よって <InlineMath math="\chi = \pi - 1" /> は <InlineMath math="\langle \chi, \chi \rangle = 2 - 2 + 1 = 1" /> を満たす。<InlineMath math="\chi(e) = |X| - 1 > 0" /> と、<InlineMath math="\pi - 1" /> が表現の指標であることから、<InlineMath math="\chi" /> は既約指標である。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="H, K" /> を有限群 <InlineMath math="G" /> の部分群とする。次の等式を証明せよ。</p>
                    <BlockMath math="\langle \mathrm{Ind}_H^G 1, \mathrm{Ind}_K^G 1 \rangle = |K \backslash G / H|" />
                    <ExerciseSolution>
                        <p>相互律により左辺は <InlineMath math="\langle \mathrm{Res}_K \mathrm{Ind}_H^G 1, 1_K \rangle" /> である。マッキーの分解定理（Theorem 3.4-1）により、<InlineMath math="x" /> が二重剰余類の代表を動くとき</p>
                        <BlockMath math="\mathrm{Res}_K \mathrm{Ind}_H^G 1 \cong \bigoplus_{x} \mathrm{Ind}_{K_x}^{K} 1" />
                        <p className="mt-2">である。ただし <InlineMath math="K_x = K \cap x H x^{-1}" /> とする。再び相互律により</p>
                        <BlockMath math="\langle \mathrm{Ind}_{K_x}^{K} 1, 1_K \rangle = \langle 1, 1 \rangle = 1" />
                        <p className="mt-2">だから、和は二重剰余類の個数になる。<InlineMath math="\square" /></p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
