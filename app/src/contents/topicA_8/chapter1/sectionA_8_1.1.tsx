import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function MonomialOrders() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一変数の多項式の割り算では、次数の高い項から順に消していきました。次数が「項の大きさ」を決めていたからです。多変数の多項式には、<InlineMath math="x^2 y" /> と <InlineMath math="x y^2" /> のように、次数が同じで形の違う項があり、どちらを先に消すかが決まりません。多変数でも同じ手順を実行するには、項に「大きい・小さい」の順序を、あらかじめ決めておく必要があります。</p>

            <p className="leading-relaxed">この節では、そのための単項式順序を定義します。まず単項式を多重指数で表し、単項式順序に求める条件を述べます。次に、辞書式順序、全次数辞書式順序、全次数逆辞書式順序の 3 つの標準的な順序を定義して、条件を満たすことを確かめます。最後に、順序を使って多項式の先頭項を定めます。以下、<InlineMath math="K" /> は体とし、<InlineMath math="K[x_1, \ldots, x_n]" /> は <InlineMath math="K" /> 係数の <InlineMath math="n" /> 変数の多項式環とします。<InlineMath math="\mathbb{N}" /> は 0 以上の整数全体の集合を表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単項式と単項式順序</h2>

            <p className="leading-relaxed">多変数の単項式は、各変数の指数を並べたベクトルで表すと、順序を調べやすくなります。このベクトルを多重指数といいます。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (単項式と多重指数)">
                <p><InlineMath math="\alpha = (\alpha_1, \ldots, \alpha_n) \in \mathbb{N}^n" /> に対し、</p>
                <BlockMath math="x^\alpha = x_1^{\alpha_1} x_2^{\alpha_2} \cdots x_n^{\alpha_n}" />
                <p>を<b>単項式（monomial）</b>といい、<InlineMath math="\alpha" /> をその<b>多重指数（multi-index）</b>という。また、<InlineMath math="|\alpha| = \alpha_1 + \cdots + \alpha_n" /> を、この単項式の<b>全次数（total degree）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (単項式の多重指数と全次数)">
                <p>3 変数 <InlineMath math="x, y, z" /> の単項式 <InlineMath math="x^2 y z^3" /> は、多重指数 <InlineMath math="\alpha = (2, 1, 3)" /> に対応し、全次数は <InlineMath math="|\alpha| = 2 + 1 + 3 = 6" /> である。定数 <InlineMath math="1" /> は <InlineMath math="\alpha = (0, 0, 0)" /> に対応し、全次数は 0 である。</p>
            </ContentBox>

            <p className="leading-relaxed">単項式の積は、多重指数の和に対応します。<InlineMath math="x^\alpha x^\beta = x^{\alpha + \beta}" /> だからです。この性質と両立し、さらに「最小の項から順に調べる」ことを保証する順序が、割り算に使える順序です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (単項式順序)">
                <p>単項式の全体（多重指数の全体 <InlineMath math="\mathbb{N}^n" />）の上の関係 <InlineMath math=">" /> が<b>単項式順序（monomial order）</b>であるとは、次の 3 条件を満たすことをいう。</p>
                <p>(1) <InlineMath math=">" /> は全順序である。</p>
                <p className="mt-2">(2) <InlineMath math="x^\alpha > x^\beta" /> ならば、任意の <InlineMath math="\gamma \in \mathbb{N}^n" /> について <InlineMath math="x^{\alpha + \gamma} > x^{\beta + \gamma}" /> である（積との両立）。</p>
                <p className="mt-2">(3) 単項式の空でない集合は、必ず最小元を持つ（整列性）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (一変数の順序)">
                <p>一変数では、<InlineMath math="x^a > x^b" /> を <InlineMath math="a > b" /> で定めると、<InlineMath math="1 < x < x^2 < \cdots" /> となり、3 条件を満たす。これに対し、<InlineMath math="x^a > x^b" /> を <InlineMath math="a < b" /> で定めた逆向きの順序は、(1)、(2) を満たすが、集合 <InlineMath math="\{x, x^2, x^3, \ldots\}" /> に最小元がないので (3) を満たさず、単項式順序ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三つの標準的な順序</h2>

            <p className="leading-relaxed">単項式順序は無数にありますが、実際の計算で使われる順序は、ほぼ次の 3 つです。どれも、多重指数の差 <InlineMath math="\alpha - \beta \in \mathbb{Z}^n" /> の成分の符号で決まります。最初は辞書で単語を並べるのと同じ、辞書式順序です。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (辞書式順序)">
                <p><InlineMath math="\alpha, \beta \in \mathbb{N}^n" /> に対し、<InlineMath math="\alpha - \beta \in \mathbb{Z}^n" /> の最初の非零成分が正であるとき、<InlineMath math="x^\alpha >_{\mathrm{lex}} x^\beta" /> と定める。この順序を<b>辞書式順序（lexicographic order）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (辞書式順序での並べ方)">
                <p>2 変数 <InlineMath math="x > y" /> で、全次数が 3 以下の 10 個の単項式を、辞書式順序で小さい方から並べると、</p>
                <BlockMath math="\begin{aligned} 1 &< y < y^2 < y^3 < x \\ &< xy < xy^2 < x^2 \\ &< x^2 y < x^3 \end{aligned}" />
                <p>となる。<InlineMath math="x" /> の指数が大きい単項式が、<InlineMath math="y" /> の指数にかかわらず、先に大きくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">辞書式順序では、<InlineMath math="y^3" /> が <InlineMath math="x" /> より小さくなります。次数の高い項が小さくなってしまうので、割り算が次数の増大を招くことがあります。そこで、先に全次数で比べる順序も使います。</p>

            <ContentBox type="definition" title="Definition 1.1-4 (全次数辞書式順序)">
                <p><InlineMath math="|\alpha| > |\beta|" /> であるか、または <InlineMath math="|\alpha| = |\beta|" /> かつ <InlineMath math="x^\alpha >_{\mathrm{lex}} x^\beta" /> であるとき、<InlineMath math="x^\alpha >_{\mathrm{grlex}} x^\beta" /> と定める。この順序を<b>全次数辞書式順序（graded lexicographic order）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (全次数辞書式順序での並べ方)">
                <p>Example 1.1-3 と同じ 10 個の単項式を、全次数辞書式順序で小さい方から並べると、</p>
                <BlockMath math="\begin{aligned} 1 &< y < x < y^2 < xy \\ &< x^2 < y^3 < xy^2 \\ &< x^2 y < x^3 \end{aligned}" />
                <p>となる。全次数ごとにまとまり、各全次数の中で辞書式に並ぶ。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>辞書式順序（左）と全次数辞書式順序（右）での、全次数 3 以下の単項式 <InlineMath math="x^i y^j" /> の大小。数字は、小さい方からの順位（Example 1.1-3、1.1-4 と同じ）。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">3 つ目の全次数逆辞書式順序は、2 変数では全次数辞書式順序と一致しますが、3 変数以上では異なります。全次数が等しい場合に、最後の変数ほど小さいとみなす点が特徴で、グレブナー基底の計算が最も速いことが多い順序です。</p>

            <ContentBox type="definition" title="Definition 1.1-5 (全次数逆辞書式順序)">
                <p><InlineMath math="|\alpha| > |\beta|" /> であるか、または <InlineMath math="|\alpha| = |\beta|" /> かつ <InlineMath math="\alpha - \beta \in \mathbb{Z}^n" /> の<b>最後の</b>非零成分が負であるとき、<InlineMath math="x^\alpha >_{\mathrm{grevlex}} x^\beta" /> と定める。この順序を<b>全次数逆辞書式順序（graded reverse lexicographic order）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (3 変数の全次数 2 の単項式)">
                <p>3 変数 <InlineMath math="x > y > z" /> の全次数 2 の 6 個の単項式を、大きい方から並べる。辞書式順序と全次数辞書式順序では</p>
                <BlockMath math="x^2 > xy > xz > y^2 > yz > z^2" />
                <p>となる。全次数逆辞書式順序では、<InlineMath math="xz" /> と <InlineMath math="y^2" /> の差が <InlineMath math="(1, -2, 1)" /> で、最後の非零成分が正なので <InlineMath math="xz < y^2" /> となり、</p>
                <BlockMath math="x^2 > xy > y^2 > xz > yz > z^2" />
                <p>と並ぶ。</p>
            </ContentBox>

            <p className="leading-relaxed">この 3 つが、確かに単項式順序の 3 条件を満たすことを確かめましょう。全順序性と積との両立は、どの順序も <InlineMath math="\alpha - \beta" /> だけで決まることから従います。整列性は、全次数が自然数の値を取ることと、全次数を固定した単項式が有限個であることから従います。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (三つの順序は単項式順序)">
                <p>辞書式順序、全次数辞書式順序、全次数逆辞書式順序は、いずれも単項式順序である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(全順序性) 辞書式順序では、<InlineMath math="\alpha \ne \beta" /> なら <InlineMath math="\alpha - \beta" /> に非零成分があり、最初の非零成分の符号が正か負かで、ちょうど一方の大小が決まる。推移律は、「最初の非零成分が正であるベクトル」の和がまた同じ性質を持つことから従う。実際、2 つのベクトルの最初の非零成分の位置を <InlineMath math="i, j" /> とすると、和の最初の非零成分は位置 <InlineMath math="\min(i, j)" /> にあり、その値は正の数か、2 つの正の数の和である。全次数逆辞書式順序も、「最後の非零成分が負」について同様である。全次数を先に比べる 2 つの順序は、全次数が等しいときだけ、上の順序で比べる。</p>
                <p className="mt-2">(積との両立) どの順序も、<InlineMath math="\alpha - \beta" /> と <InlineMath math="|\alpha| - |\beta|" /> だけで決まる。<InlineMath math="(\alpha + \gamma) - (\beta + \gamma) = \alpha - \beta" /> なので、<InlineMath math="\gamma" /> を足しても大小は変わらない。</p>
                <p className="mt-2">(整列性) 辞書式順序では、空でない集合 <InlineMath math="S \subset \mathbb{N}^n" /> に対して、第 1 成分の最小値 <InlineMath math="a_1" /> を取り、第 1 成分が <InlineMath math="a_1" /> の元の集合の中で第 2 成分の最小値を取る、という操作を <InlineMath math="n" /> 回繰り返すと、最小元が得られる。全次数を先に比べる 2 つの順序では、<InlineMath math="S" /> の全次数の最小値 <InlineMath math="d" /> を取る。全次数 <InlineMath math="d" /> の多重指数は有限個なので、全次数が <InlineMath math="d" /> の <InlineMath math="S" /> の元は有限個で、全順序をなす有限集合には最小元がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同じ単項式の組でも、順序によって大小が入れ替わることがあります。次の例では、3 つの順序が 2 通りに分かれます。</p>

            <ContentBox type="example" title="Example 1.1-6 (順序によって大小が変わる例)">
                <p>3 変数の単項式 <InlineMath math="x y^2 z^3" />（<InlineMath math="\alpha = (1, 2, 3)" />）と <InlineMath math="x^2 z^4" />（<InlineMath math="\beta = (2, 0, 4)" />）は、全次数がどちらも 6 で、<InlineMath math="\alpha - \beta = (-1, 2, -1)" /> である。</p>
                <p className="mt-2">辞書式順序と全次数辞書式順序では、最初の非零成分が <InlineMath math="-1" /> で負なので、<InlineMath math="x^2 z^4 > x y^2 z^3" /> である。全次数逆辞書式順序では、最後の非零成分が <InlineMath math="-1" /> で負なので、<InlineMath math="x y^2 z^3 > x^2 z^4" /> と、大小が逆になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">先頭項</h2>

            <p className="leading-relaxed">単項式順序を 1 つ決めると、多項式の項の中で最大のものを定められます。これが割り算アルゴリズムで消す対象になる先頭項です。</p>

            <ContentBox type="definition" title="Definition 1.1-6 (多重次数と先頭項)">
                <p>単項式順序 <InlineMath math=">" /> を 1 つ固定する。<InlineMath math="\displaystyle f = \sum_\alpha a_\alpha x^\alpha \in K[x_1, \ldots, x_n]" /> を 0 でない多項式とする。</p>
                <BlockMath math="\mathrm{multideg}(f) = \max\{\alpha : a_\alpha \ne 0\}" />
                <p>を<b>多重次数</b>という。これを用いて、<b>先頭係数</b> <InlineMath math="\mathrm{LC}(f) = a_{\mathrm{multideg}(f)}" />、<b>先頭単項式</b> <InlineMath math="\mathrm{LM}(f) = x^{\mathrm{multideg}(f)}" />、<b>先頭項</b> <InlineMath math="\mathrm{LT}(f) = \mathrm{LC}(f) \cdot \mathrm{LM}(f)" /> を定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-7 (順序による先頭項の違い)">
                <p>3 変数 <InlineMath math="x > y > z" /> の多項式 <InlineMath math="f = 4xy^2 z + 4z^2 - 5x^3 + 7x^2 z^2" /> の項の多重指数は、<InlineMath math="(1, 2, 1)" />、<InlineMath math="(0, 0, 2)" />、<InlineMath math="(3, 0, 0)" />、<InlineMath math="(2, 0, 2)" /> で、全次数は順に 4、2、3、4 である。</p>
                <p className="mt-2">辞書式順序では、第 1 成分が最大の <InlineMath math="-5x^3" /> が先頭項になる。全次数辞書式順序では、全次数 4 の 2 項のうち辞書式順序で大きい <InlineMath math="7x^2 z^2" /> が先頭項になる。全次数逆辞書式順序では、差 <InlineMath math="(1, 2, 1) - (2, 0, 2) = (-1, 2, -1)" /> の最後の非零成分が負なので、<InlineMath math="4xy^2 z" /> が先頭項になる。</p>
            </ContentBox>

            <p className="leading-relaxed">先頭項は、積について扱いやすい性質を持ちます。割り算アルゴリズムは、この性質に支えられています。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (積と和の先頭項)">
                <p>0 でない多項式 <InlineMath math="f, g" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\mathrm{multideg}(fg) = \mathrm{multideg}(f) + \mathrm{multideg}(g)" /> であり、<InlineMath math="\mathrm{LT}(fg) = \mathrm{LT}(f)\,\mathrm{LT}(g)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f + g \ne 0" /> ならば、<InlineMath math="\mathrm{LM}(f + g) \le \max(\mathrm{LM}(f), \mathrm{LM}(g))" /> であり、<InlineMath math="\mathrm{LM}(f) \ne \mathrm{LM}(g)" /> なら等号が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\alpha = \mathrm{multideg}(f)" />、<InlineMath math="\beta = \mathrm{multideg}(g)" /> とする。積を展開すると、<InlineMath math="f" /> の項 <InlineMath math="x^{\alpha'}" /> と <InlineMath math="g" /> の項 <InlineMath math="x^{\beta'}" /> の積の和になる。<InlineMath math="(\alpha', \beta') \ne (\alpha, \beta)" /> なら <InlineMath math="\alpha' \le \alpha" />、<InlineMath math="\beta' \le \beta" /> のどちらかは真の不等号で、積との両立により <InlineMath math="x^{\alpha' + \beta'} < x^{\alpha + \beta}" /> である。したがって、<InlineMath math="x^{\alpha + \beta}" /> の係数は <InlineMath math="\mathrm{LC}(f)\,\mathrm{LC}(g)" /> だけで、体では 0 でないので、これが最大の項である。</p>
                <p className="mt-2">(2) 和の項は、<InlineMath math="f" /> か <InlineMath math="g" /> の項のどれかなので、多重次数は 2 つの先頭単項式の大きい方以下である。先頭単項式が異なるとき、大きい方の先頭項は相手と打ち消し合わないので、等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">グレブナー基底の計算の速さは、どの順序を選ぶかに強く依存します。次の備考で、3 つの順序の使い分けをまとめます。</p>

            <ContentBox type="remark" title="Remark (順序の選び方と計算の効率)">
                <p>辞書式順序は、次章以降で見るように、変数を 1 つずつ消去するのに向いていますが、計算量が大きくなりがちです。全次数逆辞書式順序は、一般に計算が最も速く、まず全次数逆辞書式順序でグレブナー基底を求め、必要なら辞書式順序へ変換する方法もよく使われます。全次数辞書式順序は、その中間的な性質を持ちます。変数の大小の順序（どの変数を <InlineMath math="x_1" /> とするか）も、結果に影響します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で定めた単項式順序と先頭項を使って、次の節では多変数の割り算アルゴリズムを作ります。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単項式は多重指数 <InlineMath math="\alpha \in \mathbb{N}^n" /> で表し、全次数は <InlineMath math="|\alpha|" /> である。</li>
                    <li>単項式順序は、全順序、積との両立、整列性を満たす順序である。</li>
                    <li>辞書式順序、全次数辞書式順序、全次数逆辞書式順序は、いずれも単項式順序で、同じ単項式の組でも大小が異なることがある。</li>
                    <li>先頭項 <InlineMath math="\mathrm{LT}" /> は順序に依存し、積では <InlineMath math="\mathrm{LT}(fg) = \mathrm{LT}(f)\,\mathrm{LT}(g)" /> となる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
