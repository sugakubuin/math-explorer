import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AcceleratedGradient() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">共役勾配法は、2 次関数に対して、最急降下法より速く収束しました。ネステロフの加速勾配法は、同じ種類の加速を、一般の凸で滑らかな関数に対して、勾配だけを使って実現します。最急降下法の誤差が <InlineMath math="O(1/k)" /> で減るのに対し、加速勾配法の誤差は <InlineMath math="O(1/k^2)" /> で減ります。</p>

            <p className="leading-relaxed">この節では、算法を導入し、この収束の速さを証明します。算法は、直前の 2 点の差（慣性、モーメンタム）を使って、少し先に進んだ点で勾配を計算するという、簡単な仕組みです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加速勾配法の定義</h2>

            <p className="leading-relaxed">最急降下法は、現在の点での勾配だけを使い、過去の情報を捨てます。加速勾配法は、点列の動きを使って、勾配を計算する点を、現在の点から、さらに前に進めます。進める量を決める数列 <InlineMath math="t_k" /> を、次のように定めます。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (ネステロフの加速勾配法)">
                <p><InlineMath math="f" /> を <InlineMath math="L" />-滑らかな関数とする。数列 <InlineMath math="t_k" /> を、<InlineMath math="t_1 = 1" />、<InlineMath math="t_{k+1} = \bigl( 1 + \sqrt{1 + 4 t_k^2} \bigr)/2" /> で定める。初期点 <InlineMath math="x_0" /> に対し、<InlineMath math="y_1 = x_0" /> として、次の反復で点列を定める算法を、<b>ネステロフの加速勾配法</b>（Nesterov's accelerated gradient method）という。</p>
                <BlockMath math="\begin{aligned} x_k &= y_k - \tfrac{1}{L} \nabla f(y_k) \\ y_{k+1} &= x_k + \frac{t_k - 1}{t_{k+1}} (x_k - x_{k-1}) \end{aligned}" />
                <p>ここで、<InlineMath math="k = 1" /> の <InlineMath math="y_2" /> では <InlineMath math="t_1 - 1 = 0" /> なので、<InlineMath math="y_2 = x_1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (1 変数の例)">
                <p><InlineMath math="f(x) = x^2/2" />（<InlineMath math="L = 2" /> として扱う）、<InlineMath math="x_0 = 1" /> とする。<InlineMath math="x_k = y_k - y_k/2 = y_k/2" /> である。<InlineMath math="y_1 = 1" />、<InlineMath math="x_1 = 0.5" />、<InlineMath math="y_2 = x_1 = 0.5" />、<InlineMath math="x_2 = 0.25" /> である。<InlineMath math="t_2 \approx 1.618" />、<InlineMath math="t_3 \approx 2.193" /> で、<InlineMath math="y_3 = 0.25 + \frac{0.618}{2.193} (0.25 - 0.5) \approx 0.1796" />、<InlineMath math="x_3 \approx 0.0898" /> となる。同じ <InlineMath math="L" /> の最急降下法では <InlineMath math="x_3 = 1/8 = 0.125" /> で、加速勾配法のほうが、最小点 0 に近い。</p>
            </ContentBox>

            <p className="leading-relaxed">収束の証明の中心は、次の補題です。最急降下法の 1 ステップが、任意の点 <InlineMath math="z" /> との比較で、どれだけ関数値を減らすかを、距離の 2 乗の差で表します。</p>

            <ContentBox type="lemma" title="Lemma 7.4-1 (勾配ステップの基本不等式)">
                <p><InlineMath math="f" /> が凸で <InlineMath math="L" />-滑らかであるとする。<InlineMath math="y^{+} = y - \tfrac{1}{L} \nabla f(y)" /> とおくと、任意の <InlineMath math="z" /> について、次が成り立つ。</p>
                <BlockMath math="f(y^{+}) \le f(z) + \frac{L}{2} \left( \|y - z\|^2 - \|y^{+} - z\|^2 \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.1-1 により、<InlineMath math="f(y^{+}) \le f(y) - \tfrac{1}{2L} \|\nabla f(y)\|^2" /> である。凸性（Theorem 5.2-2）により、<InlineMath math="f(y) \le f(z) + \nabla f(y)^{\top} (y - z)" /> である。<InlineMath math="a = y - y^{+}" /> とおくと、<InlineMath math="\nabla f(y) = L a" /> なので、次を得る。</p>
                <BlockMath math="f(y^{+}) \le f(z) + L \, a^{\top} (y - z) - \frac{L}{2} \|a\|^2" />
                <p className="mt-2"><InlineMath math="y - z = a + (y^{+} - z)" /> を代入すると、右辺の追加項は、<InlineMath math="\tfrac{L}{2} \|a\|^2 + L \, a^{\top} (y^{+} - z)" /> となる。一方、<InlineMath math="\|y - z\|^2 - \|y^{+} - z\|^2 = \|a\|^2 + 2 a^{\top} (y^{+} - z)" /> なので、これは、<InlineMath math="\tfrac{L}{2} (\|y - z\|^2 - \|y^{+} - z\|^2)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束の速さ</h2>

            <p className="leading-relaxed">Lemma 7.4-1 を、<InlineMath math="z = x_k" /> と <InlineMath math="z = x^{*}" /> の 2 通りで使い、組み合わせます。すると、ある量が反復のたびに増えないことが分かります。この量は、誤差と、点列の位置の組合せです。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (加速勾配法の収束)">
                <p><InlineMath math="f" /> が凸で <InlineMath math="L" />-滑らかで、最小点 <InlineMath math="x^{*}" /> をもつとする。加速勾配法の点列は、すべての <InlineMath math="k \ge 1" /> で、次を満たす。</p>
                <BlockMath math="f(x_k) - f(x^{*}) \le \frac{2 L \|x_0 - x^{*}\|^2}{(k + 1)^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v_k = f(x_k) - f(x^{*})" />、<InlineMath math="u_k = t_k x_k - (t_k - 1) x_{k-1} - x^{*}" /> とおく。Lemma 7.4-1 を、<InlineMath math="y = y_{k+1}" />、<InlineMath math="y^{+} = x_{k+1}" /> として、<InlineMath math="z = x_k" /> と <InlineMath math="z = x^{*}" /> に使う。前者に <InlineMath math="t_{k+1} - 1 \ge 0" /> を掛けて、後者に足すと、次を得る。</p>
                <BlockMath math="(t_{k+1} - 1) v_k - t_{k+1} v_{k+1} \ge \frac{L}{2} \left( \|w_1\|^2 - \|w_2\|^2 \right) \Big/ t_{k+1}" />
                <p className="mt-2">ここで、<InlineMath math="w_1 = t_{k+1} x_{k+1} - (t_{k+1} - 1) x_k - x^{*}" />、<InlineMath math="w_2 = t_{k+1} y_{k+1} - (t_{k+1} - 1) x_k - x^{*}" /> である。実際に、Lemma 7.4-1 の右辺の差を、<InlineMath math="(t_{k+1} - 1)" /> 倍と 1 倍で足し、<InlineMath math="\|a + b\|^2 - \|b\|^2 = \|a\|^2 + 2 a^{\top} b" />（<InlineMath math="a = t_{k+1} (x_{k+1} - y_{k+1})" />）を使って整理すると、この形になる。</p>
                <p className="mt-2"><InlineMath math="y_{k+1}" /> の定義を代入すると、<InlineMath math="w_2 = t_k x_k - (t_k - 1) x_{k-1} - x^{*} = u_k" /> で、<InlineMath math="w_1 = u_{k+1}" /> である。また、<InlineMath math="t_{k+1}" /> の定義から、<InlineMath math="t_{k+1}^2 - t_{k+1} = t_k^2" /> である。両辺に <InlineMath math="t_{k+1}" /> を掛けると、次を得る。</p>
                <BlockMath math="\frac{2}{L} \left( t_k^2 v_k - t_{k+1}^2 v_{k+1} \right) \ge \|u_{k+1}\|^2 - \|u_k\|^2" />
                <p className="mt-2">すなわち、<InlineMath math="\|u_{k+1}\|^2 + \tfrac{2}{L} t_{k+1}^2 v_{k+1} \le \|u_k\|^2 + \tfrac{2}{L} t_k^2 v_k" /> である。これを <InlineMath math="k = 1, 2, \ldots" /> について繰り返すと、<InlineMath math="\tfrac{2}{L} t_k^2 v_k \le \|u_1\|^2 + \tfrac{2}{L} v_1" /> となる。ここで、<InlineMath math="u_1 = x_1 - x^{*}" /> である。Lemma 7.4-1 を、<InlineMath math="y = y_1 = x_0" />、<InlineMath math="z = x^{*}" /> に使うと、<InlineMath math="\tfrac{2}{L} v_1 + \|x_1 - x^{*}\|^2 \le \|x_0 - x^{*}\|^2" /> を得る。したがって、<InlineMath math="v_k \le L \|x_0 - x^{*}\|^2 / (2 t_k^2)" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="\sqrt{1 + 4 t_k^2} \ge 2 t_k" /> から <InlineMath math="t_{k+1} \ge t_k + 1/2" /> で、<InlineMath math="t_1 = 1" /> なので、<InlineMath math="t_k \ge (k + 1)/2" /> である。これを代入すると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最急降下法の評価（Theorem 7.1-1）と、この評価を、反復の回数で比べます。</p>

            <ContentBox type="example" title="Example 7.4-2 (評価の比較)">
                <p><InlineMath math="L \|x_0 - x^{*}\|^2 = 1" /> の問題で、誤差を <InlineMath math="10^{-4}" /> 以下にしたい。最急降下法の評価 <InlineMath math="1/(2k)" /> では、<InlineMath math="k \ge 5000" /> 回が必要である。加速勾配法の評価 <InlineMath math="2/(k+1)^2" /> では、<InlineMath math="(k+1)^2 \ge 20000" /> より、<InlineMath math="k \ge 141" /> 回で足りる。</p>
            </ContentBox>

            <p className="leading-relaxed">加速勾配法は、最急降下法の <InlineMath math="O(1/k)" /> の評価を、<InlineMath math="O(1/k^2)" /> に改善します。ただし、慣性の項のため、関数値が単調に減るとは限らず、一時的に増えることがあります。</p>

            <p className="leading-relaxed">加速勾配法の最適性と、強凸な場合について、備考にまとめます。</p>

            <ContentBox type="remark" title="加速勾配法の最適性と強凸な場合">
                <p>誤差 <InlineMath math="O(1/k^2)" /> は、勾配だけを使う算法として、改善できない最良の速さです（ネミロフスキー・ユージンの下界）。目的関数が <InlineMath math="m" />-強凸でもあるときは、慣性の係数を、定数 <InlineMath math="(\sqrt{\kappa} - 1)/(\sqrt{\kappa} + 1)" /> にすると、誤差が <InlineMath math="(1 - 1/\sqrt{\kappa})^k" /> の割合で線形収束し、反復の回数は <InlineMath math="O(\sqrt{\kappa} \log (1/\varepsilon))" /> になります。共役勾配法と同じ次数です。加速勾配法は、関数値が単調に減るとは限らず、波打ちながら収束する点が、最急降下法と異なります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、加速勾配法の定義と、<InlineMath math="O(1/k^2)" /> の収束の証明を示しました。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>加速勾配法は、直前の 2 点の差を使って、先に進んだ点 <InlineMath math="y_{k+1}" /> で勾配を計算する。</li>
                    <li>凸で <InlineMath math="L" />-滑らかな関数では、<InlineMath math="f(x_k) - f(x^{*}) \le 2L \|x_0 - x^{*}\|^2 / (k+1)^2" /> で、最急降下法の <InlineMath math="O(1/k)" /> より速い。</li>
                    <li>証明では、Lemma 7.4-1 から、<InlineMath math="\|u_k\|^2 + \tfrac{2}{L} t_k^2 v_k" /> が、反復で増えないことを示す。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
