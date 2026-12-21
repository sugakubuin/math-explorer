import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LweBasedEncryption() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">LWE 問題は、「秘密を知らなければ、<InlineMath math="(a, b)" /> が、ランダムな値と見分けがつかない」という性質をもっていました。この性質は、公開鍵暗号の構成に、そのまま使えます。公開鍵を LWE の標本の集まりとして作り、暗号文を、それらを組み合わせた、新しい標本とみなします。秘密鍵 <InlineMath math="s" /> を知っている人だけが、誤差を取り除けて、平文を復元できます。</p>

            <p className="leading-relaxed">この節では、LWE に基づく公開鍵暗号の構成（レゲヴの方式）を定義し、誤差が小さければ、正しく復号できることを証明します。そのうえで、識別 LWE の困難性から、選択平文攻撃に対する安全性を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">LWE 暗号の構成と正確性</h2>

            <ContentBox type="definition" title="Definition 7.3-1 (LWE 公開鍵暗号)">
                <p>パラメータ <InlineMath math="n, m, q" /> と、誤差の分布 <InlineMath math="\chi" /> を固定する。<b>LWE 公開鍵暗号</b>は、次のとおり構成される。</p>
                <p>(1) 鍵生成：一様な行列 <InlineMath math="A \in \mathbb{Z}_q^{m \times n}" />、秘密 <InlineMath math="s \in \mathbb{Z}_q^n" />、誤差 <InlineMath math="e \leftarrow \chi^m" /> を選ぶ。公開鍵を <InlineMath math="(A, b = As + e)" />、秘密鍵を <InlineMath math="s" /> とする。</p>
                <p>(2) 暗号化：1 ビット <InlineMath math="\mu \in \{0, 1\}" /> に対して、2 値のベクトル <InlineMath math="s' \in \{0, 1\}^m" /> と、小さな誤差 <InlineMath math="e' \leftarrow \chi^n" />、<InlineMath math="e'' \leftarrow \chi" /> を選び、</p>
                <BlockMath math="\begin{aligned} u &= A^{\top} s' + e', \\ v &= b^{\top} s' + e'' + \mu \lfloor q/2 \rfloor \end{aligned}" />
                <p>を暗号文 <InlineMath math="(u, v)" /> とする。</p>
                <p>(3) 復号：<InlineMath math="d = v - s^{\top} u \bmod q" /> を計算して、<InlineMath math="0" /> に近ければ <InlineMath math="\mu = 0" />、<InlineMath math="\lfloor q/2 \rfloor" /> に近ければ <InlineMath math="\mu = 1" /> と判定する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (小さなパラメータでの暗号化)">
                <p><InlineMath math="n = 2" />、<InlineMath math="m = 3" />、<InlineMath math="q = 101" /> とする。<InlineMath math="\lfloor q/2 \rfloor = 50" /> である。</p>
                <p className="mt-2">鍵生成：<InlineMath math="A = \begin{pmatrix} 10 & 23 \\ 45 & 12 \\ 7 & 88 \end{pmatrix}" />、<InlineMath math="s = (4, 9)" />、<InlineMath math="e = (1, -2, 1)" /> とすると、<InlineMath math="As = (247, 288, 820) \equiv (45, 86, 12)" /> に <InlineMath math="e" /> を加えて、<InlineMath math="b = (46, 84, 13)" /> である。</p>
                <p className="mt-2">暗号化：<InlineMath math="\mu = 1" />、<InlineMath math="s' = (1, 0, 1)" />、<InlineMath math="e' = (1, -1)" />、<InlineMath math="e'' = 1" /> とする。<InlineMath math="A^{\top} s'" /> は、<InlineMath math="A" /> の第 1 行と第 3 行の和 <InlineMath math="(17, 111)" /> で、<InlineMath math="u = (17, 111) + (1, -1) = (18, 110) \equiv (18, 9)" />。<InlineMath math="b^{\top} s' = 46 + 13 = 59" /> なので、<InlineMath math="v = 59 + 1 + 50 = 110 \equiv 9" />。暗号文は <InlineMath math="(u, v) = ((18, 9), 9)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">復号が正しく行えることを示します。復号の式を展開すると、平文の項と、誤差の項に分かれます。誤差の項が十分に小さいことが、正確性の条件です。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (LWE 暗号の正確性)">
                <p>誤差の総和</p>
                <BlockMath math="E = e^{\top} s' + e'' - s^{\top} e'" />
                <p>の絶対値（<InlineMath math="\mathbb{Z}_q" /> の代表元を <InlineMath math="(-q/2, q/2]" /> にとったもの）が <InlineMath math="q/4" /> より小さければ、LWE 暗号は、正しく復号される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>復号の式を展開する。<InlineMath math="b = As + e" /> と <InlineMath math="u = A^{\top} s' + e'" /> から、</p>
                <BlockMath math="\begin{aligned} d &= v - s^{\top} u \\ &= (As + e)^{\top} s' + e'' + \mu \lfloor q/2 \rfloor - s^{\top} (A^{\top} s' + e') \\ &= s^{\top} A^{\top} s' + e^{\top} s' + e'' + \mu \lfloor q/2 \rfloor - s^{\top} A^{\top} s' - s^{\top} e' \\ &= \mu \lfloor q/2 \rfloor + E \end{aligned}" />
                <p>となる（<InlineMath math="s^{\top} A^{\top} s'" /> が打ち消し合う）。<InlineMath math="|E| < q/4" /> なら、<InlineMath math="\mu = 0" /> のとき <InlineMath math="d = E" /> は <InlineMath math="0" /> から <InlineMath math="q/4" /> 未満にあり、<InlineMath math="\mu = 1" /> のとき <InlineMath math="d = \lfloor q/2 \rfloor + E" /> は <InlineMath math="\lfloor q/2 \rfloor" /> から <InlineMath math="q/4" /> 未満にある。どちらの場合も、<InlineMath math="0" /> と <InlineMath math="\lfloor q/2 \rfloor" /> のうち、近い方を選べば、<InlineMath math="\mu" /> が復元できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-2 (暗号文の復号)">
                <p>Example 7.3-1 の暗号文を復号する。<InlineMath math="s^{\top} u = 4 \cdot 18 + 9 \cdot 9 = 153 \equiv 52" /> で、<InlineMath math="d = 9 - 52 = -43 \equiv 58 \pmod{101}" /> である。<InlineMath math="58" /> は、<InlineMath math="0" /> からの距離が <InlineMath math="43" />、<InlineMath math="50" /> からの距離が <InlineMath math="8" /> で、<InlineMath math="50" /> に近い。したがって、<InlineMath math="\mu = 1" /> と復号される。</p>
                <p className="mt-2">誤差の総和は、<InlineMath math="E = e^{\top} s' + e'' - s^{\top} e' = (1 + 1) + 1 - (4 \cdot 1 + 9 \cdot (-1)) = 3 + 5 = 8" /> で、<InlineMath math="d - 50 = 8" /> に一致する。<InlineMath math="q/4 = 25.25" /> より小さいので、Theorem 7.3-1 の条件を満たしている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安全性の帰着</h2>

            <p className="leading-relaxed">この暗号の安全性は、識別 LWE 問題の困難性に帰着されます。証明の構造は、エルガマル暗号のときと同じで、公開鍵と暗号文を、順に一様な値に置き換えます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (LWE 暗号の安全性)">
                <p>識別 LWE 問題が困難であるとする。このとき、LWE 公開鍵暗号は、選択平文攻撃に対して安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>安全性の実験を、次の 3 つのゲームで比べる。</p>
                <p className="mt-2"><b>ゲーム 0：</b>本物の実験。公開鍵 <InlineMath math="(A, b)" /> は、<InlineMath math="b = As + e" /> である。</p>
                <p className="mt-2"><b>ゲーム 1：</b>公開鍵の <InlineMath math="b" /> を、一様な <InlineMath math="b \in \mathbb{Z}_q^m" /> に置き換える。ゲーム 0 と 1 を区別する攻撃者は、<InlineMath math="m" /> 個の標本 <InlineMath math="(a_i, b_i)" /> が、LWE 分布からのものか、一様なものかを、見分ける。したがって、識別 LWE が困難なら、2 つのゲームの差は無視できる。</p>
                <p className="mt-2"><b>ゲーム 2：</b>暗号文 <InlineMath math="(u, v)" /> を、一様な組に置き換える。ゲーム 1 では、<InlineMath math="(A, b)" /> が一様な <InlineMath math="n + 1" /> 列の行列 <InlineMath math="(A \mid b)" /> で、暗号文は、それに <InlineMath math="s'" /> を掛けて、小さな誤差 <InlineMath math="(e', e'')" /> を足したものである。これは、<InlineMath math="(A \mid b)^{\top}" /> を係数とする、転置の LWE の標本とみなせる。転置された行列は、一様なので、識別 LWE が困難なら、暗号文 <InlineMath math="(u, v)" /> は、一様な値と見分けがつかない。したがって、ゲーム 1 と 2 の差も無視できる。（この段階は、<InlineMath math="m" /> が十分に大きいときの、ランダムな部分和の一様性（残余ハッシュ補題）に頼る。細部は省略する。）</p>
                <p className="mt-2">ゲーム 2 では、暗号文が、平文 <InlineMath math="\mu" /> と独立なので、攻撃者が <InlineMath math="\mu" /> を当てる確率は、ちょうど <InlineMath math="1/2" /> である。3 つのゲームの差の和は無視できるので、本物の実験での攻撃者の成功確率は、<InlineMath math="1/2" /> に無視できる量を足した値以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方式の弱点は、暗号文が大きいことです。1 ビットを暗号化するのに、<InlineMath math="n + 1" /> 個の <InlineMath math="\mathbb{Z}_q" /> の元が要ります。</p>

            <ContentBox type="example" title="Example 7.3-3 (暗号文の大きさ)">
                <p>暗号文は、<InlineMath math="u \in \mathbb{Z}_q^n" /> と <InlineMath math="v \in \mathbb{Z}_q" /> の、合わせて <InlineMath math="n + 1" /> 個の元で、約 <InlineMath math="(n + 1) \log_2 q" /> ビットである。<InlineMath math="n = 256" />、<InlineMath math="q = 3329" /> では、<InlineMath math="257 \times \log_2 3329 \approx 257 \times 11.7 \approx 3000" /> ビット、すなわち約 380 バイトである。平文は 1 ビットなので、暗号文は、約 3000 倍に膨らむ。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="レゲヴの元の方式と、鍵カプセル化への発展">
                <p>ここで紹介したのは、レゲヴの元の方式の、変形（2 値のベクトル <InlineMath math="s'" /> を使うもの）です。元の方式は、公開鍵が <InlineMath math="O(n^2 \log q)" /> ビットと大きく、暗号文は 1 ビットあたり <InlineMath math="O(n \log q)" /> ビットかかりました。この効率の悪さが、実用化の障害でした。</p>
                <p className="mt-2">実用の方式では、平文を 1 ビットずつではなく、まとめて扱い、さらに、公開鍵暗号ではなく、鍵カプセル化（共通鍵を送る）に使います。次の節では、環の構造を使って、公開鍵と暗号文を、大幅に小さくする方法を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、LWE に基づく公開鍵暗号の構成と、正確性、安全性を学びました。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>LWE 公開鍵暗号は、公開鍵 <InlineMath math="(A, b = As + e)" />、暗号文 <InlineMath math="(A^{\top} s' + e', b^{\top} s' + e'' + \mu \lfloor q/2 \rfloor)" /> で、<InlineMath math="v - s^{\top} u" /> から平文を読み取る（Definition 7.3-1）。</li>
                    <li>誤差の総和が <InlineMath math="q/4" /> より小さければ、正しく復号される（Theorem 7.3-1）。</li>
                    <li>識別 LWE が困難なら、選択平文攻撃に対して安全である（Theorem 7.3-2）。</li>
                    <li>暗号文は、平文より、はるかに大きい（Example 7.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
