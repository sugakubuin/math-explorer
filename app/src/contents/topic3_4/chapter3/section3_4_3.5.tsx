import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_5_1 } from '../figures/Figures';

export default function RepresentativeFourierTransforms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、応用で頻繁に現れる関数のフーリエ変換を計算し、これまでの定理を使って性質を調べます。ガウス関数は変換しても再びガウス関数になるという特別な性質を持ち、熱方程式の解の基礎になります。矩形波と三角波は信号処理の基本的な窓関数であり、指数関数とポアソン核は互いに変換の関係にあります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス関数</h2>

            <p className="leading-relaxed">
                ガウス関数の変換は、変換が満たす微分方程式を解くことで求まります。微分と乗算の規則（Proposition 3.1-2）がそのまま使える典型例です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (ガウス関数のフーリエ変換)">
                <p><InlineMath math="a > 0" /> に対して次が成り立つ。</p>
                <BlockMath math="\mathcal{F}\big[e^{-ax^2}\big](\xi) = \sqrt{\frac{\pi}{a}}\,e^{-\xi^2/(4a)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = e^{-ax^2}" /> とする。<InlineMath math="f" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="f" />、<InlineMath math="xf" />、<InlineMath math="f' = -2axf" /> はすべて可積分である。Proposition 3.1-2 より <InlineMath math="\widehat{f'} = i\xi\hat{f}" />、また (2) から <InlineMath math="\mathcal{F}[xf] = i(\hat{f})'" /> である。<InlineMath math="f' = -2axf" /> の両辺を変換すると</p>
                <BlockMath math="i\xi\hat{f}(\xi) = -2a\cdot i(\hat{f})'(\xi)" />
                <p>となり、<InlineMath math="(\hat{f})' = -\frac{\xi}{2a}\hat{f}" /> を得る。これは1階線形微分方程式なので、<InlineMath math="\frac{d}{d\xi}\big(e^{\xi^2/(4a)}\hat{f}(\xi)\big) = 0" /> より <InlineMath math="\hat{f}(\xi) = \hat{f}(0)e^{-\xi^2/(4a)}" /> である。初期値はガウス積分 <InlineMath math="\hat{f}(0) = \int e^{-ax^2}dx = \sqrt{\pi/a}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                パラメータを特別な値にすると、変換で形が全く変わらない関数が得られます。
            </p>

            <ContentBox type="example" title="Example 3.5-1 (変換で形が変わらない関数)">
                <p><InlineMath math="a = 1/2" /> とすると <InlineMath math="\mathcal{F}[e^{-x^2/2}](\xi) = \sqrt{2\pi}\,e^{-\xi^2/2}" /> である。<InlineMath math="e^{-x^2/2}" /> は定数倍 <InlineMath math="\sqrt{2\pi}" /> を除いて変換で不変であり、ユニタリ化した変換 <InlineMath math="(2\pi)^{-1/2}\mathcal{F}" /> の固有値 1 の固有関数である。一般の <InlineMath math="a" /> では、<InlineMath math="a" /> が大きいほど関数の幅（標準偏差 <InlineMath math="1/\sqrt{2a}" />）は狭く、変換の幅（標準偏差 <InlineMath math="\sqrt{2a}" />）は広くなり、その積は <InlineMath math="1" /> で一定である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-2 (熱核とその半群性)">
                <p><InlineMath math="t > 0" /> に対して <InlineMath math="G_t(x) = (4\pi t)^{-1/2}e^{-x^2/(4t)}" /> を<b>熱核（heat kernel）</b>という。<InlineMath math="a = 1/(4t)" /> とすると <InlineMath math="\sqrt{\pi/a} = \sqrt{4\pi t}" /> なので、Proposition 3.5-1 より</p>
                <BlockMath math="\widehat{G_t}(\xi) = e^{-t\xi^2}" />
                <p>である。特に <InlineMath math="\int G_t = \widehat{G_t}(0) = 1" /> である。<InlineMath math="s, t > 0" /> について、畳み込み定理から <InlineMath math="\widehat{G_t * G_s} = e^{-t\xi^2}e^{-s\xi^2} = \widehat{G_{t+s}}" /> であり、一意性（Corollary 3.2-1）からほとんど至るところ <InlineMath math="G_t * G_s = G_{t+s}" /> である。両辺は連続なので、すべての点で等しい。確率論では、分散 <InlineMath math="2t" /> と <InlineMath math="2s" /> の独立な正規分布に従う変数の和が、分散 <InlineMath math="2(t+s)" /> の正規分布に従うことに対応する。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>熱核 <InlineMath math="G_t(x)=(4\pi t)^{-1/2}e^{-x^2/(4t)}" /> とそのフーリエ変換 <InlineMath math="e^{-t\xi^2}" />。<InlineMath math="t=0.1,0.5,2" /> の場合を示す。</>}>
                <Fig3_5_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">矩形波・三角波と sinc 関数</h2>

            <p className="leading-relaxed">
                矩形波と三角波の変換には、<InlineMath math="\sin\xi/\xi" /> 型の関数（sinc 関数）が現れます。その形を詳しく見ます。
            </p>

            <ContentBox type="example" title="Example 3.5-3 (矩形波の変換の形)">
                <p><InlineMath math="f = \mathbf{1}_{[-a,a]}" /> の変換 <InlineMath math="\hat{f}(\xi) = 2\sin(a\xi)/\xi" />（Example 3.1-2）は、<InlineMath math="\xi = 0" /> で最大値 <InlineMath math="2a" /> を取り、<InlineMath math="\xi = k\pi/a" />（<InlineMath math="k = \pm 1, \pm 2, \ldots" />）で 0 になる。原点を含む山（主ローブ）の幅は <InlineMath math="2\pi/a" /> であり、その外側には高さが <InlineMath math="2/|\xi|" /> 程度で減衰する山（サイドローブ）が続く。<InlineMath math="a" /> を2倍にして関数の幅を広げると、主ローブの幅は半分になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-4 (三角波の変換)">
                <p><InlineMath math="a > 0" /> とし、<InlineMath math="\Lambda_a(x) = \max(1 - |x|/a, 0)" /> とする。<InlineMath math="b = \mathbf{1}_{[-a/2,a/2]}" /> とおくと、Example 3.3-1 と同様に <InlineMath math="(b * b)(x) = \max(a - |x|, 0)" /> なので <InlineMath math="\Lambda_a = \frac{1}{a}b * b" /> である。畳み込み定理から</p>
                <BlockMath math="\widehat{\Lambda_a}(\xi) = \frac{1}{a}\left(\frac{2\sin(a\xi/2)}{\xi}\right)^2 = \frac{4\sin^2(a\xi/2)}{a\xi^2}" />
                <p>である。これは常に非負であり、サイドローブは <InlineMath math="1/\xi^2" /> の速さで減衰して、矩形波の場合（<InlineMath math="1/|\xi|" />）より小さい。<InlineMath math="a = 1" /> では Example 3.3-3 の結果に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                逆向きの変換、すなわち sinc 関数自身の変換は、可積分性の問題があるので注意が必要です。
            </p>

            <ContentBox type="remark" title="sinc 関数の扱い">
                <p><InlineMath math="\sin(ax)/x" /> は可積分でないので（Example 3.2-5）、その変換を積分で定義することはできません。しかし2乗可積分なので、プランシュレルの定理（Theorem 3.4-2）の意味での変換は定まり、Example 3.4-2 とスケール変換により <InlineMath math="\mathcal{F}[\sin(ax)/x] = \pi\mathbf{1}_{[-a,a]}" /> となります。周波数が <InlineMath math="[-a, a]" /> に限られた信号（帯域制限信号）は、このように sinc 関数で表され、§5.4 のサンプリング定理の基礎になります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数関数とポアソン核</h2>

            <p className="leading-relaxed">
                両側指数関数 <InlineMath math="e^{-a|x|}" /> とポアソン核は、互いにフーリエ変換の関係にあります。
            </p>

            <ContentBox type="example" title="Example 3.5-5 (指数関数とポアソン核の変換)">
                <p>(1) <InlineMath math="a > 0" /> とする。Example 3.1-1 とスケール変換（Proposition 3.1-1 (3)）から</p>
                <BlockMath math="\mathcal{F}\big[e^{-a|x|}\big](\xi) = \frac{1}{a}\cdot\frac{2}{1 + (\xi/a)^2} = \frac{2a}{a^2 + \xi^2}" />
                <p>である。</p>
                <p>(2) <InlineMath math="y > 0" /> とし、ポアソン核 <InlineMath math="P_y(x) = \frac{y}{\pi(x^2 + y^2)}" /> を考える。(1) で <InlineMath math="a = y" /> とすると <InlineMath math="e^{-y|x|}" /> とその変換 <InlineMath math="2\pi P_y" /> はともに連続かつ可積分なので、反転公式（Theorem 3.2-1）がすべての点で成り立ち、</p>
                <BlockMath math="e^{-y|x|} = \frac{1}{2\pi}\int 2\pi P_y(\xi)e^{ix\xi}\,d\xi = \widehat{P_y}(-x)" />
                <p>となる。<InlineMath math="P_y" /> は偶関数なので <InlineMath math="\widehat{P_y}(\xi) = e^{-y|\xi|}" /> である（Example 3.2-4 と同じ結論）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-6 (ポアソン核の半群性)">
                <p><InlineMath math="y, y' > 0" /> とする。畳み込み定理と Example 3.5-5 (2) から</p>
                <BlockMath math="\widehat{P_y * P_{y'}}(\xi) = e^{-y|\xi|}e^{-y'|\xi|} = \widehat{P_{y+y'}}(\xi)" />
                <p>であり、一意性（Corollary 3.2-1）と連続性から <InlineMath math="P_y * P_{y'} = P_{y+y'}" /> である。確率論では、<InlineMath math="P_y" /> を密度に持つ分布をコーシー分布といい、この等式は独立なコーシー分布の和が再びコーシー分布になることを意味する。熱核の半群性（Example 3.5-2）では「分散が足される」のに対し、ここでは「尺度 <InlineMath math="y" /> が足される」。ポアソン核は §8.3 で上半平面の調和関数を作るのに使われる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で計算した変換を、関数の滑らかさと減衰の観点から並べてみます。
            </p>

            <ContentBox type="remark" title="変換表の見方">
                <p>(1) 矩形波（跳びあり）の変換 <InlineMath math="2\sin(a\xi)/\xi" /> は <InlineMath math="1/|\xi|" /> で減衰します。</p>
                <p>(2) 三角波と <InlineMath math="e^{-a|x|}" />（連続だが角あり）の変換は <InlineMath math="1/\xi^2" /> で減衰します。</p>
                <p>(3) ガウス関数（滑らかで急減少）の変換は再びガウス関数で、どちらの側でも任意の多項式より速く減衰します。</p>
                <p>一方、<InlineMath math="e^{-a|x|}" /> は指数的に減衰するので、その変換 <InlineMath math="2a/(a^2 + \xi^2)" /> は実軸の近くの帯領域で正則（実解析的）になります。関数の滑らかさが変換の減衰に、関数の減衰が変換の滑らかさに対応するという双対性が、すべての例で見られます。この双対性が最も良い形で両立する関数の空間が、次章のシュワルツ空間です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「代表的な関数のフーリエ変換」について見てきました。最後に、要点をまとめておきます。次の第4章では「フーリエ変換の発展」を学びます。
            </p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガウス関数の変換はガウス関数であり、<InlineMath math="\mathcal{F}[e^{-ax^2}] = \sqrt{\pi/a}\,e^{-\xi^2/(4a)}" /> である。熱核 <InlineMath math="G_t" /> の変換は <InlineMath math="e^{-t\xi^2}" /> で、<InlineMath math="G_t * G_s = G_{t+s}" /> が成り立つ。</li>
                    <li>矩形波の変換は sinc 型で <InlineMath math="1/|\xi|" /> で減衰し、三角波の変換は非負で <InlineMath math="1/\xi^2" /> で減衰する。</li>
                    <li><InlineMath math="e^{-a|x|}" /> の変換は <InlineMath math="2a/(a^2 + \xi^2)" /> であり、ポアソン核 <InlineMath math="P_y" /> の変換は <InlineMath math="e^{-y|\xi|}" /> で、<InlineMath math="P_y * P_{y'} = P_{y+y'}" /> が成り立つ。</li>
                    <li>関数の滑らかさと変換の減衰、関数の減衰と変換の滑らかさが互いに対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
