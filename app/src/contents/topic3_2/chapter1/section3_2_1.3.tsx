import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DeMoivreAndRoots() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                極形式による積の公式を繰り返し用いると、累乗が簡単に計算できます。本節ではド・モアブルの定理を示し、それを用いて方程式 <InlineMath math="w^n = z" /> の解をすべて求めます。解は複素平面上で正多角形の頂点に並びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実数の範囲では、正の数の <InlineMath math="n" /> 乗根はあっても、負の数の偶数乗根はありません。複素数の範囲では事情が一変し、<InlineMath math="0" /> でないどの数にも、ちょうど <InlineMath math="n" /> 個の <InlineMath math="n" /> 乗根が存在します。この事実を、角度の計算から導きます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ド・モアブルの定理</h2>

            <p>
                Proposition 1.2-2 を同じ数について繰り返し用いると、次の公式が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (ド・モアブルの定理)">
                <p>任意の実数 <InlineMath math="\theta" /> と任意の整数 <InlineMath math="n" /> に対して</p>
                <BlockMath math="(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n \ge 0" /> のときを <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 0" /> では両辺とも <InlineMath math="1" /> である。<InlineMath math="n" /> で成り立つとすると、Proposition 1.2-2 より</p>
                <BlockMath math="\begin{aligned} (\cos\theta + i\sin\theta)^{n+1} &= (\cos n\theta + i\sin n\theta)(\cos\theta + i\sin\theta) \\ &= \cos(n + 1)\theta + i\sin(n + 1)\theta \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="n + 1" /> でも成り立つ。</p>
                <p className="mt-2"><InlineMath math="n = -m" />（<InlineMath math="m > 0" />）のときは、Proposition 1.2-2 の商の公式を <InlineMath math="z = 1 = \cos 0 + i\sin 0" /> に適用して</p>
                <BlockMath math="\frac{1}{\cos m\theta + i\sin m\theta} = \cos(-m\theta) + i\sin(-m\theta)" />
                <p className="mt-2">となる。前半より左辺の分母は <InlineMath math="(\cos\theta + i\sin\theta)^m" /> なので、左辺は <InlineMath math="(\cos\theta + i\sin\theta)^{-m}" /> であり、主張が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ド・モアブルの定理を使うと、累乗の計算と三角関数の倍角公式の導出が同時にできます。
            </p>

            <ContentBox type="example" title="Example 1.3-1 (累乗の計算と3倍角の公式)">
                <p><InlineMath math="1 + i = \sqrt{2}(\cos(\pi/4) + i\sin(\pi/4))" /> なので</p>
                <BlockMath math="\begin{aligned} (1 + i)^{10} &= (\sqrt{2})^{10}\left(\cos\frac{10\pi}{4} + i\sin\frac{10\pi}{4}\right) \\ &= 32\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 32i \end{aligned}" />
                <p className="mt-2">である。次に <InlineMath math="c = \cos\theta" />、<InlineMath math="s = \sin\theta" /> とおくと、<InlineMath math="n = 3" /> の場合の左辺を二項展開して</p>
                <BlockMath math="\begin{aligned} (c + is)^3 &= c^3 + 3ic^2 s - 3cs^2 - is^3 \\ &= (c^3 - 3cs^2) + i(3c^2 s - s^3) \end{aligned}" />
                <p className="mt-2">である。これを <InlineMath math="\cos 3\theta + i\sin 3\theta" /> と比べ、<InlineMath math="s^2 = 1 - c^2" />、<InlineMath math="c^2 = 1 - s^2" /> を代入すると</p>
                <BlockMath math="\cos 3\theta = 4\cos^3\theta - 3\cos\theta, \qquad \sin 3\theta = 3\sin\theta - 4\sin^3\theta" />
                <p className="mt-2">を得る。</p>

            </ContentBox>

            <p>
                ド・モアブルの定理は、累乗の写像の幾何学的な姿を教えてくれます。
            </p>

            <ContentBox type="remark" title="累乗の写像の幾何学的意味">
                <p><InlineMath math="z = r(\cos\theta + i\sin\theta)" /> なら <InlineMath math="z^n = r^n(\cos n\theta + i\sin n\theta)" /> です。つまり写像 <InlineMath math="z \mapsto z^n" /> は、絶対値を <InlineMath math="n" /> 乗し、偏角を <InlineMath math="n" /> 倍します。単位円周上の点 <InlineMath math="\cos\theta + i\sin\theta" /> は <InlineMath math="z^n" /> によって単位円周上の点に写り、<InlineMath math="\theta" /> が <InlineMath math="0" /> から <InlineMath math="2\pi" /> まで動いて <InlineMath math="z" /> が円周を1周する間に、<InlineMath math="z^n" /> は円周を <InlineMath math="n" /> 周します。この「<InlineMath math="n" /> 周する」という性質は、Chapter 4 で導入する回転数や、Chapter 7 の偏角の原理で中心的な役割を果たします。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">累乗すると偏角は <InlineMath math="n" /> 倍になります。そのため、解を探すときには、偏角を <InlineMath math="n" /> で割ればよいことになります。ただし偏角には <InlineMath math="2\pi" /> の整数倍の自由度があるので、そこから複数の解が生まれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="n" /> 乗根と <InlineMath math="1" /> の <InlineMath math="n" /> 乗根</h2>

            <p>
                ド・モアブルの定理を逆向きに使うと、<InlineMath math="n" /> 乗して与えられた数になる複素数をすべて求めることができます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 1.3-2 (<InlineMath math="n" /> 乗根)</span>}>
                <p><InlineMath math="n \ge 1" /> を整数とし、<InlineMath math="z = r(\cos\theta + i\sin\theta) \neq 0" /> とする。方程式 <InlineMath math="w^n = z" /> を満たす <InlineMath math="w" /> は、ちょうど <InlineMath math="n" /> 個あり、</p>
                <BlockMath math="\begin{aligned} w_k &= r^{1/n}\left(\cos\frac{\theta + 2k\pi}{n} + i\sin\frac{\theta + 2k\pi}{n}\right) \\ &\qquad (k = 0, 1, \ldots, n - 1) \end{aligned}" />
                <p className="mt-2">で与えられる。ここで <InlineMath math="r^{1/n}" /> は正の実数の <InlineMath math="n" /> 乗根である。これらを <InlineMath math="z" /> の<b><InlineMath math="n" /> 乗根（<InlineMath math="n" />-th root）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ド・モアブルの定理より <InlineMath math="w_k^n = r(\cos(\theta + 2k\pi) + i\sin(\theta + 2k\pi)) = z" /> なので、各 <InlineMath math="w_k" /> は解である。逆に <InlineMath math="w" /> が解なら <InlineMath math="w \neq 0" /> なので <InlineMath math="w = \rho(\cos\varphi + i\sin\varphi)" /> と書け、<InlineMath math="w^n = \rho^n(\cos n\varphi + i\sin n\varphi) = z" /> となる。絶対値を比べて <InlineMath math="\rho^n = r" />、すなわち <InlineMath math="\rho = r^{1/n}" /> である。また <InlineMath math="\cos n\varphi = \cos\theta" /> かつ <InlineMath math="\sin n\varphi = \sin\theta" /> なので、ある整数 <InlineMath math="m" /> により <InlineMath math="n\varphi = \theta + 2m\pi" /> となる。<InlineMath math="m" /> を <InlineMath math="n" /> で割った余りを <InlineMath math="k" /> とすると、<InlineMath math="\varphi" /> と <InlineMath math="(\theta + 2k\pi)/n" /> の差は <InlineMath math="2\pi" /> の整数倍なので <InlineMath math="w = w_k" /> である。最後に、<InlineMath math="0 \le k < l \le n - 1" /> なら2つの偏角の差 <InlineMath math="2(l - k)\pi/n" /> は <InlineMath math="0" /> より大きく <InlineMath math="2\pi" /> より小さいので、<InlineMath math="w_k \neq w_l" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n" /> 個の解はすべて半径 <InlineMath math="r^{1/n}" /> の円周上にあり、偏角は <InlineMath math="2\pi/n" /> ずつずれています。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-2 (<InlineMath math="w^4 = -16" /> の解)</span>}>
                <p><InlineMath math="-16 = 16(\cos\pi + i\sin\pi)" /> なので、解は <InlineMath math="w_k = 2(\cos((\pi + 2k\pi)/4) + i\sin((\pi + 2k\pi)/4))" />（<InlineMath math="k = 0, 1, 2, 3" />）であり、偏角は <InlineMath math="\pi/4" />、<InlineMath math="3\pi/4" />、<InlineMath math="5\pi/4" />、<InlineMath math="7\pi/4" /> である。具体的には</p>
                <BlockMath math="\begin{aligned} w_0 &= \sqrt{2}(1 + i), \\ w_1 &= \sqrt{2}(-1 + i), \\ w_2 &= \sqrt{2}(-1 - i), \\ w_3 &= \sqrt{2}(1 - i) \end{aligned}" />
                <p className="mt-2">である。これらは半径 <InlineMath math="2" /> の円周上に <InlineMath math="\pi/2" /> ずつの間隔で並び、原点を中心とする正方形の頂点をなす。検算として <InlineMath math="w_0^2 = 2(1 + i)^2 = 4i" />、<InlineMath math="w_0^4 = (4i)^2 = -16" /> である。</p>

            </ContentBox>

            <p>
                とくに <InlineMath math="z = 1" /> の場合は、方程式を解くうえで基本的な役割を果たします。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.3-1 (<InlineMath math="1" /> の <InlineMath math="n" /> 乗根)</span>}>
                <p><InlineMath math="w^n = 1" /> の <InlineMath math="n" /> 個の解を<b><InlineMath math="1" /> の <InlineMath math="n" /> 乗根（<InlineMath math="n" />-th roots of unity）</b>という。<InlineMath math="\omega = \cos(2\pi/n) + i\sin(2\pi/n)" /> とおくと、Theorem 1.3-2 とド・モアブルの定理より、<InlineMath math="1" /> の <InlineMath math="n" /> 乗根は <InlineMath math="1, \omega, \omega^2, \ldots, \omega^{n-1}" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.3-3 (<InlineMath math="1" /> の3乗根)</span>}>
                <p><InlineMath math="n = 3" /> では <InlineMath math="\omega = \cos(2\pi/3) + i\sin(2\pi/3) = (-1 + \sqrt{3}i)/2" />、<InlineMath math="\omega^2 = \cos(4\pi/3) + i\sin(4\pi/3) = (-1 - \sqrt{3}i)/2" /> である。<InlineMath math="1" />、<InlineMath math="\omega" />、<InlineMath math="\omega^2" /> は単位円周上に <InlineMath math="2\pi/3" /> ずつ並び、単位円に内接する正三角形の頂点をなす。和は <InlineMath math="1 + (-1 + \sqrt{3}i)/2 + (-1 - \sqrt{3}i)/2 = 0" /> である。</p>

            </ContentBox>

            <p>
                例で見た「和が <InlineMath math="0" /> になる」性質は、一般の <InlineMath math="n" /> でも成り立ちます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.3-1 (<InlineMath math="1" /> の <InlineMath math="n" /> 乗根の性質)</span>}>
                <p><InlineMath math="n \ge 2" /> とし、<InlineMath math="\omega = \cos(2\pi/n) + i\sin(2\pi/n)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="1 + \omega + \omega^2 + \cdots + \omega^{n-1} = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="z \neq 0" /> とし、<InlineMath math="w_0" /> を <InlineMath math="w^n = z" /> の解の1つとする。このとき <InlineMath math="w^n = z" /> の解全体は <InlineMath math="w_0, w_0\omega, \ldots, w_0\omega^{n-1}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n \ge 2" /> なので <InlineMath math="\omega \neq 1" /> であり、等比数列の和の公式（体の演算だけで示されるので複素数でも成り立つ）より</p>
                <BlockMath math="1 + \omega + \cdots + \omega^{n-1} = \frac{1 - \omega^n}{1 - \omega} = \frac{1 - 1}{1 - \omega} = 0" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="(w_0\omega^k)^n = w_0^n(\omega^n)^k = z" /> なので、各 <InlineMath math="w_0\omega^k" /> は解である。これらは <InlineMath math="\omega^k" /> が相異なるので相異なる <InlineMath math="n" /> 個の解であり、Theorem 1.3-2 より解はちょうど <InlineMath math="n" /> 個なので、これで全部である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                和が <InlineMath math="0" /> になる性質の実部を読むと、三角関数の値が求まります。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-4 (<InlineMath math="\cos(2\pi/5)" /> の値)</span>}>
                <p><InlineMath math="n = 5" /> とし <InlineMath math="c_k = \cos(2k\pi/5)" /> とおく。Proposition 1.3-1 (1) の実部をとると <InlineMath math="1 + c_1 + c_2 + c_3 + c_4 = 0" /> であり、<InlineMath math="c_4 = \cos(8\pi/5) = \cos(2\pi/5) = c_1" />、<InlineMath math="c_3 = c_2" /> なので <InlineMath math="c_1 + c_2 = -1/2" /> である。倍角の公式 <InlineMath math="c_2 = 2c_1^2 - 1" /> を代入すると <InlineMath math="4c_1^2 + 2c_1 - 1 = 0" /> となり、<InlineMath math="c_1 > 0" /> より</p>
                <BlockMath math="\cos\frac{2\pi}{5} = \frac{-1 + \sqrt{5}}{4}" />
                <p className="mt-2">を得る。</p>

            </ContentBox>

            <p className="leading-relaxed">解が正多角形の頂点に並ぶという図形的な性質は、後で多値の関数を扱うときの出発点になります。1つの値を選ぶには、偏角の範囲をどう制限するかを決めなければならないからです。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ド・モアブルの定理 <InlineMath math="(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta" /> は、すべての整数 <InlineMath math="n" /> で成り立つ。</li>
                    <li><InlineMath math="z^n" /> は絶対値を <InlineMath math="n" /> 乗し偏角を <InlineMath math="n" /> 倍する写像であり、単位円周を <InlineMath math="n" /> 周する。</li>
                    <li><InlineMath math="0" /> でない複素数の <InlineMath math="n" /> 乗根はちょうど <InlineMath math="n" /> 個あり、原点中心の正 <InlineMath math="n" /> 角形の頂点に並ぶ。</li>
                    <li><InlineMath math="1" /> の <InlineMath math="n" /> 乗根の和は <InlineMath math="0" /> であり、<InlineMath math="w^n = z" /> の解は1つの解に <InlineMath math="1" /> の <InlineMath math="n" /> 乗根を掛けたもの全体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
