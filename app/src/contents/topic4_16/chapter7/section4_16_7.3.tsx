import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TranscendenceOfE() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">リウヴィルの方法で超越数は作れましたが、解析学で自然に現れる数が超越数かどうかは、別の問題です。1873年、エルミートは、自然対数の底 <InlineMath math="e" /> が超越数であることを証明しました。指数関数の特別な性質と、整数は0か絶対値1以上という単純な事実を組み合わせる方法です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">eの無理数性</h2>

            <p className="leading-relaxed">まず、無理数であることの短い証明を確認します。同じ考え方を、後で精密にします。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (eの無理数性)">
                <p><InlineMath math="e" /> は無理数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e = a/b" />（<InlineMath math="b \geq 1" />）とする。<InlineMath math="\displaystyle b! \left( e - \sum_{k=0}^{b} \frac{1}{k!} \right)" /> は整数である。一方これは</p>
                <BlockMath math="\sum_{k > b} \frac{b!}{k!}" />
                <p className="mt-2">で、<InlineMath math="0" /> より大きく <InlineMath math="1/b" /> 以下である。<InlineMath math="b \geq 2" /> なら <InlineMath math="1" /> より小さく、整数であることに反する。<InlineMath math="b = 1" /> は <InlineMath math="2 < e < 3" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明は、<InlineMath math="e" /> を定める級数の収束が非常に速いことを使っています。階乗を掛けると、初めの部分は整数になり、残りは <InlineMath math="0" /> と <InlineMath math="1" /> の間に落ちます。小さい番号で残りの大きさを見てみます。</p>

            <ContentBox type="example" title="Example 7.3-1 (打ち切りの大きさ)">
                <p><InlineMath math="b = 3" /> では <InlineMath math="3! (e - 1 - 1 - 1/2 - 1/6) \approx 0.31" /> で、整数でない。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法は、<InlineMath math="e" /> が2次の代数的数でないことまでは拡張できますが、一般の次数には、より工夫が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルミートの方法</h2>

            <p className="leading-relaxed">指数関数との積の積分が、部分積分で簡単になることを使います。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (積分の公式)">
                <p><InlineMath math="f" /> を多項式とし、<InlineMath math="F = f + f' + f'' + \cdots" /> とする。次が成り立つ。</p>
                <BlockMath math="I(t) = \int_0^t e^{t-u} f(u) \, du = e^t F(0) - F(t)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分積分により <InlineMath math="\displaystyle I(t) = e^t f(0) - f(t) + \displaystyle \int_0^t e^{t-u} f'(u) du" /> である。これを次数の回数だけ繰り返すと、<InlineMath math="f" /> の導関数はやがて <InlineMath math="0" /> になり、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">右辺には、指数関数の値と多項式の値だけが現れます。そのため、<InlineMath math="e" /> の冪の間に整数係数の関係があると仮定すると、積分の和から指数関数が消えて、多項式の値だけの和になります。まず、最も簡単な多項式で公式を確かめます。</p>

            <ContentBox type="example" title="Example 7.3-2 (1次の場合)">
                <p><InlineMath math="f(u) = u" /> では <InlineMath math="F = u + 1" /> で、<InlineMath math="I(t) = e^t - t - 1" /> である。直接の積分と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">多項式をうまく選ぶと、和が大きな階乗で割れる整数になります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (eの超越性)">
                <p><InlineMath math="e" /> は超越数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_0 + a_1 e + \cdots + a_n e^n = 0" />（<InlineMath math="a_i" /> は整数、<InlineMath math="a_0 \neq 0" />）と仮定する。大きな素数 <InlineMath math="p" /> をとり</p>
                <BlockMath math="f(x) = x^{p-1} (x-1)^p \cdots (x-n)^p" />
                <p className="mt-2">とする。<InlineMath math="\displaystyle J = \sum_k a_k I(k)" /> とおくと、仮定と Lemma 7.3-1 から <InlineMath math="\displaystyle J = - \sum_{k=0}^{n} a_k F(k)" /> である。</p>
                <p className="mt-2"><InlineMath math="k \geq 1" /> では、<InlineMath math="f^{(j)}(k)" /> は <InlineMath math="j < p" /> で <InlineMath math="0" />、<InlineMath math="j \geq p" /> で <InlineMath math="p!" /> の倍数である。<InlineMath math="f^{(j)}(0)" /> は <InlineMath math="j < p - 1" /> で <InlineMath math="0" />、<InlineMath math="j \geq p" /> で <InlineMath math="p!" /> の倍数であり、<InlineMath math="j = p - 1" /> では</p>
                <BlockMath math="(p-1)! \, \left( (-1)^n n! \right)^p" />
                <p className="mt-2">である。<InlineMath math="p > n" />、<InlineMath math="p > |a_0|" /> なら、<InlineMath math="J" /> は <InlineMath math="(p-1)!" /> で割れるが <InlineMath math="p" /> 倍までは割れない整数だから、<InlineMath math="|J| \geq (p-1)!" /> である。</p>
                <p className="mt-2">一方、区間 <InlineMath math="[0, n]" /> 上で <InlineMath math="|f| \leq C_0^p" /> だから、<InlineMath math="|J| \leq C^p" /> となる定数 <InlineMath math="C" /> がある。大きい <InlineMath math="p" /> で <InlineMath math="(p-1)! > C^p" /> だから矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">多項式の選び方には理由があります。根 <InlineMath math="1" /> から <InlineMath math="n" /> の重複度を <InlineMath math="p" /> にして、根 <InlineMath math="0" /> の重複度だけを <InlineMath math="p-1" /> にすると、導関数の値のうち、ただ1つだけが <InlineMath math="p" /> で割れなくなります。このただ1つの項が、整数 <InlineMath math="J" /> が <InlineMath math="0" /> でないことを保証します。最も小さい場合で確認します。</p>

            <ContentBox type="example" title="Example 7.3-3 (1次の場合の確認)">
                <p><InlineMath math="n = 1" />、<InlineMath math="p = 2" /> では <InlineMath math="f = x (x-1)^2" /> で、<InlineMath math="f'(0) = 1" /> が <InlineMath math="(p-1)! (-1)^p" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">整数であることから下界が、積分であることから上界が得られ、両者の増え方の違いが矛盾を生みました。この構図は、超越数論の多くの証明に共通します。</p>

            <ContentBox type="remark" title="ヒルベルトの第7問題">
                <p>代数的数 <InlineMath math="\alpha \neq 0, 1" /> と、有理数でない代数的数 <InlineMath math="\beta" /> に対し、<InlineMath math="\alpha^\beta" /> は超越数です。ヒルベルトが1900年に問題にしたもので、1934年にゲルフォントとシュナイダーが独立に証明しました。これにより <InlineMath math="2^{\sqrt{2}}" /> が超越数であると分かります。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法は、指数が整数の場合の一次関係を否定するものでした。指数を代数的数にまで広げると、次の節の定理になります。そのときは、整数の代わりに代数的整数を扱い、共役全体の積をとって整数に戻すという工夫が加わります。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="e" /> は無理数で、さらに超越数である（Theorem 7.3-1）。</li>
                    <li>エルミートの方法は、指数関数と多項式の積の積分を使う。</li>
                    <li>整数の下界と積分の上界の矛盾が、超越性の証明の鍵である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
