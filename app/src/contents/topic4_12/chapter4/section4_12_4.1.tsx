import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Localization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数から有理数を作るとき、<InlineMath math="0" /> でないすべての整数を分母に許しました。分母に許す元を選べるようにすると、もっと細かい操作ができます。たとえば奇数だけを分母に許すと、素数 <InlineMath math="2" /> に関する情報だけが残ります。</p>

            <p className="leading-relaxed">このように、指定した元だけを分母に許す環を作る操作が局所化です。環の場合の構成は環論の基礎で扱いました。ここではそれを確認し、加群へ広げます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分数環</h2>

            <p className="leading-relaxed">積閉集合 <InlineMath math="S" />（<InlineMath math="1" /> を含み、積で閉じた部分集合）に対する分数環 <InlineMath math="S^{-1}A" /> は、環論で構成しました（3-9 環論 の Definition 4.4-2）。元は <InlineMath math="a/s" /> で、<InlineMath math="a/s = b/t" /> は、ある <InlineMath math="u \in S" /> で <InlineMath math="u (a t - b s) = 0" /> となることと定めます。</p>

            <BlockMath math="\frac{a}{s} = \frac{b}{t} \iff u (t a - s b) = 0 \text{ for some } u \in S" />

            <p className="leading-relaxed">この定義の補助元 <InlineMath math="u" /> は、零因子がある環で必要になります。整域なら省けますが、一般の環では省くと同値関係になりません。代表的な積閉集合を確認します。</p>

            <ContentBox type="example" title="Example 4.1-1 (代表的な分数環)">
                <p>(1) <InlineMath math="f \in A" /> に対する <InlineMath math="S = \{ 1, f, f^2, \ldots \}" /> の分数環を <InlineMath math="A_f" /> と書く。<InlineMath math="\mathbb{Z}_2 = \mathbb{Z}[1/2]" /> である。</p>
                <p className="mt-2">(2) 素イデアル <InlineMath math="\mathfrak{p}" /> に対し <InlineMath math="S = A \setminus \mathfrak{p}" /> の分数環を <InlineMath math="A_{\mathfrak{p}}" /> と書く。</p>
                <p className="mt-2">(3) 非零因子の全体で局所化した環を全分数環という。</p>
            </ContentBox>

            <p className="leading-relaxed">整数から有理数への写像は単射でしたが、自然な写像 <InlineMath math="A \to S^{-1}A" /> は一般には単射とは限りません。分母に許した元で消えてしまう元は、<InlineMath math="0" /> になるからです。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (自然な写像の核)">
                <p><InlineMath math="\lambda : A \to S^{-1}A" />、<InlineMath math="a \mapsto a/1" /> の核は次の形である。</p>
                <BlockMath math="\ker \lambda = \{ a \mid u a = 0 \text{ for some } u \in S \}" />
                <p className="mt-2">また <InlineMath math="S^{-1}A" /> が零環であることは、<InlineMath math="0 \in S" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a/1 = 0/1" /> は、ある <InlineMath math="u \in S" /> で <InlineMath math="u a = 0" /> と同値である。零環であることは <InlineMath math="1/1 = 0/1" />、すなわち <InlineMath math="u = 0" /> となる <InlineMath math="u \in S" /> があることである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば直積環では、ある冪等元を分母に許すと、片方の成分がまるごと消えて、射影が局所化になります。</p>

            <ContentBox type="example" title="Example 4.1-2 (直積の局所化)">
                <p><InlineMath math="A = k \times k" />、<InlineMath math="e = (1, 0)" /> とする。<InlineMath math="e" /> は <InlineMath math="(0, 1)" /> を消すので、<InlineMath math="A_e" /> で <InlineMath math="(0, 1)" /> は <InlineMath math="0" /> になる。実際 <InlineMath math="A_e \cong k" /> で、<InlineMath math="\lambda" /> は第 1 成分への射影である。</p>
            </ContentBox>

            <p className="leading-relaxed">分数環の普遍性（3-9 環論 の Proposition 4.4-2）は、局所化をほかの構成と比べるときに使います。<InlineMath math="S" /> の元を可逆にする写像は、必ず局所化を通ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加群の局所化</h2>

            <p className="leading-relaxed">同じ方法で、加群にも分母を付けられます。環だけでなく加群も一緒に局所化することで、次の節以降の議論が可能になります。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (加群の分数化)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> に対して、<InlineMath math="M \times S" /> に次の同値関係を入れる。<InlineMath math="(m, s) \sim (m', s')" /> とは、ある <InlineMath math="u \in S" /> で <InlineMath math="u (s' m - s m') = 0" /> となることである。同値類を <InlineMath math="m/s" /> と書き、その全体 <InlineMath math="S^{-1}M" /> を <InlineMath math="M" /> の<b>局所化</b>という。</p>
                <BlockMath math="\frac{a}{t} \cdot \frac{m}{s} = \frac{a m}{t s}" />
                <p className="mt-2">この作用と通常の和により、<InlineMath math="S^{-1}M" /> は <InlineMath math="S^{-1}A" /> 加群になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (ねじれ加群の局所化)">
                <p><InlineMath math="M = \mathbb{Z}/6" /> を <InlineMath math="(2)" /> で局所化すると、<InlineMath math="3 \in S" /> が <InlineMath math="2 m" /> を消すので、<InlineMath math="M_{(2)} \cong \mathbb{Z}/2" /> である。同様に <InlineMath math="M_{(3)} \cong \mathbb{Z}/3" /> で、<InlineMath math="M_{(5)} = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">準同型 <InlineMath math="f : M \to N" /> は、<InlineMath math="S^{-1}f(m/s) = f(m)/s" /> により局所化の準同型を定めます。合成と恒等写像が保たれるので、局所化は関手です。幾何学での意味にも触れておきます。</p>

            <ContentBox type="remark" title="幾何学的な意味">
                <p><InlineMath math="A" /> が空間の関数環なら、<InlineMath math="A_f" /> は <InlineMath math="f" /> が <InlineMath math="0" /> でない部分の関数環にあたります。<InlineMath math="A_{\mathfrak{p}}" /> は、点（あるいは既約な部分）の近くで定義された関数の環です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、環と加群の局所化を定義しました。次の節では、局所化でイデアルがどう変わるかを調べます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="a/s = b/t" /> は、<InlineMath math="u (t a - s b) = 0" /> となる <InlineMath math="u \in S" /> があることである。</li>
                    <li><InlineMath math="\ker (A \to S^{-1}A)" /> は、<InlineMath math="S" /> の元で消される元の全体である。</li>
                    <li>加群の局所化 <InlineMath math="S^{-1}M" /> は <InlineMath math="S^{-1}A" /> 加群で、関手になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
