import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ApplicationsOfLagrangeTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.2 のラグランジュの定理は、群の位数という一つの数から群の構造について多くの情報を引き出します。本節では、位数が素数の群や位数 <InlineMath math="4" /> の群の構造を決定し、位数が偶数の群には位数 <InlineMath math="2" /> の元があることを示します。さらに、整数論のオイラーの定理とフェルマーの小定理が、ラグランジュの定理の帰結として一行で証明できることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">小さな位数の群</h2>

            <p>
                位数が素数の群は、ラグランジュの定理だけで構造が完全に決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (素数位数の群)">
                <p><InlineMath math="p" /> を素数とし、<InlineMath math="G" /> を位数 <InlineMath math="p" /> の群とする。このとき、<InlineMath math="G" /> は巡回群であり、単位元以外のどの元も <InlineMath math="G" /> の生成元である。また <InlineMath math="G" /> の部分群は <InlineMath math="\{e\}" /> と <InlineMath math="G" /> だけである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H \leq G" /> とすると、ラグランジュの定理（Theorem 3.2-1）より <InlineMath math="|H|" /> は <InlineMath math="p" /> の約数なので、<InlineMath math="|H| = 1" /> または <InlineMath math="|H| = p" />、すなわち <InlineMath math="H = \{e\}" /> または <InlineMath math="H = G" /> である。</p>
                <p className="mt-2"><InlineMath math="a \in G" />、<InlineMath math="a \neq e" /> とすると、<InlineMath math="\langle a \rangle" /> は <InlineMath math="a" /> を含むので <InlineMath math="\{e\}" /> ではなく、上の議論より <InlineMath math="\langle a \rangle = G" /> である。よって <InlineMath math="G" /> は巡回群で、<InlineMath math="a" /> は生成元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                素数位数の群の典型例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-1 (<InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> の生成元)</span>}>
                <p><InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> は位数 <InlineMath math="5" /> の群なので、Theorem 3.3-1 より <InlineMath math="\overline{0}" /> 以外のすべての元が生成元である。たとえば <InlineMath math="\overline{2}" /> の倍数を順に求めると <InlineMath math="\overline{2}, \overline{4}, \overline{1}, \overline{3}, \overline{0}" /> となり、5 個の元をすべて巡る。これは Theorem 2.3-1 で <InlineMath math="\phi(5) = 4" /> 個の生成元があることとも一致する。</p>

            </ContentBox>

            <p>
                位数が素数でないときは、群の構造は一つに決まりません。最初の例である位数 <InlineMath math="4" /> の場合を調べます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (位数 4 の群)">
                <p>位数 <InlineMath math="4" /> の群 <InlineMath math="G" /> は、次のどちらか一方である。</p>
                <p className="mt-2">(1) 位数 <InlineMath math="4" /> の元をもち、それが生成する巡回群である。</p>
                <p className="mt-2">(2) 単位元以外のすべての元の位数が <InlineMath math="2" /> である。</p>
                <p className="mt-2">いずれの場合も <InlineMath math="G" /> はアーベル群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 3.2-1 より、<InlineMath math="G" /> の元の位数は <InlineMath math="4" /> の約数 <InlineMath math="1, 2, 4" /> のいずれかであり、位数 <InlineMath math="1" /> の元は <InlineMath math="e" /> だけである。位数 <InlineMath math="4" /> の元 <InlineMath math="a" /> があれば、<InlineMath math="|\langle a \rangle| = 4 = |G|" /> より <InlineMath math="G = \langle a \rangle" /> は巡回群で、Proposition 2.2-2 よりアーベル群である。位数 <InlineMath math="4" /> の元がなければ、<InlineMath math="e" /> 以外の元の位数はすべて <InlineMath math="2" /> であり、すべての元が <InlineMath math="a^2 = e" /> をみたすので、Proposition 1.3-3 よりアーベル群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これまでに登場した位数 <InlineMath math="4" /> の群を、この二つの型に分類してみます。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (位数 4 の群の分類)">
                <p>(1) <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は <InlineMath math="\overline{1}" /> の位数が <InlineMath math="4" /> なので (1) の型である。<InlineMath math="(\mathbb{Z}/5\mathbb{Z})^{\times}" /> も、Example 1.4-5 (2) より <InlineMath math="\overline{2}" /> の位数が <InlineMath math="4" /> なので (1) の型である。<InlineMath math="\mu_4 = \langle i \rangle" /> も同様である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> と <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times}" /> は、Example 1.3-4 より <InlineMath math="e" /> 以外の元の位数がすべて <InlineMath math="2" /> なので (2) の型である。</p>

            </ContentBox>

            <p>
                Theorem 3.3-1 と Proposition 3.3-1 を合わせると、小さな群はすべて可換であることがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (位数 5 以下の群)">
                <p>位数 <InlineMath math="5" /> 以下の群はすべてアーベル群である。したがって非可換群の位数は <InlineMath math="6" /> 以上であり、<InlineMath math="S_3" /> は位数が最小の非可換群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位数 <InlineMath math="1" /> の群は <InlineMath math="\{e\}" /> でアーベル群である。位数 <InlineMath math="2, 3, 5" /> は素数なので、Theorem 3.3-1 より巡回群であり、Proposition 2.2-2 よりアーベル群である。位数 <InlineMath math="4" /> の群は Proposition 3.3-1 よりアーベル群である。<InlineMath math="S_3" /> は位数 <InlineMath math="6" /> の非可換群である（Example 1.3-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ラグランジュの定理とは別の数え上げの議論からも、元の存在を示すことができます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (位数 2 の元の存在)">
                <p>位数が偶数の有限群 <InlineMath math="G" /> には、位数 <InlineMath math="2" /> の元が存在する。より詳しく、位数 <InlineMath math="2" /> の元の個数は奇数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X = \{a \in G \mid a \neq a^{-1}\}" />、<InlineMath math="Y = \{a \in G \mid a = a^{-1}\}" /> とおく。<InlineMath math="a \in X" /> なら <InlineMath math="a^{-1} \in X" /> であり（<InlineMath math="(a^{-1})^{-1} = a \neq a^{-1}" />）、<InlineMath math="X" /> は <InlineMath math="\{a, a^{-1}\}" /> という 2 元の組に分かれるので、<InlineMath math="|X|" /> は偶数である。よって <InlineMath math="|Y| = |G| - |X|" /> も偶数である。</p>
                <p className="mt-2"><InlineMath math="a = a^{-1}" /> は <InlineMath math="a^2 = e" /> と同値なので、<InlineMath math="Y" /> は <InlineMath math="e" /> と位数 <InlineMath math="2" /> の元からなる。<InlineMath math="e \in Y" /> なので、位数 <InlineMath math="2" /> の元の個数は <InlineMath math="|Y| - 1" /> であり、これは奇数、とくに <InlineMath math="1" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明の数え方を、具体的な群で追ってみます。
            </p>

            <ContentBox type="example" title="Example 3.3-3 (位数 2 の元の個数)">
                <p>(1) <InlineMath math="S_3" /> では、<InlineMath math="X = \{(1\,2\,3), (1\,3\,2)\}" />（互いに逆元の組）、<InlineMath math="Y = \{e, (1\,2), (1\,3), (2\,3)\}" /> である。位数 <InlineMath math="2" /> の元は 3 個で、奇数である。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^{\times}" /> では <InlineMath math="X = \emptyset" /> で、位数 <InlineMath math="2" /> の元は <InlineMath math="\overline{3}, \overline{5}, \overline{7}" /> の 3 個である。<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では位数 <InlineMath math="2" /> の元は <InlineMath math="\overline{3}" /> の 1 個である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェルマーの小定理とオイラーの定理</h2>

            <p>
                オイラーの定理には、剰余の並べ替えという巧妙な議論による証明があります。群論の言葉では、これは既約剰余類群にラグランジュの定理を適用しただけのことになります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (オイラーの定理)">
                <p>正の整数 <InlineMath math="n" /> と、<InlineMath math="\gcd(a, n) = 1" /> をみたす整数 <InlineMath math="a" /> について</p>
                <BlockMath math="a^{\phi(n)} \equiv 1 \pmod{n}" />
                <p className="mt-2">が成り立つ。この定理を<b>オイラーの定理（Euler's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gcd(a, n) = 1" /> より <InlineMath math="\overline{a} \in (\mathbb{Z}/n\mathbb{Z})^{\times}" /> である。Proposition 1.2-1 と Definition 1.2-2 より、<InlineMath math="(\mathbb{Z}/n\mathbb{Z})^{\times}" /> は位数 <InlineMath math="\phi(n)" /> の群である。Corollary 3.2-1 より <InlineMath math="\overline{a}^{\phi(n)} = \overline{1}" />、すなわち <InlineMath math="\overline{a^{\phi(n)}} = \overline{1}" /> であり、<InlineMath math="a^{\phi(n)} \equiv 1 \pmod{n}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n" /> が素数の場合が、フェルマーの小定理です。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-2 (フェルマーの小定理)">
                <p>素数 <InlineMath math="p" /> と、<InlineMath math="p \nmid a" /> をみたす整数 <InlineMath math="a" /> について</p>
                <BlockMath math="a^{p-1} \equiv 1 \pmod{p}" />
                <p className="mt-2">が成り立つ。この定理を<b>フェルマーの小定理（Fermat's little theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> は素数なので、<InlineMath math="p \nmid a" /> は <InlineMath math="\gcd(a, p) = 1" /> と同値であり、<InlineMath math="\phi(p) = p - 1" /> である。Theorem 3.3-2 に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                群の言葉で見ると、累乗の計算の周期性がよくわかります。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-4 (<InlineMath math="7" /> を法とする <InlineMath math="3" /> の累乗)</span>}>
                <p><InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times}" /> で <InlineMath math="\overline{3}" /> の累乗を求めると、<InlineMath math="3^2 = 9 \equiv 2" />、<InlineMath math="3^3 \equiv 2 \cdot 3 = 6" />、<InlineMath math="3^4 \equiv 18 \equiv 4" />、<InlineMath math="3^5 \equiv 12 \equiv 5" />、<InlineMath math="3^6 \equiv 15 \equiv 1" /> より</p>
                <BlockMath math="\overline{3}, \overline{2}, \overline{6}, \overline{4}, \overline{5}, \overline{1}" />
                <p className="mt-2">となる。<InlineMath math="\overline{3}" /> の位数は <InlineMath math="6 = |(\mathbb{Z}/7\mathbb{Z})^{\times}|" /> であり、<InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times} = \langle \overline{3} \rangle" /> は巡回群である。この周期性を使うと、<InlineMath math="100 = 6 \cdot 16 + 4" /> より</p>
                <BlockMath math="3^{100} = (3^6)^{16} \cdot 3^4 \equiv 3^4 \equiv 4 \pmod{7}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.3-5 (<InlineMath math="10" /> を法とする計算)</span>}>
                <p><InlineMath math="10" /> と互いに素な <InlineMath math="1" /> 以上 <InlineMath math="10" /> 以下の整数は <InlineMath math="1, 3, 7, 9" /> なので <InlineMath math="\phi(10) = 4" /> である。<InlineMath math="7^4 = 2401 \equiv 1 \pmod{10}" /> であり、オイラーの定理と一致する。<InlineMath math="222 = 4 \cdot 55 + 2" /> より</p>
                <BlockMath math="7^{222} = (7^4)^{55} \cdot 7^2 \equiv 49 \equiv 9 \pmod{10}" />
                <p className="mt-2">となる。すなわち <InlineMath math="7^{222}" /> の一の位は <InlineMath math="9" /> である。</p>

            </ContentBox>

            <p>
                群論の視点を得ると、整数論の定理が別の姿で見えてきます。
            </p>

            <ContentBox type="remark" title="群論から見た合同式">
                <p>整数論では、オイラーの定理を「既約剰余系の各元に <InlineMath math="a" /> を掛けても既約剰余系が並べ替わるだけ」という議論で示しました。この並べ替えは、Proposition 1.4-8 で見た演算表の行がラテン方陣になる性質そのものです。ラグランジュの定理を経由すると、この議論は「有限群の元の位数は群の位数を割り切る」という一般的な事実の特別な場合になります。整数論の具体的な計算が、群という抽象的な枠組みで統一的に理解できるのです。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「ラグランジュの定理の応用」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「指数」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>位数が素数 <InlineMath math="p" /> の群は巡回群で、単位元以外の元はすべて生成元であり、部分群は自明なものだけである。</li>
                    <li>位数 <InlineMath math="4" /> の群は巡回群か、単位元以外の元の位数がすべて <InlineMath math="2" /> の群であり、いずれもアーベル群である。位数 <InlineMath math="5" /> 以下の群はすべてアーベル群である。</li>
                    <li>位数が偶数の有限群には位数 <InlineMath math="2" /> の元が奇数個ある。</li>
                    <li>オイラーの定理 <InlineMath math="a^{\phi(n)} \equiv 1 \pmod{n}" /> とフェルマーの小定理は、<InlineMath math="(\mathbb{Z}/n\mathbb{Z})^{\times}" /> にラグランジュの定理を適用して得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
