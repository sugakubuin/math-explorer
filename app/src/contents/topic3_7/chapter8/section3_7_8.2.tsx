import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeakLawOfLargeNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                弱大数の法則は、標本平均 <InlineMath math="\bar{X}_n = (X_1 + \cdots + X_n)/n" /> が平均 <InlineMath math="\mu" /> に確率収束するという定理です。分散が有限なら、チェビシェフの不等式から数行で証明でき、必要な試行回数の具体的な評価も得られます。応用として、連続関数を多項式で一様近似するワイエルシュトラスの定理の確率論的な証明を紹介します。後半では、特性関数とレヴィの連続性定理を使い、平均さえ有限なら弱大数の法則が成り立つというヒンチンの定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チェビシェフの不等式による弱法則</h2>

            <p className="leading-relaxed">
                Example 4.3-2 で見たように、標本平均の分散は <InlineMath math="\sigma^2/n" /> で 0 に近づきます。これにチェビシェフの不等式（Theorem 3.2-4）を組み合わせるだけで、弱大数の法則が得られます。独立性の代わりに、無相関性だけを仮定すれば十分です。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 8.2-1 (<InlineMath math="L^2" /> 弱大数の法則)</span>}>
                <p>2 乗可積分な確率変数 <InlineMath math="X_1, X_2, \ldots" /> が対ごとに無相関で、<InlineMath math="E[X_i] = \mu" />、<InlineMath math="\mathrm{Var}(X_i) \le C" />（<InlineMath math="C" /> は <InlineMath math="i" /> によらない定数）を満たすなら、<InlineMath math="\bar{X}_n" /> は <InlineMath math="\mu" /> に <InlineMath math="L^2" /> 収束し、したがって確率収束する。さらに、<InlineMath math="\varepsilon > 0" /> について</p>
                <BlockMath math="P(|\bar{X}_n - \mu| \ge \varepsilon) \le \frac{C}{n\varepsilon^2}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和の分散の公式（Proposition 3.3-2）で共分散の項がすべて 0 なので、<InlineMath math="\displaystyle \mathrm{Var}(X_1 + \cdots + X_n) = \sum_i \mathrm{Var}(X_i) \le nC" /> である。<InlineMath math="E[\bar{X}_n] = \mu" /> なので</p>
                <BlockMath math="\begin{aligned} E[(\bar{X}_n - \mu)^2] &= \frac{1}{n^2}\mathrm{Var}\Big(\sum_{i=1}^n X_i\Big) \\ &\le \frac{C}{n} \to 0 \end{aligned}" />
                <p>となり、<InlineMath math="L^2" /> 収束する。チェビシェフの不等式を適用すれば、最後の不等式と確率収束が得られる（Theorem 6.3-1 (1)）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も古い大数の法則は、ベルヌーイ試行の相対頻度についてのものです。定理の評価式を使うと、必要な試行回数が計算できます。
            </p>

            <ContentBox type="example" title="Example 8.2-1 (ベルヌーイの定理と試行回数)">
                <p>成功確率 <InlineMath math="p" /> の独立なベルヌーイ試行で、<InlineMath math="n" /> 回中の成功回数を <InlineMath math="S_n" /> とする。<InlineMath math="X_i \sim \mathrm{Ber}(p)" /> は独立で <InlineMath math="\mathrm{Var}(X_i) = p(1 - p) \le 1/4" /> なので、Theorem 8.2-1 より相対頻度 <InlineMath math="S_n/n" /> は <InlineMath math="p" /> に確率収束する（ベルヌーイの定理）。</p>
                <p><InlineMath math="p" /> が未知でも、誤差が 0.01 以上となる確率を 0.05 以下にするには</p>
                <BlockMath math="P\Big(\Big|\frac{S_n}{n} - p\Big| \ge 0.01\Big) \le \frac{1/4}{n \cdot 0.01^2} = \frac{2500}{n} \le 0.05" />
                <p>となればよく、<InlineMath math="n \ge 50000" /> で十分である。§9.3 で見るように、中心極限定理を使えばこの回数はおよそ 5 分の 1 に減らせる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                弱大数の法則は、解析学の定理の証明にも使えます。<InlineMath math="[0, 1]" /> 上の連続関数 <InlineMath math="f" /> に対して、<InlineMath math="n" /> 次の<b>ベルンシュタイン多項式</b>を
            </p>

            <BlockMath math="B_n f(x) = \sum_{k=0}^n f\Big(\frac{k}{n}\Big)\binom{n}{k}x^k(1 - x)^{n-k}" />

            <p className="leading-relaxed">
                と定めます。これは、成功確率 <InlineMath math="x" /> の二項分布に従う <InlineMath math="S_n" /> について <InlineMath math="B_nf(x) = E[f(S_n/n)]" /> と書けます。相対頻度 <InlineMath math="S_n/n" /> が <InlineMath math="x" /> に集中するので、<InlineMath math="B_nf(x)" /> は <InlineMath math="f(x)" /> に近いはずです。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (ベルンシュタイン多項式による一様近似)">
                <p><InlineMath math="f" /> が <InlineMath math="[0, 1]" /> 上で連続なら、<InlineMath math="B_nf" /> は <InlineMath math="[0, 1]" /> 上で <InlineMath math="f" /> に一様収束する。とくに、閉区間上の連続関数は多項式で一様に近似できる（ワイエルシュトラスの近似定理）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f| \le K" /> とする。<InlineMath math="f" /> は一様連続なので、<InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="|y - x| < \delta" /> なら <InlineMath math="|f(y) - f(x)| < \varepsilon" /> となる <InlineMath math="\delta > 0" /> がある。<InlineMath math="x \in [0, 1]" /> を固定し、<InlineMath math="S_n \sim \mathrm{Bin}(n, x)" /> とする。事象 <InlineMath math="\{|S_n/n - x| < \delta\}" /> とその補集合に分けると</p>
                <BlockMath math="\begin{aligned} |B_nf(x) - f(x)| &\le E\big|f(S_n/n) - f(x)\big| \\ &\le \varepsilon + 2K\,P(|S_n/n - x| \ge \delta) \end{aligned}" />
                <p>である。チェビシェフの不等式と <InlineMath math="\mathrm{Var}(S_n/n) = x(1 - x)/n \le 1/(4n)" /> より、最後の確率は <InlineMath math="1/(4n\delta^2)" /> 以下である。よって</p>
                <BlockMath math="\sup_{0 \le x \le 1}|B_nf(x) - f(x)| \le \varepsilon + \frac{K}{2n\delta^2}" />
                <p>であり、<InlineMath math="n \to \infty" /> とすると上極限は <InlineMath math="\varepsilon" /> 以下になる。<InlineMath math="\varepsilon" /> は任意なので一様収束する。一般の閉区間 <InlineMath math="[a, b]" /> には 1 次変換で帰着できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒンチンの大数の法則</h2>

            <p className="leading-relaxed">
                独立同分布の場合には、分散の有限性は不要で、平均が有限であれば弱大数の法則が成り立ちます。証明には第 7 章の道具を使います。標本平均の特性関数が定数 <InlineMath math="\mu" /> の特性関数 <InlineMath math="e^{i\mu t}" /> に収束することを示し、レヴィの連続性定理で分布収束に、Proposition 6.4-1 で確率収束に翻訳します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (ヒンチンの大数の法則)">
                <p><InlineMath math="X_1, X_2, \ldots" /> が i.i.d. で <InlineMath math="E|X_1| < \infty" /> なら、<InlineMath math="\mu = E[X_1]" /> について <InlineMath math="\bar{X}_n \xrightarrow{P} \mu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_1" /> の特性関数を <InlineMath math="\varphi" /> とする。Theorem 7.3-4 と Proposition 7.1-1 (4) より <InlineMath math="\varphi_{\bar{X}_n}(t) = \varphi(t/n)^n" /> である。</p>
                <p>複素数 <InlineMath math="|a|, |b| \le 1" /> について、<InlineMath math="\displaystyle a^n - b^n = \sum_{k=0}^{n-1}a^k(a - b)b^{n-1-k}" /> より <InlineMath math="|a^n - b^n| \le n|a - b|" /> である。<InlineMath math="t" /> を固定し、<InlineMath math="a = \varphi(t/n)" />、<InlineMath math="b = e^{i\mu t/n}" /> とおく。Theorem 7.2-2（<InlineMath math="n = 1" />）より <InlineMath math="\varphi(s) = 1 + i\mu s + o(|s|)" />、Lemma 7.2-1 より <InlineMath math="|e^{iy} - 1 - iy| \le y^2/2" /> なので</p>
                <BlockMath math="\begin{aligned} n|a - b| &\le n\Big|\varphi\Big(\frac{t}{n}\Big) - 1 - \frac{i\mu t}{n}\Big| + n \cdot \frac{\mu^2t^2}{2n^2} \\ &= n \cdot o\Big(\frac{1}{n}\Big) + \frac{\mu^2t^2}{2n} \to 0 \end{aligned}" />
                <p>となる。よって <InlineMath math="\varphi_{\bar{X}_n}(t) = a^n" /> は <InlineMath math="b^n = e^{i\mu t}" /> と同じ極限をもち、<InlineMath math="\varphi_{\bar{X}_n}(t) \to e^{i\mu t}" /> である。右辺は定数 <InlineMath math="\mu" /> の特性関数（Example 7.1-3）で連続なので、レヴィの連続性定理（Theorem 7.4-1）より <InlineMath math="\bar{X}_n \xrightarrow{d} \mu" /> であり、Proposition 6.4-1 より <InlineMath math="\bar{X}_n \xrightarrow{P} \mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ヒンチンの定理が Theorem 8.2-1 より真に強いことを、分散が無限大の分布で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (分散が無限大のパレート分布)">
                <p>密度 <InlineMath math="f(x) = \frac{3}{2}x^{-5/2}" />（<InlineMath math="x \ge 1" />）のパレート分布を考える。</p>
                <BlockMath math="\begin{aligned} E[X] &= \int_1^\infty \frac{3}{2}x^{-3/2}\,dx = 3, \\ E[X^2] &= \int_1^\infty \frac{3}{2}x^{-1/2}\,dx = \infty \end{aligned}" />
                <p>なので、平均は有限だが分散は無限大である。Theorem 8.2-1 は適用できないが、ヒンチンの大数の法則より、この分布の i.i.d. 列の標本平均は 3 に確率収束する。ただし、分散が無限大なので収束は遅く、<InlineMath math="1/\sqrt{n}" /> の速さでは誤差が小さくならない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-3 (コーシー分布の標本平均)">
                <p>標準コーシー分布の i.i.d. 列では、Example 7.3-5 より <InlineMath math="\bar{X}_n" /> はすべての <InlineMath math="n" /> で標準コーシー分布に従う。もしある定数 <InlineMath math="c" /> に確率収束するなら、Theorem 6.4-1 より <InlineMath math="\bar{X}_n \xrightarrow{d} c" /> である。しかし <InlineMath math="\bar{X}_n" /> の分布関数は <InlineMath math="n" /> によらずコーシー分布の分布関数 <InlineMath math="\frac{1}{2} + \frac{1}{\pi}\arctan x" /> に等しく、定数の分布関数（<InlineMath math="c" /> 以外の点で 0 か 1）と一致しない。よって <InlineMath math="\bar{X}_n" /> はどの定数にも確率収束しない。平均が存在しないと、大数の法則は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                大数の法則は、確率論の歴史の中で段階的に一般化されてきました。
            </p>

            <ContentBox type="remark" title="大数の法則の歴史">
                <p>ヤコブ・ベルヌーイは、遺著『推測術』（1713 年）で、ベルヌーイ試行の相対頻度が確率に近づくことを、二項係数の直接評価で証明しました。これが最初の極限定理です。チェビシェフ（1867 年）は、自身の名を冠する不等式によって、分散が有界な独立列への一般化を数行で与えました。ヒンチン（1929 年）は、i.i.d. 列では平均の存在だけで十分であることを示しました。コルモゴロフ（1930 年代）は、測度論に基づく公理系のもとで強大数の法則を確立しました（§8.3）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「弱大数の法則」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §8.3 では「強大数の法則」を扱います。
            </p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対ごとに無相関で分散が一様に有界なら、標本平均は平均に <InlineMath math="L^2" /> 収束・確率収束し、<InlineMath math="P(|\bar{X}_n - \mu| \ge \varepsilon) \le C/(n\varepsilon^2)" /> である。</li>
                    <li>ベルヌーイの定理から必要な試行回数が評価でき、ベルンシュタイン多項式によるワイエルシュトラスの近似定理も証明できる。</li>
                    <li>ヒンチンの大数の法則：i.i.d. で平均が有限なら、分散が無限大でも標本平均は平均に確率収束する。証明は特性関数による。</li>
                    <li>コーシー分布のように平均をもたない分布では、標本平均はどの定数にも確率収束しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
