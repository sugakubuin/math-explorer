import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferentialsAndOneForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関数の微分 <InlineMath math="df" /> は、微積分では記号として扱いました。多様体の上では、各点の余ベクトルという明確な対象になります。余接束の切断が1次微分形式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">微積分で <InlineMath math="df = f_x\,dx + f_y\,dy" /> と書いた式は、多様体の上では、接ベクトルに数を対応させる対象の等式になります。記号としての扱いに、明確な意味が与えられます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">関数の微分</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (関数の微分と1次形式)">
                <p><InlineMath math="f \in C^\infty(M)" /> に対し、<InlineMath math="df_p(v) = v(f)" /> で定まる余ベクトル場 <InlineMath math="df" /> を <InlineMath math="f" /> の<b>微分</b>という。一般に余接束の切断を<b>1次微分形式（differential 1-form）</b>、または1-形式といい、その全体を <InlineMath math="\Omega^1(M)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (座標表示)">
                <p><InlineMath math="df(\partial/\partial x^i) = \partial f/\partial x^i" /> なので</p>
                <BlockMath math="df = \sum_{i=1}^n\frac{\partial f}{\partial x^i}\,dx^i" />
                <p>である。とくに座標関数の微分は、双対基底の <InlineMath math="dx^i" /> に一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">微分の基本法則は、接ベクトルの性質からただちに従います。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (微分の法則)">
                <p>(1) <InlineMath math="d(f+g) = df + dg" />、<InlineMath math="d(fg) = f\,dg + g\,df" /> が成り立つ。</p>
                <p>(2) <InlineMath math="M" /> が連結で <InlineMath math="df = 0" /> ならば、<InlineMath math="f" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 両辺を <InlineMath math="v" /> で評価すると、線形性と積の法則である。(2) <InlineMath math="df" /> は写像 <InlineMath math="f : M \to \mathbb{R}" /> の微分と同じものなので、Proposition 2.3-3 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数の微分は特別な1次形式です。一般の1次形式は、どれかの関数の微分になっているとは限りません。その違いを調べることが、次の章以降の重要な主題になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">引き戻しと線積分</h2>
            <p className="leading-relaxed">1次形式の利点は、写像で自然に引き戻せることです。ベクトル場にはこの性質がありません。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (1次形式の引き戻し)">
                <p>滑らかな <InlineMath math="F : M \to N" /> と <InlineMath math="\omega \in \Omega^1(N)" /> に対し、<InlineMath math="(F^*\omega)_p(v) = \omega_{F(p)}(dF_pv)" /> で定まる <InlineMath math="F^*\omega" /> を<b>引き戻し（pullback）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (円周への引き戻し)">
                <p><InlineMath math="F(t) = (\cos t, \sin t)" /> と <InlineMath math="\omega = x\,dy - y\,dx" /> では、<InlineMath math="dF(\partial_t) = -\sin t\,\partial_x + \cos t\,\partial_y" /> なので、<InlineMath math="F^*\omega = (\cos^2t + \sin^2t)\,dt = dt" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義より <InlineMath math="F^*(df) = d(f \circ F)" />、<InlineMath math="F^*(g\,\omega) = (g \circ F)F^*\omega" /> です。座標では <InlineMath math="\displaystyle F^*(\sum\omega_j\,dy^j) = \sum(\omega_j \circ F)\,dF^j" /> となるので、<InlineMath math="F^*\omega" /> は滑らかです。</p>

            <ContentBox type="definition" title="Definition 5.2-3 (1次形式の線積分)">
                <p>滑らかな曲線 <InlineMath math="\gamma : [a,b] \to M" />（<InlineMath math="[a,b]" /> を含む開区間で定義されたもの）に沿う <InlineMath math="\omega" /> の<b>線積分</b>を、次で定める。</p>
                <BlockMath math="\int_\gamma\omega = \int_a^b\omega_{\gamma(t)}(\gamma'(t))\,dt" />
                <p>区分的に滑らかな曲線では、各区間の和とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (角の形式)">
                <p><InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> 上の次の形式を考える。</p>
                <BlockMath math="\omega_\theta = \frac{x\,dy - y\,dx}{x^2 + y^2}" />
                <p>単位円周を1周する曲線 <InlineMath math="\gamma(t) = (\cos t, \sin t)" /> では、<InlineMath math="\gamma^*\omega_\theta = dt" /> なので <InlineMath math="\displaystyle \int_\gamma\omega_\theta = 2\pi" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">線積分の定義では、曲線のパラメータに引き戻して、1変数の積分にします。向きを保つパラメータの取り替えでは、値が変わらないことが変数変換の公式からわかります。</p>

            <p className="leading-relaxed">完全な微分の線積分は、端点の値だけで決まります。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (線積分の基本定理)">
                <p><InlineMath math="f \in C^\infty(M)" /> と区分的に滑らかな曲線 <InlineMath math="\gamma" /> に対して、次が成り立つ。</p>
                <BlockMath math="\int_\gamma df = f(\gamma(b)) - f(\gamma(a))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="df(\gamma'(t)) = (f \circ \gamma)'(t)" /> なので、微積分の基本定理を各区間で使って足し合わせる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって閉じた曲線に沿う <InlineMath math="df" /> の積分は <InlineMath math="0" /> です。Example 5.2-3 の <InlineMath math="\omega_\theta" /> は1周の積分が <InlineMath math="2\pi" /> なので、どんな関数の微分でもありません。ただし局所的には偏角 <InlineMath math="\theta" /> を使って <InlineMath math="\omega_\theta = d\theta" /> と書けます。この局所と大域の差が、第8章の主題です。</p>

            <ContentBox type="remark" title="仕事とポテンシャル">
                <p>力の場の仕事は、1次形式の線積分です。力が保存力であるとは、この形式がある関数の微分であることを意味します。ベクトル解析の保存場の理論は、1次形式の言葉で座標によらずに述べられます。</p>
            </ContentBox>
            <p className="leading-relaxed">角の形式の例は、局所的には微分の形でも、全体ではそうできないことを示していました。このような現象は、空間の形を反映しています。次節では、より一般のテンソル場を扱います。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="df" /> は、接ベクトルに方向微分の値を対応させる1次形式である（Definition 5.2-1）。</li>
                    <li>1次形式は写像で引き戻せる（Definition 5.2-2）。</li>
                    <li>閉曲線に沿う <InlineMath math="df" /> の積分は <InlineMath math="0" /> である（Theorem 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
