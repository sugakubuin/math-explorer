import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AKSPrimalityTest() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ミラー・ラビン判定法は実用的ですが、確率的な方法です。誤りがなく、しかも桁数の多項式の時間で素数を判定できるかという問題は、長い間の未解決問題でした。2002年、アグラワル、カヤル、サクセナの3人が、肯定的に解決しました。驚くべきことに、使われる道具は有限体と初等的な数え上げだけです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合同式による素数の特徴づけ</h2>

            <p className="leading-relaxed">フェルマーの小定理を、整数ではなく多項式について考えると、素数を完全に特徴づける式になります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (多項式版フェルマーの定理)">
                <p><InlineMath math="n \geq 2" />、<InlineMath math="\gcd(a, n) = 1" /> とする。<InlineMath math="n" /> が素数であるための必要十分条件は、整数係数の多項式として次が成り立つことである。</p>
                <BlockMath math="(x + a)^n \equiv x^n + a \pmod n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> が素数ならば、<InlineMath math="0 < k < n" /> の二項係数は <InlineMath math="n" /> で割り切れ、<InlineMath math="a^n \equiv a" /> だから合同式が成り立つ。</p>
                <p className="mt-2"><InlineMath math="n" /> が合成数とし、<InlineMath math="p" /> を素因数、<InlineMath math="p^e" /> が <InlineMath math="n" /> をちょうど割るとする。<InlineMath math="\displaystyle \binom{n}{p}" /> は <InlineMath math="p^e" /> で割り切れない。<InlineMath math="a^{n-p}" /> は法 <InlineMath math="n" /> で単元だから、<InlineMath math="x^p" /> の係数は <InlineMath math="0" /> でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、素数の性質を1本の多項式の等式で言い表したものです。合成数では、素因数に対応する二項係数がこの等式を壊します。2つの小さな数で、その違いを見ます。</p>

            <ContentBox type="example" title="Example 4.2-1 (4と5)">
                <p><InlineMath math="(x+1)^4 \equiv x^4 + 2 x^2 + 1 \pmod 4" /> で、余分な項が残る。<InlineMath math="(x+1)^5 \equiv x^5 + 1 \pmod 5" /> では中間の項がすべて消える。</p>
            </ContentBox>

            <p className="leading-relaxed">この合同式をそのまま調べると、項が <InlineMath math="n" /> 個あるので時間がかかりすぎます。そこで、多項式も <InlineMath math="x^r - 1" /> で割った余りで考えます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (AKSアルゴリズム)">
                <p>入力 <InlineMath math="n \geq 3" /> に対して、次の手順を行う。<InlineMath math="\log" /> は底を <InlineMath math="2" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="n = a^b" />（<InlineMath math="b \geq 2" />）なら合成数とする。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> の法 <InlineMath math="r" /> での位数が <InlineMath math="\log^2 n" /> より大きい最小の <InlineMath math="r" /> を求める。</p>
                <p className="mt-2">(3) <InlineMath math="r" /> 以下の <InlineMath math="a" /> で <InlineMath math="1 < \gcd(a, n) < n" /> となるものがあれば合成数とする。</p>
                <p className="mt-2">(4) <InlineMath math="n \leq r" /> なら素数とする。</p>
                <p className="mt-2">(5) <InlineMath math="1 \leq a \leq \lfloor \sqrt{\phi(r)} \log n \rfloor" /> のどれかで次の合同式が成り立たなければ合成数とする。</p>
                <BlockMath math="(x+a)^n \equiv x^n + a \pmod{x^r - 1, n}" />
                <p className="mt-2">(6) 素数とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (31の場合)">
                <p><InlineMath math="n = 31" /> では <InlineMath math="\log^2 31 \approx 24.5" /> で、条件を満たす最小の <InlineMath math="r" /> は <InlineMath math="29" /> である。<InlineMath math="31 > r" /> なので手順 (5) に進み、<InlineMath math="a \leq 26" /> の合同式を調べる。すべて成り立ち、素数と判定する。</p>
            </ContentBox>

            <p className="leading-relaxed">手順の中で現れる数が、どのくらいの大きさで済むのかが、次の問題です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">AKSアルゴリズムと正しさ</h2>

            <p className="leading-relaxed">計算量が小さいのは、<InlineMath math="r" /> が小さくとれるからです。それを保証する2つの補題を示します。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (最小公倍数の下界)">
                <p><InlineMath math="m \geq 7" /> ならば、<InlineMath math="1, 2, \ldots, m" /> の最小公倍数 <InlineMath math="L_m" /> は <InlineMath math="2^m" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1 \leq k \leq m" /> に対して</p>
                <BlockMath math="\int_0^1 x^{k-1} (1-x)^{m-k} dx = \frac{1}{k \binom{m}{k}}" />
                <p className="mt-2">である。左辺を展開すると分母は <InlineMath math="m" /> 以下の整数だから、<InlineMath math="\displaystyle k \binom{m}{k}" /> は <InlineMath math="L_m" /> を割る。</p>
                <p className="mt-2"><InlineMath math="m = 2n + 1" /> とする。<InlineMath math="\displaystyle n \binom{2n}{n}" /> と <InlineMath math="\displaystyle (2n+1) \binom{2n}{n}" /> はともに <InlineMath math="L_{2n+1}" /> を割り、<InlineMath math="\gcd(n, 2n+1) = 1" /> だから、<InlineMath math="\displaystyle n (2n+1) \binom{2n}{n}" /> が割る。<InlineMath math="\displaystyle \binom{2n}{n} \geq 4^n/(2n+1)" /> より <InlineMath math="L_{2n+1} \geq n 4^n" /> である。<InlineMath math="n \geq 4" /> でこれは <InlineMath math="2^{2n+2}" /> 以上だから、<InlineMath math="m \geq 9" /> で主張が成り立つ。<InlineMath math="m = 7, 8" /> は直接確かめられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1つ目の補題は、多くの整数を順に割り切る数は、非常に大きくなければならないことを述べています。定積分を使うと、最小公倍数の下からの評価が、二項係数の大きさに結びつきます。次の補題では、この下界を逆向きに使います。</p>

            <ContentBox type="lemma" title="Lemma 4.2-2 (適当な法の存在)">
                <p><InlineMath math="n \geq 3" /> とする。<InlineMath math="B = \lceil \log^5 n \rceil" /> 以下に、<InlineMath math="\gcd(r, n) = 1" /> かつ法 <InlineMath math="r" /> の <InlineMath math="n" /> の位数が <InlineMath math="\log^2 n" /> より大きい <InlineMath math="r" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L = \lfloor \log^2 n \rfloor" /> とし</p>
                <BlockMath math="Q = n^{\lfloor \log B \rfloor} \prod_{i=1}^{L} (n^i - 1)" />
                <p className="mt-2">とする。指数を数えると <InlineMath math="Q < n^{\log^4 n} \leq 2^B" /> である。Lemma 4.2-1 より <InlineMath math="1, \ldots, B" /> の最小公倍数は <InlineMath math="2^B" /> 以上だから、<InlineMath math="Q" /> を割らない <InlineMath math="r \leq B" /> があり、最小のものをとる。</p>
                <p className="mt-2"><InlineMath math="r" /> が素数冪でなければ、互いに素なより小さい2数の積で、両方が <InlineMath math="Q" /> を割るので矛盾する。よって <InlineMath math="r = p^k" /> で <InlineMath math="k \leq \log B" /> である。<InlineMath math="p \mid n" /> ならば <InlineMath math="r \mid n^{\lfloor \log B \rfloor}" /> となるので <InlineMath math="p \nmid n" /> である。<InlineMath math="r" /> はどの <InlineMath math="n^i - 1" />（<InlineMath math="i \leq L" />）も割らないので、位数は <InlineMath math="L" /> より大きい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ正しさを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (AKSアルゴリズムの正しさ)">
                <p>AKSアルゴリズムが素数と判定するための必要十分条件は、<InlineMath math="n" /> が素数であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> が素数なら、手順 (1)、(3)、(5) で合成数とはならない（Theorem 4.2-1）。逆に素数と判定されたとする。手順 (4) なら、<InlineMath math="n" /> は <InlineMath math="r" /> 以下の非自明な約数をもたないので素数である。</p>
                <p className="mt-2">手順 (6) で <InlineMath math="n" /> が合成数とする。<InlineMath math="n" /> の位数が <InlineMath math="1" /> より大きいので、位数が <InlineMath math="1" /> より大きい素因数 <InlineMath math="p" /> があり、<InlineMath math="p > r" /> である。<InlineMath math="\ell = \lfloor \sqrt{\phi(r)} \log n \rfloor" /> とする。<InlineMath math="\mathbb{F}_p[x]/(x^r-1)" /> で <InlineMath math="f(x)^m = f(x^m)" /> となるとき、<InlineMath math="m" /> は <InlineMath math="f" /> に適合するという。適合する <InlineMath math="m" /> の積も適合し、<InlineMath math="f" /> の積にも適合する。<InlineMath math="p" /> は <InlineMath math="x + a" /> に適合し、仮定から <InlineMath math="n" /> も適合する。</p>
                <p className="mt-2"><InlineMath math="p \nmid r" /> だからこの環は体の直積で、<InlineMath math="p" /> 乗は単射である。<InlineMath math="f(x^{n/p})^p = f(x^n) = (f(x)^{n/p})^p" /> より <InlineMath math="n/p" /> も適合する。よって <InlineMath math="m = (n/p)^i p^j" /> は、すべての <InlineMath math="x + a" />（<InlineMath math="0 \leq a \leq \ell" />）の積 <InlineMath math="f" /> に適合する。</p>
                <p className="mt-2">これらの <InlineMath math="m" /> の法 <InlineMath math="r" /> の像がなす群の位数を <InlineMath math="t" /> とする。<InlineMath math="t > \log^2 n" /> かつ <InlineMath math="t \leq \phi(r)" /> である。<InlineMath math="r" /> 次の円分多項式の既約因子で体 <InlineMath math="F = \mathbb{F}_p[x]/(h)" /> を作ると、<InlineMath math="x" /> の像 <InlineMath math="\zeta" /> は位数 <InlineMath math="r" /> で、<InlineMath math="\mathbb{F}_p" /> に属さない。<InlineMath math="x + a" /> の積の <InlineMath math="\zeta" /> での値がなす群を <InlineMath math="\mathcal{G}" /> とする。</p>
                <p className="mt-2">下から。次数が <InlineMath math="t" /> 未満の相異なる積 <InlineMath math="f, g" /> が <InlineMath math="f(\zeta) = g(\zeta)" /> なら、<InlineMath math="f(\zeta^m) = g(\zeta^m)" /> となり、<InlineMath math="f - g" /> は <InlineMath math="t" /> 個の根をもつので矛盾する。<InlineMath math="\ell < p" /> より一次式は <InlineMath math="\ell + 1" /> 個あるので</p>
                <BlockMath math="|\mathcal{G}| \geq \binom{t + \ell}{t - 1}" />
                <p className="mt-2">である。<InlineMath math="u = \lfloor \sqrt{t} \log n \rfloor" /> とすると <InlineMath math="u \leq t - 1" />、<InlineMath math="u \leq \ell" /> だから、右辺は <InlineMath math="\displaystyle \binom{2u+1}{u} > 2^{u+1} > n^{\sqrt{t}}" /> となる。</p>
                <p className="mt-2">上から。<InlineMath math="n" /> は <InlineMath math="p" /> の冪でないので、<InlineMath math="0 \leq i, j \leq \lfloor \sqrt{t} \rfloor" /> の <InlineMath math="(n/p)^i p^j" /> は相異なり、個数は <InlineMath math="t" /> を超える。よって法 <InlineMath math="r" /> で合同な <InlineMath math="m_1 > m_2" /> がある。<InlineMath math="\mathcal{G}" /> の元はすべて <InlineMath math="y^{m_1} - y^{m_2}" /> の根だから</p>
                <BlockMath math="|\mathcal{G}| \leq m_1 \leq n^{\sqrt{t}}" />
                <p className="mt-2">である。これは矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の筋は、合成数が合同式をすべて通過すると、ある有限体の中の群が、大きすぎると同時に小さすぎることになる、というものです。下からの評価には一次式の積の多さ、上からの評価には方程式の根の個数の制限を使いました。最後の不等式を確かめておきます。</p>

            <ContentBox type="example" title="Example 4.2-3 (不等式の確認)">
                <p>証明の最後で使う不等式は、<InlineMath math="u = 2" /> で <InlineMath math="\displaystyle \binom{5}{2} = 10 > 8" />、<InlineMath math="u = 3" /> で <InlineMath math="\displaystyle \binom{7}{3} = 35 > 16" /> のように確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">各手順は <InlineMath math="\log n" /> の多項式の回数の演算で済みます。これで、素数判定が多項式時間の問題であることが分かりました。</p>

            <ContentBox type="remark" title="理論と実用">
                <p>AKSアルゴリズムは理論上の画期的な成果ですが、多項式の次数が高く、実用では遅い方法です。実際の暗号では、今もミラー・ラビン判定法が使われています。素数であることの証明が必要な場合は、楕円曲線を使う方法などが用いられます。</p>
            </ContentBox>

            <p className="leading-relaxed">この結果は、判定と分解が別の難しさをもつことを、改めて示しています。判定は多項式時間でできても、合成数と分かった数の因数は得られません。次の節では、因数を実際に求める方法を考えます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> が素数であることは <InlineMath math="(x+a)^n \equiv x^n + a \pmod n" /> と同値である（Theorem 4.2-1）。</li>
                    <li>AKSアルゴリズムは、この合同式を <InlineMath math="x^r - 1" /> を法として調べる。</li>
                    <li><InlineMath math="r" /> は <InlineMath math="\log^5 n" /> 以下にとれ、判定は決定的な多項式時間である（Theorem 4.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
