import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DsaAndEcdsa() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの署名は、RSA にもとづくものでした。この節では、離散対数問題にもとづく署名として、DSA（Digital Signature Algorithm）と、その楕円曲線版である ECDSA を扱います。どちらも、アメリカの標準規格で、広く使われています。署名のサイズが小さく、RSA より短い鍵で済むからです。</p>

            <p className="leading-relaxed">これらの署名は、署名のたびに、新しい乱数 <InlineMath math="k" />（ナンス）を使います。この乱数を、再利用したり、少しでも漏らしたりすると、秘密鍵が漏れてしまいます。この節の後半では、その事実を、証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">DSA</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (DSA)">
                <p>素数 <InlineMath math="p" />、<InlineMath math="p - 1" /> の素因数 <InlineMath math="q" />、位数 <InlineMath math="q" /> の <InlineMath math="g \in \mathbb{Z}_p^{\times}" /> を、公開のパラメータとする。<b>DSA</b>は、次のとおり構成される。</p>
                <p>(1) 鍵生成：一様な <InlineMath math="x \in \mathbb{Z}_q^{\times}" /> を選び、署名鍵を <InlineMath math="x" />、検証鍵を <InlineMath math="y = g^x \bmod p" /> とする。</p>
                <p>(2) 署名：文書のハッシュ値 <InlineMath math="H = H(m)" /> に対して、一様な <InlineMath math="k \in \mathbb{Z}_q^{\times}" /> を選び、</p>
                <BlockMath math="\begin{aligned} r &= (g^k \bmod p) \bmod q, \\ s &= k^{-1}(H + xr) \bmod q \end{aligned}" />
                <p>を計算して、署名を <InlineMath math="(r, s)" /> とする（<InlineMath math="r = 0" /> か <InlineMath math="s = 0" /> なら、<InlineMath math="k" /> を選び直す）。</p>
                <p>(3) 検証：<InlineMath math="w = s^{-1} \bmod q" />、<InlineMath math="u_1 = Hw \bmod q" />、<InlineMath math="u_2 = rw \bmod q" /> として、<InlineMath math="v = (g^{u_1} y^{u_2} \bmod p) \bmod q" /> を計算し、<InlineMath math="v = r" /> なら受理する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (小さなパラメータの DSA)">
                <p><InlineMath math="p = 23" />、<InlineMath math="q = 11" />、<InlineMath math="g = 4" />（位数 11）、秘密鍵 <InlineMath math="x = 6" /> とする。検証鍵は <InlineMath math="y = 4^6 \bmod 23 = 2" /> である。</p>
                <p className="mt-2">ハッシュ値 <InlineMath math="H = 7" />、乱数 <InlineMath math="k = 3" /> で署名する。<InlineMath math="g^k = 4^3 = 64 \equiv 18 \pmod{23}" /> なので、<InlineMath math="r = 18 \bmod 11 = 7" />。<InlineMath math="k^{-1} = 4" />（<InlineMath math="3 \cdot 4 = 12 \equiv 1 \pmod{11}" />）なので、<InlineMath math="s = 4 \cdot (7 + 6 \cdot 7) = 4 \cdot 49 = 196 \equiv 9 \pmod{11}" />。署名は <InlineMath math="(r, s) = (7, 9)" /> である。</p>
                <p className="mt-2">検証：<InlineMath math="w = 9^{-1} = 5" />、<InlineMath math="u_1 = 7 \cdot 5 \bmod 11 = 2" />、<InlineMath math="u_2 = 7 \cdot 5 \bmod 11 = 2" />。<InlineMath math="g^{u_1} y^{u_2} = 4^2 \cdot 2^2 = 64 \equiv 18 \pmod{23}" /> なので、<InlineMath math="v = 18 \bmod 11 = 7 = r" /> で、受理される。</p>
            </ContentBox>

            <p className="leading-relaxed">検証が、正しい署名で必ず成功することを示します。その鍵は、<InlineMath math="g^{u_1} y^{u_2}" /> が、署名のときの <InlineMath math="g^k" /> に等しくなることです。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (DSA の正確性)">
                <p>正しく生成された DSA の署名 <InlineMath math="(r, s)" /> は、検証に通る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s = k^{-1}(H + xr) \bmod q" /> から、<InlineMath math="w = s^{-1} = k (H + xr)^{-1} \bmod q" /> である。したがって、</p>
                <BlockMath math="u_1 + x u_2 = (H + xr) w \equiv k \pmod q" />
                <p>が成り立つ。<InlineMath math="g" /> の位数は <InlineMath math="q" /> なので、指数は <InlineMath math="q" /> を法として扱える。よって、</p>
                <BlockMath math="g^{u_1} y^{u_2} = g^{u_1 + x u_2} = g^{k} \pmod p" />
                <p>で、<InlineMath math="v = (g^k \bmod p) \bmod q = r" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ナンスの重要性</h2>

            <p className="leading-relaxed">DSA の署名は、乱数 <InlineMath math="k" /> が、署名のたびに、新しく選ばれることを前提としています。この前提が崩れると、秘密鍵が、そのまま漏れます。最初に、同じ <InlineMath math="k" /> で 2 つの文書に署名した場合を調べます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ナンスの再利用)">
                <p>同じ乱数 <InlineMath math="k" /> を使って、異なるハッシュ値 <InlineMath math="H_1 \ne H_2" />（<InlineMath math="q" /> を法として）の 2 つの文書に署名すると、署名 <InlineMath math="(r, s_1)" />、<InlineMath math="(r, s_2)" /> から、<InlineMath math="k" /> と秘密鍵 <InlineMath math="x" /> が求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同じ <InlineMath math="k" /> なので、<InlineMath math="r" /> は共通である。2 つの署名の式を引き算すると、</p>
                <BlockMath math="s_1 - s_2 \equiv k^{-1}(H_1 - H_2) \pmod q" />
                <p>となる。<InlineMath math="H_1 \ne H_2" /> なので <InlineMath math="s_1 \ne s_2" /> で、<InlineMath math="s_1 - s_2" /> は <InlineMath math="q" /> を法として逆元をもつ。したがって、</p>
                <BlockMath math="k \equiv (H_1 - H_2)(s_1 - s_2)^{-1} \pmod q" />
                <p>が求まる。<InlineMath math="s_1 = k^{-1}(H_1 + xr)" /> を <InlineMath math="x" /> について解くと、</p>
                <BlockMath math="x \equiv (s_1 k - H_1)\, r^{-1} \pmod q" />
                <p>で、秘密鍵が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 5.4-1 の設定で、同じ乱数 <InlineMath math="k = 3" /> を使って、もう 1 つの文書に署名したと仮定し、攻撃者が <InlineMath math="k" /> と <InlineMath math="x" /> を求める様子を確かめます。</p>

            <ContentBox type="example" title="Example 5.4-2 (同じ k から秘密鍵を求める)">
                <p>ハッシュ値 <InlineMath math="H_1 = 7" /> の署名は、<InlineMath math="(r, s_1) = (7, 9)" /> である。ハッシュ値 <InlineMath math="H_2 = 3" /> の文書にも <InlineMath math="k = 3" /> で署名すると、<InlineMath math="s_2 = 4 \cdot (3 + 6 \cdot 7) = 4 \cdot 45 = 180 \equiv 4 \pmod{11}" /> である。</p>
                <p className="mt-2">攻撃者は、<InlineMath math="k = (7 - 3)(9 - 4)^{-1} = 4 \cdot 5^{-1} = 4 \cdot 9 = 36 \equiv 3 \pmod{11}" /> を求める。続いて、<InlineMath math="x = (9 \cdot 3 - 7) \cdot 7^{-1} = 20 \cdot 8 = 160 \equiv 6 \pmod{11}" /> を得る（<InlineMath math="7 \cdot 8 = 56 \equiv 1" />）。秘密鍵 <InlineMath math="x = 6" /> が、完全に復元された。</p>
            </ContentBox>

            <p className="leading-relaxed">再利用がなくても、<InlineMath math="k" /> の値そのものが、漏れた場合も同じです。1 回の署名と、対応する <InlineMath math="k" /> から、秘密鍵が求まります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (ナンスの漏洩)">
                <p>署名 <InlineMath math="(r, s)" /> と、そのときの乱数 <InlineMath math="k" />、ハッシュ値 <InlineMath math="H" /> が分かれば、秘密鍵 <InlineMath math="x" /> が求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s = k^{-1}(H + xr)" /> の両辺に <InlineMath math="k" /> を掛けて、<InlineMath math="sk = H + xr" /> を得る。<InlineMath math="r" /> は <InlineMath math="q" /> を法として逆元をもつので、</p>
                <BlockMath math="x \equiv (sk - H)\, r^{-1} \pmod q" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-3 (k の漏洩)">
                <p>Example 5.4-1 の署名 <InlineMath math="(r, s) = (7, 9)" />、<InlineMath math="H = 7" /> で、<InlineMath math="k = 3" /> が漏れたとする。<InlineMath math="x = (9 \cdot 3 - 7) \cdot 7^{-1} = 20 \cdot 8 \equiv 6 \pmod{11}" /> となり、秘密鍵が分かる。</p>
            </ContentBox>

            <p className="leading-relaxed">実際には、<InlineMath math="k" /> が、わずかに偏っている（たとえば、上位数ビットが固定）だけでも、多数の署名から、格子の方法で、秘密鍵が復元できることが知られています。DSA の安全性は、乱数 <InlineMath math="k" /> の質に、完全に依存します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ECDSA</h2>

            <p className="leading-relaxed">ECDSA は、DSA の群を、楕円曲線の点の群に置き換えたものです。<InlineMath math="g^k" /> が <InlineMath math="kG" /> になり、その <InlineMath math="x" /> 座標が、<InlineMath math="r" /> の役割を担います。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (ECDSA)">
                <p>位数 <InlineMath math="n" />（素数）の基点 <InlineMath math="G" /> をもつ楕円曲線を、公開のパラメータとする。<b>ECDSA</b>は、次のとおり構成される。</p>
                <p>(1) 鍵生成：一様な <InlineMath math="d \in \mathbb{Z}_n^{\times}" /> を選び、署名鍵を <InlineMath math="d" />、検証鍵を <InlineMath math="Q = dG" /> とする。</p>
                <p>(2) 署名：ハッシュ値 <InlineMath math="e" /> に対して、一様な <InlineMath math="k \in \mathbb{Z}_n^{\times}" /> を選び、<InlineMath math="kG = (x_1, y_1)" /> として、</p>
                <BlockMath math="\begin{aligned} r &= x_1 \bmod n, \\ s &= k^{-1}(e + dr) \bmod n \end{aligned}" />
                <p>を署名とする。</p>
                <p>(3) 検証：<InlineMath math="w = s^{-1} \bmod n" />、<InlineMath math="u_1 = ew" />、<InlineMath math="u_2 = rw" /> として、点 <InlineMath math="u_1 G + u_2 Q" /> の <InlineMath math="x" /> 座標を <InlineMath math="n" /> で割った余りが <InlineMath math="r" /> なら受理する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-4 (F_17 上の小さな曲線での ECDSA)">
                <p>Example 4.6-1 の曲線 <InlineMath math="y^2 = x^3 + 2x + 2" />（<InlineMath math="\mathbb{F}_{17}" /> 上）、<InlineMath math="G = (5, 1)" />（位数 19）を使う。秘密鍵 <InlineMath math="d = 7" /> で、検証鍵は <InlineMath math="Q = 7G = (0, 6)" /> である。</p>
                <p className="mt-2">ハッシュ値 <InlineMath math="e = 10" />、乱数 <InlineMath math="k = 4" /> で署名する。<InlineMath math="kG = 4G = (3, 1)" /> なので、<InlineMath math="r = 3" />。<InlineMath math="k^{-1} = 5" />（<InlineMath math="4 \cdot 5 = 20 \equiv 1 \pmod{19}" />）なので、<InlineMath math="s = 5 \cdot (10 + 7 \cdot 3) = 5 \cdot 31 = 155 \equiv 3 \pmod{19}" />。署名は <InlineMath math="(r, s) = (3, 3)" /> である。</p>
                <p className="mt-2">検証：<InlineMath math="w = 3^{-1} = 13" />（<InlineMath math="3 \cdot 13 = 39 \equiv 1" />）、<InlineMath math="u_1 = 10 \cdot 13 = 130 \equiv 16" />、<InlineMath math="u_2 = 3 \cdot 13 = 39 \equiv 1 \pmod{19}" />。<InlineMath math="16G + Q = 16G + 7G = 23G = 4G = (3, 1)" /> で、<InlineMath math="x" /> 座標 3 は <InlineMath math="r" /> に一致し、受理される。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で確かめた検証の式が、一般に成り立つことを、命題として述べます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (ECDSA の正確性)">
                <p>正しく生成された ECDSA の署名は、検証に通る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>署名の式から、<InlineMath math="w = s^{-1} = k (e + dr)^{-1} \bmod n" /> で、<InlineMath math="u_1 + d u_2 = (e + dr) w \equiv k \pmod n" /> である。<InlineMath math="G" /> の位数は <InlineMath math="n" /> なので、</p>
                <BlockMath math="u_1 G + u_2 Q = (u_1 + d u_2) G = kG" />
                <p>が成り立つ。この点の <InlineMath math="x" /> 座標が <InlineMath math="x_1" /> で、<InlineMath math="r = x_1 \bmod n" /> だから、検証は成功する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="ナンスの失敗の実例と、決定的なナンス">
                <p>ECDSA のナンスの再利用は、現実に、大きな被害をもたらしました。2010 年頃、あるゲーム機の署名で、すべての署名に同じ <InlineMath math="k" /> が使われていたことが発覚し、研究者が、Theorem 5.4-2 の方法で、秘密鍵を復元しました。また、乱数生成器の欠陥のあるスマートフォンで、暗号通貨の秘密鍵が盗まれた事例もあります。</p>
                <p className="mt-2">対策として、RFC 6979 は、ナンス <InlineMath math="k" /> を、秘密鍵と文書のハッシュ値から、HMAC を使って決定的に導く方法を定めています。同じ文書には同じ <InlineMath math="k" />、異なる文書には（衝突を除いて）異なる <InlineMath math="k" /> になり、乱数生成器の品質に頼らずに、ナンスの再利用が防げます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、DSA と ECDSA を構成し、ナンスの再利用や漏洩が、秘密鍵の漏洩につながることを証明しました。次の節では、離散対数問題の困難性だけから、安全性を証明できる署名として、シュノア署名を扱います。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>DSA は、<InlineMath math="r = (g^k \bmod p) \bmod q" />、<InlineMath math="s = k^{-1}(H + xr) \bmod q" /> で署名する（Definition 5.4-1、Theorem 5.4-1）。</li>
                    <li>同じ <InlineMath math="k" /> を 2 回使うと、<InlineMath math="k" /> と秘密鍵 <InlineMath math="x" /> が求まる（Theorem 5.4-2）。</li>
                    <li><InlineMath math="k" /> が 1 つ漏れても、<InlineMath math="x = (sk - H) r^{-1}" /> で秘密鍵が求まる（Proposition 5.4-1）。</li>
                    <li>ECDSA は、<InlineMath math="kG" /> の <InlineMath math="x" /> 座標を <InlineMath math="r" /> とする楕円曲線版で、同じ構造をもつ（Definition 5.4-2、Proposition 5.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
