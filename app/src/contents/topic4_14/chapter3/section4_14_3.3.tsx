import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4147 } from '../figures/Figures';

export default function Content4_14_3_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、直交群全体を覆うピン群を作りました。しかし、幾何で最もよく現れるのは、向きを保つ変換、つまり回転の群です。回転は偶数個の鏡映の積でした。対応するクリフォード代数の側では、偶数個のベクトルの積、すなわち偶元をとることになります。</p>

            <p className="leading-relaxed">このようにして得られる群がスピン群です。スピン群の元は、回転群の元を「二通りに」表します。<InlineMath math="x" /> と <InlineMath math="-x" /> は同じ回転を与えるからです。この二重性は、単なる符号の任意性ではなく、群の形そのものに関わる本質的な現象です。</p>

            <p className="leading-relaxed">この節の目標は二つです。一つは、スピン群から特殊直交群への全射があり、その核がちょうど2つの元からなることです。もう一つは、この2対1の対応が、群をばらばらの2枚に分けられるようなものではないと確かめることです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スピン群の定義</h2>

            <p className="leading-relaxed">以下、<InlineMath math="(V, q)" /> は非退化な実二次空間とします。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (スピン群)">
                <BlockMath math="\mathrm{Spin}(V, q) = \mathrm{Pin}(V, q) \cap \mathrm{Cl}^{0}(V, q)" />
                <p>を<b>スピン群</b>（spin group）という。<InlineMath math="\mathbb{R}^n" /> に標準の正定値の二次形式を入れた場合は、<InlineMath math="\mathrm{Spin}(n)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (単位ベクトル2つの積)">
                <p><InlineMath math="\mathrm{Spin}(n)" /> の元は、単位ベクトル <InlineMath math="v_i" /> の偶数個の積である。たとえば直交する単位ベクトル <InlineMath math="e_1, e_2" /> の積 <InlineMath math="e_1 e_2" /> は <InlineMath math="\mathrm{Spin}(n)" /> の元で、<InlineMath math="N(e_1 e_2) = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">スピン群の元を1つ与えると、ねじれた随伴作用は通常の共役 <InlineMath math="v \mapsto x v x^{-1}" /> になります。偶元は次数対合で変わらないからです。したがってスピン群の作用は、ベクトルを両側から挟むという、計算しやすい形をしています。</p>

            <p className="leading-relaxed">次の定理が、この章の中心的な結果の一つです。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (特殊直交群の二重被覆)">
                <p><InlineMath math="n \geq 1" /> とする。<InlineMath math="\rho" /> は全射 <InlineMath math="\mathrm{Spin}(V, q) \to SO(V, q)" /> を与え、その核は <InlineMath math="\{ \pm 1 \}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in \mathrm{Spin}" /> は偶数個のベクトルの積の定数倍だから、<InlineMath math="\rho_x" /> は偶数個の鏡映の積で、行列式は <InlineMath math="1" /> である。逆に <InlineMath math="g \in SO(V, q)" /> は偶数個の鏡映の積であり、ベクトルを <InlineMath math="q(v_i) = \pm 1" /> にとれば、その積は <InlineMath math="\mathrm{Spin}" /> の元で <InlineMath math="g" /> に移る。核は <InlineMath math="\mathrm{Pin}" /> の核のうち偶元だから、<InlineMath math="\{ \pm 1 \}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般に、群の全射準同型で核の位数が <InlineMath math="2" /> のものを、<b>二重被覆</b>（double cover）といいます。定理は、<InlineMath math="\mathrm{Spin}(V, q)" /> が <InlineMath math="SO(V, q)" /> の二重被覆であることを述べています。すなわち、次の同型があります。</p>

            <BlockMath math="\mathrm{Spin}(V, q) / \{ \pm 1 \} \cong SO(V, q)" />

            <p className="leading-relaxed">この同型は、回転を調べるときにスピン群の元を使ってよいことを意味します。符号の違いを除けば、2つの群の情報は同じです。そのうえでスピン群のほうは、クリフォード代数の中の元として、和や積を直接計算できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆が自明でないこと</h2>

            <p className="leading-relaxed">二重被覆というだけなら、<InlineMath math="SO(n) \times \{ \pm 1 \}" /> のような自明なものもあります。スピン群がそうではないことは、<InlineMath math="1" /> と <InlineMath math="-1" /> が群の中の道で結べることから分かります。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (1と-1を結ぶ道)">
                <p><InlineMath math="n \geq 2" /> とし、<InlineMath math="e_1, e_2" /> を <InlineMath math="\mathrm{Spin}(n)" /> を定める正規直交基底の2つとする。</p>
                <BlockMath math="\gamma(t) = \cos t - \sin t \, e_1 e_2" />
                <p className="mt-2">は <InlineMath math="\mathrm{Spin}(n)" /> の元で、<InlineMath math="\gamma(0) = 1" />、<InlineMath math="\gamma(\pi) = -1" /> であり、<InlineMath math="\rho_{\gamma(t)}" /> は <InlineMath math="e_1 e_2" /> 平面の角 <InlineMath math="2t" /> の回転である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma(t) = (\cos t \, e_1 + \sin t \, e_2) \, e_1" /> は2つの単位ベクトルの積なので <InlineMath math="\mathrm{Spin}(n)" /> に属する。<InlineMath math="e_1 e_2" /> は <InlineMath math="e_1" /> と反可換だから</p>
                <BlockMath math="\gamma(t) e_1 \gamma(t)^{-1} = \gamma(t)^2 e_1" />
                <p className="mt-2">である。<InlineMath math="\gamma(t)^2 = \cos 2t - \sin 2t \, e_1 e_2" /> より、右辺は <InlineMath math="\cos 2t \, e_1 + \sin 2t \, e_2" /> となる。<InlineMath math="e_2" /> についても同様であり、<InlineMath math="e_1, e_2" /> に直交するベクトルは固定される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">道の端点 <InlineMath math="\gamma(0) = 1" /> と <InlineMath math="\gamma(\pi) = -1" /> は、どちらも恒等回転に移ります。すなわち、回転角が <InlineMath math="0" /> から <InlineMath math="2\pi" /> まで一周すると、スピン群の中では <InlineMath math="1" /> から <InlineMath math="-1" /> へ移ってしまい、もとに戻るには二周が必要です。</p>

            <Figure label="Figure 3.3-1" caption={<><InlineMath math="\gamma(t)" /> の円（左）と、対応する回転角 <InlineMath math="2t" />（右）。<InlineMath math="\gamma" /> が半周する間に、回転はちょうど一周する</>}>
                <Fig4147 />
            </Figure>

            <ContentBox type="remark" title="位相幾何学からみた被覆">
                <p>空間が単連結であるとは、どの閉曲線も1点に連続に縮められることをいい、普遍被覆とは、単連結な被覆空間のことです。位相幾何学の言葉では、<InlineMath math="n \geq 3" /> のとき <InlineMath math="\mathrm{Spin}(n)" /> は単連結であり、<InlineMath math="SO(n)" /> の普遍被覆になります。このことは、<InlineMath math="SO(n)" /> の基本群が位数 <InlineMath math="2" /> であることと同じ内容です。本章では、代数的な意味の二重被覆と、具体的な道の存在だけを使います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、低い次元のスピン群が、よく知られた行列の群に一致することを確かめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Spin} = \mathrm{Pin} \cap \mathrm{Cl}^0" /> は、偶数個の単位ベクトルの積からなる。</li>
                    <li><InlineMath math="\mathrm{Spin}(V, q) \to SO(V, q)" /> は全射で、核は <InlineMath math="\{ \pm 1 \}" /> である。</li>
                    <li><InlineMath math="\gamma(t) = \cos t - \sin t \, e_1 e_2" /> は、<InlineMath math="1" /> と <InlineMath math="-1" /> を結び、角 <InlineMath math="2t" /> の回転を与える。</li>
                    <li>回転が一周しても、スピン群の元はもとに戻らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
