import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function RayleighRitzMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">オイラー＝ラグランジュ方程式を解かずに、汎関数の最小化そのものを近似する方法があります。許容関数を有限個の関数の組み合わせに限れば、問題は連立1次方程式になります。本節では、このリッツ法と、その誤差の性質を学びます。以下、<InlineMath math="c, f" /> は <InlineMath math="[0, 1]" /> 上の連続関数で <InlineMath math="c \geq 0" /> とし、<InlineMath math="u(0) = u(1) = 0" /> を満たす区分的に <InlineMath math="C^1" /> 級の連続関数の全体を <InlineMath math="V" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー汎関数と最小性</h2>
            <p className="leading-relaxed">次の汎関数を考えます。そのオイラー＝ラグランジュ方程式は <InlineMath math="-u'' + c u = f" /> です。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (エネルギー内積)">
                <p><InlineMath math="u, v \in V" /> に対し、次を定める。<InlineMath math="a(u, v)" /> を<b>エネルギー内積</b>、<InlineMath math="\| v \|_a = \sqrt{a(v, v)}" /> を<b>エネルギーノルム（energy norm）</b>という。</p>
                <BlockMath math="\begin{aligned} a(u, v) &= \int_0^1 (u' v' + c u v)\, dx, \\ J[v] &= \frac{1}{2} a(v, v) - \int_0^1 f v\, dx \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (値の計算)">
                <p><InlineMath math="c = 0" />、<InlineMath math="f = 1" />、<InlineMath math="v = x(1-x)" /> とする。<InlineMath math="\displaystyle a(v, v) = \int_0^1 (1 - 2x)^2 dx = 1/3" />、<InlineMath math="\int f v = 1/6" /> なので、<InlineMath math="J[v] = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">解との差は、<InlineMath math="J" /> の値の差でちょうど測れます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (最小性の等式)">
                <p><InlineMath math="u \in V" /> が <InlineMath math="C^2" /> 級で <InlineMath math="-u'' + cu = f" /> を満たすならば、すべての <InlineMath math="v \in V" /> について次が成り立つ。</p>
                <BlockMath math="J[v] - J[u] = \frac{1}{2} \| v - u \|_a^2" />
                <p>特に <InlineMath math="u" /> は <InlineMath math="J" /> のただ1つの最小点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = v - u \in V" /> とおく。部分積分と境界条件より、<InlineMath math="\int f w = \int (-u'' + cu) w = a(u, w)" /> である。<InlineMath math="J[u + w]" /> を展開すると次を得る。</p>
                <BlockMath math="J[u + w] = J[u] + a(u, w) - \int_0^1 f w + \frac{1}{2} a(w, w)" />
                <p>中の2項は打ち消し合う。<InlineMath math="a(w, w) = 0" /> ならば <InlineMath math="w' = 0" /> で、<InlineMath math="w(0) = 0" /> より <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、<InlineMath math="J" /> を小さくするほど解に近づきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リッツ法と最良近似</h2>
            <p className="leading-relaxed"><InlineMath math="V" /> の1次独立な関数 <InlineMath math="\varphi_1, \ldots, \varphi_n" /> をとり、それらが張る空間を <InlineMath math="V_n" /> とします。</p>

            <ContentBox type="definition" title="Definition 8.4-2 (リッツ近似)">
                <p><InlineMath math="V_n" /> 上で <InlineMath math="J" /> を最小にする関数 <InlineMath math="u_n" /> を<b>リッツ近似（レイリー＝リッツ近似、Rayleigh-Ritz approximation）</b>といい、この近似法を<b>リッツ法（Ritz method）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-2 (1つの基底関数)">
                <p><InlineMath math="c = 0" />、<InlineMath math="f = 1" /> で <InlineMath math="V_1" /> を <InlineMath math="\sin \pi x" /> が張る空間とする。<InlineMath math="J[s \sin \pi x] = s^2 \pi^2/4 - 2s/\pi" /> は <InlineMath math="s = 4/\pi^3" /> で最小になる。<InlineMath math="x = 1/2" /> での値は約 <InlineMath math="0.129" /> で、真の解 <InlineMath math="x(1-x)/2" /> の値 <InlineMath math="0.125" /> に近い。</p>
            </ContentBox>
            <p className="leading-relaxed">一般には、最小化は連立1次方程式を解くことになります。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (リッツ方程式と最良近似性)">
                <p>(1) <InlineMath math="\displaystyle u_n = \sum s_j \varphi_j" /> は、行列 <InlineMath math="A_{ij} = a(\varphi_i, \varphi_j)" /> と <InlineMath math="b_i = \int f \varphi_i" /> についての方程式 <InlineMath math="A s = b" /> の解として一意に定まる。</p>
                <p>(2) <InlineMath math="u" /> を Theorem 8.4-1 の解とすると、次が成り立つ。</p>
                <BlockMath math="\| u_n - u \|_a = \min_{v \in V_n} \| v - u \|_a" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle v = \sum s_j \varphi_j" /> に対し <InlineMath math="J[v] = {}^t s A s / 2 - {}^t b s" /> である。<InlineMath math="s \neq 0" /> なら <InlineMath math="v \neq 0" /> で <InlineMath math="{}^t s A s = a(v, v) > 0" /> なので、<InlineMath math="A" /> は正定値対称行列である。よって <InlineMath math="J" /> は <InlineMath math="A s = b" /> の唯一の解で最小になる。</p>
                <p>(2) Theorem 8.4-1 より <InlineMath math="J[v] = J[u] + \| v - u \|_a^2 / 2" /> である。<InlineMath math="V_n" /> 上で <InlineMath math="J" /> を最小にすることは、<InlineMath math="\| v - u \|_a" /> を最小にすることと同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">誤差の評価は、「<InlineMath math="V_n" /> の関数で解がどれだけ近似できるか」という問題に帰着しました。</p>

            <ContentBox type="example" title="Example 8.4-3 (折れ線による近似)">
                <p>区間を幅 <InlineMath math="h = 1/(n+1)" /> に分け、各節点で <InlineMath math="1" />、他の節点で <InlineMath math="0" /> をとる折れ線を <InlineMath math="\varphi_j" /> とする。<InlineMath math="u" /> の折れ線補間 <InlineMath math="v" /> は <InlineMath math="V_n" /> に属し、平均値の定理より <InlineMath math="|v' - u'| \leq h \max |u''|" />、<InlineMath math="|v - u| \leq h^2 \max |u''|" /> である。したがって <InlineMath math="\| u_n - u \|_a" /> は <InlineMath math="h" /> の定数倍で抑えられる。これが有限要素法の最も簡単な場合である。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>折れ線（帽子）関数 <InlineMath math="\varphi_1,\varphi_2,\varphi_3" />（<InlineMath math="n=3" />、<InlineMath math="h=1/4" />）と、<InlineMath math="u=\sin\pi x" /> の折れ線補間 <InlineMath math="v" />。</>}>
                <Fig8_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値問題への応用</h2>
            <p className="leading-relaxed">固有値も、比の最小値として近似できます。<InlineMath math="-u'' = \lambda u" /> の最小固有値は <InlineMath math="\int u'^2 / \int u^2" /> の最小値で、試行関数で計算した値は上からの評価になります。</p>

            <ContentBox type="example" title="Example 8.4-4 (最小固有値の上界)">
                <p><InlineMath math="v = x(1 - x)" /> では <InlineMath math="\int v'^2 = 1/3" />、<InlineMath math="\int v^2 = 1/30" /> なので、比は <InlineMath math="10" /> である。真の最小固有値 <InlineMath math="\pi^2 \approx 9.87" /> に近い上からの評価が得られる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="直接法と弱解">
                <p>最小化の列を作って解の存在を示す方法を、変分法の直接法といいます。有限次元の近似列が収束することを示すには、関数の空間を完備にする必要があり、ソボレフ空間が導入されます（関数解析）。有限要素法は、構造解析などで広く使われる数値計算法です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>解との <InlineMath math="J" /> の差は、エネルギーノルムの差の2乗の半分である。</li>
                    <li>リッツ法は、有限次元の部分空間で汎関数を最小化する。</li>
                    <li>リッツ近似は、エネルギーノルムでの最良近似である。</li>
                    <li>固有値の試行関数による値は、最小固有値の上界になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
