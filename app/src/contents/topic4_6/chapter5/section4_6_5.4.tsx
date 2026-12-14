import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LieDerivative() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">テンソル場をベクトル場の方向に微分するには、異なる点のテンソルを比べる必要があります。フローを使って同じ点に引き戻せば、差がとれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数なら、流れに沿った値の変化をそのまま微分できます。しかしベクトルやテンソルは点ごとに別の空間にあるので、そのままでは引き算ができません。</p>
            <p className="leading-relaxed">工夫が必要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フローによる微分</h2>
            <p className="leading-relaxed"><InlineMath math="X" /> のフローを <InlineMath math="\theta_t" /> とします。<InlineMath math="\theta_t" /> は点の近くで微分同相なので、すべての型のテンソル場 <InlineMath math="T" /> を引き戻せます。接ベクトルの部分には <InlineMath math="d\theta_{-t}" /> を、余接ベクトルの部分には1次形式の引き戻しを使います。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (リー微分)">
                <p>テンソル場 <InlineMath math="T" /> の <InlineMath math="X" /> に沿う<b>リー微分（Lie derivative）</b>を、次で定める。</p>
                <BlockMath math="(L_XT)_p = \frac{d}{dt}\Big|_{t=0}(\theta_t^*T)_p" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (関数のリー微分)">
                <p>関数では <InlineMath math="\theta_t^*f = f \circ \theta_t" /> なので、<InlineMath math="L_Xf = (f \circ \theta_t)'(0) = Xf" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ベクトル場のリー微分は、すでに計算してあります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (ベクトル場のリー微分)">
                <p>ベクトル場 <InlineMath math="Y" /> に対して、次が成り立つ。</p>
                <BlockMath math="L_XY = [X,Y]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(\theta_t^*Y)_p = d\theta_{-t}(Y_{\theta_t(p)})" /> なので、Theorem 4.4-1 そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトル場のリー微分が括弧積になるという結果は、定義の異なる2つの対象が一致するという大切な事実です。計算では括弧積を使い、意味はフローで理解できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">計算法則</h2>
            <p className="leading-relaxed">引き戻しはテンソル積と縮約を保つので、微分すると積の法則になります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (積の法則)">
                <p>(1) <InlineMath math="L_X(S \otimes T) = L_XS \otimes T + S \otimes L_XT" /> が成り立つ。</p>
                <p>(2) <InlineMath math="L_X" /> は縮約と可換である。</p>
                <p>(3) <InlineMath math="L_X(df) = d(Xf)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta_t^*(S \otimes T) = \theta_t^*S \otimes \theta_t^*T" /> と、<InlineMath math="\theta_t^*" /> が縮約を保つことを、<InlineMath math="t = 0" /> で微分する。(3) は <InlineMath math="\theta_t^*(df) = d(f \circ \theta_t)" /> を微分する。座標成分は <InlineMath math="(t,x)" /> について滑らかなので、<InlineMath math="t" /> の微分と <InlineMath math="x" /> の偏微分は交換できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積の法則があるので、複雑なテンソルのリー微分は、部品ごとの微分に分解できます。座標での成分計算をするときも、この法則を順に適用すれば済みます。</p>

            <p className="leading-relaxed">縮約と積の法則を組み合わせると、一般の共変テンソルの公式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (共変テンソルの公式)">
                <p><InlineMath math="(0,s)" /> 型テンソル場 <InlineMath math="T" /> とベクトル場 <InlineMath math="Y_i" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &(L_XT)(Y_1, \ldots, Y_s) \\ &\quad = X\bigl(T(Y_1, \ldots, Y_s)\bigr) \\ &\qquad - \sum_{i=1}^sT(Y_1, \ldots, [X,Y_i], \ldots, Y_s) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T(Y_1,\ldots,Y_s)" /> は、<InlineMath math="T \otimes Y_1 \otimes \cdots \otimes Y_s" /> を縮約して得られる。Proposition 5.4-1 より、その <InlineMath math="L_X" /> は各因子に順に作用させた和である。Example 5.4-1 と Theorem 5.4-1 を代入して移項する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平面の回転で、公式を使ってみます。</p>

            <ContentBox type="example" title="Example 5.4-2 (回転で不変な計量)">
                <p><InlineMath math="X = -y\,\partial_x + x\,\partial_y" />、<InlineMath math="g = dx^2 + dy^2" /> とする。Proposition 5.4-1 より <InlineMath math="L_X\,dx = d(Xx) = -dy" />、<InlineMath math="L_X\,dy = dx" /> なので</p>
                <BlockMath math="L_Xg = -2\,dx\,dy + 2\,dx\,dy = 0" />
                <p>である（<InlineMath math="dx\,dy" /> は対称化した積）。回転は長さを変えないことを表している。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="L_XT = 0" /> であることは、フローが <InlineMath math="T" /> を保つことと対応します。実際、群の性質より <InlineMath math="\frac{d}{dt}\theta_t^*T = \theta_t^*(L_XT)" /> なので、<InlineMath math="L_XT = 0" /> ならば <InlineMath math="\theta_t^*T" /> は <InlineMath math="t" /> によりません。</p>

            <ContentBox type="remark" title="対称性と保存量">
                <p>計量 <InlineMath math="g" /> を保つベクトル場、すなわち <InlineMath math="L_Xg = 0" /> となる <InlineMath math="X" /> をキリングベクトル場といいます。時空の対称性を表し、一般相対性理論では保存量を与えます。リー微分は、対称性を無限小で記述する言葉です。</p>
            </ContentBox>
            <p className="leading-relaxed">リー微分は、接続などの追加の構造を必要としない微分です。次章では、交代的なテンソル場である微分形式に対して、別の微分を定義します。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リー微分は、フローで引き戻したテンソル場の時間微分である（Definition 5.4-1）。</li>
                    <li>ベクトル場のリー微分は括弧積に等しい（Theorem 5.4-1）。</li>
                    <li>積の法則を満たし、共変テンソルには具体的な公式がある（Theorem 5.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
