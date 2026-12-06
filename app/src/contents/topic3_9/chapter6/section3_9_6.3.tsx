import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimeIdealsInPID() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> の素イデアル <InlineMath math="(p)" />（<InlineMath math="p" /> は素数）は極大イデアルでもあり、<InlineMath math="\mathbb{Z}/(p)" /> は体でした。この性質は PID 全般で成り立ちます。この節では、PID の <InlineMath math="0" /> でない素イデアルが極大であることを示し、剰余環として新しい体を作る例を見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非零素イデアルは極大</h2>

            <p className="leading-relaxed">
                PID では、イデアルの包含 <InlineMath math="(p) \subset (a)" /> は <InlineMath math="p = ab" /> という元の分解に言い換えられます。素イデアルの条件がこの分解を制限します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (PID の素イデアル)">
                <p>PID <InlineMath math="D" /> の <InlineMath math="(0)" /> でない素イデアルは極大イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P = (p) \neq (0)" /> を素イデアルとし、<InlineMath math="P \subset J" /> となるイデアル <InlineMath math="J = (a)" /> をとる。<InlineMath math="p \in (a)" /> より <InlineMath math="p = ab" /> と書ける。<InlineMath math="ab \in P" /> で <InlineMath math="P" /> は素イデアルなので、<InlineMath math="a \in P" /> または <InlineMath math="b \in P" /> である。</p>
                <p className="mt-2"><InlineMath math="a \in P" /> なら <InlineMath math="J = (a) \subset P" /> で <InlineMath math="J = P" /> である。<InlineMath math="b \in P" /> なら <InlineMath math="b = pc" /> と書け、<InlineMath math="p = ab = apc" /> である。<InlineMath math="p \neq 0" /> なので消去法則より <InlineMath math="ac = 1" /> となり、<InlineMath math="a" /> は単元で <InlineMath math="J = D" /> である。よって <InlineMath math="P" /> は極大イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                多項式環で、剰余環が体になる例を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-1 (<InlineMath math="\mathbb{Q}[x]/(x^2 - 2)" /> は体)</span>}>
                <p>代入 <InlineMath math="f \mapsto f(\sqrt{2})" /> の核は、<InlineMath math="x^2 - 2" /> で割った余り <InlineMath math="a + bx" /> が <InlineMath math="a + b\sqrt{2} = 0" /> を満たす多項式全体であり、<InlineMath math="\sqrt{2}" /> の無理性から <InlineMath math="(x^2 - 2)" /> に等しい。よって第一同型定理から同型 <InlineMath math="\mathbb{Q}[x]/(x^2 - 2) \cong \{p + q\sqrt{2} \mid p, q \in \mathbb{Q}\} \subset \mathbb{R}" /> を与える。右辺は <InlineMath math="\mathbb{R}" /> の部分環なので整域であり、<InlineMath math="(x^2 - 2)" /> は <InlineMath math="0" /> でない素イデアルである。<InlineMath math="\mathbb{Q}[x]" /> は PID なので、Theorem 6.3-1 より極大イデアルであり、剰余環は体である。実際 <InlineMath math="(p + q\sqrt{2})^{-1} = (p - q\sqrt{2})/(p^2 - 2q^2)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (PID の仮定が必要な例)">
                <p><InlineMath math="\mathbb{Z}[x]" /> の <InlineMath math="(x)" /> は <InlineMath math="0" /> でない素イデアルだが、<InlineMath math="(x) \subsetneq (2, x)" /> なので極大でない（Example 3.2-3）。<InlineMath math="\mathbb{Z}[x]" /> は PID でないので、Theorem 6.3-1 とは矛盾しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余体の例</h2>

            <p className="leading-relaxed">
                Theorem 6.3-1 と Theorem 3.2-1 を合わせると、PID の素元による剰余環は体になります。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (PID の剰余体)">
                <p>PID <InlineMath math="D" /> の <InlineMath math="(0)" /> でない素イデアル <InlineMath math="(p)" /> について、<InlineMath math="D/(p)" /> は体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-1 より <InlineMath math="(p)" /> は極大イデアルであり、Theorem 3.2-1 より <InlineMath math="D/(p)" /> は体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス整数環の剰余体を 2 つ計算します。素イデアルであることは、剰余環を直接求めることで確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-3 (<InlineMath math="\mathbb{Z}[i]/(2 + i) \cong \mathbb{Z}/5\mathbb{Z}" />)</span>}>
                <p><InlineMath math="I = (2 + i)" /> とする。<InlineMath math="i \equiv -2 \pmod I" /> なので、<InlineMath math="a + bi \equiv a - 2b" /> となり、<InlineMath math="\varphi : \mathbb{Z} \to \mathbb{Z}[i]/I" /> は全射である。<InlineMath math="5 = (2 + i)(2 - i) \in I" /> である。整数 <InlineMath math="n \in I" /> なら <InlineMath math="n = (2 + i)\gamma" /> のノルムをとって <InlineMath math="n^2 = 5N(\gamma)" /> となり、<InlineMath math="5 \mid n" /> である。よって <InlineMath math="\ker\varphi = 5\mathbb{Z}" /> で、</p>
                <BlockMath math="\mathbb{Z}[i]/(2 + i) \cong \mathbb{Z}/5\mathbb{Z}" />
                <p>である。これは体なので <InlineMath math="(2 + i)" /> は極大イデアルである。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-4 (<InlineMath math="\mathbb{Z}[i]/(3)" /> は 9 元体)</span>}>
                <p><InlineMath math="a + bi + (3)" /> は <InlineMath math="a, b" /> の法 3 での値で決まるので、<InlineMath math="\mathbb{Z}[i]/(3)" /> は 9 個の元からなる。これが整域であることを示す。<InlineMath math="(a + bi)(c + di) \in (3)" /> とし、ノルムをとると <InlineMath math="9 \mid (a^2 + b^2)(c^2 + d^2)" /> である。平方数は法 3 で <InlineMath math="0, 1" /> なので、<InlineMath math="a^2 + b^2 \equiv 0 \pmod 3" /> は <InlineMath math="3 \mid a" /> かつ <InlineMath math="3 \mid b" /> のときに限る。よって <InlineMath math="3 \mid a^2 + b^2" /> または <InlineMath math="3 \mid c^2 + d^2" /> となり、<InlineMath math="a + bi \in (3)" /> または <InlineMath math="c + di \in (3)" /> である。したがって <InlineMath math="(3)" /> は素イデアルで、Corollary 6.3-1 より <InlineMath math="\mathbb{Z}[i]/(3)" /> は 9 個の元からなる体である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.3-1 は、PID の素イデアルの包含関係が非常に単純であることを意味します。
            </p>

            <ContentBox type="remark" title="素イデアルの鎖の長さ">
                <p>PID の素イデアルは <InlineMath math="(0)" /> と極大イデアルだけなので、素イデアルの真の包含の鎖は <InlineMath math="(0) \subsetneq (p)" /> が最長です。素イデアルの鎖の長さの最大値をクルル次元といい、体でない PID のクルル次元は 1 です。一方 <InlineMath math="\mathbb{Z}[x]" /> では <InlineMath math="(0) \subsetneq (x) \subsetneq (2, x)" /> という長さ 2 の鎖があり、次元は 2 です。これは「<InlineMath math="\mathbb{Z}[x]" /> は 2 次元的な対象である」という幾何学的な見方につながります（4-12 可換環論）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PID の <InlineMath math="(0)" /> でない素イデアルは極大イデアルである。</li>
                    <li>したがって PID <InlineMath math="D" /> の <InlineMath math="0" /> でない素イデアル <InlineMath math="(p)" /> について <InlineMath math="D/(p)" /> は体である。</li>
                    <li><InlineMath math="\mathbb{Z}[i]/(2 + i) \cong \mathbb{Z}/5\mathbb{Z}" />、<InlineMath math="\mathbb{Z}[i]/(3)" /> は 9 元体である。</li>
                    <li>PID でない <InlineMath math="\mathbb{Z}[x]" /> では、素イデアル <InlineMath math="(x)" /> が極大でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
