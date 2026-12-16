import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function IntegrationByParts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                積分の2大テクニックのもう1つが<strong>部分積分 (Integration by Parts)</strong> です。
                これは、微分の「積の微分法則（ライプニッツ則）」を逆から読んだものに相当し、対数関数や、<InlineMath math="x e^x" /> のように種類の異なる関数の積が含まれている積分に対して強力に作用します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 部分積分の公式
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">部分積分の公式</h2>

            <p>
                被積分関数を2つの関数の積 <InlineMath math="f'(x)g(x)" /> と見なして、一方を積分し、もう一方を後で微分する、という手順を踏みます。
            </p>

            <p className="leading-relaxed">積の微分法則は <InlineMath math="(fg)' = f'g + fg'" /> でした。両辺を積分すると、2つの積分の和が <InlineMath math="fg" /> になります。つまり、片方の積分が計算できれば、もう片方も分かります。部分積分は、難しい積分を、より易しい積分に取り替える方法です。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 （部分積分：不定積分）">
                <p>
                    関数 <InlineMath math="f(x), g(x)" /> が区間 <InlineMath math="I" /> で微分可能で、導関数 <InlineMath math="f'(x), g'(x)" /> が連続であるとき、次が成り立つ。
                </p>
                <BlockMath math="\begin{aligned} &\int f'(x) g(x) \, dx \\ &\quad = f(x)g(x) - \int f(x) g'(x) \, dx \end{aligned}" />
                <p>ここで等式は、両辺が同じ関数の原始関数（の全体）を表すという意味である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    連続関数 <InlineMath math="f(x)g'(x)" /> の原始関数の1つを <InlineMath math="H(x)" /> とする（Theorem 3.3-1 により存在する）。
                    積の微分法則（Theorem 2.2-1）より
                </p>
                <BlockMath math="\begin{aligned} \{f(x)g(x) - H(x)\}' &= f'(x)g(x) + f(x)g'(x) \\ &\quad - f(x)g'(x) \\ &= f'(x)g(x) \end{aligned}" />
                <p>
                    となる。よって <InlineMath math="f(x)g(x) - H(x)" /> は <InlineMath math="f'(x)g(x)" /> の原始関数であり、これが公式の意味である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を使うには、被積分関数を「積分する側」と「微分する側」に分ける必要があります。分け方には、次のような目安があります。</p>

            <ContentBox type="remark" title="部分積分での関数の選び方">
                <p>
                    部分積分を成功させる公式の <InlineMath math="f'(x)" /> （積分される側）と <InlineMath math="g(x)" /> （後で微分される側）の割り当てのコツ：
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>微分される側（<InlineMath math="g(x)" />）になりやすい：</strong> 対数関数（<InlineMath math="\log x" />）、逆三角関数。<br />これらは微分すると簡単な多項式の分数になり積分が容易になります。</li>
                    <li><strong>積分される側（<InlineMath math="f'(x)" />）になりやすい：</strong> 指数関数（<InlineMath math="e^x" />）、三角関数（<InlineMath math="\sin x" />など）。<br />これらは積分しても形が大きく変わらないからです。</li>
                    <li>多項式（<InlineMath math="x^2" /> など）はその中間で、指数関数などと同居している場合は<strong>微分される側</strong>として次数を落とすために使います。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">この目安に従って、多項式と三角関数の積を積分してみます。</p>

            <ContentBox type="example" title="Example 3.5-1 （部分積分の基本）">
                <p>
                    <InlineMath math="\displaystyle \int x \sin x \, dx" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="x" /> は微分すると <InlineMath math="1" /> になるので、こちらを <InlineMath math="g(x)" /> にする。
                    <InlineMath math="\sin x" /> は <InlineMath math="(-\cos x)'" /> と見なせるので、こちらを <InlineMath math="f'(x)" /> にする。
                </p>
                <p>
                    <InlineMath math="f'(x) = \sin x \implies f(x) = -\cos x" /><br />
                    <InlineMath math="g(x) = x \implies g'(x) = 1" />
                </p>
                <p>公式に当てはめる：</p>
                <BlockMath math="\begin{aligned} &\int \underbrace{(\sin x)}_{f'} \cdot \underbrace{x}_{g} \, dx \\ &\quad = \underbrace{(-\cos x)}_{f} \cdot \underbrace{x}_{g} \\ &\qquad - \int \underbrace{(-\cos x)}_{f} \cdot \underbrace{(x)'}_{g'} \, dx \\ &\quad = -x \cos x + \int \cos x \, dx \\ &\quad = -x \cos x + \sin x + C \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">もし反対に、<InlineMath math="x" /> の方を先に積分すると、<InlineMath math="x^2" /> が現れて、積分はかえって複雑になります。どちらを微分する側にするかの選び方が、成否を分けます。結果は、微分して <InlineMath math="x \sin x" /> に戻ることで確かめられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 定積分の部分積分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">定積分の部分積分</h2>

            <p>
                区間を持った定積分にも、そのまま部分積分の公式を適用できます。
            </p>

            <p className="leading-relaxed">定積分の場合は、<InlineMath math="fg" /> の部分に端点の値を代入して差をとります。途中の段階で代入して数値にしておけるので、不定積分を完全に求めてから代入するより、計算が短くなることがよくあります。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 （定積分の部分積分）">
                <p>
                    関数 <InlineMath math="f(x), g(x)" /> が区間 <InlineMath math="[a, b]" /> で微分可能であり、導関数が連続であるとき、次が成り立つ。
                </p>
                <BlockMath math="\begin{aligned} \int_a^b f'(x) g(x) \, dx &= \Big[ f(x) g(x) \Big]_a^b \\ &\quad - \int_a^b f(x) g'(x) \, dx \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    Theorem 3.5-1 の証明の <InlineMath math="H" /> を使うと、<InlineMath math="f g - H" /> は <InlineMath math="f'g" /> の原始関数である。第2基本定理（Theorem 3.3-2）を <InlineMath math="f'g" /> と <InlineMath math="fg'" /> に使うと
                </p>
                <BlockMath math="\begin{aligned} \int_a^b f'(x) g(x) \, dx &= \Big[ f(x)g(x) - H(x) \Big]_a^b \\ &= \Big[ f(x)g(x) \Big]_a^b - \Big[ H(x) \Big]_a^b \\ &= \Big[ f(x)g(x) \Big]_a^b - \int_a^b f(x) g'(x) \, dx \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対数関数は積の形をしていませんが、<InlineMath math="1" /> と <InlineMath math="\log x" /> の積とみなすと部分積分が使えます。</p>

            <ContentBox type="example" title="Example 3.5-2 （対数関数の積分）">
                <p>
                    <InlineMath math="\displaystyle \int_1^e \log x \, dx" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    被積分関数は1つの関数に見えるが、<InlineMath math="\log x = 1 \cdot \log x = (x)' \log x" /> と見なす。公式より
                </p>
                <BlockMath math="\begin{aligned} &\int_1^e (x)' \cdot \log x \, dx \\ &= \Big[ x \log x \Big]_1^e - \int_1^e x \cdot (\log x)' \, dx \\ &= (e \log e - 1 \cdot \log 1) - \int_1^e x \cdot \frac{1}{x} \, dx \\ &= e - \int_1^e 1 \, dx = e - (e - 1) = 1 \end{aligned}" />
                <p className="mt-2">
                    同じ計算を不定積分で行うと、<InlineMath math="\displaystyle \int \log x \, dx = x \log x - x + C" /> を得る。
                </p>
            </ContentBox>

            <p className="leading-relaxed">微分すると簡単になる <InlineMath math="\log x" /> を微分する側に回すのがこつで、同じ考え方は、逆三角関数の積分にも使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 繰り返し部分積分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">繰り返し部分積分</h2>

            <p>
                一回の部分積分では積分可能な形にならず、複数回繰り返すことでようやく積分結果が得られる場合があります。
                <InlineMath math="x^2 e^x" /> のように次数を1つずつ落とす場合や、<InlineMath math="e^x \sin x" /> のように2回繰り返すと「元の積分と同じ形」が循環して現れ、方程式のようにして解く場合があります。
            </p>

            <ContentBox type="example" title="Example 3.5-3 （元の積分が再び現れる場合）">
                <p>
                    <InlineMath math="\displaystyle I = \int e^x \sin x \, dx" /> を求める。<InlineMath math="f' = e^x" />、<InlineMath math="g = \sin x" /> として部分積分すると
                </p>
                <BlockMath math="I = e^x \sin x - \int e^x \cos x \, dx" />
                <p>
                    となる。右辺の積分に、<InlineMath math="f' = e^x" />、<InlineMath math="g = \cos x" /> としてもう一度部分積分すると
                </p>
                <BlockMath math="\int e^x \cos x \, dx = e^x \cos x + I" />
                <p>
                    であり、元の <InlineMath math="I" /> が現れる。代入すると <InlineMath math="I = e^x \sin x - e^x \cos x - I" /> なので、<InlineMath math="I" /> について解いて
                </p>
                <BlockMath math="I = \frac{e^x (\sin x - \cos x)}{2} + C" />
                <p>
                    を得る。右辺を微分すると <InlineMath math="e^x \sin x" /> に戻ることが確かめられる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">ここでは、途中に現れる積分定数をまとめて最後に <InlineMath math="C" /> と書きました。同じ考え方で、自然数 <InlineMath math="n" /> を含む積分の間の関係式を作ることもできます。</p>

            <ContentBox type="remark" title="部分積分による漸化式">
                <p>
                    <InlineMath math="\displaystyle I_n = \int_0^{\pi/2} \sin^n x \, dx" /> とおきます。<InlineMath math="\sin^n x = \sin^{n-1} x \cdot \sin x" /> と分けて、<InlineMath math="f' = \sin x" />、<InlineMath math="g = \sin^{n-1} x" /> として部分積分し、<InlineMath math="\cos^2 x = 1 - \sin^2 x" /> を使うと、<InlineMath math="n \geq 2" /> で
                </p>
                <BlockMath math="I_n = \frac{n-1}{n} I_{n-2}" />
                <p>
                    という関係式（漸化式）が得られます。<InlineMath math="I_0 = \pi/2" />、<InlineMath math="I_1 = 1" /> から出発すれば、すべての <InlineMath math="I_n" /> が順に計算できます。例えば <InlineMath math="I_2 = \pi/4" />、<InlineMath math="I_3 = 2/3" /> です。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>積の微分法則を逆から読んだものが<strong>部分積分</strong>である（Theorem 3.5-1）。</li>
                    <li>公式：<InlineMath math="\displaystyle \int f' g \, dx = fg - \int f g' \, dx" />。一方が積分され、もう一方が微分される。</li>
                    <li>対数関数 <InlineMath math="\log x" /> や多項式は微分される側 <InlineMath math="g(x)" /> に選び、指数関数 <InlineMath math="e^x" /> や三角関数を積分される側 <InlineMath math="f'(x)" /> に選ぶとうまくいく。</li>
                    <li><InlineMath math="\log x" /> だけの場合は <InlineMath math="(x)' \cdot \log x" /> とみなして部分積分する。</li>
                    <li>部分積分を繰り返して元の積分が現れたときは、方程式として解く。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
