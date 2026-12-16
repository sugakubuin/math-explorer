import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function MobiusFunctionOfPoset() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で導入したゼータ関数 <InlineMath math="\zeta" /> は、「<InlineMath math="x" /> と <InlineMath math="y" /> の間にあるものをすべて1として足す」働きをします。包除原理の正体は、この足し算を元に戻す操作でした。和集合の個数から各元の個数を取り出すために、符号を交互に変えて足し引きしたのです。</p>

            <p className="leading-relaxed">この「元に戻す」操作を、一般の半順序集合で行うのがメビウス関数 <InlineMath math="\mu" /> です。この節では、メビウス関数を漸化式で定義し、それが接続代数でゼータ関数の逆元になることを証明します。最後に、2つの半順序集合の直積のメビウス関数が、それぞれのメビウス関数の積になることを示します。この積公式は、§3.6 で具体的な計算をするときの主な道具になります。</p>

            <p className="leading-relaxed">この節を通して、<InlineMath math="P" /> は局所有限な半順序集合とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">メビウス関数の帰納的定義</h2>

            <p className="leading-relaxed">ゼータ関数の逆元 <InlineMath math="\mu" /> があるとすれば、<InlineMath math="\mu * \zeta = \delta" /> を書き下した <InlineMath math="\displaystyle \sum_{x \le z \le y}\mu(x, z) = \delta(x, y)" /> をみたすはずです。この式は、区間の小さいほうから <InlineMath math="\mu" /> の値を順に決める漸化式とみることができます。そこで、これを定義として採用します。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (メビウス関数)">
                <p><InlineMath math="P" /> の <b>メビウス関数（Möbius function）</b> <InlineMath math="\mu \in I(P)" /> を、次で定める。</p>
                <BlockMath math="\mu(x, x) = 1, \qquad \mu(x, y) = -\sum_{x \le z < y}\mu(x, z) \quad (x < y)" />
                <p>右辺の和は、区間 <InlineMath math="[x, y]" /> より真に小さい区間 <InlineMath math="[x, z]" /> での値だけを使うので、区間の元の個数に関する帰納法で <InlineMath math="\mu" /> はすべての <InlineMath math="x \le y" /> について定まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (鎖と約数での計算)">
                <p>(1) 全順序集合 <InlineMath math="0 < 1 < 2 < \cdots" />（鎖）では、<InlineMath math="\mu(i, i) = 1" />、<InlineMath math="\mu(i, i+1) = -1" />、<InlineMath math="\mu(i, i+2) = -(1 - 1) = 0" /> で、以下 <InlineMath math="j \ge i + 2" /> ではすべて <InlineMath math="\mu(i, j) = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="12" /> の約数の半順序集合で <InlineMath math="\mu(1, d)" /> を小さい区間から計算する。</p>
                <BlockMath math="\begin{aligned} \mu(1,1) &= 1, \quad \mu(1,2) = \mu(1,3) = -1, \\ \mu(1,4) &= -(1 - 1) = 0, \\ \mu(1,6) &= -(1 - 1 - 1) = 1, \\ \mu(1,12) &= -(1 - 1 - 1 + 0 + 1) = 0 \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>Example 3.4-1 (2) の値 <InlineMath math="\mu(1, d)" /> を、<InlineMath math="12" /> の約数のハッセ図の各点に書き込んだもの</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">図で、各点の値は、それより下にある点（自分自身を除く）の値の和の符号を変えたものになっています。<InlineMath math="\mu(1, d)" /> は <InlineMath math="d = 1, 2, 3, 6" /> で <InlineMath math="1, -1, -1, 1" />、平方因子をもつ <InlineMath math="d = 4, 12" /> で <InlineMath math="0" /> です。この規則性は §3.5 で整数論のメビウス関数として説明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゼータ関数の逆元としての特徴づけ</h2>

            <p className="leading-relaxed">定義から <InlineMath math="\mu * \zeta = \delta" /> は明らかです。普通の数と違って接続代数の積は交換法則をみたさないので、逆向きの積 <InlineMath math="\zeta * \mu" /> も <InlineMath math="\delta" /> になるかは別に示す必要があります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (メビウス関数はゼータ関数の逆元)">
                <p>接続代数 <InlineMath math="I(P)" /> において、次が成り立つ。</p>
                <BlockMath math="\mu * \zeta = \zeta * \mu = \delta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle (\mu * \zeta)(x, y) = \sum_{x \le z \le y}\mu(x, z)" /> は、<InlineMath math="x = y" /> なら <InlineMath math="1" />、<InlineMath math="x < y" /> なら定義より <InlineMath math="0" /> なので、<InlineMath math="\mu * \zeta = \delta" /> である。</p>
                <p className="mt-2">次に、関数 <InlineMath math="\nu \in I(P)" /> を、区間の大きさに関する帰納法で次のように定める。</p>
                <BlockMath math="\nu(y, y) = 1, \qquad \nu(x, y) = -\sum_{x < z \le y}\nu(z, y) \quad (x < y)" />
                <p>このとき <InlineMath math="\displaystyle (\zeta * \nu)(x, y) = \sum_{x \le z \le y}\nu(z, y) = \delta(x, y)" /> である。結合法則（Proposition 3.3-1）より、次を得る。</p>
                <BlockMath math="\mu = \mu * (\zeta * \nu) = (\mu * \zeta) * \nu = \nu" />
                <p>よって <InlineMath math="\zeta * \mu = \zeta * \nu = \delta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同じ計算から、<InlineMath math="\zeta" /> の逆元はただ1つであることも分かります。実際、<InlineMath math="m * \zeta = \delta" /> なら <InlineMath math="m = m * (\zeta * \mu) = (m * \zeta) * \mu = \mu" /> です。<InlineMath math="\zeta * \mu = \delta" /> を書き下すと、区間の上の端から計算する漸化式が得られます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (双対な漸化式)">
                <p><InlineMath math="x < y" /> のとき、次が成り立つ。</p>
                <BlockMath math="\mu(x, y) = -\sum_{x < z \le y}\mu(z, y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x < y" /> のとき、Theorem 3.4-1 より <InlineMath math="\displaystyle 0 = (\zeta * \mu)(x, y) = \sum_{x \le z \le y}\mu(z, y)" /> である。<InlineMath math="z = x" /> の項を移項すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上の端を固定した漸化式を使うと、同じ値を別の順序で計算できます。<InlineMath math="12" /> の約数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 3.4-2 (<InlineMath math="\mu(1, 12)" /> を上から計算する)</span>}>
                <p><InlineMath math="12" /> の約数で、上の端 <InlineMath math="12" /> を固定して計算する。<InlineMath math="\mu(12,12) = 1" />、<InlineMath math="\mu(6,12) = \mu(4,12) = -1" /> である。<InlineMath math="[3, 12] = \{3, 6, 12\}" /> は鎖なので <InlineMath math="\mu(3, 12) = 0" />、<InlineMath math="\mu(2, 12) = -(-1 - 1 + 1) = 1" /> である。Corollary 3.4-1 より次を得る。</p>
                <BlockMath math="\mu(1, 12) = -(1 + 0 - 1 - 1 + 1) = 0" />
                <p>これは Example 3.4-1 (2) の値と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">メビウス関数を手で計算するのは、区間が大きくなると大変です。しかし多くの半順序集合は、簡単な半順序集合を組み合わせて作られます。その代表が直積です。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (直積順序)">
                <p>半順序集合 <InlineMath math="P, Q" /> の直積 <InlineMath math="P \times Q" /> に、次で半順序を定める。これを <b>直積順序（product order）</b>という。</p>
                <BlockMath math="(p, q) \le (p', q') \iff p \le p' \text{ かつ } q \le q'" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (2つの鎖の直積)">
                <p>鎖 <InlineMath math="\{0, 1, 2\}" /> と鎖 <InlineMath math="\{0, 1\}" /> の直積は6個の元をもつ。<InlineMath math="(a, b) \mapsto 2^a 3^b" /> は、この直積から <InlineMath math="12" /> の約数の半順序集合への全単射で、<InlineMath math="2^a3^b \mid 2^{a'}3^{b'}" /> と <InlineMath math="a \le a'" /> かつ <InlineMath math="b \le b'" /> が同値なので、順序も保つ。よって両者のハッセ図（Figure 3.3-1）は同じ形である。</p>
            </ContentBox>

            <p className="leading-relaxed">直積の区間は区間の直積になり、ゼータ関数の和も2つの和の積に分かれます。このことから、メビウス関数も積に分かれます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (直積のメビウス関数)">
                <p>局所有限な半順序集合 <InlineMath math="P, Q" /> の直積 <InlineMath math="P \times Q" /> のメビウス関数は、次で与えられる。</p>
                <BlockMath math="\mu_{P \times Q}\bigl((p,q), (p',q')\bigr) = \mu_P(p, p')\,\mu_Q(q, q')" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="m\bigl((p,q),(p',q')\bigr)" /> とおく。直積順序の定義より、区間 <InlineMath math="[(p,q),(p',q')]" /> は <InlineMath math="[p, p'] \times [q, q']" /> に等しいので、<InlineMath math="P \times Q" /> も局所有限で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &(m * \zeta)\bigl((p,q),(p',q')\bigr) \\ &= \sum_{r \in [p,p']}\sum_{s \in [q,q']}\mu_P(p,r)\mu_Q(q,s) \\ &= \delta_P(p,p')\,\delta_Q(q,q') \end{aligned}" />
                <p>右辺は <InlineMath math="(p,q) = (p',q')" /> のとき <InlineMath math="1" />、それ以外で <InlineMath math="0" /> なので、<InlineMath math="m * \zeta = \delta" /> である。ゼータ関数の逆元はただ1つなので、<InlineMath math="m = \mu_{P \times Q}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば Example 3.4-3 の直積では、<InlineMath math="\mu\bigl((0,0),(2,1)\bigr) = \mu(0,2)\,\mu(0,1) = 0 \cdot (-1) = 0" /> で、<InlineMath math="\mu(1, 12) = 0" /> と一致します。</p>

            <ContentBox type="remark" title="鎖の数え上げとしてのメビウス関数">
                <p><InlineMath math="x < y" /> のとき、<InlineMath math="x = z_0 < z_1 < \cdots < z_k = y" /> となる列（長さ <InlineMath math="k" /> の鎖）の個数を <InlineMath math="c_k" /> とすると、<InlineMath math="\mu(x, y) = -c_1 + c_2 - c_3 + \cdots" /> が成り立ちます（<InlineMath math="\zeta = \delta + (\zeta - \delta)" /> の逆元を等比級数のように展開すると得られます）。これをホールの定理といいます。区間の中の鎖を単体とみなすと、右辺は位相幾何学のオイラー標数と結びつき、メビウス関数は半順序集合の「形」を測る不変量として理解されます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、メビウス関数を漸化式で定義し、ゼータ関数の左右両側からの逆元であることを示しました。また、直積のメビウス関数が積になることを証明しました。次の節では、ゼータ関数とメビウス関数が逆元であることを、関数の言葉で言い換えたメビウス反転公式を導き、整数論への応用を見ます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>メビウス関数は <InlineMath math="\mu(x,x) = 1" />、<InlineMath math="\displaystyle \mu(x,y) = -\sum_{x \le z < y}\mu(x,z)" /> で定まる</li>
                    <li><InlineMath math="\mu * \zeta = \zeta * \mu = \delta" /> で、<InlineMath math="\mu" /> はゼータ関数のただ1つの逆元である</li>
                    <li>上の端から計算する双対な漸化式 <InlineMath math="\displaystyle \mu(x,y) = -\sum_{x < z \le y}\mu(z,y)" /> も成り立つ</li>
                    <li>直積順序のメビウス関数は、各成分のメビウス関数の積である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
