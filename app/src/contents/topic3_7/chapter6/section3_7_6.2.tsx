import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function ConvergenceInProbability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                概収束は各標本点での収束を要求する強い条件です。多くの場面では、「<InlineMath math="n" /> が大きければ、<InlineMath math="X_n" /> が <InlineMath math="X" /> から大きくずれる確率は小さい」という弱い主張で十分です。これが確率収束で、弱大数の法則（§8.2）はこの意味の収束として述べられます。この節では、確率収束が概収束より真に弱いことを示し、それでも部分列をとれば概収束に帰着できることを証明します。この部分列の議論は、確率収束の性質を示すための強力な道具になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率収束の定義</h2>

            <p className="leading-relaxed">
                各 <InlineMath math="n" /> ごとに、ずれが <InlineMath math="\varepsilon" /> を超える確率だけを見ます。どの <InlineMath math="\omega" /> でずれるかは <InlineMath math="n" /> ごとに変わってかまいません。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (確率収束)">
                <p>確率変数の列 <InlineMath math="X_n" /> と確率変数 <InlineMath math="X" /> について、各 <InlineMath math="\varepsilon > 0" /> で</p>
                <BlockMath math="\lim_{n \to \infty} P(|X_n - X| > \varepsilon) = 0" />
                <p>が成り立つとき、<InlineMath math="X_n" /> は <InlineMath math="X" /> に<b>確率収束（convergence in probability）</b>するといい、<InlineMath math="X_n \xrightarrow{P} X" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (ずれる確率が 1/n の列)">
                <p><InlineMath math="P(X_n = 1) = 1/n" />、<InlineMath math="P(X_n = 0) = 1 - 1/n" /> とする。<InlineMath math="0 < \varepsilon < 1" /> なら <InlineMath math="P(|X_n| > \varepsilon) = 1/n \to 0" />、<InlineMath math="\varepsilon \ge 1" /> なら確率は 0 なので、<InlineMath math="X_n \xrightarrow{P} 0" /> である。Example 6.1-3 と違って <InlineMath math="\displaystyle \sum_n 1/n = \infty" /> なので、Theorem 6.1-2 は使えない。実際、<InlineMath math="X_n" /> が独立なら概収束しないことを §8.1 で示す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                概収束の判定条件（Theorem 6.1-1）と比べると、確率収束は <InlineMath math="\displaystyle \sup_{k \ge n}" /> を取り除いた条件です。したがって概収束の方が強い条件です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (概収束ならば確率収束)">
                <p><InlineMath math="X_n \to X" /> a.s. なら <InlineMath math="X_n \xrightarrow{P} X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \{|X_n - X| > \varepsilon\} \subset \{\sup_{k \ge n}|X_k - X| > \varepsilon\}" /> なので、右辺の確率が 0 に収束すれば左辺の確率も 0 に収束する。Theorem 6.1-1 より、概収束なら右辺の確率は 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆が成り立たないことは、区間を左から右へ何度も走査する「タイプライター列」で確かめられます。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (タイプライター列)">
                <p><InlineMath math="\Omega = [0, 1]" /> 上のルベーグ測度を考える。各 <InlineMath math="n \ge 1" /> を <InlineMath math="n = 2^m + j" />（<InlineMath math="m \ge 0" />、<InlineMath math="0 \le j < 2^m" />）と一意に表し</p>
                <BlockMath math="X_n = 1_{I_n}, \qquad I_n = \Big[\frac{j}{2^m}, \frac{j + 1}{2^m}\Big]" />
                <p>とおく。<InlineMath math="m" /> を固定して <InlineMath math="j = 0, 1, \ldots, 2^m - 1" /> と動かすと、長さ <InlineMath math="2^{-m}" /> の区間が <InlineMath math="[0, 1]" /> を左から右へ覆う。</p>
                <p>(1) <InlineMath math="0 < \varepsilon < 1" /> なら <InlineMath math="P(|X_n| > \varepsilon) = 2^{-m} \to 0" />（<InlineMath math="n \to \infty" /> で <InlineMath math="m \to \infty" />）なので、<InlineMath math="X_n \xrightarrow{P} 0" /> である。</p>
                <p>(2) 一方、どの <InlineMath math="\omega \in [0, 1]" /> についても、各 <InlineMath math="m" /> で <InlineMath math="\omega \in I_n" /> となる <InlineMath math="n" /> があるので <InlineMath math="X_n(\omega) = 1" /> が無限回起こる。また <InlineMath math="m \ge 1" /> では <InlineMath math="\omega \notin I_n" /> となる <InlineMath math="n" /> もあるので <InlineMath math="X_n(\omega) = 0" /> も無限回起こる。よって <InlineMath math="X_n(\omega)" /> はどの点でも収束せず、概収束しない。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>タイプライター列 <InlineMath math="X_n=1_{I_n}" />（<InlineMath math="n=1,\ldots,7" />）。長さ <InlineMath math="2^{-m}" /> の区間が <InlineMath math="[0,1]" /> を左から右へ覆う。</>}>
                <Fig6_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分列と概収束</h2>

            <p className="leading-relaxed">
                タイプライター列は概収束しませんが、各段階の最初の項だけを取り出せば収束します。一般に、確率収束する列からは、ずれる確率が総和可能になるほど速く進む部分列を選べます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (概収束する部分列の存在)">
                <p><InlineMath math="X_n \xrightarrow{P} X" /> なら、部分列 <InlineMath math="n_1 < n_2 < \cdots" /> で <InlineMath math="X_{n_k} \to X" /> a.s. となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>確率収束の定義で <InlineMath math="\varepsilon = 2^{-k}" /> とすると、各 <InlineMath math="k" /> について <InlineMath math="P(|X_n - X| > 2^{-k}) < 2^{-k}" /> が十分大きい <InlineMath math="n" /> で成り立つ。そこで <InlineMath math="n_1 < n_2 < \cdots" /> を順に選び、<InlineMath math="P(|X_{n_k} - X| > 2^{-k}) < 2^{-k}" /> となるようにする。</p>
                <p><InlineMath math="\varepsilon > 0" /> を固定すると、<InlineMath math="2^{-k} < \varepsilon" /> となる <InlineMath math="k" /> では <InlineMath math="P(|X_{n_k} - X| > \varepsilon) \le P(|X_{n_k} - X| > 2^{-k}) < 2^{-k}" /> なので</p>
                <BlockMath math="\sum_{k=1}^\infty P(|X_{n_k} - X| > \varepsilon) < \infty" />
                <p>である（有限個の項を除いて <InlineMath math="\displaystyle \sum_k 2^{-k}" /> で抑えられる）。Theorem 6.1-2 より <InlineMath math="X_{n_k} \to X" /> a.s. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理から、確率収束を概収束の言葉で完全に特徴づけることができます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (部分列による特徴づけ)">
                <p><InlineMath math="X_n \xrightarrow{P} X" /> であるための必要十分条件は、<InlineMath math="(X_n)" /> の任意の部分列 <InlineMath math="(X_{n'})" /> が、さらに <InlineMath math="X" /> に概収束する部分列 <InlineMath math="(X_{n''})" /> をもつことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：確率収束する列の部分列も <InlineMath math="X" /> に確率収束するので、Theorem 6.2-2 を部分列に適用すればよい。</p>
                <p>十分性：確率収束しないと仮定すると、ある <InlineMath math="\varepsilon > 0" />、<InlineMath math="\delta > 0" /> と部分列 <InlineMath math="(n')" /> で、すべての <InlineMath math="n'" /> について <InlineMath math="P(|X_{n'} - X| > \varepsilon) \ge \delta" /> となるものがある。仮定よりその部分列 <InlineMath math="(n'')" /> で <InlineMath math="X_{n''} \to X" /> a.s. となるものがあり、Theorem 6.2-1 より <InlineMath math="P(|X_{n''} - X| > \varepsilon) \to 0" /> となる。これは <InlineMath math="\delta" /> 以上であることに矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                タイプライター列で、Theorem 6.2-2 の部分列を具体的に見てみます。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (タイプライター列の部分列)">
                <p>Example 6.2-2 の列で <InlineMath math="n_m = 2^m" />（<InlineMath math="j = 0" />）とすると、<InlineMath math="X_{n_m} = 1_{[0, 2^{-m}]}" /> である。<InlineMath math="\omega > 0" /> なら <InlineMath math="2^{-m} < \omega" /> となる <InlineMath math="m" /> から先は <InlineMath math="X_{n_m}(\omega) = 0" /> なので、<InlineMath math="X_{n_m} \to 0" /> a.s. である。ここで <InlineMath math="P(X_{n_m} \ne 0) = 2^{-m}" /> は総和可能で、Theorem 6.2-2 の証明で選んだ部分列と同じ性質をもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率収束の性質</h2>

            <p className="leading-relaxed">
                Corollary 6.2-1 を使うと、概収束について成り立つ性質の多くが、確率収束にも移せます。代表的なものが連続写像定理です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (連続写像定理)">
                <p><InlineMath math="X_n \xrightarrow{P} X" />、<InlineMath math="Y_n \xrightarrow{P} Y" /> で、<InlineMath math="g : \mathbb{R}^2 \to \mathbb{R}" /> が連続なら、<InlineMath math="g(X_n, Y_n) \xrightarrow{P} g(X, Y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 6.2-1 の十分性を使う。任意の部分列 <InlineMath math="(n')" /> をとる。<InlineMath math="X_{n'} \xrightarrow{P} X" /> なので、さらなる部分列 <InlineMath math="(n'')" /> で <InlineMath math="X_{n''} \to X" /> a.s. となるものがある。<InlineMath math="Y_{n''} \xrightarrow{P} Y" /> なので、そのさらなる部分列 <InlineMath math="(n''')" /> で <InlineMath math="Y_{n'''} \to Y" /> a.s. となるものがある。<InlineMath math="(n''')" /> に沿っては 2 つの概収束が同時に成り立ち（確率 1 の 2 つの事象の共通部分は確率 1）、<InlineMath math="g" /> の連続性より <InlineMath math="g(X_{n'''}, Y_{n'''}) \to g(X, Y)" /> a.s. である。部分列 <InlineMath math="(n')" /> は任意だったので、Corollary 6.2-1 より主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="g" /> として和や積をとると、確率収束が四則演算と両立することがわかります。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (和・積・2 乗)">
                <p><InlineMath math="X_n \xrightarrow{P} X" />、<InlineMath math="Y_n \xrightarrow{P} Y" /> とする。<InlineMath math="g(x, y) = x + y" />、<InlineMath math="xy" />、<InlineMath math="x^2" /> は連続なので、Proposition 6.2-1 より</p>
                <BlockMath math="X_n + Y_n \xrightarrow{P} X + Y, \quad X_n Y_n \xrightarrow{P} XY, \quad X_n^2 \xrightarrow{P} X^2" />
                <p>である。たとえば標本平均 <InlineMath math="\bar{X}_n" /> が平均 <InlineMath math="\mu" /> に確率収束し（§8.2）、2 乗の標本平均が <InlineMath math="E[X_1^2]" /> に確率収束するなら、標本分散 <InlineMath math="\overline{X^2}_n - \bar{X}_n^2" /> は分散 <InlineMath math="E[X_1^2] - \mu^2" /> に確率収束する。和については、<InlineMath math="\{|X_n + Y_n - X - Y| > \varepsilon\} \subset \{|X_n - X| > \varepsilon/2\} \cup \{|Y_n - Y| > \varepsilon/2\}" /> から直接示すこともできる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、確率収束と概収束の構造的な違いを述べておきます。
            </p>

            <ContentBox type="remark" title="確率収束は距離で表せるが、概収束は表せない">
                <p><InlineMath math="d(X, Y) = E[\min(|X - Y|, 1)]" /> とおくと、<InlineMath math="X_n \xrightarrow{P} X" /> は <InlineMath math="d(X_n, X) \to 0" /> と同値です。実際、<InlineMath math="0 < \varepsilon < 1" /> について <InlineMath math="\varepsilon P(|X_n - X| > \varepsilon) \le d(X_n, X) \le \varepsilon + P(|X_n - X| > \varepsilon)" /> が成り立ちます。一方、概収束はどんな距離（さらには位相）の収束としても表せません。距離空間では「任意の部分列がさらに <InlineMath math="x" /> に収束する部分列をもつなら、列自身が <InlineMath math="x" /> に収束する」が成り立ちますが、タイプライター列は Corollary 6.2-1 により概収束についてこの仮定を満たすのに、概収束しないからです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「確率収束」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「<InlineMath math="L^p" />収束」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率収束は、各 <InlineMath math="\varepsilon > 0" /> について <InlineMath math="P(|X_n - X| > \varepsilon) \to 0" /> となることである。</li>
                    <li>概収束ならば確率収束するが、逆は成り立たない（タイプライター列）。</li>
                    <li>確率収束する列は概収束する部分列をもち、確率収束は「任意の部分列がさらに概収束する部分列をもつ」ことと同値である。</li>
                    <li>連続写像定理により、確率収束は和・積・連続関数と両立する。確率収束は距離で表せるが、概収束は表せない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
