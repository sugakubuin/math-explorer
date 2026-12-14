import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondKindAndModifiedBessel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベッセルの方程式の解をすべて表すには、<InlineMath math="J_\nu" /> と独立な第2の解が必要です。また、変数を虚数にすると、振動しない解をもつ変形ベッセル関数が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">次数が整数のとき、<InlineMath math="J_\nu" /> と <InlineMath math="J_{-\nu}" /> は一方が他方の定数倍になります。そこで、次数が整数でないときの適切な組み合わせを作り、その極限をとることで、第2の解を定義します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">第2種ベッセル関数</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (ノイマン関数とハンケル関数)">
                <p><InlineMath math="\nu" /> が整数でないとき、次の関数を<b>第2種ベッセル関数</b>（ノイマン関数、ウェーバー関数）といい、<InlineMath math="Y_\nu" /> または <InlineMath math="N_\nu" /> と書く。</p>
                <BlockMath math="Y_\nu = \frac{J_\nu\cos\nu\pi - J_{-\nu}}{\sin\nu\pi}" />
                <p>整数 <InlineMath math="n" /> では <InlineMath math="\displaystyle Y_n = \lim_{\nu\to n}Y_\nu" /> と定める。次の2つを<b>ハンケル関数</b>（第3種ベッセル関数）という。</p>
                <BlockMath math="\begin{aligned} H_\nu^{(1)} &= J_\nu + iY_\nu \\ H_\nu^{(2)} &= J_\nu - iY_\nu \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.4-1 (次数 <InlineMath math="1/2" />)</span>}>
                <p><InlineMath math="Y_{1/2} = -J_{-1/2} = -\sqrt{2/(\pi z)}\cos z" /> である。したがって <InlineMath math="H_{1/2}^{(1)} = -i\sqrt{2/(\pi z)}\,e^{iz}" /> となり、外向きに進む波の形をもつ。</p>
            </ContentBox>
            <p className="leading-relaxed">この定義により、すべての次数で基本解の組が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (基本解の組)">
                <p>整数次の極限は存在し、<InlineMath math="Y_\nu" /> はベッセルの方程式を満たす。すべての <InlineMath math="\nu" /> で次が成り立ち、<InlineMath math="J_\nu" /> と <InlineMath math="Y_\nu" /> は解の基底である。</p>
                <BlockMath math="W(J_\nu, Y_\nu) = \frac{2}{\pi z}" />
                <p>また <InlineMath math="z \to +0" /> で <InlineMath math="Y_0(z) \sim (2/\pi)\log z" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整数では分子と分母がともに <InlineMath math="0" /> になる。両者は <InlineMath math="\nu" /> の整関数なので、ロピタルの定理により極限は存在し、方程式も保たれる。ロンスキアンは、<InlineMath math="\nu" /> が整数でないとき <InlineMath math="-W(J_\nu,J_{-\nu})/\sin\nu\pi" /> で、Theorem 5.1-2 から値がわかる。整数では連続性による。<InlineMath math="Y_0 = (2/\pi)\,\partial J_\nu/\partial\nu\,|_{\nu=0}" /> を計算すると、主要項は <InlineMath math="(2/\pi)(\log(z/2) + \gamma)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">第2種の関数は原点で発散します。そのため、原点を含む領域の問題では使われず、原点を除く領域や円の外側の問題で必要になります。解を選ぶときは、原点と無限遠の両方の挙動を確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">変形ベッセル関数</h2>

            <ContentBox type="definition" title="Definition 5.4-2 (変形ベッセル関数)">
                <p>次の方程式を<b>変形ベッセル方程式</b>という。</p>
                <BlockMath math="z^2y'' + zy' - (z^2+\nu^2)\,y = 0" />
                <p>次の <InlineMath math="I_\nu" />、<InlineMath math="K_\nu" /> を、それぞれ第1種、第2種の<b>変形ベッセル関数</b>という。整数の <InlineMath math="\nu" /> では <InlineMath math="K_\nu" /> は極限で定める。</p>
                <BlockMath math="\begin{aligned} I_\nu(z) &= \sum_{m=0}^\infty \frac{(z/2)^{2m+\nu}}{m!\,\Gamma(m+\nu+1)} \\ K_\nu(z) &= \frac\pi2\cdot \frac{I_{-\nu}(z) - I_\nu(z)}{\sin\nu\pi} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.4-2 (次数 <InlineMath math="1/2" />)</span>}>
                <p><InlineMath math="I_{1/2}(z) = \sqrt{2/(\pi z)}\sinh z" />、<InlineMath math="K_{1/2}(z) = \sqrt{\pi/(2z)}\,e^{-z}" /> である。<InlineMath math="I" /> は増大し、<InlineMath math="K" /> は減衰する。</p>
            </ContentBox>
            <p className="leading-relaxed">減衰する解には、扱いやすい積分表示があります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (第2種変形ベッセル関数の積分表示)">
                <p><InlineMath math="x > 0" /> で次が成り立つ。</p>
                <BlockMath math="K_\nu(x) = \int_0^\infty e^{-x\cosh t}\cosh\nu t\,dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="F(x)" /> とする。<InlineMath math="-\nu^2F" /> の積分を2回部分積分すると、<InlineMath math="F" /> が変形ベッセル方程式を満たすことがわかる。まず <InlineMath math="0 < \nu < 1" /> とする。<InlineMath math="u = (x/2)e^t" /> と置換すると</p>
                <BlockMath math="F(x) = \frac12\left(\frac x2\right)^{-\nu} \int_0^\infty u^{\nu-1}e^{-u - x^2/(4u)}du" />
                <p>である。これから <InlineMath math="x \to 0" /> で次を得る。</p>
                <BlockMath math="\begin{aligned} F(x) &= \frac{\Gamma(\nu)}{2}\left(\frac x2\right)^{-\nu} + \frac{\Gamma(-\nu)}{2}\left(\frac x2\right)^{\nu} \\ &\quad + o(x^\nu) \end{aligned}" />
                <p><InlineMath math="F = aI_{-\nu} + bI_\nu" /> と書いて先頭の係数を比べ、相反公式を使うと <InlineMath math="a = -b = \pi/(2\sin\nu\pi)" /> となる。他の <InlineMath math="\nu" /> では、両辺が <InlineMath math="\nu" /> の整関数なので一致の定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">変形ベッセル関数は、変数を純虚数にした解です。一方は増大し、他方は減衰します。指数関数の <InlineMath math="e^{x}" /> と <InlineMath math="e^{-x}" /> の関係に似ていると考えると、覚えやすいでしょう。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">大きな引数での挙動</h2>

            <ContentBox type="theorem" title="Theorem 5.4-3 (漸近公式)">
                <p><InlineMath math="x \to +\infty" /> で次が成り立つ。ここで <InlineMath math="\chi = x - \nu\pi/2 - \pi/4" /> である。</p>
                <BlockMath math="\begin{aligned} J_\nu(x) &= \sqrt{\frac{2}{\pi x}}\,\cos\chi + o(x^{-1/2}) \\ Y_\nu(x) &= \sqrt{\frac{2}{\pi x}}\,\sin\chi + o(x^{-1/2}) \\ I_\nu(x) &\sim \frac{e^x}{\sqrt{2\pi x}} \\ K_\nu(x) &\sim \sqrt{\frac{\pi}{2x}}\,e^{-x} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_\nu" /> は Theorem 5.4-2 にラプラスの方法を使う。最大点は端点 <InlineMath math="t = 0" /> で、ガウス積分の半分になる。</p>
                <p>次に <InlineMath math="J_\nu" /> を考える。まず <InlineMath math="\nu > -1/2" /> とし、ポアソンの積分（Theorem 5.2-2）の <InlineMath math="\cos xt" /> を <InlineMath math="e^{ixt}" /> に置き換えた積分を調べる（値は同じである）。コーシーの積分定理により、区間 <InlineMath math="[-1,1]" /> を、両端から真上に伸びる2本の半直線に置き換える。右側の半直線 <InlineMath math="t = 1+is" /> の寄与は</p>
                <BlockMath math="\begin{aligned} &-i\,e^{ix}\int_0^\infty e^{-xs} (-is)^{\nu-1/2} \\ &\qquad\times(2+is)^{\nu-1/2}\,ds \end{aligned}" />
                <p>である。ワトソンの補題を適用し、左側（右側の複素共役）と加えると、<InlineMath math="J_\nu" /> の公式を得る。ワトソンの補題は同じ証明で複素数の指数にも成り立つので、この評価は <InlineMath math="\mathrm{Re}\,\nu > -1/2" /> で <InlineMath math="\nu" /> のコンパクト集合上一様である。漸化式 <InlineMath math="J_{\nu-1} = (2\nu/x)J_\nu - J_{\nu+1}" /> により、すべての <InlineMath math="\nu" /> に広がる。</p>
                <p><InlineMath math="Y_\nu" /> は、整数でない <InlineMath math="\nu" /> では定義の式に代入すればよい。整数 <InlineMath math="n" /> では、<InlineMath math="Y_\nu" /> が <InlineMath math="\nu" /> について正則なので、<InlineMath math="n" /> を中心とする小円周上の平均が <InlineMath math="Y_n" /> になることを使う。</p>
                <p>最後に <InlineMath math="I_\nu" /> は、<InlineMath math="\nu > -1/2" /> ではポアソンの積分に対応する次の表示に、端点 <InlineMath math="t = 1" /> でワトソンの補題を使う。</p>
                <BlockMath math="\begin{aligned} I_\nu(x) &= \frac{(x/2)^\nu}{\sqrt{\pi}\,\Gamma(\nu+\frac12)} \\ &\quad\times\int_{-1}^1(1-t^2)^{\nu-1/2}e^{xt}\,dt \end{aligned}" />
                <p><InlineMath math="\nu \le -1/2" /> では、<InlineMath math="\mu = -\nu" /> として <InlineMath math="I_{-\mu} = I_\mu + (2/\pi)\sin\mu\pi\,K_\mu" /> を使う。<InlineMath math="K_\mu" /> の項は指数的に小さい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3つの型の関数は、ふるまいで使い分けます。<InlineMath math="J" /> と <InlineMath math="Y" /> は定在波、<InlineMath math="H^{(1)}" /> と <InlineMath math="H^{(2)}" /> は進行波、<InlineMath math="I" /> と <InlineMath math="K" /> は指数的な増大と減衰を表します。</p>

            <ContentBox type="example" title="Example 5.4-3 (境界条件による選び方)">
                <p>円の内部の問題では、原点で有界な解だけを残すので <InlineMath math="J" /> や <InlineMath math="I" /> を使う。円の外部で遠方に減衰する解は <InlineMath math="K" />、外向きに放射される波は <InlineMath math="H^{(1)}" /> で表す（時間依存を <InlineMath math="e^{-i\omega t}" /> とする場合）。</p>
            </ContentBox>
            <p className="leading-relaxed">漸近公式には、共通の因子 <InlineMath math="1/\sqrt{x}" /> が現れます。円形に広がる波では、エネルギーが円周の長さに分散するので、振幅がこの割合で減ると理解できます。</p>
            <p className="leading-relaxed">どの関数を使うべきかは、解に要求する条件で決まります。物理的な意味を考えると判断しやすくなります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ストークス現象">
                <p>漸近公式は、複素平面の方向によって形が切り替わります。たとえば <InlineMath math="e^{x}" /> の大きい項に隠れていた <InlineMath math="e^{-x}" /> の項が、ある方向を越えると主要になります。ストークスはエアリー関数の計算でこの現象に気づきました。現在も漸近解析の中心的な話題です。</p>
            </ContentBox>
            <p className="leading-relaxed">これで、ベッセルの方程式の解を、目的に応じて選べるようになりました。次節では、実際の偏微分方程式の境界値問題に適用します。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="J_\nu" /> と <InlineMath math="Y_\nu" /> は、すべての次数でベッセル方程式の基本解をなす（Definition 5.4-1、Theorem 5.4-1）。</li>
                    <li>変形ベッセル関数は、増大解 <InlineMath math="I_\nu" /> と減衰解 <InlineMath math="K_\nu" /> である（Definition 5.4-2、Theorem 5.4-2）。</li>
                    <li>大きな引数では、三角関数や指数関数に近づく（Theorem 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
