import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_5_1 } from '../figures/Figures';

export default function BlowUp() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">正規化は環の操作で特異点を解消しました。ここでは、もっと幾何的な方法を紹介します。特異点では、異なる方向の枝や接線が 1 点に重なっています。</p>

            <p className="leading-relaxed">そこで原点を、原点を通る直線の「方向」の全体に置き換えます。方向が違えば違う点になるので、重なっていたものが分かれます。これがブローアップです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブローアップ</h2>

            <ContentBox type="definition" title="Definition 4.5-1 (ブローアップ)">
                <p>次の閉集合 <InlineMath math="\mathrm{Bl}_0 \mathbb{A}^n" /> と射影 <InlineMath math="\pi" /> を、<InlineMath math="\mathbb{A}^n" /> の原点での<b>ブローアップ</b>という。<InlineMath math="\pi^{-1}(0)" /> を<b>例外集合</b>という。</p>
                <BlockMath math="\begin{aligned} \mathrm{Bl}_0 \mathbb{A}^n &= \{ (x, [u]) \in \mathbb{A}^n \times \mathbb{P}^{n-1} \\ &\quad \mid x_i u_j = x_j u_i \} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (平面のブローアップ)">
                <p><InlineMath math="n = 2" /> では、<InlineMath math="u_1 \neq 0" /> の部分で <InlineMath math="y = t x" />（<InlineMath math="t = u_2/u_1" />）と表せて、座標 <InlineMath math="(x, t)" /> の平面になる。<InlineMath math="u_2 \neq 0" /> の部分は、座標 <InlineMath math="(s, y)" />（<InlineMath math="x = s y" />）の平面である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義の式 <InlineMath math="x_i u_j = x_j u_i" /> は、点 <InlineMath math="x" /> が方向 <InlineMath math="u" /> の直線上にあるという条件です。原点以外では方向は 1 つに決まるので何も変わらず、原点の上だけに射影空間がまるごと現れます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (ブローアップの基本性質)">
                <p><InlineMath math="\pi : \mathrm{Bl}_0 \mathbb{A}^n \to \mathbb{A}^n" /> について次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="U_j = \{ u_j \neq 0 \}" /> の部分は <InlineMath math="\mathbb{A}^n" /> に同型で、<InlineMath math="\mathrm{Bl}_0 \mathbb{A}^n" /> は既約である。</p>
                <p className="mt-2">(2) <InlineMath math="\pi" /> は <InlineMath math="\mathbb{A}^n \setminus \{ 0 \}" /> 上で同型である。</p>
                <p className="mt-2">(3) <InlineMath math="\pi^{-1}(0) \cong \mathbb{P}^{n-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="U_j" /> では <InlineMath math="x_i = (u_i/u_j) x_j" /> なので、<InlineMath math="x_j" /> と <InlineMath math="u_i/u_j" />（<InlineMath math="i \neq j" />）が自由な座標で、<InlineMath math="\mathbb{A}^n" /> と同型である。各 <InlineMath math="U_j" /> は空でない開集合 <InlineMath math="\{ x_j \neq 0 \}" /> を共有するので、全体は既約である。</p>
                <p className="mt-2">(2) <InlineMath math="x \neq 0" /> なら <InlineMath math="[u] = [x]" /> と定まり、逆写像は <InlineMath math="x \mapsto (x, [x])" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="x = 0" /> では条件がなく、<InlineMath math="[u]" /> は任意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">知りたいのは全空間ではなく、その中の特異な図形がどう変わるかです。単純に逆像をとると、例外集合がまるごと含まれてしまいます。余分な部分を捨てて、元の図形に由来する部分だけを取り出します。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (固有変換)">
                <p>原点を通る <InlineMath math="X \subset \mathbb{A}^n" /> に対して、<InlineMath math="\pi^{-1}(X \setminus \{ 0 \})" /> の <InlineMath math="\mathrm{Bl}_0 \mathbb{A}^n" /> での閉包を、<InlineMath math="X" /> の<b>固有変換</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (直線の固有変換)">
                <p>直線 <InlineMath math="y = c x" /> の固有変換は、座標 <InlineMath math="(x, t)" /> で <InlineMath math="t = c" /> である。異なる直線は、例外直線の異なる点を通る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線の特異点の解消</h2>

            <p className="leading-relaxed">定義は閉包を使っていますが、平面曲線の場合は簡単な計算になります。座標の置き換え <InlineMath math="y = t x" /> を代入し、くくり出せる <InlineMath math="x" /> の冪を取り除くだけです。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (平面曲線の固有変換)">
                <p><InlineMath math="C = V(f) \subset \mathbb{A}^2" /> で、<InlineMath math="f" /> の最低次の斉次部分 <InlineMath math="f_m" />（<InlineMath math="m \geq 1" />）が <InlineMath math="x" /> で割り切れないとする。<InlineMath math="f(x, t x) = x^m g(x, t)" /> とすると、座標 <InlineMath math="(x, t)" /> の部分での固有変換は <InlineMath math="V(g)" /> である。また例外直線との交点は、<InlineMath math="f_m(1, t) = 0" /> の根に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle f(x, t x) = \sum_{d \geq m} x^d f_d(1, t)" /> なので、<InlineMath math="f(x, t x) = x^m g" /> で <InlineMath math="g(0, t) = f_m(1, t)" /> である。<InlineMath math="\pi^{-1}(C)" /> は <InlineMath math="V(x) \cup V(g)" /> である。<InlineMath math="g(0, t) \neq 0" /> なので <InlineMath math="g" /> は <InlineMath math="x" /> で割れず、<InlineMath math="V(g)" /> の各成分は <InlineMath math="x \neq 0" /> の部分が稠密である。よって <InlineMath math="V(g)" /> が固有変換である。<InlineMath math="x = 0" /> との交点は <InlineMath math="f_m(1, t) = 0" /> の解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">取り除く冪の次数は、方程式の最も低い次数の項で決まり、例外直線との交点は接線の方向を表します。実際に特異点を解消してみます。</p>

            <ContentBox type="example" title="Example 4.5-3 (結節点と尖点)">
                <p>(1) <InlineMath math="y^2 = x^2 (x + 1)" /> では <InlineMath math="g = t^2 - x - 1" /> で、非特異な曲線である。原点の上に <InlineMath math="t = \pm 1" /> の 2 点がある。</p>
                <p className="mt-2">(2) <InlineMath math="y^2 = x^3" /> では <InlineMath math="g = t^2 - x" /> で非特異で、原点の上には <InlineMath math="t = 0" /> の 1 点がある。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>結節点はブローアップで、例外直線上の 2 点 <InlineMath math="t = \pm 1" /> に分かれる。</>}>
                <Fig4_5_1 />
            </Figure>

            <p className="leading-relaxed">どちらの例も 1 回で非特異になりました。特異点が複雑な場合は、1 回では足りず、新しく現れた特異点をもう一度ブローアップします。</p>

            <ContentBox type="example" title="Example 4.5-4 (高次の尖点)">
                <p><InlineMath math="y^2 = x^5" /> のブローアップは <InlineMath math="t^2 = x^3" /> という尖点になる。もう一度ブローアップして <InlineMath math="t = w x" /> とすると <InlineMath math="w^2 = x" /> で、非特異になる。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、ブローアップを繰り返して特異点を軽くしていくのが、解消の基本的な考え方です。高次元でも中心的な道具になります。接線の方向との関係を整理しておきます。</p>

            <ContentBox type="remark" title="接錐と例外集合">
                <p>最低次の部分 <InlineMath math="f_m = 0" /> は、原点の接錐を表します。固有変換と例外直線の交点は、接錐の直線の方向です。重解がなければ、枝は分かれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、局所環、接空間、特異点、正規化、ブローアップを通して、点の近くの形を調べました。次の章では、1 次元の非特異な多様体、すなわち曲線の理論を展開します。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原点のブローアップは <InlineMath math="\{ x_i u_j = x_j u_i \}" /> で、原点の外で同型である。</li>
                    <li>固有変換は、例外集合の外の逆像の閉包である。</li>
                    <li>平面曲線の固有変換は、最低次の次数だけ割って得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
