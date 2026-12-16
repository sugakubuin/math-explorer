import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_1 } from '../figures/Figures';

export default function ConformalMappingDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章では、正則関数を平面から平面への写像として幾何学的に調べます。導関数が <InlineMath math="0" /> でない点では、正則関数は角度を保つ写像になります。この性質をもつ写像を等角写像といい、領域の形を変換して問題を簡単にする道具として、流体力学や電磁気学などにも応用されます。本節では、等角性を定義し、正則関数との関係を明らかにします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">導関数は、点の近くでの関数の1次近似を与えます。複素数の掛け算は回転と拡大の組み合わせなので、近似的には、すべての方向が同じ角度だけ回されます。これが角度が保たれる理由です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">角の保存</h2>

            <p>
                2つの曲線のなす角を、接ベクトルの偏角の差として定めます。
            </p>

            <ContentBox type="definition" title="Definition 8.1-1 (曲線のなす角と等角性)">
                <p>点 <InlineMath math="a" /> を通る2つの滑らかな曲線 <InlineMath math="\gamma_1, \gamma_2 : [0, \varepsilon) \to \mathbb{C}" /> が <InlineMath math="\gamma_k(0) = a" />、<InlineMath math="\gamma_k'(0) \neq 0" />（<InlineMath math="k = 1, 2" />）を満たすとき、<InlineMath math="\arg(\gamma_2'(0)/\gamma_1'(0))" />（<InlineMath math="2\pi" /> の整数倍の差を除いて定まる）を、<InlineMath math="a" /> において <InlineMath math="\gamma_1" /> から <InlineMath math="\gamma_2" /> へ測った<b>向きをこめた角</b>という。<InlineMath math="a" /> の近傍で定義された <InlineMath math="C^1" /> 級の写像 <InlineMath math="f" />（<InlineMath math="\mathbb{R}^2" /> から <InlineMath math="\mathbb{R}^2" /> への写像と見る）が <InlineMath math="a" /> で<b>等角（conformal）</b>であるとは、上のような任意の2曲線について <InlineMath math="(f \circ \gamma_k)'(0) \neq 0" /> であり、<InlineMath math="f \circ \gamma_1" /> から <InlineMath math="f \circ \gamma_2" /> へ測った角が、<InlineMath math="\gamma_1" /> から <InlineMath math="\gamma_2" /> へ測った角に等しいことをいう。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (等角な写像と等角でない写像)">
                <p><InlineMath math="f(z) = 2z" /> なら <InlineMath math="(f \circ \gamma_k)'(0) = 2\gamma_k'(0)" /> なので、比 <InlineMath math="(f \circ \gamma_2)'(0)/(f \circ \gamma_1)'(0) = \gamma_2'(0)/\gamma_1'(0)" /> は変わらず、<InlineMath math="f" /> は各点で等角である。一方 <InlineMath math="f(z) = \overline{z}" /> なら <InlineMath math="(f \circ \gamma_k)'(0) = \overline{\gamma_k'(0)}" /> なので、比は <InlineMath math="\overline{\gamma_2'(0)/\gamma_1'(0)}" /> となり、角の大きさは保たれるが向きが逆になる。たとえば実軸 <InlineMath math="\gamma_1(t) = t" /> と直線 <InlineMath math="\gamma_2(t) = (1 + i)t" /> のなす角 <InlineMath math="\pi/4" /> は <InlineMath math="-\pi/4" /> に写るので、<InlineMath math="\overline{z}" /> は等角でない。</p>

            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<>等角でない写像。<InlineMath math="\overline{z}" /> は、実軸と直線 <InlineMath math="(1+i)t" /> のなす角 <InlineMath math="\pi/4" /> を <InlineMath math="-\pi/4" /> に写し、向きを逆にする。</>}>
                <Fig8_1_1 />
            </Figure>

            <p>
                正則関数は、導関数が <InlineMath math="0" /> でない点で等角です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (正則関数の等角性)">
                <p><InlineMath math="f" /> が点 <InlineMath math="a" /> で正則で <InlineMath math="f'(a) \neq 0" /> ならば、<InlineMath math="f" /> は <InlineMath math="a" /> で等角である。さらに</p>
                <BlockMath math="\lim_{z \to a}\frac{|f(z) - f(a)|}{|z - a|} = |f'(a)|" />
                <p className="mt-2">が成り立ち、<InlineMath math="a" /> の近くの微小な図形は、<InlineMath math="f" /> によって <InlineMath math="\arg f'(a)" /> だけ回転し、<InlineMath math="|f'(a)|" /> 倍に拡大される。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma" /> を <InlineMath math="a" /> を通る滑らかな曲線とすると、Theorem 4.2-1 の証明と同じ計算により <InlineMath math="(f \circ \gamma)'(0) = f'(a)\gamma'(0)" /> であり、<InlineMath math="\gamma'(0) \neq 0" /> なら <InlineMath math="(f \circ \gamma)'(0) \neq 0" /> である。2曲線について</p>
                <BlockMath math="\frac{(f \circ \gamma_2)'(0)}{(f \circ \gamma_1)'(0)} = \frac{f'(a)\gamma_2'(0)}{f'(a)\gamma_1'(0)} = \frac{\gamma_2'(0)}{\gamma_1'(0)}" />
                <p className="mt-2">なので、角は保たれる。後半は、複素微分の定義の絶対値をとればよい。また各接ベクトルは同じ複素数 <InlineMath math="f'(a)" /> を掛けられるので、回転角 <InlineMath math="\arg f'(a)" /> と拡大率 <InlineMath math="|f'(a)|" /> は方向によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                例として、<InlineMath math="w = z^2" /> による直交する直線の像を調べます。
            </p>

            <ContentBox type="example" title={<span>Example 8.1-2 (<InlineMath math="w = z^2" /> による直交性の保存)</span>}>
                <p>直線 <InlineMath math="x = 1" />（<InlineMath math="\gamma_1(t) = 1 + i(1 + t)" />）と直線 <InlineMath math="y = 1" />（<InlineMath math="\gamma_2(t) = (1 + t) + i" />）は <InlineMath math="1 + i" /> で直交する。<InlineMath math="w = z^2" /> によるそれぞれの像は、Example 2.1-3 と同様に放物線 <InlineMath math="(1 - y^2, 2y)" /> と <InlineMath math="(x^2 - 1, 2x)" /> であり、交点は <InlineMath math="(1 + i)^2 = 2i" /> である。<InlineMath math="y = 1" />、<InlineMath math="x = 1" /> における接ベクトルは <InlineMath math="(-2y, 2) = (-2, 2)" /> と <InlineMath math="(2x, 2) = (2, 2)" /> であり、内積は <InlineMath math="-4 + 4 = 0" /> なので、像の2つの放物線も <InlineMath math="2i" /> で直交する。<InlineMath math="f'(1 + i) = 2(1 + i) \neq 0" /> なので、これは Theorem 8.1-1 と整合する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">導関数が <InlineMath math="0" /> になる点では、1次の近似が消えてしまいます。そのため、次に現れる高次の項が写像の様子を決めます。次に、この場合を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界点と等角写像</h2>

            <p>
                導関数が <InlineMath math="0" /> になる点では、等角性は成り立たず、角が整数倍に拡大されます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (臨界点での角)">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> で正則で <InlineMath math="f'(a) = 0" /> とし、<InlineMath math="a" /> が <InlineMath math="f - f(a)" /> の <InlineMath math="m" /> 位の零点（<InlineMath math="m \ge 2" />）であるとする。<InlineMath math="f'(a) = 0" /> となる点を <InlineMath math="f" /> の<b>臨界点（critical point）</b>という。<InlineMath math="a" /> を通る滑らかな曲線 <InlineMath math="\gamma" />（<InlineMath math="\gamma(0) = a" />、<InlineMath math="\gamma'(0) \neq 0" />）に対し、極限</p>
                <BlockMath math="v_\gamma = \lim_{t \to 0}\frac{f(\gamma(t)) - f(a)}{t^m}" />
                <p className="mt-2">が存在して <InlineMath math="0" /> でなく、<InlineMath math="\gamma_1" />、<InlineMath math="\gamma_2" /> について</p>
                <BlockMath math="\arg(v_{\gamma_2}/v_{\gamma_1}) = m\arg(\gamma_2'(0)/\gamma_1'(0))" />
                <p>が成り立つ。すなわち、像の曲線が <InlineMath math="f(a)" /> から出ていく方向のなす角は、もとの角の <InlineMath math="m" /> 倍である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.4-1 より <InlineMath math="f(z) - f(a) = (z - a)^m h(z)" />、<InlineMath math="h" /> は正則で <InlineMath math="h(a) \neq 0" /> と書ける。<InlineMath math="t \to 0" /> のとき <InlineMath math="(\gamma(t) - a)/t \to \gamma'(0)" />、<InlineMath math="h(\gamma(t)) \to h(a)" /> なので</p>
                <BlockMath math="\begin{aligned} \frac{f(\gamma(t)) - f(a)}{t^m} &= \left(\frac{\gamma(t) - a}{t}\right)^m h(\gamma(t)) \\ &\to \gamma'(0)^m h(a) \neq 0 \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="v_{\gamma_2}/v_{\gamma_1} = (\gamma_2'(0)/\gamma_1'(0))^m" /> であり、偏角は <InlineMath math="m" /> 倍になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最も簡単な臨界点の例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 8.1-3 (<InlineMath math="w = z^2" /> の原点)</span>}>
                <p><InlineMath math="f(z) = z^2" /> は <InlineMath math="f'(0) = 0" /> で、<InlineMath math="0" /> は <InlineMath math="f" /> の2位の零点である。正の実軸 <InlineMath math="\gamma_1(t) = t" /> と正の虚軸 <InlineMath math="\gamma_2(t) = it" /> のなす角は <InlineMath math="\pi/2" /> である。像は <InlineMath math="f(\gamma_1(t)) = t^2" />（正の実軸）と <InlineMath math="f(\gamma_2(t)) = -t^2" />（負の実軸）であり、<InlineMath math="v_{\gamma_1} = 1" />、<InlineMath math="v_{\gamma_2} = -1" /> なので、像のなす角は <InlineMath math="\pi = 2 \cdot \pi/2" /> である。直角が平角に開かれる。</p>

            </ContentBox>

            <p className="leading-relaxed">ここまでは1点の近くだけを見てきました。次に、領域どうしを対応させる写像を考えます。</p>

            <p>
                局所的な性質である等角性に対し、領域全体での1対1の対応を等角写像と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 8.1-2 (等角写像と等角同値)">
                <p><InlineMath math="U" />、<InlineMath math="V" /> を領域とする。正則関数 <InlineMath math="f : U \to V" /> が全単射であるとき、<InlineMath math="f" /> を <InlineMath math="U" /> から <InlineMath math="V" /> への<b>等角写像（conformal map）</b>という。<InlineMath math="U" /> から <InlineMath math="V" /> への等角写像が存在するとき、<InlineMath math="U" /> と <InlineMath math="V" /> は<b>等角同値（conformally equivalent）</b>であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 8.1-4 (等角写像の例)">
                <p><InlineMath math="f(z) = z + 1" /> と <InlineMath math="f(z) = 2iz" /> は <InlineMath math="\mathbb{C}" /> から <InlineMath math="\mathbb{C}" /> への全単射な正則関数なので、等角写像である。<InlineMath math="f(z) = e^z" /> は、帯 <InlineMath math="S = \{0 < \mathrm{Im}\, z < \pi\}" /> を上半平面 <InlineMath math="H = \{\mathrm{Im}\, w > 0\}" /> の上へ1対1に写す。実際 Proposition 3.1-1 より <InlineMath math="e^z" /> は帯 <InlineMath math="\{-\pi < \mathrm{Im}\, z \le \pi\}" /> 上で単射であり、<InlineMath math="e^{x + iy}" /> の偏角は <InlineMath math="y" /> なので、<InlineMath math="0 < y < \pi" /> であることと像が上半平面にあることは同値である。よって <InlineMath math="e^z" /> は <InlineMath math="S" /> から <InlineMath math="H" /> への等角写像である。</p>

            </ContentBox>

            <p>
                等角写像の定義では導関数が <InlineMath math="0" /> でないことを要求していませんが、それは自動的に成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (単射な正則関数の性質)">
                <p><InlineMath math="f" /> を領域 <InlineMath math="U" /> 上の単射な正則関数とする。このとき <InlineMath math="U" /> の各点で <InlineMath math="f' \neq 0" /> であり、<InlineMath math="V = f(U)" /> は開集合で、逆関数 <InlineMath math="f^{-1} : V \to U" /> も正則で <InlineMath math="(f^{-1})'(w) = 1/f'(f^{-1}(w))" /> を満たす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in U" />、<InlineMath math="w_0 = f(a)" /> とする。<InlineMath math="f" /> は単射なので、<InlineMath math="a" /> のどんな近傍でも定数ではなく、<InlineMath math="f - w_0" /> と <InlineMath math="f'" /> は <InlineMath math="a" /> の近くで恒等的に <InlineMath math="0" /> ではない（<InlineMath math="f' = 0" /> が近傍で成り立てば Proposition 2.4-1 より <InlineMath math="f" /> がそこで定数になる）。Proposition 5.4-1 より、<InlineMath math="a" /> は <InlineMath math="f - w_0" /> のある位数 <InlineMath math="m" /> の零点であり、十分小さな <InlineMath math="r > 0" /> で <InlineMath math="\overline{D}(a, r) \subset U" /> かつ <InlineMath math="0 < |z - a| \le r" /> において <InlineMath math="f(z) \neq w_0" />、<InlineMath math="f'(z) \neq 0" /> となる。<InlineMath math="\displaystyle \delta = \min_{|z - a| = r}|f(z) - w_0| > 0" /> とおく。<InlineMath math="|w - w_0| < \delta" /> なら、円周 <InlineMath math="|z - a| = r" /> 上で <InlineMath math="|w_0 - w| < \delta \le |f(z) - w_0|" /> なので、ルーシェの定理（Theorem 7.4-2）より <InlineMath math="f - w = (f - w_0) + (w_0 - w)" /> は <InlineMath math="D(a, r)" /> に重複を込めて <InlineMath math="m" /> 個の零点をもつ。</p>
                <p className="mt-2"><InlineMath math="m \ge 2" /> と仮定し、<InlineMath math="w \neq w_0" />、<InlineMath math="|w - w_0| < \delta" /> をとる。<InlineMath math="f - w" /> の <InlineMath math="D(a, r)" /> 内の零点 <InlineMath math="z" /> は <InlineMath math="a" /> でないので <InlineMath math="f'(z) \neq 0" /> であり、単純零点である。よって <InlineMath math="f - w" /> は <InlineMath math="D(a, r)" /> に相異なる <InlineMath math="m \ge 2" /> 個の零点をもち、<InlineMath math="f" /> の単射性に反する。したがって <InlineMath math="m = 1" />、すなわち <InlineMath math="f'(a) \neq 0" /> である。</p>
                <p className="mt-2">前段より、<InlineMath math="D(w_0, \delta) \subset f(D(a, r))" /> である。<InlineMath math="a" /> は任意なので <InlineMath math="V" /> は開集合である。さらに <InlineMath math="r" /> はいくらでも小さくとれるので、任意の <InlineMath math="r > 0" />（十分小）に対し <InlineMath math="\delta > 0" /> があって <InlineMath math="f^{-1}(D(w_0, \delta)) \subset D(a, r)" /> となり、<InlineMath math="f^{-1}" /> は <InlineMath math="w_0" /> で連続である。<InlineMath math="w \to w_0" />（<InlineMath math="w \neq w_0" />）のとき <InlineMath math="z = f^{-1}(w) \to a" />、<InlineMath math="z \neq a" /> なので</p>
                <BlockMath math="\frac{f^{-1}(w) - f^{-1}(w_0)}{w - w_0} = \frac{z - a}{f(z) - f(a)} \to \frac{1}{f'(a)}" />
                <p className="mt-2">である。よって <InlineMath math="f^{-1}" /> は <InlineMath math="w_0" /> で複素微分可能で、<InlineMath math="(f^{-1})'(w_0) = 1/f'(a)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理から、等角同値という関係の基本的な性質が従います。
            </p>

            <ContentBox type="remark" title="等角同値は同値関係である">
                <p>Theorem 8.1-2 より、等角写像 <InlineMath math="f : U \to V" /> の逆写像 <InlineMath math="f^{-1} : V \to U" /> も正則な全単射、すなわち等角写像です。また連鎖律より、等角写像の合成は等角写像です。恒等写像も等角写像なので、等角同値は領域の間の同値関係になります。さらに Theorem 8.1-1 より、等角写像は各点で角度を保ちます。等角写像によって領域を扱いやすい形（たとえば単位円板や上半平面）に写せば、その上で解いた問題を逆写像で引き戻すことができます。§8.2 以降では、このような写像を具体的に構成します。</p>

            </ContentBox>

            <p className="leading-relaxed">角度という局所的な性質と、領域の対応という大域的な性質の両方が、ここでそろいました。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則関数は <InlineMath math="f'(a) \neq 0" /> の点で等角であり、微小な図形を <InlineMath math="\arg f'(a)" /> だけ回転し <InlineMath math="|f'(a)|" /> 倍に拡大する。</li>
                    <li><InlineMath math="\overline{z}" /> は角の大きさを保つが向きを逆にするので等角でない。</li>
                    <li>臨界点 <InlineMath math="f'(a) = 0" /> で <InlineMath math="f - f(a)" /> が <InlineMath math="m" /> 位の零点をもつと、曲線のなす角は <InlineMath math="m" /> 倍になる。</li>
                    <li>領域の間の全単射な正則関数を等角写像といい、単射な正則関数は導関数が <InlineMath math="0" /> にならず、逆関数も正則である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
