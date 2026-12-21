import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FiniteFieldsAndMinimalPolynomials() {
    const th = 'border border-slate-300 dark:border-slate-600 px-4 py-1';
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">BCH 符号の構成と復号では、<InlineMath math="\mathbb{F}_{q^m}" /> の元どうしの和と積を、実際に計算することが何度も必要になります。この章の例は、ほとんどが <InlineMath math="\mathbb{F}_8" /> と <InlineMath math="\mathbb{F}_{16}" /> の上で行います。そこで、この節では、原始多項式から有限体の具体的な表を作る方法と、元の最小多項式の求め方を、まとめて整理します。</p>

            <p className="leading-relaxed">有限体の存在と一意性や、乗法群が巡回群であることは、体論で扱われています。ここでは、それらを、符号の計算に使いやすい形に言い直します。乗法は指数の足し算で、加法はベクトルの足し算で行うので、表を 1 枚作っておけば、手計算が簡単になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\mathbb{F}_{q^m}" /> の構成と計算</h2>

            <p className="leading-relaxed"><InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="m" /> 次の既約多項式 <InlineMath math="p(x)" /> があれば、剰余環 <InlineMath math="\mathbb{F}_q[x]/(p)" /> は <InlineMath math="q^m" /> 元の体になります。その乗法群は巡回群ですが、<InlineMath math="x" /> の類が、その生成元になっているとは限りません。生成元になる場合を、特に区別します。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (原始多項式)">
                <p><InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="m" /> 次の既約多項式 <InlineMath math="p(x)" /> の根 <InlineMath math="\alpha" /> が、<InlineMath math="\mathbb{F}_q(\alpha)" /> の乗法群の生成元であるとき、すなわち <InlineMath math="\alpha" /> の位数が <InlineMath math="q^m - 1" /> であるとき、<InlineMath math="p" /> を<b>原始多項式</b>という。</p>
                <p className="mt-2">原始多項式の根 <InlineMath math="\alpha" /> を使うと、0 でない元を <InlineMath math="\alpha^j" />（<b>冪表示</b>）と書ける。同じ元を、<InlineMath math="1, \alpha, \ldots, \alpha^{m-1}" /> の <InlineMath math="\mathbb{F}_q" /> 係数の 1 次結合として書く表示を、<b>ベクトル表示</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (F_8 の冪表示とベクトル表示)">
                <p><InlineMath math="x^3 + x + 1" /> は、<InlineMath math="\mathbb{F}_2" /> 上で既約であり、<InlineMath math="\alpha^3 = \alpha + 1" /> である。<InlineMath math="\mathbb{F}_8 = \mathbb{F}_2[x]/(x^3 + x + 1)" /> の 0 でない 7 元は、次の表のとおりである（ベクトル表示は、<InlineMath math="1, \alpha, \alpha^2" /> の係数を並べたもの）。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}>冪表示</th>
                                <th className={th}><InlineMath math="\alpha^0" /></th>
                                <th className={th}><InlineMath math="\alpha^1" /></th>
                                <th className={th}><InlineMath math="\alpha^2" /></th>
                                <th className={th}><InlineMath math="\alpha^3" /></th>
                                <th className={th}><InlineMath math="\alpha^4" /></th>
                                <th className={th}><InlineMath math="\alpha^5" /></th>
                                <th className={th}><InlineMath math="\alpha^6" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={th}>多項式</td>
                                <td className={th}><InlineMath math="1" /></td>
                                <td className={th}><InlineMath math="\alpha" /></td>
                                <td className={th}><InlineMath math="\alpha^2" /></td>
                                <td className={th}><InlineMath math="\alpha + 1" /></td>
                                <td className={th}><InlineMath math="\alpha^2 + \alpha" /></td>
                                <td className={th}><InlineMath math="\alpha^2 + \alpha + 1" /></td>
                                <td className={th}><InlineMath math="\alpha^2 + 1" /></td>
                            </tr>
                            <tr>
                                <td className={th}>ベクトル</td>
                                <td className={th}>100</td>
                                <td className={th}>010</td>
                                <td className={th}>001</td>
                                <td className={th}>110</td>
                                <td className={th}>011</td>
                                <td className={th}>111</td>
                                <td className={th}>101</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">前の行から次の行へは、<InlineMath math="\alpha" /> をかけ、<InlineMath math="\alpha^3" /> が出たら <InlineMath math="\alpha + 1" /> に置き換える。たとえば <InlineMath math="\alpha \cdot \alpha^2 = \alpha^3 = \alpha + 1" />、<InlineMath math="\alpha \cdot \alpha^3 = \alpha^2 + \alpha" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この表を、一般の原始多項式で作れることを確かめます。冪表示は積に、ベクトル表示は和に向いているので、2 つを行き来しながら計算します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (原始多項式による体の表示)">
                <p><InlineMath math="p" /> を <InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="m" /> 次の原始多項式とし、その根を <InlineMath math="\alpha" /> とする。このとき、<InlineMath math="\mathbb{F}_q(\alpha) = \mathbb{F}_q[x]/(p)" /> は <InlineMath math="q^m" /> 元の体で、0 でない元は、次の <InlineMath math="q^m - 1" /> 個である。</p>
                <BlockMath math="\alpha^0,\ \alpha^1,\ \ldots,\ \alpha^{q^m - 2}" />
                <p>積は指数の加算（<InlineMath math="q^m - 1" /> を法とする）、和はベクトル表示の成分ごとの加算で計算できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> は既約なので、<InlineMath math="\mathbb{F}_q[x]/(p)" /> は体で、<InlineMath math="1, x, \ldots, x^{m-1}" /> を基底とする <InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="m" /> 次元ベクトル空間である。よって <InlineMath math="q^m" /> 個の元をもち、その乗法群の位数は <InlineMath math="q^m - 1" /> である。</p>
                <p className="mt-2"><InlineMath math="p" /> が原始多項式なので、<InlineMath math="\alpha" /> の位数は <InlineMath math="q^m - 1" /> である。よって、<InlineMath math="\alpha^0, \ldots, \alpha^{q^m - 2}" /> は互いに異なる <InlineMath math="q^m - 1" /> 個の元で、乗法群の元をすべて尽くす。積 <InlineMath math="\alpha^i \alpha^j = \alpha^{i+j}" /> は、<InlineMath math="\alpha^{q^m - 1} = 1" /> により、指数の加算を <InlineMath math="q^m - 1" /> で割った余りで計算できる。和は、ベクトル空間の演算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n = 15" /> の BCH 符号で使う <InlineMath math="\mathbb{F}_{16}" /> の表も、同じ方法で作っておきます。</p>

            <ContentBox type="example" title="Example 5.1-2 (F_16 の冪表と計算)">
                <p><InlineMath math="x^4 + x + 1" /> は <InlineMath math="\mathbb{F}_2" /> 上の原始多項式で、<InlineMath math="\alpha^4 = \alpha + 1" /> である。<InlineMath math="\mathbb{F}_{16} = \mathbb{F}_2[x]/(x^4 + x + 1)" /> の冪表は、次のとおりである（ベクトル表示は、<InlineMath math="1, \alpha, \alpha^2, \alpha^3" /> の係数）。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}>冪</th>
                                <th className={th}>ベクトル</th>
                                <th className={th}>冪</th>
                                <th className={th}>ベクトル</th>
                                <th className={th}>冪</th>
                                <th className={th}>ベクトル</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={th}><InlineMath math="\alpha^0" /></td><td className={th}>1000</td>
                                <td className={th}><InlineMath math="\alpha^5" /></td><td className={th}>0110</td>
                                <td className={th}><InlineMath math="\alpha^{10}" /></td><td className={th}>1110</td>
                            </tr>
                            <tr>
                                <td className={th}><InlineMath math="\alpha^1" /></td><td className={th}>0100</td>
                                <td className={th}><InlineMath math="\alpha^6" /></td><td className={th}>0011</td>
                                <td className={th}><InlineMath math="\alpha^{11}" /></td><td className={th}>0111</td>
                            </tr>
                            <tr>
                                <td className={th}><InlineMath math="\alpha^2" /></td><td className={th}>0010</td>
                                <td className={th}><InlineMath math="\alpha^7" /></td><td className={th}>1101</td>
                                <td className={th}><InlineMath math="\alpha^{12}" /></td><td className={th}>1111</td>
                            </tr>
                            <tr>
                                <td className={th}><InlineMath math="\alpha^3" /></td><td className={th}>0001</td>
                                <td className={th}><InlineMath math="\alpha^8" /></td><td className={th}>1010</td>
                                <td className={th}><InlineMath math="\alpha^{13}" /></td><td className={th}>1011</td>
                            </tr>
                            <tr>
                                <td className={th}><InlineMath math="\alpha^4" /></td><td className={th}>1100</td>
                                <td className={th}><InlineMath math="\alpha^9" /></td><td className={th}>0101</td>
                                <td className={th}><InlineMath math="\alpha^{14}" /></td><td className={th}>1001</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">積は指数の加算で、<InlineMath math="\alpha^7 \cdot \alpha^{11} = \alpha^{18} = \alpha^3" /> である。和はベクトルの加算で、<InlineMath math="\alpha^5 + \alpha^{10} = 0110 + 1110 = 1000 = 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小多項式</h2>

            <p className="leading-relaxed">BCH 符号の生成多項式は、いくつかの元を根にもつ、最も次数の小さい <InlineMath math="\mathbb{F}_q" /> 係数の多項式です。そのような多項式を作る材料が、次の最小多項式です。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (最小多項式)">
                <p>元 <InlineMath math="\beta \in \mathbb{F}_{q^m}" /> に対し、<InlineMath math="\beta" /> を根にもつ <InlineMath math="\mathbb{F}_q" /> 上の、次数が最小のモニック多項式を、<InlineMath math="\beta" /> の <InlineMath math="\mathbb{F}_q" /> 上の<b>最小多項式</b>といい、<InlineMath math="m_\beta(x)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (F_16 での最小多項式)">
                <p><InlineMath math="\mathbb{F}_{16}" /> で、<InlineMath math="\alpha" /> は <InlineMath math="x^4 + x + 1" /> の根なので、<InlineMath math="m_\alpha = x^4 + x + 1" /> である。<InlineMath math="\alpha^5" /> は、<InlineMath math="(\alpha^5)^2 + \alpha^5 + 1 = \alpha^{10} + \alpha^5 + 1 = 0" /> を満たす（Example 5.1-2）。1 次式の根ではないので、<InlineMath math="m_{\alpha^5} = x^2 + x + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最小多項式を、根の共役（きょうやく）から直接計算する方法を示します。<InlineMath math="\beta" /> の共役とは、<InlineMath math="\beta" /> に <InlineMath math="q" /> 乗写像（フロベニウス写像）を繰り返し施して得られる元のことです。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (共役による最小多項式の表示)">
                <p><InlineMath math="\beta \in \mathbb{F}_{q^m}" /> に対し、<InlineMath math="d" /> を <InlineMath math="\beta^{q^d} = \beta" /> となる最小の正整数とする。このとき、次が成り立ち、<InlineMath math="d \mid m" /> である。</p>
                <BlockMath math="m_\beta(x) = \prod_{i=0}^{d-1} (x - \beta^{q^i})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\beta^{q^m} = \beta" /> である。<InlineMath math="\{\, j \in \mathbb{Z} \mid \beta^{q^j} = \beta \,\}" /> は、和で閉じているので、<InlineMath math="d" /> の倍数全体である。<InlineMath math="m" /> がこれに含まれるので、<InlineMath math="d \mid m" /> である。</p>
                <p className="mt-2"><InlineMath math="\displaystyle f(x) = \prod_{i=0}^{d-1}(x - \beta^{q^i})" /> とおく。<InlineMath math="f(x)^q" /> の根の集合は、<InlineMath math="\beta^{q^{i+1}}" />（<InlineMath math="i = 0, \ldots, d-1" />）で、<InlineMath math="\beta^{q^d} = \beta" /> により、<InlineMath math="f" /> の根の集合と等しい。よって、<InlineMath math="f" /> の各係数 <InlineMath math="a" /> は <InlineMath math="a^q = a" /> を満たし、<InlineMath math="f \in \mathbb{F}_q[x]" /> である。</p>
                <p className="mt-2"><InlineMath math="\beta" /> を根にもつ <InlineMath math="\mathbb{F}_q" /> 係数の多項式は、フロベニウス写像で根が根に写るので、<InlineMath math="\beta^{q^i}" /> もすべて根にもつ。よって、<InlineMath math="m_\beta" /> は <InlineMath math="f" /> で割り切れる。逆に、<InlineMath math="f" /> は <InlineMath math="\beta" /> を根にもつ <InlineMath math="\mathbb{F}_q" /> 係数のモニック多項式なので、<InlineMath math="m_\beta \mid f" /> である。ゆえに <InlineMath math="m_\beta = f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使うと、最小多項式の係数を、体の表から直接計算できます。<InlineMath math="\mathbb{F}_{16}" /> の残り 2 つの最小多項式を求めてみましょう。</p>

            <ContentBox type="example" title="Example 5.1-4 (m_{α^3} と m_{α^7})">
                <p><InlineMath math="q = 2" /> で、<InlineMath math="\alpha^3" /> の共役は <InlineMath math="\alpha^3, \alpha^6, \alpha^{12}, \alpha^{24} = \alpha^9" /> の 4 個である。したがって、次のようになる。</p>
                <BlockMath math="m_{\alpha^3}(x) = (x - \alpha^3)(x - \alpha^6)(x - \alpha^9)(x - \alpha^{12})" />
                <p>これを展開すると、次の式になる。</p>
                <BlockMath math="m_{\alpha^3}(x) = x^4 + x^3 + x^2 + x + 1" />
                <p>同様に、<InlineMath math="\alpha^7" /> の共役は <InlineMath math="\alpha^7, \alpha^{14}, \alpha^{13}, \alpha^{11}" /> で、<InlineMath math="m_{\alpha^7}(x) = x^4 + x^3 + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最小多項式は、多項式が <InlineMath math="\beta" /> を根にもつかどうかを判定する道具でもあります。また、全部の最小多項式の積を取ると、体の全元を根にもつ多項式が現れます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (最小多項式の性質)">
                <p><InlineMath math="f \in \mathbb{F}_q[x]" /> と <InlineMath math="\beta \in \mathbb{F}_{q^m}" /> に対し、次が成り立つ。</p>
                <BlockMath math="f(\beta) = 0 \iff m_\beta \mid f" />
                <p>また、<InlineMath math="x^{q^m} - x" /> は、<InlineMath math="\mathbb{F}_{q^m}" /> の相異なる最小多項式すべての積に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m_\beta \mid f" /> ならば <InlineMath math="f(\beta) = 0" /> は明らかである。逆に、<InlineMath math="f(\beta) = 0" /> とし、<InlineMath math="f = u\, m_\beta + r" />（<InlineMath math="\deg r < \deg m_\beta" />）と割り算する。<InlineMath math="r(\beta) = 0" /> で、<InlineMath math="r \in \mathbb{F}_q[x]" /> である。<InlineMath math="m_\beta" /> の次数の最小性から、<InlineMath math="r = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="x^{q^m} - x" /> の根は、<InlineMath math="\mathbb{F}_{q^m}" /> の <InlineMath math="q^m" /> 個の元すべてで、重根はない。各元 <InlineMath math="\beta" /> は <InlineMath math="m_\beta" /> の根で、前半により <InlineMath math="m_\beta \mid x^{q^m} - x" /> である。異なる最小多項式は既約なので互いに素で、全部の積が <InlineMath math="x^{q^m} - x" /> を割り切る。両辺の根の個数が等しいので、等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\mathbb{F}_{16}" /> で、この分解を確かめておきます。</p>

            <ContentBox type="example" title="Example 5.1-5 (x^16 - x の分解)">
                <p><InlineMath math="\mathbb{F}_{16}" /> の最小多項式は、<InlineMath math="1" />（<InlineMath math="x + 1" />）、<InlineMath math="0" />（<InlineMath math="x" />）、<InlineMath math="m_{\alpha^5}" />、<InlineMath math="m_\alpha" />、<InlineMath math="m_{\alpha^7}" />、<InlineMath math="m_{\alpha^3}" /> の 6 個で、次のように分解する。</p>
                <BlockMath math="\begin{aligned} x^{16} - x &= x\,(x + 1)\,(x^2 + x + 1) \\ &\quad \times (x^4 + x + 1)(x^4 + x^3 + 1)(x^4 + x^3 + x^2 + x + 1) \end{aligned}" />
                <p>次数の和は <InlineMath math="1 + 1 + 2 + 4 + 4 + 4 = 16" /> で、<InlineMath math="x^{16} - x" /> の次数に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で作った表と最小多項式は、次の節以降で BCH 符号の生成多項式を計算するときに、そのまま使います。特に、共役の集合は、前の節の円分類に、ちょうど対応しています。</p>

            <ContentBox type="remark" title="原始多項式の選び方と共役の関係">
                <p>原始多項式は、各 <InlineMath math="q" /> と <InlineMath math="m" /> について必ず存在しますが、1 つとは限りません。たとえば <InlineMath math="\mathbb{F}_{16}" /> では、<InlineMath math="x^4 + x + 1" /> と <InlineMath math="x^4 + x^3 + 1" /> の 2 つが、原始多項式になります。どれを選んでも、体としては同型です。表だけが、冪の対応で入れ替わります。</p>
                <p>Theorem 5.1-1 の共役の指数は、前の節の円分類 <InlineMath math="C_s" /> と一致します。つまり、最小多項式 <InlineMath math="m_{\alpha^s}" /> は、前の節の <InlineMath math="M_s" /> と同じものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、有限体の表の作り方と、最小多項式の求め方を整理しました。次の節では、この最小多項式の積として生成多項式を作り、BCH 符号を定義します。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原始多項式の根 <InlineMath math="\alpha" /> から、体の元は <InlineMath math="\alpha^j" />（冪表示）とベクトル表示で書け、積は指数の加算、和はベクトルの加算になる（Proposition 5.1-1）。</li>
                    <li>最小多項式は、共役 <InlineMath math="\beta, \beta^q, \ldots" /> から <InlineMath math="\displaystyle \prod (x - \beta^{q^i})" /> で求められる（Theorem 5.1-1）。</li>
                    <li><InlineMath math="f(\beta) = 0 \iff m_\beta \mid f" /> で、<InlineMath math="x^{q^m} - x" /> は最小多項式の積である（Proposition 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
