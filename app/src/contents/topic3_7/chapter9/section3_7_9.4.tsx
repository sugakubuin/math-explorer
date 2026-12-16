import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BerryEsseenTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                中心極限定理は極限についての定理なので、それだけでは「<InlineMath math="n = 100" /> のとき近似の誤差はどれくらいか」という実用上の問いに答えられません。この節では、誤差を <InlineMath math="n" /> と分布のモーメントで具体的に抑えるベリー＝エセーンの定理を紹介し、その速さ <InlineMath math="n^{-1/2}" /> が一般には改善できないことを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベリー＝エセーンの定理</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="X_1, X_2, \ldots" /> を平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2 > 0" /> の i.i.d. 列、<InlineMath math="F_n" /> を標準化 <InlineMath math="Z_n = (S_n - n\mu)/(\sigma\sqrt{n})" /> の分布関数とします。Example 9.2-3 で見たように、特性関数の誤差は 3 次の項から生じるので、3 次の絶対モーメントが誤差の大きさを決めます。
            </p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (ベリー＝エセーンの定理)">
                <p><InlineMath math="\rho = E|X_1 - \mu|^3 < \infty" /> なら、<InlineMath math="n" /> と分布によらない定数 <InlineMath math="C" /> があって、すべての <InlineMath math="n" /> で</p>
                <BlockMath math="\sup_{x \in \mathbb{R}}|F_n(x) - \Phi(x)| \le \frac{C\rho}{\sigma^3\sqrt{n}}" />
                <p>が成り立つ。定数は <InlineMath math="C \le 0.4748" /> にとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全な証明は長くなるので、概略を述べる。</p>
                <p className="mt-4"><b>手順 1（平滑化不等式）</b> エセーンの平滑化不等式により、分布関数 <InlineMath math="F" /> と、導関数が <InlineMath math="m" /> 以下の分布関数 <InlineMath math="G" /> について、任意の <InlineMath math="T > 0" /> で</p>
                <BlockMath math="\begin{aligned} \sup_x|F(x) - G(x)| &\le \frac{1}{\pi}\int_{-T}^T \frac{|\varphi_F(t) - \varphi_G(t)|}{|t|}\,dt \\ &\quad + \frac{24m}{\pi T} \end{aligned}" />
                <p>が成り立つ。これは、分布関数の差を、特性関数の差の積分で抑える不等式である（証明は <InlineMath math="F - G" /> を滑らかな密度との畳み込みでならし、反転公式を使う）。</p>
                <p className="mt-4"><b>手順 2（特性関数の評価）</b> Lemma 7.2-1 で特性関数を 3 次まで展開すると、ある定数 <InlineMath math="c" /> について、<InlineMath math="|t| \le T = c\sigma^3\sqrt{n}/\rho" /> の範囲で</p>
                <BlockMath math="|\varphi_{Z_n}(t) - e^{-t^2/2}| \le \frac{c'\rho|t|^3}{\sigma^3\sqrt{n}}e^{-t^2/4}" />
                <p>が示せる（Lemma 9.2-1 で積の差を評価する点は、Theorem 9.2-1 の証明と同じである）。</p>
                <p className="mt-4"><b>手順 3（まとめ）</b> 手順 2 の評価を手順 1 の積分に代入すると、<InlineMath math="\int t^2e^{-t^2/4}\,dt < \infty" /> より積分は <InlineMath math="\rho/(\sigma^3\sqrt{n})" /> の定数倍で抑えられ、第 2 項も <InlineMath math="T" /> の選び方から同じ大きさになる。定数 0.4748 は、この議論を精密化した数値的な評価による（シェフツォワ、2011 年）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な分布で、上界と実際の誤差を比べてみます。
            </p>

            <ContentBox type="example" title="Example 9.4-1 (コイン投げの場合)">
                <p><InlineMath math="X_i \sim \mathrm{Ber}(1/2)" /> とすると、<InlineMath math="\sigma = 1/2" />、<InlineMath math="|X_1 - 1/2| = 1/2" /> より <InlineMath math="\rho = 1/8" /> である。<InlineMath math="n = 100" /> のとき、Theorem 9.4-1 の上界は</p>
                <BlockMath math="\frac{0.4748 \times 1/8}{(1/8) \times 10} = 0.0475" />
                <p>である。一方、<InlineMath math="\mathrm{Bin}(100, 1/2)" /> の分布関数と <InlineMath math="\Phi" /> の差の上限を数値的に計算すると、約 0.0398 であり、上界はかなり正確である。誤差が最大になるのは、分布関数が跳ぶ中央付近の点である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束の速さの最適性</h2>

            <p className="leading-relaxed">
                Example 9.4-1 で誤差が上界に近かったのは偶然ではありません。整数値の分布では、分布関数の跳びがちょうど <InlineMath math="n^{-1/2}" /> 程度の大きさになるため、それより速い収束は不可能です。
            </p>

            <ContentBox type="proposition" title="Proposition 9.4-1 (収束の速さは改善できない)">
                <p><InlineMath math="X_i" /> を <InlineMath math="P(X_i = 1) = P(X_i = -1) = 1/2" /> の i.i.d. 列とし、<InlineMath math="n = 2m" /> を偶数とする。<InlineMath math="Z_n = S_n/\sqrt{n}" /> の分布関数を <InlineMath math="F_n" /> とすると</p>
                <BlockMath math="\sup_{x \in \mathbb{R}}|F_n(x) - \Phi(x)| \ge \frac{1}{2\sqrt{2n}}" />
                <p>である。したがって、Theorem 9.4-1 の <InlineMath math="n^{-1/2}" /> の速さは一般には改善できない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_m = P(S_{2m} = 0) = \binom{2m}{m}4^{-m}" /> とおく。まず <InlineMath math="a_m \ge 1/(2\sqrt{m})" /> を帰納法で示す。<InlineMath math="a_1 = 1/2" /> で成り立つ。<InlineMath math="a_{m+1}/a_m = (2m+1)/(2m+2)" /> なので、<InlineMath math="m" /> で成り立つとき、<InlineMath math="m + 1" /> で成り立つには</p>
                <BlockMath math="\Big(\frac{2m+1}{2m+2}\Big)^2 \ge \frac{m}{m+1}" />
                <p>を示せばよい。分母を払うと <InlineMath math="(2m+1)^2(m+1) \ge 4m(m+1)^2" />、すなわち <InlineMath math="(2m+1)^2 \ge 4m(m+1)" /> であり、左辺は右辺より 1 大きいので成り立つ。</p>
                <p className="mt-4">次に、<InlineMath math="S_n" /> の分布は 0 について対称なので <InlineMath math="P(S_n < 0) = (1 - a_m)/2" /> であり</p>
                <BlockMath math="F_n(0) - \Phi(0) = \frac{1 - a_m}{2} + a_m - \frac{1}{2} = \frac{a_m}{2}" />
                <p>となる。よって上限は <InlineMath math="a_m/2 \ge 1/(4\sqrt{m}) = 1/(2\sqrt{2n})" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n = 100" /> では下界は <InlineMath math="1/(2\sqrt{200}) \approx 0.0354" /> です。Example 9.4-1 の和は、<InlineMath math="X_i = 2Y_i - 1" />（<InlineMath math="Y_i \sim \mathrm{Ber}(1/2)" />）と変換すれば同じ標準化を与えるので、実際の誤差 0.0398 はこの下界と上界 0.0475 の間にあります。一方、連続分布では上界がかなり控えめになることがあります。
            </p>

            <ContentBox type="example" title="Example 9.4-2 (指数分布の和)">
                <p><InlineMath math="X_i \sim \mathrm{Exp}(1)" /> とすると <InlineMath math="\mu = \sigma = 1" /> である。<InlineMath math="E[(X_1 - 1)^3] = 2" /> と</p>
                <BlockMath math="\int_1^\infty (x - 1)^3e^{-x}\,dx = \frac{6}{e}" />
                <p>から、<InlineMath math="(0, 1)" /> 上の積分は <InlineMath math="6/e - 2" /> であり、<InlineMath math="\rho = 12/e - 2 \approx 2.415" /> である。<InlineMath math="n = 100" /> での上界は <InlineMath math="0.4748 \times 2.415/10 \approx 0.115" /> となる。<InlineMath math="S_n" /> はガンマ分布に従うので誤差を正確に計算でき、上限は約 0.0133（<InlineMath math="x = 0" /> 付近）である。この場合、上界は実際の誤差の約 9 倍であり、かなり控えめである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 9.4-2 の誤差は、分布の歪みから生じています。その主要部分は明示的に求められます。
            </p>

            <ContentBox type="remark" title="エッジワース展開による補正">
                <p>3 次のキュムラント <InlineMath math="\kappa_3 = E[(X_1 - \mu)^3]/\sigma^3" />（歪度）を使うと、分布関数はより精密に</p>
                <BlockMath math="F_n(x) \approx \Phi(x) - \frac{\kappa_3}{6\sqrt{n}}(x^2 - 1)\phi(x)" />
                <p>と近似されます（<InlineMath math="\phi" /> は標準正規分布の密度）。これを<b>エッジワース展開</b>といい、Example 9.2-3 の誤差項 <InlineMath math="-it^3/(3\sqrt{n})" /> に対応しています。指数分布では <InlineMath math="\kappa_3 = 2" /> なので、<InlineMath math="x = 0" /> での補正は <InlineMath math="\phi(0)/30 \approx 0.0133" /> となり、Example 9.4-2 の実際の誤差とよく一致します。格子分布では、連続性補正にあたる別の補正項も必要です。エッジワース展開やブートストラップによる精度の改善は、数理統計学で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「収束の速さとベリー＝エセーン定理」の内容を、次にまとめます。
            </p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベリー＝エセーンの定理：3 次の絶対モーメントが有限なら、分布関数の誤差は <InlineMath math="C\rho/(\sigma^3\sqrt{n})" /> 以下である（<InlineMath math="C \le 0.4748" />）。</li>
                    <li>符号 <InlineMath math="\pm 1" /> の和では誤差が <InlineMath math="1/(2\sqrt{2n})" /> 以上であり、<InlineMath math="n^{-1/2}" /> の速さは一般には改善できない。</li>
                    <li>連続分布では上界が控えめになることが多く、誤差の主要部分は歪度によるエッジワース展開の補正項で表される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
