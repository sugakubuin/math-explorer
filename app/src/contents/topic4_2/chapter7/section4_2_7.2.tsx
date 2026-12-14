import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeierstrassFactorization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">好きな点を零点にもつ整関数を作ることはできるでしょうか。素朴な積 <InlineMath math="\displaystyle \prod(1 - z/a_n)" /> は収束しないことがあります。ワイエルシュトラスは、零点を増やさない指数因子を掛けて収束させる方法を考えました。</p>

            <p className="leading-relaxed">収束を助ける因子の性質を調べ、それを使って整関数を構成し、最後に一般の整関数を分解します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">零点を <InlineMath math="a_n" /> とする因子をそのまま掛け合わせると、零点の増え方がゆっくりな場合には積が発散してしまいます。指数関数は零点をもたないので、零点の情報を変えずに収束を助けることができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本因子</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (ワイエルシュトラスの基本因子)">
                <p><InlineMath math="E_0(z) = 1 - z" /> とし、<InlineMath math="p \ge 1" /> に対し</p>
                <BlockMath math="E_p(z) = (1-z)\exp\left(z + \frac{z^2}{2} + \cdots + \frac{z^p}{p}\right)" />
                <p>と定める。これらを<b>基本因子（elementary factor）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (低次の基本因子)">
                <p><InlineMath math="E_1(z) = (1-z)e^z = 1 - z^2/2 - z^3/3 - \cdots" /> である。<InlineMath math="1" /> との差が2次から始まる。一般に <InlineMath math="E_p" /> の零点は <InlineMath math="1" /> だけである。</p>
            </ContentBox>
            <p className="leading-relaxed">指数部は <InlineMath math="-\mathrm{Log}(1-z)" /> の展開の途中までなので、<InlineMath math="E_p" /> は原点の近くで <InlineMath math="1" /> に非常に近くなります。</p>

            <ContentBox type="lemma" title="Lemma 7.2-1 (基本因子の評価)">
                <p><InlineMath math="|z| \le 1" /> ならば次が成り立つ。</p>
                <BlockMath math="|1 - E_p(z)| \le |z|^{p+1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = 0" /> は明らかである。<InlineMath math="p \ge 1" /> では、直接計算より</p>
                <BlockMath math="E_p'(z) = -z^p\exp\left(z + \cdots + \frac{z^p}{p}\right)" />
                <p>である。指数関数の展開係数は非負だから、<InlineMath math="\displaystyle 1 - E_p(z) = \sum_{k \ge p+1} c_k z^k" /> と書くと <InlineMath math="c_k \ge 0" /> である。<InlineMath math="E_p(1) = 0" /> より <InlineMath math="\displaystyle \sum c_k = 1" /> となる。よって</p>
                <BlockMath math="|1 - E_p(z)| \le \sum_{k \ge p+1} c_k |z|^k \le |z|^{p+1}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">基本因子は、原点の近くで <InlineMath math="1" /> に非常に近いことがわかりました。次数を上げるほど近さが増すので、零点の分布がどれほど密でも、積を収束させられます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">整関数の構成と分解</h2>
            <p className="leading-relaxed">これで、任意の零点列をもつ整関数が作れます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ワイエルシュトラスの構成定理)">
                <p><InlineMath math="0" /> でない複素数列 <InlineMath math="a_n" /> が <InlineMath math="|a_n| \to \infty" /> を満たすとする。整数列 <InlineMath math="p_n \ge 0" /> が、すべての <InlineMath math="r > 0" /> で</p>
                <BlockMath math="\sum_{n=1}^\infty \left(\frac{r}{|a_n|}\right)^{p_n+1} < \infty" />
                <p>を満たせば、<InlineMath math="\displaystyle \prod E_{p_n}(z/a_n)" /> は整関数で、零点はちょうど <InlineMath math="a_n" />（重複を込める）である。<InlineMath math="p_n = n - 1" /> はこの条件を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|z| \le r" /> とする。大きな <InlineMath math="n" /> では <InlineMath math="|a_n| \ge r" /> なので、Lemma 7.2-1 より <InlineMath math="|E_{p_n}(z/a_n) - 1| \le (r/|a_n|)^{p_n+1}" /> である。右辺の和は収束するので、Theorem 7.1-3 より積は整関数で、零点は各因子の零点である。<InlineMath math="p_n = n-1" /> のときは、<InlineMath math="|a_n| \ge 2r" /> となる <InlineMath math="n" /> で項は <InlineMath math="2^{-n}" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">原点にも零点が欲しければ <InlineMath math="z^m" /> を掛けます。構成定理から、すべての整関数の分解が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (ワイエルシュトラスの分解定理)">
                <p><InlineMath math="f \ne 0" /> を整関数とし、原点での零点の位数を <InlineMath math="m" />、他の零点を重複を込めて <InlineMath math="a_n" /> とする。整関数 <InlineMath math="g" /> と整数 <InlineMath math="p_n" /> があって次が成り立つ。</p>
                <BlockMath math="f(z) = z^m e^{g(z)}\prod_{n} E_{p_n}\left(\frac{z}{a_n}\right)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の積を Theorem 7.2-1 により作り、<InlineMath math="\displaystyle P(z) = z^m\prod E_{p_n}(z/a_n)" /> とする（零点が有限個なら <InlineMath math="p_n = 0" /> でよい）。<InlineMath math="f/P" /> は零点も極もない整関数に延びる。<InlineMath math="\mathbb{C}" /> は単連結だから、Corollary 2.1-2 より <InlineMath math="f/P = e^g" /> と書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">分解は一意ではありません。<InlineMath math="p_n" /> を変えると、<InlineMath math="g" /> もそれに応じて変わります。</p>

            <ContentBox type="example" title="Example 7.2-2 (整数を零点にもつ関数)">
                <p>零点を整数全体とする。<InlineMath math="\displaystyle \sum (r/|n|)^2 < \infty" /> なので <InlineMath math="p_n = 1" /> でよい。<InlineMath math="n" /> と <InlineMath math="-n" /> の因子をまとめると指数部が打ち消し合い</p>
                <BlockMath math="z\prod_{n=1}^\infty\left(1 - \frac{z^2}{n^2}\right)" />
                <p>を得る。§7.4 で、これが <InlineMath math="\sin(\pi z)/\pi" /> に等しいことを示す。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">整関数についての結果が得られると、有理型関数についても同じように構造がわかります。分母と分子に分けて考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有理型関数への帰結</h2>
            <p className="leading-relaxed">分解定理は、有理型関数の構造も明らかにします。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (整関数の商)">
                <p><InlineMath math="\mathbb{C}" /> 上の有理型関数は、共通零点をもたない2つの整関数の商で表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> の極を位数を込めて零点にもつ整関数 <InlineMath math="h" /> を Theorem 7.2-1 で作る。<InlineMath math="g = fh" /> の特異点は除去できるので <InlineMath math="g" /> は整関数で、<InlineMath math="f = g/h" /> である。<InlineMath math="h" /> の零点では <InlineMath math="g \ne 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、<InlineMath math="\mathbb{C}" /> 上の有理型関数の体は、整関数の環の商体です。</p>

            <ContentBox type="example" title="Example 7.2-3 (タンジェント)">
                <p><InlineMath math="\tan(\pi z) = \sin(\pi z)/\cos(\pi z)" /> は、共通零点のない整関数の商である。分母の零点は半整数で、<InlineMath math="\tan(\pi z)" /> の極に対応する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="一般の領域で">
                <p>同じ定理は任意の領域 <InlineMath math="D" /> でも成り立ちます。<InlineMath math="D" /> 内に集積点をもたない点列を指定すると、ちょうどそれを零点にもつ正則関数が存在します。このことから、どんな領域にも、境界を越えて接続できない正則関数があることがわかります。境界のすべての点に零点が集積するように選べばよいのです。</p>
            </ContentBox>
            <p className="leading-relaxed">零点を自由に指定できることと、整関数が零点と指数関数の因子に分解できることがわかりました。次節では、近似という別の問題を扱います。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基本因子は <InlineMath math="|1 - E_p(z)| \le |z|^{p+1}" /> を満たす（Lemma 7.2-1）。</li>
                    <li>任意の零点列をもつ整関数が構成できる（Theorem 7.2-1）。</li>
                    <li>整関数は <InlineMath math="z^m e^g" /> と基本因子の積に分解される（Theorem 7.2-2）。</li>
                    <li>有理型関数は整関数の商である（Corollary 7.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
