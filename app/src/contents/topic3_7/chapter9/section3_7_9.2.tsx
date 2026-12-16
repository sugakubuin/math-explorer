import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CentralLimitTheoremProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §9.1 では i.i.d. 列の中心極限定理を証明しました。現実の誤差は、性質の異なる多数の小さな要因の和であることが多く、同分布の仮定は強すぎます。この節では、証明で使った評価を補題として整理し、同分布を仮定しないリンデベルグの中心極限定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">証明のための補題</h2>

            <p className="leading-relaxed">
                独立和の特性関数は積になるので、2 つの積の差を評価する必要があります。各因子が絶対値 1 以下なら、差は因子ごとの差の和で抑えられます。
            </p>

            <ContentBox type="lemma" title="Lemma 9.2-1 (積の差の評価)">
                <p>複素数 <InlineMath math="a_1, \ldots, a_n, b_1, \ldots, b_n" /> がすべて絶対値 1 以下なら</p>
                <BlockMath math="\Big|\prod_{k=1}^n a_k - \prod_{k=1}^n b_k\Big| \le \sum_{k=1}^n |a_k - b_k|" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> では等号が成り立つ。<InlineMath math="n - 1" /> で成り立つとし、<InlineMath math="\displaystyle A = \prod_{k=1}^{n-1} a_k" />、<InlineMath math="\displaystyle B = \prod_{k=1}^{n-1} b_k" /> とおくと、<InlineMath math="|A|, |B| \le 1" /> なので</p>
                <BlockMath math="\begin{aligned} |Aa_n - Bb_n| &\le |A||a_n - b_n| + |b_n||A - B| \\ &\le |a_n - b_n| + \sum_{k=1}^{n-1}|a_k - b_k| \end{aligned}" />
                <p>となり、<InlineMath math="n" /> でも成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §9.1 で「よく知られている」とした <InlineMath math="(1 - t^2/(2n))^n \to e^{-t^2/2}" /> を、複素数の場合も含めて Lemma 9.2-1 から導きます。
            </p>

            <ContentBox type="lemma" title="Lemma 9.2-2 (指数関数の極限表示)">
                <p>複素数列 <InlineMath math="c_n" /> が <InlineMath math="c" /> に収束するなら</p>
                <BlockMath math="\lim_{n \to \infty}\Big(1 + \frac{c_n}{n}\Big)^n = e^c" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(c_n)" /> は有界なので、<InlineMath math="|c_n| \le M" /> とする。<InlineMath math="n \ge M" /> なら <InlineMath math="|1 + c_n/n| \le 1 + M/n" />、<InlineMath math="|e^{c_n/n}| \le e^{M/n}" /> である。両者を <InlineMath math="e^{M/n}" /> で割ったものは絶対値 1 以下なので、Lemma 9.2-1（すべての因子が等しい場合）を適用すると</p>
                <BlockMath math="\begin{aligned} &\Big|\Big(1 + \frac{c_n}{n}\Big)^n - e^{c_n}\Big| \\ &\le e^{M} \cdot n\Big|1 + \frac{c_n}{n} - e^{c_n/n}\Big| \end{aligned}" />
                <p>となる。<InlineMath math="|z| \le 1" /> のとき <InlineMath math="\displaystyle |e^z - 1 - z| \le \sum_{k \ge 2}|z|^k/k! \le |z|^2" /> なので、右辺は <InlineMath math="e^M n \cdot M^2/n^2 = e^M M^2/n" /> 以下で 0 に収束する。<InlineMath math="e^{c_n} \to e^c" /> と合わせて主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Lemma 9.2-2 は、<InlineMath math="1/n" /> より速く小さくなる項が極限に影響しないことを述べています。
            </p>

            <ContentBox type="example" title="Example 9.2-1 (高次の項の影響)">
                <p>実数 <InlineMath math="t" /> を固定し</p>
                <BlockMath math="a_n = \Big(1 - \frac{t^2}{2n} + \frac{it^3}{n^{3/2}}\Big)^n" />
                <p>を考える。<InlineMath math="c_n = -t^2/2 + it^3/\sqrt{n}" /> とおくと、括弧の中は <InlineMath math="1 + c_n/n" /> であり、<InlineMath math="c_n \to -t^2/2" /> である。よって Lemma 9.2-2 より <InlineMath math="a_n \to e^{-t^2/2}" /> である。3 次の項 <InlineMath math="it^3/n^{3/2}" /> は <InlineMath math="n" /> 倍しても 0 に収束するので、極限に影響しない。これが、中心極限定理で 3 次以上のモーメントが極限に現れない理由である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リンデベルグの中心極限定理</h2>

            <p className="leading-relaxed">
                同分布でない場合に必要なのは、和の中で特定の項が大きな割合を占めないことです。これを定量化したのがリンデベルグ条件です。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (リンデベルグの中心極限定理)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を独立な確率変数列で、<InlineMath math="E[X_k] = 0" />、<InlineMath math="\sigma_k^2 = E[X_k^2] < \infty" /> とする。<InlineMath math="s_n^2 = \sigma_1^2 + \cdots + \sigma_n^2 > 0" /> とおき、すべての <InlineMath math="\varepsilon > 0" /> について<b>リンデベルグ条件</b></p>
                <BlockMath math="\lim_{n \to \infty}\frac{1}{s_n^2}\sum_{k=1}^n E\big[X_k^2 ; |X_k| > \varepsilon s_n\big] = 0" />
                <p>が成り立つとする（<InlineMath math="E[Y ; A] = E[Y\mathbf{1}_A]" />）。このとき <InlineMath math="S_n/s_n" /> は標準正規分布に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t" /> を固定する。<InlineMath math="\varphi_k" /> を <InlineMath math="X_k" /> の特性関数とすると、Theorem 7.3-4 と Proposition 7.1-1 (4) より <InlineMath math="\displaystyle \varphi_{S_n/s_n}(t) = \prod_{k=1}^n \varphi_k(t/s_n)" /> である。</p>
                <p className="mt-4"><b>手順 1（各項の最大分散が小さい）</b> 任意の <InlineMath math="\varepsilon > 0" /> について</p>
                <BlockMath math="\frac{\sigma_k^2}{s_n^2} \le \varepsilon^2 + \frac{E[X_k^2 ; |X_k| > \varepsilon s_n]}{s_n^2}" />
                <p>なので、リンデベルグ条件より <InlineMath math="\displaystyle \max_{k \le n}\sigma_k^2/s_n^2 \to 0" /> である。</p>
                <p className="mt-4"><b>手順 2（各因子の 2 次近似）</b> <InlineMath math="b_k = 1 - \sigma_k^2t^2/(2s_n^2)" /> とおく。手順 1 より、<InlineMath math="n" /> が大きければすべての <InlineMath math="k \le n" /> で <InlineMath math="0 \le b_k \le 1" /> である。Lemma 7.2-1（<InlineMath math="n = 2" />）で <InlineMath math="x = tX_k/s_n" /> とおいて期待値をとると、<InlineMath math="E[X_k] = 0" /> より</p>
                <BlockMath math="\begin{aligned} &|\varphi_k(t/s_n) - b_k| \\ &\le E\Big[\min\Big(\frac{|tX_k|^3}{6s_n^3}, \frac{t^2X_k^2}{s_n^2}\Big)\Big] \end{aligned}" />
                <p>である。事象 <InlineMath math="\{|X_k| \le \varepsilon s_n\}" /> では最初の項、その補集合では 2 番目の項を使うと</p>
                <BlockMath math="\begin{aligned} &|\varphi_k(t/s_n) - b_k| \\ &\le \frac{\varepsilon|t|^3\sigma_k^2}{6s_n^2} + \frac{t^2E[X_k^2 ; |X_k| > \varepsilon s_n]}{s_n^2} \end{aligned}" />
                <p>となる。</p>
                <p className="mt-4"><b>手順 3（積の評価）</b> Lemma 9.2-1 を使い、手順 2 の評価を <InlineMath math="k" /> について足すと</p>
                <BlockMath math="\begin{aligned} &\Big|\prod_{k=1}^n \varphi_k(t/s_n) - \prod_{k=1}^n b_k\Big| \\ &\le \frac{\varepsilon|t|^3}{6} + \frac{t^2}{s_n^2}\sum_{k=1}^n E[X_k^2 ; |X_k| > \varepsilon s_n] \end{aligned}" />
                <p>である。リンデベルグ条件より第 2 項は 0 に収束し、<InlineMath math="\varepsilon" /> は任意なので、左辺は 0 に収束する。</p>
                <p className="mt-4"><b>手順 4（<InlineMath math="\prod b_k" /> の極限）</b> 再び Lemma 9.2-1 と、<InlineMath math="|e^{-x} - 1 + x| \le x^2/2" />（<InlineMath math="x \ge 0" />）を使うと</p>
                <BlockMath math="\begin{aligned} &\Big|\prod_{k=1}^n b_k - e^{-t^2/2}\Big| \le \sum_{k=1}^n \frac{t^4\sigma_k^4}{8s_n^4} \\ &\le \frac{t^4}{8}\max_{k \le n}\frac{\sigma_k^2}{s_n^2} \to 0 \end{aligned}" />
                <p>となる（<InlineMath math="\displaystyle e^{-t^2/2} = \prod_k e^{-\sigma_k^2t^2/(2s_n^2)}" /> と書き、<InlineMath math="\displaystyle \sum_k \sigma_k^2/s_n^2 = 1" /> を使った）。</p>
                <p className="mt-4">手順 3 と手順 4 より、すべての <InlineMath math="t" /> で <InlineMath math="\varphi_{S_n/s_n}(t) \to e^{-t^2/2}" /> であり、レヴィの連続性定理（Theorem 7.4-1）より主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                i.i.d. の場合は <InlineMath math="s_n^2 = n\sigma^2" /> で、<InlineMath math="E[X_1^2 ; |X_1| > \varepsilon\sigma\sqrt{n}] \to 0" />（優収束定理）からリンデベルグ条件が成り立つので、Theorem 9.1-1 は Theorem 9.2-1 に含まれます。リンデベルグ条件は確かめにくいことがあるので、3 次モーメントを使った十分条件がよく使われます。
            </p>

            <ContentBox type="corollary" title="Corollary 9.2-1 (リアプノフの中心極限定理)">
                <p>Theorem 9.2-1 の設定で、<InlineMath math="E|X_k|^3 < \infty" /> かつ<b>リアプノフ条件</b></p>
                <BlockMath math="\lim_{n \to \infty}\frac{1}{s_n^3}\sum_{k=1}^n E|X_k|^3 = 0" />
                <p>が成り立てば、<InlineMath math="S_n/s_n" /> は標準正規分布に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>事象 <InlineMath math="\{|X_k| > \varepsilon s_n\}" /> では <InlineMath math="X_k^2 \le |X_k|^3/(\varepsilon s_n)" /> なので</p>
                <BlockMath math="\begin{aligned} &\frac{1}{s_n^2}\sum_{k=1}^n E[X_k^2 ; |X_k| > \varepsilon s_n] \\ &\le \frac{1}{\varepsilon s_n^3}\sum_{k=1}^n E|X_k|^3 \to 0 \end{aligned}" />
                <p>であり、リンデベルグ条件が成り立つ。Theorem 9.2-1 より主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                同分布でない典型例として、成功確率が少しずつ下がっていく試行を考えます。
            </p>

            <ContentBox type="example" title="Example 9.2-2 (成功確率が 1/k の試行)">
                <p><InlineMath math="Y_k \sim \mathrm{Ber}(1/k)" /> を独立とし、<InlineMath math="X_k = Y_k - 1/k" /> とおく。<InlineMath math="\sigma_k^2 = (1/k)(1 - 1/k)" /> なので</p>
                <BlockMath math="s_n^2 = \sum_{k=1}^n \frac{1}{k} - \sum_{k=1}^n \frac{1}{k^2} \sim \log n" />
                <p>である。<InlineMath math="|X_k| \le 1" /> より <InlineMath math="E|X_k|^3 \le E[X_k^2] = \sigma_k^2" /> なので</p>
                <BlockMath math="\frac{1}{s_n^3}\sum_{k=1}^n E|X_k|^3 \le \frac{s_n^2}{s_n^3} = \frac{1}{s_n} \to 0" />
                <p>となり、リアプノフ条件が成り立つ。よって <InlineMath math="\displaystyle (\sum_{k \le n}Y_k - \sum_{k \le n}1/k)/s_n" /> は標準正規分布に分布収束する。<InlineMath math="\displaystyle \sum_k Y_k" /> は、ランダムな順列の巡回の個数や、i.i.d. 列の記録更新の回数と同じ分布をもつことが知られており、それらが平均 <InlineMath math="\log n" />、標準偏差 <InlineMath math="\sqrt{\log n}" /> 程度でほぼ正規分布に従うことがわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">証明の仕組みの確認</h2>

            <p className="leading-relaxed">
                特性関数が具体的に求まる場合には、展開を直接計算して、証明の仕組みを確かめることができます。
            </p>

            <ContentBox type="example" title="Example 9.2-3 (指数分布の和)">
                <p><InlineMath math="X_i \sim \mathrm{Exp}(1)" /> を i.i.d. とする。平均と分散はどちらも 1 であり、<InlineMath math="X_1" /> の特性関数は <InlineMath math="1/(1 - it)" /> である（Example 7.1-2）。よって <InlineMath math="Z_n = (S_n - n)/\sqrt{n}" /> の特性関数は</p>
                <BlockMath math="\varphi_{Z_n}(t) = e^{-it\sqrt{n}}\Big(1 - \frac{it}{\sqrt{n}}\Big)^{-n}" />
                <p>である。<InlineMath math="|z| < 1" /> での主枝の対数 <InlineMath math="\log(1 - z) = -z - z^2/2 - z^3/3 - \cdots" /> を <InlineMath math="z = it/\sqrt{n}" /> に使うと</p>
                <BlockMath math="\begin{aligned} \log\varphi_{Z_n}(t) &= -it\sqrt{n} + n\Big(\frac{it}{\sqrt{n}} - \frac{t^2}{2n} + O(n^{-3/2})\Big) \\ &= -\frac{t^2}{2} + O(n^{-1/2}) \end{aligned}" />
                <p>となり、<InlineMath math="\varphi_{Z_n}(t) \to e^{-t^2/2}" /> が確かめられる。<InlineMath math="1/\sqrt{n}" /> の速さで消える誤差項 <InlineMath math="-it^3/(3\sqrt{n})" /> は、分布の歪みを表しており、§9.4 で扱う収束の速さに対応している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                中心極限定理には、分散が有限であるという仮定が欠かせません。
            </p>

            <ContentBox type="remark" title="分散が無限大の場合と安定分布">
                <p>分散が無限大の場合には、中心極限定理は成り立ちません。たとえば、コーシー分布の i.i.d. 列では、Example 7.3-5 で見たように、標本平均 <InlineMath math="S_n/n" /> は <InlineMath math="n" /> によらずもとのコーシー分布に従います。つまり、<InlineMath math="\sqrt{n}" /> ではなく <InlineMath math="n" /> で割ったときに非自明な極限が現れ、その極限は正規分布ではありません。一般に、分布の裾が <InlineMath math="|x|^{-\alpha}" />（<InlineMath math="0 < \alpha < 2" />）のように重い場合、和を <InlineMath math="n^{1/\alpha}" /> で割ったものは<b>安定分布</b>と呼ばれる分布族に収束します。正規分布は <InlineMath math="\alpha = 2" /> の安定分布です。この理論はより進んだ確率論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「特性関数を用いた証明」を学びました。大切な点を次に整理します。続く §9.3 では「正規近似と応用」に進みます。
            </p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>絶対値 1 以下の複素数の積の差は、因子ごとの差の和で抑えられる（Lemma 9.2-1）。これから <InlineMath math="(1 + c_n/n)^n \to e^c" /> が従う。</li>
                    <li>リンデベルグの中心極限定理：独立で平均 0 の列がリンデベルグ条件を満たせば、<InlineMath math="S_n/s_n" /> は標準正規分布に分布収束する。</li>
                    <li>3 次モーメントについてのリアプノフ条件は、リンデベルグ条件の扱いやすい十分条件である。</li>
                    <li>分散が無限大のときは中心極限定理が成り立たず、極限は安定分布になりうる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
