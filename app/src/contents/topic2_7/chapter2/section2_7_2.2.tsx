import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function LinearDiophantineEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.1 のベズーの等式は、方程式 <InlineMath math="ax + by = \gcd(a, b)" /> が整数解をもつという主張でした。本節では右辺を一般の整数 <InlineMath math="c" /> に変えた方程式 <InlineMath math="ax + by = c" /> を考え、整数解が存在する条件と、解全体の形を完全に決定します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の存在条件</h2>

            <p>
                方程式の解を実数の範囲で探すと、<InlineMath math="ax + by = c" /> は直線を表し、解は無数にあります。整数解に限ると、解が存在しないこともあります。このように整数解を探す方程式を考えます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (1次不定方程式)">
                <p>整数 <InlineMath math="a, b, c" />（<InlineMath math="a, b" /> の少なくとも一方は <InlineMath math="0" /> でない）について、方程式</p>
                <BlockMath math="ax + by = c" />
                <p className="mt-2">をみたす整数の組 <InlineMath math="(x, y)" /> を求める問題を<b>1次不定方程式（linear Diophantine equation、1次ディオファントス方程式）</b>といい、その組を<b>整数解</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (整数解の有無)">
                <p>(1) <InlineMath math="3x + 5y = 1" /> は <InlineMath math="(x, y) = (2, -1)" /> を整数解にもつ。実際 <InlineMath math="6 - 5 = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="6x + 10y = 15" /> は整数解をもたない。整数 <InlineMath math="x, y" /> に対して左辺 <InlineMath math="6x + 10y = 2(3x + 5y)" /> は偶数だが、右辺 <InlineMath math="15" /> は奇数だからである。</p>

            </ContentBox>

            <p>
                (2) で左辺が偶数になったのは、<InlineMath math="6" /> と <InlineMath math="10" /> がともに <InlineMath math="2" /> の倍数だからです。一般に左辺はいつも <InlineMath math="\gcd(a, b)" /> の倍数になります。この観察が、解の存在条件のすべてであることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (1次不定方程式の可解性)">
                <p>1次不定方程式 <InlineMath math="ax + by = c" /> が整数解をもつための必要十分条件は</p>
                <BlockMath math="\gcd(a, b) \mid c" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \gcd(a, b)" /> とおく。</p>
                <p className="mt-2">必要性：整数解 <InlineMath math="(x_0, y_0)" /> があるとする。<InlineMath math="d \mid a" />、<InlineMath math="d \mid b" /> なので、Proposition 1.1-2 より <InlineMath math="d \mid (ax_0 + by_0) = c" /> である。</p>
                <p className="mt-2">十分性：<InlineMath math="d \mid c" /> とし、<InlineMath math="c = dk" /> とおく。ベズーの等式（Theorem 2.1-1）より <InlineMath math="ax' + by' = d" /> となる整数 <InlineMath math="x', y'" /> がある。両辺に <InlineMath math="k" /> を掛けると</p>
                <BlockMath math="a(kx') + b(ky') = dk = c" />
                <p className="mt-2">なので、<InlineMath math="(kx', ky')" /> は整数解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                十分性の証明は、解の作り方も与えています。ベズー係数を求めて、それを <InlineMath math="c/d" /> 倍すればよいのです。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (特殊解の構成)">
                <p><InlineMath math="6x + 10y = 8" /> を考える。<InlineMath math="\gcd(6, 10) = 2" /> は <InlineMath math="8" /> を割り切るので、Theorem 2.2-1 より整数解が存在する。ベズーの等式 <InlineMath math="6 \times 2 + 10 \times (-1) = 2" /> の両辺を <InlineMath math="8/2 = 4" /> 倍すると</p>
                <BlockMath math="6 \times 8 + 10 \times (-4) = 8" />
                <p className="mt-2">であり、<InlineMath math="(8, -4)" /> が整数解である。実際 <InlineMath math="48 - 40 = 8" /> である。</p>

            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>1次不定方程式 <InlineMath math="6x+10y=8" /> の整数解は、直線上の格子点であり、特殊解 <InlineMath math="(8,-4)" /> から <InlineMath math="(5,-3)" /> ずつ進んだ点が、すべての解である。</>}>
                <Fig2_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解全体の記述</h2>

            <p>
                一つの解が見つかったとき、他の解はどのように得られるでしょうか。<InlineMath math="(8, -4)" /> から <InlineMath math="x" /> を <InlineMath math="5" /> 増やし <InlineMath math="y" /> を <InlineMath math="3" /> 減らすと、<InlineMath math="6 \times 5 - 10 \times 3 = 0" /> なので左辺は変わりません。このような「ずらし方」がすべてであることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (解全体の構造)">
                <p><InlineMath math="a, b" /> を <InlineMath math="0" /> でない整数、<InlineMath math="d = \gcd(a, b)" /> とし、<InlineMath math="(x_0, y_0)" /> を <InlineMath math="ax + by = c" /> の一つの整数解とする。このとき整数解全体は</p>
                <BlockMath math="x = x_0 + \frac{b}{d}t, \quad y = y_0 - \frac{a}{d}t \quad (t \in \mathbb{Z})" />
                <p className="mt-2">で与えられる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a' = a/d" />、<InlineMath math="b' = b/d" /> とおく。Proposition 2.1-1 より <InlineMath math="d = \gcd(da', db') = d\gcd(a', b')" /> なので <InlineMath math="\gcd(a', b') = 1" /> であり、ベズーの等式より <InlineMath math="a'u + b'v = 1" /> となる整数 <InlineMath math="u, v" /> がある。</p>
                <p className="mt-2">まず上の形の組が解であることを確かめる。</p>
                <BlockMath math="\begin{aligned} a\left(x_0 + b't\right) + b\left(y_0 - a't\right) &= ax_0 + by_0 \\ &\quad + (ab' - ba')t \\ &= c + (da'b' - db'a')t = c \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">逆に <InlineMath math="(x, y)" /> を任意の整数解とする。<InlineMath math="ax + by = c = ax_0 + by_0" /> より <InlineMath math="a(x - x_0) = -b(y - y_0)" /> であり、両辺を <InlineMath math="d" /> で割ると</p>
                <BlockMath math="a'(x - x_0) = -b'(y - y_0)" />
                <p className="mt-2">である。<InlineMath math="X = x - x_0" /> とおき、<InlineMath math="a'u + b'v = 1" /> の両辺に <InlineMath math="X" /> を掛けると</p>
                <BlockMath math="\begin{aligned} X &= a'X u + b'X v \\ &= -b'(y - y_0)u + b'Xv \\ &= b'\bigl(-(y - y_0)u + Xv\bigr) \end{aligned}" />
                <p className="mt-2">となる。よって <InlineMath math="t = -(y - y_0)u + Xv" /> とおくと <InlineMath math="t" /> は整数で <InlineMath math="x - x_0 = b't" /> である。これを <InlineMath math="a'(x - x_0) = -b'(y - y_0)" /> に代入すると <InlineMath math="a'b't = -b'(y - y_0)" /> であり、<InlineMath math="b' \neq 0" /> で割って <InlineMath math="y - y_0 = -a't" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一般解の公式に現れるのが <InlineMath math="b" /> と <InlineMath math="a" /> そのものではなく、<InlineMath math="d" /> で割った <InlineMath math="b/d" /> と <InlineMath math="a/d" /> である点が重要です。具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-3 (一般解の計算)">
                <p><InlineMath math="21x + 35y = 14" /> を解く。<InlineMath math="\gcd(21, 35) = 7" /> は <InlineMath math="14" /> を割り切るので解がある。両辺を <InlineMath math="7" /> で割ると <InlineMath math="3x + 5y = 2" /> である。<InlineMath math="3 \times 2 + 5 \times (-1) = 1" /> を <InlineMath math="2" /> 倍して特殊解 <InlineMath math="(4, -2)" /> を得る。Theorem 2.2-2 より一般解は</p>
                <BlockMath math="x = 4 + 5t, \quad y = -2 - 3t \quad (t \in \mathbb{Z})" />
                <p className="mt-2">である。<InlineMath math="t = 1" /> のとき <InlineMath math="(9, -5)" /> で、<InlineMath math="21 \times 9 + 35 \times (-5) = 189 - 175 = 14" /> と確かめられる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (非負整数解の決定)">
                <p><InlineMath math="7x + 11y = 100" /> の非負整数解を求める。<InlineMath math="y = 0, 1, 2, 3, 4" /> を順に試すと、<InlineMath math="100 - 11y" /> が <InlineMath math="7" /> の倍数になる最初のものは <InlineMath math="y = 4" /> で、<InlineMath math="100 - 44 = 56 = 7 \times 8" /> より特殊解 <InlineMath math="(8, 4)" /> を得る。<InlineMath math="\gcd(7, 11) = 1" /> なので一般解は</p>
                <BlockMath math="x = 8 + 11t, \quad y = 4 - 7t \quad (t \in \mathbb{Z})" />
                <p className="mt-2">である。<InlineMath math="x \geq 0" /> より <InlineMath math="t \geq -8/11" />、すなわち <InlineMath math="t \geq 0" />、<InlineMath math="y \geq 0" /> より <InlineMath math="t \leq 4/7" />、すなわち <InlineMath math="t \leq 0" /> なので <InlineMath math="t = 0" /> に限る。よって非負整数解は <InlineMath math="(8, 4)" /> だけである。これは「<InlineMath math="7" /> 円切手と <InlineMath math="11" /> 円切手でちょうど <InlineMath math="100" /> 円を作る方法はただ一通り」と読める。</p>

            </ContentBox>

            <p>
                不定方程式は、古代から現代まで続く整数論の大きな流れの一つです。
            </p>

            <ContentBox type="remark" title="ディオファントスと不定方程式">
                <p>整数解や有理数解を探す方程式は、3世紀のアレクサンドリアの数学者ディオファントスの著書『算術』にちなんでディオファントス方程式と呼ばれます。1次の場合は本節で完全に解けましたが、2次以上になると状況は一変します。Chapter 9 では、2次の不定方程式の代表例であるペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> を、連分数を使って解きます。フェルマーが『算術』の余白に書き込んだ「最終定理」も、<InlineMath math="x^n + y^n = z^n" /> という不定方程式についての主張でした。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「1次不定方程式の解全体」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「拡張ユークリッド法のアルゴリズム」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整数解を求める方程式 <InlineMath math="ax + by = c" /> を1次不定方程式という。</li>
                    <li>整数解をもつための必要十分条件は <InlineMath math="\gcd(a, b) \mid c" /> である（Theorem 2.2-1）。</li>
                    <li>一つの解 <InlineMath math="(x_0, y_0)" /> から、解全体は <InlineMath math="x = x_0 + (b/d)t" />、<InlineMath math="y = y_0 - (a/d)t" />（<InlineMath math="d = \gcd(a, b)" />）と表される（Theorem 2.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
