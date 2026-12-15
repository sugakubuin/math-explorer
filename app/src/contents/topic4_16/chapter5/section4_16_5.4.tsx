import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticCryptographyAndECM() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">離散対数の難しさは、暗号に利用できます。楕円曲線を使うと、短い鍵で、鍵の共有、暗号化、署名を実現できます。さらに、楕円曲線は素因数分解の道具にもなります。合成数を法として点の加法を行うと、割り算の失敗が因数を教えてくれるのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鍵共有と暗号</h2>

            <p className="leading-relaxed">ディフィー・ヘルマンの方法を、楕円曲線の群で行います。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (楕円曲線の鍵共有)">
                <p>楕円曲線 <InlineMath math="E" /> と点 <InlineMath math="P" /> を公開する。一方は秘密の整数 <InlineMath math="a" /> を選んで <InlineMath math="aP" /> を、他方は秘密の整数 <InlineMath math="b" /> を選んで <InlineMath math="bP" /> を送る。両者は <InlineMath math="abP" /> を共有鍵とする。この方法を<b>楕円曲線ディフィー・ヘルマン鍵共有</b>（ECDH）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (小さい曲線での鍵共有)">
                <p>前の節の曲線と <InlineMath math="P" /> で、<InlineMath math="a = 2" />、<InlineMath math="b = 4" /> とする。送る点は <InlineMath math="2P = (4,2)" /> と <InlineMath math="4P = (3,4)" /> である。一方は <InlineMath math="2 (3,4) = 8P" />、他方は <InlineMath math="4 (4,2) = 8P" /> を計算し、ともに <InlineMath math="(0, 4)" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">鍵が一致するのは、群で <InlineMath math="a (bP) = (ab) P = b (aP)" /> が成り立つからです。同じ考え方で暗号化もできます。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (エルガマル暗号)">
                <p>受信者は秘密の <InlineMath math="b" /> を選び、<InlineMath math="B = bP" /> を公開する。送信者は平文の点 <InlineMath math="M" /> に対して乱数 <InlineMath math="k" /> を選び、組 <InlineMath math="(kP, M + kB)" /> を送る。これを<b>楕円曲線エルガマル暗号</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (暗号化と復号)">
                <p><InlineMath math="b = 4" />、<InlineMath math="B = (3,4)" />、<InlineMath math="M = 3P = (2,1)" />、<InlineMath math="k = 2" /> とする。暗号文は <InlineMath math="(2P, 3P + 8P)" /> で、<InlineMath math="8P = 2B" />、<InlineMath math="3P + 8P = 2P" /> である。復号は <InlineMath math="2P - 4 (2P) = -6P = 3P" /> で、<InlineMath math="M" /> に戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">暗号化では、共有点を平文の点に足して隠します。受信者だけが共有点を再現できるので、引き算で平文を取り戻せます。この正しさは、群の演算の性質から直ちに分かります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (復号の正しさ)">
                <p>暗号文 <InlineMath math="(C_1, C_2)" /> に対して、<InlineMath math="C_2 - b C_1 = M" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_2 - b C_1 = M + kbP - b kP = M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">乱数を使うことで、同じ平文が毎回異なる暗号文になります。暗号文を見比べても、平文が同じかどうかは分かりません。乱数を変えた場合を計算します。</p>

            <ContentBox type="example" title="Example 5.4-3 (送信の乱数)">
                <p>同じ <InlineMath math="M" /> でも、<InlineMath math="k = 1" /> なら暗号文は <InlineMath math="(P, M + B) = (P, 7P)" /> となり、前の例と異なる。乱数は毎回変える必要がある。</p>
            </ContentBox>

            <p className="leading-relaxed">これらの方式は、点の位数が大きい素数を含む曲線を使うことで、安全性を保ちます。反対に、位数が小さい素因数だけをもつ群では、離散対数が簡単に解けてしまいます。この弱点を、今度は素因数を探す側から積極的に利用するのが、次の方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円曲線法による素因数分解</h2>

            <p className="leading-relaxed">レンストラの楕円曲線法は、法を合成数 <InlineMath math="n" /> として楕円曲線の加法を実行します。傾きの分母が法 <InlineMath math="n" /> で逆元をもたないとき、その最大公約数が因数を与えます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (因数が現れる条件)">
                <p><InlineMath math="n" /> を合成数とし、法 <InlineMath math="n" /> で点の加法を行う。傾きの分母 <InlineMath math="v" /> について <InlineMath math="1 < \gcd(v, n) < n" /> ならば、<InlineMath math="n" /> の非自明な約数が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gcd(v, n)" /> は <InlineMath math="n" /> を割り、仮定から <InlineMath math="1" /> でも <InlineMath math="n" /> でもない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題は単純ですが、重要な点は、法が素数でないために、群が正しく定義できないことが、そのまま情報になるという発想です。中国剰余定理で言えば、法pの群と法qの群の振る舞いのずれを捉えていることになります。</p>

            <ContentBox type="example" title="Example 5.4-4 (35の分解)">
                <p><InlineMath math="n = 35" />、<InlineMath math="y^2 = x^3 + x + 1" />、<InlineMath math="P = (0,1)" /> とする。<InlineMath math="2P = (9,12)" />、<InlineMath math="4P = (28, 34)" /> まで計算できる。<InlineMath math="5P = 4P + P" /> の分母は <InlineMath math="28" /> で、<InlineMath math="\gcd(28, 35) = 7" /> だから、<InlineMath math="35 = 7 \cdot 5" /> が分かる。</p>
            </ContentBox>

            <p className="leading-relaxed">この現象の理由は、法 <InlineMath math="7" /> の曲線では <InlineMath math="P" /> の位数が <InlineMath math="5" /> で、法 <InlineMath math="5" /> の曲線では <InlineMath math="9" /> であることです。<InlineMath math="5P" /> は法 <InlineMath math="7" /> では無限遠点ですが、法 <InlineMath math="5" /> ではそうでないので、分母が法 <InlineMath math="7" /> だけで <InlineMath math="0" /> になります。実際の方法では、多くの素数の冪の積 <InlineMath math="k" /> をとって <InlineMath math="kP" /> を計算します。素因数 <InlineMath math="p" /> を法とする群の位数が小さい素因数だけをもてば、途中で因数が現れます。曲線を取り替えれば、何度でも試せることが大きな利点です。</p>

            <ContentBox type="remark" title="レンストラの方法の強み">
                <p>楕円曲線法の手間は、<InlineMath math="n" /> の大きさではなく、見つける素因数の大きさで主に決まります。そのため、大きな数の中にある中くらいの素因数を見つけるのに適しています。曲線の群の位数は、<InlineMath math="p + 1" /> の近くの様々な値をとるので、幸運な曲線に当たる機会があります。</p>
            </ContentBox>

            <p className="leading-relaxed">楕円曲線は、暗号を作る側と、素因数を探す側の両方で使われます。次の章では、曲線から離れて、2変数の2次式で表される整数を調べます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円曲線の鍵共有と暗号は、群の離散対数の難しさに基づく。</li>
                    <li>合成数を法とする加法で分母が可逆でなければ、因数が得られる。</li>
                    <li>楕円曲線法は、素因数が小さいほど速く見つかる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
