import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_7_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>RSA 暗号で、素数 <InlineMath math="p = 61,\ q = 53" /> と公開指数 <InlineMath math="e = 17" /> を選んだ。<InlineMath math="N = pq" />、<InlineMath math="\varphi(N) = (p-1)(q-1)" /> を求め、<InlineMath math="d = 2753" /> が秘密指数であること（<InlineMath math="ed \equiv 1 \pmod{\varphi(N)}" />）を確かめよ。また、平文 <InlineMath math="m" /> の暗号化と、暗号文 <InlineMath math="c" /> の復号の式を述べよ。（Definition 4.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N = 61 \cdot 53 = 3233" />、<InlineMath math="\varphi(N) = 60 \cdot 52 = 3120" /> である。</p>
                        <p><InlineMath math="ed = 17 \cdot 2753 = 46801 = 15 \cdot 3120 + 1" /> なので、<InlineMath math="ed \equiv 1 \pmod{3120}" /> が成り立つ。したがって、<InlineMath math="d = 2753" /> は秘密指数である。</p>
                        <p>暗号化は <InlineMath math="c = m^e \bmod N" />、復号は <InlineMath math="m = c^d \bmod N" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>公開鍵暗号で、暗号化アルゴリズムが決定的（同じ公開鍵と平文に対して、常に同じ暗号文を返す）であれば、選択平文攻撃に対して安全でないことを、攻撃の手順を書いて説明せよ。（Proposition 4.1-1）</p>
                    <ExerciseSolution>
                        <p>公開鍵 <InlineMath math="pk" /> は誰でも知っているので、攻撃者は自分で暗号化できる。攻撃者は、異なる 2 つの平文 <InlineMath math="m_0, m_1" /> を選び、チャレンジとして送る。受け取った暗号文 <InlineMath math="c^*" /> に対し、自分で <InlineMath math="\mathrm{Enc}_{pk}(m_0)" /> を計算する。</p>
                        <p><InlineMath math="c^* = \mathrm{Enc}_{pk}(m_0)" /> なら <InlineMath math="b = 0" /> と、そうでなければ <InlineMath math="b = 1" /> と答える。暗号化が決定的なので、<InlineMath math="b = 0" /> のとき必ず一致する。<InlineMath math="b = 1" /> のとき、暗号化の単射性から <InlineMath math="\mathrm{Enc}_{pk}(m_1) \ne \mathrm{Enc}_{pk}(m_0)" /> で、必ず異なる。したがって、攻撃者は確率 1 で当てる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>位数 <InlineMath math="q" /> の巡回群 <InlineMath math="G = \langle g \rangle" /> における、離散対数問題、CDH 問題、DDH 問題を、それぞれ述べよ。また、この 3 つの問題を解く難しさの順序を述べよ。（Definition 4.5-1、Proposition 4.5-1）</p>
                    <ExerciseSolution>
                        <p>離散対数問題: <InlineMath math="g^x" /> が与えられたとき、<InlineMath math="x" /> を求める。</p>
                        <p>CDH 問題: <InlineMath math="g^x, g^y" /> が与えられたとき、<InlineMath math="g^{xy}" /> を求める。</p>
                        <p>DDH 問題: <InlineMath math="(g^x, g^y, g^{xy})" /> と <InlineMath math="(g^x, g^y, g^z)" />（<InlineMath math="z" /> は一様）を区別する。</p>
                        <p>離散対数問題が解ければ CDH 問題が解け（<InlineMath math="x" /> を求めて <InlineMath math="(g^y)^x" /> を計算する）、CDH 問題が解ければ DDH 問題が解ける（<InlineMath math="g^{xy}" /> を計算して、与えられた第 3 成分と比べる）。したがって、DDH 問題が最も易しく、CDH 問題、離散対数問題の順に難しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>素数 <InlineMath math="p = 23" /> の乗法群の位数 11 の部分群 <InlineMath math="\langle 4 \rangle" /> で、エルガマル暗号を使う。秘密鍵を <InlineMath math="x = 6" />、公開鍵を <InlineMath math="h = 4^6 \bmod 23 = 2" /> とする。(1) 平文 <InlineMath math="m = 5" /> を、乱数 <InlineMath math="y = 4" /> で暗号化せよ。(2) 暗号文 <InlineMath math="(c_1, c_2) = (3, 11)" /> を復号せよ。暗号化は <InlineMath math="(c_1, c_2) = (g^y,\ m h^y)" />、復号は <InlineMath math="m = c_2 / c_1^{\,x}" /> である。（Definition 4.5-2）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="c_1 = 4^4 = 256 \equiv 3" />、<InlineMath math="h^y = 2^4 = 16" /> なので、<InlineMath math="c_2 = 5 \cdot 16 = 80 \equiv 11 \pmod{23}" /> である。暗号文は <InlineMath math="(3, 11)" /> となる。</p>
                        <p className="mt-4">(2) 復号する暗号文 <InlineMath math="(3, 11)" /> は、(1) で得たものと同じである。<InlineMath math="c_1^{\,x} = 3^6 \bmod 23" /> を求める。<InlineMath math="3^2 = 9" />、<InlineMath math="3^3 = 27 \equiv 4" /> より、<InlineMath math="3^6 = 4^2 = 16" /> である。<InlineMath math="16^{-1} \bmod 23" /> は、<InlineMath math="16 \cdot 13 = 208 = 9 \cdot 23 + 1" /> より 13 なので、次のようになる。</p>
                        <BlockMath math="m = 11 \cdot 13 = 143 \equiv 5 \pmod{23}" />
                        <p>元の平文 <InlineMath math="5" /> に戻る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>RSA 暗号（<InlineMath math="N = 3233,\ e = 17,\ d = 2753" />）で、攻撃者が暗号文 <InlineMath math="c = 1211" /> の平文を知りたい。攻撃者は、<InlineMath math="c" /> 自身の復号は頼めないが、それ以外の暗号文の復号を頼める。<InlineMath math="2^{17} \bmod 3233 = 1752" /> を使って、復号を頼む暗号文 <InlineMath math="c'" /> を作り、復号結果が <InlineMath math="6" /> であったとき、<InlineMath math="c" /> の平文を求めよ。（Proposition 4.3-3）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="c' = c \cdot 2^{17} \bmod N = 1211 \cdot 1752 \bmod 3233 = 824" /> を、復号オラクルに送る。</p>
                        <p>RSA の乗法的な性質より、<InlineMath math="c' = m^e \cdot 2^e = (2m)^e \bmod N" /> である。したがって、復号結果は <InlineMath math="2m \bmod N" /> で、これが <InlineMath math="6" /> である。</p>
                        <p>よって、<InlineMath math="2m \equiv 6 \pmod{3233}" /> となり、<InlineMath math="3233" /> は奇数で 2 が逆元をもつので、<InlineMath math="m = 3" /> を得る。これは <InlineMath math="3^{17} \equiv 1211 \pmod{3233}" /> で確かめられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>2048 ビットの RSA（鍵のバイト長 <InlineMath math="k = 256" />）で、ハッシュ関数 SHA-256（出力 32 バイト）を使う RSA-OAEP の、暗号化できる平文の最大バイト数を求めよ。ただし、OAEP で暗号化できる平文の最大長は、<InlineMath math="k - 2\,hLen - 2" /> バイト（<InlineMath math="hLen" /> はハッシュ出力のバイト数）である。（Example 4.4-4）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k = 256" />、<InlineMath math="hLen = 32" /> を代入すると、次のとおりである。</p>
                        <BlockMath math="256 - 2 \cdot 32 - 2 = 190" />
                        <p>したがって、最大 190 バイトである。それより長い平文は、共通鍵暗号で暗号化し、その鍵だけを RSA-OAEP で暗号化するハイブリッド暗号を使う。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>素数 <InlineMath math="p = 17" /> 上の楕円曲線 <InlineMath math="y^2 = x^3 + 2x + 2" /> の点 <InlineMath math="G = (5, 1)" /> が曲線上にあることを確かめ、<InlineMath math="2G" /> を求めよ。（Definition 4.6-1）</p>
                    <ExerciseSolution>
                        <p>左辺は <InlineMath math="y^2 = 1" />、右辺は <InlineMath math="5^3 + 2 \cdot 5 + 2 = 137 = 8 \cdot 17 + 1 \equiv 1" /> で、等しい。したがって、<InlineMath math="G" /> は曲線上にある。</p>
                        <p><InlineMath math="2G" /> では、接線の傾きは次のとおりである（<InlineMath math="2^{-1} \equiv 9 \pmod{17}" />）。</p>
                        <BlockMath math="\lambda = \frac{3 \cdot 5^2 + 2}{2 \cdot 1} = 77 \cdot 9 \equiv 9 \cdot 9 = 81 \equiv 13 \pmod{17}" />
                        <p>したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} x_3 &= \lambda^2 - 2 \cdot 5 = 169 - 10 = 159 \equiv 6, \\ y_3 &= \lambda(5 - x_3) - 1 = 13 \cdot (-1) - 1 = -14 \equiv 3 \end{aligned}" />
                        <p>よって、<InlineMath math="2G = (6, 3)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>相異なる素数 <InlineMath math="p, q" /> と <InlineMath math="N = pq" />、<InlineMath math="ed \equiv 1 \pmod{(p-1)(q-1)}" /> を満たす正の整数 <InlineMath math="e, d" /> に対し、すべての整数 <InlineMath math="m" />（<InlineMath math="N" /> と互いに素でないものも含む）について <InlineMath math="m^{ed} \equiv m \pmod N" /> が成り立つことを証明せよ。（Theorem 4.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="ed = 1 + k(p-1)(q-1)" />（<InlineMath math="k \ge 0" />）と書く。まず、法 <InlineMath math="p" /> で考える。</p>
                        <p><InlineMath math="p \mid m" /> なら、両辺とも <InlineMath math="0" /> に合同である。<InlineMath math="p \nmid m" /> なら、フェルマーの小定理 <InlineMath math="m^{p-1} \equiv 1 \pmod p" /> より、次が成り立つ。</p>
                        <BlockMath math="m^{ed} = m \cdot \left( m^{p-1} \right)^{k(q-1)} \equiv m \pmod p" />
                        <p>したがって、いずれの場合も <InlineMath math="m^{ed} \equiv m \pmod p" /> である。同様に、<InlineMath math="m^{ed} \equiv m \pmod q" /> である。</p>
                        <p><InlineMath math="p, q" /> は相異なる素数なので、<InlineMath math="m^{ed} - m" /> は <InlineMath math="p" /> でも <InlineMath math="q" /> でも割り切れ、<InlineMath math="pq = N" /> で割り切れる。したがって、<InlineMath math="m^{ed} \equiv m \pmod N" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>位数 <InlineMath math="q" /> の巡回群 <InlineMath math="G = \langle g \rangle" /> のエルガマル暗号の暗号文は <InlineMath math="(c_1, c_2) = (g^y,\ m h^y)" /> である。(1) 暗号文 <InlineMath math="(c_1, c_2)" /> と <InlineMath math="t \in G" /> から、平文 <InlineMath math="tm" /> の暗号文を、秘密鍵なしで作れることを示せ。(2) このことから、エルガマル暗号が選択暗号文攻撃（CCA）に対して安全でないことを示せ。ただし、CCA では、攻撃者は、チャレンジ暗号文以外の暗号文の復号を依頼できる。（Proposition 4.5-3）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="(c_1,\ t c_2)" /> を考える。<InlineMath math="t c_2 = t m h^y = (tm) h^y" /> なので、これは同じ乱数 <InlineMath math="y" /> による、平文 <InlineMath math="tm" /> の暗号文である。作るのに秘密鍵は使っていない。</p>
                        <p className="mt-4">(2) 攻撃者は、チャレンジとして 2 つの平文 <InlineMath math="m_0, m_1" /> を送り、暗号文 <InlineMath math="(c_1, c_2)" /> を受け取る。<InlineMath math="t \ne 1" /> を 1 つ選び、<InlineMath math="(c_1, t c_2)" /> の復号を依頼する。これはチャレンジ暗号文と異なる（<InlineMath math="t \ne 1" /> で <InlineMath math="c_2 \ne 0" /> のため）ので、依頼が許される。</p>
                        <p>返ってきた平文 <InlineMath math="m'" /> に対して、<InlineMath math="m' = t m_b" /> が成り立つ。攻撃者は <InlineMath math="m' t^{-1}" /> を計算して <InlineMath math="m_b" /> を得て、<InlineMath math="m_0, m_1" /> のどちらかと比べれば <InlineMath math="b" /> が分かる。したがって、攻撃者は確率 1 で当てるので、エルガマル暗号は CCA 安全でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>位数 <InlineMath math="q" /> の巡回群 <InlineMath math="G = \langle g \rangle" /> で DDH 問題が困難であると仮定する。このとき、エルガマル暗号が CPA 安全であることを証明せよ。すなわち、CPA に対する攻撃者 <InlineMath math="A" />（優位性 <InlineMath math="\varepsilon" />）から、DDH 問題の識別者 <InlineMath math="D" /> で、優位性が <InlineMath math="\varepsilon" /> のものを作れ。（Theorem 4.5-1）</p>
                    <ExerciseSolution>
                        <p>識別者 <InlineMath math="D" /> は、入力 <InlineMath math="(X, Y, Z) = (g^x, g^y, Z)" /> を受け取り、次のように動く。</p>
                        <p>(1) 公開鍵を <InlineMath math="h = X" /> として <InlineMath math="A" /> に渡す。</p>
                        <p>(2) <InlineMath math="A" /> が選んだ 2 つの平文 <InlineMath math="m_0, m_1" /> を受け取り、ランダムなビット <InlineMath math="b" /> を選んで、チャレンジ暗号文 <InlineMath math="(Y,\ m_b Z)" /> を渡す。</p>
                        <p>(3) <InlineMath math="A" /> の出力 <InlineMath math="b'" /> が <InlineMath math="b" /> に等しければ 1 を、そうでなければ 0 を出力する。</p>
                        <p><InlineMath math="Z = g^{xy}" /> のとき、<InlineMath math="Z = X^y = h^y" /> なので、<InlineMath math="(Y,\ m_b Z) = (g^y,\ m_b h^y)" /> は本物のエルガマル暗号文である。したがって、<InlineMath math="A" /> が <InlineMath math="b" /> を当てる確率は、優位性の定義より <InlineMath math="1/2 + \varepsilon" /> で、<InlineMath math="D" /> が 1 を出力する確率も <InlineMath math="1/2 + \varepsilon" /> である（当てる確率が <InlineMath math="1/2" /> より小さい攻撃者は、答えを反転して置き換えられるので、<InlineMath math="\varepsilon \ge 0" /> としてよい）。</p>
                        <p><InlineMath math="Z = g^z" />（<InlineMath math="z" /> は一様）のとき、<InlineMath math="Z" /> は <InlineMath math="G" /> の一様な元で、<InlineMath math="m_b Z" /> も <InlineMath math="G" /> の一様な元になり、<InlineMath math="b" /> によらない。したがって、<InlineMath math="A" /> は <InlineMath math="b" /> について何も分からず、<InlineMath math="D" /> が 1 を出力する確率は <InlineMath math="1/2" /> である。</p>
                        <p>以上より、<InlineMath math="D" /> の優位性は <InlineMath math="\varepsilon" /> である。DDH 問題が困難なら <InlineMath math="\varepsilon" /> は無視できる関数なので、エルガマル暗号は CPA 安全である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
