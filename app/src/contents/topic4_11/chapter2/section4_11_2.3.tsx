import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function PurelyInseparable() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">分離次数が <InlineMath math="1" /> の拡大は、埋め込みが 1 つしかありません。分離拡大と正反対の性質をもち、どの元も何回か <InlineMath math="p" /> 乗すると下の体に入ります。</p>

            <p className="leading-relaxed">この節ではこのような拡大を調べ、任意の代数拡大を分離的な部分と純非分離的な部分に分けます。この節の体はすべて標数 <InlineMath math="p > 0" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">純非分離拡大</h2>

            <ContentBox type="definition" title="Definition 2.3-1 (純非分離拡大)">
                <p><InlineMath math="\alpha" /> を <InlineMath math="F" /> の拡大体の元とする。ある <InlineMath math="n \geq 0" /> で <InlineMath math="\alpha^{p^n} \in F" /> となるとき、<InlineMath math="\alpha" /> は <InlineMath math="F" /> 上<b>純非分離的（purely inseparable）</b>であるという。すべての元が純非分離的な拡大を<b>純非分離拡大</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (純非分離な元)">
                <p><InlineMath math="F = \mathbb{F}_p(t)" /> とする。<InlineMath math="t^{1/p^2}" /> は <InlineMath math="p^2" /> 乗が <InlineMath math="t" /> なので純非分離的である。一方、<InlineMath math="\sqrt{t}" />（<InlineMath math="p" /> は奇素数）は分離的で <InlineMath math="F" /> に入らず、どの <InlineMath math="p^n" /> 乗も <InlineMath math="F" /> に入らないので純非分離的でない。</p>
            </ContentBox>

            <p className="leading-relaxed">まず 1 つの元について調べます。純非分離な元の最小多項式は、根が 1 つしかないので、とても簡単な形になります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (純非分離な元の特徴づけ)">
                <p><InlineMath math="\alpha" /> を <InlineMath math="F" /> 上代数的な元とする。次の 3 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\alpha" /> は <InlineMath math="F" /> 上純非分離的である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha" /> の最小多項式は、ある <InlineMath math="a \in F" /> と <InlineMath math="n \geq 0" /> について <InlineMath math="x^{p^n} - a" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\alpha" /> の最小多項式の <InlineMath math="\Omega" /> における根は 1 個だけである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：<InlineMath math="\alpha^{p^n} \in F" /> となる最小の <InlineMath math="n" /> をとる。最小多項式は <InlineMath math="(x - \alpha)^{p^n}" /> を割るので、<InlineMath math="(x - \alpha)^m" />（<InlineMath math="m \leq p^n" />）の形である。<InlineMath math="m = p^k r" />（<InlineMath math="p" /> は <InlineMath math="r" /> を割らない）と書くと <InlineMath math="(x^{p^k} - \alpha^{p^k})^r" /> であり、<InlineMath math="x^{p^k (r-1)}" /> の係数 <InlineMath math="-r \alpha^{p^k}" /> は <InlineMath math="F" /> に入る。<InlineMath math="r \neq 0" /> なので <InlineMath math="\alpha^{p^k} \in F" /> で、<InlineMath math="n" /> の最小性から <InlineMath math="k \geq n" /> である。よって <InlineMath math="m = p^n" /> である。</p>
                <p className="mt-2">(2) から (3)：<InlineMath math="x^{p^n} - a = (x - \alpha)^{p^n}" /> である。</p>
                <p className="mt-2">(3) から (1)：Lemma 2.2-1 の記号で <InlineMath math="\deg g = 1" /> なので、最小多項式は <InlineMath math="x^{p^e} - a" />（<InlineMath math="a \in F" />）である。よって <InlineMath math="\alpha^{p^e} = a \in F" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">拡大全体については、分離次数を使うと判定が簡潔に書けます。分離次数が <InlineMath math="1" /> であることと、すべての元が純非分離であることが同じになります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (純非分離拡大の判定)">
                <p>有限次拡大 <InlineMath math="K/F" /> について、次の 3 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="K/F" /> は純非分離拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="[K : F]_s = 1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="K" /> は <InlineMath math="F" /> 上純非分離的な元で生成される。</p>
                <p className="mt-2">このとき <InlineMath math="[K : F]" /> は <InlineMath math="p" /> の冪である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (3) は明らかである。</p>
                <p className="mt-2">(3) から (2)：<InlineMath math="F" /> 上の埋め込み <InlineMath math="\sigma" /> は、生成元 <InlineMath math="\alpha" /> について <InlineMath math="\sigma(\alpha)^{p^n} = \alpha^{p^n}" /> を満たす。<InlineMath math="p" /> 乗写像は単射なので <InlineMath math="\sigma(\alpha) = \alpha" /> となり、埋め込みは包含写像だけである。</p>
                <p className="mt-2">(2) から (1)：<InlineMath math="\alpha \in K" /> に対して、Theorem 2.2-1 により <InlineMath math="[F(\alpha) : F]_s = 1" /> である。最小多項式の根は 1 個なので、Proposition 2.3-1 により <InlineMath math="\alpha" /> は純非分離的である。</p>
                <p className="mt-2">最後の主張は、<InlineMath math="[K : F] = [K : F]_i" /> と Corollary 2.2-1 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非分離拡大では、分離拡大で成り立った性質が壊れることがあります。代表的なのが原始元定理です。2 つの独立な <InlineMath math="p" /> 乗根を添加すると、1 つの元では生成できません。</p>

            <ContentBox type="example" title="Example 2.3-2 (単拡大でない有限次拡大)">
                <p><InlineMath math="F = \mathbb{F}_p(s, t)" />、<InlineMath math="K = F(s^{1/p}, t^{1/p})" /> とする。<InlineMath math="[K : F] = p^2" /> である。<InlineMath math="\alpha \in K" /> はすべて <InlineMath math="\alpha^p \in F" /> を満たすので <InlineMath math="[F(\alpha) : F] \leq p" /> で、<InlineMath math="K" /> は単拡大でない。さらに <InlineMath math="c \in F" /> に対する体 <InlineMath math="F(s^{1/p} + c \, t^{1/p})" /> は相異なる。2 つが一致すれば、その体は <InlineMath math="s^{1/p}" /> と <InlineMath math="t^{1/p}" /> を含み、次数が <InlineMath math="p^2" /> になってしまうからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離部分と純非分離部分</h2>

            <p className="leading-relaxed">一般の代数拡大は、分離と非分離が混ざっています。分離的な元をすべて集めた中間体を先に取り出すと、残りの部分は純非分離になります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (分離閉部分体による分解)">
                <p><InlineMath math="K/F" /> を代数拡大とし、<InlineMath math="F" /> 上分離的な <InlineMath math="K" /> の元の全体を <InlineMath math="K_s" /> とする。このとき、<InlineMath math="K_s" /> は中間体で <InlineMath math="K_s/F" /> は分離拡大、<InlineMath math="K/K_s" /> は純非分離拡大である。<InlineMath math="K/F" /> が有限次なら次が成り立つ。</p>
                <BlockMath math="[K : F]_s = [K_s : F], \quad [K : F]_i = [K : K_s]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 2.2-2 により、分離的な元の和・差・積・商は分離的なので <InlineMath math="K_s" /> は体である。<InlineMath math="\alpha \in K" /> の最小多項式を <InlineMath math="g(x^{p^e})" />（Lemma 2.2-1）とすると、<InlineMath math="\alpha^{p^e}" /> は分離多項式 <InlineMath math="g" /> の根なので <InlineMath math="K_s" /> に入る。よって <InlineMath math="K/K_s" /> は純非分離である。</p>
                <p className="mt-2">有限次の場合、Theorem 2.3-1 により <InlineMath math="[K : K_s]_s = 1" />、Theorem 2.2-2 により <InlineMath math="[K_s : F]_s = [K_s : F]" /> である。Theorem 2.2-1 から 2 つの等式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>代数拡大の分解。下の段は分離拡大、上の段は純非分離拡大である。</>}>
                <Fig2_3_1 />
            </Figure>

            <p className="leading-relaxed">非分離次数は、こうして分離部分の上の拡大次数として、目に見える形になりました。具体例で分離部分を求めてみます。</p>

            <ContentBox type="example" title="Example 2.3-3 (分離部分の計算)">
                <p>§2.2 の例 <InlineMath math="F = \mathbb{F}_3(t)" />、<InlineMath math="\alpha^6 = t" /> では、<InlineMath math="\beta = \alpha^3" /> が <InlineMath math="\beta^2 = t" /> を満たし分離的である。<InlineMath math="K = F(\alpha)" /> の分離部分は <InlineMath math="K_s = F(\beta)" /> で、<InlineMath math="[K_s : F] = 2" />、<InlineMath math="[K : K_s] = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">順序を逆にして、先に純非分離な部分を取り出し、その上を分離拡大にすることは、一般にはできません。しかし正規拡大では可能です。自己同型で固定される元を考えることがその理由です。</p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (正規拡大の分解)">
                <p><InlineMath math="K/F" /> を有限次正規拡大とし、<InlineMath math="G = \mathrm{Aut}(K/F)" /> の固定体を <InlineMath math="K_i = K^G" /> とする。このとき、<InlineMath math="K_i/F" /> は純非分離拡大で、<InlineMath math="K/K_i" /> はガロア群 <InlineMath math="G" /> のガロア拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha \in K_i" /> をとり、<InlineMath math="\sigma : F(\alpha) \to \Omega" /> を <InlineMath math="F" /> 上の埋め込みとする。Theorem 2.2-1 の証明により <InlineMath math="\sigma" /> は <InlineMath math="K" /> の埋め込みに延長でき、<InlineMath math="K/F" /> が正規なのでその像は <InlineMath math="K" /> に入る（<InlineMath math="K \subset \Omega" /> とみる）。延長は <InlineMath math="G" /> の元だから <InlineMath math="\alpha" /> を固定する。よって <InlineMath math="[F(\alpha) : F]_s = 1" /> で、<InlineMath math="\alpha" /> は純非分離的である。</p>
                <p className="mt-2">後半はアルティンの定理（3-10 体論I の Theorem 5.2-1）そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正規拡大では、分解が 2 通りにできることになります。一般の拡大ではこうはならないことを補足します。</p>

            <ContentBox type="remark" title="一般の拡大では順序を交換できない">
                <p>正規でない拡大では、<InlineMath math="K" /> の中で <InlineMath math="F" /> 上純非分離な元が <InlineMath math="F" /> の元しかないのに、<InlineMath math="K/F" /> が分離的でないことがあります。分離部分が下、純非分離部分が上という順序は、どの代数拡大でも使えますが、逆の順序には正規性が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、純非分離拡大を調べ、代数拡大を 2 つの部分に分解しました。次の節では、分離的な元をすべて集めた分離閉包を調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\alpha^{p^n} \in F" /> となる元が純非分離的な元で、最小多項式は <InlineMath math="x^{p^n} - a" /> の形である。</li>
                    <li>有限次拡大が純非分離であることは <InlineMath math="[K : F]_s = 1" /> と同値である。</li>
                    <li>代数拡大は、分離拡大のあとに純非分離拡大を重ねた形に分解できる。</li>
                    <li>有限次正規拡大では、順序を逆にした分解もできる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
