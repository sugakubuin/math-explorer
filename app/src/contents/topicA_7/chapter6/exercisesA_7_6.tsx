import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_7_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>素数 <InlineMath math="p = 23" />、生成元 <InlineMath math="g = 5" /> のディフィー・ヘルマン鍵交換で、アリスの秘密が <InlineMath math="a = 6" />、ボブの秘密が <InlineMath math="b = 15" /> であるとき、公開される値 <InlineMath math="A = g^a" />、<InlineMath math="B = g^b" /> と、共有される鍵 <InlineMath math="K" /> を求めよ。（Definition 6.1-1）</p>
                    <ExerciseSolution>
                        <p>アリスが送る値は、<InlineMath math="A = 5^6 \bmod 23" /> である。<InlineMath math="5^2 = 25 \equiv 2" />、<InlineMath math="5^4 \equiv 4" /> より、<InlineMath math="5^6 \equiv 4 \cdot 2 = 8" /> である。</p>
                        <p>ボブが送る値は、<InlineMath math="B = 5^{15} \bmod 23" /> である。<InlineMath math="5^{15} = 5^{11} \cdot 5^4" /> で、<InlineMath math="5^{11} \equiv -1" />（5 は 23 を法として平方剰余でないので、オイラーの規準による）、<InlineMath math="5^4 \equiv 4" /> より、<InlineMath math="B \equiv -4 \equiv 19" /> である。</p>
                        <p>共有鍵は、アリスが <InlineMath math="B^a = 19^6" /> を、ボブが <InlineMath math="A^b = 8^{15}" /> を計算する。<InlineMath math="19^2 = 361 \equiv 16" />、<InlineMath math="19^4 \equiv 16^2 = 256 \equiv 3" /> より、<InlineMath math="19^6 \equiv 3 \cdot 16 = 48 \equiv 2" /> である。ボブの側も <InlineMath math="g^{ab} = 5^{90}" /> で、<InlineMath math="5^{22} \equiv 1" /> より <InlineMath math="5^{90} = 5^{2} = 25 \equiv 2" /> となり、一致する。共有鍵は <InlineMath math="K = 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>対話型証明系が満たすべき、完全性、健全性、ゼロ知識性を、それぞれ述べよ。（Definition 6.2-1、Definition 6.2-2）</p>
                    <ExerciseSolution>
                        <p>完全性: 主張が正しく、証明者が正直であれば、検証者は高い確率（理想的には確率 1）で受理する。</p>
                        <p>健全性: 主張が偽であれば、どのような証明者に対しても、検証者が受理する確率は小さい（無視できる、あるいは定数 <InlineMath math="1/2" /> 以下）。</p>
                        <p>ゼロ知識性: 主張が正しいとき、検証者が、証明者とのやりとりから得るもの（ビュー）は、証明者の秘密を使わずに、検証者自身で作れる（シミュレータが、本物のビューと識別できない分布を出力できる）。したがって、検証者は、主張が正しいという事実以外を学ばない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>(<InlineMath math="k" />, <InlineMath math="n" />) しきい値秘密分散とは何か述べよ。<InlineMath math="n = 5,\ k = 3" /> のとき、何人の分け前から秘密が復元でき、何人の分け前では何も分からないか。（Definition 6.4-1）</p>
                    <ExerciseSolution>
                        <p>秘密 <InlineMath math="s" /> を <InlineMath math="n" /> 個の分け前に分けて配り、任意の <InlineMath math="k" /> 個以上の分け前から <InlineMath math="s" /> が復元でき、任意の <InlineMath math="k - 1" /> 個以下の分け前からは <InlineMath math="s" /> について何も分からないようにする仕組みである。</p>
                        <p><InlineMath math="n = 5,\ k = 3" /> では、3 人以上（3、4、5 人）の分け前から復元でき、2 人以下の分け前からは何も分からない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>素数 <InlineMath math="p = 17" /> 上のシャミアの 3-out-of-5 秘密分散で、<InlineMath math="x = 1, 2, 3" /> の 3 人の分け前が <InlineMath math="(1, 8),\ (2, 6),\ (3, 7)" /> であった。ラグランジュ補間で、秘密 <InlineMath math="f(0)" /> を求めよ。（Theorem 6.4-1）</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="x_1, x_2, x_3 = 1, 2, 3" /> でのラグランジュ係数は、<InlineMath math="\displaystyle \lambda_i = \prod_{j \ne i} \dfrac{-x_j}{x_i - x_j}" /> で、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} \lambda_1 &= \frac{(-2)(-3)}{(1-2)(1-3)} = \frac{6}{2} = 3, \\ \lambda_2 &= \frac{(-1)(-3)}{(2-1)(2-3)} = \frac{3}{-1} = -3 \equiv 14, \\ \lambda_3 &= \frac{(-1)(-2)}{(3-1)(3-2)} = \frac{2}{2} = 1 \end{aligned}" />
                        <p>したがって、次のようになる。</p>
                        <BlockMath math="f(0) = 3 \cdot 8 + 14 \cdot 6 + 1 \cdot 7 = 115 = 6 \cdot 17 + 13 \equiv 13" />
                        <p>秘密は 13 である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>素数 <InlineMath math="p = 17" /> 上で、2 つの秘密 <InlineMath math="13" /> と <InlineMath math="5" /> を、それぞれシャミアの秘密分散で分けた。<InlineMath math="x = 1, 2, 3" /> の人の分け前は、1 つ目が <InlineMath math="(8, 6, 7)" />、2 つ目が <InlineMath math="(12, 10, 16)" /> である。各人が、自分の 2 つの分け前を足して、和の分け前を作る。この和の分け前 3 つから復元した値が、秘密の和 <InlineMath math="13 + 5 = 18 \equiv 1" /> に等しいことを確かめよ。ただし、<InlineMath math="x = 1, 2, 3" /> でのラグランジュ係数は、<InlineMath math="(3, 14, 1)" /> である。（Proposition 6.4-1）</p>
                    <ExerciseSolution>
                        <p>各人の和の分け前は、次のとおりである。</p>
                        <BlockMath math="(8 + 12,\ 6 + 10,\ 7 + 16) = (20, 16, 23) \equiv (3, 16, 6) \pmod{17}" />
                        <p>ラグランジュ係数 <InlineMath math="(3, 14, 1)" /> で復元すると、次のようになる。</p>
                        <BlockMath math="3 \cdot 3 + 14 \cdot 16 + 1 \cdot 6 = 9 + 224 + 6 = 239 = 14 \cdot 17 + 1 \equiv 1" />
                        <p>したがって、復元した値は <InlineMath math="1 = 13 + 5 \bmod 17" /> で、秘密の和に等しい。ラグランジュ補間は線形なので、分け前の和から、秘密の和が復元できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>素数 <InlineMath math="p = 23" />、位数 <InlineMath math="q = 11" /> の群で、<InlineMath math="g = 4,\ h = 18" /> のペダーセンのコミットメント <InlineMath math="\mathrm{Com}(m; r) = g^m h^r \bmod p" /> を考える。<InlineMath math="\mathrm{Com}(5; 7)" /> と <InlineMath math="\mathrm{Com}(2; 3)" /> を求め、その積が <InlineMath math="\mathrm{Com}(7; 10)" /> に等しいことを確かめよ。（Definition 6.5-2、Example 6.5-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="4^2 = 16" />、<InlineMath math="18^2 \equiv 2" />、<InlineMath math="18^3 \equiv 36 \equiv 13" /> より、<InlineMath math="\mathrm{Com}(2; 3) = 16 \cdot 13 = 208 \equiv 1" /> である。</p>
                        <p><InlineMath math="4^5 = 1024 \equiv 12" />、<InlineMath math="18^7 = 18^3 \cdot 18^3 \cdot 18 \equiv 13 \cdot 13 \cdot 18 \equiv 8 \cdot 18 = 144 \equiv 6" /> より、<InlineMath math="\mathrm{Com}(5; 7) = 12 \cdot 6 = 72 \equiv 3" /> である。</p>
                        <p>積は <InlineMath math="3 \cdot 1 = 3" /> である。一方、<InlineMath math="\mathrm{Com}(7; 10) = g^7 h^{10} = g^{5 + 2} h^{7 + 3} = \mathrm{Com}(5; 7) \cdot \mathrm{Com}(2; 3)" /> なので、<InlineMath math="3" /> に等しい。ペダーセンのコミットメントは、平文と乱数をそれぞれ足す加法準同型性をもつ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>素数 <InlineMath math="p = 23" />、位数 <InlineMath math="q = 11" />、<InlineMath math="g = 4,\ h = 18" /> で、<InlineMath math="A = g^x = 2,\ B = h^x = 8" /> である。証明者が <InlineMath math="x = 6" /> を知っていることを、<InlineMath math="g^x = A" /> と <InlineMath math="h^x = B" /> が同じ <InlineMath math="x" /> で成り立つ、という形で証明する（チャウム＝ペダーセンのプロトコル）。証明者が <InlineMath math="k = 4" /> を選び、<InlineMath math="(R_1, R_2) = (g^k, h^k)" /> を送る。検証者が <InlineMath math="c = 2" /> を送り、証明者が <InlineMath math="s = k + cx \bmod q" /> を返す。<InlineMath math="R_1, R_2, s" /> を求め、検証の式 <InlineMath math="g^s = R_1 A^c" />、<InlineMath math="h^s = R_2 B^c" /> が成り立つことを確かめよ。（Theorem 6.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="R_1 = 4^4 = 256 \equiv 3" />、<InlineMath math="R_2 = 18^4 = (18^2)^2 \equiv 2^2 = 4" /> である。<InlineMath math="s = 4 + 2 \cdot 6 = 16 \equiv 5 \pmod{11}" /> である。</p>
                        <p>検証する。<InlineMath math="g^s = 4^5 \equiv 12" />、<InlineMath math="R_1 A^c = 3 \cdot 2^2 = 12" /> で、1 つ目の式が成り立つ。</p>
                        <p><InlineMath math="h^s = 18^5 = 18^4 \cdot 18 \equiv 4 \cdot 18 = 72 \equiv 3" />、<InlineMath math="R_2 B^c = 4 \cdot 8^2 = 4 \cdot 64 \equiv 4 \cdot 18 = 72 \equiv 3" /> で、2 つ目の式も成り立つ。したがって、検証を通る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>素数 <InlineMath math="p" /> 上の <InlineMath math="(k, n)" /> しきい値のシャミアの秘密分散で、秘密 <InlineMath math="s \in \mathbb{F}_p" /> を、次数が <InlineMath math="k - 1" /> 以下で <InlineMath math="f(0) = s" /> の多項式 <InlineMath math="f" />（残りの係数は <InlineMath math="\mathbb{F}_p" /> から一様に選ぶ）の値 <InlineMath math="f(1), \dots, f(n)" /> として配る。相異なる <InlineMath math="k - 1" /> 個の添字 <InlineMath math="i_1, \dots, i_{k-1}" /> と、その分け前の値 <InlineMath math="y_1, \dots, y_{k-1}" /> に対し、<InlineMath math="y_1, \dots, y_{k-1}" /> が観測される確率は、秘密 <InlineMath math="s" /> によらないことを証明せよ。（Theorem 6.4-2）</p>
                    <ExerciseSolution>
                        <p>秘密 <InlineMath math="s" /> を固定する。次数が <InlineMath math="k - 1" /> 以下で <InlineMath math="f(0) = s" /> を満たす多項式は、<InlineMath math="p^{k-1}" /> 個ある（<InlineMath math="k - 1" /> 個の係数が自由）。</p>
                        <p>観測された分け前 <InlineMath math="f(i_j) = y_j" />（<InlineMath math="j = 1, \dots, k-1" />）を満たす多項式を数える。点 <InlineMath math="0, i_1, \dots, i_{k-1}" /> は <InlineMath math="k" /> 個で、すべて相異なる（<InlineMath math="i_j \ne 0" />）。ラグランジュ補間より、これら <InlineMath math="k" /> 点での値 <InlineMath math="(s, y_1, \dots, y_{k-1})" /> を指定すると、次数が <InlineMath math="k - 1" /> 以下の多項式がただ 1 つ決まる。したがって、条件を満たす多項式はちょうど 1 個である。</p>
                        <p>多項式は一様に選ばれているので、観測が <InlineMath math="(y_1, \dots, y_{k-1})" /> である確率は、次のとおりで、<InlineMath math="s" /> によらない。</p>
                        <BlockMath math="\frac{1}{p^{k-1}}" />
                        <p>したがって、<InlineMath math="k - 1" /> 個の分け前は、秘密 <InlineMath math="s" /> について何も教えない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>位数 <InlineMath math="q" /> の巡回群 <InlineMath math="G = \langle g \rangle" /> のディフィー・ヘルマン鍵交換で、アリスは <InlineMath math="A = g^a" />、ボブは <InlineMath math="B = g^b" /> を送る。(1) 両者が同じ鍵 <InlineMath math="K = g^{ab}" /> を得ることを示せ。(2) 公開されたやりとり <InlineMath math="(A, B)" /> から鍵 <InlineMath math="K" /> を計算する問題は、CDH 問題そのものであることを示せ。（Theorem 6.1-1）</p>
                    <ExerciseSolution>
                        <p>(1) アリスは <InlineMath math="B^a = (g^b)^a = g^{ab}" /> を、ボブは <InlineMath math="A^b = (g^a)^b = g^{ab}" /> を計算する。したがって、両者は同じ <InlineMath math="K = g^{ab}" /> を得る。</p>
                        <p className="mt-4">(2) 盗聴者が見られるのは <InlineMath math="(g, A, B) = (g, g^a, g^b)" /> である。<InlineMath math="a, b" /> は一様なので、これは CDH 問題の入力と同じ分布である。盗聴者が <InlineMath math="K = g^{ab}" /> を計算することは、CDH 問題の答え <InlineMath math="g^{ab}" /> を求めることと同じである。</p>
                        <p>したがって、CDH 問題が困難であれば、盗聴者は共有鍵 <InlineMath math="K" /> を（全体として）計算できない。逆に、盗聴者が鍵を計算できれば、CDH 問題が解ける。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>グラフ同型のゼロ知識証明（証明者が、<InlineMath math="G_0" /> を並べ替えた <InlineMath math="H = \sigma(G_0)" /> を送る。検証者がビット <InlineMath math="b" /> を送る。証明者が <InlineMath math="G_b" /> から <InlineMath math="H" /> への同型写像を返す。検証者が、返された写像で <InlineMath math="G_b" /> が <InlineMath math="H" /> に写ることを確かめる）で、<InlineMath math="G_0" /> と <InlineMath math="G_1" /> が同型でないとき、どのような証明者でも 1 ラウンドで受理される確率が <InlineMath math="1/2" /> 以下であることを証明せよ。また、<InlineMath math="t" /> ラウンドを逐次に反復したときの確率が <InlineMath math="2^{-t}" /> 以下であることを証明せよ。（Theorem 6.2-1、Proposition 6.2-1）</p>
                    <ExerciseSolution>
                        <p>1 ラウンドについて。証明者が <InlineMath math="H" /> を送った時点で、<InlineMath math="H" /> は固定される。<InlineMath math="H" /> が <InlineMath math="G_0" /> と <InlineMath math="G_1" /> の両方と同型だとすると、同型は推移的なので <InlineMath math="G_0" /> と <InlineMath math="G_1" /> が同型になり、仮定に反する。したがって、<InlineMath math="H" /> が同型になるのは、高々 1 つの <InlineMath math="G_b" /> である。</p>
                        <p>検証者は <InlineMath math="b" /> を <InlineMath math="H" /> を見た後に一様に選ぶ。証明者が正しい同型写像を返せるのは、<InlineMath math="H" /> と同型な <InlineMath math="G_b" /> に当たったときだけで、その確率は高々 <InlineMath math="1/2" /> である。</p>
                        <p>反復について。各ラウンドで、検証者は独立にビット <InlineMath math="b" /> を選ぶ。証明者がラウンドごとに受理される確率は、過去のラウンドの結果に関わらず、上の議論により高々 <InlineMath math="1/2" /> である。<InlineMath math="t" /> ラウンドすべてで受理される確率は、各ラウンドの条件付き確率の積なので、高々 <InlineMath math="(1/2)^t = 2^{-t}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
