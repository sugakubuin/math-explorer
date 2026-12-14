import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TowardNevanlinnaTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ピカールの定理は、値をとるかとらないかを述べる定性的な結果でした。ネヴァンリンナは、各値をどれくらいの頻度でとるかを定量的に測る理論を作りました。本節では、その基本的な量と第1主要定理を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特性関数</h2>
            <p className="leading-relaxed"><InlineMath math="\log^+x = \max(\log x, 0)" /> と書きます。円板内で値 <InlineMath math="\infty" /> をとる頻度と、円周上で <InlineMath math="\infty" /> に近い度合いを、それぞれ測ります。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (接近関数・個数関数・特性関数)">
                <p><InlineMath math="\mathbb{C}" /> 上の有理型関数 <InlineMath math="f" /> に対し</p>
                <BlockMath math="m(r,f) = \frac{1}{2\pi}\int_0^{2\pi}\log^+|f(re^{i\theta})|\,d\theta" />
                <p>を<b>接近関数</b>という。<InlineMath math="|z| \le t" /> の極の個数 <InlineMath math="n(t,f)" /> から</p>
                <BlockMath math="N(r,f) = \int_0^r\frac{n(t,f) - n(0,f)}{t}\,dt + n(0,f)\log r" />
                <p>を<b>個数関数</b>とし、<InlineMath math="T(r,f) = m(r,f) + N(r,f)" /> を<b>特性関数（characteristic function）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (指数関数)">
                <p><InlineMath math="f = e^z" /> は極がないので <InlineMath math="N = 0" /> である。<InlineMath math="\log^+|f| = \max(r\cos\theta, 0)" /> だから</p>
                <BlockMath math="T(r, e^z) = \frac{r}{2\pi}\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta = \frac{r}{\pi}" />
                <p>である。</p>
            </ContentBox>
            <p className="leading-relaxed">値 <InlineMath math="a" /> については、<InlineMath math="f" /> の代わりに <InlineMath math="1/(f-a)" /> を考えます。次の定理は、どの値についても総量が同じであることを述べます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (第1主要定理)">
                <p><InlineMath math="f" /> を定数でない有理型関数、<InlineMath math="a \in \mathbb{C}" /> とする。<InlineMath math="r \to \infty" /> で次が成り立つ。</p>
                <BlockMath math="T\left(r, \frac{1}{f - a}\right) = T(r,f) + O(1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>イェンセンの公式を有理型関数（零点 <InlineMath math="a_k" />、極 <InlineMath math="b_j" />）に適用した形</p>
                <BlockMath math="\log|c| = \frac{1}{2\pi}\int\log|h(re^{i\theta})|\,d\theta - N\left(r, \tfrac1h\right) + N(r,h)" />
                <p>を <InlineMath math="h = f - a" /> に使う（<InlineMath math="c" /> は原点でのローラン展開の最初の係数）。<InlineMath math="\log|h| = \log^+|h| - \log^+|1/h|" /> より</p>
                <BlockMath math="T(r, 1/h) = T(r,h) - \log|c|" />
                <p>を得る。<InlineMath math="\log^+|f - a|" /> と <InlineMath math="\log^+|f|" /> の差は有界で、極は同じだから <InlineMath math="T(r,h) = T(r,f) + O(1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、ある値をとる回数が少なければ、その分だけ円周上でその値に近づいています。</p>

            <ContentBox type="example" title="Example 8.4-2 (指数関数の値分布)">
                <p><InlineMath math="e^z" /> は <InlineMath math="0" /> をとらないので <InlineMath math="N(r, 1/f) = 0" /> で、<InlineMath math="m(r, 1/f) = r/\pi" /> である。<InlineMath math="a \ne 0" /> では、解が <InlineMath math="\mathrm{Log}\,a + 2\pi ik" /> で、<InlineMath math="N(r, 1/(f-a)) = r/\pi + O(\log r)" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">第1主要定理は、値によらない量として特性関数があることを示しました。次に、この量が関数の増大の速さを正しく測っていることを確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">増大度と有理関数</h2>
            <p className="leading-relaxed">特性関数は、整関数の最大値の対数と同じ程度の大きさです。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (最大値との比較)">
                <p><InlineMath math="f" /> を整関数とすると、<InlineMath math="0 < r < R" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} T(r,f) &\le \log^+M(r) \\ &\le \frac{R+r}{R-r}\,T(R,f) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整関数では <InlineMath math="T = m" /> で、第1の不等式は積分の定義から明らかである。第2は、<InlineMath math="\log^+|f|" /> が劣調和なので、半径 <InlineMath math="R" /> のポアソン積分以下であること（Theorem 5.2-2）と、ポアソン核が <InlineMath math="(R+r)/(R-r)" /> 以下であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって整関数の位数は、<InlineMath math="\log T(r,f)/\log r" /> の上極限としても計算できます。</p>

            <ContentBox type="corollary" title="Corollary 8.4-1 (超越性の判定)">
                <p>整関数 <InlineMath math="f" /> が多項式でないことと、次の条件は同値である。</p>
                <BlockMath math="\lim_{r\to\infty}\frac{T(r,f)}{\log r} = \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式なら <InlineMath math="T(r,f) \le \log^+M(r) = O(\log r)" /> である。逆に条件が成り立たなければ、<InlineMath math="T(R_n, f) \le C\log R_n" /> となる列 <InlineMath math="R_n \to \infty" /> がある。Proposition 8.4-1 で <InlineMath math="r = R_n/2" /> とすると <InlineMath math="\log^+M(R_n/2) \le 3C\log R_n" /> となり、コーシーの評価より高次の係数がすべて <InlineMath math="0" /> で、<InlineMath math="f" /> は多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第2主要定理への展望</h2>
            <p className="leading-relaxed">理論の中心である第2主要定理には、対数微分 <InlineMath math="f'/f" /> の接近関数が小さいという事実が必要です。先にこれを補題として述べます。</p>

            <ContentBox type="lemma" title="Lemma 8.4-1 (対数微分の補題)">
                <p>定数でない有理型関数 <InlineMath math="f" /> に対し、長さの総和が有限な区間の和を除いて、<InlineMath math="r \to \infty" /> で次が成り立つ。</p>
                <BlockMath math="m\left(r, \frac{f'}{f}\right) = o(T(r,f))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有理関数の場合は、<InlineMath math="z \to \infty" /> で <InlineMath math="f'/f \to 0" /> だから、大きな <InlineMath math="r" /> で左辺は <InlineMath math="0" /> である。超越的な場合は概略を述べる。ポアソン＝イェンセンの公式を微分すると、<InlineMath math="f'/f" /> は円周上の <InlineMath math="\log|f|" /> の積分と、零点・極にわたる和で表される。これを評価すると、<InlineMath math="r < R" /> に対して</p>
                <BlockMath math="\begin{aligned} m\left(r, \frac{f'}{f}\right) &\le C\Bigl(\log^+T(R,f) \\ &\quad + \log R + \log^+\frac{1}{R - r} + 1\Bigr) \end{aligned}" />
                <p>を得る。次に、単調増加関数 <InlineMath math="T" /> についてのボレルの補題により、<InlineMath math="R = r + 1/T(r,f)" /> とすれば、長さ有限の例外集合の外で <InlineMath math="T(R,f) \le 2T(r,f)" /> となる。超越的な場合は <InlineMath math="\log r = o(T(r,f))" /> なので、右辺は <InlineMath math="o(T(r,f))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">理論の中心は、第2主要定理です。値 <InlineMath math="a \in \hat{\mathbb{C}}" /> に対し、<InlineMath math="a \ne \infty" /> なら <InlineMath math="m(r,a) = m(r, 1/(f-a))" />、<InlineMath math="N(r,a) = N(r, 1/(f-a))" /> と略記し、<InlineMath math="a = \infty" /> なら <InlineMath math="m(r,f)" />、<InlineMath math="N(r,f)" /> とします。解を重複なしで数えた個数関数を <InlineMath math="\overline{N}(r,a)" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (第2主要定理)">
                <p><InlineMath math="f" /> を定数でない有理型関数、<InlineMath math="a_1, \ldots, a_q \in \hat{\mathbb{C}}" /> を相異なる値とする。長さの総和が有限な区間の和を除くすべての <InlineMath math="r" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} (q-2)\,T(r,f) &\le \sum_{j=1}^q\overline{N}(r,a_j) \\ &\quad + o(T(r,f)) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。有限の値 <InlineMath math="a_j" /> に対し <InlineMath math="\displaystyle F = \sum_j 1/(f - a_j)" /> とおく。値 <InlineMath math="a_j" /> は互いに離れているので、<InlineMath math="\displaystyle \sum_j m(r,a_j)" /> は <InlineMath math="m(r,F) + O(1)" /> 以下である。<InlineMath math="m(r,F)" /> を <InlineMath math="m(r,1/f') + m(r,f'F)" /> で抑える。<InlineMath math="f'F" /> は対数微分の和 <InlineMath math="\displaystyle \sum_j f'/(f - a_j)" /> だから、第2項には Lemma 8.4-1 を使う。第1項には <InlineMath math="f'" /> に対する第1主要定理を適用する。得られた不等式を整理すると、重複した解の寄与が <InlineMath math="f'" /> の零点の個数と打ち消し合い、上の形になる。<InlineMath math="\infty" /> が値に含まれる場合も同じ式にまとめられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の意味は、不足指数を使うと明快になります。値 <InlineMath math="a" /> の<b>不足指数（defect）</b>を</p>
            <BlockMath math="\delta(a) = \liminf_{r \to \infty}\frac{m(r,a)}{T(r,f)}" />
            <p className="leading-relaxed">と定めます。<InlineMath math="f" /> が定数でなければ <InlineMath math="0 \le \delta(a) \le 1" /> です。</p>

            <ContentBox type="corollary" title="Corollary 8.4-2 (不足指数の関係式)">
                <p>定数でない有理型関数について、次が成り立つ。</p>
                <BlockMath math="\sum_{a \in \hat{\mathbb{C}}}\delta(a) \le 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相異なる <InlineMath math="a_1, \ldots, a_q" /> をとる。第1主要定理と <InlineMath math="\overline{N} \le N" /> より <InlineMath math="m(r,a_j) \le T(r,f) - \overline{N}(r,a_j) + O(1)" /> である。足し合わせて Theorem 8.4-2 を使うと、例外集合の外で</p>
                <BlockMath math="\sum_{j=1}^q m(r,a_j) \le (2 + o(1))\,T(r,f)" />
                <p>となる。<InlineMath math="T(r,f)" /> で割って下極限をとると <InlineMath math="\displaystyle \sum_j\delta(a_j) \le 2" /> を得る。<InlineMath math="q" /> は任意なので結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">指数関数では、上限の <InlineMath math="2" /> が実現されます。</p>

            <ContentBox type="example" title="Example 8.4-3 (不足指数)">
                <p><InlineMath math="e^z" /> では Example 8.4-2 より <InlineMath math="\delta(0) = 1" /> である。極がないので <InlineMath math="\delta(\infty) = 1" /> である。和は <InlineMath math="2" /> で上限に達し、他の値の不足指数は <InlineMath math="0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="数論との類似">
                <p>ヴォイタは、ネヴァンリンナ理論とディオファントス近似の間に驚くべき対応があることを指摘しました。値の接近関数は有理数による近似の良さに、特性関数は高さに対応します。第2主要定理に対応する数論の主張がロスの定理で、この類似は現在も研究を導いています。</p>
            </ContentBox>
            <p className="leading-relaxed">値分布を定量化する理論は、ピカールの定理を大きく精密化します。どの値も、ほぼ同じ頻度でとられるというのがその趣旨です。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特性関数は、値をとる回数と近づく度合いの和である（Definition 8.4-1）。</li>
                    <li>どの値についても総量は同じ程度である（Theorem 8.4-1）。</li>
                    <li>特性関数の増大は多項式と超越整関数を区別する（Corollary 8.4-1）。</li>
                    <li>第2主要定理により、不足指数の和は <InlineMath math="2" /> 以下となる（Theorem 8.4-2、Corollary 8.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
