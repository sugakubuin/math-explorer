import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MembershipAndRadicals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">グレブナー基底を使うと、多項式 <InlineMath math="f" /> がイデアル <InlineMath math="I" /> に属するかどうかを判定できました（Corollary 2.1-1）。しかし、連立方程式の解の立場からは、もう少し弱い問いが自然です。<InlineMath math="f" /> が、<InlineMath math="I" /> の零点（連立方程式の解）のすべてで 0 になるか、という問いです。<InlineMath math="f" /> そのものがイデアルに入らなくても、何乗かすれば入る場合、<InlineMath math="f" /> は解のすべてで 0 になります。</p>

            <p className="leading-relaxed">この節では、何乗かするとイデアルに入る元の全体として、根基を定義し、根基への所属を、グレブナー基底で判定するラビノヴィッチのトリックを示します。また、一変数の場合に、根基の生成元を、形式微分と最大公約式で計算する方法を与えます。零点集合との完全な対応を与えるヒルベルトの零点定理は、備考で述べるにとどめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">根基</h2>

            <p className="leading-relaxed">イデアル <InlineMath math="I" /> の元の累乗は <InlineMath math="I" /> に入りますが、逆に、累乗が <InlineMath math="I" /> に入るからといって、元自身が <InlineMath math="I" /> に入るとは限りません。そのような元も含めて集めたものが、根基です。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (根基)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I" /> に対して、</p>
                <BlockMath math="\sqrt{I} = \{\, f \in R : f^m \in I \text{ となる } m \ge 1 \text{ が存在する} \,\}" />
                <p>を、<InlineMath math="I" /> の<b>根基（radical）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (根基の例)">
                <p><InlineMath math="K[x]" /> で、<InlineMath math="\sqrt{\langle x^2 \rangle} = \langle x \rangle" /> である。<InlineMath math="x^2 \in \langle x^2 \rangle" /> なので <InlineMath math="x \in \sqrt{\langle x^2 \rangle}" /> で、逆に <InlineMath math="f^m" /> が <InlineMath math="x^2" /> の倍数なら、<InlineMath math="f" /> は <InlineMath math="x" /> で割り切れる。</p>
                <p className="mt-2"><InlineMath math="K[x, y]" /> で、<InlineMath math="\sqrt{\langle x^3 y,\ x y^3 \rangle} = \langle xy \rangle" /> である。<InlineMath math="(xy)^3 = y^2 \cdot x^3 y" /> が属するので <InlineMath math="xy \in \sqrt{I}" /> で、逆に、<InlineMath math="f^m" /> が <InlineMath math="xy" /> の倍数なら、<InlineMath math="x" /> と <InlineMath math="y" /> が <InlineMath math="f" /> を割り切り、互いに素なので <InlineMath math="xy" /> も <InlineMath math="f" /> を割り切る。</p>
            </ContentBox>

            <p className="leading-relaxed">根基がイデアルであること、そして零点集合を変えないことを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (根基の性質)">
                <p><InlineMath math="K[x_1, \ldots, x_n]" /> のイデアル <InlineMath math="I" /> について、<InlineMath math="\sqrt{I}" /> は <InlineMath math="I" /> を含むイデアルであり、<InlineMath math="V(\sqrt{I}) = V(I)" /> である。特に、<InlineMath math="g \in \sqrt{I}" /> ならば、<InlineMath math="g" /> は <InlineMath math="V(I)" /> のすべての点で 0 になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I \subset \sqrt{I}" /> は <InlineMath math="m = 1" /> から明らかである。<InlineMath math="f, g \in \sqrt{I}" /> を <InlineMath math="f^m \in I" />、<InlineMath math="g^l \in I" /> とする。二項定理により、<InlineMath math="(f + g)^{m + l - 1}" /> の各項は <InlineMath math="f^i g^j" />（<InlineMath math="i + j = m + l - 1" />）の倍数で、<InlineMath math="i \ge m" /> か <InlineMath math="j \ge l" /> のどちらかが成り立つので、<InlineMath math="I" /> に属する。よって <InlineMath math="f + g \in \sqrt{I}" /> である。また、<InlineMath math="h \in K[x_1, \ldots, x_n]" /> について <InlineMath math="(hf)^m = h^m f^m \in I" /> なので、<InlineMath math="hf \in \sqrt{I}" /> である。</p>
                <p className="mt-2"><InlineMath math="I \subset \sqrt{I}" /> から <InlineMath math="V(\sqrt{I}) \subset V(I)" /> である。逆に、<InlineMath math="a \in V(I)" /> と <InlineMath math="f \in \sqrt{I}" /> について、<InlineMath math="f^m \in I" /> なので <InlineMath math="f(a)^m = 0" /> で、体では <InlineMath math="f(a) = 0" /> となる。よって <InlineMath math="a \in V(\sqrt{I})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">根基が自分自身に一致するイデアルは、特別な扱いを受けます。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (根基イデアル)">
                <p>イデアル <InlineMath math="I" /> が <InlineMath math="\sqrt{I} = I" /> を満たすとき、<InlineMath math="I" /> を<b>根基イデアル（radical ideal）</b>という。すなわち、<InlineMath math="f^m \in I" /> ならば <InlineMath math="f \in I" /> が成り立つイデアルである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (根基イデアルとそうでないイデアル)">
                <p><InlineMath math="\langle x^2 \rangle" /> は、<InlineMath math="x \notin \langle x^2 \rangle" /> だが <InlineMath math="x^2 \in \langle x^2 \rangle" /> なので、根基イデアルでない。一方、素イデアル <InlineMath math="P" /> は根基イデアルである。<InlineMath math="f^m \in P" /> なら、素イデアルの定義を繰り返し使って、<InlineMath math="f \in P" /> となるからである。たとえば <InlineMath math="K[x, y]" /> の <InlineMath math="\langle x \rangle" /> は、剰余環が整域 <InlineMath math="K[y]" /> なので素イデアルで、根基イデアルである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラビノヴィッチのトリック</h2>

            <p className="leading-relaxed">根基への所属 <InlineMath math="g \in \sqrt{I}" /> は、何乗すればよいか分からないので、直接は判定しにくい問題です。新しい変数 <InlineMath math="y" /> を 1 つ増やして、「<InlineMath math="g" /> が 0 でない」という条件 <InlineMath math="1 - yg = 0" /> をイデアルに加えると、問題が、1 がイデアルに入るかどうかという、グレブナー基底で判定できる形に変わります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (ラビノヴィッチのトリック)">
                <p><InlineMath math="I \subset K[x_1, \ldots, x_n]" /> をイデアル、<InlineMath math="g \in K[x_1, \ldots, x_n]" /> とし、新しい変数 <InlineMath math="y" /> を加えた環 <InlineMath math="K[x_1, \ldots, x_n, y]" /> を考える。このとき、</p>
                <BlockMath math="g \in \sqrt{I} \iff 1 \in \langle I,\ 1 - y g \rangle" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="g^m \in I" /> とする。<InlineMath math="1 = (yg)^m + (1 - (yg)^m)" /> で、<InlineMath math="1 - (yg)^m = (1 - yg)(1 + yg + \cdots + (yg)^{m-1})" /> は <InlineMath math="\langle 1 - yg \rangle" /> に属する。また <InlineMath math="(yg)^m = y^m g^m \in I" /> である。したがって <InlineMath math="1 \in \langle I, 1 - yg \rangle" /> である。</p>
                <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="g = 0" /> なら明らかなので、<InlineMath math="g \ne 0" /> とする。<InlineMath math="1 = \sum h_i(x, y) f_i + h(x, y)(1 - yg)" />（<InlineMath math="f_i \in I" />）と書く。有理関数体 <InlineMath math="K(x_1, \ldots, x_n)" /> で <InlineMath math="y = 1/g" /> を代入すると、<InlineMath math="1 = \sum h_i(x, 1/g) f_i" /> となる。両辺に <InlineMath math="g" /> の十分大きな累乗 <InlineMath math="g^N" /> を掛けて、分母を払うと、<InlineMath math="g^N = \sum \tilde{h}_i(x) f_i" /> と、<InlineMath math="K[x_1, \ldots, x_n]" /> の中の等式になる。これは <InlineMath math="g^N \in I" /> を示す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題により、<InlineMath math="g \in \sqrt{I}" /> の判定は、<InlineMath math="\langle I, 1 - yg \rangle" /> のグレブナー基底を計算して、それが <InlineMath math="\{1\}" /> になるかどうかを見ればよいことになります（1 がイデアルに属することは、余りが 0 かどうかで判定できる）。簡単な例で、等式の様子を見ます。</p>

            <ContentBox type="example" title="Example 3.4-3 (ラビノヴィッチのトリックの例)">
                <p><InlineMath math="I = \langle x^2 \rangle" />、<InlineMath math="g = x" /> のとき、<InlineMath math="g \in \sqrt{I}" /> を確かめる。<InlineMath math="\langle x^2,\ 1 - xy \rangle" /> に対して、</p>
                <BlockMath math="1 = (1 - xy)(1 + xy) + y^2 \cdot x^2" />
                <p>が成り立つ。右辺の第 1 項は <InlineMath math="\langle 1 - xy \rangle" /> に、第 2 項は <InlineMath math="\langle x^2 \rangle" /> に属するので、<InlineMath math="1 \in \langle x^2, 1 - xy \rangle" /> で、<InlineMath math="x \in \sqrt{\langle x^2 \rangle}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一変数の根基</h2>

            <p className="leading-relaxed">一変数多項式 <InlineMath math="f" /> の根基は、<InlineMath math="f" /> の重複する因子を取り除いた多項式で生成されます。その計算には、微分の形式的な類似物を使います。実数や複素数の極限は使わず、係数だけを使って定める微分です。</p>

            <ContentBox type="definition" title="Definition 3.4-3 (形式微分)">
                <p>体 <InlineMath math="K" /> 上の多項式 <InlineMath math="\displaystyle f = \sum_{k=0}^{d} a_k x^k" /> の<b>形式微分（formal derivative）</b>を</p>
                <BlockMath math="f' = \sum_{k=1}^{d} k\, a_k\, x^{k-1}" />
                <p>と定める。ここで <InlineMath math="k \cdot a_k" /> は、<InlineMath math="a_k" /> を <InlineMath math="k" /> 個足した元である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-4 (形式微分の計算)">
                <p><InlineMath math="f = x^4 - 2x^3 + 2x - 1" /> の形式微分は <InlineMath math="f' = 4x^3 - 6x^2 + 2" /> である。標数 2 の体では、<InlineMath math="(x^2)' = 2x = 0" /> となるので、<InlineMath math="f = x^2" /> の形式微分は 0 になる。体の標数によって、形式微分の振る舞いが異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">形式微分も、通常の微分と同じ、和と積の規則を満たします。多項式の係数だけで定義されていても、ライプニッツ則は成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-3 (形式微分の性質)">
                <p>任意の体 <InlineMath math="K" /> で、<InlineMath math="f, g \in K[x]" /> と <InlineMath math="c \in K" /> について、</p>
                <BlockMath math="(f + g)' = f' + g', \quad (cf)' = c f', \quad (fg)' = f' g + f g'" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和と定数倍は、定義から明らかである（形式微分は <InlineMath math="K" /> 線形写像）。積は、両辺が <InlineMath math="f" /> と <InlineMath math="g" /> について双線形なので、単項式 <InlineMath math="f = x^k" />、<InlineMath math="g = x^l" /> で確かめればよい。<InlineMath math="(x^{k+l})' = (k + l) x^{k+l-1}" /> と、<InlineMath math="(x^k)' x^l + x^k (x^l)' = k x^{k+l-1} + l x^{k+l-1}" /> は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、標数 0 の体上の一変数多項式の根基を、形式微分を使って計算します。<InlineMath math="f" /> と <InlineMath math="f'" /> の最大公約式が、重複因子を 1 つ下げた形で現れることを使います。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (一変数多項式の根基)">
                <p><InlineMath math="K" /> を標数 0 の体、<InlineMath math="f \in K[x]" /> を定数でない多項式とする。このとき、</p>
                <BlockMath math="\sqrt{\langle f \rangle} = \left\langle \frac{f}{\gcd(f, f')} \right\rangle" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K[x]" /> は UFD なので、<InlineMath math="f = c\, p_1^{e_1} \cdots p_r^{e_r}" /> と、相異なる monic な既約多項式 <InlineMath math="p_i" /> の積に書ける。Proposition 3.4-3 により、</p>
                <BlockMath math="f' = c \sum_{i=1}^{r} e_i\, p_i'\, p_i^{e_i - 1} \prod_{j \ne i} p_j^{e_j}" />
                <p>である。各項は <InlineMath math="p_i^{e_i - 1}" /> を含むので、<InlineMath math="f' = u \prod p_i^{e_i - 1}" />（<InlineMath math="\displaystyle u = c \sum_i e_i p_i' \prod_{j \ne i} p_j" />）と書ける。<InlineMath math="u" /> は、どの <InlineMath math="p_i" /> でも割り切れない。実際、<InlineMath math="u" /> を <InlineMath math="p_i" /> を法として見ると、<InlineMath math="\displaystyle c\, e_i\, p_i' \prod_{j \ne i} p_j" /> だけが残る。標数 0 なので <InlineMath math="e_i \ne 0" /> で、<InlineMath math="p_i'" /> は次数が <InlineMath math="p_i" /> より小さい 0 でない多項式、<InlineMath math="p_j" />（<InlineMath math="j \ne i" />）は <InlineMath math="p_i" /> と互いに素なので、<InlineMath math="p_i" /> が素元であることから、この積は <InlineMath math="p_i" /> で割り切れない。したがって <InlineMath math="\gcd(f, f') = \prod p_i^{e_i - 1}" /> で、<InlineMath math="f / \gcd(f, f') = c \prod p_i" /> である。</p>
                <p className="mt-2"><InlineMath math="h^m \in \langle f \rangle" /> なら、各 <InlineMath math="p_i" /> が <InlineMath math="h^m" /> を割り切り、素元なので <InlineMath math="h" /> を割り切る。相異なる素元の積 <InlineMath math="\prod p_i" /> も <InlineMath math="h" /> を割り切る。逆に <InlineMath math="(\prod p_i)^e" />（<InlineMath math="e = \max e_i" />）は <InlineMath math="f" /> の倍数である。よって <InlineMath math="\sqrt{\langle f \rangle} = \langle \prod p_i \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、この公式を使ってみましょう。因数分解を知らなくても、最大公約式だけで根基が求まります。</p>

            <ContentBox type="example" title="Example 3.4-5 (一変数の根基の計算)">
                <p><InlineMath math="f = x^4 - 2x^3 + 2x - 1" /> は、<InlineMath math="f = (x - 1)^3 (x + 1)" /> と因数分解される。<InlineMath math="f' = 4x^3 - 6x^2 + 2 = 2(x - 1)^2 (2x + 1)" /> なので、<InlineMath math="\gcd(f, f') = (x - 1)^2" /> で、</p>
                <BlockMath math="\frac{f}{\gcd(f, f')} = (x - 1)(x + 1) = x^2 - 1" />
                <p>である。よって <InlineMath math="\sqrt{\langle f \rangle} = \langle x^2 - 1 \rangle" /> である。最大公約式は、ユークリッドの互除法で求められるので、因数分解を使わずに根基が計算できる。</p>
            </ContentBox>

            <p className="leading-relaxed">多変数の場合には、零点集合と根基の間に、完全な対応があります。次の備考で、この事実を紹介します。</p>

            <ContentBox type="remark" title="Remark (ヒルベルトの零点定理)">
                <p>Proposition 3.4-1 は、<InlineMath math="g \in \sqrt{I}" /> ならば <InlineMath math="g" /> が <InlineMath math="V(I)" /> で 0 になる、という向きでした。<InlineMath math="K" /> が代数閉体のときは、逆も成り立ちます。<InlineMath math="g" /> が <InlineMath math="V(I)" /> のすべての点で 0 ならば、<InlineMath math="g \in \sqrt{I}" /> です。これが<b>ヒルベルトの零点定理（Nullstellensatz）</b>で、代数閉体上のイデアルと零点集合の間に、根基イデアルを通した 1 対 1 対応を与えます。証明は、この教材では行いません。多変数の根基そのものを計算するアルゴリズムも知られていますが、一変数のような簡単な公式にはなりません。</p>
            </ContentBox>

            <p className="leading-relaxed">第 4 章では、グレブナー基底による計算を、イデアルの演算、剰余環の構造、幾何、整数計画へ応用していきます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>根基 <InlineMath math="\sqrt{I}" />：何乗かして <InlineMath math="I" /> に入る元の全体。<InlineMath math="V(\sqrt{I}) = V(I)" />。</li>
                    <li>ラビノヴィッチのトリック：<InlineMath math="g \in \sqrt{I}" /> は <InlineMath math="1 \in \langle I, 1 - yg \rangle" /> と同値で、グレブナー基底で判定できる。</li>
                    <li>標数 0 の一変数では、<InlineMath math="\sqrt{\langle f \rangle} = \langle f / \gcd(f, f') \rangle" />。</li>
                    <li>代数閉体上では、零点集合と根基イデアルが 1 対 1 に対応する（零点定理）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
