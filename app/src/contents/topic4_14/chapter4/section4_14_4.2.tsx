import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_4_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、余代数を単独で考えました。実際に重要な例の多くは、代数と余代数の両方の構造をもち、しかも二つが両立しています。両立とは、余積と余単位が代数準同型になることです。</p>

            <p className="leading-relaxed">両立の条件を述べるには、<InlineMath math="\Delta" /> の行き先である <InlineMath math="C \otimes C" /> にも積が必要です。環論では有限次元の多元環のテンソル積を定義しましたが、この章の例には無限次元の代数も現れます。そこで、まず一般の場合に積が定義できることを確認します。</p>

            <p className="leading-relaxed">この節では、まず代数のテンソル積を整え、双代数を定義します。次に、群の元に当たる群的元と、無限小の元に当たる原始元という、2種類の特別な元を調べます。この2つの元が、双代数の中の「群らしい部分」と「リー環らしい部分」を取り出してくれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数のテンソル積と双代数</h2>

            <ContentBox type="proposition" title="Proposition 4.2-1 (代数のテンソル積)">
                <p><InlineMath math="A, B" /> を <InlineMath math="K" />-代数とする。<InlineMath math="A \otimes B" /> には</p>
                <BlockMath math="(a \otimes b)(a' \otimes b') = a a' \otimes b b'" />
                <p className="mt-2">を満たす積がただ一つ定まり、<InlineMath math="1 \otimes 1" /> を単位元とする代数になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(a, b, a', b') \mapsto a a' \otimes b b'" /> は4重線形だから、多重テンソル積の普遍性（3-11 多重線形代数学I の Definition 2.2-2）により、線形写像 <InlineMath math="A \otimes B \otimes A \otimes B \to A \otimes B" /> が得られる。これが積を与える。結合法則と単位元の条件は、純粋テンソル上で確かめれば十分で、<InlineMath math="A" /> と <InlineMath math="B" /> の性質から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで両立の条件が述べられます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (双代数)">
                <p>代数であり余代数でもある <InlineMath math="H" /> で、<InlineMath math="\Delta : H \to H \otimes H" /> と <InlineMath math="\varepsilon : H \to K" /> がともに代数準同型であるものを<b>双代数</b>（bialgebra）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (群環と多項式環)">
                <p>群 <InlineMath math="G" /> の群環 <InlineMath math="K[G]" />（有限群の場合は環論の群環）は、<InlineMath math="\Delta g = g \otimes g" />、<InlineMath math="\varepsilon g = 1" /> で双代数になる。<InlineMath math="\Delta(gh) = gh \otimes gh = (\Delta g)(\Delta h)" /> である。</p>
                <p className="mt-2">多項式環 <InlineMath math="K[x]" /> は、<InlineMath math="\Delta x = x \otimes 1 + 1 \otimes x" />、<InlineMath math="\varepsilon x = 0" /> を代数準同型として延長すると双代数になる。このとき</p>
                <BlockMath math="\Delta x^n = \sum_{k=0}^{n} \binom{n}{k} x^k \otimes x^{n-k}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">この二つの例は、双代数の典型的な2種類の元を示しています。群環の基底は群的元でした。多項式環の <InlineMath math="x" /> は、次の意味で原始的です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始元と群的元</h2>

            <ContentBox type="definition" title="Definition 4.2-2 (原始元)">
                <p>双代数 <InlineMath math="H" /> の元 <InlineMath math="x" /> が</p>
                <BlockMath math="\Delta x = x \otimes 1 + 1 \otimes x" />
                <p className="mt-2">を満たすとき、<InlineMath math="x" /> を<b>原始元</b>（primitive element）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (多項式環の原始元)">
                <p><InlineMath math="K" /> の標数が <InlineMath math="0" /> のとき、<InlineMath math="K[x]" /> の原始元は <InlineMath math="cx" />（<InlineMath math="c \in K" />）だけである。<InlineMath math="x^n" /> の余積の展開には、<InlineMath math="n \geq 2" /> で <InlineMath math="0 < k < n" /> の項が残るからである。標数 <InlineMath math="p > 0" /> では、<InlineMath math="\binom{p}{k}" /> が <InlineMath math="p" /> で割れるので、<InlineMath math="x^p" /> も原始元になる。</p>
            </ContentBox>

            <p className="leading-relaxed">原始元は、群の「無限小の元」にあたるものです。その性質を見ると、次の節以降で使う代数構造が自然に現れます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (原始元の性質)">
                <p><InlineMath math="x, y" /> が双代数 <InlineMath math="H" /> の原始元ならば、次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\varepsilon(x) = 0" /> である。</li>
                    <li><InlineMath math="[x, y] = xy - yx" /> も原始元である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(\varepsilon \otimes \mathrm{id}) \Delta x = x" /> の左辺は <InlineMath math="\varepsilon(x) 1 + x" /> なので、<InlineMath math="\varepsilon(x) = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="\Delta" /> は代数準同型だから <InlineMath math="\Delta [x, y] = [\Delta x, \Delta y]" /> である。<InlineMath math="x \otimes 1" /> と <InlineMath math="1 \otimes y" /> は可換なので、交差する項は打ち消し合い</p>
                <BlockMath math="\Delta [x, y] = [x, y] \otimes 1 + 1 \otimes [x, y]" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積 <InlineMath math="xy" /> は一般に原始元ではないのに、交換子は原始元になります。この「交換子をとる演算」が定める代数構造がリー環で、第4.4節で扱います。</p>

            <p className="leading-relaxed">群的元の側は、群の性質を反映します。</p>

            <ContentBox type="proposition" title="Proposition 4.2-3 (群環の群的元)">
                <p><InlineMath math="K[G]" /> の群的元の全体は、<InlineMath math="G" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> の元は群的元である。群的元 <InlineMath math="h" /> が <InlineMath math="G" /> に属さないとすると、<InlineMath math="G \cup \{ h \}" /> は相異なる群的元の集まりなので一次独立である。しかし <InlineMath math="G" /> は <InlineMath math="K[G]" /> の基底だから、これは矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">したがって、双代数としての <InlineMath math="K[G]" /> から、もとの群 <InlineMath math="G" /> を復元できます。代数としての群環だけでは、群は一般には復元できません。たとえば位数 <InlineMath math="4" /> の2つの群の複素群環は、どちらも代数としては <InlineMath math="\mathbb{C}^4" /> に同型です。余積は、代数だけでは失われる情報を保持しているのです。</p>

            <ContentBox type="remark" title="両立条件の対称性">
                <p>双代数の条件は「<InlineMath math="\Delta" /> と <InlineMath math="\varepsilon" /> が代数準同型」でした。これは「<InlineMath math="\mu" /> と <InlineMath math="\eta" /> が余代数準同型」という条件と同値です。どちらも同じ4つの図式の可換性を述べているからです。双代数の公理は、代数と余代数の役割を入れ替えても変わりません。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、群の逆元に当たる構造を追加します。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双代数は、<InlineMath math="\Delta" /> と <InlineMath math="\varepsilon" /> が代数準同型である代数かつ余代数である。</li>
                    <li>群環では群の元が群的元、多項式環では <InlineMath math="x" /> が原始元である。</li>
                    <li>原始元は交換子で閉じる。</li>
                    <li>群環の群的元から、群が復元できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
