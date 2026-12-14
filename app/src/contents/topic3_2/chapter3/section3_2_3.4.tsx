import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PowerFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                実数の範囲では、<InlineMath math="a^x = e^{x\log a}" /> によって正の数の実数乗を定義しました。本節では同じ考え方で、複素数の複素数乗 <InlineMath math="z^a" /> を対数を用いて定義します。対数が多価なので <InlineMath math="z^a" /> も一般に多価になり、その値の個数は指数 <InlineMath math="a" /> によって決まります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平方根には2つの値があり、立方根には3つの値がありました。指数が一般の複素数になると、値の現れ方はさらに多様になります。対数を経由して定義すれば、これらをまとめて扱えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般のべき関数</h2>

            <p>
                対数の各値に対して指数関数をとることで、べき関数を定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (一般のべき関数)">
                <p><InlineMath math="z \neq 0" />、<InlineMath math="a \in \mathbb{C}" /> に対し、<InlineMath math="z^a = \{e^{aw} \mid w \in \log z\}" /> と定め、これを<b>べき関数（power function）</b>という。すなわち <InlineMath math="z^a" /> の値は <InlineMath math="e^{a(\mathrm{Log}\, z + 2k\pi i)}" />（<InlineMath math="k \in \mathbb{Z}" />）である。そのうち <InlineMath math="e^{a\,\mathrm{Log}\, z}" /> を <InlineMath math="z^a" /> の<b>主値</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.4-1 (<InlineMath math="i^i" /> の値)</span>}>
                <p><InlineMath math="\log i = \{i(\pi/2 + 2k\pi)\}" /> なので</p>
                <BlockMath math="i^i = \{e^{i \cdot i(\pi/2 + 2k\pi)}\} = \{e^{-\pi/2 - 2k\pi} \mid k \in \mathbb{Z}\}" />
                <p className="mt-2">であり、すべての値が正の実数である。主値は <InlineMath math="e^{-\pi/2} \approx 0.208" /> である。</p>

            </ContentBox>

            <p>
                値の個数は、指数 <InlineMath math="a" /> が整数か、有理数か、それ以外かで決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (べき関数の値の個数)">
                <p><InlineMath math="z \neq 0" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="a = n" /> が整数なら、<InlineMath math="z^n" /> の値はただ1つであり、通常の累乗（<InlineMath math="n < 0" /> なら逆数の累乗）と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="a = p/q" />（<InlineMath math="p, q" /> は互いに素な整数、<InlineMath math="q \ge 2" />）なら、<InlineMath math="z^a" /> の値はちょうど <InlineMath math="q" /> 個あり、それらは <InlineMath math="z^p" /> の <InlineMath math="q" /> 乗根全体と一致する。</p>
                <p className="mt-2">(3) <InlineMath math="a" /> が有理数でなければ、<InlineMath math="z^a" /> の値は無限個ある。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> 番目の値を <InlineMath math="\zeta_k = e^{a(\mathrm{Log}\, z + 2k\pi i)} = e^{a\,\mathrm{Log}\, z}e^{2k\pi ia}" /> とおく。Theorem 3.1-2 より、<InlineMath math="\zeta_k = \zeta_l" /> であるための必要十分条件は <InlineMath math="e^{2(k - l)\pi ia} = 1" />、すなわち <InlineMath math="(k - l)a \in \mathbb{Z}" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="a = n" /> ならこの条件は常に成り立つので、値は <InlineMath math="\zeta_0 = e^{n\,\mathrm{Log}\, z}" /> だけである。指数法則より <InlineMath math="e^{n\,\mathrm{Log}\, z} = (e^{\mathrm{Log}\, z})^n = z^n" /> である（<InlineMath math="n < 0" /> なら <InlineMath math="e^{-w} = 1/e^w" /> を用いる）。</p>
                <p className="mt-2">(2) <InlineMath math="(k - l)p/q \in \mathbb{Z}" /> は、<InlineMath math="p" /> と <InlineMath math="q" /> が互いに素なので <InlineMath math="q \mid (k - l)" /> と同値である。よって <InlineMath math="\zeta_0, \ldots, \zeta_{q-1}" /> は相異なり、他の <InlineMath math="\zeta_k" /> はこのどれかと一致するので、値はちょうど <InlineMath math="q" /> 個である。また <InlineMath math="\zeta_k^q = e^{p(\mathrm{Log}\, z + 2k\pi i)} = z^p" /> なので、各 <InlineMath math="\zeta_k" /> は <InlineMath math="z^p" /> の <InlineMath math="q" /> 乗根であり、Theorem 1.3-2 より <InlineMath math="q" /> 乗根はちょうど <InlineMath math="q" /> 個なので、両者は一致する。</p>
                <p className="mt-2">(3) <InlineMath math="k \neq l" /> で <InlineMath math="(k - l)a \in \mathbb{Z}" /> なら <InlineMath math="a" /> は有理数になるので、<InlineMath math="a" /> が有理数でなければ <InlineMath math="\zeta_k" /> はすべて相異なる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                指数が分数の場合は、Chapter 1 で求めた累乗根と同じものになります。
            </p>

            <ContentBox type="example" title={<span>Example 3.4-2 (<InlineMath math="(-8)^{1/3}" /> の値)</span>}>
                <p><InlineMath math="\mathrm{Log}(-8) = \log 8 + \pi i" /> なので、値は <InlineMath math="e^{(\log 8 + \pi i + 2k\pi i)/3} = 2e^{i(\pi + 2k\pi)/3}" />（<InlineMath math="k = 0, 1, 2" />）であり、</p>
                <BlockMath math="1 + \sqrt{3}i, \qquad -2, \qquad 1 - \sqrt{3}i" />
                <p className="mt-2">の3つである。主値は <InlineMath math="k = 0" /> の <InlineMath math="1 + \sqrt{3}i" /> である。実数の範囲で考える3乗根 <InlineMath math="-2" /> は主値ではないことに注意する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">値の個数は、指数の性質だけで決まります。整数ならば迷いはなく、有理数ならば有限個から選び、それ以外では無限個の候補があります。次は、その中の1つを連続に選び続ける方法です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分枝と正則性</h2>

            <p>
                対数の分枝を1つ選べば、べき関数も一価の正則関数になります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (べき関数の分枝の正則性)">
                <p><InlineMath math="L" /> を領域 <InlineMath math="U" /> 上の対数の分枝とし、<InlineMath math="a \in \mathbb{C}" /> とする。<InlineMath math="f(z) = e^{aL(z)}" /> は <InlineMath math="U" /> 上で正則であり、</p>
                <BlockMath math="f'(z) = \frac{a}{z}f(z)" />
                <p className="mt-2">が成り立つ。とくに主値 <InlineMath math="e^{a\,\mathrm{Log}\, z}" /> は <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> 上で正則である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.3-1 より <InlineMath math="L" /> は正則で <InlineMath math="L' = 1/z" /> なので、連鎖律と Theorem 3.1-1 より <InlineMath math="f'(z) = e^{aL(z)} \cdot aL'(z) = af(z)/z" /> である。主値については Theorem 3.3-1 を用いればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="f(z) = e^{aL(z)}" /> を <InlineMath math="z^a" /> と書けば、この公式は <InlineMath math="(z^a)' = az^{a-1}" /> という見慣れた形になります。ただし <InlineMath math="z^{a-1}" /> も同じ分枝 <InlineMath math="L" /> で解釈する必要があります。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (平方根の主値)">
                <p><InlineMath math="\sqrt{z} = e^{\mathrm{Log}\, z/2}" /> は <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> 上で正則であり、導関数は <InlineMath math="\sqrt{z}/(2z) = 1/(2\sqrt{z})" /> である。<InlineMath math="z = re^{i\theta}" />（<InlineMath math="-\pi < \theta \le \pi" />）なら <InlineMath math="\sqrt{z} = \sqrt{r}e^{i\theta/2}" /> なので、<InlineMath math="\sqrt{z}" /> の値は右半平面 <InlineMath math="\mathrm{Re}\, w > 0" /> と正の虚軸の上にある。負の実軸上の点 <InlineMath math="-1" /> に上半平面から近づくと <InlineMath math="\theta \to \pi" /> なので <InlineMath math="\sqrt{z} \to e^{i\pi/2} = i" /> であり、下半平面から近づくと <InlineMath math="\theta \to -\pi" /> なので <InlineMath math="\sqrt{z} \to -i" /> である。極限が一致しないので、主値 <InlineMath math="\sqrt{z}" /> は負の実軸で連続にならない。</p>

            </ContentBox>

            <p>
                べき関数を扱うときは、実数で成り立っていた指数法則に注意が必要です。
            </p>

            <ContentBox type="remark" title="指数法則の破れ">
                <p>正の実数 <InlineMath math="x" /> については <InlineMath math="(x^a)^b = x^{ab}" /> が成り立ちますが、複素数のべき関数の主値ではこれが成り立たないことがあります。たとえば <InlineMath math="(-1)^2 = 1" /> の <InlineMath math="1/2" /> 乗の主値は <InlineMath math="1" /> ですが、<InlineMath math="(-1)^{2 \cdot (1/2)} = (-1)^1 = -1" /> です。また <InlineMath math="z^a z^b = z^{a + b}" /> は同じ分枝を使えば成り立ちますが、<InlineMath math="(zw)^a = z^a w^a" /> は主値については一般に成り立ちません（<InlineMath math="z = w = -1" />、<InlineMath math="a = 1/2" /> で左辺は <InlineMath math="1" />、右辺は <InlineMath math="i \cdot i = -1" />）。これらはいずれも、<InlineMath math="\mathrm{Log}" /> の和の公式が成り立たないこと（Example 3.3-2）に由来します。</p>

            </ContentBox>

            <p className="leading-relaxed">べき関数の計算では、まずどの分枝を使うのかを明示することが大切です。分枝を固定しないまま実数の指数法則を当てはめると、誤った等式が導かれることがあります。以上で初等関数がそろったので、次の章では積分に進みます。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>べき関数は <InlineMath math="z^a = e^{a\log z}" /> で定義され、値は <InlineMath math="e^{a(\mathrm{Log}\, z + 2k\pi i)}" /> であり、主値は <InlineMath math="e^{a\,\mathrm{Log}\, z}" /> である。</li>
                    <li>値の個数は、<InlineMath math="a" /> が整数なら1個、既約分数 <InlineMath math="p/q" /> なら <InlineMath math="q" /> 個、有理数でなければ無限個である。</li>
                    <li>対数の分枝 <InlineMath math="L" /> を選ぶと <InlineMath math="e^{aL(z)}" /> は正則で、導関数は <InlineMath math="a e^{aL(z)}/z" /> である。</li>
                    <li>主値について <InlineMath math="(z^a)^b = z^{ab}" /> や <InlineMath math="(zw)^a = z^a w^a" /> は一般に成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
