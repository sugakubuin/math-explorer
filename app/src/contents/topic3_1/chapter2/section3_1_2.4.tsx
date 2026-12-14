import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrthogonalCurvilinearFormulas() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.2 と §2.3 では、円柱座標と球座標で個別に公式を導きました。両者の証明には共通の構造がありました。本節では、それを一般の直交曲線座標系に対して行い、ラメ係数だけで書かれた公式を導きます。以下、<InlineMath math="\mathbf{r}(u_1, u_2, u_3)" /> は右手系の直交曲線座標系とし、<InlineMath math="\partial_i = \partial/\partial u_i" /> と略記します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">勾配と座標関数の勾配</h2>

            <p>
                逆関数定理（実解析）より、各 <InlineMath math="u_i" /> は <InlineMath math="x, y, z" /> の <InlineMath math="C^1" /> 級関数とみなせます。まず勾配の一般公式です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (直交曲線座標系の勾配)">
                <p><InlineMath math="f" /> を <InlineMath math="C^1" /> 級スカラー場とすると</p>
                <BlockMath math="\nabla f = \sum_{i=1}^3 \frac{1}{h_i}\frac{\partial f}{\partial u_i}\hat{\mathbf{e}}_i" />
                <p className="mt-2">が成り立つ。特に座標関数 <InlineMath math="u_i" /> 自身の勾配は <InlineMath math="\nabla u_i = \hat{\mathbf{e}}_i/h_i" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律と自然基底の定義より</p>
                <BlockMath math="\frac{\partial f}{\partial u_i} = \nabla f \cdot \frac{\partial\mathbf{r}}{\partial u_i} = h_i\,\nabla f \cdot \hat{\mathbf{e}}_i" />
                <p className="mt-2">である。<InlineMath math="(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3)" /> は正規直交基底なので <InlineMath math="\displaystyle \nabla f = \sum_i (\nabla f \cdot \hat{\mathbf{e}}_i)\hat{\mathbf{e}}_i = \sum_i (1/h_i)(\partial f/\partial u_i)\hat{\mathbf{e}}_i" /> である。<InlineMath math="f = u_i" /> とすると <InlineMath math="\partial u_i/\partial u_j" /> は <InlineMath math="i = j" /> のとき <InlineMath math="1" />、それ以外は <InlineMath math="0" /> なので、<InlineMath math="\nabla u_i = \hat{\mathbf{e}}_i/h_i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                円柱座標・球座標以外の直交座標系の例を挙げます。
            </p>

            <ContentBox type="example" title="Example 2.4-1 (放物柱座標)">
                <p><InlineMath math="u > 0" />、<InlineMath math="v \in \mathbb{R}" />、<InlineMath math="z \in \mathbb{R}" /> に対して</p>
                <BlockMath math="x = \frac{u^2 - v^2}{2}, \quad y = uv, \quad z = z" />
                <p className="mt-2">と定める座標系を放物柱座標という。自然基底は</p>
                <BlockMath math="\begin{aligned} \frac{\partial\mathbf{r}}{\partial u} &= (u, v, 0), \quad \frac{\partial\mathbf{r}}{\partial v} = (-v, u, 0), \\ \frac{\partial\mathbf{r}}{\partial z} &= (0, 0, 1) \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="(u, v, 0) \cdot (-v, u, 0) = -uv + uv = 0" /> なので直交系である。ラメ係数は <InlineMath math="h_u = h_v = \sqrt{u^2 + v^2}" />、<InlineMath math="h_z = 1" /> である。<InlineMath math="(u, v, 0) \times (-v, u, 0) = (0, 0, u^2 + v^2)" /> は正の <InlineMath math="z" /> 方向を向くので、<InlineMath math="(u, v, z)" /> の順で右手系である。座標曲線 <InlineMath math="v = " /> 一定、<InlineMath math="u = " /> 一定は、いずれも原点を焦点とする放物線である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">勾配の公式は、各座標の偏微分をラメ係数で割る形です。座標の増分あたりではなく、実際に進んだ距離あたりの変化率を測るためです。直交座標ではラメ係数がすべて <InlineMath math="1" /> なので、Chapter 1 の定義に戻ります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">発散・回転・ラプラシアンの一般公式</h2>

            <p>
                §2.3 では、基底ベクトルを座標関数の勾配で表すことで計算が簡単になりました。一般の場合にこれを推し進めるため、単位基底を勾配の外積で表します。以下では座標変換 <InlineMath math="\mathbf{r}" /> が <InlineMath math="C^2" /> 級であると仮定します。このとき逆関数定理より各 <InlineMath math="u_i" /> は <InlineMath math="C^2" /> 級であり、<InlineMath math="h_i" /> と <InlineMath math="\hat{\mathbf{e}}_i" /> は <InlineMath math="C^1" /> 級です。
            </p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (単位基底の勾配による表示)">
                <p>次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\hat{\mathbf{e}}_1 = h_2 h_3\,\nabla u_2 \times \nabla u_3" />、<InlineMath math="\hat{\mathbf{e}}_2 = h_3 h_1\,\nabla u_3 \times \nabla u_1" />、<InlineMath math="\hat{\mathbf{e}}_3 = h_1 h_2\,\nabla u_1 \times \nabla u_2" /></p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{rot}(\nabla u_i) = \mathbf{0}" />（<InlineMath math="i = 1, 2, 3" />）</p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{div}(\nabla u_2 \times \nabla u_3) = \mathrm{div}(\nabla u_3 \times \nabla u_1) = \mathrm{div}(\nabla u_1 \times \nabla u_2) = 0" /></p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 2.4-1 より <InlineMath math="\nabla u_2 \times \nabla u_3 = (\hat{\mathbf{e}}_2 \times \hat{\mathbf{e}}_3)/(h_2 h_3)" /> であり、右手系の正規直交基底では <InlineMath math="\hat{\mathbf{e}}_2 \times \hat{\mathbf{e}}_3 = \hat{\mathbf{e}}_1" /> である。他の2つも、<InlineMath math="\hat{\mathbf{e}}_3 \times \hat{\mathbf{e}}_1 = \hat{\mathbf{e}}_2" />、<InlineMath math="\hat{\mathbf{e}}_1 \times \hat{\mathbf{e}}_2 = \hat{\mathbf{e}}_3" /> から同様である。</p>
                <p className="mt-2">(2) <InlineMath math="u_i" /> は <InlineMath math="C^2" /> 級なので、Theorem 1.4-1 (1) より従う。</p>
                <p className="mt-2">(3) Proposition 1.4-4 (1) と (2) より</p>
                <BlockMath math="\begin{aligned} \mathrm{div}(\nabla u_2 \times \nabla u_3) &= \nabla u_3 \cdot \mathrm{rot}(\nabla u_2) - \nabla u_2 \cdot \mathrm{rot}(\nabla u_3) \\ &= 0 \end{aligned}" />
                <p className="mt-2">である。他の2つも同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題を使うと、発散・回転・ラプラシアンの一般公式が積の微分公式だけで導けます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (直交曲線座標系の発散・回転・ラプラシアン)">
                <p><InlineMath math="\mathbf{F} = F_1\hat{\mathbf{e}}_1 + F_2\hat{\mathbf{e}}_2 + F_3\hat{\mathbf{e}}_3" /> を <InlineMath math="C^1" /> 級ベクトル場、<InlineMath math="f" /> を <InlineMath math="C^2" /> 級スカラー場とする。</p>
                <p className="mt-2">(1) 発散は</p>
                <BlockMath math="\begin{aligned} \mathrm{div}\,\mathbf{F} &= \frac{1}{h_1 h_2 h_3}\bigl[\partial_1(h_2 h_3 F_1) + \partial_2(h_3 h_1 F_2) \\ &\qquad + \partial_3(h_1 h_2 F_3)\bigr] \end{aligned}" />
                <p className="mt-2">(2) 回転は</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}\,\mathbf{F} &= \frac{1}{h_2 h_3}\left[\partial_2(h_3 F_3) - \partial_3(h_2 F_2)\right]\hat{\mathbf{e}}_1 \\ &\quad + \frac{1}{h_3 h_1}\left[\partial_3(h_1 F_1) - \partial_1(h_3 F_3)\right]\hat{\mathbf{e}}_2 \\ &\quad + \frac{1}{h_1 h_2}\left[\partial_1(h_2 F_2) - \partial_2(h_1 F_1)\right]\hat{\mathbf{e}}_3 \end{aligned}" />
                <p className="mt-2">であり、これは形式的な行列式</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{F} = \frac{1}{h_1 h_2 h_3}\begin{vmatrix} h_1\hat{\mathbf{e}}_1 & h_2\hat{\mathbf{e}}_2 & h_3\hat{\mathbf{e}}_3 \\ \partial_1 & \partial_2 & \partial_3 \\ h_1 F_1 & h_2 F_2 & h_3 F_3 \end{vmatrix}" />
                <p className="mt-2">の展開に等しい。</p>
                <p className="mt-2">(3) ラプラシアンは</p>
                <BlockMath math="\begin{aligned} \Delta f &= \frac{1}{h_1 h_2 h_3}\biggl[\partial_1\left(\frac{h_2 h_3}{h_1}\partial_1 f\right) \\ &\qquad + \partial_2\left(\frac{h_3 h_1}{h_2}\partial_2 f\right) \\ &\qquad + \partial_3\left(\frac{h_1 h_2}{h_3}\partial_3 f\right)\biggr] \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Lemma 2.4-1 (1) より <InlineMath math="F_1\hat{\mathbf{e}}_1 = (h_2 h_3 F_1)\,\nabla u_2 \times \nabla u_3" /> である。Proposition 1.4-3 (2) と Lemma 2.4-1 (3)、Proposition 2.4-1 より</p>
                <BlockMath math="\begin{aligned} \mathrm{div}(F_1\hat{\mathbf{e}}_1) &= \nabla(h_2 h_3 F_1) \cdot (\nabla u_2 \times \nabla u_3) \\ &= \nabla(h_2 h_3 F_1) \cdot \frac{\hat{\mathbf{e}}_1}{h_2 h_3} \\ &= \frac{1}{h_1 h_2 h_3}\partial_1(h_2 h_3 F_1) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="F_2\hat{\mathbf{e}}_2" />、<InlineMath math="F_3\hat{\mathbf{e}}_3" /> も同様であり、加えれば (1) を得る。</p>
                <p className="mt-2">(2) Proposition 2.4-1 より <InlineMath math="F_1\hat{\mathbf{e}}_1 = (h_1 F_1)\nabla u_1" /> である。Proposition 1.4-3 (3) と Lemma 2.4-1 (2) より</p>
                <BlockMath math="\begin{aligned} \mathrm{rot}(F_1\hat{\mathbf{e}}_1) &= \nabla(h_1 F_1) \times \nabla u_1 \\ &= \sum_{j=1}^3 \frac{\partial_j(h_1 F_1)}{h_j h_1}\hat{\mathbf{e}}_j \times \hat{\mathbf{e}}_1 \\ &= \frac{\partial_3(h_1 F_1)}{h_3 h_1}\hat{\mathbf{e}}_2 - \frac{\partial_2(h_1 F_1)}{h_1 h_2}\hat{\mathbf{e}}_3 \end{aligned}" />
                <p className="mt-2">である。同様に <InlineMath math="\mathrm{rot}(F_2\hat{\mathbf{e}}_2) = \partial_1(h_2 F_2)/(h_1 h_2)\,\hat{\mathbf{e}}_3 - \partial_3(h_2 F_2)/(h_2 h_3)\,\hat{\mathbf{e}}_1" />、<InlineMath math="\mathrm{rot}(F_3\hat{\mathbf{e}}_3) = \partial_2(h_3 F_3)/(h_2 h_3)\,\hat{\mathbf{e}}_1 - \partial_1(h_3 F_3)/(h_3 h_1)\,\hat{\mathbf{e}}_2" /> である。これらを加えれば (2) を得る。行列式を第1行で展開したものがこれに一致することは、直接確かめられる。</p>
                <p className="mt-2">(3) Proposition 2.4-1 より <InlineMath math="\nabla f" /> の成分は <InlineMath math="F_i = (1/h_i)\,\partial_i f" /> であり、<InlineMath math="C^1" /> 級である。これを (1) に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般公式の形は、直交座標の公式に重みを付けたものと見ることができます。発散では、各成分に残り2つの方向のラメ係数の積を掛けてから微分します。この積は、その成分が貫く面の面積の換算率です。最後に体積要素の因子で割ることで、単位体積あたりの流出量になります。</p>

            <p>
                一般公式から、既に知っている公式が再現できることを確かめます。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (球座標の発散の再現)">
                <p>球座標 <InlineMath math="(u_1, u_2, u_3) = (r, \phi, \theta)" /> では <InlineMath math="h_1 = 1" />、<InlineMath math="h_2 = r" />、<InlineMath math="h_3 = r\sin\phi" /> で、<InlineMath math="h_1 h_2 h_3 = r^2\sin\phi" /> である。Theorem 2.4-1 (1) より</p>
                <BlockMath math="\begin{aligned} \mathrm{div}\,\mathbf{F} &= \frac{1}{r^2\sin\phi}\biggl[\frac{\partial(r^2\sin\phi\,F_r)}{\partial r} \\ &\qquad + \frac{\partial(r\sin\phi\,F_\phi)}{\partial\phi} + \frac{\partial(rF_\theta)}{\partial\theta}\biggr] \end{aligned}" />
                <p className="mt-2">となる。各項で <InlineMath math="\sin\phi" /> や <InlineMath math="r" /> を微分の外に出して約分すると、Proposition 2.3-3 の公式に一致する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (放物柱座標のラプラシアン)">
                <p>Example 2.4-1 の放物柱座標では、<InlineMath math="s = u^2 + v^2" /> とおくと <InlineMath math="h_u = h_v = \sqrt{s}" />、<InlineMath math="h_z = 1" />、<InlineMath math="h_u h_v h_z = s" /> である。Theorem 2.4-1 (3) で <InlineMath math="h_v h_z/h_u = 1" />、<InlineMath math="h_z h_u/h_v = 1" />、<InlineMath math="h_u h_v/h_z = s" /> なので</p>
                <BlockMath math="\begin{aligned} \Delta f &= \frac{1}{s}\left[\frac{\partial^2 f}{\partial u^2} + \frac{\partial^2 f}{\partial v^2} + \frac{\partial}{\partial z}\left(s\frac{\partial f}{\partial z}\right)\right] \\ &= \frac{1}{u^2 + v^2}\left(\frac{\partial^2 f}{\partial u^2} + \frac{\partial^2 f}{\partial v^2}\right) + \frac{\partial^2 f}{\partial z^2} \end{aligned}" />
                <p className="mt-2">である。例えば <InlineMath math="f = y = uv" /> では <InlineMath math="f_{uu} = f_{vv} = f_{zz} = 0" /> なので <InlineMath math="\Delta f = 0" /> であり、直交座標で <InlineMath math="\Delta y = 0" /> であることと一致する。</p>

            </ContentBox>

            <p>
                本章で得た一般公式の使い方をまとめておきます。
            </p>

            <ContentBox type="remark" title="一般公式の使い方">
                <p>新しい直交座標系に出会ったら、まず自然基底を計算して直交性を確かめ、ラメ係数 <InlineMath math="h_1, h_2, h_3" /> を求めます。あとは Theorem 2.4-1 に代入するだけで、勾配・発散・回転・ラプラシアンの公式が得られます。楕円体座標や回転放物面座標など、物理で使われる多くの座標系はこの方法で扱えます。直交しない座標系では、ラメ係数の代わりに §2.1 で述べた計量テンソルを用いる必要があります。</p>

            </ContentBox>

            <p className="leading-relaxed">これで、座標系を選んで微分の計算をする準備が整いました。次章からは場の積分に移ります。最初に扱うのは、曲線に沿った積分です。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>直交曲線座標系の勾配は <InlineMath math="\displaystyle \nabla f = \sum_i (1/h_i)\,\partial_i f\,\hat{\mathbf{e}}_i" /> であり、<InlineMath math="\nabla u_i = \hat{\mathbf{e}}_i/h_i" /> である。</li>
                    <li>単位基底は <InlineMath math="\hat{\mathbf{e}}_1 = h_2 h_3\,\nabla u_2 \times \nabla u_3" /> と表され、<InlineMath math="\mathrm{div}(\nabla u_2 \times \nabla u_3) = 0" />、<InlineMath math="\mathrm{rot}\,\nabla u_i = \mathbf{0}" /> が成り立つ。</li>
                    <li>発散・回転・ラプラシアンはラメ係数だけで書け、円柱座標・球座標の公式はその特別な場合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
