import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerPhiSumFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.2 では <InlineMath math="\phi" /> を「積」の観点から調べました。本節では「和」の観点から、<InlineMath math="n" /> の約数 <InlineMath math="d" /> にわたる <InlineMath math="\phi(d)" /> の和が <InlineMath math="n" /> に等しいというガウスの公式を証明します。さらに、和の関係式を逆に解くメビウスの反転公式を導入し、これを使って <InlineMath math="\phi(n)" /> を素因数分解から直接計算する別の公式を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">約数和の公式</h2>

            <p>
                <InlineMath math="n = 12" /> の約数 <InlineMath math="1, 2, 3, 4, 6, 12" /> について <InlineMath math="\phi" /> の値を足してみると、<InlineMath math="1 + 1 + 2 + 2 + 2 + 4 = 12" /> となります。これは一般に成り立つ事実です。以下、<InlineMath math="\displaystyle \sum_{d \mid n}" /> は <InlineMath math="n" /> の正の約数 <InlineMath math="d" /> すべてにわたる和を表します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ガウスの公式)">
                <p>正の整数 <InlineMath math="n" /> について</p>
                <BlockMath math="\sum_{d \mid n} \phi(d) = n" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1" /> から <InlineMath math="n" /> までの整数を、<InlineMath math="n" /> との最大公約数の値で分類する。<InlineMath math="k" /> について <InlineMath math="\gcd(k, n)" /> は <InlineMath math="n" /> の正の約数なので、各 <InlineMath math="k" /> はちょうど一つの約数 <InlineMath math="g" /> に分類される。<InlineMath math="n" /> の正の約数 <InlineMath math="g" /> について</p>
                <BlockMath math="S_g = \{k \mid 1 \leq k \leq n,\ \gcd(k, n) = g\}" />
                <p className="mt-2">とおくと、<InlineMath math="\displaystyle n = \sum_{g \mid n} |S_g|" /> である。</p>
                <p className="mt-2"><InlineMath math="|S_g| = \phi(n/g)" /> を示す。<InlineMath math="k \in S_g" /> なら <InlineMath math="g \mid k" /> なので <InlineMath math="k = gj" /> と書け、<InlineMath math="1 \leq k \leq n" /> より <InlineMath math="1 \leq j \leq n/g" /> である。Proposition 2.1-1 より <InlineMath math="\gcd(gj, n) = g \gcd(j, n/g)" /> なので、<InlineMath math="\gcd(k, n) = g" /> は <InlineMath math="\gcd(j, n/g) = 1" /> と同値である。よって <InlineMath math="k \mapsto j = k/g" /> は、<InlineMath math="S_g" /> から「<InlineMath math="1 \leq j \leq n/g" /> で <InlineMath math="n/g" /> と互いに素な <InlineMath math="j" />」の集合への一対一対応であり、<InlineMath math="|S_g| = \phi(n/g)" /> である。</p>
                <p className="mt-2"><InlineMath math="g" /> が <InlineMath math="n" /> の正の約数全体を動くとき、<InlineMath math="d = n/g" /> も <InlineMath math="n" /> の正の約数全体を動くので</p>
                <BlockMath math="n = \sum_{g \mid n} \phi(n/g) = \sum_{d \mid n} \phi(d)" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この証明は、分数を約分する操作として眺めるとわかりやすくなります。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-1 (<InlineMath math="n = 12" /> の場合)</span>}>
                <p><InlineMath math="n = 12" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> であり</p>
                <BlockMath math="\begin{aligned} &\phi(1) + \phi(2) + \phi(3) + \phi(4) + \phi(6) + \phi(12) \\ &\quad = 1 + 1 + 2 + 2 + 2 + 4 \\ &\quad = 12 \end{aligned}" />
                <p className="mt-2">である。分数 <InlineMath math="\frac{1}{12}, \frac{2}{12}, \ldots, \frac{12}{12}" /> を既約分数に直し、分母で分類すると次のようになる。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>分母 <InlineMath math="1" />：<InlineMath math="\frac{1}{1}" />（<InlineMath math="1" /> 個）</li>
                    <li>分母 <InlineMath math="2" />：<InlineMath math="\frac{1}{2}" />（<InlineMath math="1" /> 個）</li>
                    <li>分母 <InlineMath math="3" />：<InlineMath math="\frac{1}{3}, \frac{2}{3}" />（<InlineMath math="2" /> 個）</li>
                    <li>分母 <InlineMath math="4" />：<InlineMath math="\frac{1}{4}, \frac{3}{4}" />（<InlineMath math="2" /> 個）</li>
                    <li>分母 <InlineMath math="6" />：<InlineMath math="\frac{1}{6}, \frac{5}{6}" />（<InlineMath math="2" /> 個）</li>
                    <li>分母 <InlineMath math="12" />：<InlineMath math="\frac{1}{12}, \frac{5}{12}, \frac{7}{12}, \frac{11}{12}" />（<InlineMath math="4" /> 個）</li>
                </ul>
                <p className="mt-2">分母 <InlineMath math="d" /> の既約分数はちょうど <InlineMath math="\phi(d)" /> 個あり、合計は <InlineMath math="12" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">メビウス関数と反転公式</h2>

            <p>
                ガウスの公式は、<InlineMath math="\phi" /> の約数和が簡単な関数 <InlineMath math="n" /> になることを述べています。逆に、約数和がわかっている関数をもとの関数に戻す方法があれば、<InlineMath math="\phi" /> を別の形で表せるはずです。そのための道具が次の関数です。
            </p>

            <ContentBox type="definition" title="Definition 6.4-1 (メビウス関数)">
                <p>正の整数 <InlineMath math="n" /> に対し</p>
                <BlockMath math="\mu(n) = \begin{cases} 1 & (n = 1) \\ (-1)^k & (n \text{ が相異なる } k \text{ 個の素数の積}) \\ 0 & (n \text{ がある素数の2乗で割り切れる}) \end{cases}" />
                <p className="mt-2">と定め、<InlineMath math="\mu" /> を<b>メビウス関数（Möbius function）</b>という。素数の2乗で割り切れない数を<b>平方因子をもたない（squarefree）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.4-2 (<InlineMath math="\mu(n)" /> の値)</span>}>
                <p><InlineMath math="n = 1, \ldots, 12" /> について計算する。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><InlineMath math="\mu(1) = 1" /></li>
                    <li>素数 <InlineMath math="2, 3, 5, 7, 11" /> は <InlineMath math="1" /> 個の素数の積なので <InlineMath math="\mu = -1" /></li>
                    <li><InlineMath math="6 = 2 \times 3" />、<InlineMath math="10 = 2 \times 5" /> は <InlineMath math="2" /> 個の素数の積なので <InlineMath math="\mu = 1" /></li>
                    <li><InlineMath math="4 = 2^2" />、<InlineMath math="8 = 2^3" />、<InlineMath math="9 = 3^2" />、<InlineMath math="12 = 2^2 \times 3" /> は平方因子をもつので <InlineMath math="\mu = 0" /></li>
                </ul>
                <p className="mt-2">まとめると <InlineMath math="\mu(1), \ldots, \mu(12)" /> は <InlineMath math="1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1, 0" /> である。</p>

            </ContentBox>

            <p>
                メビウス関数の約数和は、極めて単純な値になります。これが反転公式の鍵です。
            </p>

            <ContentBox type="lemma" title="Lemma 6.4-1 (メビウス関数の約数和)">
                <p>正の整数 <InlineMath math="n" /> について</p>
                <BlockMath math="\sum_{d \mid n} \mu(d) = \begin{cases} 1 & (n = 1) \\ 0 & (n \geq 2) \end{cases}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 1" /> なら約数は <InlineMath math="1" /> だけで、和は <InlineMath math="\mu(1) = 1" /> である。</p>
                <p className="mt-2"><InlineMath math="n \geq 2" /> とし、<InlineMath math="n" /> の相異なる素因数を <InlineMath math="p_1, \ldots, p_k" />（<InlineMath math="k \geq 1" />）とする。平方因子をもつ約数では <InlineMath math="\mu(d) = 0" /> なので、和に寄与するのは平方因子をもたない約数、すなわち <InlineMath math="\{p_1, \ldots, p_k\}" /> のいくつかの積（何も選ばないときは <InlineMath math="1" />）だけである。Proposition 3.2-1 より、これらは <InlineMath math="\{p_1, \ldots, p_k\}" /> の部分集合と一対一に対応する。<InlineMath math="j" /> 個の素数を選ぶ方法は <InlineMath math="\binom{k}{j}" /> 通りで、そのとき <InlineMath math="\mu(d) = (-1)^j" /> なので、二項定理より</p>
                <BlockMath math="\sum_{d \mid n} \mu(d) = \sum_{j=0}^{k} \binom{k}{j}(-1)^j = (1 - 1)^k = 0" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n = 12" /> で確かめておきます。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-3 (<InlineMath math="n = 12" /> の場合)</span>}>
                <p><InlineMath math="12" /> の正の約数 <InlineMath math="1, 2, 3, 4, 6, 12" /> について、Example 6.4-2 より</p>
                <BlockMath math="\begin{aligned} &\mu(1) + \mu(2) + \mu(3) + \mu(4) + \mu(6) + \mu(12) \\ &\quad = 1 - 1 - 1 + 0 + 1 + 0 \quad = 0 \end{aligned}" />
                <p className="mt-2">である。寄与しているのは平方因子をもたない約数 <InlineMath math="1, 2, 3, 6" /> で、素因数 <InlineMath math="\{2, 3\}" /> の部分集合 <InlineMath math="\emptyset, \{2\}, \{3\}, \{2, 3\}" /> に対応している。</p>

            </ContentBox>

            <p>
                この補題を使うと、約数和の関係式を逆に解くことができます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (メビウスの反転公式)">
                <p><InlineMath math="f, g" /> を正の整数を変数とする関数とし、すべての正の整数 <InlineMath math="n" /> について</p>
                <BlockMath math="f(n) = \sum_{d \mid n} g(d)" />
                <p className="mt-2">が成り立つとする。このとき、すべての正の整数 <InlineMath math="n" /> について</p>
                <BlockMath math="g(n) = \sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) f(d)" />
                <p className="mt-2">が成り立つ。この公式を<b>メビウスの反転公式（Möbius inversion formula）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺に <InlineMath math="f" /> の定義を代入すると</p>
                <BlockMath math="\sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) f(d) = \sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) \sum_{e \mid d} g(e)" />
                <p className="mt-2">である。この二重和は、<InlineMath math="e \mid d" /> かつ <InlineMath math="d \mid n" /> をみたす組 <InlineMath math="(e, d)" /> すべてにわたる和なので、和の順序を入れ替えて <InlineMath math="e" /> を先に固定すると</p>
                <BlockMath math="\sum_{e \mid n} g(e) \sum_{d:\, e \mid d \mid n} \mu\!\left(\frac{n}{d}\right)" />
                <p className="mt-2">となる。内側の和で <InlineMath math="d = es" /> とおくと、<InlineMath math="d" /> が <InlineMath math="e \mid d \mid n" /> をみたして動くとき <InlineMath math="s" /> は <InlineMath math="n/e" /> の正の約数全体を動き、<InlineMath math="n/d = (n/e)/s" /> である。<InlineMath math="t = (n/e)/s" /> も <InlineMath math="n/e" /> の約数全体を動くので、内側の和は <InlineMath math="\displaystyle \sum_{t \mid n/e} \mu(t)" /> に等しい。Lemma 6.4-1 よりこれは <InlineMath math="n/e = 1" />、すなわち <InlineMath math="e = n" /> のとき <InlineMath math="1" />、それ以外のとき <InlineMath math="0" /> である。よって全体は <InlineMath math="g(n)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ガウスの公式に反転公式を適用すると、<InlineMath math="\phi" /> の新しい表示が得られます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 6.4-1 (<InlineMath math="\phi" /> のメビウス関数による表示)</span>}>
                <p>正の整数 <InlineMath math="n" /> について</p>
                <BlockMath math="\phi(n) = \sum_{d \mid n} \mu(d) \frac{n}{d}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.4-1 より、<InlineMath math="f(n) = n" />、<InlineMath math="g = \phi" /> について Theorem 6.4-2 の仮定がみたされる。よって</p>
                <BlockMath math="\phi(n) = \sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) d" />
                <p className="mt-2">である。<InlineMath math="d" /> が <InlineMath math="n" /> の約数全体を動くとき <InlineMath math="d' = n/d" /> も約数全体を動くので、右辺は <InlineMath math="\displaystyle \sum_{d' \mid n} \mu(d') \, n/d'" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式が §6.2 の積の公式と同じものであることを、例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-4 (<InlineMath math="n = 12" /> での確認)</span>}>
                <p>Corollary 6.4-1 で <InlineMath math="n = 12" /> とすると、平方因子をもたない約数 <InlineMath math="1, 2, 3, 6" /> だけが寄与し</p>
                <BlockMath math="\begin{aligned} \phi(12) &= \mu(1)\frac{12}{1} + \mu(2)\frac{12}{2} + \mu(3)\frac{12}{3} + \mu(6)\frac{12}{6} \\ &= 12 - 6 - 4 + 2 = 4 \end{aligned}" />
                <p className="mt-2">である。一方、Corollary 6.2-1 の積の公式を展開すると</p>
                <BlockMath math="12\left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{3}\right) = 12 - \frac{12}{2} - \frac{12}{3} + \frac{12}{6}" />
                <p className="mt-2">となり、各項が上の和の項とちょうど対応している。</p>

            </ContentBox>

            <p>
                メビウス関数は、素数の分布を調べる解析的な研究で重要な役割を果たします。
            </p>

            <ContentBox type="remark" title="メビウス関数とゼータ関数">
                <p>§3.5 のリーマンのゼータ関数 <InlineMath math="\displaystyle \zeta(s) = \sum_{n=1}^{\infty} n^{-s}" /> について、その逆数は</p>
                <BlockMath math="\frac{1}{\zeta(s)} = \sum_{n=1}^{\infty} \frac{\mu(n)}{n^s} \quad (s > 1)" />
                <p className="mt-2">と表されます。これは Lemma 6.4-1 を級数の掛け算の言葉で言い換えたものです。素数定理（Theorem 3.5-1）は「<InlineMath math="\mu(1) + \mu(2) + \cdots + \mu(N)" /> が <InlineMath math="N" /> に比べて十分小さい（<InlineMath math="N \to \infty" /> で <InlineMath math="N" /> で割ると <InlineMath math="0" /> に収束する）」ことと同値であり、この和の大きさの精密な評価はリーマン予想と同値であることが知られています。こうした関係は解析的数論で学びます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「<InlineMath math="\phi" />の約数和公式と素因数分解への応用」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §6.5 では「約数関数と完全数」を扱います。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> の正の約数 <InlineMath math="d" /> にわたる和について <InlineMath math="\displaystyle \sum_{d \mid n} \phi(d) = n" /> が成り立つ（ガウスの公式、Theorem 6.4-1）。</li>
                    <li>メビウス関数 <InlineMath math="\mu(n)" /> は、平方因子をもてば <InlineMath math="0" />、相異なる <InlineMath math="k" /> 個の素数の積なら <InlineMath math="(-1)^k" /> である。その約数和は <InlineMath math="n = 1" /> のとき <InlineMath math="1" />、それ以外は <InlineMath math="0" /> である（Lemma 6.4-1）。</li>
                    <li><InlineMath math="\displaystyle f(n) = \sum_{d \mid n} g(d)" /> ならば <InlineMath math="\displaystyle g(n) = \sum_{d \mid n} \mu(n/d) f(d)" /> である（メビウスの反転公式、Theorem 6.4-2）。</li>
                    <li>特に <InlineMath math="\displaystyle \phi(n) = \sum_{d \mid n} \mu(d) \, n/d" /> である（Corollary 6.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
