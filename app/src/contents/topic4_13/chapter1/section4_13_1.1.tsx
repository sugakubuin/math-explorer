import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function AffineVarieties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">中学や高校で学んだ直線 <InlineMath math="y = 2x + 1" />、放物線 <InlineMath math="y = x^2" />、円 <InlineMath math="x^2 + y^2 = 1" /> は、どれも多項式を <InlineMath math="0" /> とおいた方程式で表される図形です。代数幾何は、このように多項式で定まる図形を、多項式のつくる環を使って調べる分野です。</p>

            <p className="leading-relaxed">この考えを、任意個の変数と任意個の方程式に広げます。連立 1 次方程式の解の空間を線形代数学で調べたように、高次の連立方程式の解の全体を調べるのが、ここからの目標です。</p>

            <p className="leading-relaxed">ただし高次の方程式には、解を式で書き下す一般的な方法がありません。そこで解を 1 つずつ求める代わりに、解の集まりがもつ形と、その上の関数のつくる環を調べます。この節では、図形とイデアルの間の 2 つの対応を導入します。</p>

            <p className="leading-relaxed">この科目を通して、<InlineMath math="k" /> は代数閉体とします。代表例は複素数体 <InlineMath math="\mathbb{C}" /> で、定数でない 1 変数多項式が必ず根をもつ体です。この仮定により、方程式の解が足りないという事態が起こりません。</p>

            <p className="leading-relaxed"><InlineMath math="\mathbb{A}^n = k^n" /> を <InlineMath math="n" /> 次元<b>アフィン空間</b>といい、<InlineMath math="n" /> 変数の多項式環を <InlineMath math="k[x_1, \ldots, x_n]" /> と書きます。<InlineMath math="\mathbb{A}^n" /> はベクトル空間 <InlineMath math="k^n" /> と同じ集合ですが、原点や加法の構造は忘れて、点の集まりとしてだけ扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的集合</h2>

            <p className="leading-relaxed">最初の主役は、与えられた多項式をすべて <InlineMath math="0" /> にする点の全体です。方程式は何本あってもよく、無限に多くの多項式の集合を考えても構いません。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (アフィン代数的集合)">
                <p>多項式の集合 <InlineMath math="S \subset k[x_1, \ldots, x_n]" /> に対して、次の集合を <InlineMath math="S" /> の<b>零点集合</b>という。</p>
                <BlockMath math="V(S) = \{ a \in \mathbb{A}^n \mid f(a) = 0 \text{ for all } f \in S \}" />
                <p className="mt-2">この形の集合を<b>アフィン代数的集合</b>、または<b>アフィン多様体</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (代数的集合の例)">
                <p>(1) <InlineMath math="V(y - x^2) \subset \mathbb{A}^2" /> は放物線である。</p>
                <p className="mt-2">(2) <InlineMath math="V(x y)" /> は 2 本の座標軸の和集合である。</p>
                <p className="mt-2">(3) 点 <InlineMath math="a = (a_1, \ldots, a_n)" /> は <InlineMath math="V(x_1 - a_1, \ldots, x_n - a_n)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義では多項式の集合 <InlineMath math="S" /> を使いましたが、<InlineMath math="S" /> が違っても同じ図形が現れることがあります。<InlineMath math="f" /> と <InlineMath math="g" /> が <InlineMath math="0" /> になる点では、<InlineMath math="a f + b g" />（<InlineMath math="a" />、<InlineMath math="b" /> は多項式）も <InlineMath math="0" /> になるからです。</p>

            <p className="leading-relaxed">そのため零点集合は、<InlineMath math="S" /> が生成するイデアルだけで決まります。さらにヒルベルトの基底定理により、そのイデアルは有限個の元で生成されるので、どんな代数的集合も有限本の方程式で表せます。次の命題は、こうした基本性質と、和集合・共通部分がどう表されるかをまとめたものです。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (零点集合の基本性質)">
                <p>(1) <InlineMath math="S" /> が生成するイデアルを <InlineMath math="I" /> とすると <InlineMath math="V(S) = V(I)" /> で、有限個の多項式 <InlineMath math="f_1, \ldots, f_r" /> により <InlineMath math="V(I) = V(f_1, \ldots, f_r)" /> と書ける。</p>
                <p className="mt-2">(2) イデアルの族に対して <InlineMath math="\displaystyle \bigcap_{\lambda} V(I_{\lambda}) = V \big( \sum_{\lambda} I_{\lambda} \big)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="V(I) \cup V(J) = V(I J) = V(I \cap J)" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="V(0) = \mathbb{A}^n" />、<InlineMath math="V(1) = \emptyset" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f \in I" /> は <InlineMath math="S" /> の元の多項式係数の和なので、<InlineMath math="V(S)" /> の点で消える。<InlineMath math="I" /> はヒルベルトの基底定理により有限生成である（3-9 環論 の Theorem 9.3-1）。</p>
                <p className="mt-2">(2) 和の元がすべて消えることは、各 <InlineMath math="I_{\lambda}" /> の元がすべて消えることと同じである。</p>
                <p className="mt-2">(3) <InlineMath math="I J \subset I \cap J \subset I, J" /> より <InlineMath math="V(I) \cup V(J) \subset V(I \cap J) \subset V(I J)" /> である。<InlineMath math="a \notin V(I) \cup V(J)" /> なら、<InlineMath math="f(a) \neq 0" />、<InlineMath math="g(a) \neq 0" /> となる <InlineMath math="f \in I" />、<InlineMath math="g \in J" /> があり、<InlineMath math="f g (a) \neq 0" /> である。</p>
                <p className="mt-2">(4) は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでは方程式から図形を作りました。今度は向きを逆にして、図形から方程式を取り出します。点の集合が与えられたとき、その上で恒等的に <InlineMath math="0" /> になる多項式をすべて集めると、イデアルになります。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (消滅イデアル)">
                <p>部分集合 <InlineMath math="X \subset \mathbb{A}^n" /> に対して、<InlineMath math="X" /> のすべての点で <InlineMath math="0" /> になる多項式の全体を <InlineMath math="I(X)" /> と書き、<InlineMath math="X" /> の<b>イデアル</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (消滅イデアルの例)">
                <p>(1) 点 <InlineMath math="a" /> のイデアルは <InlineMath math="\mathfrak{m}_a = (x_1 - a_1, \ldots, x_n - a_n)" /> である。<InlineMath math="x_i" /> を <InlineMath math="a_i" /> に置き換えた余りが <InlineMath math="f(a)" /> になる。</p>
                <p className="mt-2">(2) 放物線 <InlineMath math="X = V(y - x^2)" /> では <InlineMath math="I(X) = (y - x^2)" /> である。<InlineMath math="f \equiv f(x, x^2) \pmod{y - x^2}" /> で、<InlineMath math="k" /> は無限体なので <InlineMath math="f(x, x^2) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、イデアルから点の集合を作る操作 <InlineMath math="V" /> と、点の集合からイデアルを作る操作 <InlineMath math="I" /> の 2 つがそろいました。2 つを続けて行うとどうなるかが重要です。どちらも包含の向きを逆にすることに注意して、性質をまとめます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (対応の性質)">
                <p>(1) <InlineMath math="I \subset J" /> なら <InlineMath math="V(I) \supset V(J)" />、<InlineMath math="X \subset Y" /> なら <InlineMath math="I(X) \supset I(Y)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> が代数的集合ならば <InlineMath math="V(I(X)) = X" /> である。</p>
                <p className="mt-2">(3) 任意の <InlineMath math="X \subset \mathbb{A}^n" /> で、<InlineMath math="I(X)" /> は根基イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は定義による。</p>
                <p className="mt-2">(2) <InlineMath math="X \subset V(I(X))" /> は定義による。<InlineMath math="X = V(J)" /> なら <InlineMath math="J \subset I(X)" /> なので、(1) により <InlineMath math="V(I(X)) \subset V(J) = X" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="f^m" /> が <InlineMath math="X" /> 上で消えれば、体の元として <InlineMath math="f" /> も消える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">代数的集合 <InlineMath math="X" /> については <InlineMath math="V(I(X)) = X" /> となり、図形はイデアル <InlineMath math="I(X)" /> から復元できます。一方、イデアルから出発した <InlineMath math="I(V(J))" /> は、一般に <InlineMath math="J" /> より大きくなります。たとえば <InlineMath math="J = (x^2)" /> では <InlineMath math="I(V(J)) = (x)" /> です。この差を正確に述べるのが第2章の零点定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">既約性</h2>

            <p className="leading-relaxed">整数が素数の積に分解できるように、図形もより基本的な部品に分けて調べます。<InlineMath math="V(x y)" /> は 2 本の座標軸の和集合で、より小さい代数的集合に分けられます。一方、直線は、そのような分け方ができません。</p>

            <p className="leading-relaxed">この「これ以上分けられない」という性質に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (既約)">
                <p>空でない代数的集合 <InlineMath math="X" /> が、2 つの代数的集合 <InlineMath math="X_1, X_2 \neq X" /> の和集合に書けないとき、<InlineMath math="X" /> は<b>既約</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (既約と可約)">
                <p><InlineMath math="V(x y) = V(x) \cup V(y)" /> は可約である。直線 <InlineMath math="V(y)" /> の代数的部分集合は、有限個の点の集合か直線全体なので、<InlineMath math="V(y)" /> は既約である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義は集合の分け方の言葉で書かれているので、具体的な方程式に対して確かめるのは簡単ではありません。幸い、対応する代数的な条件があります。消滅イデアルが素イデアルかどうかを見ればよいのです。</p>

            <p className="leading-relaxed">証明では、積が <InlineMath math="0" /> になることと、どちらかの零点に点が入ることを結び付けます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (既約性の判定)">
                <p>代数的集合 <InlineMath math="X" /> が既約であることと、<InlineMath math="I(X)" /> が素イデアルであることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> が既約とし、<InlineMath math="f g \in I(X)" /> とする。<InlineMath math="X = (X \cap V(f)) \cup (X \cap V(g))" /> なので、たとえば <InlineMath math="X = X \cap V(f)" /> で、<InlineMath math="f \in I(X)" /> である。<InlineMath math="X \neq \emptyset" /> より <InlineMath math="I(X) \neq (1)" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="I(X)" /> が素で <InlineMath math="X = X_1 \cup X_2" />（<InlineMath math="X_i \neq X" />）とする。Proposition 1.1-2 (2) により <InlineMath math="f_i \in I(X_i) \setminus I(X)" /> がある。<InlineMath math="f_1 f_2 \in I(X)" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">既約性を素イデアルで言い換えられたので、次は一般の代数的集合を既約な部品に分けます。整数の素因数分解と同じように、分解が存在することと、無駄を省けば一通りに定まることの両方が成り立ちます。</p>

            <p className="leading-relaxed">存在の証明には、多項式環がネーター環であることを使います。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (既約分解)">
                <p>空でない代数的集合 <InlineMath math="X" /> は、有限個の既約な代数的集合の和 <InlineMath math="X = X_1 \cup \cdots \cup X_r" /> に書ける。<InlineMath math="X_i \not\subset X_j" />（<InlineMath math="i \neq j" />）とすれば、この分解は順序を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代数的集合の降鎖 <InlineMath math="Y_1 \supset Y_2 \supset \cdots" /> は、<InlineMath math="I(Y_i)" /> の昇鎖が止まるので止まる。分解できないものがあれば極小なものがある。それは既約でないので 2 つの小さい代数的集合の和で、各々は分解できるから矛盾する。</p>
                <p className="mt-2">一意性：<InlineMath math="\displaystyle X = \bigcup X_i = \bigcup Y_j" /> なら、<InlineMath math="\displaystyle X_i = \bigcup_j (X_i \cap Y_j)" /> の既約性により <InlineMath math="X_i \subset Y_j" /> である。同様に <InlineMath math="Y_j \subset X_l" /> なので <InlineMath math="i = l" /> で、<InlineMath math="X_i = Y_j" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この <InlineMath math="X_i" /> を <InlineMath math="X" /> の<b>既約成分</b>といいます。可換環論の言葉では、既約成分は <InlineMath math="I(X)" /> を含む極小な素イデアルに対応し、準素分解の幾何的な意味を与えています。実際の分解がどのように計算されるかを、3 次元の例で見ます。</p>

            <ContentBox type="example" title="Example 1.1-4 (既約分解の計算)">
                <p><InlineMath math="X = V(x^2 - y z, x z - x) \subset \mathbb{A}^3" /> を考える。<InlineMath math="x (z - 1) = 0" /> より、<InlineMath math="x = 0" /> なら <InlineMath math="y z = 0" />、<InlineMath math="z = 1" /> なら <InlineMath math="y = x^2" /> である。よって次の 3 つの既約成分に分かれる。</p>
                <BlockMath math="X = V(x, y) \cup V(x, z) \cup V(z - 1, y - x^2)" />
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="V(x^2 - yz, xz - x)" /> は、2 本の座標軸と平面 <InlineMath math="z = 1" /> 上の放物線の 3 成分に分かれる。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">この例では、1 組の方程式から、2 本の直線と 1 本の放物線という別々の図形が現れました。方程式を場合分けして整理するだけで分解が見えることも多く、図に描くと成分の位置関係がよくわかります。</p>

            <p className="leading-relaxed">このように代数的集合は、古典的な図形を統一的に扱う言葉になっています。最後に、基礎体の選び方について触れておきます。</p>

            <ContentBox type="remark" title="体の選び方">
                <p>実数体では <InlineMath math="x^2 + y^2 + 1 = 0" /> に解がなく、方程式と図形の対応がうまくいきません。代数閉体を使うと、零点定理によって、図形とイデアルがきれいに対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、方程式と図形を行き来する 2 つの操作と、図形を既約な部品に分ける方法を学びました。次の節では、代数的集合を閉集合とみなして位相を定めます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>代数的集合は多項式の共通零点で、有限個の方程式で表せる。</li>
                    <li><InlineMath math="X" /> が代数的集合なら <InlineMath math="V(I(X)) = X" /> である。</li>
                    <li><InlineMath math="X" /> が既約であることは、<InlineMath math="I(X)" /> が素イデアルであることと同値である。</li>
                    <li>代数的集合は、有限個の既約成分に一意に分解できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
