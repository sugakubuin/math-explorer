import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function OrderProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                順序が定義された世界（半順序集合）では、あるグループ（部分集合）の中で「一番端にあるもの」を指す言葉がいくつかあります。
                私たちが日常的に使う「最大」という言葉には、実は<strong>最大元</strong>と<strong>極大元</strong>という、数学的に異なる2つの意味が含まれています。
                これらの概念を区別し、さらに解析学で重要となる<strong>上限・下限</strong>についても厳密に定義していきましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大元・最小元 と 極大元・極小元</h2>

            <p>
                「誰よりも大きい」か、それとも「自分より大きい奴がいない」か。この微妙な違いが半順序集合の面白さです。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (最大元・極大元など)">
                <p>
                    半順序集合 <InlineMath math="(P, \leq)" /> と、その部分集合 <InlineMath math="A \subset P" />、および元 <InlineMath math="a \in A" /> に対して：
                </p>
                <ol className="list-decimal list-inside space-y-6 mt-4 ml-2">
                    <li>
                        <strong>最大元（Greatest Element）:</strong><br />
                        すべての <InlineMath math="x \in A" /> に対して<BlockMath math="x \leq a" />が成り立つとき、<InlineMath math="a" /> を <InlineMath math="A" /> の<strong>最大元</strong>という。
                    </li>
                    <li>
                        <strong>最小元（Least Element）:</strong><br />
                        すべての <InlineMath math="x \in A" /> に対して<BlockMath math="a \leq x" />が成り立つとき、<InlineMath math="a" /> を <InlineMath math="A" /> の<strong>最小元</strong>という。
                    </li>
                    <li>
                        <strong>極大元（Maximal Element）:</strong><br />
                        <InlineMath math="a \leq x" /> を満たす <InlineMath math="x \in A" /> が <InlineMath math="x = a" /> 以外に存在しないとき、<InlineMath math="a" /> を <InlineMath math="A" /> の<strong>極大元</strong>という。
                    </li>
                    <li>
                        <strong>極小元（Minimal Element）:</strong><br />
                        <InlineMath math="x \leq a" /> を満たす <InlineMath math="x \in A" /> が <InlineMath math="x = a" /> 以外に存在しないとき、<InlineMath math="a" /> を <InlineMath math="A" /> の<strong>極小元</strong>という。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (整除関係での最大元と極大元)">
                <p><InlineMath math="(\mathbb{N}_{>0}, \mid)" /> の部分集合 <InlineMath math="A = \{2, 3, 4, 6\}" /> を考える。<InlineMath math="4" /> の倍数となる <InlineMath math="A" /> の元は <InlineMath math="4" /> のみ、<InlineMath math="6" /> の倍数となる <InlineMath math="A" /> の元は <InlineMath math="6" /> のみであるから、<InlineMath math="4" /> と <InlineMath math="6" /> は極大元である。<InlineMath math="4 \nmid 6" /> かつ <InlineMath math="6 \nmid 4" /> であるから、最大元は存在しない。</p>
                <p className="mt-2">また、<InlineMath math="2" /> を割り切る <InlineMath math="A" /> の元は <InlineMath math="2" /> のみ、<InlineMath math="3" /> を割り切る <InlineMath math="A" /> の元は <InlineMath math="3" /> のみであるから、<InlineMath math="2" /> と <InlineMath math="3" /> は極小元であり、最小元は存在しない。</p>
            </ContentBox>

            <p>
                最大元と極大元の違いを例で見ました。このうち最大元には、存在すれば一意であるという良い性質があります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (最大元の一意性)">
                <p>半順序集合 <InlineMath math="P" /> の部分集合 <InlineMath math="A" /> の最大元は、存在すれば1つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a, a'" /> をともに <InlineMath math="A" /> の最大元とする。<InlineMath math="a'" /> は最大元であるから <InlineMath math="a \le a'" /> であり、<InlineMath math="a" /> は最大元であるから <InlineMath math="a' \le a" /> である。反対称律により <InlineMath math="a = a'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一方、極大元は複数あり得ます。ただし、全順序集合では最大元と極大元が一致します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (全順序集合での極大元)">
                <p>全順序集合 <InlineMath math="P" /> の部分集合 <InlineMath math="A" /> について、<InlineMath math="a \in A" /> が <InlineMath math="A" /> の極大元であることと、<InlineMath math="a" /> が <InlineMath math="A" /> の最大元であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最大元は定義より極大元である。逆に <InlineMath math="a" /> を極大元とし、<InlineMath math="x \in A" /> とする。全順序であるから <InlineMath math="x \le a" /> または <InlineMath math="a \le x" /> である。<InlineMath math="a \le x" /> ならば、極大元の定義により <InlineMath math="x = a" /> であるから、いずれの場合も <InlineMath math="x \le a" /> が成り立つ。したがって <InlineMath math="a" /> は最大元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                全順序集合での様子を、具体例で確かめましょう。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (全順序での確認)">
                <p><InlineMath math="(\mathbb{R}, \le)" /> の部分集合 <InlineMath math="[0, 1]" /> では、<InlineMath math="1" /> が最大元であり極大元でもある。一方 <InlineMath math="[0, 1)" /> には、最大元も極大元も存在しない。実際、任意の <InlineMath math="x \in [0, 1)" /> に対して <InlineMath math="x < (x + 1)/2 \in [0, 1)" /> である。</p>
            </ContentBox>

            <p>
                最大元と極大元の違いは重要なので、次の備考でもう一度整理しておきます。
            </p>

            <ContentBox type="remark" title="最大元と極大元の決定的な違い">
                <p>
                    全順序（一本道の並び）では、最大元と極大元は一致します。しかし、枝分かれがある半順序では状況が異なります。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4 ml-4">
                    <li>
                        <strong>最大元</strong>は、<strong>「すべての元との比較」</strong>を勝ち抜いた唯一の王者です。存在すれば必ず一意です。
                    </li>
                    <li>
                        <strong>極大元</strong>は、<strong>「自分より上がいない」</strong>というどん詰まりの状態です。比較不能な複数の枝がある場合、それぞれの枝の先端がすべて極大元となるため、一つとは限りません。
                    </li>
                </ul>
                <p className="mt-4">
                    例えば、あるグループの包含関係 <InlineMath math="\{ \{1\}, \{2\} \}" /> において、<InlineMath math="\{1\}" /> も <InlineMath math="\{2\}" /> も極大元ですが、どちらも他方を含まないため最大元ではありません。
                </p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>極大元はあるが最大元がない例。赤い <InlineMath math="p" />、<InlineMath math="q" /> は極大元であるが、どちらも他方と比較できないので、最大元ではない。</>}>
                <Fig4_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">上限と下限</h2>

            <p>
                次に、「部分集合の中」ではなく、「外側の世界も含めた境界線」を考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (上界・下界・上限・下限)">
                <p>
                    半順序集合 <InlineMath math="(P, \leq)" /> と、部分集合 <InlineMath math="A \subset P" /> に対して：
                </p>
                <ol className="list-decimal list-inside space-y-6 mt-4 ml-2">
                    <li>
                        <strong>上界（Upper Bound）:</strong><br />
                        元 <InlineMath math="u \in P" /> が、すべての <InlineMath math="x \in A" /> に対して<BlockMath math="x \leq u" />を満たすとき、<InlineMath math="u" /> を <InlineMath math="A" /> の<strong>上界</strong>という。
                    </li>
                    <li>
                        <strong>上限（Supremum / Least Upper Bound）:</strong><br />
                        <InlineMath math="A" /> の上界全体の集合に最小元が存在するとき、それを <InlineMath math="A" /> の<strong>上限</strong>といい、<InlineMath math="\sup A" /> と表す。
                    </li>
                    <li>
                        <strong>下界（Lower Bound）:</strong><br />
                        元 <InlineMath math="l \in P" /> が、すべての <InlineMath math="x \in A" /> に対して<BlockMath math="l \leq x" />を満たすとき、<InlineMath math="l" /> を <InlineMath math="A" /> の<strong>下界</strong>という。
                    </li>
                    <li>
                        <strong>下限（Infimum / Greatest Lower Bound）:</strong><br />
                        <InlineMath math="A" /> の下界全体の集合に最大元が存在するとき、それを <InlineMath math="A" /> の<strong>下限</strong>といい、<InlineMath math="\inf A" /> と表す。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (包含関係での上限と下限)">
                <p><InlineMath math="P = \mathcal{P}(\{1, 2, 3\})" /> に包含関係 <InlineMath math="\subset" /> を入れ、<InlineMath math="A = \{\{1\}, \{2\}\}" /> とする。<InlineMath math="A" /> の上界は <InlineMath math="\{1, 2\}" /> と <InlineMath math="\{1, 2, 3\}" /> であり、このうち最小のものは <InlineMath math="\{1, 2\}" /> であるから、<InlineMath math="\sup A = \{1, 2\}" /> である。<InlineMath math="A" /> の下界は <InlineMath math="\emptyset" /> のみであるから、<InlineMath math="\inf A = \emptyset" /> である。</p>
            </ContentBox>

            <p className="mt-4">
                上限 <InlineMath math="\sup A" /> は「上界のなかで最も小さいもの」です。
                最大元が集合に含まれる「内部の実力者」であるのに対し、上限は「これより上には誰もいない、ギリギリの境界線（ガードレール）」のようなイメージです。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (数直線での例)">
                <p>
                    実数の集合 <InlineMath math="P = \mathbb{R}" /> において、開区間 <InlineMath math="A = (0, 1)" /> を考える。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4 ml-4">
                    <li>
                        <InlineMath math="A" /> に<strong>最大元は存在しない</strong>（<InlineMath math="0.99, 0.999 \dots" /> といくらでも大きな元が <InlineMath math="A" /> の中にあるが、<InlineMath math="1" /> 自身は含まないため）。
                    </li>
                    <li>
                        <InlineMath math="A" /> の上界は <InlineMath math="[1, +\infty)" /> である。
                    </li>
                    <li>
                        その上界の中で最小なものは <InlineMath math="1" /> なので、<strong>上限 <InlineMath math="\sup A = 1" /></strong> となる。
                    </li>
                </ul>
            </ContentBox>

            <p>
                上限・下限についても、基本的な性質を押さえておきましょう。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-3 (上限の基本性質)">
                <p>半順序集合 <InlineMath math="P" /> の部分集合 <InlineMath math="A" /> について次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> の上限は、存在すれば1つである。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> に最大元 <InlineMath math="a" /> が存在するならば、<InlineMath math="\sup A = a" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\sup A \in A" /> ならば、<InlineMath math="\sup A" /> は <InlineMath math="A" /> の最大元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 上限は、上界全体の集合の最小元である。最小元は Proposition 4.2-1 と同様に反対称律から一意である。</p>
                <p className="mt-2">(2) 最大元 <InlineMath math="a" /> は <InlineMath math="A" /> の上界である。また、<InlineMath math="A" /> の任意の上界 <InlineMath math="u" /> は <InlineMath math="a \in A" /> より <InlineMath math="a \le u" /> をみたす。したがって <InlineMath math="a" /> は上界の最小元である。</p>
                <p className="mt-2">(3) <InlineMath math="\sup A" /> は <InlineMath math="A" /> の上界であるから、すべての <InlineMath math="x \in A" /> に対して <InlineMath math="x \le \sup A" /> である。<InlineMath math="\sup A \in A" /> であるから、これは <InlineMath math="\sup A" /> が <InlineMath math="A" /> の最大元であることを意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                上限は常に存在するとは限りません。有理数の集合を考えると、その典型的な例が見えてきます。
            </p>

            <ContentBox type="example" title="Example 4.2-5 (有理数での上限の非存在)">
                <p><InlineMath math="(\mathbb{Q}, \le)" /> の部分集合 <InlineMath math="A = \{q \in \mathbb{Q} \mid q > 0,\ q^2 < 2\}" /> は上限をもたない。上界は <InlineMath math="u^2 > 2" /> をみたす正の有理数 <InlineMath math="u" /> である（<InlineMath math="\sqrt{2}" /> は無理数であるから <InlineMath math="u^2 = 2" /> はない）。そのような <InlineMath math="u" /> に対し <InlineMath math="u' = u/2 + 1/u" /> とおくと、<InlineMath math="u'" /> は有理数であり、<InlineMath math="u' - u = (2 - u^2)/(2u) < 0" />、<InlineMath math="u'^2 - 2 = (u^2 - 2)^2/(4u^2) > 0" /> であるから、<InlineMath math="u'" /> はより小さい上界である。したがって、上界の最小元は存在しない。</p>
            </ContentBox>

            <p>
                この例は、実数の完備性という概念につながります。その意義を、次の備考で述べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="remark" title="完備性と数学の進歩">
                <p>
                    「空でない上に有界な集合は、必ず上限を持つ」という性質を<strong>完備性（Completeness）</strong>といいます。
                    実数 <InlineMath math="\mathbb{R}" /> は完備性を持ちますが、有理数 <InlineMath math="\mathbb{Q}" /> は持ちません（例：<InlineMath math="x^2 < 2" /> を満たす有理数の上限は、有理数の範囲には存在しない）。
                    この境界線の有無が、微分積分を存分に行える実数の世界と、隙間だらけの有理数の世界を分ける決定的な違いとなります。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「上限・下限・最大元・極大元」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「束とブール代数」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>最大元</strong>は誰よりも大きく、<strong>極大元</strong>は自分より大きい奴がいない元である（半順序では一致しない）。</li>
                    <li><strong>上限（sup）</strong>は、上界（上側の境界線）の中でもっとも小さいものであり、必ずしも集合の元である必要はない。</li>
                    <li>実数の持つ「上限が必ず存在する」という性質（完備性）は、現代解析学の土台となっている。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
