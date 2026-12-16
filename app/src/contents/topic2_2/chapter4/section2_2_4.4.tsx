import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TotalDifferentiabilitySufficientCondition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で見たように、偏微分可能かつ連続であっても全微分可能性は保証されません。
                では、全微分可能であることを判定するには、偏導関数にどのような条件を加えればよいのでしょうか。
                本節でその答えを与えます。鍵となるのは「偏導関数の<strong>連続性</strong>」です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全微分可能性の十分条件</h2>

            <ContentBox type="theorem" title={<span>Theorem 4.4-1 (<InlineMath math="C^1" /> 級ならば全微分可能)</span>}>
                <p className="leading-relaxed">
                    2変数関数 <InlineMath math="f(x, y)" /> が点 <InlineMath math="(a, b)" /> の近傍で偏導関数 <InlineMath math="\frac{\partial f}{\partial x}" />, <InlineMath math="\frac{\partial f}{\partial y}" /> が存在し、
                    かつこれらの偏導関数が <InlineMath math="(a, b)" /> で<strong>連続</strong>であるとする。
                    このとき、<InlineMath math="f" /> は <InlineMath math="(a, b)" /> で<strong>全微分可能</strong>である。
                </p>
                <p className="leading-relaxed mt-2">
                    （偏導関数が連続である関数を <InlineMath math="C^1" /> 級関数という。）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    増分 <InlineMath math="f(a+h, b+k) - f(a,b)" /> を評価する。中間の点 <InlineMath math="(a+h, b)" /> を経由して分解する。
                </p>
                <BlockMath math="\begin{aligned} f(a+h, b+k) - f(a,b) & = \bigl[ f(a+h, b+k) - f(a+h, b) \bigr] \\ &\quad + \bigl[ f(a+h, b) - f(a, b) \bigr] \end{aligned}" />
                <p className="leading-relaxed mt-2">
                    <strong>第2項の評価：</strong> <InlineMath math="y = b" /> を固定して <InlineMath math="g(t) = f(t, b)" /> とおくと、
                    1変数の平均値定理より、ある <InlineMath math="\theta_1 \in (0, 1)" /> が存在して、
                </p>
                <BlockMath math="\begin{aligned} f(a+h, b) - f(a, b) & = g(a+h) - g(a) \\ & = g'(a + \theta_1 h) \cdot h \\ & = \frac{\partial f}{\partial x}(a + \theta_1 h, b) \cdot h \end{aligned}" />
                <p className="leading-relaxed mt-2">
                    <strong>第1項の評価：</strong> <InlineMath math="x = a + h" /> を固定して <InlineMath math="\varphi(t) = f(a+h, t)" /> とおくと、
                    同様にある <InlineMath math="\theta_2 \in (0, 1)" /> が存在して、
                </p>
                <BlockMath math="\begin{aligned} &f(a+h, b+k) - f(a+h, b) \\ &\quad = \frac{\partial f}{\partial y}(a+h, b + \theta_2 k) \cdot k \end{aligned}" />
                <p className="leading-relaxed mt-2">
                    合わせると、
                </p>
                <BlockMath math="\begin{aligned} f(a+h, b+k) - f(a,b) & = \frac{\partial f}{\partial x}(a + \theta_1 h, b) \cdot h \\ &\quad + \frac{\partial f}{\partial y}(a+h, b + \theta_2 k) \cdot k \end{aligned}" />
                <p className="leading-relaxed mt-2">
                    これを全微分可能性の形に書き直す。<InlineMath math="A = \frac{\partial f}{\partial x}(a,b)" />, <InlineMath math="B = \frac{\partial f}{\partial y}(a,b)" /> として、
                </p>
                <BlockMath math="\begin{aligned} \varepsilon(h,k) & = \left[\frac{\partial f}{\partial x}(a + \theta_1 h, b) - \frac{\partial f}{\partial x}(a,b)\right] h \\ &\quad + \left[\frac{\partial f}{\partial y}(a+h, b + \theta_2 k) - \frac{\partial f}{\partial y}(a,b)\right] k \end{aligned}" />
                <p className="leading-relaxed">
                    と定義すれば、<InlineMath math="f(a+h, b+k) = f(a,b) + Ah + Bk + \varepsilon(h,k)" /> が成り立つ。
                </p>
                <p className="leading-relaxed mt-2">
                    あとは <InlineMath math="\frac{|\varepsilon(h,k)|}{\sqrt{h^2+k^2}} \to 0" /> を示す。
                </p>
                <BlockMath math="\begin{aligned} \frac{|\varepsilon(h,k)|}{\sqrt{h^2+k^2}} &\leq \left|\frac{\partial f}{\partial x}(a + \theta_1 h, b) - \frac{\partial f}{\partial x}(a,b)\right| \\ &\qquad \cdot \frac{|h|}{\sqrt{h^2+k^2}} \\ &\quad + \left|\frac{\partial f}{\partial y}(a+h, b + \theta_2 k) - \frac{\partial f}{\partial y}(a,b)\right| \\ &\qquad \cdot \frac{|k|}{\sqrt{h^2+k^2}} \end{aligned}" />
                <p className="leading-relaxed">
                    <InlineMath math="\frac{|h|}{\sqrt{h^2+k^2}} \leq 1" /> および <InlineMath math="\frac{|k|}{\sqrt{h^2+k^2}} \leq 1" /> が常に成り立つ。
                    また、偏導関数の連続性の仮定より、
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li><InlineMath math="(h, k) \to (0, 0)" /> のとき <InlineMath math="(a + \theta_1 h, b) \to (a, b)" /> であるから、<InlineMath math="\frac{\partial f}{\partial x}(a + \theta_1 h, b) \to \frac{\partial f}{\partial x}(a, b)" /></li>
                    <li><InlineMath math="(h, k) \to (0, 0)" /> のとき <InlineMath math="(a + h, b + \theta_2 k) \to (a, b)" /> であるから、<InlineMath math="\frac{\partial f}{\partial y}(a + h, b + \theta_2 k) \to \frac{\partial f}{\partial y}(a, b)" /></li>
                </ul>
                <p className="leading-relaxed mt-2">
                    したがって、はさみうちの原理（または直接評価）により <InlineMath math="\frac{|\varepsilon(h,k)|}{\sqrt{h^2+k^2}} \to 0" /> が成り立つ。
                    よって <InlineMath math="f" /> は <InlineMath math="(a, b)" /> で全微分可能である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理の使い方は簡単で、偏導関数の連続性を確かめるだけです。逆が成り立たないことも、反例で確かめておきます。
            </p>

            <ContentBox type="example" title={<span>Example 4.4-1 (<InlineMath math="C^1" /> 級の関数)</span>}>
                <p><InlineMath math="f(x,y) = x^2y^3" /> の偏導関数 <InlineMath math="f_x = 2xy^3" />、<InlineMath math="f_y = 3x^2y^2" /> は <InlineMath math="\mathbb{R}^2" /> 全体で連続であるから、<InlineMath math="f" /> は至る所で全微分可能である。同様に <InlineMath math="e^{xy}" /> も、<InlineMath math="f_x = ye^{xy}" />、<InlineMath math="f_y = xe^{xy}" /> が連続であるから全微分可能である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (逆が成り立たない例)">
                <p><InlineMath math="f(x,y) = (x^2 + y^2)\sin\dfrac{1}{\sqrt{x^2 + y^2}}" /> <InlineMath math="((x,y) \neq (0,0))" />、<InlineMath math="f(0,0) = 0" /> は原点で全微分可能である。実際 <InlineMath math="|f(h,k)| \leq h^2 + k^2" /> であるから、<InlineMath math="A = B = 0" /> とおくと <InlineMath math="\dfrac{|f(h,k)|}{\sqrt{h^2 + k^2}} \leq \sqrt{h^2 + k^2} \to 0" /> となる。しかし <InlineMath math="(x,y) \neq (0,0)" /> で <InlineMath math="f_x = 2x\sin\dfrac{1}{r} - \dfrac{x}{r}\cos\dfrac{1}{r}" />（<InlineMath math="r = \sqrt{x^2 + y^2}" />）であり、<InlineMath math="y = 0" /> として <InlineMath math="x \to 0" /> とすると第1項は <InlineMath math="0" /> に収束するが第2項は振動する。よって <InlineMath math="f_x" /> は原点で連続ではない。</p>
            </ContentBox>

            <p>
                次に、勾配ベクトルの幾何学的な意味を、全微分可能性のもとで証明します。方向微分と勾配の関係（Proposition 4.3-1）から、最も速く増加する方向が決まります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">勾配の幾何学的意味</h2>

            <ContentBox type="theorem" title="Theorem 4.4-2 (勾配と最大増加方向)">
                <p><InlineMath math="f" /> が <InlineMath math="(a, b)" /> で全微分可能で <InlineMath math="\nabla f(a, b) \neq \boldsymbol{0}" /> とする。単位ベクトル <InlineMath math="\boldsymbol{u}" /> に対する方向微分 <InlineMath math="D_{\boldsymbol{u}}f(a,b)" /> は、<InlineMath math="\boldsymbol{u} = \dfrac{\nabla f(a,b)}{\|\nabla f(a,b)\|}" /> のとき最大値 <InlineMath math="\|\nabla f(a,b)\|" /> をとり、<InlineMath math="\boldsymbol{u} = -\dfrac{\nabla f}{\|\nabla f\|}" /> のとき最小値 <InlineMath math="-\|\nabla f(a,b)\|" /> をとる。また <InlineMath math="\boldsymbol{u} \perp \nabla f" /> のとき <InlineMath math="D_{\boldsymbol{u}}f = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.3-1 より <InlineMath math="D_{\boldsymbol{u}}f = \nabla f \cdot \boldsymbol{u}" /> である。コーシー＝シュワルツの不等式より <InlineMath math="|\nabla f \cdot \boldsymbol{u}| \leq \|\nabla f\|\|\boldsymbol{u}\| = \|\nabla f\|" /> であり、等号は <InlineMath math="\boldsymbol{u}" /> が <InlineMath math="\nabla f" /> の（正または負の）スカラー倍のとき、すなわち <InlineMath math="\boldsymbol{u} = \pm\dfrac{\nabla f}{\|\nabla f\|}" /> のときに限り成り立つ。このとき <InlineMath math="D_{\boldsymbol{u}}f = \pm\|\nabla f\|" /> である。<InlineMath math="\boldsymbol{u} \perp \nabla f" /> ならば内積が <InlineMath math="0" /> であるから <InlineMath math="D_{\boldsymbol{u}}f = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な関数で、最大増加方向を求めてみます。
            </p>

            <ContentBox type="example" title="Example 4.4-3 (最大増加方向の計算)">
                <p><InlineMath math="f(x,y) = x^2 + y^2" /> の <InlineMath math="(1, 2)" /> における勾配は <InlineMath math="(2, 4)" /> であり、最大増加方向は <InlineMath math="\dfrac{1}{\sqrt{5}}(1, 2)" />、そのときの方向微分は <InlineMath math="\|\nabla f\| = 2\sqrt{5}" /> である。等高線 <InlineMath math="x^2 + y^2 = 5" /> の接線方向 <InlineMath math="\dfrac{1}{\sqrt{5}}(2, -1)" /> では方向微分が <InlineMath math="0" /> となる。</p>
            </ContentBox>

            <p>
                これで、多変数微分の概念の関係が整理できます。
            </p>

            <ContentBox type="remark" title="多変数微分の概念の全体像">
                <p className="leading-relaxed">
                    本章の結果を踏まえ、概念の包含関係を完成させましょう。
                </p>
                <BlockMath math="C^1 {\text{ 級（偏導関数が連続）}} \underset{\text{Thm 4.4-1}}{\implies} \text{全微分可能} \\ \quad \underset{\text{Prop 4.3-1}}{\implies} \text{連続かつ偏微分可能} \underset{\text{Ex 4.2-1}}{\implies} \text{偏微分可能}" />
                <p className="leading-relaxed mt-2">
                    各矢印の逆は成り立ちません。実用上は、ほとんどの関数は <InlineMath math="C^1" /> 級であるため、
                    「偏導関数が連続かを確認すれば全微分可能性が保証される」という Theorem 4.4-1 が最も頻繁に使われます。
                </p>
                <p className="leading-relaxed mt-2">
                    この定理は、<strong>多変数の連鎖律</strong>（合成関数の微分）や<strong>逆関数定理</strong>、<strong>陰関数定理</strong>などの高度な結果の土台となる、
                    多変数微分積分学の基盤定理です。
                </p>
            </ContentBox>



            <p>
                最後に、勾配と等高線の関係を、ここまでの結果から整理しておきます。
            </p>

            <ContentBox type="remark" title="勾配は等高線に直交する">
                <p>Theorem 4.4-2 は、<InlineMath math="f" /> が最も増加しない方向（方向微分が <InlineMath math="0" /> となる方向）が <InlineMath math="\nabla f" /> に直交する方向であることを示しています。等高線に沿って動くと <InlineMath math="f" /> は変化しないので、等高線の接線方向は <InlineMath math="\nabla f" /> に直交します。この性質は、Chapter 7 のラグランジュの未定乗数法（条件付き極値）や、Chapter 8 の接線・接平面の計算の基礎になります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「全微分可能性の判定条件」について見てきました。最後に、要点をまとめておきます。次の第5章では「合成関数の微分」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>偏導関数が連続（<InlineMath math="C^1" /> 級）ならば全微分可能である（Theorem 4.4-1）。</li>
                    <li>証明の鍵は「中間点を経由して増分を分解し、各方向に平均値定理を適用する」という手法である。</li>
                    <li>概念の階層：<InlineMath math="C^1" /> 級 ⇒ 全微分可能 ⇒ 連続 & 偏微分可能 ⇒ 偏微分可能。各逆は不成立。</li>
                    <li>この定理は多変数の連鎖律、逆関数定理、陰関数定理の基盤となる。</li>
                    <li>全微分可能な関数では、勾配の方向が最も速く増加する方向であり、等高線の接線方向と直交する（Theorem 4.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
