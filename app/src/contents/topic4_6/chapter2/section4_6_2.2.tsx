import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_2 } from '../figures/Figures';

export default function TangentSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲面の接平面は、曲面を <InlineMath math="\mathbb{R}^3" /> に置いて初めて意味をもつように見えます。しかし多様体は、外側の空間をもつとは限りません。そこで接ベクトルを、「関数をその方向に微分する操作」として内在的に定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接ベクトルには、矢印という直観と、方向微分という働きの2つの面があります。外の空間がないと矢印は描けないので、働きのほうを定義に採用します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">導分としての接ベクトル</h2>

            <ContentBox type="definition" title="Definition 2.2-1 (接ベクトルと接空間)">
                <p>点 <InlineMath math="p \in M" /> に対し、線形写像 <InlineMath math="v : C^\infty(M) \to \mathbb{R}" /> で</p>
                <BlockMath math="v(fg) = f(p)\,v(g) + g(p)\,v(f)" />
                <p>を満たすものを、<InlineMath math="p" /> における<b>接ベクトル（tangent vector）</b>、または <InlineMath math="p" /> における導分という。その全体は実ベクトル空間をなし、<b>接空間（tangent space）</b> <InlineMath math="T_pM" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (方向微分)">
                <p><InlineMath math="\mathbb{R}^n" /> の点 <InlineMath math="p" /> とベクトル <InlineMath math="a" /> に対し、<InlineMath math="\displaystyle v(f) = \sum a^i\,\partial f/\partial x^i(p)" /> は積の微分法則を満たすので、<InlineMath math="p" /> における接ベクトルである。</p>
            </ContentBox>
            <p className="leading-relaxed">導分は関数全体に作用する形で定義しましたが、実際には <InlineMath math="p" /> の近くの値だけで決まります。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (局所性)">
                <p><InlineMath math="v \in T_pM" /> とする。</p>
                <p>(1) <InlineMath math="f" /> が定数ならば <InlineMath math="v(f) = 0" /> である。</p>
                <p>(2) <InlineMath math="p" /> のある近傍で <InlineMath math="f = g" /> ならば <InlineMath math="v(f) = v(g)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="v(1) = v(1 \cdot 1) = 2v(1)" /> より <InlineMath math="v(1) = 0" /> で、線形性を使う。(2) <InlineMath math="h = f - g" /> が近傍 <InlineMath math="O" /> で <InlineMath math="0" /> とする。Corollary 1.5-1 より、<InlineMath math="\mathrm{supp}\,\rho \subset O" />、<InlineMath math="\rho(p) = 1" /> の滑らかな <InlineMath math="\rho" /> がある。<InlineMath math="\rho h = 0" /> なので <InlineMath math="0 = v(\rho h) = \rho(p)v(h) + h(p)v(\rho) = v(h)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質により、<InlineMath math="p" /> の近くだけで定義された関数にも <InlineMath math="v" /> を作用させられます。切断関数を掛けて全体に広げれば、値は広げ方によらないからです。次の補題は、滑らかな関数の1次の展開です。</p>

            <ContentBox type="lemma" title="Lemma 2.2-2 (アダマールの補題)">
                <p><InlineMath math="f" /> を <InlineMath math="a \in \mathbb{R}^n" /> を中心とする開球で滑らかとする。滑らかな <InlineMath math="g_i" /> で <InlineMath math="g_i(a) = \partial f/\partial x^i(a)" /> となり、次を満たすものがある。</p>
                <BlockMath math="f(x) = f(a) + \sum_{i=1}^n(x^i - a^i)g_i(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次のように定めればよい。</p>
                <BlockMath math="g_i(x) = \int_0^1\frac{\partial f}{\partial x^i}(a + t(x-a))\,dt" />
                <p>等式は <InlineMath math="t \mapsto f(a + t(x-a))" /> の微分を <InlineMath math="0" /> から <InlineMath math="1" /> まで積分したものである。被積分関数は滑らかなので、積分記号下の微分により <InlineMath math="g_i" /> は滑らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">アダマールの補題は、滑らかな関数を定数項と1次の部分に分ける道具です。導分に適用すると、定数は消え、1次の部分の係数の値だけが残ります。これが次元の計算の鍵です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">座標による基底</h2>
            <p className="leading-relaxed">チャート <InlineMath math="(U,\varphi)" />、局所座標 <InlineMath math="x^i" /> に対し、次の接ベクトルを考えます。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (座標ベクトル)">
                <p><InlineMath math="p \in U" /> に対し、次で定まる接ベクトルを<b>座標ベクトル</b>という。</p>
                <BlockMath math="\Bigl(\frac{\partial}{\partial x^i}\Bigr)_p f = \frac{\partial(f \circ \varphi^{-1})}{\partial x^i}(\varphi(p))" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (極座標)">
                <p>平面の極座標では、<InlineMath math="(\partial/\partial r)f = f_x\cos\theta + f_y\sin\theta" /> である。すなわち <InlineMath math="\partial/\partial r = \cos\theta\,\partial/\partial x + \sin\theta\,\partial/\partial y" /> となる。同様に <InlineMath math="\partial/\partial\theta = -r\sin\theta\,\partial/\partial x + r\cos\theta\,\partial/\partial y" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>極座標の座標ベクトル。</>}>
                <Fig2_2_2 />
            </Figure>
            <p className="leading-relaxed">これらが接空間の基底になります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (接空間の基底)">
                <p><InlineMath math="n" /> 次元多様体の接空間 <InlineMath math="T_pM" /> は <InlineMath math="n" /> 次元で、座標ベクトルが基底をなす。各 <InlineMath math="v \in T_pM" /> は次のように表される。</p>
                <BlockMath math="v = \sum_{i=1}^n v(x^i)\Bigl(\frac{\partial}{\partial x^i}\Bigr)_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = \varphi(p)" /> とする。Lemma 2.2-2 を <InlineMath math="f \circ \varphi^{-1}" /> に使うと、<InlineMath math="p" /> の近くで <InlineMath math="\displaystyle f = f(p) + \sum(x^i - a^i)(g_i \circ \varphi)" /> である。Lemma 2.2-1 と積の法則より</p>
                <BlockMath math="v(f) = \sum_i v(x^i)\,g_i(a)" />
                <p>で、<InlineMath math="g_i(a)" /> は <InlineMath math="(\partial/\partial x^i)_pf" /> である。よって座標ベクトルは <InlineMath math="T_pM" /> を張る。<InlineMath math="(\partial/\partial x^i)_px^j" /> はクロネッカーのデルタなので、1次独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの座標系の基底は、連鎖律で移り合います。<InlineMath math="y^j" /> を別の局所座標とすると、上の定理を <InlineMath math="v = \partial/\partial x^i" /> に使って次を得ます。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (基底の変換則)">
                <p>2つの局所座標 <InlineMath math="x^i" />、<InlineMath math="y^j" /> の重なりで、次が成り立つ。</p>
                <BlockMath math="\frac{\partial}{\partial x^i} = \sum_{j=1}^n\frac{\partial y^j}{\partial x^i} \frac{\partial}{\partial y^j}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-1 を座標 <InlineMath math="y^j" /> と <InlineMath math="v = \partial/\partial x^i" /> に適用する。<InlineMath math="v(y^j) = \partial y^j/\partial x^i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">座標ベクトルの変換則は、ヤコビ行列による線形変換です。成分の書き方は座標に依存しますが、接ベクトルそのものは座標によりません。この区別を意識することが大切です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線の速度ベクトル</h2>
            <p className="leading-relaxed">接ベクトルは、曲線の速度としても表せます。開区間 <InlineMath math="I" /> から <InlineMath math="M" /> への滑らかな写像 <InlineMath math="\gamma" /> を曲線といい、<InlineMath math="0 \in I" />、<InlineMath math="\gamma(0) = p" /> とします。</p>

            <ContentBox type="definition" title="Definition 2.2-3 (速度ベクトル)">
                <p>曲線 <InlineMath math="\gamma" /> の <InlineMath math="t_0" /> における<b>速度ベクトル（velocity vector）</b> <InlineMath math="\gamma'(t_0) \in T_{\gamma(t_0)}M" /> を <InlineMath math="\gamma'(t_0)f = (f \circ \gamma)'(t_0)" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (円周上の運動)">
                <p><InlineMath math="\gamma(t) = (\cos t, \sin t) \in \mathbb{R}^2" /> では <InlineMath math="\gamma'(0)f = f_y(1,0)" /> である。よって <InlineMath math="\gamma'(0) = (\partial/\partial y)_{(1,0)}" /> で、通常の速度 <InlineMath math="(0,1)" /> に対応する。</p>
            </ContentBox>
            <p className="leading-relaxed">導分と速度ベクトルは、同じものを表しています。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (2つの定義の同値性)">
                <p>すべての接ベクトル <InlineMath math="v \in T_pM" /> は、ある曲線の速度ベクトルである。また2曲線の速度ベクトルが等しいことは、チャートで表した速度 <InlineMath math="(\varphi\circ\gamma)'(0)" /> が等しいことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標で <InlineMath math="\gamma(t) = \varphi^{-1}(\varphi(p) + ta)" /> とおく。連鎖律より</p>
                <BlockMath math="\gamma'(0)f = \sum_i a^i \Bigl(\frac{\partial}{\partial x^i}\Bigr)_pf" />
                <p>である。Theorem 2.2-1 より、<InlineMath math="a" /> を選べば任意の <InlineMath math="v" /> が得られる。同じ計算から、一般の曲線の <InlineMath math="\gamma'(0)" /> の成分は <InlineMath math="(\varphi \circ \gamma)'(0)" /> の成分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって接空間は、「<InlineMath math="p" /> を通る曲線を、座標での速度が同じものどうし同一視した集合」としても定義できます。有限次元ベクトル空間 <InlineMath math="V" /> では、<InlineMath math="a \in V" /> に曲線 <InlineMath math="t \mapsto p + ta" /> の速度を対応させて <InlineMath math="T_pV" /> を <InlineMath math="V" /> と同一視します。</p>

            <ContentBox type="remark" title="なぜ導分で定義するのか">
                <p>導分による定義は、チャートを使わずに書けて、ベクトル空間の構造が最初から明らかです。一方、曲線による定義は直感的です。次章以降は、場面に応じて両方の見方を使い分けます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>接ベクトルは、積の微分法則を満たす線形汎関数である（Definition 2.2-1）。</li>
                    <li>座標ベクトルが基底をなし、接空間の次元は多様体の次元に等しい（Theorem 2.2-1）。</li>
                    <li>接ベクトルは曲線の速度ベクトルとしても表せる（Theorem 2.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
