import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1 } from '../figures/Figures';

export default function BanachFixedPointTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">完備性の最初の大きな応用が、縮小写像の不動点定理です。方程式を <InlineMath math="x = T(x)" /> の形に書き直し、反復 <InlineMath math="x_{n+1} = T(x_n)" /> で解を作ります。存在・一意性・近似の誤差評価が同時に得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮小写像の原理</h2>
            <p className="leading-relaxed">写像が距離を一定の割合以下に縮めるなら、反復で得られる点列は急速に近づき合います。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (縮小写像と不動点)">
                <p>バナッハ空間の部分集合 <InlineMath math="F" /> に対し、写像 <InlineMath math="T : F \to F" /> が定数 <InlineMath math="0 \le q < 1" /> をもって、すべての <InlineMath math="x, y \in F" /> で</p>
                <BlockMath math="\|T(x) - T(y)\| \le q\|x - y\|" />
                <p>を満たすとき、<InlineMath math="T" /> を<b>縮小写像（contraction）</b>という。</p>
                <BlockMath math="T(x) = x" />
                <p>を満たす点を <InlineMath math="T" /> の<b>不動点（fixed point）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (1次関数)">
                <p><InlineMath math="F = \mathbb{R}" />、<InlineMath math="T(x) = x/2 + 1" /> とする。<InlineMath math="|T(x) - T(y)| = |x - y|/2" /> なので縮小写像で、不動点は <InlineMath math="x = 2" /> である。<InlineMath math="x_0 = 0" /> から反復すると <InlineMath math="1, 3/2, 7/4, \ldots" /> と <InlineMath math="2" /> に近づく。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<><InlineMath math="T(x)=x/2+1" /> の反復。<InlineMath math="x_0=0" /> から不動点 2 に近づく。</>}>
                <Fig2_5_1 />
            </Figure>
            <p className="leading-relaxed">次の定理がこの章の中心です。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (バナッハの不動点定理)">
                <p><InlineMath math="F" /> をバナッハ空間の空でない閉部分集合、<InlineMath math="T : F \to F" /> を定数 <InlineMath math="q < 1" /> の縮小写像とする。このとき <InlineMath math="T" /> はただ1つの不動点 <InlineMath math="x^*" /> をもつ。任意の <InlineMath math="x_0 \in F" /> に対し <InlineMath math="x_{n+1} = T(x_n)" /> は <InlineMath math="x^*" /> に収束し、</p>
                <BlockMath math="\|x_n - x^*\| \le \frac{q^n}{1 - q}\|x_1 - x_0\|" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|x_{k+1} - x_k\| \le q^k\|x_1 - x_0\|" /> が帰納法で得られる。<InlineMath math="m > n" /> に対して</p>
                <BlockMath math="\begin{aligned} \|x_m - x_n\| &\le \sum_{k=n}^{m-1} \|x_{k+1} - x_k\| \\ &\le \frac{q^n}{1-q}\|x_1 - x_0\| \end{aligned}" />
                <p>なので <InlineMath math="(x_n)" /> はコーシー列である。完備性より収束し、<InlineMath math="F" /> は閉なので極限 <InlineMath math="x^*" /> は <InlineMath math="F" /> に属する。<InlineMath math="T" /> は連続なので、<InlineMath math="x_{n+1} = T(x_n)" /> の極限をとって <InlineMath math="x^* = T(x^*)" /> を得る。上の不等式で <InlineMath math="m \to \infty" /> とすると誤差評価になる。<InlineMath math="y^*" /> も不動点なら <InlineMath math="\|x^* - y^*\| \le q\|x^* - y^*\|" /> より <InlineMath math="x^* = y^*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">条件 <InlineMath math="q < 1" /> は弱められません。距離が真に縮むだけでは不十分です。</p>

            <ContentBox type="example" title="Example 2.5-2 (不動点をもたない例)">
                <p><InlineMath math="F = [1, \infty)" />、<InlineMath math="T(x) = x + 1/x" /> とする。<InlineMath math="x \ne y" /> ならば</p>
                <BlockMath math="|T(x) - T(y)| = |x - y|\Bigl(1 - \frac{1}{xy}\Bigr) < |x - y|" />
                <p>だが、<InlineMath math="T(x) > x" /> なので不動点はない。<InlineMath math="q < 1" /> を一様にとれないためである。</p>
            </ContentBox>
            <p className="leading-relaxed">応用では、<InlineMath math="T" /> そのものは縮小写像でなくても、何回か合成すると縮小写像になることがあります。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (反復が縮小になる場合)">
                <p><InlineMath math="F" /> を空でない閉部分集合、<InlineMath math="T : F \to F" /> を写像とし、ある <InlineMath math="m" /> で <InlineMath math="T^m" /> が縮小写像ならば、<InlineMath math="T" /> はただ1つの不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.5-1 より <InlineMath math="T^m" /> の不動点 <InlineMath math="x^*" /> がただ1つある。<InlineMath math="T^m(T x^*) = T(T^m x^*) = T x^*" /> なので <InlineMath math="Tx^*" /> も <InlineMath math="T^m" /> の不動点であり、一意性から <InlineMath math="Tx^* = x^*" /> である。<InlineMath math="T" /> の不動点は <InlineMath math="T^m" /> の不動点でもあるので、一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分方程式と積分方程式への応用</h2>
            <p className="leading-relaxed">初期値問題は積分方程式に書き直すと、関数の空間の不動点問題になります。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (ピカール＝リンデレーフの定理)">
                <p><InlineMath math="f : [t_0 - a, t_0 + a] \times \mathbb{R} \to \mathbb{R}" /> を連続とし、定数 <InlineMath math="L" /> があって <InlineMath math="|f(t,u) - f(t,v)| \le L|u - v|" /> が成り立つとする。このとき初期値問題 <InlineMath math="u' = f(t,u)" />、<InlineMath math="u(t_0) = u_0" /> は、<InlineMath math="[t_0 - a, t_0 + a]" /> 上にただ1つの <InlineMath math="C^1" /> 級の解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I = [t_0 - a, t_0 + a]" /> とする。微分積分学の基本定理より、解であることと、<InlineMath math="u \in C(I)" /> が</p>
                <BlockMath math="(Tu)(t) = u_0 + \int_{t_0}^t f(s, u(s))\,ds" />
                <p>の不動点であることは同値である。帰納法で、<InlineMath math="u, v \in C(I)" /> に対し</p>
                <BlockMath math="\begin{aligned} &|(T^n u)(t) - (T^n v)(t)| \\ &\quad \le \frac{L^n |t - t_0|^n}{n!}\|u - v\|_\infty \end{aligned}" />
                <p>が成り立つ。実際、<InlineMath math="n" /> の場合を <InlineMath math="L|\cdot|" /> の評価に代入して <InlineMath math="t_0" /> から <InlineMath math="t" /> まで積分すると <InlineMath math="n+1" /> の場合になる。<InlineMath math="(La)^n/n! \to 0" /> なので、大きい <InlineMath math="n" /> で <InlineMath math="T^n" /> は縮小写像である。<InlineMath math="C(I)" /> は完備だから、Corollary 2.5-1 より不動点はただ1つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">線形の積分方程式も同じ方法で解けます。</p>

            <ContentBox type="example" title="Example 2.5-3 (ヴォルテラ型の方程式)">
                <p><InlineMath math="\displaystyle u(t) = 1 + \int_0^t u(s)\,ds" />（<InlineMath math="0 \le t \le 1" />）を反復で解く。<InlineMath math="u_0 = 0" /> から始めると <InlineMath math="u_1 = 1" />、<InlineMath math="u_2 = 1 + t" />、<InlineMath math="u_3 = 1 + t + t^2/2" /> となり、帰納的に <InlineMath math="u_n" /> は <InlineMath math="e^t" /> のテイラー多項式になる。極限は <InlineMath math="u(t) = e^t" /> であり、これは <InlineMath math="u' = u" />、<InlineMath math="u(0) = 1" /> の解である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="数値計算との関係">
                <p>Theorem 2.5-1 の誤差評価は、反復を何回行えば指定した精度が得られるかを事前に与えます。ニュートン法の収束証明、陰関数定理、金融や経済の動的計画法でのベルマン方程式の解の存在も、同じ原理を使います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完備な空間の閉集合上の縮小写像は、ただ1つの不動点をもつ（Theorem 2.5-1）。</li>
                    <li>反復 <InlineMath math="x_{n+1} = T(x_n)" /> は不動点に収束し、誤差は <InlineMath math="q^n" /> の速さで減る。</li>
                    <li><InlineMath math="T^m" /> が縮小写像なら、<InlineMath math="T" /> も不動点をもつ（Corollary 2.5-1）。</li>
                    <li>常微分方程式の解の存在と一意性が従う（Theorem 2.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
