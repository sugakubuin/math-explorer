import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ComplexDefinitionAndArithmetic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                複素解析は、複素数を変数とする関数の微分と積分を調べる分野です。実数の世界では解けなかった方程式 <InlineMath math="x^2 + 1 = 0" /> を解けるように数を広げると、微分と積分の理論が驚くほど整然としたものになります。本節では、複素数を実数の組として厳密に定義し、四則演算と共役複素数の性質を確かめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">進め方は次のとおりです。まず実数の組に和と積を定め、それが体になることを確かめます。これによって、実数で身に付けた式の変形を安心して使えるようになります。次に、複素数に特有の操作である共役を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複素数の定義と四則演算</h2>

            <p>
                複素数は「<InlineMath math="i^2 = -1" /> を満たす <InlineMath math="i" />」を形式的に付け加えたものと説明されることがありますが、そのような <InlineMath math="i" /> が矛盾なく存在することは自明ではありません。そこで、実数の組に演算を定めることで複素数を構成します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (複素数)">
                <p>実数の組 <InlineMath math="(a, b)" /> 全体の集合に、和と積を</p>
                <BlockMath math="\begin{aligned} (a, b) + (c, d) &= (a + c,\ b + d), \\ (a, b)(c, d) &= (ac - bd,\ ad + bc) \end{aligned}" />
                <p className="mt-2">で定める。この演算を備えた集合を<b>複素数体（complex number field）</b>といい <InlineMath math="\mathbb{C}" /> で表し、その元を<b>複素数（complex number）</b>という。実数 <InlineMath math="a" /> を <InlineMath math="(a, 0)" /> と同一視し、<InlineMath math="i = (0, 1)" /> を<b>虚数単位（imaginary unit）</b>という。このとき <InlineMath math="(a, b) = a + bi" /> と書ける。<InlineMath math="z = a + bi" /> に対し、<InlineMath math="a" /> を<b>実部（real part）</b> <InlineMath math="\mathrm{Re}\, z" />、<InlineMath math="b" /> を<b>虚部（imaginary part）</b> <InlineMath math="\mathrm{Im}\, z" /> という。<InlineMath math="\mathrm{Re}\, z = 0" /> かつ <InlineMath math="z \neq 0" /> である複素数を<b>純虚数（purely imaginary number）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (定義による計算)">
                <p>積の定義より <InlineMath math="i^2 = (0, 1)(0, 1) = (0 \cdot 0 - 1 \cdot 1,\ 0 \cdot 1 + 1 \cdot 0) = (-1, 0) = -1" /> である。また <InlineMath math="(a, 0)(c, d) = (ac, ad)" /> なので、実数倍は成分ごとの倍になり、<InlineMath math="(a, b) = (a, 0) + (b, 0)(0, 1) = a + bi" /> が確かめられる。具体的には</p>
                <BlockMath math="\begin{aligned} (2 + 3i) + (1 - i) &= 3 + 2i, \\ (2 + 3i)(1 - i) &= (2 \cdot 1 - 3 \cdot (-1)) \\ &\quad + (2 \cdot (-1) + 3 \cdot 1)i \\ &= 5 + i \end{aligned}" />
                <p className="mt-2">である。この積は、<InlineMath math="i^2 = -1" /> を用いて文字式として展開した結果 <InlineMath math="2 - 2i + 3i - 3i^2 = 5 + i" /> と一致する。</p>

            </ContentBox>

            <p>
                定義された演算が、実数と同じ計算規則を満たすことを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (複素数体)">
                <p><InlineMath math="\mathbb{C}" /> は体である。すなわち、和と積はともに結合法則と交換法則を満たし、分配法則が成り立ち、<InlineMath math="0" /> が和の単位元、<InlineMath math="1" /> が積の単位元であり、各元は和に関する逆元をもち、<InlineMath math="0" /> でない各元は積に関する逆元をもつ。<InlineMath math="z = a + bi \neq 0" /> の逆元は</p>
                <BlockMath math="\frac{1}{z} = \frac{a - bi}{a^2 + b^2}" />
                <p className="mt-2">で与えられる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和については成分ごとの実数の和なので、結合法則・交換法則・単位元 <InlineMath math="0 = (0, 0)" />・逆元 <InlineMath math="-(a, b) = (-a, -b)" /> はいずれも実数の性質から従う。積の交換法則は、<InlineMath math="(a, b)(c, d)" /> と <InlineMath math="(c, d)(a, b)" /> の成分がともに <InlineMath math="(ac - bd,\ ad + bc)" /> となることからわかる。結合法則は</p>
                <BlockMath math="\begin{aligned} \bigl((a, b)(c, d)\bigr)(e, f) &= (ace - bde - adf - bcf, \\ &\qquad acf - bdf + ade + bce) \end{aligned}" />
                <p className="mt-2">を計算し、<InlineMath math="(a, b)\bigl((c, d)(e, f)\bigr)" /> も同じ成分になることを展開で確かめればよい。分配法則も同様に成分の計算で確かめられる。<InlineMath math="(1, 0)(c, d) = (c, d)" /> より <InlineMath math="1" /> は積の単位元である。最後に <InlineMath math="z = a + bi \neq 0" /> なら <InlineMath math="a^2 + b^2 > 0" /> であり、</p>
                <BlockMath math="(a + bi) \cdot \frac{a - bi}{a^2 + b^2} = \frac{a^2 + b^2 + (-ab + ab)i}{a^2 + b^2} = 1" />
                <p className="mt-2">となるので、示した式が逆元を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆数の公式を使えば、割り算は「分母と分子に分母の符号を変えたものを掛ける」計算になります。
            </p>

            <ContentBox type="example" title="Example 1.1-2 (商の計算)">
                <p><InlineMath math="(1 + 2i)/(3 - i)" /> を計算する。<InlineMath math="1/(3 - i) = (3 + i)/(3^2 + 1^2) = (3 + i)/10" /> なので</p>
                <BlockMath math="\begin{aligned} \frac{1 + 2i}{3 - i} &= \frac{(1 + 2i)(3 + i)}{10} \\ &= \frac{3 + i + 6i + 2i^2}{10} = \frac{1 + 7i}{10} \\ &= \frac{1}{10} + \frac{7}{10}i \end{aligned}" />
                <p className="mt-2">である。検算として <InlineMath math="(3 - i)(1 + 7i)/10 = (3 + 21i - i - 7i^2)/10 = (10 + 20i)/10 = 1 + 2i" /> となり、分子に戻る。</p>

            </ContentBox>

            <p>
                実数と同じ四則演算ができる一方で、実数にあって複素数にない性質もあります。
            </p>

            <ContentBox type="remark" title="複素数には大小関係がない">
                <p>実数の大小関係は「<InlineMath math="x > 0" /> かつ <InlineMath math="y > 0" /> なら <InlineMath math="x + y > 0" />、<InlineMath math="xy > 0" />」「<InlineMath math="x \neq 0" /> なら <InlineMath math="x > 0" /> または <InlineMath math="-x > 0" /> のちょうど一方」という性質をもちます。複素数にこのような順序を入れようとすると、<InlineMath math="i \neq 0" /> なので <InlineMath math="i > 0" /> または <InlineMath math="-i > 0" /> のどちらかが成り立ち、どちらの場合も <InlineMath math="i^2 = (-i)^2 = -1 > 0" /> となります。一方 <InlineMath math="1 = 1^2 > 0" /> なので <InlineMath math="0 = -1 + 1 > 0" /> となり矛盾します。したがって、複素数どうしの不等式 <InlineMath math="z < w" /> は意味をもちません。以後、不等式に現れるのは絶対値や実部・虚部などの実数だけです。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでは、実数と共通する性質を見てきました。次に扱う共役は、虚部の符号だけを変えるという、複素数ならではの操作です。<InlineMath math="z" /> と <InlineMath math="\overline{z}" /> があれば、実部と虚部を取り出すことも、大きさを測ることもできます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">共役複素数</h2>

            <p>
                複素数の計算では、虚部の符号を反転させる操作がいたるところに現れます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (共役複素数)">
                <p><InlineMath math="z = a + bi" /> に対し、<InlineMath math="a - bi" /> を <InlineMath math="z" /> の<b>共役複素数（complex conjugate）</b>といい、<InlineMath math="\overline{z}" /> または <InlineMath math="z^*" /> で表す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (共役の計算)">
                <p><InlineMath math="z = 3 - 4i" /> のとき <InlineMath math="\overline{z} = 3 + 4i" /> であり、</p>
                <BlockMath math="\begin{aligned} z + \overline{z} &= 6 = 2\,\mathrm{Re}\, z, \\ z - \overline{z} &= -8i = 2i\,\mathrm{Im}\, z, \\ z\overline{z} &= 9 - 16i^2 = 25 \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="z\overline{z}" /> が負でない実数になることは、一般に <InlineMath math="(a + bi)(a - bi) = a^2 + b^2" /> からわかる。</p>

            </ContentBox>

            <p>
                共役をとる操作は、四則演算と両立します。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (共役の性質)">
                <p><InlineMath math="z, w \in \mathbb{C}" /> に対して次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\overline{z + w} = \overline{z} + \overline{w}" />、<InlineMath math="\overline{zw} = \overline{z}\,\overline{w}" />、<InlineMath math="w \neq 0" /> のとき <InlineMath math="\overline{z/w} = \overline{z}/\overline{w}" />。</p>
                <p className="mt-2">(2) <InlineMath math="\overline{\overline{z}} = z" />。</p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{Re}\, z = (z + \overline{z})/2" />、<InlineMath math="\mathrm{Im}\, z = (z - \overline{z})/(2i)" />。</p>
                <p className="mt-2">(4) <InlineMath math="z" /> が実数であるための必要十分条件は <InlineMath math="\overline{z} = z" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z = a + bi" />、<InlineMath math="w = c + di" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="\overline{z + w} = (a + c) - (b + d)i = \overline{z} + \overline{w}" /> である。積は <InlineMath math="zw = (ac - bd) + (ad + bc)i" /> より <InlineMath math="\overline{zw} = (ac - bd) - (ad + bc)i" /> であり、一方 <InlineMath math="\overline{z}\,\overline{w} = (a - bi)(c - di) = (ac - bd) - (ad + bc)i" /> なので一致する。商については <InlineMath math="z = (z/w) \cdot w" /> の共役をとると、積の場合から <InlineMath math="\overline{z} = \overline{z/w} \cdot \overline{w}" /> となる。<InlineMath math="\overline{w} \neq 0" /> なので両辺を <InlineMath math="\overline{w}" /> で割ればよい。</p>
                <p className="mt-2">(2) 虚部の符号を2回反転させるともとに戻る。</p>
                <p className="mt-2">(3) <InlineMath math="z + \overline{z} = 2a" />、<InlineMath math="z - \overline{z} = 2bi" /> による。</p>
                <p className="mt-2">(4) <InlineMath math="\overline{z} = z" /> は <InlineMath math="b = -b" />、すなわち <InlineMath math="b = 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                共役の性質から、実係数の方程式の解について次のことがわかります。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (実係数多項式の根)">
                <p><InlineMath math="p(z) = a_n z^n + \cdots + a_1 z + a_0" /> の係数がすべて実数なら、Proposition 1.1-2 (1)(4) より</p>
                <BlockMath math="\overline{p(z)} = \overline{a_n}\,\overline{z}^n + \cdots + \overline{a_0} = a_n \overline{z}^n + \cdots + a_0 = p(\overline{z})" />
                <p className="mt-2">である。よって <InlineMath math="p(z) = 0" /> なら <InlineMath math="p(\overline{z}) = \overline{0} = 0" /> となり、実数でない根は共役なものと対で現れる。たとえば <InlineMath math="z^2 - 2z + 5 = 0" /> の解は解の公式より <InlineMath math="z = 1 \pm \sqrt{-4} = 1 \pm 2i" /> であり、確かに互いに共役である。</p>

            </ContentBox>

            <p>
                本節で定義した複素数体の要点をまとめます。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素数は実数の組 <InlineMath math="(a, b) = a + bi" /> に和と積を定めたもので、<InlineMath math="i^2 = -1" /> が成り立つ。</li>
                    <li><InlineMath math="\mathbb{C}" /> は体であり、<InlineMath math="0" /> でない <InlineMath math="z = a + bi" /> の逆数は <InlineMath math="(a - bi)/(a^2 + b^2)" /> である。</li>
                    <li>複素数には四則演算と両立する大小関係がない。</li>
                    <li>共役 <InlineMath math="\overline{z}" /> は四則演算と可換で、<InlineMath math="\mathrm{Re}\, z = (z + \overline{z})/2" />、<InlineMath math="\mathrm{Im}\, z = (z - \overline{z})/(2i)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
