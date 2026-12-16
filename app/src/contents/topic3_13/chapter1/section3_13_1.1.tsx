import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function HomotopyOfMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                位相空間論では、2 つの空間が「同じ形」であることを同相写像で定式化します。しかし、同相という条件は強く、たとえば 1 点からなる空間と平面 <InlineMath math="\mathbb{R}^2" /> は、直感的には「つぶせば同じ」であるにもかかわらず同相ではありません。本章では、写像を連続的に変形するというホモトピーの考え方で、「同じ形」の概念をゆるめます。この節では、写像のホモトピーと、空間のホモトピー同値を定義します。以下、<InlineMath math="I = [0, 1]" /> と書きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモトピックな写像</h2>

            <p className="leading-relaxed">
                2 つの連続写像 <InlineMath math="f, g : X \to Y" /> が「連続的に移り変われる」とは、時刻 <InlineMath math="t \in I" /> をパラメータとして、<InlineMath math="f" /> から <InlineMath math="g" /> まで写像の族を連続に動かせることです。この「連続に」を、2 変数 <InlineMath math="(x, t)" /> についての連続性として定式化します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (ホモトピー)">
                <p>位相空間 <InlineMath math="X, Y" /> の間の連続写像 <InlineMath math="f, g : X \to Y" /> に対し、連続写像 <InlineMath math="H : X \times I \to Y" /> で</p>
                <BlockMath math="\begin{aligned} H(x, 0) &= f(x), \\ H(x, 1) &= g(x) \end{aligned}" />
                <p>（すべての <InlineMath math="x \in X" />）を満たすものが存在するとき、<InlineMath math="f" /> と <InlineMath math="g" /> は<b>ホモトピック（homotopic）</b>であるといい、<InlineMath math="f \simeq g" /> と書く。このような <InlineMath math="H" /> を、<InlineMath math="f" /> から <InlineMath math="g" /> への<b>ホモトピー（homotopy）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (直線ホモトピー)">
                <p>任意の位相空間 <InlineMath math="X" /> と連続写像 <InlineMath math="f, g : X \to \mathbb{R}^n" /> に対し、</p>
                <BlockMath math="H(x, t) = (1 - t)f(x) + t\,g(x)" />
                <p>は <InlineMath math="X \times I" /> 上の連続写像で、<InlineMath math="H(x, 0) = f(x)" />、<InlineMath math="H(x, 1) = g(x)" /> を満たす。したがって <InlineMath math="f \simeq g" /> である。たとえば <InlineMath math="X = \mathbb{R}" />、<InlineMath math="f(x) = x^2" />、<InlineMath math="g(x) = 1" /> では、<InlineMath math="H(x, t) = (1 - t)x^2 + t" /> が <InlineMath math="f" /> から <InlineMath math="g" /> へのホモトピーである。ここでは、<InlineMath math="\mathbb{R}^n" /> の凸性（2 点を結ぶ線分が <InlineMath math="\mathbb{R}^n" /> に含まれること）が本質的に使われている。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="f(x)=x^2" /> から <InlineMath math="g(x)=1" /> への直線ホモトピー <InlineMath math="H(x,t)=(1-t)x^2+t" />。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">
                「ホモトピック」は写像の間の関係ですが、写像を連続的に変形するという直感どおり、同値関係になります。これにより、連続写像全体をホモトピー類に分けて考えることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (ホモトピー関係は同値関係)">
                <p>位相空間 <InlineMath math="X" /> から <InlineMath math="Y" /> への連続写像全体の集合の上で、ホモトピー関係 <InlineMath math="\simeq" /> は同値関係である。すなわち、次が成り立つ。</p>
                <p>(1) 反射律：<InlineMath math="f \simeq f" /></p>
                <p>(2) 対称律：<InlineMath math="f \simeq g" /> ならば <InlineMath math="g \simeq f" /></p>
                <p>(3) 推移律：<InlineMath math="f \simeq g" /> かつ <InlineMath math="g \simeq h" /> ならば <InlineMath math="f \simeq h" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="H(x, t) = f(x)" /> は連続で、<InlineMath math="f" /> から <InlineMath math="f" /> へのホモトピーである。</p>
                <p className="mt-4">(2) <InlineMath math="H" /> を <InlineMath math="f" /> から <InlineMath math="g" /> へのホモトピーとする。<InlineMath math="H'(x, t) = H(x, 1 - t)" /> は連続で、<InlineMath math="H'(x, 0) = g(x)" />、<InlineMath math="H'(x, 1) = f(x)" /> を満たす。</p>
                <p className="mt-4">(3) <InlineMath math="H_1" /> を <InlineMath math="f" /> から <InlineMath math="g" /> へ、<InlineMath math="H_2" /> を <InlineMath math="g" /> から <InlineMath math="h" /> へのホモトピーとし、</p>
                <BlockMath math="K(x, t) = \begin{cases} H_1(x, 2t) & (0 \leqq t \leqq 1/2), \\ H_2(x, 2t - 1) & (1/2 \leqq t \leqq 1) \end{cases}" />
                <p>と定める。<InlineMath math="t = 1/2" /> では <InlineMath math="H_1(x, 1) = g(x) = H_2(x, 0)" /> で 2 つの式が一致する。<InlineMath math="X \times [0, 1/2]" /> と <InlineMath math="X \times [1/2, 1]" /> は <InlineMath math="X \times I" /> の閉集合で、それぞれの上で <InlineMath math="K" /> は連続であるから、貼り合わせ補題により <InlineMath math="K" /> は連続である。さらに <InlineMath math="K(x, 0) = f(x)" />、<InlineMath math="K(x, 1) = h(x)" /> であるから、<InlineMath math="f \simeq h" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                次の命題は、ホモトピックな写像を合成しても、ホモトピックなままであることを述べます。これは、次の項でホモトピー同値を同値関係として扱うために必要になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (合成とホモトピー)">
                <p>連続写像 <InlineMath math="f_0, f_1 : X \to Y" /> と <InlineMath math="g_0, g_1 : Y \to Z" /> について、<InlineMath math="f_0 \simeq f_1" /> かつ <InlineMath math="g_0 \simeq g_1" /> ならば、次が成り立つ。</p>
                <BlockMath math="g_0 \circ f_0 \simeq g_1 \circ f_1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> を <InlineMath math="f_0" /> から <InlineMath math="f_1" /> へ、<InlineMath math="G" /> を <InlineMath math="g_0" /> から <InlineMath math="g_1" /> へのホモトピーとする。</p>
                <BlockMath math="K(x, t) = G(F(x, t), t)" />
                <p>は、連続写像 <InlineMath math="(x, t) \mapsto (F(x, t), t)" /> と <InlineMath math="G" /> の合成であるから連続である。<InlineMath math="K(x, 0) = G(f_0(x), 0) = g_0(f_0(x))" />、<InlineMath math="K(x, 1) = G(f_1(x), 1) = g_1(f_1(x))" /> であるから、<InlineMath math="K" /> は <InlineMath math="g_0 \circ f_0" /> から <InlineMath math="g_1 \circ f_1" /> へのホモトピーである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.1-2 (円周の回転と恒等写像)">
                <p>単位円周 <InlineMath math="S^1 = \{z \in \mathbb{C} : |z| = 1\}" /> 上で、<InlineMath math="R_\theta(z) = e^{i\theta}z" /> を角 <InlineMath math="\theta" /> の回転とする。<InlineMath math="H(z, t) = e^{i\theta t}z" /> は <InlineMath math="S^1 \times I" /> から <InlineMath math="S^1" /> への連続写像で、<InlineMath math="H(z, 0) = z" />、<InlineMath math="H(z, 1) = R_\theta(z)" /> を満たす。したがって <InlineMath math="\mathrm{id}_{S^1} \simeq R_\theta" /> である。</p>
                <p>Proposition 1.1-2 を、<InlineMath math="g(z) = z^2" /> との合成に適用すると、<InlineMath math="g \circ \mathrm{id}_{S^1} \simeq g \circ R_\theta" /> である。実際、<InlineMath math="g(H(z, t)) = e^{2i\theta t}z^2" /> が、<InlineMath math="z^2" /> から <InlineMath math="g \circ R_\theta (z) = e^{2i\theta}z^2" /> へのホモトピーを与える。なお、<InlineMath math="z" /> から <InlineMath math="-z" /> への直線ホモトピー <InlineMath math="(1 - t)z + t(-z)" /> は <InlineMath math="t = 1/2" /> で原点を通り <InlineMath math="S^1" /> から外れるが、回転による変形は常に <InlineMath math="S^1" /> の中にある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモトピー同値</h2>

            <p className="leading-relaxed">
                同相写像 <InlineMath math="f : X \to Y" /> は、逆写像 <InlineMath math="g" /> との合成が恒等写像に<b>等しい</b>ことを要求します。この「等しい」を「ホモトピック」に弱めると、同相より広い概念になります。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (ホモトピー同値)">
                <p>連続写像 <InlineMath math="f : X \to Y" /> が<b>ホモトピー同値写像（homotopy equivalence）</b>であるとは、連続写像 <InlineMath math="g : Y \to X" /> で</p>
                <BlockMath math="\begin{aligned} g \circ f &\simeq \mathrm{id}_X, \\ f \circ g &\simeq \mathrm{id}_Y \end{aligned}" />
                <p>を満たすものが存在することをいう。このような <InlineMath math="g" /> を <InlineMath math="f" /> の<b>ホモトピー逆写像</b>という。<InlineMath math="X" /> から <InlineMath math="Y" /> へのホモトピー同値写像が存在するとき、<InlineMath math="X" /> と <InlineMath math="Y" /> は<b>ホモトピー同値（homotopy equivalent）</b>である、あるいは<b>同じホモトピー型（homotopy type）</b>をもつといい、<InlineMath math="X \simeq Y" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-3 (<InlineMath math="\mathbb{R}^n" /> は 1 点とホモトピー同値)</span>}>
                <p><InlineMath math="f : \mathbb{R}^n \to \{0\}" /> を定値写像、<InlineMath math="g : \{0\} \to \mathbb{R}^n" /> を包含写像とする。<InlineMath math="f \circ g = \mathrm{id}_{\{0\}}" /> である。また、<InlineMath math="g \circ f" /> は <InlineMath math="\mathbb{R}^n" /> の全点を <InlineMath math="0" /> に送る写像で、</p>
                <BlockMath math="H(x, t) = t\,x" />
                <p>が <InlineMath math="g \circ f" /> から <InlineMath math="\mathrm{id}_{\mathbb{R}^n}" /> へのホモトピーを与える（<InlineMath math="H(x, 0) = 0" />、<InlineMath math="H(x, 1) = x" />）。したがって <InlineMath math="\mathbb{R}^n \simeq \{0\}" /> である。<InlineMath math="\mathbb{R}^n" /> と 1 点は、<InlineMath math="n \geqq 1" /> のとき同相ではない（全単射でない）が、ホモトピー同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ホモトピー同値が「空間の分類」に使えるのは、これが同値関係だからです。その確認には、Proposition 1.1-2 を用います。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (ホモトピー同値は同値関係)">
                <p>位相空間のホモトピー同値 <InlineMath math="\simeq" /> は、反射律・対称律・推移律を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律は <InlineMath math="\mathrm{id}_X" /> を用い、対称律は Definition 1.1-2 の条件が <InlineMath math="f" /> と <InlineMath math="g" /> について対称であることから従う。</p>
                <p className="mt-4">推移律を示す。<InlineMath math="f : X \to Y" />、<InlineMath math="g : Y \to X" /> と <InlineMath math="f' : Y \to Z" />、<InlineMath math="g' : Z \to Y" /> が、それぞれホモトピー同値を与えるとする。このとき、Proposition 1.1-2 を 2 回用いて</p>
                <BlockMath math="\begin{aligned} (g \circ g') \circ (f' \circ f) &= g \circ (g' \circ f') \circ f \\ &\simeq g \circ \mathrm{id}_Y \circ f = g \circ f \simeq \mathrm{id}_X \end{aligned}" />
                <p>である。同様に <InlineMath math="(f' \circ f) \circ (g \circ g') \simeq \mathrm{id}_Z" /> であるから、<InlineMath math="f' \circ f" /> はホモトピー同値写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (円環は円周とホモトピー同値)">
                <p>円環 <InlineMath math="A = \{z \in \mathbb{C} : 1 \leqq |z| \leqq 2\}" /> と、包含写像 <InlineMath math="i : S^1 \to A" />、写像 <InlineMath math="r : A \to S^1" />、<InlineMath math="r(z) = z/|z|" /> を考える。<InlineMath math="r \circ i = \mathrm{id}_{S^1}" /> である。また、</p>
                <BlockMath math="H(z, t) = (1 - t)z + t\,\frac{z}{|z|} = \Bigl(1 - t + \frac{t}{|z|}\Bigr) z" />
                <p>は、<InlineMath math="|H(z, t)| = (1 - t)|z| + t \in [1, 2]" /> より <InlineMath math="A" /> の中にあり、<InlineMath math="H(z, 0) = z" />、<InlineMath math="H(z, 1) = i(r(z))" /> を満たす。したがって <InlineMath math="i \circ r \simeq \mathrm{id}_A" /> で、<InlineMath math="A \simeq S^1" /> である。</p>
                <p><InlineMath math="A" /> と <InlineMath math="S^1" /> は同相ではない。<InlineMath math="S^1" /> から異なる 2 点を除くと非連結になるが、<InlineMath math="A" /> からどの 2 点を除いても連結のままだからである。したがって、ホモトピー同値は同相より真に弱い関係である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="ホモトピー不変量という見方">
                <p>同相な空間はホモトピー同値ですが、Example 1.1-3 と Example 1.1-4 のように、逆は成り立ちません。ホモトピー同値な空間を「同じ形」とみなすと、空間の分類はずっと粗くなります。そのかわり、ホモトピー同値で変わらない量（ホモトピー不変量）は、計算しやすくなります。本トピックで扱う基本群（Chapter 2）や被覆空間（Chapter 6）は、いずれもホモトピー不変な概念です。後のトピックのホモロジー群（代数的トポロジー）も同様です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ホモトピーの定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「可縮空間」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続写像 <InlineMath math="f, g : X \to Y" /> がホモトピックであるとは、<InlineMath math="H : X \times I \to Y" /> で <InlineMath math="H_0 = f" />、<InlineMath math="H_1 = g" /> となるものが存在することである（Definition 1.1-1）。</li>
                    <li>ホモトピー関係は同値関係で（Proposition 1.1-1）、合成と両立する（Proposition 1.1-2）。</li>
                    <li>ホモトピー同値は、同相の条件をホモトピーでゆるめたもので、同値関係である（Definition 1.1-2、Proposition 1.1-3）。</li>
                    <li><InlineMath math="\mathbb{R}^n \simeq \{\mathrm{pt}\}" />（<InlineMath math="\{\mathrm{pt}\}" /> は1点だけからなる空間）や <InlineMath math="A \simeq S^1" /> のように、同相でなくてもホモトピー同値な空間がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
