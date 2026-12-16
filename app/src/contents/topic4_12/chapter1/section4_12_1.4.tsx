import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StructureOfArtinianRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、アルティン環の素イデアルはすべて極大で、有限個しかないことがわかりました。この節では、さらに 2 つのことを示します。</p>

            <p className="leading-relaxed">第一に、アルティン環は降鎖条件だけから、ネーター環になります。第二に、局所アルティン環の直積に分解できます。つまり、アルティン環は非常に扱いやすい環です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">冪零根基とアルティン環のネーター性</h2>

            <p className="leading-relaxed">鍵になるのは、何乗かすると <InlineMath math="0" /> になる冪零元です。冪零元の全体はイデアルになります。これを<b>冪零根基（nilradical）</b>といい、<InlineMath math="\mathrm{nil}(A)" /> と書きます。まず、素イデアルを使った表し方を示します。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (冪零根基と素イデアル)">
                <p>環 <InlineMath math="A" /> の冪零根基は、<InlineMath math="A" /> のすべての素イデアルの共通部分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>冪零元は、どの素イデアルにも入る。逆に <InlineMath math="a" /> が冪零でないとする。<InlineMath math="a" /> のどの冪も含まないイデアルの族は <InlineMath math="0" /> を含むので、ツォルンの補題により極大なもの <InlineMath math="\mathfrak{p}" /> がある。<InlineMath math="x, y \notin \mathfrak{p}" /> なら、<InlineMath math="\mathfrak{p} + (x)" /> と <InlineMath math="\mathfrak{p} + (y)" /> はそれぞれ <InlineMath math="a" /> のある冪を含む。その積は <InlineMath math="\mathfrak{p} + (x y)" /> に含まれるので、<InlineMath math="x y \notin \mathfrak{p}" /> である。よって <InlineMath math="\mathfrak{p}" /> は <InlineMath math="a" /> を含まない素イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">個々の元が冪零であることと、イデアル全体の冪が <InlineMath math="0" /> になることは、一般には違います。アルティン環では、冪零根基そのものが冪零になります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (冪零根基の冪零性)">
                <p>アルティン環 <InlineMath math="A" /> の冪零根基 <InlineMath math="N" /> は、ある <InlineMath math="k" /> について <InlineMath math="N^k = 0" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N \supset N^2 \supset \cdots" /> はある <InlineMath math="k" /> で停止する。<InlineMath math="I = N^k" /> とおくと <InlineMath math="I^2 = I" /> である。<InlineMath math="I \neq 0" /> とする。<InlineMath math="I J \neq 0" /> となるイデアル <InlineMath math="J" /> の中に極小なものがある。<InlineMath math="x \in J" /> で <InlineMath math="x I \neq 0" /> となるものがあるので、極小性から <InlineMath math="J = (x)" /> である。<InlineMath math="(x I) I = x I \neq 0" /> かつ <InlineMath math="x I \subset (x)" /> なので、<InlineMath math="x I = (x)" /> である。よって <InlineMath math="x = x y" />（<InlineMath math="y \in I" />）と書ける。<InlineMath math="y" /> は冪零なので <InlineMath math="x = x y^m = 0" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで 2 つの鎖条件の関係が決定できます。冪零根基の冪で環を段に分けると、各段は剰余体の上のベクトル空間の性質をもつので、長さが有限になります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (アルティン環の特徴づけ)">
                <p>環 <InlineMath math="A" /> について、次の 2 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> はアルティン環である。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> はネーター環で、素イデアルはすべて極大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：極大イデアルは有限個 <InlineMath math="\mathfrak{m}_1, \ldots, \mathfrak{m}_n" /> で、素イデアルはすべて極大である（Theorem 1.3-1）。Lemma 1.4-1 により <InlineMath math="\displaystyle \mathrm{nil}(A) = \bigcap \mathfrak{m}_i" /> で、Theorem 1.4-1 により次が成り立つ。</p>
                <BlockMath math="(\mathfrak{m}_1 \cdots \mathfrak{m}_n)^k \subset \mathrm{nil}(A)^k = 0" />
                <p className="mt-2">Lemma 1.3-1 により <InlineMath math="A" /> はネーター環である。</p>
                <p className="mt-2">(2) から (1)：Theorem 1.1-2 により、<InlineMath math="0" /> は素イデアルの積を含む。それらはすべて極大イデアルなので、Lemma 1.3-1 により <InlineMath math="A" /> はアルティン環である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、アルティン環は「次元 <InlineMath math="0" /> のネーター環」とみなせます。ネーター環であっても、素イデアルの鎖が長いとアルティン環にはなりません。</p>

            <ContentBox type="example" title="Example 1.4-1 (ネーターだがアルティンでない環)">
                <p><InlineMath math="\mathbb{Z}" /> はネーター環だが、素イデアル <InlineMath math="0" /> が極大でないので、アルティン環でない。一方 <InlineMath math="k[x, y]/(x^2, y^3)" /> は素イデアルが <InlineMath math="(x, y)" /> だけなので、アルティン環である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直積分解</h2>

            <p className="leading-relaxed">素イデアルが有限個でどれも極大なので、互いに素なイデアルがそろいます。そのため中国剰余定理を使って、環を分解できます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-3 (アルティン環の構造定理)">
                <p>アルティン環 <InlineMath math="A" /> は、有限個の局所アルティン環の直積に同型である。因子は、順序と同型を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極大イデアルを <InlineMath math="\mathfrak{m}_1, \ldots, \mathfrak{m}_n" /> とし、<InlineMath math="k" /> を <InlineMath math="(\mathfrak{m}_1 \cdots \mathfrak{m}_n)^k = 0" /> となるようにとる。<InlineMath math="\mathfrak{m}_i^k" /> どうしは互いに素で、共通部分は積に等しく <InlineMath math="0" /> である。中国剰余定理（3-9 環論 の Theorem 2.6-2）により次の同型を得る。</p>
                <BlockMath math="A \cong \prod_{i=1}^{n} A / \mathfrak{m}_i^{k}" />
                <p className="mt-2">各因子の素イデアルは <InlineMath math="\mathfrak{m}_i" /> の像だけなので、局所アルティン環である。</p>
                <p className="mt-2">一意性：<InlineMath math="\displaystyle A = \prod A_j" />（<InlineMath math="A_j" /> は局所環）とする。局所環の冪等元は <InlineMath math="0" /> と <InlineMath math="1" /> だけである。<InlineMath math="e^2 = e" /> なら <InlineMath math="e(1 - e) = 0" /> で、<InlineMath math="e" /> と <InlineMath math="1 - e" /> の一方は単元だからである。よって <InlineMath math="A_j" /> の単位元 <InlineMath math="e_j" /> は、<InlineMath math="0" /> でない 2 つの直交する冪等元の和に書けない冪等元である。そのような冪等元の全体は <InlineMath math="A" /> だけで定まるので、分解は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整数の剰余環では、素因数分解がそのまま構造定理になります。抽象的な定理が、よく知った分解の一般化であることがわかります。</p>

            <ContentBox type="example" title="Example 1.4-2 (剰余環の分解)">
                <p>(1) <InlineMath math="\mathbb{Z}/360 \cong \mathbb{Z}/8 \times \mathbb{Z}/9 \times \mathbb{Z}/5" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="k[x]/(x^2 (x - 1)) \cong k[x]/(x^2) \times k" /> である。冪零元は第 1 因子にだけ現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">冪零元がない場合は、さらに単純になります。各局所成分が体になるからです。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (被約なアルティン環)">
                <p>冪零元が <InlineMath math="0" /> だけのアルティン環（被約なアルティン環）は、有限個の体の直積である。特に半単純環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>構造定理の各因子は局所アルティン環で、素イデアルは極大イデアル <InlineMath math="\mathfrak{m}" /> だけである。Lemma 1.4-1 により <InlineMath math="\mathfrak{m}" /> は冪零根基なので、被約なら <InlineMath math="\mathfrak{m} = 0" /> で因子は体である。体の有限直積は半単純環である（3-9 環論 の Theorem 12.2-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般のアルティン環 <InlineMath math="A" /> でも、冪零元を割って消した <InlineMath math="A/\mathrm{nil}(A)" /> は体の直積になります。冪零元は、この直積の上に付いた「厚み」とみなせます。</p>

            <ContentBox type="example" title="Example 1.4-3 (冪零部分を割る)">
                <p><InlineMath math="\mathbb{Z}/360" /> の冪零根基は <InlineMath math="(30)" /> で、剰余環 <InlineMath math="\mathbb{Z}/30 \cong \mathbb{F}_2 \times \mathbb{F}_3 \times \mathbb{F}_5" /> は半単純である。</p>
            </ContentBox>

            <p className="leading-relaxed">アルティン環は、代数幾何では「厚みのある有限個の点」を表します。この見方を補足します。</p>

            <ContentBox type="remark" title="幾何学的な見方">
                <p><InlineMath math="k[x]/(x^2)" /> は、点の位置だけでなく、そこでの 1 次の接触の情報をもつと考えられます。冪零元をもつ環を使うと、交点の重複度のような量を自然に扱えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、ネーター環とアルティン環という 2 つの有限性を調べました。次の章では、環の拡大の中で方程式を満たす元を扱う、整従属の理論に進みます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>冪零根基はすべての素イデアルの共通部分で、アルティン環では冪零である。</li>
                    <li>アルティン環は、素イデアルがすべて極大であるネーター環と同じである。</li>
                    <li>アルティン環は局所アルティン環の直積に一意に分解し、被約なら体の直積である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
