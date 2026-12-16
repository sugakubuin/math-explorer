import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function TotalDifferential() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                偏微分は「ある1つの変数だけを動かしたときの変化」を見ました。
                しかし、関数全体としての連続性や微分可能性を捉えるためには、<strong>「すべての変数を同時に少しずつ動かしたときの総合的な変化」</strong>を評価する必要があります。これを<strong>全微分</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 全微分の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">全微分可能性と全微分</h2>

            <p>
                1変数関数の微分が「曲線を接線で一次近似できること」を意味したように、2変数関数の全微分可能であるということは「曲面を接平面で一次近似できること」を意味します。
            </p>

            <p className="leading-relaxed">偏微分ができるというだけでは、実は不十分です。偏微分は、軸に平行な2方向の変化しか見ていないからです。斜めの方向でのふるまいまで含めて、1次式でよく近似できることを要求するのが、次の定義です。</p>

            <ContentBox type="definition" title="Definition 5.3-1 （全微分可能性）">
                <p>
                    2変数関数 <InlineMath math="z = f(x, y)" /> について、独立変数 <InlineMath math="x, y" /> の微小な増分をそれぞれ <InlineMath math="\Delta x, \Delta y" /> とし、
                    関数の増分を <InlineMath math="\Delta z = f(x+\Delta x, y+\Delta y) - f(x, y)" /> とする。
                </p>
                <p className="mt-2">
                    この <InlineMath math="\Delta z" /> が、定数 <InlineMath math="A, B" /> を用いて次のように表せるとする：
                </p>
                <BlockMath math="\begin{aligned} \Delta z &= A\Delta x + B\Delta y + \varepsilon \rho, \\ \rho &= \sqrt{(\Delta x)^2 + (\Delta y)^2} \end{aligned}" />
                <p>
                    ここで <InlineMath math="\varepsilon" /> は <InlineMath math="\Delta x, \Delta y" /> によって決まる量（<InlineMath math="\rho = 0" /> のときは <InlineMath math="\varepsilon = 0" /> とする）である。
                    <InlineMath math="(\Delta x, \Delta y) \to (0, 0)" /> のとき <InlineMath math="\varepsilon \to 0" /> となるならば、
                    関数 <InlineMath math="f" /> は点 <InlineMath math="(x, y)" /> において<strong>全微分可能</strong>（ぜんびぶんかのう、Differentiable）であるという。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 （全微分可能性の確認）">
                <p>
                    <InlineMath math="f(x, y) = xy" /> とすると
                </p>
                <BlockMath math="\begin{aligned} \Delta z &= (x + \Delta x)(y + \Delta y) - xy \\ &= y\Delta x + x\Delta y + \Delta x \Delta y \end{aligned}" />
                <p>
                    である。<InlineMath math="A = y" />、<InlineMath math="B = x" />、<InlineMath math="\varepsilon = \Delta x \Delta y / \rho" /> とおくと、<InlineMath math="|\Delta x \Delta y| \leq \rho^2 / 2" /> より <InlineMath math="|\varepsilon| \leq \rho / 2 \to 0" /> となる。よって <InlineMath math="f" /> はすべての点で全微分可能である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この例では <InlineMath math="A = y = f_x" />、<InlineMath math="B = x = f_y" /> となっていました。これは偶然ではありません。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 （全微分可能な関数の性質）">
                <p>
                    <InlineMath math="f(x, y)" /> が点 <InlineMath math="(x, y)" /> で全微分可能ならば、<InlineMath math="f" /> はその点で連続であり、偏微分可能で、次が成り立つ。
                </p>
                <BlockMath math="A = f_x(x, y), \quad B = f_y(x, y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="(\Delta x, \Delta y) \to (0, 0)" /> のとき、<InlineMath math="A\Delta x + B\Delta y + \varepsilon\rho \to 0" /> なので <InlineMath math="\Delta z \to 0" /> であり、<InlineMath math="f" /> は連続である。
                    次に <InlineMath math="\Delta y = 0" /> とすると <InlineMath math="\rho = |\Delta x|" /> なので
                </p>
                <BlockMath math="\frac{f(x + \Delta x, y) - f(x, y)}{\Delta x} = A + \varepsilon \frac{|\Delta x|}{\Delta x}" />
                <p>
                    となる。<InlineMath math="|\Delta x|/\Delta x = \pm 1" /> で <InlineMath math="\varepsilon \to 0" /> なので、右辺は <InlineMath math="A" /> に近づき、<InlineMath math="f_x(x, y) = A" /> である。<InlineMath math="\Delta x = 0" /> として同様に <InlineMath math="f_y(x, y) = B" /> を得る。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">§5.2 の Remark で見た関数 <InlineMath math="g" /> は偏微分可能ですが、原点で連続でないので、この命題より全微分可能ではありません。全微分可能のとき、増分のうち1次式の部分に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 5.3-2 （全微分）">
                <p>
                    関数 <InlineMath math="z = f(x, y)" /> が全微分可能であるとき、増分 <InlineMath math="\Delta x, \Delta y" /> を <InlineMath math="dx, dy" /> と書いて、1次式の部分
                </p>
                <BlockMath math="dz = f_x(x,y)\,dx + f_y(x,y)\,dy" />
                <p>
                    （または <InlineMath math="\displaystyle dz = \frac{\partial f}{\partial x} dx + \frac{\partial f}{\partial y} dy" />）を <InlineMath math="z" /> の<strong>全微分 (Total differential)</strong> という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 （全微分の計算）">
                <p>
                    <InlineMath math="z = xy" /> の全微分は <InlineMath math="dz = y\,dx + x\,dy" /> である。<InlineMath math="z = x^2 + y^3" /> の全微分は <InlineMath math="dz = 2x\,dx + 3y^2\,dy" /> である。
                    例えば <InlineMath math="z = xy" /> で <InlineMath math="(x, y) = (2, 3)" />、<InlineMath math="dx = 0.1" />、<InlineMath math="dy = -0.1" /> なら <InlineMath math="dz = 0.3 - 0.2 = 0.1" /> であり、実際の増分 <InlineMath math="\Delta z = 2.1 \cdot 2.9 - 6 = 0.09" /> に近い。
                </p>
            </ContentBox>

            <p className="leading-relaxed">全微分の式は、<InlineMath math="x" /> の変化による寄与と、<InlineMath math="y" /> の変化による寄与を足した形をしています。2つの変化が小さければ、互いの影響（例では <InlineMath math="\Delta x \Delta y = -0.01" />）は無視できる、という意味に読めます。</p>

            <ContentBox type="remark" title="全微分による誤差の見積もり">
                <p>
                    全微分は、測定値の誤差が計算結果にどれくらい影響するかを見積もるのに使えます。
                    例えば長方形の縦 <InlineMath math="x = 10" />、横 <InlineMath math="y = 20" /> を測ったとき、それぞれ最大 <InlineMath math="0.1" />、<InlineMath math="0.2" /> の誤差があるとします。面積 <InlineMath math="S = xy" /> の誤差は、およそ
                </p>
                <BlockMath math="\begin{aligned} |dS| &\leq |y|\,|dx| + |x|\,|dy| \\ &= 20 \cdot 0.1 + 10 \cdot 0.2 = 4 \end{aligned}" />
                <p>
                    以内と見積もれます。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 全微分可能性の条件
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">全微分可能であるための条件</h2>

            <p>
                「全微分可能である」ことの定義式を直接確認するのは大変です。
                しかし、ほとんどの実用的な関数については、より簡単な「偏微分が連続である」という条件で済みます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 （偏微分が連続ならば全微分可能）">
                <p>
                    関数 <InlineMath math="f(x, y)" /> の偏導関数 <InlineMath math="f_x, f_y" /> が点 <InlineMath math="(a, b)" /> の近くで存在し、<InlineMath math="(a, b)" /> で連続であるならば、
                    <InlineMath math="f(x, y)" /> は点 <InlineMath math="(a, b)" /> において全微分可能である。
                    特に、<InlineMath math="f_x, f_y" /> が存在して連続な関数（<strong><InlineMath math="C^1" /> 級</strong>の関数）は、すべての点で全微分可能である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    増分 <InlineMath math="\Delta z" /> を、<InlineMath math="x" /> だけ動かした部分と <InlineMath math="y" /> だけ動かした部分に分ける。
                </p>
                <BlockMath math="\begin{aligned} \Delta z &= \{ f(a+\Delta x, b+\Delta y) - f(a, b+\Delta y) \} \\ &\quad + \{ f(a, b+\Delta y) - f(a, b) \} \end{aligned}" />
                <p>
                    それぞれの中かっこに1変数の平均値の定理（Theorem 2.7-2）を使うと、<InlineMath math="a" /> と <InlineMath math="a + \Delta x" /> の間の <InlineMath math="s" />、<InlineMath math="b" /> と <InlineMath math="b + \Delta y" /> の間の <InlineMath math="t" /> があって
                </p>
                <BlockMath math="\Delta z = f_x(s, b+\Delta y) \Delta x + f_y(a, t) \Delta y" />
                <p>
                    となる。<InlineMath math="\eta_1 = f_x(s, b+\Delta y) - f_x(a, b)" />、<InlineMath math="\eta_2 = f_y(a, t) - f_y(a, b)" /> とおくと
                </p>
                <BlockMath math="\Delta z = f_x(a,b)\Delta x + f_y(a,b)\Delta y + \eta_1 \Delta x + \eta_2 \Delta y" />
                <p>
                    であり、<InlineMath math="|\Delta x|, |\Delta y| \leq \rho" /> より <InlineMath math="|\eta_1 \Delta x + \eta_2 \Delta y| \leq (|\eta_1| + |\eta_2|)\rho" /> である。
                    <InlineMath math="(\Delta x, \Delta y) \to (0, 0)" /> のとき <InlineMath math="(s, b+\Delta y)" /> と <InlineMath math="(a, t)" /> は <InlineMath math="(a, b)" /> に近づくので、<InlineMath math="f_x, f_y" /> の連続性より <InlineMath math="\eta_1, \eta_2 \to 0" /> である。よって <InlineMath math="\varepsilon = (\eta_1 \Delta x + \eta_2 \Delta y)/\rho \to 0" /> となり、全微分可能である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 接平面と線形近似
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">接平面と線形近似</h2>

            <p>
                全微分可能であるということは、ある点のまわりの曲面のごく一部を「平らな平面（接平面）」とみなせるということです。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-2 （接平面の方程式と線形近似）">
                <p>
                    <InlineMath math="f(x, y)" /> が点 <InlineMath math="(a, b)" /> で全微分可能であるとき、平面
                </p>
                <BlockMath math="z - f(a,b) = f_x(a,b)(x-a) + f_y(a,b)(y-b)" />
                <p>
                    を、曲面 <InlineMath math="z = f(x, y)" /> の点 <InlineMath math="(a, b, f(a,b))" /> における<strong>接平面</strong>という。このとき、<InlineMath math="\rho = \sqrt{(x-a)^2 + (y-b)^2}" /> として
                </p>
                <BlockMath math="\begin{aligned} f(x,y) &= f(a,b) + f_x(a,b)(x-a) \\ &\quad + f_y(a,b)(y-b) + \varepsilon \rho \end{aligned}" />
                <p>
                    と書け、<InlineMath math="(x, y) \to (a, b)" /> のとき <InlineMath math="\varepsilon \to 0" /> となる。つまり、<InlineMath math="(a, b)" /> の近くで、<InlineMath math="f(x, y)" /> は接平面の1次式で近似される（<strong>線形近似</strong>）。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    Definition 5.3-1 で <InlineMath math="\Delta x = x - a" />、<InlineMath math="\Delta y = y - b" /> とおき、前に示した命題（全微分可能な関数の性質）により <InlineMath math="A = f_x(a, b)" />、<InlineMath math="B = f_y(a, b)" /> とすればよい。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1変数関数の接線による近似 <InlineMath math="f(x) \approx f(a) + f'(a)(x-a)" /> と同じ形をしています。接平面の式で <InlineMath math="x - a, y - b, z - f(a,b)" /> を <InlineMath math="dx, dy, dz" /> と書けば、全微分の式 <InlineMath math="dz = f_x dx + f_y dy" /> になります。具体的な数値で、近似の精度を確かめます。</p>

            <ContentBox type="example" title="Example 5.3-3 （近似計算）">
                <p>
                    <InlineMath math="\sqrt{(3.02)^2 + (3.97)^2}" /> の近似値を、接平面を用いた線形近似により求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    関数を <InlineMath math="f(x,y) = \sqrt{x^2+y^2}" /> とおき、基準点 <InlineMath math="(a,b) = (3,4)" /> の周りで線形近似する。<br />
                    このとき <InlineMath math="f(3,4) = \sqrt{9+16} = 5" />。
                </p>
                <p>
                    偏導関数を計算する：<br />
                    <InlineMath math="\displaystyle f_x(x,y) = \frac{x}{\sqrt{x^2+y^2}} \implies f_x(3,4) = \frac{3}{5}" /><br />
                    <InlineMath math="\displaystyle f_y(x,y) = \frac{y}{\sqrt{x^2+y^2}} \implies f_y(3,4) = \frac{4}{5}" />
                </p>
                <p>線形近似の式に代入する：</p>
                <BlockMath math="\begin{aligned} f(3.02, 3.97) &\approx f(3,4) + f_x(3,4)(3.02-3) \\ &\qquad + f_y(3,4)(3.97-4) \\ &= 5 + \frac{3}{5}(0.02) + \frac{4}{5}(-0.03) \\ &= 5 + 0.6(0.02) + 0.8(-0.03) \\ &= 5 + 0.012 - 0.024 = 4.988 \end{aligned}" />
                <p>
                    電卓で計算した値 <InlineMath math="4.98811\cdots" /> に近いことがわかる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この例では、値が簡単に分かる点を基準に選び、そこからのずれを1次式で見積もりました。ずれが小さいほど、近似は正確になります。根号の計算を、掛け算と足し算に置き換えたことになります。</p>

            <Figure label="Figure 5.3-1" caption={<>曲面 <InlineMath math="z=\sqrt{x^2+y^2}" /> の点 <InlineMath math="(3,4,5)" /> における接平面。接点の近くでは、曲面は接平面でよく近似される。</>}>
                <Fig5_3_1 />
            </Figure>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2変数を同時に動かしたときの微小な変化量 <InlineMath math="f_x dx + f_y dy" /> を<strong>全微分</strong>という（Definition 5.3-2）。</li>
                    <li>全微分可能なら連続で偏微分可能である。逆に、偏導関数が連続なら全微分可能である（Theorem 5.3-1）。</li>
                    <li>全微分は曲面を「接平面」で<strong>1次近似</strong>することに対応する（Proposition 5.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
