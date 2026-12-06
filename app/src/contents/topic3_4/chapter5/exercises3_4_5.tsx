import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_4_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>長さ <InlineMath math="N = 4" /> の列の DFT <InlineMath math="\displaystyle X_k = \sum_{n=0}^{3}x_n\omega_4^{nk}" />（<InlineMath math="\omega_4 = e^{-2\pi i/4} = -i" />）を、次の列について求めよ。</p>
                    <p>(1) <InlineMath math="x = (1, -1, 1, -1)" /></p>
                    <p>(2) <InlineMath math="x = (1, i, -1, -i)" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="x_n = (-1)^n = \omega_4^{2n}" /> なので <InlineMath math="\displaystyle X_k = \sum_n\omega_4^{n(k+2)}" /> である。1の冪根の和（Lemma 5.1-1）より、これは <InlineMath math="k + 2" /> が 4 の倍数のとき 4、それ以外は 0 である。よって <InlineMath math="X = (0, 0, 4, 0)" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="x_n = i^n = \omega_4^{-n}" /> なので <InlineMath math="\displaystyle X_k = \sum_n\omega_4^{n(k-1)}" /> であり、<InlineMath math="X = (0, 4, 0, 0)" /> である。</p>
                        <p className="mt-4">どちらも単一の周波数の列（<InlineMath math="(-1)^n" /> は周波数 2、<InlineMath math="i^n = e^{2\pi in/4}" /> は周波数 1）であり、DFT はその周波数だけに値を持つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p><InlineMath math="N = 3" />、<InlineMath math="\omega_3 = e^{-2\pi i/3}" /> とする。列 <InlineMath math="x = (1, 2, 0)" /> の DFT を求め、<InlineMath math="X_2 = \overline{X_1}" /> とパーセバルの等式 <InlineMath math="\sum|x_n|^2 = \frac{1}{3}\sum|X_k|^2" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega_3 = -\frac{1}{2} - \frac{\sqrt{3}}{2}i" />、<InlineMath math="\omega_3^2 = \overline{\omega_3} = -\frac{1}{2} + \frac{\sqrt{3}}{2}i" /> である。</p>
                        <BlockMath math="\begin{aligned} X_0 &= 1 + 2 = 3 \\ X_1 &= 1 + 2\omega_3 = -\sqrt{3}\,i \\ X_2 &= 1 + 2\omega_3^2 = \sqrt{3}\,i \end{aligned}" />
                        <p>である。実数列なので <InlineMath math="X_2 = \overline{X_1}" /> となっている（Proposition 5.2-1 (3)）。左辺は <InlineMath math="1 + 4 = 5" />、右辺は <InlineMath math="\frac{1}{3}(9 + 3 + 3) = 5" /> であり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>(1) <InlineMath math="N = 4" /> と <InlineMath math="N = 16" /> のビット反転順序を求めよ。</p>
                    <p>(2) <InlineMath math="N = 4096" /> のとき、DFT の直接計算の乗算回数 <InlineMath math="N^2" /> と、FFT の乗算回数 <InlineMath math="\frac{N}{2}\log_2N" /> を比べよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="N = 4" />：<InlineMath math="0 = (00)_2, 1 = (01)_2, 2 = (10)_2, 3 = (11)_2" /> の桁を反転して <InlineMath math="0, 2, 1, 3" /> である。</p>
                        <p><InlineMath math="N = 16" />：4桁の2進数を反転すると</p>
                        <BlockMath math="0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15" />
                        <p>である（たとえば <InlineMath math="1 = (0001)_2 \mapsto (1000)_2 = 8" />、<InlineMath math="3 = (0011)_2 \mapsto (1100)_2 = 12" />）。</p>
                        <p className="mt-4">(2) <InlineMath math="N = 2^{12}" /> なので、直接計算は <InlineMath math="2^{24} = 16777216" /> 回、FFT は <InlineMath math="2^{11}\times 12 = 24576" /> 回である。比は <InlineMath math="2^{13}/12 \approx 683" /> 倍である（Theorem 5.3-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="N = 4" />、<InlineMath math="x = (1, 2, 0, 0)" />、<InlineMath math="h = (1, 1, 1, 0)" /> とする。循環畳み込み <InlineMath math="\displaystyle (x \circledast h)_n = \sum_{m=0}^{3}x_mh_{(n-m) \bmod 4}" /> を直接計算し、その DFT が成分ごとの積 <InlineMath math="X_kH_k" /> に一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_0 = 1" />、<InlineMath math="x_1 = 2" /> の項だけが残るので <InlineMath math="(x \circledast h)_n = h_n + 2h_{n-1}" /> であり、</p>
                        <BlockMath math="\begin{aligned} x \circledast h &= (h_0 + 2h_3,\ h_1 + 2h_0,\ h_2 + 2h_1,\ h_3 + 2h_2) \\ &= (1, 3, 3, 2) \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><InlineMath math="X_k = 1 + 2(-i)^k" /> より <InlineMath math="X = (3, 1 - 2i, -1, 1 + 2i)" />、<InlineMath math="H_k = 1 + (-i)^k + (-1)^k" /> より <InlineMath math="H = (3, -i, 1, i)" /> である。成分ごとの積は</p>
                        <BlockMath math="(X_kH_k) = (9,\ -2 - i,\ -1,\ -2 + i)" />
                        <p>である。一方 <InlineMath math="(1, 3, 3, 2)" /> の DFT は</p>
                        <BlockMath math="\begin{aligned} &(1 + 3 + 3 + 2,\ 1 - 3i - 3 + 2i, \\ &\quad 1 - 3 + 3 - 2,\ 1 + 3i - 3 - 2i) = (9, -2 - i, -1, -2 + i) \end{aligned}" />
                        <p>であり、一致する（Theorem 5.2-1）。なお <InlineMath math="(1 + 2t)(1 + t + t^2) = 1 + 3t + 3t^2 + 2t^3" /> であり、<InlineMath math="N = 4 \ge 1 + 2 + 1" /> なので循環畳み込みは線形畳み込みに一致している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="1 \le L \le N - 1" /> とし、<InlineMath math="0 \le n \le L - 1" /> で <InlineMath math="x_n = 1" />、それ以外で <InlineMath math="x_n = 0" /> となる長さ <InlineMath math="N" /> の列を考える。</p>
                    <p>(1) <InlineMath math="1 \le k \le N - 1" /> で <InlineMath math="|X_k| = \left|\frac{\sin(\pi kL/N)}{\sin(\pi k/N)}\right|" /> を示せ。</p>
                    <p>(2) パーセバルの等式を用いて、次を示せ。</p>
                    <BlockMath math="\sum_{k=1}^{N-1}\frac{\sin^2(\pi kL/N)}{\sin^2(\pi k/N)} = L(N - L)" />
                    <p>(3) <InlineMath math="N = 4" />、<InlineMath math="L = 2" /> で (2) を確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="r = \omega_N^k \neq 1" /> なので、等比数列の和から <InlineMath math="X_k = (1 - r^L)/(1 - r)" /> である。<InlineMath math="|1 - e^{-i\theta}| = 2|\sin(\theta/2)|" /> を <InlineMath math="\theta = 2\pi kL/N" /> と <InlineMath math="\theta = 2\pi k/N" /> に使えばよい。</p>
                        <p className="mt-4">(2) <InlineMath math="X_0 = L" /> であり、<InlineMath math="\displaystyle \sum_n|x_n|^2 = L" /> なので、Theorem 5.2-2 より</p>
                        <BlockMath math="L^2 + \sum_{k=1}^{N-1}|X_k|^2 = NL" />
                        <p>である。(1) を代入すれば主張を得る。</p>
                        <p className="mt-4">(3) <InlineMath math="k = 1, 2, 3" /> の項は <InlineMath math="\frac{1}{1/2} = 2" />、<InlineMath math="0" />、<InlineMath math="2" /> であり、和は <InlineMath math="4 = 2\cdot(4 - 2)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>次の関数を <InlineMath math="N = 4" /> 点で標本化する（<InlineMath math="x_n = f(\pi n/2)" />）。</p>
                    <BlockMath math="f(x) = \frac{1}{1 - \frac{1}{2}e^{ix}} = \sum_{m=0}^{\infty}2^{-m}e^{imx}" />
                    <p>(1) エイリアシング公式 <InlineMath math="\displaystyle X_k/N = \sum_jc_{k+jN}" /> を用いて、<InlineMath math="X_k/4" />（<InlineMath math="k = 0, 1, 2, 3" />）を求めよ。</p>
                    <p>(2) <InlineMath math="k = 0" /> について、標本値から直接 <InlineMath math="X_0/4" /> を計算して (1) と比べよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="c_m = 2^{-m}" />（<InlineMath math="m \ge 0" />）、<InlineMath math="c_m = 0" />（<InlineMath math="m < 0" />）であり、<InlineMath math="\sum|c_m| = 2 < \infty" /> なので Proposition 5.4-2 が使える。<InlineMath math="0 \le k \le 3" /> で <InlineMath math="k + 4j \ge 0" /> となるのは <InlineMath math="j \ge 0" /> なので</p>
                        <BlockMath math="\frac{X_k}{4} = \sum_{j=0}^{\infty}2^{-k-4j} = \frac{2^{-k}}{1 - 1/16} = \frac{16}{15}\cdot 2^{-k}" />
                        <p>である。真の係数 <InlineMath math="c_k = 2^{-k}" /> との相対誤差は <InlineMath math="1/15" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="f(0) = 2" />、<InlineMath math="f(\pi) = 2/3" />、<InlineMath math="f(\pi/2) = \frac{1}{1 - i/2} = \frac{4}{5}\big(1 + \frac{i}{2}\big)" />、<InlineMath math="f(3\pi/2) = \frac{4}{5}\big(1 - \frac{i}{2}\big)" /> なので</p>
                        <BlockMath math="\frac{X_0}{4} = \frac{1}{4}\Big(2 + \frac{2}{3} + \frac{8}{5}\Big) = \frac{1}{4}\cdot\frac{64}{15} = \frac{16}{15}" />
                        <p>であり、(1) と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>整数の積 <InlineMath math="12 \times 34" /> を、係数列 <InlineMath math="a = (2, 1, 0, 0)" />、<InlineMath math="b = (4, 3, 0, 0)" />（下の桁から並べ、長さ 4 にゼロ詰めしたもの）の DFT、成分ごとの積、逆 DFT によって計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega_4 = -i" /> より <InlineMath math="A_k = 2 + (-i)^k" />、<InlineMath math="B_k = 4 + 3(-i)^k" /> なので</p>
                        <BlockMath math="A = (3, 2 - i, 1, 2 + i), \qquad B = (7, 4 - 3i, 1, 4 + 3i)" />
                        <p>である。<InlineMath math="(2 - i)(4 - 3i) = 5 - 10i" /> より、成分ごとの積は <InlineMath math="P = (21, 5 - 10i, 1, 5 + 10i)" /> である。逆 DFT <InlineMath math="\displaystyle c_n = \frac{1}{4}\sum_kP_ki^{nk}" /> は</p>
                        <BlockMath math="\begin{aligned} c_0 &= \tfrac{1}{4}(21 + 5 - 10i + 1 + 5 + 10i) = 8 \\ c_1 &= \tfrac{1}{4}(21 + (10 + 5i) - 1 + (10 - 5i)) = 10 \\ c_2 &= \tfrac{1}{4}(21 - (5 - 10i) + 1 - (5 + 10i)) = 3 \\ c_3 &= \tfrac{1}{4}(21 + (-10 - 5i) - 1 + (-10 + 5i)) = 0 \end{aligned}" />
                        <p>である。係数列 <InlineMath math="(8, 10, 3)" /> の繰り上がりを処理すると、<InlineMath math="8" />、<InlineMath math="10 \to 0" />（繰り上がり 1）、<InlineMath math="3 + 1 = 4" /> となり、<InlineMath math="12 \times 34 = 408" /> を得る。次数 1 どうしなので <InlineMath math="N \ge 3" /> が必要であり（Proposition 5.4-1）、<InlineMath math="N = 4" /> で折り返しは起きない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={8}>
                    <p><InlineMath math="W_N" /> を <InlineMath math="(n, k)" /> 成分が <InlineMath math="\omega_N^{nk}" />（<InlineMath math="0 \le n, k \le N-1" />、<InlineMath math="\omega_N = e^{-2\pi i/N}" />）の行列とし、<InlineMath math="P" /> を <InlineMath math="(Px)_n = x_{(-n) \bmod N}" /> で定まる置換行列とする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="W_N^2 = NP" /></p>
                    <p>(2) <InlineMath math="W_N^4 = N^2I" />。したがって <InlineMath math="W_N" /> の固有値は <InlineMath math="\sqrt{N}" />、<InlineMath math="-\sqrt{N}" />、<InlineMath math="i\sqrt{N}" />、<InlineMath math="-i\sqrt{N}" /> のいずれかである。</p>
                    <p>(3) 実数列 <InlineMath math="x" /> が <InlineMath math="x_{(-n) \bmod N} = x_n" />（偶列）を満たすならば、その DFT は実数列であり、やはり偶列である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（(1) の証明）</b>：Lemma 5.1-1 より</p>
                        <BlockMath math="(W_N^2)_{nm} = \sum_{k=0}^{N-1}\omega_N^{nk}\omega_N^{km} = \sum_{k=0}^{N-1}\omega_N^{k(n+m)}" />
                        <p>は、<InlineMath math="n + m \equiv 0 \pmod N" /> のとき <InlineMath math="N" />、それ以外は 0 である。一方 <InlineMath math="P" /> の <InlineMath math="(n, m)" /> 成分は、<InlineMath math="m \equiv -n" /> のとき 1、それ以外は 0 である。よって <InlineMath math="W_N^2 = NP" /> である。</p>
                        <p className="mt-4"><b>Step 2（(2) の証明）</b>：<InlineMath math="P^2 = I" />（2回反転すると元に戻る）なので <InlineMath math="W_N^4 = N^2P^2 = N^2I" /> である。<InlineMath math="W_Nv = \lambda v" />（<InlineMath math="v \neq 0" />）ならば <InlineMath math="N^2v = W_N^4v = \lambda^4v" /> なので <InlineMath math="\lambda^4 = N^2" />、すなわち <InlineMath math="\lambda \in \{\pm\sqrt{N}, \pm i\sqrt{N}\}" /> である。</p>
                        <p className="mt-4"><b>Step 3（(3) の証明）</b>：<InlineMath math="x" /> が実数列なので <InlineMath math="X_{N-k} = \overline{X_k}" />（Proposition 5.2-1 (3)）である。また <InlineMath math="x" /> が偶列なので、和の添字を <InlineMath math="n \mapsto -n" /> と置き換えると</p>
                        <BlockMath math="X_{-k} = \sum_nx_n\omega_N^{-nk} = \sum_nx_{-n}\omega_N^{nk} = \sum_nx_n\omega_N^{nk} = X_k" />
                        <p>である。<InlineMath math="X_{N-k} = X_{-k}" /> なので <InlineMath math="\overline{X_k} = X_k" />、すなわち <InlineMath math="X_k" /> は実数であり、<InlineMath math="X" /> は偶列である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={9}>
                    <p>長さ <InlineMath math="N" /> の列 <InlineMath math="h" /> に対して、<InlineMath math="(n, m)" /> 成分が <InlineMath math="h_{(n-m) \bmod N}" /> の行列 <InlineMath math="C" />（巡回行列）を考える。<InlineMath math="h" /> の DFT を <InlineMath math="H" /> とする。次を証明せよ。</p>
                    <p>(1) <InlineMath math="v^{(k)} = (\omega_N^{-nk})_{n=0}^{N-1}" /> は <InlineMath math="C" /> の固有値 <InlineMath math="H_k" /> の固有ベクトルである。</p>
                    <p>(2) <InlineMath math="C" /> が正則であるための必要十分条件は、すべての <InlineMath math="k" /> で <InlineMath math="H_k \neq 0" /> となることである。このとき、方程式 <InlineMath math="h \circledast x = y" /> の解は、<InlineMath math="Y_k/H_k" /> の逆 DFT である。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（固有ベクトル）</b>：<InlineMath math="j = n - m" /> とおくと、<InlineMath math="m" /> が剰余類を一巡するとき <InlineMath math="j" /> も一巡し、被加数は周期 <InlineMath math="N" /> を持つので</p>
                        <BlockMath math="\begin{aligned} (Cv^{(k)})_n &= \sum_mh_{n-m}\omega_N^{-mk} \\ &= \omega_N^{-nk}\sum_jh_j\omega_N^{jk} = H_k\,v^{(k)}_n \end{aligned}" />
                        <p>である。<InlineMath math="v^{(k)}_0 = 1" /> なので <InlineMath math="v^{(k)} \neq 0" /> である。</p>
                        <p className="mt-4"><b>Step 2（対角化）</b>：<InlineMath math="v^{(k)}" /> は <InlineMath math="W_N^*" /> の第 <InlineMath math="k" /> 列であり、Theorem 5.1-1 より <InlineMath math="W_N^*" /> は正則なので、<InlineMath math="v^{(0)}, \ldots, v^{(N-1)}" /> は基底をなす。Step 1 より <InlineMath math="CW_N^* = W_N^*D" />（<InlineMath math="D = \mathrm{diag}(H_0, \ldots, H_{N-1})" />）であり、<InlineMath math="C = W_N^*DW_N/N" /> と対角化される。よって <InlineMath math="\displaystyle \det C = \prod_kH_k" /> であり、<InlineMath math="C" /> が正則であることと、すべての <InlineMath math="H_k \neq 0" /> であることは同値である。</p>
                        <p className="mt-4"><b>Step 3（方程式の解）</b>：<InlineMath math="\displaystyle (Cx)_n = \sum_mh_{n-m}x_m = (h \circledast x)_n" /> なので、方程式は <InlineMath math="Cx = y" /> である。循環畳み込み定理（Theorem 5.2-1）から <InlineMath math="H_kX_k = Y_k" /> であり、<InlineMath math="H_k \neq 0" /> なら <InlineMath math="X_k = Y_k/H_k" /> である。反転定理（Theorem 5.1-1）より、<InlineMath math="x" /> はこの列の逆 DFT として一意に定まる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の <InlineMath math="C^2" /> 級関数とし、<InlineMath math="M = \sup|f''|" />、<InlineMath math="\displaystyle c_m = \frac{1}{2\pi}\int_0^{2\pi}f(x)e^{-imx}dx" /> とする。<InlineMath math="N \ge 2" /> とし、<InlineMath math="x_n = f(2\pi n/N)" /> の DFT を <InlineMath math="X" />（<InlineMath math="\displaystyle X_k = \sum_{n=0}^{N-1}x_ne^{-2\pi ink/N}" /> はすべての整数 <InlineMath math="k" /> で定義される）とする。<InlineMath math="|k| \le N/2" /> を満たす整数 <InlineMath math="k" /> について、次を証明せよ。</p>
                    <BlockMath math="\left|\frac{X_k}{N} - c_k\right| \le \frac{4\pi^2M}{3N^2}" />
                    <ExerciseSolution>
                        <p><b>Step 1（係数の減衰）</b>：<InlineMath math="m \neq 0" /> のとき、部分積分を2回行うと（周期性により境界項は消える）<InlineMath math="c_m(f'') = (im)^2c_m" /> なので、<InlineMath math="|c_m| = |c_m(f'')|/m^2 \le M/m^2" /> である。特に <InlineMath math="\displaystyle \sum_m|c_m| < \infty" /> である。</p>
                        <p className="mt-4"><b>Step 2（フーリエ級数の収束先）</b>：<InlineMath math="\sum|c_m| < \infty" /> なので、フーリエ級数 <InlineMath math="\displaystyle \sum_mc_me^{imx}" /> はすべての点で収束する。<InlineMath math="f" /> は連続なので、その極限は <InlineMath math="f(x)" /> である（Corollary 1.4-1）。よって Proposition 5.4-2 が使えて</p>
                        <BlockMath math="\frac{X_k}{N} - c_k = \sum_{j\neq 0}c_{k+jN}" />
                        <p>である。</p>
                        <p className="mt-4"><b>Step 3（評価）</b>：<InlineMath math="|k| \le N/2" />、<InlineMath math="j \neq 0" /> のとき <InlineMath math="|k + jN| \ge |j|N - N/2 \ge |j|N/2 > 0" /> である。Step 1 より</p>
                        <BlockMath math="\begin{aligned} \Big|\sum_{j\neq 0}c_{k+jN}\Big| &\le \sum_{j\neq 0}\frac{M}{(k + jN)^2} \le \sum_{j\neq 0}\frac{4M}{j^2N^2} \\ &= \frac{8M}{N^2}\cdot\frac{\pi^2}{6} = \frac{4\pi^2M}{3N^2} \end{aligned}" />
                        <p>である（<InlineMath math="\displaystyle \sum_{j\ge 1}1/j^2 = \pi^2/6" />）。</p>
                        <p className="mt-4">（注）滑らかな周期関数では、DFT によるフーリエ係数の近似誤差は <InlineMath math="1/N^2" /> の速さで減少する。<InlineMath math="f" /> がさらに滑らかなら、同じ議論でより速い減少が得られる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
