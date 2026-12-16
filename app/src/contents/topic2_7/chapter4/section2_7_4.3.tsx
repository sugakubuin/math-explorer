import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InverseExistenceCondition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.2 で剰余環 <InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> には足し算・引き算・掛け算があることを見ました。本節では割り算、すなわち掛けると <InlineMath math="\overline{1}" /> になる逆元を考えます。逆元をもつための条件は <InlineMath math="\gcd(a, m) = 1" /> であり、その計算には §2.3 の拡張ユークリッド法が使えます。さらに、法が素数のときには <InlineMath math="0" /> 以外のすべての元が逆元をもつことを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">乗法の逆元</h2>

            <p>
                有理数の世界では、<InlineMath math="0" /> でない数 <InlineMath math="a" /> には <InlineMath math="a \times (1/a) = 1" /> となる逆数があります。剰余環で同じ役割をするものを考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (乗法の逆元)">
                <p><InlineMath math="m \geq 2" /> とし、<InlineMath math="\overline{a} \in \mathbb{Z}/m\mathbb{Z}" /> とする。<InlineMath math="\overline{a} \cdot \overline{x} = \overline{1}" /> となる <InlineMath math="\overline{x} \in \mathbb{Z}/m\mathbb{Z}" /> を、<InlineMath math="\overline{a}" /> の<b>乗法の逆元（inverse）</b>といい、<InlineMath math="\overline{a}^{-1}" /> と書く。整数の言葉では <InlineMath math="ax \equiv 1 \pmod{m}" /> となる <InlineMath math="x" /> のことであり、<InlineMath math="a^{-1} \bmod m" /> とも書く。逆元をもつ元を<b>可逆元（unit）</b>または<b>単元</b>といい、可逆元全体の集合を <InlineMath math="(\mathbb{Z}/m\mathbb{Z})^\times" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-1 (<InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> の逆元)</span>}>
                <p><InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> で、<InlineMath math="1 \times 1 = 1" />、<InlineMath math="2 \times 4 = 8 \equiv 1" />、<InlineMath math="3 \times 5 = 15 \equiv 1" />、<InlineMath math="6 \times 6 = 36 \equiv 1" /> なので</p>
                <BlockMath math="\begin{aligned} \overline{1}^{-1} &= \overline{1}, & \overline{2}^{-1} &= \overline{4}, & \overline{3}^{-1} &= \overline{5}, \\ \overline{4}^{-1} &= \overline{2}, & \overline{5}^{-1} &= \overline{3}, & \overline{6}^{-1} &= \overline{6} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\overline{0}" /> 以外のすべての元が逆元をもち、<InlineMath math="(\mathbb{Z}/7\mathbb{Z})^\times = \{\overline{1}, \ldots, \overline{6}\}" /> である。</p>

            </ContentBox>

            <p>
                <InlineMath math="m = 7" /> ではすべての <InlineMath math="0" /> でない元が逆元をもちましたが、Example 4.2-4 の <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> の <InlineMath math="\overline{2}" /> のように約分できない元は、逆元をもてないはずです。逆元をもつかどうかは、最大公約数で判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (逆元の存在条件)">
                <p><InlineMath math="m \geq 2" /> とする。<InlineMath math="\overline{a} \in \mathbb{Z}/m\mathbb{Z}" /> が逆元をもつための必要十分条件は</p>
                <BlockMath math="\gcd(a, m) = 1" />
                <p className="mt-2">である。さらに、逆元はもしあればただ一つである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overline{a}" /> が逆元 <InlineMath math="\overline{x}" /> をもつことは、<InlineMath math="ax \equiv 1 \pmod{m}" /> となる整数 <InlineMath math="x" /> があること、すなわち <InlineMath math="ax - 1 = my'" /> となる整数 <InlineMath math="y'" /> があることと同値である。<InlineMath math="y = -y'" /> とおけば、これは <InlineMath math="ax + my = 1" /> となる整数 <InlineMath math="x, y" /> が存在することと同値であり、Theorem 2.4-1 より <InlineMath math="\gcd(a, m) = 1" /> と同値である。なお <InlineMath math="\gcd(a, m)" /> は代表 <InlineMath math="a" /> の選び方によらない（Lemma 1.3-1 より <InlineMath math="\gcd(a + km, m) = \gcd(a, m)" />）。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="\overline{x}" />、<InlineMath math="\overline{x'}" /> がともに <InlineMath math="\overline{a}" /> の逆元なら、Proposition 4.2-3 の結合法則と交換法則より</p>
                <BlockMath math="\overline{x} = \overline{x} \cdot \overline{1} = \overline{x}(\overline{a}\,\overline{x'}) = (\overline{x}\,\overline{a})\overline{x'} = \overline{1} \cdot \overline{x'} = \overline{x'}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                法が合成数の場合に、どの元が逆元をもつかを調べます。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-2 (<InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> の可逆元)</span>}>
                <p><InlineMath math="1, \ldots, 7" /> のうち <InlineMath math="8" /> と互いに素なのは <InlineMath math="1, 3, 5, 7" /> なので、Theorem 4.3-1 より <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^\times = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}" /> である。実際</p>
                <BlockMath math="3 \times 3 = 9 \equiv 1, \quad 5 \times 5 = 25 \equiv 1, \quad 7 \times 7 = 49 \equiv 1 \pmod{8}" />
                <p className="mt-2">であり、どの可逆元も自分自身が逆元である。一方 <InlineMath math="\gcd(2, 8) = 2" /> なので <InlineMath math="\overline{2}" /> は逆元をもたない。実際 <InlineMath math="2x" /> はいつも偶数で、<InlineMath math="8" /> で割った余りが <InlineMath math="1" /> になることはない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆元の計算と有限体</h2>

            <p>
                Theorem 4.3-1 の証明は、逆元の求め方も教えてくれます。ベズーの等式 <InlineMath math="ax + my = 1" /> の <InlineMath math="x" /> が逆元です。法が大きいときは、拡張ユークリッド法（Proposition 2.3-1）で求めます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (拡張ユークリッド法による逆元の計算)">
                <p><InlineMath math="17^{-1} \bmod 43" /> を求める。<InlineMath math="\gcd(17, 43) = 1" /> なので逆元が存在する。互除法は</p>
                <BlockMath math="\begin{aligned} 43 &= 17 \times 2 + 9, \quad 17 = 9 \times 1 + 8, \\ 9 &= 8 \times 1 + 1 \end{aligned}" />
                <p className="mt-2">であり、逆にたどると</p>
                <BlockMath math="\begin{aligned} 1 &= 9 - 8 = 9 - (17 - 9) = 2 \times 9 - 17 \\ &= 2 \times (43 - 2 \times 17) - 17 = 2 \times 43 - 5 \times 17 \end{aligned}" />
                <p className="mt-2">を得る。よって <InlineMath math="17 \times (-5) \equiv 1 \pmod{43}" /> であり、<InlineMath math="-5 \equiv 38" /> なので <InlineMath math="17^{-1} \equiv 38 \pmod{43}" /> である。検算すると <InlineMath math="17 \times 38 = 646 = 15 \times 43 + 1" /> である。</p>

            </ContentBox>

            <p>
                有理数の世界のように、<InlineMath math="0" /> 以外のすべての元で割り算ができる体系には特別な名前がついています。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (体)">
                <p>足し算と掛け算をもつ集合 <InlineMath math="K" /> が、Proposition 4.2-3 の法則 (1)〜(5) をみたし、さらに <InlineMath math="1 \neq 0" /> であって、<InlineMath math="0" /> 以外のすべての元が乗法の逆元をもつとき、<InlineMath math="K" /> を<b>体（field）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.3-4 (体の例と体でない例)">
                <p>(1) 有理数全体 <InlineMath math="\mathbb{Q}" /> と実数全体 <InlineMath math="\mathbb{R}" /> は、<InlineMath math="0" /> でない数 <InlineMath math="a" /> が逆数 <InlineMath math="1/a" /> をもつので体である。</p>
                <p className="mt-2">(2) 整数全体 <InlineMath math="\mathbb{Z}" /> は体でない。<InlineMath math="2x = 1" /> となる整数 <InlineMath math="x" /> はなく、<InlineMath math="2" /> は逆元をもたないからである。</p>
                <p className="mt-2">(3) Example 4.3-1 より <InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> は体である。Example 4.3-2 より <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> は体でない。</p>

            </ContentBox>

            <p>
                例の (3) から予想されるとおり、<InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> が体になるかどうかは <InlineMath math="m" /> が素数かどうかで決まります。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (剰余環が体になる条件)">
                <p><InlineMath math="m \geq 2" /> とする。<InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> が体であるための必要十分条件は、<InlineMath math="m" /> が素数であることである。素数 <InlineMath math="p" /> について、体 <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> を<b>有限体（finite field）</b><InlineMath math="\mathbb{F}_p" /> とも書く。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m \geq 2" /> なので <InlineMath math="\overline{1} \neq \overline{0}" /> であり、Proposition 4.2-3 より法則 (1)〜(5) はみたされている。したがって <InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> が体であることは、<InlineMath math="\overline{1}, \ldots, \overline{m - 1}" /> のすべてが逆元をもつこと、Theorem 4.3-1 により <InlineMath math="1 \leq a \leq m - 1" /> のすべての <InlineMath math="a" /> について <InlineMath math="\gcd(a, m) = 1" /> であることと同値である。</p>
                <p className="mt-2"><InlineMath math="m" /> が素数なら、<InlineMath math="1 \leq a \leq m - 1" /> について <InlineMath math="\gcd(a, m)" /> は <InlineMath math="m" /> の正の約数で <InlineMath math="a" /> 以下なので <InlineMath math="1" /> である。<InlineMath math="m" /> が合成数なら、<InlineMath math="1 < a < m" /> となる約数 <InlineMath math="a" /> があり、<InlineMath math="\gcd(a, m) = a \neq 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                体では、<InlineMath math="0" /> でない数で割ることが自由にできるので、1次方程式は有理数のときと同じように解けます。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-5 (<InlineMath math="\mathbb{F}_7" /> での1次方程式)</span>}>
                <p><InlineMath math="\mathbb{F}_7 = \mathbb{Z}/7\mathbb{Z}" /> で <InlineMath math="\overline{3}x = \overline{5}" /> を解く。Example 4.3-1 より <InlineMath math="\overline{3}^{-1} = \overline{5}" /> なので、両辺に <InlineMath math="\overline{5}" /> を掛けて</p>
                <BlockMath math="x = \overline{5} \cdot \overline{5} = \overline{25} = \overline{4}" />
                <p className="mt-2">である。検算すると <InlineMath math="3 \times 4 = 12 \equiv 5 \pmod{7}" /> である。</p>

            </ContentBox>

            <p>
                有限体は、純粋数学だけでなく、情報技術の世界でも重要な役割を果たしています。
            </p>

            <ContentBox type="remark" title="有限体とその広がり">
                <p>有限体 <InlineMath math="\mathbb{F}_p" /> は、有限個の元しかもたないのに四則演算が自由にできるという著しい性質をもちます。このため、データの誤りを検出・訂正する符号理論や、楕円曲線暗号などの現代暗号（暗号理論）の基盤として使われています。元の個数が素数 <InlineMath math="p" /> でなく素数のべき <InlineMath math="p^n" /> である有限体 <InlineMath math="\mathbb{F}_{p^n}" /> も存在しますが、それは <InlineMath math="\mathbb{Z}/p^n\mathbb{Z}" /> とは別物で（<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は体でない）、多項式を使って構成します。その構成は体論で学びます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「逆元の存在条件」を学びました。大切な点を次に整理します。続く §4.4 では「1次合同方程式の解法」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\overline{a}\,\overline{x} = \overline{1}" /> となる <InlineMath math="\overline{x}" /> を逆元といい、逆元をもつ元を可逆元という。</li>
                    <li><InlineMath math="\overline{a}" /> が逆元をもつための必要十分条件は <InlineMath math="\gcd(a, m) = 1" /> であり、逆元はただ一つである（Theorem 4.3-1）。逆元は拡張ユークリッド法で計算できる。</li>
                    <li><InlineMath math="\mathbb{Z}/m\mathbb{Z}" /> が体であるための必要十分条件は <InlineMath math="m" /> が素数であることであり、このとき有限体 <InlineMath math="\mathbb{F}_p" /> と書く（Corollary 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
