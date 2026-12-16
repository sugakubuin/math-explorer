import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NaturalBoundaryConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ここまでは両端の値を指定した固定端の問題を扱いました。しかし、片持ち梁の先端や、終点の高さを指定しない経路のように、端点の値が自由な問題も多くあります。E-L 方程式の導出では、固定端条件のおかげで部分積分の境界項が消えました。この節では、端点が自由な場合に境界項から新しい条件が生まれることを示します。これが自然境界条件です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自然境界条件の導出</h2>

            <p className="leading-relaxed">
                端点の値を指定しないとき、許容関数のクラスは広がり、変分方向も端点で 0 である必要がなくなります。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (自由端問題)">
                <p>右端を自由にした許容関数のクラスと変分方向の集合を</p>
                <BlockMath math="\begin{aligned} \mathcal{A}_b &= \{u \in C^2[a, b] : u(a) = \alpha\}, \\ V_b &= \{\eta \in C^2[a, b] : \eta(a) = 0\} \end{aligned}" />
                <p>とする。<InlineMath math="\mathcal{A}_b" /> で汎関数の極値を求める問題を、右端が<b>自由端</b>の問題という。<InlineMath math="u \in \mathcal{A}_b" /> がすべての <InlineMath math="\eta \in V_b" /> で</p>
                <BlockMath math="\delta J[u; \eta] = 0" />
                <p>を満たすとき、<InlineMath math="u" /> をこの問題の停留関数という。左端を自由にした場合、両端を自由にした場合も同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (自由端のクラス)">
                <p><InlineMath math="[0, 1]" />、<InlineMath math="u(0) = 0" /> で右端を自由にする。<InlineMath math="x" />、<InlineMath math="x^2" />、<InlineMath math="\sin x" /> はいずれも <InlineMath math="C^2" /> 級で <InlineMath math="x = 0" /> で 0 なので <InlineMath math="\mathcal{A}_b" /> に属し、右端の値 1、1、<InlineMath math="\sin 1" /> は異なってよい。また <InlineMath math="\eta = x" /> は <InlineMath math="\eta(0) = 0" />、<InlineMath math="\eta(1) = 1 \ne 0" /> で、固定端では許されないが <InlineMath math="V_b" /> には属する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="V_b" /> は固定端の変分方向 <InlineMath math="C^2_0" /> を含むので、自由端の停留関数は E-L 方程式を満たします。それに加えて、端点で 0 でない <InlineMath math="\eta" /> から境界での条件が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (自然境界条件)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 級とする。<InlineMath math="u \in \mathcal{A}_b" /> が右端自由の問題の停留関数であるための必要十分条件は、<InlineMath math="u" /> が E-L 方程式を満たし、かつ</p>
                <BlockMath math="F_{u'}(b, u(b), u'(b)) = 0" />
                <p>が成り立つことである。この端点での条件を<b>自然境界条件（natural boundary condition）</b>という。両端が自由なら、両端で <InlineMath math="F_{u'} = 0" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\eta \in V_b" /> に対して、Theorem 2.1-1 の証明と同じ部分積分を行うと、<InlineMath math="\eta(a) = 0" /> だが <InlineMath math="\eta(b)" /> は残るので</p>
                <BlockMath math="\delta J[u; \eta] = \int_a^b\Big(F_u - \frac{d}{dx}F_{u'}\Big)\eta\,dx + F_{u'}\big|_{x = b}\,\eta(b)" />
                <p>である。</p>
                <p>停留関数とする。<InlineMath math="C^2_0 \subset V_b" /> なので、<InlineMath math="\eta \in C^2_0" /> に対して第 2 項は消え、Theorem 2.1-1 から E-L 方程式が成り立つ。すると第 1 項はすべての <InlineMath math="\eta \in V_b" /> で 0 なので、<InlineMath math="F_{u'}|_{x = b}\eta(b) = 0" /> である。<InlineMath math="\eta = x - a" /> は <InlineMath math="V_b" /> に属し <InlineMath math="\eta(b) = b - a \ne 0" /> なので、<InlineMath math="F_{u'}|_{x = b} = 0" /> である。逆に E-L 方程式と自然境界条件が成り立てば、上式の両項が 0 になる。両端自由の場合は、左端でも同じ議論を行うと境界項 <InlineMath math="-F_{u'}|_{x = a}\eta(a)" /> から <InlineMath math="F_{u'}|_{x = a} = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                自然境界条件は、固定端条件の代わりに方程式の解を決める役割を果たします。
            </p>

            <ContentBox type="example" title="Example 3.1-2 (荷重を受けた弦の自由端)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1\big(\frac{1}{2}u'^2 - u\big)\,dx" />、<InlineMath math="u(0) = 0" />、右端自由とする。<InlineMath math="F_u = -1" />、<InlineMath math="F_{u'} = u'" /> なので E-L 方程式は <InlineMath math="u'' = -1" />、自然境界条件は <InlineMath math="u'(1) = 0" /> である。<InlineMath math="u = -x^2/2 + Bx" /> とおくと <InlineMath math="u'(1) = -1 + B = 0" /> から</p>
                <BlockMath math="u = x - \frac{x^2}{2}" />
                <p>である。このとき</p>
                <BlockMath math="\begin{aligned} J[u] &= \int_0^1\Big(\frac{(1 - x)^2}{2} - x + \frac{x^2}{2}\Big)\,dx \\ &= \frac{1}{6} - \frac{1}{2} + \frac{1}{6} = -\frac{1}{6} \end{aligned}" />
                <p>で、たとえば <InlineMath math="v = x" /> の値 <InlineMath math="\frac{1}{2} - \frac{1}{2} = 0" /> より小さい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (点から鉛直線への最短経路)">
                <p>点 <InlineMath math="(a, \alpha)" /> から鉛直線 <InlineMath math="x = b" /> への最短のグラフ曲線を求める。弧長汎関数の右端自由の問題であり、E-L 方程式から極値曲線は直線（Example 2.1-2）、自然境界条件は</p>
                <BlockMath math="F_{u'} = \frac{u'(b)}{\sqrt{1 + u'(b)^2}} = 0" />
                <p>なので <InlineMath math="u'(b) = 0" /> である。よって解は水平な線分 <InlineMath math="u = \alpha" /> で、鉛直線と直交する。点から直線への最短経路は垂線であるという幾何学の事実が、自然境界条件から得られた。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高階の場合と混合境界条件</h2>

            <p className="leading-relaxed">
                2 階導関数を含む汎関数（§2.3）では、部分積分を 2 回行うので、境界項も 2 種類現れます。右端で <InlineMath math="u" /> と <InlineMath math="u'" /> の両方を自由にすると、自然境界条件も 2 つになります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (梁の自然境界条件)">
                <p><InlineMath math="F(x, u, p, q)" /> を <InlineMath math="C^3" /> 級とし、<InlineMath math="\displaystyle J[u] = \int_a^b F(x, u, u', u'')\,dx" /> を、左端で <InlineMath math="u(a)" />、<InlineMath math="u'(a)" /> を指定し右端を自由にした <InlineMath math="C^4" /> 級関数のクラスで考える。停留関数はオイラー＝ポアソン方程式と、右端での</p>
                <BlockMath math="\begin{aligned} F_{u''} &= 0, \\ F_{u'} - \frac{d}{dx}F_{u''} &= 0 \end{aligned}" />
                <p>を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>変分方向は <InlineMath math="\eta(a) = \eta'(a) = 0" /> を満たす <InlineMath math="C^4" /> 級関数である。Theorem 2.3-1 の証明の部分積分で、左端の境界項は消え、右端の項が残るので</p>
                <BlockMath math="\begin{aligned} \delta J &= \int_a^b\big(F_u - (F_{u'})' + (F_{u''})''\big)\eta\,dx \\ &\quad + \big(F_{u'} - (F_{u''})'\big)\big|_b\,\eta(b) + F_{u''}\big|_b\,\eta'(b) \end{aligned}" />
                <p>である。両端で <InlineMath math="\eta = \eta' = 0" /> の変分方向から、Theorem 2.3-1 と同様にオイラー＝ポアソン方程式が成り立ち、積分の項は消える。次に <InlineMath math="\eta = (x - a)^2" /> をとると <InlineMath math="\eta(b) = (b - a)^2" />、<InlineMath math="\eta'(b) = 2(b - a)" />、<InlineMath math="\eta = (x - a)^3" /> をとると <InlineMath math="\eta(b) = (b - a)^3" />、<InlineMath math="\eta'(b) = 3(b - a)^2" /> である。2 つの境界項の係数を <InlineMath math="A" />、<InlineMath math="B" /> とすると</p>
                <BlockMath math="\begin{aligned} (b - a)^2A + 2(b - a)B &= 0, \\ (b - a)^3A + 3(b - a)^2B &= 0 \end{aligned}" />
                <p>で、係数行列の行列式は <InlineMath math="3(b - a)^4 - 2(b - a)^4 = (b - a)^4 \ne 0" /> なので <InlineMath math="A = B = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                梁の場合、2 つの条件はそれぞれ力学的な意味を持ちます。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (片持ち梁)">
                <p>Example 2.3-1 の梁で、<InlineMath math="x = 0" /> を壁に固定し（<InlineMath math="u(0) = u'(0) = 0" />）、<InlineMath math="x = L" /> を自由にする。<InlineMath math="F = \frac{EI}{2}u''^2 - qu" /> では <InlineMath math="F_{u'} = 0" />、<InlineMath math="F_{u''} = EIu''" /> なので、自然境界条件は</p>
                <BlockMath math="u''(L) = 0, \qquad u'''(L) = 0" />
                <p>で、それぞれ先端で曲げモーメントとせん断力が 0 であることを表す。<InlineMath math="q" /> が一定のとき</p>
                <BlockMath math="u = \frac{q}{24EI}(x^4 - 4Lx^3 + 6L^2x^2)" />
                <p>は <InlineMath math="EIu'''' = q" /> と <InlineMath math="u(0) = u'(0) = 0" /> を満たし、<InlineMath math="u'' = \frac{q}{2EI}(L - x)^2" />、<InlineMath math="u''' = -\frac{q}{EI}(L - x)" /> は <InlineMath math="x = L" /> で 0 になる。先端のたわみは <InlineMath math="u(L) = qL^4/(8EI)" /> で、両端固定の最大たわみ <InlineMath math="qL^4/(384EI)" /> の 48 倍である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                自然境界条件は、許容関数のクラスに課したのではなく、停留条件から自動的に導かれた点に特徴があります。
            </p>

            <ContentBox type="remark" title="自然境界条件と本質的境界条件">
                <p>値を直接指定する固定端条件は<b>本質的境界条件（essential boundary condition）</b>と呼ばれ、許容関数のクラスに組み込まなければなりません。一方、自然境界条件は、端点を自由にしておけば最小点が自動的に満たします。有限要素法では、本質的境界条件だけを近似関数に課し、自然境界条件は弱形式（§8.3）の中で自動的に近似されます。梁の例では、変位とたわみ角の指定が本質的境界条件、モーメントとせん断力が 0 という条件が自然境界条件です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「固定端・自由端の自然境界条件」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「横断性条件」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>端点の値を指定しない自由端の問題では、変分方向も端点で 0 である必要がない。</li>
                    <li>自由端の停留関数は、E-L 方程式と自然境界条件 <InlineMath math="F_{u'} = 0" /> を満たす。</li>
                    <li>点から直線への最短経路が垂線であることは、自然境界条件から従う。</li>
                    <li>2 階導関数を含む場合、自由端では <InlineMath math="F_{u''} = 0" /> と <InlineMath math="F_{u'} - (F_{u''})' = 0" /> の 2 条件が現れ、梁ではモーメントとせん断力が 0 であることを表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
