import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TrigAndHyperbolic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                オイラーの公式 <InlineMath math="e^{i\theta} = \cos\theta + i\sin\theta" /> と、<InlineMath math="\theta" /> を <InlineMath math="-\theta" /> に置き換えた式を連立させると、<InlineMath math="\cos\theta" /> と <InlineMath math="\sin\theta" /> を指数関数で表せます。本節ではこの表示を用いて三角関数と双曲線関数を複素数に拡張し、両者が複素数の世界では本質的に同じものであることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実数の範囲では、三角関数は円の性質から、双曲線関数は指数関数から定義され、見かけはまったく別のものでした。複素数の範囲では、どちらも指数関数の簡単な組み合わせになります。そのため、公式の多くは指数法則に帰着します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複素三角関数</h2>

            <p>
                <InlineMath math="e^{i\theta} + e^{-i\theta} = 2\cos\theta" />、<InlineMath math="e^{i\theta} - e^{-i\theta} = 2i\sin\theta" /> の関係を、そのまま複素数の定義に用います。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (複素三角関数)">
                <p><InlineMath math="z \in \mathbb{C}" /> に対し</p>
                <BlockMath math="\cos z = \frac{e^{iz} + e^{-iz}}{2}, \qquad \sin z = \frac{e^{iz} - e^{-iz}}{2i}" />
                <p className="mt-2">と定める。<InlineMath math="\cos z \neq 0" /> のとき <InlineMath math="\tan z = \sin z/\cos z" /> と定める。<InlineMath math="z" /> が実数のとき、オイラーの公式よりこれらは実数の三角関数と一致する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (三角関数の値)">
                <p><InlineMath math="\cos i = (e^{-1} + e^{1})/2 \approx 1.543" /> である。実数の範囲では <InlineMath math="|\cos x| \le 1" /> であったが、複素数では <InlineMath math="\cos z" /> の絶対値は <InlineMath math="1" /> を超えうる。また</p>
                <BlockMath math="\begin{aligned} \sin\left(\frac{\pi}{2} + i\right) &= \frac{e^{i\pi/2 - 1} - e^{-i\pi/2 + 1}}{2i} \\ &= \frac{ie^{-1} + ie}{2i} = \frac{e + e^{-1}}{2} \end{aligned}" />
                <p className="mt-2">であり、これも実数で <InlineMath math="1" /> より大きい。</p>

            </ContentBox>

            <p>
                実数の三角関数の公式は、複素数でもそのまま成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (三角関数の公式)">
                <p>(1) <InlineMath math="\sin z" />、<InlineMath math="\cos z" /> は整関数であり、<InlineMath math="(\sin z)' = \cos z" />、<InlineMath math="(\cos z)' = -\sin z" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\cos z + i\sin z = e^{iz}" />、<InlineMath math="\sin^2 z + \cos^2 z = 1" /> である。</p>
                <p className="mt-2">(3) 加法定理 <InlineMath math="\sin(z + w) = \sin z\cos w + \cos z\sin w" />、</p>
                <BlockMath math="\cos(z + w) = \cos z\cos w - \sin z\sin w" />
                <p>が成り立つ。</p>
                <p className="mt-2">(4) <InlineMath math="\sin(z + 2\pi) = \sin z" />、<InlineMath math="\cos(z + 2\pi) = \cos z" /> である。</p>
                <p className="mt-2">(5) <InlineMath math="\sin z = 0" /> であるための必要十分条件は <InlineMath math="z = k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）であり、<InlineMath math="\cos z = 0" /> であるための必要十分条件は <InlineMath math="z = \pi/2 + k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 連鎖律と Theorem 3.1-1 より <InlineMath math="(e^{\pm iz})' = \pm ie^{\pm iz}" /> なので</p>
                <BlockMath math="\begin{aligned} (\sin z)' &= \frac{ie^{iz} + ie^{-iz}}{2i} = \cos z, \\ (\cos z)' &= \frac{ie^{iz} - ie^{-iz}}{2} = -\frac{e^{iz} - e^{-iz}}{2i} = -\sin z \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) 定義から <InlineMath math="\cos z + i\sin z = e^{iz}" />、<InlineMath math="\cos z - i\sin z = e^{-iz}" /> であり、辺々掛けると指数法則より <InlineMath math="\cos^2 z + \sin^2 z = e^{iz}e^{-iz} = 1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="A = \cos z\cos w - \sin z\sin w" />、<InlineMath math="B = \sin z\cos w + \cos z\sin w" /> とおく。(2) と指数法則より</p>
                <BlockMath math="\begin{aligned} e^{i(z + w)} &= (\cos z + i\sin z)(\cos w + i\sin w) = A + iB, \\ e^{-i(z + w)} &= (\cos z - i\sin z)(\cos w - i\sin w) = A - iB \end{aligned}" />
                <p className="mt-2">なので、<InlineMath math="\cos(z + w) = (e^{i(z + w)} + e^{-i(z + w)})/2 = A" />、<InlineMath math="\sin(z + w) = B" /> である。</p>
                <p className="mt-2">(4) Theorem 3.1-2 より <InlineMath math="e^{\pm i(z + 2\pi)} = e^{\pm iz}" /> である。</p>
                <p className="mt-2">(5) <InlineMath math="\sin z = 0" /> は <InlineMath math="e^{iz} = e^{-iz}" />、すなわち <InlineMath math="e^{2iz} = 1" /> と同値であり、Theorem 3.1-2 よりこれは <InlineMath math="2iz = 2k\pi i" />、すなわち <InlineMath math="z = k\pi" /> と同値である。<InlineMath math="\cos z = 0" /> は <InlineMath math="e^{2iz} = -1 = e^{i\pi}" /> と同値であり、Theorem 3.1-2 より <InlineMath math="2iz - i\pi \in 2\pi i\mathbb{Z}" />、すなわち <InlineMath math="z = \pi/2 + k\pi" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (5) は、複素数の範囲に広げても <InlineMath math="\sin z" /> と <InlineMath math="\cos z" /> に新しい零点が現れないことを示しています。一方で、有界性は失われます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (実部・虚部への分解と非有界性)">
                <p><InlineMath math="z = x + iy" /> とする。定義から <InlineMath math="\cos(iy) = (e^{-y} + e^{y})/2 = \cosh y" />、<InlineMath math="\sin(iy) = (e^{-y} - e^{y})/(2i) = i\sinh y" /> である（右辺は実数の双曲線関数）。加法定理より</p>
                <BlockMath math="\begin{aligned} \sin(x + iy) &= \sin x\cos(iy) + \cos x\sin(iy) \\ &= \sin x\cosh y + i\cos x\sinh y \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\cosh^2 y = 1 + \sinh^2 y" /> を用いると</p>
                <BlockMath math="|\sin z|^2 = \sin^2 x(1 + \sinh^2 y) + \cos^2 x\sinh^2 y = \sin^2 x + \sinh^2 y" />
                <p className="mt-2">を得る。とくに <InlineMath math="|\sin(iy)| = |\sinh y| \to \infty" />（<InlineMath math="y \to \infty" />）なので、<InlineMath math="\sin z" /> は <InlineMath math="\mathbb{C}" /> 上で有界でない。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.2-3 (方程式 <InlineMath math="\sin z = 2" />)</span>}>
                <p>実数の範囲では解をもたないが、複素数では解ける。<InlineMath math="\zeta = e^{iz}" /> とおくと <InlineMath math="\sin z = 2" /> は <InlineMath math="\zeta - \zeta^{-1} = 4i" />、すなわち <InlineMath math="\zeta^2 - 4i\zeta - 1 = 0" /> となり、<InlineMath math="\zeta = 2i \pm \sqrt{-4 + 1} = (2 \pm \sqrt{3})i" /> である。<InlineMath math="\zeta = (2 \pm \sqrt{3})e^{i\pi/2}" /> なので、Theorem 3.1-2 より <InlineMath math="iz = \log(2 \pm \sqrt{3}) + i(\pi/2 + 2k\pi)" /> である。<InlineMath math="(2 + \sqrt{3})(2 - \sqrt{3}) = 1" /> より <InlineMath math="\log(2 - \sqrt{3}) = -\log(2 + \sqrt{3})" /> なので</p>
                <BlockMath math="z = \frac{\pi}{2} + 2k\pi \pm i\log(2 + \sqrt{3}) \qquad (k \in \mathbb{Z})" />
                <p className="mt-2">である。検算として、Example 3.2-2 の式で <InlineMath math="x = \pi/2" /> とすると <InlineMath math="\sin(\pi/2 + iy) = \cosh y" /> であり、<InlineMath math="\cosh(\log(2 + \sqrt{3})) = ((2 + \sqrt{3}) + (2 - \sqrt{3}))/2 = 2" /> となる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">正弦と余弦は、複素数に広げると値がいくらでも大きくなります。実数のときに <InlineMath math="1" /> を超えなかったという性質は、実軸上に限った特別なものでした。続いて、もう1組の関数を同じ方法で定めます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲線関数</h2>

            <p>
                実数の双曲線関数も、同じ式で複素数に拡張します。
            </p>

            <ContentBox type="definition" title="Definition 3.2-2 (複素双曲線関数)">
                <p><InlineMath math="z \in \mathbb{C}" /> に対し</p>
                <BlockMath math="\cosh z = \frac{e^z + e^{-z}}{2}, \qquad \sinh z = \frac{e^z - e^{-z}}{2}" />
                <p className="mt-2">と定め、これらを<b>双曲線関数（hyperbolic functions）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 (双曲線関数の値)">
                <p><InlineMath math="\cosh(i\pi) = (e^{i\pi} + e^{-i\pi})/2 = (-1 - 1)/2 = -1" />、<InlineMath math="\sinh(i\pi/2) = (e^{i\pi/2} - e^{-i\pi/2})/2 = (i - (-i))/2 = i" /> である。実数では <InlineMath math="\cosh x \ge 1" /> であったが、虚軸上では <InlineMath math="\cosh" /> は負の値もとる。</p>

            </ContentBox>

            <p>
                例の値は <InlineMath math="\cos\pi = -1" />、<InlineMath math="\sin(\pi/2) = 1" /> とよく似ています。次の命題はその理由を説明します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (三角関数と双曲線関数の関係)">
                <p>任意の <InlineMath math="z \in \mathbb{C}" /> に対して次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\cosh iz = \cos z" />、<InlineMath math="\sinh iz = i\sin z" />、<InlineMath math="\cos iz = \cosh z" />、<InlineMath math="\sin iz = i\sinh z" />。</p>
                <p className="mt-2">(2) <InlineMath math="\cosh^2 z - \sinh^2 z = 1" />。</p>
                <p className="mt-2">(3) <InlineMath math="\sinh z" />、<InlineMath math="\cosh z" /> は整関数で、<InlineMath math="(\sinh z)' = \cosh z" />、<InlineMath math="(\cosh z)' = \sinh z" />。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 定義に代入すると <InlineMath math="\cosh iz = (e^{iz} + e^{-iz})/2 = \cos z" />、<InlineMath math="\sinh iz = (e^{iz} - e^{-iz})/2 = i \cdot (e^{iz} - e^{-iz})/(2i) = i\sin z" /> である。<InlineMath math="\cos iz = (e^{-z} + e^{z})/2 = \cosh z" />、<InlineMath math="\sin iz = (e^{-z} - e^{z})/(2i) = i(e^z - e^{-z})/2 = i\sinh z" /> である。</p>
                <p className="mt-2">(2) (1) と Proposition 3.2-1 (2) より <InlineMath math="\cosh^2 z - \sinh^2 z = \cos^2(-iz) - (i\sin(-iz))^2 = \cos^2(-iz) + \sin^2(-iz) = 1" /> である。ここで <InlineMath math="\cosh z = \cos(-iz)" />、<InlineMath math="\sinh z = i\sin(-iz)" /> は (1) の最初の2式で <InlineMath math="z" /> を <InlineMath math="-iz" /> に置き換えたものである。</p>
                <p className="mt-2">(3) <InlineMath math="(e^{\pm z})' = \pm e^{\pm z}" /> から直ちに得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この関係式が示すように、複素数の世界では三角関数と双曲線関数は別々のものではありません。
            </p>

            <ContentBox type="remark" title="三角関数と双曲線関数の統一">
                <p>実数の範囲では、<InlineMath math="\cos x" /> は有界で周期的、<InlineMath math="\cosh x" /> は非有界で周期をもたず、まったく別の関数に見えます。しかし Proposition 3.2-2 によれば、<InlineMath math="\cosh" /> は <InlineMath math="\cos" /> の変数を <InlineMath math="i" /> 倍、すなわち <InlineMath math="\pi/2" /> だけ回転させたものにすぎません。実軸に沿って見ると <InlineMath math="\cos" /> が、虚軸に沿って見ると <InlineMath math="\cosh" /> が現れます。たとえば双曲線関数の加法定理 <InlineMath math="\cosh(z + w) = \cosh z\cosh w + \sinh z\sinh w" /> は、<InlineMath math="\cos" /> の加法定理で <InlineMath math="z" />、<InlineMath math="w" /> を <InlineMath math="iz" />、<InlineMath math="iw" /> に置き換えれば得られます。<InlineMath math="\cosh" /> が周期 <InlineMath math="2\pi i" /> をもつことも、<InlineMath math="\cos" /> が周期 <InlineMath math="2\pi" /> をもつことの言い換えです。</p>

            </ContentBox>

            <p className="leading-relaxed">2組の関数は、変数を <InlineMath math="i" /> 倍することで互いに移り合います。そのため、片方の公式を知っていれば、もう片方の対応する公式を符号の違いまで含めて導けます。次節では、指数関数の逆の対応である対数を扱います。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\cos z = (e^{iz} + e^{-iz})/2" />、<InlineMath math="\sin z = (e^{iz} - e^{-iz})/(2i)" /> は整関数で、実数の三角関数の公式（微分、加法定理、<InlineMath math="\sin^2 z + \cos^2 z = 1" />、周期 <InlineMath math="2\pi" />）がそのまま成り立つ。</li>
                    <li><InlineMath math="\sin z" /> と <InlineMath math="\cos z" /> の零点は実軸上のものだけであるが、複素平面上では有界でない。</li>
                    <li><InlineMath math="\cosh z = (e^z + e^{-z})/2" />、<InlineMath math="\sinh z = (e^z - e^{-z})/2" /> と定め、<InlineMath math="\cosh iz = \cos z" />、<InlineMath math="\sinh iz = i\sin z" /> が成り立つ。</li>
                    <li>複素数では三角関数と双曲線関数は変数の回転で互いに移り合う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
