import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MaximumModulusPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                コーシーの積分公式で積分路を円周にとると、正則関数の中心での値は円周上の値の平均になります。この平均値の性質から、正則関数の絶対値は領域の内部で最大値をとらないという最大値原理が導かれます。本節ではこれらを示し、応用としてシュワルツの補題を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">正則関数の値は、まわりの値と無関係に定めることができません。この性質を、まず平均という形で表し、次に大きさの評価へと言い換えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">平均値の性質と最大値原理</h2>

            <p>
                円周のパラメータ表示をコーシーの積分公式に代入します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (平均値の性質)">
                <p><InlineMath math="f" /> が開集合 <InlineMath math="U" /> 上で正則で、<InlineMath math="\overline{D}(c, r) \subset U" /> ならば</p>
                <BlockMath math="f(c) = \frac{1}{2\pi}\int_0^{2\pi} f(c + re^{i\theta})\,d\theta" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.1-1 で <InlineMath math="z = c" /> とし、<InlineMath math="\zeta = c + re^{i\theta}" />、<InlineMath math="d\zeta = ire^{i\theta}\,d\theta" /> を代入すると</p>
                <BlockMath math="\begin{aligned} f(c) &= \frac{1}{2\pi i}\int_0^{2\pi} \frac{f(c + re^{i\theta})}{re^{i\theta}}ire^{i\theta}\,d\theta \\ &= \frac{1}{2\pi}\int_0^{2\pi} f(c + re^{i\theta})\,d\theta \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                簡単な多項式で確かめてみます。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (平均値の性質の確認)">
                <p><InlineMath math="f(z) = z^2 + 1" />、<InlineMath math="c = 0" />、<InlineMath math="r = 1" /> とすると <InlineMath math="f(e^{i\theta}) = e^{2i\theta} + 1" /> なので</p>
                <BlockMath math="\frac{1}{2\pi}\int_0^{2\pi} (e^{2i\theta} + 1)\,d\theta = \frac{1}{2\pi}(0 + 2\pi) = 1 = f(0)" />
                <p className="mt-2">である。円周上では <InlineMath math="|f(e^{i\theta})| = |e^{2i\theta} + 1| = 2|\cos\theta|" /> であり、最大値 <InlineMath math="2" /> は円周上でとられ、中心での値 <InlineMath math="|f(0)| = 1" /> はそれより小さい。</p>

            </ContentBox>

            <p>
                例で見たように、中心での値は円周上の値の平均なので、円周上の値の絶対値の最大値を超えません。このことから次の定理が導かれます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (最大値原理)">
                <p><InlineMath math="U" /> を領域とし、<InlineMath math="f" /> を <InlineMath math="U" /> 上の正則関数とする。<InlineMath math="|f|" /> が <InlineMath math="U" /> のある点 <InlineMath math="a" /> で <InlineMath math="U" /> 上の最大値をとるならば、<InlineMath math="f" /> は <InlineMath math="U" /> 上で定数である。これを<b>最大値原理（maximum modulus principle）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle M = |f(a)| = \max_U |f|" /> とし、<InlineMath math="A = \{z \in U \mid |f(z)| = M\}" /> とおく。<InlineMath math="a \in A" /> である。<InlineMath math="|f|" /> は連続なので <InlineMath math="U \setminus A = \{|f| < M\}" /> は開集合である。<InlineMath math="A" /> が開集合であることを示す。<InlineMath math="z_0 \in A" />、<InlineMath math="\overline{D}(z_0, r) \subset U" /> とし、<InlineMath math="0 < \rho \le r" /> とする。平均値の性質より</p>
                <BlockMath math="M = |f(z_0)| \le \frac{1}{2\pi}\int_0^{2\pi} |f(z_0 + \rho e^{i\theta})|\,d\theta \le M" />
                <p className="mt-2">なので、<InlineMath math="\displaystyle \int_0^{2\pi} (M - |f(z_0 + \rho e^{i\theta})|)\,d\theta = 0" /> である。被積分関数は負でない連続関数なので恒等的に <InlineMath math="0" /> であり、<InlineMath math="|f| = M" /> が円周 <InlineMath math="|z - z_0| = \rho" /> 上で成り立つ。<InlineMath math="\rho" /> は任意なので <InlineMath math="D(z_0, r) \subset A" /> である。Proposition 1.4-2 より <InlineMath math="A = U" />、すなわち <InlineMath math="U" /> 上で <InlineMath math="|f| = M" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="|f|" /> が一定なら <InlineMath math="f" /> が定数であることを示す。<InlineMath math="M = 0" /> なら <InlineMath math="f = 0" /> である。<InlineMath math="M > 0" /> なら <InlineMath math="f" /> は <InlineMath math="0" /> にならず、<InlineMath math="\overline{f} = M^2/f" /> は <InlineMath math="U" /> 上で正則である。したがって <InlineMath math="\mathrm{Re}\, f = (f + M^2/f)/2" /> と <InlineMath math="\mathrm{Im}\, f = (f - M^2/f)/(2i)" /> はともに実数値の正則関数であり、Proposition 2.4-1 (2) より定数である。よって <InlineMath math="f" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                有界領域では、最大値原理は「最大値は境界でとられる」という形になります。
            </p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (有界領域における最大値と最小値)">
                <p><InlineMath math="D" /> を有界領域とし、<InlineMath math="f" /> が閉包 <InlineMath math="\overline{D}" /> 上で連続かつ <InlineMath math="D" /> 上で正則であるとする。このとき <InlineMath math="|f|" /> の <InlineMath math="\overline{D}" /> 上の最大値は、境界 <InlineMath math="\partial D" /> 上のある点でとられる。さらに <InlineMath math="f" /> が <InlineMath math="\overline{D}" /> 上で <InlineMath math="0" /> にならなければ、<InlineMath math="|f|" /> の最小値も <InlineMath math="\partial D" /> 上のある点でとられる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overline{D}" /> は有界閉集合なのでコンパクトであり、Theorem 1.4-1 より <InlineMath math="|f|" /> はある点 <InlineMath math="w \in \overline{D}" /> で最大値をとる。<InlineMath math="w \in \partial D" /> なら主張が成り立つ。<InlineMath math="w \in D" /> なら、<InlineMath math="|f|" /> は <InlineMath math="D" /> 上の最大値を <InlineMath math="w" /> でとるので、Theorem 5.3-1 より <InlineMath math="f" /> は <InlineMath math="D" /> 上で定数であり、連続性より <InlineMath math="\overline{D}" /> 上でも定数である。<InlineMath math="D" /> は有界なので <InlineMath math="\partial D" /> は空でなく（<InlineMath math="a \in D" /> から半直線 <InlineMath math="a + t" />（<InlineMath math="t \ge 0" />）をたどり、<InlineMath math="[a, a + t] \subset D" /> となる <InlineMath math="t" /> の上限 <InlineMath math="s" /> をとると <InlineMath math="a + s \in \partial D" />）、最大値は <InlineMath math="\partial D" /> の点でもとられる。最小値については、<InlineMath math="1/f" /> は <InlineMath math="\overline{D}" /> 上で連続かつ <InlineMath math="D" /> 上で正則なので、前半を <InlineMath math="1/f" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最大値を求めるには、境界上だけを調べれば十分です。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (閉円板上の最大値)">
                <p><InlineMath math="\overline{D}(0, 1)" /> 上の <InlineMath math="|z^2 - 2z|" /> の最大値を求める。Corollary 5.3-1 より、最大値は単位円周上でとられる。<InlineMath math="|z| = 1" /> なら <InlineMath math="|z^2 - 2z| = |z||z - 2| = |z - 2|" /> であり、これは単位円周上の点と <InlineMath math="2" /> との距離なので、<InlineMath math="z = -1" /> で最大値 <InlineMath math="3" /> をとる。内部の点、たとえば <InlineMath math="z = 0" /> では値は <InlineMath math="0" /> であり、確かに <InlineMath math="3" /> より小さい。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最大値原理は「内部で最大にならない」という定性的な主張でした。関数の値の範囲と原点での値がわかっている場合には、定量的な評価まで得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">シュワルツの補題</h2>

            <p>
                最大値原理を単位円板 <InlineMath math="\mathbb{D} = D(0, 1)" /> 上の関数に適用すると、次の精密な評価が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (シュワルツの補題)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{D}" /> 上の正則関数とし、すべての <InlineMath math="z \in \mathbb{D}" /> で <InlineMath math="|f(z)| < 1" />、かつ <InlineMath math="f(0) = 0" /> とする。このとき <InlineMath math="\mathbb{D}" /> 上で <InlineMath math="|f(z)| \le |z|" /> が成り立ち、<InlineMath math="|f'(0)| \le 1" /> である。さらに、ある <InlineMath math="z_0 \neq 0" /> で <InlineMath math="|f(z_0)| = |z_0|" /> となるか、<InlineMath math="|f'(0)| = 1" /> ならば、ある実数 <InlineMath math="\theta" /> により <InlineMath math="f(z) = e^{i\theta}z" /> である。これを<b>シュワルツの補題（Schwarz's lemma）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = f(z)/z" />（<InlineMath math="z \neq 0" />）、<InlineMath math="g(0) = f'(0)" /> とおく。<InlineMath math="g" /> は <InlineMath math="\mathbb{D} \setminus \{0\}" /> 上で正則である。Theorem 5.1-2 の証明より、ある <InlineMath math="\rho > 0" /> について <InlineMath math="D(0, \rho)" /> 上で <InlineMath math="\displaystyle f(z) = \sum_{n \ge 0} b_n z^n" /> と表され、<InlineMath math="b_0 = f(0) = 0" />、<InlineMath math="b_1 = f'(0)" /> なので、<InlineMath math="\displaystyle g(z) = \sum_{n \ge 1} b_n z^{n-1}" /> が <InlineMath math="D(0, \rho)" /> 上で成り立つ。よって <InlineMath math="g" /> は <InlineMath math="0" /> でも正則であり、<InlineMath math="\mathbb{D}" /> 上の正則関数である。</p>
                <p className="mt-2"><InlineMath math="0 < r < 1" /> とする。<InlineMath math="|z| = r" /> なら <InlineMath math="|g(z)| = |f(z)|/r < 1/r" /> なので、Corollary 5.3-1 を <InlineMath math="D(0, r)" /> に適用すると、<InlineMath math="|z| \le r" /> で <InlineMath math="|g(z)| \le 1/r" /> である。<InlineMath math="z \in \mathbb{D}" /> を固定して <InlineMath math="r \to 1" /> とすると <InlineMath math="|g(z)| \le 1" />、すなわち <InlineMath math="|f(z)| \le |z|" />（<InlineMath math="z \neq 0" />）と <InlineMath math="|f'(0)| = |g(0)| \le 1" /> を得る。</p>
                <p className="mt-2">後半の条件のもとでは、<InlineMath math="|g|" /> は <InlineMath math="\mathbb{D}" /> の内部の点で <InlineMath math="\mathbb{D}" /> 上の最大値 <InlineMath math="1" /> をとるので、Theorem 5.3-1 より <InlineMath math="g" /> は定数であり、<InlineMath math="|g| = 1" /> なので <InlineMath math="g = e^{i\theta}" /> と書ける。よって <InlineMath math="f(z) = e^{i\theta}z" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                シュワルツの補題の仮定を満たす関数を1つ作り、結論を確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (シュワルツの補題の確認)">
                <p><InlineMath math="f(z) = z(z + 1/2)/(1 + z/2)" /> を考える。§8.2 で示すように、<InlineMath math="(z + 1/2)/(1 + z/2)" /> は <InlineMath math="\mathbb{D}" /> を <InlineMath math="\mathbb{D}" /> に写すので、<InlineMath math="|z| < 1" /> なら <InlineMath math="|f(z)| < |z| < 1" /> である。ここでは直接確かめておく。<InlineMath math="|z| < 1" /> なら</p>
                <BlockMath math="\begin{aligned} |1 + z/2|^2 - |z + 1/2|^2 &= \left(1 + \mathrm{Re}\, z + \frac{|z|^2}{4}\right) \\ &\quad - \left(|z|^2 + \mathrm{Re}\, z + \frac{1}{4}\right) \\ &= \frac{3}{4}(1 - |z|^2) > 0 \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="|(z + 1/2)/(1 + z/2)| < 1" /> である。<InlineMath math="f(0) = 0" /> であり、<InlineMath math="f'(0) = (0 + 1/2)/(1 + 0) = 1/2" /> なので、<InlineMath math="|f'(0)| = 1/2 \le 1" /> となり、補題の結論と整合する。等号が成り立たないので、<InlineMath math="f" /> は回転ではない。</p>

            </ContentBox>

            <p>
                最大値原理には、最大値を局所的なものに弱めた形もあります。
            </p>

            <ContentBox type="remark" title="最大値原理の局所版">
                <p>Theorem 5.3-1 では、<InlineMath math="|f|" /> が領域 <InlineMath math="U" /> 全体での最大値をとる点を考えました。実は、<InlineMath math="|f|" /> がある点 <InlineMath math="a" /> の近傍で最大になる（局所最大値をとる）だけで、<InlineMath math="f" /> は <InlineMath math="U" /> 全体で定数になります。実際、<InlineMath math="a" /> のまわりの小さな円板に Theorem 5.3-1 を適用すると、<InlineMath math="f" /> はその円板上で定数になります。すると、次節の一致の定理（Theorem 5.4-2）により、<InlineMath math="f" /> は <InlineMath math="U" /> 全体でその定数に等しくなります。正則関数の絶対値のグラフには「山頂」がないのです。</p>

            </ContentBox>

            <p className="leading-relaxed">最大値原理は、境界での情報から内部の大きさを抑える道具です。微分方程式や関数の評価など、直接計算できない量を上から押さえたい場面で繰り返し現れます。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平均値の性質：正則関数の円の中心での値は、円周上の値の平均である。</li>
                    <li>最大値原理：領域上の正則関数の絶対値が領域内の点で最大値をとれば、関数は定数である。</li>
                    <li>有界領域の閉包上で連続な正則関数の絶対値の最大値は境界でとられ、零点がなければ最小値も境界でとられる。</li>
                    <li>シュワルツの補題：<InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への正則関数で <InlineMath math="f(0) = 0" /> なら <InlineMath math="|f(z)| \le |z|" />、<InlineMath math="|f'(0)| \le 1" /> であり、等号は回転に限る。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
