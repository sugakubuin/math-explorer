import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondVariation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                E-L 方程式は極値の必要条件にすぎず、その解が本当に最小点かどうかは別に調べなければなりません。1 変数関数では 2 階微分の符号で極小を判定しました。この章では同じことを汎関数について行います。この節では、<InlineMath math="J[u + \varepsilon\eta]" /> の 2 階微分である第二変分を定義して計算し、極小の必要条件と、凸性による十分条件を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二変分の定義</h2>

            <p className="leading-relaxed">
                第一変分（Definition 1.3-1）が <InlineMath math="\varepsilon" /> についての 1 階微分だったので、2 階微分を考えるのは自然です。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (第二変分)">
                <p><InlineMath math="u \in \mathcal{A}" />、<InlineMath math="\eta \in C^2_0[a, b]" /> に対し、2 階微分係数</p>
                <BlockMath math="\delta^2J[u; \eta] = \frac{d^2}{d\varepsilon^2}J[u + \varepsilon\eta]\Big|_{\varepsilon = 0}" />
                <p>が存在するとき、これを <InlineMath math="J" /> の <InlineMath math="u" /> における <InlineMath math="\eta" /> 方向の<b>第二変分（second variation）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (展開による計算)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1 u'^2\,dx" /> では</p>
                <BlockMath math="\begin{aligned} J[u + \varepsilon\eta] &= J[u] + 2\varepsilon\int_0^1 u'\eta'\,dx \\ &\quad + \varepsilon^2\int_0^1\eta'^2\,dx \end{aligned}" />
                <p>なので、<InlineMath math="\displaystyle \delta^2J[u; \eta] = 2\int_0^1\eta'^2\,dx" /> である。この値は <InlineMath math="u" /> によらず、<InlineMath math="\eta \ne 0" /> なら正である（<InlineMath math="\eta' \equiv 0" /> と <InlineMath math="\eta(0) = 0" /> から <InlineMath math="\eta \equiv 0" /> となるため）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般の積分汎関数では、Proposition 1.3-1 と同様に積分記号下で 2 回微分します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (第二変分の公式)">
                <p><InlineMath math="F" /> が <InlineMath math="C^2" /> 級なら、<InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u')\,dx" /> について</p>
                <BlockMath math="\delta^2J[u; \eta] = \int_a^b\big(F_{uu}\eta^2 + 2F_{uu'}\eta\eta' + F_{u'u'}\eta'^2\big)\,dx" />
                <p>が成り立つ。ここで 2 階偏導関数は <InlineMath math="(x, u, u')" /> で評価する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.3-1 の証明から、<InlineMath math="\phi(\varepsilon) = J[u + \varepsilon\eta]" /> について</p>
                <BlockMath math="\phi'(\varepsilon) = \int_a^b\big(F_u^{(\varepsilon)}\eta + F_{u'}^{(\varepsilon)}\eta'\big)\,dx" />
                <p>である。ここで <InlineMath math="F_u^{(\varepsilon)}" /> は <InlineMath math="(x, u + \varepsilon\eta, u' + \varepsilon\eta')" /> での値を表す。<InlineMath math="F \in C^2" /> なので、被積分関数の <InlineMath math="\varepsilon" /> 偏導関数</p>
                <BlockMath math="\begin{aligned} &F_{uu}^{(\varepsilon)}\eta^2 + F_{uu'}^{(\varepsilon)}\eta\eta' \\ &\quad + F_{u'u}^{(\varepsilon)}\eta'\eta + F_{u'u'}^{(\varepsilon)}\eta'^2 \end{aligned}" />
                <p>は <InlineMath math="(x, \varepsilon)" /> について連続であり、もう一度積分記号下で微分できる。<InlineMath math="F_{uu'} = F_{u'u}" /> として <InlineMath math="\varepsilon = 0" /> とおけば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                中央の交差項 <InlineMath math="2F_{uu'}\eta\eta'" /> は、<InlineMath math="2\eta\eta' = (\eta^2)'" /> と見て部分積分すれば消せます。こうして第二変分を <InlineMath math="\eta'^2" /> と <InlineMath math="\eta^2" /> だけの形に整理しておくと、後のルジャンドル条件やヤコビ方程式の議論が見通しよくなります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (第二変分の標準形)">
                <p><InlineMath math="F" /> が <InlineMath math="C^3" /> 級なら、<InlineMath math="u \in \mathcal{A}" />、<InlineMath math="\eta \in C^2_0[a, b]" /> に対して</p>
                <BlockMath math="\delta^2J[u; \eta] = \int_a^b\big(P\eta'^2 + Q\eta^2\big)\,dx" />
                <p>が成り立つ。ここで</p>
                <BlockMath math="P = F_{u'u'}, \qquad Q = F_{uu} - \frac{d}{dx}F_{uu'}" />
                <p>であり、いずれも <InlineMath math="(x, u(x), u'(x))" /> で評価した <InlineMath math="x" /> の連続関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F \in C^3" />、<InlineMath math="u \in C^2" /> なので <InlineMath math="x \mapsto F_{uu'}(x, u, u')" /> は <InlineMath math="C^1" /> 級である。部分積分と <InlineMath math="\eta(a) = \eta(b) = 0" /> から</p>
                <BlockMath math="\begin{aligned} \int_a^b 2F_{uu'}\eta\eta'\,dx &= \big[F_{uu'}\eta^2\big]_a^b \\ &\quad - \int_a^b\Big(\frac{d}{dx}F_{uu'}\Big)\eta^2\,dx \end{aligned}" />
                <p>で、境界項は 0 である。これを Proposition 4.1-1 に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="P" /> と <InlineMath math="Q" /> を具体的に計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-2 (<InlineMath math="P" /> と <InlineMath math="Q" /> の計算)</span>}>
                <p><InlineMath math="F = u'^2 - u^2" /> では <InlineMath math="F_{u'u'} = 2" />、<InlineMath math="F_{uu} = -2" />、<InlineMath math="F_{uu'} = 0" /> なので、<InlineMath math="P = 2" />、<InlineMath math="Q = -2" /> であり、どの <InlineMath math="u" /> でも</p>
                <BlockMath math="\delta^2J[u; \eta] = 2\int_a^b(\eta'^2 - \eta^2)\,dx" />
                <p>である。<InlineMath math="F = u\,u'" /> のように交差項だけを持つ場合は、<InlineMath math="P = 0" />、<InlineMath math="Q = 0 - \frac{d}{dx}1 = 0" /> で第二変分は 0 になる。実際 <InlineMath math="\int uu'\,dx = [u^2/2]_a^b" /> は端点の値だけで決まる定数である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極値判定への応用</h2>

            <p className="leading-relaxed">
                1 変数関数の極小点では 2 階微分が 0 以上でした。同じ議論で、弱極小では第二変分が 0 以上になります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (第二変分による必要条件)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級とし、<InlineMath math="u \in \mathcal{A}" /> が <InlineMath math="J" /> の弱極小であるとする。このとき、すべての <InlineMath math="\eta \in C^2_0[a, b]" /> について</p>
                <BlockMath math="\delta^2J[u; \eta] \ge 0" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\phi(\varepsilon) = J[u + \varepsilon\eta]" /> は <InlineMath math="C^2" /> 級で、Theorem 1.3-1 の証明と同様に <InlineMath math="\varepsilon = 0" /> で極小となる。よって <InlineMath math="\phi'(0) = 0" /> である。もし <InlineMath math="\phi''(0) < 0" /> なら、テイラーの定理 <InlineMath math="\phi(\varepsilon) = \phi(0) + \frac{1}{2}\phi''(\theta\varepsilon)\varepsilon^2" />（<InlineMath math="0 < \theta < 1" />）と <InlineMath math="\phi''" /> の連続性から、小さい <InlineMath math="\varepsilon \ne 0" /> で <InlineMath math="\phi(\varepsilon) < \phi(0)" /> となり矛盾する。よって <InlineMath math="\delta^2J[u; \eta] = \phi''(0) \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この必要条件を使うと、停留関数が極小でないことを示せる場合があります。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (区間が長いと極小でない)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^T(u'^2 - u^2)\,dx" />、<InlineMath math="u(0) = u(T) = 0" /> とする。E-L 方程式 <InlineMath math="u'' + u = 0" /> の解 <InlineMath math="u = 0" /> は停留関数である。<InlineMath math="\eta = \sin(\pi x/T)" /> とすると、Example 4.1-2 と <InlineMath math="\displaystyle \int_0^T\sin^2(\pi x/T)\,dx = \int_0^T\cos^2(\pi x/T)\,dx = T/2" /> から</p>
                <BlockMath math="\delta^2J[0; \eta] = 2\Big(\frac{\pi^2}{T^2} - 1\Big)\frac{T}{2} = T\Big(\frac{\pi^2}{T^2} - 1\Big)" />
                <p>である。<InlineMath math="T > \pi" /> なら負なので、Theorem 4.1-1 から <InlineMath math="u = 0" /> は弱極小でない。実際、<InlineMath math="J[\varepsilon\eta] = \varepsilon^2\delta^2J[0; \eta]/2 < 0 = J[0]" /> である。<InlineMath math="T < \pi" /> の場合は §4.3 で扱う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                反対に、極小であることを示すための十分条件として最も扱いやすいのは、ラグランジアンの凸性です。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (凸性による十分条件)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級とし、各 <InlineMath math="x" /> で <InlineMath math="(u, p) \mapsto F(x, u, p)" /> が凸関数であるとする。このとき、E-L 方程式を満たす <InlineMath math="u \in \mathcal{A}" /> は <InlineMath math="J" /> の <InlineMath math="\mathcal{A}" /> における最小点である。さらに各 <InlineMath math="x" /> で <InlineMath math="(u, p)" /> について狭義凸なら、最小点はただ一つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>微分可能な凸関数のグラフは接平面より上にあるので、各 <InlineMath math="x" /> と <InlineMath math="(v, q)" /> について</p>
                <BlockMath math="\begin{aligned} F(x, v, q) &\ge F(x, u, p) + F_u(x, u, p)(v - u) \\ &\quad + F_{u'}(x, u, p)(q - p) \end{aligned}" />
                <p>である。任意の許容関数 <InlineMath math="v = u + \eta" />（<InlineMath math="\eta \in C^2_0" />）について、<InlineMath math="(v, q) = (v(x), v'(x))" />、<InlineMath math="(u, p) = (u(x), u'(x))" /> とおいて積分すると</p>
                <BlockMath math="J[v] - J[u] \ge \int_a^b(F_u\eta + F_{u'}\eta')\,dx = \delta J[u; \eta]" />
                <p>である。<InlineMath math="u" /> は E-L 方程式を満たすので Theorem 2.1-1 から停留関数で、右辺は 0 である。よって <InlineMath math="J[v] \ge J[u]" /> である。</p>
                <p>狭義凸なら、<InlineMath math="(v, q) \ne (u, p)" /> のとき接平面の不等式は狭義になる。<InlineMath math="J[v] = J[u]" /> なら、連続な非負関数（両辺の差）の積分が 0 なので各点で等号が成り立ち、<InlineMath math="v(x) = u(x)" /> がすべての <InlineMath math="x" /> で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                凸性はヘッセ行列や 2 階導関数の符号で確かめられます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (凸性の確認)">
                <p>(1) <InlineMath math="F = p^2 + u^2" /> のヘッセ行列は <InlineMath math="\mathrm{diag}(2, 2)" /> で正定値なので、<InlineMath math="F" /> は狭義凸である。よって Example 2.1-3 の <InlineMath math="u = \sinh x/\sinh 1" /> が唯一の最小点である。</p>
                <p>(2) 弧長 <InlineMath math="F = \sqrt{1 + p^2}" /> は <InlineMath math="F_{pp} = (1 + p^2)^{-3/2} > 0" /> から <InlineMath math="p" /> について凸で、<InlineMath math="u" /> を含まないので <InlineMath math="(u, p)" /> について凸である。よって端点を結ぶ線分が最小点である。</p>
                <p>(3) <InlineMath math="F = p^2 - u^2" /> は <InlineMath math="u" /> について凹なので定理が使えず、実際 Example 4.1-3 で <InlineMath math="T > \pi" /> なら最小点でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                凸性は強い仮定で、多くの問題では成り立ちません。そこで、停留関数の近くだけで第二変分を詳しく調べる必要があります。
            </p>

            <ContentBox type="remark" title="無限次元での注意">
                <p>有限次元では、勾配が 0 でヘッセ行列が正定値なら極小でした。無限次元では、すべての <InlineMath math="\eta \ne 0" /> で <InlineMath math="\delta^2J[u; \eta] > 0" /> というだけでは、<InlineMath math="\eta" /> の大きさに比べて第二変分がいくらでも小さくなりうるので、高次の項に負けて極小とならないことがあります。そのため、第二変分の正値性を「<InlineMath math="P = F_{u'u'}" /> の符号」（ルジャンドル条件、§4.2）と「ヤコビ方程式の解の零点」（ヤコビの条件、§4.3）という扱いやすい条件に分解して調べます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「第二変分の定義と計算」の内容を、次にまとめます。続く §4.2 では「ルジャンドル条件」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第二変分は <InlineMath math="J[u + \varepsilon\eta]" /> の <InlineMath math="\varepsilon = 0" /> での 2 階微分係数である。</li>
                    <li><InlineMath math="F \in C^3" /> なら <InlineMath math="\delta^2J = \int(P\eta'^2 + Q\eta^2)\,dx" />、<InlineMath math="P = F_{u'u'}" />、<InlineMath math="Q = F_{uu} - (F_{uu'})'" /> と書ける。</li>
                    <li>弱極小では第二変分が 0 以上である。</li>
                    <li><InlineMath math="F" /> が <InlineMath math="(u, u')" /> について凸なら、E-L 方程式の解は最小点である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
