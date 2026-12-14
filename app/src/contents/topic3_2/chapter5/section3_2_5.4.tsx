import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TaylorExpansionAndIdentity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.1 で、正則関数は円板の上で冪級数に展開されることを見ました。本節ではこれをテイラー展開として整理し、展開が成り立つ範囲を明らかにします。さらに、零点の構造を調べて、正則関数は小さな集合の上の値で全体が決まるという一致の定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">テイラー展開は、実関数でもなじみのある道具です。違いは、実関数では展開できるかどうかを個別に確かめる必要があるのに対し、正則関数では無条件に展開できることにあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">テイラー展開</h2>

            <p>
                §5.1 の結果を、円板全体で成り立つ形にまとめます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (テイラー展開)">
                <p><InlineMath math="0 < R \le \infty" /> とし、<InlineMath math="f" /> を開円板 <InlineMath math="D(c, R)" /> 上の正則関数とする（<InlineMath math="R = \infty" /> なら <InlineMath math="D(c, R) = \mathbb{C}" />）。このとき、すべての <InlineMath math="z \in D(c, R)" /> について</p>
                <BlockMath math="f(z) = \sum_{n=0}^{\infty} \frac{f^{(n)}(c)}{n!}(z - c)^n" />
                <p className="mt-2">が成り立ち、右辺の冪級数の収束半径は <InlineMath math="R" /> 以上である。これを <InlineMath math="f" /> の <InlineMath math="c" /> における<b>テイラー展開（Taylor expansion）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z \in D(c, R)" /> を固定し、<InlineMath math="|z - c| < r < R" /> となる <InlineMath math="r" /> をとる。<InlineMath math="\overline{D}(c, r) \subset D(c, R)" /> なので、Theorem 5.1-1 と Lemma 5.1-1 より</p>
                <BlockMath math="\begin{aligned} f(z) &= \sum_{n=0}^{\infty} b_n (z - c)^n, \\ b_n &= \frac{1}{2\pi i}\oint_{|\zeta - c| = r} \frac{f(\zeta)}{(\zeta - c)^{n+1}}\,d\zeta \end{aligned}" />
                <p className="mt-2">である。グルサの公式（Theorem 5.1-2、中心 <InlineMath math="z = c" />）より <InlineMath math="b_n = f^{(n)}(c)/n!" /> であり、これは <InlineMath math="r" /> によらない。したがって冪級数 <InlineMath math="\sum f^{(n)}(c)(z - c)^n/n!" /> は <InlineMath math="D(c, R)" /> のすべての点で収束して <InlineMath math="f(z)" /> に等しい。収束半径が <InlineMath math="R" /> より小さければ、Proposition 2.3-2 (1) より <InlineMath math="D(c, R)" /> の中に級数が発散する点があるので、収束半径は <InlineMath math="R" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                テイラー展開の係数は微分係数で決まるので、既知の関数の展開が求められます。
            </p>

            <ContentBox type="example" title="Example 5.4-1 (基本的な関数のテイラー展開)">
                <p><InlineMath math="e^z" /> は整関数で、Theorem 3.1-1 よりすべての <InlineMath math="n" /> で <InlineMath math="(e^z)^{(n)} = e^z" /> なので、<InlineMath math="f^{(n)}(0) = 1" /> であり</p>
                <BlockMath math="e^z = \sum_{n=0}^{\infty} \frac{z^n}{n!} \qquad (z \in \mathbb{C})" />
                <p className="mt-2">である。これで、定義 <InlineMath math="e^{x + iy} = e^x(\cos y + i\sin y)" /> が冪級数による定義と一致することがわかった。<InlineMath math="\sin z" /> は導関数が <InlineMath math="\cos z, -\sin z, -\cos z, \sin z" /> と循環し、<InlineMath math="0" /> での値は <InlineMath math="0, 1, 0, -1" /> が繰り返されるので、<InlineMath math="\displaystyle \sin z = \sum_{n \ge 0} (-1)^n z^{2n+1}/(2n + 1)!" /> である。最後に、冪級数 <InlineMath math="\displaystyle L(z) = \sum_{n \ge 1} (-1)^{n-1}z^n/n" /> は収束半径 <InlineMath math="1" /> であり、項別微分すると <InlineMath math="\displaystyle \sum_{n \ge 1} (-1)^{n-1}z^{n-1} = 1/(1 + z)" /> となる。Example 3.3-4 より <InlineMath math="\mathrm{Log}(1 + z) - L(z)" /> は <InlineMath math="D(0, 1)" /> 上で導関数が <InlineMath math="0" /> なので定数であり、<InlineMath math="z = 0" /> での値は <InlineMath math="0" /> なので、<InlineMath math="|z| < 1" /> で <InlineMath math="\displaystyle \mathrm{Log}(1 + z) = \sum_{n \ge 1} (-1)^{n-1}z^n/n" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (収束半径と特異点)">
                <p><InlineMath math="f(z) = 1/(1 + z^2)" /> は <InlineMath math="z = \pm i" /> を除いて正則であり、<InlineMath math="D(0, 1)" /> 上で正則である。等比級数より <InlineMath math="|z| < 1" /> で <InlineMath math="\displaystyle f(z) = \sum_{n \ge 0} (-1)^n z^{2n}" /> であり、これがテイラー展開である。<InlineMath math="|z| = 1" /> では項の絶対値が <InlineMath math="1" /> で <InlineMath math="0" /> に近づかないので、収束半径はちょうど <InlineMath math="1" /> である。実関数 <InlineMath math="1/(1 + x^2)" /> は実軸全体で何回でも微分できるのに、<InlineMath math="0" /> でのテイラー級数は <InlineMath math="|x| < 1" /> でしか収束しない。その理由は実軸上には見えず、複素平面上の特異点 <InlineMath math="\pm i" /> までの距離が <InlineMath math="1" /> であることにある。</p>

            </ContentBox>

            <p>
                テイラー展開の存在は、正則関数を特徴づける性質でもあります。
            </p>

            <ContentBox type="remark" title="正則と解析的">
                <p>点のまわりで収束する冪級数で表される関数を<b>解析的（analytic）</b>といいます。Theorem 2.3-1 より解析的な関数は正則であり、Theorem 5.4-1 より正則な関数は解析的です。したがって、複素関数については「正則」と「解析的」は同じ意味になります。実関数では事情が異なり、<InlineMath math="f(x) = e^{-1/x^2}" />（<InlineMath math="x \neq 0" />）、<InlineMath math="f(0) = 0" /> は実軸上で <InlineMath math="C^\infty" /> 級ですが、<InlineMath math="f^{(n)}(0) = 0" /> がすべての <InlineMath math="n" /> で成り立つので、<InlineMath math="0" /> でのテイラー級数は恒等的に <InlineMath math="0" /> であり、<InlineMath math="f" /> を表しません。複素数で考えると、<InlineMath math="e^{-1/z^2}" /> は <InlineMath math="z = 0" /> で連続にさえならず（虚軸に沿って <InlineMath math="0" /> に近づくと <InlineMath math="e^{1/y^2} \to \infty" />）、この関数が <InlineMath math="0" /> の近くで正則な関数の制限ではないことがわかります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">展開の可能な範囲は、特異点までの距離で決まります。実数だけを見ていては現れない点が、収束半径を制限することがあります。次に、展開を使って零点を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">零点と一致の定理</h2>

            <p>
                テイラー展開を使うと、正則関数の零点の様子が詳しくわかります。
            </p>

            <ContentBox type="definition" title="Definition 5.4-1 (零点の位数)">
                <p><InlineMath math="f" /> を点 <InlineMath math="c" /> の近傍で正則な関数とし、<InlineMath math="f(c) = 0" /> とする。正の整数 <InlineMath math="m" /> について</p>
                <BlockMath math="\begin{aligned} f(c) &= f'(c) = \cdots = f^{(m-1)}(c) = 0, \\ f^{(m)}(c) &\neq 0 \end{aligned}" />
                <p className="mt-2">が成り立つとき、<InlineMath math="c" /> を <InlineMath math="f" /> の<b><InlineMath math="m" /> 位の零点（zero of order <InlineMath math="m" />）</b>という。<InlineMath math="m = 1" /> のとき<b>単純零点（simple zero）</b>ともいう。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (零点の位数の計算)">
                <p>Example 5.4-1 より <InlineMath math="\sin z - z = -z^3/3! + z^5/5! - \cdots" /> なので、<InlineMath math="0" /> は <InlineMath math="\sin z - z" /> の3位の零点である。実際 <InlineMath math="(\sin z - z)''' = -\cos z" /> は <InlineMath math="0" /> で <InlineMath math="-1 \neq 0" /> であり、それより低い階数の微分係数は <InlineMath math="0" /> である。同様に、<InlineMath math="\cos z = \sum (-1)^n z^{2n}/(2n)!" /> より <InlineMath math="1 - \cos z = z^2/2 - z^4/24 + \cdots" /> なので、<InlineMath math="0" /> は <InlineMath math="1 - \cos z" /> の2位の零点である。</p>

            </ContentBox>

            <p>
                零点の位数は、関数から因数 <InlineMath math="(z - c)^m" /> をくくり出せる回数を表します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (零点の構造)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U" /> 上の正則関数とし、<InlineMath math="c \in U" />、<InlineMath math="f(c) = 0" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="c" /> が <InlineMath math="f" /> の <InlineMath math="m" /> 位の零点なら、<InlineMath math="U" /> 上の正則関数 <InlineMath math="g" /> で <InlineMath math="g(c) = f^{(m)}(c)/m! \neq 0" /> かつ <InlineMath math="f(z) = (z - c)^m g(z)" /> となるものがある。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> が <InlineMath math="c" /> のどんな近傍でも恒等的に <InlineMath math="0" /> ではないならば、<InlineMath math="c" /> はある有限の位数の零点であり、ある <InlineMath math="\delta > 0" /> について <InlineMath math="0 < |z - c| < \delta" /> で <InlineMath math="f(z) \neq 0" /> となる（<InlineMath math="c" /> は<b>孤立した零点</b>である）。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D(c, R) \subset U" /> をとり、Theorem 5.4-1 より <InlineMath math="D(c, R)" /> 上で <InlineMath math="f(z) = \sum a_n (z - c)^n" />、<InlineMath math="a_n = f^{(n)}(c)/n!" /> と表す。</p>
                <p className="mt-2">(1) <InlineMath math="a_0 = \cdots = a_{m-1} = 0" />、<InlineMath math="a_m \neq 0" /> である。<InlineMath math="g(z) = f(z)/(z - c)^m" />（<InlineMath math="z \neq c" />）、<InlineMath math="g(c) = a_m" /> とおくと、<InlineMath math="D(c, R)" /> 上で <InlineMath math="\displaystyle g(z) = \sum_{n \ge m} a_n (z - c)^{n-m}" /> が成り立つので、Theorem 2.3-1 より <InlineMath math="g" /> は <InlineMath math="D(c, R)" /> 上で正則である。<InlineMath math="U \setminus \{c\}" /> 上では商として正則なので、<InlineMath math="g" /> は <InlineMath math="U" /> 上で正則である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="a_n" /> が <InlineMath math="0" /> なら <InlineMath math="f" /> は <InlineMath math="D(c, R)" /> 上で恒等的に <InlineMath math="0" /> となり仮定に反するので、<InlineMath math="a_m \neq 0" /> となる最小の <InlineMath math="m \ge 1" /> があり、<InlineMath math="c" /> は <InlineMath math="m" /> 位の零点である。(1) の <InlineMath math="g" /> は連続で <InlineMath math="g(c) \neq 0" /> なので、ある <InlineMath math="\delta > 0" /> について <InlineMath math="D(c, \delta)" /> 上で <InlineMath math="g \neq 0" /> であり、<InlineMath math="0 < |z - c| < \delta" /> で <InlineMath math="f(z) = (z - c)^m g(z) \neq 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題から、正則関数の値が全体として強く拘束されていることがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (一致の定理)">
                <p><InlineMath math="U" /> を領域とし、<InlineMath math="f" />、<InlineMath math="g" /> を <InlineMath math="U" /> 上の正則関数とする。<InlineMath math="U" /> の点 <InlineMath math="a" /> に集積する（<InlineMath math="a" /> を集積点にもつ）集合 <InlineMath math="S \subset U" /> の上で <InlineMath math="f = g" /> ならば、<InlineMath math="U" /> 全体で <InlineMath math="f = g" /> である。これを<b>一致の定理（identity theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = f - g" /> とおく。<InlineMath math="S" /> の点列 <InlineMath math="s_k \neq a" /> で <InlineMath math="s_k \to a" /> となるものがあり、<InlineMath math="h(s_k) = 0" /> と連続性より <InlineMath math="h(a) = 0" /> である。<InlineMath math="a" /> の任意の近傍に <InlineMath math="h" /> の零点 <InlineMath math="s_k \neq a" /> があるので、<InlineMath math="a" /> は孤立した零点ではなく、Proposition 5.4-1 (2) より <InlineMath math="h" /> は <InlineMath math="a" /> のある近傍で恒等的に <InlineMath math="0" /> である。</p>
                <p className="mt-2">すべての <InlineMath math="n \ge 0" /> について <InlineMath math="h^{(n)}(z) = 0" /> となる <InlineMath math="z \in U" /> 全体の集合を <InlineMath math="A" /> とおくと、<InlineMath math="a \in A" /> である。<InlineMath math="z \in A" /> なら、<InlineMath math="D(z, \rho) \subset U" /> 上のテイラー展開の係数がすべて <InlineMath math="0" /> なので <InlineMath math="h" /> は <InlineMath math="D(z, \rho)" /> 上で恒等的に <InlineMath math="0" /> であり、<InlineMath math="D(z, \rho) \subset A" /> となる。よって <InlineMath math="A" /> は開集合である。<InlineMath math="z \in U \setminus A" /> なら、ある <InlineMath math="n" /> で <InlineMath math="h^{(n)}(z) \neq 0" /> であり、<InlineMath math="h^{(n)}" /> の連続性より <InlineMath math="z" /> の近傍で <InlineMath math="h^{(n)} \neq 0" /> なので、<InlineMath math="U \setminus A" /> も開集合である。Proposition 1.4-2 より <InlineMath math="A = U" /> であり、<InlineMath math="U" /> 上で <InlineMath math="h = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一致の定理により、実数で成り立つ恒等式は複素数でも自動的に成り立ちます。ただし、集積点が領域の中にあることが本質的です。
            </p>

            <ContentBox type="example" title="Example 5.4-4 (一致の定理の適用と注意)">
                <p><InlineMath math="h(z) = \sin^2 z + \cos^2 z - 1" /> は整関数で、実軸上で <InlineMath math="0" /> である。実軸は <InlineMath math="0" /> を集積点にもつので、一致の定理より <InlineMath math="h" /> は <InlineMath math="\mathbb{C}" /> 全体で <InlineMath math="0" /> である。この議論により、加法定理などの実数での恒等式は、両辺が正則なら複素数でも成り立つ。一方 <InlineMath math="f(z) = \sin(1/z)" /> は <InlineMath math="U = \mathbb{C} \setminus \{0\}" /> 上で正則で、<InlineMath math="z_k = 1/(k\pi)" /> で <InlineMath math="0" /> になり、<InlineMath math="z_k \to 0" /> である。しかし集積点 <InlineMath math="0" /> は <InlineMath math="U" /> に属さないので一致の定理は適用できず、実際 <InlineMath math="f" /> は恒等的に <InlineMath math="0" /> ではない（<InlineMath math="f(2/\pi) = 1" />）。</p>

            </ContentBox>

            <p>
                一致の定理は、正則関数の定義域を広げる操作の一意性を保証します。
            </p>

            <ContentBox type="remark" title="解析接続">
                <p>領域 <InlineMath math="U \subset V" /> と <InlineMath math="U" /> 上の正則関数 <InlineMath math="f" /> について、<InlineMath math="V" /> 上の正則関数 <InlineMath math="F" /> で <InlineMath math="U" /> 上 <InlineMath math="F = f" /> となるものを、<InlineMath math="f" /> の <InlineMath math="V" /> への<b>解析接続（analytic continuation）</b>といいます。<InlineMath math="V" /> が領域なら、一致の定理により解析接続は存在すれば一意です。たとえば Example 5.2-1 のゼータ関数 <InlineMath math="\zeta(z)" /> は <InlineMath math="\mathrm{Re}\, z > 1" /> で定義されましたが、<InlineMath math="\mathbb{C} \setminus \{1\}" /> 全体に解析接続できることが知られており、その接続は一意に定まります。リーマン予想は、この接続された関数の零点についての予想です。</p>

            </ContentBox>

            <p className="leading-relaxed">以上で、正則関数の局所的な姿が冪級数としてはっきりしました。次の章では、展開の中心で正則でない場合にも通用する形へと、この道具を広げます。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円板 <InlineMath math="D(c, R)" /> 上の正則関数は、<InlineMath math="D(c, R)" /> 全体でテイラー級数 <InlineMath math="\sum f^{(n)}(c)(z - c)^n/n!" /> に等しい。</li>
                    <li>テイラー級数の収束半径は、正則である最大の円板の半径以上であり、特異点までの距離が収束半径を決める。</li>
                    <li>複素関数では、正則であることと解析的であることは同値である。</li>
                    <li>恒等的に <InlineMath math="0" /> でない正則関数の零点は孤立しており、集積点をもつ集合の上で一致する2つの正則関数は領域全体で一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
