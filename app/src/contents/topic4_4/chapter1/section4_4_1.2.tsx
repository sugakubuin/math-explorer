import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function AnalyticContinuationOfGamma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">オイラー積分は <InlineMath math="\mathrm{Re}\,s > 0" /> でしか収束しません。しかし関数等式を逆向きに使うと、ガンマ関数は複素平面全体に延長できます。さらに、零点の情報をもつ無限積の表示が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積分による定義には、下端の収束のための制限がありました。しかし、この制限は関数そのものの限界ではなく、表示の限界にすぎません。別の表示に移れば、より広い範囲で同じ関数を扱うことができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">解析接続</h2>

            <ContentBox type="theorem" title="Theorem 1.2-1 (解析接続)">
                <p><InlineMath math="\Gamma" /> は <InlineMath math="\mathbb{C}" /> 上の有理型関数に解析接続される。極は <InlineMath math="s = 0, -1, -2, \ldots" /> で、すべて1位であり、<InlineMath math="s = -n" /> の留数は次の値である。</p>
                <BlockMath math="\mathrm{Res}_{s=-n}\,\Gamma(s) = \frac{(-1)^n}{n!}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Re}\,s > 0" /> で関数等式をくり返すと</p>
                <BlockMath math="\Gamma(s) = \frac{\Gamma(s+n+1)}{s(s+1)\cdots(s+n)}" />
                <p>である。右辺は <InlineMath math="\mathrm{Re}\,s > -n-1" /> で有理型なので、これが解析接続を与える。一致の定理より <InlineMath math="n" /> の取り方によらない。<InlineMath math="s = -n" /> では分子が <InlineMath math="\Gamma(1) = 1" />、分母の残りの因子の積が <InlineMath math="(-1)^nn!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">接続した後も、関数等式は成り立ち続けます。</p>

            <ContentBox type="example" title="Example 1.2-1 (負の半整数)">
                <p>関数等式より <InlineMath math="\Gamma(-1/2) = \Gamma(1/2)/(-1/2) = -2\sqrt{\pi}" /> である。同様に <InlineMath math="\Gamma(-3/2) = 4\sqrt{\pi}/3" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>解析接続された <InlineMath math="\Gamma(z)" /> の実軸上のグラフ。</>}>
                <Fig1_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">負の整数とゼロでは、関数は1位の極をもちます。関数等式の分母が順に <InlineMath math="0" /> になることが原因です。極の間では値の符号が交互に入れ替わり、実軸上のグラフは特徴的な形になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">無限積の道具</h2>
            <p className="leading-relaxed">零点を指定する表示には、無限積を使います。必要な収束の事実を先に述べます。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (正則関数の無限積)">
                <p>領域 <InlineMath math="D" /> の正則関数 <InlineMath math="u_n" /> が、任意のコンパクト集合 <InlineMath math="K" /> 上で <InlineMath math="\displaystyle \sum\sup_K|u_n| < \infty" /> を満たすとする。このとき <InlineMath math="\displaystyle \prod(1 + u_n)" /> は広義一様収束して正則関数を定め、その零点は因子の零点を合わせたものである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> を固定する。大きい <InlineMath math="n" /> では <InlineMath math="\displaystyle \sup_K|u_n| \le 1/2" /> で、主値の対数について <InlineMath math="|\log(1 + u_n)| \le 2|u_n|" /> が成り立つ。よって <InlineMath math="\displaystyle \sum_{n \ge N}\log(1 + u_n)" /> は <InlineMath math="K" /> 上で絶対一様収束する。指数関数をとると、<InlineMath math="N" /> 番目以降の積は零点をもたない正則関数に一様収束する。残りは有限個の積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">もう1つ必要なのは、次の定数です。</p>
            <BlockMath math="\gamma = \lim_{n\to\infty}\left(1 + \frac12 + \cdots + \frac1n - \log n\right)" />
            <p className="leading-relaxed">数列 <InlineMath math="a_n = 1 + \cdots + 1/n - \log n" /> は、<InlineMath math="a_{n+1} - a_n = 1/(n+1) - \log(1+1/n) < 0" /> より減少し、<InlineMath math="a_n > \log(n+1) - \log n > 0" /> より下に有界なので、この極限は存在します。これは<b>オイラーの定数（オイラー＝マスケローニ定数）</b>と呼ばれます。値は <InlineMath math="0.57721\ldots" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイエルシュトラスの無限積表示</h2>

            <ContentBox type="theorem" title="Theorem 1.2-2 (ワイエルシュトラスの積表示)">
                <p><InlineMath math="1/\Gamma" /> は整関数で、次の表示をもつ。</p>
                <BlockMath math="\frac{1}{\Gamma(s)} = s\,e^{\gamma s}\prod_{n=1}^\infty\left(1 + \frac{s}{n}\right)e^{-s/n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(1 + s/n)e^{-s/n} = 1 + O(|s|^2/n^2)" /> なので、Lemma 1.2-1 より右辺 <InlineMath math="P(s)" /> は整関数である。第 <InlineMath math="n" /> 部分積は</p>
                <BlockMath math="\frac{s(s+1)\cdots(s+n)}{n!\,n^s} \cdot e^{s(\gamma + \log n - H_n)}" />
                <p>と書ける（<InlineMath math="H_n = 1 + \cdots + 1/n" />）。後の因子は <InlineMath math="1" /> に収束する。したがって <InlineMath math="s > 0" /> では、Theorem 1.1-3 の極限の式より <InlineMath math="P(s) = 1/\Gamma(s)" /> である。<InlineMath math="P\,\Gamma" /> は有理型関数で <InlineMath math="(0, \infty)" /> 上で <InlineMath math="1" /> だから、一致の定理により恒等的に <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積表示から、2つの重要な性質がただちに従います。</p>

            <ContentBox type="corollary" title="Corollary 1.2-1 (零点の不在とガウスの公式)">
                <p><InlineMath math="\Gamma" /> は零点をもたない。また <InlineMath math="s \ne 0, -1, -2, \ldots" /> で次が成り立つ。</p>
                <BlockMath math="\Gamma(s) = \lim_{n\to\infty}\frac{n^s\,n!}{s(s+1)\cdots(s+n)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1/\Gamma = P" /> は整関数なので、<InlineMath math="\Gamma" /> は零点をもたない。極限の式は、上の部分積の逆数をとったものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積の表示の大きな利点は、平面全体で一度に通用することです。積分表示のように、定義域を区切って考える必要がありません。零点と極の情報も、因子を眺めるだけで読み取れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ディガンマ関数</h2>
            <p className="leading-relaxed">積の表示は対数微分と相性がよく、次の関数が自然に現れます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (ディガンマ関数)">
                <p>ガンマ関数の対数微分を<b>ディガンマ関数（digamma function）</b>、またはプサイ関数といい、次のように書く。</p>
                <BlockMath math="\psi(s) = \frac{\Gamma'(s)}{\Gamma(s)}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-2 (漸化式と <InlineMath math="\psi(1)" />)</span>}>
                <p>関数等式の対数微分より <InlineMath math="\psi(s+1) = \psi(s) + 1/s" /> である。次の Proposition 1.2-1 で <InlineMath math="s = 1" /> とすると、和が打ち消し合って <InlineMath math="\psi(1) = -\gamma" /> となる。よって <InlineMath math="\psi(n+1) = -\gamma + H_n" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">積表示を対数微分すると、部分分数の級数が得られます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (部分分数表示)">
                <p><InlineMath math="s \ne 0, -1, -2, \ldots" /> で次が成り立つ。</p>
                <BlockMath math="\psi(s) = -\gamma - \frac1s + \sum_{n=1}^\infty\left(\frac1n - \frac{1}{s+n}\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.2-2 の対数微分をとる。積が広義一様収束するので、項別に微分できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この式をもう一度微分すると <InlineMath math="\displaystyle \psi'(s) = \sum_{n \ge 0}(s+n)^{-2}" /> となり、<InlineMath math="s > 0" /> で正です。これは <InlineMath math="\log\Gamma" /> の凸性を表しています。</p>

            <ContentBox type="remark" title="零点がないことの意味">
                <p><InlineMath math="\Gamma" /> が零点をもたないため、<InlineMath math="1/\Gamma" /> は整関数になります。理論では <InlineMath math="\Gamma" /> よりも <InlineMath math="1/\Gamma" /> のほうが扱いやすい場面が多くあります。複素解析では、整関数の因数分解の一般論の例として、この積表示を扱っています。</p>
            </ContentBox>
            <p className="leading-relaxed">ガンマ関数の表し方には、積分、関数等式による接続、無限積の3つがありました。目的によって使い分けることが大切です。次節では、もう1つの基本的な積分であるベータ関数を調べます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Gamma" /> は <InlineMath math="0, -1, -2, \ldots" /> に1位の極をもつ有理型関数に接続される（Theorem 1.2-1）。</li>
                    <li><InlineMath math="1/\Gamma" /> は整関数で、ワイエルシュトラスの積表示をもつ（Lemma 1.2-1、Theorem 1.2-2）。</li>
                    <li><InlineMath math="\Gamma" /> は零点をもたない（Corollary 1.2-1）。</li>
                    <li>対数微分 <InlineMath math="\psi" /> は部分分数の級数で表せる（Definition 1.2-1、Proposition 1.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
