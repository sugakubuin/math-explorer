import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_7_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>フェルマーの小定理の主張を述べよ。また、<InlineMath math="p = 11" />、<InlineMath math="a = 2" /> の場合に <InlineMath math="a^{p-1} \equiv 1 \pmod p" /> が成り立つことを直接計算で確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> を素数とする。<InlineMath math="p \nmid a" /> をみたす整数 <InlineMath math="a" /> について <InlineMath math="a^{p-1} \equiv 1 \pmod p" /> が成り立つ。また、すべての整数 <InlineMath math="a" /> について <InlineMath math="a^p \equiv a \pmod p" /> が成り立つ（Theorem 5.1-1）。</p>
                        <p className="mt-2"><InlineMath math="2^{10} = 1024 = 11 \times 93 + 1" /> なので、<InlineMath math="2^{10} \equiv 1 \pmod{11}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>ウィルソンの定理の主張を述べよ。また、<InlineMath math="n = 7" /> の場合に成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geq 2" /> を整数とする。<InlineMath math="n" /> が素数であるための必要十分条件は <InlineMath math="(n - 1)! \equiv -1 \pmod n" /> である（Theorem 5.2-1）。</p>
                        <p className="mt-2"><InlineMath math="6! = 720" /> であり、<InlineMath math="720 + 1 = 721 = 7 \times 103" /> なので、<InlineMath math="6! \equiv -1 \pmod 7" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>RSA 暗号の公開鍵と秘密鍵がどのように作られるかを述べよ。また、<InlineMath math="p = 3" />、<InlineMath math="q = 11" />、<InlineMath math="e = 3" /> のときの公開鍵と秘密鍵 <InlineMath math="d" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>異なる素数 <InlineMath math="p, q" /> を選んで <InlineMath math="n = pq" /> とし、<InlineMath math="(p - 1)(q - 1)" /> と互いに素な正の整数 <InlineMath math="e" /> を選ぶ。<InlineMath math="ed \equiv 1 \pmod{(p - 1)(q - 1)}" /> をみたす正の整数 <InlineMath math="d" /> を求め、<InlineMath math="(n, e)" /> を公開鍵、<InlineMath math="d" /> を秘密鍵とする（Definition 5.3-1）。</p>
                        <p className="mt-2"><InlineMath math="n = 33" />、<InlineMath math="(p - 1)(q - 1) = 2 \times 10 = 20" /> であり、<InlineMath math="\gcd(3, 20) = 1" /> である。<InlineMath math="3d \equiv 1 \pmod{20}" /> を解くと、<InlineMath math="3 \times 7 = 21 \equiv 1" /> より <InlineMath math="d = 7" /> である。公開鍵は <InlineMath math="(33, 3)" />、秘密鍵は <InlineMath math="7" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="3^{2026}" /> を <InlineMath math="13" /> で割った余りを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="13" /> は素数で <InlineMath math="13 \nmid 3" /> なので、フェルマーの小定理（Theorem 5.1-1）より <InlineMath math="3^{12} \equiv 1 \pmod{13}" /> である。<InlineMath math="2026 = 12 \times 168 + 10" /> なので</p>
                        <BlockMath math="3^{2026} = (3^{12})^{168} \cdot 3^{10} \equiv 3^{10} \pmod{13}" />
                        <p className="mt-2">である。さらに <InlineMath math="3^3 = 27 = 2 \times 13 + 1 \equiv 1 \pmod{13}" /> なので</p>
                        <BlockMath math="3^{10} = (3^3)^3 \cdot 3 \equiv 3 \pmod{13}" />
                        <p className="mt-2">である。求める余りは <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p>RSA 暗号の公開鍵 <InlineMath math="(n, e) = (33, 3)" /> と秘密鍵 <InlineMath math="d = 7" /> を用いて、平文 <InlineMath math="M = 4" /> を暗号化し、得られた暗号文を復号すると <InlineMath math="M" /> に戻ることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>暗号文は <InlineMath math="C = 4^3 \bmod 33 = 64 \bmod 33 = 31" /> である。</p>
                        <p className="mt-2">復号では <InlineMath math="31^7 \bmod 33" /> を計算する。<InlineMath math="31 \equiv -2 \pmod{33}" /> なので</p>
                        <BlockMath math="31^7 \equiv (-2)^7 = -128 = -132 + 4 \equiv 4 \pmod{33}" />
                        <p className="mt-2">であり、平文 <InlineMath math="M = 4" /> に戻る。これは Theorem 5.3-1 の主張の例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>反復二乗法を用いて <InlineMath math="5^{45} \bmod 23" /> を計算せよ。また、用いた掛け算の回数が <InlineMath math="2\lfloor \log_2 45 \rfloor" /> 以下であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="45 = 32 + 8 + 4 + 1" /> なので、2進法で <InlineMath math="45 = (101101)_2" /> であり、<InlineMath math="b_0 = b_2 = b_3 = b_5 = 1" />、<InlineMath math="b_1 = b_4 = 0" />、<InlineMath math="L = 5" /> である（Definition 5.4-1）。<InlineMath math="c_i \equiv 5^{2^i} \pmod{23}" /> を順に求めると</p>
                        <BlockMath math="\begin{aligned} c_0 &= 5, \quad c_1 = 25 \bmod 23 = 2, \quad c_2 = 4, \\ c_3 &= 16, \quad c_4 = 256 \bmod 23 = 3, \quad c_5 = 9 \end{aligned}" />
                        <p className="mt-2">である（<InlineMath math="256 = 23 \times 11 + 3" />）。<InlineMath math="b_i = 1" /> の <InlineMath math="c_i" /> を掛けると</p>
                        <BlockMath math="\begin{aligned} c_0 c_2 c_3 c_5 &= 5 \cdot 4 \cdot 16 \cdot 9 \equiv 20 \cdot 16 \cdot 9 \\ &= 320 \cdot 9 \equiv 21 \cdot 9 = 189 \equiv 5 \pmod{23} \end{aligned}" />
                        <p className="mt-2">である（<InlineMath math="320 = 23 \times 13 + 21" />、<InlineMath math="189 = 23 \times 8 + 5" />）。よって <InlineMath math="5^{45} \bmod 23 = 5" /> である。</p>
                        <p className="mt-2">掛け算は二乗が <InlineMath math="5" /> 回、<InlineMath math="c_i" /> どうしの積が <InlineMath math="3" /> 回の計 <InlineMath math="8" /> 回である。<InlineMath math="2^5 \leq 45 < 2^6" /> より <InlineMath math="\lfloor \log_2 45 \rfloor = 5" /> なので、Theorem 5.4-1 の上限は <InlineMath math="10" /> であり、確かに <InlineMath math="8 \leq 10" /> である。</p>
                        <p className="mt-2">検算として、フェルマーの小定理より <InlineMath math="5^{22} \equiv 1 \pmod{23}" /> なので <InlineMath math="5^{45} = (5^{22})^2 \cdot 5 \equiv 5" /> であり、結果と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>反復二乗法で <InlineMath math="2^{90} \bmod 91" /> を計算し、フェルマーテストにより <InlineMath math="91" /> が合成数であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="90 = 64 + 16 + 8 + 2 = (1011010)_2" /> である。<InlineMath math="c_i \equiv 2^{2^i} \pmod{91}" /> を求めると</p>
                        <BlockMath math="\begin{aligned} c_0 &= 2, \ c_1 = 4, \ c_2 = 16, \ c_3 \\ &= 256 - 182 = 74, \ c_4 = 74^2 \bmod 91 \\ &= 16, \ c_5 = 74, \ c_6 = 16 \end{aligned}" />
                        <p className="mt-2">である（<InlineMath math="74^2 = 5476 = 91 \times 60 + 16" />）。<InlineMath math="b_1 = b_3 = b_4 = b_6 = 1" /> なので</p>
                        <BlockMath math="2^{90} \equiv c_1 c_3 c_4 c_6 = 4 \cdot 74 \cdot 16 \cdot 16 \pmod{91}" />
                        <p className="mt-2">である。<InlineMath math="16 \cdot 16 = 256 \equiv 74" />、<InlineMath math="74 \cdot 74 \equiv 16" />、<InlineMath math="16 \cdot 4 = 64" /> なので、<InlineMath math="2^{90} \equiv 64 \pmod{91}" /> である。</p>
                        <p className="mt-2"><InlineMath math="91 \nmid 2" /> かつ <InlineMath math="2^{90} \not\equiv 1 \pmod{91}" /> なので、フェルマーテスト（Proposition 5.4-1）より <InlineMath math="91" /> は合成数である。実際 <InlineMath math="91 = 7 \times 13" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p>すべての整数 <InlineMath math="n" /> について、<InlineMath math="n^{13} - n" /> は <InlineMath math="2730" /> で割り切れることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="2730 = 2 \times 3 \times 5 \times 7 \times 13" /> である。<InlineMath math="p \in \{2, 3, 5, 7, 13\}" /> について <InlineMath math="p - 1 \in \{1, 2, 4, 6, 12\}" /> はすべて <InlineMath math="12" /> を割り切るので、<InlineMath math="12 = t(p - 1)" /> をみたす非負整数 <InlineMath math="t" /> がある。Lemma 5.3-1 より</p>
                        <BlockMath math="n^{13} = n^{1 + t(p-1)} \equiv n \pmod p" />
                        <p className="mt-2">であり、<InlineMath math="p \mid n^{13} - n" /> である。</p>
                        <p className="mt-2"><InlineMath math="2, 3, 5, 7, 13" /> は相異なる素数なので、2つずつ互いに素である。Proposition 2.4-3 をくり返し使う。<InlineMath math="2 \mid n^{13} - n" />、<InlineMath math="3 \mid n^{13} - n" />、<InlineMath math="\gcd(2, 3) = 1" /> より <InlineMath math="6 \mid n^{13} - n" /> である。<InlineMath math="\gcd(6, 5) = 1" /> より <InlineMath math="30 \mid n^{13} - n" />、<InlineMath math="\gcd(30, 7) = 1" /> より <InlineMath math="210 \mid n^{13} - n" />、<InlineMath math="\gcd(210, 13) = 1" /> より <InlineMath math="2730 \mid n^{13} - n" /> である。ここで、例えば <InlineMath math="\gcd(210, 13) = 1" /> は、<InlineMath math="13" /> の正の約数が <InlineMath math="1" /> と <InlineMath math="13" /> だけであり、<InlineMath math="210 = 13 \times 16 + 2" /> より <InlineMath math="13 \nmid 210" /> であることによる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="p" /> を <InlineMath math="4" /> で割って <InlineMath math="1" /> 余る素数とし、<InlineMath math="h = (p - 1)/2" /> とする。このとき</p>
                    <BlockMath math="(h!)^2 \equiv -1 \pmod p" />
                    <p className="mt-2">であることを証明せよ。特に、合同方程式 <InlineMath math="x^2 \equiv -1 \pmod p" /> は解をもつ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(p - 1)!" /> の因数を <InlineMath math="k" /> と <InlineMath math="p - k" />（<InlineMath math="k = 1, \ldots, h" />）の組に分けると、<InlineMath math="\{1, \ldots, p - 1\} = \{1, \ldots, h\} \cup \{p - h, \ldots, p - 1\}" /> であり、<InlineMath math="h + 1 = p - h" /> なので</p>
                        <BlockMath math="(p - 1)! = \prod_{k=1}^{h} k(p - k)" />
                        <p className="mt-2">である。<InlineMath math="p - k \equiv -k \pmod p" /> なので、Theorem 4.1-1 より</p>
                        <BlockMath math="(p - 1)! \equiv \prod_{k=1}^{h} k \cdot (-k) = (-1)^h (h!)^2 \pmod p" />
                        <p className="mt-2">である。<InlineMath math="p = 4m + 1" /> より <InlineMath math="h = 2m" /> は偶数なので <InlineMath math="(-1)^h = 1" /> である。ウィルソンの定理（Theorem 5.2-1）より <InlineMath math="(p - 1)! \equiv -1 \pmod p" /> なので、<InlineMath math="(h!)^2 \equiv -1 \pmod p" /> を得る。<InlineMath math="x = h!" /> が <InlineMath math="x^2 \equiv -1 \pmod p" /> の解である。</p>
                        <p className="mt-2">例えば <InlineMath math="p = 13" /> では <InlineMath math="h = 6" />、<InlineMath math="6! = 720 = 13 \times 55 + 5" /> であり、<InlineMath math="5^2 = 25 = 26 - 1 \equiv -1 \pmod{13}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="561 = 3 \times 11 \times 17" /> は合成数であるが、<InlineMath math="\gcd(a, 561) = 1" /> をみたすすべての整数 <InlineMath math="a" /> について <InlineMath math="a^{560} \equiv 1 \pmod{561}" /> が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p \in \{3, 11, 17\}" /> とする。<InlineMath math="\gcd(a, 561) = 1" /> より <InlineMath math="p \nmid a" /> なので、フェルマーの小定理（Theorem 5.1-1）より <InlineMath math="a^{p-1} \equiv 1 \pmod p" /> である。<InlineMath math="p - 1 \in \{2, 10, 16\}" /> について</p>
                        <BlockMath math="560 = 2 \times 280 = 10 \times 56 = 16 \times 35" />
                        <p className="mt-2">なので、<InlineMath math="a^{560} = (a^{p-1})^{560/(p-1)} \equiv 1 \pmod p" /> である。したがって <InlineMath math="3, 11, 17" /> はいずれも <InlineMath math="a^{560} - 1" /> を割り切る。これらは相異なる素数で2つずつ互いに素なので、Proposition 2.4-3 をくり返し使って <InlineMath math="3 \times 11 \times 17 = 561 \mid a^{560} - 1" /> を得る。</p>
                        <p className="mt-2">この結果は、<InlineMath math="561" /> が合成数であるにもかかわらず、<InlineMath math="561" /> と互いに素などの底 <InlineMath math="a" /> を使ってもフェルマーテスト（Proposition 5.4-1）では合成数と判定できないことを示している（§5.4 備考）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
