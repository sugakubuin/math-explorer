import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BernoulliAndRiccatiEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.2 で学んだ1階線形方程式は、積分因子によって必ず解けました。本節では、線形ではないものの、未知関数の置き換えによって線形方程式に帰着できる二つの型、ベルヌーイ方程式とリッカティ方程式を扱います。どちらも生物の個体数モデルや制御理論など、応用上重要な方程式を含んでいます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベルヌーイ方程式</h2>

            <p>
                線形方程式の右辺に <InlineMath math="y" /> のべきが掛かった形を考えます。個体数の増加が混み合いによって抑えられるモデルなどが、この形で表されます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (ベルヌーイ方程式)">
                <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="P(x)" />、<InlineMath math="Q(x)" /> と実数 <InlineMath math="n \neq 0, 1" /> を用いて</p>
                <BlockMath math="y' + P(x)\,y = Q(x)\,y^n" />
                <p className="mt-2">と書ける方程式を<b>ベルヌーイ方程式（Bernoulli equation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (ベルヌーイ方程式の例)">
                <p>(1) <InlineMath math="y' + y = xy^3" /> は <InlineMath math="P = 1" />、<InlineMath math="Q = x" />、<InlineMath math="n = 3" /> のベルヌーイ方程式である。</p>
                <p className="mt-2">(2) <InlineMath math="r, K" /> を正の定数とするロジスティック方程式 <InlineMath math="P' = rP\left(1 - \dfrac{P}{K}\right)" /> は、<InlineMath math="P' - rP = -\dfrac{r}{K}P^2" /> と書けるので、<InlineMath math="n = 2" /> のベルヌーイ方程式である（ここでは未知関数を <InlineMath math="P(t)" /> と書いている）。</p>

            </ContentBox>

            <p>
                <InlineMath math="n = 0" /> なら線形方程式、<InlineMath math="n = 1" /> なら斉次の線形方程式なので、これらは除いています。ベルヌーイ方程式は、<InlineMath math="y" /> のべきを新しい未知関数にとると線形方程式になります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ベルヌーイ方程式の線形化)">
                <p>ベルヌーイ方程式を、区間 <InlineMath math="I_0 \subset I" /> 上で <InlineMath math="y > 0" /> となる解に限って考える。<InlineMath math="v = y^{1-n}" /> とおくと、<InlineMath math="y" /> が解であることと、<InlineMath math="v" /> が1階線形方程式</p>
                <BlockMath math="v' + (1 - n)P(x)\,v = (1 - n)Q(x)" />
                <p className="mt-2">の正の解であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y > 0" /> のとき <InlineMath math="v = y^{1-n} > 0" /> であり、逆に <InlineMath math="v > 0" /> ならば <InlineMath math="y = v^{1/(1-n)}" /> と一意に戻せる。合成関数の微分法より <InlineMath math="v' = (1 - n)y^{-n}y'" /> である。</p>
                <p className="mt-2">ベルヌーイ方程式の両辺に <InlineMath math="(1 - n)y^{-n}" />（0 でない）を掛けると、同値な式</p>
                <BlockMath math="(1 - n)y^{-n}y' + (1 - n)P y^{1-n} = (1 - n)Q" />
                <p className="mt-2">を得る。左辺の第1項は <InlineMath math="v'" />、第2項は <InlineMath math="(1 - n)Pv" /> であるから、これは <InlineMath math="v' + (1 - n)Pv = (1 - n)Q" /> と同じ式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n" /> が整数で奇数のときなどは <InlineMath math="y < 0" /> の解も同様に扱えます。また <InlineMath math="n > 0" /> のときは <InlineMath math="y = 0" /> も解です。具体例で計算してみましょう。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (ロジスティック方程式)">
                <p>ロジスティック方程式 <InlineMath math="P' = rP(1 - P/K)" />、<InlineMath math="P(0) = P_0" />（<InlineMath math="0 < P_0" />）を解く。<InlineMath math="n = 2" /> なので <InlineMath math="v = 1/P" /> とおくと、Theorem 1.4-1 より</p>
                <BlockMath math="v' + rv = \frac{r}{K}" />
                <p className="mt-2">である。積分因子 <InlineMath math="e^{rt}" /> を掛けて <InlineMath math="(e^{rt}v)' = \frac{r}{K}e^{rt}" /> を積分すると <InlineMath math="v = \frac{1}{K} + Ce^{-rt}" /> となり、<InlineMath math="v(0) = 1/P_0" /> から <InlineMath math="C = \frac{1}{P_0} - \frac{1}{K}" /> である。よって</p>
                <BlockMath math="P(t) = \frac{K}{1 + \left(\dfrac{K}{P_0} - 1\right)e^{-rt}}" />
                <p className="mt-2">を得る。<InlineMath math="t \to \infty" /> で <InlineMath math="P(t) \to K" /> となるので、<InlineMath math="K" /> は環境が支えられる個体数の上限（環境収容力）を表す。<InlineMath math="P_0 < K/2" /> のとき、グラフは初め指数関数的に増え、<InlineMath math="P = K/2" /> で増加の速さが最大になり、その後 <InlineMath math="K" /> に近づく <InlineMath math="S" /> 字型の曲線になる。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-3 (<InlineMath math="n = 3" /> の場合)</span>}>
                <p><InlineMath math="y' + y = xy^3" /> を <InlineMath math="y > 0" /> で解く。<InlineMath math="v = y^{-2}" /> とおくと、Theorem 1.4-1 より</p>
                <BlockMath math="v' - 2v = -2x" />
                <p className="mt-2">である。積分因子 <InlineMath math="e^{-2x}" /> を掛けると <InlineMath math="(e^{-2x}v)' = -2xe^{-2x}" /> となる。部分積分により</p>
                <BlockMath math="\int -2xe^{-2x}\,dx = xe^{-2x} + \frac{1}{2}e^{-2x}" />
                <p className="mt-2">であるから、<InlineMath math="v = x + \frac{1}{2} + Ce^{2x}" /> である。よって <InlineMath math="v > 0" /> となる区間で <InlineMath math="y = \left(x + \frac{1}{2} + Ce^{2x}\right)^{-1/2}" /> が解である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リッカティ方程式</h2>

            <p>
                右辺が <InlineMath math="y" /> の2次式である方程式は、一般には積分の計算だけでは解けません。しかし特殊解が一つでもわかれば、残りの解は線形方程式に帰着して求められます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 (リッカティ方程式)">
                <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="P(x)" />、<InlineMath math="Q(x)" />、<InlineMath math="R(x)" />（<InlineMath math="R" /> は恒等的に 0 ではない）を用いて</p>
                <BlockMath math="y' = P(x) + Q(x)\,y + R(x)\,y^2" />
                <p className="mt-2">と書ける方程式を<b>リッカティ方程式（Riccati equation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (リッカティ方程式の例)">
                <p><InlineMath math="y' = 1 + y^2" /> は <InlineMath math="P = 1" />、<InlineMath math="Q = 0" />、<InlineMath math="R = 1" /> のリッカティ方程式である。これは変数分離形でもあり、<InlineMath math="\arctan y = x + C" /> より <InlineMath math="y = \tan(x + C)" /> を得る。実際 <InlineMath math="(\tan(x + C))' = 1 + \tan^2(x + C)" /> である。</p>

            </ContentBox>

            <p>
                Example 1.4-4 は特別に変数分離形でしたが、係数が <InlineMath math="x" /> に依存すると一般には解けません。そこで、特殊解を一つ利用する方法を考えます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (リッカティ方程式の線形化)">
                <p><InlineMath math="y_1" /> をリッカティ方程式の区間 <InlineMath math="I" /> 上の解とする。<InlineMath math="y - y_1" /> が 0 にならない区間上で <InlineMath math="y = y_1 + \dfrac{1}{v}" /> とおくと、<InlineMath math="y" /> が解であることと、<InlineMath math="v" /> が1階線形方程式</p>
                <BlockMath math="v' = -\bigl(Q(x) + 2R(x)y_1(x)\bigr)v - R(x)" />
                <p className="mt-2">の解であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y = y_1 + 1/v" /> より <InlineMath math="y' = y_1' - v'/v^2" /> である。一方、右辺は</p>
                <BlockMath math="\begin{aligned} P + Q\left(y_1 + \frac{1}{v}\right) + R\left(y_1 + \frac{1}{v}\right)^2 &= \bigl(P + Qy_1 + Ry_1^2\bigr) \\ &\quad + \frac{Q + 2Ry_1}{v} + \frac{R}{v^2} \end{aligned}" />
                <p className="mt-2">と展開できる。<InlineMath math="y_1" /> は解なので <InlineMath math="y_1' = P + Qy_1 + Ry_1^2" /> であり、これを両辺から打ち消すと、<InlineMath math="y" /> が解であることは</p>
                <BlockMath math="-\frac{v'}{v^2} = \frac{Q + 2Ry_1}{v} + \frac{R}{v^2}" />
                <p className="mt-2">と同値である。両辺に <InlineMath math="-v^2" />（0 でない）を掛ければ <InlineMath math="v' = -(Q + 2Ry_1)v - R" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                特殊解を見つけるには、多項式や指数関数の形を試すのが普通です。次の例では1次式の特殊解が見つかります。
            </p>

            <ContentBox type="example" title="Example 1.4-5 (特殊解からの一般解)">
                <p><InlineMath math="y' = (y - x)^2 + 1" /> を考える。展開すると <InlineMath math="y' = (x^2 + 1) - 2xy + y^2" /> であり、<InlineMath math="P = x^2 + 1" />、<InlineMath math="Q = -2x" />、<InlineMath math="R = 1" /> のリッカティ方程式である。<InlineMath math="y_1 = x" /> とすると左辺は 1、右辺は <InlineMath math="0 + 1 = 1" /> なので <InlineMath math="y_1" /> は特殊解である。Theorem 1.4-2 より <InlineMath math="v" /> のみたす方程式は</p>
                <BlockMath math="v' = -(-2x + 2x)v - 1 = -1" />
                <p className="mt-2">であり、<InlineMath math="v = C - x" /> となる。よって一般解は</p>
                <BlockMath math="y = x + \frac{1}{C - x}" />
                <p className="mt-2">である。検算すると <InlineMath math="y - x = 1/(C - x)" />、<InlineMath math="y' = 1 + 1/(C - x)^2 = (y - x)^2 + 1" /> となる。</p>

            </ContentBox>

            <p>
                Example 1.4-5 で <InlineMath math="y_1 = x" /> は、<InlineMath math="C \to \infty" /> の極限として一般解に含まれていると見ることもできます。リッカティ方程式は、線形理論との深いつながりをもっています。
            </p>

            <ContentBox type="remark" title="リッカティ方程式と2階線形方程式">
                <p>リッカティ方程式で <InlineMath math="y = -\dfrac{u'}{R u}" /> と置くと、<InlineMath math="u" /> についての2階線形方程式</p>
                <BlockMath math="u'' - \left(Q + \frac{R'}{R}\right)u' + PRu = 0" />
                <p className="mt-2">が得られます（<InlineMath math="R" /> が 0 にならず微分可能な場合）。たとえば <InlineMath math="y' = 1 + y^2" /> は <InlineMath math="u'' + u = 0" /> になり、<InlineMath math="u = \cos(x + C)" /> から <InlineMath math="y = \tan(x + C)" /> が再び得られます。2階線形方程式の理論は Chapter 3 と Chapter 4 で学びます。また、行列の値をとるリッカティ方程式は、最適制御やカルマンフィルタなどの制御理論で中心的な役割を果たします。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ベルヌーイ型とリッカティ型」の内容を、次にまとめます。続く §1.5 では「クレロー方程式と包絡線」に進みます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベルヌーイ方程式 <InlineMath math="y' + Py = Qy^n" /> は、<InlineMath math="v = y^{1-n}" /> とおくと線形方程式 <InlineMath math="v' + (1 - n)Pv = (1 - n)Q" /> になる（Theorem 1.4-1）。</li>
                    <li>ロジスティック方程式は <InlineMath math="n = 2" /> のベルヌーイ方程式であり、解は環境収容力 <InlineMath math="K" /> に近づく <InlineMath math="S" /> 字型曲線になる。</li>
                    <li>リッカティ方程式は、特殊解 <InlineMath math="y_1" /> がわかれば <InlineMath math="y = y_1 + 1/v" /> で線形方程式に帰着する（Theorem 1.4-2）。</li>
                    <li>リッカティ方程式は置換により2階線形方程式に書き換えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
