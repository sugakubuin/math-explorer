import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BarrierMotivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第2章の単体法は、実行可能領域の頂点から頂点へ、境界に沿って進みます。実際には速い算法ですが、Theorem 2.5-1 のクライン・ミンティの例のように、頂点の数が指数関数的に多い問題では、最悪の場合に、すべての頂点をたどるように、設計できました。一方、この章で調べる内点法は、実行可能領域の内部を通って、最適解に近づく算法で、最悪の場合でも、多項式時間で終わることを証明できます。</p>

            <p className="leading-relaxed">この節では、内点法の動機と、基本となる道具を導入します。不等式制約 <InlineMath math="x \ge 0" /> を、境界に近づくと、無限大になる関数（障壁関数）で置き換えると、制約のない形の問題（バリア問題）が得られます。この問題の解が、一意に存在することを証明します。この章では、第1章から第3章と同じ、標準形の線形計画問題 (P) と、その双対問題 (D) を扱います。(P) の実行可能領域は有界で、行列 <InlineMath math="A" /> の行は線形独立であるとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対数障壁関数</h2>

            <p className="leading-relaxed">不等式制約 <InlineMath math="x_j \ge 0" /> を、実行可能領域の内部（<InlineMath math="x_j > 0" />）だけで定義された関数 <InlineMath math="-\ln x_j" /> で表します。この関数は、<InlineMath math="x_j" /> が 0 に近づくと、限りなく大きくなるので、境界に近づくことへの、罰則として働きます。</p>

            <ContentBox type="definition" title="Definition 9.1-1 (対数障壁関数)">
                <p>正の成分をもつベクトルの集合 <InlineMath math="\mathbb{R}^n_{++} = \{ x \in \mathbb{R}^n \mid x_j > 0 \ (j = 1, \ldots, n) \}" /> の上で、次の関数を<b>対数障壁関数</b>（logarithmic barrier function）という。</p>
                <BlockMath math="\varphi(x) = -\sum_{j=1}^{n} \ln x_j" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (1 変数の障壁)">
                <p><InlineMath math="n = 1" /> で、<InlineMath math="\min \{ x \mid x \ge 0 \}" /> を考える。<InlineMath math="x > 0" /> の上で、<InlineMath math="x + \mu \varphi(x) = x - \mu \ln x" /> は、<InlineMath math="1 - \mu / x = 0" /> の点 <InlineMath math="x = \mu" /> で、最小になる。<InlineMath math="\mu = 1" /> では <InlineMath math="x = 1" />、<InlineMath math="\mu = 0.1" /> では <InlineMath math="x = 0.1" /> で、<InlineMath math="\mu \to 0" /> とすると、もとの問題の最小点 0 に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">対数障壁関数は、強凸に近い性質をもつので、後の解析で使いやすい関数です。</p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (対数障壁関数の性質)">
                <p>(1) <InlineMath math="\varphi" /> は、<InlineMath math="\mathbb{R}^n_{++}" /> で何回でも微分可能で、次が成り立つ。</p>
                <BlockMath math="\nabla \varphi(x) = -\left( \frac{1}{x_1}, \ldots, \frac{1}{x_n} \right), \qquad \nabla^2 \varphi(x) = \operatorname{diag} \left( \frac{1}{x_1^2}, \ldots, \frac{1}{x_n^2} \right)" />
                <p>特に、<InlineMath math="\varphi" /> は、狭義凸関数である。</p>
                <p className="mt-2">(2) <InlineMath math="R > 0" /> について、<InlineMath math="\mathbb{R}^n_{++}" /> の点列 <InlineMath math="x^{(k)}" /> が、<InlineMath math="\|x^{(k)}\| \le R" /> を満たし、ある成分が 0 に近づくならば、<InlineMath math="\varphi(x^{(k)}) \to +\infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 各成分で微分すると、前半を得る。各成分の関数 <InlineMath math="-\ln x_j" /> は、2 階微分が <InlineMath math="1/x_j^2 > 0" /> なので、1 変数の狭義凸関数である（Theorem 5.2-3）。<InlineMath math="x \ne y" /> ならば、ある成分で <InlineMath math="x_j \ne y_j" /> で、その成分の不等式が狭義になるので、和 <InlineMath math="\varphi" /> は狭義凸である。</p>
                <p className="mt-2">(2) <InlineMath math="x^{(k)}_j \to 0" /> とする。他の成分は、<InlineMath math="0 < x^{(k)}_i \le R" /> なので、<InlineMath math="-\ln x^{(k)}_i \ge -\ln R" /> である。したがって、<InlineMath math="\varphi(x^{(k)}) \ge -\ln x^{(k)}_j - (n - 1) \ln R \to +\infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">バリア問題とその解</h2>

            <p className="leading-relaxed">線形計画問題の目的関数に、対数障壁関数を <InlineMath math="\mu" /> 倍して加えると、不等式制約のない（等式制約だけの）問題になります。<InlineMath math="\mu" /> を 0 に近づけると、もとの問題に近づくことが期待されます。</p>

            <ContentBox type="definition" title="Definition 9.1-2 (バリア問題)">
                <p>標準形の線形計画問題 (P) の、厳密に実行可能な点の集合を、<InlineMath math="F^0 = \{ x \in \mathbb{R}^n_{++} \mid A x = b \}" /> とする。<InlineMath math="\mu > 0" /> に対し、次の問題を<b>バリア問題</b>（barrier problem）といい、<InlineMath math="(\mathrm{P}_\mu)" /> と書く。</p>
                <BlockMath math="\text{minimize } c^{\top} x - \mu \sum_{j=1}^{n} \ln x_j \quad \text{subject to } A x = b, \ x > 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-2 (2 変数のバリア問題)">
                <p>(P) を、<InlineMath math="\min \{ x_1 \mid x_1 + x_2 = 1, \ x \ge 0 \}" /> とする。最小点は <InlineMath math="x^{*} = (0, 1)" /> である。<InlineMath math="x_2 = 1 - x_1" /> を代入すると、バリア問題の目的関数は <InlineMath math="x_1 - \mu \ln x_1 - \mu \ln (1 - x_1)" /> で、<InlineMath math="1 - \mu / x_1 + \mu / (1 - x_1) = 0" /> から、次を得る。</p>
                <BlockMath math="x_1(\mu) = \frac{(1 + 2\mu) - \sqrt{1 + 4 \mu^2}}{2}" />
                <p><InlineMath math="\mu = 1, \, 0.1, \, 0.01" /> で、<InlineMath math="x_1(\mu) \approx 0.382, \, 0.0901, \, 0.0099" /> となり、<InlineMath math="\mu" /> を小さくすると、最小点 <InlineMath math="x_1 = 0" /> に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、バリア問題が、ただ 1 つの解をもつことを保証します。</p>

            <ContentBox type="theorem" title="Theorem 9.1-1 (バリア問題の解の存在と一意性)">
                <p><InlineMath math="F^0" /> が空でなく、(P) の実行可能領域が有界ならば、各 <InlineMath math="\mu > 0" /> について、<InlineMath math="(\mathrm{P}_\mu)" /> は、ただ 1 つの最小点 <InlineMath math="x(\mu) \in F^0" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_\mu(x) = c^{\top} x + \mu \varphi(x)" /> とおく。<InlineMath math="F^0" /> の点 <InlineMath math="\hat{x}" /> をとり、集合 <InlineMath math="S = \{ x \in F^0 \mid f_\mu(x) \le f_\mu(\hat{x}) \}" /> を考える。実行可能領域は有界なので、<InlineMath math="\|x\| \le R" /> であり、<InlineMath math="c^{\top} x" /> も有界である。Proposition 9.1-1 (2) により、<InlineMath math="x" /> が境界に近づくと <InlineMath math="f_\mu(x) \to +\infty" /> なので、<InlineMath math="S" /> は、<InlineMath math="x_j \ge \delta > 0" /> を満たす点だけを含み、有界閉集合である。連続関数 <InlineMath math="f_\mu" /> は、<InlineMath math="S" /> で最小値をとり、それが <InlineMath math="F^0" /> 全体の最小点である。</p>
                <p className="mt-2">一意性：<InlineMath math="c^{\top} x" /> は線形で、<InlineMath math="\mu \varphi" /> は狭義凸なので、<InlineMath math="f_\mu" /> は狭義凸である。狭義凸関数の最小点は、凸集合 <InlineMath math="F^0" /> 上で、高々 1 つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">解 <InlineMath math="x(\mu)" /> の目的関数の値 <InlineMath math="c^{\top} x(\mu)" /> は、<InlineMath math="\mu" /> を小さくすると、単調に小さくなります。つまり、パラメータを動かすと、最適解に向かって、内部を進みます。</p>

            <ContentBox type="proposition" title="Proposition 9.1-2 (目的関数の単調性)">
                <p><InlineMath math="\mu_1 > \mu_2 > 0" /> ならば、<InlineMath math="c^{\top} x(\mu_1) \ge c^{\top} x(\mu_2)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_i = x(\mu_i)" /> とおく。<InlineMath math="x_1" /> が <InlineMath math="f_{\mu_1}" /> の最小点で、<InlineMath math="x_2" /> が <InlineMath math="f_{\mu_2}" /> の最小点なので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} c^{\top} x_1 + \mu_1 \varphi(x_1) &\le c^{\top} x_2 + \mu_1 \varphi(x_2) \\ c^{\top} x_2 + \mu_2 \varphi(x_2) &\le c^{\top} x_1 + \mu_2 \varphi(x_1) \end{aligned}" />
                <p className="mt-2">辺々を足すと、<InlineMath math="(\mu_1 - \mu_2)(\varphi(x_1) - \varphi(x_2)) \le 0" /> で、<InlineMath math="\varphi(x_1) \le \varphi(x_2)" /> を得る。2 つ目の不等式に代入すると、<InlineMath math="c^{\top} x_2 \le c^{\top} x_1 + \mu_2 (\varphi(x_1) - \varphi(x_2)) \le c^{\top} x_1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 9.1-2 では、<InlineMath math="c^{\top} x(\mu) = x_1(\mu)" /> が、<InlineMath math="0.382 \to 0.0901 \to 0.0099" /> と、単調に減っています。内点法の考え方を、備考にまとめます。</p>

            <ContentBox type="remark" title="内点法の考え方と歴史">
                <p>バリア問題の解 <InlineMath math="x(\mu)" /> が、<InlineMath math="\mu" /> とともにつくる曲線は、次の節で、中心路として調べます。内点法は、この曲線に沿って、<InlineMath math="\mu" /> を少しずつ減らしながら、解を追いかける算法です。各 <InlineMath math="\mu" /> での解は、厳密には求めず、ニュートン法の 1 回の反復で、近似します。内点法の発想は、1960 年代の障壁法にさかのぼりますが、計算量の保証をもつ算法としては、1984 年のカーマーカーの算法が、最初です。現在の内点法の主流は、次の節以降で調べる、主双対内点法で、線形計画問題だけでなく、第10章の錐計画問題や、半正定値計画問題にも、同じ枠組みで、拡張されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、対数障壁関数と、バリア問題を導入しました。</p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対数障壁関数 <InlineMath math="\displaystyle \varphi(x) = -\sum_j \ln x_j" /> は、狭義凸で、境界に近づくと無限大になる。</li>
                    <li>バリア問題 <InlineMath math="(\mathrm{P}_\mu)" /> は、実行可能領域が有界ならば、各 <InlineMath math="\mu > 0" /> で、ただ 1 つの解 <InlineMath math="x(\mu)" /> をもつ。</li>
                    <li><InlineMath math="\mu" /> を小さくすると、<InlineMath math="c^{\top} x(\mu)" /> は単調に減る。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
