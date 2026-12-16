import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LinftySpaceDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="p \to \infty" /> の極限にあたる空間 <InlineMath math="L^\infty" /> は、積分ではなく「上限」でノルムを定めます。ただし、零集合上の値は無視したいので、普通の上限ではなく「本質的上限」を使います。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">本質的上限</h2>

            <p className="leading-relaxed">
                零集合を除いて <InlineMath math="|f| \le M" /> となる定数 <InlineMath math="M" /> を<b>本質的上界</b>と呼びます。その最小のものを考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (本質的上限)">
                <p>可測関数 <InlineMath math="f" /> について</p>
                <BlockMath math="\|f\|_\infty = \inf\{M \ge 0 \mid \mu(\{|f| > M\}) = 0\}" />
                <p>を <InlineMath math="|f|" /> の<b>本質的上限（essential supremum）</b>といい、<InlineMath math="\operatorname{ess\,sup} |f|" /> とも書く。条件を満たす <InlineMath math="M" /> がなければ <InlineMath math="\|f\|_\infty = \infty" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (本質的上限の計算)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f(x) = 100 \cdot \mathbf{1}_{\mathbb{Q}}(x) + x" /> とする。<InlineMath math="f(1) = 101" /> なので、普通の上限は <InlineMath math="\sup f = 101" /> である。一方、<InlineMath math="M \ge 1" /> ならば <InlineMath math="\{|f| > M\} \subset \mathbb{Q}" /> は零集合であり、<InlineMath math="M < 1" /> ならば <InlineMath math="\{|f| > M\} \supset (M, 1] \setminus \mathbb{Q}" /> は正の測度をもつ。よって <InlineMath math="\|f\|_\infty = 1" /> である。有理数上の大きな値は、本質的上限には影響しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                本質的上限は下限として定義しましたが、その下限は実際に本質的上界になっています。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (本質的上限の到達)">
                <p>可測関数 <InlineMath math="f" /> について <InlineMath math="|f| \le \|f\|_\infty" /> a.e. が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|f\|_\infty = \infty" /> ならば明らかなので、<InlineMath math="\|f\|_\infty < \infty" /> とする。下限の定義より、各 <InlineMath math="n" /> について <InlineMath math="\|f\|_\infty \le M_n < \|f\|_\infty + 1/n" />、<InlineMath math="\mu(\{|f| > M_n\}) = 0" /> となる <InlineMath math="M_n" /> がある。<InlineMath math="\{|f| > \|f\|_\infty + 1/n\} \subset \{|f| > M_n\}" /> なので</p>
                <BlockMath math="\{|f| > \|f\|_\infty\} = \bigcup_{n=1}^\infty \Bigl\{|f| > \|f\|_\infty + \frac{1}{n}\Bigr\}" />
                <p>は零集合の可算和であり、零集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                連続関数では、本質的上限は普通の上限と一致することが多いです。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (下限が到達される確認)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f(x) = x" /> について、<InlineMath math="M < 1" /> ならば <InlineMath math="\{|f| > M\} = (M, 1]" /> は正の測度をもつので、<InlineMath math="\|f\|_\infty \ge 1" /> である。<InlineMath math="\{|f| > 1\} = \emptyset" /> なので <InlineMath math="\|f\|_\infty = 1" /> であり、Proposition 4.2-1 のとおり <InlineMath math="|f| \le 1" /> が（すべての点で）成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^\infty" /> 空間</h2>

            <p className="leading-relaxed">
                本質的上限が有限な関数を、<InlineMath math="L^p" /> と同様に a.e. で同一視します。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.2-2 (<InlineMath math="L^\infty" /> 空間)</span>}>
                <p><InlineMath math="\|f\|_\infty < \infty" /> を満たす可測関数 <InlineMath math="f" /> を<b>本質的に有界（essentially bounded）</b>という。本質的に有界な実数値可測関数全体を、a.e. で等しい関数どうしを同一視して得られる空間を <InlineMath math="L^\infty(\mu)" /> と書く。<InlineMath math="f = g" /> a.e. ならば <InlineMath math="\|f\|_\infty = \|g\|_\infty" /> なので、<InlineMath math="\|\cdot\|_\infty" /> は <InlineMath math="L^\infty" /> 上で定まる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-3 (<InlineMath math="L^\infty" /> に属さない関数)</span>}>
                <p><InlineMath math="(0, 1]" /> 上の <InlineMath math="f(x) = \log x" /> について、任意の <InlineMath math="M" /> に対して <InlineMath math="\{|f| > M\} = (0, e^{-M})" /> は正の測度をもつので、<InlineMath math="\|f\|_\infty = \infty" /> であり、<InlineMath math="f \notin L^\infty" /> である。</p>
                <p>一方、<InlineMath math="1 \le p < \infty" /> について、<InlineMath math="x = e^{-t}" /> と置換すると（<InlineMath math="[1/n, 1]" /> 上のリーマン積分と単調収束定理による）</p>
                <BlockMath math="\int_0^1 |\log x|^p \, dx = \int_0^\infty t^p e^{-t} \, dt" />
                <p>である。<InlineMath math="t^p e^{-t/2}" /> は有界なので、ある <InlineMath math="C" /> について <InlineMath math="t^p e^{-t} \le Ce^{-t/2}" /> であり、右辺は有限である。よって <InlineMath math="f" /> はすべての <InlineMath math="p < \infty" /> について <InlineMath math="L^p" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^\infty" /> では、三角不等式も Proposition 4.2-1 から直接示せます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 4.2-2 (<InlineMath math="L^\infty" /> のノルム)</span>}>
                <p><InlineMath math="\|\cdot\|_\infty" /> は <InlineMath math="L^\infty" /> 上のノルムである。すなわち <InlineMath math="f, g \in L^\infty" />、<InlineMath math="c \in \mathbb{R}" /> について次が成り立つ。</p>
                <p>(1) <InlineMath math="\|f\|_\infty = 0 \iff f = 0" /> a.e.</p>
                <p>(2) <InlineMath math="\|cf\|_\infty = |c|\|f\|_\infty" /></p>
                <p>(3) <InlineMath math="\|f + g\|_\infty \le \|f\|_\infty + \|g\|_\infty" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\|f\|_\infty = 0" /> ならば Proposition 4.2-1 より <InlineMath math="|f| \le 0" /> a.e. である。逆に <InlineMath math="f = 0" /> a.e. ならば <InlineMath math="\mu(\{|f| > 0\}) = 0" /> なので <InlineMath math="\|f\|_\infty = 0" /> である。</p>
                <p>(2) <InlineMath math="c \neq 0" /> ならば <InlineMath math="\{|cf| > M\} = \{|f| > M/|c|\}" /> なので、本質的上界の全体が <InlineMath math="|c|" /> 倍になる。<InlineMath math="c = 0" /> は明らかである。</p>
                <p>(3) Proposition 4.2-1 より、零集合の外で</p>
                <BlockMath math="|f + g| \le |f| + |g| \le \|f\|_\infty + \|g\|_\infty" />
                <p>なので、<InlineMath math="\|f\|_\infty + \|g\|_\infty" /> は <InlineMath math="f + g" /> の本質的上界であり、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                三角不等式が等号にならない例を見ます。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (ノルムの計算)">
                <p><InlineMath math="[0, 2\pi]" /> 上で、<InlineMath math="\sin x + \cos x = \sqrt{2}\sin(x + \pi/4)" /> なので、連続関数の最大値として <InlineMath math="\|\sin + \cos\|_\infty = \sqrt{2}" /> である（最大値をとる点の近くで値は最大値に近いので、普通の上限と本質的上限が一致する）。一方 <InlineMath math="\|\sin\|_\infty + \|\cos\|_\infty = 1 + 1 = 2" /> であり、<InlineMath math="\sqrt{2} < 2" /> である。<InlineMath math="\sin" /> と <InlineMath math="\cos" /> が最大値をとる点が異なるので、等号にならない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有限測度空間では、<InlineMath math="L^\infty" /> ノルムは <InlineMath math="L^p" /> ノルムの <InlineMath math="p \to \infty" /> の極限になります。記号 <InlineMath math="\|\cdot\|_\infty" /> はこの事実を反映しています。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-3 (有限測度空間での極限)">
                <p><InlineMath math="0 < \mu(X) < \infty" /> とする。このとき <InlineMath math="L^\infty \subset L^p" />（<InlineMath math="1 \le p < \infty" />）であり、<InlineMath math="f \in L^\infty" /> について次が成り立つ。</p>
                <BlockMath math="\lim_{p \to \infty} \|f\|_p = \|f\|_\infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>上からの評価</b>：Proposition 4.2-1 より <InlineMath math="|f|^p \le \|f\|_\infty^p" /> a.e. なので</p>
                <BlockMath math="\|f\|_p \le \|f\|_\infty \, \mu(X)^{1/p}" />
                <p>である。特に <InlineMath math="f \in L^p" /> であり、<InlineMath math="\mu(X)^{1/p} \to 1" /> より <InlineMath math="\displaystyle \limsup_{p \to \infty} \|f\|_p \le \|f\|_\infty" /> である。</p>
                <p><b>下からの評価</b>：<InlineMath math="\|f\|_\infty = 0" /> ならば明らかなので、<InlineMath math="0 < \varepsilon < \|f\|_\infty" /> とする。<InlineMath math="A = \{|f| > \|f\|_\infty - \varepsilon\}" /> は、本質的上限の定義より <InlineMath math="\mu(A) > 0" /> を満たす。<InlineMath math="|f|^p \ge (\|f\|_\infty - \varepsilon)^p \mathbf{1}_A" /> を積分して</p>
                <BlockMath math="\|f\|_p \ge (\|f\|_\infty - \varepsilon)\, \mu(A)^{1/p}" />
                <p>である。<InlineMath math="0 < \mu(A) < \infty" /> より <InlineMath math="\mu(A)^{1/p} \to 1" /> なので、<InlineMath math="\displaystyle \liminf_{p \to \infty} \|f\|_p \ge \|f\|_\infty - \varepsilon" /> である。<InlineMath math="\varepsilon" /> は任意なので主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                極限を具体的に計算してみます。
            </p>

            <ContentBox type="example" title="Example 4.2-5 (極限の計算)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f(x) = x" /> について</p>
                <BlockMath math="\|f\|_p = \Bigl(\int_0^1 x^p \, dx\Bigr)^{1/p} = (p + 1)^{-1/p}" />
                <p>である。<InlineMath math="\log (p + 1)^{-1/p} = -\log(p + 1)/p \to 0" /> なので、<InlineMath math="\|f\|_p \to 1 = \|f\|_\infty" />（Example 4.2-2）である。たとえば <InlineMath math="p = 1, 2, 10" /> で <InlineMath math="\|f\|_p" /> は約 <InlineMath math="0.50, 0.58, 0.79" /> と増えていく。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^\infty" /> は、他の <InlineMath math="L^p" /> と少し性格の異なる空間です。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="L^\infty" /> の特殊性</span>}>
                <p>連続関数 <InlineMath math="f" /> が区間上で定義されていれば、正の測度の開集合はどの点の近くにもあるので、<InlineMath math="\|f\|_\infty" /> は普通の上限 <InlineMath math="\sup |f|" />（一様ノルム）に一致します。つまり、連続関数の空間に一様ノルムを入れたものは <InlineMath math="L^\infty" /> の部分空間です。ただし <InlineMath math="L^\infty" /> は連続関数よりはるかに大きく、§4.5 で見るように、連続関数は <InlineMath math="L^\infty" /> の中で稠密ではありません。また、<InlineMath math="L^p" />（<InlineMath math="1 \le p < \infty" />）とは異なり、<InlineMath math="L^\infty" /> は可分でないことが知られています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「本質的上限と<InlineMath math="L^{\infty}" />空間」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「主要な不等式」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>零集合を除いた上限を本質的上限 <InlineMath math="\|f\|_\infty" /> といい、<InlineMath math="|f| \le \|f\|_\infty" /> a.e. が成り立つ。</li>
                    <li>本質的に有界な関数を a.e. で同一視した空間 <InlineMath math="L^\infty" /> は、<InlineMath math="\|\cdot\|_\infty" /> をノルムとするノルム空間である。</li>
                    <li>有限測度空間では <InlineMath math="L^\infty \subset L^p" /> であり、<InlineMath math="\|f\|_p \to \|f\|_\infty" />（<InlineMath math="p \to \infty" />）が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
