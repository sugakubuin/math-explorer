import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function TripleIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">変数をもう1つ増やして、空間の領域の上で関数を足し合わせることを考えます。これが三重積分（Triple Integral）です。空間内の密度の分布から全体の質量を求めるなど、物理的な応用で重要な役割を果たします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 三重積分の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">三重積分の定義と意味</h2>

            <p>
                二重積分のときと同様に、領域を細かく分割してリーマン和を構成します。
            </p>

            <p className="leading-relaxed">定義の作り方は、これまでと変わりません。領域を小さな直方体に分け、各部分の代表点での値に体積を掛けて足し合わせ、分割を細かくします。関数の値がつねに <InlineMath math="1" /> であれば、得られる和は領域の体積そのものに近づきます。</p>

            <ContentBox type="definition" title="Definition 6.2-1 （三重積分）">
                <p>
                    3次元空間 <InlineMath math="xyz" /> 内の有界な閉領域 <InlineMath math="V" /> において、関数 <InlineMath math="f(x, y, z)" /> が定義されているとする。
                    <InlineMath math="V" /> を小さな部分に分割し、それぞれの体積を <InlineMath math="\Delta V_i" />、代表点を <InlineMath math="(x_i, y_i, z_i)" /> として、リーマン和
                </p>
                <BlockMath math="\sum_{i=1}^n f(x_i, y_i, z_i) \Delta V_i" />
                <p>
                    を作る。分割を限りなく細かくしたとき、分割の仕方や代表点の選び方によらずリーマン和が一定の値に近づくならば、関数 <InlineMath math="f" /> は領域 <InlineMath math="V" /> で積分可能であるという。
                    この極限値を <InlineMath math="V" /> 上の<strong>三重積分</strong>といい、次のように表す：
                </p>
                <BlockMath math="\iiint_V f(x, y, z) \, dx dy dz \quad \text{または} \quad \iiint_V f(x, y, z) \, dV" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 （リーマン和による三重積分の計算）">
                <p>
                    立方体 <InlineMath math="V = [0, 1]^3" />（<InlineMath math="0 \le x, y, z \le 1" />）上で <InlineMath math="f(x, y, z) = xyz" /> を考える。各辺を <InlineMath math="n" /> 等分して <InlineMath math="n^3" /> 個の小立方体（体積 <InlineMath math="1/n^3" />）に分け、各小立方体の、座標が最も大きい頂点 <InlineMath math="(i/n, j/n, k/n)" /> を代表点にとると、リーマン和は
                </p>
                <BlockMath math="\left( \frac{1}{n^2} \sum_{i=1}^n i \right)^3 = \left( \frac{n+1}{2n} \right)^3 \to \frac{1}{8}" />
                <p>
                    となる。<InlineMath math="f" /> は連続なので積分可能であり、リーマン和の極限が積分の値を与える。よって <InlineMath math="\displaystyle \iiint_V xyz \, dV = \frac{1}{8}" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">三重積分のグラフは4次元になるので、図に描いて体積として理解することはできません。その代わりに、次のような意味づけが役に立ちます。</p>

            <ContentBox type="remark" title="三重積分の意味と活用例">
                <p>
                    四次元のグラフを描くことはできないため、直感的に捉えにくい部分がありますが、以下のように「物理量」として解釈すると極めて自然です。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <strong>体積：</strong> <InlineMath math="f(x,y,z) = 1" /> として積分すると、領域 <InlineMath math="V" /> の<strong>体積</strong>になる。<br />
                        <InlineMath math="\displaystyle \iiint_V 1 \, dx dy dz = (\text{領域 } V \text{ の体積})" />
                    </li>
                    <li>
                        <strong>質量：</strong> <InlineMath math="f(x,y,z)" /> を領域各点における「密度」とみなすと、積分の結果は領域全体の<strong>質量</strong>になる。
                    </li>
                    <li>
                        <strong>重心：</strong> それぞれの座標に密度を掛けて積分し、全体の質量で割ることで、立体の<strong>重心（質量中心）</strong>を計算できる。
                    </li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">定義のとおりに和の極限を計算することは、ほとんどの場合、現実的ではありません。そこで、二重積分の場合と同じように、1変数の積分の繰り返しに直します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 累次積分への変換
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">累次積分への変換</h2>

            <p>
                二重積分と同じように、三重積分も1変数の積分を3回繰り返すことで計算します。これもフビニの定理の拡張です。
            </p>

            <p className="leading-relaxed">積分の順序を決めるには、領域をどの方向に貫くかを考えます。<InlineMath math="z" /> の方向に直線を引くと、直線は下の面から入り、上の面から出ていきます。この2つの面が内側の積分の区間になり、残りの2変数は、領域を <InlineMath math="xy" /> 平面に落とした影の上を動きます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 （三重積分のフビニの定理・累次積分）">
                <p>
                    立体領域 <InlineMath math="V" /> が、<InlineMath math="xy" /> 平面上の領域 <InlineMath math="D" /> に対して、高さ <InlineMath math="z" /> が2つの関数 <InlineMath math="E_1(x,y), E_2(x,y)" /> で挟まれていると表せる場合：
                </p>
                <BlockMath math="\begin{aligned} V = \{ (x,y,z) \mid\ & (x,y) \in D, \\ & E_1(x,y) \le z \le E_2(x,y) \} \end{aligned}" />
                <p><InlineMath math="f" /> が <InlineMath math="V" /> 上で連続で、<InlineMath math="E_1, E_2" /> が連続ならば、三重積分は、まず <InlineMath math="z" /> について積分し、その後に <InlineMath math="D" /> 上で二重積分を行う形に帰着できる。</p>
                <BlockMath math="\begin{aligned} &\iiint_V f(x,y,z) \, dx dy dz \\ &\quad = \iint_D \left( \int_{E_1(x,y)}^{E_2(x,y)} f(x,y,z) \, dz \right) dx dy \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    Theorem 6.1-1 と同じく、<InlineMath math="V" /> を含む直方体を小直方体に分けたリーマン和を、まず <InlineMath math="z" /> の方向の和、次に <InlineMath math="(x, y)" /> の方向の和の順にまとめる。<InlineMath math="z" /> の方向の和は、<InlineMath math="(x, y)" /> を固定した1変数の積分 <InlineMath math="\displaystyle \int_{E_1(x,y)}^{E_2(x,y)} f\,dz" /> のリーマン和になっており、残りはその <InlineMath math="D" /> 上のリーマン和になる。
                    分割を細かくした極限を正当化する詳細は、二重積分の場合と同様に微分積分学II で扱う。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">領域が別の向きにも同様の形で表せれば、<InlineMath math="x \to y \to z" /> や <InlineMath math="z \to x \to y" /> など、どの順序で積分しても結果は同じです。領域の表しやすさに応じて、計算が楽になる順序を選びます。</p>

            <ContentBox type="example" title="Example 6.2-2 （三重積分の計算）">
                <p>
                    領域 <InlineMath math="V = \{ (x,y,z) \mid 0 \le x \le 1, \, 0 \le y \le 1, \, 0 \le z \le y \}" /> における関数 <InlineMath math="f(x,y,z) = 2x+y+z" /> の三重積分 <InlineMath math="\displaystyle \iiint_V (2x+y+z) \, dV" /> を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    積分領域の順序を外側から <InlineMath math="x, y, z" /> の順に定めて累次積分を行う。
                </p>
                <BlockMath math="\int_0^1 \left( \int_0^1 \left( \int_0^y (2x+y+z) \, dz \right) dy \right) dx" />
                <p>1つ目の積分（<InlineMath math="z" /> について、<InlineMath math="x, y" /> は定数）：</p>
                <BlockMath math="\begin{aligned} \int_0^y (2x+y+z) \, dz &= \left[ (2x+y)z + \frac{1}{2}z^2 \right]_{z=0}^{y} \\ &= (2x+y)y + \frac{1}{2}y^2 \\ &= 2xy + \frac{3}{2}y^2\end{aligned}" />
                <p>2つ目の積分（<InlineMath math="y" /> について、<InlineMath math="x" /> は定数）：</p>
                <BlockMath math="\begin{aligned} \int_0^1 \left( 2xy + \frac{3}{2}y^2 \right) dy &= \left[ xy^2 + \frac{1}{2}y^3 \right]_{y=0}^1 \\ &= x + \frac{1}{2} \end{aligned}" />
                <p>3つ目の積分（<InlineMath math="x" /> について）：</p>
                <BlockMath math="\int_0^1 \left( x + \frac{1}{2} \right) \, dx = \left[ \frac{1}{2}x^2 + \frac{1}{2}x \right]_0^1 = \frac{1}{2} + \frac{1}{2} = 1" />
                <p>したがって、この三重積分の値は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この計算では、内側の積分から順に、外側の変数を定数とみなして実行しました。内側の積分の区間には、外側の変数が含まれてもかまいませんが、外側の区間には、内側の変数が現れてはいけません。最後の結果が定数になることは、立式の確かめになります。同じ考え方は、変数が4つ以上の積分にも、そのまま通用します。この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>立体領域を細かく分割して足し合わせるのが<strong>三重積分</strong>であり、体積や質量、重心の計算に利用される（Definition 6.2-1）。</li>
                    <li>二重積分のときと同様に、<strong>フビニの定理</strong>を用いて1変数関数の定積分を3回繰り返す（累次積分）ことで機械的に計算できる（Theorem 6.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
