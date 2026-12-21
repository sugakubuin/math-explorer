import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4164 } from '../figures/Figures';

export default function GaussSumReciprocity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">1の冪根を平方の指数で足し合わせた和を、二次ガウス和といいます。絶対値は簡単に計算できますが、符号を含めた正確な値の決定は難しく、ガウスもこの符号の決定に数年を費やしたと述べています。複素関数論を使うと、この値は1回の周回積分で求められます。値が分かると、平方剰余の相互法則が数行で従います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次ガウス和の値</h2>

            <p className="leading-relaxed">まず、2つの形の和を定め、素数の場合にそれらが一致することを確かめます。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (二次ガウス和)">
                <p>正の整数 <InlineMath math="N" /> と整数 <InlineMath math="a" /> に対し</p>
                <BlockMath math="G_a(N) = \sum_{n=0}^{N-1} e^{2\pi i a n^2 / N}" />
                <p className="mt-2">を<b>二次ガウス和</b>（quadratic Gauss sum）という。<InlineMath math="G_1(N)" /> を <InlineMath math="G(N)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (小さい場合の値)">
                <p><InlineMath math="G(1) = 1" />、<InlineMath math="G(2) = 1 + e^{\pi i} = 0" /> である。<InlineMath math="G(3) = 1 + 2 e^{2\pi i/3} = \sqrt{3} \, i" />、<InlineMath math="G(4) = 1 + i + 1 + i = 2 + 2i" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">素数の場合には、この和は、平方剰余記号を係数とする和に書き換えられます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (記号による表示と2乗)">
                <p><InlineMath math="p" /> を奇素数、<InlineMath math="p \nmid a" />、<InlineMath math="\zeta = e^{2\pi i/p}" /> とする。</p>
                <p className="mt-2">(1) 次が成り立つ。</p>
                <BlockMath math="G_a(p) = \sum_{t=1}^{p-1} \left( \frac{t}{p} \right) \zeta^{at}" />
                <p className="mt-2">(2) <InlineMath math="\displaystyle G_a(p) = \left( \frac{a}{p} \right) G(p)" /> であり、次が成り立つ。</p>
                <BlockMath math="G(p)^2 = \left( \frac{-1}{p} \right) p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n^2 \equiv t" /> を満たす <InlineMath math="n" /> の個数は <InlineMath math="\displaystyle 1 + \left( \frac{t}{p} \right)" /> だから</p>
                <BlockMath math="G_a(p) = \sum_{t=0}^{p-1} \left( 1 + \left( \frac{t}{p} \right) \right) \zeta^{at}" />
                <p className="mt-2">である。<InlineMath math="\zeta^{at}" /> の和は <InlineMath math="0" /> なので主張を得る。</p>
                <p className="mt-2">(2) <InlineMath math="at = u" /> と置き換え、記号の乗法性を使えば前半が従う。<InlineMath math="s = tc" /> と置き換えると</p>
                <BlockMath math="G(p)^2 = \sum_{c=1}^{p-1} \left( \frac{c}{p} \right) \sum_{t=1}^{p-1} \zeta^{t(1+c)}" />
                <p className="mt-2">となる。内側の和は <InlineMath math="c = p - 1" /> のとき <InlineMath math="p - 1" />、他は <InlineMath math="-1" /> である。記号の総和は <InlineMath math="0" /> だから、右辺は <InlineMath math="p" /> に <InlineMath math="\displaystyle \left( \frac{-1}{p} \right)" /> を掛けた値になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2乗が分かったので、<InlineMath math="G(p)" /> は符号を除いて決まりました。残るのは符号です。次の定理は、すべての <InlineMath math="N" /> について値を完全に決定します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (二次ガウス和の値)">
                <p>任意の正の整数 <InlineMath math="N" /> に対して、次が成り立つ。</p>
                <BlockMath math="G(N) = \frac{(1+i)(1+i^{-N})}{2} \sqrt{N}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle g(z) = \sum_{n=0}^{N-1} e^{2\pi i (z+n)^2/N}" /> とおく。和を1つずらすと</p>
                <BlockMath math="g(z+1) - g(z) = e^{2\pi i z^2/N} (e^{4\pi i z} - 1)" />
                <p className="mt-2">である。<InlineMath math="F(z) = g(z)/(e^{2\pi i z} - 1)" /> とすると、<InlineMath math="h(z) = F(z+1) - F(z)" /> は</p>
                <BlockMath math="h(z) = e^{2\pi i z^2/N} (e^{2\pi i z} + 1)" />
                <p className="mt-2">で整関数になる。<InlineMath math="\omega = e^{\pi i/4}" /> とし、頂点が <InlineMath math="\pm 1/2 \pm R \omega" /> の平行四辺形の周で <InlineMath math="F" /> を積分する。内部の特異点は <InlineMath math="0" /> だけで、留数は <InlineMath math="g(0)/(2\pi i)" /> だから、積分は <InlineMath math="g(0) = G(N)" /> である。</p>
                <p className="mt-2">上下の辺では、<InlineMath math="|e^{2\pi i(x \pm R\omega + n)^2/N}|" /> が <InlineMath math="R \to \infty" /> で急速に <InlineMath math="0" /> になり、分母は <InlineMath math="0" /> に近づかないので、積分は <InlineMath math="0" /> に収束する。左右の辺の寄与は、<InlineMath math="z = -1/2 + t\omega" /> とすれば <InlineMath math="h(z)" /> の積分にまとまる。よって</p>
                <BlockMath math="G(N) = \int_{-\infty}^{\infty} h(-1/2 + t\omega) \, \omega \, dt" />
                <p className="mt-2">である。次に</p>
                <BlockMath math="h(z) = e^{2\pi i z^2/N} + i^{-N} e^{2\pi i (z + N/2)^2/N}" />
                <p className="mt-2">と分ける。コーシーの積分定理により、各項の積分路は原点を通る直線に移せる。<InlineMath math="z = t\omega" /> では <InlineMath math="z^2 = i t^2" /> なので、ガウス積分（2-2 微分積分学II の Theorem 10.3-2）から</p>
                <BlockMath math="\int e^{2\pi i z^2/N} dz = \omega \int_{-\infty}^{\infty} e^{-2\pi t^2/N} dt = \omega \sqrt{N/2}" />
                <p className="mt-2">である。<InlineMath math="\omega/\sqrt{2} = (1+i)/2" /> と合わせて、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>ガウス和の項を順につないだ折れ線。<InlineMath math="N" /> が <InlineMath math="13" /> のとき終点は実軸上、<InlineMath math="11" /> のとき虚軸上にあり、原点からの距離は <InlineMath math="\sqrt{N}" /> である。</>}>
                <Fig4164 />
            </Figure>

            <p className="leading-relaxed">定理を <InlineMath math="N" /> の4で割った余りごとに書くと、値は <InlineMath math="(1+i)\sqrt{N}" />、<InlineMath math="\sqrt{N}" />、<InlineMath math="0" />、<InlineMath math="i\sqrt{N}" /> の4通りです。奇数の場合を確かめます。</p>

            <ContentBox type="example" title="Example 2.3-2 (素数の場合の値)">
                <p><InlineMath math="G(5) = \sqrt{5}" />、<InlineMath math="G(7) = i \sqrt{7}" /> である。2乗はそれぞれ <InlineMath math="5" /> と <InlineMath math="-7" /> で、Proposition 2.3-1 の <InlineMath math="\displaystyle \left( \frac{-1}{p} \right) p" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの計算には、平方剰余の相互法則を一切使っていません。使ったのは、和のずれを調べる代数的な等式と、コーシーの積分定理、ガウス積分だけです。そのため、この値を出発点にすれば、相互法則の独立した証明ができます。</p>

            <p className="leading-relaxed">値の4通りの現れ方は、法の偶奇と4で割った余りに対応しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス和による相互法則</h2>

            <p className="leading-relaxed">値が完全に分かると、法が積のガウス和を2通りに計算することで、相互法則が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (ガウス和による相互法則)">
                <p>相異なる奇素数 <InlineMath math="p, q" /> に対して</p>
                <BlockMath math="\left( \frac{p}{q} \right) \left( \frac{q}{p} \right) = (-1)^{\frac{p-1}{2} \cdot \frac{q-1}{2}}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.1-1 により、<InlineMath math="x" /> が法 <InlineMath math="p" />、<InlineMath math="y" /> が法 <InlineMath math="q" /> の剰余類を動くとき、<InlineMath math="n = qx + py" /> は法 <InlineMath math="pq" /> の剰余類をちょうど1回ずつ動く。<InlineMath math="n^2/(pq) \equiv q x^2/p + p y^2/q" />（整数の差を除く）だから</p>
                <BlockMath math="G(pq) = G_q(p) \, G_p(q)" />
                <p className="mt-2">である。Proposition 2.3-1 より、右辺は次に等しい。</p>
                <BlockMath math="\left( \frac{q}{p} \right) \left( \frac{p}{q} \right) G(p) \, G(q)" />
                <p className="mt-2">奇数 <InlineMath math="N" /> に対し、Theorem 2.3-1 から <InlineMath math="G(N) = \varepsilon_N \sqrt{N}" /> で、<InlineMath math="\varepsilon_N" /> は <InlineMath math="N \equiv 1" /> なら <InlineMath math="1" />、<InlineMath math="N \equiv 3 \pmod 4" /> なら <InlineMath math="i" /> である。よって記号の積は <InlineMath math="\varepsilon_{pq}/(\varepsilon_p \varepsilon_q)" /> となる。これは <InlineMath math="p \equiv q \equiv 3 \pmod 4" /> のとき <InlineMath math="-1" />、他の場合は <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の構造は単純です。同じ量を、値の公式と分解の公式の2通りで表して比べています。分解の側にルジャンドル記号が現れ、値の側には法を4で割った余りが現れるので、両者を結ぶ式が相互法則になります。小さい合成数で、分解の式を確かめます。</p>

            <ContentBox type="example" title="Example 2.3-3 (法15の分解)">
                <p><InlineMath math="G(15) = i \sqrt{15}" />、<InlineMath math="G(3) = i \sqrt{3}" />、<InlineMath math="G(5) = \sqrt{5}" /> である。<InlineMath math="\displaystyle \left( \frac{5}{3} \right) = \left( \frac{3}{5} \right) = -1" /> だから、積は <InlineMath math="(+1) \cdot G(3) G(5) = i \sqrt{15}" /> で一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この証明では、相互法則が「法の積のガウス和の値」という1つの事実に含まれています。</p>

            <ContentBox type="remark" title="ガウス和の一般化">
                <p>平方剰余記号を一般のディリクレ指標に置き換えた和も、ガウス和と呼ばれます。この和は、L関数の関数等式に現れ、指標の値を加法的な指数関数で表すための道具になります。有限体上の乗法指標のガウス和とヤコビ和の絶対値は、4-11 体論II の Theorem 5.3-2 で扱っています。</p>
            </ContentBox>

            <p className="leading-relaxed">解析的な値の計算が、純粋に代数的な合同式の法則を導くという点が、この証明の面白さです。同じように解析を整数論に持ち込む方法は、次の第3章の素数分布でも中心的な役割を果たします。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次ガウス和は、素数の場合に平方剰余記号を係数とする和に等しい。</li>
                    <li>値は留数定理で決定でき、<InlineMath math="N" /> の4で割った余りで4通りになる（Theorem 2.3-1）。</li>
                    <li>法 <InlineMath math="pq" /> の和を分解すると、相互法則が従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
