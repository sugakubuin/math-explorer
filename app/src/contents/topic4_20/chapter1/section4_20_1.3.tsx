import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420c, Fig420d } from '../figures/Figures';

export default function DerivedDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">母集団が正規分布であるとき、標本平均や不偏分散の分布は、大きさ <InlineMath math="n" /> がいくつであっても正確に書き下せます。そこで現れるのが、カイ二乗分布、t分布、F分布です。いずれも標準正規分布に従う独立な変数から組み立てられます。</p>

            <p className="leading-relaxed">計算の鍵は、多次元の正規分布が回転で形を変えないことです。標本を座標系の取り直しで分解すると、平均の成分とばらつきの成分が別々の座標に分かれます。そのためにまず、多次元の分布を扱う道具を準備します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多次元の特性関数と分布収束</h2>

            <p className="leading-relaxed">確率ベクトルは縦ベクトルとみなし、<InlineMath math="t^\top x" /> で内積を表します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (多次元の特性関数と分布収束)">
                <p><InlineMath math="\mathbb{R}^k" /> に値をとる確率ベクトル <InlineMath math="X" /> に対して、<InlineMath math="\varphi_X(t) = E e^{i t^\top X}" /> を<b>特性関数</b>という。確率ベクトルの列 <InlineMath math="X_n" /> が <InlineMath math="X" /> に<b>分布収束</b>するとは、すべての有界連続関数 <InlineMath math="f" /> について次が成り立つことをいう。</p>
                <BlockMath math="E f(X_n) \to E f(X)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (定数ベクトルへの収束)">
                <p><InlineMath math="X_n" /> が定数ベクトル <InlineMath math="c" /> に確率収束するとき、有界連続な <InlineMath math="f" /> について <InlineMath math="f(X_n)" /> は <InlineMath math="f(c)" /> に確率収束し、有界だから期待値も収束する。したがって <InlineMath math="X_n" /> は <InlineMath math="c" /> に分布収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">1次元では、特性関数が分布を決め、特性関数の収束が分布収束を与えました。多次元でも同じことが成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (特性関数の一意性と連続性)">
                <p>次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\varphi_X = \varphi_Y" /> ならば、<InlineMath math="X" /> と <InlineMath math="Y" /> は同じ分布に従う。</li>
                    <li>すべての <InlineMath math="t" /> で <InlineMath math="\varphi_{X_n}(t) \to \varphi_X(t)" /> ならば、<InlineMath math="X_n" /> は <InlineMath math="X" /> に分布収束する。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma_s" /> を、平均 <InlineMath math="0" />、分散 <InlineMath math="s^2" /> の独立な正規変数を <InlineMath math="k" /> 個並べた分布の密度とする。1次元の正規分布の特性関数（3-7 確率論I の Proposition 7.1-2）を座標ごとに使うと、次が成り立つ。</p>
                <BlockMath math="\gamma_s(x) = \frac{1}{(2\pi)^k} \int e^{-i t^\top x} e^{-s^2 |t|^2 / 2} \, dt" />
                <p className="mt-2">コンパクトな台をもつ連続関数 <InlineMath math="g" /> に対し、<InlineMath math="\displaystyle g_s(x) = \int g(y) \gamma_s(y - x) \, dy" /> とおく。上の式を代入し、フビニの定理で積分の順序を交換すると、<InlineMath math="E g_s(X)" /> は次に等しい。</p>
                <BlockMath math="\int \frac{g(y)}{(2\pi)^k} \int e^{-i t^\top y} \varphi_X(t) e^{-s^2 |t|^2 / 2} \, dt \, dy" />
                <p className="mt-2">また、<InlineMath math="g" /> は一様連続なので、<InlineMath math="s \to 0" /> で <InlineMath math="g_s" /> は <InlineMath math="g" /> に一様収束する。したがって <InlineMath math="\varphi_X = \varphi_Y" /> ならば <InlineMath math="E g(X) = E g(Y)" /> となり、分布は一致する。</p>
                <p className="mt-2">後半を示す。ルベーグの収束定理より <InlineMath math="E g_s(X_n) \to E g_s(X)" /> だから、一様収束と合わせて <InlineMath math="E g(X_n) \to E g(X)" /> である。<InlineMath math="\varepsilon > 0" /> をとり、<InlineMath math="0 \leq h \leq 1" /> でコンパクトな台をもつ連続関数 <InlineMath math="h" /> を <InlineMath math="E h(X) > 1 - \varepsilon" /> となるように選ぶと、大きい <InlineMath math="n" /> で <InlineMath math="E h(X_n) > 1 - \varepsilon" /> である。有界連続な <InlineMath math="f" /> では、<InlineMath math="fh" /> はコンパクトな台をもつので <InlineMath math="E (fh)(X_n)" /> は収束し、残りの項は <InlineMath math="\varepsilon \sup |f|" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多変量正規分布と回転不変性</h2>

            <p className="leading-relaxed">独立な標準正規変数を並べたベクトルを、1次式で変換して得られる分布を考えます。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (多変量正規分布)">
                <p><InlineMath math="Z = (Z_1, \dots, Z_m)^\top" /> の成分は独立で標準正規分布に従うとする。<InlineMath math="k \times m" /> 行列 <InlineMath math="A" /> と <InlineMath math="\mu \in \mathbb{R}^k" /> に対して、<InlineMath math="X = \mu + AZ" /> の分布を<b>多変量正規分布</b>（multivariate normal distribution）といい、<InlineMath math="\Sigma = A A^\top" /> として <InlineMath math="N_k(\mu, \Sigma)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (2次元の場合)">
                <p><InlineMath math="|\rho| < 1" /> とし、<InlineMath math="X_1 = Z_1" />、<InlineMath math="X_2 = \rho Z_1 + \sqrt{1 - \rho^2} \, Z_2" /> とおく。どちらも標準正規分布に従い、共分散は <InlineMath math="\rho" /> である。これは2次元正規分布の標準正規分布による表示（3-7 確率論I の Proposition 4.4-3）である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義では行列 <InlineMath math="A" /> を使いましたが、記号は分布が <InlineMath math="\mu" /> と <InlineMath math="\Sigma" /> だけで決まることを先取りしています。これを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (多変量正規分布の性質)">
                <p><InlineMath math="X" /> が <InlineMath math="N_k(\mu, \Sigma)" /> に従うとき、次が成り立つ。</p>
                <BlockMath math="\varphi_X(t) = \exp \left( i t^\top \mu - \tfrac{1}{2} t^\top \Sigma t \right)" />
                <p className="mt-2">また <InlineMath math="E X = \mu" />、共分散行列は <InlineMath math="\Sigma" /> で、<InlineMath math="b + BX" /> は <InlineMath math="N(b + B\mu, B \Sigma B^\top)" /> に従う。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = A^\top t" /> とおくと <InlineMath math="t^\top X = t^\top \mu + u^\top Z" /> である。独立性より <InlineMath math="E e^{i u^\top Z}" /> は <InlineMath math="e^{-u_j^2 / 2}" /> の積で、<InlineMath math="|u|^2 = t^\top \Sigma t" /> だから第1の式を得る。一意性より、分布は <InlineMath math="\mu, \Sigma" /> だけで決まる。平均と共分散は <InlineMath math="X = \mu + AZ" /> と <InlineMath math="E Z = 0" />、<InlineMath math="E Z Z^\top = I" /> から従う。<InlineMath math="b + BX = (b + B\mu) + (BA) Z" /> だから最後の主張も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非負定値な対称行列 <InlineMath math="\Sigma" /> は、直交行列で対角化して平方根をとれば <InlineMath math="A A^\top" /> の形に書けます（2-1 線形代数学II の Theorem 11.3-1）。特に <InlineMath math="Q" /> が直交行列で <InlineMath math="Z" /> が <InlineMath math="N_n(0, I)" /> に従うならば、<InlineMath math="QZ" /> の共分散は <InlineMath math="Q Q^\top = I" /> なので、<InlineMath math="QZ" /> も <InlineMath math="N_n(0, I)" /> に従います。これが回転不変性です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カイ二乗分布と正規標本</h2>

            <ContentBox type="definition" title="Definition 1.3-3 (カイ二乗分布)">
                <p><InlineMath math="Z_1, \dots, Z_r" /> が独立で標準正規分布に従うとき、<InlineMath math="Z_1^2 + \dots + Z_r^2" /> の分布を自由度 <InlineMath math="r" /> の<b>カイ二乗分布</b>（chi-square distribution）といい、<InlineMath math="\chi^2_r" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (ガンマ分布との関係)">
                <p><InlineMath math="x > 0" /> で <InlineMath math="P(Z_1^2 \leq x)" /> を <InlineMath math="x" /> で微分すると、密度 <InlineMath math="e^{-x/2} / \sqrt{2 \pi x}" /> を得る。これはガンマ分布 <InlineMath math="\mathrm{Ga}(1/2, 1/2)" /> の密度である。独立なガンマ分布の和（3-7 確率論I の Theorem 4.5-1）より、<InlineMath math="\chi^2_r = \mathrm{Ga}(r/2, 1/2)" /> で、平均は <InlineMath math="r" />、分散は <InlineMath math="2r" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">自由度が大きくなると、山は右へ移り、幅も広がります。</p>

            <Figure label="Figure 1.3-1" caption={<>カイ二乗分布の密度（自由度 1、3、8）</>}>
                <Fig420c />
            </Figure>

            <p className="leading-relaxed">次の定理は、直交射影で分けた2つの成分が独立になることを述べます。回帰分析でも繰り返し使う中心的な事実です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (射影の分解（コクランの定理）)">
                <p><InlineMath math="Z" /> が <InlineMath math="N_n(0, I)" /> に従い、<InlineMath math="P" /> が階数 <InlineMath math="r" /> の直交射影行列（<InlineMath math="P^\top = P = P^2" />）とする。このとき <InlineMath math="PZ" /> と <InlineMath math="(I - P) Z" /> は独立で、次が成り立つ。</p>
                <BlockMath math="|PZ|^2 \sim \chi^2_r, \quad |(I-P) Z|^2 \sim \chi^2_{n-r}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最初の <InlineMath math="r" /> 本が <InlineMath math="P" /> の像を張る正規直交基底 <InlineMath math="q_1, \dots, q_n" /> をとり、<InlineMath math="W_j = q_j^\top Z" /> とする。回転不変性より <InlineMath math="W_1, \dots, W_n" /> は独立な標準正規変数である。<InlineMath math="PZ = W_1 q_1 + \dots + W_r q_r" /> で、<InlineMath math="(I-P) Z" /> は残りの和だから、2つは独立な変数の組の関数である。長さの2乗はそれぞれ <InlineMath math="W_j^2" /> の和になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この射影の分解を、正規母集団の標本に当てはめます。平均の方向とそれに直交する方向に分ければ、知りたい2つの量が得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (正規標本の平均と分散)">
                <p><InlineMath math="X_1, \dots, X_n" /> が <InlineMath math="N(\mu, \sigma^2)" /> からの無作為標本で <InlineMath math="n \geq 2" /> のとき、<InlineMath math="\bar{X}" /> と <InlineMath math="S^2" /> は独立で、次が成り立つ。</p>
                <BlockMath math="\bar{X} \sim N \left( \mu, \frac{\sigma^2}{n} \right)" />
                <BlockMath math="\frac{(n-1) S^2}{\sigma^2} \sim \chi^2_{n-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z_i = (X_i - \mu)/\sigma" /> とし、<InlineMath math="\mathbf{1}" /> をすべての成分が <InlineMath math="1" /> のベクトル、<InlineMath math="P = I - \mathbf{1} \mathbf{1}^\top / n" /> とする。<InlineMath math="P" /> は階数 <InlineMath math="n-1" /> の直交射影で、<InlineMath math="PZ" /> の第 <InlineMath math="i" /> 成分は <InlineMath math="(X_i - \bar{X})/\sigma" /> である。<InlineMath math="(I - P) Z" /> の各成分は <InlineMath math="(\bar{X} - \mu)/\sigma" /> である。前の定理より2つは独立で、<InlineMath math="|PZ|^2 = (n-1) S^2 / \sigma^2" /> は <InlineMath math="\chi^2_{n-1}" /> に従う。<InlineMath math="\bar{X}" /> の分布は多変量正規分布の1次変換から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">t分布とF分布</h2>

            <ContentBox type="definition" title="Definition 1.3-4 (t分布とF分布)">
                <p><InlineMath math="Z" /> は標準正規分布、<InlineMath math="U, V" /> はそれぞれ <InlineMath math="\chi^2_p, \chi^2_q" /> に従い、考える組は独立とする。<InlineMath math="Z / \sqrt{V/q}" /> の分布を自由度 <InlineMath math="q" /> の<b>t分布</b>、<InlineMath math="(U/p)/(V/q)" /> の分布を自由度 <InlineMath math="(p, q)" /> の<b>F分布</b>といい、<InlineMath math="t_q" />、<InlineMath math="F_{p,q}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (自由度1のt分布)">
                <p><InlineMath math="t_1" /> は <InlineMath math="Z_1 / |Z_2|" /> の分布で、対称性から <InlineMath math="Z_1 / Z_2" /> の分布と同じである。これはコーシー分布で、密度は <InlineMath math="1/(\pi (1 + t^2))" /> である。また定義より、<InlineMath math="T" /> が <InlineMath math="t_q" /> に従えば <InlineMath math="T^2" /> は <InlineMath math="F_{1,q}" /> に従う。</p>
            </ContentBox>

            <p className="leading-relaxed">t分布の密度は、分母の値で条件をつけて求めます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (t分布の密度)">
                <p><InlineMath math="t_q" /> の密度は次のとおりである。</p>
                <BlockMath math="f_q(t) = c_q \left( 1 + \frac{t^2}{q} \right)^{-(q+1)/2}" />
                <p className="mt-2">ここで <InlineMath math="c_q = \Gamma((q+1)/2) / (\sqrt{q \pi} \, \Gamma(q/2))" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V = v" /> を固定すると <InlineMath math="Z / \sqrt{v/q}" /> は平均 <InlineMath math="0" />、分散 <InlineMath math="q/v" /> の正規分布に従う。その密度と <InlineMath math="\mathrm{Ga}(q/2, 1/2)" /> の密度の積は、<InlineMath math="v" /> について次に比例する。</p>
                <BlockMath math="v^{(q+1)/2 - 1} \exp \left( - \frac{v}{2} \left( 1 + \frac{t^2}{q} \right) \right)" />
                <p className="mt-2">これを <InlineMath math="v" /> で積分すると、ガンマ関数の定義より主張の形になる。定数を整理すると <InlineMath math="c_q" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="q \to \infty" /> で <InlineMath math="(1 + t^2/q)^{-(q+1)/2}" /> は <InlineMath math="e^{-t^2/2}" /> に近づきます。t分布は正規分布より裾が重く、自由度が大きいと正規分布とほとんど変わりません。</p>

            <Figure label="Figure 1.3-2" caption={<>t分布の密度（自由度 1、4）と標準正規分布の密度</>}>
                <Fig420d />
            </Figure>

            <ContentBox type="theorem" title="Theorem 1.3-4 (スチューデントの定理)">
                <p>正規母集団の無作為標本では、次が成り立つ。</p>
                <BlockMath math="\frac{\sqrt{n} \, (\bar{X} - \mu)}{S} \sim t_{n-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は、分子を <InlineMath math="Z = \sqrt{n} (\bar{X} - \mu)/\sigma" />、分母を <InlineMath math="\sqrt{V/(n-1)}" /> とした比に等しい。ここで <InlineMath math="V = (n-1) S^2 / \sigma^2" /> である。正規標本の定理より <InlineMath math="Z" /> と <InlineMath math="V" /> は独立で、それぞれ標準正規分布と <InlineMath math="\chi^2_{n-1}" /> に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の結果は、母集団が正規分布であることに強く依存しています。適用できる範囲を確認しておきます。</p>

            <ContentBox type="remark" title="正規性に頼る範囲">
                <p>標本平均と不偏分散が独立であることは、正規分布に特有の性質です。母集団が偏っていると、大きい値が混じった標本では平均も分散も大きくなります。それでも大きい標本では、前の節の漸近的な結果が使えます。小さい標本では、第7章の順位にもとづく方法が選択肢になります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、データを大きさの順に並べて得られる統計量を調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特性関数は多次元でも分布を決め、収束を判定できる。</li>
                    <li>標準正規ベクトルは回転で分布が変わらず、直交射影で分けた成分は独立である。</li>
                    <li>正規標本の平均と不偏分散は独立で、分散はカイ二乗分布、スチューデント化した平均はt分布に従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
