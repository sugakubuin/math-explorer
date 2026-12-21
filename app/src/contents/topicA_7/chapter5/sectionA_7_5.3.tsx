import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RsaPssSignature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">RSA-FDH は、ハッシュ値が <InlineMath math="\mathbb{Z}_N^{\times}" /> 全体に写る、という要求がありました。実際のハッシュ関数（SHA-256 など）の出力は、2048 ビットの <InlineMath math="N" /> より、ずっと短く、この要求を、そのままは満たせません。出力を引き延ばす工夫が必要で、さらに、証明の損失も、小さくしたいところです。</p>

            <p className="leading-relaxed">この 2 つの要求に応える標準が、RSA-PSS（Probabilistic Signature Scheme）です。署名のたびにランダムなソルトを使い、ハッシュ値を、マスク生成関数で引き延ばして、法 <InlineMath math="N" /> に合う長さのデータを作ります。この節では、PSS の符号化の構造と検証の正確性を調べ、安全性の概略を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PSS パディングの構造</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (PSS 符号化)">
                <p><InlineMath math="\mathrm{Hash}" /> をハッシュ関数（出力 <InlineMath math="h" /> バイト）、<InlineMath math="\mathrm{MGF}" /> を、出力の長さを自由に伸ばせるマスク生成関数、<InlineMath math="\ell" /> をソルトの長さとする。<InlineMath math="k" /> バイトの法 <InlineMath math="N" /> に対する、文書 <InlineMath math="m" /> の <b>PSS 符号化</b>は、次の手順で、<InlineMath math="k" /> バイトのデータ <InlineMath math="\mathrm{EM}" /> を作る。</p>
                <p>(1) ランダムな <InlineMath math="\ell" /> バイトのソルト <InlineMath math="s" /> を選び、<InlineMath math="M' = 0^{8} \,\|\, \mathrm{Hash}(m) \,\|\, s" /> として、<InlineMath math="H' = \mathrm{Hash}(M')" /> を計算する。</p>
                <p>(2) <InlineMath math="\mathrm{DB} = 0\cdots0 \,\|\, \texttt{0x01} \,\|\, s" />（先頭を 0 で埋めて、長さを <InlineMath math="k - h - 1" /> バイトにそろえる）を作り、<InlineMath math="\mathrm{maskedDB} = \mathrm{DB} \oplus \mathrm{MGF}(H')" /> とする。</p>
                <p>(3) 出力を <InlineMath math="\mathrm{EM} = \mathrm{maskedDB} \,\|\, H' \,\|\, \texttt{0xbc}" /> とし、署名を <InlineMath math="\sigma = \mathrm{EM}^d \bmod N" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (各部分のバイト数)">
                <p>2048 ビットの鍵（<InlineMath math="k = 256" /> バイト）、SHA-256（<InlineMath math="h = 32" />）、32 バイトのソルトでは、<InlineMath math="H'" /> が 32 バイト、末尾の 0xbc が 1 バイトである。maskedDB の長さは <InlineMath math="256 - 32 - 1 = 223" /> バイトで、その中身は、0 の列が <InlineMath math="223 - 1 - 32 = 190" /> バイト、0x01 が 1 バイト、ソルトが 32 バイトである。合計は <InlineMath math="223 + 32 + 1 = 256" /> バイトである。</p>
            </ContentBox>

            <p className="leading-relaxed">検証者は、署名 <InlineMath math="\sigma" /> から <InlineMath math="\mathrm{EM} = \sigma^e \bmod N" /> を復元して、符号化を逆にたどります。ソルトは、署名の中に埋め込まれているので、検証者は、ソルトを別に受け取る必要がありません。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (PSS の検証の正確性)">
                <p>PSS で正しく生成された署名は、検証に通る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>検証者は、<InlineMath math="\mathrm{EM} = \sigma^e \bmod N = \mathrm{EM}^{de}" /> を、RSA の正確性（Theorem 4.2-1）から復元できる。<InlineMath math="\mathrm{EM}" /> の末尾が 0xbc であることを確認し、次の順に処理する。</p>
                <p className="mt-2"><InlineMath math="\mathrm{EM}" /> を、<InlineMath math="\mathrm{maskedDB}" /> と <InlineMath math="H'" /> に分け、<InlineMath math="\mathrm{DB} = \mathrm{maskedDB} \oplus \mathrm{MGF}(H')" /> を計算する。XOR を 2 回行うと打ち消し合うので、<InlineMath math="\mathrm{DB}" /> は、元の 0 の列、0x01、ソルト <InlineMath math="s" /> に戻る。ここから <InlineMath math="s" /> を取り出し、<InlineMath math="M' = 0^8 \| \mathrm{Hash}(m) \| s" /> を作り、<InlineMath math="\mathrm{Hash}(M')" /> を計算する。これが <InlineMath math="H'" /> に一致すれば受理する。正しい署名では、一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-2 (ソルトによる署名の違い)">
                <p>同じ文書 <InlineMath math="m" /> に、2 回署名する。1 回目のソルトが <InlineMath math="s_1" />、2 回目が <InlineMath math="s_2 \ne s_1" /> のとき、<InlineMath math="M'_1 \ne M'_2" /> で、<InlineMath math="H'_1 = \mathrm{Hash}(M'_1)" /> と <InlineMath math="H'_2" /> も、ハッシュ関数の衝突困難性から、異なる値になる。よって、<InlineMath math="\mathrm{EM}_1 \ne \mathrm{EM}_2" /> で、署名も異なる。32 バイトのソルトでは、同じ文書に対して、<InlineMath math="2^{256}" /> 通りの、異なる署名がありうる。どの署名も、検証に通る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安全性の概観</h2>

            <p className="leading-relaxed">PSS の利点は、証明が、FDH より、よい形になることです。署名ごとに、新しいソルトを使うので、署名オラクルへの問い合わせのたびに、ハッシュオラクルの値を、新しくデザインでき、「どの問い合わせに、RSA 問題を埋め込むか」を、推測する必要がなくなります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (RSA-PSS の安全性)">
                <p>RSA 問題が困難であるとする。ランダムオラクルモデルで、RSA-PSS は、選択文書攻撃のもとで存在的偽造不可能で、その帰着の損失は、RSA-FDH の <InlineMath math="q_H" /> 倍より小さい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>RSA-FDH の証明と同様に、RSA 問題 <InlineMath math="(N, e, y)" /> を、ハッシュオラクルの応答に埋め込む。FDH では、埋め込む問い合わせの番号を推測する必要があった。PSS では、署名オラクルの問い合わせに対して、ソルト <InlineMath math="s" /> を新しく選び、<InlineMath math="\mathrm{EM}" /> に当たる値を、先に <InlineMath math="r^e" /> の形に決めて、ハッシュオラクルの値を、それに合うようにプログラムする。ソルトが乱数なので、この <InlineMath math="(m, s)" /> が、以前に問い合わせられている確率は、無視できる。</p>
                <p className="mt-2">攻撃者の偽造は、新しい <InlineMath math="(m, s)" /> に対するもので、ハッシュオラクルの値の 1 つを、<InlineMath math="y \cdot r^e" /> の形に決めておけば、偽造から、<InlineMath math="y" /> の <InlineMath math="e" /> 乗根が取り出せる。細部（マスク生成関数の扱いなど）は、省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="PKCS#1 v1.5 署名との違い">
                <p>RSA 署名の古い標準である PKCS#1 v1.5 は、乱数を使わない、決定的な符号化です。実用上、重大な攻撃は見つかっていませんが、ランダムオラクルモデルでの、厳密な安全性の証明はありません。一方、PSS は、安全性の証明がある標準として、新しい規格で推奨されています。TLS 1.3 でも、RSA 署名は、PSS 形式を使います。</p>
                <p className="mt-2">なお、PSS の安全性の証明は、ハッシュ関数をランダムオラクルとみなしています。実際のハッシュ関数が、そのように振る舞うことは、仮定にすぎません。この意味で、証明は、構成の考え方に、構造的な弱点がないことを保証するものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、PSS の符号化と、検証の正確性、安全性の概略を調べました。次の節では、離散対数問題にもとづく署名として、DSA と ECDSA を扱い、署名のたびの乱数が、いかに重要かを見ます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PSS 符号化は、ソルトを加えたハッシュ値を、マスク生成関数でマスクして並べる（Definition 5.3-1）。</li>
                    <li>検証者は、<InlineMath math="\mathrm{EM} = \sigma^e" /> を復元して、マスクを外し、ソルトを取り出して、ハッシュ値を再計算する（Proposition 5.3-1）。</li>
                    <li>同じ文書でも、ソルトが違えば署名が異なる。</li>
                    <li>RSA 問題が困難なら、ランダムオラクルモデルで、RSA-PSS は FDH より損失の小さい帰着で偽造不可能である（Theorem 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
