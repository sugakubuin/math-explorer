import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH71 } from '../figures/Figures';

export default function StrichartzEstimates() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 7 章では、ここまでに作った調和解析の道具が、偏微分方程式や数論で、どのように使われるかを見ます。この節では、シュレーディンガー方程式の解の、時間と空間の両方についての積分可能性を調べます。解の <InlineMath math="L^2" /> ノルムは、時間によらず一定です。しかし、時間が経つと、解は空間に広がって、振幅が小さくなります。この分散の効果を、定量的に表すのが、ストリッカーツ評価です。</p>

            <p className="leading-relaxed">証明の鍵は、フーリエ変換の道具です。<InlineMath math="L^2 \to L^2" /> のユニタリ性と、<InlineMath math="L^1 \to L^\infty" /> の分散評価を、リース・ソーリンの補間定理（Theorem 1.2-1）でつなぎ、<InlineMath math="TT^*" /> 論法とハーディ・リトルウッド・ソボレフの不等式で、時間についての可積分性を導きます。最後に、非線形シュレーディンガー方程式の、局所適切性に応用します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シュレーディンガー群と分散評価</h2>

            <ContentBox type="definition" title="Definition 7.1-1 (シュレーディンガー群)">
                <p><InlineMath math="f \in L^2(\mathbb{R}^n)" /> に対し、<b>シュレーディンガー群</b> <InlineMath math="e^{it\Delta}" />（<InlineMath math="t \in \mathbb{R}" />）を、次で定める。</p>
                <BlockMath math="\widehat{e^{it\Delta}f}(\xi) = e^{-it|\xi|^2}\hat{f}(\xi)" />
                <p><InlineMath math="u(t) = e^{it\Delta}f" /> は、シュレーディンガー方程式 <InlineMath math="i\partial_tu + \Delta u = 0" />、<InlineMath math="u(0) = f" /> の解である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (ガウス関数の時間発展)">
                <p><InlineMath math="f(x) = e^{-|x|^2/2}" /> とすると、<InlineMath math="\hat{f}(\xi) = (2\pi)^{n/2}e^{-|\xi|^2/2}" /> なので、<InlineMath math="\widehat{e^{it\Delta}f} = (2\pi)^{n/2}e^{-(1 + 2it)|\xi|^2/2}" /> である。逆変換すると、次を得る。</p>
                <BlockMath math="e^{it\Delta}f(x) = (1 + 2it)^{-n/2}\exp\!\left(-\frac{|x|^2}{2(1 + 2it)}\right)" />
                <p><InlineMath math="\mathrm{Re}\,\dfrac{1}{1 + 2it} = \dfrac{1}{1 + 4t^2}" /> なので、<InlineMath math="\|e^{it\Delta}f\|_\infty = (1 + 4t^2)^{-n/4}" /> で、<InlineMath math="t \to \infty" /> で <InlineMath math="|t|^{-n/2}" /> のように減衰する。<InlineMath math="n = 1" />、<InlineMath math="t = 1" /> では <InlineMath math="5^{-1/4} \approx 0.669" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">シュレーディンガー方程式の解は、<InlineMath math="L^2" /> ノルムを保ち、同時に、時間とともに広がって、最大値が小さくなります。これを定量的に述べたのが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (ユニタリ性と分散評価)">
                <p><InlineMath math="f \in L^2 \cap L^1(\mathbb{R}^n)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|e^{it\Delta}f\|_2 = \|f\|_2, \qquad \|e^{it\Delta}f\|_\infty \le (4\pi|t|)^{-n/2}\|f\|_1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 1 式は、プランシュレルの等式と、<InlineMath math="|e^{-it|\xi|^2}| = 1" /> から従う。第 2 式のために、<InlineMath math="\varepsilon > 0" /> に対し、ガウス関数のフーリエ変換 <InlineMath math="\mathcal{F}^{-1}[e^{-(\varepsilon + it)|\xi|^2}](x) = (4\pi(\varepsilon + it))^{-n/2}\exp\!\left(-\dfrac{|x|^2}{4(\varepsilon + it)}\right)" /> を使う。<InlineMath math="f \in \mathcal{S}" /> に対して、<InlineMath math="\varepsilon \to 0" /> とすると、<InlineMath math="e^{it\Delta}f = K_t * f" />、<InlineMath math="K_t(x) = (4\pi it)^{-n/2}e^{i|x|^2/(4t)}" /> を得る。<InlineMath math="|K_t| = (4\pi|t|)^{-n/2}" /> なので、<InlineMath math="\|K_t * f\|_\infty \le (4\pi|t|)^{-n/2}\|f\|_1" /> である。一般の <InlineMath math="f" /> には、稠密性で拡張する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.1-1 の分散評価を、指示関数 <InlineMath math="\mathbf{1}_{[0, 1]}" /> で確かめます。</p>

            <ContentBox type="example" title="Example 7.1-2 (分散評価の確認)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f = \mathbf{1}_{[0, 1]}" /> に対し、<InlineMath math="\|f\|_1 = 1" /> なので、<InlineMath math="\|e^{it\Delta}f\|_\infty \le (4\pi|t|)^{-1/2}" /> である。<InlineMath math="t = 1" /> では、右辺は <InlineMath math="(4\pi)^{-1/2} \approx 0.282" /> で、<InlineMath math="t" /> が大きいほど、解の最大値は小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">分散評価と <InlineMath math="L^2" /> でのユニタリ性を補間すると、中間の指数での評価が得られます。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 7.1-1 (補間された分散評価)">
                <p><InlineMath math="2 \le r \le \infty" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|e^{it\Delta}f\|_r \le (4\pi|t|)^{-n(1/2 - 1/r)}\|f\|_{r'}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.1-1 の 2 つの評価、<InlineMath math="L^2 \to L^2" />（定数 1）と <InlineMath math="L^1 \to L^\infty" />（定数 <InlineMath math="(4\pi|t|)^{-n/2}" />）に、リース・ソーリンの補間定理（Theorem 1.2-1）を、<InlineMath math="\dfrac{1}{r} = \dfrac{1 - \theta}{2}" />、すなわち <InlineMath math="\theta = 1 - \dfrac{2}{r}" /> で適用する。定数は <InlineMath math="(4\pi|t|)^{-n\theta/2} = (4\pi|t|)^{-n(1/2 - 1/r)}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ストリッカーツ評価</h2>

            <ContentBox type="definition" title="Definition 7.1-2 (許容対)">
                <p><InlineMath math="(q, r)" /> が <b><InlineMath math="L^2" /> 許容対</b>（admissible pair）であるとは、次が成り立つことをいう。</p>
                <BlockMath math="2 \le q, r \le \infty, \qquad \frac{2}{q} + \frac{n}{r} = \frac{n}{2}, \qquad (q, r, n) \neq (2, \infty, 2)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (許容対の例)">
                <p><InlineMath math="n = 1" /> では、<InlineMath math="\dfrac{2}{q} + \dfrac{1}{r} = \dfrac{1}{2}" /> で、<InlineMath math="(q, r) = (\infty, 2)" />、<InlineMath math="(8, 4)" />、<InlineMath math="(6, 6)" />、<InlineMath math="(4, \infty)" /> が許容対である（たとえば <InlineMath math="(8, 4)" /> では <InlineMath math="\dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}" />）。<InlineMath math="n = 2" /> では、<InlineMath math="(4, 4)" />（<InlineMath math="\dfrac{1}{2} + \dfrac{1}{2} = 1" />）、<InlineMath math="n = 3" /> では、<InlineMath math="(4, 3)" />（<InlineMath math="\dfrac{1}{2} + 1 = \dfrac{3}{2}" />）や、端点の <InlineMath math="(2, 6)" /> が許容対である。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="n = 1" /> の許容対。<InlineMath math="(1/q, 1/r)" /> 平面で、<InlineMath math="2/q + 1/r = 1/2" /> は線分になる。<InlineMath math="(\infty, 2)" />、<InlineMath math="(8, 4)" />、<InlineMath math="(6, 6)" />、<InlineMath math="(4, \infty)" /> は、それぞれ <InlineMath math="(0, 1/2)" />、<InlineMath math="(1/8, 1/4)" />、<InlineMath math="(1/6, 1/6)" />、<InlineMath math="(1/4, 0)" /> に対応する（Example 7.1-3）。</>}>
                <FigH71 />
            </Figure>

            <p className="leading-relaxed">次の定理は、<InlineMath math="q > 2" /> の許容対に対する評価です。端点 <InlineMath math="q = 2" />（<InlineMath math="n \ge 3" />）は、キール・タオの定理で扱われ、本書では証明しません。</p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (ストリッカーツ評価)">
                <p><InlineMath math="(q, r)" /> を <InlineMath math="q > 2" /> の許容対とする。このとき、<InlineMath math="f \in L^2(\mathbb{R}^n)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|e^{it\Delta}f\|_{L^q_tL^r_x(\mathbb{R} \times \mathbb{R}^n)} \le C\|f\|_{L^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q = \infty" />（<InlineMath math="r = 2" />）はユニタリ性なので、<InlineMath math="2 < q < \infty" /> とする。<InlineMath math="T f(t) = e^{it\Delta}f" /> とおくと、その共役は <InlineMath math="T^*F = \displaystyle \int e^{-is\Delta}F(s)\, ds" /> で、<InlineMath math="TT^*F(t) = \displaystyle \int e^{i(t - s)\Delta}F(s)\, ds" /> である。Corollary 7.1-1 により、次を得る。</p>
                <BlockMath math="\|TT^*F(t)\|_r \le C\int|t - s|^{-n(1/2 - 1/r)}\|F(s)\|_{r'}\, ds" />
                <p>許容条件から、<InlineMath math="n(1/2 - 1/r) = 2/q =: \gamma" /> で、<InlineMath math="0 < \gamma < 1" />（<InlineMath math="q > 2" />）である。1 次元のハーディ・リトルウッド・ソボレフの不等式（Theorem 4.3-2 の <InlineMath math="n = 1" />）は、<InlineMath math="\|\,|t|^{-\gamma} * g\|_{L^q} \le C\|g\|_{L^{q'}}" />（<InlineMath math="1/q = 1/q' - (1 - \gamma)" />、すなわち <InlineMath math="\gamma = 2/q" />）を与えるので、<InlineMath math="\|TT^*F\|_{L^q_tL^r_x} \le C\|F\|_{L^{q'}_tL^{r'}_x}" /> を得る。</p>
                <p>したがって、<InlineMath math="\|T^*F\|_2^2 = \langle TT^*F, F\rangle \le \|TT^*F\|_{L^qL^r}\|F\|_{L^{q'}L^{r'}} \le C\|F\|_{L^{q'}L^{r'}}^2" /> で、<InlineMath math="T^*" /> は有界である。双対により、<InlineMath math="T" /> も有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">斉次な方程式の評価から、外力のある非斉次な方程式の解についても、同様の評価が得られます。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 7.1-2 (非斉次評価)">
                <p><InlineMath math="(q, r)" />、<InlineMath math="(\tilde{q}, \tilde{r})" /> を、<InlineMath math="q, \tilde{q} > 2" /> の許容対とする。このとき、<InlineMath math="I \subset \mathbb{R}" /> の区間に対し、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}&\left\|\int_0^te^{i(t - s)\Delta}F(s)\, ds\right\|_{L^q_tL^r_x(I)} \\ &\le C\|F\|_{L^{\tilde{q}'}_tL^{\tilde{r}'}_x(I)}\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) 積分範囲を <InlineMath math="(-\infty, \infty)" /> にとれば、Theorem 7.1-2 の <InlineMath math="T" /> と <InlineMath math="\tilde{T}^*" /> の合成として、<InlineMath math="\|T\tilde{T}^*F\|_{L^qL^r} \le C\|\tilde{T}^*F\|_2 \le C\|F\|_{L^{\tilde{q}'}L^{\tilde{r}'}}" /> である。積分範囲 <InlineMath math="s < t" /> への制限（逐次的な積分）は、<InlineMath math="\tilde{q}' < 2 < q" /> のとき、クリスト・キセリョフの補題により、同じ評価が成り立つ。この補題の証明は省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">許容対の選び方によって、同じ解に対して、異なる時空のノルムの評価が得られることを、<InlineMath math="n = 1" /> で見ます。</p>

            <ContentBox type="example" title="Example 7.1-4 (許容対の使い分け)">
                <p><InlineMath math="n = 1" /> で、<InlineMath math="(q, r) = (8, 4)" /> を使うと、<InlineMath math="\|e^{it\Delta}f\|_{L^8_tL^4_x} \le C\|f\|_2" /> である。これは、<InlineMath math="L^2" /> の関数の解が、ほとんどすべての時間で <InlineMath math="L^4" /> に入り、時間についても <InlineMath math="8" /> 乗可積分であることを意味する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非線形シュレーディンガー方程式への応用</h2>

            <p className="leading-relaxed">ストリッカーツ評価は、非線形方程式の解の存在を、縮小写像の原理で示すために使われます。</p>

            <ContentBox type="theorem" title="Theorem 7.1-3 (非線形シュレーディンガー方程式の局所適切性)">
                <p><InlineMath math="1 < p < 1 + \dfrac{4}{n}" /> とし、方程式 <InlineMath math="i\partial_tu + \Delta u = |u|^{p - 1}u" />、<InlineMath math="u(0) = u_0 \in L^2(\mathbb{R}^n)" /> を考える。<InlineMath math="q = \dfrac{4(p + 1)}{n(p - 1)}" /> とおく。このとき、<InlineMath math="T = T(\|u_0\|_2) > 0" /> と、次の空間で一意な解が存在する。</p>
                <BlockMath math="u \in C([0, T]; L^2) \cap L^q([0, T]; L^{p + 1})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(q, p + 1)" /> は許容対である。実際、<InlineMath math="\dfrac{2}{q} + \dfrac{n}{p + 1} = \dfrac{n(p - 1)}{2(p + 1)} + \dfrac{n}{p + 1} = \dfrac{n}{2}" /> で、<InlineMath math="p < 1 + 4/n" /> から <InlineMath math="q > p + 1 > 2" /> である。<InlineMath math="X_T = L^\infty([0, T]; L^2) \cap L^q([0, T]; L^{p + 1})" /> とおき、次の写像を考える。</p>
                <BlockMath math="\Phi(u)(t) = e^{it\Delta}u_0 - i\int_0^te^{i(t - s)\Delta}|u|^{p - 1}u(s)\, ds" />
                <p>Theorem 7.1-2 と Corollary 7.1-2 を、許容対 <InlineMath math="(q, p + 1)" /> に適用し、<InlineMath math="|u|^{p - 1}u" /> の <InlineMath math="L^{(p + 1)'}" /> ノルムが <InlineMath math="\|u\|_{p + 1}^p" /> であることを使うと、次を得る。</p>
                <BlockMath math="\|\Phi(u)\|_{X_T} \le C\|u_0\|_2 + C\,\bigl\|\,\|u\|_{L^{p + 1}_x}^p\bigr\|_{L^{q'}_t}" />
                <p>時間についてヘルダーの不等式を使う。<InlineMath math="q \ge p + 1" /> により、<InlineMath math="\|u\|_{L^{pq'}_t(0, T)} \le T^{1/(pq') - 1/q}\|u\|_{L^q_t}" /> で、<InlineMath math="\bigl\|\,\|u\|_{p + 1}^p\bigr\|_{L^{q'}_t} \le T^{\theta}\|u\|_{L^q_tL^{p + 1}_x}^p" /> を得る。ここで、<InlineMath math="\theta = 1 - \dfrac{p + 1}{q} = 1 - \dfrac{n(p - 1)}{4} > 0" /> である。同様に、<InlineMath math="\bigl||u|^{p - 1}u - |v|^{p - 1}v\bigr| \le C(|u|^{p - 1} + |v|^{p - 1})|u - v|" /> から、次を得る。</p>
                <BlockMath math="\begin{aligned}\|\Phi(u) - \Phi(v)\|_{X_T} &\le CT^\theta\bigl(\|u\|_{X_T}^{p - 1} + \|v\|_{X_T}^{p - 1}\bigr) \\ &\quad\times\|u - v\|_{X_T}\end{aligned}" />
                <p><InlineMath math="R = 2C\|u_0\|_2" /> とし、<InlineMath math="T" /> を、<InlineMath math="CT^\theta(2R)^{p - 1} \le 1/4" /> となるように選ぶと、<InlineMath math="\Phi" /> は、<InlineMath math="X_T" /> の半径 <InlineMath math="R" /> の閉球を、自分自身に写し、縮小写像になる。バナッハの不動点定理で、一意な不動点を得る。<InlineMath math="C([0, T]; L^2)" /> への属性は、Duhamel の式の各項が連続であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.1-3 の仮定が成り立つ具体的な場合として、<InlineMath math="n = 1" /> の 3 次の非線形項を調べます。</p>

            <ContentBox type="example" title="Example 7.1-5 (1 次元の 3 次の場合)">
                <p><InlineMath math="n = 1" />、<InlineMath math="p = 3" />（3 次の非線形項 <InlineMath math="|u|^2u" />）では、<InlineMath math="1 + 4/n = 5 > 3" /> で、仮定を満たす。<InlineMath math="q = \dfrac{4 \cdot 4}{1 \cdot 2} = 8" />、<InlineMath math="p + 1 = 4" /> なので、解は <InlineMath math="L^8([0, T]; L^4)" /> に入る（Example 7.1-3 の許容対 <InlineMath math="(8, 4)" />）。<InlineMath math="\theta = 1 - \dfrac{1 \cdot 2}{4} = \dfrac{1}{2}" /> で、存在時間は <InlineMath math="T^{1/2} \sim 1/\|u_0\|_2^2" />、すなわち <InlineMath math="T \sim \|u_0\|_2^{-4}" /> の程度である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ストリッカーツ評価の歴史的な背景を述べます。</p>

            <ContentBox type="remark" title="ストリッカーツ評価の背景">
                <p>ストリッカーツ評価は、1977 年にストリッカーツが、波動方程式と関連して見いだしました。シュレーディンガー方程式への拡張は、ギニブルとヴェロの 1985 年の仕事で、局所適切性に使われました。端点 <InlineMath math="(q, r) = (2, 2n/(n - 2))" />（<InlineMath math="n \ge 3" />）は、キールとタオが 1998 年に証明しました。<InlineMath math="L^2" /> 劣臨界の場合は、存在時間が <InlineMath math="\|u_0\|_2" /> だけで決まり、<InlineMath math="L^2" /> ノルム（質量）が保存されるので、解は大域的に延長できます。<InlineMath math="p = 1 + 4/n" />（臨界）では、存在時間がデータの形にも依存し、問題はずっと難しくなります。</p>
                <p>次の節では、フーリエ変換を、曲面に制限する問題を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、ストリッカーツ評価を導き、非線形方程式に応用しました。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シュレーディンガー群は <InlineMath math="L^2" /> で等長で、<InlineMath math="L^1 \to L^\infty" /> の分散評価をもち、補間で <InlineMath math="L^{r'} \to L^r" /> の評価が従う（Theorem 7.1-1、Corollary 7.1-1）。</li>
                    <li><InlineMath math="\dfrac{2}{q} + \dfrac{n}{r} = \dfrac{n}{2}" /> をみたす許容対に対し、<InlineMath math="\|e^{it\Delta}f\|_{L^q_tL^r_x} \le C\|f\|_2" /> が成り立つ（Theorem 7.1-2、<InlineMath math="TT^*" /> 論法とハーディ・リトルウッド・ソボレフの不等式）。</li>
                    <li><InlineMath math="L^2" /> 劣臨界の非線形シュレーディンガー方程式は、縮小写像の原理で局所適切である（Theorem 7.1-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
