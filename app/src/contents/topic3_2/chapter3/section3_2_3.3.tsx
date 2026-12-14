import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function LogarithmicFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                実数の対数関数 <InlineMath math="\log x" /> は指数関数 <InlineMath math="e^x" /> の逆関数でした。しかし複素指数関数は周期 <InlineMath math="2\pi i" /> をもち1対1でないので、逆関数を単純に定めることはできません。本節では、複素対数が無限に多くの値をもつことを確かめ、そこから正則な一価関数を取り出す方法（主値と分枝）を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指数関数は、<InlineMath math="2\pi i" /> だけ離れた点を同じ値に写します。そのため、値から元の点を復元しようとすると、候補が無数に現れます。この節では、候補をすべて書き出してから、そのうちの1つを一貫して選ぶ方法を考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">対数の多価性と主値</h2>

            <p>
                まず、<InlineMath math="e^w = z" /> を満たす <InlineMath math="w" /> をすべて求めます。<InlineMath math="w = s + it" /> とすると <InlineMath math="e^w = e^s e^{it}" /> なので、<InlineMath math="e^w = z" /> は「<InlineMath math="e^s = |z|" /> かつ <InlineMath math="t" /> が <InlineMath math="z" /> の偏角」と同値です。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (複素対数)">
                <p><InlineMath math="z \neq 0" /> に対し、<InlineMath math="e^w = z" /> を満たす複素数 <InlineMath math="w" /> 全体の集合を <InlineMath math="z" /> の<b>対数（logarithm）</b>といい、<InlineMath math="\log z" /> で表す。上の考察より</p>
                <BlockMath math="\log z = \{\log|z| + i(\mathrm{Arg}\, z + 2k\pi) \mid k \in \mathbb{Z}\}" />
                <p className="mt-2">である。ここで <InlineMath math="\log|z|" /> は正の実数の自然対数である。<InlineMath math="\log z" /> のように1つの <InlineMath math="z" /> に複数の値が対応するものを<b>多価関数（multivalued function）</b>という。<InlineMath math="z = 0" /> に対しては <InlineMath math="e^w = 0" /> となる <InlineMath math="w" /> がないので、対数は定めない。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (対数の値)">
                <p><InlineMath math="|-1| = 1" />、<InlineMath math="\mathrm{Arg}(-1) = \pi" /> なので <InlineMath math="\log(-1) = \{(2k + 1)\pi i \mid k \in \mathbb{Z}\}" /> である。実数の範囲では <InlineMath math="-1" /> の対数は存在しなかった。同様に <InlineMath math="\log i = \{(2k + 1/2)\pi i\}" />、<InlineMath math="\log(1 + i) = \{\log\sqrt{2} + (\pi/4 + 2k\pi)i\}" /> である。たとえば <InlineMath math="w = \log\sqrt{2} + i\pi/4" /> に対し <InlineMath math="e^w = \sqrt{2}e^{i\pi/4} = 1 + i" /> と確かめられる。</p>

            </ContentBox>

            <p>
                多価関数のままでは微分を考えにくいので、値を1つに選びます。最も標準的な選び方は、偏角の主値を用いるものです。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (対数の主値)">
                <p><InlineMath math="z \neq 0" /> に対し</p>
                <BlockMath math="\mathrm{Log}\, z = \log|z| + i\,\mathrm{Arg}\, z" />
                <p className="mt-2">を対数の<b>主値（principal value）</b>といい、<InlineMath math="z \mapsto \mathrm{Log}\, z" /> を<b>主値対数（principal logarithm）</b>という。<InlineMath math="\mathrm{Im}\,\mathrm{Log}\, z \in (-\pi, \pi]" /> である。<InlineMath math="z" /> が正の実数なら <InlineMath math="\mathrm{Log}\, z" /> は実数の自然対数と一致する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (主値と和の公式)">
                <p><InlineMath math="\mathrm{Log}(-1) = \pi i" />、<InlineMath math="\mathrm{Log}\, i = \pi i/2" /> である。実数の対数の公式 <InlineMath math="\log(xy) = \log x + \log y" /> は、主値については成り立たない。たとえば <InlineMath math="\mathrm{Log}((-1)(-1)) = \mathrm{Log}\, 1 = 0" /> であるが、<InlineMath math="\mathrm{Log}(-1) + \mathrm{Log}(-1) = 2\pi i" /> である。これは §1.2 で見た、偏角の主値が加法的でないことの反映である。一方、集合としての対数については、<InlineMath math="e^{w_1 + w_2} = e^{w_1}e^{w_2}" /> より <InlineMath math="\log(zw) = \{w_1 + w_2 \mid w_1 \in \log z,\ w_2 \in \log w\}" /> が成り立つ。</p>

            </ContentBox>

            <p>
                主値対数は値を1つに決めますが、その代償として不連続な点が生じます。
            </p>

            <ContentBox type="remark" title="分枝切断">
                <p><InlineMath math="z = -1 + i\varepsilon" /> と <InlineMath math="z = -1 - i\varepsilon" />（<InlineMath math="\varepsilon > 0" /> は小さい）を比べると、<InlineMath math="\mathrm{Arg}" /> はそれぞれ <InlineMath math="\pi" /> と <InlineMath math="-\pi" /> に近い値をとります。したがって <InlineMath math="\mathrm{Log}\, z" /> は、負の実軸の上で虚部が約 <InlineMath math="2\pi" /> 跳び、そこで連続になりません。このため、主値対数を正則関数として扱うときは、負の実軸と原点 <InlineMath math="(-\infty, 0]" /> を除いた領域 <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> で考えます。このように多価関数から一価の連続関数を取り出すために除く曲線を<b>分枝切断（branch cut）</b>といいます。切断の位置は選び方の問題であり、負の実軸以外の半直線を除くこともできます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">主値は、偏角の範囲を決めることで得られる1つの選び方にすぎません。負の実軸をまたぐと値が <InlineMath math="2\pi i" /> だけ跳ぶため、正則性を論じるにはその半直線を定義域から除く必要があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分枝と正則性</h2>

            <p>
                切断を除いた領域では、主値対数は正則であり、導関数は実数の場合と同じ <InlineMath math="1/z" /> になります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (主値対数の正則性)">
                <p><InlineMath math="\Omega = \mathbb{C} \setminus (-\infty, 0]" /> とする。<InlineMath math="\mathrm{Log}\, z" /> は <InlineMath math="\Omega" /> 上で正則であり、<InlineMath math="(\mathrm{Log}\, z)' = 1/z" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず連続性を示す。<InlineMath math="z = x + iy \in \Omega" /> なら <InlineMath math="|z| + x > 0" /> である（<InlineMath math="|z| + x = 0" /> なら <InlineMath math="y = 0" /> かつ <InlineMath math="x \le 0" /> となるため）。<InlineMath math="\theta = \mathrm{Arg}\, z \in (-\pi, \pi)" /> とすると、半角の公式より</p>
                <BlockMath math="\frac{y}{|z| + x} = \frac{\sin\theta}{1 + \cos\theta} = \tan\frac{\theta}{2}, \qquad -\frac{\pi}{2} < \frac{\theta}{2} < \frac{\pi}{2}" />
                <p className="mt-2">なので、<InlineMath math="\mathrm{Arg}\, z = 2\arctan(y/(|z| + x))" /> である。右辺は <InlineMath math="\Omega" /> 上で連続なので、<InlineMath math="\mathrm{Arg}" /> と <InlineMath math="\mathrm{Log}" /> は <InlineMath math="\Omega" /> 上で連続である。</p>
                <p className="mt-2">次に <InlineMath math="a \in \Omega" />、<InlineMath math="w = \mathrm{Log}\, a" /> とし、<InlineMath math="a + k \in \Omega" />、<InlineMath math="k \neq 0" /> に対して <InlineMath math="h = \mathrm{Log}(a + k) - w" /> とおく。<InlineMath math="e^{w + h} = a + k \neq a = e^w" /> なので <InlineMath math="h \neq 0" /> であり、連続性より <InlineMath math="k \to 0" /> のとき <InlineMath math="h \to 0" /> である。<InlineMath math="k = e^{w + h} - e^w" /> なので</p>
                <BlockMath math="\frac{\mathrm{Log}(a + k) - \mathrm{Log}\, a}{k} = \frac{h}{e^{w + h} - e^w}" />
                <p className="mt-2">である。<InlineMath math="h \to 0" /> のとき <InlineMath math="(e^{w + h} - e^w)/h \to e^w = a \neq 0" /> なので、右辺は <InlineMath math="1/a" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明では、<InlineMath math="\mathrm{Log}" /> が連続であることと、<InlineMath math="e^{\mathrm{Log}\, z} = z" /> を満たすことしか使っていません。そこで、この2つの性質をもつ関数を一般に考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.3-3 (対数の分枝)">
                <p><InlineMath math="U" /> を <InlineMath math="0" /> を含まない領域とする。<InlineMath math="U" /> 上の連続関数 <InlineMath math="L" /> で、すべての <InlineMath math="z \in U" /> について <InlineMath math="e^{L(z)} = z" /> を満たすものを、<InlineMath math="U" /> 上の対数の<b>分枝（branch）</b>という。主値対数は <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> 上の分枝であり、これを<b>主枝（principal branch）</b>ともいう。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (正の実軸を切断とする分枝)">
                <p><InlineMath math="U = \mathbb{C} \setminus [0, \infty)" /> 上で、<InlineMath math="z" /> の偏角を <InlineMath math="(0, 2\pi)" /> の範囲にとったものを <InlineMath math="\theta(z)" /> とし、<InlineMath math="L(z) = \log|z| + i\theta(z)" /> とおく。<InlineMath math="\theta(z) = \mathrm{Arg}(-z) + \pi" /> と書けるので、Theorem 3.3-1 の証明と同様に <InlineMath math="L" /> は <InlineMath math="U" /> 上で連続であり、<InlineMath math="e^{L(z)} = z" /> を満たすので分枝である。<InlineMath math="L(-1) = \pi i" />、<InlineMath math="L(-i) = 3\pi i/2" /> である。主値対数では <InlineMath math="\mathrm{Log}(-i) = -\pi i/2" /> なので、2つの分枝の値は <InlineMath math="\mathrm{Im}\, z < 0" /> の部分で <InlineMath math="2\pi i" /> だけ異なる。</p>

            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>正の実軸を切断とする分枝 <InlineMath math="L" />。偏角を <InlineMath math="(0,2\pi)" /> にとるので、<InlineMath math="L(-i)=3\pi i/2" /> であり、主値 <InlineMath math="\mathrm{Log}(-i)=-\pi i/2" /> と異なる。</>}>
                <Fig3_3_1 />
            </Figure>

            <p>
                例で見た「分枝どうしは <InlineMath math="2\pi i" /> の整数倍だけずれる」という性質は、一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (分枝の正則性と一意性)">
                <p><InlineMath math="L" /> を領域 <InlineMath math="U" /> 上の対数の分枝とする。</p>
                <p className="mt-2">(1) <InlineMath math="L" /> は <InlineMath math="U" /> 上で正則であり、<InlineMath math="L'(z) = 1/z" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="L_1" />、<InlineMath math="L_2" /> が <InlineMath math="U" /> 上の対数の分枝ならば、ある整数 <InlineMath math="k" /> により <InlineMath math="U" /> 上で <InlineMath math="L_1 - L_2 = 2k\pi i" /> となる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 3.3-1 の証明の後半で、<InlineMath math="\mathrm{Log}" /> を <InlineMath math="L" /> に置き換えればよい。そこで用いたのは <InlineMath math="L" /> の連続性と <InlineMath math="e^{L(z)} = z" /> だけである。</p>
                <p className="mt-2">(2) 各 <InlineMath math="z \in U" /> で <InlineMath math="e^{L_1(z) - L_2(z)} = z/z = 1" /> なので、Theorem 3.1-2 より <InlineMath math="g(z) = (L_1(z) - L_2(z))/(2\pi i)" /> は整数である。<InlineMath math="g" /> は連続なので、各点 <InlineMath math="a" /> の近傍で <InlineMath math="|g(z) - g(a)| < 1" /> となり、整数値であることから <InlineMath math="g(z) = g(a)" /> である。よって <InlineMath math="g" /> は局所定数であり、Proposition 1.4-2 より <InlineMath math="U" /> 上で定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                分枝を合成すると、対数を含むさまざまな正則関数が得られます。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-4 (<InlineMath math="\mathrm{Log}(1 + z)" /> の正則性)</span>}>
                <p><InlineMath math="|z| < 1" /> なら <InlineMath math="\mathrm{Re}(1 + z) \ge 1 - |z| > 0" /> なので、<InlineMath math="1 + z \in \mathbb{C} \setminus (-\infty, 0]" /> である。したがって連鎖律と Theorem 3.3-1 より、<InlineMath math="\mathrm{Log}(1 + z)" /> は <InlineMath math="D(0, 1)" /> 上で正則であり、導関数は <InlineMath math="1/(1 + z)" /> である。この関数の冪級数展開は Example 5.4-1 で求める。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\log z = \{\log|z| + i(\mathrm{Arg}\, z + 2k\pi)\}" /> は無限多価であり、値どうしは <InlineMath math="2\pi i" /> の整数倍だけ異なる。</li>
                    <li>主値 <InlineMath math="\mathrm{Log}\, z = \log|z| + i\,\mathrm{Arg}\, z" /> は負の実軸で不連続であり、<InlineMath math="\mathrm{Log}(zw) = \mathrm{Log}\, z + \mathrm{Log}\, w" /> は一般に成り立たない。</li>
                    <li><InlineMath math="\mathrm{Log}\, z" /> は <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> 上で正則で、<InlineMath math="(\mathrm{Log}\, z)' = 1/z" /> である。</li>
                    <li>対数の分枝は正則で導関数が <InlineMath math="1/z" /> であり、領域上の2つの分枝の差は <InlineMath math="2\pi i" /> の整数倍の定数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
