import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HigherDerivativesAndSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                E-L 方程式の導出（Theorem 2.1-1）は、部分積分で導関数を変分方向から外し、基本補題を使うという 2 段階でした。この考え方は、ラグランジアンが 2 階導関数を含む場合や、未知関数が複数ある場合にもそのまま通用します。この節では、弾性梁の曲げを記述するオイラー＝ポアソン方程式と、質点の運動を記述する連立 E-L 方程式を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー＝ポアソン方程式</h2>

            <p className="leading-relaxed">
                曲げに対する弾性エネルギーは曲がり具合、すなわち 2 階導関数で決まります。そこで <InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u', u'')\,dx" /> の形の汎関数を考えます。2 階導関数を含むので、端点では <InlineMath math="u" /> と <InlineMath math="u'" /> の両方を指定し、許容関数を <InlineMath math="C^4" /> 級、変分方向 <InlineMath math="\eta" /> を両端で <InlineMath math="\eta = \eta' = 0" /> を満たす <InlineMath math="C^4" /> 級関数とします。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (オイラー＝ポアソン方程式)">
                <p><InlineMath math="F(x, u, p, q)" /> を <InlineMath math="C^3" /> 級とし、<InlineMath math="u" /> を上の許容関数のクラスにおける停留関数とする。このとき <InlineMath math="[a, b]" /> 上で</p>
                <BlockMath math="F_u - \frac{d}{dx}F_{u'} + \frac{d^2}{dx^2}F_{u''} = 0" />
                <p>が成り立つ。これを<b>オイラー＝ポアソン方程式（Euler–Poisson equation）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.3-1 と同様に積分記号下で微分すると</p>
                <BlockMath math="\delta J[u; \eta] = \int_a^b(F_u\eta + F_{u'}\eta' + F_{u''}\eta'')\,dx" />
                <p>である。<InlineMath math="F \in C^3" />、<InlineMath math="u \in C^4" /> なので <InlineMath math="F_{u'}" /> は <InlineMath math="C^1" /> 級、<InlineMath math="F_{u''}" /> は <InlineMath math="C^2" /> 級の <InlineMath math="x" /> の関数である。第 2 項を 1 回、第 3 項を 2 回部分積分すると</p>
                <BlockMath math="\begin{aligned} \int_a^b F_{u'}\eta'\,dx &= \big[F_{u'}\eta\big]_a^b - \int_a^b(F_{u'})'\eta\,dx, \\ \int_a^b F_{u''}\eta''\,dx &= \big[F_{u''}\eta' - (F_{u''})'\eta\big]_a^b \\ &\quad + \int_a^b(F_{u''})''\eta\,dx \end{aligned}" />
                <p>で、両端で <InlineMath math="\eta = \eta' = 0" /> なので境界項は消える。よって</p>
                <BlockMath math="\delta J[u; \eta] = \int_a^b\big(F_u - (F_{u'})' + (F_{u''})''\big)\eta\,dx" />
                <p>である。括弧内は連続で、内部の小区間の外で 0 となる任意の <InlineMath math="C^4" /> 級関数は変分方向なので、Lemma 2.1-1（<InlineMath math="k = 4" />）から括弧内は恒等的に 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                代表的な応用は、荷重を受けた梁のたわみです。
            </p>

            <ContentBox type="example" title="Example 2.3-1 (弾性梁)">
                <p>長さ <InlineMath math="L" /> の梁のたわみ <InlineMath math="u(x)" /> の全エネルギーは、曲げの弾性エネルギーから分布荷重 <InlineMath math="q" /> の仕事を引いた</p>
                <BlockMath math="J[u] = \int_0^L\Big(\frac{EI}{2}u''^2 - qu\Big)\,dx" />
                <p>である（<InlineMath math="EI" /> は曲げ剛性）。<InlineMath math="F_u = -q" />、<InlineMath math="F_{u'} = 0" />、<InlineMath math="F_{u''} = EIu''" /> なので、オイラー＝ポアソン方程式は <InlineMath math="-q + EIu'''' = 0" />、すなわち梁の方程式 <InlineMath math="EIu'''' = q" /> である。両端を固定（<InlineMath math="u = u' = 0" />）し、<InlineMath math="q" /> が一定のとき</p>
                <BlockMath math="u = \frac{q}{24EI}x^2(L - x)^2" />
                <p>は <InlineMath math="x^2(L - x)^2 = x^4 - 2Lx^3 + L^2x^2" /> の 4 階導関数が 24 なので方程式を満たし、<InlineMath math="u" /> と <InlineMath math="u'" /> が両端で 0 になる。最大たわみは中央で <InlineMath math="u(L/2) = qL^4/(384EI)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (4 つの境界条件)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1 u''^2\,dx" />、<InlineMath math="u(0) = u'(0) = 0" />、<InlineMath math="u(1) = 1" />、<InlineMath math="u'(1) = 0" /> とする。オイラー＝ポアソン方程式は <InlineMath math="2u'''' = 0" /> なので <InlineMath math="u" /> は 3 次式である。<InlineMath math="u(0) = u'(0) = 0" /> から <InlineMath math="u = Ax^2 + Bx^3" /> で、残りの条件から <InlineMath math="A + B = 1" />、<InlineMath math="2A + 3B = 0" />、よって <InlineMath math="A = 3" />、<InlineMath math="B = -2" /> で</p>
                <BlockMath math="u = 3x^2 - 2x^3" />
                <p>である。このとき <InlineMath math="\displaystyle J[u] = \int_0^1(6 - 12x)^2\,dx = 12" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2 つの例とも、4 階の方程式の解を定めるのに 4 つの境界条件を使いました。
            </p>

            <ContentBox type="remark" title="境界条件の数とスプライン">
                <p>オイラー＝ポアソン方程式は一般に 4 階の常微分方程式なので、両端で 2 つずつ、計 4 つの境界条件が必要です。端点を固定しない場合に何が条件になるかは、自然境界条件（§3.1）で扱います。なお、与えられた点を通る関数のうち <InlineMath math="\int u''^2\,dx" /> を最小にするものは、各区間で 3 次式になります。これが数値計算やコンピュータグラフィックスで使われる 3 次スプラインで、「しなやかな定規（spline）」を点に押し当てたときの形を数学化したものです。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">未知関数が複数の場合</h2>

            <p className="leading-relaxed">
                空間内の曲線や、複数の質点の運動では、未知関数が複数あります。<InlineMath math="u = (u_1, \ldots, u_n)" /> とし、各成分の端点の値を指定した <InlineMath math="C^2" /> 級関数のクラスで <InlineMath math="\displaystyle J[u] = \int_a^b F(x, u_1, \ldots, u_n, u_1', \ldots, u_n')\,dx" /> を考えます。変分方向は <InlineMath math="\eta = (\eta_1, \ldots, \eta_n)" />（各 <InlineMath math="\eta_k \in C^2_0" />）です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (連立 E-L 方程式)">
                <p><InlineMath math="F" /> が <InlineMath math="C^2" /> 級で、<InlineMath math="u" /> が停留関数ならば、各 <InlineMath math="k = 1, \ldots, n" /> について</p>
                <BlockMath math="F_{u_k} - \frac{d}{dx}F_{u_k'} = 0" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.3-1 と同様に <InlineMath math="\displaystyle \delta J[u; \eta] = \int_a^b\sum_k(F_{u_k}\eta_k + F_{u_k'}\eta_k')\,dx" /> である。<InlineMath math="k" /> を固定し、<InlineMath math="k" /> 番目の成分だけが <InlineMath math="\eta_k \in C^2_0" /> で残りが 0 の変分方向をとると、和は第 <InlineMath math="k" /> 項だけになる。これは 1 変数の場合と同じ形なので、Theorem 2.1-1 の証明と同様に部分積分と Lemma 2.1-1 を使えば、<InlineMath math="F_{u_k} - \frac{d}{dx}F_{u_k'} = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                空間曲線の最短経路に応用します。
            </p>

            <ContentBox type="example" title="Example 2.3-3 (空間の最短経路)">
                <p>曲線 <InlineMath math="r(t) = (x(t), y(t), z(t))" />（<InlineMath math="0 \le t \le 1" />、<InlineMath math="\dot{r} \ne 0" />）の長さは <InlineMath math="\displaystyle J = \int_0^1|\dot{r}|\,dt" /> である。<InlineMath math="F = \sqrt{\dot{x}^2 + \dot{y}^2 + \dot{z}^2}" /> は <InlineMath math="x, y, z" /> を含まないので、連立 E-L 方程式は</p>
                <BlockMath math="\frac{d}{dt}\frac{\dot{x}}{|\dot{r}|} = \frac{d}{dt}\frac{\dot{y}}{|\dot{r}|} = \frac{d}{dt}\frac{\dot{z}}{|\dot{r}|} = 0" />
                <p>である。よって単位接ベクトル <InlineMath math="T = \dot{r}/|\dot{r}|" /> は一定で、<InlineMath math="\displaystyle r(t) = r(0) + \big(\int_0^t|\dot{r}|\,ds\big)T" /> は直線上を動く。最短経路の候補は 2 点を結ぶ線分である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (ポテンシャル中の質点)">
                <p>質量 <InlineMath math="m" /> の質点の位置を <InlineMath math="q(t) \in \mathbb{R}^3" />、ポテンシャルを <InlineMath math="V(q)" /> とし、ラグランジアンを運動エネルギーとポテンシャルの差</p>
                <BlockMath math="L = \frac{m}{2}|\dot{q}|^2 - V(q)" />
                <p>とする。<InlineMath math="L_{q_k} = -\partial V/\partial q_k" />、<InlineMath math="L_{\dot{q}_k} = m\dot{q}_k" /> なので、連立 E-L 方程式は</p>
                <BlockMath math="m\ddot{q}_k = -\frac{\partial V}{\partial q_k} \qquad (k = 1, 2, 3)" />
                <p>であり、ニュートンの運動方程式 <InlineMath math="m\ddot{q} = -\nabla V" /> と一致する。運動の法則が変分原理として書けることは、Chapter 5 のハミルトン形式の出発点になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.3-3 の 3 本の方程式は、互いに独立ではありません。
            </p>

            <ContentBox type="remark" title="パラメータのとり方によらない汎関数">
                <p>弧長 <InlineMath math="\int|\dot{r}|\,dt" /> は、パラメータ <InlineMath math="t" /> を単調な変換 <InlineMath math="t = t(s)" /> で取り替えても値が変わりません。そのため、同じ曲線を別のパラメータで表したものもすべて極値曲線になり、E-L 方程式は解を一意に決められません。実際、3 本の方程式に <InlineMath math="\dot{r}" /> を掛けて足すと恒等的に 0 になり、独立な方程式は 2 本しかありません。弧長をパラメータにとる（<InlineMath math="|\dot{r}| = 1" />）と、方程式は <InlineMath math="\ddot{r} = 0" /> という扱いやすい形になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「高階導関数を含む場合」の内容を、次にまとめます。次の第3章では「境界条件と横断性条件」を学びます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2 階導関数を含む汎関数の停留関数は、オイラー＝ポアソン方程式 <InlineMath math="F_u - (F_{u'})' + (F_{u''})'' = 0" /> を満たす。</li>
                    <li>梁の曲げエネルギーからは梁の方程式 <InlineMath math="EIu'''' = q" /> が得られ、4 つの境界条件が必要になる。</li>
                    <li>未知関数が複数あれば、各成分について E-L 方程式が成り立つ。</li>
                    <li>運動エネルギーとポテンシャルの差の汎関数から、ニュートンの運動方程式が導かれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
