import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_3 } from '../figures/Figures';

export default function DynamicalSystemFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">力学系理論は、時間とともに状態が決定論的に変化する系を、個々の解の公式ではなく、状態空間全体の幾何と長時間の挙動から調べる理論です。本節では、離散時間の写像の反復と連続時間の流れを、時間の半群（群）の作用という1つの枠組みでとらえ、以降の章で使う用語をそろえます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">力学系の定義</h2>
            <p className="leading-relaxed">状態を表す空間 <InlineMath math="X" /> と、時間を表す集合 <InlineMath math="T" /> を用意します。時刻 <InlineMath math="t" /> だけ時間が進んだときの状態の変化を <InlineMath math="\varphi^t : X \to X" /> と書き、時間を <InlineMath math="s" /> 進めてさらに <InlineMath math="t" /> 進めることが、<InlineMath math="s+t" /> 進めることと同じであることを要請します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (力学系)">
                <p>位相空間 <InlineMath math="X" />（<b>状態空間</b>または<b>相空間（phase space）</b>）と、加法について閉じた <InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Z}_{\ge0}" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{R}_{\ge0}" /> のいずれかの部分集合 <InlineMath math="T" />（<b>時間</b>）に対し、連続写像 <InlineMath math="\varphi : T\times X \to X" />, <InlineMath math="(t,x)\mapsto\varphi^t(x)" /> が次の2条件を満たすとき、組 <InlineMath math="(X,\varphi)" /> を<b>力学系（dynamical system）</b>という。</p>
                <BlockMath math="\begin{aligned} \varphi^0 &= \mathrm{id}_X, \\ \varphi^{s+t} &= \varphi^s\circ\varphi^t \quad (s,t\in T) \end{aligned}" />
                <p><InlineMath math="T = \mathbb{Z}_{\ge0}" /> または <InlineMath math="\mathbb{Z}" /> のとき<b>離散力学系（discrete dynamical system）</b>、<InlineMath math="T = \mathbb{R}_{\ge0}" /> または <InlineMath math="\mathbb{R}" /> のとき<b>連続力学系</b>または<b>流れ（flow）</b>という。<InlineMath math="T = \mathbb{Z}_{\ge0}" /> のとき、<InlineMath math="f = \varphi^1" /> とおくと <InlineMath math="\varphi^n = f^n" />（<InlineMath math="f" /> の <InlineMath math="n" /> 回合成）であり、力学系は連続写像 <InlineMath math="f : X\to X" /> の反復と同じものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (倍写像と線形写像)">
                <p>円周 <InlineMath math="S^1 = \mathbb{R}/\mathbb{Z}" /> 上の写像 <InlineMath math="f(x) = 2x \bmod 1" /> は、<InlineMath math="T = \mathbb{Z}_{\ge0}" /> の離散力学系を与える。<InlineMath math="x = 1/3" /> から出発すると、<InlineMath math="f(1/3) = 2/3" />、<InlineMath math="f(2/3) = 4/3 \equiv 1/3" /> となり、<InlineMath math="1/3 \to 2/3 \to 1/3 \to \cdots" /> と2点を往復する。</p>
                <p>また <InlineMath math="X = \mathbb{R}" />、<InlineMath math="f(x) = ax" /> では <InlineMath math="\varphi^n(x) = a^nx" /> である。<InlineMath math="|a|<1" /> なら任意の点が <InlineMath math="0" /> に収束し、<InlineMath math="|a|>1" /> なら <InlineMath math="x\ne0" /> の点は発散する。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="T" /> が群（<InlineMath math="\mathbb{Z}" /> または <InlineMath math="\mathbb{R}" />）のときは、<InlineMath math="\varphi^{-t}" /> が逆向きの時間発展を与えます。次の性質は、定義から直ちにしたがいます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (可逆な力学系)">
                <p><InlineMath math="T = \mathbb{Z}" /> または <InlineMath math="\mathbb{R}" /> の力学系では、各 <InlineMath math="\varphi^t" /> は同相写像であり、次が成り立つ。</p>
                <BlockMath math="(\varphi^t)^{-1} = \varphi^{-t}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義より <InlineMath math="\varphi^t\circ\varphi^{-t} = \varphi^0 = \mathrm{id}_X" /> かつ <InlineMath math="\varphi^{-t}\circ\varphi^t = \mathrm{id}_X" /> である。よって <InlineMath math="\varphi^t" /> は全単射で、逆写像 <InlineMath math="\varphi^{-t}" /> も連続なので、同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="T = \mathbb{Z}_{\ge0}" /> のときは <InlineMath math="f" /> が全単射とは限りません。倍写像 <InlineMath math="x\mapsto2x \bmod 1" /> は2対1で、時間を逆にたどると各点に2つの前像があります。このように、可逆でない系と可逆な系を分けて考えることが、以降の議論で重要になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分方程式から生じる流れ</h2>
            <p className="leading-relaxed">連続力学系の典型例は、自律的な常微分方程式の解の全体です。微分方程式の解の一意性（時間の平行移動不変性）が、流れの群の性質を保証します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (自律系が定める流れ)">
                <p><InlineMath math="F : \mathbb{R}^n\to\mathbb{R}^n" /> が <InlineMath math="C^1" /> 級で、任意の初期値 <InlineMath math="x_0" /> に対し <InlineMath math="\dot x = F(x)" />, <InlineMath math="x(0) = x_0" /> の解 <InlineMath math="x(t;x_0)" /> がすべての <InlineMath math="t\in\mathbb{R}" /> で存在するとする。このとき次で定めた <InlineMath math="\varphi" /> は、<InlineMath math="T = \mathbb{R}" /> の力学系である。</p>
                <BlockMath math="\varphi^t(x_0) = x(t;x_0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi^0 = \mathrm{id}" /> は初期条件による。<InlineMath math="s" /> を固定し、<InlineMath math="y(t) = x(t+s;x_0)" /> とおくと、<InlineMath math="F" /> が時間によらないので <InlineMath math="\dot y = F(y)" />、<InlineMath math="y(0) = x(s;x_0)" /> を満たす。ピカール＝リンデレーフの定理（2-6 微分方程式I の Theorem 2.3-2）による解の一意性から、<InlineMath math="y(t) = x(t;x(s;x_0))" /> である。すなわち <InlineMath math="\varphi^{s+t} = \varphi^t\circ\varphi^s" /> が成り立つ。</p>
                <p>連続性は、初期値への連続依存性による。2つの解 <InlineMath math="x(t),\ \tilde x(t)" /> の差は、リプシッツ定数 <InlineMath math="L" /> に対してグロンウォールの補題（2-6 微分方程式I の Lemma 2.3-2）より、次を満たす。</p>
                <BlockMath math="|x(t)-\tilde x(t)| \le |x_0-\tilde x_0|\,e^{L|t|}" />
                <p>これは <InlineMath math="(t,x_0)" /> について局所一様な評価であり、<InlineMath math="\varphi" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な流れを2つ見ます。</p>

            <ContentBox type="example" title="Example 1.1-2 (線形系とロジスティック方程式の流れ)">
                <p>線形系 <InlineMath math="\dot x = Ax" /> の流れは <InlineMath math="\varphi^t(x_0) = e^{tA}x_0" /> である。<InlineMath math="e^{(s+t)A} = e^{sA}e^{tA}" /> が群の性質を与える。</p>
                <p>ロジスティック方程式 <InlineMath math="\dot x = x(1-x)" /> は、<InlineMath math="x_0\in(0,1)" /> に対し、解が次の形をもつ。</p>
                <BlockMath math="\varphi^t(x_0) = \frac{x_0e^t}{1-x_0+x_0e^t}" />
                <p><InlineMath math="t\to+\infty" /> で <InlineMath math="1" /> に、<InlineMath math="t\to-\infty" /> で <InlineMath math="0" /> に収束する。<InlineMath math="x_0<0" /> の解は有限時間で <InlineMath math="-\infty" /> に発散し、<InlineMath math="x_0>1" /> の解は後ろ向きに有限時間で発散する。これらは全時間では定義されない。</p>
            </ContentBox>
            <p className="leading-relaxed">解が有限時間で発散する場合、上の定義は局所的な流れ（<InlineMath math="T" /> を部分集合とみる）に修正が必要です。本章以降では、断らない限り、解が全時間で存在する系を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">軌道と時間 1 写像</h2>
            <p className="leading-relaxed">1点の時間発展の全体を、その点の軌道とよびます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (軌道)">
                <p>力学系 <InlineMath math="(X,\varphi)" /> と <InlineMath math="x\in X" /> に対し、<InlineMath math="O^+(x) = \{\varphi^t(x) : t\in T,\ t\ge0\}" /> を <InlineMath math="x" /> の<b>前向き軌道（forward orbit）</b>という。<InlineMath math="T" /> が群のとき、<InlineMath math="O^-(x) = \{\varphi^t(x) : t\le0\}" /> を<b>後向き軌道</b>、<InlineMath math="O(x) = \{\varphi^t(x) : t\in T\}" /> を<b>軌道（orbit）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (回転と線形流れの軌道)">
                <p>円周上の回転 <InlineMath math="R_\alpha(x) = x+\alpha \bmod 1" /> で、<InlineMath math="\alpha = 1/3" /> なら軌道は <InlineMath math="\{x,\ x+1/3,\ x+2/3\}" /> の3点である。<InlineMath math="\alpha" /> が無理数なら、軌道は無限集合である。</p>
                <p>流れ <InlineMath math="\dot x = -x,\ \dot y = y" /> では、<InlineMath math="O((x_0,y_0))" /> は曲線 <InlineMath math="xy = x_0y_0" /> の一部で、双曲線の枝をなす。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>回転の軌道（<InlineMath math="\alpha=1/3" />）と、流れ <InlineMath math="\dot x=-x,\ \dot y=y" /> の軌道。</>}>
                <Fig1_1_3 />
            </Figure>

            <p className="leading-relaxed">連続力学系 <InlineMath math="\varphi" /> から、時刻を固定した写像 <InlineMath math="\varphi^\tau" /> を取り出すと離散力学系ができます。逆に、離散力学系を連続力学系の断面として実現することも、第6章で扱います。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (時間写像と位相共役)">
                <p>連続力学系 <InlineMath math="\varphi" /> と <InlineMath math="\tau>0" /> に対し、<InlineMath math="f = \varphi^\tau : X\to X" /> を<b>時間 <InlineMath math="\tau" /> 写像（time-<InlineMath math="\tau" /> map）</b>という。2つの写像 <InlineMath math="f : X\to X" />、<InlineMath math="g : Y\to Y" /> が<b>位相共役（topologically conjugate）</b>であるとは、同相写像 <InlineMath math="h : X\to Y" /> で、次を満たすものがあることをいう。</p>
                <BlockMath math="h\circ f = g\circ h" />
                <p>このとき <InlineMath math="h\circ f^n = g^n\circ h" /> が成り立ち、<InlineMath math="h" /> は <InlineMath math="f" /> の軌道を <InlineMath math="g" /> の軌道に写す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (線形写像の共役)">
                <p><InlineMath math="f(x) = 2x" /> と <InlineMath math="g(x) = 3x" /> を <InlineMath math="\mathbb{R}" /> 上で考える。</p>
                <BlockMath math="h(x) = \mathrm{sgn}(x)\,|x|^{\log 3/\log 2}" />
                <p>は同相写像で、<InlineMath math="h(2x) = 3h(x)" /> を満たす。実際、<InlineMath math="|2x|^{\log3/\log2} = 2^{\log3/\log2}|x|^{\log3/\log2} = 3|x|^{\log3/\log2}" /> である。よって <InlineMath math="f" /> と <InlineMath math="g" /> は位相共役である。</p>
            </ContentBox>
            <p className="leading-relaxed">位相共役は、力学系の「同じ型」を決める基本的な同値関係です。周期点の個数、軌道の漸近挙動など、位相的な性質は共役で保たれます。次の備考で、この考え方を整理します。</p>

            <ContentBox type="remark" title="共役と、力学系の分類という問題">
                <p>力学系理論の基本問題は、与えられた系を、位相共役（連続時間では、軌道を保つ位相同値）で分類することです。2つの系が共役なら、周期点の個数や安定性などの位相的な性質が一致します。逆に、共役でないことを示すには、このような不変量の違いを見つければ十分です。たとえば Example 1.1-4 の2つの写像は、固定点が <InlineMath math="0" /> のみで、どちらも反発的であるため、共役でした。一方、<InlineMath math="f(x) = 2x" /> と <InlineMath math="g(x) = x/2" /> は、<InlineMath math="g" /> の軌道が <InlineMath math="0" /> に収束するため、共役ではありません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>力学系は、時間の半群（群）の作用 <InlineMath math="\varphi^{s+t} = \varphi^s\circ\varphi^t" /> で定まり、離散時間は写像の反復に一致する（Definition 1.1-1）。</li>
                    <li>可逆な力学系では各 <InlineMath math="\varphi^t" /> が同相写像である（Proposition 1.1-1）。</li>
                    <li>自律的な常微分方程式の解は、流れを与える（Proposition 1.1-2）。</li>
                    <li>軌道と時間 <InlineMath math="\tau" /> 写像を定義し、位相共役で系の同型を定めた（Definition 1.1-2、Definition 1.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
