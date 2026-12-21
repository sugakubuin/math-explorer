import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_7_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>署名方式の 3 つのアルゴリズム（鍵生成、署名、検証）と、正確性の条件を述べよ。また、存在的偽造不可能性（選択メッセージ攻撃のもとでの）の意味を述べよ。（Definition 5.1-1、Definition 5.1-2）</p>
                    <ExerciseSolution>
                        <p>鍵生成 <InlineMath math="\mathrm{Gen}" /> は、秘密鍵 <InlineMath math="sk" /> と検証鍵 <InlineMath math="pk" /> を出力する。署名 <InlineMath math="\mathrm{Sign}_{sk}(m)" /> は、メッセージ <InlineMath math="m" /> の署名 <InlineMath math="\sigma" /> を出力する。検証 <InlineMath math="\mathrm{Vrfy}_{pk}(m, \sigma)" /> は、受理（1）か拒否（0）を出力する。</p>
                        <p>正確性は、すべての <InlineMath math="m" /> について、<InlineMath math="\mathrm{Vrfy}_{pk}(m, \mathrm{Sign}_{sk}(m)) = 1" /> が成り立つことである。</p>
                        <p>存在的偽造不可能性は、攻撃者が、署名オラクルに多項式回まで自由に問い合わせた後で、問い合わせていないメッセージ <InlineMath math="m^*" /> と、その検証を通る署名 <InlineMath math="\sigma^*" /> を出力できる確率が無視できる関数であること、である。意味のあるメッセージでなくても、偽造に数えられる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>ランポート署名で、1 ビットのメッセージ（<InlineMath math="b \in \{0, 1\}" />）を署名する仕組みを述べよ。そのうえで、同じ鍵で 2 つの異なるビットを署名すると、安全でなくなる理由を述べよ。（Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p>一方向性関数 <InlineMath math="H" /> を使う。秘密鍵は、乱数 <InlineMath math="(x_0, x_1)" /> で、検証鍵は <InlineMath math="(y_0, y_1) = (H(x_0), H(x_1))" /> である。ビット <InlineMath math="b" /> の署名は <InlineMath math="\sigma = x_b" /> で、検証は <InlineMath math="H(\sigma) = y_b" /> かどうかを調べる。</p>
                        <p>0 と 1 の両方を署名すると、<InlineMath math="x_0" /> と <InlineMath math="x_1" /> がどちらも公開される。すると、任意のビットの署名を、誰でも作れる。したがって、1 つの鍵では 1 回しか署名できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>RSA 署名で、メッセージをそのまま署名するのでなく、ハッシュ値を署名する（ハッシュ署名）理由を、2 つ述べよ。（Definition 5.2-1、Proposition 5.1-1）</p>
                    <ExerciseSolution>
                        <p>(1) パディングなしの RSA 署名は、メッセージが署名と同じ <InlineMath math="\mathbb{Z}_N" /> の元でなければならず、長いメッセージを署名できない。ハッシュ値を署名すれば、任意の長さのメッセージを署名できる。</p>
                        <p>(2) パディングなしの RSA 署名には、乗法的な性質による偽造がある。署名 <InlineMath math="\sigma" /> を先に選び、<InlineMath math="m = \sigma^e" /> を作ると、<InlineMath math="m" /> の署名が <InlineMath math="\sigma" /> になる。ハッシュ値を署名すれば、攻撃者が <InlineMath math="H(m) = \sigma^e" /> となる <InlineMath math="m" /> を見つけることは、原像計算の困難さにより難しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p>素数 <InlineMath math="p = 23,\ q = 11" />、<InlineMath math="g = 4" />（<InlineMath math="\mathbb{F}_{23}^{*}" /> の位数 11 の元）、秘密鍵 <InlineMath math="x = 6" /> の DSA がある。署名は、<InlineMath math="r = (g^k \bmod p) \bmod q" />、<InlineMath math="s = k^{-1}(H + xr) \bmod q" /> で作る。同じ乱数 <InlineMath math="k = 3" /> を、2 つのメッセージ（ハッシュ値 <InlineMath math="H_1 = 7" /> と <InlineMath math="H_2 = 3" />）の署名に使った。署名 <InlineMath math="(r, s_1)" /> と <InlineMath math="(r, s_2)" /> を求め、攻撃者が、<InlineMath math="H_1, H_2" /> と 2 つの署名だけから、<InlineMath math="k" /> と <InlineMath math="x" /> を復元できることを示せ。（Theorem 5.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g^k = 4^3 = 64 \equiv 18 \pmod{23}" /> なので、<InlineMath math="r = 18 \bmod 11 = 7" /> である。<InlineMath math="k^{-1} = 4" />（<InlineMath math="3 \cdot 4 = 12 \equiv 1 \pmod{11}" />）なので、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} s_1 &= 4(7 + 6 \cdot 7) = 196 \equiv 9, \\ s_2 &= 4(3 + 6 \cdot 7) = 180 \equiv 4 \pmod{11} \end{aligned}" />
                        <p>復元は次のとおりである。<InlineMath math="s_1 - s_2 = k^{-1}(H_1 - H_2)" /> より、<InlineMath math="k = (H_1 - H_2)(s_1 - s_2)^{-1}" /> である。</p>
                        <BlockMath math="k = (7 - 3)(9 - 4)^{-1} = 4 \cdot 5^{-1} = 4 \cdot 9 = 36 \equiv 3 \pmod{11}" />
                        <p>（<InlineMath math="5 \cdot 9 = 45 \equiv 1" /> を使った。）次に、<InlineMath math="s_1 = k^{-1}(H_1 + xr)" /> を <InlineMath math="x" /> について解く。</p>
                        <BlockMath math="\begin{aligned} x &= (s_1 k - H_1) r^{-1} = (27 - 7) \cdot 7^{-1} \\ &= 20 \cdot 8 \equiv 9 \cdot 8 = 72 \equiv 6 \pmod{11} \end{aligned}" />
                        <p>（<InlineMath math="7 \cdot 8 = 56 \equiv 1" /> を使った。）したがって、秘密鍵 <InlineMath math="x = 6" /> が復元できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>パディングなしの RSA 署名（<InlineMath math="N = 3233,\ e = 17" />、署名は <InlineMath math="\sigma = m^d \bmod N" />、検証は <InlineMath math="\sigma^e \equiv m" />）で、攻撃者が秘密鍵なしで、署名 <InlineMath math="\sigma = 123" /> をもつメッセージ <InlineMath math="m" /> を作れることを示し、その <InlineMath math="m" /> を求めよ。（Proposition 5.1-1）</p>
                    <ExerciseSolution>
                        <p>攻撃者は、<InlineMath math="m = \sigma^e \bmod N" /> を計算する。このとき、<InlineMath math="\sigma^e \equiv m" /> が成り立つので、<InlineMath math="(m, \sigma)" /> は検証を通る。</p>
                        <p><InlineMath math="123^{17} \bmod 3233" /> を、繰り返し二乗法で計算する。</p>
                        <BlockMath math="\begin{aligned} 123^2 &\equiv 2197, & 123^4 &\equiv 3173, \\ 123^8 &\equiv 367, & 123^{16} &\equiv 2136 \pmod{3233} \end{aligned}" />
                        <p><InlineMath math="123^{17} = 123^{16} \cdot 123 \equiv 2136 \cdot 123 = 262728 \equiv 855 \pmod{3233}" /> である。</p>
                        <p>したがって、<InlineMath math="m = 855" /> は署名 <InlineMath math="123" /> をもつ。攻撃者は、秘密鍵なしで、メッセージ <InlineMath math="855" /> の偽造に成功している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>素数 <InlineMath math="p = 17" /> 上の楕円曲線 <InlineMath math="y^2 = x^3 + 2x + 2" />、点 <InlineMath math="G = (5, 1)" />（位数 19）を使った ECDSA で、秘密鍵 <InlineMath math="d = 7" />、検証鍵 <InlineMath math="Q = dG = (0, 6)" /> とする。ハッシュ値 <InlineMath math="e = 10" /> に対する署名 <InlineMath math="(r, s) = (3, 3)" /> が、検証を通ることを確かめよ。ただし、<InlineMath math="4G = (3, 1)" /> を用いてよい。検証は、<InlineMath math="w = s^{-1},\ u_1 = ew,\ u_2 = rw \pmod{19}" /> として、<InlineMath math="u_1 G + u_2 Q" /> の <InlineMath math="x" /> 座標が <InlineMath math="r \bmod 19" /> に等しいかを調べる。（Definition 5.4-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="w = 3^{-1} \bmod 19" /> は、<InlineMath math="3 \cdot 13 = 39 \equiv 1" /> より 13 である。</p>
                        <BlockMath math="\begin{aligned} u_1 &= 10 \cdot 13 = 130 \equiv 16, \\ u_2 &= 3 \cdot 13 = 39 \equiv 1 \pmod{19} \end{aligned}" />
                        <p><InlineMath math="Q = 7G" /> なので、次が成り立つ。</p>
                        <BlockMath math="u_1 G + u_2 Q = 16G + 7G = 23G = 4G = (3, 1)" />
                        <p>（<InlineMath math="G" /> の位数が 19 なので、<InlineMath math="23G = 4G" />。）この点の <InlineMath math="x" /> 座標は 3 で、<InlineMath math="r = 3" /> に等しい。したがって、検証を通る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>素数 <InlineMath math="p = 23" />、位数 <InlineMath math="q = 11" /> の元 <InlineMath math="g = 4" />、<InlineMath math="y = g^x = 2" />（<InlineMath math="x = 6" />）のシュノア識別プロトコルで、証明者が同じコミットメント <InlineMath math="R = 3" /> を 2 回使い、検証者が違うチャレンジ <InlineMath math="c = 2" /> と <InlineMath math="c' = 7" /> を送ったところ、応答が <InlineMath math="s = 5" /> と <InlineMath math="s' = 2" /> であった。両方の受理されるやりとりから、秘密 <InlineMath math="x" /> を求めよ。応答は <InlineMath math="s = k + cx \bmod q" /> である。（Example 5.5-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s - s' = (k + cx) - (k + c'x) = (c - c')x \pmod{11}" /> なので、<InlineMath math="x = (s - s')(c - c')^{-1}" /> である。</p>
                        <BlockMath math="x = (5 - 2)(2 - 7)^{-1} = 3 \cdot (-5)^{-1} = 3 \cdot 6^{-1} = 3 \cdot 2 = 6 \pmod{11}" />
                        <p>（<InlineMath math="-5 \equiv 6" />、<InlineMath math="6 \cdot 2 = 12 \equiv 1" /> を使った。）秘密 <InlineMath math="x = 6" /> が復元される。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>素数位数 <InlineMath math="q" /> の巡回群 <InlineMath math="G = \langle g \rangle" /> と <InlineMath math="y = g^x" /> に対するシュノア識別プロトコル（証明者が <InlineMath math="R = g^k" /> を送る、検証者がチャレンジ <InlineMath math="c \in \mathbb{Z}_q" /> を送る、証明者が <InlineMath math="s = k + cx \bmod q" /> を返す、検証者が <InlineMath math="g^s = R y^c" /> を確かめる）について、次の 2 つを証明せよ。(1) 正直な証明者は必ず受理される。(2) 同じ <InlineMath math="R" /> に対する 2 つの受理されるやりとり <InlineMath math="(R, c, s)" />、<InlineMath math="(R, c', s')" />（<InlineMath math="c \ne c'" />）から、<InlineMath math="x" /> が求まる。（Theorem 5.5-1）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="s = k + cx" /> のとき、次が成り立つ。</p>
                        <BlockMath math="g^s = g^{k + cx} = g^k (g^x)^c = R y^c" />
                        <p>したがって、検証は必ず受理される。</p>
                        <p className="mt-4">(2) 受理されるので、<InlineMath math="g^s = R y^c" /> と <InlineMath math="g^{s'} = R y^{c'}" /> が成り立つ。辺々を割ると、次を得る。</p>
                        <BlockMath math="g^{s - s'} = y^{c - c'}" />
                        <p><InlineMath math="q" /> は素数で、<InlineMath math="c \ne c'" />（<InlineMath math="\bmod q" />）なので、<InlineMath math="c - c'" /> は <InlineMath math="\mathbb{Z}_q" /> で逆元をもつ。両辺を <InlineMath math="(c - c')^{-1}" /> 乗すると、次を得る。</p>
                        <BlockMath math="g^{(s - s')(c - c')^{-1}} = y = g^x" />
                        <p><InlineMath math="g" /> の位数が <InlineMath math="q" /> なので、<InlineMath math="x = (s - s')(c - c')^{-1} \bmod q" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>RSA 署名（検証鍵 <InlineMath math="(N, e)" />）で、署名 <InlineMath math="\sigma = m^d \bmod N" />、検証 <InlineMath math="\sigma^e \equiv m \pmod N" /> とする（パディングなし）。(1) 署名 <InlineMath math="\sigma_1, \sigma_2" /> がそれぞれメッセージ <InlineMath math="m_1, m_2" /> の正しい署名であるとき、<InlineMath math="\sigma_1 \sigma_2 \bmod N" /> が <InlineMath math="m_1 m_2 \bmod N" /> の正しい署名であることを証明せよ。(2) この性質から、存在的偽造不可能でないことを示せ。（Proposition 5.1-1）</p>
                    <ExerciseSolution>
                        <p>(1) 次が成り立つ。</p>
                        <BlockMath math="(\sigma_1 \sigma_2)^e = \sigma_1^e \sigma_2^e \equiv m_1 m_2 \pmod N" />
                        <p>したがって、<InlineMath math="\sigma_1 \sigma_2" /> は <InlineMath math="m_1 m_2 \bmod N" /> の検証を通る。</p>
                        <p className="mt-4">(2) 攻撃者は、署名オラクルに、メッセージ <InlineMath math="m_1 = 2" /> と <InlineMath math="m_2 = 3" /> の署名を問い合わせ、署名 <InlineMath math="\sigma_1, \sigma_2" /> を得る。そして、<InlineMath math="m^* = m_1 m_2 \bmod N" /> と <InlineMath math="\sigma^* = \sigma_1 \sigma_2 \bmod N" /> を出力する。</p>
                        <p>(1) より <InlineMath math="(m^*, \sigma^*)" /> は検証を通り、<InlineMath math="m^* = 6" /> は問い合わせていない。したがって、存在的偽造に成功しており、この方式は存在的偽造不可能でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="\ell" /> ビットのメッセージに対するランポート署名を、次のように定める。秘密鍵は <InlineMath math="2\ell" /> 個の乱数 <InlineMath math="x_{i, b}" />（<InlineMath math="1 \le i \le \ell,\ b \in \{0, 1\}" />）で、検証鍵は <InlineMath math="y_{i, b} = H(x_{i, b})" /> である。メッセージ <InlineMath math="m = m_1 \cdots m_\ell" /> の署名は <InlineMath math="(x_{1, m_1}, \dots, x_{\ell, m_\ell})" /> で、検証は各 <InlineMath math="H(\sigma_i) = y_{i, m_i}" /> を調べる。<InlineMath math="H" /> が一方向性関数であれば、1 つのメッセージの署名を見た後でも、別のメッセージの署名を偽造できる確率が無視できる関数であることを、帰着で証明せよ。すなわち、偽造者 <InlineMath math="F" />（成功確率 <InlineMath math="\varepsilon" />）から、<InlineMath math="H" /> の逆像を求める攻撃者を作り、その成功確率が <InlineMath math="\varepsilon / (2\ell)" /> 以上であることを示せ。（Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H" /> の逆像を求める攻撃者 <InlineMath math="B" /> は、入力 <InlineMath math="y = H(x)" />（<InlineMath math="x" /> は一様）を受け取り、次のように動く。</p>
                        <p>(1) 位置 <InlineMath math="i^* \in \{1, \dots, \ell\}" /> と、ビット <InlineMath math="b^* \in \{0, 1\}" /> を一様に選ぶ。</p>
                        <p>(2) <InlineMath math="(i, b) \ne (i^*, b^*)" /> については、自分で <InlineMath math="x_{i, b}" /> を一様に選んで <InlineMath math="y_{i, b} = H(x_{i, b})" /> を作り、<InlineMath math="y_{i^*, b^*} = y" /> とする。この検証鍵は、本物の鍵生成と同じ分布である。</p>
                        <p>(3) <InlineMath math="F" /> が署名を依頼するメッセージ <InlineMath math="m" /> について、<InlineMath math="m_{i^*} \ne b^*" /> であれば、署名 <InlineMath math="(x_{i, m_i})_i" /> は <InlineMath math="B" /> が作れる（<InlineMath math="x_{i^*, b^*}" /> は必要ない）。<InlineMath math="m_{i^*} = b^*" /> なら、<InlineMath math="B" /> は失敗として終了する。</p>
                        <p>(4) <InlineMath math="F" /> が、<InlineMath math="m' \ne m" /> と、検証を通る署名 <InlineMath math="\sigma'" /> を出力したとき、<InlineMath math="m'_{i^*} = b^*" /> であれば、<InlineMath math="\sigma'_{i^*}" /> は <InlineMath math="H(\sigma'_{i^*}) = y_{i^*, b^*} = y" /> を満たす。<InlineMath math="B" /> は <InlineMath math="\sigma'_{i^*}" /> を出力する。</p>
                        <p><InlineMath math="B" /> が成功する確率を見積もる。<InlineMath math="F" /> が成功したとき、<InlineMath math="m' \ne m" /> なので、<InlineMath math="m_j \ne m'_j" /> となる位置 <InlineMath math="j" /> が少なくとも 1 つある。<InlineMath math="i^*" /> は <InlineMath math="F" /> の動作と独立に選ばれるので、<InlineMath math="i^* = j" /> となる確率は <InlineMath math="1/\ell" /> 以上である。</p>
                        <p>そのうえで、<InlineMath math="b^* = m'_j" /> となる確率は 1/2 である（<InlineMath math="b^*" /> は <InlineMath math="F" /> の動作と独立で、検証鍵の分布に影響しない）。このとき、<InlineMath math="m_j \ne m'_j = b^*" /> となるので、(3) の条件も満たされ、(4) の条件も満たされる。したがって、<InlineMath math="B" /> の成功確率は <InlineMath math="\varepsilon \cdot \frac{1}{\ell} \cdot \frac12 = \varepsilon / (2\ell)" /> 以上である。</p>
                        <p><InlineMath math="H" /> が一方向性関数であれば、<InlineMath math="B" /> の成功確率は無視できる関数なので、<InlineMath math="\varepsilon" /> も無視できる関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
