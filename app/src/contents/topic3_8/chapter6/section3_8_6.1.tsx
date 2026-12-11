import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function CompositionSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 4 章では、群を正規部分群と商群に分けて理解する考え方（拡大）を見ました。商群や正規部分群をさらに分けていくと、群は部分群の列で表され、最終的にはそれ以上分けられない単純群が残ります。この節では、そのような列である正規列と組成列を定義し、有限群が必ず組成列をもつことを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規列</h2>

            <p className="leading-relaxed">
                各段階で 1 つ前の部分群の正規部分群をとっていく部分群の列を考えます。商群がとれるのは各段階だけなので、群全体の正規部分群である必要はありません。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (正規列)">
                <p>群 <InlineMath math="G" /> の部分群の列</p>
                <BlockMath math="G = G_0 \supset G_1 \supset \cdots \supset G_r = \{e\}" />
                <p>で、各 <InlineMath math="G_{i+1}" /> が <InlineMath math="G_i" /> の正規部分群であるものを正規列（subnormal series）という。商群 <InlineMath math="G_i/G_{i+1}" />（<InlineMath math="0 \leq i < r" />）をその因子（factor）、<InlineMath math="r" /> を長さという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (正規列の因子)">
                <p>(1) <InlineMath math="\mathbb{Z}/12\mathbb{Z} \supset \langle 2 \rangle \supset \langle 4 \rangle \supset \{0\}" /> は、アーベル群の部分群の列なので正規列である。位数は 12、6、3、1 なので、因子は順に <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> である（素数位数の群は巡回群）。</p>
                <p>(2) <InlineMath math="V = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}" /> とする。列</p>
                <BlockMath math="S_4 \supset A_4 \supset V \supset \langle (1\,2)(3\,4) \rangle \supset \{e\}" />
                <p>で、<InlineMath math="A_4" /> は指数 2 なので <InlineMath math="S_4" /> で正規、<InlineMath math="V" /> は型 <InlineMath math="(2, 2)" /> の置換と <InlineMath math="e" /> からなるので共役で閉じて <InlineMath math="A_4" /> で正規、<InlineMath math="V" /> はアーベル群なので位数 2 の部分群は <InlineMath math="V" /> で正規である。位数は 24、12、4、2、1 なので、因子は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/3\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>正規列と因子。<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の列の因子は <InlineMath math="2,2,3" /> 次の巡回群、<InlineMath math="S_4" /> の列の因子は <InlineMath math="2,3,2,2" /> 次の巡回群である。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">
                (2) の列は、正規列で各部分群が群全体で正規とは限らないことを示す例にもなっています。
            </p>

            <ContentBox type="remark" title="正規性は推移的でない">
                <p><InlineMath math="K = \langle (1\,2)(3\,4) \rangle" /> は <InlineMath math="V" /> の正規部分群で、<InlineMath math="V" /> は <InlineMath math="S_4" /> の正規部分群ですが、<InlineMath math="K" /> は <InlineMath math="S_4" /> の正規部分群ではありません。実際、<InlineMath math="(1\,3)" /> で共役をとると、2-8 群論I の Proposition 7.1-4 より <InlineMath math="(1\,3)(1\,2)(3\,4)(1\,3)^{-1} = (3\,2)(1\,4) = (1\,4)(2\,3) \notin K" /> です。「正規部分群の正規部分群」は正規とは限らないので、正規列では各段階の正規性だけを要求します。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">組成列</h2>

            <p className="leading-relaxed">
                正規列の因子が単純群でなければ、その因子の正規部分群を使って列の間に部分群を挿入し、列を細かくできます。これ以上細かくできない正規列を考えます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 (組成列と組成因子)">
                <p>因子 <InlineMath math="G_i/G_{i+1}" /> がすべて単純群である正規列を組成列（composition series）といい、その因子を組成因子（composition factor）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.1-2 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の組成列)</span>}>
                <p><InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群は各約数 <InlineMath math="d" /> について位数 <InlineMath math="d" /> のものがただ 1 つあり、それを <InlineMath math="C_d" /> と書く。因子が素数位数（したがって単純）になる列は次の 3 つである。</p>
                <BlockMath math="\begin{aligned} &C_{12} \supset C_6 \supset C_3 \supset C_1 : \ 2, 2, 3, \\ &C_{12} \supset C_6 \supset C_2 \supset C_1 : \ 2, 3, 2, \\ &C_{12} \supset C_4 \supset C_2 \supset C_1 : \ 3, 2, 2 \end{aligned}" />
                <p>（右の数は因子の位数）。並び方は異なるが、どの組成列でも組成因子は全体として <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> が 2 個と <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> が 1 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                因子が単純であるという条件は、部分群の極大性で言い換えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (単純な商群と極大正規部分群)">
                <p>群 <InlineMath math="G" /> の正規部分群 <InlineMath math="N \neq G" /> について、<InlineMath math="G/N" /> が単純群であることと、<InlineMath math="N \subsetneq M \subsetneq G" /> を満たす <InlineMath math="G" /> の正規部分群 <InlineMath math="M" /> が存在しないことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対応定理（2-8 群論I の Theorem 6.4-1）より、<InlineMath math="M \mapsto M/N" /> は、<InlineMath math="N" /> を含む <InlineMath math="G" /> の正規部分群と <InlineMath math="G/N" /> の正規部分群との一対一対応を与え、<InlineMath math="N" /> は自明な部分群に、<InlineMath math="G" /> は <InlineMath math="G/N" /> 全体に対応する。よって、<InlineMath math="G/N" /> が自明でも全体でもない正規部分群をもつことと、<InlineMath math="N \subsetneq M \subsetneq G" /> となる正規部分群 <InlineMath math="M" /> が存在することは同値である。<InlineMath math="N \neq G" /> より <InlineMath math="G/N" /> は自明でないので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題を使うと、有限群では組成列が必ず存在することがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (有限群の組成列の存在)">
                <p>有限群は組成列をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G|" /> についての帰納法で示す。<InlineMath math="|G| = 1" /> なら長さ 0 の列 <InlineMath math="G = \{e\}" /> が組成列である。<InlineMath math="|G| > 1" /> とする。<InlineMath math="G" /> の正規部分群で <InlineMath math="G" /> と異なるもの（<InlineMath math="\{e\}" /> がある）のうち、位数が最大のものを <InlineMath math="N" /> とする。<InlineMath math="N \subsetneq M \subsetneq G" /> となる正規部分群 <InlineMath math="M" /> は位数の最大性に反するので存在せず、Proposition 6.1-1 より <InlineMath math="G/N" /> は単純群である。<InlineMath math="|N| < |G|" /> なので、帰納法の仮定より <InlineMath math="N" /> は組成列 <InlineMath math="N = N_0 \supset \cdots \supset N_s = \{e\}" /> をもつ。これに <InlineMath math="G" /> を付け加えた <InlineMath math="G \supset N_0 \supset \cdots \supset N_s" /> は <InlineMath math="G" /> の組成列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                無限群では、組成列が存在しないことがあります。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-3 (<InlineMath math="\mathbb{Z}" /> は組成列をもたない)</span>}>
                <p><InlineMath math="\mathbb{Z} = G_0 \supset G_1 \supset \cdots \supset G_r = \{0\}" /> が組成列であるとする。<InlineMath math="\mathbb{Z} \neq \{0\}" /> なので <InlineMath math="r \geq 1" /> であり、<InlineMath math="G_{r-1}" /> は <InlineMath math="\{0\}" /> でない部分群なので、ある <InlineMath math="n \geq 1" /> について <InlineMath math="G_{r-1} = n\mathbb{Z}" /> である。最後の因子 <InlineMath math="n\mathbb{Z}/\{0\} \cong n\mathbb{Z}" /> は単純でなければならないが、<InlineMath math="2n\mathbb{Z}" /> は <InlineMath math="n\mathbb{Z}" /> の <InlineMath math="\{0\}" /> でも全体でもない正規部分群なので、矛盾する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.1-2 で、組成列の選び方によらず組成因子が全体として一致したことは偶然ではありません。次節では、これが有限群で一般に成り立つことを示します。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規列は、各部分群が 1 つ前の部分群の正規部分群になっている列であり、因子 <InlineMath math="G_i/G_{i+1}" /> をもつ。正規性は推移的でない。</li>
                    <li>因子がすべて単純群である正規列を組成列という。<InlineMath math="G/N" /> が単純であることは、<InlineMath math="N" /> が極大な真正規部分群であることと同値である。</li>
                    <li>有限群は組成列をもつが、<InlineMath math="\mathbb{Z}" /> のように組成列をもたない無限群もある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
