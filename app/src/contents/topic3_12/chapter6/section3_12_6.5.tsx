import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HyperbolicTrigonometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ユークリッド幾何の三角法（余弦定理・正弦定理）には、双曲幾何での対応物があります。三角関数の代わりに、双曲線関数 <InlineMath math="\cosh, \sinh" /> が辺の長さに現れます。この節では、円板モデルの距離の公式（Proposition 6.3-1）から、双曲余弦定理と双曲正弦定理を導きます。以下、双曲三角形の頂点 <InlineMath math="A, B, C" /> の対辺の長さを <InlineMath math="a, b, c" />、頂点での内角を <InlineMath math="\alpha, \beta, \gamma" /> とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲余弦定理</h2>

            <p className="leading-relaxed">
                辺の長さと、1 つの角の関係を与えるのが余弦定理です。ユークリッド平面の余弦定理と同じく、2 辺の長さとその間の角から、残りの辺の長さが決まります。証明では、角 <InlineMath math="\gamma" /> の頂点を円板モデルの原点に移します。すると、その頂点から出る 2 辺は原点を通る直径の上にのり、Proposition 6.3-1 の距離の公式がそのまま使えます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (双曲余弦定理)">
                <p>双曲三角形 <InlineMath math="ABC" /> について、次が成り立つ。</p>
                <BlockMath math="\cosh c = \cosh a\cosh b - \sinh a\sinh b\cos\gamma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>円板モデルで、メビウス変換（Proposition 6.2-3）と回転により、<InlineMath math="C = 0" />、<InlineMath math="A = r" />（<InlineMath math="0 < r < 1" />）、<InlineMath math="B = s\,e^{i\gamma}" />（<InlineMath math="0 < s < 1" />）としてよい（円板モデルは等角なので、<InlineMath math="C" /> での角は <InlineMath math="\gamma" /> である）。Proposition 6.3-1 により <InlineMath math="d(0, A) = b = \log\dfrac{1 + r}{1 - r}" />、すなわち <InlineMath math="r = \tanh(b/2)" /> で、</p>
                <BlockMath math="\cosh b = \frac{1 + r^2}{1 - r^2}, \qquad \sinh b = \frac{2r}{1 - r^2}" />
                <p>である。同様に <InlineMath math="\cosh a = \dfrac{1 + s^2}{1 - s^2}" />、<InlineMath math="\sinh a = \dfrac{2s}{1 - s^2}" /> である。一方、<InlineMath math="|A - B|^2 = r^2 + s^2 - 2rs\cos\gamma" /> を Proposition 6.3-1 の公式に代入すると、</p>
                <BlockMath math="\begin{aligned} \cosh c &= 1 + \frac{2(r^2 + s^2 - 2rs\cos\gamma)}{(1 - r^2)(1 - s^2)} \\ &= \frac{(1 + r^2)(1 + s^2) - 4rs\cos\gamma}{(1 - r^2)(1 - s^2)} \end{aligned}" />
                <p>となる。これは <InlineMath math="\cosh a\cosh b - \sinh a\sinh b\cos\gamma" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直角三角形の場合は、ピタゴラスの定理の双曲版が得られます。<InlineMath math="\gamma = 90^\circ" /> のときは <InlineMath math="\cos\gamma = 0" /> なので、余弦定理の最後の項が消えます。ユークリッドの <InlineMath math="c^2 = a^2 + b^2" /> の「和」が、双曲線関数の「積」に置き換わる点に注目してください。
            </p>

            <ContentBox type="corollary" title="Corollary 6.5-1 (双曲ピタゴラスの定理)">
                <p><InlineMath math="\gamma = 90°" /> の双曲三角形について、次が成り立つ。</p>
                <BlockMath math="\cosh c = \cosh a\cosh b" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.5-1 で <InlineMath math="\cos\gamma = 0" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な数値で確かめます。辺の長さに <InlineMath math="\log 2" /> を選ぶと、<InlineMath math="\cosh" /> と <InlineMath math="\sinh" /> の値が分数になり、計算を手で追えます。2 つ目の例では、三角形が小さいときに、ユークリッドの余弦定理が近似として現れることを見ます。
            </p>

            <ContentBox type="example" title="Example 6.5-1 (直角三角形の斜辺)">
                <p><InlineMath math="a = b = \log 2" /> の直角三角形では、<InlineMath math="\cosh a = \dfrac{2 + 1/2}{2} = \dfrac{5}{4}" /> であるから、<InlineMath math="\cosh c = \dfrac{25}{16}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-2 (ユークリッド極限)">
                <p><InlineMath math="a, b, c" /> が小さいとき、<InlineMath math="\cosh x \approx 1 + x^2/2" />、<InlineMath math="\sinh x \approx x" /> を用いると、Theorem 6.5-1 は</p>
                <BlockMath math="1 + \frac{c^2}{2} \approx \Bigl(1 + \frac{a^2}{2}\Bigr)\Bigl(1 + \frac{b^2}{2}\Bigr) - ab\cos\gamma" />
                <p>となり、2 次の項だけを残すと <InlineMath math="c^2 \approx a^2 + b^2 - 2ab\cos\gamma" /> を得る。これはユークリッド幾何の余弦定理である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲正弦定理</h2>

            <p className="leading-relaxed">
                余弦定理から、辺と角の比に関する正弦定理が導かれます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (双曲正弦定理)">
                <p>双曲三角形 <InlineMath math="ABC" /> について、次が成り立つ。</p>
                <BlockMath math="\frac{\sin\alpha}{\sinh a} = \frac{\sin\beta}{\sinh b} = \frac{\sin\gamma}{\sinh c}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.5-1 から <InlineMath math="\cos\gamma = \dfrac{\cosh a\cosh b - \cosh c}{\sinh a\sinh b}" /> であるから、</p>
                <BlockMath math="\sin^2\gamma = \frac{\sinh^2 a\sinh^2 b - (\cosh a\cosh b - \cosh c)^2}{\sinh^2 a\sinh^2 b}" />
                <p>である。<InlineMath math="\sinh^2 = \cosh^2 - 1" /> を用いて分子を展開すると、</p>
                <BlockMath math="N = 1 - \cosh^2 a - \cosh^2 b - \cosh^2 c + 2\cosh a\cosh b\cosh c" />
                <p>となり、<InlineMath math="N" /> は <InlineMath math="a, b, c" /> について対称である。したがって</p>
                <BlockMath math="\frac{\sin^2\gamma}{\sinh^2 c} = \frac{N}{\sinh^2 a\sinh^2 b\sinh^2 c}" />
                <p>も対称であり、<InlineMath math="\dfrac{\sin^2\alpha}{\sinh^2 a} = \dfrac{\sin^2\beta}{\sinh^2 b} = \dfrac{\sin^2\gamma}{\sinh^2 c}" /> を得る。正弦と双曲正弦は、この範囲ですべて正であるから、平方根をとって定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.5-1 の三角形で、角を求めてみます。
            </p>

            <ContentBox type="example" title="Example 6.5-3 (直角二等辺三角形の角)">
                <p><InlineMath math="a = b = \log 2" />、<InlineMath math="\gamma = 90°" /> の三角形では、<InlineMath math="\sinh a = \dfrac{2 - 1/2}{2} = \dfrac{3}{4}" />、<InlineMath math="\cosh c = \dfrac{25}{16}" /> より <InlineMath math="\sinh c = \sqrt{\dfrac{625}{256} - 1} = \dfrac{3\sqrt{41}}{16}" /> である。正弦定理から</p>
                <BlockMath math="\sin\alpha = \frac{\sinh a\sin\gamma}{\sinh c} = \frac{3/4}{3\sqrt{41}/16} = \frac{4}{\sqrt{41}}" />
                <p>となり、<InlineMath math="\alpha = \beta \approx 38.66°" /> である。内角の和は <InlineMath math="90° + 2 \times 38.66° \approx 167.32°" /> で <InlineMath math="180°" /> より小さい。面積は <InlineMath math="\pi - \dfrac{\pi}{2} - 2\alpha \approx 0.2213" /> である（Theorem 6.3-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                角に関する余弦定理も成り立つことを補足します。ユークリッド幾何では、3 つの角がそれぞれ等しい2つの三角形は相似ですが、大きさまでは決まりませんでした。双曲幾何では、この事情が大きく変わります。
            </p>

            <ContentBox type="remark" title="角の余弦定理とすべての角による合同">
                <p>双曲幾何では、角についての余弦定理 <InlineMath math="\cos\gamma = -\cos\alpha\cos\beta + \sin\alpha\sin\beta\cosh c" /> も成り立ちます。実際、Example 6.5-3 の三角形では、<InlineMath math="-\cos^2\alpha + \sin^2\alpha\cosh c = -\dfrac{25}{41} + \dfrac{16}{41}\cdot\dfrac{25}{16} = 0 = \cos 90°" /> となります。この公式から、3 つの角が決まれば辺の長さも決まること（AAA 合同）が分かります。ユークリッド幾何で、3 つの角が等しい三角形が相似であるにとどまることと対照的です。また、曲率が <InlineMath math="-k^2" /> の場合は、距離を <InlineMath math="k" /> 倍して読み替えれば、同じ公式が成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\cosh c = \cosh a\cosh b - \sinh a\sinh b\cos\gamma" />（Theorem 6.5-1）。</li>
                    <li>直角三角形では <InlineMath math="\cosh c = \cosh a\cosh b" />（Corollary 6.5-1）。</li>
                    <li>小さな三角形ではユークリッド幾何の余弦定理に近づく（Example 6.5-2）。</li>
                    <li><InlineMath math="\dfrac{\sin\alpha}{\sinh a} = \dfrac{\sin\beta}{\sinh b} = \dfrac{\sin\gamma}{\sinh c}" />（Theorem 6.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
