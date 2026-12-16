import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeierstrassApproximationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節までで、<strong>べき級数（無限に続く多項式）</strong>で表される関数は、無限回微分可能で極めて行儀の良い「解析的」な性質を持つことを見ました。
                しかし、世の中の連続関数がすべてべき級数で表せる（テイラー展開できる）わけではありません。至る所尖っているような病的でガタガタな連続関数もあります。（Chapter 6 参照: ワイエルシュトラス関数）。
            </p>
            <p>
                では、そのような「行儀の悪い」連続関数は、多項式（べき級数）という強力なツールから永遠に切り離されてしまうのでしょうか？
                この問いに、ワイエルシュトラス自身が与えた希望にあふれる驚くべき回答が「近似定理」です。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">ベルンシュタイン多項式</h2>

            <p>
                ワイエルシュトラスの原証明は熱伝導の積分方程式を用いた技巧的なものでしたが、後年ベルンシュタインが、二項分布に基づく明示的な多項式による簡明な証明を与えました。まず、この多項式を定義します。
            </p>

            <ContentBox type="definition" title="Definition 8.4-1 (ベルンシュタイン多項式（Bernstein polynomial）)">
                <p><InlineMath math="[0, 1]" /> 上の関数 <InlineMath math="f" /> に対して、</p>
                <BlockMath math="B_n(f; x) = \sum_{k=0}^{n}f\left(\frac{k}{n}\right)\binom{n}{k}x^k(1 - x)^{n-k}" />
                <p className="mt-2">を <InlineMath math="f" /> の <InlineMath math="n" /> 次の<b>ベルンシュタイン多項式</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (ベルンシュタイン多項式の計算)">
                <p><InlineMath math="f(x) = |x - 1/2|" /> の <InlineMath math="B_2" /> は、<InlineMath math="f(0) = f(1) = 1/2" />、<InlineMath math="f(1/2) = 0" /> より</p>
                <BlockMath math="B_2(f; x) = \dfrac{1}{2}(1 - x)^2 + \dfrac{1}{2}x^2 = x^2 - x + \dfrac{1}{2}" />
                <p className="mt-2"><InlineMath math="x = 1/2" /> では <InlineMath math="B_2(f; 1/2) = 1/4" /> であり、<InlineMath math="f(1/2) = 0" /> との誤差は <InlineMath math="1/4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「ベルンシュタイン多項式の恒等式」についての補題を述べます。
            </p>

            <ContentBox type="lemma" title="Lemma 8.4-1 (ベルンシュタイン多項式の恒等式)">
                <p><InlineMath math="q_k(x) = \dbinom{n}{k}x^k(1 - x)^{n-k}" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \sum_{k=0}^{n}q_k(x) &= 1, \quad \sum_{k=0}^{n}\frac{k}{n}q_k(x) = x, \\ \sum_{k=0}^{n}\left(\frac{k}{n} - x\right)^2q_k(x) &= \frac{x(1 - x)}{n} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二項定理により <InlineMath math="\displaystyle (x + y)^n = \sum_{k}\binom{n}{k}x^ky^{n-k}" /> である。<InlineMath math="y = 1 - x" /> とおけば第1式を得る。<InlineMath math="x" /> について微分して <InlineMath math="x" /> をかけると <InlineMath math="\displaystyle nx(x + y)^{n-1} = \sum_kk\binom{n}{k}x^ky^{n-k}" /> であり、<InlineMath math="y = 1 - x" /> として <InlineMath math="\displaystyle \sum_kkq_k = nx" /> を得る（第2式）。もう一度微分すると</p>
                <BlockMath math="n(n - 1)x^2(x + y)^{n-2} = \sum_kk(k - 1)\binom{n}{k}x^ky^{n-k}" />
                <p className="mt-2">であるから、<InlineMath math="y = 1 - x" /> として <InlineMath math="\displaystyle \sum_kk(k - 1)q_k = n(n - 1)x^2" /> となる。よって <InlineMath math="\displaystyle \sum_kk^2q_k = n(n - 1)x^2 + nx" /> であり、</p>
                <BlockMath math="\begin{aligned} \sum_k(k - nx)^2q_k &= n(n - 1)x^2 + nx - 2nx\cdot nx + n^2x^2 \\ &= nx(1 - x) \end{aligned}" />
                <p className="mt-2">である。両辺を <InlineMath math="n^2" /> で割ると第3式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この恒等式は、<InlineMath math="q_k(x)" /> が成功確率 <InlineMath math="x" /> の二項分布の確率であることに対応しています。第3式は、<InlineMath math="k/n" /> が <InlineMath math="x" /> の近くに集中することを表しており、証明の鍵になります。
            </p>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">近似定理の主張：すべての連続関数は多項式で近似できる</h2>

            <ContentBox type="theorem" title="Theorem 8.4-1 (ワイエルシュトラスの近似定理)">
                <p>
                    有界閉区間 <InlineMath math="[a, b]" /> 上で定義された任意の連続関数 <InlineMath math="f(x)" /> について考える。<br />
                    任意の <InlineMath math="\varepsilon > 0" /> （どれほど小さな誤差でも）が与えられたとき、それに対してある<strong>代数多項式 <InlineMath math="P(x)" /></strong> が存在して、区間内のすべての <InlineMath math="x \in [a, b]" /> において
                </p>
                <BlockMath math="|f(x) - P(x)| < \varepsilon" />
                <p>
                    を満たすようにできる。<br />
                    （言い換えれば、<InlineMath math="f(x)" /> に<strong>一様収束</strong>するような多項式の列 <InlineMath math="\{P_n(x)\}" /> が存在する。）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一般の区間 <InlineMath math="[a, b]" /> は、一次変換 <InlineMath math="t = (x - a)/(b - a)" /> により <InlineMath math="[0, 1]" /> に帰着されるので、<InlineMath math="[a, b] = [0, 1]" /> とする。<InlineMath math="f" /> は連続であるから、有界で一様連続である。<InlineMath math="|f| \le M" /> とおき、<InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="|s - t| < \delta" /> ならば <InlineMath math="|f(s) - f(t)| < \varepsilon/2" /> となる <InlineMath math="\delta > 0" /> をとる。Lemma 8.4-1 の第1式により <InlineMath math="\displaystyle \sum_kq_k(x) = 1" /> であるから、</p>
                <BlockMath math="f(x) - B_n(f; x) = \sum_{k=0}^{n}\left(f(x) - f\left(\frac{k}{n}\right)\right)q_k(x)" />
                <p className="mt-2">である。この和を <InlineMath math="|k/n - x| < \delta" /> をみたす項（集合 <InlineMath math="A" />）とそうでない項（集合 <InlineMath math="B" />）に分ける。<InlineMath math="A" /> の項については <InlineMath math="|f(x) - f(k/n)| < \varepsilon/2" /> であるから、</p>
                <BlockMath math="\sum_{k \in A}|\cdots|q_k \le \frac{\varepsilon}{2}\sum_kq_k = \frac{\varepsilon}{2}" />
                <p className="mt-2"><InlineMath math="B" /> の項については <InlineMath math="|f(x) - f(k/n)| \le 2M" /> であり、<InlineMath math="1 \le (k/n - x)^2/\delta^2" /> であるから、Lemma 8.4-1 の第3式により</p>
                <BlockMath math="\begin{aligned} \sum_{k \in B}\left|f(x) - f\left(\frac{k}{n}\right)\right|q_k &\le \frac{2M}{\delta^2}\sum_{k}\left(\frac{k}{n} - x\right)^2q_k \\ &= \frac{2M}{\delta^2}\cdot\frac{x(1 - x)}{n} \le \frac{M}{2\delta^2n} \end{aligned}" />
                <p className="mt-2">となる。したがって、<InlineMath math="n > \dfrac{M}{\delta^2\varepsilon}" /> ならば、すべての <InlineMath math="x \in [0, 1]" /> で <InlineMath math="|f(x) - B_n(f; x)| < \varepsilon" /> となる。<InlineMath math="n" /> のとり方は <InlineMath math="x" /> によらないので、<InlineMath math="B_n(f; x)" /> は <InlineMath math="f" /> に一様収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 8.4-1 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 8.4-2 (多項式近似の誤差評価)">
                <p><InlineMath math="f(x) = |x - 1/2|" /> は <InlineMath math="|f(s) - f(t)| \le |s - t|" /> をみたすので、</p>
                <BlockMath math="\begin{aligned} |f(x) - B_n(f; x)| &\le \sum_k\left|x - \frac{k}{n}\right|q_k \\ &\le \sqrt{\sum_k\left(x - \frac{k}{n}\right)^2q_k} = \sqrt{\frac{x(1 - x)}{n}} \le \frac{1}{2\sqrt{n}} \end{aligned}" />
                <p className="mt-2">である（コーシー＝シュワルツの不等式と Lemma 8.4-1 による）。したがって <InlineMath math="B_n(f; x)" /> は <InlineMath math="[0, 1]" /> 上で <InlineMath math="f" /> に一様収束し、<InlineMath math="n = 2" /> の誤差が <InlineMath math="1/4" /> であることと整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「モーメントが零ならば関数は零」についての系を述べます。
            </p>

            <ContentBox type="corollary" title="Corollary 8.4-1 (モーメントが零ならば関数は零)">
                <p><InlineMath math="f" /> が <InlineMath math="[a, b]" /> 上の連続関数で、すべての <InlineMath math="n = 0, 1, 2, \dots" /> について <InlineMath math="\displaystyle \int_a^bf(x)x^n\,dx = 0" /> ならば、<InlineMath math="f \equiv 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積分の線形性により、任意の多項式 <InlineMath math="p" /> について <InlineMath math="\displaystyle \int_a^bf(x)p(x)\,dx = 0" /> である。Theorem 8.4-1 により、多項式の列 <InlineMath math="p_k" /> で <InlineMath math="f" /> に一様収束するものがある。このとき</p>
                <BlockMath math="\left|\int_a^bf^2 - \int_a^bfp_k\right| \le (b - a)\sup|f|\cdot\sup|f - p_k| \to 0" />
                <p className="mt-2">であるから、<InlineMath math="\displaystyle \int_a^bf^2 = \lim\int_a^bfp_k = 0" /> となる。<InlineMath math="f^2" /> は連続で非負であるから、<InlineMath math="f \equiv 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 8.4-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.4-3 (系の適用)">
                <p><InlineMath math="[0, 1]" /> 上の連続関数 <InlineMath math="f, g" /> が、すべての <InlineMath math="n \ge 0" /> について</p>
                <BlockMath math="\int_0^1f(x)x^n\,dx = \int_0^1g(x)x^n\,dx" />
                <p className="mt-2">をみたすならば、<InlineMath math="f - g" /> に系を適用して <InlineMath math="f = g" /> を得る。つまり、連続関数はそのモーメントの列によって一意に決まる。</p>
            </ContentBox>

            <p>
                「どんなに滑らかでなく、無茶苦茶に振動する連続関数であったとしても、多項式という『最高に滑らかな関数』をうまく選べば、最大誤差 <InlineMath math="\varepsilon" /> のチューブ（帯）の中にすっぽり収まるように全体を近似できる」という途方もない定理です。実解析が辿り着いた、極限と連続性の応用に関する一つの到達点と言えます。
            </p>



            <p>
                この定理によって、実解析における「連続関数」という広大で掴みどころのない世界の森羅万象が、「多項式の極限」という人工的で計算可能な形を通していくらでも高い精度で近似的に扱えることが保証されました。
                これは後に計算機科学や数値解析（関数近似理論）の理論的な支柱となっていきます。
            </p>

            <p>
                これで、関数列と無限級数によって解析の世界を劇的に広げた Chapter 7 ～ 8 の旅は完結です。<br />
                ここまでの「連続・微分」に関する強力な体系化を受けて、次章（Chapter 9）からは微積分学のもう一つの巨塔、<strong>「広義の面積」を厳密に定義するリーマン積分の本格的な理論構成</strong>へと足を踏み入れます。
            </p>


            <ContentBox type="remark" title="ストーン＝ワイエルシュトラスの定理と確率論的解釈">
                <p>ワイエルシュトラスの近似定理は、コンパクト空間上の連続関数に対するストーン＝ワイエルシュトラスの定理に一般化されます（関数解析）。また、<InlineMath math="B_n(f; x)" /> は、成功確率 <InlineMath math="x" /> のコインを <InlineMath math="n" /> 回投げたときの表の割合 <InlineMath math="S_n/n" /> に対する <InlineMath math="f(S_n/n)" /> の期待値であり、本節の証明は大数の法則（チェビシェフの不等式）の議論に対応しています（確率論）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「ワイエルシュトラスの近似定理」について見てきました。最後に、要点をまとめておきます。次の第9章では「リーマン積分」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ワイエルシュトラスの近似定理：閉区間上のすべての連続関数は、多項式の列によって一様収束の形で近似できる。</li>
                    <li>テイラー展開のように「局所において完全に一致」する解析的な近似ではなく、「区間全体で一様に誤差 <InlineMath math="\varepsilon" /> に収める」大域的な近似である。</li>
                    <li>証明には確率論の期待値の概念を応用した「ベルンシュタイン多項式」による構成的アプローチなどが用いられる。</li>
                    <li>閉区間上の連続関数は、ベルンシュタイン多項式により多項式で一様近似できる (Theorem 8.4-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
