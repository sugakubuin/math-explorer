import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_2 } from '../figures/Figures';

export default function GammaFunctionBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">特殊関数とは、微分方程式や積分にくり返し現れ、固有の名前と詳しい性質が知られている関数のことです。その中で最も基本的なのが、階乗を複素数へ拡張するガンマ関数です。本節では、積分による定義と基本性質を確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">階乗は非負整数にしか定まりません。これを実数や複素数の変数へ滑らかに延長したいという要求が、ガンマ関数の出発点です。組合せ論だけでなく、確率論や数論の公式にも、この関数は繰り返し現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー積分による定義</h2>
            <p className="leading-relaxed">階乗 <InlineMath math="n!" /> は積分 <InlineMath math="\displaystyle\int_0^\infty t^ne^{-t}dt" /> で表せます。この積分は <InlineMath math="n" /> が整数でなくても意味をもつので、これを定義に採用します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (ガンマ関数)">
                <p><InlineMath math="\mathrm{Re}\,s > 0" /> に対し、次の積分で定まる関数を<b>ガンマ関数（gamma function）</b>という。この積分を<b>第二種オイラー積分</b>という。</p>
                <BlockMath math="\Gamma(s) = \int_0^\infty t^{s-1}e^{-t}\,dt" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-1 (<InlineMath math="s = 1" /> と <InlineMath math="s = 1/2" />)</span>}>
                <p><InlineMath math="\displaystyle \Gamma(1) = \displaystyle\int_0^\infty e^{-t}dt = 1" /> である。また <InlineMath math="t = x^2" /> と置換すると、ガウス積分により次を得る。</p>
                <BlockMath math="\Gamma\left(\tfrac12\right) = 2\int_0^\infty e^{-x^2}dx = \sqrt{\pi}" />
            </ContentBox>
            <p className="leading-relaxed">定義の積分が意味をもち、複素解析の対象になることを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (収束と正則性)">
                <p>定義の積分は <InlineMath math="\mathrm{Re}\,s > 0" /> で絶対収束し、<InlineMath math="\Gamma" /> はこの半平面で正則である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma = \mathrm{Re}\,s" /> とすると、被積分関数の絶対値は <InlineMath math="t^{\sigma-1}e^{-t}" /> である。<InlineMath math="0 < a \le \sigma \le b" /> では、これは <InlineMath math="g(t) = (t^{a-1} + t^{b-1})e^{-t}" /> 以下で、<InlineMath math="g" /> は可積分である。したがって積分は絶対収束する。優収束定理より <InlineMath math="\Gamma" /> は連続である。半平面内の任意の三角形の周で積分し、フビニの定理で順序を交換すると、被積分関数 <InlineMath math="t^{s-1}" /> の正則性から値は <InlineMath math="0" /> になる。モレラの定理より <InlineMath math="\Gamma" /> は正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義の積分は、下端と上端の両方で広義積分になっています。下端では <InlineMath math="\mathrm{Re}\,s > 0" /> という条件が、上端では指数関数の急速な減衰が、収束を保証します。正則性は、積分記号の下で極限をとれることから従います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">関数等式と階乗</h2>

            <ContentBox type="theorem" title="Theorem 1.1-2 (関数等式)">
                <p><InlineMath math="\mathrm{Re}\,s > 0" /> で次が成り立つ。</p>
                <BlockMath math="\Gamma(s+1) = s\,\Gamma(s)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分積分により</p>
                <BlockMath math="\int_\varepsilon^R t^se^{-t}dt = \Bigl[-t^se^{-t}\Bigr]_\varepsilon^R + s\int_\varepsilon^R t^{s-1}e^{-t}dt" />
                <p>である。<InlineMath math="\mathrm{Re}\,s > 0" /> なので、<InlineMath math="\varepsilon \to 0" />、<InlineMath math="R \to \infty" /> で境界の項は <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">整数の点では、ガンマ関数は階乗になります。ずれが <InlineMath math="1" /> あることに注意してください。</p>

            <ContentBox type="corollary" title="Corollary 1.1-1 (階乗との関係)">
                <p>非負整数 <InlineMath math="n" /> に対して次が成り立つ。</p>
                <BlockMath math="\Gamma(n+1) = n!" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma(1) = 1" /> から出発して、Theorem 1.1-2 を <InlineMath math="n" /> 回使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">半整数の値も、同じ方法で計算できます。</p>

            <ContentBox type="example" title="Example 1.1-2 (半整数の値)">
                <p><InlineMath math="\Gamma(5/2) = (3/2)(1/2)\Gamma(1/2) = 3\sqrt{\pi}/4" /> である。一般に次が成り立つ。</p>
                <BlockMath math="\Gamma\left(n + \tfrac12\right) = \frac{(2n)!}{4^n\,n!}\sqrt{\pi}" />
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>実軸上の <InlineMath math="\Gamma(x)" />（<InlineMath math="x>0" />）。半整数での値。</>}>
                <Fig1_1_2 />
            </Figure>

            <p className="leading-relaxed">つぎに、積分の尺度を変えた例を見ます。</p>

            <ContentBox type="example" title="Example 1.1-3 (尺度を変えた積分)">
                <p><InlineMath math="a > 0" /> に対し、<InlineMath math="u = at" /> と置換すると次を得る。ラプラス変換の基本公式である。</p>
                <BlockMath math="\int_0^\infty t^{s-1}e^{-at}\,dt = \frac{\Gamma(s)}{a^s}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">尺度を変えた積分は、実用上とてもよく使う形です。指数関数とべき関数の積の積分が現れたら、変数を置き換えてガンマ関数の定義の形に直せないかを考えてください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ボーア＝モレルップの定理</h2>
            <p className="leading-relaxed">関数等式を満たす関数は、<InlineMath math="\Gamma" /> に周期 <InlineMath math="1" /> の関数を掛けても作れるので、無数にあります。階乗の補間として <InlineMath math="\Gamma" /> を選び出すのは、対数の凸性という条件です。</p>

            <ContentBox type="theorem" title="Theorem 1.1-3 (ボーア＝モレルップの定理)">
                <p>関数 <InlineMath math="f : (0, \infty) \to (0, \infty)" /> が <InlineMath math="f(1) = 1" />、<InlineMath math="f(x+1) = xf(x)" /> を満たし、<InlineMath math="\log f" /> が凸ならば、次が成り立つ。</p>
                <BlockMath math="f = \Gamma" />
                <p>さらに <InlineMath math="x > 0" /> で次が成り立つ。</p>
                <BlockMath math="\Gamma(x) = \lim_{n\to\infty}\frac{n^x\,n!}{x(x+1)\cdots(x+n)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\Gamma" /> はこの3条件を満たす。対数の凸性は、ヘルダーの不等式から <InlineMath math="\Gamma(\lambda x + (1-\lambda)y) \le \Gamma(x)^\lambda\Gamma(y)^{1-\lambda}" /> が従うことによる。</p>
                <p>次に、条件を満たす <InlineMath math="f" /> をとり、<InlineMath math="0 < x \le 1" /> とする。<InlineMath math="\log f" /> の凸性より、差分商は単調なので</p>
                <BlockMath math="\log n \le \frac{\log f(n+1+x) - \log f(n+1)}{x} \le \log(n+1)" />
                <p>である。<InlineMath math="f(n+1) = n!" />、<InlineMath math="f(n+1+x) = x(x+1)\cdots(x+n)f(x)" /> を代入すると</p>
                <BlockMath math="\frac{n^x\,n!}{x\cdots(x+n)} \le f(x) \le \frac{(n+1)^x\,n!}{x\cdots(x+n)}" />
                <p>となる。両端の比は <InlineMath math="1" /> に収束するので、<InlineMath math="f(x)" /> は極限の式に等しい。右辺は <InlineMath math="f" /> によらないから <InlineMath math="f = \Gamma" /> である。<InlineMath math="x > 1" /> では関数等式で帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、等式を証明する強力な道具になります。右辺が3条件を満たすことを確かめればよいからです。</p>

            <ContentBox type="remark" title="ガウスの記号とパイ関数">
                <p>ガウスは <InlineMath math="\Pi(s) = \Gamma(s+1)" /> という記号を使いました。こちらは <InlineMath math="\Pi(n) = n!" /> となって自然に見えます。現在の標準はルジャンドルによる <InlineMath math="\Gamma" /> の記号です。<InlineMath math="\displaystyle \Gamma(s) = \int_0^\infty t^se^{-t}\,dt/t" /> と書くと、掛け算に関して不変な測度 <InlineMath math="dt/t" /> が現れ、ずれの理由が見えてきます。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の性質の中で、今後最も多く使うのは関数等式です。これを使えば、ある幅 <InlineMath math="1" /> の帯での値から、ほかのすべての値が決まります。次節では、この考えで定義域を複素平面全体に広げます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガンマ関数は <InlineMath math="\mathrm{Re}\,s > 0" /> でオイラー積分により定まり、正則である（Definition 1.1-1、Theorem 1.1-1）。</li>
                    <li>関数等式 <InlineMath math="\Gamma(s+1) = s\Gamma(s)" /> を満たし、<InlineMath math="\Gamma(n+1) = n!" /> である（Theorem 1.1-2、Corollary 1.1-1）。</li>
                    <li>対数凸性をもつ階乗の補間は <InlineMath math="\Gamma" /> だけである（Theorem 1.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
