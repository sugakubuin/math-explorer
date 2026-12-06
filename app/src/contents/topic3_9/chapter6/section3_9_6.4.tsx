import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BezoutsIdentity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                整数 <InlineMath math="a, b" /> の最大公約数 <InlineMath math="d" /> は <InlineMath math="d = ax + by" /> と書けるというベズーの等式は、整数論の多くの議論の基礎でした。この節では、ベズーの等式が任意の PID で成り立つことを示し、その応用としてユークリッドの補題と一次不定方程式の可解性を導きます。また、PID でない整域ではベズーの等式が成り立たないことを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベズーの等式</h2>

            <p className="leading-relaxed">
                Proposition 6.1-2 では、<InlineMath math="(a) + (b) = (d)" /> の生成元 <InlineMath math="d" /> が最大公約数であることを示しました。<InlineMath math="d \in (a) + (b)" /> であることを言い直すと、ベズーの等式になります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ベズーの等式)">
                <p>PID <InlineMath math="D" /> の元 <InlineMath math="a, b" /> の最大公約数 <InlineMath math="d" /> は、ある <InlineMath math="x, y \in D" /> を用いて</p>
                <BlockMath math="d = ax + by" />
                <p>と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(a) + (b) = (d')" /> とすると、Proposition 6.1-2 より <InlineMath math="d'" /> は最大公約数であり、<InlineMath math="d' \in (a) + (b)" /> より <InlineMath math="d' = ax' + by'" /> と書ける。最大公約数は同伴を除いて一意なので（Proposition 5.3-1）、<InlineMath math="d = ud'" />（<InlineMath math="u" /> は単元）であり、<InlineMath math="d = a(ux') + b(uy')" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ED では、係数 <InlineMath math="x, y" /> は互除法で具体的に求められます（Theorem 5.3-1）。
            </p>

            <ContentBox type="example" title="Example 6.4-1 (ベズーの等式の例)">
                <p><InlineMath math="\gcd(12, 35) = 1" /> である。<InlineMath math="35 = 2 \cdot 12 + 11" />、<InlineMath math="12 = 1 \cdot 11 + 1" /> より</p>
                <BlockMath math="1 = 12 - 11 = 12 - (35 - 2 \cdot 12) = 3 \cdot 12 - 35" />
                <p>である。すなわち <InlineMath math="x = 3" />、<InlineMath math="y = -1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                特に、互いに素であることは「<InlineMath math="1" /> の一次結合表示」で特徴づけられます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (互いに素の特徴づけ)">
                <p>PID <InlineMath math="D" /> の元 <InlineMath math="a, b" /> について、<InlineMath math="a, b" /> が互いに素であることと、<InlineMath math="ax + by = 1" /> となる <InlineMath math="x, y \in D" /> が存在することは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>互いに素なら <InlineMath math="\gcd(a, b) = 1" /> ととれるので、Theorem 6.4-1 より <InlineMath math="ax + by = 1" /> と書ける。逆に <InlineMath math="ax + by = 1" /> なら、<InlineMath math="a, b" /> の任意の公約数 <InlineMath math="c" /> は <InlineMath math="1" /> を割るので単元であり、<InlineMath math="\gcd(a, b) \sim 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この系は、剰余環での逆元の計算に直結します。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-2 (<InlineMath math="\mathbb{Z}/35\mathbb{Z}" /> での逆元)</span>}>
                <p>Example 6.4-1 の <InlineMath math="3 \cdot 12 - 35 = 1" /> を法 35 で見ると <InlineMath math="\bar{3} \cdot \overline{12} = \bar{1}" /> である。よって <InlineMath math="\mathbb{Z}/35\mathbb{Z}" /> で <InlineMath math="\overline{12}^{-1} = \bar{3}" /> である。実際 <InlineMath math="36 = 35 + 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>

            <p className="leading-relaxed">
                ベズーの等式から、素因数分解の一意性の証明（§7.3）で鍵となるユークリッドの補題が導かれます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (ユークリッドの補題)">
                <p>PID <InlineMath math="D" /> の元 <InlineMath math="a, b, c" /> について、<InlineMath math="a \mid bc" /> かつ <InlineMath math="a, b" /> が互いに素ならば、<InlineMath math="a \mid c" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 6.4-1 より <InlineMath math="ax + by = 1" /> と書ける。両辺に <InlineMath math="c" /> を掛けると</p>
                <BlockMath math="c = a(cx) + (bc)y" />
                <p>であり、右辺の 2 項はともに <InlineMath math="a" /> で割り切れる。よって <InlineMath math="a \mid c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                多項式環での使用例を見ます。
            </p>

            <ContentBox type="example" title="Example 6.4-3 (多項式でのユークリッドの補題)">
                <p><InlineMath math="\mathbb{Q}[x]" /> で <InlineMath math="(x - 1) \mid (x + 1)f" /> とする。<InlineMath math="(x + 1) - (x - 1) = 2" /> より <InlineMath math="\frac{1}{2}(x + 1) - \frac{1}{2}(x - 1) = 1" /> なので、<InlineMath math="x - 1" /> と <InlineMath math="x + 1" /> は互いに素である。Proposition 6.4-1 より <InlineMath math="(x - 1) \mid f" />、すなわち <InlineMath math="f(1) = 0" /> である。これは <InlineMath math="(x + 1)f" /> に <InlineMath math="x = 1" /> を代入して <InlineMath math="2f(1) = 0" /> を得ることとも整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベズーの等式は、一次不定方程式がいつ解けるかを完全に答えます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (一次不定方程式)">
                <p>PID <InlineMath math="D" /> の元 <InlineMath math="a, b, c" /> について、方程式 <InlineMath math="ax + by = c" /> が <InlineMath math="x, y \in D" /> の解をもつための必要十分条件は、<InlineMath math="\gcd(a, b) \mid c" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \gcd(a, b)" /> とする。解があれば、<InlineMath math="d" /> は <InlineMath math="a, b" /> を割るので <InlineMath math="c = ax + by" /> も割る。逆に <InlineMath math="c = de" /> なら、Theorem 6.4-1 の <InlineMath math="d = ax_0 + by_0" /> に <InlineMath math="e" /> を掛けて <InlineMath math="c = a(ex_0) + b(ey_0)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                整数の例で、解を具体的に求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 6.4-4 (<InlineMath math="6x + 10y = 8" />)</span>}>
                <p><InlineMath math="\gcd(6, 10) = 2" /> は <InlineMath math="8" /> を割るので解をもつ。<InlineMath math="2 = 2 \cdot 6 - 10" /> を 4 倍して <InlineMath math="8 = 8 \cdot 6 - 4 \cdot 10" />、すなわち <InlineMath math="(x, y) = (8, -4)" /> は解である。一般解は、斉次方程式 <InlineMath math="6x + 10y = 0" /> の解 <InlineMath math="(5t, -3t)" /> を加えた <InlineMath math="(8 + 5t, -4 - 3t)" />（<InlineMath math="t \in \mathbb{Z}" />）である。一方、<InlineMath math="6x + 10y = 7" /> は <InlineMath math="2 \nmid 7" /> なので解をもたない。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.4-5 (<InlineMath math="\mathbb{Z}[x]" /> でベズーの等式が成り立たない例)</span>}>
                <p><InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="2" /> と <InlineMath math="x" /> の公約数は、<InlineMath math="2" /> の約数 <InlineMath math="\pm 1, \pm 2" /> のうち <InlineMath math="x" /> を割るもの、すなわち <InlineMath math="\pm 1" /> である。よって <InlineMath math="\gcd(2, x) = 1" /> である。しかし <InlineMath math="2f + xg" /> の定数項は偶数なので、<InlineMath math="2f + xg = 1" /> とはならない（<InlineMath math="1 \notin (2, x)" />。Example 2.2-2）。PID でない整域では、最大公約数が存在してもベズーの等式は成り立たないことがある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベズーの等式は、中国剰余定理とも密接に関係しています。
            </p>

            <ContentBox type="remark" title="ベズーの等式と中国剰余定理">
                <p>中国剰余定理（Theorem 2.6-2）の仮定 <InlineMath math="I + J = R" /> は、PID で <InlineMath math="I = (a)" />、<InlineMath math="J = (b)" /> のとき、<InlineMath math="ax + by = 1" /> となる <InlineMath math="x, y" /> が存在すること、すなわち <InlineMath math="a, b" /> が互いに素であることと同値です（Corollary 6.4-1）。このとき <InlineMath math="e_1 = by" />、<InlineMath math="e_2 = ax" /> が <InlineMath math="e_1 \equiv 1 \pmod a" />、<InlineMath math="e_1 \equiv 0 \pmod b" /> などを満たし、連立合同式の解が構成されます（Example 2.6-3）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベズーの等式：PID で <InlineMath math="\gcd(a, b) = ax + by" /> と書ける。</li>
                    <li><InlineMath math="a, b" /> が互いに素であることは <InlineMath math="ax + by = 1" /> の可解性と同値で、剰余環での逆元を与える。</li>
                    <li>ユークリッドの補題：<InlineMath math="a \mid bc" />、<InlineMath math="\gcd(a, b) = 1" /> なら <InlineMath math="a \mid c" />。</li>
                    <li><InlineMath math="ax + by = c" /> が解けることと <InlineMath math="\gcd(a, b) \mid c" /> は同値である。</li>
                    <li>PID でない <InlineMath math="\mathbb{Z}[x]" /> では <InlineMath math="\gcd(2, x) = 1" /> だがベズーの等式は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
