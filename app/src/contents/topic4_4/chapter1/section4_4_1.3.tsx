import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function BetaFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ガンマ関数と並んで、オイラーはもう1つの積分を調べました。有界な区間上の積分で定まるベータ関数です。多くの定積分がベータ関数に帰着し、さらにガンマ関数で書けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">被積分関数は、区間の両端でべき関数のようにふるまいます。2つの指数の実部が正であるという条件は、両端の積分が収束するための条件です。変数を <InlineMath math="1 - t" /> に置き換えれば、2つの指数の役割が入れ替わることもわかります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーのベータ積分</h2>

            <ContentBox type="definition" title="Definition 1.3-1 (ベータ関数)">
                <p><InlineMath math="\mathrm{Re}\,p > 0" />、<InlineMath math="\mathrm{Re}\,q > 0" /> に対し、次の積分で定まる関数を<b>ベータ関数（beta function）</b>という。この積分を<b>第一種オイラー積分</b>という。</p>
                <BlockMath math="B(p, q) = \int_0^1t^{p-1}(1-t)^{q-1}\,dt" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (簡単な値)">
                <p><InlineMath math="B(p, 1) = 1/p" /> である。また <InlineMath math="\displaystyle B(2, 3) = \displaystyle\int_0^1t(1-t)^2dt = 1/12" /> となる。<InlineMath math="t" /> を <InlineMath math="1-t" /> に置き換えると、対称性 <InlineMath math="B(p,q) = B(q,p)" /> がわかる。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<><InlineMath math="B(2,3)" /> の被積分関数。</>}>
                <Fig1_3_1 />
            </Figure>
            <p className="leading-relaxed">置換を行うと、ベータ関数はさまざまな姿をとります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (別の積分表示)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} B(p,q) &= 2\int_0^{\pi/2}\sin^{2p-1}\theta\,\cos^{2q-1}\theta\,d\theta \\ &= \int_0^\infty\frac{u^{p-1}}{(1+u)^{p+q}}\,du \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1の式は <InlineMath math="t = \sin^2\theta" />、<InlineMath math="dt = 2\sin\theta\cos\theta\,d\theta" /> と置換する。第2の式は <InlineMath math="t = u/(1+u)" /> と置換すると、<InlineMath math="1 - t = 1/(1+u)" />、<InlineMath math="dt = du/(1+u)^2" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">別の表示を知っていると、与えられた積分がベータ関数に帰着するかを見抜きやすくなります。三角関数のべきの積、有理式の半直線上の積分などは、見かけが違っても同じ関数です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ガンマ関数との関係</h2>
            <p className="leading-relaxed">ベータ関数は、ガンマ関数で完全に表せます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (ベータ関数とガンマ関数)">
                <p><InlineMath math="\mathrm{Re}\,p > 0" />、<InlineMath math="\mathrm{Re}\,q > 0" /> で次が成り立つ。</p>
                <BlockMath math="B(p, q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p+q)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>フビニの定理より</p>
                <BlockMath math="\Gamma(p)\Gamma(q) = \int_0^\infty\!\!\int_0^\infty x^{p-1}y^{q-1}e^{-x-y}\,dx\,dy" />
                <p>である。<InlineMath math="x = rt" />、<InlineMath math="y = r(1-t)" />（<InlineMath math="r > 0" />、<InlineMath math="0 < t < 1" />）と置換する。ヤコビアンの絶対値は <InlineMath math="r" /> である。被積分関数は <InlineMath math="r" /> の部分と <InlineMath math="t" /> の部分に分離し、積分は</p>
                <BlockMath math="\int_0^\infty r^{p+q-1}e^{-r}dr \int_0^1t^{p-1}(1-t)^{q-1}dt" />
                <p>となる。これは <InlineMath math="\Gamma(p+q)B(p,q)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この公式により、右辺を使ってベータ関数の解析接続も得られます。</p>

            <ContentBox type="example" title="Example 1.3-2 (整数の場合)">
                <p>正の整数 <InlineMath math="m, n" /> では次が成り立つ。二項係数の逆数に近い形である。</p>
                <BlockMath math="B(m, n) = \frac{(m-1)!\,(n-1)!}{(m+n-1)!}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この関係式の証明では、2つのガンマ関数の積を平面の上の積分とみて、変数を取り替えます。1変数の積の問題を2変数の積分に直すという方法は、ガウス積分の計算でも使われた考え方です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">三角関数の積分と体積</h2>

            <ContentBox type="corollary" title="Corollary 1.3-1 (ウォリス型の積分)">
                <p><InlineMath math="\mathrm{Re}\,a > -1" /> に対して次が成り立つ。</p>
                <BlockMath math="\int_0^{\pi/2}\sin^a\theta\,d\theta = \frac{\sqrt{\pi}}{2}\, \frac{\Gamma\left(\frac{a+1}{2}\right)}{\Gamma\left(\frac a2 + 1\right)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.3-1 で <InlineMath math="p = (a+1)/2" />、<InlineMath math="q = 1/2" /> とすると、左辺は <InlineMath math="B(p, 1/2)/2" /> である。Theorem 1.3-1 と <InlineMath math="\Gamma(1/2) = \sqrt{\pi}" /> を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">整数でない指数でも、同じ公式が使えます。応用として、高次元の球の体積を求めます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (単位球の体積)">
                <p><InlineMath math="n" /> 次元の単位球の体積 <InlineMath math="V_n" /> は次で与えられる。</p>
                <BlockMath math="V_n = \frac{\pi^{n/2}}{\Gamma\left(\frac n2 + 1\right)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ガウス積分より <InlineMath math="\displaystyle \int_{\mathbb{R}^n}e^{-|x|^2}dx = \pi^{n/2}" /> である。一方、半径 <InlineMath math="r" /> の球の体積は <InlineMath math="V_nr^n" /> なので、極座標で</p>
                <BlockMath math="\int_{\mathbb{R}^n}e^{-|x|^2}dx = nV_n\int_0^\infty r^{n-1}e^{-r^2}dr" />
                <p>となる。<InlineMath math="u = r^2" /> と置換すると右辺は <InlineMath math="(n/2)\Gamma(n/2)V_n = \Gamma(n/2+1)V_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">低い次元で値を確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (体積の値)">
                <p><InlineMath math="V_2 = \pi" />、<InlineMath math="V_3 = \pi^{3/2}/\Gamma(5/2) = 4\pi/3" />、<InlineMath math="V_4 = \pi^2/2" /> である。<InlineMath math="n \to \infty" /> では <InlineMath math="\Gamma(n/2+1)" /> の増加が速いので、<InlineMath math="V_n \to 0" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (レムニスケート積分)">
                <p><InlineMath math="u = x^4" /> と置換すると、次の値が得られる。</p>
                <BlockMath math="\int_0^1\frac{dx}{\sqrt{1 - x^4}} = \frac14B\left(\tfrac14, \tfrac12\right) \approx 1.3110" />
            </ContentBox>
            <p className="leading-relaxed">このように、ベータ関数を経由すると、個別には難しい定積分が、ガンマ関数の値として統一的に表されます。値が初等的に書けない場合でも、ガンマ関数の性質を使って比較や変形ができます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="確率論のベータ分布">
                <p>被積分関数を <InlineMath math="B(p,q)" /> で割ったものは、区間 <InlineMath math="[0,1]" /> 上の確率密度になります。これがベータ分布で、確率や割合の不確かさを表すのに使われます。ベイズ統計では、二項分布の観測に対して分布の形が保たれるという便利な性質をもちます。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の流れは、積分を定義し、置換で形を変え、ガンマ関数に帰着させるというものでした。次節では、ガンマ関数の値どうしを結ぶ、より深い公式を調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベータ関数は区間上のオイラー積分で、複数の積分表示をもつ（Definition 1.3-1、Proposition 1.3-1）。</li>
                    <li><InlineMath math="B(p,q) = \Gamma(p)\Gamma(q)/\Gamma(p+q)" /> が成り立つ（Theorem 1.3-1）。</li>
                    <li>三角関数のべきの積分や単位球の体積がガンマ関数で書ける（Corollary 1.3-1、Proposition 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
