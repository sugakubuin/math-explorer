import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AbelAdditionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">三角関数の加法定理は、逆正弦の積分の言葉では「2つの積分の和が、再び1つの積分になる」という主張です。オイラーは楕円積分にも同じ現象があることを示し、アーベルはそれを一般の代数曲線へ拡張しました。本節では、この加法定理を2つの形で証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">加法定理は、三角関数の理論の中心にある公式でした。楕円関数でも同じような公式があるかどうかは、これが本当に「新しい三角関数」といえるかを左右します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの加法定理</h2>

            <ContentBox type="theorem" title="Theorem 1.5-1 (sn の加法定理)">
                <p><InlineMath math="0 \le k < 1" /> とする。実数 <InlineMath math="u, v" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\mathrm{sn}(u+v) = \\ &\frac{\mathrm{sn}\,u\,\mathrm{cn}\,v\,\mathrm{dn}\,v + \mathrm{sn}\,v\,\mathrm{cn}\,u\,\mathrm{dn}\,u}{1 - k^2\,\mathrm{sn}^2u\,\mathrm{sn}^2v} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c = u + v" /> を固定し、<InlineMath math="s_1 = \mathrm{sn}\,u" />、<InlineMath math="s_2 = \mathrm{sn}(c - u)" /> を <InlineMath math="u" /> の関数とみる。どちらも</p>
                <BlockMath math="s'' = -(1 + k^2)s + 2k^2s^3" />
                <p>を満たす。<InlineMath math="W = s_1's_2 - s_1s_2'" />、<InlineMath math="D = 1 - k^2s_1^2s_2^2" /> とおくと、<InlineMath math="W' = 2k^2s_1s_2(s_1^2 - s_2^2)" /> である。また <InlineMath math="(s')^2 = (1 - s^2)(1 - k^2s^2)" /> より</p>
                <BlockMath math="W\,(s_1s_2)' = (s_2^2 - s_1^2)\,D" />
                <p>となる。この2式から <InlineMath math="W'D = WD'" /> が従うので、<InlineMath math="W/D" /> は定数である。<InlineMath math="u = 0" /> での値は <InlineMath math="\mathrm{sn}\,c" /> である。<InlineMath math="s_2' = -\mathrm{cn}\,v\,\mathrm{dn}\,v" /> より <InlineMath math="W" /> は右辺の分子に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="k = 0" /> なら、これは正弦の加法定理です。積分の形に書き直すと、歴史的な公式が得られます。</p>

            <p className="leading-relaxed">右辺には <InlineMath math="u" /> と <InlineMath math="v" /> のそれぞれの値だけが現れます。2点での関数の値がわかれば、和の点での値が代数的な計算で求まるということです。</p>

            <ContentBox type="example" title="Example 1.5-1 (レムニスケートの倍角公式)">
                <p><InlineMath math="\displaystyle \int_0^x dt/\sqrt{1 - t^4}" /> では、同じ議論が <InlineMath math="k^2 = -1" /> で成り立つ。<InlineMath math="x" /> までの弧長の2倍となる点 <InlineMath math="z" /> は次で与えられる。</p>
                <BlockMath math="z = \frac{2x\sqrt{1 - x^4}}{1 + x^4}" />
                <p><InlineMath math="z" /> は <InlineMath math="x" /> から四則と平方根で作れる。ファニャーノはこれを使って、レムニスケートの弧を定規とコンパスで2等分した。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">オイラーの公式は式の変形で証明しましたが、なぜそのような公式が存在するのかは見えにくいままです。図形の言葉で述べ直すと、理由がはっきりします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">アーベルの加法定理</h2>
            <p className="leading-relaxed">加法定理の本質は、代数曲線と直線の交点にあります。曲線を <InlineMath math="y^2 = 4x^3 - g_2x - g_3" />（右辺は重根をもたない）とし、無限遠の点を <InlineMath math="O" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 1.5-2 (アーベルの加法定理)">
                <p>直線が曲線と3点 <InlineMath math="P_1, P_2, P_3" />（重複度を込める）で交わるとする。このとき、周期を法として次が成り立つ。</p>
                <BlockMath math="\sum_{i=1}^3\int_O^{P_i}\frac{dx}{y} \equiv 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直線 <InlineMath math="y = mx + b" /> の係数を動かす。交点の <InlineMath math="x" /> 座標は</p>
                <BlockMath math="\Phi(x) = 4x^3 - g_2x - g_3 - (mx + b)^2" />
                <p>の根 <InlineMath math="x_i" /> である。<InlineMath math="\Phi(x_i) = 0" /> を微分すると <InlineMath math="\Phi'(x_i)\,dx_i = 2y_i(x_i\,dm + db)" /> なので</p>
                <BlockMath math="\sum_{i=1}^3\frac{dx_i}{y_i} = 2\sum_{i=1}^3\frac{x_i\,dm + db}{\Phi'(x_i)} = 0" />
                <p>となる。最後の等号は、次数1以下の多項式 <InlineMath math="q" /> に対して <InlineMath math="\displaystyle \sum q(x_i)/\Phi'(x_i) = 0" /> となることによる。実際、2次以下の多項式 <InlineMath math="\displaystyle \sum_i q(x_i)\,\frac{\Phi(x)}{(x - x_i)\,\Phi'(x_i)}" /> は3点で <InlineMath math="q" /> と一致するので <InlineMath math="q" /> に等しく、その <InlineMath math="x^2" /> の係数は <InlineMath math="\displaystyle 4\sum q(x_i)/\Phi'(x_i)" /> である。重根のある直線は例外で、残りの直線の全体は連結だから、和は定数である。直線を無限遠直線に近づけると3点はすべて <InlineMath math="O" /> に近づくので、定数は周期を法として <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、積分の値を <InlineMath math="u(P)" /> と書けば、共線な3点は <InlineMath math="u(P_1) + u(P_2) + u(P_3) \equiv 0" /> を満たします。</p>

            <p className="leading-relaxed">直線の方程式を曲線の式に代入すると3次方程式になるので、交点はちょうど3個です。この代数的な事実が、積分の間の関係を生み出しています。最も簡単な直線で確かめます。</p>

            <ContentBox type="example" title="Example 1.5-2 (垂直な直線)">
                <p>直線 <InlineMath math="x = c" /> は、曲線と <InlineMath math="(c, y)" />、<InlineMath math="(c, -y)" />、<InlineMath math="O" /> で交わる。<InlineMath math="u(O) = 0" /> なので、<InlineMath math="u(c, -y) \equiv -u(c, y)" /> となる。これは <InlineMath math="y" /> の符号を変えると <InlineMath math="dx/y" /> の符号が変わることに対応する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="群法則の予告">
                <p>Theorem 1.5-2 は、曲線の点に「共線な3点の和は <InlineMath math="0" />」という演算を入れると、積分 <InlineMath math="u" /> が群の準同型になることを述べています。これが楕円曲線の群法則です。第5章では、<InlineMath math="\wp" /> 関数を使ってこの対応を完全な形で確立します。</p>
            </ContentBox>
            <p className="leading-relaxed">加法定理は、代数曲線の上の点の間の代数的な関係として理解できました。この見方は、第6章で曲線の群構造として完成します。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{sn}(u+v)" /> は、<InlineMath math="u" /> と <InlineMath math="v" /> での値の代数的な式で表せる（Theorem 1.5-1）。</li>
                    <li>直線と3次曲線の3交点では、第一種積分の和が周期を法として <InlineMath math="0" /> になる（Theorem 1.5-2）。</li>
                    <li>この関係は、楕円曲線の点の加法に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
