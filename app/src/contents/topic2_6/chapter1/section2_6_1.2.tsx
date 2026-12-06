import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FirstOrderLinearEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.1 の変数分離形に続き、本節では「未知関数とその導関数について1次式になっている」1階方程式を扱います。線形方程式は、積分因子と呼ばれる関数を掛けるという一つの工夫で必ず解けます。後半では、変数を置き換えると変数分離形になる同次形方程式も学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1階線形方程式の定義</h2>

            <p>
                電気回路や混合問題のように、「変化率が現在の量に比例する部分」と「外から加わる部分」の和で表される現象は多くあります。それを式にしたものが次の線形方程式です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (1階線形常微分方程式)">
                <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="P(x)" />、<InlineMath math="Q(x)" /> を用いて</p>
                <BlockMath math="y' + P(x)\,y = Q(x)" />
                <p className="mt-2">と書ける方程式を<b>1階線形常微分方程式（first-order linear ODE）</b>という。<InlineMath math="Q(x)" /> が恒等的に 0 のとき<b>斉次方程式（homogeneous equation、同次方程式とも呼ぶ）</b>、そうでないとき<b>非斉次方程式（inhomogeneous equation、非同次方程式とも呼ぶ）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (線形かどうかの判定)">
                <p>(1) <InlineMath math="y' + 2y = e^x" /> は <InlineMath math="P(x) = 2" />、<InlineMath math="Q(x) = e^x" /> の非斉次の1階線形方程式である。</p>
                <p className="mt-2">(2) <InlineMath math="xy' - y = x^3" /> は、<InlineMath math="x > 0" /> の区間で <InlineMath math="x" /> で割ると <InlineMath math="y' - y/x = x^2" /> となるので、<InlineMath math="P(x) = -1/x" />、<InlineMath math="Q(x) = x^2" /> の1階線形方程式である。</p>
                <p className="mt-2">(3) <InlineMath math="y' + y^2 = 0" /> は <InlineMath math="y^2" /> の項があるので線形でない。</p>

            </ContentBox>

            <p>
                まず右辺が 0 の斉次方程式を解きましょう。斉次方程式は変数分離形でもありますが、ここでは定数解の扱いを含めて、すべての解を一度に求めます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (斉次方程式の解)">
                <p><InlineMath math="P" /> の原始関数の一つを <InlineMath math="\int P\,dx" /> と書く。斉次方程式 <InlineMath math="y' + P(x)y = 0" /> の <InlineMath math="I" /> 上の解は、定数 <InlineMath math="C" /> を用いて</p>
                <BlockMath math="y = Ce^{-\int P\,dx}" />
                <p className="mt-2">と書けるものに限る。逆に、この形の関数はすべて解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu(x) = e^{\int P\,dx}" /> とおくと <InlineMath math="\mu' = P\mu" /> である。<InlineMath math="y" /> を任意の解とすると、積の微分法より</p>
                <BlockMath math="(\mu y)' = \mu' y + \mu y' = \mu(Py + y') = 0" />
                <p className="mt-2">となる。導関数が恒等的に 0 なので、平均値の定理より <InlineMath math="\mu y = C" />（定数）であり、<InlineMath math="y = C/\mu = Ce^{-\int P\,dx}" /> を得る。</p>
                <p className="mt-2">逆に <InlineMath math="y = Ce^{-\int P\,dx}" /> ならば <InlineMath math="y' = -PCe^{-\int P\,dx} = -Py" /> であるから <InlineMath math="y' + Py = 0" /> をみたす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な方程式で、すべての解が一つの式にまとまる様子を確かめましょう。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (斉次方程式の計算)">
                <p><InlineMath math="y' + 2xy = 0" /> では <InlineMath math="P(x) = 2x" /> であり、<InlineMath math="\int P\,dx = x^2" /> ととれる。Proposition 1.2-1 より、すべての解は</p>
                <BlockMath math="y = Ce^{-x^2}" />
                <p className="mt-2">と書ける。<InlineMath math="C = 0" /> とすれば定数解 <InlineMath math="y = 0" /> も含まれている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分因子による解法</h2>

            <p>
                Proposition 1.2-1 の証明では、<InlineMath math="\mu = e^{\int P\,dx}" /> を掛けると左辺が一つの積 <InlineMath math="(\mu y)'" /> にまとまることが鍵でした。同じ工夫は右辺が 0 でなくても使えます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (積分因子による一般解)">
                <p><InlineMath math="\mu(x) = e^{\int P\,dx}" /> とおく。1階線形方程式 <InlineMath math="y' + P(x)y = Q(x)" /> の <InlineMath math="I" /> 上の解は</p>
                <BlockMath math="y = \frac{1}{\mu(x)}\left(\int \mu(x)Q(x)\,dx + C\right) \quad (C \text{ は定数})" />
                <p className="mt-2">と書けるものに限り、この形の関数はすべて解である。特に、<InlineMath math="x_0 \in I" /> と <InlineMath math="y_0 \in \mathbb{R}" /> に対し、初期条件 <InlineMath math="y(x_0) = y_0" /> をみたす解は <InlineMath math="I" /> 上にただ一つ存在する。この <InlineMath math="\mu" /> を<b>積分因子（integrating factor）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu' = P\mu" /> であるから、微分可能な <InlineMath math="y" /> について</p>
                <BlockMath math="(\mu y)' = \mu y' + P\mu y = \mu(y' + Py)" />
                <p className="mt-2">が成り立つ。<InlineMath math="\mu > 0" /> なので、<InlineMath math="y" /> が解であることは <InlineMath math="(\mu y)' = \mu Q" /> と同値である。<InlineMath math="\mu Q" /> は連続なので原始関数 <InlineMath math="\int \mu Q\,dx" /> をもち、<InlineMath math="(\mu y)' = \mu Q" /> であることは、ある定数 <InlineMath math="C" /> について <InlineMath math="\mu y = \int \mu Q\,dx + C" /> となることと同値である（平均値の定理）。両辺を <InlineMath math="\mu" /> で割れば公式を得る。</p>
                <p className="mt-2">初期条件については、原始関数として <InlineMath math="\displaystyle \int_{x_0}^x \mu(t)Q(t)\,dt" /> をとれば、<InlineMath math="x = x_0" /> で <InlineMath math="\mu(x_0)y_0 = C" /> となるので <InlineMath math="C" /> がただ一つに決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                公式を暗記するよりも、「<InlineMath math="\mu" /> を掛けて左辺を <InlineMath math="(\mu y)'" /> にまとめる」という手順で計算するほうが確実です。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (積分因子による計算)">
                <p><InlineMath math="y' - 2xy = x" /> を解く。<InlineMath math="P(x) = -2x" /> より <InlineMath math="\mu = e^{-x^2}" /> である。両辺に <InlineMath math="\mu" /> を掛けると</p>
                <BlockMath math="\left(e^{-x^2}y\right)' = xe^{-x^2}" />
                <p className="mt-2">となる。右辺の原始関数は <InlineMath math="-\frac{1}{2}e^{-x^2}" /> であるから</p>
                <BlockMath math="e^{-x^2}y = -\frac{1}{2}e^{-x^2} + C" />
                <p className="mt-2">となり、一般解は <InlineMath math="y = -\frac{1}{2} + Ce^{x^2}" /> である。検算すると <InlineMath math="y' = 2Cxe^{x^2}" />、<InlineMath math="2xy = -x + 2Cxe^{x^2}" /> より <InlineMath math="y' - 2xy = x" /> となる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (RC 回路)">
                <p>抵抗 <InlineMath math="R" />、静電容量 <InlineMath math="C" /> のコンデンサ、電圧 <InlineMath math="V" /> の直流電源を直列につないだ回路で、コンデンサの電荷 <InlineMath math="q(t)" /> は</p>
                <BlockMath math="Rq' + \frac{q}{C} = V, \quad q(0) = 0" />
                <p className="mt-2">をみたす（<InlineMath math="R, C, V" /> は正の定数）。<InlineMath math="R" /> で割ると <InlineMath math="P = 1/(RC)" />、<InlineMath math="Q = V/R" /> の線形方程式であり、<InlineMath math="\mu = e^{t/(RC)}" /> である。</p>
                <BlockMath math="\left(e^{t/(RC)}q\right)' = \frac{V}{R}e^{t/(RC)}" />
                <p className="mt-2">を積分すると <InlineMath math="e^{t/(RC)}q = CVe^{t/(RC)} + K" /> となり、<InlineMath math="q(0) = 0" /> から <InlineMath math="K = -CV" /> である。よって</p>
                <BlockMath math="q(t) = CV\left(1 - e^{-t/(RC)}\right)" />
                <p className="mt-2">を得る。<InlineMath math="t \to \infty" /> で <InlineMath math="q \to CV" /> となり、時刻 <InlineMath math="t = RC" /> で最終値の <InlineMath math="1 - e^{-1} \approx 63\%" /> に達する。この <InlineMath math="RC" /> を回路の時定数という。</p>

            </ContentBox>

            <p>
                RC 回路の解は、最終的な値 <InlineMath math="CV" /> に指数関数的に近づく「過渡応答」を表しています。積分因子という考え方の位置づけについて補足しておきます。
            </p>

            <ContentBox type="remark" title="積分因子の意味">
                <p>積分因子は、方程式全体に関数を掛けて左辺を一つの積の導関数にまとめ、「積分するだけで解ける形」にするための道具です。§1.3 では、2変数の方程式 <InlineMath math="M\,dx + N\,dy = 0" /> に対して同じ発想の積分因子を考えます。1階線形方程式の積分因子 <InlineMath math="e^{\int P\,dx}" /> は、その特別な場合になっています（§1.3 の最後の Remark）。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同次形方程式</h2>

            <p>
                変数分離形でも線形でもない方程式でも、未知関数を置き換えると変数分離形になる場合があります。その代表が同次形です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (同次形方程式)">
                <p>連続関数 <InlineMath math="F" /> を用いて</p>
                <BlockMath math="y' = F\left(\frac{y}{x}\right)" />
                <p className="mt-2">と書ける方程式を<b>同次形方程式（homogeneous-type equation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-5 (同次形であることの確認)">
                <p><InlineMath math="y' = \dfrac{x + y}{x - y}" /> は、<InlineMath math="x \neq 0" /> のとき分子と分母を <InlineMath math="x" /> で割って</p>
                <BlockMath math="\frac{x + y}{x - y} = \frac{1 + y/x}{1 - y/x}" />
                <p className="mt-2">と書けるので、<InlineMath math="F(v) = (1 + v)/(1 - v)" /> とする同次形である。一般に、右辺が <InlineMath math="x" /> と <InlineMath math="y" /> の同じ次数の同次多項式の比であれば同次形になる。</p>

            </ContentBox>

            <p>
                Definition 1.2-1 の「斉次（同次）方程式」とは別の概念であることに注意してください。同次形方程式は、<InlineMath math="y/x" /> を新しい未知関数にすると解けます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (同次形の変数変換)">
                <p><InlineMath math="x \neq 0" /> の区間 <InlineMath math="I" /> 上で、<InlineMath math="y = xv" /> とおく。微分可能な関数 <InlineMath math="y" /> が同次形方程式 <InlineMath math="y' = F(y/x)" /> の解であることと、<InlineMath math="v = y/x" /> が変数分離形の方程式</p>
                <BlockMath math="xv' = F(v) - v" />
                <p className="mt-2">の解であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y = xv" /> を積の微分法で微分すると <InlineMath math="y' = v + xv'" /> である。<InlineMath math="y/x = v" /> であるから、<InlineMath math="y' = F(y/x)" /> は <InlineMath math="v + xv' = F(v)" />、すなわち <InlineMath math="xv' = F(v) - v" /> と同値である。この式は <InlineMath math="v' = \dfrac{1}{x}(F(v) - v)" /> と書けるので、<InlineMath math="f(x) = 1/x" />、<InlineMath math="g(v) = F(v) - v" /> とする変数分離形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この変換を使って、Example 1.2-5 の方程式を実際に解いてみましょう。
            </p>

            <ContentBox type="example" title="Example 1.2-6 (対数らせん)">
                <p><InlineMath math="y' = \dfrac{x + y}{x - y}" /> を <InlineMath math="x > 0" /> で解く。<InlineMath math="F(v) = (1 + v)/(1 - v)" /> であるから</p>
                <BlockMath math="F(v) - v = \frac{1 + v - v + v^2}{1 - v} = \frac{1 + v^2}{1 - v}" />
                <p className="mt-2">となり、Proposition 1.2-2 の方程式は <InlineMath math="\dfrac{1 - v}{1 + v^2}v' = \dfrac{1}{x}" /> である。左辺の原始関数は</p>
                <BlockMath math="\int \frac{1 - v}{1 + v^2}\,dv = \arctan v - \frac{1}{2}\ln(1 + v^2)" />
                <p className="mt-2">であるから、<InlineMath math="\arctan v - \frac{1}{2}\ln(1 + v^2) = \ln x + C" /> となる。<InlineMath math="v = y/x" /> を戻して整理すると</p>
                <BlockMath math="\arctan\frac{y}{x} = \ln\sqrt{x^2 + y^2} + C" />
                <p className="mt-2">を得る。極座標 <InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> では <InlineMath math="\theta = \ln r + C" />、すなわち <InlineMath math="r = e^{\theta - C}" /> であり、解曲線は対数らせんの一部である。</p>

            </ContentBox>

            <p>
                同次形のほかにも、<InlineMath math="y' = F(ax + by + c)" /> の形の方程式は <InlineMath math="u = ax + by + c" /> と置くと変数分離形になります。「うまい置換で既知の型に帰着させる」という発想は、次の §1.3、§1.4 でも繰り返し使います。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>1階線形方程式 <InlineMath math="y' + Py = Q" /> は、積分因子 <InlineMath math="\mu = e^{\int P\,dx}" /> を掛けると <InlineMath math="(\mu y)' = \mu Q" /> となり、積分だけで解ける（Theorem 1.2-1）。</li>
                    <li>斉次方程式の解は <InlineMath math="Ce^{-\int P\,dx}" /> に限り、初期値問題の解はただ一つである。</li>
                    <li>RC 回路の電荷は時定数 <InlineMath math="RC" /> で最終値に近づく。</li>
                    <li>同次形 <InlineMath math="y' = F(y/x)" /> は <InlineMath math="y = xv" /> と置くと変数分離形 <InlineMath math="xv' = F(v) - v" /> になる（Proposition 1.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
