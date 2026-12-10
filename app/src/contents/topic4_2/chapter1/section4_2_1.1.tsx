import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IdentityTheoremRefined() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">複素解析の一致の定理は、正則関数が局所的な情報だけで全体まで決まることを述べています。本講義はこの性質の帰結を追うところから始めます。本節では一致の定理を使いやすい形に整理し直し、等式が自動的に広がる仕組みを確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一致の定理の精密化</h2>
            <p className="leading-relaxed">以下、領域とは複素平面 <InlineMath math="\mathbb{C}" /> の空でない連結開集合を指し、<InlineMath math="D" /> 上の正則関数全体を <InlineMath math="\mathcal{O}(D)" /> と書きます。一致の定理には、点列による条件のほかに、1点での微分係数による条件もあります。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (一致の定理)">
                <p><InlineMath math="D" /> を領域、<InlineMath math="f, g \in \mathcal{O}(D)" /> とする。次の3条件は同値である。</p>
                <p>(1) <InlineMath math="D" /> 全体で次が成り立つ。</p>
                <BlockMath math="f = g" />
                <p>(2) 集合 <InlineMath math="\{z \in D : f(z) = g(z)\}" /> は <InlineMath math="D" /> 内に集積点をもつ。</p>
                <p>(3) ある <InlineMath math="a \in D" /> があって、すべての <InlineMath math="n \ge 0" /> で次が成り立つ。</p>
                <BlockMath math="f^{(n)}(a) = g^{(n)}(a)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = f - g" /> とする。(1) から (2) は明らかである。</p>
                <p>(2) から (3)。<InlineMath math="a \in D" /> を零点集合の集積点とする。連続性より <InlineMath math="h(a) = 0" /> である。ある微分係数 <InlineMath math="h^{(n)}(a)" /> が <InlineMath math="0" /> でないと仮定し、最小の <InlineMath math="n" /> を <InlineMath math="m" /> とする。テイラー展開より <InlineMath math="h(z) = (z-a)^m k(z)" />、<InlineMath math="k(a) \ne 0" /> と書ける。すると <InlineMath math="a" /> の近くの <InlineMath math="z \ne a" /> では <InlineMath math="h(z) \ne 0" /> となり、<InlineMath math="a" /> が零点の集積点であることに反する。</p>
                <p>(3) から (1)。集合</p>
                <BlockMath math="E = \{z \in D : h^{(n)}(z) = 0 \ (n \ge 0)\}" />
                <p>は <InlineMath math="a" /> を含む。各 <InlineMath math="h^{(n)}" /> は連続なので <InlineMath math="E" /> は <InlineMath math="D" /> の閉集合である。<InlineMath math="b \in E" /> ならば <InlineMath math="b" /> を中心とする円板上で <InlineMath math="h" /> のテイラー級数は <InlineMath math="0" /> なので、<InlineMath math="E" /> は開集合でもある。<InlineMath math="D" /> は連結だから <InlineMath math="E = D" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">条件 (3) は、正則関数が1点での微分係数の列だけで決まることを述べています。実数の無限回微分可能な関数では成り立たない性質です。条件 (2) では、集積点が <InlineMath math="D" /> の中にあることが欠かせません。</p>

            <ContentBox type="example" title="Example 1.1-1 (集積点が境界にある場合)">
                <p>単位円板 <InlineMath math="\mathbb{D} = \{|z| < 1\}" /> 上の関数</p>
                <BlockMath math="h(z) = \sin\frac{\pi}{1 - z}" />
                <p>は正則で、恒等的に <InlineMath math="0" /> ではない。零点は <InlineMath math="1 - 1/n" />（<InlineMath math="n \ge 2" />）を含み、これらは <InlineMath math="1" /> に集積する。集積点 <InlineMath math="1" /> は <InlineMath math="\mathbb{D}" /> に属さないので、一致の定理に反しない。</p>
            </ContentBox>
            <p className="leading-relaxed">連結性の仮定も省けません。2つの交わらない円板の和集合の上で、一方では <InlineMath math="0" />、他方では <InlineMath math="1" /> となる関数は正則ですが、定数ではありません。一致の定理は、正則関数全体の代数的な性質も決めます。</p>

            <ContentBox type="corollary" title="Corollary 1.1-1 (整域性)">
                <p><InlineMath math="D" /> が領域ならば、環 <InlineMath math="\mathcal{O}(D)" /> は整域である。すなわち <InlineMath math="fg = 0" /> ならば、<InlineMath math="f = 0" /> または <InlineMath math="g = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \ne 0" /> とすると、<InlineMath math="f(a) \ne 0" /> となる点 <InlineMath math="a" /> があり、連続性より <InlineMath math="a" /> の近傍で <InlineMath math="f \ne 0" /> である。その近傍で <InlineMath math="g = 0" /> となるので、Theorem 1.1-1 より <InlineMath math="D" /> 全体で <InlineMath math="g = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">整域なので、<InlineMath math="\mathcal{O}(D)" /> には商体が考えられます。第7章で、その商体が <InlineMath math="D = \mathbb{C}" /> のとき有理型関数全体になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数関係の持続</h2>
            <p className="leading-relaxed">一致の定理の最も重要な使い方は、実軸などの小さな集合で知っている等式を、複素領域全体に広げることです。</p>

            <ContentBox type="theorem" title="Theorem 1.1-2 (関数関係の持続)">
                <p><InlineMath math="D" /> を領域、<InlineMath math="f_1, \ldots, f_m \in \mathcal{O}(D)" /> とし、<InlineMath math="P" /> を <InlineMath math="m + 1" /> 変数の多項式とする。</p>
                <BlockMath math="P(z, f_1(z), \ldots, f_m(z)) = 0" />
                <p>が <InlineMath math="D" /> 内に集積点をもつ集合の上で成り立てば、<InlineMath math="D" /> 全体で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は <InlineMath math="D" /> 上の正則関数である。これと定数関数 <InlineMath math="0" /> に Theorem 1.1-1 を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="f_j" /> として導関数をとることもできるので、微分方程式も同じように持続します。</p>

            <ContentBox type="example" title="Example 1.1-2 (三角関数の公式と微分方程式)">
                <p><InlineMath math="\sin^2 z + \cos^2 z - 1" /> は整関数で実軸上 <InlineMath math="0" /> だから、<InlineMath math="\mathbb{C}" /> 全体で <InlineMath math="0" /> である。また、<InlineMath math="f \in \mathcal{O}(D)" /> が <InlineMath math="D" /> 内の線分上で <InlineMath math="f'' + f = 0" /> を満たせば、<InlineMath math="D" /> 全体で同じ方程式を満たす。</p>
            </ContentBox>
            <p className="leading-relaxed">2変数の等式も、1変数ずつ持続させれば広げられます。</p>

            <ContentBox type="example" title="Example 1.1-3 (加法定理)">
                <p><InlineMath math="w" /> を実数に固定すると、<InlineMath math="e^{z+w} - e^z e^w" /> は <InlineMath math="z" /> の整関数で実軸上 <InlineMath math="0" /> だから、すべての複素数 <InlineMath math="z" /> で <InlineMath math="0" /> である。次に <InlineMath math="z" /> を任意の複素数に固定して <InlineMath math="w" /> の関数と見れば、同じ理由ですべての <InlineMath math="w" /> で <InlineMath math="0" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">もう1つの応用は、実軸上で実数値をとる関数の対称性です。</p>

            <ContentBox type="corollary" title="Corollary 1.1-2 (実軸に関する対称性)">
                <p><InlineMath math="D" /> は実軸に関して対称な領域で、実軸と交わるとする。<InlineMath math="f \in \mathcal{O}(D)" /> が <InlineMath math="D \cap \mathbb{R}" /> で実数値をとれば、<InlineMath math="D" /> 全体で次が成り立つ。</p>
                <BlockMath math="f(\overline{z}) = \overline{f(z)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = \overline{f(\overline{z})}" /> は <InlineMath math="D" /> 上で正則である（べき級数の係数を共役にしたものになる）。<InlineMath math="D \cap \mathbb{R}" /> は空でない開区間を含み、そこで <InlineMath math="g = f" /> である。Theorem 1.1-1 より <InlineMath math="g = f" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここまでの結果を振り返ると、正則関数には自由に動かせる部分がほとんどないことがわかります。</p>

            <ContentBox type="remark" title="正則関数の「硬さ」">
                <p>滑らかな実関数は、1点の近くだけを自由に作り替えることができます。正則関数ではそれができません。どこか小さな部分を決めた瞬間に、定義できる範囲のすべてが決まります。この硬さのおかげで、「定義域をできるだけ広げる」という問いに意味が生まれます。次節の解析接続は、この問いを扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一致の定理は、集積点をもつ集合での一致、または1点ですべての微分係数が一致することから成り立つ（Theorem 1.1-1）。</li>
                    <li>領域上の正則関数の環は整域である（Corollary 1.1-1）。</li>
                    <li>多項式で書ける関数関係や微分方程式は、小さな集合から領域全体へ持続する（Theorem 1.1-2）。</li>
                    <li>実軸上で実数値の関数は、共役に関する対称性をもつ（Corollary 1.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
