import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RsaOaepAndProvableSecurity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、パディングなしの RSA 暗号が、RSA 問題の困難性だけでは守れないことを見ました。では、乱数を加えるパディングを使えば、RSA 問題の困難性から、暗号の安全性を証明できるでしょうか。実は、現実のハッシュ関数を、数学的に扱いやすい理想化されたモデルに置き換えると、それが可能になります。この理想化が、ランダムオラクルモデルです。</p>

            <p className="leading-relaxed">この節では、ランダムオラクルモデルを導入し、RSA にハッシュ関数を組み合わせた暗号の CPA 安全性を示します。そのうえで、標準的なパディングである OAEP の構造と、CCA 安全性を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ランダムオラクルモデル</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (ランダムオラクルモデル)">
                <p><b>ランダムオラクルモデル（random oracle model）</b>では、ハッシュ関数 <InlineMath math="H" /> を、全員（正規の利用者と攻撃者）が、入力を問い合わせて出力を得られる、一様ランダムな関数として扱う。問い合わせ <InlineMath math="x" /> に対する答え <InlineMath math="H(x)" /> は、<InlineMath math="x" /> を初めて問い合わせたときに、一様に選ばれ、以後は同じ答えを返す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (オラクルの表)">
                <p>出力が 4 ビットのランダムオラクルを、表で実現する。最初は表が空である。入力 <InlineMath math="5" /> が問い合わせられたら、<InlineMath math="0" /> 以上 <InlineMath math="15" /> 以下の値を一様に選び、たとえば <InlineMath math="H(5) = 11" /> と表に記録して返す。次に入力 <InlineMath math="9" /> が問い合わせられたら、新しい値（たとえば <InlineMath math="H(9) = 2" />）を選んで記録する。もう一度 <InlineMath math="5" /> が問い合わせられたら、表を見て、同じ <InlineMath math="11" /> を返す。この表のとおりの応答は、一様ランダムな関数と、見分けがつかない。</p>
            </ContentBox>

            <p className="leading-relaxed">ランダムオラクルモデルでの安全性の証明は、「攻撃者が、ある特定の入力をオラクルに問い合わせない限り、その入力に対する出力は、攻撃者から見て完全に一様で、何も分からない」という性質を使います。この性質を使うと、RSA 暗号にハッシュ関数を組み合わせた、次の方式が、CPA 安全になります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ハッシュ関数つき RSA の CPA 安全性)">
                <p>RSA 問題が困難であるとする。ランダムオラクルモデルで、<InlineMath math="H : \mathbb{Z}_N \to \{0,1\}^\ell" /> を用いて、平文 <InlineMath math="m \in \{0,1\}^\ell" /> の暗号化を、一様な <InlineMath math="r \in \mathbb{Z}_N^{\times}" /> について</p>
                <BlockMath math="\mathrm{Enc}(m) = \bigl(r^e \bmod N,\ H(r) \oplus m\bigr)" />
                <p>と定める。この公開鍵暗号は、選択平文攻撃に対して安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>チャレンジの暗号文を <InlineMath math="(c_1, c_2) = (r^e \bmod N,\ H(r) \oplus m_b)" /> とする。攻撃者が、オラクルに <InlineMath math="r" /> を問い合わせる事象を <InlineMath math="\mathsf{Query}" /> と書く。</p>
                <p className="mt-2">事象 <InlineMath math="\mathsf{Query}" /> が起きない間、<InlineMath math="H(r)" /> は、攻撃者が知るすべての情報と独立な一様乱数である。したがって、<InlineMath math="c_2 = H(r) \oplus m_b" /> も一様乱数で、<InlineMath math="b" /> について何の情報も持たない。このとき、攻撃者が <InlineMath math="b" /> を当てる確率は、ちょうど <InlineMath math="1/2" /> である。よって、</p>
                <BlockMath math="\Pr[b' = b] \le \frac{1}{2} + \Pr[\mathsf{Query}]" />
                <p>が成り立つ。</p>
                <p className="mt-2">あとは、<InlineMath math="\Pr[\mathsf{Query}]" /> が無視できることを示す。そのために、<InlineMath math="\mathsf{Query}" /> を起こす攻撃者 <InlineMath math="\mathcal{A}" /> から、RSA 問題を解く攻撃者 <InlineMath math="\mathcal{B}" /> を作る。<InlineMath math="\mathcal{B}" /> は、RSA 問題 <InlineMath math="(N, e, c_1)" /> を受け取る。<InlineMath math="c_1" /> をチャレンジ暗号文の第 1 成分とし、第 2 成分は一様な <InlineMath math="c_2" /> として、<InlineMath math="\mathcal{A}" /> に渡す。<InlineMath math="\mathcal{A}" /> のオラクルへの問い合わせ <InlineMath math="x" /> には、表を使って答えを返す。<InlineMath math="\mathcal{A}" /> の問い合わせのうち、<InlineMath math="x^e \equiv c_1 \pmod N" /> を満たすものがあれば、それが RSA 問題の解である。<InlineMath math="\mathsf{Query}" /> が起きたとき、<InlineMath math="\mathcal{B}" /> は必ずこの <InlineMath math="x = r" /> を見つける。</p>
                <p className="mt-2">RSA 問題が困難なので、<InlineMath math="\mathcal{B}" /> の成功確率、すなわち <InlineMath math="\Pr[\mathsf{Query}]" /> は無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方式を、小さな数で計算してみます。ここでは、ハッシュ関数の代わりに、簡単な関数を使います。</p>

            <ContentBox type="example" title="Example 4.4-2 (マスクによる暗号化)">
                <p><InlineMath math="N = 3233" />、<InlineMath math="e = 17" />、<InlineMath math="r = 100" /> とする。4 ビットの平文 <InlineMath math="m = 9" /> を暗号化する。ハッシュ関数の代わりに、<InlineMath math="H(r) = (7r + 3) \bmod 16" /> を使うと、<InlineMath math="H(100) = 703 \bmod 16 = 15" /> である。</p>
                <p className="mt-2">暗号文は、<InlineMath math="c_1 = 100^{17} \bmod 3233 = 1773" />、<InlineMath math="c_2 = 15 \oplus 9 = 6" />、すなわち <InlineMath math="(1773, 6)" /> である。復号では、<InlineMath math="r = 1773^{2753} \bmod 3233 = 100" /> を求め、<InlineMath math="H(100) \oplus 6 = 15 \oplus 6 = 9" /> として、平文が戻る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">OAEP パディング</h2>

            <p className="leading-relaxed">Theorem 4.4-1 の方式は CPA 安全ですが、暗号文が、RSA の出力に加えて、平文と同じ長さの部分を持つので、長くなります。また、CCA 安全ではありません。実用の標準は、OAEP（Optimal Asymmetric Encryption Padding）と呼ばれるパディングです。OAEP は、平文に冗長な 0 を付けて、乱数でマスクし、その結果で乱数をマスクする、2 段のフェイステル型の変換です。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (OAEP)">
                <p><InlineMath math="G : \{0,1\}^{k_0} \to \{0,1\}^{n - k_0}" /> と <InlineMath math="H : \{0,1\}^{n - k_0} \to \{0,1\}^{k_0}" /> を、ハッシュ関数（ランダムオラクル）とする。平文 <InlineMath math="m \in \{0,1\}^{n - k_0 - k_1}" /> と、一様な <InlineMath math="r \in \{0,1\}^{k_0}" /> に対して、<b>OAEP の変換</b>は</p>
                <BlockMath math="\begin{aligned} X &= (m \,\|\, 0^{k_1}) \oplus G(r), \\ Y &= r \oplus H(X) \end{aligned}" />
                <p>を計算して、<InlineMath math="X \| Y" />（<InlineMath math="n" /> ビット）を出力する。この <InlineMath math="X \| Y" /> に RSA の暗号化を施す。</p>
                <p>逆変換は、<InlineMath math="r = Y \oplus H(X)" /> を求め、<InlineMath math="Z = X \oplus G(r)" /> を計算して、<InlineMath math="Z" /> の末尾 <InlineMath math="k_1" /> ビットがすべて 0 か検査する。すべて 0 なら、<InlineMath math="Z" /> の先頭の部分を平文として返し、そうでなければ棄却する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (小さな OAEP の計算)">
                <p><InlineMath math="n = 12" />、<InlineMath math="k_0 = k_1 = 4" /> とし、平文は 4 ビットである。<InlineMath math="G(r) = (17r + 5) \bmod 256" />、<InlineMath math="H(X) = (3X + 1) \bmod 16" /> という簡単な関数を使う。平文 <InlineMath math="m = 1011" />（11）と、乱数 <InlineMath math="r = 0110" />（6）で、変換を計算する。</p>
                <p className="mt-2"><InlineMath math="m \| 0^4 = 10110000" />（176）、<InlineMath math="G(6) = 107" /> なので、<InlineMath math="X = 176 \oplus 107 = 219 = 11011011" />。<InlineMath math="H(219) = 658 \bmod 16 = 2" /> なので、<InlineMath math="Y = 6 \oplus 2 = 4 = 0100" />。出力は <InlineMath math="X \| Y = 110110110100" /> である。</p>
                <p className="mt-2">逆変換では、<InlineMath math="r = Y \oplus H(X) = 4 \oplus 2 = 6" />、<InlineMath math="Z = X \oplus G(6) = 219 \oplus 107 = 176 = 10110000" /> となる。末尾の 4 ビットはすべて 0 なので検査に通り、平文 <InlineMath math="1011" /> が戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">OAEP の変換が、正しく元に戻ること、そして、でたらめな入力は、検査にほとんど通らないことを示します。後者が、OAEP が暗号文の書き換えを防ぐ仕組みの核心です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (OAEP の逆変換と検査)">
                <p>(1) OAEP の変換の出力 <InlineMath math="X \| Y" /> に、逆変換を施すと、元の平文が返る。</p>
                <p>(2) <InlineMath math="n" /> ビットの一様な入力が、逆変換の検査に通る確率は <InlineMath math="2^{-k_1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="r' = Y \oplus H(X) = r \oplus H(X) \oplus H(X) = r" /> である（同じ値の XOR は、2 回行うと打ち消し合う）。次に、<InlineMath math="Z = X \oplus G(r) = (m \| 0^{k_1}) \oplus G(r) \oplus G(r) = m \| 0^{k_1}" /> となり、検査に通って、<InlineMath math="m" /> が返る。</p>
                <p className="mt-2">(2) 入力 <InlineMath math="X \| Y" /> が一様なら、<InlineMath math="X" /> を固定したとき、<InlineMath math="Y" /> は一様である。したがって、<InlineMath math="r = Y \oplus H(X)" /> は一様で、<InlineMath math="G(r)" />（ランダムオラクルの出力）は一様である。よって、<InlineMath math="Z = X \oplus G(r)" /> の末尾 <InlineMath math="k_1" /> ビットが、すべて 0 になる確率は、<InlineMath math="2^{-k_1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際の規格では、ハッシュ関数に SHA-256 を使い、パラメータが定まっています。これで、1 回に暗号化できる平文の長さが決まります。</p>

            <ContentBox type="example" title="Example 4.4-4 (2048 ビット RSA の最大平文長)">
                <p>PKCS#1 の RSA-OAEP では、法のバイト数を <InlineMath math="k" />、ハッシュ値のバイト数を <InlineMath math="h" /> とすると、平文は、最大 <InlineMath math="k - 2h - 2" /> バイトである。2048 ビットの RSA（<InlineMath math="k = 256" />）と SHA-256（<InlineMath math="h = 32" />）なら、<InlineMath math="256 - 64 - 2 = 190" /> バイトまでである。これを超えるデータは、ハイブリッド暗号で共通鍵を暗号化して送る。</p>
            </ContentBox>

            <p className="leading-relaxed">OAEP を使う RSA 暗号は、ランダムオラクルモデルで、CCA 安全であることが証明されています。ここでは、証明の概略を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-3 (RSA-OAEP の CCA 安全性)">
                <p>RSA 問題が困難であるとする。ランダムオラクルモデルで、RSA-OAEP は、選択暗号文攻撃に対して安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>攻撃者に対して、復号オラクルを、秘密鍵なしで偽装する。攻撃者が、<InlineMath math="G" /> と <InlineMath math="H" /> に問い合わせた値の表を使い、暗号文 <InlineMath math="c" /> の復号の問い合わせに対しては、<InlineMath math="c = (X \| Y)^e" /> となる <InlineMath math="(X, Y)" /> が、表の値から作れるかを調べる。作れて、検査に通るときだけ、平文を返し、それ以外は棄却する。Theorem 4.4-2 (2) より、問い合わせの値を表に載せずに、検査に通る暗号文を作れる確率は <InlineMath math="2^{-k_1}" /> 程度で、無視できる。したがって、偽装は、無視できる誤差で、本物の復号オラクルと一致する。</p>
                <p className="mt-2">偽装した環境で、攻撃者がチャレンジの <InlineMath math="r" /> に関する値を問い合わせない限り、チャレンジ暗号文は、<InlineMath math="b" /> について情報を持たない。問い合わせたなら、その値から、RSA 問題の解を取り出せる。（細部は省略する。）</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="実装の落とし穴：ブライヘンバッハーの攻撃">
                <p>OAEP が普及する前の標準だった PKCS#1 v1.5 のパディングは、復号後の形式が正しいかどうかを、受信者が、エラーとして返す設計でした。1998 年にブライヘンバッハー（Bleichenbacher）は、この「形式が正しいか」という 1 ビットの応答を繰り返し集めると、暗号文を復号できることを示しました。数十万回から数百万回の問い合わせが必要ですが、実際のサーバーが、この攻撃を受けました。</p>
                <p className="mt-2">この攻撃は、CCA 安全でない方式を、現実に破る例です。OAEP でも、実装が、検査に失敗した理由を区別して返すと、同様の問題が起きます。復号の失敗は、どの理由であっても、同じ応答と同じ時間で返すことが、実装の要件です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ランダムオラクルモデルを導入し、ハッシュ関数つき RSA の CPA 安全性と、OAEP の構造を調べました。次の節では、別の数学的な問題、離散対数問題にもとづく、エルガマル暗号を扱います。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ランダムオラクルモデルは、ハッシュ関数を、全員が問い合わせられる一様ランダムな関数として扱う（Definition 4.4-1）。</li>
                    <li>RSA 問題が困難なら、<InlineMath math="(r^e, H(r) \oplus m)" /> は CPA 安全である（Theorem 4.4-1）。</li>
                    <li>OAEP は、平文に 0 を付けて、乱数でマスクする 2 段の変換で、逆変換が元に戻り、ランダムな入力は検査に通らない（Definition 4.4-2、Theorem 4.4-2）。</li>
                    <li>RSA 問題が困難なら、RSA-OAEP は、ランダムオラクルモデルで CCA 安全である（Theorem 4.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
