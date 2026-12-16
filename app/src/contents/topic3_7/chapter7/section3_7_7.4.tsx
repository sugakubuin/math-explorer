import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_4_1 } from '../figures/Figures';

export default function LevysContinuityTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                一意性定理は、特性関数が分布を決めることを述べていました。この節では、さらに強く、特性関数の各点収束が分布収束と同値であることを示します。これがレヴィの連続性定理で、分布収束を示す問題を、特性関数という具体的な関数の極限計算に帰着させます。証明の準備として、確率の質量が無限遠に逃げないことを表すタイトネスと、分布関数の列から収束部分列を取り出すヘリーの選択定理を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">タイトネスとヘリーの選択定理</h2>

            <p className="leading-relaxed">
                分布関数の列が収束しても、極限が分布関数になるとは限りません。たとえば定数 <InlineMath math="n" /> の分布関数は各点で 0 に収束し、確率の質量がすべて <InlineMath math="+\infty" /> に逃げてしまいます。これを防ぐ条件がタイトネスです。
            </p>

            <ContentBox type="definition" title="Definition 7.4-1 (タイトネス)">
                <p>確率変数の族 <InlineMath math="\{X_i\}_{i \in I}" /> が<b>タイト（tight、緊密）</b>であるとは、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="M > 0" /> があって</p>
                <BlockMath math="\sup_{i \in I} P(|X_i| > M) < \varepsilon" />
                <p>となることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (タイトな族とタイトでない族)">
                <p>(1) <InlineMath math="X_n \sim \mathcal{N}(0, 1/n)" /> なら、チェビシェフの不等式より <InlineMath math="P(|X_n| > M) \le 1/(nM^2) \le 1/M^2" /> なので、<InlineMath math="M" /> を大きくとればすべての <InlineMath math="n" /> について一様に小さくでき、タイトである。一般に、<InlineMath math="\displaystyle \sup_n E[X_n^2] < \infty" /> ならタイトである。</p>
                <p>(2) <InlineMath math="X_n = n" />（定数）なら、どんな <InlineMath math="M" /> に対しても <InlineMath math="n > M" /> で <InlineMath math="P(|X_n| > M) = 1" /> なので、タイトでない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                タイトネスを仮定しなければ、極限は分布関数にならないかもしれませんが、少なくとも単調で右連続な関数への収束部分列は常に取り出せます。証明は、有理数での値に対角線論法を使う、解析学でおなじみの議論です。
            </p>

            <ContentBox type="lemma" title="Lemma 7.4-1 (ヘリーの選択定理)">
                <p>分布関数の任意の列 <InlineMath math="(F_n)" /> に対して、部分列 <InlineMath math="(F_{n_k})" /> と、単調非減少で右連続な関数 <InlineMath math="G : \mathbb{R} \to [0, 1]" /> が存在して、<InlineMath math="G" /> のすべての連続点 <InlineMath math="x" /> で <InlineMath math="F_{n_k}(x) \to G(x)" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有理数を <InlineMath math="q_1, q_2, \ldots" /> と並べる。<InlineMath math="(F_n(q_1))" /> は <InlineMath math="[0, 1]" /> の有界数列なので収束部分列をもち、その中で <InlineMath math="(F_n(q_2))" /> が収束する部分列をとり、以下同様に続ける。対角線に並ぶ項をとった部分列 <InlineMath math="(n_k)" /> では、すべての有理数 <InlineMath math="q" /> について <InlineMath math="F_{n_k}(q)" /> がある値 <InlineMath math="H(q) \in [0, 1]" /> に収束する。<InlineMath math="H" /> は単調非減少である。</p>
                <p><InlineMath math="G(x) = \inf\{H(q) : q \in \mathbb{Q},\ q > x\}" /> とおくと、<InlineMath math="G" /> は単調非減少である。右連続性：<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="H(q) < G(x) + \varepsilon" /> となる有理数 <InlineMath math="q > x" /> があり、<InlineMath math="x < y < q" /> なら <InlineMath math="G(y) \le H(q) < G(x) + \varepsilon" /> である。</p>
                <p>収束：<InlineMath math="x" /> を <InlineMath math="G" /> の連続点とする。有理数 <InlineMath math="s > x" /> について <InlineMath math="F_{n_k}(x) \le F_{n_k}(s) \to H(s)" /> なので、<InlineMath math="s" /> について下限をとり <InlineMath math="\displaystyle \limsup_k F_{n_k}(x) \le G(x)" /> である。また <InlineMath math="y < r < x" />（<InlineMath math="r" /> は有理数）なら <InlineMath math="G(y) \le H(r)" /> で、<InlineMath math="\displaystyle H(r) = \lim_k F_{n_k}(r) \le \liminf_k F_{n_k}(x)" /> である。<InlineMath math="y \uparrow x" /> とすると、<InlineMath math="x" /> での連続性より <InlineMath math="\displaystyle G(x) \le \liminf_k F_{n_k}(x)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                タイトネスがあれば、ヘリーの選択定理の極限は分布関数になります。
            </p>

            <ContentBox type="lemma" title="Lemma 7.4-2 (タイトな列の収束部分列)">
                <p><InlineMath math="\{X_n\}" /> がタイトなら、Lemma 7.4-1 の <InlineMath math="G" /> は分布関数であり、<InlineMath math="G" /> を分布関数とする確率変数 <InlineMath math="Y" /> について <InlineMath math="X_{n_k} \xrightarrow{d} Y" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> に対して、すべての <InlineMath math="n" /> で <InlineMath math="P(|X_n| > M) < \varepsilon" /> となる <InlineMath math="M" /> をとる。<InlineMath math="G" /> の不連続点は高々可算個なので、<InlineMath math="x > M" /> と <InlineMath math="-x" /> がともに <InlineMath math="G" /> の連続点となる <InlineMath math="x" /> がとれる。<InlineMath math="F_{n_k}(x) \ge 1 - \varepsilon" />、<InlineMath math="F_{n_k}(-x) \le \varepsilon" /> なので、極限をとると <InlineMath math="G(x) \ge 1 - \varepsilon" />、<InlineMath math="G(-x) \le \varepsilon" /> である。<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="G(+\infty) = 1" />、<InlineMath math="G(-\infty) = 0" /> となる。<InlineMath math="G" /> は単調非減少で右連続なので、分布関数の特徴づけ（Theorem 2.2-3）により、<InlineMath math="G" /> を分布関数とする確率変数 <InlineMath math="Y" /> が存在する。<InlineMath math="G" /> の連続点での収束は Lemma 7.4-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                タイトネスを特性関数から確かめるための不等式を用意します。原点の近くでの <InlineMath math="1 - \varphi" /> の大きさが、裾の確率を抑えます。
            </p>

            <ContentBox type="lemma" title="Lemma 7.4-3 (切断不等式)">
                <p>確率変数 <InlineMath math="X" /> の特性関数を <InlineMath math="\varphi" /> とすると、<InlineMath math="u > 0" /> について</p>
                <BlockMath math="P\Big(|X| \ge \frac{2}{u}\Big) \le \frac{1}{u}\int_{-u}^u \big(1 - \varphi(t)\big)\,dt" />
                <p>が成り立つ（右辺は実数である）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \ne 0" /> について <InlineMath math="\displaystyle \frac{1}{u}\int_{-u}^u (1 - e^{itx})\,dt = 2 - \frac{2\sin ux}{ux}" /> であり、<InlineMath math="x = 0" /> では両辺を 0 とする。被積分関数は有界なので、フビニの定理より</p>
                <BlockMath math="\frac{1}{u}\int_{-u}^u (1 - \varphi(t))\,dt = E\Big[2\Big(1 - \frac{\sin uX}{uX}\Big)\Big]" />
                <p>となる。<InlineMath math="|\sin y| \le |y|" /> より被積分関数は非負であり、<InlineMath math="|uX| \ge 2" /> なら <InlineMath math="|\sin uX / (uX)| \le 1/2" /> なので被積分関数は 1 以上である。よって右辺は <InlineMath math="P(|uX| \ge 2)" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レヴィの連続性定理</h2>

            <p className="leading-relaxed">
                以上の準備のもとで、この章の主定理を証明します。後半の主張では、極限関数 <InlineMath math="\psi" /> があらかじめ特性関数であることを仮定せず、原点での連続性だけから、それが特性関数であることまで結論します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (レヴィの連続性定理)">
                <p>確率変数 <InlineMath math="X_n" /> の特性関数を <InlineMath math="\varphi_n" /> とする。</p>
                <p>(1) <InlineMath math="X_n \xrightarrow{d} X" /> なら、すべての <InlineMath math="t" /> で <InlineMath math="\varphi_n(t) \to \varphi_X(t)" /> である。</p>
                <p>(2) すべての <InlineMath math="t" /> で <InlineMath math="\varphi_n(t)" /> がある <InlineMath math="\psi(t)" /> に収束し、<InlineMath math="\psi" /> が <InlineMath math="t = 0" /> で連続なら、<InlineMath math="\psi" /> はある確率変数 <InlineMath math="X" /> の特性関数であり、<InlineMath math="X_n \xrightarrow{d} X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\cos tx" /> と <InlineMath math="\sin tx" /> は <InlineMath math="x" /> の有界連続関数なので、Theorem 6.4-3 より実部と虚部がそれぞれ収束する。</p>
                <p>(2) まずタイトネスを示す。<InlineMath math="\psi(0) = \lim \varphi_n(0) = 1" /> で <InlineMath math="\psi" /> は 0 で連続なので、<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="|t| \le u" /> で <InlineMath math="|1 - \psi(t)| < \varepsilon/2" /> となる <InlineMath math="u > 0" /> がある。<InlineMath math="|1 - \varphi_n| \le 2" /> なので、優収束定理より</p>
                <BlockMath math="\frac{1}{u}\int_{-u}^u (1 - \varphi_n(t))\,dt \to \frac{1}{u}\int_{-u}^u (1 - \psi(t))\,dt" />
                <p>であり、右辺の絶対値は <InlineMath math="\varepsilon" /> 以下である。よってある <InlineMath math="N" /> 以降の <InlineMath math="n" /> で左辺は <InlineMath math="2\varepsilon" /> 未満となり、Lemma 7.4-3 より <InlineMath math="P(|X_n| \ge 2/u) < 2\varepsilon" /> である。残りの有限個の <InlineMath math="n" /> についても <InlineMath math="M" /> を大きくとれば同様なので、<InlineMath math="\{X_n\}" /> はタイトである。</p>
                <p>次に極限を同定する。Lemma 7.4-2 より、ある部分列が分布収束し、その極限 <InlineMath math="X" /> の特性関数は (1) より <InlineMath math="\psi" /> である。とくに <InlineMath math="\psi" /> は特性関数である。同じ議論を任意の部分列に適用すると、任意の部分列はさらに分布収束する部分列をもち、その極限の特性関数はつねに <InlineMath math="\psi" /> で、一意性定理（Theorem 7.3-2）により極限の分布は <InlineMath math="X" /> の分布に等しい。</p>
                <p>最後に、<InlineMath math="X_n \xrightarrow{d} X" /> でないと仮定すると、<InlineMath math="F_X" /> のある連続点 <InlineMath math="x" />、<InlineMath math="\delta > 0" /> と部分列 <InlineMath math="(n')" /> で <InlineMath math="|F_{n'}(x) - F_X(x)| \ge \delta" /> となるものがある。しかし前段落より、そのさらなる部分列は <InlineMath math="X" /> に分布収束し、<InlineMath math="F_{n''}(x) \to F_X(x)" /> となって矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                連続性定理を使うと、§2.3 のポアソンの少数の法則（Theorem 2.3-1）が特性関数の計算だけで示せます。計算には、複素数 <InlineMath math="z" /> についても <InlineMath math="(1 + z/n)^n \to e^z" /> が成り立つことを使います（<InlineMath math="|a^n - b^n| \le n|a - b|\max(|a|, |b|)^{n-1}" /> を <InlineMath math="a = 1 + z/n" />、<InlineMath math="b = e^{z/n}" /> に適用すると、差は <InlineMath math="|z|^2e^{2|z|}/n" /> 以下になります）。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (二項分布からポアソン分布へ)">
                <p><InlineMath math="X_n \sim \mathrm{Bin}(n, \lambda/n)" /> とする。Example 7.1-1 より</p>
                <BlockMath math="\varphi_n(t) = \Big(1 + \frac{\lambda(e^{it} - 1)}{n}\Big)^n \to e^{\lambda(e^{it} - 1)}" />
                <p>である。右辺は <InlineMath math="\mathrm{Po}(\lambda)" /> の特性関数で連続なので、Theorem 7.4-1 (2) より <InlineMath math="X_n \xrightarrow{d} \mathrm{Po}(\lambda)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-3 (極限が原点で不連続な場合)">
                <p><InlineMath math="X_n \sim \mathcal{N}(0, n)" /> とすると <InlineMath math="\varphi_n(t) = e^{-nt^2/2}" /> であり、<InlineMath math="t \ne 0" /> では 0 に、<InlineMath math="t = 0" /> では 1 に収束する。極限関数は原点で不連続なので、Theorem 7.4-1 (2) は適用できない。実際、<InlineMath math="P(|X_n| \le M) = P(|Z| \le M/\sqrt{n}) \to 0" />（<InlineMath math="Z \sim \mathcal{N}(0,1)" />）なので <InlineMath math="\{X_n\}" /> はタイトでなく、分布関数はすべての点で <InlineMath math="1/2" /> に収束して、極限は分布関数にならない。確率の質量が両側の無限遠に逃げている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続性定理の応用</h2>

            <p className="leading-relaxed">
                中心極限定理の特別な場合を、連続性定理で証明してみます。テイラー展開の剰余評価（Lemma 7.2-1）が鍵になります。
            </p>

            <ContentBox type="example" title="Example 7.4-4 (ポアソン分布の正規近似)">
                <p><InlineMath math="X_\lambda \sim \mathrm{Po}(\lambda)" /> とし、<InlineMath math="Y_\lambda = (X_\lambda - \lambda)/\sqrt{\lambda}" /> とする。Proposition 7.1-1 (4) より、<InlineMath math="s = t/\sqrt{\lambda}" /> として</p>
                <BlockMath math="\varphi_{Y_\lambda}(t) = \exp\big(\lambda(e^{is} - 1) - it\sqrt{\lambda}\big)" />
                <p>である。Lemma 7.2-1（<InlineMath math="n = 2" />）より <InlineMath math="e^{is} - 1 = is - s^2/2 + R" />、<InlineMath math="|R| \le |s|^3/6" /> と書けるので</p>
                <BlockMath math="\lambda(e^{is} - 1) - it\sqrt{\lambda} = -\frac{t^2}{2} + \lambda R, \quad |\lambda R| \le \frac{|t|^3}{6\sqrt{\lambda}}" />
                <p>となる。よって <InlineMath math="\lambda \to \infty" /> のとき <InlineMath math="\varphi_{Y_\lambda}(t) \to e^{-t^2/2}" /> であり、Theorem 7.4-1 (2)（<InlineMath math="\lambda" /> を任意の列に沿って <InlineMath math="\infty" /> に近づける）と Proposition 7.1-2 より <InlineMath math="Y_\lambda \xrightarrow{d} \mathcal{N}(0, 1)" /> である。平均の大きいポアソン分布は、正規分布で近似できる。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>ポアソン分布 <InlineMath math="\mathrm{Po}(16)" /> の確率質量関数と、正規分布 <InlineMath math="N(16,16)" /> の密度（赤）。<InlineMath math="\lambda" /> が大きいとき、よく近似できる。</>}>
                <Fig7_4_1 />
            </Figure>

            <p className="leading-relaxed">
                この例の議論を一般の i.i.d. 和に広げたものが、第 9 章の中心極限定理です。
            </p>

            <ContentBox type="remark" title="連続性定理の役割と多次元への拡張">
                <p>連続性定理は、この後の 2 つの極限定理の証明の道具になります。§8.2 のヒンチンの弱大数の法則では標本平均の特性関数が <InlineMath math="e^{i\mu t}" /> に収束することを、§9.1 の中心極限定理では標準化した和の特性関数が <InlineMath math="e^{-t^2/2}" /> に収束することを示し、連続性定理で分布収束に翻訳します。確率ベクトルについても、特性関数 <InlineMath math="E[e^{i\langle t, X\rangle}]" /> について同じ定理が成り立ち、すべての 1 次結合 <InlineMath math="\langle t, X_n\rangle" /> の分布収束に帰着させるクラメール＝ウォルドの方法とあわせて、より進んだ確率論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「連続性定理（レヴィの定理）」を学びました。大切な点を次に整理します。続く §7.5 では「確率母関数」に進みます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>タイトネスは確率の質量が無限遠に逃げないという条件である。ヘリーの選択定理により、タイトな列は分布収束する部分列をもつ。</li>
                    <li>切断不等式 <InlineMath math="\displaystyle P(|X| \ge 2/u) \le \frac{1}{u}\int_{-u}^u(1 - \varphi)\,dt" /> により、特性関数の原点近くの振る舞いからタイトネスがわかる。</li>
                    <li>レヴィの連続性定理：分布収束は特性関数の各点収束と同値であり、極限関数が原点で連続ならそれは特性関数である。</li>
                    <li>応用として、二項分布のポアソン近似と、ポアソン分布の正規近似が特性関数の計算で示される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
