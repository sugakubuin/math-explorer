import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_5_1 } from '../figures/Figures';

export default function ClairautEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまでの方程式は <InlineMath math="y' = (\text{式})" /> の形、つまり導関数について解かれた形をしていました。本節では、導関数 <InlineMath math="p = y'" /> について解かれていない方程式の代表例として、クレロー方程式を扱います。クレロー方程式は直線の族を一般解にもち、さらにその直線族の包絡線が特異解として現れるという、幾何学的に興味深い性質をもっています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クレロー方程式</h2>

            <p>
                <InlineMath math="p = y'" /> と書き、<InlineMath math="y" /> が <InlineMath math="x" /> と <InlineMath math="p" /> で表されている方程式を考えます。<InlineMath math="y = xp + f(p)" /> という特別な形のとき、直線を代入すると必ず解になることがわかります。
            </p>

            <ContentBox type="definition" title="Definition 1.5-1 (クレロー方程式)">
                <p>区間 <InlineMath math="K" /> 上の微分可能な関数 <InlineMath math="f" /> を用いて</p>
                <BlockMath math="y = xp + f(p), \quad p = y'" />
                <p className="mt-2">と書ける方程式を<b>クレロー方程式（Clairaut equation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (直線解の確認)">
                <p><InlineMath math="y = xp - \dfrac{p^2}{4}" /> は <InlineMath math="f(p) = -p^2/4" /> のクレロー方程式である。定数 <InlineMath math="C" /> に対し直線 <InlineMath math="y = Cx - C^2/4" /> とすると <InlineMath math="p = y' = C" /> であり</p>
                <BlockMath math="xp + f(p) = Cx - \frac{C^2}{4} = y" />
                <p className="mt-2">となるので、この直線は解である。</p>

            </ContentBox>

            <p>
                Example 1.5-1 の計算は、<InlineMath math="f" /> が何であっても同じように成り立ちます。一方で、直線以外の解があるかどうかを調べるには、方程式を微分してみるのが有効です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (クレロー方程式の一般解)">
                <p>(1) 任意の定数 <InlineMath math="C \in K" /> に対し、直線 <InlineMath math="y = Cx + f(C)" /> は <InlineMath math="\mathbb{R}" /> 上の解である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> を <InlineMath math="C^1" /> 級とし、<InlineMath math="y" /> を区間 <InlineMath math="I" /> 上の <InlineMath math="C^2" /> 級の解とする（<InlineMath math="y'(x) \in K" />）。<InlineMath math="p = y'" /> とおくと、<InlineMath math="I" /> の各点で</p>
                <BlockMath math="p'(x)\bigl(x + f'(p(x))\bigr) = 0" />
                <p className="mt-2">が成り立つ。特に、<InlineMath math="x + f'(p(x)) \neq 0" /> となる部分区間では <InlineMath math="p" /> は定数であり、<InlineMath math="y" /> はそこで (1) の直線に一致する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="y = Cx + f(C)" /> のとき <InlineMath math="p = C" /> であるから、<InlineMath math="xp + f(p) = Cx + f(C) = y" /> となる。</p>
                <p className="mt-2">(2) <InlineMath math="y = xp + f(p)" /> の両辺を <InlineMath math="x" /> で微分すると、<InlineMath math="y" /> は <InlineMath math="C^2" /> 級で <InlineMath math="f" /> は <InlineMath math="C^1" /> 級なので</p>
                <BlockMath math="y' = p + xp' + f'(p)p'" />
                <p className="mt-2">となる。左辺は <InlineMath math="y' = p" /> であるから <InlineMath math="p'(x + f'(p)) = 0" /> を得る。<InlineMath math="x + f'(p) \neq 0" /> の区間では <InlineMath math="p' = 0" /> なので <InlineMath math="p" /> は定数 <InlineMath math="C" /> であり、<InlineMath math="y = Cx + f(C)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Theorem 1.5-1 (2) の式は、<InlineMath math="p' = 0" /> のほかに <InlineMath math="x + f'(p) = 0" /> という可能性を残しています。後者からは、直線族とは別の解が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-2 (クレロー方程式の特異解)">
                <p><InlineMath math="f" /> を区間 <InlineMath math="K" /> 上の <InlineMath math="C^2" /> 級関数とし、<InlineMath math="K" /> 上で <InlineMath math="f''(t) \neq 0" /> とする。媒介変数 <InlineMath math="t \in K" /> で表される曲線</p>
                <BlockMath math="x = -f'(t), \quad y = f(t) - tf'(t)" />
                <p className="mt-2">は、<InlineMath math="x" /> の関数のグラフとみたとき、クレロー方程式の解である。さらに、媒介変数 <InlineMath math="t" /> に対応する点で、この曲線は直線解 <InlineMath math="y = tx + f(t)" /> に接する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="dx/dt = -f''(t) \neq 0" /> であり、<InlineMath math="f''" /> は連続なので符号が一定である。よって <InlineMath math="x = -f'(t)" /> は <InlineMath math="t" /> について狭義単調で、逆関数 <InlineMath math="t = t(x)" /> をもつ。この曲線は <InlineMath math="x" /> の関数 <InlineMath math="y(x) = f(t(x)) - t(x)f'(t(x))" /> のグラフであり、逆関数の微分法から</p>
                <BlockMath math="\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{f'(t) - f'(t) - tf''(t)}{-f''(t)} = t" />
                <p className="mt-2">である。したがって <InlineMath math="p = t" /> であり</p>
                <BlockMath math="xp + f(p) = -tf'(t) + f(t) = y" />
                <p className="mt-2">となるので、この曲線は解である。</p>
                <p className="mt-2">次に、直線 <InlineMath math="y = tx + f(t)" /> に <InlineMath math="x = -f'(t)" /> を代入すると <InlineMath math="y = -tf'(t) + f(t)" /> となるので、媒介変数 <InlineMath math="t" /> に対応する点は直線上にある。その点での曲線の傾きは <InlineMath math="t" /> で、直線の傾きも <InlineMath math="t" /> であるから、両者はその点で接する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この曲線解は、直線解の族のどの直線とも異なるので、Definition 1.1-2 の特異解です。次の項では、この特異解を「直線族の包絡線」として幾何学的にとらえます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">包絡線と特異解</h2>

            <p>
                直線解の族を一つの図に描くと、直線たちが一つの曲線を外側から包むように並びます。この曲線を表す概念が包絡線です。
            </p>

            <ContentBox type="definition" title="Definition 1.5-2 (包絡線)">
                <p>媒介変数 <InlineMath math="C" /> をもつ平面曲線の族 <InlineMath math="\{\Gamma_C\}" /> に対し、平面曲線 <InlineMath math="E" /> が次をみたすとき、<InlineMath math="E" /> を族 <InlineMath math="\{\Gamma_C\}" /> の<b>包絡線（envelope）</b>という：<InlineMath math="E" /> の各点 <InlineMath math="P" /> に対し、<InlineMath math="P" /> を通り <InlineMath math="P" /> で <InlineMath math="E" /> に接する族の曲線 <InlineMath math="\Gamma_C" /> が存在し、<InlineMath math="E" /> の相異なる点にはそれぞれ相異なる <InlineMath math="\Gamma_C" /> が接する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.5-2 (放物線を包む直線族)">
                <p>直線族 <InlineMath math="y = Cx - C^2/4" /> を考える。放物線 <InlineMath math="y = x^2" /> 上の点 <InlineMath math="(a, a^2)" /> における接線は <InlineMath math="y = 2ax - a^2" /> であり、これは <InlineMath math="C = 2a" /> とした族の直線 <InlineMath math="y = 2ax - (2a)^2/4" /> に一致する。異なる <InlineMath math="a" /> には異なる <InlineMath math="C = 2a" /> が対応するので、放物線 <InlineMath math="y = x^2" /> はこの直線族の包絡線である。</p>

            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<><InlineMath math="y=Cx-C^2/4" /> の直線族と、その包絡線 <InlineMath math="y=x^2" />。包絡線は、各直線に接する。</>}>
                <Fig1_5_1 />
            </Figure>

            <p>
                Example 1.5-2 の放物線 <InlineMath math="y = x^2" /> は、Example 1.5-1 のクレロー方程式に Theorem 1.5-2 を当てはめた曲線と一致します。一般にも、包絡線は二つの式から <InlineMath math="C" /> を消去して求められます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (クレロー方程式の特異解と包絡線)">
                <p>Theorem 1.5-2 の仮定のもとで、Theorem 1.5-2 の曲線は直線族 <InlineMath math="y = Cx + f(C)" />（<InlineMath math="C \in K" />）の包絡線である。この曲線上の点 <InlineMath math="(x, y)" /> は、ある <InlineMath math="C \in K" /> について</p>
                <BlockMath math="y = Cx + f(C), \quad x + f'(C) = 0" />
                <p className="mt-2">を同時にみたす。したがって、二つの式から <InlineMath math="C" /> を消去すれば曲線の方程式が得られる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.5-2 より、媒介変数 <InlineMath math="t" /> の点は直線 <InlineMath math="y = tx + f(t)" /> 上にあり、そこで曲線と直線は接する。<InlineMath math="t" /> が異なれば直線の傾き <InlineMath math="t" /> も異なるので、相異なる点には相異なる直線が接する。よって曲線は直線族の包絡線である。また、媒介変数 <InlineMath math="t" /> の点では <InlineMath math="C = t" /> として <InlineMath math="x = -f'(C)" />、すなわち <InlineMath math="x + f'(C) = 0" /> であり、<InlineMath math="y = tx + f(t) = Cx + f(C)" /> も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Proposition 1.5-1 を使って、もう一つのクレロー方程式の特異解を求めてみましょう。
            </p>

            <ContentBox type="example" title="Example 1.5-3 (単位円の接線族)">
                <p><InlineMath math="y = xp + \sqrt{1 + p^2}" /> を考える。<InlineMath math="f(p) = \sqrt{1 + p^2}" /> であり</p>
                <BlockMath math="\begin{aligned} f'(p) &= \frac{p}{\sqrt{1 + p^2}}, \\ f''(p) &= \frac{1}{(1 + p^2)^{3/2}} > 0 \end{aligned}" />
                <p className="mt-2">である。Proposition 1.5-1 より <InlineMath math="x = -\dfrac{C}{\sqrt{1 + C^2}}" />、<InlineMath math="y = Cx + \sqrt{1 + C^2} = \dfrac{1}{\sqrt{1 + C^2}}" /> となる。このとき</p>
                <BlockMath math="x^2 + y^2 = \frac{C^2 + 1}{1 + C^2} = 1, \quad y > 0" />
                <p className="mt-2">であるから、特異解は半円 <InlineMath math="y = \sqrt{1 - x^2}" />（<InlineMath math="-1 < x < 1" />）である。一方、直線解 <InlineMath math="y = Cx + \sqrt{1 + C^2}" /> と原点の距離は <InlineMath math="\sqrt{1 + C^2}/\sqrt{1 + C^2} = 1" /> であり、直線解はすべて単位円の接線になっていることが確かめられる。</p>

            </ContentBox>

            <p>
                クレロー方程式は、解の一意性について重要な示唆を与えます。
            </p>

            <ContentBox type="remark" title="特異解と一意性の破れ">
                <p>Example 1.5-1 で、放物線 <InlineMath math="y = x^2" /> 上の点 <InlineMath math="(a, a^2)" /> を通る解には、放物線そのものと、そこで接する直線 <InlineMath math="y = 2ax - a^2" /> の少なくとも二つがあります。さらに、放物線を途中まで進んでから接線に乗り換えるような関数も解になります。つまり、初期条件 <InlineMath math="y(a) = a^2" /> をみたす解はただ一つではありません。どのような条件があれば解がただ一つに決まるのかは、Chapter 2 で詳しく調べます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「クレロー方程式と包絡線」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.6 では「直交曲線族」を扱います。
            </p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クレロー方程式 <InlineMath math="y = xp + f(p)" /> は、直線族 <InlineMath math="y = Cx + f(C)" /> を一般解にもつ（Theorem 1.5-1）。</li>
                    <li><InlineMath math="f'' \neq 0" /> のとき、<InlineMath math="x = -f'(t)" />、<InlineMath math="y = f(t) - tf'(t)" /> で表される曲線は特異解であり、各点で直線解に接する（Theorem 1.5-2）。</li>
                    <li>特異解は直線族の包絡線であり、<InlineMath math="y = Cx + f(C)" /> と <InlineMath math="x + f'(C) = 0" /> から <InlineMath math="C" /> を消去して求められる（Proposition 1.5-1）。</li>
                    <li>包絡線上の点では解が一意でなく、一意性の問題は Chapter 2 で扱う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
