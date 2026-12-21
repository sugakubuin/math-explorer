import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PublicKeyEncryptionAndSecurity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでに扱った暗号は、通信する 2 人が、あらかじめ同じ秘密の鍵を共有していることを前提にしていました。しかし、初めて通信する相手と、安全に鍵を共有するには、どうすればよいのでしょうか。盗聴されている通信路の上で、秘密の鍵を送ることはできません。この矛盾を解消するのが、公開鍵暗号です。</p>

            <p className="leading-relaxed">公開鍵暗号では、暗号化に使う鍵（公開鍵）と、復号に使う鍵（秘密鍵）を分けます。公開鍵は、誰に知られてもよいものとして公開し、秘密鍵だけを、受信者が手元に隠しておきます。この節では、公開鍵暗号の定義を与え、公開鍵を知る攻撃者に対する安全性を、実験として定式化します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">公開鍵暗号と選択平文攻撃</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (公開鍵暗号)">
                <p><b>公開鍵暗号（public-key encryption）</b>は、次の 3 つの PPT のアルゴリズムの組 <InlineMath math="\Pi = (\mathrm{Gen}, \mathrm{Enc}, \mathrm{Dec})" /> である。</p>
                <p>(1) 鍵生成 <InlineMath math="\mathrm{Gen}(1^n)" />：<b>公開鍵（public key）</b> <InlineMath math="\mathit{pk}" /> と<b>秘密鍵（secret key）</b> <InlineMath math="\mathit{sk}" /> の組を出力する。</p>
                <p>(2) 暗号化 <InlineMath math="\mathrm{Enc}_{\mathit{pk}}(m)" />：公開鍵と平文から、暗号文 <InlineMath math="c" /> を出力する（確率的でもよい）。</p>
                <p>(3) 復号 <InlineMath math="\mathrm{Dec}_{\mathit{sk}}(c)" />：秘密鍵と暗号文から、平文 <InlineMath math="m" /> を出力する。</p>
                <p><b>正確性</b>として、すべての <InlineMath math="(\mathit{pk}, \mathit{sk})" /> と平文 <InlineMath math="m" /> について、</p>
                <BlockMath math="\mathrm{Dec}_{\mathit{sk}}(\mathrm{Enc}_{\mathit{pk}}(m)) = m" />
                <p>が（無視できる確率を除いて）成り立つことを要求する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (鍵配送の個数)">
                <p><InlineMath math="n" /> 人が、どの 2 人の間でも、秘密に通信したい。共通鍵暗号では、2 人ごとに 1 つの鍵が要るので、必要な鍵の数は <InlineMath math="n(n-1)/2" /> である。<InlineMath math="n = 1000" /> のとき、<InlineMath math="1000 \cdot 999 / 2 = 499500" /> 個で、しかも、それぞれを安全に配る必要がある。</p>
                <p className="mt-2">公開鍵暗号では、各人が 1 組の鍵（公開鍵と秘密鍵）をもてばよい。<InlineMath math="n = 1000" /> のとき、1000 組で足り、公開鍵は、掲示板に載せるなど、誰でも見られる形で配ってよい。</p>
            </ContentBox>

            <p className="leading-relaxed">では、公開鍵暗号の安全性は、どう定義すればよいでしょうか。共通鍵暗号のときと同じく、「2 つの平文のうち、どちらが暗号化されたかを当てられない」ことを要求します。ただし、攻撃者は公開鍵を知っているので、好きな平文を、自分で暗号化できます。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (選択平文攻撃に対する安全性)">
                <p>公開鍵暗号 <InlineMath math="\Pi" /> と攻撃者 <InlineMath math="\mathcal{A}" /> に対する実験 <InlineMath math="\mathrm{PubK}^{\mathrm{cpa}}_{\mathcal{A}, \Pi}(n)" /> を、次で定める。</p>
                <p>(1) <InlineMath math="(\mathit{pk}, \mathit{sk}) \leftarrow \mathrm{Gen}(1^n)" /> を生成し、<InlineMath math="\mathit{pk}" /> を <InlineMath math="\mathcal{A}" /> に渡す。</p>
                <p>(2) <InlineMath math="\mathcal{A}" /> は、同じ長さの 2 つの平文 <InlineMath math="m_0, m_1" /> を出力する。</p>
                <p>(3) 一様なビット <InlineMath math="b" /> を選び、<InlineMath math="c \leftarrow \mathrm{Enc}_{\mathit{pk}}(m_b)" /> を <InlineMath math="\mathcal{A}" /> に渡す。</p>
                <p>(4) <InlineMath math="\mathcal{A}" /> は、ビット <InlineMath math="b'" /> を出力する。<InlineMath math="b' = b" /> のとき、実験の出力を 1 とする。</p>
                <p>すべての PPT の攻撃者 <InlineMath math="\mathcal{A}" /> について、</p>
                <BlockMath math="\Pr\bigl[\mathrm{PubK}^{\mathrm{cpa}}_{\mathcal{A}, \Pi}(n) = 1\bigr] \le \frac{1}{2} + \mathrm{negl}(n)" />
                <p>が成り立つとき、<InlineMath math="\Pi" /> は<b>選択平文攻撃に対して安全（CPA 安全）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (決定的な暗号化は破られる)">
                <p>1 ビットの平文 <InlineMath math="m \in \{0, 1\}" /> を、決定的に暗号化する方式を考える。同じ平文は、常に同じ暗号文になる。</p>
                <p className="mt-2">攻撃者は、<InlineMath math="m_0 = 0" />、<InlineMath math="m_1 = 1" /> を出力し、公開鍵を使って、自分で <InlineMath math="c_0 = \mathrm{Enc}_{\mathit{pk}}(0)" /> を計算する。チャレンジの暗号文 <InlineMath math="c" /> が <InlineMath math="c_0" /> に等しければ <InlineMath math="b' = 0" />、そうでなければ <InlineMath math="b' = 1" /> と答える。<InlineMath math="\mathrm{Enc}" /> が決定的なので、この答えは常に正しく、成功確率は 1 になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この例は、1 ビットの平文だけでなく、一般の場合にも成り立ちます。攻撃者が公開鍵を知っているため、暗号化が決定的であることは、それだけで致命的になります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (決定的な公開鍵暗号は CPA 安全でない)">
                <p><InlineMath math="\mathrm{Enc}_{\mathit{pk}}" /> が決定的な公開鍵暗号は、選択平文攻撃に対して安全でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>攻撃者 <InlineMath math="\mathcal{A}" /> は、異なる同じ長さの平文 <InlineMath math="m_0 \ne m_1" /> を出力する。チャレンジの暗号文 <InlineMath math="c" /> を受け取ったら、公開鍵で <InlineMath math="c_0 = \mathrm{Enc}_{\mathit{pk}}(m_0)" /> を自分で計算する。<InlineMath math="c = c_0" /> なら <InlineMath math="b' = 0" />、そうでなければ <InlineMath math="b' = 1" /> と答える。</p>
                <p className="mt-2"><InlineMath math="b = 0" /> のとき、<InlineMath math="c = \mathrm{Enc}_{\mathit{pk}}(m_0) = c_0" /> で、<InlineMath math="\mathcal{A}" /> は正しく答える。<InlineMath math="b = 1" /> のとき、<InlineMath math="c = \mathrm{Enc}_{\mathit{pk}}(m_1)" /> である。正確性から、<InlineMath math="m_0 \ne m_1" /> なら暗号文は異なる（同じなら、復号の結果が 2 通りになってしまう）ので、<InlineMath math="c \ne c_0" /> で、やはり正しく答える。よって、成功確率は 1 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題の結論は、共通鍵暗号のときと違って、公開鍵暗号が「確率的な暗号化」でなければならないことを意味します。同じ平文でも、暗号化するたびに、乱数を使って異なる暗号文にする必要があります。後の節で扱う、乱数を加える RSA（パディング付き）やエルガマル暗号は、この要求を満たすように作られています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複数の暗号文と選択暗号文攻撃</h2>

            <p className="leading-relaxed">Definition 4.1-2 では、攻撃者に、1 つのチャレンジ暗号文しか与えませんでした。しかし、実際には、同じ公開鍵で、たくさんのメッセージが暗号化されます。公開鍵暗号の場合、1 つの平文について安全なら、複数の平文についても安全であることが、示せます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (複数の暗号文への拡張)">
                <p>公開鍵暗号 <InlineMath math="\Pi" /> が、選択平文攻撃に対して安全であるとする。攻撃者が、<InlineMath math="q" /> 個の平文の組 <InlineMath math="(m_{i,0}, m_{i,1})" /> を、同じ <InlineMath math="b" /> に対して暗号化させるとき、攻撃者が <InlineMath math="b" /> を当てる確率は、<InlineMath math="1/2" /> より高々 <InlineMath math="q \cdot \mathrm{negl}(n)" /> しか大きくない。特に、<InlineMath math="q" /> が多項式なら、無視できる量である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ハイブリッド論法を使う。ハイブリッド <InlineMath math="H_j" />（<InlineMath math="j = 0, \ldots, q" />）を、最初の <InlineMath math="j" /> 個の暗号文を <InlineMath math="m_{i,1}" /> の暗号化、残りの <InlineMath math="q - j" /> 個を <InlineMath math="m_{i,0}" /> の暗号化とする実験と定める。<InlineMath math="H_0" /> は <InlineMath math="b = 0" /> の実験、<InlineMath math="H_q" /> は <InlineMath math="b = 1" /> の実験である。</p>
                <p className="mt-2">隣り合う <InlineMath math="H_{j-1}" /> と <InlineMath math="H_j" /> の違いは、<InlineMath math="j" /> 番目の暗号文だけが、<InlineMath math="m_{j,0}" /> の暗号化か <InlineMath math="m_{j,1}" /> の暗号化かである。この差を見分ける攻撃者から、1 つの暗号文に対する CPA の攻撃者 <InlineMath math="\mathcal{B}_j" /> を作る。<InlineMath math="\mathcal{B}_j" /> は、公開鍵 <InlineMath math="\mathit{pk}" /> を受け取り、<InlineMath math="j" /> 番目の組 <InlineMath math="(m_{j,0}, m_{j,1})" /> をチャレンジとして出す。他の暗号文は、<InlineMath math="\mathit{pk}" /> を使って、自分で暗号化できる（公開鍵暗号なので、秘密鍵なしで暗号化できる）。受け取ったチャレンジ暗号文を <InlineMath math="j" /> 番目に埋め込めば、<InlineMath math="b_{\mathrm{ch}} = 0" /> のとき <InlineMath math="H_{j-1}" />、<InlineMath math="b_{\mathrm{ch}} = 1" /> のとき <InlineMath math="H_j" /> を、完全にシミュレートする。</p>
                <p className="mt-2">CPA 安全性から、<InlineMath math="H_{j-1}" /> と <InlineMath math="H_j" /> を見分ける優位性は、無視できる量 <InlineMath math="\varepsilon(n)" /> 以下である。したがって、三角不等式より、<InlineMath math="H_0" /> と <InlineMath math="H_q" /> の差は、高々 <InlineMath math="q \varepsilon(n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共通鍵暗号では、複数の暗号文への拡張が、定義に追加の要求として入りました。公開鍵暗号では、攻撃者が公開鍵を知っているので、複数の暗号文を、自分で暗号化できます。この違いが、拡張を自動的に成り立たせる理由です。</p>

            <p className="leading-relaxed">ところが、現実の攻撃者は、暗号文を見るだけではありません。通信の途中で、暗号文を書き換え、受信者に復号させて、その反応を観察することもあります。これを定式化したのが、選択暗号文攻撃です。</p>

            <ContentBox type="definition" title="Definition 4.1-3 (選択暗号文攻撃に対する安全性)">
                <p>実験 <InlineMath math="\mathrm{PubK}^{\mathrm{cca}}_{\mathcal{A}, \Pi}(n)" /> は、Definition 4.1-2 の実験に、次の変更を加えたものである。攻撃者 <InlineMath math="\mathcal{A}" /> は、チャレンジの前後を通じて、復号オラクル <InlineMath math="\mathrm{Dec}_{\mathit{sk}}(\cdot)" /> を呼べる。ただし、チャレンジの暗号文 <InlineMath math="c" /> そのものを問い合わせることは、許されない。</p>
                <p>すべての PPT の攻撃者について、成功確率が <InlineMath math="1/2 + \mathrm{negl}(n)" /> 以下のとき、<InlineMath math="\Pi" /> は<b>選択暗号文攻撃に対して安全（CCA 安全）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (暗号文の書き換えによる攻撃)">
                <p>公開鍵暗号 <InlineMath math="\mathrm{Enc}_{\mathit{pk}}" /> を使って乱数 <InlineMath math="r" /> を送り、<InlineMath math="r \oplus m" /> で平文を隠す方式を考える。暗号文は <InlineMath math="c = (c_1, c_2)" />（<InlineMath math="c_1 = \mathrm{Enc}_{\mathit{pk}}(r)" />、<InlineMath math="c_2 = r \oplus m" />）である。</p>
                <p className="mt-2">攻撃者は、チャレンジの暗号文 <InlineMath math="(c_1, c_2)" /> の第 2 成分の最下位ビットを反転した <InlineMath math="c' = (c_1, c_2 \oplus 0\cdots01)" /> を、復号オラクルに渡す。<InlineMath math="c' \ne c" /> なので、問い合わせは許される。オラクルの答えは <InlineMath math="m_b \oplus 0\cdots01" /> で、最下位ビットを反転し直せば <InlineMath math="m_b" /> が分かり、<InlineMath math="b" /> が確定する。この方式は、CCA 安全でない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="ハイブリッド暗号：公開鍵暗号と共通鍵暗号の使い分け">
                <p>公開鍵暗号は、共通鍵暗号に比べて、計算が数桁遅く、扱えるデータの長さにも制限があります。そのため、実際のシステムでは、ハイブリッド暗号が使われます。送信者は、使い捨ての共通鍵 <InlineMath math="k" /> を乱数で作り、それを公開鍵暗号で暗号化して送ります。本文は、<InlineMath math="k" /> を鍵とする共通鍵暗号（AES-GCM など）で暗号化します。</p>
                <p className="mt-2">この設計では、公開鍵暗号の部分が CCA 安全で、共通鍵暗号の部分が認証つきなら、全体も CCA 安全になることが、証明されています。TLS などの実用の通信では、この考え方が、鍵交換と本文の暗号化の分担に使われています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、公開鍵暗号の定義と、CPA 安全性、CCA 安全性を与え、暗号化が確率的であるべきことを見ました。次の節では、最初の具体的な公開鍵暗号として、RSA 暗号を構成します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>公開鍵暗号は、鍵生成、暗号化、復号の三つ組で、公開鍵と秘密鍵を分ける（Definition 4.1-1）。</li>
                    <li>CPA 安全性は、公開鍵を知る攻撃者が、2 つの平文のどちらが暗号化されたかを当てられないことである（Definition 4.1-2）。</li>
                    <li>決定的な暗号化は、CPA 安全でない（Proposition 4.1-1）。</li>
                    <li>1 つの暗号文に CPA 安全なら、多項式個の暗号文にも安全である（Theorem 4.1-1）。</li>
                    <li>CCA 安全性は、復号オラクルを使う攻撃者への耐性で、暗号文を書き換えられる方式は破られる（Definition 4.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
