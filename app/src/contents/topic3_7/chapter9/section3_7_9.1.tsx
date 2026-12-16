import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_1_1 } from '../figures/Figures';

export default function CentralLimitTheoremStatement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                大数の法則は、標本平均が平均に近づくことを述べました。中心極限定理は、その近づき方、すなわち標本平均と平均のずれがどのような分布に従うかを述べます。驚くべきことに、もとの分布が何であっても、分散が有限でありさえすれば、ずれを適切に拡大したものは正規分布に近づきます。これが、測定誤差や生物の形質など、多くの量が正規分布に従う理由の説明になります。この節では、中心極限定理を正確に述べ、第 7 章の特性関数の道具を使って証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準化と正規分布</h2>

            <p className="leading-relaxed">
                和 <InlineMath math="S_n = X_1 + \cdots + X_n" /> の平均は <InlineMath math="n\mu" />、分散は <InlineMath math="n\sigma^2" /> で、どちらも <InlineMath math="n" /> とともに大きくなります。極限を考えるために、平均 0、分散 1 になるように変換します。
            </p>

            <ContentBox type="definition" title="Definition 9.1-1 (和の標準化)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2" />（<InlineMath math="0 < \sigma^2 < \infty" />）の i.i.d. 列とし、<InlineMath math="S_n = X_1 + \cdots + X_n" /> とする。</p>
                <BlockMath math="Z_n = \frac{S_n - n\mu}{\sigma\sqrt{n}} = \frac{\sqrt{n}(\bar{X}_n - \mu)}{\sigma}" />
                <p>を <InlineMath math="S_n" /> の<b>標準化</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (標準化の平均と分散)">
                <p>期待値の線形性とビエネメの等式（Theorem 4.3-2）より、<InlineMath math="E[Z_n] = 0" />、<InlineMath math="\mathrm{Var}(Z_n) = n\sigma^2/(\sigma^2 n) = 1" /> である。とくに <InlineMath math="X_i \sim \mathcal{N}(\mu, \sigma^2)" /> なら、Example 7.3-4 より <InlineMath math="S_n \sim \mathcal{N}(n\mu, n\sigma^2)" /> なので、<InlineMath math="Z_n" /> はすべての <InlineMath math="n" /> でちょうど標準正規分布に従う。中心極限定理は、一般の分布でもこれが <InlineMath math="n \to \infty" /> の極限で成り立つことを主張する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                標準化で <InlineMath math="\sqrt{n}" /> という因子が現れることには意味があります。
            </p>

            <ContentBox type="remark" title={<span>尺度 <InlineMath math="\sqrt{n}" /> の意味</span>}>
                <p>大数の法則は <InlineMath math="S_n/n \to \mu" />、つまり <InlineMath math="S_n - n\mu" /> が <InlineMath math="n" /> よりずっと小さいことを述べます。では、ずれ <InlineMath math="S_n - n\mu" /> の大きさはどの程度でしょうか。その標準偏差は <InlineMath math="\sigma\sqrt{n}" /> なので、<InlineMath math="\sqrt{n}" /> で割れば大きさが 1 程度の量になります。<InlineMath math="n" /> で割ると 0 に潰れ（大数の法則）、<InlineMath math="\sqrt{n}" /> より小さい量で割ると発散します。<InlineMath math="\sqrt{n}" /> で割ったちょうどよい尺度で見たときに、ゆらぎの形として普遍的に正規分布が現れる、というのが中心極限定理です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中心極限定理</h2>

            <p className="leading-relaxed">
                証明は、Example 7.4-4（ポアソン分布の正規近似）と同じ方針です。標準化した和の特性関数を、Theorem 7.2-2 による 2 次のテイラー展開で評価し、それが <InlineMath math="e^{-t^2/2}" /> に収束することを示します。積の評価には、Theorem 8.2-2 の証明で使った不等式 <InlineMath math="|a^n - b^n| \le n|a - b|" />（<InlineMath math="|a|, |b| \le 1" />）を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 9.1-1 (中心極限定理)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2" />（<InlineMath math="0 < \sigma^2 < \infty" />）の i.i.d. 列とすると、<InlineMath math="Z_n = (S_n - n\mu)/(\sigma\sqrt{n})" /> は標準正規分布に分布収束する。すなわち、すべての <InlineMath math="x" /> で</p>
                <BlockMath math="\lim_{n \to \infty} P(Z_n \le x) = \Phi(x) = \int_{-\infty}^x \frac{e^{-y^2/2}}{\sqrt{2\pi}}\,dy" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_i = (X_i - \mu)/\sigma" /> とおくと、<InlineMath math="Y_i" /> は平均 0、分散 1 の i.i.d. 列で、<InlineMath math="Z_n = (Y_1 + \cdots + Y_n)/\sqrt{n}" /> である。<InlineMath math="Y_1" /> の特性関数を <InlineMath math="\varphi" /> とすると、Theorem 7.3-4 と Proposition 7.1-1 (4) より <InlineMath math="\varphi_{Z_n}(t) = \varphi(t/\sqrt{n})^n" /> であり、Theorem 7.2-2（Example 7.2-3）より</p>
                <BlockMath math="\varphi(s) = 1 - \frac{s^2}{2} + o(s^2) \quad (s \to 0)" />
                <p>である。<InlineMath math="t" /> を固定し、<InlineMath math="a_n = \varphi(t/\sqrt{n})" />、<InlineMath math="b_n = 1 - t^2/(2n)" /> とおく。<InlineMath math="n \ge t^2/2" /> なら <InlineMath math="|b_n| \le 1" /> であり、<InlineMath math="|a_n| \le 1" /> なので</p>
                <BlockMath math="|a_n^n - b_n^n| \le n|a_n - b_n| = n \cdot o\Big(\frac{t^2}{n}\Big) \to 0" />
                <p>となる。一方、微分積分学でよく知られているように <InlineMath math="b_n^n = (1 - t^2/(2n))^n \to e^{-t^2/2}" /> である。よって <InlineMath math="\varphi_{Z_n}(t) \to e^{-t^2/2}" /> がすべての <InlineMath math="t" /> で成り立つ。右辺は標準正規分布の特性関数（Proposition 7.1-2）で連続なので、レヴィの連続性定理（Theorem 7.4-1）より <InlineMath math="Z_n" /> は標準正規分布に分布収束する。<InlineMath math="\Phi" /> は連続なので、すべての <InlineMath math="x" /> で分布関数が収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も歴史の古い特別な場合は、二項分布の正規近似です。
            </p>

            <ContentBox type="corollary" title="Corollary 9.1-1 (ド・モアブル＝ラプラスの定理)">
                <p><InlineMath math="0 < p < 1" />、<InlineMath math="S_n \sim \mathrm{Bin}(n, p)" /> とすると</p>
                <BlockMath math="\frac{S_n - np}{\sqrt{np(1 - p)}} \xrightarrow{d} \mathcal{N}(0, 1)" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 4.3-3 より、<InlineMath math="\mathrm{Ber}(p)" /> の i.i.d. 列の和は <InlineMath math="\mathrm{Bin}(n, p)" /> に従う。分布収束は分布だけで決まるので、<InlineMath math="S_n" /> をこの和に置き換えてよい。<InlineMath math="\mathrm{Ber}(p)" /> の平均は <InlineMath math="p" />、分散は <InlineMath math="p(1 - p) > 0" /> なので、Theorem 9.1-1 より主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実際の近似の精度を、正確な値と比べてみます。整数値の分布を連続な正規分布で近似するときは、区間の端を 0.5 ずつ広げる<b>連続性補正</b>が有効です。
            </p>

            <ContentBox type="example" title="Example 9.1-2 (コイン 100 回で表が 45 回から 55 回)">
                <p><InlineMath math="X \sim \mathrm{Bin}(100, 1/2)" /> とすると、平均 50、標準偏差 5 である。正確な値は</p>
                <BlockMath math="P(45 \le X \le 55) = \sum_{k=45}^{55}\binom{100}{k}2^{-100} \approx 0.7287" />
                <p>である。補正なしの正規近似では <InlineMath math="\Phi(1) - \Phi(-1) \approx 0.6827" /> となり、誤差が大きい。<InlineMath math="X" /> は整数値なので <InlineMath math="P(45 \le X \le 55) = P(44.5 < X < 55.5)" /> と書き直して近似すると</p>
                <BlockMath math="\Phi(1.1) - \Phi(-1.1) \approx 0.7287" />
                <p>となり、小数第 4 位まで一致する。</p>
            </ContentBox>

            <Figure label="Figure 9.1-1" caption={<><InlineMath math="\mathrm{Bin}(100,1/2)" /> の確率質量関数。<InlineMath math="45\le k\le55" />（赤）の和は <InlineMath math="0.7287" />、連続修正をした正規近似 <InlineMath math="\Phi(1.1)-\Phi(-1.1)" /> も約 <InlineMath math="0.7287" /> である。</>}>
                <Fig9_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一様収束と応用</h2>

            <p className="leading-relaxed">
                中心極限定理は各点 <InlineMath math="x" /> ごとの収束を述べていますが、極限の分布関数 <InlineMath math="\Phi" /> が連続なので、実は収束は一様です。これにより、<InlineMath math="n" /> に依存する点 <InlineMath math="x_n" /> での確率も近似してよいことが保証されます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (ポリアの定理)">
                <p><InlineMath math="X_n \xrightarrow{d} X" /> で、<InlineMath math="X" /> の分布関数 <InlineMath math="F" /> が連続なら</p>
                <BlockMath math="\lim_{n \to \infty} \sup_{x \in \mathbb{R}} |F_n(x) - F(x)| = 0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> を自然数とする。<InlineMath math="F" /> は連続なので、中間値の定理より <InlineMath math="F(x_j) = j/k" />（<InlineMath math="j = 1, \ldots, k - 1" />）となる点 <InlineMath math="x_1 < \cdots < x_{k-1}" /> がとれる。<InlineMath math="x_0 = -\infty" />、<InlineMath math="x_k = +\infty" /> とし、そこでの値を極限で解釈する（<InlineMath math="F_n" /> も <InlineMath math="F" /> も <InlineMath math="-\infty" /> で 0、<InlineMath math="+\infty" /> で 1）。<InlineMath math="x_{j-1} \le x \le x_j" /> なら、単調性より</p>
                <BlockMath math="\begin{aligned} F_n(x) - F(x) &\le F_n(x_j) - F(x_{j-1}) \\ &= F_n(x_j) - F(x_j) + \frac{1}{k}, \\ F_n(x) - F(x) &\ge F_n(x_{j-1}) - F(x_j) \\ &= F_n(x_{j-1}) - F(x_{j-1}) - \frac{1}{k} \end{aligned}" />
                <p>である。よって <InlineMath math="\displaystyle \sup_x |F_n(x) - F(x)| \le \max_j |F_n(x_j) - F(x_j)| + 1/k" /> であり、有限個の点 <InlineMath math="x_j" /> での収束から右辺の第 1 項は 0 に収束する。<InlineMath math="k" /> は任意なので主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一様収束が保証されたので、中心極限定理を使って具体的な確率を近似できます。
            </p>

            <ContentBox type="example" title="Example 9.1-3 (サイコロ 100 回の目の和)">
                <p>公正なサイコロを 100 回投げ、目の和を <InlineMath math="S" /> とする。1 回の目の平均は <InlineMath math="7/2" />、分散は <InlineMath math="35/12" /> なので、<InlineMath math="S" /> の平均は 350、分散は <InlineMath math="100 \times 35/12 \approx 291.67" />、標準偏差は約 17.08 である。連続性補正を使うと</p>
                <BlockMath math="\begin{aligned} P(S \ge 380) &= P(S > 379.5) \\ &\approx 1 - \Phi\Big(\frac{29.5}{17.08}\Big) \approx 0.042 \end{aligned}" />
                <p>である。正確な値（畳み込みで計算）は約 0.0420 で、よく一致する。補正なしでは <InlineMath math="1 - \Phi(30/17.08) \approx 0.039" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                中心極限定理は、確率論の中で最も長い歴史をもつ定理の 1 つです。
            </p>

            <ContentBox type="remark" title="中心極限定理の普遍性と歴史">
                <p>ド・モアブル（1733 年）は、公正なコインの場合に二項係数をスターリングの公式で評価し、正規曲線による近似を発見しました。ラプラス（1812 年）はこれを一般の <InlineMath math="p" /> に拡張し、さらに一般の和についての近似を論じました。厳密な証明は、リアプノフ（1901 年）が特性関数を用いて与え、リンデベルグ（1922 年）が同分布を仮定しない最も一般的な十分条件を得ました（§9.2）。「中心極限定理」という名前は、ポリア（1920 年）が確率論における中心的な役割をもつ定理として名づけたものです。もとの分布の形によらず正規分布が現れるという普遍性が、正規分布が自然界や統計学で特別な地位を占める理由です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「中心極限定理の主張」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §9.2 では「特性関数を用いた証明」を扱います。
            </p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>標準化 <InlineMath math="Z_n = (S_n - n\mu)/(\sigma\sqrt{n})" /> は平均 0、分散 1 であり、<InlineMath math="\sqrt{n}" /> はゆらぎの大きさを表す尺度である。</li>
                    <li>中心極限定理：i.i.d. で分散が正で有限なら、<InlineMath math="Z_n" /> は標準正規分布に分布収束する。証明は特性関数の 2 次の展開とレヴィの連続性定理による。</li>
                    <li>ド・モアブル＝ラプラスの定理により二項分布は正規分布で近似でき、連続性補正で精度が大きく上がる。</li>
                    <li>極限の分布関数が連続なので、分布関数の収束は一様である（ポリアの定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
