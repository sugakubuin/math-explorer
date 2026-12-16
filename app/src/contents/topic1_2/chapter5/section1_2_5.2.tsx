import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function PartialDerivatives() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                多変数関数は「どの方向に動くか」によって関数値の変化（傾き）が異なります。
                そこで、一度にあらゆる方向を考えるのではなく、<strong>「ある1つの変数だけを動かし、他の変数は固定（定数扱い）する」</strong>ことで変化率を取り出す微分操作を考えます。これを<strong>偏微分</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 偏導関数の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">偏導関数の定義</h2>

            <p>
                幾何学的には、曲面 <InlineMath math="z = f(x, y)" /> を <InlineMath math="y" /> が一定（つまり <InlineMath math="x" /> 軸と平行な平面）で切断した切り口の曲線の「接線の傾き」を求める操作です。
            </p>

            <p className="leading-relaxed">新しい計算の技術は要りません。動かさない変数を、定数だと思って扱えば、1変数の微分の公式がそのまま使えます。記号を <InlineMath math="d" /> ではなく <InlineMath math="\partial" /> にするのは、ほかの変数を固定して微分していることを区別するためです。</p>

            <ContentBox type="definition" title="Definition 5.2-1 （偏導関数 / Partial Derivative）">
                <p>
                    2変数関数 <InlineMath math="z = f(x, y)" /> について、<InlineMath math="y" /> を定数とみなして <InlineMath math="x" /> だけで微分したものを、<InlineMath math="f" /> の <strong><InlineMath math="x" /> に関する偏導関数</strong> といい、以下のように表す：
                </p>
                <BlockMath math="\begin{aligned} \frac{\partial z}{\partial x} &= \frac{\partial f}{\partial x} = f_x(x,y) \\ &= \lim_{h \to 0} \frac{f(x+h, y) - f(x, y)}{h} \end{aligned}" />
                <p className="mt-4">
                    同様に、<InlineMath math="x" /> を定数とみなして <InlineMath math="y" /> だけで微分したものを、<InlineMath math="f" /> の <strong><InlineMath math="y" /> に関する偏導関数</strong> といい、以下のように表す：
                </p>
                <BlockMath math="\begin{aligned} \frac{\partial z}{\partial y} &= \frac{\partial f}{\partial y} = f_y(x,y) \\ &= \lim_{k \to 0} \frac{f(x, y+k) - f(x, y)}{k} \end{aligned}" />
                <p className="mt-2">
                    極限が存在するとき、<InlineMath math="f" /> はその点で <InlineMath math="x" />（または <InlineMath math="y" />）について<strong>偏微分可能</strong>であるという。偏導関数を求めることを<strong>偏微分</strong>（へんびぶん）するという。
                    記号 <InlineMath math="\partial" /> は「ラウンド」「パーシャル」「デル」などと読み、1変数の微分の記号 <InlineMath math="d" /> と区別する。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 （偏微分を計算する）">
                <p>
                    関数 <InlineMath math="f(x,y) = x^3 y^2 + \sin(xy)" /> の偏導関数 <InlineMath math="f_x, f_y" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>
                        <strong><InlineMath math="f_x" /> の計算：</strong> <InlineMath math="y" /> を定数とみなす。
                        <BlockMath math="\begin{aligned} \frac{\partial f}{\partial x} &= (x^3)' \cdot y^2 + \cos(xy) \cdot (xy)_x' \\ &= 3x^2 y^2 + y \cos(xy) \end{aligned}" />
                    </li>
                    <li>
                        <strong><InlineMath math="f_y" /> の計算：</strong> 今度は <InlineMath math="x" /> を定数とみなす。
                        <BlockMath math="\begin{aligned} \frac{\partial f}{\partial y} &= x^3 \cdot (y^2)' + \cos(xy) \cdot (xy)_y' \\ &= 2x^3 y + x \cos(xy) \end{aligned}" />
                    </li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">同じ関数でも、どの変数で微分するかによって、結果は違います。合成関数の形をしている項では、固定した変数が、内側の関数の導関数として外に出てくることに注意してください。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 高階偏導関数とシュワルツの定理
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">高階偏導関数</h2>

            <p>
                1変数のときと同様に、偏導関数をさらに偏微分することで、高階の偏導関数が得られます。
                ただし、どの変数でどの順番で微分するかによって種類が増えます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-2 （高階偏導関数・混合偏導関数）">
                <p>
                    2変数関数 <InlineMath math="f(x, y)" /> の偏導関数 <InlineMath math="f_x, f_y" /> をさらに偏微分したものを、<strong>第2次偏導関数</strong>といい、4種類ある。
                </p>
                <div className="space-y-3 mt-2">
                    <div>
                        <InlineMath math="x" /> で2回偏微分：<br />
                        <BlockMath math="\displaystyle f_{xx} = \frac{\partial^2 f}{\partial x^2} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial x}\right)" />
                    </div>
                    <div>
                        <InlineMath math="y" /> で2回偏微分：<br />
                        <BlockMath math="\displaystyle f_{yy} = \frac{\partial^2 f}{\partial y^2} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial y}\right)" />
                    </div>
                    <div>
                        <InlineMath math="x" /> で偏微分してから <InlineMath math="y" /> で偏微分（混合偏導関数）：<br />
                        <BlockMath math="\displaystyle f_{xy} = \frac{\partial^2 f}{\partial y \partial x} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)" />
                    </div>
                    <div>
                        <InlineMath math="y" /> で偏微分してから <InlineMath math="x" /> で偏微分（混合偏導関数）：<br />
                        <BlockMath math="\displaystyle f_{yx} = \frac{\partial^2 f}{\partial x \partial y} = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial y}\right)" />
                    </div>
                </div>
                <p className="mt-2">同様に、3回以上偏微分したものも考え、まとめて<strong>高階偏導関数</strong>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 （第2次偏導関数の計算）">
                <p>
                    <InlineMath math="f(x, y) = x^2 y^3" /> とする。<InlineMath math="f_x = 2xy^3" />、<InlineMath math="f_y = 3x^2 y^2" /> なので
                </p>
                <BlockMath math="\begin{aligned} f_{xx} &= 2y^3, & f_{xy} &= 6xy^2, \\ f_{yx} &= 6xy^2, & f_{yy} &= 6x^2 y \end{aligned}" />
                <p>
                    である。添字は、左から順に微分する変数を表す。
                </p>
            </ContentBox>

            <p>
                上の例では <InlineMath math="f_{xy}" /> と <InlineMath math="f_{yx}" /> が一致しました。一見すると異なる関数になりそうですが、多くの関数では、微分の順序を交換できることが保証されています。
            </p>

            <p className="leading-relaxed">この保証には、条件が必要です。定理は、2つの混合偏導関数が連続であることを仮定しています。多項式や指数関数、三角関数を組み合わせた関数は、定義される範囲でこの条件を満たすので、通常の計算では順序を気にしなくてかまいません。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 （シュワルツの定理 / Schwarz's Theorem）">
                <p>
                    関数 <InlineMath math="f(x, y)" /> の偏導関数 <InlineMath math="f_x, f_y" /> と混合偏導関数 <InlineMath math="f_{xy}, f_{yx}" /> が点 <InlineMath math="(a, b)" /> の近くで存在し、<InlineMath math="f_{xy}" /> と <InlineMath math="f_{yx}" /> が <InlineMath math="(a, b)" /> で連続であるならば、次が成り立つ。
                </p>
                <BlockMath math="f_{xy}(a, b) = f_{yx}(a, b)" />
                <p>この定理は、クレローの定理やヤングの定理とも呼ばれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="h, k" /> を <InlineMath math="0" /> でない小さい数として、
                </p>
                <BlockMath math="\begin{aligned} \Delta &= f(a+h, b+k) - f(a+h, b) \\ &\quad - f(a, b+k) + f(a, b) \end{aligned}" />
                <p>
                    を2通りに計算する。まず <InlineMath math="\varphi(x) = f(x, b+k) - f(x, b)" /> とおくと <InlineMath math="\Delta = \varphi(a+h) - \varphi(a)" /> である。<InlineMath math="\varphi'(x) = f_x(x, b+k) - f_x(x, b)" /> なので、平均値の定理（Theorem 2.7-2）より <InlineMath math="a" /> と <InlineMath math="a+h" /> の間の <InlineMath math="s" /> があって
                </p>
                <BlockMath math="\Delta = h \{ f_x(s, b+k) - f_x(s, b) \}" />
                <p>
                    となる。右辺の中かっこを <InlineMath math="y" /> の関数 <InlineMath math="f_x(s, y)" /> の差とみて、もう一度平均値の定理を使うと、<InlineMath math="b" /> と <InlineMath math="b+k" /> の間の <InlineMath math="t" /> があって <InlineMath math="\Delta = hk f_{xy}(s, t)" /> となる。
                </p>
                <p>
                    同様に <InlineMath math="\psi(y) = f(a+h, y) - f(a, y)" /> とおいて <InlineMath math="y" />、<InlineMath math="x" /> の順に平均値の定理を使うと、<InlineMath math="a" /> と <InlineMath math="a+h" /> の間の <InlineMath math="s'" />、<InlineMath math="b" /> と <InlineMath math="b+k" /> の間の <InlineMath math="t'" /> があって <InlineMath math="\Delta = hk f_{yx}(s', t')" /> となる。よって
                </p>
                <BlockMath math="f_{xy}(s, t) = \frac{\Delta}{hk} = f_{yx}(s', t')" />
                <p>
                    である。<InlineMath math="h, k \to 0" /> とすると <InlineMath math="(s, t)" /> と <InlineMath math="(s', t')" /> はともに <InlineMath math="(a, b)" /> に近づくので、<InlineMath math="f_{xy}, f_{yx}" /> の連続性から <InlineMath math="f_{xy}(a, b) = f_{yx}(a, b)" /> を得る。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を具体的な関数で確かめてみます。</p>

            <ContentBox type="example" title="Example 5.2-3 （シュワルツの定理の確認）">
                <p>
                    <InlineMath math="f(x, y) = x^3 y^2" /> について <InlineMath math="f_{xy}" /> と <InlineMath math="f_{yx}" /> が一致することを確認せよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p><InlineMath math="x \to y" /> の順：</p>
                <BlockMath math="\begin{aligned} f_x &= 3x^2 y^2 \\ f_{xy} &= \frac{\partial}{\partial y}(3x^2 y^2) = 6x^2 y \end{aligned}" />
                <p><InlineMath math="y \to x" /> の順：</p>
                <BlockMath math="\begin{aligned} f_y &= 2x^3 y \\ f_{yx} &= \frac{\partial}{\partial x}(2x^3 y) = 6x^2 y \end{aligned}" />
                <p>確かに一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">順序を入れ替えられることは、計算の上でも役に立ちます。一方の順序では計算が長くなる場合に、簡単な方を先に微分すればよいからです。また、2通りの順序で計算して一致することを確かめれば、検算にもなります。</p>

            <p className="leading-relaxed">最後に、偏微分可能であることの意味について、1変数との違いを注意しておきます。</p>

            <ContentBox type="remark" title="偏微分可能でも連続とは限らない">
                <p>
                    1変数関数では、微分可能なら連続でした。2変数関数では、偏微分可能でも連続とは限りません。
                    例えば §5.1 の <InlineMath math="g(x, y) = \dfrac{xy}{x^2 + y^2}" />、<InlineMath math="g(0, 0) = 0" /> は、<InlineMath math="g(h, 0) = 0" />、<InlineMath math="g(0, k) = 0" /> なので <InlineMath math="g_x(0, 0) = g_y(0, 0) = 0" /> と偏微分可能ですが、原点で連続ではありません。
                    偏微分は軸の方向の変化しか見ていないためです。2変数の「微分可能性」は、次の節で学ぶ全微分で考えます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>他の変数を定数とみなして、1つの変数についてだけ微分する操作を<strong>偏微分</strong>という（Definition 5.2-1）。</li>
                    <li><InlineMath math="\partial" /> の記号を用いて表記し、微分する変数を明記する。</li>
                    <li>偏微分を繰り返したものを高階偏導関数といい、変数の順序が混ざっているものを混合偏導関数という（Definition 5.2-2）。</li>
                    <li>偏導関数が連続なら、微分の順序を変えても結果は同じになる（<strong>シュワルツの定理</strong>, Theorem 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
