import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_2_1 } from '../figures/Figures';

export default function Section2_2_10_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で二重積分の「定義（極限）」を与えましたが、実際の極限計算で積分値を求めることは困難です。
                二重積分を具体的な計算可能な形に落とし込むための極めて重要な定理が<strong>フビニの定理</strong>（Fubini's Theorem）であり、これによって二重積分を「1変数の積分を2回繰り返す計算（<strong>累次積分</strong>）」に置き換えることができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">累次積分とフビニの定理</h2>

            <ContentBox type="theorem" title="Theorem 10.2-1 (フビニの定理)">
                <p>
                    関数 <InlineMath math="f(x, y)" /> が長方形領域 <InlineMath math="D = [a, b] \times [c, d]" /> 上で連続であるとする。
                </p>
                <p className="mt-2">
                    このとき、二重積分の値は、どちらの変数から先に積分しても等しくなる。すなわち、
                </p>
                <BlockMath math="\begin{aligned} \iint_D f(x, y) \, dA &= \int_a^b \left( \int_c^d f(x, y) \, dy \right) dx \\ &= \int_c^d \left( \int_a^b f(x, y) \, dx \right) dy \end{aligned}" />
                <p className="mt-2">
                    この右辺や中央の式のように、一つの変数に着目して積分し、その結果（残った変数の関数）をさらにもう一つの変数で積分する操作を<strong>累次積分</strong>（Iterated integral）と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>以下の議論で用いるのは、<InlineMath math="f" /> が <InlineMath math="D" /> 上で可積分であることと、各 <InlineMath math="x" /> に対して <InlineMath math="y \mapsto f(x,y)" /> が <InlineMath math="[c,d]" /> 上で可積分であることだけである。連続関数ではこれらは Theorem 10.1-1 から従う。</p>
                <p className="mt-2"><InlineMath math="F(x) = \displaystyle\int_c^d f(x,y)\,dy" /> とおく。<InlineMath math="[a,b]" /> を <InlineMath math="a = x_0 < \cdots < x_m = b" />、<InlineMath math="[c,d]" /> を <InlineMath math="c = y_0 < \cdots < y_n = d" /> と分割し、小長方形 <InlineMath math="D_{ij} = [x_{i-1}, x_i] \times [y_{j-1}, y_j]" /> 上での <InlineMath math="f" /> の下限を <InlineMath math="m_{ij}" />、上限を <InlineMath math="M_{ij}" /> とする。<InlineMath math="x \in [x_{i-1}, x_i]" /> に対して、<InlineMath math="m_{ij} \le f(x, y) \le M_{ij}" />（<InlineMath math="y \in [y_{j-1}, y_j]" />）であるから、<InlineMath math="y" /> で積分して</p>
                <BlockMath math="\sum_{j=1}^n m_{ij}\Delta y_j \le F(x) \le \sum_{j=1}^n M_{ij}\Delta y_j" />
                <p className="mt-2">を得る。したがって、<InlineMath math="F" /> の <InlineMath math="[x_{i-1}, x_i]" /> での下限は <InlineMath math="\displaystyle \sum_j m_{ij}\Delta y_j" /> 以上、上限は <InlineMath math="\displaystyle \sum_j M_{ij}\Delta y_j" /> 以下である。<InlineMath math="\Delta x_i" /> をかけて足し合わせると、<InlineMath math="F" /> の下ダルブー和は <InlineMath math="L(\Delta) = \sum m_{ij}\Delta A_{ij}" /> 以上、上ダルブー和は <InlineMath math="U(\Delta) = \sum M_{ij}\Delta A_{ij}" /> 以下である。</p>
                <p className="mt-2"><InlineMath math="f" /> は可積分であるから、分割を細かくすると <InlineMath math="U(\Delta) - L(\Delta) \to 0" /> であり、<InlineMath math="L(\Delta) \le \displaystyle\iint_D f\,dA \le U(\Delta)" /> である。これより <InlineMath math="F" /> は <InlineMath math="[a,b]" /> 上で可積分で、<InlineMath math="\displaystyle\int_a^b F(x)\,dx = \iint_D f\,dA" /> が成り立つ。<InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替えれば、もう一方の累次積分も同じ値になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 10.2-1" caption={<>フビニの定理。縦線（または横線）で領域を切り、片方の変数を固定して積分する。</>}>
                <Fig10_2_1 />
            </Figure>

            <p>
                定理を具体的な関数に適用し、2つの順序で累次積分を計算してみます。
            </p>

            <ContentBox type="example" title="Example 10.2-1 (2つの順序での累次積分)">
                <p><InlineMath math="\displaystyle\iint_{[0,1]\times[0,2]}(x + y^2)\,dA" /> を両方の順序で計算する。<InlineMath math="y" /> を先に積分すると <InlineMath math="\displaystyle\int_0^1\int_0^2(x + y^2)\,dy\,dx = \int_0^1\left(2x + \frac{8}{3}\right)dx = 1 + \frac{8}{3} = \frac{11}{3}" /> である。<InlineMath math="x" /> を先に積分すると <InlineMath math="\displaystyle\int_0^2\int_0^1(x + y^2)\,dx\,dy = \int_0^2\left(\frac{1}{2} + y^2\right)dy = 1 + \frac{8}{3} = \frac{11}{3}" /> であり、一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-2 (積分順序で計算の難しさが変わる例)">
                <p><InlineMath math="\displaystyle\int_0^1\!\!\int_0^1 ye^{xy}\,dx\,dy" /> は、<InlineMath math="x" /> を先に積分すると <InlineMath math="\displaystyle\int_0^1ye^{xy}\,dx = e^y - 1" /> であり、<InlineMath math="\displaystyle\int_0^1(e^y - 1)\,dy = e - 2" /> と簡単に計算できる。<InlineMath math="y" /> を先に積分する順序では、<InlineMath math="\displaystyle\int_0^1ye^{xy}\,dy = \dfrac{e^x}{x} - \dfrac{e^x - 1}{x^2}" /> と部分積分が必要になり、計算が煩雑になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般領域における積分順序の交換</h2>

            <p>
                上記のフビニの定理は長方形領域（積分範囲の上下限がすべて定数）のものでした。
                実際の応用では、境界が曲線で囲まれた一般領域 <InlineMath math="D" /> において積分範囲を設定し、必要に応じて積分順序を交換する技術が求められます。
            </p>

            <ContentBox type="proposition" title="Proposition 10.2-1 (積分順序の交換が可能な条件と範囲の書き換え)">
                <p><InlineMath math="g_1, g_2" /> を <InlineMath math="[a,b]" /> 上の連続関数で <InlineMath math="g_1 \le g_2" /> とし、<InlineMath math="D = \{(x,y) : a \le x \le b,\ g_1(x) \le y \le g_2(x)\}" />（縦線領域）とする。<InlineMath math="f" /> が <InlineMath math="D" /> 上で連続ならば</p>
                <BlockMath math="\iint_D f(x,y)\,dA = \int_a^b\left(\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\right)dx" />
                <p className="mt-2">が成り立つ。同様に、<InlineMath math="h_1 \le h_2" /> を <InlineMath math="[c,d]" /> 上の連続関数とし、<InlineMath math="D = \{(x,y) : c \le y \le d,\ h_1(y) \le x \le h_2(y)\}" />（横線領域）ならば</p>
                <BlockMath math="\iint_D f(x,y)\,dA = \int_c^d\left(\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\right)dy" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> を含む長方形 <InlineMath math="R = [a,b] \times [c,d']" /> を取り、<InlineMath math="D" /> の外で <InlineMath math="0" /> とした拡張を <InlineMath math="\tilde{f}" /> とする。<InlineMath math="\tilde{f}" /> は有界で、不連続点は <InlineMath math="g_1, g_2" /> のグラフ上（面積 <InlineMath math="0" />）にしかないので、ルベーグの判定条件（Remark 可積分性の判定条件）により <InlineMath math="R" /> 上で可積分であり、Definition 10.1-2 より <InlineMath math="\displaystyle\iint_D f\,dA = \iint_R\tilde{f}\,dA" /> である。</p>
                <p className="mt-2">各 <InlineMath math="x" /> に対して、<InlineMath math="y \mapsto \tilde{f}(x,y)" /> は区間 <InlineMath math="[g_1(x), g_2(x)]" /> では <InlineMath math="f" /> に等しく、その外では <InlineMath math="0" /> である有界な区分連続関数であり、可積分で、<InlineMath math="\displaystyle\int_c^{d'}\tilde{f}(x,y)\,dy = \int_{g_1(x)}^{g_2(x)}f(x,y)\,dy" /> となる。Theorem 10.2-1 の証明で用いたのは、<InlineMath math="f" /> の可積分性と各切断の可積分性だけであるから、<InlineMath math="\tilde{f}" /> に同じ議論が適用できて、<InlineMath math="\displaystyle\iint_R\tilde{f}\,dA = \int_a^b\left(\int_{g_1(x)}^{g_2(x)}f\,dy\right)dx" /> を得る。横線領域も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                縦線領域と横線領域の両方で表せる領域では、2つの累次積分が一致します。三角形の領域で確かめます。
            </p>

            <ContentBox type="example" title="Example 10.2-3 (三角形領域の積分と順序の交換)">
                <p><InlineMath math="D = \{0 \le y \le x \le 1\}" /> 上で <InlineMath math="\displaystyle\iint_D xy\,dA" /> を求める。縦線領域として <InlineMath math="\displaystyle\int_0^1\int_0^xxy\,dy\,dx = \int_0^1\frac{x^3}{2}\,dx = \frac{1}{8}" /> である。横線領域（<InlineMath math="0 \le y \le 1" />、<InlineMath math="y \le x \le 1" />）として <InlineMath math="\displaystyle\int_0^1\int_y^1xy\,dx\,dy = \int_0^1\frac{y(1 - y^2)}{2}\,dy = \frac{1}{2}\left(\frac{1}{2} - \frac{1}{4}\right) = \frac{1}{8}" /> であり、一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-4 (順序交換による計算)">
                <p><InlineMath math="\displaystyle\int_0^1\int_x^1e^{y^2}\,dy\,dx" /> は、内側の積分 <InlineMath math="\displaystyle\int_x^1e^{y^2}\,dy" /> が初等関数で表せないので、このままでは計算できない。積分領域 <InlineMath math="\{0 \le x \le 1,\ x \le y \le 1\}" /> は <InlineMath math="\{0 \le y \le 1,\ 0 \le x \le y\}" /> とも表せるので、順序を交換すると</p>
                <BlockMath math="\int_0^1\int_0^ye^{y^2}\,dx\,dy = \int_0^1ye^{y^2}\,dy = \left[\frac{1}{2}e^{y^2}\right]_0^1 = \frac{e - 1}{2}" />
                <p className="mt-2">と計算できる。</p>
            </ContentBox>

            <p>
                累次積分の順序は自由に選べますが、計算の難易度は選び方で大きく変わります。この点を整理しておきます。
            </p>

            <ContentBox type="remark" title="積分順序を交換する意義と選び方">
                <p>累次積分に行き詰まったら、領域を図示して積分順序を交換してみるのが有効です。被積分関数の形と領域の形を見て、内側の積分が初等関数で計算できる順序を選びます。この選び方は、Example 10.2-4 のように、片方の順序では計算できない積分を、もう片方の順序で計算可能にします。なお、ここで扱ったのは連続関数に対するフビニの定理であり、より一般の関数（絶対可積分な関数）に対するフビニの定理は、測度論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「累次積分とフビニの定理」について見てきました。最後に、要点をまとめておきます。次の §10.3 では「極座標への変換」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フビニの定理により、二重積分は1変数の積分を2回繰り返す「累次積分」として計算できる。</li>
                    <li>一般領域での累次積分では、領域の形状（縦線領域か横線領域か）に応じて積分範囲が変数となる。</li>
                    <li>積分順序の交換は、領域を図示して積分範囲を作り直す操作であり、解析的に積分困難な関数を計算可能にする強力なテクニックである。</li>
                    <li>フビニの定理により、二重積分は累次積分で計算でき、縦線領域・横線領域では積分順序を交換できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
