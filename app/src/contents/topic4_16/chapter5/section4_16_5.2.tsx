import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41610 } from '../figures/Figures';

export default function EllipticCurvesOverFiniteFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">係数と座標を有限体にとると、楕円曲線の点は有限個になり、有限アーベル群ができます。この群の大きさは、暗号の安全性を左右し、整数論的にも興味深い量です。点の個数は素数の周りでどのくらい揺らぐのでしょうか。この節では、個数を数える公式と、その限界を与える定理を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理点の個数</h2>

            <p className="leading-relaxed">有限体 <InlineMath math="\mathbb{F}_p" />（<InlineMath math="p \geq 5" />）では、<InlineMath math="x" /> を1つずつ調べて <InlineMath math="y" /> の個数を数えられます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (個数の公式)">
                <p><InlineMath math="E : y^2 = f(x)" /> を <InlineMath math="\mathbb{F}_p" /> 上の楕円曲線とすると、次が成り立つ。</p>
                <BlockMath math="\# E(\mathbb{F}_p) = p + 1 + \sum_{x \in \mathbb{F}_p} \left( \frac{f(x)}{p} \right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> を固定すると、<InlineMath math="y^2 = f(x)" /> の解の個数は <InlineMath math="\displaystyle 1 + \left( \frac{f(x)}{p} \right)" /> である。すべての <InlineMath math="x" /> で足し、無限遠点の <InlineMath math="1" /> を加える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式は、点の個数の数え上げを、平方剰余記号の和に直すものです。3次式の値が平方数なら2点、非平方数なら0点、0なら1点になります。小さい体で、すべての点を書き出してみます。</p>

            <ContentBox type="example" title="Example 5.2-1 (法5の点の個数)">
                <p><InlineMath math="y^2 = x^3 + x + 1" /> を <InlineMath math="\mathbb{F}_5" /> で考える。<InlineMath math="x = 0, 1, 2, 3, 4" /> で <InlineMath math="f(x) = 1, 3, 1, 1, 4" /> である。<InlineMath math="3" /> だけが非平方なので、点は <InlineMath math="2 + 0 + 2 + 2 + 2 = 8" /> 個と <InlineMath math="O" /> で、計 <InlineMath math="9" /> 個である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>法 <InlineMath math="5" /> の曲線 <InlineMath math="y^2 = x^3 + x + 1" /> の点。点は横線に関して対称に並ぶ。</>}>
                <Fig41610 />
            </Figure>

            <p className="leading-relaxed">特別な形の曲線では、和が打ち消し合って個数がちょうど決まります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (個数がp+1になる例)">
                <p><InlineMath math="p \equiv 3 \pmod 4" />、<InlineMath math="a \neq 0" /> ならば、曲線 <InlineMath math="y^2 = x^3 + a x" /> の <InlineMath math="\mathbb{F}_p" /> の点の個数は <InlineMath math="p + 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(-x) = -f(x)" /> で、<InlineMath math="\displaystyle \left( \frac{-1}{p} \right) = -1" /> だから</p>
                <BlockMath math="\left( \frac{f(-x)}{p} \right) = - \left( \frac{f(x)}{p} \right)" />
                <p className="mt-2">である。<InlineMath math="x" /> と <InlineMath math="-x" /> を対にすると和は <InlineMath math="0" /> になる。Proposition 5.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">図のように、点は上下で対になって現れます。これは、y座標の符号を変えても方程式が変わらないためです。次の命題は、x座標の側の対称性も使える場合を扱います。</p>

            <ContentBox type="example" title="Example 5.2-2 (法7の確認)">
                <p><InlineMath math="y^2 = x^3 - x" /> を <InlineMath math="\mathbb{F}_7" /> で考えると、<InlineMath math="x = 0, 1, 6" /> で <InlineMath math="y = 0" />、<InlineMath math="x = 4, 5" /> で2点ずつ、他は <InlineMath math="0" /> 点である。<InlineMath math="O" /> と合わせて <InlineMath math="8 = 7 + 1" /> 個になる。</p>
            </ContentBox>

            <p className="leading-relaxed">命題の例では、個数がちょうど決まりました。一般の場合には、誤差の大きさを見積もることが目標になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハッセの定理</h2>

            <p className="leading-relaxed">一般の曲線でも、個数は <InlineMath math="p + 1" /> の近くにあります。記号の和が、無作為な符号の和のように打ち消し合うからです。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ハッセの定理)">
                <p><InlineMath math="\mathbb{F}_p" /> 上の楕円曲線 <InlineMath math="E" /> について、次が成り立つ。</p>
                <BlockMath math="| \# E(\mathbb{F}_p) - (p + 1) | \leq 2 \sqrt{p}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代数閉包に座標をもつ点の群に、フロベニウス写像 <InlineMath math="\varphi (x, y) = (x^p, y^p)" /> が作用する。<InlineMath math="E(\mathbb{F}_p)" /> は <InlineMath math="\varphi" /> の不動点、すなわち <InlineMath math="1 - \varphi" /> の核である。</p>
                <p className="mt-2">曲線の自己準同型には次数という非負の整数が定まり、<InlineMath math="\mathrm{deg}(m - n \varphi)" /> は整数 <InlineMath math="m, n" /> の半正定値2次形式になる。<InlineMath math="1 - \varphi" /> は分離的なので、核の個数は次数に等しい。<InlineMath math="\mathrm{deg}\, \varphi = p" /> だから</p>
                <BlockMath math="\mathrm{deg}(m - n\varphi) = m^2 - t m n + p n^2" />
                <p className="mt-2">（<InlineMath math="t = p + 1 - \# E" />）となる。非負であることから <InlineMath math="t^2 - 4p \leq 0" /> が従う。次数の理論は、より進んだ代数幾何学で扱う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この場合には、記号の和がちょうど0になりました。一般の曲線ではそうはならず、和の大きさを評価する必要があります。具体的な体で打ち消し合いを確かめます。</p>

            <ContentBox type="example" title="Example 5.2-3 (法5での範囲)">
                <p><InlineMath math="p = 5" /> では <InlineMath math="\# E" /> は <InlineMath math="6 - 2\sqrt{5} \approx 1.5" /> から <InlineMath math="6 + 2 \sqrt{5} \approx 10.5" /> の範囲にある。上の例の <InlineMath math="9" /> はこの範囲に入っている。</p>
            </ContentBox>

            <p className="leading-relaxed">ハッセの定理は、有限体上の曲線に対するリーマン予想の類似と見ることができます。誤差が <InlineMath math="\sqrt{p}" /> の程度であることが、零点の実部が <InlineMath math="1/2" /> であることに対応します。</p>

            <p className="leading-relaxed">また、この定理は暗号の実装にも役立ちます。点の個数がとりうる範囲が狭いので、実際の個数を効率よく特定する方法が作れます。スコーフのアルゴリズムは、小さい素数を法とする個数を集め、中国剰余定理で正確な値を復元します。</p>

            <ContentBox type="remark" title="佐藤・テイト予想">
                <p><InlineMath math="p" /> を動かしたとき、<InlineMath math="(\# E - p - 1)/(2 \sqrt{p})" /> がどのように分布するかについて、佐藤幹夫とテイトは独立に予想を立てました。多くの場合に分布が半円の形になるという予想で、2000年代にテイラーらによって有理数上の楕円曲線について証明されました。</p>
            </ContentBox>

            <p className="leading-relaxed">点の個数が分かると、群の構造や暗号に使う点の位数の候補が絞れます。次の節では、この群の上の離散対数を考えます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>点の個数は <InlineMath math="\displaystyle p + 1 + \sum_x \left( f(x)/p \right)" /> で表される。</li>
                    <li><InlineMath math="p \equiv 3 \pmod 4" /> の <InlineMath math="y^2 = x^3 + ax" /> は <InlineMath math="p + 1" /> 点をもつ。</li>
                    <li>点の個数は <InlineMath math="p+1" /> から <InlineMath math="2\sqrt{p}" /> 以内にある（Theorem 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
