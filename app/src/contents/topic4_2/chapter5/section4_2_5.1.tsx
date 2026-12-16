import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PoissonIntegralAndHarnack() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">調和関数は正則関数の実部として現れ、定常な温度や静電ポテンシャルを表します。この章では、境界値を指定して調和関数を求めるディリクレ問題を扱います。本節ではまず円板の場合を解き、調和関数の列の性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ディリクレ問題は、物理の定常状態の問題そのものであると同時に、複素解析で写像や関数を構成するための道具にもなります。円板は対称性が高く、解を積分の公式で書けるので、すべての出発点になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">円板のディリクレ問題</h2>
            <p className="leading-relaxed">領域 <InlineMath math="D" /> 上の <InlineMath math="C^2" /> 級の実関数 <InlineMath math="u" /> が <InlineMath math="\Delta u = 0" /> を満たすとき調和というのでした。円板では局所的に <InlineMath math="u = \mathrm{Re}\,f" />（<InlineMath math="f" /> は正則）と書けるので、平均値の性質と最大値原理が成り立ちます。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (ポアソン核)">
                <p><InlineMath math="0 \le r < 1" /> と実数 <InlineMath math="\theta" /> に対し</p>
                <BlockMath math="P_r(\theta) = \frac{1 - r^2}{1 - 2r\cos\theta + r^2}" />
                <p>を<b>ポアソン核（Poisson kernel）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (核の値)">
                <p><InlineMath math="r = 0" /> では <InlineMath math="P_0 \equiv 1" /> である。<InlineMath math="r = 1/2" /> では <InlineMath math="P_{1/2}(0) = 3" />、<InlineMath math="P_{1/2}(\pi) = 1/3" /> である。<InlineMath math="r \to 1" /> で <InlineMath math="\theta = 0" /> の値は発散し、他の <InlineMath math="\theta" /> では <InlineMath math="0" /> に近づく。</p>
            </ContentBox>
            <p className="leading-relaxed">ポアソン核は正則関数の実部です。これが調和性の理由になります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (ポアソン核の性質)">
                <p><InlineMath math="z = re^{i\phi}" /> とすると次が成り立つ。</p>
                <p>(1) 次の表示をもち、とくに正の値をとる。</p>
                <BlockMath math="P_r(\phi - t) = \mathrm{Re}\,\frac{e^{it} + z}{e^{it} - z}" />
                <p>(2) 平均は <InlineMath math="1" /> である。</p>
                <BlockMath math="\frac{1}{2\pi}\int_0^{2\pi} P_r(t)\,dt = 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 分母に <InlineMath math="e^{-it} - \overline{z}" /> を掛けると、実部は <InlineMath math="(1 - r^2)/|e^{it} - z|^2" /> で、<InlineMath math="|e^{it} - z|^2 = 1 - 2r\cos(\phi - t) + r^2" /> である。</p>
                <p>(2) <InlineMath math="\displaystyle (e^{it}+z)/(e^{it}-z) = 1 + 2\sum_{n \ge 1} z^n e^{-int}" /> は <InlineMath math="t" /> について一様収束する。項別に積分すると定数項 <InlineMath math="1" /> だけが残る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで境界値問題が解けます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (ポアソン積分)">
                <p><InlineMath math="g" /> を単位円周上の連続な実関数とする。</p>
                <BlockMath math="u(re^{i\phi}) = \frac{1}{2\pi}\int_0^{2\pi} P_r(\phi - t)\,g(e^{it})\,dt" />
                <p>は <InlineMath math="\mathbb{D}" /> で調和で、円周上で <InlineMath math="g" /> とすると <InlineMath math="\overline{\mathbb{D}}" /> で連続になる。そのような調和関数は一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.1-1 (1) より <InlineMath math="u" /> は <InlineMath math="z" /> の正則関数の実部だから調和である。境界点 <InlineMath math="e^{i\phi_0}" /> で連続性を示す。(2) より</p>
                <BlockMath math="\begin{aligned} &u(z) - g(e^{i\phi_0}) \\ &\quad = \frac{1}{2\pi}\int P_r(\phi - t)\,(g(e^{it}) - g(e^{i\phi_0}))\,dt \end{aligned}" />
                <p>である。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="|t - \phi_0| < \delta" /> で差は <InlineMath math="\varepsilon" /> 未満である。この範囲の寄与は <InlineMath math="\varepsilon" /> 以下である。残りの範囲では、<InlineMath math="\phi" /> が <InlineMath math="\phi_0" /> に近いとき <InlineMath math="|\phi - t| \ge \delta/2" /> で、<InlineMath math="P_r(\phi - t)" /> は <InlineMath math="r \to 1" /> で一様に <InlineMath math="0" /> に近づく。</p>
                <p>一意性は、2つの解の差が境界で <InlineMath math="0" /> の調和関数なので、最大値原理と最小値原理より <InlineMath math="0" /> となることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="z = a + R\zeta" /> と変数を変えれば、任意の円板 <InlineMath math="|z - a| < R" /> でも同様です。</p>

            <ContentBox type="example" title="Example 5.1-2 (単純な境界値)">
                <p>境界値 <InlineMath math="g(e^{it}) = \cos 2t" /> の解は <InlineMath math="u = \mathrm{Re}\,z^2 = r^2\cos 2\phi" /> である。一般に有限和 <InlineMath math="\displaystyle g = \sum_{|n| \le N} c_n e^{int}" /> の解は <InlineMath math="\displaystyle \sum_{|n| \le N} c_n r^{|n|}e^{in\phi}" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積分公式で解が作れることを見ました。公式の意味を考えると、中心での値は境界値の平均です。次に、この平均の性質だけから調和性が従うことを示します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">平均値の性質による特徴づけ</h2>
            <p className="leading-relaxed">調和性は、微分を使わずに平均値の性質で表せます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (平均値の性質の逆)">
                <p><InlineMath math="D" /> 上の連続な実関数 <InlineMath math="u" /> が、<InlineMath math="\overline{D(a,r)} \subset D" /> となる十分小さいすべての <InlineMath math="r" /> で</p>
                <BlockMath math="u(a) = \frac{1}{2\pi}\int_0^{2\pi} u(a + re^{it})\,dt" />
                <p>を満たせば、<InlineMath math="u" /> は調和である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉円板 <InlineMath math="\overline{B} \subset D" /> をとり、境界値 <InlineMath math="u" /> をもつポアソン積分を <InlineMath math="v" /> とする。<InlineMath math="w = u - v" /> は <InlineMath math="B" /> で小さい半径の平均値の性質をもち、<InlineMath math="\partial B" /> で <InlineMath math="0" /> である。<InlineMath math="w" /> の最大値 <InlineMath math="M" /> が正だとすると、<InlineMath math="M" /> をとる点の集合は内部にあり、平均値の性質より開集合である。連続性より閉でもあるので <InlineMath math="B" /> 全体で <InlineMath math="w = M" /> となり、境界値 <InlineMath math="0" /> に反する。よって <InlineMath math="w \le 0" /> で、<InlineMath math="-w" /> にも同じ議論をして <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、調和関数の広義一様極限は調和です。平均値の等式は一様収束で保たれるからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">調和関数は非常に滑らかで、しかも値の分布に強い制約があります。正の値をとる場合には、その制約を不等式の形ではっきり述べられます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ハルナックの原理</h2>
            <p className="leading-relaxed">正の調和関数は、値の変動が強く制限されます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (ハルナックの不等式)">
                <p><InlineMath math="u \ge 0" /> が <InlineMath math="|z - a| < R" /> で調和ならば、<InlineMath math="|z - a| = r < R" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \frac{R - r}{R + r}\,u(a) &\le u(z) \\ &\le \frac{R + r}{R - r}\,u(a) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>半径 <InlineMath math="\rho" />（<InlineMath math="r < \rho < R" />）の円板のポアソン積分で <InlineMath math="u" /> を表すと、核は <InlineMath math="(\rho - r)/(\rho + r)" /> 以上 <InlineMath math="(\rho + r)/(\rho - r)" /> 以下である。<InlineMath math="u \ge 0" /> だから、<InlineMath math="u(z)" /> は境界値の平均 <InlineMath math="u(a)" /> の対応する定数倍で上下から抑えられる。<InlineMath math="\rho \to R" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この不等式から、単調な列の著しい性質が出ます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-4 (ハルナックの原理)">
                <p><InlineMath math="u_n" /> を領域 <InlineMath math="D" /> の調和関数で <InlineMath math="u_1 \le u_2 \le \cdots" /> とする。このとき <InlineMath math="u_n" /> は調和関数に広義一様収束するか、各点で <InlineMath math="+\infty" /> に発散する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v_{n,m} = u_n - u_m \ge 0" />（<InlineMath math="n > m" />）に Theorem 5.1-3 を使う。円板 <InlineMath math="D(a, R) \subset D" /> の半径 <InlineMath math="R/2" /> の部分で <InlineMath math="v(a)/3 \le v(z) \le 3v(a)" /> である。よって <InlineMath math="\displaystyle \lim u_n(a)" /> が有限なら近くの点でも有限で、収束は一様である。無限なら近くでも無限である。両者の集合はともに開で、<InlineMath math="D" /> は連結だから一方が全体になる。有限の場合、極限は調和関数の一様極限として調和である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次節以降では、調和関数より小さい関数の上限として解を作ります。その際、この原理が決定的な役割を果たします。</p>

            <ContentBox type="example" title="Example 5.1-3 (ハルナックの不等式の応用)">
                <p><InlineMath math="\mathbb{C}" /> 全体で正の調和関数は定数である。実際、Theorem 5.1-3 で <InlineMath math="R \to \infty" /> とすると <InlineMath math="u(z) \le u(a)" /> かつ <InlineMath math="u(z) \ge u(a)" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="フーリエ級数との関係">
                <p>ポアソン積分は、フーリエ級数の第 <InlineMath math="n" /> 項に <InlineMath math="r^{|n|}" /> を掛けて足し合わせることと同じです。これはアーベルの総和法と呼ばれます。連続関数のフーリエ級数はそのままでは各点収束しないことがありますが、アーベル和は常に元の関数に一様収束します。Theorem 5.1-1 はその主張を含んでいます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円板のディリクレ問題はポアソン積分で一意に解ける（Theorem 5.1-1）。</li>
                    <li>平均値の性質をもつ連続関数は調和である（Theorem 5.1-2）。</li>
                    <li>正の調和関数はハルナックの不等式を満たす（Theorem 5.1-3）。</li>
                    <li>調和関数の単調増加列は収束するか <InlineMath math="+\infty" /> に発散する（Theorem 5.1-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
