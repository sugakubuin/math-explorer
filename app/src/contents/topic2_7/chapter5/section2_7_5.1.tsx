import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FermatsLittleTheoremStatementAndProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 4 で合同式の計算規則を整えました。Chapter 5 では、素数を法とするべき乗についての基本定理であるフェルマーの小定理を学びます。本節では定理を述べて2通りの方法で証明し、巨大なべき乗の余りの計算に応用します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェルマーの小定理</h2>

            <p>
                <InlineMath math="7" /> を法として <InlineMath math="3" /> のべき乗を計算してみると、<InlineMath math="3^1 \equiv 3" />、<InlineMath math="3^2 \equiv 2" />、<InlineMath math="3^3 \equiv 6" />、<InlineMath math="3^4 \equiv 4" />、<InlineMath math="3^5 \equiv 5" />、<InlineMath math="3^6 \equiv 1" /> となり、<InlineMath math="6" /> 乗で <InlineMath math="1" /> に戻ります。<InlineMath math="7 - 1 = 6" /> であることは偶然ではありません。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (フェルマーの小定理)">
                <p><InlineMath math="p" /> を素数とする。</p>
                <p className="mt-2">(1) <InlineMath math="p \nmid a" /> をみたす整数 <InlineMath math="a" /> について</p>
                <BlockMath math="a^{p-1} \equiv 1 \pmod{p}" />
                <p className="mt-2">が成り立つ。</p>
                <p className="mt-2">(2) すべての整数 <InlineMath math="a" /> について</p>
                <BlockMath math="a^p \equiv a \pmod{p}" />
                <p className="mt-2">が成り立つ。</p>
                <p className="mt-2">この定理を<b>フェルマーの小定理（Fermat's little theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="p \nmid a" /> とする。<InlineMath math="p" /> は素数なので <InlineMath math="\gcd(a, p) = 1" /> である。<InlineMath math="p - 1" /> 個の整数</p>
                <BlockMath math="a, \ 2a, \ 3a, \ \ldots, \ (p - 1)a" />
                <p className="mt-2">を考える。</p>
                <p className="mt-2">これらはどれも <InlineMath math="p" /> で割り切れない。<InlineMath math="p \mid ka" />（<InlineMath math="1 \leq k \leq p - 1" />）とすると、Theorem 3.1-1 より <InlineMath math="p \mid k" /> または <InlineMath math="p \mid a" /> となるが、どちらも成り立たないからである。</p>
                <p className="mt-2">これらは <InlineMath math="p" /> を法として互いに合同でない。<InlineMath math="ka \equiv la" />（<InlineMath math="1 \leq k, l \leq p - 1" />）なら、<InlineMath math="\gcd(a, p) = 1" /> と Proposition 4.1-3 より <InlineMath math="k \equiv l \pmod{p}" /> であり、<InlineMath math="|k - l| < p" /> なので <InlineMath math="k = l" /> である。</p>
                <p className="mt-2">したがって、<InlineMath math="p - 1" /> 個の数 <InlineMath math="a, 2a, \ldots, (p - 1)a" /> を <InlineMath math="p" /> で割った余りは、<InlineMath math="1, 2, \ldots, p - 1" /> を並べ替えたものになる。すべて掛け合わせると、Theorem 4.1-1 より</p>
                <BlockMath math="a \cdot 2a \cdots (p - 1)a \equiv 1 \cdot 2 \cdots (p - 1) \pmod{p}" />
                <p className="mt-2">すなわち <InlineMath math="(p - 1)! \, a^{p-1} \equiv (p - 1)! \pmod{p}" /> である。<InlineMath math="(p - 1)!" /> の因数 <InlineMath math="1, \ldots, p - 1" /> はどれも <InlineMath math="p" /> と互いに素なので、Proposition 2.4-2 をくり返し使うと <InlineMath math="\gcd((p - 1)!, p) = 1" /> である。Proposition 4.1-3 で両辺を <InlineMath math="(p - 1)!" /> で割ると <InlineMath math="a^{p-1} \equiv 1 \pmod{p}" /> を得る。</p>
                <p className="mt-2">(2) <InlineMath math="p \nmid a" /> なら、(1) の両辺に <InlineMath math="a" /> を掛けて <InlineMath math="a^p \equiv a" /> である。<InlineMath math="p \mid a" /> なら <InlineMath math="a \equiv 0" /> なので、Corollary 4.1-1 より <InlineMath math="a^p \equiv 0 \equiv a" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な数で定理を確かめておきます。
            </p>

            <ContentBox type="example" title="Example 5.1-1 (定理の数値的確認)">
                <p>(1) <InlineMath math="a = 3" />、<InlineMath math="p = 7" /> のとき、<InlineMath math="3^6 = 729 = 7 \times 104 + 1" /> なので <InlineMath math="3^6 \equiv 1 \pmod{7}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="a = 2" />、<InlineMath math="p = 11" /> のとき、<InlineMath math="2^{10} = 1024 = 11 \times 93 + 1" /> なので <InlineMath math="2^{10} \equiv 1 \pmod{11}" /> である。</p>

            </ContentBox>

            <p>
                フェルマーの小定理を使うと、指数を <InlineMath math="p - 1" /> で割った余りまで小さくできます。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (大きなべき乗の余り)">
                <p><InlineMath math="3^{100}" /> を <InlineMath math="7" /> で割った余りを求める。<InlineMath math="100 = 6 \times 16 + 4" /> であり、Theorem 5.1-1 より <InlineMath math="3^6 \equiv 1 \pmod{7}" /> なので</p>
                <BlockMath math="3^{100} = (3^6)^{16} \cdot 3^4 \equiv 1^{16} \cdot 81 \equiv 81 = 7 \times 11 + 4 \equiv 4 \pmod{7}" />
                <p className="mt-2">である。余りは <InlineMath math="4" /> である。</p>

            </ContentBox>

            <p>
                定理の仮定が外れると、結論は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (仮定の必要性)">
                <p>(1) 仮定 <InlineMath math="p \nmid a" /> は必要である。<InlineMath math="a = 7" />、<InlineMath math="p = 7" /> なら <InlineMath math="7^6 \equiv 0 \pmod{7}" /> であり、<InlineMath math="1" /> と合同でない。ただし (2) の形 <InlineMath math="7^7 \equiv 0 \equiv 7" /> は成り立つ。</p>
                <p className="mt-2">(2) 法が素数であることも必要である。法を合成数 <InlineMath math="15" /> とし、<InlineMath math="15" /> と互いに素な <InlineMath math="a = 2" /> をとると</p>
                <BlockMath math="2^{15-1} = 2^{14} = 16384 = 15 \times 1092 + 4 \equiv 4 \pmod{15}" />
                <p className="mt-2">であり、<InlineMath math="1" /> と合同でない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二項係数による別証明</h2>

            <p>
                フェルマーの小定理には、二項定理を使う別の証明もあります。鍵になるのは、素数 <InlineMath math="p" /> について二項係数 <InlineMath math="\binom{p}{k}" /> が <InlineMath math="p" /> の倍数になるという性質です。
            </p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (二項係数の整除性)">
                <p><InlineMath math="p" /> を素数とし、<InlineMath math="1 \leq k \leq p - 1" /> とする。このとき</p>
                <BlockMath math="p \mid \binom{p}{k}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二項係数の定義より</p>
                <BlockMath math="k! \, (p - k)! \binom{p}{k} = p!" />
                <p className="mt-2">である。右辺は <InlineMath math="p" /> で割り切れるので、左辺も <InlineMath math="p" /> で割り切れる。左辺は <InlineMath math="1, 2, \ldots, k" />、<InlineMath math="1, 2, \ldots, p - k" /> と <InlineMath math="\binom{p}{k}" /> の積である。<InlineMath math="1 \leq k \leq p - 1" /> なので、<InlineMath math="1, \ldots, k" /> と <InlineMath math="1, \ldots, p - k" /> はどれも <InlineMath math="p" /> 未満の正の整数であり、<InlineMath math="p" /> で割り切れない。Corollary 3.1-1 より、<InlineMath math="p" /> は残りの因数 <InlineMath math="\binom{p}{k}" /> を割り切る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                パスカルの三角形の行で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-4 (二項係数の確認)">
                <p>(1) <InlineMath math="p = 7" /> のとき、<InlineMath math="\binom{7}{k}" />（<InlineMath math="k = 1, \ldots, 6" />）は <InlineMath math="7, 21, 35, 35, 21, 7" /> であり、すべて <InlineMath math="7" /> の倍数である。</p>
                <p className="mt-2">(2) 素数でない <InlineMath math="6" /> では、<InlineMath math="\binom{6}{k}" />（<InlineMath math="k = 1, \ldots, 5" />）は <InlineMath math="6, 15, 20, 15, 6" /> であり、<InlineMath math="15" /> と <InlineMath math="20" /> は <InlineMath math="6" /> の倍数でない。</p>

            </ContentBox>

            <p>
                この補題から、素数を法とするときに限って成り立つ、少し不思議な等式が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (素数べきの二項展開)">
                <p><InlineMath math="p" /> を素数とする。すべての整数 <InlineMath math="a, b" /> について</p>
                <BlockMath math="(a + b)^p \equiv a^p + b^p \pmod{p}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二項定理より</p>
                <BlockMath math="(a + b)^p = a^p + \sum_{k=1}^{p-1} \binom{p}{k} a^k b^{p-k} + b^p" />
                <p className="mt-2">である。Lemma 5.1-1 より、中央の和の各項は <InlineMath math="p" /> で割り切れるので、<InlineMath math="p" /> を法として <InlineMath math="0" /> と合同である。よって <InlineMath math="(a + b)^p \equiv a^p + b^p \pmod{p}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この性質を <InlineMath math="b = 1" /> に使えば、<InlineMath math="a^p \equiv a" /> を帰納法で示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (フェルマーの小定理の別証明)">
                <p><InlineMath math="p" /> を素数とする。すべての非負整数 <InlineMath math="a" /> について</p>
                <BlockMath math="a^p \equiv a \pmod{p}" />
                <p>が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> についての帰納法で示す。<InlineMath math="a = 0" /> のときは <InlineMath math="0^p = 0" /> である。<InlineMath math="a^p \equiv a \pmod{p}" /> と仮定すると、Proposition 5.1-1 で <InlineMath math="b = 1" /> として</p>
                <BlockMath math="(a + 1)^p \equiv a^p + 1^p \equiv a + 1 \pmod{p}" />
                <p className="mt-2">である。よってすべての非負整数 <InlineMath math="a" /> について成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                負の整数 <InlineMath math="a" /> については、<InlineMath math="a" /> と合同な非負整数 <InlineMath math="a + kp" /> に適用し、Corollary 4.1-1 を使えば同じ結論が得られます。こうして Theorem 5.1-1 (2) の別証明が得られ、<InlineMath math="p \nmid a" /> なら両辺を <InlineMath math="a" /> で割って（Proposition 4.1-3）(1) も得られます。
            </p>

            <ContentBox type="remark" title="フェルマーとオイラー">
                <p>この定理は、1640年にフェルマーが友人への手紙の中で述べたものですが、フェルマー自身は証明を残しませんでした。最初に証明を発表したのはオイラーで、1736年のことです。オイラーはさらにこの定理を合成数の法へ一般化しました（§6.3 のオイラーの定理）。「小定理」という呼び名は、同じフェルマーによる有名な「最終定理」（<InlineMath math="n \geq 3" /> のとき <InlineMath math="x^n + y^n = z^n" /> は正の整数解をもたない）と区別するためのものです。最終定理は1995年にワイルズによって証明されました。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「定理の主張と証明」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「ウィルソンの定理」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素数 <InlineMath math="p" /> と <InlineMath math="p \nmid a" /> について <InlineMath math="a^{p-1} \equiv 1 \pmod{p}" />、すべての <InlineMath math="a" /> について <InlineMath math="a^p \equiv a \pmod{p}" /> が成り立つ（フェルマーの小定理、Theorem 5.1-1）。</li>
                    <li>証明の一つは、<InlineMath math="a, 2a, \ldots, (p - 1)a" /> が <InlineMath math="p" /> を法として <InlineMath math="1, \ldots, p - 1" /> の並べ替えになることによる。</li>
                    <li><InlineMath math="1 \leq k \leq p - 1" /> なら <InlineMath math="p \mid \binom{p}{k}" /> であり（Lemma 5.1-1）、<InlineMath math="(a + b)^p \equiv a^p + b^p \pmod{p}" /> が成り立つ（Proposition 5.1-1）。これを使った帰納法も証明を与える（Proposition 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
