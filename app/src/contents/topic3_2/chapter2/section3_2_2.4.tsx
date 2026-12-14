import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchyRiemann() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                複素微分可能性は「あらゆる方向からの極限が一致する」という条件でした。これを実部 <InlineMath math="u" /> と虚部 <InlineMath math="v" /> の偏微分の言葉に翻訳したものが、コーシー＝リーマンの方程式です。本節ではこの方程式が正則性の判定法になることを示し、正則関数と調和関数の関係を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義に従って差分商の極限を調べるのは、関数が複雑になると手間がかかります。実部と虚部の偏微分を計算するだけで判定できる方法があれば便利です。この節でその方法を導きます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー＝リーマンの方程式</h2>

            <p>
                実軸方向と虚軸方向の2方向から極限をとるだけで、<InlineMath math="u" /> と <InlineMath math="v" /> の偏導関数の間に関係式が現れます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (コーシー＝リーマンの方程式の必要性)">
                <p><InlineMath math="f = u + iv" /> が <InlineMath math="a = x_0 + iy_0" /> で複素微分可能ならば、<InlineMath math="u" />、<InlineMath math="v" /> は <InlineMath math="(x_0, y_0)" /> で偏微分可能であり、</p>
                <BlockMath math="u_x = v_y, \qquad u_y = -v_x" />
                <p className="mt-2">が <InlineMath math="(x_0, y_0)" /> で成り立つ。この連立方程式を<b>コーシー＝リーマンの方程式（Cauchy-Riemann equations）</b>、略して C-R 方程式という。さらに <InlineMath math="f'(a) = u_x + iv_x = v_y - iu_y" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h" /> を実数 <InlineMath math="t" /> に制限して <InlineMath math="h = t \to 0" /> とすると、差分商は</p>
                <BlockMath math="\begin{aligned} \frac{f(a + t) - f(a)}{t} &= \frac{u(x_0 + t, y_0) - u(x_0, y_0)}{t} \\ &\quad + i\frac{v(x_0 + t, y_0) - v(x_0, y_0)}{t} \end{aligned}" />
                <p className="mt-2">であり、これが <InlineMath math="f'(a)" /> に収束する。Proposition 2.2-1 より実部と虚部はそれぞれ収束するので、<InlineMath math="u_x" />、<InlineMath math="v_x" /> が存在して <InlineMath math="f'(a) = u_x + iv_x" /> である。次に <InlineMath math="h = it" />（<InlineMath math="t" /> は実数）として <InlineMath math="t \to 0" /> とすると</p>
                <BlockMath math="\begin{aligned} \frac{f(a + it) - f(a)}{it} &= \frac{v(x_0, y_0 + t) - v(x_0, y_0)}{t} \\ &\quad - i\frac{u(x_0, y_0 + t) - u(x_0, y_0)}{t} \end{aligned}" />
                <p className="mt-2">も <InlineMath math="f'(a)" /> に収束するので、<InlineMath math="f'(a) = v_y - iu_y" /> である。2つの表示の実部と虚部を比べて <InlineMath math="u_x = v_y" />、<InlineMath math="v_x = -u_y" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆に、<InlineMath math="u" /> と <InlineMath math="v" /> が十分に滑らかで C-R 方程式を満たせば、<InlineMath math="f" /> は複素微分可能になります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (コーシー＝リーマンの方程式の十分性)">
                <p><InlineMath math="f = u + iv" /> が点 <InlineMath math="a = x_0 + iy_0" /> の近傍で定義され、<InlineMath math="u" />、<InlineMath math="v" /> が <InlineMath math="(x_0, y_0)" /> で全微分可能で、そこで C-R 方程式を満たすならば、<InlineMath math="f" /> は <InlineMath math="a" /> で複素微分可能で <InlineMath math="f'(a) = u_x + iv_x" /> である。とくに、開集合 <InlineMath math="U" /> 上で <InlineMath math="u" />、<InlineMath math="v" /> が <InlineMath math="C^1" /> 級で C-R 方程式を満たせば、<InlineMath math="f" /> は <InlineMath math="U" /> 上で正則である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = h_1 + ih_2" /> とする。全微分可能性より</p>
                <BlockMath math="\begin{aligned} &u(x_0 + h_1, y_0 + h_2) - u(x_0, y_0) \\ &\quad = u_x h_1 + u_y h_2 + \varepsilon_1(h)|h| \end{aligned}" />
                <p className="mt-2">と書け、<InlineMath math="\varepsilon_1(h) \to 0" />（<InlineMath math="h \to 0" />）である。<InlineMath math="v" /> についても同様に <InlineMath math="\varepsilon_2(h)" /> を定める。C-R 方程式 <InlineMath math="u_y = -v_x" />、<InlineMath math="v_y = u_x" /> を用いると</p>
                <BlockMath math="\begin{aligned} f(a + h) - f(a) &= (u_x h_1 - v_x h_2) + i(v_x h_1 + u_x h_2) \\ &\quad + (\varepsilon_1 + i\varepsilon_2)|h| \\ &= (u_x + iv_x)(h_1 + ih_2) + (\varepsilon_1 + i\varepsilon_2)|h| \end{aligned}" />
                <p className="mt-2">となる。両辺を <InlineMath math="h" /> で割ると、<InlineMath math="|h|/|h| = 1" /> より最後の項は <InlineMath math="0" /> に近づくので、差分商は <InlineMath math="u_x + iv_x" /> に収束する。後半は、<InlineMath math="C^1" /> 級の関数が全微分可能であること（微分積分学）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                C-R 方程式を使うと、正則性を偏微分の計算で判定できます。
            </p>

            <ContentBox type="example" title="Example 2.4-1 (C-R 方程式による判定)">
                <p><InlineMath math="f(z) = z^2" /> では <InlineMath math="u = x^2 - y^2" />、<InlineMath math="v = 2xy" /> なので <InlineMath math="u_x = 2x = v_y" />、<InlineMath math="u_y = -2y = -v_x" /> であり、C-R 方程式が全平面で成り立つ。<InlineMath math="f'(z) = u_x + iv_x = 2x + 2iy = 2z" /> は Example 2.3-1 と一致する。<InlineMath math="f(z) = \overline{z} = x - iy" /> では <InlineMath math="u_x = 1" />、<InlineMath math="v_y = -1" /> なので C-R 方程式はどこでも成り立たず、Theorem 2.4-1 より <InlineMath math="\overline{z}" /> はどこでも複素微分可能でない。<InlineMath math="f = x^2 + iy^2" /> では <InlineMath math="u_x = 2x" />、<InlineMath math="v_y = 2y" />、<InlineMath math="u_y = 0 = -v_x" /> なので、C-R 方程式は直線 <InlineMath math="y = x" /> 上でのみ成り立つ。<InlineMath math="u" />、<InlineMath math="v" /> は <InlineMath math="C^1" /> 級なので、Theorem 2.4-2 より <InlineMath math="f" /> はこの直線上の各点で複素微分可能であるが、直線は開集合を含まないので、<InlineMath math="f" /> はどの点でも正則でない。</p>

            </ContentBox>

            <p>
                実関数で「導関数が <InlineMath math="0" /> なら定数」が成り立つのと同様のことが、領域上の正則関数についても成り立ちます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 2.4-1 (導関数が <InlineMath math="0" /> の正則関数)</span>}>
                <p><InlineMath math="U" /> を領域とし、<InlineMath math="f = u + iv" /> を <InlineMath math="U" /> 上の正則関数とする。</p>
                <p className="mt-2">(1) <InlineMath math="U" /> 上で <InlineMath math="f' = 0" /> ならば、<InlineMath math="f" /> は定数である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> が実数値（<InlineMath math="v = 0" />）ならば、<InlineMath math="f" /> は定数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 2.4-1 より <InlineMath math="f' = u_x + iv_x = v_y - iu_y" /> なので、<InlineMath math="u_x = u_y = v_x = v_y = 0" /> が <InlineMath math="U" /> 上で成り立つ。とくに <InlineMath math="u" />、<InlineMath math="v" /> は <InlineMath math="C^1" /> 級である。<InlineMath math="U" /> に含まれる線分 <InlineMath math="[p, q]" /> 上で <InlineMath math="\varphi(t) = u((1 - t)p + tq)" /> とおくと、連鎖律（微分積分学）より <InlineMath math="\varphi'(t) = u_x \mathrm{Re}(q - p) + u_y \mathrm{Im}(q - p) = 0" /> なので、平均値の定理より <InlineMath math="\varphi(1) = \varphi(0)" />、すなわち <InlineMath math="u(q) = u(p)" /> である。<InlineMath math="U" /> の任意の2点は <InlineMath math="U" /> 内の折れ線で結べるので、線分ごとにこれを適用して <InlineMath math="u" /> は定数である。<InlineMath math="v" /> も同様である。</p>
                <p className="mt-2">(2) <InlineMath math="v = 0" /> なら <InlineMath math="v_x = v_y = 0" /> であり、C-R 方程式より <InlineMath math="u_x = v_y = 0" /> である。よって <InlineMath math="f' = u_x + iv_x = 0" /> となり、(1) より <InlineMath math="f" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                C-R 方程式は極座標でも書けます。原点を中心とする回転の対称性をもつ関数を調べるときに便利です。
            </p>

            <ContentBox type="remark" title="極座標による C-R 方程式">
                <p><InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> とし、<InlineMath math="u" />、<InlineMath math="v" /> を <InlineMath math="(r, \theta)" /> の関数と見なします。連鎖律より <InlineMath math="u_r = u_x\cos\theta + u_y\sin\theta" />、<InlineMath math="u_\theta = -u_x r\sin\theta + u_y r\cos\theta" /> であり、<InlineMath math="v" /> についても同様です。これらに C-R 方程式を代入すると</p>
                <BlockMath math="u_r = \frac{1}{r}v_\theta, \qquad v_r = -\frac{1}{r}u_\theta" />
                <p className="mt-2">が得られます（<InlineMath math="r > 0" />）。たとえば <InlineMath math="z^n = r^n\cos n\theta + ir^n\sin n\theta" /> では <InlineMath math="u_r = nr^{n-1}\cos n\theta" />、<InlineMath math="v_\theta/r = nr^{n-1}\cos n\theta" /> となり、確かに成り立ちます。§3.3 で対数関数の正則性を調べるときにもこの形が役立ちます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">コーシー＝リーマンの方程式は、<InlineMath math="u" /> と <InlineMath math="v" /> を勝手に選んで <InlineMath math="f = u + iv" /> を作っても、ほとんどの場合は正則にならないことを意味します。2つの関数の間には、強い結び付きがあるのです。その結び付きを、さらに詳しく見ます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">調和関数との関係</h2>

            <p>
                C-R 方程式をもう一度微分すると、<InlineMath math="u" /> と <InlineMath math="v" /> がそれぞれラプラス方程式を満たすことがわかります。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (調和関数)">
                <p>開集合 <InlineMath math="U" /> 上の <InlineMath math="C^2" /> 級の実数値関数 <InlineMath math="\phi" /> が、ラプラス方程式（Laplace equation）</p>
                <BlockMath math="\Delta\phi = \phi_{xx} + \phi_{yy} = 0" />
                <p className="mt-2">を満たすとき、<InlineMath math="\phi" /> を <InlineMath math="U" /> 上の<b>調和関数（harmonic function）</b>という。<InlineMath math="\Delta" /> を<b>ラプラシアン（Laplacian）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (調和関数の例)">
                <p><InlineMath math="\phi = x^2 - y^2" /> は <InlineMath math="\phi_{xx} + \phi_{yy} = 2 - 2 = 0" /> なので調和である。<InlineMath math="\phi = e^x\cos y" /> は <InlineMath math="\phi_{xx} = e^x\cos y" />、<InlineMath math="\phi_{yy} = -e^x\cos y" /> なので調和である。<InlineMath math="\phi = \log(x^2 + y^2)" />（原点以外）は <InlineMath math="\phi_x = 2x/(x^2 + y^2)" />、<InlineMath math="\phi_{xx} = 2(y^2 - x^2)/(x^2 + y^2)^2" /> であり、対称性から <InlineMath math="\phi_{yy} = 2(x^2 - y^2)/(x^2 + y^2)^2" /> なので調和である。一方 <InlineMath math="\phi = x^2 + y^2" /> は <InlineMath math="\Delta\phi = 4 \neq 0" /> なので調和でない。</p>

            </ContentBox>

            <p>
                例の <InlineMath math="x^2 - y^2" /> は <InlineMath math="z^2" /> の実部でした。これは偶然ではありません。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (正則関数の実部と虚部の調和性)">
                <p><InlineMath math="f = u + iv" /> が開集合 <InlineMath math="U" /> 上で正則で、<InlineMath math="u" />、<InlineMath math="v" /> が <InlineMath math="C^2" /> 級ならば、<InlineMath math="u" /> と <InlineMath math="v" /> は <InlineMath math="U" /> 上の調和関数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>C-R 方程式 <InlineMath math="u_x = v_y" /> を <InlineMath math="x" /> で、<InlineMath math="u_y = -v_x" /> を <InlineMath math="y" /> で偏微分すると <InlineMath math="u_{xx} = v_{yx}" />、<InlineMath math="u_{yy} = -v_{xy}" /> である。<InlineMath math="v" /> は <InlineMath math="C^2" /> 級なので <InlineMath math="v_{xy} = v_{yx}" />（微分積分学）であり、<InlineMath math="\Delta u = v_{yx} - v_{xy} = 0" /> となる。同様に <InlineMath math="v_x = -u_y" /> を <InlineMath math="x" /> で、<InlineMath math="v_y = u_x" /> を <InlineMath math="y" /> で偏微分すると <InlineMath math="\Delta v = -u_{yx} + u_{xy} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆に、調和関数を実部とする正則関数を探す問題を考えます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-2 (共役調和関数)">
                <p><InlineMath math="u" /> を開集合 <InlineMath math="U" /> 上の調和関数とする。<InlineMath math="f = u + iv" /> が <InlineMath math="U" /> 上で正則になるような実数値関数 <InlineMath math="v" /> を、<InlineMath math="u" /> の<b>共役調和関数（harmonic conjugate）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (共役調和関数の求め方)">
                <p><InlineMath math="u = x^2 - y^2" /> の共役調和関数を求める。C-R 方程式より <InlineMath math="v_y = u_x = 2x" /> なので、<InlineMath math="y" /> で積分して <InlineMath math="v = 2xy + \psi(x)" /> とおける。もう1つの式 <InlineMath math="v_x = -u_y = 2y" /> に代入すると <InlineMath math="2y + \psi'(x) = 2y" />、よって <InlineMath math="\psi" /> は定数であり、<InlineMath math="v = 2xy + C" />（<InlineMath math="C" /> は実定数）である。このとき <InlineMath math="u + iv = z^2 + iC" /> である。同様に <InlineMath math="u = e^x\cos y" /> なら、<InlineMath math="v_y = u_x = e^x\cos y" /> より <InlineMath math="v = e^x\sin y + \psi(x)" /> であり、<InlineMath math="v_x = -u_y = e^x\sin y" /> から <InlineMath math="\psi' = 0" /> となるので、<InlineMath math="v = e^x\sin y + C" /> である。</p>

            </ContentBox>

            <p>
                円板上では、共役調和関数は必ず存在します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (円板上の共役調和関数の存在と一意性)">
                <p><InlineMath math="u" /> を開円板 <InlineMath math="D = D(c, r)" /> 上の調和関数とすると、<InlineMath math="u" /> の共役調和関数 <InlineMath math="v" /> が <InlineMath math="D" /> 上に存在する。また <InlineMath math="v_1" />、<InlineMath math="v_2" /> がともに <InlineMath math="u" /> の共役調和関数なら、<InlineMath math="v_1 - v_2" /> は定数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = x_0 + iy_0" /> とし、<InlineMath math="(x, y) \in D" /> に対して</p>
                <BlockMath math="v(x, y) = \int_{y_0}^{y} u_x(x, t)\,dt - \int_{x_0}^{x} u_y(s, y_0)\,ds" />
                <p className="mt-2">とおく。これは中心から <InlineMath math="(x, y_0)" /> まで水平に進み、そこから <InlineMath math="(x, y)" /> まで垂直に進む折れ線に沿った積分であり、この折れ線上の点は中心からの距離が <InlineMath math="|(x, y) - (x_0, y_0)|" /> 以下なので <InlineMath math="D" /> に含まれる。微分積分学の基本定理より <InlineMath math="v_y(x, y) = u_x(x, y)" /> である。また <InlineMath math="u_{xx}" /> は連続なので積分記号下で微分でき（微分積分学）、ラプラス方程式 <InlineMath math="u_{xx} = -u_{yy}" /> を用いると</p>
                <BlockMath math="\begin{aligned} v_x(x, y) &= \int_{y_0}^{y} u_{xx}(x, t)\,dt - u_y(x, y_0) \\ &= -\int_{y_0}^{y} u_{yy}(x, t)\,dt - u_y(x, y_0) \\ &= -u_y(x, y) \end{aligned}" />
                <p className="mt-2">となる。よって <InlineMath math="u" />、<InlineMath math="v" /> は <InlineMath math="C^1" /> 級で C-R 方程式を満たし、Theorem 2.4-2 より <InlineMath math="u + iv" /> は正則である。一意性については、<InlineMath math="f_k = u + iv_k" /> とおくと <InlineMath math="(f_1 - f_2)/i = v_1 - v_2" /> は実数値の正則関数なので、Proposition 2.4-1 (2) より定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最後に、本節の結果の仮定について補足しておきます。
            </p>

            <ContentBox type="remark" title="仮定の役割">
                <p>Theorem 2.4-3 では <InlineMath math="u" />、<InlineMath math="v" /> が <InlineMath math="C^2" /> 級であることを仮定しましたが、この仮定は実は不要です。Chapter 5 で、正則関数の導関数は再び正則であり、正則関数は何回でも微分できることを示します（Theorem 5.1-2）。したがって正則関数の実部と虚部は自動的に <InlineMath math="C^\infty" /> 級であり、常に調和関数です。</p>
                <p className="mt-2">一方、Proposition 2.4-2 で領域を円板としたことには意味があります。<InlineMath math="u = \log|z| = \frac{1}{2}\log(x^2 + y^2)" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> 上で調和ですが、その共役調和関数は偏角 <InlineMath math="\arg z" /> であり、§3.3 で見るように <InlineMath math="\mathbb{C} \setminus \{0\}" /> 全体では連続に定めることができません。領域の形が解析的な性質に影響するというこの現象は、Chapter 4 の単連結性の議論につながります。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素微分可能なら C-R 方程式 <InlineMath math="u_x = v_y" />、<InlineMath math="u_y = -v_x" /> が成り立ち、<InlineMath math="f' = u_x + iv_x" /> である。</li>
                    <li><InlineMath math="u" />、<InlineMath math="v" /> が <InlineMath math="C^1" /> 級で C-R 方程式を満たせば <InlineMath math="f" /> は正則である。</li>
                    <li>領域上の正則関数は、導関数が <InlineMath math="0" /> なら定数であり、実数値なら定数である。</li>
                    <li>正則関数の実部と虚部は調和関数であり、円板上の調和関数は共役調和関数をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
