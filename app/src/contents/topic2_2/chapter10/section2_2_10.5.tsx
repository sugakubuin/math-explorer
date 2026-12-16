import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_2_10_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                1変数の積分において積分区間が無限大に及ぶ場合（<InlineMath math="\displaystyle \int_1^\infty \frac{1}{x^2} dx" /> など）や、被積分関数が発散する場合（<InlineMath math="\displaystyle \int_0^1 \frac{1}{\sqrt{x}} dx" /> など）を「広義積分」として極限で定義しました。
                重積分においても全く同じように、領域や関数が「有界でない（無限に広がる、あるいは無限大に発散する）」場合の積分を<strong>広義重積分</strong>（Improper multiple integral）として取り扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">広義重積分の定義</h2>

            <p>
                広義重積分は、まずは有界な領域で積分を行い、その領域を無限に広げていくという極限操作によって定義されます。
                ここで重要なのは、「関数の正の部分と負の部分を別々に広義積分が収束するかどうか」です（<strong>絶対収束性</strong>）。極限の取り方（領域の広げ方）によって積分値が変わってしまうような条件収束は、重積分では「可積分ではない（積分できない）」と扱われます。
            </p>

            <ContentBox type="definition" title="Definition 10.5-1 (非有界領域上の広義重積分)">
                <p>
                    <InlineMath math="D" /> を <InlineMath math="\mathbb{R}^2" /> （または <InlineMath math="\mathbb{R}^n" />）全体、あるいはその部分領域で非有界なもの（どこまでも広がる領域）とする。
                    <InlineMath math="f(x, y)" /> が <InlineMath math="D" /> 上のすべての有界閉部分領域上で可積分であるとする。
                </p>
                <p className="mt-2">
                    <InlineMath math="D" /> の有界な部分領域の増大列 <InlineMath math="D_1 \subset D_2 \subset \dots \subset D_n \subset \dots" /> を取り、<InlineMath math="\displaystyle \bigcup_{n=1}^\infty D_n = D" /> となるようにする（これを近似列と呼ぶ）。
                </p>
                <p className="mt-2">
                    関数が非負（<InlineMath math="f \ge 0" />）の場合、積分列 <InlineMath math="\displaystyle I_n = \iint_{D_n} f \, dx \, dy" /> の極限 <InlineMath math="\displaystyle \lim_{n\to\infty} I_n" /> が有限値に収束し、これが近似列の選び方によらないとき、関数 <InlineMath math="f" /> は <InlineMath math="D" /> 上で広義積分可能であるといい、その極限値を広義重積分の値とする。
                </p>
                <BlockMath math="\iint_D f(x, y) \, dx \, dy = \lim_{n \to \infty} \iint_{D_n} f(x, y) \, dx \, dy" />
                <p className="mt-2">
                    一般の符号をとる関数 <InlineMath math="f" /> は、<InlineMath math="f^+(x,y) = \max(f, 0)" /> （正の部分）と <InlineMath math="f^-(x,y) = \max(-f, 0)" /> （負の部分）に分け、<InlineMath math="f = f^+ - f^-" /> と表す。
                    <InlineMath math="f^+" /> と <InlineMath math="f^-" /> の両方が広義積分可能であるとき、<InlineMath math="f" /> は <InlineMath math="D" /> 上で<b>絶対可積分</b>であるといい、積分の値をそれぞれの極限値の差として定義する。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.5-1 (全平面でのガウス型積分)">
                <p><InlineMath math="\displaystyle\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}\,dx\,dy" /> は非有界領域上の広義重積分である。円板 <InlineMath math="D_n = \{x^2 + y^2 \le n^2\}" /> の増大列では、極座標変換により <InlineMath math="\displaystyle\iint_{D_n} = \int_0^{2\pi}\!\!\int_0^ne^{-r^2}r\,dr\,d\theta = \pi(1 - e^{-n^2}) \to \pi" /> である。正方形 <InlineMath math="[-n,n]^2" /> の増大列では、フビニの定理より <InlineMath math="\left(\displaystyle\int_{-n}^ne^{-x^2}dx\right)^2 \to (\sqrt{\pi})^2 = \pi" />（Theorem 10.3-2）であり、同じ値になる。</p>
            </ContentBox>

            <p>
                次に、被積分関数が特異点で発散する場合を考えます。
            </p>

            <ContentBox type="definition" title="Definition 10.5-2 (無界関数の広義重積分)">
                <p>
                    領域 <InlineMath math="D" /> は有界であるが、領域内のある特異点 <InlineMath math="P \in D" /> （例えば原点）の周りで関数 <InlineMath math="f(x, y)" /> の値が無限大に発散する場合を考える。
                </p>
                <p className="mt-2">
                    この特異点を含む微小な領域を取り除いた有界な領域 <InlineMath math="D_\varepsilon" /> を考える（例えば <InlineMath math="P" /> を中心とする半径 <InlineMath math="\varepsilon" /> の円盤を取り除く）。
                </p>
                <p className="mt-2">
                    <InlineMath math="\varepsilon \to 0" /> としたときの極限
                </p>
                <BlockMath math="\lim_{\varepsilon \to 0} \iint_{D_\varepsilon} |f(x, y)| \, dx \, dy" />
                <p className="mt-2">
                    が有限値に収束・確定するとき、<InlineMath math="f" /> は広義積分の意味で<b>可積分</b>であるという。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.5-2 (特異点をもつ積分)">
                <p><InlineMath math="\displaystyle\iint_{x^2+y^2\le1}\frac{dx\,dy}{(x^2 + y^2)^{\alpha/2}}" /> は、特異点 <InlineMath math="(0,0)" /> を除いた <InlineMath math="D_\varepsilon = \{\varepsilon^2 \le x^2 + y^2 \le 1\}" /> 上で極座標変換を行うと</p>
                <BlockMath math="\begin{aligned} &\int_0^{2\pi}\!\!\int_\varepsilon^1r^{1-\alpha}\,dr\,d\theta \\ &\quad = 2\pi\int_\varepsilon^1r^{1-\alpha}\,dr \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="\alpha < 2" /> ならば <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="\dfrac{2\pi}{2 - \alpha}" /> に収束し、<InlineMath math="\alpha = 2" /> では <InlineMath math="2\pi\log\dfrac{1}{\varepsilon} \to \infty" />、<InlineMath math="\alpha > 2" /> では <InlineMath math="\dfrac{2\pi(\varepsilon^{2-\alpha} - 1)}{\alpha - 2} \to \infty" /> となる。よって <InlineMath math="\alpha < 2" /> で収束し、<InlineMath math="\alpha \ge 2" /> で発散する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束判定法</h2>

            <p>
                1変数の広義積分や無限級数の収束判定と全く同様に、重積分においても「関数をより簡単な関数で上（または下）から抑え込む」ことで、収束・発散を判定する<strong>比較判定法</strong>が最も基本的です。
            </p>

            <ContentBox type="proposition" title="Proposition 10.5-1 (比較判定法)">
                <p>
                    領域 <InlineMath math="D" /> 上で <InlineMath math="0 \le f(x, y) \le g(x, y)" /> が常に成り立っているとする。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><InlineMath math="\displaystyle \iint_D g(x, y) \, dx\,dy" /> が収束するならば、それより「小さい」<InlineMath math="\displaystyle \iint_D f(x, y) \, dx\,dy" /> も<strong>収束する</strong>。</li>
                    <li><InlineMath math="\displaystyle \iint_D f(x, y) \, dx\,dy" /> が発散（<InlineMath math="\infty" />）するならば、それより「大きい」<InlineMath math="\displaystyle \iint_D g(x, y) \, dx\,dy" /> も<strong>発散する</strong>。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>領域 <InlineMath math="D" /> の有界部分領域の増大列 <InlineMath math="D_n" /> を取り、<InlineMath math="I_n(f) = \displaystyle\iint_{D_n}f" />、<InlineMath math="I_n(g) = \displaystyle\iint_{D_n}g" /> とおく。<InlineMath math="0 \le f \le g" /> より <InlineMath math="I_n(f) \le I_n(g)" /> である。<InlineMath math="f, g \ge 0" /> であるから、<InlineMath math="I_n(f)" /> と <InlineMath math="I_n(g)" /> は <InlineMath math="n" /> について単調増加である。<InlineMath math="\displaystyle\iint_Dg" /> が収束するならば <InlineMath math="I_n(g)" /> は有界であり、<InlineMath math="I_n(f) \le I_n(g)" /> より <InlineMath math="I_n(f)" /> も有界である。単調増加で有界な数列は収束するので、<InlineMath math="\displaystyle\iint_Df" /> は収束する。対偶をとれば、<InlineMath math="\displaystyle\iint_Df" /> が発散するならば <InlineMath math="\displaystyle\iint_Dg" /> も発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                比較判定法を、極座標で計算できる積分に適用します。
            </p>

            <ContentBox type="example" title="Example 10.5-3 (収束する例)">
                <p><InlineMath math="\displaystyle\iint_{\mathbb{R}^2}\frac{dx\,dy}{(1 + x^2 + y^2)^2}" /> は、極座標で <InlineMath math="2\pi\displaystyle\int_0^\infty\frac{r}{(1 + r^2)^2}\,dr = 2\pi\left[-\frac{1}{2(1 + r^2)}\right]_0^\infty = \pi" /> と直接計算できる。比較判定法を用いる場合は、<InlineMath math="r \ge 1" /> で <InlineMath math="\dfrac{1}{(1 + r^2)^2} \le \dfrac{1}{r^4}" /> であり、<InlineMath math="\displaystyle\iint_{r\ge1}\frac{dA}{r^4} = 2\pi\int_1^\infty r^{-3}\,dr = \pi" /> が収束するので、<InlineMath math="r \ge 1" /> の部分の収束が確認できる（<InlineMath math="r \le 1" /> の部分は有界領域上の連続関数の積分である）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.5-4 (発散する例)">
                <p><InlineMath math="\displaystyle\iint_{r\ge1}\frac{dx\,dy}{x^2 + y^2}" /> は、極座標で <InlineMath math="2\pi\displaystyle\int_1^\infty\frac{dr}{r} = \infty" /> となり、発散する。</p>
            </ContentBox>



            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">ガンマ関数・ベータ関数への応用</h2>

            <p>
                広義積分の応用として、階乗の拡張であるガンマ関数と、その仲間であるベータ関数を定義します。
            </p>

            <ContentBox type="definition" title="Definition 10.5-3 (ガンマ関数・ベータ関数)">
                <p><InlineMath math="s > 0" /> に対して</p>
                <BlockMath math="\Gamma(s) = \int_0^\infty t^{s-1}e^{-t}\,dt" />
                <p className="mt-2">を<b>ガンマ関数</b>といい、<InlineMath math="p, q > 0" /> に対して</p>
                <BlockMath math="B(p,q) = \int_0^1t^{p-1}(1 - t)^{q-1}\,dt" />
                <p className="mt-2">を<b>ベータ関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.5-5 (ガンマ関数の値)">
                <p><InlineMath math="\Gamma(1) = \displaystyle\int_0^\infty e^{-t}\,dt = 1" /> である。部分積分により <InlineMath math="\Gamma(s+1) = \displaystyle\int_0^\infty t^se^{-t}\,dt = \big[-t^se^{-t}\big]_0^\infty + s\int_0^\infty t^{s-1}e^{-t}\,dt = s\Gamma(s)" /> であるから、<InlineMath math="\Gamma(n) = (n-1)!" /> である。また、<InlineMath math="t = x^2" /> とおくと <InlineMath math="\Gamma\!\left(\dfrac{1}{2}\right) = \displaystyle\int_0^\infty t^{-1/2}e^{-t}\,dt = 2\int_0^\infty e^{-x^2}\,dx = \sqrt{\pi}" />（ガウス積分）である。</p>
            </ContentBox>

            <p>
                ガンマ関数とベータ関数は、次の関係で結ばれます。証明に二重積分の変数変換を用います。
            </p>

            <ContentBox type="theorem" title="Theorem 10.5-1 (ベータ関数とガンマ関数の関係)">
                <p><InlineMath math="p, q > 0" /> に対して</p>
                <BlockMath math="B(p,q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p + q)}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma(p)\Gamma(q) = \displaystyle\iint_{(0,\infty)^2}x^{p-1}y^{q-1}e^{-(x+y)}\,dx\,dy" /> である（被積分関数は非負であり、累次積分と広義重積分は一致する）。変数変換 <InlineMath math="x = uv" />、<InlineMath math="y = u(1 - v)" /> を、<InlineMath math="(u,v) \in (0,\infty) \times (0,1)" /> から <InlineMath math="(x,y) \in (0,\infty)^2" /> への写像として考える。これは <InlineMath math="C^1" /> 級の全単射で、逆写像は <InlineMath math="u = x + y" />、<InlineMath math="v = \dfrac{x}{x + y}" /> であり、ヤコビ行列式は <InlineMath math="\dfrac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix}v & u \\ 1 - v & -u\end{vmatrix} = -u" /> である。被積分関数は</p>
                <BlockMath math="\begin{aligned} &(uv)^{p-1}\big(u(1 - v)\big)^{q-1}e^{-u} \\ &\quad = u^{p+q-2}e^{-u}v^{p-1}(1 - v)^{q-1} \end{aligned}" />
                <p className="mt-2">となるので、Theorem 10.4-1 により</p>
                <BlockMath math="\begin{aligned} \Gamma(p)\Gamma(q) &= \int_0^\infty\!\!\int_0^1u^{p+q-1}e^{-u} \\ &\qquad \times v^{p-1}(1 - v)^{q-1}\,dv\,du \\ &= \Gamma(p + q)\,B(p,q) \end{aligned}" />
                <p className="mt-2">を得る。ここで、非有界領域 <InlineMath math="(0,\infty)^2" /> への適用は、コンパクトな増大列で Theorem 10.4-1 を適用し、非負関数の積分の単調収束によって極限をとることで正当化される。<InlineMath math="\Gamma(p + q) > 0" /> で割れば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この関係を用いて、ベータ関数の特別な値と、三角関数の積分への応用を見ます。
            </p>

            <ContentBox type="example" title="Example 10.5-6 (ベータ関数の値とウォリス積分)">
                <p><InlineMath math="B\!\left(\dfrac{1}{2}, \dfrac{1}{2}\right) = \dfrac{\Gamma(1/2)^2}{\Gamma(1)} = \pi" /> である。また、<InlineMath math="t = \sin^2\theta" /> と置換すると <InlineMath math="dt = 2\sin\theta\cos\theta\,d\theta" /> であるから</p>
                <BlockMath math="\begin{aligned} \int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta &= \frac{1}{2}\int_0^1t^{m-1}(1 - t)^{n-1}\,dt \\ &= \frac{1}{2}B(m,n) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="n = \dfrac{1}{2}" /> とすると <InlineMath math="\displaystyle\int_0^{\pi/2}\sin^{2m-1}\theta\,d\theta = \dfrac{\sqrt{\pi}}{2}\cdot\dfrac{\Gamma(m)}{\Gamma(m + 1/2)}" /> となり、これがウォリス積分の値を与える。たとえば <InlineMath math="m = \dfrac{3}{2}" /> とすると <InlineMath math="\displaystyle\int_0^{\pi/2}\sin^2\theta\,d\theta = \dfrac{\sqrt{\pi}}{2}\cdot\dfrac{\Gamma(3/2)}{\Gamma(2)} = \dfrac{\pi}{4}" /> である。</p>
            </ContentBox>

            <p>
                最後に、ガンマ関数の位置づけを述べておきます。
            </p>

            <ContentBox type="remark" title="ガンマ関数の拡張としての意味">
                <p>ガンマ関数は階乗の実数・複素数への拡張であり、<InlineMath math="\Gamma(n) = (n-1)!" /> をみたします。複素解析や確率論でも再び現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「広義重積分と収束条件」を学びました。大切な点を次に整理します。次の第11章では「曲線と曲面」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>広義重積分は、非有界領域や無界関数に対する積分を、有界な領域での積分の極限として定義する。</li>
                    <li>重積分における広義積分は「絶対収束」を前提としており、極限の取り方（近似列の選び方）によらず一定値に収束する必要がある。</li>
                    <li>収束・発散の判定には、より簡単な関数で上下から抑え込む「比較判定法」が有効である。</li>
                    <li>広義重積分は増大列の極限として定義され、極座標変換と比較判定法で収束・発散を判定できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
