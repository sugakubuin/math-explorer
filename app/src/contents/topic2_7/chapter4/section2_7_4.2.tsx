import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function ResidueClassesAndRingStructure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.1 で、合同が同値関係であることを確かめました。本節では、互いに合同な整数を一つの「数」とみなす剰余類を導入します。剰余類どうしには足し算と掛け算が定義でき、整数とよく似た計算規則をもつ新しい数の体系 <InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> が得られます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余類</h2>

            <p>
                <InlineMath math="7" /> を法とする計算では、<InlineMath math="3" /> と <InlineMath math="10" /> と <InlineMath math="-4" /> は区別する必要がありません。そこで、合同な整数をすべて集めた集合を一つの対象として扱います。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (剰余類)">
                <p><InlineMath math="m" /> を正の整数とする。整数 <InlineMath math="a" /> と <InlineMath math="m" /> を法として合同な整数全体の集合</p>
                <BlockMath math="\overline{a} = \{x \in \mathbb{Z} \mid x \equiv a \pmod{m}\} = \{a + km \mid k \in \mathbb{Z}\}" />
                <p className="mt-2">を、<InlineMath math="m" /> を法とする <InlineMath math="a" /> の<b>剰余類（residue class）</b>または<b>合同類</b>という。<InlineMath math="\overline{a}" /> のほか <InlineMath math="[a]" />、<InlineMath math="a + m\mathbb{Z}" /> とも書く。<InlineMath math="\overline{a}" /> の元を、その剰余類の<b>代表</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-1 (<InlineMath math="3" /> を法とする剰余類)</span>}>
                <p><InlineMath math="m = 3" /> のとき</p>
                <BlockMath math="\begin{aligned} \overline{0} &= \{\ldots, -6, -3, 0, 3, 6, \ldots\}, \\ \overline{1} &= \{\ldots, -5, -2, 1, 4, 7, \ldots\}, \\ \overline{2} &= \{\ldots, -4, -1, 2, 5, 8, \ldots\} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="5 \equiv 2 \equiv -1 \pmod{3}" /> なので、<InlineMath math="\overline{5} = \overline{2} = \overline{-1}" /> は同じ集合を表す。</p>

            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="3" /> を法とする剰余類。整数は、<InlineMath math="3" /> で割った余りで3つの組に分かれ、<InlineMath math="5\equiv2\equiv-1" /> は同じ組に属する。</>}>
                <Fig4_2_1 />
            </Figure>

            <p>
                この例のように、剰余類は異なる代表で書けることがあり、異なる剰余類は共通部分をもちません。このことを一般に証明します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (剰余類による分割)">
                <p><InlineMath math="m" /> を正の整数とする。</p>
                <p className="mt-2">(1) <InlineMath math="\overline{a} = \overline{b}" /> であることと <InlineMath math="a \equiv b \pmod{m}" /> は同値である。</p>
                <p className="mt-2">(2) <InlineMath math="a \not\equiv b \pmod{m}" /> ならば <InlineMath math="\overline{a} \cap \overline{b} = \emptyset" /> である。</p>
                <p className="mt-2">(3) 整数全体は、ちょうど <InlineMath math="m" /> 個の互いに異なる剰余類 <InlineMath math="\overline{0}, \overline{1}, \ldots, \overline{m - 1}" /> に分かれる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\overline{a} = \overline{b}" /> なら、<InlineMath math="a \in \overline{a} = \overline{b}" /> なので <InlineMath math="a \equiv b" /> である。逆に <InlineMath math="a \equiv b" /> とする。<InlineMath math="x \in \overline{a}" /> なら <InlineMath math="x \equiv a" /> と <InlineMath math="a \equiv b" /> から推移律（Proposition 4.1-2）より <InlineMath math="x \equiv b" />、すなわち <InlineMath math="x \in \overline{b}" /> である。対称律より <InlineMath math="b \equiv a" /> なので、同様に <InlineMath math="\overline{b} \subset \overline{a}" /> であり、<InlineMath math="\overline{a} = \overline{b}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="x \in \overline{a} \cap \overline{b}" /> があれば、<InlineMath math="x \equiv a" />、<InlineMath math="x \equiv b" /> から対称律と推移律で <InlineMath math="a \equiv b" /> となる。対偶をとれば主張を得る。</p>
                <p className="mt-2">(3) 任意の整数 <InlineMath math="x" /> を <InlineMath math="m" /> で割った余りを <InlineMath math="r" /> とすると、<InlineMath math="0 \leq r \leq m - 1" /> で <InlineMath math="x \equiv r" /> なので <InlineMath math="x \in \overline{r}" /> である。また <InlineMath math="0 \leq r < s \leq m - 1" /> なら <InlineMath math="0 < s - r < m" /> なので <InlineMath math="m \nmid (s - r)" /> であり、(1) より <InlineMath math="\overline{r} \neq \overline{s}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                剰余類を扱うときは、各剰余類から代表を一つずつ選んでおくと便利です。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (完全剰余系)">
                <p><InlineMath math="m" /> を法とする <InlineMath math="m" /> 個の剰余類のそれぞれから代表を一つずつ選んで得られる <InlineMath math="m" /> 個の整数の集合を、<InlineMath math="m" /> を法とする<b>完全剰余系（complete residue system）</b>という。言い換えると、どの二つも <InlineMath math="m" /> を法として合同でない <InlineMath math="m" /> 個の整数の集合である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (完全剰余系の例)">
                <p><InlineMath math="m = 3" /> のとき、次はいずれも完全剰余系である。</p>
                <p className="mt-2">(1) <InlineMath math="\{0, 1, 2\}" />：余りそのものを代表に選んだもので、最もよく使われる。</p>
                <p className="mt-2">(2) <InlineMath math="\{-1, 0, 1\}" />：絶対値が小さくなるように選んだもの。<InlineMath math="-1 \in \overline{2}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\{0, 7, 14\}" />：<InlineMath math="7 \equiv 1" />、<InlineMath math="14 \equiv 2" /> なので、各剰余類から一つずつ選んでいる。</p>
                <p className="mt-2">一方 <InlineMath math="\{0, 3, 5\}" /> は <InlineMath math="0 \equiv 3" /> なので完全剰余系ではない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余環</h2>

            <p>
                剰余類どうしの足し算と掛け算を、代表どうしの計算で定めたいと考えます。そのためには、どの代表を選んでも結果の剰余類が変わらないことを確かめる必要があります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (演算の well-definedness)">
                <p><InlineMath math="m" /> を正の整数とする。<InlineMath math="\overline{a} = \overline{a'}" /> かつ <InlineMath math="\overline{b} = \overline{b'}" /> ならば</p>
                <BlockMath math="\overline{a + b} = \overline{a' + b'}, \quad \overline{ab} = \overline{a'b'}" />
                <p className="mt-2">である。すなわち、剰余類の和と積を代表の和と積の剰余類として定めることは、代表の選び方によらない（well-defined である）。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.2-1 (1) より <InlineMath math="a \equiv a'" />、<InlineMath math="b \equiv b' \pmod{m}" /> である。Theorem 4.1-1 より <InlineMath math="a + b \equiv a' + b'" />、<InlineMath math="ab \equiv a'b'" /> であり、再び Proposition 4.2-1 (1) より <InlineMath math="\overline{a + b} = \overline{a' + b'}" />、<InlineMath math="\overline{ab} = \overline{a'b'}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これで、剰余類の集合に演算を定義する準備が整いました。
            </p>

            <ContentBox type="definition" title="Definition 4.2-3 (剰余環)">
                <p><InlineMath math="m" /> を正の整数とする。<InlineMath math="m" /> を法とする剰余類全体の集合</p>
                <BlockMath math="\mathbb{Z}/m\mathbb{Z} = \{\overline{0}, \overline{1}, \ldots, \overline{m - 1}\}" />
                <p className="mt-2">に、和と積を</p>
                <BlockMath math="\overline{a} + \overline{b} = \overline{a + b}, \quad \overline{a} \cdot \overline{b} = \overline{ab}" />
                <p className="mt-2">で定めたものを、<InlineMath math="m" /> を法とする<b>剰余環（residue ring）</b>という。<InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> のほか <InlineMath math="\mathbb{Z}/(m)" />、<InlineMath math="\mathbb{Z}_m" /> とも書く。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-3 (<InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> の演算表)</span>}>
                <p><InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> で <InlineMath math="\overline{3} + \overline{4} = \overline{7} = \overline{2}" />、<InlineMath math="\overline{3} \cdot \overline{4} = \overline{12} = \overline{2}" /> である。代表 <InlineMath math="0, 1, 2, 3, 4" /> で書いた加法表と乗法表の各行は次のとおりである（第 <InlineMath math="a" /> 行の第 <InlineMath math="b" /> 項が <InlineMath math="a + b" />、<InlineMath math="ab" /> の剰余類の代表）。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>加法：<InlineMath math="0" /> 行 <InlineMath math="0, 1, 2, 3, 4" />、<InlineMath math="1" /> 行 <InlineMath math="1, 2, 3, 4, 0" />、<InlineMath math="2" /> 行 <InlineMath math="2, 3, 4, 0, 1" />、<InlineMath math="3" /> 行 <InlineMath math="3, 4, 0, 1, 2" />、<InlineMath math="4" /> 行 <InlineMath math="4, 0, 1, 2, 3" /></li>
                    <li>乗法：<InlineMath math="0" /> 行 <InlineMath math="0, 0, 0, 0, 0" />、<InlineMath math="1" /> 行 <InlineMath math="0, 1, 2, 3, 4" />、<InlineMath math="2" /> 行 <InlineMath math="0, 2, 4, 1, 3" />、<InlineMath math="3" /> 行 <InlineMath math="0, 3, 1, 4, 2" />、<InlineMath math="4" /> 行 <InlineMath math="0, 4, 3, 2, 1" /></li>
                </ul>
                <p className="mt-2">乗法表で <InlineMath math="0" /> 行以外の各行には <InlineMath math="0, 1, 2, 3, 4" /> がすべて一度ずつ現れている。</p>

            </ContentBox>

            <p>
                剰余環の演算は、整数の演算から受け継いだ規則をみたします。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-3 (剰余環の演算法則)">
                <p><InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> の任意の元 <InlineMath math="\alpha, \beta, \gamma" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) 結合法則：<InlineMath math="(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)" />、<InlineMath math="(\alpha\beta)\gamma = \alpha(\beta\gamma)" /> である。</p>
                <p className="mt-2">(2) 交換法則：<InlineMath math="\alpha + \beta = \beta + \alpha" />、<InlineMath math="\alpha\beta = \beta\alpha" /> である。</p>
                <p className="mt-2">(3) 分配法則：<InlineMath math="\alpha(\beta + \gamma) = \alpha\beta + \alpha\gamma" /> である。</p>
                <p className="mt-2">(4) 単位元：<InlineMath math="\alpha + \overline{0} = \alpha" />、<InlineMath math="\alpha \cdot \overline{1} = \alpha" /> である。</p>
                <p className="mt-2">(5) 加法の逆元：<InlineMath math="\alpha = \overline{a}" /> のとき <InlineMath math="\alpha + \overline{-a} = \overline{0}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha = \overline{a}" />、<InlineMath math="\beta = \overline{b}" />、<InlineMath math="\gamma = \overline{c}" /> とする。Definition 4.2-3 により、どの式も両辺を代表の計算に直せる。例えば分配法則は</p>
                <BlockMath math="\begin{aligned} \overline{a}(\overline{b} + \overline{c}) &= \overline{a}\,\overline{b + c} = \overline{a(b + c)} \\ &= \overline{ab + ac} = \overline{ab} + \overline{ac} = \overline{a}\,\overline{b} + \overline{a}\,\overline{c} \end{aligned}" />
                <p className="mt-2">であり、中央の等号は整数の分配法則による。(1)、(2) も同様に整数の結合法則・交換法則から従う。(4) は <InlineMath math="\overline{a} + \overline{0} = \overline{a + 0} = \overline{a}" />、<InlineMath math="\overline{a} \cdot \overline{1} = \overline{a}" /> であり、(5) は <InlineMath math="\overline{a} + \overline{-a} = \overline{0}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                整数との大きな違いは、<InlineMath math="0" /> でない元どうしの積が <InlineMath math="0" /> になりうることです。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-4 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> の零因子)</span>}>
                <p><InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> で <InlineMath math="\overline{2} \neq \overline{0}" />、<InlineMath math="\overline{3} \neq \overline{0}" /> だが</p>
                <BlockMath math="\overline{2} \cdot \overline{3} = \overline{6} = \overline{0}" />
                <p className="mt-2">である。このように <InlineMath math="0" /> でない元で、別の <InlineMath math="0" /> でない元との積が <InlineMath math="0" /> になるものを<b>零因子（zero divisor）</b>という。また <InlineMath math="\overline{2} \cdot \overline{1} = \overline{2} = \overline{8} = \overline{2} \cdot \overline{4}" /> だが <InlineMath math="\overline{1} \neq \overline{4}" /> なので、<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では <InlineMath math="\overline{2}" /> で約分できない。これは Example 4.1-5 で見た割り算の注意の言い換えである。</p>

            </ContentBox>

            <p>
                Proposition 4.2-3 のような演算法則は、数学の多くの場面に現れます。
            </p>

            <ContentBox type="remark" title="環という代数構造">
                <p>足し算と掛け算をもち、Proposition 4.2-3 の法則 (1)〜(5) をみたす集合を<b>可換環（commutative ring）</b>と呼びます。整数全体 <InlineMath math="\mathbb{Z}" />、有理数全体 <InlineMath math="\mathbb{Q}" />、実数係数の多項式全体などがその例で、剰余環 <InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> は有限個の元からなる最も基本的な例です。剰余環の名前はここに由来します。足し算だけに注目すると <InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> は群と呼ばれる構造をもち、群論で詳しく扱います。環の一般論は環論の主題です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「剰余類と環構造」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「逆元の存在条件」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="m" /> を法として <InlineMath math="a" /> と合同な整数全体を剰余類 <InlineMath math="\overline{a}" /> という。<InlineMath math="\overline{a} = \overline{b}" /> は <InlineMath math="a \equiv b \pmod{m}" /> と同値で、整数全体はちょうど <InlineMath math="m" /> 個の剰余類に分かれる（Proposition 4.2-1）。</li>
                    <li>各剰余類から一つずつ選んだ代表の集合を完全剰余系という。</li>
                    <li>剰余類の和と積は代表の選び方によらず（Proposition 4.2-2）、剰余環 <InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> は整数と同様の演算法則をみたす（Proposition 4.2-3）。</li>
                    <li><InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> では <InlineMath math="0" /> でない元の積が <InlineMath math="0" /> になること（零因子）がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
