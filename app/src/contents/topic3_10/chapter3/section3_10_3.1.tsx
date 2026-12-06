import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SplittingFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                クロネッカーの構成（Proposition 1.3-1）を使えば、多項式の根を 1 つ含む体が作れます。これを繰り返すと、すべての根を含む体が得られます。この節では、そのような体のうち最小のもの（分解体）を定義し、それが同型を除いて一意であることを示します。一意性の証明で現れる「同型の延長」の個数の数え上げは、第 5 章のガロア理論の土台になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分解体の存在</h2>

            <p className="leading-relaxed">
                多項式が 1 次式の積に分解し、しかも余分な元を含まない体を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (分解体)">
                <p><InlineMath math="f \in F[x]" /> を次数 1 以上の多項式とする。拡大体 <InlineMath math="K" /> が次の 2 条件を満たすとき、<InlineMath math="K" /> を <InlineMath math="f" /> の <InlineMath math="F" /> 上の<b>分解体（splitting field）</b>という。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は <InlineMath math="K[x]" /> で 1 次式の積に分解する：<InlineMath math="f = c(x - \alpha_1)\cdots(x - \alpha_n)" />（<InlineMath math="c \in F" />、<InlineMath math="\alpha_i \in K" />）。</p>
                <p className="mt-2">(2) <InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (分解体の例)">
                <p>(1) <InlineMath math="x^2 - 2" /> の <InlineMath math="\mathbb{Q}" /> 上の分解体は <InlineMath math="\mathbb{Q}(\sqrt{2}, -\sqrt{2}) = \mathbb{Q}(\sqrt{2})" /> で、次数は 2 である。</p>
                <p className="mt-2">(2) <InlineMath math="x^3 - 2" /> の複素数の根は <InlineMath math="\theta, \theta\omega, \theta\omega^2" />（<InlineMath math="\theta = \sqrt[3]{2}" />、<InlineMath math="\omega = e^{2\pi i/3}" />）なので、分解体は <InlineMath math="K = \mathbb{Q}(\theta, \theta\omega, \theta\omega^2) = \mathbb{Q}(\theta, \omega)" /> である。<InlineMath math="[\mathbb{Q}(\theta) : \mathbb{Q}] = 3" /> であり、<InlineMath math="\mathbb{Q}(\theta) \subset \mathbb{R}" /> は <InlineMath math="\omega" /> を含まないので、<InlineMath math="\omega" /> の最小多項式 <InlineMath math="x^2 + x + 1" /> は <InlineMath math="\mathbb{Q}(\theta)" /> 上既約で <InlineMath math="[K : \mathbb{Q}(\theta)] = 2" /> である。連鎖律より <InlineMath math="[K : \mathbb{Q}] = 6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                分解体はいつでも存在し、その次数は多項式の次数で上から抑えられます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (分解体の存在)">
                <p>体 <InlineMath math="F" /> 上の次数 <InlineMath math="n \geq 1" /> の多項式 <InlineMath math="f" /> は分解体 <InlineMath math="K" /> をもち、<InlineMath math="[K : F] \leq n!" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で、任意の体 <InlineMath math="F" /> について示す。<InlineMath math="n = 1" /> なら <InlineMath math="K = F" /> でよい。<InlineMath math="n \geq 2" /> とし、<InlineMath math="f" /> の既約因子 <InlineMath math="p" /> をとる。クロネッカーの構成により、<InlineMath math="p" /> の根 <InlineMath math="\alpha_1" /> を含み <InlineMath math="[F(\alpha_1) : F] = \deg p \leq n" /> となる拡大体 <InlineMath math="F_1 = F(\alpha_1)" /> がある。因数定理より <InlineMath math="F_1[x]" /> で <InlineMath math="f = (x - \alpha_1)g" />、<InlineMath math="\deg g = n - 1" /> と書ける。</p>
                <p className="mt-2">帰納法の仮定より、<InlineMath math="g" /> の <InlineMath math="F_1" /> 上の分解体 <InlineMath math="K = F_1(\alpha_2, \ldots, \alpha_n)" /> があり、<InlineMath math="[K : F_1] \leq (n - 1)!" /> である。<InlineMath math="K" /> で <InlineMath math="f = c(x - \alpha_1)(x - \alpha_2)\cdots(x - \alpha_n)" /> となり、<InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" /> なので <InlineMath math="K" /> は <InlineMath math="f" /> の分解体である。連鎖律より <InlineMath math="[K : F] \leq (n - 1)! \cdot n = n!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                上界 <InlineMath math="n!" /> に達するとは限りません。根どうしの関係が強いと、分解体は小さくなります。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-2 (<InlineMath math="x^4 + 1" /> の分解体)</span>}>
                <p><InlineMath math="x^4 + 1" /> の根は 1 の原始 8 乗根 <InlineMath math="\zeta, \zeta^3, \zeta^5, \zeta^7" />（<InlineMath math="\zeta = e^{\pi i/4} = (1 + i)/\sqrt{2}" />）である。すべての根が <InlineMath math="\zeta" /> の冪なので、分解体は <InlineMath math="\mathbb{Q}(\zeta)" /> である。<InlineMath math="\zeta + \zeta^7 = \zeta + \bar{\zeta} = \sqrt{2}" />、<InlineMath math="\zeta^2 = i" /> より <InlineMath math="\mathbb{Q}(\sqrt{2}, i) \subset \mathbb{Q}(\zeta)" /> であり、逆に <InlineMath math="\zeta = (1 + i)/\sqrt{2} \in \mathbb{Q}(\sqrt{2}, i)" /> なので</p>
                <BlockMath math="\mathbb{Q}(\zeta) = \mathbb{Q}(\sqrt{2}, i)" />
                <p>である。Example 2.4-2 より次数は 4 であり、上界 <InlineMath math="4! = 24" /> よりずっと小さい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同型の延長と一意性</h2>

            <p className="leading-relaxed">
                分解体の一意性を示すために、「体の同型を大きな体へ延長する」という問題を考えます。基本となるのは、1 つの根を添加する場合です。以下、体の同型 <InlineMath math="\sigma : F \to F'" /> と <InlineMath math="f = \sum a_k x^k \in F[x]" /> に対し、係数に <InlineMath math="\sigma" /> を施した多項式を <InlineMath math="\sigma f = \sum \sigma(a_k) x^k \in F'[x]" /> と書きます。<InlineMath math="f \mapsto \sigma f" /> は環の同型 <InlineMath math="F[x] \to F'[x]" /> なので、<InlineMath math="f" /> が既約なら <InlineMath math="\sigma f" /> も既約です。
            </p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (単拡大での同型の延長)">
                <p><InlineMath math="\sigma : F \to F'" /> を体の同型、<InlineMath math="p \in F[x]" /> を既約多項式とする。<InlineMath math="F" /> の拡大体の元 <InlineMath math="\alpha" /> が <InlineMath math="p" /> の根で、<InlineMath math="F'" /> の拡大体の元 <InlineMath math="\alpha'" /> が <InlineMath math="\sigma p" /> の根なら、<InlineMath math="\sigma" /> の延長である同型</p>
                <BlockMath math="\tau : F(\alpha) \to F'(\alpha'), \quad \tau(\alpha) = \alpha'" />
                <p>がただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>環の同型 <InlineMath math="F[x] \to F'[x]" />、<InlineMath math="f \mapsto \sigma f" /> はイデアル <InlineMath math="(p)" /> を <InlineMath math="(\sigma p)" /> に移すので、同型 <InlineMath math="F[x]/(p) \cong F'[x]/(\sigma p)" /> を誘導する。Theorem 1.3-2 より（<InlineMath math="p" /> を定数倍して最小多項式とみなす）、<InlineMath math="F[x]/(p) \cong F(\alpha)" />（<InlineMath math="\bar{x} \mapsto \alpha" />）と <InlineMath math="F'[x]/(\sigma p) \cong F'(\alpha')" />（<InlineMath math="\bar{x} \mapsto \alpha'" />）である。これらを合成すると</p>
                <BlockMath math="\tau\Bigl(\sum c_k \alpha^k\Bigr) = \sum \sigma(c_k)\, \alpha'^k" />
                <p>で与えられる同型が得られ、<InlineMath math="\sigma" /> を延長し <InlineMath math="\alpha \mapsto \alpha'" /> を満たす。<InlineMath math="F(\alpha)" /> の元は <InlineMath math="\alpha" /> の <InlineMath math="F" /> 係数多項式で書けるので、このような延長は上の式で決まり、一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\sigma" /> が恒等写像の場合、補題は「同じ既約多項式の 2 つの根を添加した体は同型」という主張になります（§1.3 備考）。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-3 (<InlineMath math="\mathbb{Q}(\sqrt[3]{2}) \cong \mathbb{Q}(\omega\sqrt[3]{2})" />)</span>}>
                <p><InlineMath math="p = x^3 - 2" /> は <InlineMath math="\mathbb{Q}" /> 上既約で、<InlineMath math="\theta = \sqrt[3]{2}" /> と <InlineMath math="\omega\theta" /> はともに <InlineMath math="p" /> の根である。Lemma 3.1-1（<InlineMath math="\sigma = \mathrm{id}" />）より、<InlineMath math="a + b\theta + c\theta^2 \mapsto a + b\omega\theta + c\omega^2\theta^2" /> は体の同型 <InlineMath math="\mathbb{Q}(\theta) \to \mathbb{Q}(\omega\theta)" /> である。しかし <InlineMath math="\mathbb{Q}(\theta) \subset \mathbb{R}" /> であるのに対し <InlineMath math="\omega\theta \notin \mathbb{R}" /> なので、2 つの体は <InlineMath math="\mathbb{C}" /> の部分集合としては異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                補題を繰り返し使うと、分解体全体への延長が得られます。同時に、延長が何通りあるかも数えられます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (分解体の一意性と延長の個数)">
                <p><InlineMath math="\sigma : F \to F'" /> を体の同型、<InlineMath math="f \in F[x]" /> を次数 1 以上の多項式とし、<InlineMath math="K" /> を <InlineMath math="f" /> の <InlineMath math="F" /> 上の分解体、<InlineMath math="K'" /> を <InlineMath math="\sigma f" /> の <InlineMath math="F'" /> 上の分解体とする。</p>
                <p className="mt-2">(1) <InlineMath math="\sigma" /> は同型 <InlineMath math="K \to K'" /> に延長できる。特に、<InlineMath math="f" /> の <InlineMath math="F" /> 上の分解体は <InlineMath math="F" /> 上同型を除いて一意である。</p>
                <p className="mt-2">(2) <InlineMath math="\sigma" /> を延長する同型 <InlineMath math="K \to K'" /> の個数は <InlineMath math="[K : F]" /> 以下であり、<InlineMath math="f" /> が分離的なら <InlineMath math="[K : F]" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[K : F]" /> についての帰納法で、(1)(2) を同時に示す。<InlineMath math="[K : F] = 1" /> なら <InlineMath math="f" /> は <InlineMath math="F" /> で 1 次式の積に分解し、<InlineMath math="\sigma f" /> も <InlineMath math="F'" /> で分解するので <InlineMath math="K' = F'" /> であり、延長は <InlineMath math="\sigma" /> 自身のただ 1 つである。</p>
                <p className="mt-2"><InlineMath math="[K : F] > 1" /> とする。<InlineMath math="f" /> は <InlineMath math="F" /> で分解しないので、次数 <InlineMath math="d \geq 2" /> の既約因子 <InlineMath math="p" /> がある。<InlineMath math="p" /> の根 <InlineMath math="\alpha \in K" /> を 1 つ固定する。<InlineMath math="\sigma" /> の延長 <InlineMath math="\tau : K \to K'" /> について、<InlineMath math="0 = \tau(p(\alpha)) = (\sigma p)(\tau(\alpha))" /> なので、<InlineMath math="\tau(\alpha)" /> は <InlineMath math="\sigma p" /> の <InlineMath math="K'" /> 内の根である。<InlineMath math="\sigma p" /> は <InlineMath math="\sigma f" /> の約数なので <InlineMath math="K'" /> で 1 次式の積に分解し、その相異なる根の個数を <InlineMath math="e" /> とすると <InlineMath math="1 \leq e \leq d" /> で、<InlineMath math="f" /> が分離的なら <InlineMath math="e = d" /> である。</p>
                <p className="mt-2"><InlineMath math="\sigma p" /> の各根 <InlineMath math="\alpha'" /> について、Lemma 3.1-1 より <InlineMath math="\sigma" /> の延長 <InlineMath math="\sigma_1 : F(\alpha) \to F'(\alpha')" />（<InlineMath math="\alpha \mapsto \alpha'" />）がただ 1 つある。<InlineMath math="K" /> は <InlineMath math="f" /> の <InlineMath math="F(\alpha)" /> 上の分解体、<InlineMath math="K'" /> は <InlineMath math="\sigma_1 f = \sigma f" /> の <InlineMath math="F'(\alpha')" /> 上の分解体であり、<InlineMath math="[K : F(\alpha)] = [K : F]/d < [K : F]" /> なので、帰納法の仮定より <InlineMath math="\sigma_1" /> の延長 <InlineMath math="K \to K'" /> が存在し、その個数は <InlineMath math="[K : F(\alpha)]" /> 以下（<InlineMath math="f" /> が分離的なら等しい）である。</p>
                <p className="mt-2"><InlineMath math="\sigma" /> の延長 <InlineMath math="\tau" /> は、<InlineMath math="\alpha' = \tau(\alpha)" /> と、<InlineMath math="F(\alpha)" /> への制限 <InlineMath math="\sigma_1" /> の延長として、ちょうど 1 回ずつ数えられる。よって延長は存在し、その個数は</p>
                <BlockMath math="e \cdot [K : F(\alpha)] \leq d \cdot \frac{[K : F]}{d} = [K : F]" />
                <p>であり、<InlineMath math="f" /> が分離的なら等号が成り立つ。延長 <InlineMath math="\tau" /> は体の準同型なので単射であり、像は <InlineMath math="F'" /> と <InlineMath math="\sigma f" /> の根をすべて含む体なので <InlineMath math="K'" /> 全体である。よって <InlineMath math="\tau" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="F' = F" />、<InlineMath math="\sigma = \mathrm{id}" />、<InlineMath math="K' = K" /> とすると、(2) は <InlineMath math="K" /> の <InlineMath math="F" /> 上の自己同型の個数を数えています。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-4 (<InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})" /> の自己同型)</span>}>
                <p><InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> は分離多項式 <InlineMath math="(x^2 - 2)(x^2 - 3)" /> の分解体で、<InlineMath math="[K : \mathbb{Q}] = 4" /> である。Theorem 3.1-2 (2) より、<InlineMath math="\mathbb{Q}" /> の元を固定する <InlineMath math="K" /> の自己同型はちょうど 4 個ある。自己同型は <InlineMath math="\sqrt{2}" /> を <InlineMath math="x^2 - 2" /> の根 <InlineMath math="\pm\sqrt{2}" /> に、<InlineMath math="\sqrt{3}" /> を <InlineMath math="\pm\sqrt{3}" /> に移し、<InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> の元はこの 2 つの値で決まるので、4 通りの符号の組がすべて実現される。たとえば <InlineMath math="\sqrt{2} \mapsto -\sqrt{2}" />、<InlineMath math="\sqrt{3} \mapsto \sqrt{3}" /> となる自己同型は</p>
                <BlockMath math="a + b\sqrt{2} + c\sqrt{3} + d\sqrt{6} \mapsto a - b\sqrt{2} + c\sqrt{3} - d\sqrt{6}" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一意性の定理が「同型を除いて」と述べていることには、深い意味があります。
            </p>

            <ContentBox type="remark" title="分解体の一意性と同型の選び方">
                <p>分解体は同型を除いて一意ですが、2 つの分解体の間の同型は一般に一意ではありません。Example 3.1-4 では、<InlineMath math="K" /> から <InlineMath math="K" /> 自身への <InlineMath math="\mathbb{Q}" /> 上の同型が 4 通りありました。この「同型の選び方の自由度」を集めたものが、第 5 章で導入するガロア群です。ガロア群は根の入れ替え方を記述し、多項式の対称性を表します。Theorem 3.1-2 (2) は、分離多項式の分解体ではこの自由度がちょうど拡大次数だけあることを主張しています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f" /> が 1 次式の積に分解し、その根で生成される体を分解体という。</li>
                    <li>次数 <InlineMath math="n" /> の多項式の分解体は存在し、拡大次数は <InlineMath math="n!" /> 以下である。</li>
                    <li>既約多項式の根の添加では、同型 <InlineMath math="\sigma" /> は根を <InlineMath math="\sigma p" /> の根に移す延長をただ 1 つもつ。</li>
                    <li>分解体は同型を除いて一意であり、同型の延長の個数は <InlineMath math="[K : F]" /> 以下で、分離多項式なら <InlineMath math="[K : F]" /> に等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
