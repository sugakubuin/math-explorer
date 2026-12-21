import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HashAndSignParadigm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見た RSA 署名には、2 つの問題がありました。1 つは、署名の偽造が可能なことです。もう 1 つは、文書の長さが、法 <InlineMath math="N" /> より短い必要があることです。実際の文書は、数メガバイトから数ギガバイトにもなります。</p>

            <p className="leading-relaxed">この 2 つを同時に解決するのが、ハッシュ署名（hash-then-sign）のパラダイムです。文書を、先にハッシュ関数で短い値にし、その値に署名します。この節では、このパラダイムの安全性を、衝突困難性に帰着し、さらに、ハッシュ値が <InlineMath math="\mathbb{Z}_N^{\times}" /> 全体に写るようにした、全域ハッシュ署名（RSA-FDH）の安全性を、ランダムオラクルモデルで証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">任意長の文書への署名</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (ハッシュ署名)">
                <p><InlineMath math="\Pi = (\mathrm{Gen}, \mathrm{Sign}, \mathrm{Vrfy})" /> を、長さ <InlineMath math="n" /> の文書に対する署名方式、<InlineMath math="H : \{0,1\}^* \to \{0,1\}^n" /> をハッシュ関数とする。<b>ハッシュ署名</b>は、</p>
                <BlockMath math="\mathrm{Sign}'_{\mathit{sk}}(m) = \mathrm{Sign}_{\mathit{sk}}\bigl(H(m)\bigr)" />
                <p>と署名し、検証では、<InlineMath math="\mathrm{Vrfy}_{\mathit{pk}}(H(m), \sigma)" /> を確認する方式である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (RSA 署名にハッシュを組み合わせる)">
                <p>法 <InlineMath math="N" /> が 2048 ビットの RSA 署名では、素朴な方法だと、2048 ビット以下の文書にしか署名できない。ハッシュ署名では、10 MB の文書でも、SHA-256 で 256 ビットのハッシュ値にしてから、そのハッシュ値を RSA で署名できる。署名の長さは、文書の長さにかかわらず、2048 ビット（256 バイト）で一定である。</p>
            </ContentBox>

            <p className="leading-relaxed">ハッシュ関数を挟むと、安全性は、どうなるでしょうか。偽造者が、ハッシュ値の衝突を見つけられるなら、2 つの異なる文書が、同じハッシュ値をもつので、一方の署名が他方にも使えてしまいます。したがって、ハッシュ関数に、衝突困難性が必要です。逆に、衝突困難なら、これ以外の偽造はありえません。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ハッシュ署名の安全性)">
                <p><InlineMath math="\Pi" /> が、長さ <InlineMath math="n" /> の文書に対して偽造不可能で、<InlineMath math="H" /> が衝突困難ならば、ハッシュ署名は、任意長の文書に対して偽造不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ハッシュ署名の攻撃者 <InlineMath math="\mathcal{A}'" /> が、問い合わせた文書 <InlineMath math="m_1, \ldots, m_q" /> と、偽造した組 <InlineMath math="(m, \sigma)" />（<InlineMath math="m \notin \{m_i\}" />）を出力したとする。事象を次の 2 つに分ける。</p>
                <p className="mt-2"><b>事象 1：</b>ある <InlineMath math="i" /> について <InlineMath math="H(m) = H(m_i)" />。このとき、<InlineMath math="m \ne m_i" /> なので、<InlineMath math="(m, m_i)" /> は <InlineMath math="H" /> の衝突である。<InlineMath math="\mathcal{A}'" /> を実行して、衝突を出力する攻撃者を作れる。<InlineMath math="H" /> が衝突困難なので、この事象の確率は、無視できる。</p>
                <p className="mt-2"><b>事象 2：</b>すべての <InlineMath math="i" /> について <InlineMath math="H(m) \ne H(m_i)" />。このとき、<InlineMath math="(H(m), \sigma)" /> は、<InlineMath math="\Pi" /> に対する、新しいハッシュ値 <InlineMath math="H(m)" /> の、有効な署名で、<InlineMath math="\Pi" /> の偽造である。<InlineMath math="\mathcal{A}'" /> の問い合わせ <InlineMath math="m_i" /> に対して、署名オラクルから <InlineMath math="H(m_i)" /> の署名を得て渡すことで、この攻撃者を作れる。<InlineMath math="\Pi" /> が偽造不可能なので、この事象の確率も、無視できる。</p>
                <p className="mt-2">2 つの事象の確率の和は、<InlineMath math="\mathcal{A}'" /> の成功確率以上である。したがって、成功確率は無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、固定長の署名方式が安全でなければ、使えません。しかし、パディングなしの RSA 署名は、偽造可能でした。次に、RSA にハッシュ関数を組み合わせて、ランダムオラクルモデルで、直接証明できる方式を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全域ハッシュ署名</h2>

            <ContentBox type="definition" title="Definition 5.2-2 (RSA-FDH)">
                <p><InlineMath math="H : \{0,1\}^* \to \mathbb{Z}_N^{\times}" /> を、値が <InlineMath math="\mathbb{Z}_N^{\times}" /> 全体に（ほぼ一様に）写るハッシュ関数とする。<b>RSA-FDH</b>（full-domain hash）は、RSA の鍵 <InlineMath math="(N, e, d)" /> のもとで、</p>
                <BlockMath math="\sigma = H(m)^d \bmod N" />
                <p>と署名し、検証では、<InlineMath math="\sigma^e \equiv H(m) \pmod N" /> を確認する方式である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (RSA-FDH の計算)">
                <p><InlineMath math="N = 3233" />、<InlineMath math="e = 17" />、<InlineMath math="d = 2753" /> で、<InlineMath math="H(m) = 1234" /> とする。署名は <InlineMath math="\sigma = 1234^{2753} \bmod 3233 = 1512" /> である。</p>
                <p className="mt-2">検証では、<InlineMath math="\sigma^{17} = 1512^{17} \bmod 3233 = 1234" /> となり、<InlineMath math="H(m)" /> に一致するので、受理される。</p>
            </ContentBox>

            <p className="leading-relaxed">前の節の偽造を、FDH はどう防ぐのでしょうか。署名を先に選んで <InlineMath math="m = \sigma^e" /> とする攻撃では、<InlineMath math="H(m') = \sigma^e" /> となる文書 <InlineMath math="m'" /> を見つける必要があります。ハッシュ関数が一方向なら、これはできません。この直観を、ランダムオラクルモデルで証明します。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (RSA-FDH の安全性)">
                <p>RSA 問題が困難であるとする。ランダムオラクルモデルで、RSA-FDH は、選択文書攻撃のもとで存在的偽造不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>RSA-FDH の攻撃者 <InlineMath math="\mathcal{A}" /> から、RSA 問題を解く <InlineMath math="\mathcal{B}" /> を作る。<InlineMath math="\mathcal{A}" /> は、ハッシュオラクルに高々 <InlineMath math="q_H" /> 回、署名オラクルに高々 <InlineMath math="q_S" /> 回の問い合わせをする。<InlineMath math="\mathcal{B}" /> は、RSA 問題 <InlineMath math="(N, e, y)" /> を受け取る。</p>
                <p className="mt-2"><InlineMath math="\mathcal{B}" /> は、<InlineMath math="1" /> 以上 <InlineMath math="q_H" /> 以下の番号 <InlineMath math="j" /> を一様に選ぶ。<InlineMath math="\mathcal{A}" /> のハッシュオラクルへの <InlineMath math="i" /> 番目の問い合わせ <InlineMath math="m_i" /> に、次のとおり答える。<InlineMath math="i = j" /> のときは <InlineMath math="H(m_j) = y" />、それ以外のときは、一様な <InlineMath math="r_i \in \mathbb{Z}_N^{\times}" /> を選んで <InlineMath math="H(m_i) = r_i^e \bmod N" /> とする。どちらの値も、<InlineMath math="\mathbb{Z}_N^{\times}" /> の一様な元で、本物のランダムオラクルと見分けがつかない。</p>
                <p className="mt-2">署名オラクルへの問い合わせ <InlineMath math="m_i" />（<InlineMath math="i \ne j" />）には、<InlineMath math="r_i" /> を返す。確かに、<InlineMath math="r_i^e = H(m_i)" /> なので、有効な署名である。<InlineMath math="m_j" /> への問い合わせが来たら、中止する。</p>
                <p className="mt-2"><InlineMath math="\mathcal{A}" /> が、<InlineMath math="m_j" /> を署名オラクルに問い合わせることなく、<InlineMath math="m_j" /> の有効な署名 <InlineMath math="\sigma" /> を出力すれば、<InlineMath math="\sigma^e = H(m_j) = y" /> で、<InlineMath math="\sigma" /> は RSA 問題の解である。偽造された文書が、ちょうど <InlineMath math="j" /> 番目の問い合わせである確率は、<InlineMath math="1/q_H" /> 程度で、そのとき中止も起きない。したがって、<InlineMath math="\mathcal{B}" /> の成功確率は、<InlineMath math="\mathcal{A}" /> の成功確率の <InlineMath math="1/q_H" /> 以上である。RSA 問題が困難なので、<InlineMath math="\mathcal{A}" /> の成功確率は、無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="帰着の損失と PSS による改良">
                <p>この証明では、問い合わせ番号 <InlineMath math="j" /> を推測するので、攻撃者の成功確率が <InlineMath math="1/q_H" /> に薄まっています。実用のハッシュ関数への問い合わせの回数 <InlineMath math="q_H" /> は、<InlineMath math="2^{60}" /> 程度まで見込まれるので、この損失は、鍵を長くして補う必要があり、無視できません。</p>
                <p className="mt-2">この損失は、署名にランダムなソルトを加えることで、小さくできます。それが、次の節で扱う RSA-PSS です。PSS の証明では、署名のたびにソルトが新しくなるので、署名オラクルへの応答を、推測なしにシミュレートでき、損失が、ほぼ <InlineMath math="q_S" /> のオーダーに抑えられます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ハッシュ署名のパラダイムと、RSA-FDH の安全性を調べました。次の節では、実用の標準である RSA-PSS の構造と、その安全性を扱います。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハッシュ署名は、文書をハッシュしてから署名し、任意長の文書を扱う（Definition 5.2-1）。</li>
                    <li>固定長の署名が偽造不可能で、ハッシュが衝突困難なら、ハッシュ署名は偽造不可能である（Theorem 5.2-1）。</li>
                    <li>RSA-FDH は、<InlineMath math="\mathbb{Z}_N^{\times}" /> 全体に写るハッシュ値に RSA 署名を施す（Definition 5.2-2）。</li>
                    <li>RSA 問題が困難なら、ランダムオラクルモデルで RSA-FDH は偽造不可能で、証明には <InlineMath math="1/q_H" /> の損失がある（Theorem 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
