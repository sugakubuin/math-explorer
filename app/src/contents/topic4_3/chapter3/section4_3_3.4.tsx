import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferentialEquationOfP() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円関数の理論で最も重要な式は、<InlineMath math="\wp" /> とその導関数の間の代数関係です。証明は、ローラン展開の主要部を比べて、リウヴィルの定理を使うだけです。</p>

            <p className="leading-relaxed">結論の式を先に述べると、左辺は導関数の2乗、右辺は関数の3次式です。この形を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">位数 <InlineMath math="3" /> の <InlineMath math="\wp'" /> を2乗すると、原点に6位の極をもつ偶関数になります。これは <InlineMath math="\wp" /> の3次式でうまく打ち消せそうです。打ち消した残りが極をもたなければ、定数になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">微分方程式</h2>

            <ContentBox type="theorem" title={<span>Theorem 3.4-1 (<InlineMath math="\wp" /> の微分方程式)</span>}>
                <p><InlineMath math="\wp" /> は次の微分方程式を満たす。</p>
                <BlockMath math="(\wp')^2 = 4\wp^3 - g_2\wp - g_3" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-1 より、原点の近くで</p>
                <BlockMath math="\begin{aligned} (\wp')^2 &= \frac{4}{z^6} - \frac{24G_4}{z^2} - 80G_6 + \cdots \\ 4\wp^3 &= \frac{4}{z^6} + \frac{36G_4}{z^2} + 60G_6 + \cdots \end{aligned}" />
                <p>である。よって <InlineMath math="f = (\wp')^2 - 4\wp^3 + g_2\wp" /> では極の項が打ち消し合い、<InlineMath math="f = -g_3 + O(z^2)" /> となる。<InlineMath math="f" /> は楕円関数で格子点の外に極がないので、極をもたない。Theorem 2.4-1 より定数で、その値は <InlineMath math="-g_3" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺の3次式の根は、半周期の値です。</p>

            <p className="leading-relaxed">右辺の3次式の根は、<InlineMath math="\wp'" /> が <InlineMath math="0" /> になる点での <InlineMath math="\wp" /> の値です。前節で調べた半周期がそのまま現れます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (因数分解)">
                <p>次の分解が成り立つ。</p>
                <BlockMath math="(\wp')^2 = 4(\wp - e_1)(\wp - e_2)(\wp - e_3)" />
                <p>とくに次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &e_1 + e_2 + e_3 = 0 \\ &e_1e_2e_3 = \frac{g_3}{4} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>半周期では <InlineMath math="\wp' = 0" /> なので、<InlineMath math="e_j" /> は <InlineMath math="4x^3 - g_2x - g_3" /> の根である。3つは相異なる（Theorem 3.2-2）から、これが根のすべてである。根と係数の関係から後半が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">正方格子で、この分解を確かめます。</p>

            <p className="leading-relaxed">対称性の高い格子では一方の定数が消えるので、根の形が簡単になります。具体的な形を書き下して、分解の様子を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-1 (正方格子)">
                <p><InlineMath math="g_3 = 0" /> なので <InlineMath math="(\wp')^2 = \wp(4\wp^2 - g_2)" /> である。根は <InlineMath math="0" /> と <InlineMath math="\pm\sqrt{g_2}/2" /> で、<InlineMath math="e_3 = 0" />、<InlineMath math="e_2 = -e_1" /> という Example 3.2-2 の結果と合う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">微分方程式と右辺の分解が得られました。この式は、ほかの多くの関係を生み出します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">帰結</h2>
            <p className="leading-relaxed">微分方程式をもう一度微分すると、2階の方程式が得られます。</p>

            <ContentBox type="corollary" title="Corollary 3.4-2 (2階の方程式と漸化式)">
                <p>次が成り立つ。</p>
                <BlockMath math="\wp'' = 6\wp^2 - \frac{g_2}{2}" />
                <p>したがって、すべての <InlineMath math="G_{2k}" /> は <InlineMath math="g_2, g_3" /> の有理数係数の多項式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.4-1 を微分すると <InlineMath math="2\wp'\wp'' = (12\wp^2 - g_2)\wp'" /> となり、<InlineMath math="\wp' \not\equiv 0" /> で割る。ローラン展開 <InlineMath math="\displaystyle \wp = z^{-2} + \sum c_nz^{2n}" /> を代入して <InlineMath math="z^{2n-2}" /> の係数を比べると、<InlineMath math="n \ge 3" /> では <InlineMath math="c_n" /> が <InlineMath math="c_1, \ldots, c_{n-2}" /> の2次式で定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">係数の比較を、実際に1段だけ実行してみます。</p>

            <ContentBox type="example" title="Example 3.4-2 (重さ8の級数)">
                <p><InlineMath math="z^4" /> の係数を比べると <InlineMath math="30c_3 = 12c_3 + 6c_1^2" /> である。<InlineMath math="c_1 = 3G_4" />、<InlineMath math="c_3 = 7G_8" /> を代入して、次の恒等式を得る。</p>
                <BlockMath math="G_8 = \frac{3}{7}G_4^2" />
            </ContentBox>
            <p className="leading-relaxed">微分方程式は、<InlineMath math="\wp" /> が楕円積分の逆関数であることも示しています。</p>

            <p className="leading-relaxed">歴史的には、積分が先にあり、逆関数として楕円関数が見いだされました。ここでは順序を逆にして、関数から積分を導いています。2つの道筋が同じ対象に到達することを確認してください。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (積分表示)">
                <p><InlineMath math="w = \wp(z)" /> とすると、<InlineMath math="z" /> は周期と符号の違いを除いて次の積分で与えられる。</p>
                <BlockMath math="z = \int_w^\infty\frac{dx}{\sqrt{4x^3 - g_2x - g_3}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = \wp(t)" /> と置くと <InlineMath math="dx = \wp'(t)\,dt" /> で、平方根は <InlineMath math="\pm\wp'(t)" /> である。<InlineMath math="t \to 0" /> で <InlineMath math="x \to \infty" /> だから、符号を適切に選ぶと右辺は <InlineMath math="\displaystyle \int_0^z dt = z" /> となる。道の取り方による違いは周期に吸収される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、第1章の反転問題がワイエルシュトラスの形で解けました。</p>

            <ContentBox type="remark" title="すべては2つの定数から">
                <p>Corollary 3.4-2 は、ローラン展開のすべての係数が <InlineMath math="g_2, g_3" /> で決まることを示しています。したがって <InlineMath math="\wp" />、ひいては格子 <InlineMath math="\Lambda" /> 自体が、2つの複素数 <InlineMath math="g_2, g_3" /> だけで完全に決定されます。この事実は、次節の格子の分類で使います。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\wp" /> とその導関数は、3次曲線の方程式を満たします。解析的に定義した関数が代数曲線の座標になるという、本トピックの中心的な事実です。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\wp" /> は <InlineMath math="(\wp')^2 = 4\wp^3 - g_2\wp - g_3" /> を満たす（Theorem 3.4-1）。</li>
                    <li>右辺の根は <InlineMath math="e_1, e_2, e_3" /> で、和は <InlineMath math="0" /> である（Corollary 3.4-1）。</li>
                    <li>高次のアイゼンシュタイン級数は <InlineMath math="g_2, g_3" /> の多項式である（Corollary 3.4-2）。</li>
                    <li><InlineMath math="\wp" /> は第一種楕円積分の逆関数である（Proposition 3.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
