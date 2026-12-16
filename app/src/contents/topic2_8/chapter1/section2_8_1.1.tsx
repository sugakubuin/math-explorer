import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BinaryOperationsAndGroupAxioms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                数の足し算、行列の掛け算、写像の合成など、数学には「二つのものを組み合わせて一つのものを作る」操作がたくさん現れます。群論は、こうした操作に共通する性質だけを取り出して調べる分野です。本節では、まず二項演算という言葉を定め、そこに結合律・単位元・逆元という条件を順に加えて、半群、モノイド、群という三段階の代数系を定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二項演算</h2>

            <p>
                足し算は二つの整数から一つの整数を作ります。この「二つの元から一つの元を作る規則」を、集合と写像の言葉で定式化します。写像や直積集合については素朴集合論の用語を使います。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (二項演算)">
                <p>集合 <InlineMath math="G" /> について、写像</p>
                <BlockMath math="G \times G \to G, \quad (a, b) \mapsto a \ast b" />
                <p className="mt-2">を <InlineMath math="G" /> 上の<b>二項演算（binary operation）</b>という。<InlineMath math="a \ast b" /> は <InlineMath math="a \cdot b" /> や <InlineMath math="ab" /> とも書き、加法的な演算では <InlineMath math="a + b" /> と書く。二項演算をもつ集合を<b>代数系</b>といい、<InlineMath math="(G, \ast)" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (二項演算であるものとないもの)">
                <p>(1) 整数の加法 <InlineMath math="+" />、乗法 <InlineMath math="\times" />、減法 <InlineMath math="-" /> は、どれも <InlineMath math="\mathbb{Z}" /> 上の二項演算である。二つの整数の和・積・差はまた整数だからである。</p>
                <p className="mt-2">(2) 正の整数全体を <InlineMath math="\mathbb{N} = \{1, 2, 3, \ldots\}" /> とする。減法は <InlineMath math="\mathbb{N}" /> 上の二項演算ではない。実際 <InlineMath math="1, 2 \in \mathbb{N}" /> であるが <InlineMath math="1 - 2 = -1 \notin \mathbb{N}" /> である。</p>

            </ContentBox>

            <p>
                二項演算であるためには、結果がもとの集合に収まっていなければなりません。この条件を「演算で閉じている」と言い表すこともあります。次に、演算の性質のうちもっとも基本的な二つに名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (結合律と交換律)">
                <p><InlineMath math="G" /> 上の二項演算について、すべての <InlineMath math="a, b, c \in G" /> で</p>
                <BlockMath math="(ab)c = a(bc)" />
                <p className="mt-2">が成り立つとき、演算は<b>結合律（associative law）</b>をみたす、または結合的であるという。すべての <InlineMath math="a, b \in G" /> で</p>
                <BlockMath math="ab = ba" />
                <p className="mt-2">が成り立つとき、演算は<b>交換律（commutative law）</b>をみたす、または可換であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (結合律と交換律の確認)">
                <p>(1) <InlineMath math="\mathbb{Z}" /> の減法は結合律をみたさない。実際</p>
                <BlockMath math="(1 - 2) - 3 = -4, \qquad 1 - (2 - 3) = 2" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{N}" /> 上の演算 <InlineMath math="a \ast b = a^b" /> も結合律をみたさない。実際</p>
                <BlockMath math="(2 \ast 3) \ast 2 = 8^2 = 64, \qquad 2 \ast (3 \ast 2) = 2^9 = 512" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(3) 2 次正方行列の積は結合律をみたすが、交換律はみたさない。具体的な計算は Example 1.2-6 で行う。</p>

            </ContentBox>

            <p>
                結合律が成り立つと、<InlineMath math="(ab)c" /> と <InlineMath math="a(bc)" /> を区別する必要がなくなり、括弧を省いて <InlineMath math="abc" /> と書けます。4 個以上の積についても、括弧のつけ方によらず結果が同じになることが帰納法で示せます。以下ではこの事実を断りなく使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半群とモノイド</h2>

            <p>
                結合律をみたす演算だけを考えることにして、最初の段階の代数系を定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (半群)">
                <p>結合律をみたす二項演算をもつ代数系を<b>半群（semigroup）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (半群の例と非例)">
                <p>(1) <InlineMath math="(\mathbb{N}, +)" /> と <InlineMath math="(\mathbb{N}, \times)" /> はどちらも半群である。整数の加法と乗法は結合律をみたすからである。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}, -)" /> は Example 1.1-2 (1) より結合律をみたさないので、半群ではない。</p>

            </ContentBox>

            <p>
                足し算における <InlineMath math="0" /> や掛け算における <InlineMath math="1" /> は、相手を変えない特別な元です。こうした元を一般に定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-4 (単位元とモノイド)">
                <p>代数系 <InlineMath math="(G, \ast)" /> の元 <InlineMath math="e" /> が、すべての <InlineMath math="a \in G" /> について</p>
                <BlockMath math="ea = ae = a" />
                <p className="mt-2">をみたすとき、<InlineMath math="e" /> を<b>単位元（identity element）</b>という。単位元は <InlineMath math="1" /> とも書き、加法的な演算では <InlineMath math="0" /> と書く。単位元をもつ半群を<b>モノイド（monoid）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (モノイドの例と非例)">
                <p>(1) <InlineMath math="(\mathbb{N}, +)" /> はモノイドではない。<InlineMath math="e \in \mathbb{N}" /> が単位元なら <InlineMath math="1 + e = 1" /> となるが、<InlineMath math="e \geq 1" /> なので <InlineMath math="1 + e \geq 2" /> であり矛盾する。</p>
                <p className="mt-2">(2) <InlineMath math="0" /> を加えた <InlineMath math="\mathbb{Z}_{\geq 0} = \{0, 1, 2, \ldots\}" /> では、<InlineMath math="(\mathbb{Z}_{\geq 0}, +)" /> は <InlineMath math="0" /> を単位元とするモノイドである。</p>
                <p className="mt-2">(3) <InlineMath math="(\mathbb{N}, \times)" /> は <InlineMath math="1" /> を単位元とするモノイドである。</p>
                <p className="mt-2">(4) 集合 <InlineMath math="X" /> から <InlineMath math="X" /> への写像全体は、写像の合成について恒等写像 <InlineMath math="\mathrm{id}_X" /> を単位元とするモノイドである。写像の合成が結合律をみたすことは素朴集合論で確かめた。</p>

            </ContentBox>

            <p>
                単位元があれば、「掛けると単位元になる相手」を考えることができます。これが群の定義の最後の条件です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">群の公理</h2>

            <p>
                足し算では <InlineMath math="a" /> に <InlineMath math="-a" /> を足すと <InlineMath math="0" /> に戻り、<InlineMath math="0" /> でない数の掛け算では <InlineMath math="a" /> に <InlineMath math="1/a" /> を掛けると <InlineMath math="1" /> に戻ります。このように、どの元にも「打ち消す相手」がある代数系が群です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-5 (逆元と群)">
                <p><InlineMath math="(G, \ast)" /> をモノイドとし、その単位元を <InlineMath math="e" /> とする。<InlineMath math="a \in G" /> に対して</p>
                <BlockMath math="ab = ba = e" />
                <p className="mt-2">となる <InlineMath math="b \in G" /> を <InlineMath math="a" /> の<b>逆元（inverse element）</b>といい、<InlineMath math="a^{-1}" /> と書く。加法的な演算では <InlineMath math="-a" /> と書く。モノイドであって、すべての元が逆元をもつものを<b>群（group）</b>という。すなわち、群とは次の 3 条件（群の公理）をみたす代数系である。</p>
                <p className="mt-2">(G1) 結合律：すべての <InlineMath math="a, b, c \in G" /> で <InlineMath math="(ab)c = a(bc)" /> が成り立つ。</p>
                <p className="mt-2">(G2) 単位元の存在：すべての <InlineMath math="a \in G" /> で <InlineMath math="ea = ae = a" /> となる <InlineMath math="e \in G" /> がある。</p>
                <p className="mt-2">(G3) 逆元の存在：各 <InlineMath math="a \in G" /> に対して <InlineMath math="aa^{-1} = a^{-1}a = e" /> となる <InlineMath math="a^{-1} \in G" /> がある。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (群の例と非例)">
                <p>(1) <InlineMath math="(\mathbb{Z}, +)" /> は群である。整数の加法は結合的で、<InlineMath math="0" /> が単位元、<InlineMath math="a" /> の逆元は <InlineMath math="-a" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}, \times)" /> は <InlineMath math="1" /> を単位元とするモノイドだが、群ではない。<InlineMath math="2b = 1" /> となる整数 <InlineMath math="b" /> が存在しないので、<InlineMath math="2" /> は逆元をもたない。</p>
                <p className="mt-2">(3) <InlineMath math="0" /> でない有理数全体 <InlineMath math="\mathbb{Q} \setminus \{0\}" /> は乗法について群である。<InlineMath math="0" /> でない有理数の積は <InlineMath math="0" /> でなく、単位元は <InlineMath math="1" />、<InlineMath math="a" /> の逆元は <InlineMath math="1/a" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="(\mathbb{Z}_{\geq 0}, +)" /> はモノイドだが群ではない。<InlineMath math="1 + b = 0" /> となる <InlineMath math="b \in \mathbb{Z}_{\geq 0}" /> が存在しない。</p>

            </ContentBox>

            <p>
                群の大きさを表す量として、元の個数を考えます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-6 (群の位数)">
                <p>群 <InlineMath math="G" /> の元の個数を <InlineMath math="G" /> の<b>位数（order）</b>といい、<InlineMath math="|G|" /> または <InlineMath math="\#G" /> と書く。位数が有限の群を<b>有限群（finite group）</b>、無限の群を<b>無限群（infinite group）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-6 (位数の例)">
                <p>(1) 1 元からなる集合 <InlineMath math="\{e\}" /> に <InlineMath math="ee = e" /> と演算を定めると群になる。これを<b>自明な群（trivial group）</b>という。位数は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="G = \{1, -1\}" /> に数の乗法を考える。<InlineMath math="1 \cdot 1 = 1" />、<InlineMath math="1 \cdot (-1) = (-1) \cdot 1 = -1" />、<InlineMath math="(-1) \cdot (-1) = 1" /> より、積は <InlineMath math="G" /> に収まる。結合律は数の乗法から従い、<InlineMath math="1" /> が単位元、<InlineMath math="1" /> と <InlineMath math="-1" /> の逆元はどちらも自分自身である。したがって <InlineMath math="G" /> は位数 <InlineMath math="2" /> の群である。</p>
                <p className="mt-2">(3) <InlineMath math="(\mathbb{Z}, +)" /> は無限群である。</p>

            </ContentBox>

            <p>
                群の公理 (G2)、(G3) では、単位元と逆元が左右どちらから掛けても働くことを要求しました。実はこの要求は少し強めに見積もったもので、片側だけを仮定しても同じ概念になります。
            </p>

            <ContentBox type="remark" title="公理を弱めた定義">
                <p>結合律に加えて「すべての <InlineMath math="a" /> で <InlineMath math="ea = a" /> となる <InlineMath math="e" />（左単位元）があり、各 <InlineMath math="a" /> に <InlineMath math="ba = e" /> となる <InlineMath math="b" />（左逆元）がある」ことだけを仮定しても、その <InlineMath math="e" /> と <InlineMath math="b" /> は自動的に右からも働くことが示せます。ただし、「左単位元と右逆元」のように左右を混ぜた仮定では群にならない例があります。本サイトでは、扱いやすさを優先して両側の条件で群を定義しています。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「二項演算と代数系」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「群の具体例」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>集合 <InlineMath math="G" /> 上の二項演算とは写像 <InlineMath math="G \times G \to G" /> であり、結合律をみたせば半群、さらに単位元をもてばモノイドという。</li>
                    <li>モノイドのすべての元が逆元をもつとき群という。群の公理は結合律・単位元の存在・逆元の存在の 3 条件である。</li>
                    <li>群の元の個数を位数 <InlineMath math="|G|" /> といい、有限群と無限群に分かれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
