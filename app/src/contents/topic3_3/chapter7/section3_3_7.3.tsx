import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RadonNikodymTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                非負値可測関数 <InlineMath math="f" /> があれば、<InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> によって新しい測度が作れます（Corollary 3.3-3）。この節では逆に、与えられた測度 <InlineMath math="\nu" /> がいつこのような密度 <InlineMath math="f" /> をもつかを調べます。明らかな必要条件は「<InlineMath math="\mu" /> で測って <InlineMath math="0" /> の集合は <InlineMath math="\nu" /> でも <InlineMath math="0" />」であり、<InlineMath math="\sigma" />-有限性のもとでこれが十分条件でもあることが、ラドン＝ニコディムの定理です。以下、<InlineMath math="(X, \mathcal{A})" /> を可測空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測度の絶対連続性</h2>

            <p className="leading-relaxed">
                <InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> ならば、<InlineMath math="\mu(E) = 0" /> のとき <InlineMath math="\nu(E) = 0" /> です（Proposition 3.2-1）。この性質に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (測度の絶対連続性)">
                <p><InlineMath math="(X, \mathcal{A})" /> 上の測度 <InlineMath math="\mu, \nu" /> について、<InlineMath math="\mu(E) = 0" /> ならば <InlineMath math="\nu(E) = 0" /> となるとき、<InlineMath math="\nu" /> は <InlineMath math="\mu" /> に関して<b>絶対連続（absolutely continuous）</b>であるといい、<InlineMath math="\nu \ll \mu" /> と書く。符号付き測度 <InlineMath math="\nu" /> については、<InlineMath math="|\nu| \ll \mu" /> のとき <InlineMath math="\nu \ll \mu" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (絶対連続性の判定)">
                <p>(1) 非負値可測関数 <InlineMath math="f" /> による <InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> は、<InlineMath math="\mu(E) = 0" /> ならば零集合上の積分として <InlineMath math="\nu(E) = 0" /> なので（Proposition 3.2-1）、<InlineMath math="\nu \ll \mu" /> である。</p>
                <p>(2) <InlineMath math="\mathbb{R}" /> 上のディラック測度 <InlineMath math="\delta_0" /> は、<InlineMath math="\lambda(\{0\}) = 0" /> だが <InlineMath math="\delta_0(\{0\}) = 1" /> なので、ルベーグ測度 <InlineMath math="\lambda" /> に関して絶対連続でない。実際 <InlineMath math="\delta_0 \perp \lambda" /> である（Example 7.2-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                「絶対連続」という名前は、§6.2 の関数の絶対連続性や積分の絶対連続性（Proposition 6.2-2）と同じ <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 型の条件と同値であることに由来します。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 7.3-1 (<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による特徴づけ)</span>}>
                <p><InlineMath math="\mu" /> を測度、<InlineMath math="\nu" /> を有限測度とする。<InlineMath math="\nu \ll \mu" /> であることと、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="\mu(E) < \delta" /> ならば <InlineMath math="\nu(E) < \varepsilon" /> となることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>条件が成り立つとする。<InlineMath math="\mu(E) = 0" /> ならば、すべての <InlineMath math="\delta > 0" /> について <InlineMath math="\mu(E) < \delta" /> なので、すべての <InlineMath math="\varepsilon > 0" /> について <InlineMath math="\nu(E) < \varepsilon" />、すなわち <InlineMath math="\nu(E) = 0" /> である。</p>
                <p>逆に <InlineMath math="\nu \ll \mu" /> で条件が成り立たないとすると、ある <InlineMath math="\varepsilon > 0" /> と集合 <InlineMath math="E_n" /> で <InlineMath math="\mu(E_n) < 2^{-n}" />、<InlineMath math="\nu(E_n) \ge \varepsilon" /> となるものがある。<InlineMath math="\displaystyle G_k = \bigcup_{n \ge k} E_n" />、<InlineMath math="\displaystyle F = \bigcap_k G_k" /> とおくと</p>
                <BlockMath math="\mu(F) \le \mu(G_k) \le \sum_{n \ge k} 2^{-n} = 2^{1-k} \to 0" />
                <p>なので <InlineMath math="\mu(F) = 0" /> である。一方 <InlineMath math="G_k" /> は減少列で <InlineMath math="\nu(G_k) \ge \nu(E_k) \ge \varepsilon" /> であり、<InlineMath math="\nu" /> は有限なので、測度の連続性（Theorem 1.2-1）より <InlineMath math="\displaystyle \nu(F) = \lim_k \nu(G_k) \ge \varepsilon" /> である。これは <InlineMath math="\nu \ll \mu" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明では、減少列の連続性に <InlineMath math="\nu" /> の有限性を使いました。この仮定は外せません。
            </p>

            <ContentBox type="example" title="Example 7.3-2 (有限性が必要な例)">
                <p><InlineMath math="\mathbb{R}" /> 上で <InlineMath math="\displaystyle \nu(E) = \int_E x^2 \, d\lambda" /> とすると、Example 7.3-1 より <InlineMath math="\nu \ll \lambda" /> であるが、<InlineMath math="\nu(\mathbb{R}) = \infty" /> である。<InlineMath math="E_n = [n, n + 1/n]" /> とすると <InlineMath math="\lambda(E_n) = 1/n \to 0" /> であるが、<InlineMath math="E_n" /> 上で <InlineMath math="x^2 \ge n^2" /> なので</p>
                <BlockMath math="\nu(E_n) \ge n^2 \cdot \frac{1}{n} = n \to \infty" />
                <p>である。よって <InlineMath math="\varepsilon = 1" /> に対する <InlineMath math="\delta" /> は存在しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラドン＝ニコディムの定理</h2>

            <p className="leading-relaxed">
                絶対連続性が密度の存在を保証することを示します。証明の方針は、「<InlineMath math="\nu" /> を超えない密度」のうち積分が最大のものをとり、それが <InlineMath math="\nu" /> にちょうど一致することを、ハーン分解を使って確かめるというものです。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (ラドン＝ニコディムの定理)">
                <p><InlineMath math="\mu, \nu" /> を <InlineMath math="(X, \mathcal{A})" /> 上の <InlineMath math="\sigma" />-有限な測度とし、<InlineMath math="\nu \ll \mu" /> とする。このとき非負値可測関数 <InlineMath math="f" /> で、すべての <InlineMath math="E \in \mathcal{A}" /> について</p>
                <BlockMath math="\nu(E) = \int_E f \, d\mu" />
                <p>をみたすものが存在する。<InlineMath math="f" /> は <InlineMath math="\mu" />-a.e. で一意であり、<InlineMath math="\nu" /> の <InlineMath math="\mu" /> に関する<b>ラドン＝ニコディム微分（Radon–Nikodym derivative）</b>といい、<InlineMath math="d\nu/d\mu" /> と書く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（最大の密度）</b>：まず <InlineMath math="\mu, \nu" /> が有限の場合を示す。<InlineMath math="\mathcal{F}" /> を、すべての <InlineMath math="E" /> で <InlineMath math="\displaystyle \int_E g \, d\mu \le \nu(E)" /> となる非負値可測関数 <InlineMath math="g" /> 全体とする（<InlineMath math="0 \in \mathcal{F}" />）。<InlineMath math="g, h \in \mathcal{F}" /> ならば、<InlineMath math="E" /> を <InlineMath math="\{g \ge h\}" /> と <InlineMath math="\{g < h\}" /> で分けることにより <InlineMath math="\max\{g, h\} \in \mathcal{F}" /> である。<InlineMath math="\displaystyle m = \sup_{g \in \mathcal{F}} \int g \, d\mu \le \nu(X) < \infty" /> とし、<InlineMath math="\int g_n \to m" /> となる <InlineMath math="g_n \in \mathcal{F}" /> をとる。<InlineMath math="h_n = \max\{g_1, \dots, g_n\} \in \mathcal{F}" /> は増大列なので、その極限 <InlineMath math="f" /> について、単調収束定理（Theorem 3.3-1）より <InlineMath math="\displaystyle \int_E f = \lim \int_E h_n \le \nu(E)" /> である。よって <InlineMath math="f \in \mathcal{F}" />、<InlineMath math="\int f \, d\mu = m" /> である。</p>
                <p><b>Step 2（密度が測度に一致すること）</b>：<InlineMath math="\displaystyle \nu_0(E) = \nu(E) - \int_E f \, d\mu \ge 0" /> は有限測度で、<InlineMath math="\nu_0 \ll \mu" /> である。<InlineMath math="\nu_0(X) > 0" /> と仮定する。<InlineMath math="\varepsilon > 0" /> を <InlineMath math="\nu_0(X) - \varepsilon\mu(X) > 0" /> となるようにとり、有限な符号付き測度 <InlineMath math="\sigma = \nu_0 - \varepsilon\mu" /> のハーン分解（Theorem 7.1-1）<InlineMath math="(P, N)" /> をとる。<InlineMath math="\mu(P) = 0" /> ならば <InlineMath math="\nu_0(P) = 0" /> なので <InlineMath math="\sigma(X) = \sigma(N) \le 0" /> となり、<InlineMath math="\sigma(X) > 0" /> に反する。よって <InlineMath math="\mu(P) > 0" /> である。<InlineMath math="P" /> は <InlineMath math="\sigma" /> の正集合なので <InlineMath math="\varepsilon\mu(E \cap P) \le \nu_0(E \cap P)" /> であり</p>
                <BlockMath math="\begin{aligned} \int_E (f + \varepsilon\mathbf{1}_P) \, d\mu &\le \int_E f \, d\mu + \nu_0(E \cap P) \\ &\le \int_E f \, d\mu + \nu_0(E) = \nu(E) \end{aligned}" />
                <p>となる。よって <InlineMath math="f + \varepsilon\mathbf{1}_P \in \mathcal{F}" /> であるが、その積分は <InlineMath math="m + \varepsilon\mu(P) > m" /> となり、<InlineMath math="m" /> の定義に反する。したがって <InlineMath math="\nu_0 = 0" />、すなわち <InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> である。</p>
                <p><b>Step 3（<InlineMath math="\sigma" />-有限の場合）</b>：<InlineMath math="X" /> を、<InlineMath math="\mu(X_k) < \infty" />、<InlineMath math="\nu(X_k) < \infty" /> となる互いに素な可算個の <InlineMath math="X_k" /> に分ける（<InlineMath math="\mu" /> と <InlineMath math="\nu" /> それぞれの分割の共通部分をとればよい）。各 <InlineMath math="X_k" /> 上で Step 1、2 を適用して <InlineMath math="f_k" /> を得て、<InlineMath math="\displaystyle f = \sum_k f_k \mathbf{1}_{X_k}" /> とおくと、項別積分（Corollary 3.3-2）より</p>
                <BlockMath math="\nu(E) = \sum_k \nu(E \cap X_k) = \sum_k \int_{E \cap X_k} f \, d\mu = \int_E f \, d\mu" />
                <p>である。</p>
                <p><b>Step 4（一意性）</b>：<InlineMath math="f, f'" /> がともに条件をみたすとする。<InlineMath math="\displaystyle \int_{X_k} f = \nu(X_k) < \infty" /> なので、<InlineMath math="f, f'" /> は各 <InlineMath math="X_k" /> 上で可積分である。<InlineMath math="E = X_k \cap \{f > f'\}" /> とすると <InlineMath math="\displaystyle \int_E (f - f') \, d\mu = \nu(E) - \nu(E) = 0" /> なので、Corollary 3.2-1 より <InlineMath math="\mu(E) = 0" /> である。<InlineMath math="\{f < f'\}" /> も同様であり、<InlineMath math="k" /> について和をとれば <InlineMath math="f = f'" /> <InlineMath math="\mu" />-a.e. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                確率論で使う確率密度関数は、ルベーグ測度に関するラドン＝ニコディム微分にほかなりません。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (確率密度関数)">
                <p>標準正規分布は、<InlineMath math="\mathbb{R}" /> 上の確率測度 <InlineMath math="\displaystyle \nu(E) = \int_E \varphi \, d\lambda" />、<InlineMath math="\varphi(x) = \frac{1}{\sqrt{2\pi}} e^{-x^2/2}" /> である（<InlineMath math="\int \varphi = 1" /> は Example 5.5-4 による）。<InlineMath math="\nu \ll \lambda" /> であり、一意性より <InlineMath math="d\nu/d\lambda = \varphi" /> である。分布関数 <InlineMath math="\displaystyle \Phi(x) = \nu((-\infty, x]) = \int_{-\infty}^x \varphi \, d\lambda" /> は、<InlineMath math="\varphi" /> が連続なので各点で微分可能で <InlineMath math="\Phi' = \varphi" /> である。一般に分布関数が絶対連続ならば、その導関数がラドン＝ニコディム微分を与える（Theorem 6.4-2）。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.3-4 (<InlineMath math="\sigma" />-有限性が必要な例)</span>}>
                <p><InlineMath math="X = [0, 1]" /> 上で、<InlineMath math="\lambda" /> をボレル集合上のルベーグ測度、<InlineMath math="\mu" /> を数え上げ測度とする。<InlineMath math="\mu(E) = 0" /> となるのは <InlineMath math="E = \emptyset" /> のときだけなので、<InlineMath math="\lambda \ll \mu" /> である。仮に <InlineMath math="\displaystyle \lambda(E) = \int_E f \, d\mu" /> となる <InlineMath math="f \ge 0" /> があれば、<InlineMath math="E = \{x\}" /> として</p>
                <BlockMath math="0 = \lambda(\{x\}) = \int_{\{x\}} f \, d\mu = f(x)" />
                <p>となり、<InlineMath math="f = 0" /> である。すると <InlineMath math="\lambda([0, 1]) = 0" /> となって矛盾する。数え上げ測度 <InlineMath math="\mu" /> は非可算集合 <InlineMath math="[0, 1]" /> 上で <InlineMath math="\sigma" />-有限でないので、Theorem 7.3-1 の仮定をみたさない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ラドン＝ニコディム微分は、通常の微分と同じ連鎖律をみたします。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (ラドン＝ニコディム微分の連鎖律)">
                <p><InlineMath math="\nu, \mu, \rho" /> を <InlineMath math="\sigma" />-有限な測度とし、<InlineMath math="\nu \ll \mu \ll \rho" /> とする。このとき <InlineMath math="\nu \ll \rho" /> であり</p>
                <BlockMath math="\frac{d\nu}{d\rho} = \frac{d\nu}{d\mu} \cdot \frac{d\mu}{d\rho} \quad \rho\text{-a.e.}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho(E) = 0" /> ならば <InlineMath math="\mu(E) = 0" />、したがって <InlineMath math="\nu(E) = 0" /> なので <InlineMath math="\nu \ll \rho" /> である。<InlineMath math="\displaystyle \mu(E) = \int_E \frac{d\mu}{d\rho} \, d\rho" /> なので、Corollary 3.3-3 を非負値関数 <InlineMath math="g = \frac{d\nu}{d\mu} \mathbf{1}_E" /> に適用すると</p>
                <BlockMath math="\nu(E) = \int g \, d\mu = \int_E \frac{d\nu}{d\mu} \cdot \frac{d\mu}{d\rho} \, d\rho" />
                <p>である。Theorem 7.3-1 の一意性より主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な密度で、連鎖律を確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-5 (連鎖律の計算)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="\displaystyle \mu(E) = \int_E 2x \, dx" />、<InlineMath math="\displaystyle \nu(E) = \int_E 3x^2 \, dx" /> とする。<InlineMath math="\mu(E) = 0" /> ならば、<InlineMath math="E" /> 上 a.e. で <InlineMath math="2x = 0" />（Corollary 3.2-1）なので <InlineMath math="\lambda(E) = \lambda(E \cap \{0\}) = 0" /> であり、<InlineMath math="\nu(E) = 0" /> である。よって <InlineMath math="\nu \ll \mu \ll \lambda" /> である。連鎖律より <InlineMath math="3x^2 = \frac{d\nu}{d\mu} \cdot 2x" /> なので、<InlineMath math="x > 0" /> で</p>
                <BlockMath math="\frac{d\nu}{d\mu} = \frac{3x}{2}" />
                <p>である。実際 <InlineMath math="\displaystyle \int_0^1 \frac{3x}{2} \, d\mu = \int_0^1 \frac{3x}{2} \cdot 2x \, dx = \int_0^1 3x^2 \, dx = 1 = \nu([0, 1])" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ラドン＝ニコディムの定理は、確率論の基礎概念を支えています。
            </p>

            <ContentBox type="remark" title="確率論への応用：条件付き期待値">
                <p>確率空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> 上の非負可積分な確率変数 <InlineMath math="Z" /> と、部分 <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G} \subset \mathcal{F}" /> を考えます。<InlineMath math="\mathcal{G}" /> 上の測度 <InlineMath math="\displaystyle \nu(G) = \int_G Z \, dP" /> は <InlineMath math="P" /> の <InlineMath math="\mathcal{G}" /> への制限に関して絶対連続なので、ラドン＝ニコディムの定理より <InlineMath math="\mathcal{G}" /> 可測な密度が存在します。これが<b>条件付き期待値</b> <InlineMath math="E[Z \mid \mathcal{G}]" /> であり、「<InlineMath math="\mathcal{G}" /> の情報だけを使った <InlineMath math="Z" /> の最良の予測」を表します（確率論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ラドン＝ニコディムの定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「ルベーグ分解定理」を扱います。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mu" /> の零集合が <InlineMath math="\nu" /> の零集合でもあるとき <InlineMath math="\nu \ll \mu" /> と書く。<InlineMath math="\nu" /> が有限ならば、これは <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 型の条件と同値である。</li>
                    <li><InlineMath math="\sigma" />-有限な測度について <InlineMath math="\nu \ll \mu" /> ならば、<InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> となる密度 <InlineMath math="f = d\nu/d\mu" /> が a.e. で一意に存在する（ラドン＝ニコディムの定理）。</li>
                    <li>ラドン＝ニコディム微分は連鎖律をみたし、確率密度関数や条件付き期待値の基礎となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
