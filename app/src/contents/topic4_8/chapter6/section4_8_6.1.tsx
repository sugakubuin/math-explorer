import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_2 } from '../figures/Figures';

export default function PoincareMapDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">周期軌道の近くの流れを調べるには、軌道を横切る曲面を1つ選び、流れが、その曲面に戻ってくる点を調べるのが有効です。この戻りの写像がポアンカレ写像で、連続時間の系の問題を、1次元下の離散時間の系の問題に変えます。本節では、ポアンカレ写像の存在を証明し、その性質と、離散系から流れを作る逆の操作を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">横断面とポアンカレ写像</h2>
            <p className="leading-relaxed">以下、<InlineMath math="f" /> を <InlineMath math="C^r" /> 級（<InlineMath math="r\ge1" />）のベクトル場とし、<InlineMath math="\varphi^t" /> をその流れとします。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (横断面)">
                <p>点 <InlineMath math="p" /> を含む <InlineMath math="C^r" /> 級の超曲面 <InlineMath math="\Sigma = \{x : g(x) = 0\}" />（<InlineMath math="Dg\ne0" />）が、<InlineMath math="p" /> で<b>横断的（transversal）</b>であるとは、<InlineMath math="Dg(p)f(p)\ne0" />、すなわち <InlineMath math="f(p)" /> が <InlineMath math="\Sigma" /> の接空間に含まれないことをいう。<InlineMath math="\Sigma" /> のすべての点で横断的であるとき、<InlineMath math="\Sigma" /> を<b>横断面（cross-section）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (横断面の例)">
                <p>系 <InlineMath math="\dot r = r(1-r^2),\ \dot\theta = 1" /> の平面上で、半直線 <InlineMath math="\Sigma = \{\theta = 0,\ r>0\}" /> は <InlineMath math="g = \theta" />、<InlineMath math="Dg\cdot f = \dot\theta = 1\ne0" /> なので、横断面である。一方、円周 <InlineMath math="\{r = 1\}" /> は、ベクトル場がこの円周に接する（<InlineMath math="\dot r = 0" />）ので、横断面ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">周期軌道上の点で横断面をとれば、そこから出た軌道は、周期の近くの時間で、その面に戻ってきます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ポアンカレ写像の存在)">
                <p><InlineMath math="\gamma" /> を最小周期 <InlineMath math="T" /> の周期軌道とし、<InlineMath math="p\in\gamma" /> で <InlineMath math="\Sigma" /> が横断的であるとする。このとき <InlineMath math="p" /> の <InlineMath math="\Sigma" /> における近傍 <InlineMath math="U" /> と、<InlineMath math="C^r" /> 級関数 <InlineMath math="\tau : U\to\mathbb{R}" /> が存在して、<InlineMath math="\tau(p) = T" />、<InlineMath math="\varphi^{\tau(x)}(x)\in\Sigma" /> を満たし、次の写像は <InlineMath math="C^r" /> 級の微分同相写像 <InlineMath math="U\to P(U)\subset\Sigma" /> で、<InlineMath math="P(p) = p" /> である。</p>
                <BlockMath math="P(x) = \varphi^{\tau(x)}(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G(t,x) = g(\varphi^t(x))" /> とおく。<InlineMath math="G(T,p) = g(p) = 0" /> で、<InlineMath math="\partial_tG(T,p) = Dg(\varphi^T(p))f(\varphi^T(p)) = Dg(p)f(p)\ne0" /> である。<InlineMath math="\varphi" /> は <InlineMath math="C^r" /> 級なので、陰関数定理（2-2 微分積分学II の Theorem 8.2-1）により、<InlineMath math="p" /> の近傍で <InlineMath math="G(\tau(x),x) = 0" /> を満たす、<InlineMath math="C^r" /> 級関数 <InlineMath math="\tau" /> が、<InlineMath math="\tau(p) = T" /> の近くでただ1つ存在する。これにより <InlineMath math="P" /> は <InlineMath math="C^r" /> 級の写像である。</p>
                <p>逆写像は、時間を逆向きにした同じ構成から得られ、<InlineMath math="C^r" /> 級である。実際、<InlineMath math="G(-t,y) = g(\varphi^{-t}(y)) = 0" /> を <InlineMath math="t = \tilde\tau(y)" /> について、<InlineMath math="\tilde\tau(p) = T" /> の近くで解き、<InlineMath math="Q(y) = \varphi^{-\tilde\tau(y)}(y)" /> とおくと、<InlineMath math="P\circ Q = \mathrm{id}" /> が、解の一意性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な系で、ポアンカレ写像を計算します。</p>

            <ContentBox type="example" title="Example 6.1-2 (リミットサイクルのポアンカレ写像)">
                <p>Example 6.1-1 の系で、<InlineMath math="\theta" /> は時間 <InlineMath math="2\pi" /> で1周するので、<InlineMath math="\tau = 2\pi" /> である。<InlineMath math="\dot r = r(1-r^2)" /> は、<InlineMath math="w = r^{-2}" /> とおくと <InlineMath math="\dot w = -2w+2" /> で、<InlineMath math="w(t) = 1+(w_0-1)e^{-2t}" /> である。したがって、ポアンカレ写像は次のようになる。</p>
                <BlockMath math="P(r) = \Bigl[1+(r^{-2}-1)e^{-4\pi}\Bigr]^{-1/2}" />
                <p><InlineMath math="r = 1" /> が固定点で、<InlineMath math="P'(1) = e^{-4\pi}\approx3.5\times10^{-6}" /> である。これは、軌道が極めて速く、周期軌道 <InlineMath math="r = 1" /> に近づくことを表している。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>リミットサイクルとポアンカレ写像。</>}>
                <Fig6_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期軌道とポアンカレ写像の関係</h2>
            <p className="leading-relaxed">ポアンカレ写像の、固定点・周期点は、流れの周期軌道に対応します。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (周期軌道と不動点の対応)">
                <p>Theorem 6.1-1 の記号で、次が成り立つ。</p>
                <p>(1) <InlineMath math="x\in U" /> が <InlineMath math="P" /> の周期 <InlineMath math="k" /> の周期点ならば、<InlineMath math="x" /> を通る軌道は周期軌道である。</p>
                <p>(2) <InlineMath math="P^n(x)\to p" /> ならば、<InlineMath math="\mathrm{dist}(\varphi^t(x),\gamma)\to0" />（<InlineMath math="t\to\infty" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="P^k(x) = x" /> ならば <InlineMath math="\varphi^{\tau_k}(x) = x" />（<InlineMath math="\tau_k" /> は <InlineMath math="k" /> 回の戻り時間の和）で、<InlineMath math="x" /> は周期点である。</p>
                <p>(2) <InlineMath math="x_n = P^n(x)\to p" /> と戻り時間 <InlineMath math="\tau(x_n)\to T" /> から、<InlineMath math="t\in[t_n,t_{n+1}]" />（<InlineMath math="t_n" /> は <InlineMath math="n" /> 回目に <InlineMath math="\Sigma" /> に戻る時刻）に対し、<InlineMath math="\varphi^t(x) = \varphi^{t-t_n}(x_n)" /> は <InlineMath math="\varphi^s(p)" />（<InlineMath math="0\le s\le T+\varepsilon"/>）の近くにある。流れの連続性により、距離は <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ポアンカレ写像は、断面のとり方に依存しますが、その位相的な性質は、変わりません。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (断面のとり方によらないこと)">
                <p>同じ周期軌道 <InlineMath math="\gamma" /> 上の点 <InlineMath math="p,p'" /> での横断面 <InlineMath math="\Sigma,\Sigma'" /> から得られるポアンカレ写像 <InlineMath math="P,P'" /> は、<InlineMath math="p,p'" /> の近傍で、<InlineMath math="C^r" /> 級の微分同相写像 <InlineMath math="h" /> により共役である。特に <InlineMath math="DP(p)" /> と <InlineMath math="DP'(p')" /> は相似で、固有値は一致する。</p>
                <BlockMath math="h\circ P = P'\circ h" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi^s(p) = p'" /> となる <InlineMath math="s" /> をとる。Theorem 6.1-1 と同様に、陰関数定理で、<InlineMath math="\varphi^{\sigma(x)}(x)\in\Sigma'" />、<InlineMath math="\sigma(p) = s" /> となる <InlineMath math="C^r" /> 級関数 <InlineMath math="\sigma" /> を <InlineMath math="p" /> の近傍に作り、<InlineMath math="h(x) = \varphi^{\sigma(x)}(x)" /> とおく。<InlineMath math="h" /> は、微分同相写像である（時間 <InlineMath math="-s" /> の流れと逆の構成による）。</p>
                <p><InlineMath math="h(P(x))" /> と <InlineMath math="P'(h(x))" /> は、どちらも <InlineMath math="x" /> を通る軌道が <InlineMath math="\Sigma'" /> と交わる点である。<InlineMath math="h(P(x)) = \varphi^{\tau(x)+\sigma(P(x))-\sigma(x)}(h(x))" /> で、指数は <InlineMath math="T" /> に近い。<InlineMath math="h(x)" /> から時間が <InlineMath math="T" /> に近い範囲で <InlineMath math="\Sigma'" /> に戻る点は、Theorem 6.1-1 の一意性により <InlineMath math="P'(h(x))" /> だけである。よって <InlineMath math="h\circ P = P'\circ h" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散系からの流れの構成（サスペンション）</h2>
            <p className="leading-relaxed">逆に、任意の同相写像から、それをポアンカレ写像とする流れを作ることができます。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (サスペンション)">
                <p>同相写像 <InlineMath math="F : X\to X" /> に対し、直積 <InlineMath math="X\times[0,1]" /> の、<InlineMath math="(x,1)" /> を <InlineMath math="(F(x),0)" /> に同一視した商空間 <InlineMath math="M_F" /> を<b>写像トーラス（mapping torus）</b>といい、<InlineMath math="M_F" /> 上の流れ <InlineMath math="\varphi^t(x,s) = (x,s+t)" />（<InlineMath math="s+t" /> が <InlineMath math="1" /> を超えたら同一視で <InlineMath math="F" /> を適用する）を、<InlineMath math="F" /> の<b>サスペンション（suspension）</b>という。<InlineMath math="X\times\{0\}" /> は横断面で、そのポアンカレ写像は <InlineMath math="F" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (回転のサスペンション)">
                <p>円周の回転 <InlineMath math="R_\alpha : S^1\to S^1" /> のサスペンションは、トーラス <InlineMath math="T^2" /> 上の流れで、軌道は、傾き <InlineMath math="1/\alpha" /> の直線をトーラスに巻きつけた曲線になる。実際、<InlineMath math="T^2 = \mathbb{R}^2/\mathbb{Z}^2" /> の流れ <InlineMath math="(\dot x,\dot y) = (\alpha,1)" /> の断面 <InlineMath math="\{y = 0\}" /> へのポアンカレ写像は、<InlineMath math="x\mapsto x+\alpha" /> である。<InlineMath math="\alpha" /> が無理数なら、流れのすべての軌道が <InlineMath math="T^2" /> で稠密である（Example 1.4-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">この対応から、離散系の複雑さが連続系に反映されることがわかります。</p>

            <ContentBox type="remark" title="離散系と連続系を結ぶ対応の意味">
                <p>サスペンションにより、離散系で見つかった周期点、稠密軌道、エントロピーなどが、3次元以上の連続系で実現されることがわかります。たとえば、馬蹄写像（第7章）をポアンカレ写像にもつ3次元の流れが存在します。また、平面上の流れでは、ポアンカレ＝ベンディクソンの定理により、ポアンカレ写像は区間上の単調写像となり、複雑な挙動は生じません。ポアンカレ写像の固定点の安定性を決めるのが、次節以降のフロケ理論です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>周期軌道上の点での横断面に対し、ポアンカレ写像は、陰関数定理により、局所的に定義される（Definition 6.1-1、Theorem 6.1-1）。</li>
                    <li>周期軌道の安定性は、ポアンカレ写像の固定点の安定性に帰着し、断面のとり方によらない（Proposition 6.1-1、Proposition 6.1-2）。</li>
                    <li>任意の同相写像は、サスペンションにより、流れの横断面への戻り写像として実現される（Definition 6.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
