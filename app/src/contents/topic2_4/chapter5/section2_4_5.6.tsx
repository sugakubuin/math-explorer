import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContinuumHypothesis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「自然数」と「実数」――この2つの無限の間には、果たして別のサイズの無限が存在するのでしょうか？
                この章の最後を飾るのは、集合論において最も魅惑的で、かつ数学の枠組みそのものに問いを投げかけるテーマ、<strong>連続体仮説</strong>です。
                実数の濃度の正体と、人類が「無限の階段」をどこまで解明できたのかを概観しましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続体濃度</h2>

            <p>
                実数全体の集合 <InlineMath math="\mathbb{R}" /> の濃度を、<strong>連続体濃度（Power of the Continuum）</strong>と呼び、ドイツ文字の <InlineMath math="\mathfrak{c}" /> で表すのが慣習です。
            </p>

            <ContentBox type="definition" title="Definition 5.6-1 (連続体濃度)">
                <p>
                    実数集合 <InlineMath math="\mathbb{R}" /> の濃度を <InlineMath math="\mathfrak{c}" /> と書く。
                    これまでの議論より、次が成り立つ：
                </p>
                <BlockMath math="\mathfrak{c} = 2^{\aleph_0}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-1 (区間の濃度)">
                <p><InlineMath math="\varphi(x) = \tan(\pi(x - 1/2))" /> は、<InlineMath math="(0, 1)" /> から <InlineMath math="\mathbb{R}" /> への全単射である。したがって <InlineMath math="|(0, 1)| = \mathfrak{c}" /> である。同様に、実数 <InlineMath math="a < b" /> に対し、<InlineMath math="x \mapsto a + (b - a)x" /> により <InlineMath math="(a, b) \sim (0, 1)" /> であるから、すべての開区間の濃度は <InlineMath math="\mathfrak{c}" /> である。</p>
            </ContentBox>

            <p>
                実数全体の濃度は、可算集合のべき集合の濃度と一致します。これにより、連続体濃度を <InlineMath math="2^{\aleph_0}" /> と表すことができます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (連続体濃度とべき集合)">
                <BlockMath math="|\mathbb{R}| = |\mathcal{P}(\mathbb{N})| = 2^{\aleph_0}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\mathcal{P}(\mathbb{N})| = 2^{\aleph_0}" /> は Proposition 5.1-4 による。<InlineMath math="|\mathbb{R}| \le |\mathcal{P}(\mathbb{Q})|" /> と <InlineMath math="|\mathcal{P}(\mathbb{N})| \le |\mathbb{R}|" /> を示し、ベルンシュタインの定理を用いる。</p>
                <p className="mt-2"><InlineMath math="x \in \mathbb{R}" /> に</p>
                <BlockMath math="\{q \in \mathbb{Q} \mid q < x\} \in \mathcal{P}(\mathbb{Q})" />
                <p className="mt-2">を対応させる写像は単射である。実際、<InlineMath math="x < y" /> ならば <InlineMath math="x < q < y" /> となる有理数 <InlineMath math="q" /> があり、<InlineMath math="q" /> は <InlineMath math="y" /> の集合には属するが <InlineMath math="x" /> の集合には属さない。<InlineMath math="\mathbb{Q} \sim \mathbb{N}" /> より</p>
                <BlockMath math="\mathcal{P}(\mathbb{Q}) \sim \mathcal{P}(\mathbb{N})" />
                <p className="mt-2">であるから、<InlineMath math="|\mathbb{R}| \le |\mathcal{P}(\mathbb{N})|" /> である。</p>
                <p className="mt-2"><InlineMath math="X \subset \mathbb{N}" /> に対し、<InlineMath math="X" /> に属する <InlineMath math="n" /> について <InlineMath math="d_n = 1" />、そうでない <InlineMath math="n" /> について <InlineMath math="d_n = 0" /> とおき、<InlineMath math="f(X) = 0.d_1d_2d_3\dots" /> と定める。<InlineMath math="X \ne Y" /> とし、最初に異なる位置を <InlineMath math="n" /> とすると、<InlineMath math="f(X) - f(Y)" /> の絶対値は</p>
                <BlockMath math="10^{-n} - \sum_{k > n}10^{-k} = 10^{-n} \cdot 8/9 > 0" />
                <p className="mt-2">以上であるから、<InlineMath math="f" /> は単射である。したがって <InlineMath math="|\mathcal{P}(\mathbb{N})| \le |\mathbb{R}|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明で使った対応を、具体的な部分集合で見てみましょう。
            </p>

            <ContentBox type="example" title="Example 5.6-2 (特性関数と小数展開)">
                <p><InlineMath math="X = \{1, 3\}" /> とすると、<InlineMath math="d_1 = 1" />、<InlineMath math="d_2 = 0" />、<InlineMath math="d_3 = 1" /> であり、<InlineMath math="f(X) = 0.101000\dots = 0.101" /> である。一方、<InlineMath math="Y = \{1, 2\}" /> では <InlineMath math="f(Y) = 0.110" /> であり、<InlineMath math="X \ne Y" /> に対して <InlineMath math="f(X) \ne f(Y)" /> である。</p>
            </ContentBox>

            <p className="mt-4">
                §5.4 のカントールの定理により、<InlineMath math="\aleph_0 < \mathfrak{c}" /> であることは保証されています。
                つまり、連続体濃度は可算無限よりも「真に大きい」無限です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続体仮説</h2>

            <p>
                ここで自然に湧き上がる疑問が、「<InlineMath math="\aleph_0" /> と <InlineMath math="\mathfrak{c}" /> の中間に位置する濃度はあるのか？」という問いです。
            </p>

            <ContentBox type="definition" title="Definition 5.6-2 (連続体仮説（Continuum hypothesis, CH）)">
                <p><InlineMath math="\aleph_0 < \mathfrak{a} < \mathfrak{c}" /> をみたす濃度 <InlineMath math="\mathfrak{a}" /> は存在しない、という主張を連続体仮説という。すなわち、実数の無限部分集合の濃度は <InlineMath math="\aleph_0" /> か <InlineMath math="\mathfrak{c}" /> のどちらかであるという主張である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-3 (実数の部分集合の濃度)">
                <p>実数の部分集合の濃度を調べる。<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\aleph_0" /> であり（Theorem 5.2-2）、開区間 <InlineMath math="(a, b)" /> と <InlineMath math="\mathbb{R}" /> は <InlineMath math="\mathfrak{c}" /> である。連続体仮説は、これらのほかに中間の濃度をもつ実数の部分集合が存在しないことを主張する。</p>
            </ContentBox>

            <p>
                連続体仮説が問うているのは、まさにこの例で見た状況です。この問いが数学にとって何を意味するのかを、次の備考で述べます。
            </p>

            <ContentBox type="remark" title="連続体仮説の独立性">
                <p>連続体仮説は、カントール自身が生涯をかけて証明しようと試みた難問でした。20世紀に入り、ZFC 公理系において、クルト・ゲーデル（1940年）は連続体仮説を仮定しても矛盾が生じないことを、ポール・コーエン（1963年）は連続体仮説の否定を仮定しても矛盾が生じないことを示しました。すなわち、連続体仮説は ZFC 公理系から証明も反証もできません。これを「公理系から独立している」といいます。</p>
                <p className="mt-2">これは、「正しいか間違いかが定まっていない」ということではなく、現在私たちが選んでいる公理が、この問題を決定するには不十分であることを示しています。この結果の証明には強制法などの数理論理学の手法が必要であり、詳細は数理論理学を参照してください。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                この節では「連続体濃度と連続体仮説」を学びました。大切な点を次に整理します。次の第6章では「選択公理」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実数集合 <InlineMath math="\mathbb{R}" /> の濃度は<strong>連続体濃度</strong> <InlineMath math="\mathfrak{c}" /> と呼ばれ、<InlineMath math="2^{\aleph_0}" /> に等しい。</li>
                    <li><strong>連続体仮説 (CH)</strong> は、可算濃度と連続体濃度の間に中間的な濃度は存在しないという主張である。</li>
                    <li>連続体仮説は ZFC 公理系から<strong>独立</strong>しており、証明も反証もできないことがゲーデルとコーエンによって示された。</li>
                    <li>数学の公理系には、それ自身の枠組みだけでは解決できない問題が存在するという「限界」が、無限の濃度の世界でも示されている。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
