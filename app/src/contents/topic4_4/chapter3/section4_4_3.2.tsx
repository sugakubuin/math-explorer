import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EulerIntegralAndGaussSum() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">べき級数の形では、超幾何関数は <InlineMath math="|z| < 1" /> でしか定義されません。オイラーの積分表示は、より広い領域への延長を与え、さらに <InlineMath math="z = 1" /> での値をガンマ関数で表すガウスの和公式を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">級数は係数の性質を調べるのに向いていますが、大きな変数での様子を知るのには向きません。積分表示は、変数が積分の中に閉じた形で現れるので、解析接続や極限の計算に適しています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラーの積分表示</h2>
            <p className="leading-relaxed">ベータ関数の積分に、べき関数を1つ掛けた形を考えます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (オイラーの積分表示)">
                <p><InlineMath math="\mathrm{Re}\,c > \mathrm{Re}\,b > 0" />、<InlineMath math="|z| < 1" /> のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} F(a,b;c;z) &= \frac{\Gamma(c)}{\Gamma(b)\Gamma(c-b)} \int_0^1 t^{b-1} \\ &\quad\times(1-t)^{c-b-1}(1-zt)^{-a}\,dt \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle (1-zt)^{-a} = \sum(a)_n(zt)^n/n!" /> は <InlineMath math="t \in [0,1]" /> について一様収束するので、項別に積分できる。各項の積分はベータ関数で、次のようになる（Theorem 1.3-1）。</p>
                <BlockMath math="\begin{aligned} &\int_0^1t^{b+n-1}(1-t)^{c-b-1}dt \\ &= \frac{\Gamma(b)\Gamma(c-b)}{\Gamma(c)}\cdot\frac{(b)_n}{(c)_n} \end{aligned}" />
                <p>これを代入すれば超幾何級数を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺の積分は、<InlineMath math="1 - zt" /> が <InlineMath math="0" /> 以下にならない限り意味をもちます。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (解析接続)">
                <p><InlineMath math="\mathrm{Re}\,c > \mathrm{Re}\,b > 0" /> のとき、<InlineMath math="F(a,b;c;z)" /> は領域 <InlineMath math="\mathbb{C} \setminus [1, \infty)" /> へ解析接続される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z" /> がこの領域にあれば、<InlineMath math="1 - zt" />（<InlineMath math="0 \le t \le 1" />）は負の実軸と原点を通らないので、<InlineMath math="(1-zt)^{-a}" /> を主値で定められる。積分は <InlineMath math="z" /> のコンパクト集合上で一様収束し、<InlineMath math="z" /> の正則関数になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積分表示を使って、具体的な関数を同定してみます。</p>

            <ContentBox type="example" title="Example 3.2-1 (逆正接関数)">
                <p><InlineMath math="a = 1" />、<InlineMath math="b = 1/2" />、<InlineMath math="c = 3/2" /> のとき、<InlineMath math="t = s^2" /> と置換すると、積分表示の右辺は <InlineMath math="\displaystyle\int_0^1\frac{ds}{1+x^2s^2}" /> になる（<InlineMath math="z = -x^2" />）。したがって次を得る。</p>
                <BlockMath math="F\left(1,\tfrac12;\tfrac32;-x^2\right) = \frac{\arctan x}{x}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積分表示の形からは、パラメータの条件の意味も読み取れます。<InlineMath math="b" /> と <InlineMath math="c - b" /> の実部が正であることは、積分の両端が収束するための条件です。積分表示を使って示した公式の多くは、パラメータについての解析接続で、より広い範囲に延長できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの和公式</h2>
            <p className="leading-relaxed">積分表示で <InlineMath math="z \to 1" /> とすると、被積分関数は再びベータ関数の形になります。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (ガウスの和公式)">
                <p><InlineMath math="\mathrm{Re}(c-a-b) > 0" /> で、<InlineMath math="c" /> が非正整数でないとき、次が成り立つ。</p>
                <BlockMath math="F(a,b;c;1) = \frac{\Gamma(c)\,\Gamma(c-a-b)}{\Gamma(c-a)\,\Gamma(c-b)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\mathrm{Re}\,c > \mathrm{Re}\,b > 0" /> とする。級数は <InlineMath math="z = 1" /> で絶対収束するから、左辺は <InlineMath math="z \to 1-0" /> の極限である。積分表示の被積分関数の絶対値は、<InlineMath math="0 \le z < 1" /> について一様に次の可積分関数の定数倍で抑えられる。</p>
                <BlockMath math="t^{\mathrm{Re}\,b-1}(1-t)^{\mathrm{Re}(c-b)-1} \max\{1, (1-t)^{-\mathrm{Re}\,a}\}" />
                <p>優収束定理より、極限の積分は <InlineMath math="B(b, c-a-b)" /> である。Theorem 1.3-1 を使って整理すると、公式を得る。一般の場合は、両辺が各パラメータについて正則なので、一致の定理を1変数ずつ使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">和公式の値を、知っている関数で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (逆正弦の値)">
                <p><InlineMath math="a = b = 1/2" />、<InlineMath math="c = 3/2" /> とすると、右辺は <InlineMath math="\Gamma(3/2)\Gamma(1/2)/\Gamma(1)^2 = \pi/2" /> である。これは <InlineMath math="F(\tfrac12,\tfrac12;\tfrac32;x^2) = \arcsin x/x" /> の <InlineMath math="x = 1" /> での値と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="a" /> が負の整数のときは級数が有限和になり、公式は組合せ論の恒等式になります。</p>

            <ContentBox type="corollary" title="Corollary 3.2-2 (ヴァンデルモンドの恒等式)">
                <p>非負整数 <InlineMath math="n" /> に対し、次が成り立つ。この形は<b>チュー＝ヴァンデルモンドの公式</b>とも呼ばれる。</p>
                <BlockMath math="F(-n,b;c;1) = \frac{(c-b)_n}{(c)_n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Re}(c-b) > 0" /> のときは、Theorem 3.2-2 の右辺が <InlineMath math="\dfrac{\Gamma(c)\Gamma(c-b+n)}{\Gamma(c+n)\Gamma(c-b)}" /> となり、結論の式に等しい。両辺は <InlineMath math="b" />、<InlineMath math="c" /> の有理式なので、一般の場合にも成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この恒等式の特別な形を見ておきます。</p>

            <ContentBox type="example" title="Example 3.2-3 (二項係数の和)">
                <p><InlineMath math="r \le n" /> とする。Corollary 3.2-2 の <InlineMath math="n" /> を <InlineMath math="r" /> に、<InlineMath math="b" /> を <InlineMath math="-m" /> に、<InlineMath math="c" /> を <InlineMath math="n-r+1" /> にとり、両辺に <InlineMath math="\binom{n}{r}" /> を掛けると、次の二項係数の恒等式になる。左辺は <InlineMath math="m+n" /> 個から <InlineMath math="r" /> 個を選ぶ方法を、2つの組に分けて数えたものである。</p>
                <BlockMath math="\sum_{k=0}^r\binom{m}{k}\binom{n}{r-k} = \binom{m+n}{r}" />
            </ContentBox>
            <p className="leading-relaxed">和公式の値は、ガンマ関数の4つの値の比です。無限級数の和がこれほど簡単に書けるのは、特別なことです。二項係数を含む多くの恒等式が、この公式から統一的に導かれます。</p>
            <p className="leading-relaxed">たとえば <InlineMath math="b = c" /> で <InlineMath math="\mathrm{Re}\,a < 0" /> の場合には、超幾何関数は <InlineMath math="(1-z)^{-a}" /> になるので、左辺の <InlineMath math="z = 1" /> での値は <InlineMath math="0" /> です。右辺も、分母の <InlineMath math="\Gamma(c-b)" /> が発散するので <InlineMath math="0" /> になります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="超幾何恒等式の機械的な証明">
                <p>二項係数を含む多くの和は、超幾何級数の特別な値として書き直せます。この見方により、個別の工夫に見える恒等式が、少数の和公式の特殊化として整理されます。現在では、ザイルバーガーのアルゴリズムにより、こうした恒等式を計算機で証明できます。</p>
            </ContentBox>
            <p className="leading-relaxed">積分表示は解析接続を与え、端点の値は和公式を与えました。次節では、微分方程式の側から、超幾何関数の位置づけを調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>オイラーの積分表示は、<InlineMath math="F" /> を <InlineMath math="\mathbb{C}\setminus[1,\infty)" /> へ延長する（Theorem 3.2-1、Corollary 3.2-1）。</li>
                    <li><InlineMath math="z = 1" /> での値は、ガンマ関数で表せる（Theorem 3.2-2）。</li>
                    <li>有限和の場合は、ヴァンデルモンドの恒等式になる（Corollary 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
