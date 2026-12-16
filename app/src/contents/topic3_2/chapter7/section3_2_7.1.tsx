import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ResidueDefinitionAndCalculation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章では、孤立特異点をもつ関数の周回積分を計算する方法である留数定理を学び、実関数の定積分の計算などに応用します。本節ではその基礎として、ローラン展開の <InlineMath math="(z - c)^{-1}" /> の係数である留数を定義し、極における留数の計算公式を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">特異点を囲む円周上で関数を積分すると、ローラン展開を項ごとに積分できます。このとき、ほとんどの項の積分は <InlineMath math="0" /> になり、生き残るのは1つの項だけです。その係数さえわかれば積分が求まるので、これを効率よく取り出す方法を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">留数の定義</h2>

            <p>
                ローラン展開の係数のうち、ただ1つだけを取り出して名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (留数)">
                <p><InlineMath math="c" /> を <InlineMath math="f" /> の孤立特異点とし、<InlineMath math="c" /> のまわりのローラン展開を <InlineMath math="\displaystyle f(z) = \sum_{n=-\infty}^{\infty} c_n (z - c)^n" /> とする。係数 <InlineMath math="c_{-1}" /> を <InlineMath math="f" /> の <InlineMath math="c" /> における<b>留数（residue）</b>といい、<InlineMath math="\mathrm{Res}(f; c)" /> または <InlineMath math="\mathrm{Res}_{z = c} f(z)" /> で表す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (留数の例)">
                <p>Example 6.1-2 より <InlineMath math="e^z/z^2 = 1/z^2 + 1/z + 1/2 + \cdots" /> なので <InlineMath math="\mathrm{Res}(e^z/z^2; 0) = 1" /> である。<InlineMath math="e^{1/z} = 1 + 1/z + 1/(2z^2) + \cdots" /> なので、真性特異点 <InlineMath math="0" /> での留数は <InlineMath math="\mathrm{Res}(e^{1/z}; 0) = 1" /> である。<InlineMath math="\sin z/z = 1 - z^2/6 + \cdots" /> は主要部をもたないので、<InlineMath math="\mathrm{Res}(\sin z/z; 0) = 0" /> である。除去可能特異点での留数は常に <InlineMath math="0" /> である。</p>

            </ContentBox>

            <p>
                ローラン係数の中で <InlineMath math="c_{-1}" /> だけが特別扱いされるのは、積分との関係のためです。
            </p>

            <ContentBox type="remark" title="留数が特別な理由">
                <p><InlineMath math="f" /> が <InlineMath math="0 < |z - c| < r" /> で正則なら、<InlineMath math="0 < \rho < r" /> に対して、Theorem 6.1-1 の係数の公式で <InlineMath math="n = -1" /> とおくと</p>
                <BlockMath math="\oint_{|z - c| = \rho} f(z)\,dz = 2\pi i\,c_{-1} = 2\pi i\,\mathrm{Res}(f; c)" />
                <p className="mt-2">が得られます。ローラン展開を項別に積分すると考えると、<InlineMath math="(z - c)^n" />（<InlineMath math="n \neq -1" />）は原始関数 <InlineMath math="(z - c)^{n+1}/(n + 1)" /> をもつので積分は <InlineMath math="0" /> になり、<InlineMath math="(z - c)^{-1}" /> の項だけが <InlineMath math="2\pi i" /> を寄与します。つまり留数は、特異点のまわりを1周する積分の値を <InlineMath math="2\pi i" /> で割ったものであり、ローラン展開の中で「積分に生き残る」唯一の係数です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義に従えば、留数はローラン展開を書き下して読み取ります。しかし展開全体を求めるのは、しばしば必要以上の作業です。特異点が極の場合には、極限や微分の計算で目的の係数だけを直接取り出せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極における留数の計算公式</h2>

            <p>
                極では、ローラン展開を求めずに留数を計算する公式があります。まず単純極の場合です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (単純極における留数)">
                <p>(1) <InlineMath math="c" /> が <InlineMath math="f" /> の単純極なら <InlineMath math="\displaystyle \mathrm{Res}(f; c) = \lim_{z \to c} (z - c)f(z)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="g" />、<InlineMath math="h" /> が <InlineMath math="c" /> の近傍で正則で、<InlineMath math="g(c) \neq 0" />、<InlineMath math="h(c) = 0" />、<InlineMath math="h'(c) \neq 0" /> ならば、<InlineMath math="c" /> は <InlineMath math="f = g/h" /> の単純極であり、<InlineMath math="\mathrm{Res}(g/h; c) = g(c)/h'(c)" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="c" /> の穴あき円板で <InlineMath math="\displaystyle f(z) = c_{-1}/(z - c) + \sum_{n \ge 0} c_n (z - c)^n" /> なので、<InlineMath math="\displaystyle (z - c)f(z) = c_{-1} + \sum_{n \ge 0} c_n (z - c)^{n+1}" /> である。右辺は冪級数なので連続であり、<InlineMath math="z \to c" /> で <InlineMath math="c_{-1}" /> に近づく。</p>
                <p className="mt-2">(2) <InlineMath math="c" /> は <InlineMath math="h" /> の単純零点なので、Proposition 5.4-1 より <InlineMath math="h(z) = (z - c)h_1(z)" />、<InlineMath math="h_1" /> は正則で <InlineMath math="h_1(c) = h'(c) \neq 0" /> と書ける。<InlineMath math="c" /> の近くで <InlineMath math="f = (g/h_1)/(z - c)" /> であり、<InlineMath math="g/h_1" /> は <InlineMath math="c" /> の近くで正則で <InlineMath math="c" /> での値は <InlineMath math="g(c)/h'(c) \neq 0" /> なので、Theorem 6.2-2 より <InlineMath math="c" /> は単純極である。(1) より <InlineMath math="\displaystyle \mathrm{Res}(f; c) = \lim_{z \to c} g(z)/h_1(z) = g(c)/h'(c)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (2) の公式は、分母を因数分解しなくても使えるので便利です。
            </p>

            <ContentBox type="example" title="Example 7.1-2 (単純極の留数の計算)">
                <p><InlineMath math="1/(z^2 + 1)" /> の <InlineMath math="i" /> での留数は、(1) より <InlineMath math="\displaystyle \lim_{z \to i} (z - i)/((z - i)(z + i)) = 1/(2i)" /> である。(2) で <InlineMath math="g = 1" />、<InlineMath math="h = z^2 + 1" /> としても <InlineMath math="1/h'(i) = 1/(2i)" /> となる。<InlineMath math="\cot z = \cos z/\sin z" /> は、<InlineMath math="\sin z" /> が <InlineMath math="k\pi" /> に単純零点（導関数 <InlineMath math="\cos k\pi = \pm 1 \neq 0" />）をもつので、<InlineMath math="\mathrm{Res}(\cot z; k\pi) = \cos k\pi/\cos k\pi = 1" /> である。<InlineMath math="z/(z^4 - 1)" /> の <InlineMath math="i" /> での留数は、<InlineMath math="g = z" />、<InlineMath math="h = z^4 - 1" /> として <InlineMath math="i/(4i^3) = i/(-4i) = -1/4" /> である。</p>

            </ContentBox>

            <p>
                次に、一般の位数の極での公式を示します。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.1-2 (<InlineMath math="m" /> 位の極における留数)</span>}>
                <p><InlineMath math="c" /> が <InlineMath math="f" /> の <InlineMath math="m" /> 位以下の極（または除去可能特異点）ならば</p>
                <BlockMath math="\begin{aligned} &\mathrm{Res}(f; c) \\ &\quad = \frac{1}{(m - 1)!}\lim_{z \to c} \frac{d^{m-1}}{dz^{m-1}}\bigl((z - c)^m f(z)\bigr) \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定より、<InlineMath math="c" /> の穴あき円板で <InlineMath math="\displaystyle f(z) = \sum_{n \ge -m} c_n (z - c)^n" /> なので、<InlineMath math="\displaystyle \varphi(z) = (z - c)^m f(z) = \sum_{n \ge -m} c_n (z - c)^{n+m}" /> は冪級数で表され、<InlineMath math="\varphi(c) = c_{-m}" /> と定めると <InlineMath math="c" /> の近くで正則である。<InlineMath math="c_{-1}" /> はこの冪級数の <InlineMath math="(z - c)^{m-1}" /> の係数なので、Theorem 2.3-1 より <InlineMath math="c_{-1} = \varphi^{(m-1)}(c)/(m - 1)!" /> である。<InlineMath math="\varphi^{(m-1)}" /> は連続なので、<InlineMath math="\displaystyle \varphi^{(m-1)}(c) = \lim_{z \to c} \varphi^{(m-1)}(z)" /> であり、<InlineMath math="z \neq c" /> では <InlineMath math="\varphi(z) = (z - c)^m f(z)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                高位の極では、この公式とローラン展開の直接計算のどちらが簡単かを見極めます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (高位の極の留数)">
                <p><InlineMath math="f(z) = e^z/(z - 1)^3" /> は <InlineMath math="1" /> に3位の極をもち、<InlineMath math="(z - 1)^3 f(z) = e^z" /> なので</p>
                <BlockMath math="\mathrm{Res}(f; 1) = \frac{1}{2!}\lim_{z \to 1} \frac{d^2}{dz^2}e^z = \frac{e}{2}" />
                <p className="mt-2">である。これは <InlineMath math="e^z = e \cdot e^{z - 1} = e(1 + (z - 1) + (z - 1)^2/2 + \cdots)" /> を <InlineMath math="(z - 1)^3" /> で割ったローラン展開の <InlineMath math="(z - 1)^{-1}" /> の係数 <InlineMath math="e/2" /> と一致する。次に <InlineMath math="f(z) = 1/(z^2 + 1)^2" /> は <InlineMath math="i" /> に2位の極をもち、<InlineMath math="(z - i)^2 f(z) = 1/(z + i)^2" /> なので</p>
                <BlockMath math="\begin{aligned} \mathrm{Res}(f; i) &= \lim_{z \to i} \frac{d}{dz}\frac{1}{(z + i)^2} \\ &= \lim_{z \to i} \frac{-2}{(z + i)^3} = \frac{-2}{(2i)^3} = \frac{-2}{-8i} \\ &= -\frac{i}{4} \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p className="leading-relaxed">単純極では分母の微分を使う公式が手軽で、高位の極では微分の公式か展開の直接計算を使います。特異点の種類を先に見分けてから方法を選ぶと、計算の見通しがよくなります。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>孤立特異点 <InlineMath math="c" /> での留数 <InlineMath math="\mathrm{Res}(f; c)" /> は、ローラン展開の <InlineMath math="(z - c)^{-1}" /> の係数である。</li>
                    <li>小円周上の積分は <InlineMath math="\oint f\,dz = 2\pi i\,\mathrm{Res}(f; c)" /> であり、留数は積分に寄与する唯一の係数である。</li>
                    <li>単純極では <InlineMath math="\mathrm{Res}(f; c) = \lim (z - c)f(z)" />、また <InlineMath math="\mathrm{Res}(g/h; c) = g(c)/h'(c)" /> である。</li>
                    <li><InlineMath math="m" /> 位の極では <InlineMath math="\mathrm{Res}(f; c) = \frac{1}{(m - 1)!}\lim \frac{d^{m-1}}{dz^{m-1}}((z - c)^m f(z))" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
