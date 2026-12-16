import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function DefinitionOfBasis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで「線形空間を作る（生成系・スパン）」ことと、「ベクトルの無駄をなくす（線形独立）」ことの2つを学びました。
                これら2つの条件を両方とも満たす、ベクトル空間の「骨組み」とも言える特別なベクトルの組を<strong>基底（きてい、Basis）</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基底の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基底の定義</h2>

            <p className="leading-relaxed">
                スパンを考えると「十分な本数のベクトルがあるか」が、線形独立を考えると「余分なものが混じっていないか」がそれぞれ確認できます。この2つを同時に満たすベクトルの組は、空間を過不足なく表現する最小限の道具立てになります。これを基底と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 （基底 / Basis）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> のいくつかのベクトルからなる集合 <InlineMath math="B = \{\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n\}" /> が以下の2つの条件を両方とも満たすとき、<InlineMath math="B" /> は <InlineMath math="V" /> の<b>基底</b>であるという。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>
                        <b>生成系（スパン）である：</b><br />
                        <InlineMath math="V" /> の任意のベクトルは、<InlineMath math="B" /> の線形結合として表せる（<InlineMath math="V = \mathrm{Span}(B)" />）。
                    </li>
                    <li>
                        <b>線形独立である：</b><br />
                        <InlineMath math="B" /> のベクトルの間に自明でない線形関係が存在しない（無駄なベクトルが含まれていない）。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 （基底の例）">
                <p>多項式空間 <InlineMath math="\mathbb{R}[x]_{\leq 2}" /> では <InlineMath math="\{1,x,x^2\}" /> が基底である。任意の多項式 <InlineMath math="a+bx+cx^2" /> はこの3つの線形結合であり、<InlineMath math="a+bx+cx^2=0" />（多項式として零）となるのは <InlineMath math="a=b=c=0" /> のときに限るので、線形独立でもある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                基底の2つの条件は一見すると別々のものですが、両方が揃うことで初めて得られる重要な性質があります。補足しておきます。
            </p>


            <ContentBox type="remark" title="基底の意味（一意な座標決定）">
                <p>
                    この2つの条件が揃うと何が嬉しいのでしょうか？ それは「<strong>任意のベクトルを一意に表現できる</strong>」ようになることです。<br />
                    条件1により、どんなベクトルも表現は可能です。しかしもし線形独立でなかった（無駄があった）場合、同じベクトルを作るための材料の組み合わせ方が何通りも存在してしまいます。
                    条件2（線形独立性）により、その「組み合わせ方」がたった1通りに確定するのです。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                基底の具体例を、いくつかの空間で見ていきましょう。
            </p>



            <ContentBox type="example" title="Example 2.3-2 （標準基底）">
                <p><InlineMath math="\mathbb{R}^3" /> の標準基底 <InlineMath math="\boldsymbol{e}_1=(1,0,0)" />、<InlineMath math="\boldsymbol{e}_2=(0,1,0)" />、<InlineMath math="\boldsymbol{e}_3=(0,0,1)" /> は、任意の <InlineMath math="(a,b,c)=a\boldsymbol{e}_1+b\boldsymbol{e}_2+c\boldsymbol{e}_3" /> より生成系であり、Example 2.1-2 により線形独立でもあるので基底である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 （多項式空間と行列空間の基底）">
                <p><InlineMath math="\mathbb{R}[x]_{\leq 2}" /> では、任意の <InlineMath math="a+bx+cx^2" /> が <InlineMath math="1,x,x^2" /> の線形結合であるので生成系であり、Example 2.1-3 により線形独立でもあるから <InlineMath math="\{1,x,x^2\}" /> は基底である。<InlineMath math="M_2(\mathbb{R})" /> では、行列単位 <InlineMath math="E_{11},E_{12},E_{21},E_{22}" /> により <InlineMath math="\begin{pmatrix}a&b\\c&d\end{pmatrix}=aE_{11}+bE_{12}+cE_{21}+dE_{22}" /> と表され、成分比較から係数がすべて <InlineMath math="0" /> のときのみ零行列になるので基底である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 （基底でない例）">
                <p><InlineMath math="\{(1,0),(2,0)\}" /> は <InlineMath math="2(1,0)-(2,0)=\boldsymbol{0}" /> より線形従属であり、基底ではない。また <InlineMath math="\{(1,0)\}" /> は線形独立であるが、<InlineMath math="(0,1)" /> を線形結合で表せないので <InlineMath math="\mathbb{R}^2" /> を生成せず、基底ではない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-5 （標準基底以外の基底）">
                <p><InlineMath math="\mathbb{R}^2" /> の <InlineMath math="\{(1,1),(1,-1)\}" /> を考える。<InlineMath math="c_1(1,1)+c_2(1,-1)=(0,0)" /> なら <InlineMath math="c_1+c_2=0" />、<InlineMath math="c_1-c_2=0" /> より <InlineMath math="c_1=c_2=0" /> で線形独立である。また任意の <InlineMath math="(a,b)" /> は <InlineMath math="(a,b)=\frac{a+b}{2}(1,1)+\frac{a-b}{2}(1,-1)" /> と書けるので生成系でもあり、基底である。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基底の例
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基底による表示の一意性</h2>

            <ContentBox type="proposition" title="Proposition 2.3-1 （基底による表示の一意性）">
                <p><InlineMath math="\{\boldsymbol{v}_1,\dots,\boldsymbol{v}_n\}" /> を <InlineMath math="V" /> の基底とする。このとき <InlineMath math="V" /> の任意のベクトル <InlineMath math="\boldsymbol{x}" /> に対し、<InlineMath math="\boldsymbol{x}=c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n" /> となる係数 <InlineMath math="c_1,\dots,c_n" /> はただ1通りに定まる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.3-1 は、基底を使えばどのベクトルも1通りに表せることを保証します。生成系であることと線形独立であることを、それぞれ使って示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>基底は生成系であるから、このような係数は少なくとも1組存在する。2通りの表示 <InlineMath math="\boldsymbol{x}=\sum c_i\boldsymbol{v}_i=\sum d_i\boldsymbol{v}_i" /> があるとすると、差をとって <InlineMath math="\sum(c_i-d_i)\boldsymbol{v}_i=\boldsymbol{0}" /> となる。基底は線形独立であるから <InlineMath math="c_i-d_i=0" />、すなわち <InlineMath math="c_i=d_i" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基底の個数の一意性
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基底の個数の一意性</h2>

            <p>
                先の例で見たように、1つのベクトル空間に対して基底は無数に存在します。しかし、<strong>「基底を構成するベクトルの個数」は、どの基底を選んでも必ず同じになる</strong>という性質があります。
            </p>


            <ContentBox type="lemma" title="Lemma 2.3-1 （生成系より多くのベクトルは線形従属）">
                <p>ベクトル空間 <InlineMath math="V" /> が <InlineMath math="m" /> 個のベクトル <InlineMath math="\boldsymbol{a}_1,\dots,\boldsymbol{a}_m" /> で生成されるならば、<InlineMath math="V" /> の任意の <InlineMath math="n" /> 個のベクトル <InlineMath math="\boldsymbol{b}_1,\dots,\boldsymbol{b}_n" /> は、<InlineMath math="n>m" /> のとき線形従属である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 2.3-1 の証明は、係数を並べた連立一次方程式が自明でない解をもつことに帰着します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="\boldsymbol{b}_j" /> は生成系の線形結合として <InlineMath math="\displaystyle \boldsymbol{b}_j=\sum_{i=1}^mp_{ij}\boldsymbol{a}_i" /> と書ける。<InlineMath math="x_1,\dots,x_n" /> に関する斉次連立一次方程式 <InlineMath math="\displaystyle \sum_{j=1}^np_{ij}x_j=0" />（<InlineMath math="i=1,\dots,m" />）は、方程式の数 <InlineMath math="m" /> が未知数の数 <InlineMath math="n" /> より少ないので、自由変数が存在し、自明でない解 <InlineMath math="(x_1,\dots,x_n)\neq\boldsymbol{0}" /> をもつ（Proposition 2.2-2 の証明と同じ議論）。この解に対して</p>
                <BlockMath math="\sum_{j=1}^nx_j\boldsymbol{b}_j=\sum_{i=1}^m\left(\sum_{j=1}^np_{ij}x_j\right)\boldsymbol{a}_i=\boldsymbol{0}" />
                <p className="mt-2">となるので、<InlineMath math="\boldsymbol{b}_1,\dots,\boldsymbol{b}_n" /> は線形従属である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題を使えば、基底の個数が一定であることを示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 （有限次元ベクトル空間の基底の個数は一定）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> が有限個のベクトルからなる基底をもつとする（このような空間を<strong>有限次元</strong>という）。<br />
                    このとき、<InlineMath math="V" /> の任意の2つの基底の<strong>要素の個数は常に等しい</strong>。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                2つの基底を互いに比較する形で、個数が等しいことを示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> の基底 <InlineMath math="A" />（<InlineMath math="m" /> 個）と基底 <InlineMath math="B" />（<InlineMath math="n" /> 個）をとる。<InlineMath math="A" /> は <InlineMath math="V" /> を生成するから、<InlineMath math="n>m" /> であれば Lemma 2.3-1 により <InlineMath math="B" /> は線形従属となるが、これは <InlineMath math="B" /> が線形独立であることに反する。よって <InlineMath math="n\leq m" /> である。<InlineMath math="A" /> と <InlineMath math="B" /> の役割を入れ替えれば <InlineMath math="m\leq n" /> を得る。したがって <InlineMath math="m=n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                異なる基底をとっても個数が同じになることを、具体例で確認します。
            </p>


            <ContentBox type="example" title="Example 2.3-6 （異なる基底の個数）">
                <p><InlineMath math="\mathbb{R}[x]_{\leq 2}" /> の基底 <InlineMath math="\{1,x,x^2\}" /> と <InlineMath math="\{1,\,1+x,\,1+x+x^2\}" /> はどちらも3個である。後者が基底であることは、<InlineMath math="x=(1+x)-1" />、<InlineMath math="x^2=(1+x+x^2)-(1+x)" /> より <InlineMath math="1,x,x^2" /> が後者の線形結合で表されて生成系となり、3個の元からなる生成系が <InlineMath math="\dim=3" /> の空間の中にあることから基底となる（Proposition 2.4-2）ことで確認できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                この節で扱った「基底の定義と性質」の内容を、次にまとめます。続く §2.4 では「次元と基底の拡張定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>生成系</strong>であり、かつ<strong>線形独立</strong>なベクトルの組を<strong>基底</strong>という（Definition 2.3-1）。</li>
                    <li>基底を用いることで、空間内のすべてのベクトルを「過不足なく一意な組み合わせで」表現できる（Remark）。</li>
                    <li>1つの空間に対して基底の選び方は無数にあるが、<strong>それを構成するベクトルの個数はどんな選び方をしても必ず一致する</strong>（Theorem 2.3-1）。</li>
                    <li>基底による表示は一意であり（Proposition 2.3-1）、どの基底をとっても要素の個数は等しい（Example 2.3-6）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
