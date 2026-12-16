import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SturmLiouvilleProblemsSetting() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                分離変数法では、三角関数のほかに、ベッセル関数やルジャンドル多項式など様々な固有関数が現れます。これらを統一的に扱う枠組みがシュトゥルム＝リウヴィル問題です。この節では問題を設定し、その理論の土台となる自己共役性（グリーンの公式）を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">熱方程式の分離では正弦関数が現れましたが、領域や材質が変われば、空間の方程式はもっと複雑になります。個々の方程式ごとに議論するのではなく、共通の形にまとめて性質を証明しておくと、一度の議論ですべての場合に使えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">シュトゥルム＝リウヴィル方程式</h2>

            <p className="leading-relaxed">
                2 階の線形方程式を、微分の部分が <InlineMath math="(py')'" /> という「発散形」になるように書いたものを考えます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (シュトゥルム＝リウヴィル問題)">
                <p>区間 <InlineMath math="[a, b]" /> での方程式</p>
                <BlockMath math="(p(x)y')' + q(x)y + \lambda w(x)y = 0" />
                <p>と分離型境界条件</p>
                <BlockMath math="\begin{aligned} \alpha_1y(a) + \alpha_2y'(a) &= 0, \\ \beta_1y(b) + \beta_2y'(b) &= 0 \end{aligned}" />
                <p>（<InlineMath math="(\alpha_1, \alpha_2) \neq (0, 0)" />、<InlineMath math="(\beta_1, \beta_2) \neq (0, 0)" /> は実数）の組を<b>シュトゥルム＝リウヴィル問題</b>（SL 問題）という。<InlineMath math="p" /> が <InlineMath math="C^1" /> 級、<InlineMath math="q, w" /> が連続で、<InlineMath math="[a, b]" /> 上で <InlineMath math="p > 0" />、<InlineMath math="w > 0" /> のとき<b>正則</b>であるという。<InlineMath math="y \not\equiv 0" /> の解が存在する <InlineMath math="\lambda" /> を<b>固有値</b>、その解を<b>固有関数</b>、<InlineMath math="w" /> を<b>重み関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (いろいろな境界条件)">
                <p><InlineMath math="p = w = 1" />、<InlineMath math="q = 0" />、<InlineMath math="[0, 1]" /> の場合を考える。ディリクレ条件 <InlineMath math="y(0) = y(1) = 0" /> では固有値 <InlineMath math="(n\pi)^2" />、固有関数 <InlineMath math="\sin n\pi x" />（<InlineMath math="n \ge 1" />）である（Proposition 5.1-1）。ノイマン条件 <InlineMath math="y'(0) = y'(1) = 0" /> では固有値 <InlineMath math="(n\pi)^2" />、固有関数 <InlineMath math="\cos n\pi x" />（<InlineMath math="n \ge 0" />）である。</p>
                <p>ロバン条件 <InlineMath math="y(0) = 0" />、<InlineMath math="y'(1) + y(1) = 0" /> では、<InlineMath math="\lambda = \mu^2 > 0" /> として <InlineMath math="y = \sin\mu x" /> とおくと、<InlineMath math="\mu\cos\mu + \sin\mu = 0" />、すなわち</p>
                <BlockMath math="\tan\mu = -\mu" />
                <p>が固有値の条件になる。<InlineMath math="\lambda \le 0" /> では <InlineMath math="y = x" /> または <InlineMath math="\sinh\kappa x" /> となり、右端の条件 <InlineMath math="2 \neq 0" />、<InlineMath math="\kappa\cosh\kappa + \sinh\kappa > 0" /> から固有値はない。固有値は代数的には求まらず、数値的に求める（Example 5.3-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一見 SL 形でない方程式も、適当な関数を掛けると SL 形に直せます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (SL 形式への変換)">
                <p><InlineMath math="a_2 > 0" />、<InlineMath math="a_1, a_0, d" /> を連続関数とし、<InlineMath math="a_2" /> を <InlineMath math="C^1" /> 級とする。方程式 <InlineMath math="a_2y'' + a_1y' + a_0y + \lambda dy = 0" /> に</p>
                <BlockMath math="\mu(x) = \frac{1}{a_2(x)}\exp\int\frac{a_1(x)}{a_2(x)}\,dx" />
                <p>を掛けると、<InlineMath math="p = \mu a_2" />、<InlineMath math="q = \mu a_0" />、<InlineMath math="w = \mu d" /> とする SL 形 <InlineMath math="(py')' + qy + \lambda wy = 0" /> になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = \mu a_2 = \exp\int(a_1/a_2)" /> なので <InlineMath math="p' = (a_1/a_2)p = \mu a_1" /> である。よって <InlineMath math="(py')' = py'' + p'y' = \mu(a_2y'' + a_1y')" /> であり、元の方程式に <InlineMath math="\mu" /> を掛けたものは <InlineMath math="(py')' + \mu a_0y + \lambda\mu dy = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">端点の扱いには注意が必要です。</p>

            <p className="leading-relaxed">
                第 1 章の特殊関数の方程式も SL 形に書けますが、端点で <InlineMath math="p" /> が 0 になる「特異」な問題になります。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (特殊関数の方程式の SL 形)">
                <p>ベッセル方程式 <InlineMath math="x^2y'' + xy' + (\lambda x^2 - \nu^2)y = 0" /> を <InlineMath math="x" /> で割ると</p>
                <BlockMath math="(xy')' - \frac{\nu^2}{x}y + \lambda xy = 0" />
                <p>であり、<InlineMath math="p = x" />、<InlineMath math="q = -\nu^2/x" />、<InlineMath math="w = x" /> である。<InlineMath math="y = J_\nu(\sqrt{\lambda}x)" /> が解であり、重み <InlineMath math="x" /> は Theorem 1.4-1 の直交性の重みに一致する。ルジャンドル方程式は <InlineMath math="((1 - x^2)y')' + \lambda y = 0" />（<InlineMath math="\lambda = n(n+1)" />）である。どちらも区間の端（<InlineMath math="x = 0" /> や <InlineMath math="x = \pm 1" />）で <InlineMath math="p = 0" /> となる特異な SL 問題であり、境界条件の代わりに「端で有界」という条件を課す。エルミート方程式は <InlineMath math="(e^{-x^2}y')' + \lambda e^{-x^2}y = 0" /> と書け、区間が無限である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">方程式の形がそろったので、次はこの形がもつ構造上の利点を調べます。鍵になるのは、部分積分を2回行うと、微分を一方の関数からもう一方へ移せることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">自己共役性</h2>

            <p className="leading-relaxed">
                微分作用素 <InlineMath math="\ell[y] = (py')' + qy" /> は、部分積分のもとで「対称」です。これが SL 理論の核心です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (グリーンの公式と自己共役性)">
                <p><InlineMath math="p" /> を <InlineMath math="C^1" /> 級、<InlineMath math="q" /> を連続とし、<InlineMath math="\ell[y] = (py')' + qy" /> とする。<InlineMath math="u, v \in C^2[a, b]" /> に対して</p>
                <BlockMath math="\int_a^b(\ell[u]v - u\ell[v])\,dx = \Big[p(u'v - uv')\Big]_a^b" />
                <p>が成り立つ（ラグランジュの恒等式）。さらに <InlineMath math="u, v" /> がともに同じ分離型境界条件を満たせば、右辺は 0 であり、<InlineMath math="\int\ell[u]v = \int u\ell[v]" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積の微分から</p>
                <BlockMath math="\begin{aligned} &\big(p(u'v - uv')\big)' \\ &= (pu')'v + pu'v' - pu'v' - u(pv')' \\ &= (pu')'v - u(pv')' = \ell[u]v - u\ell[v] \end{aligned}" />
                <p>である（<InlineMath math="quv" /> の項は打ち消し合う）。これを積分すると公式を得る。</p>
                <p>境界項を調べる。<InlineMath math="x = a" /> での条件 <InlineMath math="\alpha_1y(a) + \alpha_2y'(a) = 0" /> を <InlineMath math="u, v" /> が満たすとすると、ベクトル <InlineMath math="(\alpha_1, \alpha_2) \neq 0" /> は 2 つのベクトル <InlineMath math="(u(a), u'(a))" />、<InlineMath math="(v(a), v'(a))" /> の両方と直交する。平面で 0 でないベクトルに直交するベクトルは 1 次元の部分空間をなすので、2 つのベクトルは平行であり、<InlineMath math="u(a)v'(a) - u'(a)v(a) = 0" /> である。<InlineMath math="x = b" /> でも同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">公式の右辺は境界の値だけからできています。そのため、境界条件をうまく課せば右辺が消え、作用素は行列の場合の対称性と同じ性質をもちます。</p>

            <p className="leading-relaxed">
                境界条件の役割を、具体的な関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (グリーンの公式の確認)">
                <p><InlineMath math="\ell[y] = y''" /> とし、<InlineMath math="[0, 1]" /> で <InlineMath math="u = x(1 - x)" />、<InlineMath math="v = x^2(1 - x)" /> とする。どちらもディリクレ条件を満たす。<InlineMath math="u'' = -2" />、<InlineMath math="v'' = 2 - 6x" /> なので</p>
                <BlockMath math="\begin{aligned} \int_0^1u''v\,dx &= -2\Big(\frac{1}{3} - \frac{1}{4}\Big) = -\frac{1}{6}, \\ \int_0^1uv''\,dx &= \int_0^1(2x - 8x^2 + 6x^3)\,dx = -\frac{1}{6} \end{aligned}" />
                <p>であり、確かに等しい。一方 <InlineMath math="u = x^2" />、<InlineMath math="v = 1" /> は境界条件を満たさず、<InlineMath math="\int u''v = 2" />、<InlineMath math="\int uv'' = 0" /> で等しくない。差 2 は境界項 <InlineMath math="[u'v - uv']_0^1 = 2" /> に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">この類比は、次節の固有値の性質を予想する手がかりになります。</p>

            <p className="leading-relaxed">
                自己共役性は、対称行列の性質との類比で理解できます。
            </p>

            <ContentBox type="remark" title="自己共役性の意味">
                <p>実対称行列 <InlineMath math="S" /> は <InlineMath math="(Su)\cdot v = u\cdot(Sv)" /> を満たし、その固有値は実数で、異なる固有値の固有ベクトルは直交します。Theorem 5.2-1 は、内積 <InlineMath math="\int uv\,dx" /> のもとで <InlineMath math="\ell" /> が同じ対称性を持つことを表しています。次節では、ここから固有値の実数性と固有関数の直交性が導かれます。無限次元の関数空間での自己共役作用素の理論は、関数解析で一般化されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「シュトゥルム＝リウヴィル問題の設定」を学びました。大切な点を次に整理します。続く §5.3 では「固有値と固有関数の性質」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>SL 問題は <InlineMath math="(py')' + qy + \lambda wy = 0" /> と分離型境界条件の組で、<InlineMath math="p, w > 0" /> のとき正則という。</li>
                    <li>2 階線形方程式は積分因子を掛けて SL 形に直せ、ベッセル方程式やルジャンドル方程式は特異な SL 問題になる。</li>
                    <li>ラグランジュの恒等式 <InlineMath math="\int(\ell[u]v - u\ell[v]) = [p(u'v - uv')]_a^b" /> が成り立つ。</li>
                    <li>分離型境界条件のもとで境界項は消え、<InlineMath math="\ell" /> は自己共役である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
