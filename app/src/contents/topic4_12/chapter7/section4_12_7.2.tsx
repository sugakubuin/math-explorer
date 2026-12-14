import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Completion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">完備化は、コーシー列の同値類の全体として定義できます。実数の構成と同じ考え方です。</p>

            <p className="leading-relaxed">同じものは、剰余加群の列の極限として、代数的にも作れます。「<InlineMath math="I^n" /> を法とした値の、整合的な列」を考えるのです。こちらの方が扱いやすいので、定義に使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆極限</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (完備化)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> の <b><InlineMath math="I" /> 進完備化</b> <InlineMath math="\hat{M}" /> を、次で定める。</p>
                <BlockMath math="\hat{M} = \Big\{ (x_n) \in \prod_{n \geq 1} M/I^n M \;\Big|\; x_{n+1} \mapsto x_n \Big\}" />
                <p className="mt-2">これは <InlineMath math="M/I^n M" /> の<b>逆極限</b> <InlineMath math="\displaystyle \varprojlim M/I^n M" /> である。<InlineMath math="M \to \hat{M}" /> が同型のとき、<InlineMath math="M" /> は<b>完備</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (p進整数の元)">
                <p><InlineMath math="\mathbb{Z}" /> の <InlineMath math="(3)" /> 進完備化で、<InlineMath math="x_n = 1 + 3 + \cdots + 3^{n-1} \bmod 3^n" /> の列は元を定める。<InlineMath math="2 x_n \equiv -1 \pmod{3^n}" /> なので、この元は <InlineMath math="-1/2" /> を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">2 つの構成が一致することを確認します。これで、解析的な直観と代数的な計算の両方が使えます。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (コーシー列との対応)">
                <p>コーシー列を、差が <InlineMath math="0" /> に収束する列を同一視して考えると、その全体は <InlineMath math="\hat{M}" /> と一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コーシー列 <InlineMath math="(y_k)" /> は、各 <InlineMath math="n" /> で <InlineMath math="y_k \bmod I^n M" /> が最終的に定まるので、その値を <InlineMath math="x_n" /> とする。差が <InlineMath math="0" /> に収束する列は同じ <InlineMath math="x_n" /> を与える。逆に <InlineMath math="(x_n)" /> の代表元 <InlineMath math="y_n" /> はコーシー列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完備化は、環と加群の構造をもちます。成分ごとに演算できるので、<InlineMath math="\hat{A}" /> は環で、<InlineMath math="\hat{M}" /> は <InlineMath math="\hat{A}" /> 加群です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限生成イデアルの場合</h2>

            <p className="leading-relaxed"><InlineMath math="I" /> が有限生成なら、完備化はきれいな性質をもちます。<InlineMath math="I^n M" /> の像ではなく、写像 <InlineMath math="\hat{M} \to M/I^n M" /> の核を調べます。核がちょうど <InlineMath math="I^n \hat{M}" /> になるのです。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (完備化の剰余)">
                <p><InlineMath math="I" /> が有限生成ならば、射影 <InlineMath math="\hat{M} \to M/I^n M" /> の核は <InlineMath math="I^n \hat{M}" /> である。従って <InlineMath math="\hat{M}/I^n \hat{M} \cong M/I^n M" /> で、<InlineMath math="\hat{M}" /> は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>核の元 <InlineMath math="x" /> は、<InlineMath math="y_k \in I^n M" />（<InlineMath math="y_n = 0" />）の列で表され、<InlineMath math="y_{k+1} - y_k \in I^k M = I^n (I^{k-n} M)" /> である。<InlineMath math="I^n" /> の生成元 <InlineMath math="a_1, \ldots, a_r" /> により <InlineMath math="\displaystyle y_{k+1} - y_k = \sum a_i z_{ik}" />（<InlineMath math="z_{ik} \in I^{k-n} M" />）と書ける。<InlineMath math="\displaystyle z_i = \sum_{k \geq n} z_{ik}" /> は <InlineMath math="\hat{M}" /> で収束し、<InlineMath math="\displaystyle x = \sum a_i z_i \in I^n \hat{M}" /> である。逆の包含は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、完備化は完備であることがわかり、普遍性をもちます。完備な加群への写像は、すべて完備化を通ります。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (完備化の普遍性)">
                <p><InlineMath math="I" /> が有限生成、<InlineMath math="N" /> が完備な <InlineMath math="A" /> 加群、<InlineMath math="f : M \to N" /> が線形写像ならば、<InlineMath math="f" /> を拡張する線形写像 <InlineMath math="\hat{f} : \hat{M} \to N" /> がただ 1 つある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(I^n M) \subset I^n N" /> なので、<InlineMath math="M/I^n M \to N/I^n N" /> の極限として <InlineMath math="\hat{f}" /> を定める。一意性を示す。Theorem 7.2-1 により <InlineMath math="\hat{M} = M + I^n \hat{M}" /> である。拡張 <InlineMath math="g" /> は <InlineMath math="g(I^n \hat{M}) \subset I^n N" /> を満たすので、<InlineMath math="g(x)" /> は <InlineMath math="N/I^n N" /> で <InlineMath math="f" /> の値に定まる。<InlineMath math="N" /> が完備なので <InlineMath math="g = \hat{f}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">局所環を極大イデアルで完備化すると、再び局所環になります。剰余体も変わりません。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (完備化は局所環)">
                <p><InlineMath math="\mathfrak{m}" /> が <InlineMath math="A" /> の有限生成の極大イデアルならば、<InlineMath math="\mathfrak{m}" /> 進完備化 <InlineMath math="\hat{A}" /> は、<InlineMath math="\mathfrak{m} \hat{A}" /> を極大イデアルとする局所環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{A}/\mathfrak{m} \hat{A} \cong A/\mathfrak{m}" /> は体である。<InlineMath math="x \notin \mathfrak{m} \hat{A}" /> の成分 <InlineMath math="x_n" /> は <InlineMath math="A/\mathfrak{m}^n" /> の単元で、逆元は整合的なので、<InlineMath math="\hat{A}" /> の逆元を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">抽象的な構成が何を与えるかを、多項式環で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-2 (多項式環の完備化)">
                <p><InlineMath math="A = k[x_1, \ldots, x_n]" />、<InlineMath math="I = (x_1, \ldots, x_n)" /> とすると、<InlineMath math="A/I^m" /> は次数 <InlineMath math="m" /> 未満の多項式の全体なので、<InlineMath math="\hat{A} \cong k[[x_1, \ldots, x_n]]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">完備化は、「点の近く」をより細かく見る操作です。局所化との違いを比べておきます。</p>

            <ContentBox type="remark" title="局所化との違い">
                <p>局所化は点の近くの有理関数を見ますが、完備化は点のまわりのべき級数まで見ます。たとえば、局所化では区別できない曲線の枝が、完備化では分かれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、完備化を逆極限として構成しました。次の節では、その代表例を詳しく調べます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="I" /> 進完備化は <InlineMath math="\displaystyle \varprojlim M/I^n M" /> で、コーシー列の同値類に対応する。</li>
                    <li><InlineMath math="I" /> が有限生成なら、<InlineMath math="\hat{M}/I^n \hat{M} \cong M/I^n M" /> で、<InlineMath math="\hat{M}" /> は完備である。</li>
                    <li>完備な加群への写像は、一意に拡張される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
