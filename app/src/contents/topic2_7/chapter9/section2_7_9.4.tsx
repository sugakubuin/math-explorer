import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RelatedDiophantineEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ペル方程式の右辺 <InlineMath math="1" /> を他の整数に変えた方程式も、同じ道具で調べられます。本節では、右辺を <InlineMath math="-1" /> にした負のペル方程式と、一般の整数 <InlineMath math="N" /> にした方程式を扱います。解をもつための必要条件と、解が一つあれば無限に作れることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">負のペル方程式</h2>

            <p>
                Example 9.1-3 で <InlineMath math="N(1 + \sqrt{2}) = -1" /> を見ました。このようにノルムが <InlineMath math="-1" /> になる元を探す問題を考えます。
            </p>

            <ContentBox type="definition" title="Definition 9.4-1 (負のペル方程式)">
                <p>平方数でない正の整数 <InlineMath math="d" /> について、方程式</p>
                <BlockMath math="x^2 - dy^2 = -1" />
                <p className="mt-2">を<b>負のペル方程式（negative Pell equation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 9.4-1 (負のペル方程式の解)">
                <p>(1) <InlineMath math="d = 2" /> のとき、<InlineMath math="1^2 - 2 \cdot 1^2 = -1" /> より <InlineMath math="(1, 1)" /> は解である。</p>
                <p className="mt-2">(2) <InlineMath math="d = 5" /> のとき、<InlineMath math="2^2 - 5 \cdot 1^2 = -1" /> より <InlineMath math="(2, 1)" /> は解である。</p>
                <p className="mt-2">(3) <InlineMath math="d = 10" /> のとき、<InlineMath math="3^2 - 10 \cdot 1^2 = -1" /> より <InlineMath math="(3, 1)" /> は解である。</p>

            </ContentBox>

            <p>
                ペル方程式とは違い、負のペル方程式はいつでも解けるわけではありません。合同式（Chapter 4）を使うと、解がないことを簡単に示せる場合があります。
            </p>

            <ContentBox type="proposition" title="Proposition 9.4-1 (負のペル方程式が解をもたない条件)">
                <p>次のいずれかが成り立つならば、負のペル方程式 <InlineMath math="x^2 - dy^2 = -1" /> は整数解をもたない。</p>
                <p className="mt-2">(1) <InlineMath math="d" /> が <InlineMath math="4" /> で割り切れる。</p>
                <p className="mt-2">(2) <InlineMath math="d" /> が、<InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素因数 <InlineMath math="p" /> をもつ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 解 <InlineMath math="(x, y)" /> があるとすると、<InlineMath math="4 \mid d" /> より <InlineMath math="x^2 = dy^2 - 1 \equiv -1 \equiv 3 \pmod 4" /> である。しかし平方数を <InlineMath math="4" /> で割った余りは <InlineMath math="0" /> か <InlineMath math="1" /> である（<InlineMath math="x" /> が偶数なら <InlineMath math="x^2 \equiv 0" />、奇数なら <InlineMath math="x^2 \equiv 1" />）。これは矛盾である。</p>
                <p className="mt-2">(2) 解 <InlineMath math="(x, y)" /> があるとすると、<InlineMath math="p \mid d" /> より <InlineMath math="x^2 \equiv -1 \pmod p" /> である。特に <InlineMath math="p \nmid x" /> なので、フェルマーの小定理（Theorem 5.1-1）より <InlineMath math="x^{p-1} \equiv 1 \pmod p" /> である。一方、<InlineMath math="p = 4m + 3" /> とすると <InlineMath math="(p - 1)/2 = 2m + 1" /> は奇数なので</p>
                <BlockMath math="x^{p-1} = (x^2)^{(p-1)/2} \equiv (-1)^{2m+1} = -1 \pmod p" />
                <p className="mt-2">である。よって <InlineMath math="1 \equiv -1 \pmod p" />、すなわち <InlineMath math="p \mid 2" /> となり、<InlineMath math="p \geq 3" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                条件にあてはまる <InlineMath math="d" /> と、あてはまらないのに解がない <InlineMath math="d" /> を見ます。
            </p>

            <ContentBox type="example" title="Example 9.4-2 (解をもたない例)">
                <p>(1) <InlineMath math="d = 3" />、<InlineMath math="d = 7" /> は <InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数そのものなので、Proposition 9.4-1 (2) より解をもたない。<InlineMath math="d = 12" /> は <InlineMath math="4" /> で割り切れるので (1) より解をもたない。</p>
                <p className="mt-2">(2) <InlineMath math="d = 34 = 2 \times 17" /> はどちらの条件にもあてはまらないが、負のペル方程式は解をもたない。実際、Definition 9.2-1 の漸化式で計算すると、<InlineMath math="k = 0, 1, 2, 3, 4" /> で <InlineMath math="(P_k, Q_k) = (0, 1), (5, 9), (4, 2), (4, 9), (5, 1)" />、<InlineMath math="(P_5, Q_5) = (5, 9)" /> であり、<InlineMath math="\sqrt{34} = [5; \overline{1, 4, 1, 10}]" /> である。<InlineMath math="k \geq 1" /> で <InlineMath math="Q_k = 1" /> となるのは <InlineMath math="k" /> が <InlineMath math="4" /> の倍数のときだけなので、Proposition 9.2-1 よりノルムが <InlineMath math="\pm 1" /> の近似分数は <InlineMath math="p_{k-1}^2 - 34 q_{k-1}^2 = (-1)^k = 1" /> をみたすものだけである。Theorem 9.2-2 より負のペル方程式の正の解は近似分数から得られるので、解は存在しない。なおペル方程式の基本解は <InlineMath math="k = 4" /> の <InlineMath math="35/6" /> で、<InlineMath math="35^2 - 34 \times 6^2 = 1225 - 1224 = 1" /> である。</p>
                <p className="mt-2">このように、Proposition 9.4-1 の条件は解をもたないための十分条件だが、必要条件ではない。</p>

            </ContentBox>

            <p>
                負のペル方程式に解があると、2乗することでペル方程式の解が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.4-2 (負のペル方程式の解の2乗)">
                <p><InlineMath math="(a, b)" /> が負のペル方程式 <InlineMath math="x^2 - dy^2 = -1" /> の解ならば</p>
                <BlockMath math="(a + b\sqrt{d})^2 = (a^2 + db^2) + 2ab\sqrt{d}" />
                <p className="mt-2">により、<InlineMath math="(a^2 + db^2, 2ab)" /> はペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ノルムの乗法性（Proposition 9.1-2）より <InlineMath math="N((a + b\sqrt{d})^2) = N(a + b\sqrt{d})^2 = (-1)^2 = 1" /> である。<InlineMath math="(a + b\sqrt{d})^2" /> を展開すると主張の形になるので、<InlineMath math="(a^2 + db^2, 2ab)" /> はペル方程式の解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="d = 13" /> で、Example 9.2-4 の途中に現れた解を使います。
            </p>

            <ContentBox type="example" title={<span>Example 9.4-3 (<InlineMath math="d = 13" /> の場合)</span>}>
                <p>Example 9.2-4 の近似分数 <InlineMath math="18/5" /> は <InlineMath math="18^2 - 13 \times 5^2 = 324 - 325 = -1" /> をみたす。Proposition 9.4-2 より</p>
                <BlockMath math="\begin{aligned} (18 + 5\sqrt{13})^2 &= (324 + 13 \times 25) + 2 \times 18 \times 5\sqrt{13} \\ &= 649 + 180\sqrt{13} \end{aligned}" />
                <p className="mt-2">であり、ペル方程式の基本解 <InlineMath math="(649, 180)" /> が得られる。第9近似分数まで調べなくても、第4近似分数から基本解がわかる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の <InlineMath math="x^2 - dy^2 = N" /></h2>

            <p>
                右辺を一般の整数にすると、解があるかどうかは <InlineMath math="N" /> によってさまざまです。
            </p>

            <ContentBox type="definition" title="Definition 9.4-2 (一般化されたペル方程式)">
                <p>平方数でない正の整数 <InlineMath math="d" /> と <InlineMath math="0" /> でない整数 <InlineMath math="N" /> について、方程式</p>
                <BlockMath math="x^2 - dy^2 = N" />
                <p className="mt-2">を<b>一般化されたペル方程式（generalized Pell equation）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 9.4-4 (解がある場合とない場合)">
                <p>(1) <InlineMath math="x^2 - 2y^2 = 7" /> について、<InlineMath math="3^2 - 2 \cdot 1^2 = 9 - 2 = 7" /> なので <InlineMath math="(3, 1)" /> は解である。</p>
                <p className="mt-2">(2) <InlineMath math="x^2 - 5y^2 = 2" /> は整数解をもたない。実際、解があれば <InlineMath math="x^2 \equiv 2 \pmod 5" /> である。しかし <InlineMath math="x \equiv 0, \pm 1, \pm 2 \pmod 5" /> に応じて <InlineMath math="x^2 \equiv 0, 1, 4 \pmod 5" /> なので、平方数を <InlineMath math="5" /> で割った余りは <InlineMath math="0, 1, 4" /> のいずれかであり、<InlineMath math="2" /> にはならない。</p>

            </ContentBox>

            <p>
                解が一つ見つかれば、ペル方程式の解を掛けることで、解はいくらでも作れます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.4-3 (一般化されたペル方程式の解の無限性)">
                <p><InlineMath math="(u, v)" /> が <InlineMath math="x^2 - dy^2 = N" /> の解で、<InlineMath math="(x, y)" /> がペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> の解ならば</p>
                <BlockMath math="(u + v\sqrt{d})(x + y\sqrt{d}) = (ux + dvy) + (uy + vx)\sqrt{d}" />
                <p className="mt-2">により、<InlineMath math="(ux + dvy, uy + vx)" /> も <InlineMath math="x^2 - dy^2 = N" /> の解である。特に、<InlineMath math="x^2 - dy^2 = N" /> が解を一つもてば、解は無限に存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ノルムの乗法性（Proposition 9.1-2）より、積のノルムは <InlineMath math="N \cdot 1 = N" /> である。</p>
                <p className="mt-2">後半を示す。Theorem 9.2-1 より正の解が存在するので、Proposition 9.1-3 の証明のように <InlineMath math="\varepsilon > 1" /> をノルム <InlineMath math="1" /> の元とすると、<InlineMath math="\varepsilon^n" />（<InlineMath math="n \geq 1" />）はすべてノルム <InlineMath math="1" /> で互いに異なる。<InlineMath math="\mu = u + v\sqrt{d}" /> は <InlineMath math="N(\mu) = N \neq 0" /> より <InlineMath math="0" /> でないので、<InlineMath math="\mu\varepsilon^n" /> も互いに異なり、前半よりすべてノルム <InlineMath math="N" /> である。表示の一意性（Lemma 8.4-1）から、対応する整数の組も互いに異なる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Example 9.4-4 の解から、新しい解を作ってみます。
            </p>

            <ContentBox type="example" title={<span>Example 9.4-5 (<InlineMath math="x^2 - 2y^2 = 7" /> の新しい解)</span>}>
                <p>解 <InlineMath math="(3, 1)" /> に、ペル方程式 <InlineMath math="x^2 - 2y^2 = 1" /> の解 <InlineMath math="3 + 2\sqrt{2}" /> を掛けると</p>
                <BlockMath math="(3 + \sqrt{2})(3 + 2\sqrt{2}) = 9 + 6\sqrt{2} + 3\sqrt{2} + 4 = 13 + 9\sqrt{2}" />
                <p className="mt-2">である。<InlineMath math="13^2 - 2 \times 9^2 = 169 - 162 = 7" /> であり、<InlineMath math="(13, 9)" /> は新しい解である。</p>

            </ContentBox>

            <p>
                一般化されたペル方程式の解全体の構造は、さらに深い理論につながります。
            </p>

            <ContentBox type="remark" title="2次形式と類数への展望">
                <p>Proposition 9.4-3 で作った解 <InlineMath math="\mu\varepsilon^n" /> の全体を一つの系列と考えると、一般化されたペル方程式の解は有限個の系列に分かれることが知られています。例えば <InlineMath math="x^2 - 2y^2 = 7" /> では <InlineMath math="3 + \sqrt{2}" /> と <InlineMath math="3 - \sqrt{2}" /> から始まる二つの系列があります。どのような <InlineMath math="N" /> に対して解が存在するかという問題は、ガウスが『整数論研究』で展開した2元2次形式の理論や、類数と呼ばれる不変量に結びつきます。これらはより進んだ整数論で扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「関連する不定方程式」の内容を、次にまとめます。続く §9.5 では「ピタゴラス数」に進みます。
            </p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="x^2 - dy^2 = -1" /> を負のペル方程式という。<InlineMath math="4 \mid d" /> か、<InlineMath math="d" /> が <InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素因数をもつなら解はない（Proposition 9.4-1）。この条件は十分条件だが必要条件ではない（<InlineMath math="d = 34" />）。</li>
                    <li>負のペル方程式の解を2乗するとペル方程式の解が得られる（Proposition 9.4-2）。</li>
                    <li><InlineMath math="x^2 - dy^2 = N" /> を一般化されたペル方程式という。合同式で解がないことを示せる場合がある。</li>
                    <li>解が一つあれば、ペル方程式の解を掛けて解が無限に得られる（Proposition 9.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
