import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function StreamCiphersAndPRG() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">擬似乱数生成器があれば、ワンタイムパッドの欠点を、ほとんど解消できそうです。短い鍵 <InlineMath math="k" /> から長い列 <InlineMath math="G(k)" /> を作り、これをワンタイムパッドの鍵として使えばよいのです。こうして作る暗号を、ストリーム暗号（stream cipher）とよびます。鍵の長さは、平文の長さによらなくなります。</p>

            <p className="leading-relaxed">ただし、このとき、§1.4 で証明した完全秘匿性は失われます。鍵が平文より短いので、Theorem 1.4-2 により、完全秘匿にはなりえないからです。それでも、計算量的な意味で安全であることを証明できます。この節では、そのための安全性の定義（盗聴者に対する識別実験）を与え、PRG の安全性から暗号の安全性を導く帰着を、具体的に実行します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PRGを用いた暗号</h2>

            <p className="leading-relaxed">ストリーム暗号の構成は、PRG の出力を、ワンタイムパッドの鍵として使うだけです。暗号化も復号も、鍵から作った列との XOR 1 回です。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (PRG ストリーム暗号)">
                <p>PRG <InlineMath math="G" />（出力の長さ <InlineMath math="\ell(n)" />）に対して、<b>PRG ストリーム暗号</b>を、<InlineMath math="\mathcal{M} = \mathcal{C} = \{0, 1\}^{\ell(n)}" /> 上の次の暗号方式として定める。</p>
                <BlockMath math="\begin{aligned} \mathrm{Gen} &: \{0, 1\}^n \text{ から一様に } k \text{ を選ぶ} \\ \mathrm{Enc}_k(m) &= G(k) \oplus m \\ \mathrm{Dec}_k(c) &= G(k) \oplus c \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (小さな生成器による暗号化)">
                <p>仕組みを見るための小さな例として、3 ビットの種 <InlineMath math="k = k_1 k_2 k_3" /> を 8 ビットに伸ばす、次の関数 <InlineMath math="G" /> を使う（これは、暗号としては安全でない、計算の流れを見るための例である）。</p>
                <BlockMath math="G(k) = k_1\, k_2\, k_3\, (k_1 \oplus k_2)\, (k_2 \oplus k_3)\, (k_3 \oplus k_1)\, (k_1 \oplus k_2 \oplus k_3)\, 0" />
                <p>鍵 <InlineMath math="k = 101" /> では、<InlineMath math="G(k) = 10111000" /> である。平文 <InlineMath math="m = 01101001" /> を暗号化すると、<InlineMath math="c = G(k) \oplus m = 11010001" /> を得る。復号は <InlineMath math="G(k) \oplus c = 10111000 \oplus 11010001 = 01101001" /> で、平文に戻る。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>PRG ストリーム暗号。短い鍵 <InlineMath math="k" /> を PRG <InlineMath math="G" /> で長い列 <InlineMath math="G(k)" /> に伸ばし、平文 <InlineMath math="m" /> と XOR して暗号文 <InlineMath math="c" /> を得る。復号は、同じ列との XOR である。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">この暗号の安全性は、どのように定義すればよいでしょうか。完全秘匿性（Proposition 1.3-2）は、識別実験で、攻撃者の成功確率が 1/2 であることと同値でした。この実験の攻撃者を確率的多項式時間に限り、成功確率に、無視できる量の余裕を許します。これが、盗聴者に対する計算量的安全性です。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (盗聴者に対する安全性)">
                <p>暗号方式 <InlineMath math="\Pi = (\mathrm{Gen}, \mathrm{Enc}, \mathrm{Dec})" /> と攻撃者 <InlineMath math="\mathcal{A}" /> に対し、安全パラメータ <InlineMath math="n" /> での<b>識別実験</b> <InlineMath math="\mathrm{PrivK}^{\mathrm{eav}}_{\mathcal{A}, \Pi}(n)" /> を次で定める。</p>
                <p>(1) <InlineMath math="\mathcal{A}(1^n)" /> が、同じ長さの 2 つの平文 <InlineMath math="m_0, m_1" /> を出力する。</p>
                <p>(2) 鍵 <InlineMath math="k \leftarrow \mathrm{Gen}(1^n)" /> と、一様なビット <InlineMath math="b" /> を選び、<InlineMath math="c \leftarrow \mathrm{Enc}_k(m_b)" /> を <InlineMath math="\mathcal{A}" /> に渡す。</p>
                <p>(3) <InlineMath math="\mathcal{A}" /> が <InlineMath math="b'" /> を出力する。<InlineMath math="b' = b" /> のとき実験の出力を 1、そうでなければ 0 とする。</p>
                <p>すべての PPT の攻撃者 <InlineMath math="\mathcal{A}" /> について、次を満たす無視できる関数 <InlineMath math="\varepsilon" /> が存在するとき、<InlineMath math="\Pi" /> は<b>盗聴者に対して安全（EAV 安全、eavesdropping-secure）</b>であるという。</p>
                <BlockMath math="\Pr\bigl[\mathrm{PrivK}^{\mathrm{eav}}_{\mathcal{A}, \Pi}(n) = 1\bigr] \le \frac{1}{2} + \varepsilon(n)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (シーザー暗号は EAV 安全でない)">
                <p>1 文字ごとに同じ鍵 <InlineMath math="k" /> でずらす、平文が 2 文字のシーザー暗号（Example 1.3-4）を考える。攻撃者は、<InlineMath math="m_0 = \mathrm{AA}" /> と <InlineMath math="m_1 = \mathrm{AB}" /> を出力し、受け取った暗号文 <InlineMath math="(c_1, c_2)" /> が <InlineMath math="c_1 = c_2" /> ならば <InlineMath math="b' = 0" />、そうでなければ <InlineMath math="b' = 1" /> と出力する。成功確率は 1 なので、<InlineMath math="1/2 + \varepsilon" /> という上界を、無視できる <InlineMath math="\varepsilon" /> では満たせない。鍵が 26 通りしかないという以前に、構造上、暗号文が平文の「文字が等しいか」という情報を漏らしている。</p>
            </ContentBox>

            <p className="leading-relaxed">では、PRG ストリーム暗号は、この定義の意味で安全でしょうか。次の定理が、安全であることを保証します。鍵が短くても、PRG が良質であれば、盗聴者は、当てずっぽうよりほんの少し（無視できる量）しか、うまく推測できません。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (PRG ストリーム暗号の安全性)">
                <p><InlineMath math="G" /> が PRG ならば、PRG ストリーム暗号は EAV 安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>PPT の攻撃者 <InlineMath math="\mathcal{A}" /> が、<InlineMath math="\Pr[\mathrm{PrivK}^{\mathrm{eav}}_{\mathcal{A}, \Pi}(n) = 1] = 1/2 + \varepsilon(n)" /> を満たすとして、PRG <InlineMath math="G" /> の識別器 <InlineMath math="D" /> を作る。<InlineMath math="D" /> は、長さ <InlineMath math="\ell(n)" /> の入力 <InlineMath math="w" /> を受け取り、次を行う。</p>
                <p className="mt-2">(1) <InlineMath math="\mathcal{A}(1^n)" /> を実行して、<InlineMath math="m_0, m_1" /> を得る。</p>
                <p>(2) 一様なビット <InlineMath math="b" /> を選び、<InlineMath math="c = w \oplus m_b" /> を <InlineMath math="\mathcal{A}" /> に渡して、出力 <InlineMath math="b'" /> を得る。</p>
                <p>(3) <InlineMath math="b' = b" /> ならば 1、そうでなければ 0 を出力する。</p>
                <p className="mt-2"><InlineMath math="w = G(k)" />（<InlineMath math="k" /> は一様）のとき、<InlineMath math="\mathcal{A}" /> の見るものは識別実験とまったく同じなので、<InlineMath math="\Pr[D(G(U_n)) = 1] = 1/2 + \varepsilon(n)" /> である。<InlineMath math="w" /> が一様なとき、<InlineMath math="c = w \oplus m_b" /> はワンタイムパッドの暗号文で、Theorem 1.4-1 と Proposition 1.3-2 から、<InlineMath math="b'" /> は <InlineMath math="b" /> と独立になり、<InlineMath math="\Pr[D(U_{\ell}) = 1] = 1/2" /> である。したがって、<InlineMath math="D" /> の優位性は <InlineMath math="\varepsilon(n)" /> である。<InlineMath math="G" /> が PRG なので、これは無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、前の節の予告どおり、帰着の形をしています。「暗号を破る攻撃者 <InlineMath math="\mathcal{A}" />」を部品として使い、「PRG を破る識別器 <InlineMath math="D" />」を作りました。PRG が破られないという仮定のもとで、暗号も破れない、という構造です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鍵の使い回しと限界</h2>

            <p className="leading-relaxed">PRG ストリーム暗号は、鍵を 1 回しか使わない前提の暗号です。ワンタイムパッドと同じで、同じ鍵（同じ <InlineMath math="G(k)" />）を使って 2 回暗号化すると、平文の情報が漏れます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (鍵の再利用)">
                <p>PRG ストリーム暗号で、同じ鍵 <InlineMath math="k" /> を使って、2 つの平文 <InlineMath math="m_1, m_2" /> を暗号化し、<InlineMath math="c_1, c_2" /> を得たとき、</p>
                <BlockMath math="c_1 \oplus c_2 = m_1 \oplus m_2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c_1 \oplus c_2 = (G(k) \oplus m_1) \oplus (G(k) \oplus m_2) = m_1 \oplus m_2" /> である。同じ <InlineMath math="G(k)" /> が 2 回現れて打ち消し合う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際の攻撃では、平文の一部が既知になることが珍しくありません。メールの定型的な書き出し、ファイルの先頭のヘッダ、プロトコルの決まった命令などです。平文と暗号文の対が 1 組でも分かれば、鍵を再利用している限り、ほかの暗号文もすべて復号できます。</p>

            <ContentBox type="example" title="Example 2.2-3 (既知平文攻撃)">
                <p>Example 2.2-1 の鍵 <InlineMath math="k = 101" /> で、<InlineMath math="m_1 = 01101001" /> が <InlineMath math="c_1 = 11010001" /> に暗号化されたとする。攻撃者が、平文と暗号文の対 <InlineMath math="(m_1, c_1)" /> を知っているとすると、<InlineMath math="m_1 \oplus c_1 = 10111000 = G(k)" /> を計算できる。</p>
                <p className="mt-2">同じ鍵で暗号化された別の暗号文 <InlineMath math="c_2 = 10011110" /> を傍受したら、<InlineMath math="c_2 \oplus G(k) = 10011110 \oplus 10111000 = 00100110" /> で、平文 <InlineMath math="m_2 = 00100110" /> が、鍵 <InlineMath math="k" /> を知らなくても得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="ナンスと、実際のストリーム暗号の使い方">
                <p>実際のストリーム暗号は、鍵 <InlineMath math="k" /> と、メッセージごとに変える値（ナンス、nonce）の組から、列を作ります。送る側は、ナンスを、暗号文とともに公開して送ります。ナンスさえ再利用しなければ、同じ鍵を何度でも使えます。たとえば ChaCha20 は、鍵（256 ビット）、ナンス（96 ビット）、ブロックの番号から、64 バイトずつ鍵ストリームを作ります。</p>
                <p className="mt-2">この仕組みの失敗例として知られるのが、無線 LAN の旧規格 WEP です。ストリーム暗号 RC4 の鍵に、24 ビットだけの初期化値を加えて使っていました。初期化値は約 1700 万通りしかないので、数千個のパケットを集めると、同じ初期化値が重複し、Proposition 2.2-1 のような関係が得られます。ナンスの管理は、ストリーム暗号の安全な使い方に欠かせません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、PRG からストリーム暗号を作り、盗聴者に対する安全性を証明しました。しかし、この安全性は、「1 回だけ暗号化する」という、限定された状況での安全性です。何度も暗号化する状況では、より強い安全性の定義と、より強い道具が必要になります。次の節 §2.3 で、擬似乱数関数を導入します。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PRG ストリーム暗号は、<InlineMath math="G(k)" /> と平文の XOR で暗号化する（Definition 2.2-1）。</li>
                    <li>EAV 安全は、PPT の攻撃者の識別実験の成功確率が <InlineMath math="1/2" /> に無視できる量を加えた値以下であること（Definition 2.2-2）。</li>
                    <li>PRG ストリーム暗号は、PRG の安全性から EAV 安全であることが、帰着で証明できる（Theorem 2.2-1）。</li>
                    <li>同じ鍵の再利用では、暗号文の XOR が平文の XOR を与え、既知平文攻撃で復号できる（Proposition 2.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
