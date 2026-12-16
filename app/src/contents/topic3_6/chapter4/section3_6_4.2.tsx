import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LegendreCondition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第二変分 <InlineMath math="\int(P\eta'^2 + Q\eta^2)\,dx" />（Proposition 4.1-2）の符号は、一般には <InlineMath math="P" /> と <InlineMath math="Q" /> の両方に依存します。しかし、<InlineMath math="\eta" /> を小さな区間で激しく変化させると、<InlineMath math="\eta'" /> の項が支配的になります。この観察から、弱極小では <InlineMath math="P = F_{u'u'}" /> が負になれないことがわかります。これがルジャンドル条件で、関数ひとつの符号だけで判定できる便利な必要条件です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルジャンドル条件の導出</h2>

            <p className="leading-relaxed">
                幅 <InlineMath math="h" /> の区間に収まる山形の <InlineMath math="\eta" /> を考えると、<InlineMath math="\eta" /> の大きさは 1 以下のままで、<InlineMath math="\eta'" /> は <InlineMath math="1/h" /> 程度に大きくなります。すると <InlineMath math="\int P\eta'^2" /> は <InlineMath math="1/h" /> 程度、<InlineMath math="\int Q\eta^2" /> は <InlineMath math="h" /> 程度になり、<InlineMath math="h \to 0" /> で前者が勝ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ルジャンドル条件)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級とし、<InlineMath math="u \in \mathcal{A}" /> が <InlineMath math="J" /> の弱極小であるとする。このとき <InlineMath math="[a, b]" /> 全体で</p>
                <BlockMath math="F_{u'u'}(x, u(x), u'(x)) \ge 0" />
                <p>が成り立つ。これを<b>ルジャンドル条件（Legendre condition）</b>という。弱極大では <InlineMath math="F_{u'u'} \le 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P(x) = F_{u'u'}(x, u, u')" /> とし、ある <InlineMath math="x_0" /> で <InlineMath math="P(x_0) = -2\kappa < 0" /> と仮定する。<InlineMath math="P" /> は連続なので、<InlineMath math="x_0" /> が端点であっても、区間 <InlineMath math="[c, c + h_0] \subset (a, b)" /> で <InlineMath math="P \le -\kappa" /> となるものがある。<InlineMath math="M" /> を <InlineMath math="[a, b]" /> 上の <InlineMath math="|F_{uu}|" />、<InlineMath math="|F_{uu'}|" /> の最大値とする。</p>
                <p><InlineMath math="0 < h \le h_0" /> に対して、<InlineMath math="[c, c + h]" /> 上で <InlineMath math="\eta_h = \sin^4(\pi(x - c)/h)" />、その外で 0 とおく。<InlineMath math="\sin^4" /> は 3 階までの導関数が区間の両端で 0 なので、<InlineMath math="\eta_h \in C^2_0[a, b]" /> である。<InlineMath math="|\eta_h| \le 1" /> で、<InlineMath math="\eta_h' = \frac{4\pi}{h}\sin^3\cos" /> から <InlineMath math="|\eta_h'| \le 4\pi/h" /> である。<InlineMath math="t = (x - c)/h" /> と置換し、<InlineMath math="\displaystyle \int_0^1\sin^6(\pi t)\cos^2(\pi t)\,dt = 5/128" /> を使うと</p>
                <BlockMath math="\int_a^b\eta_h'^2\,dx = \frac{16\pi^2}{h}\cdot\frac{5}{128} = \frac{5\pi^2}{8h}" />
                <p>である。Proposition 4.1-1 の 3 つの項を評価すると</p>
                <BlockMath math="\begin{aligned} \int P\eta_h'^2\,dx &\le -\frac{5\pi^2\kappa}{8h}, \\ \Big|\int F_{uu}\eta_h^2\,dx\Big| &\le Mh, \\ \Big|\int 2F_{uu'}\eta_h\eta_h'\,dx\Big| &\le 2M \cdot h \cdot \frac{4\pi}{h} = 8\pi M \end{aligned}" />
                <p>なので</p>
                <BlockMath math="\delta^2J[u; \eta_h] \le -\frac{5\pi^2\kappa}{8h} + Mh + 8\pi M" />
                <p>である。右辺は <InlineMath math="h \to 0" /> で <InlineMath math="-\infty" /> に発散するので、小さい <InlineMath math="h" /> で <InlineMath math="\delta^2J[u; \eta_h] < 0" /> となり、Theorem 4.1-1 に反する。弱極大は <InlineMath math="-J" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ルジャンドル条件は、<InlineMath math="F" /> を <InlineMath math="u'" /> について 2 回微分するだけで確かめられます。
            </p>

            <ContentBox type="example" title="Example 4.2-1 (最速降下線)">
                <p><InlineMath math="F = y^{-1/2}(1 + y'^2)^{1/2}" /> を <InlineMath math="y'" /> について 2 回微分すると、<InlineMath math="\frac{d^2}{dp^2}\sqrt{1 + p^2} = (1 + p^2)^{-3/2}" /> から</p>
                <BlockMath math="F_{y'y'} = \frac{1}{\sqrt{y}\,(1 + y'^2)^{3/2}}" />
                <p>である。<InlineMath math="y > 0" /> では正なので、サイクロイド（Example 2.2-2）はルジャンドル条件を満たす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (ルジャンドル条件が破れる例)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1(u'^2 - u'^4)\,dx" />、<InlineMath math="u(0) = 0" />、<InlineMath math="u(1) = 1" /> とする。<InlineMath math="F" /> は <InlineMath math="u'" /> だけの関数なので、E-L 方程式 <InlineMath math="\frac{d}{dx}F_{u'} = 0" /> は直線で満たされ、<InlineMath math="u = x" /> は停留関数である。しかし</p>
                <BlockMath math="F_{u'u'} = 2 - 12u'^2 = 2 - 12 = -10 < 0" />
                <p>なので、Theorem 4.2-1 から <InlineMath math="u = x" /> は弱極小でない。実際、Proposition 4.1-1 から <InlineMath math="\displaystyle \delta^2J[x; \eta] = -10\int_0^1\eta'^2\,dx < 0" />（<InlineMath math="\eta \ne 0" />）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">必要条件と十分条件の差</h2>

            <p className="leading-relaxed">
                ルジャンドル条件は必要条件であって、十分条件ではありません。<InlineMath math="P > 0" /> でも、<InlineMath math="Q" /> の項が大きく負になれば第二変分は負になりえます。
            </p>

            <ContentBox type="example" title="Example 4.2-3 (ルジャンドル条件は十分でない)">
                <p><InlineMath math="F = u'^2 - u^2" /> では <InlineMath math="F_{u'u'} = 2 > 0" /> で、どの関数でもルジャンドル条件が成り立つ。しかし Example 4.1-3 で見たように、<InlineMath math="[0, T]" />、<InlineMath math="T > \pi" /> では停留関数 <InlineMath math="u = 0" /> に対して <InlineMath math="\delta^2J[0; \sin(\pi x/T)] < 0" /> であり、<InlineMath math="u = 0" /> は弱極小でない。幅の広い <InlineMath math="\eta" /> では <InlineMath math="\eta'" /> が小さく、<InlineMath math="Q = -2" /> の項が勝つからである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-4 (退化した場合)">
                <p><InlineMath math="\displaystyle J[u] = \int_{-1}^1 u'^3\,dx" />、<InlineMath math="u(\pm 1) = 0" /> とする。<InlineMath math="\delta J[0; \eta] = \int 3u'^2\eta'\,dx = 0" /> なので <InlineMath math="u = 0" /> は停留関数で、<InlineMath math="F_{u'u'} = 6u' = 0" /> なのでルジャンドル条件（<InlineMath math="\ge 0" />）も満たす。しかし <InlineMath math="J[\varepsilon\eta] = \varepsilon^3\int\eta'^3\,dx" /> である。<InlineMath math="\eta = x(1 - x^2)" /> では <InlineMath math="\eta' = 1 - 3x^2" /> で</p>
                <BlockMath math="\int_{-1}^1(1 - 3x^2)^3\,dx = 2\Big(1 - 3 + \frac{27}{5} - \frac{27}{7}\Big) = -\frac{32}{35}" />
                <p>なので、<InlineMath math="J[\varepsilon\eta] = -\frac{32}{35}\varepsilon^3" /> は <InlineMath math="\varepsilon" /> の符号によって正にも負にもなる。<InlineMath math="u = 0" /> は弱極小でも弱極大でもない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 4.2-4 のように <InlineMath math="P = 0" /> となる点がある退化した場合には、第二変分からは何も言えません。そこで十分条件を論じるときは、等号を除いた条件を仮定します。
            </p>

            <ContentBox type="remark" title="強化されたルジャンドル条件と凸性">
                <p><InlineMath math="[a, b]" /> 全体で <InlineMath math="F_{u'u'} > 0" /> となる条件を<b>強化されたルジャンドル条件</b>と呼びます。これは、各点で <InlineMath math="F" /> が <InlineMath math="u'" /> の関数として狭義凸であることを意味します。凸性は、折れ点が生じないこと（Corollary 3.4-1）や、Chapter 5 のルジャンドル変換が可逆であることの鍵にもなります。凸関数とその双対（凸共役）の理論は、凸解析で体系的に扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ルジャンドル条件」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「ヤコビ方程式と共役点」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱極小では <InlineMath math="F_{u'u'} \ge 0" /> が成り立つ（ルジャンドル条件）。</li>
                    <li>証明では、幅の狭い変分方向を使って第二変分の <InlineMath math="\eta'^2" /> の項を支配的にする。</li>
                    <li><InlineMath math="F_{u'u'} < 0" /> となる停留関数は弱極小でない。</li>
                    <li>ルジャンドル条件は十分条件でなく、区間が長いと <InlineMath math="Q" /> の項によって極小性が失われる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
