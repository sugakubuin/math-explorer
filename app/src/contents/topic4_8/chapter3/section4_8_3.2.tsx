import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HyperbolicEquilibria() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">非線形な系の平衡点のうち、線形化が双曲型であるものは、線形近似が局所的な振る舞いを十分に決める、最も扱いやすい平衡点です。本節では、双曲型平衡点を定義し、その安定性、パラメータを動かしたときの存続、離散時間の場合を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲型平衡点と存続性</h2>
            <p className="leading-relaxed">以下、<InlineMath math="f : U\to\mathbb{R}^n" /> は開集合 <InlineMath math="U\subset\mathbb{R}^n" /> 上の <InlineMath math="C^1" /> 級のベクトル場とし、微分方程式 <InlineMath math="\dot x = f(x)" /> を考えます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (双曲型平衡点)">
                <p><InlineMath math="f(p) = 0" /> を満たす点 <InlineMath math="p" /> が<b>双曲型平衡点（hyperbolic equilibrium）</b>であるとは、ヤコビ行列 <InlineMath math="Df(p)" /> が双曲型（Definition 3.1-2）であること、すなわち固有値の実部がすべてゼロでないことをいう。<InlineMath math="Df(p)" /> の正の実部をもつ固有値の個数（重複度込み）を <InlineMath math="p" /> の<b>不安定次元</b>という。すべての固有値の実部が負である平衡点を<b>沈点（sink）</b>、すべて正であるものを<b>湧点（source）</b>、どちらでもない双曲型平衡点を<b>鞍点（saddle）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (減衰のある振り子)">
                <p><InlineMath math="\dot x = y,\ \dot y = -\sin x - cy" />（<InlineMath math="c>0" />）の平衡点は <InlineMath math="(k\pi,0)" /> である。<InlineMath math="Df = \begin{pmatrix}0&1\\-\cos x&-c\end{pmatrix}" /> より、<InlineMath math="(0,0)" /> では固有値方程式 <InlineMath math="\lambda^2+c\lambda+1 = 0" /> で、<InlineMath math="c>0" /> のとき実部が負なので沈点である。<InlineMath math="(\pi,0)" /> では <InlineMath math="\lambda^2+c\lambda-1 = 0" /> で、根の積が <InlineMath math="-1<0" /> なので符号の異なる実根をもち、鞍点である。<InlineMath math="c = 0" /> では <InlineMath math="(0,0)" /> の固有値は <InlineMath math="\pm i" /> で、双曲型でない。</p>
            </ContentBox>
            <p className="leading-relaxed">双曲型平衡点は、系を少し変えても消えず、型も変わりません。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (双曲型平衡点の存続)">
                <p><InlineMath math="f(x,\mu)" /> を <InlineMath math="(x,\mu)\in U\times V" /> で <InlineMath math="C^1" /> 級とし、<InlineMath math="p_0" /> を <InlineMath math="\dot x = f(x,\mu_0)" /> の双曲型平衡点とする。このとき <InlineMath math="\mu_0" /> の近傍 <InlineMath math="V_0" /> と、<InlineMath math="p_0" /> の近傍 <InlineMath math="U_0" /> があって、各 <InlineMath math="\mu\in V_0" /> に対し、<InlineMath math="U_0" /> における平衡点がただ1つ存在し、それは <InlineMath math="\mu" /> について <InlineMath math="C^1" /> 級で、双曲型であり、不安定次元は <InlineMath math="p_0" /> と同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>方程式 <InlineMath math="F(x,\mu) = f(x,\mu) = 0" /> で、<InlineMath math="D_xF(p_0,\mu_0) = D_xf(p_0,\mu_0)" /> は双曲型なので、固有値 <InlineMath math="0" /> をもたず、可逆である。陰関数定理（2-2 微分積分学II の Theorem 8.2-1）により、<InlineMath math="p(\mu_0) = p_0" /> となる <InlineMath math="C^1" /> 級の関数 <InlineMath math="p(\mu)" /> が一意的に存在し、<InlineMath math="f(p(\mu),\mu) = 0" /> を満たす。</p>
                <p>行列の固有値は、成分に連続的に依存する（特性多項式の根の連続性）。<InlineMath math="D_xf(p(\mu),\mu)" /> は <InlineMath math="\mu" /> に連続に依存するので、<InlineMath math="\mu" /> が <InlineMath math="\mu_0" /> に十分近ければ、固有値の実部の符号は変わらず、双曲型で、不安定次元も同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">沈点の指数的安定性</h2>
            <p className="leading-relaxed">微分方程式では、線形化による安定性判定（線形化安定性定理）を学びました。ここでは、沈点では、解が指数的に収束することを示します。この評価は、のちの安定多様体定理の証明の出発点になります。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (沈点の指数収束)">
                <p><InlineMath math="p" /> が沈点であるとき、<InlineMath math="p" /> の近傍 <InlineMath math="N" /> と、定数 <InlineMath math="C,a>0" /> があって、<InlineMath math="x_0\in N" /> を初期値とする解 <InlineMath math="\varphi^t(x_0)" /> は <InlineMath math="t\ge0" /> で <InlineMath math="N" /> にとどまり、次を満たす。</p>
                <BlockMath math="|\varphi^t(x_0)-p|\le Ce^{-at}|x_0-p|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一般性を失わず <InlineMath math="p = 0" /> とし、<InlineMath math="A = Df(0)" />、<InlineMath math="f(x) = Ax+g(x)" />（<InlineMath math="|g(x)|/|x|\to0" />）と書く。Lemma 3.1-1 のノルム <InlineMath math="\|\cdot\|_A" /> をとり、<InlineMath math="V(x) = \|x\|_A^2" /> とおく。定数 <InlineMath math="m,M>0" /> を <InlineMath math="m|x|^2\le V(x)\le M|x|^2" /> となるようにとる。解に沿って、</p>
                <BlockMath math="\dot V = -|x|^2 + 2\langle g(x),x\rangle_A \le -|x|^2 + 2K|g(x)||x|" />
                <p>である（<InlineMath math="K" /> はノルムの比較定数）。<InlineMath math="g(x) = o(|x|)" /> より、十分小さい <InlineMath math="r>0" /> に対し <InlineMath math="|x|\le r" /> で <InlineMath math="2K|g(x)|\le|x|/2" /> なので、<InlineMath math="\dot V\le-|x|^2/2\le-V/(2M)" /> となる。したがって <InlineMath math="N = \{V\le mr^2\}" /> は前向き不変で（<InlineMath math="V" /> が減少し、この集合は <InlineMath math="|x|\le r" /> に含まれる）、<InlineMath math="V(\varphi^t(x_0))\le e^{-t/(2M)}V(x_0)" /> を得る。<InlineMath math="m|x|^2\le V\le M|x|^2" /> から主張が従う（<InlineMath math="a = 1/(4M)" />、<InlineMath math="C = \sqrt{M/m}" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散時間の双曲型不動点</h2>
            <p className="leading-relaxed">写像の場合は、不動点でのヤコビ行列の固有値が、単位円周上にないことが双曲性の条件です。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (双曲型不動点)">
                <p><InlineMath math="C^1" /> 級写像 <InlineMath math="F : U\to\mathbb{R}^n" /> の不動点 <InlineMath math="p" /> が<b>双曲型不動点（hyperbolic fixed point）</b>であるとは、<InlineMath math="DF(p)" /> が双曲型（Definition 3.1-3）、すなわち固有値の絶対値がどれも <InlineMath math="1" /> でないことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (エノン写像の不動点)">
                <p>エノン写像 <InlineMath math="F(x,y) = (1-ax^2+y,\ bx)" />（<InlineMath math="a = 1.4,\ b = 0.3" />）の不動点は、<InlineMath math="1.4x^2+0.7x-1 = 0" /> の解 <InlineMath math="x = (-0.7\pm\sqrt{6.09})/2.8" />、すなわち <InlineMath math="x\approx0.6314" /> と <InlineMath math="x\approx-1.1314" /> である（<InlineMath math="y = 0.3x" />）。<InlineMath math="DF = \begin{pmatrix}-2ax&1\\b&0\end{pmatrix}" /> で、<InlineMath math="x\approx0.6314" /> では固有値方程式は <InlineMath math="\lambda^2+1.768\lambda-0.3 = 0" /> となり、<InlineMath math="\lambda\approx0.156,\ -1.924" /> である。一方が単位円の内側、他方が外側にあるので、この不動点は双曲型の鞍点である。</p>
            </ContentBox>
            <p className="leading-relaxed">連続時間と同様に、双曲型不動点は、写像を少し変えても存続します。ここでは、不動点方程式 <InlineMath math="F(x)-x = 0" /> に陰関数定理を使います。</p>

            <ContentBox type="proposition" title="Proposition 3.2-3 (双曲型不動点の存続)">
                <p><InlineMath math="F(x,\mu)" /> が <InlineMath math="C^1" /> 級で、<InlineMath math="p_0" /> が <InlineMath math="F(\cdot,\mu_0)" /> の双曲型不動点であるとする。<InlineMath math="\mu_0" /> に十分近い <InlineMath math="\mu" /> に対し、<InlineMath math="p_0" /> の近傍に <InlineMath math="F(\cdot,\mu)" /> の不動点 <InlineMath math="p(\mu)" /> がただ1つ存在し、双曲型で、固有値の絶対値と <InlineMath math="1" /> の大小関係は <InlineMath math="p_0" /> と同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G(x,\mu) = F(x,\mu)-x" /> とおく。<InlineMath math="D_xG(p_0,\mu_0) = D_xF(p_0,\mu_0)-I" /> は、<InlineMath math="D_xF" /> が固有値 <InlineMath math="1" /> をもたないので可逆である。陰関数定理により、<InlineMath math="G(p(\mu),\mu) = 0" /> を満たす <InlineMath math="C^1" /> 級の <InlineMath math="p(\mu)" /> が一意的に存在する。固有値の連続性から、<InlineMath math="D_xF(p(\mu),\mu)" /> の固有値の絶対値と <InlineMath math="1" /> の大小は変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、双曲型でない平衡点の意味を整理します。</p>

            <ContentBox type="remark" title="双曲型でない平衡点の位置づけ">
                <p>双曲型の平衡点は、系のパラメータを少し動かしても存続するので、「一般的」な平衡点です。一方、固有値の実部が <InlineMath math="0" /> になる平衡点は、パラメータを調整したときにしか現れず、そこで相図の位相的な構造が変わる、すなわち分岐が起こります（第5章）。また、双曲型の沈点では指数収束が得られましたが、鞍点では、沈点の場合のように単純には軌道が決まりません。鞍点の近くの軌道の構造を決めるのが、次の §3.3 の安定多様体定理です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双曲型平衡点は、ヤコビ行列の固有値の実部がすべてゼロでない平衡点で、パラメータの摂動（せつどう）のもとで存続し、不安定次元も変わらない（Definition 3.2-1、Proposition 3.2-1）。</li>
                    <li>沈点では、解は初期値の近傍で指数的に収束する（Proposition 3.2-2）。</li>
                    <li>離散時間の双曲型不動点も同様に存続する（Definition 3.2-2、Proposition 3.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
