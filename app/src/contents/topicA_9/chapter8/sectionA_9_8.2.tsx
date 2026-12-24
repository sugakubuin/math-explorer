import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9h } from '../figures/Figures';

export default function NewtonLocalConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">Example 8.1-1 では、ニュートン法の誤差が、<InlineMath math="4.3 \times 10^{-2}" />、<InlineMath math="9.0 \times 10^{-4}" />、<InlineMath math="4.0 \times 10^{-7}" /> と、反復のたびに、正しい桁数がほぼ 2 倍になりました。第7章で調べた線形収束では、正しい桁数は、反復のたびに、一定の数だけ増えるだけです。この節では、この違いを、収束の次数という言葉で整理し、ニュートン法が、最小点の近くで二次収束することを証明します。</p>

            <p className="leading-relaxed">証明に必要な仮定は、最小点でのヘッセ行列が正定値であることと、ヘッセ行列がリプシッツ連続であることです。リプシッツ連続性とは、点が少し動いたとき、ヘッセ行列の変化が、動いた距離の定数倍以下であることです。このとき、最小点から、ある距離以内の初期点から始めれば、ニュートン法は必ず収束します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束の次数</h2>

            <p className="leading-relaxed">誤差の列が、どれだけ速く 0 に近づくかを、次の言葉で分類します。線形収束は、Definition 7.2-1 で導入しました。</p>

            <ContentBox type="definition" title="Definition 8.2-1 (超線形収束と二次収束)">
                <p>誤差を表す非負の数列 <InlineMath math="e_k" /> が 0 に収束するとする。</p>
                <p className="mt-2">(1) <InlineMath math="e_{k+1} / e_k \to 0" /> のとき、<InlineMath math="e_k" /> は<b>超線形収束</b>（superlinear convergence）するという。</p>
                <p className="mt-2">(2) ある定数 <InlineMath math="C > 0" /> について、すべての <InlineMath math="k" /> で、次が成り立つとき、<InlineMath math="e_k" /> は<b>二次収束</b>（quadratic convergence）するという。</p>
                <BlockMath math="e_{k+1} \le C \, e_k^2" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (収束の速さの比較)">
                <p><InlineMath math="e_0 = 0.1" /> から始め、3 つの列を比べる。線形収束 <InlineMath math="e_{k+1} = e_k / 2" /> は、<InlineMath math="0.1, \, 0.05, \, 0.025, \, 0.0125" /> で、毎回、約 0.3 桁ずつ増える。超線形収束 <InlineMath math="e_{k+1} = e_k / (k + 2)" /> は、<InlineMath math="0.1, \, 0.05, \, 0.0167, \, 0.0042" /> である。二次収束 <InlineMath math="e_{k+1} = e_k^2" /> は、<InlineMath math="10^{-1}, \, 10^{-2}, \, 10^{-4}, \, 10^{-8}" /> で、正しい桁数が、毎回 2 倍になる。二次収束は超線形収束で、超線形収束は、どんな収束率でも線形収束より速い。</p>
            </ContentBox>

            <Figure label="Figure 8.2-1" caption={<>初期の誤差 <InlineMath math="e_0 = 0.1" /> から始めた、3 つの収束の誤差（縦軸は対数目盛り）。二次収束では、誤差の桁数が、反復ごとに倍になる。</>}>
                <FigA9h />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所二次収束</h2>

            <p className="leading-relaxed">ニュートン法の 1 回の更新で、誤差がどうなるかを、積分を使った式で、正確に書きます。勾配の変化量は、ヘッセ行列の積分で表せるので、2 次近似の誤差を、リプシッツ定数で、評価できます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (ニュートン法の局所二次収束)">
                <p><InlineMath math="f" /> は 2 回連続微分可能で、<InlineMath math="g(x^{*}) = 0" />、<InlineMath math="H(x^{*}) \succeq m I" />（<InlineMath math="m > 0" />）であり、ヘッセ行列は、定数 <InlineMath math="M" /> でリプシッツ連続である、すなわち、次が成り立つとする。</p>
                <BlockMath math="\|H(x) - H(y)\| \le M \|x - y\|" />
                <p><InlineMath math="\|x_0 - x^{*}\| \le m / (2M)" /> ならば、ニュートン法の点列は、すべての <InlineMath math="k" /> で定義され、次が成り立つ。</p>
                <BlockMath math="\|x_{k+1} - x^{*}\| \le \frac{M}{m} \|x_k - x^{*}\|^2, \qquad \|x_k - x^{*}\| \le \frac{m}{M} \left( \frac{1}{2} \right)^{2^k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|x - x^{*}\| \le m / (2M)" /> を満たす <InlineMath math="x" /> をとり、<InlineMath math="e = x - x^{*}" /> とおく。</p>
                <p className="mt-2">(i) 任意の <InlineMath math="v" /> について、<InlineMath math="v^{\top} H(x) v \ge v^{\top} H(x^{*}) v - \|H(x) - H(x^{*})\| \|v\|^2 \ge (m - M \|e\|) \|v\|^2 \ge \tfrac{m}{2} \|v\|^2" /> である。よって、<InlineMath math="H(x)" /> は可逆で、<InlineMath math="\|H(x)^{-1}\| \le 2/m" /> である。</p>
                <p className="mt-2">(ii) <InlineMath math="g(x^{*}) = 0" /> と、微分積分学の基本定理により、<InlineMath math="\displaystyle g(x) = \int_0^1 H(x^{*} + t e) e \, dt" /> である。ニュートン法の更新は、次のように書ける。</p>
                <BlockMath math="\begin{aligned} x^{+} - x^{*} &= H(x)^{-1} \bigl( H(x) e - g(x) \bigr) \\ &= H(x)^{-1} \int_0^1 \bigl( H(x) - H(x^{*} + t e) \bigr) e \, dt \end{aligned}" />
                <p className="mt-2"><InlineMath math="x - (x^{*} + t e) = (1 - t) e" /> なので、積分の中は <InlineMath math="M (1 - t) \|e\|^2" /> 以下で、積分すると <InlineMath math="M \|e\|^2 / 2" /> 以下である。(i) と合わせて、<InlineMath math="\|x^{+} - x^{*}\| \le (2/m)(M/2) \|e\|^2 = (M/m) \|e\|^2" /> を得る。</p>
                <p className="mt-2">(iii) <InlineMath math="\|e\| \le m/(2M)" /> ならば、<InlineMath math="\|x^{+} - x^{*}\| \le \tfrac{1}{2} \|e\|" /> で、<InlineMath math="x^{+}" /> も同じ範囲に入る。帰納法により、すべての <InlineMath math="k" /> で更新が定義される。<InlineMath math="\varepsilon_k = (M/m) \|x_k - x^{*}\|" /> とおくと、<InlineMath math="\varepsilon_{k+1} \le \varepsilon_k^2" /> で、<InlineMath math="\varepsilon_0 \le 1/2" /> なので、<InlineMath math="\varepsilon_k \le (1/2)^{2^k}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の評価を、数値で確かめます。</p>

            <ContentBox type="example" title="Example 8.2-2 (定理の評価の確認)">
                <p><InlineMath math="f(x) = x^2/2 + x^3/6" /> は、<InlineMath math="H(x) = 1 + x" /> で、<InlineMath math="x^{*} = 0" />、<InlineMath math="m = 1" />、<InlineMath math="M = 1" /> である。更新は <InlineMath math="x^{+} = x^2 / (2 (1 + x))" /> で、<InlineMath math="x_0 = 1/2 = m/(2M)" /> から、<InlineMath math="x_1 \approx 0.0833" />、<InlineMath math="x_2 \approx 0.00321" />、<InlineMath math="x_3 \approx 5.1 \times 10^{-6}" /> となる。定理の上界 <InlineMath math="(1/2)^{2^k}" /> は、<InlineMath math="0.25, \, 0.0625, \, 0.0039" /> で、すべて満たされている。また、<InlineMath math="x_1^2 = 0.00694 \ge x_2" /> で、<InlineMath math="(M/m) \|x_k - x^{*}\|^2" /> 以下の評価も成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誤差定数の正確な値</h2>

            <p className="leading-relaxed">Theorem 8.2-1 は、誤差が <InlineMath math="C e_k^2" /> 以下であることを示すだけで、この評価が、どれだけ鋭いかは、分かりません。変数が 1 つの場合には、<InlineMath math="e_{k+1} / e_k^2" /> の極限を、正確に求められます。</p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (1 変数の誤差定数)">
                <p><InlineMath math="f" /> が 3 回連続微分可能で、<InlineMath math="f'(x^{*}) = 0" />、<InlineMath math="f''(x^{*}) > 0" /> のとき、ニュートン法の点列が <InlineMath math="x^{*}" /> に収束し、<InlineMath math="e_k = x_k - x^{*} \ne 0" /> ならば、次が成り立つ。</p>
                <BlockMath math="\lim_{k \to \infty} \frac{e_{k+1}}{e_k^2} = \frac{f'''(x^{*})}{2 f''(x^{*})}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テイラーの定理により、<InlineMath math="e = x - x^{*}" /> について、<InlineMath math="f'(x) = f''(x^{*}) e + \tfrac{1}{2} f'''(x^{*}) e^2 + o(e^2)" />、<InlineMath math="f''(x) = f''(x^{*}) + f'''(x^{*}) e + o(e)" /> である。更新後の誤差は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} e^{+} &= \frac{e f''(x) - f'(x)}{f''(x)} \\ &= \frac{\tfrac{1}{2} f'''(x^{*}) e^2 + o(e^2)}{f''(x^{*}) + o(1)} \end{aligned}" />
                <p className="mt-2"><InlineMath math="e^2" /> で割って、<InlineMath math="e \to 0" /> とすると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 8.1-1 の関数で、この極限を確かめます。</p>

            <ContentBox type="example" title="Example 8.2-3 (誤差定数の確認)">
                <p><InlineMath math="f(x) = e^x - 2x" /> では、<InlineMath math="f''(x^{*}) = f'''(x^{*}) = 2" /> なので、極限は <InlineMath math="1/2" /> である。Example 8.1-1 の誤差から、<InlineMath math="e_2 / e_1^2 \approx 9.0 \times 10^{-4} / (4.26 \times 10^{-2})^2 \approx 0.49" />、<InlineMath math="e_3 / e_2^2 \approx 4.0 \times 10^{-7} / (8.95 \times 10^{-4})^2 \approx 0.50" /> で、極限に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">局所二次収束の意味と、限界を、備考にまとめます。</p>

            <ContentBox type="remark" title="局所収束の意味と限界">
                <p>Theorem 8.2-1 は、最小点に十分近い初期点が必要であることを、仮定しています。この範囲の半径 <InlineMath math="m / (2M)" /> は、ヘッセ行列の最小固有値 <InlineMath math="m" /> が小さい（最小点の近くで、関数が平らな）ほど、また、ヘッセ行列の変化 <InlineMath math="M" /> が大きいほど、小さくなります。範囲の外では、ニュートン法は発散することがあります。たとえば <InlineMath math="f(x) = \sqrt{1 + x^2}" /> では、<InlineMath math="|x_0| > 1" /> から始めると、点列は、反復ごとに、絶対値が増えます。また、<InlineMath math="H(x^{*})" /> が特異（退化した最小点）のときは、二次収束せず、線形収束になります。実用では、誤差が 10 のマイナス 8 乗程度から、あと 1〜2 回の反復で、機械精度に達するので、最後の仕上げに向いた算法です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ニュートン法が、最小点の近くで二次収束することを、証明しました。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次収束は <InlineMath math="e_{k+1} \le C e_k^2" /> で、正しい桁数が、反復のたびに 2 倍になる。超線形収束は、<InlineMath math="e_{k+1}/e_k \to 0" /> である。</li>
                    <li>最小点でヘッセ行列が正定値で、ヘッセ行列がリプシッツ連続ならば、<InlineMath math="\|x_0 - x^{*}\| \le m/(2M)" /> から始めたニュートン法は、<InlineMath math="\|x_{k+1} - x^{*}\| \le (M/m) \|x_k - x^{*}\|^2" /> で、二次収束する。</li>
                    <li>1 変数では、誤差定数は <InlineMath math="f'''(x^{*}) / (2 f''(x^{*}))" /> で、評価は鋭い。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
