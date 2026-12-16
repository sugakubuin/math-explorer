import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function CompactnessDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                位相空間論における最も重要な概念の一つが<strong>コンパクト性 (Compactness)</strong> です。
                一変数の微積分学において、有界閉区間上の連続関数が最大値・最小値を持つという性質（最大値定理）を学んだかと思いますが、コンパクト性はこの「有界閉集合」が持つ本質的な性質を、一般的な位相空間へと抽象化したものです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト性の定義</h2>

            <p>
                コンパクト性を定義するためには、まず「集合を覆う（被覆する）」という概念が必要です。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (開被覆と有限部分被覆)">
                <p>
                    位相空間 <InlineMath math="X" /> とその部分集合 <InlineMath math="K \subset X" /> を考える。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2 ml-4">
                    <li>
                        <InlineMath math="X" /> の開集合族 <InlineMath math="\mathcal{U} = \{U_\lambda\}_{\lambda \in \Lambda}" /> が <InlineMath math="K" /> の<strong>開被覆 (Open cover)</strong> であるとは、
                        <BlockMath math="K \subset \bigcup_{\lambda \in \Lambda} U_\lambda" />
                        が成り立つことをいう。
                    </li>
                    <li>
                        開被覆 <InlineMath math="\mathcal{U}" /> の部分族 <InlineMath math="\mathcal{U}' \subset \mathcal{U}" /> がそれ自身として再び <InlineMath math="K" /> の開被覆となっているとき、
                        これを <InlineMath math="\mathcal{U}" /> の<strong>部分被覆 (Subcover)</strong> と呼ぶ。特に <InlineMath math="\mathcal{U}'" /> が有限個の集合からなる場合、<strong>有限部分被覆</strong>と呼ぶ。
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (開被覆の例)">
                <p>
                    実数直線 <InlineMath math="\mathbb{R}" /> において、集合 <InlineMath math="K = (0, 1)" /> を考える。
                </p>
                <ul className="list-disc list-inside mt-2 ml-4">
                    <li>
                        開集合族 <InlineMath math="\mathcal{U} = \{ (1/n, 1) \mid n = 2, 3, \dots \}" /> は <InlineMath math="K" /> の開被覆である。
                    </li>
                    <li>
                        このとき、例えば有限個の開集合を集めた <InlineMath math="\mathcal{U}' = \{ (1/2, 1), (1/3, 1), (1/100, 1) \}" /> は <InlineMath math="K" /> の点 <InlineMath math="1/100" /> より小さい部分を覆えないため、部分被覆（有限部分被覆）にはならない。
                    </li>
                </ul>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="K=(0,1)" /> の開被覆 <InlineMath math="U_n=(1/n,1)" />。有限個を選んでも、<InlineMath math="0" /> に近い部分を覆えない（有限部分被覆にならない）。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="mt-4">
                これを用いて、コンパクト性を次のように定義します。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (コンパクト空間・コンパクト集合)">
                <p>位相空間 <InlineMath math="X" /> が <b>コンパクト（compact）</b> であるとは、<InlineMath math="X" /> の任意の開被覆が有限部分被覆をもつことをいう。また、部分集合 <InlineMath math="K \subset X" /> がコンパクトであるとは、相対位相に関して <InlineMath math="K" /> がコンパクト空間であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (コンパクトな集合の例)">
                <p><InlineMath math="\mathbb{R}" /> や <InlineMath math="\mathbb{R}^n" /> の次の集合はコンパクトである。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>有限個の点からなる集合（Proposition 7.1-1）</li>
                    <li>有界閉区間 <InlineMath math="[a, b]" />（Theorem 7.5-1）</li>
                    <li>ユークリッド空間内の閉球や球面（Theorem 7.5-1）</li>
                </ul>
                <p className="mt-2">これらの集合は、どのように細かい開集合で覆っても、必ず有限個の開集合で全体を覆い尽くせる。証明は §7.5 で行う。</p>
            </ContentBox>


            <p>
                コンパクト性の定義が、直感的に何を表しているかを整理します。
            </p>
            <ContentBox type="remark" title="コンパクト性の直感的な意味">
                <p>
                    コンパクト性は、一見すると非常に抽象的で分かりにくい定義ですが、直感的には<strong>「広がりすぎず、有限に近い性質を持っている」</strong>ことを意味します。
                </p>
                <p className="mt-2">
                    例えば、無限集合であっても「どのように細かい開集合で覆ったとしても、そのうちの有限個選ぶだけで全体を覆い尽くせる」という強力な有限性を保証しています。
                    この性質により、局所的な性質（各点の近傍で成り立つこと）を、空間全体という大域的な性質へと引き上げることが可能になります。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限集合はコンパクト</h2>

            <p>
                最も単純なコンパクト集合の例は、有限個の点からなる集合です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (有限集合のコンパクト性)">
                <p>
                    位相空間 <InlineMath math="X" /> における任意の有限部分集合 <InlineMath math="K = \{x_1, x_2, \dots, x_n\}" /> はコンパクトである。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="K" /> の任意の開被覆 <InlineMath math="\mathcal{U} = \{U_\lambda\}_{\lambda \in \Lambda}" /> をとる。
                    被覆の定義より、各点 <InlineMath math="x_i \in K" /> に対して、それを含む開集合 <InlineMath math="U_{\lambda_i} \in \mathcal{U}" /> が少なくとも一つ存在する (<InlineMath math="\lambda_i \in \Lambda" />)。
                </p>
                <p className="mt-2">
                    ここで、これらの有限個の開集合を集めた族 <InlineMath math="\mathcal{U}' = \{U_{\lambda_1}, U_{\lambda_2}, \dots, U_{\lambda_n}\}" /> を考えると、
                    <BlockMath math="K = \{x_1, \dots, x_n\} \subset U_{\lambda_1} \cup \dots \cup U_{\lambda_n}" />
                    が成り立つ。よって、<InlineMath math="\mathcal{U}'" /> は <InlineMath math="\mathcal{U}" /> の有限部分被覆である。
                    任意の開被覆に対して有限部分被覆がとれたため、<InlineMath math="K" /> はコンパクトである。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                コンパクトでない集合の例も、見てみましょう。
            </p>
            <ContentBox type="example" title="Example 7.1-3 (コンパクトでない集合の例)">
                <p>
                    実数直線 <InlineMath math="\mathbb{R}" />（通常の位相）において、開区間 <InlineMath math="I = (0, 1)" /> はコンパクトではない。
                </p>
                <p className="mt-2">
                    実際、<InlineMath math="U_n = (1/n, 1)" /> (<InlineMath math="n = 2, 3, \dots" />) という開集合族を考えると、
                    <BlockMath math="\bigcup_{n=2}^\infty U_n = (0, 1) = I" />
                    であり、これは <InlineMath math="I" /> の開被覆である。
                    しかし、どのような有限個の <InlineMath math="U_n" /> を選んでも、それらの和集合はある <InlineMath math="N" /> に対する <InlineMath math="U_N = (1/N, 1)" /> と一致し、
                    <InlineMath math="(0, 1/N]" /> の部分を覆うことができない。
                    したがって、有限部分被覆が存在しない開被覆が一つ見つかったため、<InlineMath math="I" /> はコンパクトではない。
                </p>
            </ContentBox>

            <p>
                部分集合のコンパクト性は、相対位相の開集合ではなく、もとの空間の開集合による被覆で調べることができます。また、コンパクト性は閉集合族の有限交叉性とも言い換えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (部分集合のコンパクト性の言い換え)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="K" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="K" /> はコンパクトである（相対位相に関して）。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> の任意の開被覆（<InlineMath math="X" /> の開集合の族 <InlineMath math="\{U_\lambda\}" /> で <InlineMath math="K \subset \bigcup U_\lambda" /> となるもの）は、有限部分被覆をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Longrightarrow" /> (2)：<InlineMath math="\{U_\lambda\}" /> を <InlineMath math="K" /> の開被覆とする。<InlineMath math="\{U_\lambda \cap K\}" /> は <InlineMath math="K" /> の相対位相による開被覆であるから、(1) より有限個の <InlineMath math="\lambda_1, \dots, \lambda_n" /> で <InlineMath math="\displaystyle K = \bigcup_i (U_{\lambda_i} \cap K)" /> となる。よって <InlineMath math="K \subset U_{\lambda_1} \cup \dots \cup U_{\lambda_n}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Longrightarrow" /> (1)：<InlineMath math="\{V_\lambda\}" /> を <InlineMath math="K" /> の相対位相による開被覆とする。各 <InlineMath math="\lambda" /> について <InlineMath math="V_\lambda = U_\lambda \cap K" /> をみたす <InlineMath math="X" /> の開集合 <InlineMath math="U_\lambda" /> をとると、<InlineMath math="K \subset \bigcup U_\lambda" /> である。(2) より有限個の <InlineMath math="\lambda_1, \dots, \lambda_n" /> で <InlineMath math="\displaystyle K \subset \bigcup_i U_{\lambda_i}" /> となり、<InlineMath math="\displaystyle K = \bigcup_i V_{\lambda_i}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                収束する点列は、極限と合わせると必ずコンパクトな集合をなします。
            </p>
            <ContentBox type="example" title="Example 7.1-4 (収束列とその極限のなす集合)">
                <p><InlineMath math="K = \{0\} \cup \{ 1/n \mid n = 1, 2, \dots \} \subset \mathbb{R}" /> はコンパクトである。<InlineMath math="K" /> の開被覆 <InlineMath math="\{U_\lambda\}" /> をとると、<InlineMath math="0" /> を含む <InlineMath math="U_{\lambda_0}" /> があり、これは <InlineMath math="0" /> を含む開区間を含むので、ある <InlineMath math="N" /> について <InlineMath math="n \geq N" /> のすべての <InlineMath math="1/n" /> を含む。残りの有限個の点 <InlineMath math="1, 1/2, \dots, 1/(N-1)" /> を覆う有限個の <InlineMath math="U_\lambda" /> を加えれば、有限部分被覆が得られる。</p>
            </ContentBox>


            <p>
                コンパクト性を、閉集合の族の性質として言い換えられます。
            </p>
            <ContentBox type="proposition" title="Proposition 7.1-3 (有限交叉性による特徴づけ)">
                <p>位相空間 <InlineMath math="X" /> がコンパクトであることは、次の条件と同値である。<InlineMath math="X" /> の閉集合の族 <InlineMath math="\{F_\lambda\}_{\lambda \in \Lambda}" /> が有限交叉性（任意の有限個の元の共通部分が空でない）をもつならば、<InlineMath math="\displaystyle \bigcap_\lambda F_\lambda \neq \emptyset" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉集合の族 <InlineMath math="\{F_\lambda\}" /> と、その補集合の族 <InlineMath math="\{U_\lambda = X \setminus F_\lambda\}" /> を対応させる。<InlineMath math="\{F_\lambda\}" /> が有限交叉性をもたないことは、有限個の <InlineMath math="\lambda_1, \dots, \lambda_n" /> で <InlineMath math="F_{\lambda_1} \cap \dots \cap F_{\lambda_n} = \emptyset" />、すなわち <InlineMath math="U_{\lambda_1} \cup \dots \cup U_{\lambda_n} = X" /> となることである。また <InlineMath math="\displaystyle \bigcap_\lambda F_\lambda = \emptyset" /> は <InlineMath math="\displaystyle \bigcup_\lambda U_\lambda = X" /> と同値である。</p>
                <p className="mt-2"><InlineMath math="X" /> がコンパクトで、<InlineMath math="\{F_\lambda\}" /> が有限交叉性をもつとして、<InlineMath math="\bigcap F_\lambda = \emptyset" /> と仮定する。すると <InlineMath math="\{U_\lambda\}" /> は開被覆であるから、有限部分被覆 <InlineMath math="U_{\lambda_1} \cup \dots \cup U_{\lambda_n} = X" /> があり、<InlineMath math="F_{\lambda_1} \cap \dots \cap F_{\lambda_n} = \emptyset" /> となって有限交叉性に反する。よって <InlineMath math="\bigcap F_\lambda \neq \emptyset" /> である。</p>
                <p className="mt-2">逆に条件が成り立つとする。<InlineMath math="\{U_\lambda\}" /> を <InlineMath math="X" /> の開被覆とし、有限部分被覆をもたないと仮定する。すると、有限個の <InlineMath math="\lambda_1, \dots, \lambda_n" /> について <InlineMath math="U_{\lambda_1} \cup \dots \cup U_{\lambda_n} \neq X" /> であるから、閉集合の族 <InlineMath math="\{F_\lambda = X \setminus U_\lambda\}" /> は有限交叉性をもつ。条件より <InlineMath math="\bigcap F_\lambda \neq \emptyset" /> であるが、これは <InlineMath math="\{U_\lambda\}" /> が被覆であること（<InlineMath math="\bigcap F_\lambda = \emptyset" />）に反する。よって <InlineMath math="X" /> はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                この言い換えを使って、コンパクトでないことを確認します。
            </p>
            <ContentBox type="example" title="Example 7.1-5 (有限交叉性によるコンパクトでないことの確認)">
                <p><InlineMath math="X = (0, 1]" />（<InlineMath math="\mathbb{R}" /> の部分空間）において、<InlineMath math="F_n = (0, 1/n]" /> は <InlineMath math="X" /> の閉集合（<InlineMath math="X \cap [0, 1/n]" />）であり、有限交叉性をもつ（<InlineMath math="F_{n_1} \cap \dots \cap F_{n_k} = F_{\max n_i} \neq \emptyset" />）。しかし <InlineMath math="\displaystyle \bigcap_n F_n = \emptyset" /> であるから、Proposition 7.1-3 より <InlineMath math="X" /> はコンパクトでない。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「コンパクト性の定義」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「コンパクト集合の基本性質」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>開被覆</strong>：集合を覆う開集合の族。</li>
                    <li><strong>コンパクト</strong>：任意の開被覆が必ず有限部分被覆を持つ。</li>
                    <li>有限集合は常にコンパクトである。</li>
                    <li>開区間 <InlineMath math="(0, 1)" /> など、境界を含まない（あるいは無限に広がる）集合は一般にコンパクトではない。</li>
                    <li>部分集合 <InlineMath math="K" /> のコンパクト性は、もとの空間の開集合による被覆を調べても判定できる。</li>
                    <li>空間がコンパクトであることは、閉集合の族が有限交叉性をもてば共通部分が空でないことと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
