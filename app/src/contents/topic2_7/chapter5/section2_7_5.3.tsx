import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RSAApplication() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                フェルマーの小定理は、現代社会を支える技術にも使われています。インターネットで安全に通信するための公開鍵暗号の代表例が、本節で学ぶ RSA 暗号です。暗号文を正しく復号できることの証明に、フェルマーの小定理と中国剰余定理の考え方が使われます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">RSA 暗号の仕組み</h2>

            <p>
                通常の暗号では、暗号化と復号に同じ鍵を使うので、送り手と受け手はあらかじめ秘密の鍵を共有しておく必要があります。公開鍵暗号では、暗号化の鍵を誰にでも公開してしまい、復号の鍵だけを受け手が秘密に保持します。RSA 暗号はこれを、べき乗の合同式で実現します。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (RSA 暗号)">
                <p>次の手順で定める暗号方式を<b>RSA 暗号（RSA cryptosystem）</b>という。</p>
                <p className="mt-2">(1) 鍵の生成：受け手は異なる素数 <InlineMath math="p, q" /> を選んで <InlineMath math="n = pq" /> とし、<InlineMath math="(p - 1)(q - 1)" /> と互いに素な正の整数 <InlineMath math="e" /> を選ぶ。さらに</p>
                <BlockMath math="ed \equiv 1 \pmod{(p - 1)(q - 1)}" />
                <p className="mt-2">をみたす正の整数 <InlineMath math="d" /> を求める。<InlineMath math="(n, e)" /> を<b>公開鍵</b>として公開し、<InlineMath math="d" /> を<b>秘密鍵</b>として秘密にする。</p>
                <p className="mt-2">(2) 暗号化：送り手は、<InlineMath math="0 \leq M < n" /> の整数で表した平文 <InlineMath math="M" /> から、暗号文 <InlineMath math="C = M^e \bmod n" /> を計算して送る。</p>
                <p className="mt-2">(3) 復号：受け手は <InlineMath math="C^d \bmod n" /> を計算する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (小さな数による RSA)">
                <p>(1) 鍵の生成：<InlineMath math="p = 11" />、<InlineMath math="q = 13" /> とすると <InlineMath math="n = 143" />、<InlineMath math="(p - 1)(q - 1) = 120" /> である。<InlineMath math="\gcd(7, 120) = 1" /> なので <InlineMath math="e = 7" /> とする。<InlineMath math="7 \times 103 = 721 = 6 \times 120 + 1" /> なので <InlineMath math="d = 103" /> である。公開鍵は <InlineMath math="(143, 7)" />、秘密鍵は <InlineMath math="103" /> である。</p>
                <p className="mt-2">(2) 暗号化：平文 <InlineMath math="M = 9" /> を暗号化する。<InlineMath math="143" /> を法として</p>
                <BlockMath math="\begin{aligned} 9^2 &= 81, \\ 9^4 &= 81^2 = 6561 = 143 \times 45 + 126 \equiv 126 \end{aligned}" />
                <p className="mt-2">なので</p>
                <BlockMath math="9^7 = 9^4 \cdot 9^2 \cdot 9 \equiv 126 \times 81 \times 9 \pmod{143}" />
                <p className="mt-2">である。<InlineMath math="126 \times 81 = 10206 = 143 \times 71 + 53" />、<InlineMath math="53 \times 9 = 477 = 143 \times 3 + 48" /> なので、暗号文は <InlineMath math="C = 48" /> である。</p>

            </ContentBox>

            <p>
                <InlineMath math="d" /> は、<InlineMath math="\gcd(e, (p - 1)(q - 1)) = 1" /> なので Theorem 4.3-1 により存在し、拡張ユークリッド法（§2.3）で求められます。公開鍵 <InlineMath math="(n, e)" /> を知っていても、<InlineMath math="(p - 1)(q - 1)" /> を知るには <InlineMath math="n" /> を素因数分解する必要があるので、第三者には <InlineMath math="d" /> がわかりません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">復号の正当性</h2>

            <p>
                暗号文 <InlineMath math="C = 48" /> を <InlineMath math="d = 103" /> 乗すれば、本当にもとの <InlineMath math="9" /> が戻るのでしょうか。これを一般に証明します。まず、一つの素数を法とした場合を考えます。
            </p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (素数を法とする指数の簡約)">
                <p><InlineMath math="p" /> を素数、<InlineMath math="t" /> を非負整数とする。すべての整数 <InlineMath math="M" /> について</p>
                <BlockMath math="M^{1 + t(p - 1)} \equiv M \pmod{p}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \mid M" /> のときは、両辺とも <InlineMath math="p" /> を法として <InlineMath math="0" /> と合同である（指数は <InlineMath math="1" /> 以上）。</p>
                <p className="mt-2"><InlineMath math="p \nmid M" /> のときは、フェルマーの小定理（Theorem 5.1-1）より <InlineMath math="M^{p-1} \equiv 1" /> なので、Corollary 4.1-1 より</p>
                <BlockMath math="M^{1 + t(p - 1)} = M \cdot (M^{p-1})^t \equiv M \cdot 1^t = M \pmod{p}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                二つの素数 <InlineMath math="p, q" /> のそれぞれについてこの補題を使い、結果を合わせます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (RSA 復号の正当性)">
                <p>Definition 5.3-1 の記号のもとで、すべての整数 <InlineMath math="M" /> について</p>
                <BlockMath math="M^{ed} \equiv M \pmod{n}" />
                <p className="mt-2">が成り立つ。特に <InlineMath math="0 \leq M < n" /> なら、<InlineMath math="C = M^e \bmod n" /> について <InlineMath math="C^d \bmod n = M" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="ed \equiv 1 \pmod{(p - 1)(q - 1)}" /> で <InlineMath math="ed \geq 1" /> なので、<InlineMath math="ed = 1 + t(p - 1)(q - 1)" /> となる非負整数 <InlineMath math="t" /> がある。</p>
                <p className="mt-2">Lemma 5.3-1 を、素数 <InlineMath math="p" /> と非負整数 <InlineMath math="t(q - 1)" /> に使うと <InlineMath math="M^{ed} = M^{1 + t(q-1)(p-1)} \equiv M \pmod{p}" /> である。同様に、素数 <InlineMath math="q" /> と非負整数 <InlineMath math="t(p - 1)" /> に使うと <InlineMath math="M^{ed} \equiv M \pmod{q}" /> である。</p>
                <p className="mt-2">よって <InlineMath math="p \mid M^{ed} - M" /> かつ <InlineMath math="q \mid M^{ed} - M" /> であり、<InlineMath math="p \neq q" /> は異なる素数なので <InlineMath math="\gcd(p, q) = 1" /> である。Proposition 2.4-3 より <InlineMath math="pq = n \mid M^{ed} - M" />、すなわち <InlineMath math="M^{ed} \equiv M \pmod{n}" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="C \equiv M^e \pmod{n}" /> なので Corollary 4.1-1 より <InlineMath math="C^d \equiv M^{ed} \equiv M \pmod{n}" /> であり、<InlineMath math="0 \leq M < n" /> なので <InlineMath math="C^d" /> を <InlineMath math="n" /> で割った余りは <InlineMath math="M" /> である（Proposition 4.1-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明と同じく、<InlineMath math="11" /> と <InlineMath math="13" /> を法として別々に計算すると、復号の結果を手で確かめられます。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (復号の確認)">
                <p>(1) Example 5.3-1 の <InlineMath math="C = 48" /> について、<InlineMath math="48^{103} \equiv 9 \pmod{143}" /> を確かめる。<InlineMath math="11" /> を法とすると <InlineMath math="48 \equiv 4" /> であり、<InlineMath math="103 = 10 \times 10 + 3" /> と <InlineMath math="4^{10} \equiv 1" />（フェルマーの小定理）から</p>
                <BlockMath math="48^{103} \equiv 4^3 = 64 \equiv 9 \pmod{11}" />
                <p className="mt-2">である。<InlineMath math="13" /> を法とすると <InlineMath math="48 \equiv 9" /> であり、<InlineMath math="103 = 12 \times 8 + 7" /> と <InlineMath math="9^{12} \equiv 1" /> から <InlineMath math="48^{103} \equiv 9^7" /> である。<InlineMath math="9^2 = 81 \equiv 3" />、<InlineMath math="9^4 \equiv 9" /> なので <InlineMath math="9^7 = 9^4 \cdot 9^2 \cdot 9 \equiv 9 \times 3 \times 9 = 243 \equiv 9 \pmod{13}" /> である。<InlineMath math="48^{103} - 9" /> は <InlineMath math="11" /> でも <InlineMath math="13" /> でも割り切れるので、Proposition 2.4-3 より <InlineMath math="143" /> で割り切れ、復号結果は <InlineMath math="9" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> と互いに素でない平文 <InlineMath math="M = 13" /> でも復号できる。<InlineMath math="13" /> を法とすると <InlineMath math="13^{721} \equiv 0 \equiv 13" /> である。<InlineMath math="11" /> を法とすると <InlineMath math="13 \equiv 2" />、<InlineMath math="721 = 72 \times 10 + 1" /> なので <InlineMath math="2^{721} \equiv 2 \equiv 13" /> である。よって <InlineMath math="13^{721} \equiv 13 \pmod{143}" /> であり、Theorem 5.3-1 のとおりである。</p>

            </ContentBox>

            <p>
                RSA 暗号は、整数論が実社会で最も大規模に使われている例の一つです。
            </p>

            <ContentBox type="remark" title="RSA 暗号の安全性">
                <p>RSA 暗号は、1977年にリベスト、シャミア、エーデルマンの3人によって発表され、その頭文字から名づけられました。安全性の根拠は、公開鍵 <InlineMath math="n = pq" /> から <InlineMath math="p" /> と <InlineMath math="q" /> を求める素因数分解が非常に難しいことにあります（§3.2 備考）。実用では <InlineMath math="n" /> を <InlineMath math="2048" /> ビット（約 <InlineMath math="617" /> 桁）程度にとります。ただし、本節の「教科書的な RSA」をそのまま使うと、同じ平文が常に同じ暗号文になるなどの弱点があり、実際には乱数を加える工夫と組み合わせて使われます。これらの詳細は暗号理論で扱います。§6.3 では、オイラーの定理を使った別の視点からこの暗号を見直します。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「フェルマーの小定理とRSA暗号への応用」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「べき乗の高速計算」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>RSA 暗号では、異なる素数 <InlineMath math="p, q" /> から <InlineMath math="n = pq" /> を作り、<InlineMath math="ed \equiv 1 \pmod{(p - 1)(q - 1)}" /> となる <InlineMath math="e, d" /> を選ぶ。公開鍵は <InlineMath math="(n, e)" />、秘密鍵は <InlineMath math="d" /> である。</li>
                    <li>暗号化は <InlineMath math="C = M^e \bmod n" />、復号は <InlineMath math="C^d \bmod n" /> である。</li>
                    <li>素数 <InlineMath math="p" /> について <InlineMath math="M^{1 + t(p - 1)} \equiv M \pmod{p}" /> が成り立ち（Lemma 5.3-1）、これを <InlineMath math="p" /> と <InlineMath math="q" /> に使って <InlineMath math="M^{ed} \equiv M \pmod{n}" /> が示される（Theorem 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
