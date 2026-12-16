import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BernsteinTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「<InlineMath math="A" /> から <InlineMath math="B" /> への単射があり、<InlineMath math="B" /> から <InlineMath math="A" /> への単射があれば、<InlineMath math="A" /> と <InlineMath math="B" /> は対等（全単射が存在する）である」
                ――この事実は、濃度の大小関係が私たちが慣れ親しんだ順序関係のように振る舞うために不可欠なものです。
                このセクションでは、集合論における最も強力な武器の一つである<strong>ベルンシュタインの定理</strong>を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張と重要性</h2>

            <p>
                通常の等式で言えば「<InlineMath math="x \leq y" /> かつ <InlineMath math="y \leq x" /> ならば <InlineMath math="x = y" />」に相当する性質です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (シュレーダー＝ベルンシュタインの定理)">
                <p>
                    2つの集合 <InlineMath math="A, B" /> について、
                    単射 <InlineMath math="f \colon A \to B" /> と単射 <InlineMath math="g \colon B \to A" /> が存在するならば、
                    <InlineMath math="A" /> と <InlineMath math="B" /> は対等である（<InlineMath math="|A| = |B|" />）。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_0 = A \setminus g(B)" />、<InlineMath math="C_{n+1} = g(f(C_n))" /> とおき、<InlineMath math="\displaystyle C = \bigcup_{n \ge 0} C_n" /> とする。写像 <InlineMath math="h \colon A \to B" /> を、<InlineMath math="x \in C" /> のとき <InlineMath math="h(x) = f(x)" />、<InlineMath math="x \notin C" /> のとき <InlineMath math="h(x) = g^{-1}(x)" /> で定める。<InlineMath math="x \notin C" /> ならば <InlineMath math="x \notin C_0" /> より <InlineMath math="x \in g(B)" /> であり、<InlineMath math="g" /> が単射であるから <InlineMath math="g^{-1}(x)" /> がただ1つ定まる。</p>
                <p className="mt-2">単射性：<InlineMath math="h(x) = h(y)" /> とする。<InlineMath math="x, y \in C" /> のとき <InlineMath math="f(x) = f(y)" /> より <InlineMath math="x = y" /> である。<InlineMath math="x, y \notin C" /> のとき <InlineMath math="g^{-1}(x) = g^{-1}(y)" /> より <InlineMath math="x = y" /> である。<InlineMath math="x \in C" />、<InlineMath math="y \notin C" /> とすると、<InlineMath math="f(x) = g^{-1}(y)" /> より <InlineMath math="y = g(f(x))" /> である。<InlineMath math="x \in C_n" /> であれば <InlineMath math="y \in C_{n+1} \subset C" /> となり、<InlineMath math="y \notin C" /> に反する。</p>
                <p className="mt-2">全射性：<InlineMath math="b \in B" /> とする。<InlineMath math="g(b) \notin C" /> ならば、<InlineMath math="h(g(b)) = g^{-1}(g(b)) = b" /> である。<InlineMath math="g(b) \in C" /> ならば、<InlineMath math="g(b) \in C_n" /> となる <InlineMath math="n" /> がある。<InlineMath math="g(b) \in g(B)" /> より <InlineMath math="g(b) \notin C_0" /> であるから <InlineMath math="n \ge 1" /> であり、<InlineMath math="g(b) \in g(f(C_{n-1}))" /> である。よって <InlineMath math="x \in C_{n-1}" /> で <InlineMath math="g(b) = g(f(x))" /> となるものがあり、<InlineMath math="g" /> の単射性により <InlineMath math="b = f(x)" /> である。<InlineMath math="x \in C" /> であるから <InlineMath math="h(x) = f(x) = b" /> である。</p>
                <p className="mt-2">したがって <InlineMath math="h" /> は全単射であり、<InlineMath math="A \sim B" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="mt-4">
                この定理がなぜ強力かというと、<strong>「全単射（ぴったりの対応）」を直接作らなくても、2つの「単射（埋め込み）」を見つけるだけで「同じ大きさ」だと言い切れる</strong>からです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">具体例：定理の威力</h2>

            <p>
                全単射を直接作るのが難しいケースで、この定理は真価を発揮します。
            </p>

            <ContentBox type="example" title="Example 5.5-1 (閉区間と開区間の対等性)">
                <p>
                    閉区間 <InlineMath math="I = [0, 1]" /> と開区間 <InlineMath math="J = (0, 1)" /> が対等であることを示しましょう。
                </p>
                <ul className="list-disc list-inside space-y-4 mt-4 ml-4">
                    <li>
                        <strong>単射 <InlineMath math="J \to I" />:</strong> 包含写像 <InlineMath math="x \mapsto x" /> は明らかに単射。
                    </li>
                    <li>
                        <strong>単射 <InlineMath math="I \to J" />:</strong> 例えば <InlineMath math="x \mapsto \frac{1}{2}x + \frac{1}{4}" /> とすれば、<InlineMath math="[0, 1]" /> を <InlineMath math="[1/4, 3/4]" /> へ縮小して埋め込めるので単射。
                    </li>
                </ul>
                <p className="mt-4">
                    ベルンシュタインの定理により、これら2つの区間は対等、つまり <InlineMath math="|[0, 1]| = |(0, 1)|" /> であることが結論づけられる。
                    端点を含むか含まないかは、無限集合の濃度という観点からは影響を与えない。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 (実数全体と開区間の対等性)">
                <p>包含写像 <InlineMath math="(0, 1) \hookrightarrow \mathbb{R}" /> は単射であり、<InlineMath math="x \mapsto 1/2 + \arctan(x)/\pi" /> は <InlineMath math="\mathbb{R}" /> から <InlineMath math="(0, 1)" /> への単射である（<InlineMath math="\arctan x \in (-\pi/2, \pi/2)" /> であるから値は <InlineMath math="(0, 1)" /> に入り、<InlineMath math="\arctan" /> は単射である）。ベルンシュタインの定理により <InlineMath math="\mathbb{R} \sim (0, 1)" /> である。</p>
            </ContentBox>

            <p>
                ベルンシュタインの定理によって、濃度の大小に反対称性が成り立つことが分かりました。では、任意の2つの集合の濃度は、必ず比べられるのでしょうか。次の備考でこの問いに触れます。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="remark" title="全比較可能性と選択公理">
                <p>
                    「どんな2つの濃度も必ず一方が他方以下である（比較可能である）」という性質（<InlineMath math="|A| \leq |B|" /> または <InlineMath math="|B| \leq |A|" />）も重要です。
                    実は、この「濃度の比較可能性」は、集合論の強力な公理である<strong>「選択公理」</strong>と論理的に同値であることが知られています。
                    ベルンシュタインの定理自体は選択公理を使わずに証明できますが、濃度の世界を完全に順序立てるには、選択公理というさらなる一歩が必要になります。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ベルンシュタインの定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.6 では「連続体濃度と連続体仮説」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ベルンシュタインの定理</strong>は、互いに単射が存在すれば対等であることを保証する。</li>
                    <li>この定理により、複雑な全単射を作ることなく、単純な埋め込み（単射）だけで濃度の一致を示せる。</li>
                    <li>代表的な応用として、端点の有無が異なる区間同士の濃度の一致などが示される。</li>
                    <li>濃度の順序関係に「反対称律」を与え、数としての扱いを正当化する極めて重要な定理である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
