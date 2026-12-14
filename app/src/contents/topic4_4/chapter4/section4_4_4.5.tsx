import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrthogonalExpansions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">三角関数によるフーリエ級数と同じように、関数を直交多項式の級数に展開できます。本節では、直交多項式系が十分に多くの関数を表せること（完全性）と、各点での収束を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">有限個の項で打ち切った展開は、重み付きの2乗誤差を最も小さくする多項式です。これは内積空間の正射影の性質です。問題は、項を増やしたときに誤差が本当に <InlineMath math="0" /> に近づくかどうかです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">完全性</h2>

            <ContentBox type="definition" title="Definition 4.5-1 (直交多項式展開)">
                <p><InlineMath math="\displaystyle \int_I|f|^2w\,dx < \infty" /> となる関数の空間を <InlineMath math="L^2_w" /> と書く。<InlineMath math="f \in L^2_w" /> に対し <InlineMath math="c_n = \langle f, p_n\rangle/h_n" /> とおき、<InlineMath math="\displaystyle \sum c_np_n" /> を <InlineMath math="f" /> の<b>直交多項式展開</b>（一般フーリエ級数）という。部分和を <InlineMath math="\displaystyle S_Nf = \sum_{n\le N}c_np_n" /> と書く。すべての <InlineMath math="f \in L^2_w" /> で <InlineMath math="S_Nf" /> が <InlineMath math="f" /> に <InlineMath math="L^2_w" /> 収束するとき、系は<b>完全</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (多項式の展開)">
                <p><InlineMath math="x^2" /> のルジャンドル展開は有限和で、<InlineMath math="x^2 = \tfrac13P_0 + \tfrac23P_2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">有界な区間では、多項式近似定理から完全性が従います。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (有界区間での完全性)">
                <p><InlineMath math="I" /> が有界ならば、直交多項式系は完全である。また次の<b>パーセヴァルの等式</b>が成り立つ。</p>
                <BlockMath math="\int_I|f|^2w\,dx = \sum_{n=0}^\infty|c_n|^2\,h_n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、連続関数が <InlineMath math="L^2_w" /> で稠密なことを示す。有界な関数は <InlineMath math="L^2_w" /> で稠密である。<InlineMath math="|g| \le M" /> の関数 <InlineMath math="g" /> には、測度論の連続関数の稠密性により、<InlineMath math="|g_k| \le M" /> でほとんど至るところ <InlineMath math="g" /> に収束する連続関数の列がとれる。<InlineMath math="w" /> は可積分なので、優収束定理より <InlineMath math="g_k" /> は <InlineMath math="L^2_w" /> でも <InlineMath math="g" /> に収束する。連続関数はワイエルシュトラスの定理で多項式により一様近似でき、したがって <InlineMath math="L^2_w" /> でも近似できる。<InlineMath math="S_Nf" /> は <InlineMath math="N" /> 次以下の多項式の中で <InlineMath math="f" /> に最も近いので、<InlineMath math="S_Nf \to f" /> である。パーセヴァルの等式は、完全な直交系の一般論による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">区間が無限のときは、重みの減り方が速いことを利用します。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (エルミート系とラゲール系の完全性)">
                <p>エルミート多項式系は <InlineMath math="L^2(\mathbb{R}, e^{-x^2}dx)" /> で完全である。ラゲール多項式系は <InlineMath math="L^2((0,\infty), x^{\alpha}e^{-x}dx)" /> で完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての多項式と直交する <InlineMath math="f" /> が <InlineMath math="0" /> であることを示せばよい。エルミートの場合、次の関数を考える。</p>
                <BlockMath math="\Phi(z) = \int_{-\infty}^\infty f(x)\,e^{-x^2}e^{-izx}dx" />
                <p>コーシー・シュワルツの不等式より積分は広義一様に絶対収束し、<InlineMath math="\Phi" /> は整関数である。仮定から <InlineMath math="\Phi^{(n)}(0) = 0" /> がすべての <InlineMath math="n" /> で成り立つので <InlineMath math="\Phi = 0" /> である。フーリエ変換の一意性より <InlineMath math="f = 0" /> となる。ラゲールの場合は、<InlineMath math="\displaystyle \Psi(s) = \int_0^\infty f(x)\,x^{\alpha}e^{-x}e^{-sx}dx" /> が <InlineMath math="\mathrm{Re}\,s > -1/2" /> で正則になることを使い、同様にラプラス変換の一意性に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">母関数を使うと、展開を直接書ける関数があります。</p>

            <ContentBox type="example" title="Example 4.5-2 (指数関数の展開)">
                <p>母関数で <InlineMath math="t = a/2" /> とおくと、<InlineMath math="e^{ax}" /> のエルミート展開が得られる。</p>
                <BlockMath math="e^{ax} = e^{a^2/4} \sum_{n=0}^\infty\frac{a^n}{2^n\,n!}\,H_n(x)" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">区間が無限の場合には、多項式は無限遠で大きくなるので、有界区間の近似定理がそのまま使えません。重みの急速な減衰が、この困難を補ってくれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">各点収束</h2>
            <p className="leading-relaxed"><InlineMath math="L^2" /> 収束は、各点での収束を意味しません。ルジャンドル展開の各点収束を調べるために、<InlineMath math="P_n" /> の大きさを評価します。</p>

            <ContentBox type="lemma" title="Lemma 4.5-1 (ラプラスの積分表示と評価)">
                <p><InlineMath math="-1 < x < 1" /> で次が成り立つ。</p>
                <BlockMath math="P_n(x) = \frac1\pi\int_0^\pi \bigl(x + i\sqrt{1-x^2}\cos\varphi\bigr)^n d\varphi" />
                <p>さらに <InlineMath math="n \ge 1" /> で次の評価が成り立つ。</p>
                <BlockMath math="|P_n(x)| \le \sqrt{\frac{\pi}{2n\,(1-x^2)}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺に <InlineMath math="t^n" /> を掛けて加えると、<InlineMath math="\displaystyle \int_0^\pi d\varphi/(a - ib\cos\varphi) = \pi/\sqrt{a^2+b^2}" />（<InlineMath math="a = 1-tx" />、<InlineMath math="b = t\sqrt{1-x^2}" />）より母関数 <InlineMath math="(1-2xt+t^2)^{-1/2}" /> になる。次に、被積分関数の絶対値の2乗は <InlineMath math="1 - (1-x^2)\sin^2\varphi" /> で、これは <InlineMath math="\exp(-(1-x^2)\sin^2\varphi)" /> 以下である。<InlineMath math="[0,\pi/2]" /> で <InlineMath math="\sin\varphi \ge 2\varphi/\pi" /> を使い、ガウス積分で抑えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この評価を使うと、各点収束の十分条件が得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-3 (フーリエ＝ルジャンドル級数の各点収束)">
                <p><InlineMath math="f \in L^2(-1,1)" />、<InlineMath math="-1 < x < 1" /> とする。<InlineMath math="g(y) = (f(y)-f(x))/(y-x)" /> が <InlineMath math="L^2(-1,1)" /> に属するならば、次が成り立つ。</p>
                <BlockMath math="\lim_{N\to\infty}S_Nf(x) = f(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>クリストッフェル＝ダルブーの公式をルジャンドル多項式で書くと、核は</p>
                <BlockMath math="\begin{aligned} K_N &= \sum_{n=0}^N\frac{2n+1}{2}P_n(x)P_n(y) \\ &= \frac{N+1}{2}\cdot \frac{D_N(x,y)}{x-y} \end{aligned}" />
                <p>である。ここで <InlineMath math="D_N = P_{N+1}(x)P_N(y) - P_N(x)P_{N+1}(y)" /> とした。<InlineMath math="S_Nf(x) = \int K_Nf\,dy" />、<InlineMath math="\int K_N\,dy = 1" /> なので</p>
                <BlockMath math="\begin{aligned} S_Nf(x) - f(x) &= -\frac{N+1}{2}\bigl(P_{N+1}(x)\langle g, P_N\rangle \\ &\quad - P_N(x)\langle g, P_{N+1}\rangle\bigr) \end{aligned}" />
                <p>となる。ベッセルの不等式より <InlineMath math="|\langle g, P_n\rangle| = \varepsilon_n/\sqrt{n+1/2}" />、<InlineMath math="\varepsilon_n \to 0" /> である。Lemma 4.5-1 より <InlineMath math="P_n(x) = O(n^{-1/2})" /> なので、右辺は <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">不連続点をもつ関数に適用してみます。</p>

            <ContentBox type="example" title="Example 4.5-3 (階段関数)">
                <p><InlineMath math="f" /> を <InlineMath math="(0,1)" /> で <InlineMath math="1" />、<InlineMath math="(-1,0)" /> で <InlineMath math="0" /> とする。<InlineMath math="x \ne 0" /> では定理の条件が満たされ、次の級数は <InlineMath math="f(x)" /> に収束する。</p>
                <BlockMath math="f(x) = \frac12 + \frac34P_1(x) - \frac{7}{16}P_3(x) + \cdots" />
            </ContentBox>
            <p className="leading-relaxed">各点の収束の条件は、フーリエ級数の場合とよく似ています。その点の近くで関数がある程度滑らかであれば、部分和はその値に近づきます。遠くでの関数のふるまいは、収束の可否に影響しにくいのです。</p>
            <p className="leading-relaxed">これは局所性と呼ばれる性質です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ギブス現象">
                <p>階段関数の不連続点の近くでは、部分和は跳びの幅を一定の割合だけ行き過ぎます。この振る舞いはフーリエ級数と同じで、ギブス現象と呼ばれます。滑らかな関数では逆に、係数が速く減少し、少ない項で高い精度が得られます。これは偏微分方程式の数値解法であるスペクトル法の基礎です。</p>
            </ContentBox>
            <p className="leading-relaxed">直交多項式の展開は、フーリエ級数の考え方を、重みをもつ区間へ広げたものです。次節では、球面の上で同じような展開を作ります。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界区間の直交多項式系は完全である（Definition 4.5-1、Theorem 4.5-1）。</li>
                    <li>エルミート系とラゲール系も完全である（Theorem 4.5-2）。</li>
                    <li>ルジャンドル展開は、差分商が2乗可積分な点で収束する（Lemma 4.5-1、Theorem 4.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
