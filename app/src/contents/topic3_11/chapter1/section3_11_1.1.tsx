import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function DualSpaceAndDualBasis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                多重線形代数は、複数のベクトルを変数とする線形な対象を扱う理論です。その出発点は、ベクトルを数に変える線形写像、すなわち線形形式の空間（双対空間）です。この章では双対空間（2-1 線形代数学II Chapter 4）を復習し、以後の章で使う記号（上付き添字と下付き添字）を整えます。本トピックを通して、<InlineMath math="K" /> は体、ベクトル空間は特に断らない限り <InlineMath math="K" /> 上の有限次元ベクトル空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対空間と線形形式</h2>

            <p className="leading-relaxed">
                ベクトルに数を対応させる線形な規則は、座標の読み取り、関数の点での値、積分など、さまざまな場面に現れます。それらをひとまとめにして一つのベクトル空間として扱うのが双対空間です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (双対空間)">
                <p><InlineMath math="V" /> を <InlineMath math="K" /> 上のベクトル空間とする。<InlineMath math="V" /> から <InlineMath math="K" /> への線形写像の全体</p>
                <BlockMath math="V^* = \mathrm{Hom}(V, K)" />
                <p>を <InlineMath math="V" /> の<b>双対空間（dual space）</b>という。<InlineMath math="V^*" /> の元を<b>線形形式（linear form）</b>、<b>線形汎関数（linear functional）</b>、<b>余ベクトル（covector）</b>、<b><InlineMath math="1" /> 形式（<InlineMath math="1" />-form）</b>という。<InlineMath math="V^*" /> は写像としての和 <InlineMath math="(\varphi + \psi)(v) = \varphi(v) + \psi(v)" /> とスカラー倍 <InlineMath math="(a\varphi)(v) = a\varphi(v)" /> によって <InlineMath math="K" /> 上のベクトル空間になる（2-1 線形代数学II の Definition 4.1-2、Proposition 4.1-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (線形形式の例)">
                <p>(1) <InlineMath math="\varphi(x, y, z) = 2x - y + 3z" /> は <InlineMath math="\mathbb{R}^3" /> 上の線形形式である。たとえば <InlineMath math="\varphi(1, 1, 1) = 4" /> である。</p>
                <p className="mt-2">(2) 次数 <InlineMath math="2" /> 以下の実係数多項式の空間 <InlineMath math="\mathbb{R}[t]_{\leq 2}" /> 上で、</p>
                <BlockMath math="\begin{aligned} \alpha(p) &= p(1), \\ \beta(p) &= \int_0^1 p(t)\,dt \end{aligned}" />
                <p>と定めると、<InlineMath math="\alpha, \beta" /> はどちらも線形形式である。<InlineMath math="p(t) = t^2" /> では <InlineMath math="\alpha(p) = 1" />、<InlineMath math="\displaystyle \beta(p) = \int_0^1 t^2\,dt = \frac{1}{3}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形形式は「ベクトルを入れると数が出てくる装置」ですが、幾何的にも見ることができます。
            </p>

            <ContentBox type="remark" title="線形形式の幾何的な見方">
                <p><InlineMath math="\varphi \neq 0" /> を線形形式とすると、各 <InlineMath math="c \in \mathbb{R}" /> について <InlineMath math="\{v \mid \varphi(v) = c\}" /> は超平面で、<InlineMath math="c" /> を動かすと平行な超平面の族が得られます。<InlineMath math="\varphi(v)" /> は、ベクトル <InlineMath math="v" /> がこの等高面を何枚横切るかを読む「目盛り」とみなせます。ベクトルは「矢印」、線形形式は「等高面の族」と思うと、両者の役割の違いがつかみやすくなります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対基底と次元</h2>

            <p className="leading-relaxed">
                <InlineMath math="V" /> の基底を一つ選ぶと、各ベクトルの「第 <InlineMath math="i" /> 成分を読む」線形形式が定まります。これらが <InlineMath math="V^*" /> の基底を与えます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (双対基底)">
                <p><InlineMath math="e_1, \ldots, e_n" /> を <InlineMath math="V" /> の基底とする。各 <InlineMath math="i" /> について</p>
                <BlockMath math="e^i(e_j) = \delta^i_j \qquad (j = 1, \ldots, n)" />
                <p>を満たす線形形式 <InlineMath math="e^i \in V^*" /> を定める。ここで <InlineMath math="\delta^i_j" /> は <InlineMath math="i = j" /> のとき <InlineMath math="1" />、<InlineMath math="i \neq j" /> のとき <InlineMath math="0" /> を表す<b>クロネッカーのデルタ（Kronecker delta）</b>で、<InlineMath math="\delta_{ij}" /> とも書く。<InlineMath math="e^1, \ldots, e^n" /> を <InlineMath math="e_1, \ldots, e_n" /> の<b>双対基底（dual basis）</b>という。2-1 線形代数学II の Definition 4.2-1 では <InlineMath math="e_i^*" /> と書いたが、本トピックでは上付き添字 <InlineMath math="e^i" /> を用いる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (非標準基底の双対基底)">
                <p><InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="v_1 = (1, 1)" />、<InlineMath math="v_2 = (1, -1)" /> の双対基底を求める。<InlineMath math="v^1(x, y) = ax + by" /> とおくと、条件 <InlineMath math="v^1(v_1) = 1" />、<InlineMath math="v^1(v_2) = 0" /> は <InlineMath math="a + b = 1" />、<InlineMath math="a - b = 0" /> となり、<InlineMath math="a = b = 1/2" /> である。同様に <InlineMath math="v^2" /> も求めると</p>
                <BlockMath math="\begin{aligned} v^1(x, y) &= \frac{x + y}{2}, \\ v^2(x, y) &= \frac{x - y}{2} \end{aligned}" />
                <p>である。実際、<InlineMath math="v^1(v_1) = 1" />、<InlineMath math="v^1(v_2) = 0" />、<InlineMath math="v^2(v_1) = 0" />、<InlineMath math="v^2(v_2) = 1" /> となる。<InlineMath math="v^1" /> は <InlineMath math="v_1" /> の方向の成分を読むが、その値は <InlineMath math="x" /> 座標だけでは決まらず、もう一方の基底ベクトル <InlineMath math="v_2" /> にも依存している。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="v_1=(1,1),\,v_2=(1,-1)" /> と、双対基底 <InlineMath math="v^1,v^2" /> の等位線。<InlineMath math="v^1=0,1" /> と <InlineMath math="v^2=0,1" /> を描いた。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">
                双対基底という名前のとおり、<InlineMath math="e^1, \ldots, e^n" /> は実際に <InlineMath math="V^*" /> の基底になります。同時に、ベクトルと線形形式の成分がそれぞれどう読み取れるかもわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (双対基底は基底)">
                <p><InlineMath math="e_1, \ldots, e_n" /> を <InlineMath math="V" /> の基底、<InlineMath math="e^1, \ldots, e^n" /> をその双対基底とする。このとき <InlineMath math="e^1, \ldots, e^n" /> は <InlineMath math="V^*" /> の基底であり、任意の <InlineMath math="\varphi \in V^*" />、<InlineMath math="v \in V" /> について</p>
                <BlockMath math="\begin{aligned} \varphi &= \sum_{i=1}^n \varphi(e_i)\, e^i, \\ v &= \sum_{i=1}^n e^i(v)\, e_i \end{aligned}" />
                <p>が成り立つ。特に <InlineMath math="\dim V^* = \dim V" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\displaystyle v = \sum_i c^i e_i" /> と書くと、<InlineMath math="\displaystyle e^j(v) = \sum_i c^i e^j(e_i) = c^j" /> なので、<InlineMath math="v" /> の展開式が成り立つ。</p>
                <p className="mt-2">次に <InlineMath math="\displaystyle \psi = \sum_i \varphi(e_i)\, e^i" /> とおくと、各 <InlineMath math="e_j" /> で</p>
                <BlockMath math="\psi(e_j) = \sum_i \varphi(e_i)\, \delta^i_j = \varphi(e_j)" />
                <p>となる。線形写像は基底での値で決まるので <InlineMath math="\psi = \varphi" /> であり、<InlineMath math="e^1, \ldots, e^n" /> は <InlineMath math="V^*" /> を生成する。</p>
                <p className="mt-2">最後に <InlineMath math="\displaystyle \sum_i a_i e^i = 0" /> とする。両辺を <InlineMath math="e_j" /> で評価すると <InlineMath math="\displaystyle \sum_i a_i \delta^i_j = a_j = 0" /> なので、<InlineMath math="e^1, \ldots, e^n" /> は一次独立である。よって基底であり、<InlineMath math="\dim V^* = n = \dim V" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                展開式 <InlineMath math="\displaystyle \varphi = \sum_i \varphi(e_i) e^i" /> は、線形形式の成分が「基底ベクトルでの値」であることを述べています。Example 1.1-2 の双対基底で確かめてみます。
            </p>

            <ContentBox type="example" title="Example 1.1-3 (双対基底での展開)">
                <p><InlineMath math="\varphi(x, y) = 3x + y" /> を Example 1.1-2 の双対基底で展開する。<InlineMath math="\varphi(v_1) = 3 + 1 = 4" />、<InlineMath math="\varphi(v_2) = 3 - 1 = 2" /> なので、Theorem 1.1-1 より <InlineMath math="\varphi = 4v^1 + 2v^2" /> である。実際、</p>
                <BlockMath math="\begin{aligned} 4v^1 + 2v^2 &= 2(x + y) + (x - y) \\ &= 3x + y \end{aligned}" />
                <p>となり、もとの <InlineMath math="\varphi" /> に戻る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底変換と双対基底</h2>

            <p className="leading-relaxed">
                基底を取り替えると、双対基底も取り替わります。そのとき、ベクトルの成分と線形形式の成分は互いに「逆向き」に変わります。この違いは Chapter 3 のテンソルの変換則の原型です。以下、基底の変換を <InlineMath math="\displaystyle e'_j = \sum_i P^i{}_j e_i" /> と書き、行列 <InlineMath math="P = (P^i{}_j)" /> の第 <InlineMath math="i" /> 行第 <InlineMath math="j" /> 列の成分を <InlineMath math="P^i{}_j" /> で表します。<InlineMath math="P" /> の第 <InlineMath math="j" /> 列は、新しい基底ベクトル <InlineMath math="e'_j" /> の古い基底での成分です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (双対基底の変換則)">
                <p><InlineMath math="e_1, \ldots, e_n" /> と <InlineMath math="e'_1, \ldots, e'_n" /> を <InlineMath math="V" /> の基底とし、<InlineMath math="\displaystyle e'_j = \sum_i P^i{}_j e_i" />、<InlineMath math="Q = P^{-1} = (Q^i{}_j)" /> とする。このとき双対基底について</p>
                <BlockMath math="e'^i = \sum_{j=1}^n Q^i{}_j\, e^j" />
                <p>が成り立つ。したがって、ベクトル <InlineMath math="v" /> の成分 <InlineMath math="v^i = e^i(v)" /> と線形形式 <InlineMath math="\varphi" /> の成分 <InlineMath math="\varphi_j = \varphi(e_j)" /> は、それぞれ次のように変わる。</p>
                <BlockMath math="\begin{aligned} v'^i &= \sum_{j} Q^i{}_j\, v^j, \\ \varphi'_j &= \sum_{i} \varphi_i\, P^i{}_j \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \theta^i = \sum_k Q^i{}_k e^k" /> とおき、<InlineMath math="e'_j" /> で評価すると</p>
                <BlockMath math="\begin{aligned} \theta^i(e'_j) &= \sum_{k, l} Q^i{}_k P^l{}_j\, e^k(e_l) \\ &= \sum_k Q^i{}_k P^k{}_j = (QP)^i{}_j = \delta^i_j \end{aligned}" />
                <p>となる。<InlineMath math="e'^i" /> は <InlineMath math="e'_j" /> での値が <InlineMath math="\delta^i_j" /> である線形形式として一意に決まる（線形写像は基底での値で決まる）ので、<InlineMath math="\theta^i = e'^i" /> である。</p>
                <p className="mt-2">成分については、Theorem 1.1-1 より <InlineMath math="v'^i = e'^i(v)" /> なので</p>
                <BlockMath math="v'^i = \sum_j Q^i{}_j\, e^j(v) = \sum_j Q^i{}_j v^j" />
                <p>である。また <InlineMath math="\varphi" /> の線形性より</p>
                <BlockMath math="\varphi'_j = \varphi(e'_j) = \sum_i P^i{}_j\, \varphi(e_i) = \sum_i \varphi_i P^i{}_j" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                行列の言葉でいえば、ベクトルの成分（列ベクトル）は <InlineMath math="v' = Qv = P^{-1}v" />、線形形式の成分（行ベクトル）は <InlineMath math="\varphi' = \varphi P" /> と変わります。Example 1.1-2 と Example 1.1-3 をこの公式で再現してみます。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (変換則の確認)">
                <p>標準基底 <InlineMath math="e_1, e_2" /> から <InlineMath math="e'_1 = v_1 = e_1 + e_2" />、<InlineMath math="e'_2 = v_2 = e_1 - e_2" /> に変えると、</p>
                <BlockMath math="P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad Q = P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" />
                <p>である。Proposition 1.1-1 より <InlineMath math="e'^1 = \frac{1}{2}(e^1 + e^2)" />、<InlineMath math="e'^2 = \frac{1}{2}(e^1 - e^2)" /> となり、Example 1.1-2 の <InlineMath math="v^1, v^2" /> と一致する。</p>
                <p className="mt-2">また <InlineMath math="\varphi(x, y) = 3x + y" /> の成分は標準基底で <InlineMath math="(3, 1)" /> であり、新しい基底では</p>
                <BlockMath math="(3, 1)\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = (4, 2)" />
                <p>となる。これは Example 1.1-3 の <InlineMath math="\varphi = 4v^1 + 2v^2" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベクトルの成分と線形形式の成分が逆の行列で変わることから、次のような呼び名が生まれました。
            </p>

            <ContentBox type="remark" title="反変と共変">
                <p>基底を <InlineMath math="P" /> で変えると、ベクトルの成分は逆行列 <InlineMath math="P^{-1}" /> で変わり、線形形式の成分は <InlineMath math="P" /> そのもので変わります。前者を<b>反変（contravariant）</b>、後者を<b>共変（covariant）</b>といい、成分の添字を前者は上付き（<InlineMath math="v^i" />）、後者は下付き（<InlineMath math="\varphi_i" />）で書く習慣があります。たとえば基底ベクトルを <InlineMath math="2" /> 倍に伸ばすと、ベクトルの成分は半分になり、線形形式の成分は <InlineMath math="2" /> 倍になります。この上下の添字の区別は、Chapter 3 の <InlineMath math="(p, q)" /> 型テンソルの変換則へと一般化されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「双対基底」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「二重双対空間<InlineMath math="V^{**}" />」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双対空間 <InlineMath math="V^* = \mathrm{Hom}(V, K)" /> の元を線形形式（線形汎関数、余ベクトル、<InlineMath math="1" /> 形式）という。</li>
                    <li>基底 <InlineMath math="e_i" /> の双対基底 <InlineMath math="e^i" /> は <InlineMath math="e^i(e_j) = \delta^i_j" /> で定まり、<InlineMath math="V^*" /> の基底である。特に <InlineMath math="\dim V^* = \dim V" />。</li>
                    <li><InlineMath math="\displaystyle \varphi = \sum_i \varphi(e_i) e^i" />、<InlineMath math="\displaystyle v = \sum_i e^i(v) e_i" /> が成り立つ。</li>
                    <li>基底を <InlineMath math="P" /> で変えると、ベクトルの成分は <InlineMath math="P^{-1}" />（反変）、線形形式の成分は <InlineMath math="P" />（共変）で変わる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
