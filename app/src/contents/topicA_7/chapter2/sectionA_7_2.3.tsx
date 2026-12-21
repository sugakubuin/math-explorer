import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PseudorandomFunctionsAndPermutations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">PRG ストリーム暗号は、1 つの鍵で、1 つのメッセージしか安全に暗号化できませんでした。実際の通信では、同じ鍵で、何度も、しかも複数の相手のメッセージを暗号化したいことが普通です。そのためには、鍵ごとに 1 本の長い列を作るのではなく、「入力ごとに、独立な乱数のように見える値を返す」仕組みが必要です。</p>

            <p className="leading-relaxed">その仕組みが、擬似乱数関数（pseudorandom function、PRF）です。この節では、PRF と、それを置換にした擬似乱数置換（PRP）を定義し、現実のブロック暗号との対応を述べます。さらに、PRF から PRG を作り、PRF を使うと、同じ鍵で何度でも暗号化できる、選択平文攻撃に対して安全な暗号が作れることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">擬似乱数関数と置換</h2>

            <p className="leading-relaxed">「入力ごとに独立な乱数」を、数学的に理想化すると、一様ランダムな関数になります。長さ <InlineMath math="n" /> のビット列から長さ <InlineMath math="n" /> のビット列への関数は、全部で <InlineMath math="(2^n)^{2^n}" /> 個あり、その中から一様に選んだものを、ランダム関数とよびます。大きすぎて書き下せませんが、関数値は、問い合わせのたびに、一様な乱数をその場で決めて表に記録すれば、同じ振る舞いをします。</p>

            <p className="leading-relaxed">PRF は、短い鍵で指定される関数で、ランダム関数と区別できないものです。識別器は、関数の中身を見ることはできず、入力を渡して出力を受け取る、「オラクル」とよばれる箱としてだけ、関数を利用できます。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (擬似乱数関数)">
                <p>多項式時間で計算できる鍵つき関数 <InlineMath math="F : \{0, 1\}^n \times \{0, 1\}^{n} \to \{0, 1\}^{n}" />（第 1 引数が鍵、<InlineMath math="F_k(x) = F(k, x)" />）が<b>擬似乱数関数（pseudorandom function、PRF）</b>であるとは、すべての PPT の識別器 <InlineMath math="D" /> について、</p>
                <BlockMath math="\Bigl| \Pr\bigl[D^{F_k(\cdot)}(1^n) = 1\bigr] - \Pr\bigl[D^{f(\cdot)}(1^n) = 1\bigr] \Bigr|" />
                <p>が無視できることをいう。ここで <InlineMath math="k" /> は一様な鍵、<InlineMath math="f" /> は <InlineMath math="\{0, 1\}^n" /> から <InlineMath math="\{0, 1\}^n" /> へのランダム関数で、<InlineMath math="D^{O(\cdot)}" /> は、オラクル <InlineMath math="O" /> に入力を渡して出力を受け取れる <InlineMath math="D" /> を表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (鍵との XOR は PRF でない)">
                <p><InlineMath math="F_k(x) = k \oplus x" /> を考える。識別器 <InlineMath math="D" /> は、オラクルに <InlineMath math="0^n" /> と <InlineMath math="1^n" /> を問い合わせて、出力 <InlineMath math="y_0, y_1" /> を得て、<InlineMath math="y_0 \oplus y_1 = 1^n" /> ならば 1 を出力する。<InlineMath math="F_k" /> に対しては、<InlineMath math="y_0 \oplus y_1 = k \oplus (k \oplus 1^n) = 1^n" /> なので、必ず 1 を出力する。ランダム関数 <InlineMath math="f" /> に対しては、<InlineMath math="f(0^n)" /> と <InlineMath math="f(1^n)" /> が独立に一様なので、<InlineMath math="y_0 \oplus y_1 = 1^n" /> となる確率は <InlineMath math="2^{-n}" /> である。優位性は <InlineMath math="1 - 2^{-n}" /> で、<InlineMath math="F" /> は PRF でない。</p>
            </ContentBox>

            <p className="leading-relaxed">AES のようなブロック暗号は、各鍵で、ブロックの置換（全単射）になっています。これに対応する、置換版の定義も必要です。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (擬似乱数置換)">
                <p>鍵つき関数 <InlineMath math="F : \{0, 1\}^n \times \{0, 1\}^{n} \to \{0, 1\}^{n}" /> で、各鍵 <InlineMath math="k" /> に対して <InlineMath math="F_k" /> が置換（全単射）であり、<InlineMath math="F_k" /> と <InlineMath math="F_k^{-1}" /> がともに多項式時間で計算できるものを、<b>鍵つき置換</b>という。すべての PPT の識別器 <InlineMath math="D" /> について、</p>
                <BlockMath math="\Bigl| \Pr\bigl[D^{F_k(\cdot)}(1^n) = 1\bigr] - \Pr\bigl[D^{\pi(\cdot)}(1^n) = 1\bigr] \Bigr|" />
                <p>が無視できるとき、<InlineMath math="F" /> を<b>擬似乱数置換（pseudorandom permutation、PRP）</b>という。ここで <InlineMath math="\pi" /> は、<InlineMath math="\{0, 1\}^n" /> 上の置換から一様に選んだランダム置換である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (XOR は置換だが PRP でない)">
                <p><InlineMath math="F_k(x) = x \oplus k" /> は、各鍵で <InlineMath math="\{0, 1\}^n" /> の置換で、逆も同じ式で計算できるので、鍵つき置換である。Example 2.3-1 と同じ識別器 <InlineMath math="D" /> は、<InlineMath math="F_k" /> に対して必ず 1 を出力する。ランダム置換 <InlineMath math="\pi" /> では、<InlineMath math="\pi(1^n) = \pi(0^n) \oplus 1^n" /> となる確率は、<InlineMath math="\pi(0^n)" /> を決めた後の <InlineMath math="\pi(1^n)" /> が、残りの <InlineMath math="2^n - 1" /> 個の値から一様に選ばれるので <InlineMath math="1/(2^n - 1)" /> で、無視できる。したがって、<InlineMath math="F" /> は PRP でない。</p>
            </ContentBox>

            <p className="leading-relaxed">AES のような実際のブロック暗号は、PRP として設計されていますが、暗号を構成する証明は、多くの場合、PRF を前提にします。幸い、短い入力のブロック暗号では、PRP とランダム関数の違いは小さいことが、次の命題で分かります。違いを生むのは、出力の衝突だけで、その確率は、誕生日問題で評価できます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (置換補題)">
                <p>オラクルに高々 <InlineMath math="q" /> 回問い合わせる、計算量に制限のない識別器 <InlineMath math="D" /> について、ランダム置換 <InlineMath math="\pi" /> とランダム関数 <InlineMath math="f" />（どちらも <InlineMath math="\{0, 1\}^n" /> 上）に対し、</p>
                <BlockMath math="\Bigl| \Pr\bigl[D^{\pi}(1^n) = 1\bigr] - \Pr\bigl[D^{f}(1^n) = 1\bigr] \Bigr| \le \frac{q(q-1)}{2^{n+1}}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同じ入力への問い合わせは、同じ答えが返るので、一般性を失わず、<InlineMath math="D" /> は相異なる入力 <InlineMath math="x_1, \ldots, x_q" /> だけを問い合わせるとしてよい。応答を <InlineMath math="y_1, \ldots, y_q" /> とし、事象 <InlineMath math="\mathrm{Coll}" /> を「<InlineMath math="y_i = y_j" /> となる <InlineMath math="i \ne j" /> がある」とする。</p>
                <p className="mt-2">ランダム関数のとき、相異なる入力への応答は、独立で一様なので、相異なる値の列 <InlineMath math="(y_1, \ldots, y_q)" /> は、どれも同じ確率 <InlineMath math="2^{-nq}" /> で現れる。したがって、<InlineMath math="\mathrm{Coll}" /> が起きないという条件のもとで、応答の列は、相異なる値の列の上の一様分布に従う。ランダム置換のときの応答の列も、相異なる値の列の上の一様分布である。<InlineMath math="D" /> の問い合わせは、過去の応答から決まるので、2 つの場合の <InlineMath math="D" /> の出力の分布は、<InlineMath math="\mathrm{Coll}" /> が起きないという条件のもとでは等しい。</p>
                <p className="mt-2">よって <InlineMath math="\Pr[D^{\pi} = 1] = \Pr[D^{f} = 1 \mid \neg \mathrm{Coll}]" /> で、</p>
                <BlockMath math="\bigl| \Pr[D^{f} = 1] - \Pr[D^{\pi} = 1] \bigr| \le \Pr[\mathrm{Coll}]" />
                <p>である。ランダム関数で、<InlineMath math="q" /> 個の応答のうち、2 つが一致する確率は、2 つの組 <InlineMath math="\binom{q}{2}" /> 通りのそれぞれで <InlineMath math="2^{-n}" /> 以下なので、和集合の評価から <InlineMath math="\Pr[\mathrm{Coll}] \le q(q-1)/2^{n+1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-3 (ブロック長が 64 ビットの場合)">
                <p>ブロック長 <InlineMath math="n = 64" /> のブロック暗号で、<InlineMath math="q = 2^{32}" /> 回問い合わせると、置換補題の上界は</p>
                <BlockMath math="\frac{q(q-1)}{2^{n+1}} \approx \frac{2^{64}}{2^{65}} = \frac{1}{2}" />
                <p>となり、PRP とランダム関数が、区別できる可能性が高くなる。<InlineMath math="2^{32}" /> ブロックは <InlineMath math="2^{32} \times 8" /> バイト、約 32 GB の通信に相当する。64 ビットのブロック暗号は、1 つの鍵で数十 GB 以上を扱うと、安全性の証明が成り立たなくなり、実際に、そのような長い通信への攻撃が知られている。ブロック長 128 ビットの AES では、この限界は <InlineMath math="2^{64}" /> ブロックになる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">擬似乱数関数からの構成</h2>

            <p className="leading-relaxed">PRF は、PRG よりも強い道具です。まず、PRF から PRG が、簡単に作れることを確かめましょう。PRF の 2 つの異なる入力に対する出力を並べると、ランダム関数なら、独立な 2 つの乱数になります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (PRF から PRG)">
                <p><InlineMath math="F" /> が PRF ならば、次の関数 <InlineMath math="G : \{0, 1\}^n \to \{0, 1\}^{2n}" /> は PRG である。</p>
                <BlockMath math="G(s) = F_s(0^n) \,\|\, F_s(0^{n-1}1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> の PPT の識別器 <InlineMath math="D" /> から、<InlineMath math="F" /> の識別器 <InlineMath math="D'" /> を作る。<InlineMath math="D'" /> は、オラクルに <InlineMath math="x_1 = 0^n" /> と <InlineMath math="x_2 = 0^{n-1}1" /> を問い合わせて、<InlineMath math="y_1, y_2" /> を得て、<InlineMath math="D(y_1 \| y_2)" /> の出力をそのまま出力する。</p>
                <p className="mt-2">オラクルが <InlineMath math="F_s" />（<InlineMath math="s" /> は一様）のとき、<InlineMath math="D" /> が見るのは <InlineMath math="G(s)" /> である。オラクルがランダム関数 <InlineMath math="f" /> のとき、<InlineMath math="x_1 \ne x_2" /> なので、<InlineMath math="f(x_1) \| f(x_2)" /> は、一様な <InlineMath math="2n" /> ビット列である。したがって、<InlineMath math="D'" /> の優位性は、<InlineMath math="D" /> の <InlineMath math="G" /> に対する優位性と等しい。<InlineMath math="F" /> が PRF なので、これは無視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">PRF の本領は、同じ鍵で、何度でも暗号化できる暗号が作れることです。そのためには、複数回の暗号化を許す、より強い安全性の定義が必要です。攻撃者が、鍵を知らないまま、好きな平文を暗号化してもらえるという状況（選択平文攻撃）を想定して、定義します。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (対称鍵暗号の選択平文攻撃に対する安全性)">
                <p>暗号方式 <InlineMath math="\Pi" /> と攻撃者 <InlineMath math="\mathcal{A}" /> に対する識別実験 <InlineMath math="\mathrm{PrivK}^{\mathrm{cpa}}_{\mathcal{A}, \Pi}(n)" /> を、次で定める。</p>
                <p>(1) 鍵 <InlineMath math="k \leftarrow \mathrm{Gen}(1^n)" /> を選ぶ。</p>
                <p>(2) <InlineMath math="\mathcal{A}" /> は、暗号化オラクル <InlineMath math="\mathrm{Enc}_k(\cdot)" /> を何度でも呼べる状態で、同じ長さの 2 つの平文 <InlineMath math="m_0, m_1" /> を出力する。</p>
                <p>(3) 一様なビット <InlineMath math="b" /> を選び、<InlineMath math="c \leftarrow \mathrm{Enc}_k(m_b)" /> を <InlineMath math="\mathcal{A}" /> に渡す。</p>
                <p>(4) <InlineMath math="\mathcal{A}" /> は、引き続き暗号化オラクルを呼べる状態で、<InlineMath math="b'" /> を出力する。<InlineMath math="b' = b" /> のとき実験の出力は 1 とする。</p>
                <p>すべての PPT の攻撃者について、実験の出力が 1 になる確率が <InlineMath math="1/2" /> に無視できる量を加えた値以下のとき、<InlineMath math="\Pi" /> は<b>選択平文攻撃に対して安全（CPA 安全、CPA-secure）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (決定的な暗号は CPA 安全でない)">
                <p>暗号化が決定的で、同じ鍵と同じ平文に対して、つねに同じ暗号文を返す暗号方式を考える。攻撃者は、<InlineMath math="m_0 = 0^n" />、<InlineMath math="m_1 = 1^n" /> を出力する前に、暗号化オラクルに <InlineMath math="m_0" /> を問い合わせて、暗号文 <InlineMath math="c_0" /> を得る。チャレンジの暗号文 <InlineMath math="c" /> を受け取ったら、<InlineMath math="c = c_0" /> ならば <InlineMath math="b' = 0" />、そうでなければ <InlineMath math="b' = 1" /> と出力する。成功確率は 1 である。したがって、CPA 安全な暗号は、同じ平文に対しても、暗号文が毎回変わるように、乱数を使う必要がある。</p>
            </ContentBox>

            <p className="leading-relaxed">では、PRF を使って、乱数を含む暗号を作りましょう。暗号化のたびに、新しい乱数 <InlineMath math="r" /> を選び、<InlineMath math="F_k(r)" /> をマスクにして、平文を隠します。乱数 <InlineMath math="r" /> は、暗号文の一部として、公開して送ります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (PRF を使った CPA 安全な暗号)">
                <p><InlineMath math="F" /> が PRF で、<InlineMath math="\mathcal{M} = \{0, 1\}^n" /> のとき、次の暗号方式は CPA 安全である。</p>
                <BlockMath math="\begin{aligned} \mathrm{Enc}_k(m) &= (r,\ F_k(r) \oplus m) \qquad (r \text{ は一様な } n \text{ ビット列}) \\ \mathrm{Dec}_k(r, s) &= F_k(r) \oplus s \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>この暗号方式を <InlineMath math="\Pi" /> とし、<InlineMath math="F_k" /> をランダム関数 <InlineMath math="f" /> に置き換えた方式を <InlineMath math="\tilde{\Pi}" /> とする。PPT の攻撃者 <InlineMath math="\mathcal{A}" /> が、暗号化オラクルを高々 <InlineMath math="q(n)" /> 回呼ぶとする（<InlineMath math="q" /> は多項式）。</p>
                <p className="mt-2">(1) <InlineMath math="\Pi" /> と <InlineMath math="\tilde{\Pi}" /> の差：PRF の識別器 <InlineMath math="D" /> を作る。<InlineMath math="D" /> は、オラクル <InlineMath math="O" />（<InlineMath math="F_k" /> かランダム関数）を使って、<InlineMath math="\mathcal{A}" /> に実験を見せる。<InlineMath math="\mathcal{A}" /> が平文 <InlineMath math="m" /> の暗号化を求めたら、一様な <InlineMath math="r" /> を選び、<InlineMath math="(r, O(r) \oplus m)" /> を返す。チャレンジも同様に <InlineMath math="m_b" /> で行い、<InlineMath math="b' = b" /> ならば 1 を出力する。オラクルが <InlineMath math="F_k" /> ならば <InlineMath math="\Pi" /> の実験、ランダム関数ならば <InlineMath math="\tilde{\Pi}" /> の実験になるので、<InlineMath math="F" /> が PRF であることから、次が無視できる。</p>
                <BlockMath math="\begin{aligned} \Bigl| & \Pr[\mathrm{PrivK}^{\mathrm{cpa}}_{\mathcal{A}, \Pi}(n) = 1] \\ &- \Pr[\mathrm{PrivK}^{\mathrm{cpa}}_{\mathcal{A}, \tilde{\Pi}}(n) = 1] \Bigr| \end{aligned}" />
                <p className="mt-2">(2) <InlineMath math="\tilde{\Pi}" /> の安全性：チャレンジの乱数を <InlineMath math="r^*" />、<InlineMath math="\mathcal{A}" /> が受け取ったオラクルの応答の乱数を <InlineMath math="r_1, \ldots, r_q" /> とする。<InlineMath math="r^* \notin \{r_1, \ldots, r_q\}" /> ならば、<InlineMath math="f(r^*)" /> は、<InlineMath math="\mathcal{A}" /> の見るものと独立な一様な値で、チャレンジの暗号文は、ワンタイムパッドの暗号文になり、<InlineMath math="b" /> について何も教えない。したがって、このとき成功確率は 1/2 である。<InlineMath math="r^* \in \{r_1, \ldots, r_q\}" /> となる確率は、<InlineMath math="r^*" /> が一様で、<InlineMath math="r_i" /> から独立なので、高々 <InlineMath math="q(n)/2^n" /> である。よって</p>
                <BlockMath math="\Pr[\mathrm{PrivK}^{\mathrm{cpa}}_{\mathcal{A}, \tilde{\Pi}}(n) = 1] \le \frac{1}{2} + \frac{q(n)}{2^n}" />
                <p>(1) と (2) を合わせると、<InlineMath math="\Pr[\mathrm{PrivK}^{\mathrm{cpa}}_{\mathcal{A}, \Pi}(n) = 1] \le 1/2 + \text{無視できる量}" /> を得る。<InlineMath math="q(n)/2^n" /> が無視できることは、Example 1.5-3 と Proposition 1.5-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、PRF に関する帰着と、「ランダム関数ならば何も漏れない」という、確率の議論の 2 段に分かれています。第 2 段の障害は、同じ乱数 <InlineMath math="r" /> が 2 回使われることだけで、その確率が <InlineMath math="q/2^n" /> と小さいのです。具体的な値で、暗号化の計算を確かめましょう。</p>

            <ContentBox type="example" title="Example 2.3-5 (4 ビットの暗号化の計算)">
                <p><InlineMath math="n = 4" /> として、ある固定した鍵 <InlineMath math="k" /> について、<InlineMath math="F_k(0011) = 1010" />、<InlineMath math="F_k(1110) = 0101" /> であるとする（関数 <InlineMath math="F_k" /> の値の一部だけを使う）。平文 <InlineMath math="m = 0110" /> を、乱数 <InlineMath math="r = 0011" /> で暗号化すると、</p>
                <BlockMath math="c = (0011,\ 1010 \oplus 0110) = (0011,\ 1100)" />
                <p>である。復号は <InlineMath math="F_k(0011) \oplus 1100 = 1010 \oplus 1100 = 0110" /> で、平文に戻る。同じ平文 <InlineMath math="m = 0110" /> を、別の乱数 <InlineMath math="r = 1110" /> で暗号化すると、<InlineMath math="c' = (1110,\ 0101 \oplus 0110) = (1110,\ 0011)" /> で、暗号文は <InlineMath math="c" /> と異なる。この毎回変わる性質が、Example 2.3-4 の攻撃を防いでいる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="AES と、PRP を前提にする理由">
                <p>実際の暗号では、PRF の代わりに、AES のような PRP を使います。置換補題（Proposition 2.3-1）により、乱数の個数 <InlineMath math="q" /> が、ブロック長 <InlineMath math="n" /> に対して <InlineMath math="2^{n/2}" /> に比べて十分小さければ、PRP を PRF として使えるからです。AES のブロック長 128 ビットでは、<InlineMath math="2^{64}" /> ブロックまでが、この近似の限度です。</p>
                <p className="mt-2">なお、Theorem 2.3-2 の方式は、鍵と、暗号化の乱数の組を使い、暗号文が平文の 2 倍の長さになります。実際には、この乱数を、カウンタ（§2.5 の CTR モード）や、チェイン（CBC モード）に替えて、長さを節約します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、PRF と PRP を定義し、PRF から PRG と、CPA 安全な暗号が作れることを証明しました。しかし、AES のような実際のブロック暗号が、どのような内部構造をもち、なぜ PRP と信じられているのかは、まだ説明していません。次の節 §2.4 で、ブロック暗号の設計の 2 つの代表的な構造を調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PRF は、ランダム関数とオラクルアクセスで区別できない鍵つき関数。PRP は、ランダム置換と区別できない鍵つき置換（Definition 2.3-1、Definition 2.3-2）。</li>
                    <li>置換補題：<InlineMath math="q" /> 回の問い合わせでの PRP と PRF の差は <InlineMath math="q(q-1)/2^{n+1}" /> 以下（Proposition 2.3-1）。</li>
                    <li>PRF から PRG が作れる（Theorem 2.3-1）。</li>
                    <li>決定的な暗号は CPA 安全でない。PRF と乱数から、CPA 安全な暗号が作れる（Example 2.3-4、Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
