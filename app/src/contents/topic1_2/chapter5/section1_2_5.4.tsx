import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function ChainRuleMultivariable() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                1変数関数の微分の計算において「合成関数の微分（連鎖律）」は非常に重要な公式でした。<br />
                多変数関数においても変数が他の変数（媒介変数）の関数になっているような「合成関数」を微分する場面が頻繁に現れます。
                本節では、多変数における<strong>複雑な変数の依存関係</strong>を整理しながら微分する<strong>連鎖律 (Chain Rule)</strong> について学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 多変数の連鎖律
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">合成関数の微分（連鎖律）</h2>

            <p className="leading-relaxed">変数の依存関係にはいくつかの型があります。ここでは、代表的な2つの型を、1つの定理にまとめて述べます。中間の変数が1つのパラメータで動く場合と、2つの変数で動く場合です。</p>
            <p className="leading-relaxed">式を覚えるには、依存関係をたどる図を考えると便利です。<InlineMath math="z" /> から目的の変数に至る道が複数あるので、それぞれの道に沿って導関数を掛け、すべての道について足し合わせます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 （多変数関数の連鎖律）">
                <p>
                    <strong>パターン1（1つのパラメータで動く）：</strong><br />
                    関数 <InlineMath math="z = f(x, y)" /> が全微分可能（例えば <InlineMath math="C^1" /> 級）で、<InlineMath math="x = x(t), y = y(t)" /> がともに <InlineMath math="t" /> の微分可能な関数であるとする。
                    このとき合成関数 <InlineMath math="z = f(x(t), y(t))" /> は <InlineMath math="t" /> について微分可能で、導関数は次で与えられる。
                </p>
                <BlockMath math="\frac{dz}{dt} = \frac{\partial z}{\partial x}\frac{dx}{dt} + \frac{\partial z}{\partial y}\frac{dy}{dt}" />

                <p className="mt-4">
                    <strong>パターン2（2つのパラメータで動く変数変換）：</strong><br />
                    関数 <InlineMath math="z = f(x, y)" /> が全微分可能で、<InlineMath math="x = x(u, v), y = y(u, v)" /> がともに <InlineMath math="u, v" /> について偏微分可能であるとする。
                    このとき合成関数 <InlineMath math="z = f(x(u,v), y(u,v))" /> の偏導関数は次で与えられる。
                </p>
                <BlockMath math="\frac{\partial z}{\partial u} = \frac{\partial z}{\partial x}\frac{\partial x}{\partial u} + \frac{\partial z}{\partial y}\frac{\partial y}{\partial u}" />
                <BlockMath math="\frac{\partial z}{\partial v} = \frac{\partial z}{\partial x}\frac{\partial x}{\partial v} + \frac{\partial z}{\partial y}\frac{\partial y}{\partial v}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    パターン1を示す。<InlineMath math="t" /> の増分 <InlineMath math="\Delta t \neq 0" /> に対し、<InlineMath math="\Delta x = x(t + \Delta t) - x(t)" />、<InlineMath math="\Delta y = y(t + \Delta t) - y(t)" /> とおく。全微分可能性（Definition 5.3-1）と、§5.3 の命題（<InlineMath math="A = f_x, B = f_y" />）より
                </p>
                <BlockMath math="\begin{aligned} \Delta z &= f_x \Delta x + f_y \Delta y + \varepsilon \rho, \\ \rho &= \sqrt{(\Delta x)^2 + (\Delta y)^2} \end{aligned}" />
                <p>
                    である。両辺を <InlineMath math="\Delta t" /> で割ると
                </p>
                <BlockMath math="\begin{aligned} \frac{\Delta z}{\Delta t} &= f_x \frac{\Delta x}{\Delta t} + f_y \frac{\Delta y}{\Delta t} \\ &\quad + \varepsilon \cdot \frac{\rho}{\Delta t} \end{aligned}" />
                <p>
                    となる。<InlineMath math="\Delta t \to 0" /> のとき、<InlineMath math="\Delta x/\Delta t \to dx/dt" />、<InlineMath math="\Delta y/\Delta t \to dy/dt" /> である。
                    また <InlineMath math="x(t), y(t)" /> は連続なので <InlineMath math="(\Delta x, \Delta y) \to (0, 0)" /> となり、<InlineMath math="\varepsilon \to 0" /> である。
                    さらに <InlineMath math="|\rho/\Delta t| = \sqrt{(\Delta x/\Delta t)^2 + (\Delta y/\Delta t)^2}" /> は有限の値に近づくので、最後の項は <InlineMath math="0" /> に近づく。よって主張の式を得る。
                </p>
                <p>
                    パターン2は、<InlineMath math="v" /> を固定して <InlineMath math="u" /> の関数とみればパターン1そのものであり、<InlineMath math="u" /> を固定した場合も同様である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な関数で、パターン1の公式を使ってみます。</p>

            <ContentBox type="example" title="Example 5.4-1 （連鎖律を用いた微分）">
                <p>
                    関数 <InlineMath math="z = x^2 y" /> において、<InlineMath math="x = \cos t, y = \sin t" /> であるとき、連鎖律を用いて <InlineMath math="\displaystyle \frac{dz}{dt}" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    偏微分および各変数の微分は以下のようになる：
                </p>
                <BlockMath math="\frac{\partial z}{\partial x} = 2xy, \quad \frac{\partial z}{\partial y} = x^2" />
                <BlockMath math="\frac{dx}{dt} = -\sin t, \quad \frac{dy}{dt} = \cos t" />
                <p>
                    パターン1の連鎖律の公式に代入すると：
                </p>
                <BlockMath math="\begin{aligned} \frac{dz}{dt} &= \frac{\partial z}{\partial x}\frac{dx}{dt} + \frac{\partial z}{\partial y}\frac{dy}{dt} \\ &= (2xy)(-\sin t) + (x^2)(\cos t) \\ &= -2x y \sin t + x^2 \cos t \end{aligned}" />
                <p>最後に <InlineMath math="x, y" /> を <InlineMath math="t" /> の式で置き換えると：</p>
                <BlockMath math="\frac{dz}{dt} = -2\cos t \sin^2 t + \cos^3 t" />
            </ContentBox>

            <p className="leading-relaxed">この例は、先に <InlineMath math="x" /> と <InlineMath math="y" /> を代入して <InlineMath math="t" /> だけの関数にしてから微分しても、同じ結果になります。連鎖律の利点は、代入した式が複雑になる場合や、<InlineMath math="z" /> の具体的な形が分からない場合にも使えることです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 変数変換と偏微分の変換則
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">変数変換による偏微分の変換則</h2>

            <p>
                連鎖律（パターン2）を応用することで、座標系（例えば直交座標から極座標へ）を変換した際に、微分演算子がどのように置き換わるかを知ることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 （極座標変換と偏微分の変換則）">
                <p>
                    直交座標 <InlineMath math="(x,y)" /> を極座標 <InlineMath math="(r, \theta)" /> に変数変換する：
                </p>
                <BlockMath math="x = r \cos \theta, \quad y = r \sin \theta" />
                <p>
                    任意の関数 <InlineMath math="z = f(x,y)" /> を <InlineMath math="r, \theta" /> で微分すると、
                </p>
                <BlockMath math="\frac{\partial z}{\partial r} = \cos\theta \frac{\partial z}{\partial x} + \sin\theta \frac{\partial z}{\partial y}" />
                <BlockMath math="\frac{\partial z}{\partial \theta} = -r\sin\theta \frac{\partial z}{\partial x} + r\cos\theta \frac{\partial z}{\partial y}" />
                <p>
                    ここで <InlineMath math="f" /> は全微分可能とする。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> の偏導関数は
                </p>
                <BlockMath math="\begin{aligned} \frac{\partial x}{\partial r} &= \cos\theta, & \frac{\partial y}{\partial r} &= \sin\theta, \\ \frac{\partial x}{\partial \theta} &= -r\sin\theta, & \frac{\partial y}{\partial \theta} &= r\cos\theta \end{aligned}" />
                <p>である。これを連鎖律（Theorem 5.4-1 のパターン2）に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">原点からの距離だけで決まる関数で、変換則を確かめてみます。</p>

            <ContentBox type="example" title="Example 5.4-2 （極座標での偏微分）">
                <p>
                    <InlineMath math="z = x^2 + y^2" /> とする。<InlineMath math="z_x = 2x" />、<InlineMath math="z_y = 2y" /> なので、Proposition 5.4-1 より
                </p>
                <BlockMath math="\begin{aligned} \frac{\partial z}{\partial r} &= \cos\theta \cdot 2r\cos\theta + \sin\theta \cdot 2r\sin\theta \\ &= 2r, \\ \frac{\partial z}{\partial \theta} &= -r\sin\theta \cdot 2r\cos\theta + r\cos\theta \cdot 2r\sin\theta \\ &= 0 \end{aligned}" />
                <p>
                    となる。<InlineMath math="z = r^2" /> を直接 <InlineMath math="r, \theta" /> で偏微分した結果と一致する。<InlineMath math="\partial z/\partial \theta = 0" /> は、原点を中心とする円の上で <InlineMath math="z" /> が一定であることを表す。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 陰関数の微分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">陰関数の微分（連鎖律の応用）</h2>

            <p>
                連鎖律を用いると、§2.3 で学んだ「陰関数 <InlineMath math="F(x,y) = 0" /> の微分」を、簡潔な公式として表せます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-2 （陰関数の微分公式）">
                <p>
                    <InlineMath math="F(x, y)" /> を <InlineMath math="C^1" /> 級の2変数関数とし、微分可能な関数 <InlineMath math="y = y(x)" /> が <InlineMath math="F(x, y(x)) = 0" /> をみたす（陰関数である）とする。
                    <InlineMath math="F_y(x, y(x)) \neq 0" /> となる点では、次が成り立つ。
                </p>
                <BlockMath math="\frac{dy}{dx} = -\frac{F_x(x,y)}{F_y(x,y)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    恒等式 <InlineMath math="F(x, y(x)) = 0" /> の両辺を <InlineMath math="x" /> で微分する。左辺は、<InlineMath math="x = x" />、<InlineMath math="y = y(x)" /> とした合成関数なので、連鎖律（Theorem 5.4-1 のパターン1、<InlineMath math="t = x" />）より
                </p>
                <BlockMath math="F_x \cdot 1 + F_y \cdot \frac{dy}{dx} = 0" />
                <p>
                    となる。<InlineMath math="F_y \neq 0" /> なので、<InlineMath math="\dfrac{dy}{dx} = -\dfrac{F_x}{F_y}" /> を得る。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円の方程式で、公式を確かめます。</p>

            <ContentBox type="example" title="Example 5.4-3 （陰関数の微分の計算）">
                <p>
                    円の方程式 <InlineMath math="F(x,y) = x^2 + y^2 - R^2 = 0" /> で定められる陰関数による導関数 <InlineMath math="y'" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    偏微分をそれぞれ計算する。<br />
                    <InlineMath math="F_x = 2x" />、<InlineMath math="F_y = 2y" />。<br />
                    公式に代入すると、
                </p>
                <BlockMath math="\frac{dy}{dx} = -\frac{2x}{2y} = -\frac{x}{y}" />
                <p>となり、1変数関数のときに合成関数の微分を使った計算結果と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この結果は、§2.3 で、方程式の両辺を <InlineMath math="x" /> で微分して求めたものと一致します。公式の形にしておくと、左辺の式の2つの偏導関数を計算するだけで、傾きが分かります。分母が <InlineMath math="0" /> になる点では、接線が縦になるため、公式は使えません。</p>

            <ContentBox type="remark" title="陰関数が存在するための条件">
                <p>
                    Proposition 5.4-2 は、陰関数 <InlineMath math="y(x)" /> があることを前提にしています。円 <InlineMath math="x^2 + y^2 = R^2" /> では、上半分 <InlineMath math="y = \sqrt{R^2 - x^2}" /> と下半分 <InlineMath math="y = -\sqrt{R^2 - x^2}" /> の2つの陰関数があり、<InlineMath math="(\pm R, 0)" /> の近くでは <InlineMath math="y" /> を <InlineMath math="x" /> の関数として表せません。そこはちょうど <InlineMath math="F_y = 2y = 0" /> となる点です。
                    一般に、<InlineMath math="F" /> が <InlineMath math="C^1" /> 級で、<InlineMath math="F(a, b) = 0" />、<InlineMath math="F_y(a, b) \neq 0" /> ならば、点 <InlineMath math="(a, b)" /> の近くで微分可能な陰関数 <InlineMath math="y = \varphi(x)" /> がただ1つ存在する、という<strong>陰関数定理</strong>が成り立ちます。その証明は微分積分学II で学びます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多変数関数の合成関数の微分は、<strong>経由するすべての変数の微分の積の和</strong>となる（連鎖律, Theorem 5.4-1）。</li>
                    <li>連鎖律を使って、直交座標から極座標等に変換したときの微分の置き換え式を導出できる（Proposition 5.4-1）。</li>
                    <li>陰関数 <InlineMath math="F(x,y)=0" /> の微分は、多変数の連鎖律を用いることで <InlineMath math="y' = -F_x / F_y" /> と簡潔に公式化できる（Proposition 5.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
