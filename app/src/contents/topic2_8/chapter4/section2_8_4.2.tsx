import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function QuotientGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                整数論では、整数を <InlineMath math="n" /> で割った余りで分類し、剰余類どうしの和を <InlineMath math="\overline{a} + \overline{b} = \overline{a + b}" /> と定めて <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> を作りました。本節では、この構成を一般の群に拡張します。正規部分群 <InlineMath math="N" /> の剰余類全体 <InlineMath math="G/N" /> に、代表元の積で演算を定めると群になります。この群を商群といい、§4.1 で導入した正規性がまさにこの構成のための条件であることがわかります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余類の積と商群</h2>

            <p>
                剰余類 <InlineMath math="aN" /> と <InlineMath math="bN" /> の積を <InlineMath math="abN" /> と定めたいのですが、同じ剰余類は異なる代表元で表せるので、結果が代表元の選び方によらないかを確かめる必要があります。正規部分群ならこれが保証されます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (剰余類の積の well-definedness)">
                <p><InlineMath math="N \trianglelefteq G" /> とする。<InlineMath math="a, a', b, b' \in G" /> が <InlineMath math="aN = a'N" />、<InlineMath math="bN = b'N" /> をみたすならば、<InlineMath math="abN = a'b'N" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 3.1-1 より <InlineMath math="a' = an_1" />、<InlineMath math="b' = bn_2" /> となる <InlineMath math="n_1, n_2 \in N" /> がある。すると</p>
                <BlockMath math="a'b' = an_1bn_2 = ab(b^{-1}n_1b)n_2" />
                <p className="mt-2">である。<InlineMath math="N \trianglelefteq G" /> なので、Proposition 4.1-1 (4) を <InlineMath math="g = b^{-1}" /> に使うと <InlineMath math="b^{-1}n_1b \in N" /> であり、<InlineMath math="(b^{-1}n_1b)n_2 \in N" /> である。よって <InlineMath math="a'b' \in abN" /> であり、Corollary 3.1-1 より <InlineMath math="a'b'N = abN" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                正規性の仮定を外すと、この命題は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 4.2-1 (正規でない部分群では積が定まらない)">
                <p><InlineMath math="S_3" /> で <InlineMath math="H = \langle (1\,2) \rangle" /> とする。<InlineMath math="eH = (1\,2)H = H" /> である。それぞれに右から <InlineMath math="b = (1\,3)" /> を掛けると、Example 3.1-2 より</p>
                <BlockMath math="e(1\,3)H = (1\,3)H = \{(1\,3), (1\,2\,3)\}" />
                <p className="mt-2">である。一方 <InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> であり、Example 3.1-2 より</p>
                <BlockMath math="(1\,3\,2)H = (2\,3)H = \{(2\,3), (1\,3\,2)\}" />
                <p className="mt-2">である。同じ剰余類 <InlineMath math="H" /> に <InlineMath math="(1\,3)H" /> を掛けたはずの結果が二通りになるので、<InlineMath math="(aH)(bH) = abH" /> は剰余類の積として定まらない。</p>

            </ContentBox>

            <p>
                well-definedness が保証されれば、群の公理は代表元の計算から従います。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (商群の構成)">
                <p><InlineMath math="N \trianglelefteq G" /> とする。左剰余類全体の集合 <InlineMath math="G/N" /> は、演算</p>
                <BlockMath math="(aN)(bN) = abN" />
                <p className="mt-2">について群をなす。単位元は <InlineMath math="N = eN" />、<InlineMath math="aN" /> の逆元は <InlineMath math="a^{-1}N" /> であり、<InlineMath math="G/N" /> の位数は <InlineMath math="[G : N]" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.2-1 より、この演算は <InlineMath math="G/N" /> 上の二項演算である。</p>
                <p className="mt-2">結合律：<InlineMath math="G" /> の結合律より</p>
                <BlockMath math="\begin{aligned} \bigl((aN)(bN)\bigr)(cN) &= (ab)cN \\ &= a(bc)N = (aN)\bigl((bN)(cN)\bigr) \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">単位元：<InlineMath math="(eN)(aN) = eaN = aN" />、<InlineMath math="(aN)(eN) = aeN = aN" /> である。</p>
                <p className="mt-2">逆元：<InlineMath math="(aN)(a^{-1}N) = aa^{-1}N = eN" />、<InlineMath math="(a^{-1}N)(aN) = eN" /> である。</p>
                <p className="mt-2"><InlineMath math="G/N" /> の元の個数は左剰余類の個数なので、指数 <InlineMath math="[G : N]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この群に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (商群)">
                <p><InlineMath math="N \trianglelefteq G" /> のとき、Theorem 4.2-1 の群 <InlineMath math="G/N" /> を <InlineMath math="G" /> の <InlineMath math="N" /> による<b>商群（quotient group）</b>という。<b>剰余群</b>、<b>因子群（factor group）</b>とも呼ぶ。加法的記法では演算は <InlineMath math="(a + N) + (b + N) = (a + b) + N" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-2 (<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は商群)</span>}>
                <p><InlineMath math="\mathbb{Z}" /> はアーベル群なので、<InlineMath math="n\mathbb{Z} \trianglelefteq \mathbb{Z}" /> である（Proposition 4.1-2）。商群 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の元は剰余類 <InlineMath math="a + n\mathbb{Z} = \overline{a}" /> であり、演算は <InlineMath math="\overline{a} + \overline{b} = \overline{a + b}" /> である。これは通常の剰余類の加法と一致する。たとえば <InlineMath math="n = 5" /> では <InlineMath math="\overline{3} + \overline{4} = \overline{7} = \overline{2}" /> である。</p>

            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>商群。整数を <InlineMath math="5" /> で割った余りで同一視すると、<InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> が得られる。</>}>
                <Fig4_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商群の例</h2>

            <p>
                商群は、もとの群を正規部分群の剰余類単位で「粗く」見た群です。いくつかの例で、その様子を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-3 (<InlineMath math="S_3/\langle (1\,2\,3) \rangle" />)</span>}>
                <p><InlineMath math="N = \langle (1\,2\,3) \rangle" /> は <InlineMath math="S_3" /> の指数 <InlineMath math="2" /> の正規部分群である。<InlineMath math="S_3/N" /> の元は <InlineMath math="N" /> と <InlineMath math="(1\,2)N = \{(1\,2), (2\,3), (1\,3)\}" />（Example 3.4-2）の 2 個である。<InlineMath math="(1\,2)(1\,2) = e" /> より <InlineMath math="\bigl((1\,2)N\bigr)^2 = N" /> であり、演算表は</p>
                <BlockMath math="\begin{array}{c|cc} & N & (1\,2)N \\ \hline N & N & (1\,2)N \\ (1\,2)N & (1\,2)N & N \end{array}" />
                <p className="mt-2">となる。「3-巡回置換か互換か」という区別だけを残した群であり、構造は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> と同じである。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-4 (<InlineMath math="\mathbb{R}/\mathbb{Z}" />)</span>}>
                <p><InlineMath math="\mathbb{Z} \trianglelefteq \mathbb{R}" />（加法）である。各剰余類 <InlineMath math="x + \mathbb{Z}" /> は <InlineMath math="[0, 1)" /> にただ一つの元 <InlineMath math="x - \lfloor x \rfloor" />（<InlineMath math="x" /> の小数部分）を含む。実際、二つの数が同じ剰余類に属するのは差が整数のときであり、<InlineMath math="[0, 1)" /> の 2 数の差の絶対値は <InlineMath math="1" /> 未満だからである。演算は小数部分の和の小数部分をとる操作になり、たとえば</p>
                <BlockMath math="(0.7 + \mathbb{Z}) + (0.6 + \mathbb{Z}) = 1.3 + \mathbb{Z} = 0.3 + \mathbb{Z}" />
                <p className="mt-2">である。<InlineMath math="[0, 1)" /> の端点 <InlineMath math="0" /> と <InlineMath math="1" /> を同一視した円周上の回転の足し算と考えることができる。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-5 (<InlineMath math="(\mathbb{Z}/12\mathbb{Z})/\langle \overline{4} \rangle" />)</span>}>
                <p><InlineMath math="N = \langle \overline{4} \rangle = \{\overline{0}, \overline{4}, \overline{8}\}" /> とする。剰余類は</p>
                <BlockMath math="\begin{aligned} &\overline{0} + N, \quad \overline{1} + N = \{\overline{1}, \overline{5}, \overline{9}\}, \\ \overline{2} + N &= \{\overline{2}, \overline{6}, \overline{10}\}, \\ \overline{3} + N &= \{\overline{3}, \overline{7}, \overline{11}\} \end{aligned}" />
                <p className="mt-2">の 4 個である。<InlineMath math="\overline{1} + N" /> の倍数は <InlineMath math="\overline{1} + N, \overline{2} + N, \overline{3} + N, \overline{0} + N" /> と進むので、商群は <InlineMath math="\overline{1} + N" /> で生成される位数 <InlineMath math="4" /> の巡回群である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商群に遺伝する性質</h2>

            <p>
                もとの群がもつ性質のうち、いくつかは商群に受け継がれます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (商群に遺伝する性質)">
                <p><InlineMath math="N \trianglelefteq G" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> がアーベル群ならば、<InlineMath math="G/N" /> もアーベル群である。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> が巡回群ならば、<InlineMath math="G/N" /> も巡回群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(aN)(bN) = abN = baN = (bN)(aN)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="G = \langle a \rangle" /> とする。<InlineMath math="G/N" /> の元は <InlineMath math="a^kN" />（<InlineMath math="k \in \mathbb{Z}" />）と書け、商群の演算の定義と帰納法により <InlineMath math="a^kN = (aN)^k" /> である。よって <InlineMath math="G/N = \langle aN \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆向きの主張は一般には成り立ちませんが、中心による商群については次の興味深い結果があります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-3 (中心による商群)">
                <p>群 <InlineMath math="G" /> について、<InlineMath math="G/Z(G)" /> が巡回群ならば <InlineMath math="G" /> はアーベル群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z = Z(G)" /> とおく（Proposition 4.1-2 より正規部分群）。<InlineMath math="G/Z = \langle gZ \rangle" /> とする。任意の <InlineMath math="x \in G" /> について <InlineMath math="xZ = (gZ)^m = g^mZ" /> となる整数 <InlineMath math="m" /> があり、<InlineMath math="x = g^m z" />（<InlineMath math="z \in Z" />）と書ける。同様に <InlineMath math="y \in G" /> を <InlineMath math="y = g^n w" />（<InlineMath math="w \in Z" />）と書く。<InlineMath math="z, w" /> はすべての元と可換なので</p>
                <BlockMath math="\begin{aligned} xy &= g^m z g^n w = g^m g^n zw = g^{m+n} zw, \\ yx &= g^n w g^m z = g^{n+m} wz = g^{m+n} zw \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="xy = yx" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題は、非可換群の中心がそれほど大きくなれないことを示しています。
            </p>

            <ContentBox type="example" title="Example 4.2-6 (非可換群の中心による商)">
                <p>(1) <InlineMath math="G" /> が非可換群なら、<InlineMath math="|G/Z(G)|" /> は素数ではない。素数位数の群は巡回群（Theorem 3.3-1）なので、もし素数なら Proposition 4.2-3 より <InlineMath math="G" /> はアーベル群になってしまう。</p>
                <p className="mt-2">(2) <InlineMath math="S_3" /> では <InlineMath math="Z(S_3) = \{e\}" />（Example 2.1-4）なので <InlineMath math="|S_3/Z(S_3)| = 6" /> である。<InlineMath math="S_3/\{e\}" /> の元 <InlineMath math="\{a\}" /> と <InlineMath math="S_3" /> の元 <InlineMath math="a" /> は 1 対 1 に対応し、積も対応するので、<InlineMath math="S_3/\{e\}" /> は巡回群でなく、Proposition 4.2-3 と整合している。</p>

            </ContentBox>

            <p>
                商群の構成は抽象的ですが、その意味は次のように理解できます。
            </p>

            <ContentBox type="remark" title="商群は「N を単位元と見なした」群">
                <p>商群 <InlineMath math="G/N" /> では、<InlineMath math="N" /> の元はすべて単位元 <InlineMath math="N" /> に送られ、<InlineMath math="a" /> と <InlineMath math="an" />（<InlineMath math="n \in N" />）は同じ元として扱われます。つまり商群は、<InlineMath math="N" /> の中の違いを無視して <InlineMath math="G" /> を粗く見た群です。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> が <InlineMath math="n" /> の倍数の違いを無視した整数であるのと同じです。Chapter 5 で学ぶ準同型写像は「何かを無視して群を写す」写像であり、Chapter 6 の準同型定理によって、準同型の像はちょうど商群として記述されます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「商群（因子群）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「単純群」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="N \trianglelefteq G" /> なら、剰余類の積 <InlineMath math="(aN)(bN) = abN" /> は代表元の選び方によらない。正規でない部分群ではこの積は定まらない。</li>
                    <li><InlineMath math="N \trianglelefteq G" /> のとき、<InlineMath math="G/N" /> はこの積で位数 <InlineMath math="[G : N]" /> の群になり、商群（剰余群、因子群）という。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は <InlineMath math="\mathbb{Z}" /> の <InlineMath math="n\mathbb{Z}" /> による商群である。</li>
                    <li>アーベル群・巡回群の商群はそれぞれアーベル群・巡回群である。</li>
                    <li><InlineMath math="G/Z(G)" /> が巡回群なら <InlineMath math="G" /> はアーベル群である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
