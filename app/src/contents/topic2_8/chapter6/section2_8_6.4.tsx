import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function CorrespondenceTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.3 では、<InlineMath math="N" /> を含む正規部分群 <InlineMath math="H" /> が商群 <InlineMath math="G/N" /> の正規部分群 <InlineMath math="H/N" /> を与えることを見ました。本節では、この対応が部分群全体について 1 対 1 であることを示します。対応定理と呼ばれるこの結果により、商群の部分群を調べることは、もとの群の大きな部分群を調べることと同じになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対応定理</h2>

            <p>
                商群 <InlineMath math="G/N" /> の部分群と、<InlineMath math="N" /> を含む <InlineMath math="G" /> の部分群の間には、自然な 1 対 1 対応があります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (対応定理)">
                <p><InlineMath math="N \trianglelefteq G" /> とし、<InlineMath math="\pi : G \to G/N" /> を自然な射影とする。<InlineMath math="N" /> を含む <InlineMath math="G" /> の部分群 <InlineMath math="H" /> に <InlineMath math="G/N" /> の部分群 <InlineMath math="H/N = \pi(H)" /> を対応させると、次が成り立つ。</p>
                <p className="mt-2">(1) この対応は、<InlineMath math="N" /> を含む <InlineMath math="G" /> の部分群全体から <InlineMath math="G/N" /> の部分群全体への全単射であり、逆対応は <InlineMath math="\bar{H} \mapsto \pi^{-1}(\bar{H})" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="H_1 \subset H_2 \iff H_1/N \subset H_2/N" /></p>
                <p className="mt-2">(3) <InlineMath math="H \trianglelefteq G \iff H/N \trianglelefteq G/N" /></p>
                <p className="mt-2">(4) <InlineMath math="[G : H] = [G/N : H/N]" /></p>
                <p className="mt-2">この定理を<b>対応定理（correspondence theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 5.1-3 より、<InlineMath math="\pi(H)" /> は <InlineMath math="G/N" /> の部分群であり、<InlineMath math="\pi^{-1}(\bar{H})" /> は <InlineMath math="G" /> の部分群である。また <InlineMath math="N = \pi^{-1}(\{N\}) \subset \pi^{-1}(\bar{H})" /> である。<InlineMath math="\pi" /> は全射なので <InlineMath math="\pi(\pi^{-1}(\bar{H})) = \bar{H}" /> である。一方、<InlineMath math="N \subset H" /> のとき、<InlineMath math="g \in \pi^{-1}(\pi(H))" /> は <InlineMath math="gN = hN" /> となる <InlineMath math="h \in H" /> が存在することと同値なので</p>
                <BlockMath math="\pi^{-1}(\pi(H)) = HN = H" />
                <p className="mt-2">である（<InlineMath math="HN \subset H" /> は <InlineMath math="N \subset H" /> による）。よって二つの対応は互いに逆である。</p>
                <p className="mt-2">(2) <InlineMath math="H_1 \subset H_2" /> なら <InlineMath math="\pi(H_1) \subset \pi(H_2)" /> である。逆に <InlineMath math="\pi(H_1) \subset \pi(H_2)" /> なら、<InlineMath math="\pi^{-1}" /> をとって (1) より <InlineMath math="H_1 \subset H_2" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="H \trianglelefteq G" /> なら、<InlineMath math="\pi" /> は全射なので Proposition 5.2-2 (2) より <InlineMath math="\pi(H) \trianglelefteq G/N" /> である。逆に <InlineMath math="H/N \trianglelefteq G/N" /> なら、Proposition 5.2-2 (1) より <InlineMath math="H = \pi^{-1}(H/N) \trianglelefteq G" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="g, g' \in G" /> について、<InlineMath math="H = \pi^{-1}(H/N)" /> を使うと</p>
                <BlockMath math="\begin{aligned} gH = g'H &\iff g^{-1}g' \in H \\ &\iff \pi(g)^{-1}\pi(g') \in H/N \\ &\iff \pi(g)(H/N) = \pi(g')(H/N) \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="gH \mapsto \pi(g)(H/N)" /> は well-defined な単射であり、<InlineMath math="\pi" /> が全射なので全射でもある。したがって剰余類の個数は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>対応定理。<InlineMath math="N" /> を含む <InlineMath math="G" /> の部分群 <InlineMath math="H" /> と、<InlineMath math="G/N" /> の部分群 <InlineMath math="H/N" /> が対応する。</>}>
                <Fig6_4_1 />
            </Figure>

            <p>
                具体例で、対応の様子を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-1 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群)</span>}>
                <p><InlineMath math="N = 12\mathbb{Z}" /> とする。<InlineMath math="12\mathbb{Z}" /> を含む <InlineMath math="\mathbb{Z}" /> の部分群は、Corollary 2.2-1 より <InlineMath math="d\mathbb{Z}" />（<InlineMath math="d \mid 12" />、<InlineMath math="d > 0" />）であり、<InlineMath math="d = 1, 2, 3, 4, 6, 12" /> の 6 個である。対応定理より、<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群は <InlineMath math="d\mathbb{Z}/12\mathbb{Z} = \langle \overline{d} \rangle" /> の 6 個であり、Example 2.3-7 と一致する。また包含関係 <InlineMath math="d\mathbb{Z} \subset d'\mathbb{Z} \Leftrightarrow d' \mid d" /> がそのまま <InlineMath math="\langle \overline{d} \rangle \subset \langle \overline{d'} \rangle" /> に移り、指数 <InlineMath math="[\mathbb{Z} : d\mathbb{Z}] = d = [\mathbb{Z}/12\mathbb{Z} : \langle \overline{d} \rangle]" /> も一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対応定理の応用</h2>

            <p>
                対応定理を使うと、商群が小さいときに、もとの群の部分群を素早く数えられます。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-2 (<InlineMath math="\langle (1\,2\,3) \rangle" /> を含む <InlineMath math="S_3" /> の部分群)</span>}>
                <p><InlineMath math="N = \langle (1\,2\,3) \rangle \trianglelefteq S_3" /> とする。<InlineMath math="S_3/N" /> は位数 <InlineMath math="2" /> の群なので、その部分群は自明な二つだけである。対応定理より、<InlineMath math="N" /> を含む <InlineMath math="S_3" /> の部分群も <InlineMath math="N" /> と <InlineMath math="S_3" /> の二つだけである。これは Example 2.4-5 で求めた部分群の一覧と整合する。</p>

            </ContentBox>

            <p>
                対応定理の (3) を使うと、商群が単純群になる条件を、もとの群の正規部分群の言葉で表せます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (商群が単純群になる条件)">
                <p><InlineMath math="N \trianglelefteq G" />、<InlineMath math="N \neq G" /> とする。<InlineMath math="G/N" /> が単純群であるための必要十分条件は、<InlineMath math="N \subsetneq M \subsetneq G" /> をみたす <InlineMath math="G" /> の正規部分群 <InlineMath math="M" /> が存在しないことである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N \neq G" /> なので <InlineMath math="G/N" /> は単位元だけの群ではない。対応定理（Theorem 6.4-1）の (1) と (3) より、<InlineMath math="G/N" /> の正規部分群は、<InlineMath math="N" /> を含む <InlineMath math="G" /> の正規部分群 <InlineMath math="M" /> による <InlineMath math="M/N" /> とちょうど 1 対 1 に対応し、<InlineMath math="\{N\}" /> には <InlineMath math="M = N" />、<InlineMath math="G/N" /> には <InlineMath math="M = G" /> が対応する。よって、<InlineMath math="G/N" /> の正規部分群が自明なものだけであることは、<InlineMath math="N" /> と <InlineMath math="G" /> の間に真に挟まる正規部分群がないことと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\mathbb{Z}" /> で確かめると、素数との関係が見えてきます。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-3 (<InlineMath math="\mathbb{Z}" /> での確認)</span>}>
                <p><InlineMath math="n \geq 2" /> とする。<InlineMath math="n\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}" /> の間にある部分群は、<InlineMath math="n\mathbb{Z} \subset d\mathbb{Z}" />、すなわち <InlineMath math="d \mid n" /> となる <InlineMath math="d\mathbb{Z}" /> であり、<InlineMath math="\mathbb{Z}" /> はアーベル群なのでどれも正規である。真に間に挟まるもの（<InlineMath math="1 < d < n" />）が存在しないことは、<InlineMath math="n" /> が素数であることと同値である。一方 Example 4.3-2 より <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> が単純群であることも <InlineMath math="n" /> が素数であることと同値であり、Proposition 6.4-1 と整合する。</p>

            </ContentBox>

            <p>
                この命題は、群をより小さな単純群に分解していく理論の出発点です。
            </p>

            <ContentBox type="remark" title="組成列への展望">
                <p>群 <InlineMath math="G" /> に対して、<InlineMath math="G" /> の真の正規部分群のうち極大なもの <InlineMath math="G_1" /> をとると、Proposition 6.4-1 より <InlineMath math="G/G_1" /> は単純群です。次に <InlineMath math="G_1" /> の極大な真の正規部分群 <InlineMath math="G_2" /> をとり、これをくり返してできる列 <InlineMath math="G = G_0 \supset G_1 \supset \cdots \supset \{e\}" /> を組成列といいます。有限群はいつも組成列をもち、現れる単純群 <InlineMath math="G_i/G_{i+1}" /> の組（組成因子）は列のとり方によらずに決まります。これがジョルダン＝ヘルダーの定理であり、整数の素因数分解の一意性の群論版にあたります。詳しくはより進んだ群論で扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「対応定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第7章では「群の具体例」を学びます。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対応定理：<InlineMath math="N \trianglelefteq G" /> のとき、<InlineMath math="N" /> を含む <InlineMath math="G" /> の部分群 <InlineMath math="H" /> と <InlineMath math="G/N" /> の部分群 <InlineMath math="H/N" /> は 1 対 1 に対応し、包含関係・正規性・指数が保たれる。</li>
                    <li>商群が小さいときは、対応定理によりもとの群の大きな部分群が数えられる。</li>
                    <li><InlineMath math="G/N" /> が単純群であることは、<InlineMath math="N" /> と <InlineMath math="G" /> の間に真に挟まる正規部分群がないことと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
