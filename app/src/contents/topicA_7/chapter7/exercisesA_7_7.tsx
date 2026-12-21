import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_7_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p>格子の基底 <InlineMath math="\mathbf{b}_1 = (5, 1),\ \mathbf{b}_2 = (13, 3)" /> と、<InlineMath math="\mathbf{c}_1 = (1, 1),\ \mathbf{c}_2 = (-1, 1)" /> が、同じ格子の基底であるとする。それぞれの基底が作る行列の行列式の絶対値を求め、等しいことを確かめよ。（Definition 7.1-1、Proposition 7.1-1）</p>
                    <ExerciseSolution>
                        <p>格子の行列式は、基底ベクトルを並べた行列の行列式の絶対値である。</p>
                        <BlockMath math="\begin{aligned} \left| \det \begin{pmatrix} 5 & 1 \\ 13 & 3 \end{pmatrix} \right| &= |15 - 13| = 2, \\ \left| \det \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix} \right| &= |1 + 1| = 2 \end{aligned}" />
                        <p>2 つの値は等しい。基底を取り替えても、格子の行列式は変わらない（Proposition 7.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>4 枚の葉 <InlineMath math="3, 9, 4, 6" /> のマークル木を、ハッシュ関数 <InlineMath math="h(a, b) = 5a + b \bmod 17" /> で作る。根の値を求め、葉 4 の認証パス（検証に必要な兄弟の値）を求めよ。（Definition 7.5-2、Example 7.5-2）</p>
                    <ExerciseSolution>
                        <p>葉の親は、<InlineMath math="h(3, 9) = 15 + 9 = 24 \equiv 7" /> と <InlineMath math="h(4, 6) = 20 + 6 = 26 \equiv 9" /> である。根は <InlineMath math="h(7, 9) = 35 + 9 = 44 \equiv 10" /> である。</p>
                        <p>葉 4 の認証パスは、同じ親をもつ兄弟の葉 6（右の兄弟）と、親 <InlineMath math="9" /> の兄弟 <InlineMath math="7" />（左の兄弟）である。検証では、<InlineMath math="h(4, 6) = 9" /> を計算し、次に <InlineMath math="h(7, 9) = 10" /> を計算して、根と一致するかを調べる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>法 <InlineMath math="q = 17" />、次元 <InlineMath math="n = 2" /> で、秘密ベクトル <InlineMath math="\mathbf{s} = (3, 5)" /> の LWE の標本を作る。<InlineMath math="\mathbf{a} = (4, 1)" /> に対し、誤差 <InlineMath math="e = -1" /> のとき、<InlineMath math="b = \langle \mathbf{a}, \mathbf{s} \rangle + e \bmod 17" /> を求めよ。（Definition 7.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle \mathbf{a}, \mathbf{s} \rangle = 4 \cdot 3 + 1 \cdot 5 = 17 \equiv 0" /> である。<InlineMath math="e = -1" /> を加えて、<InlineMath math="b = -1 \equiv 16 \pmod{17}" /> を得る。</p>
                        <p>したがって、標本は <InlineMath math="(\mathbf{a}, b) = ((4, 1), 16)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p>格子の基底 <InlineMath math="\mathbf{b}_1 = (3, 1),\ \mathbf{b}_2 = (7, 3)" /> に、ラグランジュ＝ガウスの簡約を適用して、簡約された基底を求めよ。各ステップで、<InlineMath math="\mathbf{b}_2" /> から <InlineMath math="\mathbf{b}_1" /> の整数倍を引き、短いほうを <InlineMath math="\mathbf{b}_1" /> とする。（Theorem 7.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="|\mathbf{b}_1|^2 = 10" />、<InlineMath math="\langle \mathbf{b}_2, \mathbf{b}_1 \rangle = 21 + 3 = 24" /> より、<InlineMath math="\mu = 24/10 = 2.4" /> で、最も近い整数は 2 である。<InlineMath math="\mathbf{b}_2 - 2\mathbf{b}_1 = (1, 1)" /> となり、その長さの 2 乗は 2 で、<InlineMath math="\mathbf{b}_1" /> の 10 より小さい。したがって、2 つのベクトルを入れ替えて、<InlineMath math="\mathbf{b}_1 = (1, 1),\ \mathbf{b}_2 = (3, 1)" /> とする。</p>
                        <p>次に、<InlineMath math="\langle \mathbf{b}_2, \mathbf{b}_1 \rangle = 4" />、<InlineMath math="|\mathbf{b}_1|^2 = 2" /> より、<InlineMath math="\mu = 2" /> である。<InlineMath math="\mathbf{b}_2 - 2\mathbf{b}_1 = (1, -1)" /> で、その長さの 2 乗は 2 で、<InlineMath math="\mathbf{b}_1" /> と同じである。入れ替えは起きない。</p>
                        <p>最後に、<InlineMath math="\langle (1, -1), (1, 1) \rangle = 0" /> なので、<InlineMath math="\mu = 0" /> で、操作は終了する。簡約された基底は <InlineMath math="(1, 1),\ (1, -1)" /> である。行列式は、元の基底で <InlineMath math="|9 - 7| = 2" />、簡約後で <InlineMath math="|-1 - 1| = 2" /> で、等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>法 <InlineMath math="q = 17" />、次元 <InlineMath math="n = 2" /> の LWE で、秘密ベクトル <InlineMath math="\mathbf{s} = (s_1, s_2)" /> について、標本 <InlineMath math="((1, 2), b_1)" /> と <InlineMath math="((2, 1), b_2)" /> が得られた。(1) <InlineMath math="b_1 = 13,\ b_2 = 11" />（誤差なし）のとき、連立方程式を解いて <InlineMath math="\mathbf{s}" /> を求めよ。(2) 1 つ目の標本に誤差 <InlineMath math="e_1 = 1" /> が入り、<InlineMath math="b_1 = 14" /> になったとき、同じ手順で得られる解を求め、誤差があると解がずれることを確かめよ。（Proposition 7.2-1、Example 7.2-3）</p>
                    <ExerciseSolution>
                        <p>(1) 方程式は <InlineMath math="s_1 + 2s_2 = 13" /> と <InlineMath math="2s_1 + s_2 = 11" /> である。1 つ目から <InlineMath math="s_1 = 13 - 2s_2" /> を 2 つ目に代入すると、<InlineMath math="26 - 4s_2 + s_2 = 11" />、すなわち <InlineMath math="-3s_2 \equiv -15 \pmod{17}" /> となる。<InlineMath math="3" /> は 17 を法として逆元をもつので、<InlineMath math="s_2 = 5" /> で、<InlineMath math="s_1 = 13 - 10 = 3" /> である。したがって、<InlineMath math="\mathbf{s} = (3, 5)" /> である。</p>
                        <p className="mt-4">(2) 方程式は <InlineMath math="s_1 + 2s_2 = 14" /> と <InlineMath math="2s_1 + s_2 = 11" /> になる。<InlineMath math="s_1 = 14 - 2s_2" /> を代入すると、<InlineMath math="28 - 3s_2 \equiv 11" />、すなわち <InlineMath math="3s_2 \equiv 17 \equiv 0 \pmod{17}" /> である。したがって、<InlineMath math="s_2 = 0" />、<InlineMath math="s_1 = 14" /> である。</p>
                        <p>得られた解 <InlineMath math="(14, 0)" /> は、本当の秘密 <InlineMath math="(3, 5)" /> とまったく違う。誤差が 1 つ入っただけで、連立方程式の解が大きくずれるので、誤差のある場合は、ガウスの消去法では秘密を求められない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p>LWE 公開鍵暗号（<InlineMath math="q = 101" />、<InlineMath math="n = 2" />）で、秘密鍵が <InlineMath math="\mathbf{s} = (4, 9)" /> である。暗号文 <InlineMath math="(\mathbf{u}, v) = ((18, 9), 9)" /> を復号せよ。復号は、<InlineMath math="d = v - \langle \mathbf{s}, \mathbf{u} \rangle \bmod q" /> を計算し、<InlineMath math="d" /> が <InlineMath math="0" /> と <InlineMath math="\lfloor q/2 \rfloor = 50" /> のどちらに近いかで、平文ビットを決める。（Definition 7.3-1、Example 7.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\langle \mathbf{s}, \mathbf{u} \rangle = 4 \cdot 18 + 9 \cdot 9 = 72 + 81 = 153 \equiv 52 \pmod{101}" /> である。したがって、次を得る。</p>
                        <BlockMath math="d = 9 - 52 = -43 \equiv 58 \pmod{101}" />
                        <p><InlineMath math="d = 58" /> は、<InlineMath math="0" /> までの距離が <InlineMath math="\min(58, 101 - 58) = 43" />、<InlineMath math="50" /> までの距離が <InlineMath math="8" /> である。<InlineMath math="50" /> に近いので、平文ビットは <InlineMath math="\mu = 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>法 <InlineMath math="q = 17" />、<InlineMath math="n = 4" /> の環 <InlineMath math="\mathbb{F}_{17}[x]/(x^4 + 1)" /> で、<InlineMath math="2, 8, 9, 15" /> が <InlineMath math="x^4 + 1" /> の根であることを確かめよ。そのうえで、<InlineMath math="f = 1 + 2x" /> と <InlineMath math="g = 3 + x^3" /> を、これら 4 点で評価して（数論変換）、各点での積から、積 <InlineMath math="fg \bmod (x^4 + 1)" /> の評価値を求め、<InlineMath math="fg \bmod (x^4 + 1) = 1 + 6x + x^3" /> の評価値と一致することを確かめよ。（Theorem 7.4-1、Example 7.4-3）</p>
                    <ExerciseSolution>
                        <p>4 乗を計算する。<InlineMath math="2^4 = 16,\ 8^4 = 4096 = 240 \cdot 17 + 16,\ 9^4 = 6561 = 385 \cdot 17 + 16,\ 15^4 = 50625 = 2977 \cdot 17 + 16" /> で、いずれも <InlineMath math="16 \equiv -1 \pmod{17}" /> である。したがって、<InlineMath math="r^4 + 1 \equiv 0" /> となり、4 つとも根である。</p>
                        <p>点 <InlineMath math="r = 2, 8, 15, 9" /> での値を、<InlineMath math="f, g" /> について計算する。</p>
                        <BlockMath math="\begin{aligned} f(r) &= 1 + 2r = 5,\ 17,\ 31,\ 19 \equiv 5,\ 0,\ 14,\ 2, \\ g(r) &= 3 + r^3 = 11,\ 515,\ 3378,\ 732 \equiv 11,\ 5,\ 12,\ 1 \end{aligned}" />
                        <p>各点での積は、<InlineMath math="5 \cdot 11 = 55 \equiv 4" />、<InlineMath math="0 \cdot 5 = 0" />、<InlineMath math="14 \cdot 12 = 168 \equiv 15" />、<InlineMath math="2 \cdot 1 = 2" /> で、<InlineMath math="(4, 0, 15, 2)" /> である。</p>
                        <p>一方、<InlineMath math="fg = 3 + 6x + x^3 + 2x^4" /> で、<InlineMath math="x^4 \equiv -1" /> より <InlineMath math="fg \equiv 1 + 6x + x^3" /> である。これを各点で評価すると、<InlineMath math="r = 2" /> で <InlineMath math="1 + 12 + 8 = 21 \equiv 4" />、<InlineMath math="r = 8" /> で <InlineMath math="1 + 48 + 512 = 561 = 33 \cdot 17 \equiv 0" />、<InlineMath math="r = 15" /> で <InlineMath math="1 + 90 + 3375 = 3466 \equiv 15" />、<InlineMath math="r = 9" /> で <InlineMath math="1 + 54 + 729 = 784 \equiv 2" /> となり、<InlineMath math="(4, 0, 15, 2)" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="n \times n" /> の可逆な実行列 <InlineMath math="B, B'" /> の行ベクトルが、同じ格子 <InlineMath math="L \subset \mathbb{Z}^n" /> の基底であるとき、<InlineMath math="|\det B| = |\det B'|" /> が成り立つことを証明せよ。（Proposition 7.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="B'" /> の各行は <InlineMath math="L" /> の元なので、<InlineMath math="B" /> の行の整数係数の線形結合で書ける。したがって、整数行列 <InlineMath math="U" /> が存在して、<InlineMath math="B' = UB" /> となる。同様に、<InlineMath math="B" /> の各行は <InlineMath math="B'" /> の行の整数結合なので、整数行列 <InlineMath math="V" /> が存在して、<InlineMath math="B = VB'" /> となる。</p>
                        <p>これらから、<InlineMath math="B = VUB" /> を得る。<InlineMath math="B" /> は可逆なので、右から <InlineMath math="B^{-1}" /> を掛けて、<InlineMath math="VU = I" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="\det V \cdot \det U = \det I = 1" />
                        <p><InlineMath math="U, V" /> は整数行列なので、<InlineMath math="\det U, \det V" /> は整数である。積が 1 になる整数は <InlineMath math="\pm 1" /> だけなので、<InlineMath math="\det U = \pm 1" /> である。</p>
                        <p>したがって、<InlineMath math="|\det B'| = |\det U| \cdot |\det B| = |\det B|" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>素数 <InlineMath math="q" /> と、<InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="m \times n" /> 行列 <InlineMath math="A" />（<InlineMath math="m \ge n" />）で、階数が <InlineMath math="n" /> であるものを考える。<InlineMath math="\mathbf{b} = A\mathbf{s}" />（誤差なし）が与えられたとき、<InlineMath math="\mathbf{s} \in \mathbb{F}_q^n" /> が一意に決まり、ガウスの消去法で <InlineMath math="O(mn^2)" /> 回の体の演算で求まることを証明せよ。（Proposition 7.2-1）</p>
                    <ExerciseSolution>
                        <p>一意性: <InlineMath math="A\mathbf{s} = A\mathbf{s}'" /> とすると、<InlineMath math="A(\mathbf{s} - \mathbf{s}') = \mathbf{0}" /> である。<InlineMath math="A" /> の階数が <InlineMath math="n" /> なので、<InlineMath math="A" /> の核は <InlineMath math="\{\mathbf{0}\}" /> で、<InlineMath math="\mathbf{s} = \mathbf{s}'" /> である。</p>
                        <p>計算量: 拡大係数行列 <InlineMath math="(A \mid \mathbf{b})" /> に、ガウスの消去法を行う。<InlineMath math="q" /> が素数なので、<InlineMath math="\mathbb{F}_q" /> は体で、0 でない元は逆元をもつ。階数が <InlineMath math="n" /> なので、各列に主成分（ピボット）が見つかる。第 <InlineMath math="j" /> 列を使う掃き出しは、<InlineMath math="O(m)" /> 本の行について、長さ <InlineMath math="O(n)" /> の行演算をするので、<InlineMath math="O(mn)" /> 回の演算である。これを <InlineMath math="n" /> 列について行うので、全体で <InlineMath math="O(mn^2)" /> 回の演算である。掃き出し後、上の <InlineMath math="n" /> 行から <InlineMath math="\mathbf{s}" /> が読み取れる。</p>
                        <p>したがって、誤差がなければ、LWE の秘密は、多項式時間で求まる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>LWE 公開鍵暗号を次のように定める。公開鍵は <InlineMath math="(A, \mathbf{b})" />（<InlineMath math="A \in \mathbb{Z}_q^{m \times n}" />、<InlineMath math="\mathbf{b} = A\mathbf{s} + \mathbf{e}" />）、秘密鍵は <InlineMath math="\mathbf{s}" /> である。ビット <InlineMath math="\mu" /> の暗号化は、<InlineMath math="\mathbf{s}'" /> と誤差 <InlineMath math="\mathbf{e}', e''" /> を選び、<InlineMath math="\mathbf{u} = A^{\mathsf{T}} \mathbf{s}' + \mathbf{e}'" />、<InlineMath math="v = \mathbf{b}^{\mathsf{T}} \mathbf{s}' + e'' + \mu \lfloor q/2 \rfloor" /> とする。復号は <InlineMath math="d = v - \langle \mathbf{s}, \mathbf{u} \rangle" /> を計算し、<InlineMath math="0" /> と <InlineMath math="\lfloor q/2 \rfloor" /> のどちらに近いかで <InlineMath math="\mu" /> を決める。<InlineMath math="E = \langle \mathbf{e}, \mathbf{s}' \rangle + e'' - \langle \mathbf{s}, \mathbf{e}' \rangle" /> が <InlineMath math="|E| < q/4" /> を満たす（<InlineMath math="E" /> を <InlineMath math="-q/2 < E \le q/2" /> の代表元で表す）とき、正しく復号できることを証明せよ。（Theorem 7.3-1）</p>
                    <ExerciseSolution>
                        <p>まず、<InlineMath math="d" /> を計算する。<InlineMath math="\mathbf{b}^{\mathsf{T}} = \mathbf{s}^{\mathsf{T}} A^{\mathsf{T}} + \mathbf{e}^{\mathsf{T}}" /> を使う。</p>
                        <BlockMath math="\begin{aligned} d &= v - \mathbf{s}^{\mathsf{T}} \mathbf{u} \\ &= (\mathbf{s}^{\mathsf{T}} A^{\mathsf{T}} + \mathbf{e}^{\mathsf{T}}) \mathbf{s}' + e'' + \mu \lfloor q/2 \rfloor \\ &\quad - \mathbf{s}^{\mathsf{T}} (A^{\mathsf{T}} \mathbf{s}' + \mathbf{e}') \end{aligned}" />
                        <p><InlineMath math="\mathbf{s}^{\mathsf{T}} A^{\mathsf{T}} \mathbf{s}'" /> が打ち消し合うので、次のようになる。</p>
                        <BlockMath math="d = \langle \mathbf{e}, \mathbf{s}' \rangle + e'' - \langle \mathbf{s}, \mathbf{e}' \rangle + \mu \lfloor q/2 \rfloor = E + \mu \lfloor q/2 \rfloor" />
                        <p><InlineMath math="\mu = 0" /> のとき、<InlineMath math="d \equiv E" /> で、<InlineMath math="|E| < q/4" /> なので、<InlineMath math="d" /> は <InlineMath math="0" /> までの距離が <InlineMath math="q/4" /> 未満で、<InlineMath math="\lfloor q/2 \rfloor" /> までの距離は <InlineMath math="q/4" /> より大きい。</p>
                        <p><InlineMath math="\mu = 1" /> のとき、<InlineMath math="d \equiv E + \lfloor q/2 \rfloor" /> で、<InlineMath math="\lfloor q/2 \rfloor" /> までの距離が <InlineMath math="|E| < q/4" /> である。<InlineMath math="0" /> までの距離は、<InlineMath math="q/4" /> より大きい。</p>
                        <p>したがって、どちらの場合も、近いほうを選べば、正しい <InlineMath math="\mu" /> が復元される。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
