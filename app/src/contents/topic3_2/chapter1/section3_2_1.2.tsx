import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function ComplexPlaneAndPolarForm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                複素数 <InlineMath math="a + bi" /> は実数の組 <InlineMath math="(a, b)" /> なので、平面上の点として描くことができます。こうすると、複素数の演算に幾何学的な意味が与えられます。本節では絶対値と偏角を導入し、積が「回転と拡大」として理解できることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">代数的には、複素数の積の定義はやや人工的に見えます。しかし平面の上に描いてみると、和はベクトルの和に、積は回転と拡大の組み合わせになります。この見方を身に付けることが、本節の目標です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複素平面と絶対値</h2>

            <p>
                複素数を平面上の点と見なすことから始めます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (複素平面と絶対値)">
                <p>複素数 <InlineMath math="z = a + bi" /> を座標平面の点 <InlineMath math="(a, b)" /> と同一視したものを<b>複素平面（complex plane）</b>または<b>ガウス平面（Gaussian plane）</b>という。横軸を<b>実軸（real axis）</b>、縦軸を<b>虚軸（imaginary axis）</b>という。実数 <InlineMath math="|z| = \sqrt{a^2 + b^2}" /> を <InlineMath math="z" /> の<b>絶対値（absolute value、modulus）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (絶対値と距離)">
                <p><InlineMath math="|3 + 4i| = \sqrt{9 + 16} = 5" /> である。<InlineMath math="z = a + bi" />、<InlineMath math="w = c + di" /> に対し <InlineMath math="|z - w| = \sqrt{(a - c)^2 + (b - d)^2}" /> は、平面上の2点 <InlineMath math="(a, b)" /> と <InlineMath math="(c, d)" /> の距離に等しい。したがって <InlineMath math="\{z \mid |z - 1| = 2\}" /> は、点 <InlineMath math="1" /> を中心とする半径 <InlineMath math="2" /> の円である。</p>

            </ContentBox>

            <p>
                絶対値は次の基本的な性質をもちます。とくに三角不等式は、以後のあらゆる評価の基礎になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (絶対値の性質)">
                <p><InlineMath math="z, w \in \mathbb{C}" /> に対して次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="|z|^2 = z\overline{z}" />、<InlineMath math="|\overline{z}| = |z|" />。</p>
                <p className="mt-2">(2) <InlineMath math="|zw| = |z||w|" />。</p>
                <p className="mt-2">(3) <InlineMath math="|\mathrm{Re}\, z| \le |z|" />、<InlineMath math="|\mathrm{Im}\, z| \le |z|" />。</p>
                <p className="mt-2">(4) <InlineMath math="|z + w| \le |z| + |w|" />（<b>三角不等式（triangle inequality）</b>）。</p>
                <p className="mt-2">(5) <InlineMath math="\bigl||z| - |w|\bigr| \le |z - w|" />。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="z = a + bi" /> なら <InlineMath math="z\overline{z} = a^2 + b^2 = |z|^2" /> である。また <InlineMath math="|\overline{z}| = \sqrt{a^2 + (-b)^2} = |z|" /> である。</p>
                <p className="mt-2">(2) (1) と Proposition 1.1-2 より <InlineMath math="|zw|^2 = zw\overline{zw} = z\overline{z} \cdot w\overline{w} = |z|^2|w|^2" /> であり、両辺は負でないので平方根をとればよい。</p>
                <p className="mt-2">(3) <InlineMath math="|z|^2 = (\mathrm{Re}\, z)^2 + (\mathrm{Im}\, z)^2 \ge (\mathrm{Re}\, z)^2" /> による。虚部も同様である。</p>
                <p className="mt-2">(4) (1) より</p>
                <BlockMath math="\begin{aligned} |z + w|^2 &= (z + w)(\overline{z} + \overline{w}) \\ &= |z|^2 + z\overline{w} + \overline{z\overline{w}} + |w|^2 \\ &= |z|^2 + 2\,\mathrm{Re}(z\overline{w}) + |w|^2 \end{aligned}" />
                <p className="mt-2">である。(3) と (2) より <InlineMath math="\mathrm{Re}(z\overline{w}) \le |z\overline{w}| = |z||w|" /> なので、右辺は <InlineMath math="(|z| + |w|)^2" /> 以下である。両辺の平方根をとればよい。</p>
                <p className="mt-2">(5) (4) より <InlineMath math="|z| = |(z - w) + w| \le |z - w| + |w|" /> なので <InlineMath math="|z| - |w| \le |z - w|" /> である。<InlineMath math="z" /> と <InlineMath math="w" /> を入れ替えて <InlineMath math="|w| - |z| \le |z - w|" /> も得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                三角不等式と (5) を組み合わせると、絶対値の上からの評価と下からの評価が得られます。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (絶対値の評価)">
                <p><InlineMath math="|z| = 2" /> のとき、三角不等式より <InlineMath math="|z^2 + 3| \le |z|^2 + 3 = 7" /> であり、(5) より <InlineMath math="|z^2 + 3| \ge |z|^2 - 3 = 1" /> である。<InlineMath math="z = \pm 2" /> では <InlineMath math="|4 + 3| = 7" />、<InlineMath math="z = \pm 2i" /> では <InlineMath math="|-4 + 3| = 1" /> となるので、どちらの評価も等号が達成され、これ以上改善できない。このような評価は、Chapter 7 で積分の値を見積もるときに繰り返し用いる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">絶対値だけでは、点は原点を中心とする円周上のどこにあるかが決まりません。残る情報が角度です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">偏角と極形式</h2>

            <p>
                原点からの距離 <InlineMath math="|z|" /> に加えて、原点から見た方向を角度で表すと、複素数を極座標で表示できます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (偏角と極形式)">
                <p><InlineMath math="z \neq 0" /> に対し、<InlineMath math="z = |z|(\cos\theta + i\sin\theta)" /> を満たす実数 <InlineMath math="\theta" /> を <InlineMath math="z" /> の<b>偏角（argument）</b>といい、<InlineMath math="\arg z" /> で表す。偏角は <InlineMath math="2\pi" /> の整数倍の差を除いて定まる。偏角のうち <InlineMath math="-\pi < \theta \le \pi" /> を満たすものはただ1つであり、これを<b>偏角の主値（principal value）</b>といい <InlineMath math="\mathrm{Arg}\, z" /> で表す。<InlineMath math="r = |z|" /> と偏角 <InlineMath math="\theta" /> による表示 <InlineMath math="z = r(\cos\theta + i\sin\theta)" /> を <InlineMath math="z" /> の<b>極形式（polar form）</b>という。<InlineMath math="z = 0" /> の偏角は定めない。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (極形式の計算)">
                <p><InlineMath math="1 + i" /> は <InlineMath math="|1 + i| = \sqrt{2}" /> で、点 <InlineMath math="(1, 1)" /> は実軸の正の方向から角 <InlineMath math="\pi/4" /> の方向にあるので <InlineMath math="1 + i = \sqrt{2}(\cos(\pi/4) + i\sin(\pi/4))" />、<InlineMath math="\mathrm{Arg}(1 + i) = \pi/4" /> である。<InlineMath math="-1" /> は <InlineMath math="\mathrm{Arg}(-1) = \pi" /> である（主値の範囲は <InlineMath math="\pi" /> を含み <InlineMath math="-\pi" /> を含まない）。<InlineMath math="-\sqrt{3} - i" /> は絶対値 <InlineMath math="2" /> で、<InlineMath math="\cos\theta = -\sqrt{3}/2" />、<InlineMath math="\sin\theta = -1/2" /> を満たす <InlineMath math="(-\pi, \pi]" /> の <InlineMath math="\theta" /> は <InlineMath math="-5\pi/6" /> なので、<InlineMath math="\mathrm{Arg}(-\sqrt{3} - i) = -5\pi/6" /> である。</p>

            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>極形式。<InlineMath math="1+i" /> は絶対値 <InlineMath math="\sqrt{2}" />、偏角 <InlineMath math="\pi/4" />、<InlineMath math="-1" /> は偏角 <InlineMath math="\pi" />、<InlineMath math="-\sqrt{3}-i" /> は絶対値 <InlineMath math="2" />、偏角 <InlineMath math="-5\pi/6" /> である。</>}>
                <Fig1_2_1 />
            </Figure>

            <p>
                極形式を使うと、積の幾何学的意味が明らかになります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (積と商の極形式)">
                <p><InlineMath math="z = r(\cos\theta + i\sin\theta)" />、<InlineMath math="w = s(\cos\varphi + i\sin\varphi)" /> に対し</p>
                <BlockMath math="zw = rs\bigl(\cos(\theta + \varphi) + i\sin(\theta + \varphi)\bigr)" />
                <p className="mt-2">が成り立つ。<InlineMath math="w \neq 0" /> なら <InlineMath math="z/w = (r/s)\bigl(\cos(\theta - \varphi) + i\sin(\theta - \varphi)\bigr)" /> である。とくに <InlineMath math="z, w \neq 0" /> のとき、<InlineMath math="\theta + \varphi" /> は <InlineMath math="zw" /> の偏角の1つであり、<InlineMath math="\arg(zw) = \arg z + \arg w" /> が <InlineMath math="2\pi" /> の整数倍の差を除いて成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積を展開して三角関数の加法定理を用いると</p>
                <BlockMath math="\begin{aligned} zw &= rs\bigl((\cos\theta\cos\varphi - \sin\theta\sin\varphi) + i(\sin\theta\cos\varphi + \cos\theta\sin\varphi)\bigr) \\ &= rs\bigl(\cos(\theta + \varphi) + i\sin(\theta + \varphi)\bigr) \end{aligned}" />
                <p className="mt-2">となる。商については、<InlineMath math="u = (r/s)(\cos(\theta - \varphi) + i\sin(\theta - \varphi))" /> とおくと、前半より <InlineMath math="uw = r(\cos\theta + i\sin\theta) = z" /> となるので <InlineMath math="u = z/w" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式を用いると、三角関数の値を複素数の計算から求めることもできます。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (積の極形式から三角関数の値を求める)">
                <p><InlineMath math="1 + i = \sqrt{2}(\cos(\pi/4) + i\sin(\pi/4))" />、<InlineMath math="\sqrt{3} + i = 2(\cos(\pi/6) + i\sin(\pi/6))" /> なので、Proposition 1.2-2 より</p>
                <BlockMath math="(1 + i)(\sqrt{3} + i) = 2\sqrt{2}\left(\cos\frac{5\pi}{12} + i\sin\frac{5\pi}{12}\right)" />
                <p className="mt-2">である。一方、直接展開すると <InlineMath math="(1 + i)(\sqrt{3} + i) = (\sqrt{3} - 1) + (\sqrt{3} + 1)i" /> である。実部を比べて</p>
                <BlockMath math="\cos\frac{5\pi}{12} = \frac{\sqrt{3} - 1}{2\sqrt{2}} = \frac{\sqrt{6} - \sqrt{2}}{4}" />
                <p className="mt-2">を得る。</p>

            </ContentBox>

            <p>
                偏角の加法性は「<InlineMath math="2\pi" /> の整数倍の差を除いて」成り立つものであり、主値については注意が必要です。
            </p>

            <ContentBox type="remark" title="主値の加法性と積の幾何学的意味">
                <p><InlineMath math="\mathrm{Arg}(zw) = \mathrm{Arg}\, z + \mathrm{Arg}\, w" /> は一般には成り立ちません。たとえば <InlineMath math="z = w = -1" /> なら <InlineMath math="\mathrm{Arg}\, z + \mathrm{Arg}\, w = 2\pi" /> ですが、<InlineMath math="zw = 1" /> なので <InlineMath math="\mathrm{Arg}(zw) = 0" /> です。右辺が <InlineMath math="(-\pi, \pi]" /> からはみ出すと、<InlineMath math="2\pi" /> だけずれます。</p>
                <p className="mt-2">幾何学的には、Proposition 1.2-2 は「<InlineMath math="w" /> を掛ける写像 <InlineMath math="z \mapsto wz" /> は、原点を中心とする角 <InlineMath math="\arg w" /> の回転と <InlineMath math="|w|" /> 倍の拡大の合成である」ことを意味します。とくに <InlineMath math="i" /> を掛けることは <InlineMath math="\pi/2" /> の回転です。</p>

            </ContentBox>

            <p className="leading-relaxed">直交座標の表示は和の計算に、極形式は積と累乗の計算に向いています。問題に応じて2つの表示を使い分けることが、複素数の計算の基本になります。次節では、極形式の利点をさらに引き出します。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素数 <InlineMath math="a + bi" /> を点 <InlineMath math="(a, b)" /> と見なしたものが複素平面であり、<InlineMath math="|z - w|" /> は2点間の距離である。</li>
                    <li><InlineMath math="|z|^2 = z\overline{z}" />、<InlineMath math="|zw| = |z||w|" />、三角不等式 <InlineMath math="|z + w| \le |z| + |w|" />、<InlineMath math="\bigl||z| - |w|\bigr| \le |z - w|" /> が成り立つ。</li>
                    <li><InlineMath math="z \neq 0" /> は極形式 <InlineMath math="z = r(\cos\theta + i\sin\theta)" /> で表され、偏角の主値 <InlineMath math="\mathrm{Arg}\, z" /> は <InlineMath math="(-\pi, \pi]" /> にとる。</li>
                    <li>積では絶対値が掛け合わされ、偏角が加わる。ただし主値の加法性は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
