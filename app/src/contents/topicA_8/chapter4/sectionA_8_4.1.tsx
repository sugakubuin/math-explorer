import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function IdealOperations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">イデアルは、整数の集合に和や積があるように、イデアル同士の演算を持ちます。幾何の言葉では、イデアルは図形（零点集合）に対応するので、イデアルの演算は、図形の共通部分や和集合を作る操作に対応します。グレブナー基底を使うと、これらの演算が、具体的な生成元の形で計算できます。</p>

            <p className="leading-relaxed">この節では、イデアルの和・積・共通部分・イデアル商を定義し、それぞれの生成元の求め方を調べます。特に共通部分は、新しい変数 <InlineMath math="t" /> を加えて消去する方法で計算できることを示します。最後に、これらの演算と零点集合の対応を確かめます。以下、<InlineMath math="K" /> は体で、<InlineMath math="I, J" /> は <InlineMath math="K[x_1, \ldots, x_n]" /> のイデアルとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">和と積</h2>

            <p className="leading-relaxed">2 つのイデアルの元を足し合わせたものの全体が和で、元どうしの積で生成されるものが積です。どちらも、再びイデアルになります。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (イデアルの和と積)">
                <p><InlineMath math="I, J" /> の<b>和（sum）</b><InlineMath math="I + J" /> と<b>積（product）</b><InlineMath math="IJ" /> を、次で定める。</p>
                <BlockMath math="I + J = \{f + g : f \in I,\ g \in J\}" />
                <BlockMath math="IJ = \left\{ \sum_{k=1}^{r} f_k g_k : f_k \in I,\ g_k \in J,\ r \ge 1 \right\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (和と積の例)">
                <p><InlineMath math="I = \langle x \rangle" />、<InlineMath math="J = \langle x^2, y \rangle" /> とする。<InlineMath math="I + J" /> は <InlineMath math="x" /> と <InlineMath math="x^2" />、<InlineMath math="y" /> で生成され、<InlineMath math="x^2 = x \cdot x \in \langle x \rangle" /> なので、<InlineMath math="I + J = \langle x, y \rangle" /> である。積 <InlineMath math="IJ" /> は、生成元どうしの積 <InlineMath math="x \cdot x^2 = x^3" /> と <InlineMath math="x \cdot y = xy" /> で生成され、<InlineMath math="IJ = \langle x^3, xy \rangle" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">和と積の生成元は、もとの生成元から、機械的に作れます。この事実は、イデアルを生成元で扱う計算の出発点になります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (和と積の生成元)">
                <p><InlineMath math="I = \langle f_1, \ldots, f_r \rangle" />、<InlineMath math="J = \langle g_1, \ldots, g_s \rangle" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="I + J = \langle f_1, \ldots, f_r, g_1, \ldots, g_s \rangle" />
                <BlockMath math="IJ = \langle f_i g_j : 1 \le i \le r,\ 1 \le j \le s \rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和：<InlineMath math="f \in I" /> は <InlineMath math="\sum a_i f_i" />、<InlineMath math="g \in J" /> は <InlineMath math="\sum b_j g_j" /> の形で書けるので、<InlineMath math="f + g" /> は <InlineMath math="f_i, g_j" /> の多項式係数の一次結合である。逆に、そのような一次結合は <InlineMath math="I" /> の元と <InlineMath math="J" /> の元の和に分けられる。</p>
                <p className="mt-2">積：<InlineMath math="f_i g_j \in IJ" /> なので、右辺は左辺に含まれる。逆向きに、<InlineMath math="f = \sum a_i f_i \in I" />、<InlineMath math="g = \sum b_j g_j \in J" /> に対し、<InlineMath math="\displaystyle fg = \sum_{i,j} (a_i b_j) f_i g_j" /> は右辺の元である。<InlineMath math="IJ" /> の元は、このような <InlineMath math="fg" /> の有限和なので、右辺に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共通部分とイデアル商</h2>

            <p className="leading-relaxed">共通部分は、集合として 2 つのイデアルに共通する元の全体です。イデアル商は、整数の割り算のように、「<InlineMath math="J" /> を掛けると <InlineMath math="I" /> に入る元」を集めたものです。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (共通部分とイデアル商)">
                <p><InlineMath math="I" /> と <InlineMath math="J" /> の<b>共通部分（intersection）</b>は、集合としての <InlineMath math="I \cap J" /> で、これもイデアルである。また、<InlineMath math="J" /> による <InlineMath math="I" /> の<b>イデアル商（ideal quotient）</b><InlineMath math="I : J" /> を、次で定める。</p>
                <BlockMath math="I : J = \{ f \in K[x_1, \ldots, x_n] : fg \in I\ \ (g \in J) \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (共通部分とイデアル商の例)">
                <p><InlineMath math="I = \langle x \rangle" />、<InlineMath math="J = \langle x^2, y \rangle" /> とする。<InlineMath math="J" /> の元のうち <InlineMath math="x" /> で割り切れるものは、<InlineMath math="x^2 a + y b" /> の形で <InlineMath math="x \mid y b" />、すなわち <InlineMath math="x \mid b" /> となるものなので、<InlineMath math="I \cap J = \langle x^2, xy \rangle" /> である。また、<InlineMath math="f \cdot x^2" /> はつねに <InlineMath math="I" /> に入り、<InlineMath math="f y \in \langle x \rangle" /> は <InlineMath math="x \mid f" /> と同値なので、<InlineMath math="I : J = \langle x \rangle" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の 4 つのイデアルを、単項式の指数 <InlineMath math="(i, j)" />（<InlineMath math="x^i y^j" /> に対応）の格子点の集合として描くと、次の図のようになります。</p>

            <Figure label="Figure 4.1-1" caption={<><InlineMath math="I = \langle x \rangle" />、<InlineMath math="J = \langle x^2, y \rangle" /> から作った 4 つのイデアルの単項式。格子点 <InlineMath math="(i, j)" /> は <InlineMath math="x^i y^j" /> を表し、黒丸がそのイデアルに属する単項式。<InlineMath math="I + J = \langle x, y \rangle" />、<InlineMath math="IJ = \langle x^3, xy \rangle" />、<InlineMath math="I \cap J = \langle x^2, xy \rangle" />、<InlineMath math="I : J = \langle x \rangle" />（Example 4.1-1、4.1-2）。</>}>
                <Fig4_1_1 />
            </Figure>

            <p className="leading-relaxed">共通部分は、一般には、生成元から直接は作れません。そこで、変数 <InlineMath math="t" /> を 1 つ加えて、<InlineMath math="t" /> を消去する方法を使います。これは、前の章の消去定理の応用です。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (共通部分の計算)">
                <p><InlineMath math="t" /> を新しい変数とし、<InlineMath math="K[t, x_1, \ldots, x_n]" /> のイデアルを <InlineMath math="tI + (1 - t)J" /> とする。ここで <InlineMath math="tI" /> は、<InlineMath math="I" /> の生成元に <InlineMath math="t" /> を掛けたもので生成されるイデアルである。このとき、次が成り立つ。</p>
                <BlockMath math="I \cap J = \bigl( tI + (1 - t)J \bigr) \cap K[x_1, \ldots, x_n]" />
                <p>特に、<InlineMath math="t" /> が最大の辞書式順序のグレブナー基底 <InlineMath math="G" /> に対し、<InlineMath math="G \cap K[x_1, \ldots, x_n]" /> が <InlineMath math="I \cap J" /> のグレブナー基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺が右辺に含まれることを示す。<InlineMath math="f \in I \cap J" /> とすると、<InlineMath math="f = t f + (1 - t) f" /> で、<InlineMath math="tf \in tI" />、<InlineMath math="(1 - t) f \in (1 - t) J" /> なので、<InlineMath math="f" /> は右辺に属する。</p>
                <p className="mt-2">逆に、<InlineMath math="f \in K[x_1, \ldots, x_n]" /> が <InlineMath math="tI + (1 - t)J" /> に属するとする。<InlineMath math="f = t a + (1 - t) b" />（<InlineMath math="a \in I K[t, x]" />、<InlineMath math="b \in J K[t, x]" />）と書く。<InlineMath math="t = 0" /> を代入すると <InlineMath math="f = b(0, x)" /> で、これは <InlineMath math="J" /> の元の多項式係数の一次結合なので、<InlineMath math="J" /> に属する。<InlineMath math="t = 1" /> を代入すると <InlineMath math="f = a(1, x)" /> で、<InlineMath math="f \in I" /> である。よって <InlineMath math="f \in I \cap J" /> である。</p>
                <p className="mt-2">最後の主張は、消去定理（Theorem 3.1-1）から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方法で、Example 4.1-2 の共通部分を計算してみます。</p>

            <ContentBox type="example" title="Example 4.1-3 (共通部分をグレブナー基底で求める)">
                <p>Example 4.1-2 の <InlineMath math="I = \langle x \rangle" />、<InlineMath math="J = \langle x^2, y \rangle" /> で、<InlineMath math="tI + (1 - t)J" /> の生成元は、次の 3 つである。</p>
                <BlockMath math="tx, \qquad (1 - t) x^2, \qquad (1 - t) y" />
                <p>辞書式順序 <InlineMath math="t > x > y" /> でグレブナー基底を求めると、次の 4 元になる。</p>
                <BlockMath math="tx, \qquad ty - y, \qquad x^2, \qquad xy" />
                <p><InlineMath math="t" /> を含まない元は <InlineMath math="x^2, xy" /> なので、Theorem 4.1-1 により <InlineMath math="I \cap J = \langle x^2, xy \rangle" /> で、Example 4.1-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">イデアル商も、共通部分の計算に帰着できます。まず、1 つの多項式 <InlineMath math="g" /> で生成されるイデアルについて、商を共通部分から求める公式を示します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (イデアル商の計算)">
                <p><InlineMath math="g \ne 0" /> に対し、<InlineMath math="I \cap \langle g \rangle = \langle g h_1, \ldots, g h_s \rangle" /> とすると、次が成り立つ。</p>
                <BlockMath math="I : \langle g \rangle = \langle h_1, \ldots, h_s \rangle = \frac{1}{g} \bigl( I \cap \langle g \rangle \bigr)" />
                <p>また、<InlineMath math="J = \langle g_1, \ldots, g_m \rangle" /> のとき、次が成り立つ。</p>
                <BlockMath math="I : J = \bigcap_{i=1}^{m} \bigl( I : \langle g_i \rangle \bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in I : \langle g \rangle" /> は、<InlineMath math="fg \in I" /> と同値である（<InlineMath math="\langle g \rangle" /> の元は <InlineMath math="g" /> の倍数で、<InlineMath math="I" /> がイデアルであることによる）。<InlineMath math="fg" /> は <InlineMath math="g" /> の倍数なので、これは <InlineMath math="fg \in I \cap \langle g \rangle" /> と同値で、<InlineMath math="fg = \sum c_k g h_k" /> と書ける。<InlineMath math="g \ne 0" /> で割ると <InlineMath math="f = \sum c_k h_k" /> となり、<InlineMath math="f \in \langle h_1, \ldots, h_s \rangle" /> である。逆に <InlineMath math="f \in \langle h_1, \ldots, h_s \rangle" /> なら、<InlineMath math="fg \in \langle g h_1, \ldots, g h_s \rangle \subset I" /> である。</p>
                <p className="mt-2">後半：<InlineMath math="f \in I : J" /> は、すべての <InlineMath math="J" /> の元 <InlineMath math="\sum b_i g_i" /> に対して <InlineMath math="f \sum b_i g_i \in I" /> となることで、これは各 <InlineMath math="i" /> について <InlineMath math="f g_i \in I" /> となることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式を、簡単な単項式イデアルで確かめます。</p>

            <ContentBox type="example" title="Example 4.1-4 (イデアル商の計算)">
                <p><InlineMath math="I = \langle x^2, xy \rangle" />、<InlineMath math="g = x" /> とする。<InlineMath math="I \subset \langle x \rangle" /> なので、<InlineMath math="I \cap \langle x \rangle = I = \langle x \cdot x,\ x \cdot y \rangle" /> で、Theorem 4.1-2 により、次を得る。</p>
                <BlockMath math="I : \langle x \rangle = \langle x, y \rangle" />
                <p>実際、<InlineMath math="x \cdot x = x^2 \in I" /> かつ <InlineMath math="y \cdot x = xy \in I" /> であり、<InlineMath math="1 \cdot x = x \notin I" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零点集合との対応</h2>

            <p className="leading-relaxed">イデアルの演算は、零点集合では、集合の演算に対応します。和は零点集合の共通部分に、積と共通部分は零点集合の和集合に対応します。この対応を、命題として確かめます。ここで <InlineMath math="V(I)" /> は <InlineMath math="I" /> のすべての元が 0 になる点の集合です。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (イデアルの演算と零点集合)">
                <p>次が成り立つ。</p>
                <BlockMath math="V(I + J) = V(I) \cap V(J)" />
                <BlockMath math="V(IJ) = V(I \cap J) = V(I) \cup V(J)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I, J \subset I + J" /> なので、<InlineMath math="V(I + J) \subset V(I) \cap V(J)" /> である。逆に、<InlineMath math="a \in V(I) \cap V(J)" /> なら、<InlineMath math="f + g" />（<InlineMath math="f \in I,\ g \in J" />）は <InlineMath math="a" /> で 0 になるので、<InlineMath math="a \in V(I + J)" /> である。</p>
                <p className="mt-2">積：<InlineMath math="IJ \subset I \cap J \subset I, J" /> から、<InlineMath math="V(I) \cup V(J) \subset V(I \cap J) \subset V(IJ)" /> である。最後に <InlineMath math="V(IJ) \subset V(I) \cup V(J)" /> を示す。<InlineMath math="a \in V(IJ)" /> で <InlineMath math="a \notin V(I)" /> とすると、<InlineMath math="f(a) \ne 0" /> となる <InlineMath math="f \in I" /> がある。任意の <InlineMath math="g \in J" /> について、<InlineMath math="fg \in IJ" /> は <InlineMath math="a" /> で 0 になるので、<InlineMath math="g(a) = 0" /> である。よって <InlineMath math="a \in V(J)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な例は、2 本の座標軸の和集合です。</p>

            <ContentBox type="example" title="Example 4.1-5 (座標軸の和集合)">
                <p><InlineMath math="V(\langle x \rangle)" /> は <InlineMath math="y" /> 軸、<InlineMath math="V(\langle y \rangle)" /> は <InlineMath math="x" /> 軸である。<InlineMath math="\langle x \rangle \langle y \rangle = \langle xy \rangle" /> なので、Proposition 4.1-2 により、<InlineMath math="V(\langle xy \rangle)" /> は 2 本の座標軸の和集合である。実際、<InlineMath math="xy = 0" /> となる点は、<InlineMath math="x = 0" /> または <InlineMath math="y = 0" /> を満たす点である。</p>
            </ContentBox>

            <p className="leading-relaxed">イデアル商については、零点集合との対応が、少し複雑になります。その様子を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (イデアル商と零点集合の差)">
                <p><InlineMath math="K" /> が代数閉体で <InlineMath math="I" /> が根基イデアルのとき、<InlineMath math="V(I : J)" /> は、差集合 <InlineMath math="V(I) \setminus V(J)" /> のザリスキ閉包（それを含む最小の代数的集合）になります。つまり、イデアル商は、「<InlineMath math="V(I)" /> から <InlineMath math="V(J)" /> に含まれる部分を取り除いた残り」に対応します。たとえば Example 4.1-4 では、<InlineMath math="V(\langle x^2, xy \rangle)" /> は <InlineMath math="y" /> 軸で、<InlineMath math="V(\langle x \rangle)" /> も <InlineMath math="y" /> 軸なので、差集合は空ですが、イデアル商は原点だけを残した <InlineMath math="\langle x, y \rangle" /> になります。この例の <InlineMath math="I" /> は根基イデアルではないので、上の対応は成り立たない例になっています。この対応は、既約成分への分解（準素分解）の計算にも使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>和と積の生成元は、もとの生成元の和集合と、生成元どうしの積である。</li>
                    <li>共通部分は、<InlineMath math="tI + (1 - t)J" /> から <InlineMath math="t" /> を消去して求まる。</li>
                    <li>イデアル商 <InlineMath math="I : \langle g \rangle" /> は、<InlineMath math="I \cap \langle g \rangle" /> の生成元を <InlineMath math="g" /> で割って求まる。</li>
                    <li>零点集合では、和が共通部分に、積と共通部分が和集合に対応する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
