import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CountingIrreducibles() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限体は、元の個数が有限の体です。そのため、多項式も元も有限個しかなく、「いくつあるか」という問いに正確に答えられます。この性質は、符号や暗号などの応用にもつながります。</p>

            <p className="leading-relaxed">この章では、体論の基礎で構成した有限体を、数え上げと応用の観点から調べます。この節では既約多項式の個数を求め、次に多項式の根の位数と数列の周期を調べます。以下、<InlineMath math="q" /> は素数の冪とし、<InlineMath math="\mathbb{F}_q" /> は <InlineMath math="q" /> 元体とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">メビウス反転と既約多項式の個数</h2>

            <p className="leading-relaxed"><InlineMath math="d" /> 次のモニック既約多項式の個数を <InlineMath math="N_d" /> とすると、<InlineMath math="\displaystyle \sum_{d \mid n} d N_d = q^n" /> が成り立ちます（3-10 体論I の Corollary 4.3-1）。左辺は約数にわたる和なので、知りたい <InlineMath math="N_n" /> が他の値と混ざっています。</p>

            <p className="leading-relaxed">約数にわたる和を逆向きに解く一般的な方法があります。そのために次の関数を使います。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (メビウス関数)">
                <p>正の整数 <InlineMath math="n" /> に対して、<b>メビウス関数（Möbius function）</b> <InlineMath math="\mu(n)" /> を次のように定める。<InlineMath math="\mu(1) = 1" /> とし、<InlineMath math="n" /> が相異なる <InlineMath math="r" /> 個の素数の積なら <InlineMath math="\mu(n) = (-1)^r" />、素数の 2 乗で割り切れるなら <InlineMath math="\mu(n) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (メビウス関数の値)">
                <p><InlineMath math="\mu(2) = -1" />、<InlineMath math="\mu(4) = 0" />、<InlineMath math="\mu(6) = 1" />、<InlineMath math="\mu(30) = -1" /> である。<InlineMath math="n = 6" /> の約数にわたる和は <InlineMath math="\mu(1) + \mu(2) + \mu(3) + \mu(6) = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">定義は天下り的に見えますが、大切なのは約数にわたる和がほとんど消えるという性質です。この性質が、反転公式の中身です。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (メビウス反転公式)">
                <p>正の整数上の関数 <InlineMath math="f, g" /> が <InlineMath math="\displaystyle g(n) = \sum_{d \mid n} f(d)" /> を満たすならば、次が成り立つ。</p>
                <BlockMath math="f(n) = \sum_{d \mid n} \mu \Big( \frac{n}{d} \Big) g(d)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="m > 1" /> なら <InlineMath math="\displaystyle \sum_{e \mid m} \mu(e) = 0" /> を示す。<InlineMath math="m" /> の相異なる素因数を <InlineMath math="r" /> 個とすると、<InlineMath math="\mu(e) \neq 0" /> となる約数はその素因数の部分集合に対応するので、和は <InlineMath math="(1 - 1)^r = 0" /> である。</p>
                <p className="mt-2">右辺に <InlineMath math="g" /> の定義を代入して和の順序を入れ替える。<InlineMath math="c \mid d \mid n" /> について <InlineMath math="e = n/d" /> は <InlineMath math="n/c" /> の約数を動くので、次を得る。</p>
                <BlockMath math="\sum_{c \mid n} f(c) \sum_{e \mid (n/c)} \mu(e) = f(n)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">反転公式は、整数の関数なら何にでも使える道具です。これを既約多項式の個数に適用すると、<InlineMath math="N_n" /> の明示式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (既約多項式の個数)">
                <p><InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="n" /> 次モニック既約多項式の個数は、次で与えられる。</p>
                <BlockMath math="N_n = \frac{1}{n} \sum_{d \mid n} \mu \Big( \frac{n}{d} \Big) q^d" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(d) = d N_d" />、<InlineMath math="g(n) = q^n" /> とおくと、<InlineMath math="\displaystyle g(n) = \sum_{d \mid n} f(d)" /> が成り立つ。Theorem 5.1-1 から結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式の主な項は <InlineMath math="q^n / n" /> で、残りはずっと小さい値です。つまり、<InlineMath math="n" /> 次多項式のおよそ <InlineMath math="n" /> 分の <InlineMath math="1" /> が既約です。具体的な個数を計算します。</p>

            <ContentBox type="example" title="Example 5.1-2 (2 元体上の個数)">
                <p><InlineMath math="\mathbb{F}_2" /> 上では次のようになる。</p>
                <BlockMath math="N_4 = \frac{2^4 - 2^2}{4} = 3" />
                <BlockMath math="N_6 = \frac{2^6 - 2^3 - 2^2 + 2}{6} = 9" />
                <p className="mt-2">主要項は <InlineMath math="q^n / n" /> なので、<InlineMath math="n" /> 次多項式のおよそ <InlineMath math="n" /> 個に 1 個が既約である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式の位数と周期</h2>

            <p className="leading-relaxed">個数の次は、個々の既約多項式の性質です。既約多項式 <InlineMath math="f" />（<InlineMath math="f(0) \neq 0" />）の根は、有限体の乗法群の元なので、位数をもちます。これを多項式の側の言葉で表します。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (多項式の位数)">
                <p><InlineMath math="f \in \mathbb{F}_q[x]" /> が <InlineMath math="f(0) \neq 0" /> を満たすとき、<InlineMath math="f" /> が <InlineMath math="x^e - 1" /> を割る最小の正の整数 <InlineMath math="e" /> を <InlineMath math="f" /> の<b>位数（order）</b>といい、<InlineMath math="\mathrm{ord}(f)" /> と書く。周期や指数ともいう。位数が <InlineMath math="q^n - 1" />（<InlineMath math="n = \deg f" />）の既約多項式を<b>原始多項式（primitive polynomial）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (2 元体上の位数)">
                <p><InlineMath math="\mathbb{F}_2" /> 上で <InlineMath math="x^3 + x + 1" /> は位数 <InlineMath math="7" /> で原始多項式である。<InlineMath math="x^4 + x^3 + x^2 + x + 1" /> は <InlineMath math="x^5 - 1" /> を割るので位数 <InlineMath math="5" /> で、既約だが原始でない。</p>
            </ContentBox>

            <p className="leading-relaxed">多項式の位数は、<InlineMath math="f" /> が <InlineMath math="x^e - 1" /> を割り切る最小の <InlineMath math="e" /> として、根を知らなくても調べられます。根の位数と一致することを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (位数の性質)">
                <p><InlineMath math="f \in \mathbb{F}_q[x]" /> を <InlineMath math="n" /> 次モニック既約多項式で <InlineMath math="f \neq x" /> とし、<InlineMath math="\alpha" /> をその根、<InlineMath math="e = \mathrm{ord}(f)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="e" /> は <InlineMath math="\mathbb{F}_{q^n}^\times" /> における <InlineMath math="\alpha" /> の位数で、<InlineMath math="q^n - 1" /> の約数である。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> は、<InlineMath math="q^k \equiv 1 \pmod e" /> となる最小の正の整数 <InlineMath math="k" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f" /> は <InlineMath math="\alpha" /> の最小多項式なので、<InlineMath math="f \mid x^k - 1" /> と <InlineMath math="\alpha^k = 1" /> は同値である。<InlineMath math="\mathbb{F}_q(\alpha) = \mathbb{F}_{q^n}" /> の乗法群の位数は <InlineMath math="q^n - 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha \in \mathbb{F}_{q^k}" /> であることは <InlineMath math="\alpha^{q^k - 1} = 1" />、すなわち <InlineMath math="e \mid q^k - 1" /> と同値である。<InlineMath math="\alpha \in \mathbb{F}_{q^k}" /> となる最小の <InlineMath math="k" /> は <InlineMath math="[\mathbb{F}_q(\alpha) : \mathbb{F}_q] = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">位数は、数列の言葉でも現れます。過去の何項かの 1 次結合で次の項を定める数列は、有限体の上では必ず周期的になります。その周期を決めるのが、特性多項式の位数です。</p>

            <ContentBox type="theorem" title="Theorem 5.1-4 (線形漸化数列の周期)">
                <p><InlineMath math="f = x^n - c_{n-1} x^{n-1} - \cdots - c_0" /> を <InlineMath math="\mathbb{F}_q" /> 上の既約多項式で <InlineMath math="c_0 \neq 0" /> とする。漸化式 <InlineMath math="s_{k+n} = c_{n-1} s_{k+n-1} + \cdots + c_0 s_k" /> を満たし恒等的に <InlineMath math="0" /> でない数列の最小周期は、<InlineMath math="\mathrm{ord}(f)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>状態 <InlineMath math="v_k = (s_k, \ldots, s_{k+n-1})" /> は <InlineMath math="v_{k+1} = A v_k" /> を満たし、<InlineMath math="A" /> は <InlineMath math="f" /> の同伴行列である。<InlineMath math="c_0 \neq 0" /> なので <InlineMath math="A" /> は正則で、数列は純周期的である。<InlineMath math="f" /> は <InlineMath math="A" /> の最小多項式で既約なので、<InlineMath math="\mathbb{F}_q[A]" /> は <InlineMath math="\mathbb{F}_q(\alpha)" /> と同型な体である。</p>
                <p className="mt-2">周期 <InlineMath math="k" /> は <InlineMath math="(A^k - I) v_0 = 0" /> と同値である。<InlineMath math="v_0 \neq 0" /> なので <InlineMath math="A^k - I" /> は正則でなく、体の元としては <InlineMath math="0" /> になる。よって <InlineMath math="A^k = I" />、すなわち <InlineMath math="\alpha^k = 1" /> と同値で、最小周期は <InlineMath math="\alpha" /> の位数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">周期が最大になるのは、位数が最大、つまり特性多項式が原始多項式の場合です。小さな例で実際に数列を作ります。</p>

            <ContentBox type="example" title="Example 5.1-4 (最大周期の数列)">
                <p><InlineMath math="\mathbb{F}_2" /> 上の漸化式 <InlineMath math="s_{k+3} = s_{k+1} + s_k" />（特性多項式 <InlineMath math="x^3 + x + 1" />）で、初期値 <InlineMath math="1, 0, 0" /> から <InlineMath math="1, 0, 0, 1, 0, 1, 1" /> が周期 <InlineMath math="7" /> で繰り返される。</p>
            </ContentBox>

            <p className="leading-relaxed">このようにして作る最大周期の数列は、M系列とよばれます。短い規則から長い周期が得られるので、実用にも使われています。</p>

            <ContentBox type="remark" title="擬似乱数への利用">
                <p>次数 <InlineMath math="n" /> の原始多項式からは周期 <InlineMath math="2^n - 1" /> の列が得られ、<InlineMath math="0" /> と <InlineMath math="1" /> がほぼ同数現れます。通信や擬似乱数（ぎじらんすう）の生成に使われますが、線形な構造をもつので、そのまま暗号に使うことはできません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、既約多項式の個数と位数を調べました。次の節では、すべての有限体を含む代数閉包と、そのガロア群を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>メビウス反転公式により、<InlineMath math="\displaystyle N_n = \frac{1}{n} \sum_{d \mid n} \mu(n/d) q^d" /> である。</li>
                    <li>既約多項式の位数は、根の乗法群における位数である。</li>
                    <li>特性多項式が既約な線形漸化数列の最小周期は、多項式の位数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
