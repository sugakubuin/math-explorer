import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4144 } from '../figures/Figures';

export default function Content4_14_2_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">クリフォード代数と外積代数は、次元が同じで、基底の形もそっくりです。しかし積の規則は違います。この節では、両者の関係を正確に述べます。合言葉は「クリフォード代数の積は、最高次の部分だけを見れば外積である」というものです。</p>

            <p className="leading-relaxed">関係式 <InlineMath math="v^2 = q(v)" /> の右辺は、左辺より次数が <InlineMath math="2" /> だけ低い項です。そこで、低い次数の項を無視するしくみを用意すれば、関係式は <InlineMath math="v^2 = 0" /> に戻ります。そのしくみがフィルトレーションと、付随する次数付き代数です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィルトレーションと次数付き代数</h2>

            <p className="leading-relaxed">次数による直和分解がない代数でも、「次数が <InlineMath math="k" /> 以下」という部分空間の増加列は考えられます。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (フィルトレーションと付随する次数付き代数)">
                <p><InlineMath math="K" />-代数 <InlineMath math="A" /> の部分空間の増加列 <InlineMath math="F_0 \subset F_1 \subset F_2 \subset \cdots" /> が <InlineMath math="\displaystyle \bigcup_k F_k = A" />、<InlineMath math="1 \in F_0" /> と</p>
                <BlockMath math="F_k F_l \subset F_{k+l}" />
                <p className="mt-2">を満たすとき、<b>フィルトレーション</b>（filtration）という。<InlineMath math="F_{-1} = 0" /> として</p>
                <BlockMath math="\mathrm{gr}\, A = \bigoplus_{k \geq 0} F_k / F_{k-1}" />
                <p className="mt-2">を<b>付随する次数付き代数</b>（associated graded algebra）という。積は、<InlineMath math="x \in F_k" />、<InlineMath math="y \in F_l" /> の類に対し <InlineMath math="xy \in F_{k+l}" /> の類を対応させて定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (クリフォード代数の次数のフィルトレーション)">
                <p><InlineMath math="\mathrm{Cl}(V, q)" /> で、<InlineMath math="k" /> 個以下のベクトルの積で張られる部分空間を <InlineMath math="F_k" /> とすると、フィルトレーションになる。直交基底を使うと、<InlineMath math="F_k" /> は <InlineMath math="|I| \leq k" /> の <InlineMath math="e_I" /> を基底にもつ。<InlineMath math="n = 3" /> では次元が順に <InlineMath math="1, 4, 7, 8" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">次元が順に増える様子を、図にまとめます。</p>

            <Figure label="Figure 2.5-1" caption={<><InlineMath math="n = 3" /> のクリフォード代数のフィルトレーション。各段で加わる基底が、<InlineMath math="\Lambda^k V" /> の次元と一致する</>}>
                <Fig4144 />
            </Figure>

            <p className="leading-relaxed">積の定義が代表元の選び方によらないことは、確認が必要です。</p>

            <ContentBox type="proposition" title="Proposition 2.5-1 (付随する次数付き代数の定義の正当性)">
                <p>上の積は代表元の取り方によらずに定まり、<InlineMath math="\mathrm{gr}\, A" /> は次数付き代数になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x' - x \in F_{k-1}" />、<InlineMath math="y' - y \in F_{l-1}" /> とする。</p>
                <BlockMath math="x' y' - xy = (x' - x) y' + x (y' - y)" />
                <p className="mt-2">の各項は <InlineMath math="F_{k+l-1}" /> に入る。結合法則などは <InlineMath math="A" /> の性質から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上の準備により、クリフォード代数のように次数で分解できない代数にも、次数付き代数を対応させることができます。付随する次数付き代数は、もとの代数の積のうち、次数がちょうど加わる部分だけを取り出したものです。ベクトル空間としての大きさは変わりませんが、積は一般に簡単になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積代数との同型</h2>

            <p className="leading-relaxed">主定理は、<InlineMath math="\mathrm{gr}\, \mathrm{Cl}(V, q)" /> が <InlineMath math="q" /> によらず外積代数になる、というものです。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (付随する次数付き代数は外積代数)">
                <p>次の次数付き代数の同型がある。</p>
                <BlockMath math="\mathrm{gr}\, \mathrm{Cl}(V, q) \cong \Lambda(V)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in V" /> の <InlineMath math="F_1 / F_0" /> における類を <InlineMath math="\bar{v}" /> とする。<InlineMath math="v^2 = q(v) \in F_0 \subset F_1" /> だから、<InlineMath math="F_2 / F_1" /> で <InlineMath math="\bar{v}^2 = 0" /> である。外積代数の普遍性（Proposition 1.4-1）により、<InlineMath math="v \mapsto \bar{v}" /> は代数準同型 <InlineMath math="\Lambda(V) \to \mathrm{gr}\, \mathrm{Cl}(V, q)" /> に延長される。</p>
                <p className="mt-2"><InlineMath math="F_k" /> は <InlineMath math="k" /> 個以下のベクトルの積で張られるから、<InlineMath math="\mathrm{gr}" /> は <InlineMath math="\bar{v}" /> たちで生成され、この写像は全射である。両辺の次元はともに <InlineMath math="2^n" /> なので、同型である。次数を保つことは作り方から分かる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">直交基底を使って計算すると、二つの積の違いがはっきり見えます。</p>

            <ContentBox type="example" title="Example 2.5-2 (積の違い)">
                <p><InlineMath math="a_1 = q(e_1) = 1" /> とする。<InlineMath math="\mathrm{Cl}(V, q)" /> では <InlineMath math="e_1 (e_1 e_2) = e_2" /> である。左辺は <InlineMath math="F_1" /> と <InlineMath math="F_2" /> の元の積だから、<InlineMath math="\mathrm{gr}" /> では <InlineMath math="F_3 / F_2" /> の類をとる。<InlineMath math="e_2" /> は <InlineMath math="F_1" /> に入るので、その類は <InlineMath math="0" /> であり、<InlineMath math="e_1 \wedge (e_1 \wedge e_2) = 0" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、クリフォード代数は外積代数に低い次数の補正を加えて得られる代数とみなせます。このような関係にある代数を、外積代数の<b>変形</b>（deformation）や量子化（quantization）と呼びます。</p>

            <p className="leading-relaxed">第2.3節の定理の証明で使った写像 <InlineMath math="x \mapsto \rho(x)(1)" /> は、<InlineMath math="\mathrm{Cl}(V, q)" /> から <InlineMath math="\Lambda(V)" /> への線形同型でした。これは代数の同型ではありませんが、二つの代数の元を基底を選ばずに対応させます。<InlineMath math="v_1 v_2" /> の像は <InlineMath math="v_1 \wedge v_2 + B(v_1, v_2)" /> となります。外積の部分が主要項で、内積が補正項です。</p>

            <ContentBox type="remark" title="対称代数と微分作用素">
                <p>フィルトレーションをとると可換な代数になる非可換代数は、ほかにもあります。微分作用素の代数は、階数のフィルトレーションをとると多項式環になります。普遍包絡代数は対称代数になります。「非可換な代数を、なじみのある次数付き代数の変形として理解する」という考え方は、代数の各所で使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、クリフォード代数が次元とともにどのように大きくなるかを分類します。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フィルトレーションは <InlineMath math="F_k F_l \subset F_{k+l}" /> を満たす増加列である。</li>
                    <li><InlineMath math="\mathrm{gr}\, \mathrm{Cl}(V, q) \cong \Lambda(V)" /> であり、二次形式の情報は低い次数に隠れている。</li>
                    <li><InlineMath math="\mathrm{Cl}(V, q)" /> と <InlineMath math="\Lambda(V)" /> はベクトル空間として自然に同型である。</li>
                    <li>クリフォード代数は、外積代数の変形とみなせる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
