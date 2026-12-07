import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>素数と合成数の定義を述べよ。また、<InlineMath math="1" />、<InlineMath math="91" />、<InlineMath math="97" /> のそれぞれが素数・合成数・そのどちらでもないのいずれであるかを判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2" /> 以上の整数 <InlineMath math="p" /> で、正の約数が <InlineMath math="1" /> と <InlineMath math="p" /> だけであるものを素数という（Definition 3.1-1）。<InlineMath math="2" /> 以上の整数で素数でないものを合成数という（Definition 3.1-2）。</p>
                        <p className="mt-2"><InlineMath math="1" /> は <InlineMath math="2" /> 以上でないので、素数でも合成数でもない。</p>
                        <p className="mt-2"><InlineMath math="91 = 7 \times 13" /> なので、<InlineMath math="91" /> は合成数である。</p>
                        <p className="mt-2"><InlineMath math="97" /> について、<InlineMath math="\sqrt{97} < 10" /> なので、<InlineMath math="10" /> 未満の素数 <InlineMath math="2, 3, 5, 7" /> で割り切れるかを調べればよい（Proposition 3.1-2）。<InlineMath math="97 = 2 \times 48 + 1 = 3 \times 32 + 1 = 5 \times 19 + 2 = 7 \times 13 + 6" /> なので、どれでも割り切れない。よって <InlineMath math="97" /> は素数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>算術の基本定理の主張を述べよ。また、<InlineMath math="360" /> を素因数分解し、<InlineMath math="360" /> の正の約数の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2" /> 以上のすべての整数は素数の積に分解でき、その分解は素数の並べ方を除いてただ一通りである（Theorem 3.2-2）。</p>
                        <p className="mt-2"><InlineMath math="360 = 2 \times 180 = 2^2 \times 90 = 2^3 \times 45 = 2^3 \times 3^2 \times 5" /> である。Proposition 3.2-1 より、正の約数は <InlineMath math="2^{f_1} 3^{f_2} 5^{f_3}" />（<InlineMath math="0 \leq f_1 \leq 3" />、<InlineMath math="0 \leq f_2 \leq 2" />、<InlineMath math="0 \leq f_3 \leq 1" />）の形であり、その個数は</p>
                        <BlockMath math="(3 + 1)(2 + 1)(1 + 1) = 24" />
                        <p className="mt-2">である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>素数計数関数 <InlineMath math="\pi(x)" /> の定義を述べよ。また、エラトステネスの篩を用いて <InlineMath math="\pi(30)" /> を求め、<InlineMath math="30 / \log 30 \approx 8.82" /> と比べよ。</p>
                    <ExerciseSolution>
                        <p>実数 <InlineMath math="x" /> に対し、<InlineMath math="x" /> 以下の素数の個数を <InlineMath math="\pi(x)" /> と書く（Definition 3.5-2）。</p>
                        <p className="mt-2"><InlineMath math="\sqrt{30} < 6" /> なので、篩（Definition 3.5-1）では <InlineMath math="2, 3, 5" /> の倍数（その数自身を除く）を <InlineMath math="2" /> から <InlineMath math="30" /> までの整数から消せばよい（Proposition 3.5-1）。残る数は</p>
                        <BlockMath math="2, 3, 5, 7, 11, 13, 17, 19, 23, 29" />
                        <p className="mt-2">であり、<InlineMath math="\pi(30) = 10" /> である。素数定理（Theorem 3.5-1）の近似値 <InlineMath math="30 / \log 30 \approx 8.82" /> は実際の値よりやや小さい。素数定理は比が <InlineMath math="1" /> に近づくという極限の主張であり、小さな <InlineMath math="x" /> では誤差がある。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="a = 504" />、<InlineMath math="b = 300" /> を素因数分解し、<InlineMath math="\gcd(a, b)" /> と <InlineMath math="\mathrm{lcm}(a, b)" /> を求めよ。また、その積が <InlineMath math="ab" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="504 = 2^3 \times 3^2 \times 7" />、<InlineMath math="300 = 2^2 \times 3 \times 5^2" /> である。Proposition 3.2-2 より、各素数について指数の小さいほうをとると最大公約数、大きいほうをとると最小公倍数になる。<InlineMath math="504 = 2^3 \cdot 3^2 \cdot 5^0 \cdot 7^1" />、<InlineMath math="300 = 2^2 \cdot 3^1 \cdot 5^2 \cdot 7^0" /> と書くと</p>
                        <BlockMath math="\begin{aligned} \gcd(504, 300) &= 2^2 \cdot 3^1 \cdot 5^0 \cdot 7^0 = 12, \\ \mathrm{lcm}(504, 300) &= 2^3 \cdot 3^2 \cdot 5^2 \cdot 7^1 \\ &= 12600 \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="12 \times 12600 = 151200" />、<InlineMath math="504 \times 300 = 151200" /> なので、積は <InlineMath math="ab" /> に等しい（Theorem 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>連続する <InlineMath math="5" /> 個の合成数を、階乗を用いて一組構成せよ。また、<InlineMath math="100" /> 以下でそのような <InlineMath math="5" /> 個の連続する合成数を一組見つけよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 6" /> として、<InlineMath math="6! = 720" /> から作った</p>
                        <BlockMath math="722, \ 723, \ 724, \ 725, \ 726" />
                        <p className="mt-2">を考える。<InlineMath math="2 \leq k \leq 6" /> について <InlineMath math="k \mid 6!" /> かつ <InlineMath math="k \mid k" /> なので <InlineMath math="k \mid 6! + k" /> であり、<InlineMath math="1 < k < 6! + k" /> である。よって、これらはすべて合成数である（Proposition 3.5-2）。</p>
                        <p className="mt-2">小さな例として、<InlineMath math="24 = 2^3 \cdot 3" />、<InlineMath math="25 = 5^2" />、<InlineMath math="26 = 2 \cdot 13" />、<InlineMath math="27 = 3^3" />、<InlineMath math="28 = 2^2 \cdot 7" /> はすべて合成数である。<InlineMath math="23" /> と <InlineMath math="29" /> は素数なので、これは素数の間に挟まれた長さ <InlineMath math="5" /> の合成数の列である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\sqrt{6}" /> が無理数であることを、素因数分解の一意性を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sqrt{6} = m/n" />（<InlineMath math="m, n" /> は正の整数）と仮定すると、<InlineMath math="6n^2 = m^2" /> である。</p>
                        <p className="mt-2">正の整数 <InlineMath math="k" /> の素因数分解に現れる <InlineMath math="2" /> の指数を <InlineMath math="e(k)" /> と書く（<InlineMath math="2 \nmid k" /> なら <InlineMath math="e(k) = 0" />）。<InlineMath math="k = 2^{e(k)} k'" />（<InlineMath math="k'" /> は奇数）と書けるので、<InlineMath math="k^2 = 2^{2e(k)} k'^2" /> であり、<InlineMath math="k'^2" /> は奇数である。算術の基本定理（Theorem 3.2-2）の一意性より、<InlineMath math="m^2" /> の素因数分解における <InlineMath math="2" /> の指数は <InlineMath math="2e(m)" /> で偶数である。一方、<InlineMath math="6n^2 = 2^{2e(n) + 1} \cdot 3n'^2" /> であり、<InlineMath math="3n'^2" /> は奇数なので、<InlineMath math="6n^2" /> の <InlineMath math="2" /> の指数は <InlineMath math="2e(n) + 1" /> で奇数である。</p>
                        <p className="mt-2"><InlineMath math="6n^2 = m^2" /> なので、分解の一意性より <InlineMath math="2" /> の指数は等しくなければならないが、偶数と奇数は等しくない。これは矛盾であり、<InlineMath math="\sqrt{6}" /> は無理数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="N = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031" /> について、<InlineMath math="N = 59 \times 509" /> であること、および <InlineMath math="59" /> と <InlineMath math="509" /> が素数であることを確かめよ。また、<InlineMath math="N" /> が <InlineMath math="2, 3, 5, 7, 11, 13" /> のいずれでも割り切れない理由を説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="59 \times 509 = 59 \times 500 + 59 \times 9 = 29500 + 531 = 30031" /> である。</p>
                        <p className="mt-2"><InlineMath math="59" /> について、<InlineMath math="\sqrt{59} < 8" /> であり、<InlineMath math="2, 3, 5, 7" /> のいずれでも割り切れないので素数である（Proposition 3.1-2）。<InlineMath math="509" /> について、<InlineMath math="\sqrt{509} < 23" /> なので <InlineMath math="19" /> 以下の素数で調べればよい。</p>
                        <BlockMath math="\begin{aligned} 509 &= 2 \times 254 + 1 = 3 \times 169 + 2 = 5 \times 101 + 4 = 7 \times 72 + 5, \\ 509 &= 11 \times 46 + 3 = 13 \times 39 + 2 = 17 \times 29 + 16 = 19 \times 26 + 15 \end{aligned}" />
                        <p className="mt-2">なので、どれでも割り切れず、<InlineMath math="509" /> は素数である。</p>
                        <p className="mt-2"><InlineMath math="p \in \{2, 3, 5, 7, 11, 13\}" /> が <InlineMath math="N" /> を割り切るとすると、<InlineMath math="p" /> は <InlineMath math="2 \times 3 \times \cdots \times 13" /> も割り切るので、Proposition 1.1-2 より <InlineMath math="p \mid 1" /> となり矛盾する。このように <InlineMath math="N" /> 自身は素数とは限らないが、<InlineMath math="N" /> の素因数は（ここでは <InlineMath math="59" /> と <InlineMath math="509" />）最初の6個の素数とは異なる新しい素数である。これが Theorem 3.4-1 の証明の要点である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="50!" /> を素因数分解したときの、素数 <InlineMath math="3" /> の指数を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-1（ルジャンドルの公式）より、次を得る。</p>
                        <BlockMath math="\begin{aligned} v_3(50!) &= \left\lfloor \tfrac{50}{3} \right\rfloor + \left\lfloor \tfrac{50}{9} \right\rfloor + \left\lfloor \tfrac{50}{27} \right\rfloor \\ &= 16 + 5 + 1 = 22 \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="6" /> で割って <InlineMath math="5" /> 余る素数が無限に存在することを証明せよ。</p>
                    <ExerciseSolution>
                        <p>準備。<InlineMath math="6" /> で割って <InlineMath math="1" /> 余る整数どうしの積は、<InlineMath math="6" /> で割って <InlineMath math="1" /> 余る。実際</p>
                        <BlockMath math="(6a + 1)(6b + 1) = 6(6ab + a + b) + 1" />
                        <p className="mt-2">である。帰納法により、<InlineMath math="6" /> で割って <InlineMath math="1" /> 余る整数を有限個掛けた積も <InlineMath math="6" /> で割って <InlineMath math="1" /> 余る。</p>
                        <p className="mt-2">証明。<InlineMath math="6" /> で割って <InlineMath math="5" /> 余る素数が有限個 <InlineMath math="p_1, \ldots, p_r" /> しかないと仮定する（<InlineMath math="5" /> がそうなので <InlineMath math="r \geq 1" />）。</p>
                        <BlockMath math="N = 6p_1 p_2 \cdots p_r - 1 = 6(p_1 \cdots p_r - 1) + 5" />
                        <p className="mt-2">とおくと、<InlineMath math="N \geq 29" /> であり、<InlineMath math="N" /> を <InlineMath math="6" /> で割った余りは <InlineMath math="5" /> である。<InlineMath math="N" /> は <InlineMath math="2" /> でも <InlineMath math="3" /> でも割り切れない（割り切れれば <InlineMath math="6p_1 \cdots p_r - N = 1" /> も割り切れる）。よって <InlineMath math="N" /> の素因数分解（Theorem 3.2-1）に現れる素数 <InlineMath math="q" /> は <InlineMath math="2, 3" /> と異なり、<InlineMath math="6" /> で割った余りは <InlineMath math="1" /> か <InlineMath math="5" /> である（余りが <InlineMath math="0, 2, 4" /> なら <InlineMath math="2" /> の倍数、<InlineMath math="3" /> なら <InlineMath math="3" /> の倍数になる）。</p>
                        <p className="mt-2">すべての素因数の余りが <InlineMath math="1" /> なら、準備より <InlineMath math="N" /> の余りも <InlineMath math="1" /> になり矛盾する。よって <InlineMath math="6" /> で割って <InlineMath math="5" /> 余る素因数 <InlineMath math="q" /> がある。仮定より <InlineMath math="q = p_i" /> となる <InlineMath math="i" /> があるが、すると <InlineMath math="q \mid 6p_1 \cdots p_r" /> と <InlineMath math="q \mid N" /> から <InlineMath math="q \mid 1" /> となり矛盾する。したがって、<InlineMath math="6" /> で割って <InlineMath math="5" /> 余る素数は無限に存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>正の整数 <InlineMath math="n" /> について、<InlineMath math="2^n - 1" /> が素数ならば <InlineMath math="n" /> は素数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>対偶を示す。<InlineMath math="n" /> が素数でないとする。</p>
                        <p className="mt-2"><InlineMath math="n = 1" /> なら <InlineMath math="2^1 - 1 = 1" /> は素数でない。</p>
                        <p className="mt-2"><InlineMath math="n \geq 2" /> が合成数なら、Definition 3.1-2 より <InlineMath math="n = ab" />（<InlineMath math="1 < a < n" />、<InlineMath math="1 < b < n" />）と書ける。<InlineMath math="X = 2^a" /> とおくと、恒等式</p>
                        <BlockMath math="X^b - 1 = (X - 1)(X^{b-1} + X^{b-2} + \cdots + X + 1)" />
                        <p className="mt-2">より、<InlineMath math="2^a - 1 \mid 2^{ab} - 1 = 2^n - 1" /> である。<InlineMath math="a \geq 2" /> より <InlineMath math="2^a - 1 \geq 3 > 1" /> であり、<InlineMath math="a < n" /> より <InlineMath math="2^a - 1 < 2^n - 1" /> である。よって <InlineMath math="2^n - 1" /> は <InlineMath math="1" /> と自身以外の正の約数をもち、合成数である。</p>
                        <p className="mt-2">いずれの場合も <InlineMath math="2^n - 1" /> は素数でないので、対偶により主張が成り立つ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p>正の整数 <InlineMath math="n" /> の正の約数の個数が奇数であるための必要十分条件は、<InlineMath math="n" /> が平方数であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 1" /> のとき、約数は <InlineMath math="1" /> の1個で奇数であり、<InlineMath math="1 = 1^2" /> は平方数である。以下 <InlineMath math="n \geq 2" /> とし、標準形を <InlineMath math="n = p_1^{e_1} \cdots p_k^{e_k}" />（<InlineMath math="e_i \geq 1" />）とする。Proposition 3.2-1 より、正の約数の個数は</p>
                        <BlockMath math="(e_1 + 1)(e_2 + 1) \cdots (e_k + 1)" />
                        <p className="mt-2">である。積が奇数であるのは、すべての因数 <InlineMath math="e_i + 1" /> が奇数のとき、すなわちすべての <InlineMath math="e_i" /> が偶数のときに限る（偶数の因数が一つでもあれば積は偶数である）。</p>
                        <p className="mt-2">すべての <InlineMath math="e_i" /> が偶数なら、<InlineMath math="m = p_1^{e_1/2} \cdots p_k^{e_k/2}" /> とおくと <InlineMath math="n = m^2" /> であり、<InlineMath math="n" /> は平方数である。</p>
                        <p className="mt-2">逆に <InlineMath math="n = m^2" /> とし、<InlineMath math="m" /> の標準形を <InlineMath math="m = q_1^{f_1} \cdots q_l^{f_l}" /> とすると、<InlineMath math="n = q_1^{2f_1} \cdots q_l^{2f_l}" /> は <InlineMath math="n" /> の素因数分解である。算術の基本定理（Theorem 3.2-2）の一意性より、これは <InlineMath math="p_1^{e_1} \cdots p_k^{e_k}" /> と一致するので、各 <InlineMath math="e_i" /> はある <InlineMath math="2f_j" /> に等しく偶数である。</p>
                        <p className="mt-2">以上より、約数の個数が奇数であることと <InlineMath math="n" /> が平方数であることは同値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p>正の整数 <InlineMath math="n" /> に対し、二項係数 <InlineMath math="\binom{2n}{n}" /> は偶数であることを、素数 <InlineMath math="2" /> の指数を計算して示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s_2(m)" /> を <InlineMath math="m" /> の2進表示の桁の和とする。Proposition 3.3-2 より <InlineMath math="v_2(m!) = m - s_2(m)" /> である。</p>
                        <BlockMath math="v_2 \binom{2n}{n} = (2n - s_2(2n)) - 2 (n - s_2(n))" />
                        <p><InlineMath math="2n" /> の2進表示は <InlineMath math="n" /> の表示の末尾に <InlineMath math="0" /> を付けたものなので <InlineMath math="s_2(2n) = s_2(n)" /> である。よって指数は <InlineMath math="s_2(n)" /> となる。<InlineMath math="n \geq 1" /> では <InlineMath math="s_2(n) \geq 1" /> なので、<InlineMath math="\binom{2n}{n}" /> は偶数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
