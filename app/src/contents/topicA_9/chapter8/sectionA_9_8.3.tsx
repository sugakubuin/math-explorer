import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NewtonGlobalization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で示したのは、最小点に近い初期点から始めた場合の、ニュートン法の収束でした。最小点から遠い点では、2 次近似が、もとの関数をうまく近似しておらず、ニュートン方向に全部進むと、関数の値が、かえって増えることがあります。また、ヘッセ行列が正定値でなければ、ニュートン方向が、降下方向とは限りません。</p>

            <p className="leading-relaxed">この節では、ニュートン法を、どんな初期点からでも収束するように直す、2 つの方法を調べます。1 つは、直線探索でステップ幅を縮める、減衰ニュートン法です。もう 1 つは、ヘッセ行列に単位行列の定数倍を足して、正定値にする、正則化です。減衰ニュートン法については、大域的に線形収束すること、そして、最小点の近くでは、ステップ幅 1 が採用され、純粋なニュートン法の二次収束に戻ることを、証明します。以下では、これまでと同じく、<InlineMath math="g = \nabla f" />、<InlineMath math="H = \nabla^2 f" />、<InlineMath math="\lambda(x)^2 = g^{\top} H^{-1} g" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">減衰ニュートン法</h2>

            <p className="leading-relaxed">ニュートン方向は、降下方向なので、Definition 7.1-2 のアルミホ条件と、バックトラッキングを、そのまま使えます。ニュートン方向に、ステップ幅 <InlineMath math="t" /> を掛けて進み、<InlineMath math="t = 1" /> から縮めていきます。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (減衰ニュートン法)">
                <p>定数 <InlineMath math="c \in (0, 1/2)" />、<InlineMath math="\beta \in (0, 1)" /> に対し、各反復で、ニュートン方向 <InlineMath math="d_k = -H(x_k)^{-1} g(x_k)" /> を求め、<InlineMath math="t = 1, \beta, \beta^2, \ldots" /> のうち、次を最初に満たす <InlineMath math="t_k" /> を採用して、<InlineMath math="x_{k+1} = x_k + t_k d_k" /> とする算法を、<b>減衰ニュートン法</b>（damped Newton method）という。</p>
                <BlockMath math="f(x_k + t d_k) \le f(x_k) + c \, t \, g(x_k)^{\top} d_k" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (遠い初期点での減衰)">
                <p><InlineMath math="f(x) = e^x - 2x" /> を、<InlineMath math="x_0 = -2" /> から、<InlineMath math="c = 0.25" />、<InlineMath math="\beta = 0.5" /> で解く。<InlineMath math="g = e^{-2} - 2 \approx -1.865" />、<InlineMath math="H = e^{-2} \approx 0.135" /> で、<InlineMath math="d \approx 13.78" />、<InlineMath math="g d \approx -25.69" />、<InlineMath math="f(x_0) \approx 4.135" /> である。<InlineMath math="t = 1" /> では、<InlineMath math="x = 11.78" />、<InlineMath math="f \approx 1.3 \times 10^5" /> で、条件の右辺 <InlineMath math="-2.29" /> を満たさない。<InlineMath math="t = 1/2" /> では、<InlineMath math="f \approx 123" /> で、右辺 <InlineMath math="0.92" /> を満たさない。<InlineMath math="t = 1/4" /> では、<InlineMath math="x_1 \approx 1.4445" />、<InlineMath math="f \approx 1.351" /> で、右辺 <InlineMath math="2.53" /> を満たす。次の反復では <InlineMath math="t = 1" /> が採用され、<InlineMath math="x_2 \approx 0.916" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">目的関数が、強凸かつ滑らかであれば、減衰ニュートン法は、どの初期点からでも、最急降下法と同じ形の、線形収束をします。ここでは、ヘッセ行列が、すべての点で、<InlineMath math="m I \preceq H(x) \preceq L I" /> を満たすとします。このとき、Proposition 5.2-1 により、<InlineMath math="f" /> は <InlineMath math="m" />-強凸かつ <InlineMath math="L" />-滑らかです。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (減衰ニュートン法の大域的な線形収束)">
                <p>すべての <InlineMath math="x" /> で <InlineMath math="m I \preceq H(x) \preceq L I" />（<InlineMath math="m > 0" />）とする。減衰ニュートン法のステップ幅は、すべての <InlineMath math="k" /> で、<InlineMath math="t_k \ge t_{\min} = \min \{ 1, \, 2 \beta (1 - c) m / L \}" /> を満たし、次が成り立つ。</p>
                <BlockMath math="f(x_{k+1}) - f(x^{*}) \le \left( 1 - \frac{2 c \, t_{\min} \, m}{L} \right) \left( f(x_k) - f(x^{*}) \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = -H^{-1} g" />、<InlineMath math="\lambda^2 = g^{\top} H^{-1} g" /> とする。<InlineMath math="H \preceq L I" /> による二次の上界（Definition 5.2-1）から、<InlineMath math="f(x + t d) \le f(x) + t g^{\top} d + \tfrac{L}{2} t^2 \|d\|^2" /> である。Proposition 8.1-3 により <InlineMath math="g^{\top} d = -\lambda^2" /> で、<InlineMath math="H^{-1} \preceq (1/m) I" /> から、<InlineMath math="\|d\|^2 = g^{\top} H^{-2} g \le \lambda^2 / m" /> である。</p>
                <p className="mt-2">したがって、<InlineMath math="t \le 2 (1 - c) m / L" /> ならば、<InlineMath math="f(x + t d) \le f(x) - t \lambda^2 + \tfrac{L t^2}{2m} \lambda^2 \le f(x) - c t \lambda^2" /> となり、アルミホ条件が成り立つ。<InlineMath math="t = 1" /> が採用されないとき、直前に棄却された <InlineMath math="t / \beta" /> は <InlineMath math="2 (1 - c) m / L" /> を超えるので、<InlineMath math="t > 2 \beta (1 - c) m / L" /> である。これで、<InlineMath math="t_k \ge t_{\min}" /> を得る。</p>
                <p className="mt-2">減少量：<InlineMath math="f(x_{k+1}) \le f(x_k) - c t_k \lambda^2 \le f(x_k) - c t_{\min} \lambda^2" /> である。<InlineMath math="H \preceq L I" /> から <InlineMath math="H^{-1} \succeq (1/L) I" /> で、<InlineMath math="\lambda^2 \ge \|g\|^2 / L" /> である。Proposition 7.2-1 により、<InlineMath math="\|g\|^2 \ge 2 m (f - f^{*})" /> なので、<InlineMath math="\lambda^2 \ge (2m/L)(f(x_k) - f^{*})" /> である。これを代入して、<InlineMath math="f^{*}" /> を引くと、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の収束率は、最急降下法と同じ程度で、ニュートン法の長所は、まだ見えません。最小点に近づいたとき、ステップ幅 1 が、自動的に採用され、二次収束に戻ることを示します。ここでは、ヘッセ行列が、リプシッツ連続であることを仮定します。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (最小点の近くでのステップ幅 1)">
                <p>Theorem 8.3-1 の仮定に加えて、<InlineMath math="H" /> が定数 <InlineMath math="M" /> でリプシッツ連続とする。点 <InlineMath math="x" /> で、<InlineMath math="\|g(x)\| \le 3 m^2 (1 - 2c) / M" /> ならば、<InlineMath math="t = 1" /> がアルミホ条件を満たす。したがって、勾配が十分小さくなった点では、減衰ニュートン法は、純粋なニュートン法と一致する。さらに <InlineMath math="\|g(x)\| \le m^2 / (2M)" /> ならば、<InlineMath math="\|x - x^{*}\| \le \|g(x)\|/m \le m/(2M)" /> で、Theorem 8.2-1 の範囲に入り、二次収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テイラーの定理の積分形から、2 次近似との差は、次のように書ける。</p>
                <BlockMath math="\begin{aligned} & f(x + d) - f(x) - g^{\top} d - \tfrac{1}{2} d^{\top} H d \\ &= \int_0^1 (1 - s) \, d^{\top} \bigl( H(x + s d) - H(x) \bigr) d \, ds \end{aligned}" />
                <p className="mt-2">リプシッツ連続性から、右辺の大きさは、<InlineMath math="\displaystyle \int_0^1 (1 - s) s M \|d\|^3 ds = M \|d\|^3 / 6" /> 以下である。<InlineMath math="g^{\top} d = -\lambda^2" />、<InlineMath math="d^{\top} H d = \lambda^2" /> を代入すると、<InlineMath math="f(x + d) \le f(x) - \tfrac{1}{2} \lambda^2 + \tfrac{M}{6} \|d\|^3" /> である。</p>
                <p className="mt-2"><InlineMath math="\lambda^2 = d^{\top} H d \ge m \|d\|^2" /> なので、<InlineMath math="\|d\| \le 3 m (1 - 2c) / M" /> ならば、<InlineMath math="\tfrac{M}{6} \|d\|^3 \le (\tfrac{1}{2} - c) m \|d\|^2 \le (\tfrac{1}{2} - c) \lambda^2" /> で、<InlineMath math="f(x + d) \le f(x) - c \lambda^2" /> である。<InlineMath math="\|d\| = \|H^{-1} g\| \le \|g\| / m" /> なので、仮定から <InlineMath math="\|d\| \le 3 m (1 - 2c) / M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘッセ行列の正則化</h2>

            <p className="leading-relaxed">ヘッセ行列が、正定値でない点では、ニュートン方向が、降下方向でなくなります。そこで、ヘッセ行列に、単位行列の定数倍 <InlineMath math="\tau I" /> を足して、正定値にしてから、方向を求めます。<InlineMath math="\tau" /> を大きくすると、最急降下法の方向に近づき、<InlineMath math="\tau = 0" /> で、ニュートン方向になります。</p>

            <ContentBox type="definition" title="Definition 8.3-2 (正則化ニュートン法)">
                <p><InlineMath math="H(x) + \tau I" /> が正定値になる <InlineMath math="\tau \ge 0" /> に対し、次の方向で進む算法を、<b>正則化ニュートン法</b>（レーベンバーグ・マルカート型）という。</p>
                <BlockMath math="d(\tau) = -\bigl( H(x) + \tau I \bigr)^{-1} g(x)" />
                <p><InlineMath math="H(x)" /> が正定値なら <InlineMath math="\tau = 0" /> とし、そうでなければ、<InlineMath math="\tau > -\lambda_{\min}(H(x))" /> となるように選ぶ（<InlineMath math="\lambda_{\min}" /> は最小固有値）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-2 (ヘッセ行列が負の点)">
                <p><InlineMath math="f(x) = x^4/4 - x^2/2" /> を、<InlineMath math="x = 1/2" /> で考える。<InlineMath math="g = x^3 - x = -0.375" />、<InlineMath math="H = 3x^2 - 1 = -0.25" /> で、ニュートン方向は <InlineMath math="d = -1.5" /> である。<InlineMath math="g d = 0.5625 > 0" /> なので、降下方向ではない。<InlineMath math="\tau = 1.25" /> とすると、<InlineMath math="H + \tau = 1" /> で、<InlineMath math="d(\tau) = 0.375" />、<InlineMath math="x + d = 0.875" /> となる。<InlineMath math="f(1/2) = -0.1094" /> に対し、<InlineMath math="f(0.875) \approx -0.2363" /> で、関数の値が減る。</p>
            </ContentBox>

            <p className="leading-relaxed">正則化の方向は、降下方向であり、また、信頼領域の考え方から、意味づけられます。</p>

            <ContentBox type="proposition" title="Proposition 8.3-2 (正則化の性質)">
                <p><InlineMath math="H + \tau I" /> が正定値で、<InlineMath math="g \ne 0" /> のとき、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="g^{\top} d(\tau) < 0" /> で、<InlineMath math="d(\tau)" /> は降下方向である。</p>
                <p className="mt-2">(2) <InlineMath math="d(\tau)" /> は、2 次近似 <InlineMath math="q(d) = f + g^{\top} d + \tfrac{1}{2} d^{\top} H d" /> を、制約 <InlineMath math="\|d\| \le \|d(\tau)\|" /> のもとで最小にする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g^{\top} d(\tau) = -g^{\top} (H + \tau I)^{-1} g < 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="d(\tau)" /> は、強凸な関数 <InlineMath math="q(d) + \tfrac{\tau}{2} \|d\|^2" /> の、勾配が 0 になる点で、その最小点である。<InlineMath math="\|d'\| \le \|d(\tau)\|" /> かつ <InlineMath math="q(d') < q(d(\tau))" /> の <InlineMath math="d'" /> があると、<InlineMath math="\tau \ge 0" /> から、<InlineMath math="q(d') + \tfrac{\tau}{2} \|d'\|^2 < q(d(\tau)) + \tfrac{\tau}{2} \|d(\tau)\|^2" /> となり、最小性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">信頼領域法や、数値実装での注意を、備考にまとめます。</p>

            <ContentBox type="remark" title="信頼領域法と実装上の工夫">
                <p>Proposition 8.3-2 (2) は、2 次近似を信用できる範囲（信頼領域）を、半径 <InlineMath math="\|d(\tau)\|" /> の球で表し、その中で 2 次近似を最小化すると、正則化の方向が得られることを表します。信頼領域法は、2 次近似による予測の減少量と、実際の減少量の比に応じて、半径を増減させる算法で、<InlineMath math="H" /> が正定値でなくても動きます。一方、直線探索を使う方法では、<InlineMath math="H" /> を、修正コレスキー分解で、少しだけ変えて、正定値にしてから、ニュートン方向を求めることが多くあります。どちらも、最小点の近くでは、純粋なニュートン法に一致するように設計され、二次収束が保たれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ニュートン法を、どの初期点からでも収束するように直す方法を調べました。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>減衰ニュートン法は、ニュートン方向に、アルミホ条件とバックトラッキングで、ステップ幅を決める。</li>
                    <li><InlineMath math="m I \preceq H \preceq L I" /> のもとで、ステップ幅は <InlineMath math="t_{\min}" /> 以上で、関数値の誤差は、毎回 <InlineMath math="1 - 2 c t_{\min} m / L" /> 倍以下になる。最小点の近くでは、<InlineMath math="t = 1" /> が採用され、二次収束する。</li>
                    <li><InlineMath math="H" /> が正定値でないときは、<InlineMath math="H + \tau I" /> を使う。<InlineMath math="\tau" /> は、ニュートン方向と最急降下方向の間を、連続的につなぐ。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
