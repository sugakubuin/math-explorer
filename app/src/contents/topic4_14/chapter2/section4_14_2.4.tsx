import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_2_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">抽象的な定義が続いたので、この節では具体例を調べます。低い次元のクリフォード代数には、複素数体、四元数体、行列環といった、おなじみの代数が次々に現れます。それぞれの同型は、生成元の行き先を決めて普遍性を使い、次元を比べるという同じ手順で証明できます。</p>

            <p className="leading-relaxed">実数体上では、非退化な二次形式は符号数で決まります。そこで、2乗が <InlineMath math="+1" /> になる直交基底を <InlineMath math="r" /> 個、<InlineMath math="-1" /> になるものを <InlineMath math="s" /> 個もつ場合のクリフォード代数を <InlineMath math="\mathrm{Cl}_{r,s}" /> と書きます。文献によっては符号の約束が逆のものもあるので、読むときには注意が必要です。</p>

            <p className="leading-relaxed">同型を示すときは、いつも次の順で考えます。まず、行き先の代数の中に、直交基底と同じ関係式を満たす元を探します。次に、普遍性によって準同型を作ります。最後に、その像が行き先全体になることと、両者の次元が一致することを確かめます。次元の定理があるので、核を直接調べる必要はありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1次元と2次元</h2>

            <p className="leading-relaxed">まず1次元の場合です。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (1次元の実クリフォード代数)">
                <p>次の代数同型がある。</p>
                <BlockMath math="\begin{aligned} \mathrm{Cl}_{0,1} &\cong \mathbb{C}, \\ \mathrm{Cl}_{1,0} &\cong \mathbb{R} \times \mathbb{R} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前の節の例から <InlineMath math="\mathrm{Cl}_{0,1} \cong \mathbb{R}[x]/(x^2 + 1)" /> であり、これは <InlineMath math="\mathbb{C}" /> である。また <InlineMath math="\mathrm{Cl}_{1,0} \cong \mathbb{R}[x]/(x^2 - 1)" /> で、<InlineMath math="f \mapsto (f(1), f(-1))" /> は <InlineMath math="\mathbb{R} \times \mathbb{R}" /> への同型を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2次元になると、四元数環が現れます。四元数環 <InlineMath math="(a, b)_K" /> は、環論で <InlineMath math="i^2 = a" />、<InlineMath math="j^2 = b" />、<InlineMath math="ij = -ji" /> を満たす元を基底にもつ代数として定義しました。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (2次元のクリフォード代数は四元数環)">
                <p><InlineMath math="(V, q)" /> を2次元の非退化な二次空間とし、直交基底で <InlineMath math="a = q(e_1)" />、<InlineMath math="b = q(e_2)" /> とおく。このとき</p>
                <BlockMath math="\mathrm{Cl}(V, q) \cong (a, b)_K" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Cl}(V, q)" /> は <InlineMath math="1, e_1, e_2, e_1 e_2" /> を基底とする4次元の代数で、<InlineMath math="i = e_1" />、<InlineMath math="j = e_2" /> は <InlineMath math="i^2 = a" />、<InlineMath math="j^2 = b" />、<InlineMath math="ij = -ji" /> を満たす。これは四元数環の定義そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題は、四元数環が実際に存在することの、行列を使わない証明にもなっています。実数体の場合を書き下します。</p>

            <ContentBox type="example" title="Example 2.4-1 (四元数体と行列環)">
                <p><InlineMath math="\mathrm{Cl}_{0,2} \cong (-1, -1)_{\mathbb{R}}" /> はハミルトンの四元数体 <InlineMath math="\mathbb{H}" /> である。<InlineMath math="i = e_1" />、<InlineMath math="j = e_2" />、<InlineMath math="k = e_1 e_2" /> とすると <InlineMath math="k^2 = -e_1^2 e_2^2 = -1" /> となる。</p>
                <p className="mt-2">一方、<InlineMath math="\mathrm{Cl}_{2,0}" /> と <InlineMath math="\mathrm{Cl}_{1,1}" /> はともに <InlineMath math="M_2(\mathbb{R})" /> に同型である。<InlineMath math="\mathrm{Cl}_{2,0}" /> は第2.1節の行列 <InlineMath math="e_1, e_2" /> を使う。<InlineMath math="\mathrm{Cl}_{1,1}" /> は</p>
                <BlockMath math="e_1 \mapsto \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad e_2 \mapsto \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />
                <p className="mt-2">を使う。どちらも <InlineMath math="E" />、2つの生成元の像、その積の像が <InlineMath math="M_2(\mathbb{R})" /> の基底になるので、全射であり、次元が等しいので同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ <InlineMath math="2" /> 次元でも、符号によって斜体になる場合と行列環になる場合があることが分かります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3次元</h2>

            <p className="leading-relaxed">3次元になると、クリフォード代数は単純でなくなったり、複素数上の行列環になったりします。量子力学で使うパウリ行列は、その典型例です。</p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (3次元の実クリフォード代数)">
                <p>次の代数同型がある。</p>
                <BlockMath math="\begin{aligned} \mathrm{Cl}_{3,0} &\cong M_2(\mathbb{C}), \\ \mathrm{Cl}_{0,3} &\cong \mathbb{H} \times \mathbb{H} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半：パウリ行列</p>
                <BlockMath math="\sigma_1 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \ \sigma_2 = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \ \sigma_3 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}" />
                <p className="mt-2">は2乗が単位行列で互いに反可換なので、普遍性から <InlineMath math="\mathrm{Cl}_{3,0} \to M_2(\mathbb{C})" /> が得られる。<InlineMath math="E, \sigma_1, \sigma_2, \sigma_3" /> とそれぞれの <InlineMath math="i" /> 倍が像に入るので全射であり、実次元はともに <InlineMath math="8" /> である。</p>
                <p className="mt-2">後半：<InlineMath math="\omega = e_1 e_2 e_3" /> はすべての <InlineMath math="e_i" /> と可換で、<InlineMath math="\omega^2 = 1" /> である。<InlineMath math="p = (1 + \omega)/2" />、<InlineMath math="p' = (1 - \omega)/2" /> は中心の冪等元で、<InlineMath math="p + p' = 1" />、<InlineMath math="p p' = 0" /> だから、<InlineMath math="\mathrm{Cl}_{0,3}" /> は二つのイデアルの直積になる。<InlineMath math="\omega" /> は奇元なので、偶部分 <InlineMath math="\mathrm{Cl}^0" /> は <InlineMath math="x \mapsto xp" /> と <InlineMath math="x \mapsto xp'" /> で各因子に同型に写る。<InlineMath math="\mathrm{Cl}^0" /> は <InlineMath math="e_1 e_2" />、<InlineMath math="e_2 e_3" /> を生成元とする <InlineMath math="\mathbb{H}" /> に同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">低次元の結果を表にすると、次のようになります。</p>

            <BlockMath math="\begin{array}{c|ccc} n & 1 & 2 & 3 \\ \hline \mathrm{Cl}_{0,n} & \mathbb{C} & \mathbb{H} & \mathbb{H}^2 \\ \mathrm{Cl}_{n,0} & \mathbb{R}^2 & M_2(\mathbb{R}) & M_2(\mathbb{C}) \end{array}" />

            <p className="leading-relaxed">ここで <InlineMath math="\mathbb{H}^2" /> と <InlineMath math="\mathbb{R}^2" /> は直積 <InlineMath math="\mathbb{H} \times \mathbb{H}" /> と <InlineMath math="\mathbb{R} \times \mathbb{R}" /> を表します。表の並びには規則がありそうに見えます。第2.6節では、この規則を突き止めます。</p>

            <ContentBox type="remark" title="体積元">
                <p>直交基底のすべてのベクトルの積 <InlineMath math="\omega = e_1 \cdots e_n" /> を体積元（volume element）と呼びます。<InlineMath math="n" /> が奇数のとき <InlineMath math="\omega" /> はすべてのベクトルと可換で、中心に入ります。<InlineMath math="n" /> が偶数のときはすべてのベクトルと反可換です。3次元で代数が二つに割れたり、複素数が現れたりするのは、この中心の元の2乗が <InlineMath math="1" /> か <InlineMath math="-1" /> かの違いによります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、クリフォード代数の積が、外積代数の積をどのように変形したものかを調べます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Cl}_{0,1} \cong \mathbb{C}" />、<InlineMath math="\mathrm{Cl}_{1,0} \cong \mathbb{R} \times \mathbb{R}" /> である。</li>
                    <li>2次元の非退化なクリフォード代数は四元数環である。</li>
                    <li><InlineMath math="\mathrm{Cl}_{0,2} \cong \mathbb{H}" />、<InlineMath math="\mathrm{Cl}_{2,0} \cong \mathrm{Cl}_{1,1} \cong M_2(\mathbb{R})" /> である。</li>
                    <li><InlineMath math="\mathrm{Cl}_{3,0} \cong M_2(\mathbb{C})" />、<InlineMath math="\mathrm{Cl}_{0,3} \cong \mathbb{H} \times \mathbb{H}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
