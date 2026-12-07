import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConcreteDualSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">抽象的に定義した双対空間を、具体的な空間で決定します。すべての有界線形汎関数が「和」や「積分」の形で書けることがわかると、抽象的な定理が計算に使えるようになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数列空間の双対</h2>
            <p className="leading-relaxed">以下、<InlineMath math="1 \le p \le \infty" /> に対し、<InlineMath math="1/p + 1/q = 1" /> を満たす <InlineMath math="q" /> を <InlineMath math="p" /> の<b>共役指数（conjugate exponent）</b>といいます（<InlineMath math="p = 1" /> には <InlineMath math="q = \infty" />）。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (数列空間の双対)">
                <p><InlineMath math="1 \le p < \infty" />、<InlineMath math="q" /> を共役指数とする。<InlineMath math="a \in \ell^q" /> に <InlineMath math="\displaystyle f_a(x) = \sum_n a_n x_n" /> を対応させる写像は、<InlineMath math="\ell^q" /> から <InlineMath math="(\ell^p)^*" /> への等長同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ヘルダーの不等式より <InlineMath math="|f_a(x)| \le \|a\|_q \|x\|_p" /> なので <InlineMath math="\|f_a\| \le \|a\|_q" /> である。</p>
                <p>逆に <InlineMath math="f \in (\ell^p)^*" /> とし、<InlineMath math="a_n = f(e_n)" /> とおく。<InlineMath math="p = 1" /> のとき <InlineMath math="|a_n| \le \|f\|" /> なので <InlineMath math="\|a\|_\infty \le \|f\|" /> である。<InlineMath math="p > 1" /> のとき、<InlineMath math="x_n = |a_n|^{q-1}\overline{\mathrm{sgn}}\, a_n" />（<InlineMath math="n \le N" />）、他は <InlineMath math="0" /> とする。ここで <InlineMath math="\overline{\mathrm{sgn}}\, a = \overline{a}/|a|" />（<InlineMath math="a = 0" /> では <InlineMath math="0" />）である。<InlineMath math="\displaystyle A_N = \sum_{n \le N}|a_n|^q" /> とおくと <InlineMath math="f(x) = A_N" />、<InlineMath math="\|x\|_p = A_N^{1/p}" /> なので <InlineMath math="A_N \le \|f\| A_N^{1/p}" />、すなわち <InlineMath math="A_N^{1/q} \le \|f\|" /> である。よって <InlineMath math="\|a\|_q \le \|f\|" /> である。</p>
                <p>標準基底は <InlineMath math="\ell^p" /> のシャウダー基底なので（Example 2.4-1）、<InlineMath math="\displaystyle f(x) = \sum x_n f(e_n) = f_a(x)" /> である。以上より全射で <InlineMath math="\|f_a\| = \|a\|_q" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同じ方法で <InlineMath math="c_0" /> の双対も求まります。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.2-2 (数列空間 <InlineMath math="c_0" /> の双対)</span>}>
                <p><InlineMath math="a \mapsto f_a" /> は、<InlineMath math="\ell^1" /> から <InlineMath math="(c_0)^*" /> への等長同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f_a(x)| \le \|a\|_1\|x\|_\infty" /> である。<InlineMath math="f \in (c_0)^*" />、<InlineMath math="a_n = f(e_n)" /> とし、<InlineMath math="\displaystyle x = \sum_{n \le N}(\overline{\mathrm{sgn}}\, a_n) e_n" /> とすると <InlineMath math="\|x\|_\infty \le 1" />、<InlineMath math="\displaystyle f(x) = \sum_{n\le N}|a_n|" /> なので <InlineMath math="\|a\|_1 \le \|f\|" /> である。<InlineMath math="(e_n)" /> は <InlineMath math="c_0" /> の基底なので <InlineMath math="f = f_a" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ところが、<InlineMath math="p = \infty" /> の場合は同じ形になりません。</p>

            <ContentBox type="example" title="Example 5.2-1 (有界数列の空間の双対はもっと大きい)">
                <p><InlineMath math="(\ell^\infty)^*" /> は <InlineMath math="\ell^1" /> より真に大きい。Example 4.1-3 のバナッハ極限 <InlineMath math="F" /> は <InlineMath math="\ell^\infty" /> 上の有界汎関数だが、<InlineMath math="F(e_n) = 0" /> がすべての <InlineMath math="n" /> で成り立つ。もし <InlineMath math="F = f_a" />（<InlineMath math="a \in \ell^1" />）なら <InlineMath math="a_n = F(e_n) = 0" /> となり <InlineMath math="F = 0" /> だが、<InlineMath math="F(1,1,\ldots) = 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルベーグ空間の双対</h2>
            <p className="leading-relaxed">測度空間の場合は、3-3 測度論で証明したリースの表現定理が対応します。<InlineMath math="\mu" /> が <InlineMath math="\sigma" /> 有限で <InlineMath math="1 \le p < \infty" /> ならば、<InlineMath math="g \in L^q(\mu)" /> に <InlineMath math="f \mapsto \int fg\,d\mu" /> を対応させる写像は <InlineMath math="L^q(\mu)" /> から <InlineMath math="L^p(\mu)^*" /> への等長同型です（3-3 測度論 Theorem 7.5-1）。</p>

            <ContentBox type="example" title="Example 5.2-2 (汎関数のノルムの計算)">
                <p><InlineMath math="L^2(0,1)" /> 上の <InlineMath math="\displaystyle \varphi(f) = \int_0^1 t f(t)\,dt" /> は、<InlineMath math="g(t) = t" /> に対応する。よって <InlineMath math="\|\varphi\| = \|g\|_2 = 1/\sqrt{3}" /> である。同じ式を <InlineMath math="L^1(0,1)" /> 上の汎関数とみると、<InlineMath math="\|\varphi\| = \|g\|_\infty = 1" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数の空間の双対</h2>
            <p className="leading-relaxed"><InlineMath math="C[a,b]" /> の汎関数には、1点の値 <InlineMath math="f \mapsto f(t_0)" /> のように、積分の密度では書けないものがあります。そこでスティルチェス積分を使います。<InlineMath math="g" /> が有界変動関数のとき、<InlineMath math="\displaystyle \int_a^b f\,dg" /> は、分割を細かくしたときの和 <InlineMath math="\displaystyle \sum f(\xi_k)(g(t_k) - g(t_{k-1}))" /> の極限です。連続な <InlineMath math="f" /> に対してこの極限は存在し、<InlineMath math="g" /> の全変動を <InlineMath math="V(g)" /> とすると <InlineMath math="|\int f\,dg| \le V(g)\|f\|_\infty" /> が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (連続関数の空間の双対（リースの表現定理）)">
                <p>任意の <InlineMath math="\varphi \in C[a,b]^*" /> に対して、有界変動関数 <InlineMath math="g" /> で</p>
                <BlockMath math="\varphi(f) = \int_a^b f\,dg \qquad (f \in C[a,b])" />
                <p>かつ</p>
                <BlockMath math="V(g) = \|\varphi\|" />
                <p>を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C[a,b]" /> を有界関数の空間 <InlineMath math="\ell^\infty([a,b])" /> の部分空間とみて、Theorem 4.1-2 により <InlineMath math="\varphi" /> をノルムを保つ <InlineMath math="\Phi" /> に延長する。<InlineMath math="u_a = 0" />、<InlineMath math="t > a" /> には <InlineMath math="u_t = 1_{[a,t]}" /> とおき、<InlineMath math="g(t) = \Phi(u_t)" /> と定める。分割 <InlineMath math="a = t_0 < \cdots < t_n = b" /> に対し、<InlineMath math="\varepsilon_k" /> を <InlineMath math="|g(t_k) - g(t_{k-1})| = \varepsilon_k (g(t_k) - g(t_{k-1}))" /> となる絶対値 <InlineMath math="1" /> 以下の数とすると</p>
                <BlockMath math="\begin{aligned} &\sum_k |g(t_k) - g(t_{k-1})| \\ &\quad = \Phi\Bigl(\sum_k \varepsilon_k (u_{t_k} - u_{t_{k-1}})\Bigr) \le \|\varphi\| \end{aligned}" />
                <p>である。括弧内の関数は絶対値が <InlineMath math="1" /> 以下だからである。よって <InlineMath math="g" /> は有界変動で <InlineMath math="V(g) \le \|\varphi\|" /> である。</p>
                <p><InlineMath math="f \in C[a,b]" /> に対し、階段関数 <InlineMath math="\displaystyle f_n = \sum_k f(t_k)(u_{t_k} - u_{t_{k-1}})" /> をとると、<InlineMath math="f" /> の一様連続性より分割を細かくすれば <InlineMath math="\|f_n - f\|_\infty \to 0" /> となる（<InlineMath math="t = a" /> では <InlineMath math="u_{t_1}" /> の値が <InlineMath math="f(t_1)" /> で、<InlineMath math="f(a)" /> に近づく）。したがって</p>
                <BlockMath math="\Phi(f_n) = \sum_k f(t_k)\bigl(g(t_k) - g(t_{k-1})\bigr)" />
                <p>は <InlineMath math="\varphi(f)" /> に収束し、右辺はスティルチェス和なので <InlineMath math="\int f\,dg" /> に収束する。最後に <InlineMath math="\|\varphi\| \le V(g)" /> なので、<InlineMath math="V(g) = \|\varphi\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積分の密度で書けない汎関数の例を確かめます。</p>

            <ContentBox type="example" title="Example 5.2-3 (点評価汎関数)">
                <p><InlineMath math="a < t_0 < b" /> で <InlineMath math="\delta_{t_0}(f) = f(t_0)" /> とする。<InlineMath math="g" /> を <InlineMath math="t < t_0" /> で <InlineMath math="0" />、<InlineMath math="t \ge t_0" /> で <InlineMath math="1" /> の階段関数とすると <InlineMath math="\displaystyle \int_a^b f\,dg = f(t_0)" />、<InlineMath math="V(g) = 1 = \|\delta_{t_0}\|" /> である。この <InlineMath math="g" /> は絶対連続でないので、<InlineMath math="\delta_{t_0}" /> は密度をもつ積分では表せない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="測度による表示">
                <p>スティルチェス積分 <InlineMath math="\int f\,dg" /> は、<InlineMath math="g" /> が定める符号付き（または複素）測度による積分と同じです。一般のコンパクトハウスドルフ空間 <InlineMath math="S" /> では、<InlineMath math="C(S)^*" /> は正則な複素ボレル測度全体と等長同型になります。これを<b>リース＝マルコフ＝角谷の表現定理</b>といいます。確率測度の弱収束は、この双対性の上で定義されます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="(\ell^p)^* \cong \ell^q" />（<InlineMath math="p < \infty" />）、<InlineMath math="(c_0)^* \cong \ell^1" /> である（Theorem 5.2-1、Theorem 5.2-2）。</li>
                    <li><InlineMath math="\sigma" /> 有限測度なら <InlineMath math="(L^p)^* \cong L^q" />（<InlineMath math="p < \infty" />）である。</li>
                    <li><InlineMath math="(\ell^\infty)^*" /> は <InlineMath math="\ell^1" /> より大きい。</li>
                    <li><InlineMath math="C[a,b]" /> の汎関数は有界変動関数によるスティルチェス積分で表される（Theorem 5.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
