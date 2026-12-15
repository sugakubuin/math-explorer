import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4169 } from '../figures/Figures';

export default function EllipticCurveGroupLaw() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">1次式や2次式で定まる図形の有理点は、よく調べられています。次に現れるのが3次曲線です。3次曲線の中で特に重要な楕円曲線は、その上の点どうしを「足し合わせる」ことができるという、著しい性質をもっています。幾何の操作で群が現れることが、整数論と暗号の両方で大きな役割を果たします。</p>

            <p className="leading-relaxed">この節では、楕円曲線を定義し、加法の構成とその計算式を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイエルシュトラス方程式</h2>

            <p className="leading-relaxed">扱うのは、次の形の方程式で表される曲線です。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (楕円曲線)">
                <p><InlineMath math="K" /> を標数が <InlineMath math="2, 3" /> でない体とする。<InlineMath math="a, b \in K" /> が <InlineMath math="4a^3 + 27b^2 \neq 0" /> を満たすとき、方程式</p>
                <BlockMath math="y^2 = x^3 + a x + b" />
                <p className="mt-2">の解に、<b>無限遠点</b> <InlineMath math="O" /> を加えた集合を、<InlineMath math="K" /> 上の<b>楕円曲線</b>（elliptic curve）<InlineMath math="E" /> という。この形の方程式を<b>ワイエルシュトラス方程式</b>（Weierstrass equation）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (曲線の例)">
                <p><InlineMath math="y^2 = x^3 - x + 1" /> は <InlineMath math="4(-1)^3 + 27 = 23 \neq 0" /> だから楕円曲線である。点 <InlineMath math="(0, 1)" />、<InlineMath math="(1, 1)" />、<InlineMath math="(-1, 1)" /> などがのっている。</p>
            </ContentBox>

            <p className="leading-relaxed">条件 <InlineMath math="4a^3 + 27 b^2 \neq 0" /> は、曲線がとがったり、自分自身と交わったりしないことを保証します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (非特異性)">
                <p>次の3つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="4a^3 + 27b^2 = 0" /></p>
                <p className="mt-2">(2) <InlineMath math="f(x) = x^3 + ax + b" /> が代数閉包で重根をもつ。</p>
                <p className="mt-2">(3) 代数閉包に座標をもつ曲線上の点で、<InlineMath math="y^2 - f(x)" /> の2つの偏導関数がともに <InlineMath math="0" /> になるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> の重根は、<InlineMath math="f(r) = 0" /> と <InlineMath math="f'(r) = 3r^2 + a = 0" /> の共通根である。<InlineMath math="a = -3r^2" /> を <InlineMath math="f(r) = 0" /> に代入すると <InlineMath math="b = 2 r^3" /> となり、<InlineMath math="4a^3 + 27 b^2 = 0" /> である。逆に (1) なら、<InlineMath math="a = 0" /> では <InlineMath math="b = 0" /> で <InlineMath math="r = 0" />、<InlineMath math="a \neq 0" /> では <InlineMath math="r = -3b/(2a)" /> が共通根になる。</p>
                <p className="mt-2">偏導関数は <InlineMath math="2y" /> と <InlineMath math="-f'(x)" /> だから、ともに <InlineMath math="0" /> となる曲線上の点は、<InlineMath math="y = 0" /> で <InlineMath math="f(x) = f'(x) = 0" /> となる点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">幾何の言葉で述べた条件は、3次式の係数だけで判定できます。特異点がある曲線では、直線との交点の数え方が崩れるので、点の加法がそのままでは定義できません。条件を破る2つの例を見ておきます。</p>

            <ContentBox type="example" title="Example 5.1-2 (特異な曲線)">
                <p><InlineMath math="y^2 = x^3" /> は原点でとがり、<InlineMath math="y^2 = x^3 - 3x + 2 = (x-1)^2 (x+2)" /> は点 <InlineMath math="(1, 0)" /> で自分と交わる。どちらも <InlineMath math="4a^3 + 27b^2 = 0" /> で、楕円曲線でない。</p>
            </ContentBox>

            <p className="leading-relaxed">方程式の形が決まったので、次は点どうしの演算を定めます。2点を通る直線と曲線の交点を調べると、第3の点が自然に現れます。これを利用した操作が、群の構造を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加法と群構造</h2>

            <p className="leading-relaxed">3次曲線と直線は、重複を込めて3点で交わります。この性質から、2点を足す操作が定まります。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (点の加法)">
                <p>楕円曲線の2点 <InlineMath math="P, Q" /> に対し、直線 <InlineMath math="PQ" />（<InlineMath math="P = Q" /> のときは接線）が曲線と交わる第3の点を <InlineMath math="R" /> とし、<InlineMath math="R" /> を <InlineMath math="x" /> 軸で折り返した点を <InlineMath math="P + Q" /> と定める。<InlineMath math="O" /> は単位元とし、鉛直な直線は <InlineMath math="O" /> で交わるとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (2点の和)">
                <p><InlineMath math="y^2 = x^3 + 17" /> の <InlineMath math="P = (-2, 3)" />、<InlineMath math="Q = (-1, 4)" /> を足す。直線の傾きは <InlineMath math="1" /> で、第3の交点の <InlineMath math="x" /> 座標は <InlineMath math="1 - (-2) - (-1) = 4" /> である。直線上の <InlineMath math="y" /> 座標は <InlineMath math="9" /> だから、<InlineMath math="P + Q = (4, -9)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>曲線 <InlineMath math="y^2 = x^3 - x + 1" /> の上の加法。直線 <InlineMath math="PQ" /> の第3の交点 <InlineMath math="R" /> を折り返した点が <InlineMath math="P + Q" /> である。</>}>
                <Fig4169 />
            </Figure>

            <p className="leading-relaxed">一般の式は、根と係数の関係から得られます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (加法の公式)">
                <p><InlineMath math="P = (x_1, y_1)" />、<InlineMath math="Q = (x_2, y_2)" /> で <InlineMath math="P + Q \neq O" /> のとき、和 <InlineMath math="(x_3, y_3)" /> は次で与えられる。</p>
                <BlockMath math="\begin{aligned} x_3 &= \lambda^2 - x_1 - x_2, \\ y_3 &= \lambda (x_1 - x_3) - y_1 \end{aligned}" />
                <p className="mt-2">ここで <InlineMath math="\lambda" /> は、<InlineMath math="x_1 \neq x_2" /> なら <InlineMath math="(y_2 - y_1)/(x_2 - x_1)" />、<InlineMath math="P = Q" /> なら <InlineMath math="(3x_1^2 + a)/(2 y_1)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直線 <InlineMath math="y = \lambda (x - x_1) + y_1" /> を曲線の式に代入すると、<InlineMath math="x" /> の3次方程式</p>
                <BlockMath math="x^3 - \lambda^2 x^2 + \cdots = 0" />
                <p className="mt-2">を得る。接する場合は <InlineMath math="x_1" /> が重根になる。3根の和は <InlineMath math="\lambda^2" /> だから、第3の根は <InlineMath math="\lambda^2 - x_1 - x_2" /> である。<InlineMath math="y" /> 座標は直線の式の値の符号を変えたものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式は、直線を引くという幾何の操作を、座標の四則演算に置き換えたものです。実数の図がなくても、任意の体で計算できます。接線の場合を、同じ曲線で試します。</p>

            <ContentBox type="example" title="Example 5.1-4 (点の2倍)">
                <p><InlineMath math="P = (-2, 3)" /> では <InlineMath math="\lambda = 12/6 = 2" /> で、<InlineMath math="x_3 = 4 + 4 = 8" />、<InlineMath math="y_3 = 2 (-2 - 8) - 3 = -23" /> である。<InlineMath math="2P = (8, -23)" /> は、<InlineMath math="23^2 = 529 = 512 + 17" /> より曲線上にある。</p>
            </ContentBox>

            <p className="leading-relaxed">公式の形から、座標が <InlineMath math="K" /> の点の和は、また <InlineMath math="K" /> の点になります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (群構造)">
                <p><InlineMath math="E(K)" />（<InlineMath math="K" /> 座標の点と <InlineMath math="O" /> の全体）は、点の加法により、<InlineMath math="O" /> を単位元とする可換群になる。<InlineMath math="(x, y)" /> の逆元は <InlineMath math="(x, -y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直線 <InlineMath math="PQ" /> は <InlineMath math="P, Q" /> の順序によらないので、加法は可換である。<InlineMath math="P" /> と <InlineMath math="(x, -y)" /> を結ぶ直線は鉛直で、第3の交点は <InlineMath math="O" /> だから、和は <InlineMath math="O" /> である。公式より和の座標は <InlineMath math="K" /> に属する。</p>
                <p className="mt-2">結合律の概略を述べる。曲線上の点の形式的な和（因子）を、有理関数の零点と極の因子の分だけ違うものを同一視すると、可換群ができる。直線の式の比は有理関数だから、<InlineMath math="P + Q" /> はこの群の和 <InlineMath math="[P - O] + [Q - O]" /> に対応する。対応 <InlineMath math="P \mapsto [P - O]" /> が全単射であること（リーマン・ロッホの定理による）を示せば、結合律はその群の結合律から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">加法が群をなすことで、点を整数倍するという操作に意味が生まれます。何回か足すと単位元に戻る点を、ねじれ点といいます。最も簡単なのは、位数が2の点です。</p>

            <ContentBox type="example" title="Example 5.1-5 (位数2の点)">
                <p><InlineMath math="y = 0" /> の点 <InlineMath math="P = (r, 0)" /> では接線が鉛直だから <InlineMath math="2P = O" /> である。<InlineMath math="y^2 = x^3 - x" /> では <InlineMath math="(0,0), (1,0), (-1,0)" /> が位数 <InlineMath math="2" /> で、<InlineMath math="O" /> と合わせて位数 <InlineMath math="4" /> の群をなす。</p>
            </ContentBox>

            <p className="leading-relaxed">群の構造は、定義に使った方程式の係数の体によって大きく変わります。有理数の上では無限群にもなりますが、有限体の上ではいつも有限群です。次の節では、有限体の場合を詳しく調べます。結合律の確認には、直線を何本も引く幾何的な方法もありますが、場合分けが多くなります。</p>

            <ContentBox type="remark" title="モーデルの定理">
                <p>有理数上の楕円曲線の有理点の群は、有限生成アーベル群になります。これがモーデルの定理です。有限個の点から、直線を引く操作でほかのすべての有理点が得られるという、驚くべき結果です。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、曲線の点の集合が、計算のできる群になりました。整数の加法や剰余類の掛け算と同じように、この群の中でも離散対数や素因数分解の方法を考えられます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円曲線は <InlineMath math="y^2 = x^3 + ax + b" />（<InlineMath math="4a^3 + 27b^2 \neq 0" />）と無限遠点である。</li>
                    <li>2点の和は、直線の第3の交点を折り返して定める。</li>
                    <li>点の全体は可換群になる（Theorem 5.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
