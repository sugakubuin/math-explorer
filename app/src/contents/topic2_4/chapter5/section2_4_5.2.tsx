import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1, Fig5_2_2 } from '../figures/Figures';

export default function CountableSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                無限集合の中でも、最も基本的で「数えることができる」サイズのものを<strong>可算集合</strong>と呼びます。
                自然数の集合 <InlineMath math="\mathbb{N}" /> と同じ濃度を持つこれらの集合は、一見すると大きさが異なるように見えても、数学的にはすべて同じ「無限のレベル」に属しています。
                このセクションでは、可算集合の定義と、驚くほど多くの集合が可算であることを証明していきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可算集合の定義</h2>

            <p>
                「可算」という言葉には、有限である場合と、自然数と同じ無限である場合の2通りが含まれることがあります。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (可算無限・可算集合)">
                <ol className="list-decimal list-inside space-y-4 mt-2 ml-2">
                    <li>
                        集合 <InlineMath math="A" /> が自然数全体の集合 <InlineMath math="\mathbb{N}" /> と対等であるとき、<InlineMath math="A" /> は<strong>可算無限（Countably Infinite）</strong>であるといい、その濃度を <InlineMath math="\aleph_0" />（アレフ・ゼロ）と表す。
                    </li>
                    <li>
                        有限集合または可算無限集合である集合を、まとめて<strong>可算集合（Countable Set）</strong>という。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (可算無限集合の例)">
                <p><InlineMath math="\mathbb{N}_{>0}" /> は <InlineMath math="n \mapsto n + 1" /> により <InlineMath math="\mathbb{N}" /> と対等である。平方数全体 <InlineMath math="\{0, 1, 4, 9, \dots\}" /> は <InlineMath math="n \mapsto n^2" /> により <InlineMath math="\mathbb{N}" /> と対等である。いずれも可算無限であり、濃度は <InlineMath math="\aleph_0" /> である。有限集合 <InlineMath math="\{1, 2, 3\}" /> は可算集合であるが、可算無限ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可算集合の例と性質</h2>

            <p>
                「無限に無限を足しても、やはり可算である」という事実は、直感に反する面白い結果を多く含んでいます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (可算性の判定と部分集合)">
                <p>(1) 空でない集合 <InlineMath math="A" /> が可算であることと、<InlineMath math="\mathbb{N}" /> から <InlineMath math="A" /> への全射が存在することは同値である。</p>
                <p className="mt-2">(2) 可算集合の部分集合は、可算集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A" /> が可算ならば、有限のとき <InlineMath math="A = \{a_0, \dots, a_{k}\}" /> に対して <InlineMath math="n \mapsto a_{\min(n, k)}" /> が、可算無限のとき全単射が、それぞれ全射を与える。逆に全射 <InlineMath math="f \colon \mathbb{N} \to A" /> があるとき、<InlineMath math="a \in A" /> に対して <InlineMath math="f(n) = a" /> をみたす最小の自然数 <InlineMath math="n" /> を <InlineMath math="h(a)" /> とすると、<InlineMath math="h \colon A \to \mathbb{N}" /> は単射である。したがって <InlineMath math="A" /> は <InlineMath math="\mathbb{N}" /> の部分集合と対等になり、</p>
                <p className="mt-2">(2) の <InlineMath math="\mathbb{N}" /> の部分集合に対する主張から、<InlineMath math="A" /> は有限または可算無限である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{N}" /> の部分集合 <InlineMath math="S" /> が無限ならば、<InlineMath math="S" /> の最小元 <InlineMath math="s_0" />、<InlineMath math="S \setminus \{s_0\}" /> の最小元 <InlineMath math="s_1" />、<InlineMath math="\dots" /> と順に並べることで、<InlineMath math="S" /> から <InlineMath math="\mathbb{N}" /> への全単射 <InlineMath math="n \mapsto s_n" /> が得られる（<InlineMath math="\mathbb{N}" /> の整列性、Theorem 4.4-1 の前提による）。有限ならば可算である。一般の可算集合 <InlineMath math="A" /> とその部分集合 <InlineMath math="B" /> については、<InlineMath math="A" /> が <InlineMath math="\mathbb{N}" /> の部分集合と対等であるので、<InlineMath math="B" /> は <InlineMath math="\mathbb{N}" /> の部分集合と対等になり、可算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                整数全体が可算であることを、番号の付け方を具体的に与えて確かめましょう。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (整数の可算性)">
                <p><InlineMath math="g \colon \mathbb{N} \to \mathbb{Z}" /> を、<InlineMath math="n = 2k" /> のとき <InlineMath math="g(n) = -k" />、<InlineMath math="n = 2k - 1" /> のとき <InlineMath math="g(n) = k" /> で定める。<InlineMath math="g(0) = 0" />、<InlineMath math="g(1) = 1" />、<InlineMath math="g(2) = -1" />、<InlineMath math="g(3) = 2" />、<InlineMath math="g(4) = -2" /> であり、すべての整数が1回ずつ現れる全単射である。したがって <InlineMath math="|\mathbb{Z}| = \aleph_0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>整数の数え上げ。<InlineMath math="0,1,-1,2,-2,\ldots" /> の順に並べると、<InlineMath math="\mathbb{N}" /> から <InlineMath math="\mathbb{Z}" /> への全単射 <InlineMath math="g" /> が得られる。</>}>
                <Fig5_2_2 />
            </Figure>

            <p>
                整数全体が可算であるなら、平面上の格子点のような2次元の集まりはどうでしょうか。実は、自然数の組全体もまた可算です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (自然数の直積の可算性)">
                <p><InlineMath math="\mathbb{N} \times \mathbb{N}" /> は可算無限集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <BlockMath math="\varphi \colon \mathbb{N} \times \mathbb{N} \to \mathbb{N}" />
                <p>を <InlineMath math="\varphi(m, n) = 2^m(2n + 1) - 1" /> で定める。任意の正の整数 <InlineMath math="N + 1" /> は、<InlineMath math="2" /> の冪と奇数の積 <InlineMath math="2^m(2n + 1)" /> としてただ1通りに表せるので、<InlineMath math="\varphi" /> は全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この対応で、実際にいくつかの組に番号が割り当てられる様子を見てみましょう。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (対応の計算)">
                <p><InlineMath math="\varphi(0, 0) = 1 \cdot 1 - 1 = 0" />、<InlineMath math="\varphi(1, 0) = 2 \cdot 1 - 1 = 1" />、<InlineMath math="\varphi(0, 1) = 1 \cdot 3 - 1 = 2" />、<InlineMath math="\varphi(2, 0) = 4 \cdot 1 - 1 = 3" />、<InlineMath math="\varphi(1, 1) = 2 \cdot 3 - 1 = 5" /> である。これにより、<InlineMath math="\mathbb{N} \times \mathbb{N}" /> の元が自然数の番号を一つずつ受け取る。</p>
            </ContentBox>

            <Figure label="Figure 5.2-2" caption={<><InlineMath math="2^a(2b+1)-1" /> による <InlineMath math="\mathbb{N}\times\mathbb{N}" /> の番号づけ。格子点 <InlineMath math="(a,b)" /> に、すべて異なる自然数が付く。</>}>
                <Fig5_2_1 />
            </Figure>

            <p>
                自然数の直積が可算であることを利用して、有理数全体が可算であることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (有理数の可算性)">
                <p>有理数全体の集合 <InlineMath math="\mathbb{Q}" /> は可算無限集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{Z} \times (\mathbb{Z} \setminus \{0\})" /> は <InlineMath math="\mathbb{Z} \times \mathbb{Z}" /> の部分集合であり、<InlineMath math="\mathbb{Z} \sim \mathbb{N}" /> より</p>
                <BlockMath math="\mathbb{Z} \times \mathbb{Z} \sim \mathbb{N} \times \mathbb{N}" />
                <p className="mt-2">は可算である。したがって Proposition 5.2-1</p>
                <p className="mt-2">(2) により <InlineMath math="\mathbb{Z} \times (\mathbb{Z} \setminus \{0\})" /> は可算である。<InlineMath math="(p, q) \mapsto p/q" /> はこの集合から <InlineMath math="\mathbb{Q}" /> への全射であるから、Proposition 5.2-1</p>
                <p className="mt-2">(1) により <InlineMath math="\mathbb{Q}" /> は可算である。<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{N}" /> を含むので無限集合であり、可算無限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                有理数を数え上げる様子を、具体的に見てみましょう。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (有理数の列挙)">
                <p><InlineMath math="(p, q) \mapsto p/q" /> では、<InlineMath math="(1, 2)" />、<InlineMath math="(2, 4)" />、<InlineMath math="(-3, -6)" /> はすべて <InlineMath math="1/2" /> に写される。同じ有理数が複数回現れるが、全射であれば Proposition 5.2-1 により可算性が従うので、重複を除く必要はない。</p>
            </ContentBox>

            <p>
                有理数の可算性は、より一般的な事実の特別な場合です。可算個の可算集合を合併しても、可算集合のままです。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (可算個の可算集合の和集合)">
                <p>各 <InlineMath math="n \in \mathbb{N}" /> に対して <InlineMath math="A_n" /> が可算集合ならば、<InlineMath math="\displaystyle \bigcup_{n \in \mathbb{N}} A_n" /> も可算集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>簡単のため各 <InlineMath math="A_n" /> は空でないとする。各 <InlineMath math="n" /> について全射 <InlineMath math="f_n \colon \mathbb{N} \to A_n" /> を選ぶ（可算個の選択であり、§6.1 で扱う選択公理の弱い形を用いる）。</p>
                <BlockMath math="F \colon \mathbb{N} \times \mathbb{N} \to \bigcup A_n" />
                <p className="mt-2">を <InlineMath math="F(n, k) = f_n(k)" /> で定めると、<InlineMath math="F" /> は全射である。Theorem 5.2-1 により <InlineMath math="\mathbb{N} \times \mathbb{N} \sim \mathbb{N}" /> であるから、<InlineMath math="\mathbb{N}" /> から <InlineMath math="\bigcup A_n" /> への全射が得られ、Proposition 5.2-1 (1) により可算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を、有理数に適用してみましょう。
            </p>

            <ContentBox type="example" title="Example 5.2-5 (有理数の別の表示)">
                <p><InlineMath math="n \ge 1" /> に対して <InlineMath math="A_n = \{k/n \mid k \in \mathbb{Z}\}" /> は <InlineMath math="\mathbb{Z}" /> と対等であるから可算である。和集合 <InlineMath math="\displaystyle \bigcup_{n \ge 1} A_n" /> は、分母が <InlineMath math="n" /> の分数全体を集めたものであり <InlineMath math="\mathbb{Q}" /> に等しい。したがって命題からも <InlineMath math="\mathbb{Q}" /> が可算であることが従う。</p>
            </ContentBox>

            <p>
                可算性は、数の分類にも使えます。次の備考では、代数的数に注目します。
            </p>

            <ContentBox type="remark" title="代数的数の可算性">
                <p>整数係数の多項式全体は、係数の有限列の集合として可算です。各多項式は根を有限個しかもたないので、整数係数の多項式の根として表される代数的数全体も、可算個の有限集合の和集合として可算になります。したがって、非可算である実数の大部分は代数的数ではありません。</p>
            </ContentBox>

            <p>
                可算無限集合の不思議な性質を、日常のたとえで体験できる有名な話を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="remark" title="ヒルベルトの無限ホテル">
                <p>
                    数学者ダフィット・ヒルベルトは、可算無限の面白さを教えるために「無限ホテル」の例え話をしました。
                    満室のホテルに新しい客が一人やってきても、1番部屋の客を2番へ、2番を3番へと一つずつずらしてもらうことで、1番部屋を空けることができます。
                    同様に、無限人の新しい客や、無限台のバスに乗った無限人の客さえも、部屋の番号を工夫して「ずらす」ことで全員が宿泊可能です。
                    「可算無限」とは、このように<strong>「いくら追加しても、工夫次第で元の番号札に収まってしまう」</strong>ような、粘り強いサイズなのです。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「可算集合の例と証明」を学びました。大切な点を次に整理します。続く §5.3 では「カントールの対角線論法」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>可算無限</strong>（濃度 <InlineMath math="\aleph_0" />）は、自然数と対等な「数えられる無限」である。</li>
                    <li>整数や有理数は、直感に反して自然数と同じ「可算無限」というサイズに収まる。</li>
                    <li>可算集合の有限および可算個の合併は、再び可算集合となる。</li>
                    <li>「無限ホテル」に見られるように、可算無限は有限個や無限個の追加に対して非常に柔軟である。</li>
                    <li><InlineMath math="\mathbb{N} \times \mathbb{N}" />、<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}" /> はいずれも可算無限であり、可算個の可算集合の和集合は可算である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
