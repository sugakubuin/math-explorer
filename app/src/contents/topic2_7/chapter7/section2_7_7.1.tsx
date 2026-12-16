import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function OrderAndPrimitiveRoots() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">フェルマーの小定理とオイラーの定理は、べき乗を繰り返すと必ず <InlineMath math="1" /> に戻ることを示していました。本節では、初めて <InlineMath math="1" /> に戻るまでの回数に注目します。素数を法とすると、1つの数のべき乗だけで、<InlineMath math="0" /> 以外のすべての剰余類が得られることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">法に関する位数</h2>
            <p className="leading-relaxed">同じ法でも、<InlineMath math="1" /> に戻るまでの回数は数ごとに違います。たとえば <InlineMath math="7" /> を法とすると、<InlineMath math="2" /> は3回掛けると <InlineMath math="1" /> に戻りますが、<InlineMath math="3" /> は6回掛けて初めて <InlineMath math="1" /> に戻ります。この「初めて戻るまでの回数」に名前を付けます。法と互いに素な数だけを考えるのは、そうでない数はいくら掛けても <InlineMath math="1" /> に戻らないからです。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (位数)">
                <p><InlineMath math="n \geq 2" />、<InlineMath math="\gcd(a, n) = 1" /> とする。<InlineMath math="a^k \equiv 1 \pmod{n}" /> を満たす最小の正の整数 <InlineMath math="k" /> を、<InlineMath math="n" /> を法とする <InlineMath math="a" /> の<b>位数（multiplicative order）</b>といい、<InlineMath math="\mathrm{ord}_n(a)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (7を法とする位数)">
                <p><InlineMath math="7" /> を法として、<InlineMath math="2" /> のべきは <InlineMath math="2, 4, 1" /> なので <InlineMath math="\mathrm{ord}_7(2) = 3" /> である。<InlineMath math="3" /> のべきは <InlineMath math="3, 2, 6, 4, 5, 1" /> なので <InlineMath math="\mathrm{ord}_7(3) = 6" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">Example 7.1-1 で <InlineMath math="2" /> のべきを続けると、<InlineMath math="2, 4, 1, 2, 4, 1, \ldots" /> と周期 <InlineMath math="3" /> で繰り返します。したがって <InlineMath math="2^k \equiv 1" /> となるのは、<InlineMath math="k" /> が <InlineMath math="3" /> の倍数のときに限ります。この観察を一般にしたのが次の命題で、位数はべきが <InlineMath math="1" /> になる指数をすべて決めてしまいます。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (位数の性質)">
                <p><InlineMath math="h = \mathrm{ord}_n(a)" /> とする。</p>
                <p>(1) <InlineMath math="a^k \equiv 1" /> であることは、<InlineMath math="h" /> が <InlineMath math="k" /> を割り切ることと同値である。特に <InlineMath math="h" /> は <InlineMath math="\phi(n)" /> を割り切る。</p>
                <p>(2) 正の整数 <InlineMath math="k" /> について次が成り立つ。</p>
                <BlockMath math="\mathrm{ord}_n(a^k) = \frac{h}{\gcd(h, k)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="k = qh + r" />（<InlineMath math="0 \leq r < h" />）とすると <InlineMath math="a^k \equiv a^r" /> である。最小性より、<InlineMath math="a^r \equiv 1" /> となるのは <InlineMath math="r = 0" /> のときだけである。後半はオイラーの定理 <InlineMath math="a^{\phi(n)} \equiv 1" /> による。</p>
                <p>(2) <InlineMath math="(a^k)^j \equiv 1" /> は (1) より <InlineMath math="h \mid kj" /> と同値である。<InlineMath math="g = \gcd(h, k)" /> で割ると <InlineMath math="(h/g) \mid (k/g) j" /> となり、<InlineMath math="h/g" /> と <InlineMath math="k/g" /> は互いに素なので <InlineMath math="(h/g) \mid j" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">命題の (1) から、位数は必ず <InlineMath math="\phi(n)" /> の約数になります。つまり位数の候補は限られていて、最大でも <InlineMath math="\phi(n)" /> です。位数がちょうどこの最大値 <InlineMath math="\phi(n)" /> をとる数は、特別な役割をもちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始根の存在</h2>
            <p className="leading-relaxed">位数が <InlineMath math="h" /> の数 <InlineMath math="a" /> では、<InlineMath math="1, a, a^2, \ldots, a^{h-1}" /> は互いに異なる剰余類です（もし <InlineMath math="a^i \equiv a^j" />、<InlineMath math="0 \leq i < j < h" /> なら、<InlineMath math="a^{j-i} \equiv 1" /> となり位数の最小性に反します）。したがって <InlineMath math="h = \phi(n)" /> ならば、<InlineMath math="a" /> のべき乗だけで、<InlineMath math="n" /> と互いに素な剰余類がすべて現れます。そのような数を考えます。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (原始根)">
                <p><InlineMath math="\mathrm{ord}_n(g) = \phi(n)" /> となる整数 <InlineMath math="g" /> を、<InlineMath math="n" /> を法とする<b>原始根（primitive root）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (原始根の例)">
                <p>Example 7.1-1 より <InlineMath math="3" /> は <InlineMath math="7" /> の原始根で、<InlineMath math="2" /> はそうでない。<InlineMath math="8" /> を法とすると、<InlineMath math="1, 3, 5, 7" /> の2乗はすべて <InlineMath math="1" /> なので、位数は <InlineMath math="2" /> 以下である。<InlineMath math="\phi(8) = 4" /> だから、<InlineMath math="8" /> には原始根がない。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="7" /> を法とする <InlineMath math="3" /> の冪。<InlineMath math="3^0,3^1,\ldots,3^5" /> が、すべての非零剰余を巡るので、<InlineMath math="3" /> は原始根である。</>}>
                <Fig7_1_1 />
            </Figure>
            <p className="leading-relaxed">このように、原始根は法によって存在したりしなかったりします。しかし、素数を法とする場合には必ず存在します。証明の鍵は、実数の範囲でよく知られた「<InlineMath math="d" /> 次多項式の根は高々 <InlineMath math="d" /> 個」という事実が、素数を法とする合同式でも成り立つことです。</p>

            <ContentBox type="lemma" title="Lemma 7.1-1 (合同方程式の解の個数)">
                <p><InlineMath math="p" /> を素数とする。最高次の係数が <InlineMath math="p" /> で割れない <InlineMath math="d" /> 次の整数係数多項式 <InlineMath math="f" /> について、<InlineMath math="f(x) \equiv 0 \pmod{p}" /> の解は、法 <InlineMath math="p" /> で高々 <InlineMath math="d" /> 個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d" /> についての帰納法で示す。<InlineMath math="d = 0" /> なら解はない。解 <InlineMath math="\alpha" /> があれば、<InlineMath math="f(x) = (x - \alpha) g(x) + f(\alpha)" /> と割れる。<InlineMath math="g" /> は <InlineMath math="d - 1" /> 次で、最高次の係数は <InlineMath math="f" /> と同じである。<InlineMath math="f(\beta) \equiv 0" />、<InlineMath math="\beta \not\equiv \alpha" /> ならば <InlineMath math="(\beta - \alpha) g(\beta) \equiv 0" /> である。<InlineMath math="p" /> は素数なので <InlineMath math="g(\beta) \equiv 0" /> となる。帰納法の仮定より、<InlineMath math="\alpha" /> 以外の解は高々 <InlineMath math="d - 1" /> 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明で <InlineMath math="p" /> が素数であることを使ったのは、「<InlineMath math="(\beta - \alpha) g(\beta) \equiv 0" /> で <InlineMath math="\beta - \alpha \not\equiv 0" /> ならば <InlineMath math="g(\beta) \equiv 0" />」という部分です。法が合成数だと、<InlineMath math="2 \cdot 4 \equiv 0 \pmod{8}" /> のように、どちらも <InlineMath math="0" /> でない数の積が <InlineMath math="0" /> になることがあり、この議論が崩れます。実際、<InlineMath math="x^2 \equiv 1 \pmod{8}" /> は2次式なのに <InlineMath math="x \equiv 1, 3, 5, 7" /> の4個の解をもちます。</p>
            <p className="leading-relaxed">補題を使うと、位数ごとに剰余類が何個あるかを数えられます。その結果、原始根の存在がわかります。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (原始根の存在)">
                <p>素数 <InlineMath math="p" /> と、<InlineMath math="p - 1" /> の正の約数 <InlineMath math="d" /> に対し、位数 <InlineMath math="d" /> の剰余類はちょうど <InlineMath math="\phi(d)" /> 個ある。特に <InlineMath math="p" /> を法とする原始根は <InlineMath math="\phi(p - 1)" /> 個存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位数 <InlineMath math="d" /> の剰余類の個数を <InlineMath math="\psi(d)" /> とする。位数 <InlineMath math="d" /> の元 <InlineMath math="a" /> があるとする。<InlineMath math="1, a, \ldots, a^{d-1}" /> は相異なり、すべて <InlineMath math="x^d \equiv 1" /> の解である。Lemma 7.1-1 より、解はこれで全部である。よって位数 <InlineMath math="d" /> の元は <InlineMath math="a^k" /> の中にあり、Proposition 7.1-1 (2) より <InlineMath math="\gcd(d, k) = 1" /> のものだから、<InlineMath math="\phi(d)" /> 個である。したがって <InlineMath math="\psi(d)" /> は <InlineMath math="0" /> か <InlineMath math="\phi(d)" /> である。</p>
                <p><InlineMath math="p - 1" /> 個の剰余類は、位数によって分類できるので <InlineMath math="\displaystyle \sum_{d \mid p-1} \psi(d) = p - 1" /> である。一方、<InlineMath math="\phi" /> の約数和公式より <InlineMath math="\displaystyle \sum_{d \mid p-1} \phi(d) = p - 1" /> である。<InlineMath math="\psi(d) \leq \phi(d)" /> なので、すべての <InlineMath math="d" /> で <InlineMath math="\psi(d) = \phi(d)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">原始根 <InlineMath math="g" /> があると、<InlineMath math="p" /> と互いに素な剰余類はすべて <InlineMath math="g^k" />（<InlineMath math="0 \leq k < p - 1" />）の形にただ1通りに書けます。この指数 <InlineMath math="k" /> は、実数の対数 <InlineMath math="\log" /> に似た働きをします。<InlineMath math="g^i g^j = g^{i+j}" /> なので、掛け算が指数の足し算（法 <InlineMath math="p - 1" />）に直るからです。</p>

            <ContentBox type="example" title="Example 7.1-3 (指数の表)">
                <p><InlineMath math="p = 7" />、<InlineMath math="g = 3" /> では、<InlineMath math="a = 1, 2, 3, 4, 5, 6" /> に対し <InlineMath math="a \equiv 3^k" /> となる <InlineMath math="k" /> は <InlineMath math="0, 2, 1, 4, 5, 3" /> である。<InlineMath math="x^5 \equiv 4" /> を解くには、<InlineMath math="x = 3^j" /> とおいて <InlineMath math="5j \equiv 4 \pmod{6}" /> を解く。<InlineMath math="j = 2" /> なので <InlineMath math="x \equiv 2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">指数を使うと、<InlineMath math="x^5 \equiv 4" /> のような高次の合同方程式が、1次の合同方程式に変わりました。逆向きに、<InlineMath math="g^k" /> から <InlineMath math="k" /> を求める問題は、法が大きいと難しくなります。この難しさは、暗号に利用されています。</p>

            <ContentBox type="remark" title="原始根をもつ法と暗号">
                <p>原始根をもつ法は、<InlineMath math="2" />、<InlineMath math="4" />、<InlineMath math="p^k" />、<InlineMath math="2p^k" />（<InlineMath math="p" /> は奇素数）に限ることが知られています。<InlineMath math="g^k" /> から指数 <InlineMath math="k" /> を求める離散対数問題は、大きな素数では計算が難しいと考えられており、鍵共有などの暗号に使われます。群の言葉では、定理は有限体の乗法群が巡回群であることを述べています（環論）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>位数は、べきが初めて <InlineMath math="1" /> になる指数で、<InlineMath math="\phi(n)" /> を割り切る。</li>
                    <li>原始根は、位数が <InlineMath math="\phi(n)" /> の整数である。</li>
                    <li>素数を法とする <InlineMath math="d" /> 次の合同方程式の解は、高々 <InlineMath math="d" /> 個である。</li>
                    <li>素数 <InlineMath math="p" /> には、原始根が <InlineMath math="\phi(p-1)" /> 個ある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
