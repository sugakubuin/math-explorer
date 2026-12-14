import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function Composita() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">体の拡大を組み立てるとき、2 つの拡大を同時に考える場面がよくあります。<InlineMath math="\sqrt{2}" /> と <InlineMath math="\sqrt{3}" /> の両方を添加する、という具合です。このとき、両方を含む最小の体をとります。</p>

            <p className="leading-relaxed">この節では、この合成体の次数と性質を調べます。以下、<InlineMath math="K" /> と <InlineMath math="L" /> は <InlineMath math="F" /> の拡大で、共通の体 <InlineMath math="M" /> に含まれるとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合成体と次数</h2>

            <ContentBox type="definition" title="Definition 3.2-1 (合成体)">
                <p><InlineMath math="K" /> と <InlineMath math="L" /> を含む <InlineMath math="M" /> の最小の部分体を <InlineMath math="K" /> と <InlineMath math="L" /> の<b>合成体（compositum）</b>といい、<InlineMath math="KL" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (平方根の合成)">
                <p><InlineMath math="\mathbb{C}" /> の中で、<InlineMath math="K = \mathbb{Q}(\sqrt{2})" />、<InlineMath math="L = \mathbb{Q}(\sqrt{3})" /> の合成体は <InlineMath math="KL = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> で、次数は <InlineMath math="4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">合成体は、一般には <InlineMath math="K" /> の元と <InlineMath math="L" /> の元の分数で表されます。しかし一方が代数拡大なら分数は不要になり、積の和だけで書けます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (合成体の元の形と次数)">
                <p><InlineMath math="K/F" /> を有限次拡大とする。</p>
                <p className="mt-2">(1) <InlineMath math="KL" /> は、<InlineMath math="a b" />（<InlineMath math="a \in K" />、<InlineMath math="b \in L" />）の有限和の全体である。</p>
                <p className="mt-2">(2) <InlineMath math="[KL : L] \leq [K : F]" /> である。</p>
                <p className="mt-2">(3) さらに <InlineMath math="[L : F]" /> が有限なら <InlineMath math="[KL : F] \leq [K : F] [L : F]" /> で、<InlineMath math="[K : F]" /> と <InlineMath math="[L : F]" /> が互いに素なら等号が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 有限和の全体 <InlineMath math="R" /> は <InlineMath math="K" /> と <InlineMath math="L" /> を含む部分環である。<InlineMath math="K" /> の <InlineMath math="F" /> 上の基底 <InlineMath math="a_1, \ldots, a_n" /> は <InlineMath math="R" /> を <InlineMath math="L" /> 上生成するので、<InlineMath math="R" /> は <InlineMath math="L" /> 上有限次元の整域で、体である。<InlineMath math="R" /> を含まない体は <InlineMath math="K" /> と <InlineMath math="L" /> を含めないので <InlineMath math="R = KL" /> である。</p>
                <p className="mt-2">(2) は (1) の生成系の個数から従う。</p>
                <p className="mt-2">(3) 連鎖律により <InlineMath math="[KL : F] = [KL : L] [L : F]" /> なので不等式が得られる。<InlineMath math="[KL : F]" /> は <InlineMath math="[L : F]" /> と <InlineMath math="[K : F]" /> の両方で割り切れるので、互いに素なら積以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">合成体の次数は、2 つの次数の積以下になります。等号が成り立たないのは、2 つの体の間に隠れた関係があるときです。共通の元がなくても起こることを、例で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (次数が積にならない例)">
                <p><InlineMath math="K = \mathbb{Q}(\sqrt[3]{2})" />、<InlineMath math="L = \mathbb{Q}(\omega \sqrt[3]{2})" /> とする。<InlineMath math="K \cap L = \mathbb{Q}" /> だが、<InlineMath math="KL = \mathbb{Q}(\sqrt[3]{2}, \omega)" /> の次数は <InlineMath math="6" /> で、<InlineMath math="9" /> より小さい。<InlineMath math="x^3 - 2" /> が <InlineMath math="L" /> 上で 1 次因子と 2 次因子に分かれるからである。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>2 つの 3 次体の合成。合成体の次数は 6 で、次数の積 9 より小さい。</>}>
                <Fig3_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">性質の保存</h2>

            <p className="leading-relaxed">次数の次は、拡大の性質です。分離性や正規性は、合成しても壊れません。根や共役が、どちらかの体の生成元について調べれば足りるからです。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (分離性と正規性の保存)">
                <p><InlineMath math="K/F" /> を代数拡大とする。</p>
                <p className="mt-2">(1) <InlineMath math="K/F" /> が分離的なら <InlineMath math="KL/L" /> は分離的である。<InlineMath math="K/F" /> と <InlineMath math="L/F" /> が分離的なら <InlineMath math="KL/F" /> も分離的である。</p>
                <p className="mt-2">(2) <InlineMath math="K/F" /> が正規なら <InlineMath math="KL/L" /> は正規である。<InlineMath math="K/F" /> と <InlineMath math="L/F" /> が正規な代数拡大なら、<InlineMath math="KL/F" /> と <InlineMath math="(K \cap L)/F" /> も正規である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="KL = L(K)" /> の元は <InlineMath math="K" /> の元の有理式である。</p>
                <p className="mt-2">(1) <InlineMath math="\alpha \in K" /> の <InlineMath math="L" /> 上の最小多項式は <InlineMath math="F" /> 上の最小多項式を割るので分離的である。よって Corollary 2.2-2 により <InlineMath math="KL/L" /> は分離的である。<InlineMath math="L/F" /> も分離的なら推移性から結論を得る。</p>
                <p className="mt-2">(2) <InlineMath math="KL" /> の <InlineMath math="L" /> 上の埋め込み <InlineMath math="\sigma" /> は、<InlineMath math="\alpha \in K" /> を <InlineMath math="\alpha" /> の <InlineMath math="F" /> 上の共役に写し、<InlineMath math="K/F" /> が正規なのでそれは <InlineMath math="K" /> に入る。よって <InlineMath math="\sigma(KL) \subset KL" /> で、<InlineMath math="KL/L" /> は正規である。<InlineMath math="L/F" /> も正規なら、<InlineMath math="F" /> 上の埋め込みは <InlineMath math="K" /> も <InlineMath math="L" /> も自分自身に写すので、<InlineMath math="KL" /> と <InlineMath math="K \cap L" /> も自分自身に写る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ガロア拡大どうしの合成は、再びガロア拡大になります。そのガロア群の元は、それぞれの体への制限の組で決まるので、直積の中の部分群として記述できます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (合成のガロア群)">
                <p><InlineMath math="K/F" />、<InlineMath math="L/F" /> を有限次ガロア拡大とする。このとき <InlineMath math="KL/F" /> もガロア拡大で、制限による次の写像は単射準同型である。</p>
                <BlockMath math="\mathrm{Gal}(KL/F) \to \mathrm{Gal}(K/F) \times \mathrm{Gal}(L/F)" />
                <p className="mt-2">さらに <InlineMath math="K \cap L = F" /> ならば同型で、<InlineMath math="[KL : F] = [K : F] [L : F]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="KL/F" /> がガロア拡大であることは Theorem 3.2-1 による。<InlineMath math="\sigma" /> の <InlineMath math="K" /> と <InlineMath math="L" /> への制限が恒等写像なら、<InlineMath math="\sigma" /> は <InlineMath math="KL" /> 上恒等写像なので単射である。</p>
                <p className="mt-2"><InlineMath math="K \cap L = F" /> とする。推進定理（3-10 体論I の Theorem 5.4-2）により <InlineMath math="[KL : L] = [K : F]" /> なので、次が成り立つ。</p>
                <BlockMath math="[KL : F] = [K : F] [L : F]" />
                <p className="mt-2">両辺の群の位数が一致するので、単射は全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使うと、大きな拡大のガロア群を、小さな拡大の群から組み立てられます。2 次体を 2 つ合成する基本的な場合を見ます。</p>

            <ContentBox type="example" title="Example 3.2-3 (2 次体の合成のガロア群)">
                <p><InlineMath math="K = \mathbb{Q}(\sqrt{2})" />、<InlineMath math="L = \mathbb{Q}(\sqrt{3})" /> は <InlineMath math="K \cap L = \mathbb{Q}" /> を満たすので、次が成り立つ。</p>
                <BlockMath math="\mathrm{Gal}(KL/\mathbb{Q}) \cong \mathbb{Z}/2 \times \mathbb{Z}/2" />
            </ContentBox>

            <p className="leading-relaxed">合成体を考えるときには、2 つの体の共通部分と次数の関係が重要になります。次の節では、次数が積になる状況そのものを、定義として取り出します。</p>

            <ContentBox type="remark" title="合成と共通部分">
                <p>大きなガロア拡大の中で考えると、合成体 <InlineMath math="KL" /> は部分群の共通部分に、共通部分 <InlineMath math="K \cap L" /> は部分群が生成する部分群に対応します。この対応を使うと、合成体の性質はすべて群論で確認できます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、合成体の元の形、次数、ガロア群を調べました。次の節では、次数が積になる条件である線形無交性を扱います。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>合成体 <InlineMath math="KL" /> は <InlineMath math="K" /> と <InlineMath math="L" /> を含む最小の体で、<InlineMath math="[KL : L] \leq [K : F]" /> である。</li>
                    <li>分離性・正規性は、合成と底の取り替えで保たれる。</li>
                    <li>ガロア拡大の合成のガロア群は直積に埋め込まれ、<InlineMath math="K \cap L = F" /> なら直積と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
