import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function SuccessiveApproximation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.3 では、逐次近似で作った関数列が収束することを、差の評価を積み重ねて示しました。本節では、この関数列をピカール反復列として改めて定義し、具体例で計算してみます。そのうえで、同じ結果を「縮小写像の原理」という一般的な原理から導き直します。この見方は、誤差の見積もりを与えるだけでなく、位相空間論や関数解析で学ぶ不動点定理への入り口にもなります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ピカール反復列</h2>

            <p>
                Theorem 2.3-2 の証明で使った関数列に名前をつけておきます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (ピカール反復列)">
                <p>初期値問題 <InlineMath math="y' = f(x, y)" />、<InlineMath math="y(x_0) = y_0" /> に対し、関数列</p>
                <BlockMath math="\begin{aligned} \phi_0(x) &= y_0, \\ \phi_{k+1}(x) &= y_0 + \int_{x_0}^{x} f(t, \phi_k(t))\,dt \\ &\quad (k = 0, 1, 2, \ldots) \end{aligned}" />
                <p className="mt-2">を<b>ピカール反復列（Picard iteration）</b>または<b>逐次近似列（successive approximations）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (指数関数の導出)">
                <p><InlineMath math="y' = y" />、<InlineMath math="y(0) = 1" /> のピカール反復列を計算する。<InlineMath math="\phi_0 = 1" /> であり</p>
                <BlockMath math="\begin{aligned} \phi_1(x) &= 1 + \int_0^x 1\,dt = 1 + x, \\ \phi_2(x) &= 1 + \int_0^x (1 + t)\,dt \\ &= 1 + x + \frac{x^2}{2} \end{aligned}" />
                <p className="mt-2">となる。帰納的に <InlineMath math="\displaystyle \phi_k(x) = \sum_{j=0}^{k} x^j/j!" /> であることが確かめられる。実際、これを積分方程式の右辺に代入すると</p>
                <BlockMath math="\begin{aligned} 1 + \int_0^x \sum_{j=0}^{k}\frac{t^j}{j!}\,dt &= 1 + \sum_{j=0}^{k}\frac{x^{j+1}}{(j+1)!} \\ &= \sum_{j=0}^{k+1}\frac{x^j}{j!} \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="\phi_k" /> は <InlineMath math="e^x" /> のテイラー多項式であり、<InlineMath math="k \to \infty" /> で真の解 <InlineMath math="e^x" /> に収束する。</p>

            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>ピカールの逐次近似。<InlineMath math="\varphi_0,\varphi_1,\varphi_2,\ldots" /> は、解 <InlineMath math="e^x" /> に近づく。</>}>
                <Fig2_4_1 />
            </Figure>

            <p className="leading-relaxed">つぎの例を調べます。</p>

            <ContentBox type="example" title="Example 2.4-2 (ガウス型関数の導出)">
                <p><InlineMath math="y' = 2xy" />、<InlineMath math="y(0) = 1" /> のピカール反復列は</p>
                <BlockMath math="\begin{aligned} \phi_1(x) &= 1 + \int_0^x 2t\,dt = 1 + x^2, \\ \phi_2(x) &= 1 + \int_0^x 2t(1 + t^2)\,dt \\ &= 1 + x^2 + \frac{x^4}{2} \end{aligned}" />
                <p className="mt-2">となり、帰納的に <InlineMath math="\displaystyle \phi_k(x) = \sum_{j=0}^{k} x^{2j}/j!" /> である。実際 <InlineMath math="\displaystyle \int_0^x 2t \cdot t^{2j}/j!\,dt = x^{2j+2}/(j+1)!" /> である。これは <InlineMath math="e^{x^2}" /> のテイラー展開の部分和であり、Example 2.3-1 の解 <InlineMath math="e^{x^2}" /> に収束する。</p>

            </ContentBox>

            <p>
                どちらの例でも、反復列は真の解のテイラー多項式になりました。一般の <InlineMath math="f" /> では反復列をこれほどきれいに計算できませんが、収束することは常に保証されます。その理由を、関数を「点」とみなす見方で説明し直します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮小写像の原理</h2>

            <p>
                ピカール反復列は、関数 <InlineMath math="\phi" /> を関数 <InlineMath math="\displaystyle T\phi(x) = y_0 + \int_{x_0}^x f(t, \phi(t))\,dt" /> に写す写像 <InlineMath math="T" /> を繰り返し適用したものです。初期値問題の解は <InlineMath math="T\phi = \phi" /> をみたす関数、つまり <InlineMath math="T" /> の不動点です。そこで、関数どうしの「距離」を定めて、<InlineMath math="T" /> が距離を縮める写像であることを利用します。
            </p>

            <ContentBox type="definition" title="Definition 2.4-2 (一様ノルムと縮小写像)">
                <p><InlineMath math="I" /> を有界閉区間とし、<InlineMath math="I" /> 上の実数値連続関数全体を <InlineMath math="C(I)" /> と書く。<InlineMath math="\phi \in C(I)" /> に対し</p>
                <BlockMath math="\|\phi\|_\infty = \max_{x \in I}|\phi(x)|" />
                <p className="mt-2">を<b>一様ノルム（uniform norm、sup ノルム）</b>という。<InlineMath math="X \subset C(I)" /> とし、写像 <InlineMath math="T : X \to X" /> について、定数 <InlineMath math="0 \leq k < 1" /> が存在して</p>
                <BlockMath math="\|T\phi - T\psi\|_\infty \leq k\|\phi - \psi\|_\infty \quad (\phi, \psi \in X)" />
                <p className="mt-2">が成り立つとき、<InlineMath math="T" /> を<b>縮小写像（contraction）</b>といい、<InlineMath math="k" /> を縮小率という。また、<InlineMath math="X" /> の関数列が一様ノルムで <InlineMath math="\phi \in C(I)" /> に収束するとき常に <InlineMath math="\phi \in X" /> となるならば、<InlineMath math="X" /> は<b>閉部分集合</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (縮小写像の例)">
                <p><InlineMath math="I = [0, 1]" />、<InlineMath math="X = C(I)" /> とし、<InlineMath math="\displaystyle T\phi(x) = 1 + \frac{1}{2}\int_0^x \phi(t)\,dt" /> と定める。<InlineMath math="\phi, \psi \in C(I)" /> に対し、<InlineMath math="x \in [0, 1]" /> で</p>
                <BlockMath math="\begin{aligned} |T\phi(x) - T\psi(x)| &\leq \frac{1}{2}\int_0^x |\phi(t) - \psi(t)|\,dt \\ &\leq \frac{1}{2}x\|\phi - \psi\|_\infty \\ &\leq \frac{1}{2}\|\phi - \psi\|_\infty \end{aligned}" />
                <p className="mt-2">であるから、<InlineMath math="T" /> は縮小率 <InlineMath math="k = 1/2" /> の縮小写像である。<InlineMath math="T\phi = \phi" /> は <InlineMath math="\phi' = \phi/2" />、<InlineMath math="\phi(0) = 1" /> と同値なので（Lemma 2.3-1）、不動点は <InlineMath math="\phi = e^{x/2}" /> である。</p>

            </ContentBox>

            <p>
                不動点を反復列の極限として得るには、反復列が「収束先をもつ」ことが必要です。実数の完備性に対応する性質が、<InlineMath math="C(I)" /> でも成り立つことを示します。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 2.4-1 (<InlineMath math="C(I)" /> の完備性)</span>}>
                <p><InlineMath math="\{\phi_n\}" /> を <InlineMath math="C(I)" /> の関数列とし、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="N" /> が存在して、<InlineMath math="m, n \geq N" /> ならば <InlineMath math="\|\phi_m - \phi_n\|_\infty < \varepsilon" /> が成り立つとする（一様ノルムに関するコーシー列）。このとき、ある <InlineMath math="\phi \in C(I)" /> が存在して <InlineMath math="\|\phi_n - \phi\|_\infty \to 0" /> となる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="x \in I" /> について <InlineMath math="|\phi_m(x) - \phi_n(x)| \leq \|\phi_m - \phi_n\|_\infty" /> であるから、<InlineMath math="\{\phi_n(x)\}" /> は実数のコーシー列であり、実数の完備性により極限 <InlineMath math="\phi(x)" /> をもつ。</p>
                <p className="mt-2"><InlineMath math="\varepsilon > 0" /> に対し上の <InlineMath math="N" /> をとる。<InlineMath math="m, n \geq N" /> ならばすべての <InlineMath math="x" /> で <InlineMath math="|\phi_n(x) - \phi_m(x)| < \varepsilon" /> であり、<InlineMath math="m \to \infty" /> とすると <InlineMath math="|\phi_n(x) - \phi(x)| \leq \varepsilon" /> となる。よって <InlineMath math="n \geq N" /> で <InlineMath math="\displaystyle \sup_x|\phi_n(x) - \phi(x)| \leq \varepsilon" /> であり、<InlineMath math="\phi_n" /> は <InlineMath math="\phi" /> に一様収束する。</p>
                <p className="mt-2"><InlineMath math="\phi" /> の連続性を示す。<InlineMath math="x \in I" /> と <InlineMath math="\varepsilon > 0" /> をとり、<InlineMath math="n" /> を <InlineMath math="\sup|\phi_n - \phi| \leq \varepsilon/3" /> となるように固定する。<InlineMath math="\phi_n" /> は連続なので、<InlineMath math="|z - x| < \delta" /> ならば <InlineMath math="|\phi_n(z) - \phi_n(x)| < \varepsilon/3" /> となる <InlineMath math="\delta > 0" /> がある。このとき</p>
                <BlockMath math="\begin{aligned} |\phi(z) - \phi(x)| &\leq |\phi(z) - \phi_n(z)| \\ &\quad + |\phi_n(z) - \phi_n(x)| + |\phi_n(x) - \phi(x)| < \varepsilon \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="\phi \in C(I)" /> であり、<InlineMath math="\|\phi_n - \phi\|_\infty \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この完備性を使うと、縮小写像の反復列は必ず収束し、その極限が唯一の不動点になります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (縮小写像の原理)">
                <p><InlineMath math="X" /> を <InlineMath math="C(I)" /> の空でない閉部分集合とし、<InlineMath math="T : X \to X" /> を縮小率 <InlineMath math="k" /> の縮小写像とする。このとき、<InlineMath math="T\phi^* = \phi^*" /> をみたす <InlineMath math="\phi^* \in X" /> がただ一つ存在する。さらに、任意の <InlineMath math="\phi_0 \in X" /> から <InlineMath math="\phi_{n+1} = T\phi_n" /> で定めた列は <InlineMath math="\phi^*" /> に一様収束し、次の誤差評価が成り立つ。</p>
                <BlockMath math="\|\phi_n - \phi^*\|_\infty \leq \frac{k^n}{1 - k}\|\phi_1 - \phi_0\|_\infty" />
                <p className="mt-2">この定理を<b>バナッハの不動点定理（Banach fixed-point theorem）</b>ともいう。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>縮小性を繰り返し使うと <InlineMath math="\|\phi_{j+1} - \phi_j\|_\infty \leq k^j\|\phi_1 - \phi_0\|_\infty" /> である。<InlineMath math="m > n" /> のとき、三角不等式と等比数列の和により</p>
                <BlockMath math="\begin{aligned} \|\phi_m - \phi_n\|_\infty &\leq \sum_{j=n}^{m-1}\|\phi_{j+1} - \phi_j\|_\infty \\ &\leq \frac{k^n}{1 - k}\|\phi_1 - \phi_0\|_\infty \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="k^n \to 0" /> なので <InlineMath math="\{\phi_n\}" /> はコーシー列であり、Lemma 2.4-1 よりある <InlineMath math="\phi^* \in C(I)" /> に一様収束する。<InlineMath math="X" /> は閉部分集合なので <InlineMath math="\phi^* \in X" /> である。</p>
                <p className="mt-2"><InlineMath math="\|T\phi_n - T\phi^*\|_\infty \leq k\|\phi_n - \phi^*\|_\infty \to 0" /> であるから <InlineMath math="\phi_{n+1} = T\phi_n" /> は <InlineMath math="T\phi^*" /> にも一様収束する。極限は一つなので <InlineMath math="T\phi^* = \phi^*" /> である。上の不等式で <InlineMath math="m \to \infty" /> とすると誤差評価を得る。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="\psi^*" /> も不動点ならば <InlineMath math="\|\phi^* - \psi^*\|_\infty = \|T\phi^* - T\psi^*\|_\infty \leq k\|\phi^* - \psi^*\|_\infty" /> であり、<InlineMath math="k < 1" /> より <InlineMath math="\|\phi^* - \psi^*\|_\infty = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                縮小写像の原理は、存在と一意性と近似の方法を一度に与えてくれる強力な定理です。これを初期値問題に当てはめましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮小写像による存在と一意性の証明</h2>

            <p>
                ピカール作用素が縮小写像になるように区間を選べば、Theorem 2.4-1 からただちに解の存在と一意性が従います。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (縮小写像による存在と一意性)">
                <p>Theorem 2.3-2 の仮定のもとで、<InlineMath math="h_1 > 0" /> を <InlineMath math="h_1 \leq \min(a, b/M)" /> かつ <InlineMath math="Lh_1 < 1" /> をみたすようにとり、<InlineMath math="I_1 = [x_0 - h_1, x_0 + h_1]" /> とする。</p>
                <BlockMath math="X = \{\phi \in C(I_1) : |\phi(x) - y_0| \leq b \ (x \in I_1)\}" />
                <p className="mt-2">とし、<InlineMath math="\phi \in X" /> に対し <InlineMath math="\displaystyle T\phi(x) = y_0 + \int_{x_0}^{x} f(t, \phi(t))\,dt" /> と定める。このとき、<InlineMath math="T" /> は <InlineMath math="X" /> 上の縮小率 <InlineMath math="Lh_1" /> の縮小写像であり、初期値問題の <InlineMath math="I_1" /> 上の解はただ一つ存在して <InlineMath math="T" /> の不動点に一致する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> は定数関数 <InlineMath math="y_0" /> を含むので空でない。<InlineMath math="X" /> の関数列が <InlineMath math="\phi" /> に一様収束すれば各点でも収束するので、<InlineMath math="|\phi(x) - y_0| \leq b" /> が保たれ、<InlineMath math="X" /> は閉部分集合である。</p>
                <p className="mt-2"><InlineMath math="\phi \in X" /> ならば <InlineMath math="(t, \phi(t)) \in R" /> であり、<InlineMath math="T\phi" /> は連続で</p>
                <BlockMath math="|T\phi(x) - y_0| \leq M|x - x_0| \leq Mh_1 \leq b" />
                <p className="mt-2">となるので、<InlineMath math="T\phi \in X" /> である。また <InlineMath math="\phi, \psi \in X" /> に対し、リプシッツ条件より</p>
                <BlockMath math="\begin{aligned} |T\phi(x) - T\psi(x)| &\leq \left|\int_{x_0}^{x} L|\phi(t) - \psi(t)|\,dt\right| \\ &\leq Lh_1\|\phi - \psi\|_\infty \end{aligned}" />
                <p className="mt-2">となるので、<InlineMath math="T" /> は縮小率 <InlineMath math="Lh_1 < 1" /> の縮小写像である。Theorem 2.4-1 より <InlineMath math="T" /> はただ一つの不動点 <InlineMath math="\phi^*" /> をもつ。</p>
                <p className="mt-2"><InlineMath math="f" /> は <InlineMath math="R" /> 上で定義されているので、<InlineMath math="I_1" /> 上の解は <InlineMath math="X" /> に属する。Lemma 2.3-1 より、<InlineMath math="\phi \in X" /> が解であることと <InlineMath math="T\phi = \phi" /> であることは同値である。したがって解はただ一つ存在し、<InlineMath math="\phi^*" /> に一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                縮小写像の原理の利点は、誤差評価が明示的に得られることです。具体的な数値で確かめてみましょう。
            </p>

            <ContentBox type="example" title="Example 2.4-4 (誤差評価の計算)">
                <p><InlineMath math="y' = y" />、<InlineMath math="y(0) = 1" /> を <InlineMath math="a = 1/2" />、<InlineMath math="b = 1" /> の長方形 <InlineMath math="R = [-1/2, 1/2] \times [0, 2]" /> で考える。<InlineMath math="M = 2" />、<InlineMath math="L = 1" /> であり、<InlineMath math="h_1 = 1/2" /> とすると <InlineMath math="h_1 \leq \min(1/2, 1/2)" />、<InlineMath math="Lh_1 = 1/2 < 1" /> である。<InlineMath math="\phi_0 = 1" />、<InlineMath math="\phi_1 = 1 + x" /> より <InlineMath math="\|\phi_1 - \phi_0\|_\infty = 1/2" /> であり、Theorem 2.4-1 の誤差評価は</p>
                <BlockMath math="\|\phi_n - e^x\|_\infty \leq \frac{(1/2)^n}{1 - 1/2} \cdot \frac{1}{2} = 2^{-n}" />
                <p className="mt-2">となる。たとえば <InlineMath math="n = 3" /> では評価は <InlineMath math="1/8 = 0.125" /> である。実際の誤差は <InlineMath math="x = 1/2" /> で <InlineMath math="e^{1/2} - (1 + 0.5 + 0.125 + 0.0208\ldots) \approx 0.0029" /> なので、評価は正しいが控えめである。</p>

            </ContentBox>

            <p>
                Theorem 2.4-2 では <InlineMath math="Lh_1 < 1" /> という追加の条件のために、区間が Theorem 2.3-2 より狭くなることがあります。この制限は本質的なものではありません。
            </p>

            <ContentBox type="remark" title="区間の制限と一般化">
                <p>一様ノルムの代わりに重み付きのノルム <InlineMath math="\displaystyle \max_{x \in I}e^{-2L|x - x_0|}|\phi(x)|" /> を使うと、<InlineMath math="T" /> は区間 <InlineMath math="[x_0 - h, x_0 + h]" /> 全体で縮小率 <InlineMath math="1/2" /> の縮小写像になり、条件 <InlineMath math="Lh_1 < 1" /> を外せます（ビエレツキのノルム）。また縮小写像の原理は、<InlineMath math="C(I)" /> に限らず一般の完備距離空間で成り立ちます。その形は位相空間論で扱い、関数解析では偏微分方程式や積分方程式の解の存在を示す基本的な道具として使われます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「逐次近似による証明」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §2.5 では「ペアノの存在定理」を扱います。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ピカール反復列 <InlineMath math="\displaystyle \phi_{k+1} = y_0 + \int_{x_0}^x f(t, \phi_k)\,dt" /> は、<InlineMath math="y' = y" /> では <InlineMath math="e^x" /> のテイラー多項式になる。</li>
                    <li>一様ノルムに関して <InlineMath math="C(I)" /> は完備である（Lemma 2.4-1）。</li>
                    <li>閉部分集合上の縮小写像はただ一つの不動点をもち、反復列の誤差は <InlineMath math="k^n\|\phi_1 - \phi_0\|_\infty/(1 - k)" /> 以下である（Theorem 2.4-1）。</li>
                    <li><InlineMath math="Lh_1 < 1" /> となる区間ではピカール作用素が縮小写像になり、解の存在と一意性が従う（Theorem 2.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
