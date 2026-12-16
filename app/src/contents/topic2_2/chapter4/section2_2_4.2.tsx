import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function PartialDirectionalDerivatives() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で多変数関数の極限と連続性を定義しました。
                次なる問題は「多変数関数の微分とは何か」です。
                1変数では微分係数 <InlineMath math="f'(a)" /> がただ一つ定まりましたが、
                多変数では「どの方向に沿って変化率を見るか」によって異なる微分が定義されます。
                本節ではまず<strong>偏微分</strong>と<strong>方向微分</strong>を定義し、
                それらだけでは「関数の良さ」を保証するのに不十分であることを反例で確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">偏導関数の定義</h2>

            <p>
                多変数関数の変化を調べる最初の一歩は、変数を一つだけ動かし、他を固定して1変数関数として微分することです。これにより、各座標軸の方向への変化率が得られます。この考えにもとづいて、偏導関数を次のように定義します。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (偏導関数)">
                <p className="leading-relaxed">
                    2変数関数 <InlineMath math="f(x, y)" /> の点 <InlineMath math="(a, b)" /> における <InlineMath math="x" /> に関する<b>偏導関数</b>（偏微分）を
                </p>
                <BlockMath math="\frac{\partial f}{\partial x}(a, b) = \lim_{h \to 0} \frac{f(a + h, b) - f(a, b)}{h}" />
                <p className="leading-relaxed">
                    と定義する。同様に、<InlineMath math="y" /> に関する偏導関数を
                </p>
                <BlockMath math="\frac{\partial f}{\partial y}(a, b) = \lim_{h \to 0} \frac{f(a, b + h) - f(a, b)}{h}" />
                <p className="leading-relaxed">
                    と定義する。これらはそれぞれ、他の変数を固定して1変数関数と見たときの通常の微分係数に他ならない。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (偏導関数の計算)">
                <p><InlineMath math="f(x,y) = x^2y + \sin(xy)" /> では、<InlineMath math="y" /> を定数とみなして <InlineMath math="x" /> で微分すると <InlineMath math="f_x = 2xy + y\cos(xy)" />、<InlineMath math="x" /> を定数とみなして <InlineMath math="y" /> で微分すると <InlineMath math="f_y = x^2 + x\cos(xy)" /> である。点 <InlineMath math="(1, 0)" /> では <InlineMath math="f_x(1, 0) = 0" />、<InlineMath math="f_y(1, 0) = 1 + 1 = 2" /> である。</p>
            </ContentBox>

            <p>
                偏微分は「座標軸方向の変化率」です。
                <InlineMath math="\frac{\partial f}{\partial x}" /> は <InlineMath math="y" /> を固定して <InlineMath math="x" /> 方向だけを見た変化率であり、
                1変数の微分の自然な拡張です。
                しかし、座標軸以外の方向の変化率も考えたくなります。それが方向微分です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方向微分</h2>

            <p>
                偏微分が測るのは座標軸の方向への変化率だけです。しかし実際には、任意の方向への変化率が知りたい場面も多くあります。そこで、単位ベクトルで指定した方向への変化率を、次のように定めます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-2 (方向微分)">
                <p className="leading-relaxed">
                    単位ベクトル <InlineMath math="\boldsymbol{u} = (u_1, u_2)" /> （<InlineMath math="|\boldsymbol{u}| = 1" />）の方向への
                    <InlineMath math="f" /> の点 <InlineMath math="(a, b)" /> における<b>方向微分</b>を
                </p>
                <BlockMath math="D_{\boldsymbol{u}} f(a, b) = \lim_{t \to 0} \frac{f(a + tu_1, \, b + tu_2) - f(a, b)}{t}" />
                <p className="leading-relaxed">
                    と定義する。
                </p>
                <p className="leading-relaxed mt-2">
                    偏導関数は方向微分の特殊な場合であり、
                    <InlineMath math="\boldsymbol{u} = (1, 0)" /> のとき <InlineMath math="D_{\boldsymbol{u}} f = \frac{\partial f}{\partial x}" />、
                    <InlineMath math="\boldsymbol{u} = (0, 1)" /> のとき <InlineMath math="D_{\boldsymbol{u}} f = \frac{\partial f}{\partial y}" /> となる。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (方向微分の計算)">
                <p><InlineMath math="f(x,y) = x^2 + xy" /> の点 <InlineMath math="(1, 1)" /> での <InlineMath math="\boldsymbol{u} = \left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)" /> 方向の方向微分を、定義に従って求める。<InlineMath math="f\left(1 + \dfrac{t}{\sqrt{2}}, 1 + \dfrac{t}{\sqrt{2}}\right) = 2\left(1 + \dfrac{t}{\sqrt{2}}\right)^2" /> であるから、<InlineMath math="\dfrac{d}{dt}" /> を <InlineMath math="t = 0" /> で評価して <InlineMath math="D_{\boldsymbol{u}}f(1,1) = 2 \cdot 2 \cdot \dfrac{1}{\sqrt{2}} = 2\sqrt{2}" /> を得る。</p>
            </ContentBox>

            <p>
                直感的には、偏微分が「x 方向の傾き」と「y 方向の傾き」であるのに対し、
                方向微分は「任意の方向への傾き」です。
                しかし、<strong>すべての方向微分が存在しても、関数が連続であるとは限りません</strong>。
                次の驚くべき反例がこのことを示しています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">偏微分可能だが連続でない例</h2>

            <ContentBox type="example" title="Example 4.2-3 (偏微分可能だが原点で連続でない関数の例)">
                <p className="leading-relaxed">
                    次の関数を考える。
                </p>
                <BlockMath math="f(x, y) = \begin{cases} \dfrac{x^2 y}{x^4 + y^2} & (x, y) \neq (0, 0) \\ 0 & (x, y) = (0, 0) \end{cases}" />
                <p className="leading-relaxed mt-2">
                    <strong>偏微分の存在：</strong>
                </p>
                <BlockMath math="\frac{\partial f}{\partial x}(0, 0) = \lim_{h \to 0} \frac{f(h, 0) - f(0, 0)}{h} = \lim_{h \to 0} \frac{0}{h} = 0" />
                <BlockMath math="\frac{\partial f}{\partial y}(0, 0) = \lim_{h \to 0} \frac{f(0, h) - f(0, 0)}{h} = \lim_{h \to 0} \frac{0}{h} = 0" />
                <p className="leading-relaxed">
                    両方の偏導関数が存在し、値は <InlineMath math="0" /> である。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>連続性の不成立：</strong> 経路 <InlineMath math="y = x^2" /> に沿って原点に近づくと、
                </p>
                <BlockMath math="f(x, x^2) = \frac{x^2 \cdot x^2}{x^4 + x^4} = \frac{x^4}{2x^4} = \frac{1}{2}" />
                <p className="leading-relaxed">
                    一方 <InlineMath math="f(0, 0) = 0" /> であるから、<InlineMath math="f" /> は原点で連続ではない。
                </p>
                <p className="leading-relaxed mt-2">
                    この例は衝撃的である。1変数では「微分可能ならば連続」が成り立ちましたが（Theorem 1.4-1）、
                    多変数では<strong>偏微分可能であっても連続性すら保証されない</strong>のである。
                    この事実こそ、次節で「全微分可能性」というより強い概念を導入する動機となる。
                </p>
            </ContentBox>

            <p>
                偏微分は各座標軸方向の情報しか持たず、関数の「全方向の振る舞い」を制御するには力不足です。
                これに対し、偏導関数を1つのベクトルにまとめたものが勾配ベクトルです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">勾配ベクトル</h2>

            <p>
                各座標軸方向の変化率である偏導関数は、まとめてひとつのベクトルとして扱うと、方向微分や関数の増加する向きを統一的に述べることができます。このベクトルを勾配ベクトルと呼びます。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.2-3 (勾配ベクトル <InlineMath math="\nabla f" />)</span>}>
                <p className="leading-relaxed">
                    2変数関数 <InlineMath math="f(x, y)" /> が偏微分可能であるとき、偏導関数を成分とするベクトル
                </p>
                <BlockMath math="\nabla f(a, b) = \left( \frac{\partial f}{\partial x}(a, b), \, \frac{\partial f}{\partial y}(a, b) \right)" />
                <p className="leading-relaxed">
                    を <InlineMath math="f" /> の点 <InlineMath math="(a, b)" /> における<b>勾配</b>（gradient）と呼ぶ。
                    <InlineMath math="\nabla" /> は「ナブラ」と読む。
                </p>
                <p className="leading-relaxed mt-2">
                    もし <InlineMath math="f" /> が全微分可能（次節で定義）であれば、方向微分は勾配との内積で表される：
                </p>
                <BlockMath math="D_{\boldsymbol{u}} f(a, b) = \nabla f(a, b) \cdot \boldsymbol{u}" />
                <p className="leading-relaxed">
                    この公式から、勾配 <InlineMath math="\nabla f" /> の方向が <InlineMath math="f" /> の値が最も急激に増加する方向であることがわかる
                    （コーシー＝シュワルツの不等式より、内積は <InlineMath math="\boldsymbol{u}" /> が <InlineMath math="\nabla f" /> と同じ方向のとき最大）。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-4 (勾配の計算)">
                <p><InlineMath math="f(x,y) = x^2 + 3y^2" /> の点 <InlineMath math="(1, 1)" /> における勾配は <InlineMath math="\nabla f(1,1) = (2, 6)" /> である。<InlineMath math="f" /> の点 <InlineMath math="(1,1)" /> を通る等高線 <InlineMath math="x^2 + 3y^2 = 4" /> では、両辺を <InlineMath math="x" /> で微分して <InlineMath math="2x + 6yy' = 0" /> より、接線の傾きは <InlineMath math="y' = -\dfrac{x}{3y} = -\dfrac{1}{3}" /> であり、方向ベクトル <InlineMath math="(3, -1)" /> は <InlineMath math="\nabla f = (2, 6)" /> と内積 <InlineMath math="6 - 6 = 0" /> をもつ。すなわち勾配は等高線に直交している。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="f=x^2+3y^2" /> の点 <InlineMath math="(1,1)" /> における勾配 <InlineMath math="\nabla f=(2,6)" /> は、等高線 <InlineMath math="f=4" /> の接線に垂直である。</>}>
                <Fig4_2_1 />
            </Figure>

            <p>
                勾配の幾何学的な意味は、まだ全微分可能性という条件のもとで正当化されていないので、後で戻って確認します。
            </p>



            <ContentBox type="remark" title="偏微分だけでは足りない理由">
                <p>偏導関数は座標軸方向の情報しかもたないため、斜めの方向の挙動を制御できません。Example 4.2-1 のように、座標軸方向の変化率が存在しても、原点を斜めに横切る経路上では関数が飛んでしまうことがあります。次節の全微分可能性は、すべての方向の挙動を一度に制御する概念であり、勾配と方向微分の関係式 <InlineMath math="D_{\boldsymbol{u}}f = \nabla f \cdot \boldsymbol{u}" /> は、その条件のもとでの定理として Theorem 4.4-2 で最大増加方向と結びつけて証明されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「偏微分と方向微分」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「全微分可能性の定義」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>偏微分は「他の変数を固定して1変数と見た微分」であり、方向微分は「任意方向への変化率」である。</li>
                    <li>偏微分可能であっても連続性は保証されない（Example 4.2-3）。1変数との決定的な違いである。</li>
                    <li>勾配ベクトル <InlineMath math="\nabla f" /> は偏導関数をまとめたベクトルであり、<InlineMath math="f" /> が最も急に増加する方向を向く。</li>
                    <li>これらの不十分さが、次節の「全微分可能性」を導入する動機となる。</li>
                    <li>勾配は等高線に直交する方向を向く。この関係式の厳密な意味づけは Theorem 4.4-2 で与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
