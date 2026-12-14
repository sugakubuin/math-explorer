import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RegularSingularitiesAndRiemannP() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">超幾何微分方程式の特異点は、<InlineMath math="0" />、<InlineMath math="1" />、<InlineMath math="\infty" /> の3つです。リーマンは、確定特異点が3つの2階方程式は、特異点の位置と特性指数だけで決まることを示しました。これにより、超幾何関数の多くの公式が見通しよく理解できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">特異点では、解がべき関数のようにふるまったり、対数を含んだりします。そのふるまいを表すのが特性指数です。指数は、各特異点の近くだけを調べれば、簡単な2次方程式から求まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">確定特異点</h2>
            <p className="leading-relaxed">2階線形方程式 <InlineMath math="y'' + p(z)y' + q(z)y = 0" /> を、リーマン球面上で考えます。解法（フロベニウスの方法）は微分方程式の理論でよく知られています。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (確定特異点とフックス型方程式)">
                <p><InlineMath math="p" /> または <InlineMath math="q" /> が <InlineMath math="z_0" /> で正則でなく、<InlineMath math="(z-z_0)p" /> と <InlineMath math="(z-z_0)^2q" /> が <InlineMath math="z_0" /> で正則なとき、<InlineMath math="z_0" /> を<b>確定特異点</b>という。<InlineMath math="p_0" />、<InlineMath math="q_0" /> をこの2つの関数の <InlineMath math="z_0" /> での値とする。次の方程式を<b>決定方程式</b>といい、その根を<b>特性指数</b>（指数）という。</p>
                <BlockMath math="\rho(\rho-1) + p_0\,\rho + q_0 = 0" />
                <p><InlineMath math="\infty" /> については <InlineMath math="t = 1/z" /> に変換した方程式で定める。リーマン球面上の特異点がすべて確定特異点である方程式を<b>フックス型</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (超幾何方程式の指数)">
                <p>超幾何微分方程式は、<InlineMath math="0" />、<InlineMath math="1" />、<InlineMath math="\infty" /> を確定特異点にもつフックス型である。指数は、<InlineMath math="0" /> で <InlineMath math="0" /> と <InlineMath math="1-c" />、<InlineMath math="1" /> で <InlineMath math="0" /> と <InlineMath math="c-a-b" />、<InlineMath math="\infty" /> で <InlineMath math="a" /> と <InlineMath math="b" /> である。<InlineMath math="\infty" /> の指数 <InlineMath math="\rho" /> は、解が <InlineMath math="z^{-\rho}" /> のようにふるまうことを表す。</p>
            </ContentBox>
            <p className="leading-relaxed">無限遠点が特異点でないための条件を確認しておきます。<InlineMath math="t = 1/z" /> と変換すると、1階の項の係数は <InlineMath math="2/t - p(1/t)/t^2" />、0階の項の係数は <InlineMath math="q(1/t)/t^4" /> になります。したがって <InlineMath math="\infty" /> が正則点であるのは、<InlineMath math="p = 2/z + O(z^{-2})" /> かつ <InlineMath math="q = O(z^{-4})" /> のときです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">特異点が3つの場合が特別なのは、指数のデータだけで方程式が完全に決まる点です。特異点が4つ以上になると、指数だけでは決まらない余分なパラメータが現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマンの方程式</h2>

            <ContentBox type="theorem" title="Theorem 3.3-1 (リーマンの方程式の一意性)">
                <p>有限の3点 <InlineMath math="a, b, c" /> だけを確定特異点とし、指数がそれぞれ <InlineMath math="(\alpha,\alpha')" />、<InlineMath math="(\beta,\beta')" />、<InlineMath math="(\gamma,\gamma')" /> であるフックス型方程式を考える。このとき指数の和は次を満たす（<b>フックスの関係式</b>）。</p>
                <BlockMath math="\alpha+\alpha'+\beta+\beta'+\gamma+\gamma' = 1" />
                <p>さらに <InlineMath math="p" />、<InlineMath math="q" /> は、特異点と指数から一意に定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> の極は高々1位で、<InlineMath math="p \to 0" />（<InlineMath math="z \to \infty" />）なので、<InlineMath math="\displaystyle p = \sum A_s/(z-s)" />（<InlineMath math="s" /> は <InlineMath math="a,b,c" />）である。<InlineMath math="a" /> での決定方程式の根の和から <InlineMath math="A_a = 1-\alpha-\alpha'" /> を得る。他も同様である。<InlineMath math="p = 2/z + O(z^{-2})" /> より <InlineMath math="\displaystyle \sum A_s = 2" /> となり、これが関係式である。次に <InlineMath math="R = (z-a)(z-b)(z-c)\,q" /> は高々1位の極をもち、<InlineMath math="q = O(z^{-4})" /> より <InlineMath math="R \to 0" /> である。よって <InlineMath math="\displaystyle R = \sum B_s/(z-s)" /> で、決定方程式の根の積から次が定まる。</p>
                <BlockMath math="B_a = \alpha\alpha'(a-b)(a-c)" />
                <p><InlineMath math="B_b" />、<InlineMath math="B_c" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">そこで、方程式の解の全体を、そのデータを並べた記号で表します。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (リーマンの P 関数)">
                <p>特異点 <InlineMath math="a,b,c" />（<InlineMath math="\infty" /> でもよい）と、フックスの関係式を満たす指数をもつ方程式の解の全体を、次の記号で表し、<b>リーマンの <InlineMath math="P" /> 関数</b>（<InlineMath math="P" /> 記号）という。</p>
                <BlockMath math="P\begin{Bmatrix} a & b & c \\ \alpha & \beta & \gamma & ;\,z \\ \alpha' & \beta' & \gamma' \end{Bmatrix}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (超幾何方程式)">
                <p>超幾何微分方程式の解の全体は、次の <InlineMath math="P" /> 関数である。指数の和は <InlineMath math="1" /> になっている。</p>
                <BlockMath math="P\begin{Bmatrix} 0 & 1 & \infty \\ 0 & 0 & a & ;\,z \\ 1-c & c-a-b & b \end{Bmatrix}" />
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="P" /> 関数は、2種類の変換でわかりやすく変化します。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (P 関数の変換)">
                <p>(1) 一次分数変換 <InlineMath math="w = M(z)" /> により、特異点は <InlineMath math="M(a), M(b), M(c)" /> に移り、指数は変わらない。</p>
                <p>(2) 解に <InlineMath math="\bigl((z-a)/(z-b)\bigr)^{\delta}" /> を掛けると、特異点は変わらず、<InlineMath math="a" /> の指数は <InlineMath math="\delta" /> 増え、<InlineMath math="b" /> の指数は <InlineMath math="\delta" /> 減る。<InlineMath math="c" /> の指数は変わらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 一次分数変換はリーマン球面の双正則写像で、<InlineMath math="a" /> の近くで <InlineMath math="w - M(a)" /> は <InlineMath math="z - a" /> と零でない正則関数の積である。よって解の形 <InlineMath math="(z-a)^{\alpha}" /> と正則関数の積は、同じ指数の形に移る。(2) 掛ける関数は、<InlineMath math="a" /> の近くで <InlineMath math="(z-a)^{\delta}" />、<InlineMath math="b" /> の近くで <InlineMath math="(z-b)^{-\delta}" /> と零でない正則関数の積であり、他の点では正則で零にならない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">記号による表し方の利点は、変換の規則を表の操作として実行できることです。特異点の位置の移動と指数の平行移動を順に行えば、目的の標準形にたどり着きます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">超幾何方程式への帰着</h2>
            <p className="leading-relaxed">2つの変換を組み合わせると、特異点が3つの場合はすべて超幾何方程式に帰着します。</p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (超幾何関数による表示)">
                <p><InlineMath math="w = \dfrac{(z-a)(c-b)}{(z-b)(c-a)}" />、<InlineMath math="A = \alpha+\beta+\gamma" />、<InlineMath math="B = \alpha+\beta'+\gamma" />、<InlineMath math="C = 1+\alpha-\alpha'" /> とおく。<InlineMath math="C" /> が非正整数でないとき、<InlineMath math="P" /> 関数は次の解を含む。</p>
                <BlockMath math="\left(\frac{z-a}{z-b}\right)^{\alpha} \left(\frac{z-c}{z-b}\right)^{\gamma} F(A,B;C;w)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>解を <InlineMath math="u = \bigl((z-a)/(z-b)\bigr)^{\alpha}\bigl((z-c)/(z-b)\bigr)^{\gamma}v" /> と書く。Theorem 3.3-2 (2) より、<InlineMath math="v" /> の指数は <InlineMath math="a" /> で <InlineMath math="0, \alpha'-\alpha" />、<InlineMath math="c" /> で <InlineMath math="0, \gamma'-\gamma" />、<InlineMath math="b" /> で <InlineMath math="A, B" /> である。変換 <InlineMath math="w" /> は <InlineMath math="a, c, b" /> を <InlineMath math="0, 1, \infty" /> に移す。フックスの関係式から <InlineMath math="C-A-B = \gamma'-\gamma" /> なので、指数は Example 3.3-2 の形に一致する。一意性（Theorem 3.3-1）より、<InlineMath math="v" /> はパラメータ <InlineMath math="(A,B,C)" /> の超幾何方程式を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理を、よく現れる方程式に適用します。</p>

            <ContentBox type="example" title="Example 3.3-3 (ルジャンドル関数)">
                <p><b>ルジャンドルの方程式</b> <InlineMath math="(1-x^2)y'' - 2xy' + \nu(\nu+1)y = 0" /> の特異点は <InlineMath math="\pm1" /> と <InlineMath math="\infty" /> である。<InlineMath math="w = (1-x)/2" /> とおくと、パラメータ <InlineMath math="(-\nu, \nu+1, 1)" /> の超幾何方程式になる。<InlineMath math="x = 1" /> で正則な解は次の関数で、<InlineMath math="P_\nu(x)" /> と書く。</p>
                <BlockMath math="P_\nu(x) = F\left(-\nu,\nu+1;1;\frac{1-x}{2}\right)" />
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="モノドロミーと剛性">
                <p>特異点のまわりを一周すると、解の基底は一次変換を受けます。この変換の全体がモノドロミー群です。特異点が3つの2階方程式では、各点の局所的なデータから群全体が定まります。この性質を剛性といい、特異点が4つ以上になると失われます。余分に現れるパラメータは、パンルヴェ方程式（6.2節）につながります。</p>
            </ContentBox>
            <p className="leading-relaxed">超幾何方程式は、特異点が3つの場合の代表です。次節では、この事実を使って、超幾何関数のさまざまな変換公式を導きます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確定特異点では、決定方程式の根が解のふるまいを定める（Definition 3.3-1）。</li>
                    <li>特異点が3つのフックス型方程式は、指数で一意に定まる（Theorem 3.3-1）。</li>
                    <li><InlineMath math="P" /> 関数は変換により超幾何関数に帰着する（Theorem 3.3-2、Theorem 3.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
