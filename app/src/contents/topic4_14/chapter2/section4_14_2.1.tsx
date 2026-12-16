import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_2_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">外積代数は <InlineMath math="v \wedge v = 0" /> という関係式をもつ代数でした。この章では、右辺の <InlineMath math="0" /> を <InlineMath math="v" /> の「長さの2乗」に取り替えます。そうすると、ベクトルの掛け算が、ベクトル空間の幾何をそのまま覚えている代数ができあがります。これがクリフォード代数です。</p>

            <p className="leading-relaxed">「長さの2乗」を一般の体で意味づけるのが二次形式です。線形代数学では実数体上の二次形式を対称行列で扱いました。ここでは基底を使わない形に整理し直します。以下、この章と次の章では、<InlineMath math="K" /> は標数が <InlineMath math="2" /> でない体とし、ベクトル空間は有限次元とします。<InlineMath math="2" /> で割れることは、二次形式と対称双線形形式を行き来するために必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次形式と直交基底</h2>

            <p className="leading-relaxed">まず定義を述べます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (二次形式と二次空間)">
                <p>写像 <InlineMath math="q : V \to K" /> がすべての <InlineMath math="a \in K" />、<InlineMath math="v \in V" /> で <InlineMath math="q(av) = a^2 q(v)" /> を満たし、</p>
                <BlockMath math="B(v, w) = \frac{q(v+w) - q(v) - q(w)}{2}" />
                <p className="mt-2">が双線形であるとき、<InlineMath math="q" /> を<b>二次形式</b>（quadratic form）という。<InlineMath math="B" /> を <InlineMath math="q" /> に付随する対称双線形形式（極形式、polar form）といい、組 <InlineMath math="(V, q)" /> を<b>二次空間</b>（quadratic space）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (平面の二次形式)">
                <p><InlineMath math="V = K^2" />、<InlineMath math="q(x) = x_1^2 - x_2^2" /> とする。定義の式を計算すると</p>
                <BlockMath math="B(x, y) = x_1 y_1 - x_2 y_2" />
                <p className="mt-2">となり、確かに双線形である。<InlineMath math="B(x, x) = q(x)" /> も成り立つ。<InlineMath math="x = (1, 1)" /> は <InlineMath math="0" /> でないが <InlineMath math="q(x) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に <InlineMath math="B(v, v) = q(v)" /> が成り立つので、<InlineMath math="q" /> と <InlineMath math="B" /> は互いに復元できます。例のように、<InlineMath math="0" /> でないベクトルで <InlineMath math="q" /> の値が <InlineMath math="0" /> になることもあります。次に、直交性に関する言葉を用意します。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (直交・非退化・等長写像)">
                <p><InlineMath math="B(v, w) = 0" /> のとき <InlineMath math="v" /> と <InlineMath math="w" /> は<b>直交</b>（orthogonal）するといい、<InlineMath math="v" /> に直交する元の全体を <InlineMath math="v^{\perp}" /> と書く。すべての元に直交する元が <InlineMath math="0" /> だけのとき、<InlineMath math="q" /> は<b>非退化</b>（non-degenerate）であるという。<InlineMath math="q(g v) = q(v)" /> を満たす線形同型 <InlineMath math="g : V \to V" /> を<b>等長変換</b>（isometry）といい、その全体のなす群を<b>直交群</b>（orthogonal group）<InlineMath math="O(V, q)" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (非退化性と等長変換)">
                <p><InlineMath math="K^2" /> 上の <InlineMath math="q(x) = x_1^2 + x_2^2" /> は非退化で、座標の入れ替え <InlineMath math="(x_1, x_2) \mapsto (x_2, x_1)" /> は <InlineMath math="O(V, q)" /> に属する。一方 <InlineMath math="q(x) = x_1^2" /> は、<InlineMath math="(0, 1)" /> がすべての元に直交するので退化している。</p>
            </ContentBox>

            <p className="leading-relaxed">二次形式を調べるときに最も役に立つのは、互いに直交するベクトルからなる基底です。そのような基底をとると、二次形式は2乗の項の和だけになります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (直交基底の存在)">
                <p>有限次元の二次空間 <InlineMath math="(V, q)" /> は、互いに直交する基底 <InlineMath math="e_1, \ldots, e_n" /> をもつ。このとき</p>
                <BlockMath math="q\Big( \sum_i x_i e_i \Big) = \sum_i q(e_i) x_i^2" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次元 <InlineMath math="n" /> に関する帰納法を使う。<InlineMath math="q" /> が恒等的に <InlineMath math="0" /> ならば <InlineMath math="B = 0" /> なので、任意の基底が直交基底である。</p>
                <p className="mt-2"><InlineMath math="q(v) \neq 0" /> となる <InlineMath math="v" /> があるとする。任意の <InlineMath math="w" /> は</p>
                <BlockMath math="w = \frac{B(w, v)}{q(v)} v + \Big( w - \frac{B(w, v)}{q(v)} v \Big)" />
                <p className="mt-2">と分解され、第2項は <InlineMath math="v" /> に直交する。また <InlineMath math="Kv \cap v^{\perp} = 0" /> だから <InlineMath math="V = Kv \oplus v^{\perp}" /> である。<InlineMath math="v^{\perp}" /> の直交基底に <InlineMath math="v" /> を加えればよい。</p>
                <p className="mt-2">値の公式は、<InlineMath math="q(u) = B(u, u)" /> を展開し、交差する項が <InlineMath math="0" /> になることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実数体と複素数体では、直交基底のベクトルを定数倍することで、係数をさらに簡単にできます。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (実数体と複素数体上の分類)">
                <p><InlineMath math="(V, q)" /> を非退化な二次空間とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K = \mathbb{C}" /> ならば、ある基底で <InlineMath math="q(x) = x_1^2 + \cdots + x_n^2" /> となる。</li>
                    <li><InlineMath math="K = \mathbb{R}" /> ならば、ある基底で <InlineMath math="q(x) = x_1^2 + \cdots + x_r^2 - x_{r+1}^2 - \cdots - x_n^2" /> となり、<InlineMath math="r" /> は基底の取り方によらない。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非退化性から、直交基底の各ベクトルで <InlineMath math="q(e_i) \neq 0" /> である。<InlineMath math="\mathbb{C}" /> 上では <InlineMath math="e_i" /> を <InlineMath math="q(e_i)" /> の平方根で割ればよい。<InlineMath math="\mathbb{R}" /> 上では <InlineMath math="|q(e_i)|" /> の平方根で割れば係数は <InlineMath math="\pm 1" /> になる。<InlineMath math="r" /> が一定であることは、シルベスターの慣性法則（2-1 線形代数学II の Theorem 12.4-1）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クリフォード代数の動機</h2>

            <p className="leading-relaxed">2乗の和の「平方根」をとることを考えます。実数 <InlineMath math="x, y" /> に対して、<InlineMath math="x^2 + y^2" /> は一般には一次式の2乗になりません。しかし、係数を行列にしてよければ話は別です。<InlineMath math="(x e_1 + y e_2)^2" /> を展開すると、<InlineMath math="x^2 e_1^2 + y^2 e_2^2 + xy (e_1 e_2 + e_2 e_1)" /> となります。したがって <InlineMath math="e_1^2 = e_2^2 = 1" /> と <InlineMath math="e_1 e_2 = -e_2 e_1" /> を満たすものがあれば、この式は <InlineMath math="x^2 + y^2" /> に一致します。そのようなものは、2次の行列の中に見つかります。</p>

            <ContentBox type="example" title="Example 2.1-3 (2乗の和を1次式の2乗にする行列)">
                <BlockMath math="e_1 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \quad e_2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" />
                <p>とおくと、<InlineMath math="e_1^2 = e_2^2 = E" />（<InlineMath math="E" /> は単位行列）であり、<InlineMath math="e_1 e_2 = -e_2 e_1" /> となる。したがって</p>
                <BlockMath math="(x e_1 + y e_2)^2 = (x^2 + y^2) E" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">物理学者のディラックが電子の方程式を作るときに直面したのも、まさにこの問題でした。2階の微分作用素の平方根を求めるために、反可換な行列を導入したのです。クリフォード代数は、このような反可換の関係を、行列の表し方に頼らずに定式化した代数です。</p>

            <ContentBox type="remark" title="二次形式の係数と標数">
                <p>標数が <InlineMath math="2" /> の体では、<InlineMath math="B" /> の定義で <InlineMath math="2" /> で割ることができません。その場合にも二次形式の理論はありますが、二次形式と双線形形式が一対一に対応しないため、別の扱いが必要になります。本章では、二つを自由に行き来できる標数の場合に絞ります。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、クリフォード代数を定義するための準備が整いました。次の節では、テンソル代数の商として定義し、普遍性を確かめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次形式 <InlineMath math="q" /> と対称双線形形式 <InlineMath math="B" /> は、<InlineMath math="B(v,v) = q(v)" /> で互いに復元できる。</li>
                    <li>有限次元の二次空間は直交基底をもつ。</li>
                    <li>非退化な二次形式は、<InlineMath math="\mathbb{C}" /> 上では次元だけで、<InlineMath math="\mathbb{R}" /> 上では符号数で決まる。</li>
                    <li><InlineMath math="e_i^2" /> が定数で <InlineMath math="e_i e_j = -e_j e_i" /> となる元があれば、2乗の和は一次式の2乗になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
