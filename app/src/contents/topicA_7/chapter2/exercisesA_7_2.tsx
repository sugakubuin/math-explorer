import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_7_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>擬似乱数生成器（PRG）の定義を述べよ。また、出力長が入力長より長いという条件が必要である理由を述べよ。（Definition 2.1-2）</p>
                    <ExerciseSolution>
                        <p>関数 <InlineMath math="G : \{0, 1\}^n \to \{0, 1\}^{\ell(n)}" /> が擬似乱数生成器であるとは、次の 2 つを満たすことである。</p>
                        <p>(1) <InlineMath math="G" /> は多項式時間で計算でき、<InlineMath math="\ell(n) > n" /> である。</p>
                        <p>(2) 一様に選んだ <InlineMath math="s \in \{0, 1\}^n" /> に対する <InlineMath math="G(s)" /> の分布と、一様に選んだ <InlineMath math="\{0, 1\}^{\ell(n)}" /> の元の分布が、確率的多項式時間の識別者に対して計算量的に識別不可能である。</p>
                        <p><InlineMath math="\ell(n) \le n" /> でよいとすると、恒等写像 <InlineMath math="G(s) = s" /> が (2) を満たしてしまう。これでは、短い鍵から長い乱数列を作るという目的が果たせないので、<InlineMath math="\ell(n) > n" /> が必要である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>ストリーム暗号で、鍵ストリーム <InlineMath math="z = 1010" /> を使って、平文 <InlineMath math="m_1 = 1100" /> と <InlineMath math="m_2 = 0101" /> を暗号化した（暗号文は平文と鍵ストリームのビットごとの XOR である）。2 つの暗号文 <InlineMath math="c_1, c_2" /> を求め、<InlineMath math="c_1 \oplus c_2" /> が <InlineMath math="m_1 \oplus m_2" /> に等しいことを確かめよ。（Proposition 2.2-1）</p>
                    <ExerciseSolution>
                        <p>ビットごとの XOR を計算すると、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} c_1 &= 1100 \oplus 1010 = 0110, \\ c_2 &= 0101 \oplus 1010 = 1111 \end{aligned}" />
                        <p>したがって、<InlineMath math="c_1 \oplus c_2 = 1001" /> である。一方、<InlineMath math="m_1 \oplus m_2 = 1100 \oplus 0101 = 1001" /> となり、一致する。同じ鍵ストリームを 2 回使うと、鍵ストリームが打ち消されて、平文の XOR が漏れる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>4 ビットのブロック暗号を <InlineMath math="E_k(x) = x + k \bmod 16" />（ブロックを 0 から 15 の整数とみなす）とし、<InlineMath math="k = 5" /> とする。同じ 2 つのブロック <InlineMath math="m_1 = m_2 = 7" /> からなる平文を、ECB モードと、初期ベクトル <InlineMath math="IV = 3" /> の CBC モードで暗号化し、ECB モードでは 2 つの暗号文ブロックが等しくなることと、CBC モードでは異なることを確かめよ。ブロックどうしの XOR は、4 ビットの 2 進数としての XOR である。（Definition 2.5-1、Definition 2.5-2）</p>
                    <ExerciseSolution>
                        <p>ECB モードでは、各ブロックを独立に暗号化する。<InlineMath math="E_5(7) = 12" /> なので、暗号文は <InlineMath math="(12, 12)" /> で、2 つのブロックは等しい。</p>
                        <p>CBC モードでは、<InlineMath math="c_0 = IV = 3" /> とし、<InlineMath math="c_i = E_k(m_i \oplus c_{i-1})" /> を計算する。</p>
                        <BlockMath math="\begin{aligned} c_1 &= E_5(7 \oplus 3) = E_5(4) = 9, \\ c_2 &= E_5(7 \oplus 9) = E_5(14) = 19 \bmod 16 = 3 \end{aligned}" />
                        <p>暗号文は <InlineMath math="(9, 3)" /> で、2 つのブロックは異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>8 ビットのブロックを、左右の 4 ビット <InlineMath math="(L, R)" /> に分け、ラウンド関数 <InlineMath math="f_i(R) = R + k_i \bmod 16" />（<InlineMath math="k_1 = 5,\ k_2 = 3" />）の 2 ラウンドのフェイステル構造で暗号化する。<InlineMath math="(L_0, R_0) = (10, 7)" /> を暗号化し、得られた暗号文を、逆の順に鍵を使って復号して元に戻ることを確かめよ。各ラウンドは <InlineMath math="(L_i, R_i) = (R_{i-1},\ L_{i-1} \oplus f_i(R_{i-1}))" /> である。（Definition 2.4-2、Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p>1 ラウンド目では、<InlineMath math="f_1(7) = 12" /> なので、次のようになる。</p>
                        <BlockMath math="(L_1, R_1) = (7,\ 10 \oplus 12) = (7, 6)" />
                        <p>2 ラウンド目では、<InlineMath math="f_2(6) = 9" /> なので、次のようになる。</p>
                        <BlockMath math="(L_2, R_2) = (6,\ 7 \oplus 9) = (6, 14)" />
                        <p>復号では、<InlineMath math="(L_{i-1}, R_{i-1}) = (R_i \oplus f_i(L_i),\ L_i)" /> を、<InlineMath math="i = 2, 1" /> の順に計算する。</p>
                        <BlockMath math="\begin{aligned} (L_1, R_1) &= (14 \oplus f_2(6),\ 6) = (14 \oplus 9,\ 6) = (7, 6), \\ (L_0, R_0) &= (6 \oplus f_1(7),\ 7) = (6 \oplus 12,\ 7) = (10, 7) \end{aligned}" />
                        <p>元の <InlineMath math="(10, 7)" /> に戻る。ラウンド関数 <InlineMath math="f_i" /> が逆写像をもたなくても復号できる点に注意する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>関数 <InlineMath math="G(s) = s \,\|\, (s_1 \oplus s_2 \oplus \cdots \oplus s_n)" />（<InlineMath math="s = s_1 s_2 \cdots s_n \in \{0, 1\}^n" /> の末尾に、全ビットの XOR を 1 ビット付ける）は、<InlineMath math="n" /> ビットを <InlineMath math="n + 1" /> ビットに伸ばす。この <InlineMath math="G" /> は擬似乱数生成器でないことを、優位性が <InlineMath math="1/2" /> の識別者を作って示せ。（Example 2.1-2）</p>
                    <ExerciseSolution>
                        <p>識別者 <InlineMath math="D" /> を次のように作る。入力 <InlineMath math="y = y_1 \cdots y_{n+1}" /> に対し、<InlineMath math="y_1 \oplus \cdots \oplus y_n = y_{n+1}" /> が成り立てば 1 を、そうでなければ 0 を出力する。</p>
                        <p><InlineMath math="y = G(s)" /> のとき、定義より常に <InlineMath math="y_{n+1} = y_1 \oplus \cdots \oplus y_n" /> なので、<InlineMath math="D" /> は常に 1 を出力する。</p>
                        <p><InlineMath math="y" /> が <InlineMath math="\{0, 1\}^{n+1}" /> から一様に選ばれたときは、最後のビット <InlineMath math="y_{n+1}" /> が、前の <InlineMath math="n" /> ビットの XOR に一致する確率は <InlineMath math="1/2" /> である。したがって、<InlineMath math="D" /> の優位性は次のとおりである。</p>
                        <BlockMath math="\left| 1 - \frac12 \right| = \frac12" />
                        <p>これは無視できる関数ではない。したがって、<InlineMath math="G" /> は擬似乱数生成器でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>ECB モードで暗号化する方式が、2 ブロックの平文に対して、盗聴者に対する安全性を満たさないことを示せ。すなわち、2 つの平文 <InlineMath math="m_0, m_1" /> を選んでチャレンジ暗号文を受け取り、どちらが暗号化されたかを確率 1 で当てる攻撃者を作れ。（Theorem 2.5-1）</p>
                    <ExerciseSolution>
                        <p>異なる 2 つのブロック <InlineMath math="x \ne y" /> を選び、<InlineMath math="m_0 = (x, x)" />、<InlineMath math="m_1 = (x, y)" /> とする。</p>
                        <p>チャレンジ暗号文 <InlineMath math="(c_1, c_2)" /> を受け取った攻撃者は、<InlineMath math="c_1 = c_2" /> なら 0 を、そうでなければ 1 を答える。</p>
                        <p>ECB モードでは、各ブロックを <InlineMath math="E_k" /> で独立に暗号化する。<InlineMath math="m_0" /> が暗号化されたとき、<InlineMath math="c_1 = c_2 = E_k(x)" /> である。<InlineMath math="m_1" /> が暗号化されたとき、<InlineMath math="E_k" /> は置換なので <InlineMath math="E_k(x) \ne E_k(y)" /> で、<InlineMath math="c_1 \ne c_2" /> である。したがって、攻撃者は確率 1 で当てる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>ブロック長 64 ビット、鍵長 56 ビットのブロック暗号 <InlineMath math="E" /> を二重にした <InlineMath math="c = E_{k_2}(E_{k_1}(m))" /> に対し、中間一致攻撃を行う。平文と暗号文の組を 1 組だけ知っているとき、<InlineMath math="E_{k_1}(m) = E_{k_2}^{-1}(c)" /> を満たす鍵の組 <InlineMath math="(k_1, k_2)" /> が、ランダムな関数のように振る舞うとして、平均で何組残るか求めよ。2 組の既知平文を使うと、何組残るか。（Proposition 2.4-2）</p>
                    <ExerciseSolution>
                        <p>鍵の組は <InlineMath math="2^{56} \cdot 2^{56} = 2^{112}" /> 通りある。中間値の 64 ビットが偶然一致する確率は <InlineMath math="2^{-64}" /> なので、1 組の既知平文で残る組の期待値は次のとおりである。</p>
                        <BlockMath math="2^{112} \cdot 2^{-64} = 2^{48}" />
                        <p>2 組の既知平文を使うと、2 組目でも 64 ビットが一致する必要があり、残る組の期待値は次のとおりである。</p>
                        <BlockMath math="2^{112} \cdot 2^{-128} = 2^{-16}" />
                        <p>したがって、2 組目で、偽の鍵の組はほぼ消え、真の鍵の組が見つかる。1 組では <InlineMath math="2^{48}" /> 組が残るので、候補を絞り込むために、2 組目の検査が必要である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>各ラウンド関数 <InlineMath math="f_1, \dots, f_r : \{0, 1\}^h \to \{0, 1\}^h" /> が任意の関数（逆写像をもたなくてもよい）であるとき、<InlineMath math="r" /> ラウンドのフェイステル構造 <InlineMath math="(L_i, R_i) = (R_{i-1},\ L_{i-1} \oplus f_i(R_{i-1}))" /> が、<InlineMath math="\{0, 1\}^{2h}" /> の置換であることを証明せよ。（Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p>1 ラウンドの写像 <InlineMath math="\Phi_i : (L, R) \mapsto (R,\ L \oplus f_i(R))" /> が全単射であることを示す。</p>
                        <p>写像 <InlineMath math="\Psi_i : (L', R') \mapsto (R' \oplus f_i(L'),\ L')" /> を考える。次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} \Psi_i(\Phi_i(L, R)) &= \Psi_i(R,\ L \oplus f_i(R)) \\ &= (L \oplus f_i(R) \oplus f_i(R),\ R) = (L, R) \end{aligned}" />
                        <p>同様に、<InlineMath math="\Phi_i(\Psi_i(L', R')) = \Phi_i(R' \oplus f_i(L'), L') = (L',\ R' \oplus f_i(L') \oplus f_i(L')) = (L', R')" /> である。したがって、<InlineMath math="\Phi_i" /> は逆写像 <InlineMath math="\Psi_i" /> をもつ全単射である。</p>
                        <p>フェイステル構造全体は、合成 <InlineMath math="\Phi_r \circ \cdots \circ \Phi_1" /> である。全単射の合成は全単射なので、これは置換である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>多項式時間で計算できる関数 <InlineMath math="G : \{0, 1\}^n \to \{0, 1\}^{\ell}" />（<InlineMath math="\ell > n" />）に対し、計算量に制限のない識別者 <InlineMath math="D" /> で、<InlineMath math="G(s)" />（<InlineMath math="s" /> は一様）と <InlineMath math="\{0, 1\}^{\ell}" /> の一様な元を、優位性 <InlineMath math="1/2" /> 以上で識別するものが存在することを証明せよ。（Proposition 2.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> の像を <InlineMath math="\mathrm{Im}(G) = \{G(s) \mid s \in \{0, 1\}^n\}" /> とする。<InlineMath math="|\mathrm{Im}(G)| \le 2^n" /> である。</p>
                        <p>識別者 <InlineMath math="D" /> を、入力 <InlineMath math="y" /> が <InlineMath math="\mathrm{Im}(G)" /> に属すれば 1 を、そうでなければ 0 を出力するものとする。計算量に制限がないので、すべての <InlineMath math="s" /> を試して像を調べることができる。</p>
                        <p><InlineMath math="y = G(s)" /> のとき、<InlineMath math="D" /> は常に 1 を出力する。<InlineMath math="y" /> が一様な元のとき、<InlineMath math="D" /> が 1 を出力する確率は、次のとおりである。</p>
                        <BlockMath math="\frac{|\mathrm{Im}(G)|}{2^{\ell}} \le \frac{2^n}{2^{\ell}} = 2^{n - \ell} \le \frac12" />
                        <p>したがって、<InlineMath math="D" /> の優位性は <InlineMath math="1 - 2^{n - \ell} \ge 1/2" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>共通鍵暗号方式の選択平文攻撃（CPA）に対する安全性を、次のゲームで定める。攻撃者は、暗号化オラクル <InlineMath math="\mathrm{Enc}_k(\cdot)" /> に自由に問い合わせられる。その後、同じ長さの 2 つの平文 <InlineMath math="m_0, m_1" /> を選び、ランダムなビット <InlineMath math="b" /> に対する <InlineMath math="\mathrm{Enc}_k(m_b)" /> を受け取り、<InlineMath math="b" /> を当てる。当てる確率が <InlineMath math="1/2" /> より無視できない量だけ大きいとき、この方式は CPA 安全でない。暗号化アルゴリズム <InlineMath math="\mathrm{Enc}_k" /> が決定的（同じ <InlineMath math="k, m" /> に対して常に同じ暗号文を返す）であれば、CPA 安全でないことを証明せよ。（Definition 2.3-3、Example 2.3-4）</p>
                    <ExerciseSolution>
                        <p>攻撃者 <InlineMath math="A" /> を次のように作る。</p>
                        <p>(1) 異なる 2 つの平文 <InlineMath math="m_0 \ne m_1" /> を選ぶ（同じ長さのもの）。</p>
                        <p>(2) 暗号化オラクルに <InlineMath math="m_0" /> を問い合わせ、暗号文 <InlineMath math="c_0" /> を得る。</p>
                        <p>(3) <InlineMath math="m_0, m_1" /> をチャレンジとして送り、暗号文 <InlineMath math="c^*" /> を受け取る。</p>
                        <p>(4) <InlineMath math="c^* = c_0" /> なら <InlineMath math="b = 0" /> と、そうでなければ <InlineMath math="b = 1" /> と答える。</p>
                        <p><InlineMath math="b = 0" /> のとき、<InlineMath math="c^* = \mathrm{Enc}_k(m_0)" /> で、暗号化が決定的なので <InlineMath math="c^* = c_0" /> となり、<InlineMath math="A" /> は 0 と答えて正しい。</p>
                        <p><InlineMath math="b = 1" /> のとき、<InlineMath math="c^* = \mathrm{Enc}_k(m_1)" /> である。もし <InlineMath math="c^* = c_0" /> なら、<InlineMath math="\mathrm{Enc}_k(m_1) = \mathrm{Enc}_k(m_0)" /> となるが、正確性（暗号化は単射）より <InlineMath math="m_0 = m_1" /> となって矛盾する。したがって、<InlineMath math="c^* \ne c_0" /> で、<InlineMath math="A" /> は 1 と答えて正しい。</p>
                        <p>以上より、<InlineMath math="A" /> は確率 1 で <InlineMath math="b" /> を当てる。優位性は <InlineMath math="1/2" /> で、無視できる関数でないので、この方式は CPA 安全でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
