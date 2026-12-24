import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigStationaryDensity } from '../figures/Figures';

export default function MultiplicativeNoiseAndLocalSolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節までは、係数がリプシッツ連続で、解が全時間で存在する場合を扱いました。しかし、実際の方程式では、非線形項が、<InlineMath math="x^2" /> や <InlineMath math="x^3" /> のように、大きな値でリプシッツ条件を満たさないことが多く、解は有限時間で爆発し得ます。この節では、係数が局所的にしかリプシッツ連続でない場合に、局所解と、爆発時刻までを含む最大解を構成します。</p>

            <p className="leading-relaxed">方法は、係数を大きい値のところで打ち切って、大域的なリプシッツ条件を満たす方程式にし、Theorem 4.2-1 を使うことです。打ち切りの半径を大きくしながら、解を貼り合わせます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所リプシッツ条件と最大解</h2>

            <p className="leading-relaxed">非線形項が、2 乗や 3 乗のように、大きな値で急に大きくなる場合は、リプシッツ条件が全体では成り立ちません。そこで、有界な範囲だけで条件を課し、解が発散する時刻までの解（最大解）を考えます。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (局所リプシッツ条件と最大解)">
                <p><InlineMath math="F" /> と <InlineMath math="B" /> が<b>局所リプシッツ条件</b>を満たすとは、各 <InlineMath math="R > 0" /> について、<InlineMath math="\|x\|, \|y\| \le R" /> で Definition 4.2-1 の評価が、<InlineMath math="R" /> に依存する定数 <InlineMath math="L_R" /> と <InlineMath math="\ell_R \in L^2(0, T)" /> で成り立つことをいう。</p>
                <p>停止時刻 <InlineMath math="\tau_\infty" /> と、<InlineMath math="[0, \tau_\infty)" /> 上の連続な過程 <InlineMath math="X" /> の組が、<b>最大マイルド解（maximal mild solution）</b>であるとは、ある増大する停止時刻の列 <InlineMath math="\tau_R \uparrow \tau_\infty" /> について、各 <InlineMath math="R" /> で <InlineMath math="X" /> が、<InlineMath math="[0, \tau_R]" /> 上でマイルド解の等式を満たし、さらに、ほとんど確実に <InlineMath math="\tau_\infty < \infty" /> ならば <InlineMath math="\displaystyle\limsup_{t \uparrow \tau_\infty}\|X(t)\| = \infty" /> が成り立つことをいう。<InlineMath math="\tau_\infty" /> を<b>爆発時刻</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (決定論的な爆発)">
                <p>常微分方程式 <InlineMath math="\dot{x} = x^2" />、<InlineMath math="x(0) = 1" /> の解は、<InlineMath math="x(t) = \dfrac{1}{1 - t}" /> で、<InlineMath math="t = 1" /> で爆発する。<InlineMath math="F(x) = x^2" /> は、<InlineMath math="\{|x| \le R\}" /> で、リプシッツ定数 <InlineMath math="2R" /> をもつが、全体ではリプシッツでない。<InlineMath math="x" /> が <InlineMath math="R" /> に達する時刻は <InlineMath math="\tau_R = 1 - 1/R" /> で、<InlineMath math="R = 2,\ 10,\ 100" /> のとき、<InlineMath math="0.5,\ 0.9,\ 0.99" /> である。<InlineMath math="R \to \infty" /> で <InlineMath math="\tau_R \uparrow 1 = \tau_\infty" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた事実は、一般にも成り立ちます。Theorem 4.5-1（最大解の存在と一意性）として述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (最大解の存在と一意性)">
                <p><InlineMath math="F" /> と <InlineMath math="B" /> が局所リプシッツ条件を満たし、<InlineMath math="\xi" /> が <InlineMath math="\mathcal{F}_0" /> 可測とする。このとき、最大マイルド解 <InlineMath math="(X, \tau_\infty)" /> が一意に存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="\pi_R : H \to H" /> を、半径 <InlineMath math="R" /> の閉球への動径射影（<InlineMath math="\|x\| \le R" /> のとき <InlineMath math="x" />、そうでないとき <InlineMath math="Rx/\|x\|" />）とする。<InlineMath math="\pi_R" /> は 1-リプシッツである。<InlineMath math="F_R = F \circ \pi_R" />、<InlineMath math="B_R = B \circ \pi_R" /> は、大域リプシッツ条件（定数 <InlineMath math="L_R" />、<InlineMath math="\ell_R" />）を満たす。Theorem 4.2-1 により、打ち切った方程式のマイルド解 <InlineMath math="X_R" /> が一意に存在する。</p>
                <p><InlineMath math="\tau_R = \inf\{t : \|X_R(t)\| \ge R\}" /> とおく。<InlineMath math="[0, \tau_R]" /> では <InlineMath math="\pi_R(X_R) = X_R" /> なので、<InlineMath math="X_R" /> は元の方程式のマイルド解である。<InlineMath math="R < R'" /> について、<InlineMath math="X_R" /> と <InlineMath math="X_{R'}" /> は、<InlineMath math="[0, \tau_R]" /> 上で一致する（停止した過程の差に、Theorem 4.2-1 の縮小写像の議論を使う）。したがって、<InlineMath math="X(t) = X_R(t)" />（<InlineMath math="t \le \tau_R" />）で <InlineMath math="X" /> が貼り合わせられ、<InlineMath math="\tau_R" /> は <InlineMath math="R" /> について増大する。<InlineMath math="\tau_\infty = \lim\tau_R" /> とおくと、<InlineMath math="\tau_\infty < \infty" /> のとき、<InlineMath math="\|X(\tau_R)\| = R \to \infty" /> なので、<InlineMath math="\limsup\|X(t)\| = \infty" /> である。一意性も、一致の議論による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.5-1 の主張が実際にどう働くかを、「確率的な打ち切り」で確かめます。</p>

            <ContentBox type="example" title="Example 4.5-2 (確率的な打ち切り)">
                <p><InlineMath math="H = \mathbb{R}" />、<InlineMath math="F(x) = x^2" />、<InlineMath math="B = 0" />（決定論的）の場合、Theorem 4.5-1 の構成は、Example 4.5-1 の <InlineMath math="\tau_R = 1 - 1/R" /> を与える。打ち切った方程式 <InlineMath math="\dot{x}_R = (\pi_Rx_R)^2" /> は、<InlineMath math="|x_R| \ge R" /> で <InlineMath math="\dot{x}_R = R^2" />（定数）になり、<InlineMath math="x_R(t) = 1/(1 - t)" />（<InlineMath math="t \le \tau_R" />）の後は、直線的に増加して、有限時間で爆発しない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">乗法的ノイズ</h2>

            <p className="leading-relaxed">ノイズの係数 <InlineMath math="B" /> が <InlineMath math="x" /> に依存する場合を、乗法的ノイズといいます。リプシッツ条件のもとでは、解の存在はそのまま成り立ち、ノイズが、解の大きさに比例して作用します。</p>

            <ContentBox type="example" title="Example 4.5-3 (幾何ブラウン運動)">
                <p><InlineMath math="H = U = \mathbb{R}" />、<InlineMath math="A = a" />、<InlineMath math="F = 0" />、<InlineMath math="B(x) = bx" /> とする。方程式 <InlineMath math="dX = aX\,dt + bX\,dW" /> の解は、伊藤の公式（4-19 確率過程論 の Theorem 4.2-1）により、<InlineMath math="X(t) = X(0)\exp\bigl((a - b^2/2)t + bW(t)\bigr)" /> である。二乗モーメントは <InlineMath math="E|X(t)|^2 = |X(0)|^2e^{(2a + b^2)t}" /> で、<InlineMath math="a = 0.5" />、<InlineMath math="b = 1" /> のとき、<InlineMath math="t = 0.5,\ 1" /> で、<InlineMath math="e^{1}" /> 倍 <InlineMath math="= 2.718" /> と <InlineMath math="e^{2}" /> 倍 <InlineMath math="= 7.389" /> になる。加法的ノイズと異なり、ノイズが、解の大きさに比例して、分散を押し上げる。</p>
            </ContentBox>

            <p className="leading-relaxed">局所解が、実際に爆発するかどうかは、リャプノフ関数を使った評価で判定できます。</p>

            <p className="leading-relaxed">最大解が全時間で存在するかどうかは、解の大きさの評価で決まります。非線形項が、解を押し戻す向きに働くなら、爆発は起こりません。次の定理で、その十分条件を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (大域存在の十分条件)">
                <p><InlineMath math="F" />、<InlineMath math="B" /> が局所リプシッツで、ある定数 <InlineMath math="c" /> について、<InlineMath math="\langle F(x), x \rangle \le c(1 + \|x\|^2)" />、<InlineMath math="\|B(x)\|_{L_2^0}^2 \le c(1 + \|x\|^2)" /> が成り立ち、<InlineMath math="A" /> が散逸的（<InlineMath math="\langle Ax, x \rangle \le 0" />）とする。このとき、最大解は大域的で、<InlineMath math="\tau_\infty = \infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。強解の場合に伊藤の公式（Theorem 2.3-1）を <InlineMath math="\|X\|^2" /> に適用する（マイルド解は、<InlineMath math="A" /> のヨシダ近似で、強解の列から近似する）。<InlineMath math="\tau_R" /> までで期待値をとり、<InlineMath math="d\|X\|^2 = (2\langle AX + F(X), X \rangle + \|B(X)\|_{L_2^0}^2)\,dt + 2\langle X, B(X)\,dW \rangle" /> の最後の項（停止すると真のマルチンゲール）が消えるので、<InlineMath math="\displaystyle E\|X(t \wedge \tau_R)\|^2 \le E\|\xi\|^2 + C\displaystyle\int_0^t(1 + E\|X(s \wedge \tau_R)\|^2)\,ds" /> が成り立つ。グロンウォールの不等式で、<InlineMath math="R" /> によらない評価 <InlineMath math="E\|X(t \wedge \tau_R)\|^2 \le C_T" /> が得られる。一方、<InlineMath math="\|X(\tau_R)\| = R" /> なので、<InlineMath math="P(\tau_R \le T) \le C_T/R^2 \to 0" /> である。したがって、<InlineMath math="P(\tau_\infty \le T) = 0" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.5-2 は一般的な主張なので、具体例で感触をつかみます。「散逸的な 3 次の非線形項」を見ます。</p>

            <ContentBox type="example" title="Example 4.5-4 (散逸的な 3 次の非線形項)">
                <p><InlineMath math="H = \mathbb{R}" />、<InlineMath math="F(x) = -x^3" />、<InlineMath math="B = 1" />、<InlineMath math="A = 0" /> とする。<InlineMath math="\langle F(x), x \rangle = -x^4 \le 0" /> なので、Theorem 4.5-2 により、解は大域的である。伊藤の公式で、<InlineMath math="\dfrac{d}{dt}E|X|^2 = -2E|X|^4 + 1" /> が得られる。定常状態では、これが <InlineMath math="0" /> なので、<InlineMath math="E|X|^4 = 1/2" /> である。定常密度は <InlineMath math="\propto\exp(-x^4/2)" /> で、数値積分で <InlineMath math="E|X|^2 \approx 0.478" />、<InlineMath math="E|X|^4 = 0.5" /> が確かめられる。ジェンセンの不等式から、<InlineMath math="E|X|^2 \le \sqrt{E|X|^4} = \sqrt{0.5} \approx 0.7071" /> で、数値と整合する。線形の散逸項 <InlineMath math="F(x) = -x" />（定常分散 <InlineMath math="1/2" />）よりも、わずかに小さい。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>Example 4.5-4 の定常密度 <InlineMath math="\propto\exp(-x^4/2)" />（実線）と、線形の散逸項 <InlineMath math="F(x) = -x" /> に対する定常密度（正規分布 <InlineMath math="N(0, 1/2)" />、破線）の比較。3 次の項の方が、裾が軽い。</>}>
                <FigStationaryDensity />
            </Figure>

            <ContentBox type="remark" title="関数空間での非線形項">
                <p>熱方程式 <InlineMath math="du = (u_{xx} - u^3)\,dt + dW" /> のように、非線形項が、関数に点ごとに作用するもの（ネミツキー作用素）は、<InlineMath math="L^2(0, \pi)" /> では定義できません（<InlineMath math="u^3" /> が <InlineMath math="L^2" /> に入らない <InlineMath math="u" /> があるため）。この場合は、連続関数の空間 <InlineMath math="C([0, \pi])" /> を使います。Theorem 4.3-2 により、確率コンボリューションは <InlineMath math="C([0, \pi])" /> に値をとるので、これが可能になります。</p>
                <p>次の節では、単調性という別の条件のもとで、リプシッツ条件を使わずに解を構成する、変分的なアプローチを扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">「関数空間での非線形項」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>局所リプシッツ条件では、打ち切った方程式の解を貼り合わせて、最大マイルド解 <InlineMath math="(X, \tau_\infty)" /> が一意に存在する。<InlineMath math="\tau_\infty < \infty" /> なら <InlineMath math="\limsup\|X\| = \infty" /> である。</li>
                    <li>決定論の例 <InlineMath math="\dot{x} = x^2" /> は、<InlineMath math="\tau_R = 1 - 1/R" />、<InlineMath math="\tau_\infty = 1" /> で爆発する。</li>
                    <li>乗法的ノイズ <InlineMath math="B(x) = bx" /> の幾何ブラウン運動では、<InlineMath math="E|X(t)|^2 = |X(0)|^2e^{(2a + b^2)t}" /> である。</li>
                    <li>リャプノフ型の条件（<InlineMath math="\langle F(x), x \rangle \le c(1 + \|x\|^2)" /> など）のもとで、解は大域的。<InlineMath math="dX = -X^3dt + dW" /> では、定常で <InlineMath math="E|X|^4 = 1/2" />、<InlineMath math="E|X|^2 \approx 0.478" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
